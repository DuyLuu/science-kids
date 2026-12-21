import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";
import { encodeM4a, wavFromFloat } from "../src/audio.ts";
import { cafFramesPerPacket, ensureOpus, opusKey, OpusCache, OPUS_PARAMS, OPUS_STEP_VERSION, trimSilence, transcodeClip, type OpusJob } from "../src/audio-opus.ts";

const RATE = 24000;
const ms = (n: number) => (n * RATE) / 1000; // 24 samples per ms
const sha = (bytes: Buffer | string) => createHash("sha256").update(bytes).digest("hex");

/** silence(lead) + constant loud run + silence(trail), in samples. */
function clip(leadMs: number, loudMs: number, trailMs: number, loud = 5000): Int16Array {
  const out = new Int16Array(ms(leadMs) + ms(loudMs) + ms(trailMs));
  out.fill(loud, ms(leadMs), ms(leadMs) + ms(loudMs));
  return out;
}

describe("trimSilence", () => {
  test("toàn lặng: giữ 50 + 150 ms lặng, không crash", () => {
    const result = trimSilence(new Int16Array(RATE * 2), RATE);
    assert.equal(result.silent, true);
    assert.equal(result.samples.length, ms(200));
    assert.ok(result.samples.every((sample) => sample === 0));
  });

  test("toàn lặng ngắn hơn 200 ms: giữ nguyên độ dài", () => {
    assert.equal(trimSilence(new Int16Array(ms(100)), RATE).samples.length, ms(100));
  });

  test("không lặng ở hai đầu: không cắt, chỉ fade 10 ms hai đầu", () => {
    const input = new Int16Array(ms(500)).fill(4000);
    const { samples, silent } = trimSilence(input, RATE);
    assert.equal(silent, false);
    assert.equal(samples.length, input.length);
    assert.equal(samples[0], 0);
    assert.equal(samples[samples.length - 1], 0);
    assert.equal(samples[ms(10)], 4000);
    assert.equal(samples[samples.length - 1 - ms(10)], 4000);
    assert.ok(samples[ms(5)]! > 1800 && samples[ms(5)]! < 2200, "giữa đoạn fade khoảng một nửa");
  });

  test("giữ đúng 50 ms trước tiếng đầu và 150 ms sau tiếng cuối", () => {
    const result = trimSilence(clip(1000, 300, 1000), RATE);
    assert.equal(result.start, ms(1000) - ms(50));
    assert.equal(result.end, ms(1000) + ms(300) + ms(150));
    assert.equal(result.samples.length, ms(50) + ms(300) + ms(150));
  });

  test("lặng ngắn hơn 50/150 ms: dừng ở mép clip", () => {
    const result = trimSilence(clip(20, 300, 90), RATE);
    assert.equal(result.start, 0);
    assert.equal(result.samples.length, ms(20) + ms(300) + ms(90));
  });

  test("ngưỡng: |mẫu| = 300 là lặng, 301 là tiếng (cả âm)", () => {
    const a = new Int16Array(ms(1000));
    a[ms(500)] = 300;
    a[ms(600)] = -300;
    assert.equal(trimSilence(a, RATE).silent, true);
    a[ms(600)] = -301;
    const result = trimSilence(a, RATE);
    assert.equal(result.silent, false);
    assert.equal(result.start, ms(600) - ms(50));
    assert.equal(result.end, ms(600) + 1 + ms(150));
  });

  test("không sửa mảng vào", () => {
    const input = clip(500, 200, 500);
    const copy = Int16Array.from(input);
    trimSilence(input, RATE);
    assert.deepEqual(input, copy);
  });
});

describe("chuyển mã Opus thật (afconvert + ffmpeg)", () => {
  let root: string;
  const jobs: OpusJob[] = [];

  before(async () => {
    root = mkdtempSync(path.join(tmpdir(), "content-cli-opus-"));
    mkdirSync(path.join(root, "src"), { recursive: true });
    for (let n = 0; n < 20; n++) {
      const samples = new Float32Array(RATE);
      const pitch = 180 + n * 23;
      for (let i = 0; i < samples.length; i++) {
        const t = i / RATE;
        samples[i] = t > 0.2 + n * 0.01 && t < 0.6 + n * 0.01 ? 0.3 * Math.sin(2 * Math.PI * pitch * t) : 0;
      }
      const wav = path.join(root, "src", `${n}.wav`);
      const m4a = path.join(root, "src", `${n}.m4a`);
      writeFileSync(wav, wavFromFloat(samples, RATE));
      await encodeM4a(wav, m4a);
      jobs.push({ lang: n % 2 ? "vi" : "en", srcSha256: sha(readFileSync(m4a)), srcFile: m4a });
    }
  });
  after(() => rmSync(root, { recursive: true, force: true }));

  test("khoá cache đổi theo nguồn, tham số và phiên bản bước", () => {
    const a = opusKey("aa");
    assert.notEqual(a, opusKey("bb"));
    assert.equal(a, opusKey("aa"));
    assert.equal(OPUS_STEP_VERSION, 2);
    assert.equal(OPUS_PARAMS.trim.threshold, 300);
    assert.equal(OPUS_PARAMS.encode.bitrate, "16k");
  });

  test("hai lần chạy trên 20 clip ra cùng sha (xác định), m4a nguồn không đổi", async () => {
    const before = jobs.map((job) => sha(readFileSync(job.srcFile)));
    const a = new OpusCache(path.join(root, "cache-a"));
    const b = new OpusCache(path.join(root, "cache-b"));
    const ra = await ensureOpus(a, jobs, { concurrency: 4 });
    const rb = await ensureOpus(b, jobs, { concurrency: 2 });
    assert.equal(ra.size, 20);
    for (const job of jobs) {
      const key = opusKey(job.srcSha256);
      assert.equal(ra.get(key)!.caf_sha256, rb.get(key)!.caf_sha256);
      assert.equal(ra.get(key)!.ogg_sha256, rb.get(key)!.ogg_sha256);
      assert.equal(sha(readFileSync(path.join(a.dir, ra.get(key)!.caf))), ra.get(key)!.caf_sha256);
    }
    assert.deepEqual(jobs.map((job) => sha(readFileSync(job.srcFile))), before);
  });

  test("cache: lần hai không chuyển mã lại; xoá file thì làm lại", async () => {
    const dir = path.join(root, "cache-c");
    const first = new OpusCache(dir);
    await ensureOpus(first, jobs.slice(0, 5), {});
    const logs: string[] = [];
    const second = new OpusCache(dir);
    const hit = await ensureOpus(second, jobs.slice(0, 5), { log: (line) => logs.push(line) });
    assert.equal(hit.size, 5);
    assert.deepEqual(logs, [], "không log chuyển mã khi mọi clip có trong cache");
    const key = opusKey(jobs[0]!.srcSha256);
    rmSync(path.join(dir, second.usable(key)!.caf));
    assert.equal(second.usable(key), undefined);
    const logs2: string[] = [];
    await ensureOpus(second, jobs.slice(0, 5), { log: (line) => logs2.push(line) });
    assert.ok(logs2[0]?.includes("1 clip cần làm"), logs2.join("|"));
    assert.ok(second.usable(key));
  });

  test("tạm dừng khi swap trống dưới ngưỡng", async () => {
    const readings = [0.2, 0.3, 2];
    const sleeps: number[] = [];
    const cache = new OpusCache(path.join(root, "cache-d"));
    await ensureOpus(cache, jobs.slice(0, 2), { concurrency: 1, swapCheckEvery: 1, readFreeSwap: async () => readings.shift() ?? 2, sleep: async (n) => void sleeps.push(n) });
    assert.deepEqual(sleeps, [30000, 30000]);
  });

  test("clip: opus 1 kênh, caf đọc được, thời lượng khớp ogg và đã cắt lặng", async () => {
    const out = path.join(root, "one");
    const info = await transcodeClip(jobs[0]!.srcFile, path.join(out, "x.ogg"), path.join(out, "x.caf"));
    assert.ok(info.duration_ms < info.src_duration_ms - 300, `${info.duration_ms} vs ${info.src_duration_ms}`);
    assert.equal(info.trim.silent, false);
    const ogg = readFileSync(path.join(out, "x.ogg"));
    assert.equal(ogg.toString("latin1", 0, 4), "OggS");
    assert.ok(ogg.includes(Buffer.from("OpusHead")));
    const caf = readFileSync(path.join(out, "x.caf"));
    assert.equal(caf.toString("latin1", 0, 4), "caff");
    assert.equal(cafFramesPerPacket(caf), 960);
    const afinfo = spawnSync("afinfo", [path.join(out, "x.caf")], { encoding: "utf8" }).stdout;
    assert.match(afinfo, /960 frames\/packet/);
    const wav = path.join(out, "x.wav");
    assert.equal(spawnSync("afconvert", ["-f", "WAVE", "-d", "LEI16", path.join(out, "x.caf"), wav]).status, 0);
    assert.ok(existsSync(wav));
  });
});

describe("cafFramesPerPacket (header)", () => {
  function caf(frames: number, extraChunk = false): Buffer {
    const header = Buffer.alloc(8);
    header.write("caff", 0, "latin1");
    header.writeUInt16BE(1, 4);
    const chunks: Buffer[] = [header];
    if (extraChunk) {
      const free = Buffer.alloc(12 + 6);
      free.write("free", 0, "latin1");
      free.writeBigUInt64BE(6n, 4);
      chunks.push(free);
    }
    const desc = Buffer.alloc(12 + 32);
    desc.write("desc", 0, "latin1");
    desc.writeBigUInt64BE(32n, 4);
    desc.writeDoubleBE(48000, 12);
    desc.write("opus", 20, "latin1");
    desc.writeUInt32BE(frames, 12 + 20);
    chunks.push(desc);
    return Buffer.concat(chunks);
  }
  test("đọc framesPerPacket từ chunk desc, kể cả sau chunk khác", () => {
    assert.equal(cafFramesPerPacket(caf(960)), 960);
    assert.equal(cafFramesPerPacket(caf(967, true)), 967);
  });
  test("không phải caf hoặc thiếu desc thì ném lỗi", () => {
    assert.throws(() => cafFramesPerPacket(Buffer.from("OggS0000000000000000")));
    assert.throws(() => cafFramesPerPacket(caf(960).subarray(0, 8)));
  });
});

describe("so với mẫu Duy đã nghe (docs/audio-samples, chỉ đọc; bỏ qua nếu không có)", () => {
  const dir = path.resolve(import.meta.dirname, "../../../docs/audio-samples");
  const have = existsSync(path.join(dir, "1-vi-goc64.m4a"));
  // SK-189 #6: the exact PCM MD5 depends on the tool versions (libopus in ffmpeg, AAC decode of afconvert by macOS
  // version): same code gave 17/20 on one machine and 20/20 on another. Equal MD5 passes at once; otherwise the two
  // decoded signals must have the same length and a relative RMS error under 5% (a different tool version moves the
  // samples by rounding, a real change in trim/bitrate/pitch moves them far more).
  const decodedMd5 = (file: string) => spawnSync("ffmpeg", ["-v", "error", "-i", file, "-f", "md5", "-"], { encoding: "utf8" }).stdout.trim();
  const pcm = (file: string) => {
    const raw = spawnSync("ffmpeg", ["-v", "error", "-i", file, "-f", "s16le", "-ac", "1", "-"], { maxBuffer: 1 << 28 }).stdout;
    return new Int16Array(raw.buffer, raw.byteOffset, Math.floor(raw.length / 2));
  };
  const relRmsError = (a: Int16Array, b: Int16Array) => {
    let diff = 0;
    let ref = 0;
    for (let i = 0; i < a.length; i++) {
      diff += (a[i]! - b[i]!) ** 2;
      ref += b[i]! ** 2;
    }
    return Math.sqrt(diff / Math.max(ref, 1));
  };
  before(() => {
    const first = (cmd: string, args: string[]) => (spawnSync(cmd, args, { encoding: "utf8" }).stdout || "").split("\n")[0];
    console.log(`# tools: ${first("ffmpeg", ["-version"])} | macOS ${first("sw_vers", ["-productVersion"])}`);
  });
  const seconds = (file: string) => Number(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file], { encoding: "utf8" }).stdout);
  for (const [n, lang] of [[1, "vi"], [2, "vi"], [3, "vi"], [4, "en"], [5, "en"], [6, "en"]] as const) {
    test(`mẫu ${n} ${lang}: cùng thời lượng với opus16 của Duy${lang === "vi" ? ", cùng PCM giải mã" : ""}`, { skip: !have }, async () => {
      const out = mkdtempSync(path.join(tmpdir(), "content-cli-sample-"));
      try {
        await transcodeClip(path.join(dir, `${n}-${lang}-goc64.m4a`), path.join(out, "a.ogg"), path.join(out, "a.caf"));
        const sample = path.join(dir, `${n}-${lang}-opus16.ogg`);
        assert.ok(Math.abs(seconds(path.join(out, "a.ogg")) - seconds(sample)) < 0.001);
        if (lang === "vi") {
          const mine = path.join(out, "a.ogg");
          const md5Mine = decodedMd5(mine);
          const md5Sample = decodedMd5(sample);
          assert.ok(md5Mine && md5Sample, "ffmpeg không giải mã được (MD5 rỗng)");
          if (md5Mine !== md5Sample) {
            const a = pcm(mine);
            const b = pcm(sample);
            assert.ok(a.length > 0, "PCM rỗng");
            assert.equal(a.length, b.length, "PCM khác độ dài");
            const err = relRmsError(a, b);
            console.log(`# mẫu ${n}: MD5 PCM lệch (công cụ khác phiên bản), sai số RMS tương đối ${(err * 100).toFixed(2)}%`);
            assert.ok(err < 0.05, `sai số RMS ${err}`);
          }
        }
      } finally {
        rmSync(out, { recursive: true, force: true });
      }
    });
  }
});
