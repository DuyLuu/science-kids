// SK-123: content-cli publish. No test here reaches Cloudflare: the "network" is a fake S3Client or a local http server.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import http from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, mock, test } from "node:test";
import { listFiles } from "../src/build/command.ts";
import { loadR2Config, parseEnv } from "../src/publish/env.ts";
import { runPublish, type PublishOptions } from "../src/publish/command.ts";
import { cacheControlOf, contentTypeOf, planRemote } from "../src/publish/plan.ts";
import { r2Client, type S3Client } from "../src/publish/s3.ts";
import { signRequest } from "../src/publish/sigv4.ts";

const sha = (data: string | Buffer) => createHash("sha256").update(data).digest("hex");

describe("publish: .env", () => {
  test("parseEnv: KEY=VALUE, #, export, quotes; không mở rộng biến", () => {
    const env = parseEnv('# c\nR2_A=1\nexport R2_B = "two words"\nR2_C=\'x\'\n\nR2_D=plain # note\nbad line\nR2_E=$HOME\n');
    assert.deepEqual(env, { R2_A: "1", R2_B: "two words", R2_C: "x", R2_D: "plain", R2_E: "$HOME" });
  });

  test("loadR2Config: không file = absent; thiếu khoá = incomplete chỉ kèm TÊN khoá; đủ = ok, bỏ dấu / cuối URL", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "content-cli-env-"));
    try {
      assert.deepEqual(loadR2Config(path.join(dir, ".env")), { status: "absent" });
      writeFileSync(path.join(dir, "partial.env"), "R2_ACCOUNT_ID=a\nR2_SECRET_ACCESS_KEY=SUPERSECRET\n");
      const partial = loadR2Config(path.join(dir, "partial.env"));
      assert.equal(partial.status, "incomplete");
      assert.deepEqual((partial as { missing: string[] }).missing, ["R2_ACCESS_KEY_ID", "R2_BUCKET", "R2_PUBLIC_BASE_URL"]);
      assert.doesNotMatch(JSON.stringify(partial), /SUPERSECRET/);
      writeFileSync(path.join(dir, "full.env"), "R2_ACCOUNT_ID=a\nR2_ACCESS_KEY_ID=k\nR2_SECRET_ACCESS_KEY=s\nR2_BUCKET=b\nR2_PUBLIC_BASE_URL=https://pub.example.com/\n");
      const full = loadR2Config(path.join(dir, "full.env"));
      assert.equal(full.status, "ok");
      assert.equal((full as { config: { publicBaseUrl: string } }).config.publicBaseUrl, "https://pub.example.com");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("git bỏ qua .env và tools/content-cli/.env, không bỏ qua .env.example", () => {
    const repo = path.resolve(import.meta.dirname, "../../..");
    const ignored = (file: string) => spawnSync("git", ["check-ignore", "-q", file], { cwd: repo }).status === 0;
    assert.equal(ignored("tools/content-cli/.env"), true);
    assert.equal(ignored(".env"), true);
    assert.equal(ignored("tools/content-cli/.env.example"), false);
    const example = readFileSync(path.join(repo, "tools/content-cli/.env.example"), "utf8");
    for (const key of ["R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_BUCKET", "R2_PUBLIC_BASE_URL"]) assert.match(example, new RegExp(`^${key}=$`, "m"));
  });
});

describe("publish: Content-Type và Cache-Control", () => {
  test("đuôi file -> Content-Type; manifest max-age=300, mọi thứ khác immutable một năm", () => {
    assert.equal(contentTypeOf("assets/a.caf"), "audio/x-caf");
    assert.equal(contentTypeOf("assets/a.webp"), "image/webp");
    assert.equal(contentTypeOf("assets/a.m4a"), "audio/mp4");
    assert.equal(contentTypeOf("assets/a.jpg"), "image/jpeg");
    assert.equal(contentTypeOf("topics/t/v/pack.json"), "application/json");
    assert.equal(contentTypeOf("catalog/v1/manifest.json"), "application/json");
    assert.equal(contentTypeOf("x.bin"), "application/octet-stream");
    assert.equal(cacheControlOf("catalog/v1/manifest.json"), "public, max-age=300");
    for (const key of ["assets/a.caf", "topics/t/v/pack.json", "topics/t/v/files.json"]) assert.equal(cacheControlOf(key), "public, max-age=31536000, immutable");
  });
});

describe("publish: SigV4", () => {
  test("vector của tài liệu AWS S3 (GET /test.txt, Range bytes=0-9)", () => {
    const headers = signRequest({
      method: "GET",
      host: "examplebucket.s3.amazonaws.com",
      pathname: "/test.txt",
      headers: { Range: "bytes=0-9" },
      payloadSha256: sha(""),
      accessKeyId: "AKIAIOSFODNN7EXAMPLE",
      secretAccessKey: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
      region: "us-east-1",
      amzDate: "20130524T000000Z",
    });
    assert.equal(
      headers.authorization,
      "AWS4-HMAC-SHA256 Credential=AKIAIOSFODNN7EXAMPLE/20130524/us-east-1/s3/aws4_request,SignedHeaders=host;range;x-amz-content-sha256;x-amz-date,Signature=f0e8bdb87c964420e857bd35b5d6ed310bd44f0170aba48dd91039c6036bdb41",
    );
  });

  test("vector của tài liệu AWS S3 (PUT test$file.text, có date, x-amz-storage-class)", () => {
    const body = "Welcome to Amazon S3.";
    const headers = signRequest({
      method: "PUT",
      host: "examplebucket.s3.amazonaws.com",
      pathname: "/test$file.text",
      headers: { Date: "Fri, 24 May 2013 00:00:00 GMT", "x-amz-storage-class": "REDUCED_REDUNDANCY" },
      payloadSha256: sha(body),
      accessKeyId: "AKIAIOSFODNN7EXAMPLE",
      secretAccessKey: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
      region: "us-east-1",
      amzDate: "20130524T000000Z",
    });
    assert.match(headers.authorization!, /SignedHeaders=date;host;x-amz-content-sha256;x-amz-date;x-amz-storage-class,Signature=98ad721746da40c64f1a55b78f14c238d841ea1380cd77a1b5971af0ece108bd$/);
  });
});

/** A remote/ tree by hand: 2 topics sharing one asset, files.json and manifest consistent. */
function makeRemote(dir: string) {
  const write = (relative: string, data: string | Buffer) => {
    mkdirSync(path.dirname(path.join(dir, relative)), { recursive: true });
    writeFileSync(path.join(dir, relative), data);
  };
  const assets = ["a", "b", "c"].map((name) => {
    const bytes = Buffer.from(`asset ${name}`.repeat(10));
    return { sha256: sha(bytes), path: `assets/${sha(bytes)}.webp`, bytes };
  });
  const topics = [
    { id: "t1", assets: [assets[0]!, assets[1]!] },
    { id: "t2", assets: [assets[1]!, assets[2]!] },
  ].map(({ id, assets: own }) => {
    const pack = `{"topic_id":"${id}"}\n`;
    const packPath = `topics/${id}/v1/pack.json`;
    write(packPath, pack);
    const files = [{ path: packPath, sha256: sha(pack), bytes: Buffer.byteLength(pack) }, ...own.map((asset) => ({ path: asset.path, sha256: asset.sha256, bytes: asset.bytes.length }))];
    const filesText = `${JSON.stringify({ topic_id: id, version: "v1", files }, null, 2)}\n`;
    write(`topics/${id}/v1/files.json`, filesText);
    return { id, path: packPath, sha256: sha(pack), size: Buffer.byteLength(pack), files_path: `topics/${id}/v1/files.json`, files_sha256: sha(filesText), download_bytes: files.reduce((sum, file) => sum + file.bytes, 0) };
  });
  for (const asset of assets) write(asset.path, asset.bytes);
  write("catalog/v1/manifest.json", `${JSON.stringify({ schema_version: 1, topics, assets: [] })}\n`);
  return { assets, topics };
}

describe("publish: kế hoạch và lệnh", () => {
  let root: string;
  let pack: string;
  let built: ReturnType<typeof makeRemote>;
  before(() => {
    root = mkdtempSync(path.join(tmpdir(), "content-cli-publish-"));
    pack = path.join(root, "pack");
    built = makeRemote(path.join(pack, "remote"));
  });
  after(() => rmSync(root, { recursive: true, force: true }));
  const options = (extra: Partial<PublishOptions> = {}): PublishOptions => ({ pack, dryRun: true, confirm: false, envFile: path.join(root, "no.env"), list: false, concurrency: 4, display: (target) => target, ...extra });
  const capture = async (run: () => Promise<number>) => {
    const out: string[] = [];
    const err: string[] = [];
    const log = mock.method(console, "log", (line: string) => void out.push(String(line)));
    const error = mock.method(console, "error", (line: string) => void err.push(String(line)));
    try {
      return { status: await run(), out: out.join("\n"), err: err.join("\n") };
    } finally {
      log.mock.restore();
      error.mock.restore();
    }
  };
  const noNetwork = () =>
    mock.method(globalThis, "fetch", () => {
      throw new Error("không được gọi mạng");
    });

  test("planRemote: asset trước, rồi pack.json + files.json, manifest cuối; header đúng", () => {
    const plan = planRemote(path.join(pack, "remote"));
    const groups = plan.map((file) => file.group);
    assert.deepEqual(groups, [...groups].sort((a, b) => ["asset", "topic", "manifest"].indexOf(a) - ["asset", "topic", "manifest"].indexOf(b)));
    assert.equal(plan.at(-1)!.key, "catalog/v1/manifest.json");
    assert.equal(plan.filter((file) => file.group === "asset").length, 3);
    assert.equal(plan.filter((file) => file.group === "topic").length, 4);
    const asset = plan.find((file) => file.group === "asset")!;
    assert.deepEqual([asset.contentType, asset.cacheControl], ["image/webp", "public, max-age=31536000, immutable"]);
    assert.deepEqual([plan.at(-1)!.contentType, plan.at(-1)!.cacheControl], ["application/json", "public, max-age=300"]);
  });

  test("planRemote: file bị sửa, file lạ, file thiếu, manifest thiếu files_path đều bị chặn", () => {
    const copy = path.join(root, "tampered");
    makeRemote(copy);
    const victim = path.join(copy, built.assets[0]!.path);
    writeFileSync(victim, "changed");
    assert.throws(() => planRemote(copy), /không khớp/);
    writeFileSync(victim, built.assets[0]!.bytes);
    writeFileSync(path.join(copy, "assets/stray.webp"), "x");
    assert.throws(() => planRemote(copy), /không nằm trong files\.json/);
    rmSync(path.join(copy, "assets/stray.webp"));
    rmSync(victim);
    assert.throws(() => planRemote(copy), /thiếu/);
    const flat = path.join(root, "flat-manifest");
    makeRemote(flat);
    writeFileSync(path.join(flat, "catalog/v1/manifest.json"), JSON.stringify({ topics: [{ id: "t1" }] }));
    assert.throws(() => planRemote(flat), /files_path/);
  });

  test("--dry-run không có .env: exit 0, không gọi mạng, in danh sách + tổng byte, không ghi gì", async () => {
    const fetchMock = noNetwork();
    try {
      const count = listFiles(pack).length;
      const result = await capture(() => runPublish(options({ list: true })));
      assert.equal(result.status, 0, result.err);
      assert.equal(fetchMock.mock.callCount(), 0);
      assert.match(result.out, /Không có .*no\.env: không gọi mạng, coi như bucket trống/);
      assert.match(result.out, /Sẽ đẩy: 8 file/);
      assert.match(result.out, /PUT {2}catalog\/v1\/manifest\.json .*public, max-age=300/);
      assert.match(result.out, /PUT {2}assets\/[0-9a-f]{64}\.webp .*image\/webp/);
      assert.match(result.out, /Không upload/);
      assert.equal(listFiles(pack).length, count);
    } finally {
      fetchMock.mock.restore();
    }
  });

  test("--out-dir: cây y hệt remote/ (kể cả files.json), không gọi mạng; chạy lại thay cả thư mục; từ chối thư mục lạ hoặc lồng remote/", async () => {
    const fetchMock = noNetwork();
    try {
      const out = path.join(root, "served");
      const result = await capture(() => runPublish(options({ dryRun: false, outDir: out })));
      assert.equal(result.status, 0, result.err);
      assert.deepEqual(listFiles(out), listFiles(path.join(pack, "remote")));
      for (const relative of listFiles(out)) assert.equal(sha(readFileSync(path.join(out, relative))), sha(readFileSync(path.join(pack, "remote", relative))));
      writeFileSync(path.join(out, "assets/leftover.txt"), "x");
      assert.equal((await capture(() => runPublish(options({ outDir: out })))).status, 0);
      assert.equal(existsSync(path.join(out, "assets/leftover.txt")), false);
      const foreign = path.join(root, "foreign");
      mkdirSync(foreign);
      writeFileSync(path.join(foreign, "mine.txt"), "x");
      assert.equal((await capture(() => runPublish(options({ outDir: foreign })))).status, 2);
      assert.equal(existsSync(path.join(foreign, "mine.txt")), true);
      assert.equal((await capture(() => runPublish(options({ outDir: path.join(pack, "remote", "sub") })))).status, 2);
      assert.equal(fetchMock.mock.callCount(), 0);
    } finally {
      fetchMock.mock.restore();
    }
  });

  test("--confirm cần .env đủ khoá; --confirm cùng --dry-run là lỗi; .env thiếu khoá: báo tên khoá, không in giá trị", async () => {
    const fetchMock = noNetwork();
    try {
      const noEnv = await capture(() => runPublish(options({ dryRun: false, confirm: true })));
      assert.equal(noEnv.status, 2);
      assert.match(noEnv.err, /--confirm cần/);
      assert.equal((await capture(() => runPublish(options({ dryRun: true, confirm: true })))).status, 2);
      const env = path.join(root, "half.env");
      writeFileSync(env, "R2_ACCOUNT_ID=acct\nR2_SECRET_ACCESS_KEY=TOPSECRET\n");
      const half = await capture(() => runPublish(options({ envFile: env, dryRun: false, confirm: true })));
      assert.equal(half.status, 2);
      assert.match(half.err, /R2_BUCKET/);
      assert.doesNotMatch(half.out + half.err, /TOPSECRET/);
      assert.equal(fetchMock.mock.callCount(), 0);
    } finally {
      fetchMock.mock.restore();
    }
  });

  /** A fake bucket: records the order of calls, `existing` keys answer HEAD true, `failOn` makes PUT throw. */
  const fakeBucket = (existing: Set<string>, failOn?: (key: string) => boolean) => {
    const calls: { op: "exists" | "put"; key: string; headers?: { contentType: string; cacheControl: string } }[] = [];
    const client: S3Client = {
      async exists(key) {
        calls.push({ op: "exists", key });
        return existing.has(key);
      },
      async put(key, _file, headers) {
        if (failOn?.(key)) throw new Error(`PUT ${key}: HTTP 403`);
        calls.push({ op: "put", key, headers });
      },
    };
    return { calls, client };
  };
  const envFile = () => {
    const file = path.join(root, "ok.env");
    writeFileSync(file, "R2_ACCOUNT_ID=acct\nR2_ACCESS_KEY_ID=key\nR2_SECRET_ACCESS_KEY=SECRETVALUE\nR2_BUCKET=bkt\nR2_PUBLIC_BASE_URL=https://pub.example.com/\n");
    return file;
  };

  test("--dry-run có .env: HEAD từng file (trừ manifest), file đã có thì bỏ qua, không PUT", async () => {
    const present = built.assets[0]!.path;
    const { calls, client } = fakeBucket(new Set([present]));
    const result = await capture(() => runPublish(options({ envFile: envFile(), client: () => client })));
    assert.equal(result.status, 0, result.err);
    assert.equal(calls.filter((call) => call.op === "put").length, 0);
    assert.equal(calls.filter((call) => call.op === "exists").length, 7);
    assert.match(result.out, /Sẽ đẩy: 7 file, .* bỏ qua: 1 file/);
    assert.match(result.out, /https:\/\/pub\.example\.com\/catalog\/v1\/manifest\.json/);
    assert.doesNotMatch(result.out + result.err, /SECRETVALUE/);
  });

  test("--confirm: asset -> pack.json + files.json -> manifest cuối cùng; bỏ qua file đã có; header theo loại file", async () => {
    const present = built.assets[1]!.path;
    const { calls, client } = fakeBucket(new Set([present]));
    const result = await capture(() => runPublish(options({ envFile: envFile(), dryRun: false, confirm: true, client: () => client })));
    assert.equal(result.status, 0, result.err);
    const puts = calls.filter((call) => call.op === "put");
    assert.equal(puts.length, 7);
    assert.equal(puts.some((call) => call.key === present), false);
    assert.equal(puts.at(-1)!.key, "catalog/v1/manifest.json");
    assert.deepEqual(puts.at(-1)!.headers, { contentType: "application/json", cacheControl: "public, max-age=300" });
    const rank = (key: string) => (key.startsWith("assets/") ? 0 : key.startsWith("topics/") ? 1 : 2);
    assert.deepEqual(puts.map((call) => rank(call.key)), [...puts.map((call) => rank(call.key))].sort());
    assert.equal(puts.find((call) => call.key.endsWith(".webp"))!.headers!.cacheControl, "public, max-age=31536000, immutable");
    assert.doesNotMatch(result.out + result.err, /SECRETVALUE/);
  });

  test("--confirm: một asset lỗi thì exit 1 và manifest KHÔNG được đẩy", async () => {
    const { calls, client } = fakeBucket(new Set(), (key) => key === built.assets[2]!.path);
    const result = await capture(() => runPublish(options({ envFile: envFile(), dryRun: false, confirm: true, client: () => client, concurrency: 1 })));
    assert.equal(result.status, 1);
    assert.match(result.err, /Manifest chỉ được đẩy khi/);
    assert.equal(calls.some((call) => call.op === "put" && call.key === "catalog/v1/manifest.json"), false);
  });
});

describe("publish: r2Client trên server local", () => {
  type Seen = { method: string; url: string; headers: http.IncomingHttpHeaders; body: Buffer };
  let server: http.Server;
  let base: string;
  const seen: Seen[] = [];
  const stored = new Set<string>();
  before(async () => {
    server = http.createServer((request, response) => {
      const chunks: Buffer[] = [];
      request.on("data", (chunk) => chunks.push(chunk));
      request.on("end", () => {
        seen.push({ method: request.method!, url: request.url!, headers: request.headers, body: Buffer.concat(chunks) });
        if (request.method === "PUT") {
          stored.add(request.url!);
          response.writeHead(200).end();
        } else response.writeHead(stored.has(request.url!) ? 200 : 404).end();
      });
    });
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  });
  after(() => new Promise<void>((resolve) => server.close(() => resolve())));

  test("HEAD 404 -> false; PUT ký SigV4 (region auto, Content-Type và Cache-Control được ký, sha256 body đúng, không lộ secret); HEAD sau đó 200", async () => {
    const config = { accountId: "acct", accessKeyId: "AKIDEXAMPLE", secretAccessKey: "SECRETVALUE", bucket: "bkt", publicBaseUrl: "https://pub.example.com" };
    const client = r2Client(config, base, () => new Date("2026-12-06T10:20:30.456Z"));
    const dir = mkdtempSync(path.join(tmpdir(), "content-cli-r2-"));
    try {
      const file = path.join(dir, "a.webp");
      writeFileSync(file, "image bytes");
      assert.equal(await client.exists("assets/x.webp"), false);
      await client.put("assets/x.webp", file, { contentType: "image/webp", cacheControl: "public, max-age=31536000, immutable" });
      assert.equal(await client.exists("assets/x.webp"), true);
      const put = seen.find((entry) => entry.method === "PUT")!;
      assert.equal(put.url, "/bkt/assets/x.webp");
      assert.equal(put.body.toString(), "image bytes");
      assert.equal(put.headers["content-type"], "image/webp");
      assert.equal(put.headers["cache-control"], "public, max-age=31536000, immutable");
      assert.equal(put.headers["x-amz-date"], "20261206T102030Z");
      assert.equal(put.headers["x-amz-content-sha256"], sha("image bytes"));
      assert.match(put.headers.authorization!, /^AWS4-HMAC-SHA256 Credential=AKIDEXAMPLE\/20261206\/auto\/s3\/aws4_request,SignedHeaders=cache-control;content-type;host;x-amz-content-sha256;x-amz-date,Signature=[0-9a-f]{64}$/);
      for (const entry of seen) assert.doesNotMatch(JSON.stringify(entry.headers), /SECRETVALUE/);
      const head = seen.find((entry) => entry.method === "HEAD")!;
      assert.equal(head.headers["x-amz-content-sha256"], sha(""));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
