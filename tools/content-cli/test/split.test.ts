// SK-123: build --split (bundle/ + remote/, files.json, manifest fields) and the pure split helpers.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";
import { listFiles, outDirProblem } from "../src/build/command.ts";
import { CACHE_FORMAT } from "../src/cache.ts";
import { assetHashesIn, buildFilesJson, downloadBytes, filesPathOf, loadBundleConfig, resolveBundleTopics } from "../src/build/split.ts";
import { collectSpoken } from "../src/spoken.ts";
import { CLI_ROOT, LESSON_FILE, readJson, TOPIC_FILE } from "./helpers.ts";

const cli = path.join(CLI_ROOT, "src", "cli.ts");
const sha = (data: string | Buffer) => createHash("sha256").update(data).digest("hex");
const readJsonFile = (file: string) => JSON.parse(readFileSync(file, "utf8"));
const NO_IMAGES = mkdtempSync(path.join(tmpdir(), "content-cli-split-no-images-"));
process.on("exit", () => rmSync(NO_IMAGES, { recursive: true, force: true }));

describe("split: hàm thuần", () => {
  const hash = (n: number) => sha(`asset ${n}`);
  const assets = new Map(
    [1, 2, 3, 4].map((n) => [hash(n), { sha256: hash(n), path: `assets/${hash(n)}.caf`, size: 100 * n }] as const),
  );

  test("assetHashesIn: mọi chuỗi là sha256 của asset đã biết, ở bất kỳ độ sâu; chuỗi giống hash nhưng lạ thì bỏ", () => {
    const doc = { topic: { title: { en: "x", audio: { en: hash(1), vi: hash(2) } } }, lessons: [{ image: { asset: hash(3) }, note: "0".repeat(64), other: [hash(1)] }] };
    assert.deepEqual([...assetHashesIn(doc, assets)].sort(), [hash(1), hash(2), hash(3)].sort());
  });

  test("buildFilesJson: pack.json + asset, sắp theo path, bytes đúng; download_bytes = tổng (không tính files.json)", () => {
    const pack = { path: "topics/t/v/pack.json", text: '{"a":1}\n' };
    const data = buildFilesJson("t", "v", pack, [hash(3), hash(1)], assets);
    assert.equal(data.topic_id, "t");
    assert.equal(data.version, "v");
    assert.deepEqual(data.files.map((file) => file.path), [...data.files.map((file) => file.path)].sort());
    assert.equal(data.files.length, 3);
    const packRow = data.files.find((file) => file.path === pack.path)!;
    assert.deepEqual(packRow, { path: pack.path, sha256: sha(pack.text), bytes: Buffer.byteLength(pack.text) });
    assert.equal(downloadBytes(data), Buffer.byteLength(pack.text) + 100 + 300);
    assert.equal(filesPathOf("t", "v"), "topics/t/v/files.json");
  });

  test("resolveBundleTopics: slug lạ hoặc trùng là lỗi, không bỏ lặng lẽ", () => {
    const topics = [
      { id: "1", slug: "a", age_group: "explorer" },
      { id: "2", slug: "b", age_group: "explorer" },
      { id: "3", slug: "b", age_group: "scientist" },
    ];
    assert.deepEqual([...resolveBundleTopics(["a"], topics).ids], ["1"]);
    assert.match(resolveBundleTopics(["zzz"], topics).error ?? "", /zzz/);
    assert.match(resolveBundleTopics(["b"], topics).error ?? "", /trùng/);
  });

  test("loadBundleConfig: file mặc định của repo hợp lệ (3-4 slug, không trùng); file xấu báo lỗi", () => {
    const slugs = loadBundleConfig(path.join(CLI_ROOT, "bundle-topics.json"));
    assert.ok(slugs.length >= 3 && slugs.length <= 4, slugs.join());
    const dir = mkdtempSync(path.join(tmpdir(), "content-cli-bundle-config-"));
    try {
      writeFileSync(path.join(dir, "empty.json"), '{"topics":[]}');
      writeFileSync(path.join(dir, "dup.json"), '{"topics":["a","a"]}');
      assert.throws(() => loadBundleConfig(path.join(dir, "empty.json")), /ít nhất một slug/);
      assert.throws(() => loadBundleConfig(path.join(dir, "dup.json")), /trùng/);
      assert.throws(() => loadBundleConfig(path.join(dir, "missing.json")));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("outDirProblem của tách gói: trống hoặc có remote/ manifest thì được; thư mục lạ hoặc gói phẳng thì từ chối", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "content-cli-split-out-"));
    try {
      assert.equal(outDirProblem(dir, true), undefined);
      mkdirSync(path.join(dir, "catalog/v1"), { recursive: true });
      writeFileSync(path.join(dir, "catalog/v1/manifest.json"), "{}");
      assert.match(outDirProblem(dir, true) ?? "", /bundle\/ và remote\//);
      rmSync(path.join(dir, "catalog"), { recursive: true });
      mkdirSync(path.join(dir, "remote"));
      assert.match(outDirProblem(dir, true) ?? "", /không có remote/);
      mkdirSync(path.join(dir, "remote/catalog/v1"), { recursive: true });
      writeFileSync(path.join(dir, "remote/catalog/v1/manifest.json"), "{}");
      assert.equal(outDirProblem(dir, true), undefined);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe("build --split (cache giả)", () => {
  let root: string;
  let files: string[];
  let cacheDir: string;
  let slug: string;
  before(() => {
    root = mkdtempSync(path.join(tmpdir(), "content-cli-split-"));
    const inDir = path.join(root, "in", "an-uong-lanh-manh");
    cacheDir = path.join(root, "cache");
    mkdirSync(inDir, { recursive: true });
    mkdirSync(path.join(cacheDir, "en"), { recursive: true });
    const clips: Record<string, object> = {};
    const hashOf = new Map<string, string>();
    files = [];
    for (const source of [TOPIC_FILE, LESSON_FILE]) {
      const doc = readJson(source);
      for (const { node } of collectSpoken(doc.kind, doc)) {
        let hash = hashOf.get(node.en);
        if (!hash) {
          const bytes = Buffer.from(`fake m4a: ${node.en}`);
          hash = sha(bytes);
          const key = sha(`key: ${node.en}`);
          writeFileSync(path.join(cacheDir, "en", `${key}.m4a`), bytes);
          clips[key] = { lang: "en", file: `en/${key}.m4a`, sha256: hash, bytes: bytes.length, duration_ms: 1000, text: node.en, engine: "fake", model: "fake", voice: "af_heart", speed: 1, created_at: "2026-10-28T00:00:00.000Z" };
          hashOf.set(node.en, hash);
        }
        node.audio = { en: hash };
      }
      const file = path.join(inDir, path.basename(source));
      writeFileSync(file, `${JSON.stringify(doc, null, 2)}\n`);
      files.push(file);
    }
    writeFileSync(path.join(cacheDir, "index.json"), `${JSON.stringify({ format: CACHE_FORMAT, clips }, null, 2)}\n`);
    slug = String(readJsonFile(files[0]!).slug);
  });
  after(() => rmSync(root, { recursive: true, force: true }));
  const build = (out: string, ...extra: string[]) =>
    spawnSync(process.execPath, [cli, "build", ...files, "--out", out, "--cache", cacheDir, "--images", NO_IMAGES, "--image-cache", NO_IMAGES, "--audio-format", "m4a", "--image-format", "jpeg", ...extra], { encoding: "utf8" });

  test("--bundle-topics <slug>: bundle/ và remote/ cùng manifest; remote có files.json; mọi dòng files.json khớp file thật; manifest giữ schema_version 1", () => {
    const out = path.join(root, "split-a");
    const run = build(out, "--bundle-topics", slug);
    assert.equal(run.status, 0, run.stderr);
    assert.deepEqual(readdirSync(out).sort(), ["bundle", "remote"]);
    const manifestText = readFileSync(path.join(out, "remote/catalog/v1/manifest.json"), "utf8");
    assert.equal(readFileSync(path.join(out, "bundle/catalog/v1/manifest.json"), "utf8"), manifestText);
    const manifest = JSON.parse(manifestText);
    assert.equal(manifest.schema_version, 1);
    const [topic] = manifest.topics;
    assert.deepEqual(Object.keys(topic), ["id", "slug", "age_group", "order", "title", "is_free", "version", "path", "sha256", "size", "min_app_version", "bundled", "files_path", "files_sha256", "download_bytes"]);
    assert.equal(topic.bundled, true);
    assert.equal(topic.files_path, `topics/${topic.id}/${topic.version}/files.json`);
    const filesText = readFileSync(path.join(out, "remote", topic.files_path));
    assert.equal(sha(filesText), topic.files_sha256);
    const filesJson = JSON.parse(filesText.toString("utf8"));
    assert.deepEqual(Object.keys(filesJson), ["topic_id", "version", "files"]);
    assert.equal(filesJson.topic_id, topic.id);
    assert.equal(filesJson.version, topic.version);
    assert.equal(filesJson.files.length, 1 + manifest.assets.length, "pack.json + mọi asset của chủ đề");
    assert.deepEqual(Object.keys(filesJson.files[0]), ["path", "sha256", "bytes"]);
    let total = 0;
    for (const file of filesJson.files) {
      const bytes = readFileSync(path.join(out, "remote", file.path));
      assert.equal(sha(bytes), file.sha256, file.path);
      assert.equal(bytes.length, file.bytes, file.path);
      total += file.bytes;
    }
    assert.equal(total, topic.download_bytes);
    // bundle/ = remote/ without files.json when the only topic is bundled.
    const remoteFiles = listFiles(path.join(out, "remote")).filter((relative) => !relative.endsWith("/files.json"));
    // SK-185: the report index is in bundle/ only (publish pushes exactly what files.json lists).
    assert.deepEqual(listFiles(path.join(out, "bundle")).filter((relative) => relative !== "catalog/v1/report-index.json"), remoteFiles);
    assert.equal(listFiles(path.join(out, "bundle")).includes("catalog/v1/report-index.json"), true);
    assert.equal(listFiles(path.join(out, "remote")).includes("catalog/v1/report-index.json"), false);
    const check = spawnSync("sh", [path.join(CLI_ROOT, "scripts", "check-pack.sh"), path.join(out, "remote")], { encoding: "utf8", env: { ...process.env, CHECK_PACK_AUDIO: "m4a", CHECK_PACK_IMAGE: "jpg" } });
    assert.equal(check.status, 0, check.stdout + check.stderr);
    assert.match(check.stdout, /files\.json: 1 chủ đề/);
    const checkBundle = spawnSync("sh", [path.join(CLI_ROOT, "scripts", "check-bundle.sh"), out], { encoding: "utf8" });
    assert.equal(checkBundle.status, 0, checkBundle.stdout + checkBundle.stderr);
  });

  test("slug đóng sẵn không có trong input: exit 1, không ghi gì", () => {
    const out = path.join(root, "split-b");
    const run = build(out, "--bundle-topics", "khong-co-chu-de-nay");
    assert.equal(run.status, 1);
    assert.match(run.stderr, /khong-co-chu-de-nay/);
    assert.equal(existsSync(out), false);
  });

  test("--bundle-config không có file: exit 2; không cờ tách thì ra gói phẳng cũ (không files.json, không trường mới); gói phẳng không bị --split ghi đè", () => {
    const out = path.join(root, "split-a");
    assert.equal(build(out, "--split", "--bundle-config", path.join(root, "nope.json")).status, 2);
    const flat = path.join(root, "flat");
    const run = build(flat);
    assert.equal(run.status, 0, run.stderr);
    assert.equal(listFiles(flat).some((relative) => relative.endsWith("files.json")), false);
    const topic = readJsonFile(path.join(flat, "catalog/v1/manifest.json")).topics[0];
    assert.equal("bundled" in topic, false);
    // a flat pack is not a split pack: refuse to overwrite it with --split
    const refused = build(flat, "--bundle-topics", slug);
    assert.equal(refused.status, 2);
    assert.match(refused.stderr, /bundle\/ và remote\//);
  });
});
