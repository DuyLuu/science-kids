// SK-120: pack pictures as WebP. The pack JPEG of SK-033 (content/.images, longest edge 1024, q82, READ ONLY) ->
// WebP lossy at a size and quality that depend on the roles the picture plays in the lessons. Derived cache outside
// git (content/.images-webp/), keyed by sha256(source JPEG bytes + longest edge + quality + parameters + step version).
//
// Chốt phương án (pm + designer 06/12, ticket SK-120):
//   - one asset, one size: the MAX over every role that refers to it (a picture used as a vocab icon and as a
//     learn group picture is 800 px);
//   - 800 px: learn groups/paragraphs, experiment steps, open response, arrange background, cover;
//     640 px: question pictures (quiz, warm-up), option pictures, Play sort cards, collectible cards;
//     512 px: vocab, arrange cards, Play baskets, word banks, sequence items, chart bars;
//   - quality: real pictures (and composed ones) 80 at 800 px, 75 at 640/512; drawn paper-cut pictures (own, "drawn") 85;
//   - 8-bit sRGB, no alpha (flattened on the processing background), no metadata, never enlarged.
// Source is the cache JPEG (the downloaded originals are not kept; own/composed originals are almost all <= 1024 px).
import { existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { sha256Bytes } from "./audio.ts";
import { canonicalJson } from "./cache.ts";
import { freeSwapGb } from "./audio-opus.ts";
import { PROCESS } from "./images/selection.ts";

/** Part of the cache key: bump when the pipeline code changes the output for the same parameters. */
export const WEBP_STEP_VERSION = 1;
export const WEBP_CACHE_FORMAT = "science-kids/webp-image@1";
export const DEFAULT_WEBP_DIR_NAME = ".images-webp";

export const WEBP_PARAMS = {
  codec: "webp-lossy",
  effort: 4,
  smart_subsample: false,
  colourspace: "srgb",
  depth: 8,
  alpha: false,
  metadata: false,
  kernel: "lanczos3",
} as const;

export type ImageKind = "real" | "drawn";
export type SizeTier = 800 | 640 | 512;
export const SIZE_TIERS: readonly SizeTier[] = [800, 640, 512];

/** Quality per kind and tier (designer 06/12). */
export function webpQuality(kind: ImageKind, edge: number): number {
  if (kind === "drawn") return 85;
  return edge >= 800 ? 80 : 75;
}

// ── Roles (pure) ─────────────────────────────────────────────────────────────────────────────────
// JSON pointer with array indexes replaced by "*": /learn/0/groups/2/image -> /learn/{*}/groups/{*}/image (star = any index).
export function normalizePointer(pointer: string): string {
  return pointer.replace(/\/\d+(?=\/|$)/g, "/*");
}

// Pointer pattern (normalized) -> longest edge of the role. Patterns are exact, order does not matter.
export const ROLE_EDGES: Record<string, SizeTier> = {
  // 800: large frames on iPad (learn picture, reading, experiment, open response, arrange board background, cover)
  "/learn/*/groups/*/image": 800,
  "/learn/*/paragraphs/*/image": 800,
  "/experiment/steps/*/image": 800,
  "/open_response/image": 800,
  "/play/background_image": 800,
  // 640: question pictures, option pictures, Play sort cards, collectible cards
  "/quiz/*/image": 640,
  "/warmup/*/image": 640,
  "/quiz/*/options/*/image": 640,
  "/warmup/*/options/*/image": 640,
  "/learn/*/stop_and_think/options/*/image": 640,
  "/experiment/predict/options/*/image": 640,
  "/experiment/observe/options/*/image": 640,
  "/play/items/*/image": 640,
  "/reward/collectible/image": 640,
  // 512: vocab, arrange cards, Play baskets, word banks, sequence, chart bars
  "/vocab/*/image": 512,
  "/play/cards/*/image": 512,
  "/play/groups/*/image": 512,
  "/quiz/*/bank/*/image": 512,
  "/warmup/*/bank/*/image": 512,
  "/quiz/*/items/*/image": 512,
  "/quiz/*/cards/*/image": 512,
  "/quiz/*/chart/bars/*/image": 512,
};

/** Cover (lesson cover_image) picture: same frame as the learn picture. */
export const COVER_EDGE: SizeTier = 800;

/** Edge of one role; a pointer the table does not know gets the largest tier (never blurrier than the design). */
export function roleEdge(pointer: string): SizeTier {
  return ROLE_EDGES[normalizePointer(pointer)] ?? 800;
}

/** One asset, one size: the largest edge over every role. No role at all: 800. */
export function assetEdge(edges: readonly number[]): SizeTier {
  const max = edges.length === 0 ? 800 : Math.max(...edges);
  return ([...SIZE_TIERS].sort((x, y) => x - y).find((tier) => tier >= max) ?? 800) as SizeTier;
}

/** Collects roles per asset hash: add(sha, pointer) per Image, bump(sha, edge) for covers. */
export class RoleSizes {
  private readonly edges = new Map<string, number[]>();
  add(sha: string, pointer: string): void {
    this.bump(sha, roleEdge(pointer));
  }
  bump(sha: string, edge: number): void {
    const list = this.edges.get(sha) ?? [];
    list.push(edge);
    this.edges.set(sha, list);
  }
  edgeOf(sha: string): SizeTier {
    return assetEdge(this.edges.get(sha) ?? []);
  }
  roleCount(sha: string): number {
    return this.edges.get(sha)?.length ?? 0;
  }
}

// ── Cache ────────────────────────────────────────────────────────────────────────────────────────
export type WebpEntry = {
  src_sha256: string;
  /** File relative to the cache dir: webp/<key>.webp */
  file: string;
  sha256: string;
  bytes: number;
  width: number;
  height: number;
  max_edge: number;
  quality: number;
  kind: ImageKind;
  step_version: number;
  sharp: string;
};

export function webpKey(srcSha256: string, edge: number, quality: number): string {
  return sha256Bytes(canonicalJson({ format: WEBP_CACHE_FORMAT, src: srcSha256, edge, quality, params: WEBP_PARAMS, step: WEBP_STEP_VERSION }));
}

export class WebpCache {
  readonly dir: string;
  private readonly indexPath: string;
  private images: Record<string, WebpEntry> = {};
  private savedJson = "";

  constructor(dir: string) {
    this.dir = dir;
    this.indexPath = path.join(dir, "index.json");
    if (existsSync(this.indexPath)) {
      const parsed = JSON.parse(readFileSync(this.indexPath, "utf8")) as { format: string; images: Record<string, WebpEntry> };
      if (parsed.format !== WEBP_CACHE_FORMAT) throw new Error(`${this.indexPath}: format ${parsed.format} lạ, cần ${WEBP_CACHE_FORMAT}`);
      this.images = parsed.images ?? {};
      this.savedJson = this.serialize();
    }
  }

  /** Entry whose file is still there with the recorded size; undefined = encode. */
  usable(key: string): WebpEntry | undefined {
    const entry = this.images[key];
    if (!entry) return undefined;
    const full = path.join(this.dir, entry.file);
    return existsSync(full) && statSync(full).size === entry.bytes ? entry : undefined;
  }

  put(key: string, entry: WebpEntry): void {
    this.images[key] = entry;
  }

  get size(): number {
    return Object.keys(this.images).length;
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
    const images: Record<string, WebpEntry> = {};
    for (const key of Object.keys(this.images).sort()) images[key] = this.images[key]!;
    return `${JSON.stringify({ format: WEBP_CACHE_FORMAT, images }, null, 2)}\n`;
  }
}

// ── Encode ───────────────────────────────────────────────────────────────────────────────────────
/** RIFF....WEBP magic. */
export function isWebp(bytes: Buffer): boolean {
  return bytes.length >= 12 && bytes.toString("latin1", 0, 4) === "RIFF" && bytes.toString("latin1", 8, 12) === "WEBP";
}

/** JPEG bytes -> WebP lossy: longest edge <= edge (never enlarged), 8-bit sRGB, no alpha, no metadata. */
export async function encodeWebp(input: Buffer, edge: number, quality: number): Promise<{ bytes: Buffer; width: number; height: number }> {
  const out = await sharp(input)
    .rotate()
    .flatten({ background: PROCESS.alpha_background })
    .resize({ width: edge, height: edge, fit: "inside", withoutEnlargement: true, kernel: WEBP_PARAMS.kernel })
    .toColourspace(WEBP_PARAMS.colourspace)
    .webp({ quality, effort: WEBP_PARAMS.effort, smartSubsample: WEBP_PARAMS.smart_subsample })
    .toBuffer({ resolveWithObject: true });
  if (!isWebp(out.data)) throw new Error("sharp không ghi ra WebP");
  return { bytes: out.data, width: out.info.width, height: out.info.height };
}

export type WebpJob = { srcSha256: string; srcFile: string; edge: number; kind: ImageKind };
export type EnsureWebpOptions = {
  concurrency?: number;
  minFreeSwapGb?: number;
  swapCheckEvery?: number;
  log?: (line: string) => void;
  sleep?: (ms: number) => Promise<void>;
  readFreeSwap?: () => Promise<number | undefined>;
};

/** Makes sure every job has a usable cache entry; returns webpKey -> entry. Sequential-ish (default 3 at a time), pauses while free swap is low. */
export async function ensureWebp(cache: WebpCache, jobs: WebpJob[], options: EnsureWebpOptions = {}): Promise<Map<string, WebpEntry>> {
  const log = options.log ?? (() => {});
  const concurrency = options.concurrency ?? 3;
  const minFree = options.minFreeSwapGb ?? 0.5;
  const checkEvery = options.swapCheckEvery ?? 100;
  const sleep = options.sleep ?? ((ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms)));
  const readSwap = options.readFreeSwap ?? freeSwapGb;
  const result = new Map<string, WebpEntry>();
  const todo: { key: string; job: WebpJob; quality: number }[] = [];
  for (const job of jobs) {
    const quality = webpQuality(job.kind, job.edge);
    const key = webpKey(job.srcSha256, job.edge, quality);
    if (result.has(key)) continue;
    const hit = cache.usable(key);
    if (hit) result.set(key, hit);
    else todo.push({ key, job, quality });
  }
  if (todo.length === 0) return result;
  log(`Chuyển WebP: ${todo.length} ảnh cần làm, ${result.size} đã có trong cache`);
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
      const { key, job, quality } = todo[index]!;
      const source = readFileSync(job.srcFile);
      if (sha256Bytes(source) !== job.srcSha256) throw new Error(`${job.srcFile}: sha256 không khớp ${job.srcSha256.slice(0, 12)}…`);
      const encoded = await encodeWebp(source, job.edge, quality);
      const file = `webp/${key}.webp`;
      const full = path.join(cache.dir, file);
      mkdirSync(path.dirname(full), { recursive: true });
      const partial = `${full}.part`;
      writeFileSync(partial, encoded.bytes);
      renameSync(partial, full);
      const entry: WebpEntry = {
        src_sha256: job.srcSha256,
        file,
        sha256: sha256Bytes(encoded.bytes),
        bytes: encoded.bytes.length,
        width: encoded.width,
        height: encoded.height,
        max_edge: job.edge,
        quality,
        kind: job.kind,
        step_version: WEBP_STEP_VERSION,
        sharp: sharp.versions.sharp,
      };
      cache.put(key, entry);
      result.set(key, entry);
      done++;
      if (done % 500 === 0) {
        cache.save();
        const rate = done / ((Date.now() - started) / 1000);
        log(`  ${done}/${todo.length} ảnh (${rate.toFixed(1)} ảnh/s)`);
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, todo.length) }, worker));
  cache.save();
  return result;
}
