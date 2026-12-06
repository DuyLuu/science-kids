// SK-119: m4a clip (content/.audio, READ ONLY) -> trim silence -> Opus 16 kbps voip mono, written in ONE
// ffmpeg run as two outputs: an Ogg Opus stream (Android later) and an iOS .caf. Derived cache outside git
// (content/.audio-opus/), keyed by sha256(source m4a bytes + parameters + step version).
//
// Pipeline per clip:
//   afconvert m4a -> WAV (PCM 16-bit mono, source rate) -> trimSilence() (pure) -> ffmpeg libopus -> .ogg + .caf
// Why not remux ogg -> caf (-c copy, step 1): that wrote 967/968/961 frames/packet in the caf `desc`/`pakt`;
// CoreAudio only accepts Opus at 960 frames/packet, so AVAudioPlayer could not play it. Encoding straight
// into caf gives 960 (verified with afinfo + afconvert). Same encoder + same input + same options, so the
// packets in both files are identical; the .ogg stays available without a second pass.
// Deterministic: ffmpeg runs with -fflags +bitexact -map_metadata -1 (fixed Ogg serial, no encoder tag).
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { decodeToWav, durationMs, pcm16FromWav, sha256Bytes, wavFromPcm16 } from "./audio.ts";
import { canonicalJson } from "./cache.ts";
import type { Lang } from "./spoken.ts";

const run = promisify(execFile);

/** Part of the cache key: bump when the pipeline code changes the output for the same parameters. */
export const OPUS_STEP_VERSION = 2;

/** Frames per packet CoreAudio requires for Opus at 48 kHz (20 ms). */
export const CAF_OPUS_FRAMES_PER_PACKET = 960;

/** Duy 06/12 (SK-119): kept exactly. */
export const OPUS_PARAMS = {
  trim: { threshold: 300, lead_ms: 50, trail_ms: 150, fade_ms: 10, fade_shape: "linear" },
  encode: { codec: "libopus", bitrate: "16k", application: "voip", channels: 1 },
  container: { archive: "ogg", ios: "caf" },
} as const;

export const OPUS_CACHE_FORMAT = "science-kids/opus-clip@1";
export const DEFAULT_OPUS_DIR_NAME = ".audio-opus";

// ── Silence trimming (pure) ─────────────────────────────────────────────────────────────────────
export type TrimResult = { samples: Int16Array; start: number; end: number; silent: boolean };

/**
 * Cuts the clip to [first sample with |s| > threshold - lead, last such sample + trail], then fades
 * both ends (linear, fade_ms). Nothing above the threshold (all silence): keeps lead + trail of
 * silence (200 ms), so the result is still a valid, tiny clip.
 */
export function trimSilence(samples: Int16Array, sampleRate: number, params: typeof OPUS_PARAMS.trim = OPUS_PARAMS.trim): TrimResult {
  const ms = (value: number) => Math.round((value * sampleRate) / 1000);
  let first = -1;
  let last = -1;
  for (let i = 0; i < samples.length; i++) {
    if (Math.abs(samples[i]!) > params.threshold) {
      if (first < 0) first = i;
      last = i;
    }
  }
  if (first < 0) {
    const length = Math.min(samples.length, ms(params.lead_ms) + ms(params.trail_ms));
    return { samples: new Int16Array(length), start: 0, end: length, silent: true };
  }
  const start = Math.max(0, first - ms(params.lead_ms));
  const end = Math.min(samples.length, last + 1 + ms(params.trail_ms));
  const out = Int16Array.from(samples.subarray(start, end));
  const fade = Math.min(ms(params.fade_ms), Math.floor(out.length / 2));
  for (let i = 0; i < fade; i++) {
    const gain = i / fade;
    out[i] = Math.round(out[i]! * gain);
    const j = out.length - 1 - i;
    out[j] = Math.round(out[j]! * gain);
  }
  return { samples: out, start, end, silent: false };
}

// ── Cache ────────────────────────────────────────────────────────────────────────────────────────
export type OpusEntry = {
  lang: Lang;
  src_sha256: string;
  /** Files relative to the cache dir. */
  ogg: string;
  caf: string;
  ogg_sha256: string;
  ogg_bytes: number;
  caf_sha256: string;
  caf_bytes: number;
  /** Duration of the .caf (afinfo, valid frames at 48 kHz), ms. */
  duration_ms: number;
  src_duration_ms: number;
  trim: { start_ms: number; end_ms: number; silent: boolean };
  step_version: number;
  ffmpeg: string;
};

export function opusKey(srcSha256: string): string {
  return sha256Bytes(canonicalJson({ format: OPUS_CACHE_FORMAT, src: srcSha256, params: OPUS_PARAMS, step: OPUS_STEP_VERSION }));
}

export class OpusCache {
  readonly dir: string;
  private readonly indexPath: string;
  private clips: Record<string, OpusEntry> = {};
  private savedJson = "";

  constructor(dir: string) {
    this.dir = dir;
    this.indexPath = path.join(dir, "index.json");
    if (existsSync(this.indexPath)) {
      const parsed = JSON.parse(readFileSync(this.indexPath, "utf8")) as { format: string; clips: Record<string, OpusEntry> };
      if (parsed.format !== OPUS_CACHE_FORMAT) throw new Error(`${this.indexPath}: format ${parsed.format} lạ, cần ${OPUS_CACHE_FORMAT}`);
      this.clips = parsed.clips ?? {};
      this.savedJson = this.serialize();
    }
  }

  /** Entry whose .caf and .ogg are still there with the recorded sizes; undefined = transcode. */
  usable(key: string): OpusEntry | undefined {
    const entry = this.clips[key];
    if (!entry) return undefined;
    const ok = (file: string, bytes: number) => {
      const full = path.join(this.dir, file);
      return existsSync(full) && statSync(full).size === bytes;
    };
    return ok(entry.caf, entry.caf_bytes) && ok(entry.ogg, entry.ogg_bytes) ? entry : undefined;
  }

  put(key: string, entry: OpusEntry): void {
    this.clips[key] = entry;
  }

  get size(): number {
    return Object.keys(this.clips).length;
  }

  save(): boolean {
    const json = this.serialize();
    if (json === this.savedJson) return false;
    mkdirSync(this.dir, { recursive: true });
    const partial = `${this.indexPath}.part`;
    writeFileSync(partial, json);
    renameSync(partial, this.indexPath);
    this.savedJson = json;
    return true;
  }

  private serialize(): string {
    const clips: Record<string, OpusEntry> = {};
    for (const key of Object.keys(this.clips).sort()) clips[key] = this.clips[key]!;
    return `${JSON.stringify({ format: OPUS_CACHE_FORMAT, clips }, null, 2)}\n`;
  }
}

// ── ffmpeg ───────────────────────────────────────────────────────────────────────────────────────
const FFMPEG_BASE = ["-hide_banner", "-loglevel", "error", "-y"];
/** Output options: bitexact muxer (fixed Ogg serial, no encoder tag) and codec, no metadata. */
const BITEXACT = ["-map_metadata", "-1", "-fflags", "+bitexact", "-flags:a", "+bitexact"];

/** One decode, two outputs (same encoder options each): the .ogg and the .caf. */
export function opusEncodeArgs(input: string, oggOutput: string, cafOutput: string): string[] {
  const { codec, bitrate, application, channels } = OPUS_PARAMS.encode;
  const output = (file: string) => [...BITEXACT, "-c:a", codec, "-b:a", bitrate, "-application", application, "-ac", String(channels), file];
  return [...FFMPEG_BASE, "-i", input, ...output(oggOutput), ...output(cafOutput)];
}

/** Reads framesPerPacket from the CAF `desc` chunk (caff header, then chunks: type 4 B, size 8 B BE). */
export function cafFramesPerPacket(bytes: Buffer): number {
  if (bytes.length < 12 || bytes.toString("latin1", 0, 4) !== "caff") throw new Error("không phải file caf");
  let offset = 8;
  while (offset + 12 <= bytes.length) {
    const type = bytes.toString("latin1", offset, offset + 4);
    const size = Number(bytes.readBigUInt64BE(offset + 4));
    if (type === "desc") {
      if (size < 32 || offset + 12 + 32 > bytes.length) throw new Error("chunk desc caf hỏng");
      return bytes.readUInt32BE(offset + 12 + 20);
    }
    offset += 12 + size;
  }
  throw new Error("caf không có chunk desc");
}

let ffmpegVersionCache: string | undefined;
export async function ffmpegVersion(): Promise<string> {
  if (ffmpegVersionCache) return ffmpegVersionCache;
  const { stdout } = await run("ffmpeg", ["-version"]);
  ffmpegVersionCache = stdout.split("\n")[0]!.replace(/^ffmpeg version\s+/, "").split(" ")[0]!;
  return ffmpegVersionCache;
}

/** Fails early if ffmpeg is missing or has no libopus / caf muxer. */
export async function requireOpusTools(): Promise<void> {
  try {
    const { stdout } = await run("ffmpeg", ["-hide_banner", "-encoders"]);
    if (!/\blibopus\b/.test(stdout)) throw new Error("ffmpeg không có libopus (brew install ffmpeg)");
    const muxers = await run("ffmpeg", ["-hide_banner", "-muxers"]);
    if (!/\bcaf\b/.test(muxers.stdout)) throw new Error("ffmpeg không có muxer caf");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") throw new Error('thiếu công cụ "ffmpeg": brew install ffmpeg');
    throw error;
  }
}

/** m4a (read only) -> {ogg, caf} files at the given paths. Returns durations and trim info. */
export async function transcodeClip(m4aPath: string, oggPath: string, cafPath: string): Promise<{ duration_ms: number; src_duration_ms: number; trim: OpusEntry["trim"] }> {
  const work = mkdtempSync(path.join(tmpdir(), "sk-opus-"));
  try {
    const decoded = path.join(work, "src.wav");
    await decodeToWav(m4aPath, decoded);
    const { data, sampleRate } = pcm16FromWav(readFileSync(decoded));
    const pcm = new Int16Array(data.buffer.slice(data.byteOffset, data.byteOffset + data.length - (data.length % 2)));
    const trimmed = trimSilence(pcm, sampleRate);
    const trimmedWav = path.join(work, "trim.wav");
    writeFileSync(trimmedWav, wavFromPcm16(Buffer.from(trimmed.samples.buffer, trimmed.samples.byteOffset, trimmed.samples.byteLength), sampleRate));
    mkdirSync(path.dirname(oggPath), { recursive: true });
    mkdirSync(path.dirname(cafPath), { recursive: true });
    const oggTmp = path.join(work, "out.ogg");
    const cafTmp = path.join(work, "out.caf");
    await run("ffmpeg", opusEncodeArgs(trimmedWav, oggTmp, cafTmp));
    const frames = cafFramesPerPacket(readFileSync(cafTmp));
    if (frames !== CAF_OPUS_FRAMES_PER_PACKET) throw new Error(`${m4aPath}: caf có ${frames} frames/packet, cần ${CAF_OPUS_FRAMES_PER_PACKET}`);
    const duration = await durationMs(cafTmp);
    renameSync(oggTmp, oggPath);
    renameSync(cafTmp, cafPath);
    return {
      duration_ms: duration,
      src_duration_ms: Math.round((pcm.length / sampleRate) * 1000),
      trim: { start_ms: Math.round((trimmed.start / sampleRate) * 1000), end_ms: Math.round((trimmed.end / sampleRate) * 1000), silent: trimmed.silent },
    };
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

// ── Swap guard + batch ───────────────────────────────────────────────────────────────────────────
/** Free swap in GB from `sysctl vm.swapusage`, or undefined when unreadable. */
export async function freeSwapGb(): Promise<number | undefined> {
  try {
    const { stdout } = await run("sysctl", ["-n", "vm.swapusage"]);
    const match = stdout.match(/free = ([\d.]+)([MG])/);
    if (!match) return undefined;
    return Number(match[1]) / (match[2] === "G" ? 1 : 1024);
  } catch {
    return undefined;
  }
}

export type OpusJob = { lang: Lang; srcSha256: string; srcFile: string };
export type EnsureOptions = {
  concurrency?: number;
  minFreeSwapGb?: number;
  /** Pause check every N clips. */
  swapCheckEvery?: number;
  log?: (line: string) => void;
  sleep?: (ms: number) => Promise<void>;
  /** Test hook: replaces the free-swap reading. */
  readFreeSwap?: () => Promise<number | undefined>;
};

/**
 * Makes sure every job has a usable cache entry (transcodes the missing ones, `concurrency` at a time,
 * pausing while free swap < minFreeSwapGb) and returns key -> entry for every job.
 */
export async function ensureOpus(cache: OpusCache, jobs: OpusJob[], options: EnsureOptions = {}): Promise<Map<string, OpusEntry>> {
  const log = options.log ?? (() => {});
  const concurrency = options.concurrency ?? 6;
  const minFree = options.minFreeSwapGb ?? 0.5;
  const checkEvery = options.swapCheckEvery ?? 100;
  const sleep = options.sleep ?? ((ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms)));
  const readSwap = options.readFreeSwap ?? freeSwapGb;
  const result = new Map<string, OpusEntry>();
  const todo: { key: string; job: OpusJob }[] = [];
  for (const job of jobs) {
    const key = opusKey(job.srcSha256);
    if (result.has(key)) continue;
    const hit = cache.usable(key);
    if (hit) result.set(key, hit);
    else todo.push({ key, job });
  }
  if (todo.length === 0) return result;
  await requireOpusTools();
  const ffmpeg = await ffmpegVersion();
  log(`Chuyển mã Opus: ${todo.length} clip cần làm, ${result.size} đã có trong cache`);
  let next = 0;
  let done = 0;
  const started = Date.now();
  const guard = async () => {
    for (;;) {
      const free = await readSwap();
      if (free === undefined || free >= minFree) return;
      log(`  swap trống ${free.toFixed(2)} GB < ${minFree} GB: tạm dừng 30 s`);
      await sleep(30_000);
    }
  };
  const worker = async () => {
    for (;;) {
      const index = next++;
      if (index >= todo.length) return;
      if (index % checkEvery === 0) await guard();
      const { key, job } = todo[index]!;
      const ogg = `ogg/${key}.ogg`;
      const caf = `caf/${key}.caf`;
      const info = await transcodeClip(job.srcFile, path.join(cache.dir, ogg), path.join(cache.dir, caf));
      const oggBytes = readFileSync(path.join(cache.dir, ogg));
      const cafBytes = readFileSync(path.join(cache.dir, caf));
      const entry: OpusEntry = {
        lang: job.lang,
        src_sha256: job.srcSha256,
        ogg,
        caf,
        ogg_sha256: sha256Bytes(oggBytes),
        ogg_bytes: oggBytes.length,
        caf_sha256: sha256Bytes(cafBytes),
        caf_bytes: cafBytes.length,
        duration_ms: info.duration_ms,
        src_duration_ms: info.src_duration_ms,
        trim: info.trim,
        step_version: OPUS_STEP_VERSION,
        ffmpeg,
      };
      cache.put(key, entry);
      result.set(key, entry);
      done++;
      if (done % 1000 === 0) {
        cache.save();
        const rate = done / ((Date.now() - started) / 1000);
        log(`  ${done}/${todo.length} clip (${rate.toFixed(1)} clip/s)`);
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, todo.length) }, worker));
  cache.save();
  return result;
}
