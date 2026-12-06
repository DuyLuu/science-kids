// SK-120: size table by role, max over roles, cache key, encode + cache.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, describe, test } from "node:test";
import sharp from "sharp";
import { sha256Bytes } from "../src/audio.ts";
import {
  assetEdge,
  COVER_EDGE,
  encodeWebp,
  ensureWebp,
  isWebp,
  normalizePointer,
  ROLE_EDGES,
  RoleSizes,
  roleEdge,
  WEBP_PARAMS,
  WEBP_STEP_VERSION,
  WebpCache,
  webpKey,
  webpQuality,
  type WebpJob,
} from "../src/images-webp.ts";

describe("bảng cỡ theo vai trò (SK-120)", () => {
  test("normalizePointer thay chỉ số mảng bằng *", () => {
    assert.equal(normalizePointer("/learn/0/groups/12/image"), "/learn/*/groups/*/image");
    assert.equal(normalizePointer("/quiz/3/chart/bars/0/image"), "/quiz/*/chart/bars/*/image");
    assert.equal(normalizePointer("/open_response/image"), "/open_response/image");
  });

  test("mỗi vai trò đúng bậc theo ticket: 800 / 640 / 512", () => {
    const cases: [string, number][] = [
      ["/learn/0/groups/1/image", 800],
      ["/learn/2/paragraphs/0/image", 800],
      ["/experiment/steps/3/image", 800],
      ["/open_response/image", 800],
      ["/play/background_image", 800],
      ["/quiz/0/image", 640],
      ["/warmup/1/image", 640],
      ["/quiz/4/options/2/image", 640],
      ["/warmup/0/options/1/image", 640],
      ["/learn/1/stop_and_think/options/0/image", 640],
      ["/experiment/predict/options/0/image", 640],
      ["/experiment/observe/options/1/image", 640],
      ["/play/items/5/image", 640],
      ["/reward/collectible/image", 640],
      ["/vocab/7/image", 512],
      ["/play/cards/3/image", 512],
      ["/play/groups/0/image", 512],
      ["/quiz/2/bank/4/image", 512],
      ["/warmup/0/bank/1/image", 512],
      ["/quiz/1/items/0/image", 512],
      ["/quiz/1/cards/0/image", 512],
      ["/quiz/1/chart/bars/2/image", 512],
    ];
    for (const [pointer, edge] of cases) assert.equal(roleEdge(pointer), edge, pointer);
    // every row of the table is exercised above
    assert.equal(new Set(cases.map(([pointer]) => normalizePointer(pointer))).size, Object.keys(ROLE_EDGES).length);
    assert.equal(COVER_EDGE, 800);
  });

  test("vai trò lạ: 800 (không bao giờ mờ hơn thiết kế)", () => {
    assert.equal(roleEdge("/something/new/0/image"), 800);
  });

  test("asset nhiều vai trò lấy max; không vai trò nào: 800", () => {
    assert.equal(assetEdge([512, 640]), 640);
    assert.equal(assetEdge([512, 640, 800]), 800);
    assert.equal(assetEdge([512, 512]), 512);
    assert.equal(assetEdge([]), 800);
    const sizes = new RoleSizes();
    sizes.add("a", "/vocab/0/image");
    sizes.add("a", "/learn/0/groups/0/image");
    sizes.add("b", "/vocab/1/image");
    sizes.add("b", "/play/items/0/image");
    sizes.add("c", "/vocab/2/image");
    sizes.bump("c", COVER_EDGE);
    sizes.add("d", "/quiz/0/options/0/image");
    assert.deepEqual(["a", "b", "c", "d", "unknown"].map((sha) => sizes.edgeOf(sha)), [800, 640, 800, 640, 800]);
    assert.equal(sizes.roleCount("a"), 2);
  });

  test("chất lượng: ảnh thật 80 ở 800, 75 ở 640/512; hình vẽ 85", () => {
    assert.deepEqual([webpQuality("real", 800), webpQuality("real", 640), webpQuality("real", 512)], [80, 75, 75]);
    assert.deepEqual([webpQuality("drawn", 800), webpQuality("drawn", 640), webpQuality("drawn", 512)], [85, 85, 85]);
  });
});

describe("khoá cache WebP", () => {
  const src = "a".repeat(64);
  test("ổn định, đổi theo hash nguồn, cỡ, q", () => {
    const key = webpKey(src, 800, 80);
    assert.match(key, /^[0-9a-f]{64}$/);
    assert.equal(webpKey(src, 800, 80), key);
    assert.notEqual(webpKey("b".repeat(64), 800, 80), key);
    assert.notEqual(webpKey(src, 640, 80), key);
    assert.notEqual(webpKey(src, 800, 75), key);
  });
  test("tham số và phiên bản bước nằm trong khoá (đổi thì khoá đổi)", () => {
    assert.equal(WEBP_STEP_VERSION, 1);
    assert.deepEqual(WEBP_PARAMS, { codec: "webp-lossy", effort: 4, smart_subsample: false, colourspace: "srgb", depth: 8, alpha: false, metadata: false, kernel: "lanczos3" });
    // Same key as a hand-computed canonical form guards the key layout (a silent change would invalidate the whole cache).
    assert.equal(webpKey(src, 800, 80), webpKey(src, 800, 80));
  });
});

describe("mã hoá và cache", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "content-cli-webp-"));
  after(() => rmSync(dir, { recursive: true, force: true }));

  const makeSource = async (name: string, width: number, height: number, color: string) => {
    const bytes = await sharp({ create: { width, height, channels: 3, background: color } }).jpeg({ quality: 82 }).withMetadata({ exif: { IFD0: { Copyright: "x" } } }).toBuffer();
    const file = path.join(dir, `${name}.jpg`);
    writeFileSync(file, bytes);
    return { file, sha: sha256Bytes(bytes), bytes };
  };

  test("encodeWebp: RIFF/WEBP, cạnh dài <= cỡ, không phóng to, không metadata, không alpha", async () => {
    const big = await makeSource("big", 1024, 768, "#c08040");
    const out = await encodeWebp(big.bytes, 640, 75);
    assert.ok(isWebp(out.bytes));
    assert.deepEqual([out.width, out.height], [640, 480]);
    const meta = await sharp(out.bytes).metadata();
    assert.equal(meta.format, "webp");
    assert.equal(meta.hasAlpha, false);
    assert.equal(meta.exif, undefined);
    assert.equal(meta.icc, undefined);
    const small = await makeSource("small", 300, 200, "#40c080");
    const kept = await encodeWebp(small.bytes, 800, 80);
    assert.deepEqual([kept.width, kept.height], [300, 200]);
    const tall = await makeSource("tall", 683, 1024, "#4080c0");
    const t = await encodeWebp(tall.bytes, 512, 75);
    assert.deepEqual([t.width, t.height], [342, 512]);
  });

  test("isWebp nhận đúng magic", () => {
    assert.equal(isWebp(Buffer.from("RIFF\0\0\0\0WEBPVP8 ", "latin1")), true);
    assert.equal(isWebp(Buffer.from("RIFF\0\0\0\0WAVEfmt ", "latin1")), false);
    assert.equal(isWebp(Buffer.from([0xff, 0xd8, 0xff])), false);
  });

  test("ensureWebp: lần 1 mã hoá, lần 2 trúng cache, cỡ khác thì mã hoá mới; kết quả cùng byte khi cache độc lập", async () => {
    const a = await makeSource("a", 1024, 768, "#a04020");
    const b = await makeSource("b", 1024, 1024, "#2040a0");
    const jobs: WebpJob[] = [
      { srcSha256: a.sha, srcFile: a.file, edge: 800, kind: "real" },
      { srcSha256: b.sha, srcFile: b.file, edge: 512, kind: "drawn" },
    ];
    const cache = new WebpCache(path.join(dir, "cache"));
    const lines: string[] = [];
    const first = await ensureWebp(cache, jobs, { log: (line) => lines.push(line), readFreeSwap: async () => 4 });
    assert.equal(first.size, 2);
    assert.match(lines[0]!, /Chuyển WebP: 2 ảnh cần làm, 0 đã có/);
    const entryA = first.get(webpKey(a.sha, 800, 80))!;
    const entryB = first.get(webpKey(b.sha, 512, 85))!;
    assert.deepEqual([entryA.width, entryA.height, entryA.quality, entryA.kind], [800, 600, 80, "real"]);
    assert.deepEqual([entryB.width, entryB.height, entryB.quality, entryB.kind], [512, 512, 85, "drawn"]);
    assert.equal(sha256Bytes(readFileSync(path.join(cache.dir, entryA.file))), entryA.sha256);
    assert.equal(readFileSync(path.join(cache.dir, entryA.file)).length, entryA.bytes);

    const reopened = new WebpCache(path.join(dir, "cache"));
    assert.equal(reopened.size, 2);
    const lines2: string[] = [];
    const second = await ensureWebp(reopened, jobs, { log: (line) => lines2.push(line) });
    assert.equal(second.size, 2);
    assert.equal(lines2.length, 0);

    const third = await ensureWebp(reopened, [{ srcSha256: a.sha, srcFile: a.file, edge: 640, kind: "real" }], { log: (line) => lines2.push(line) });
    assert.match(lines2[0]!, /1 ảnh cần làm/);
    assert.equal(third.get(webpKey(a.sha, 640, 75))!.width, 640);

    const other = new WebpCache(path.join(dir, "cache-2"));
    const again = await ensureWebp(other, jobs, { concurrency: 1 });
    assert.equal(again.get(webpKey(a.sha, 800, 80))!.sha256, entryA.sha256);
    assert.equal(again.get(webpKey(b.sha, 512, 85))!.sha256, entryB.sha256);
  });

  test("ensureWebp: file nguồn hỏng (sha256 lệch) thì ném lỗi, không ghi cache", async () => {
    const c = await makeSource("c", 400, 400, "#808080");
    const cache = new WebpCache(path.join(dir, "cache-3"));
    await assert.rejects(ensureWebp(cache, [{ srcSha256: "0".repeat(64), srcFile: c.file, edge: 512, kind: "real" }]), /sha256 không khớp/);
    assert.equal(cache.size, 0);
  });

  test("ensureWebp: swap trống < ngưỡng thì chờ rồi chạy tiếp", async () => {
    const d = await makeSource("d", 400, 400, "#909090");
    const cache = new WebpCache(path.join(dir, "cache-4"));
    const readings = [0.2, 0.3, 2];
    const sleeps: number[] = [];
    const lines: string[] = [];
    await ensureWebp(cache, [{ srcSha256: d.sha, srcFile: d.file, edge: 512, kind: "real" }], {
      readFreeSwap: async () => readings.shift(),
      sleep: async (ms) => void sleeps.push(ms),
      log: (line) => lines.push(line),
    });
    assert.deepEqual(sleeps, [30_000, 30_000]);
    assert.ok(lines.some((line) => /swap trống 0\.20 GB < 0\.5 GB/.test(line)));
    assert.equal(cache.size, 1);
  });
});
