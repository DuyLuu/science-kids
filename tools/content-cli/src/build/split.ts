// SK-123: split a built pack into `bundle/` (shipped inside the app) and `remote/` (the whole tree, pushed to R2).
// Pure functions only (no I/O besides loadBundleConfig), so the split rule is unit-tested without building a pack.
import { readFileSync } from "node:fs";
import { sha256Bytes } from "../audio.ts";

/** tools/content-cli/bundle-topics.json: `{ "topics": ["<slug>", ...] }`. */
export const BUNDLE_CONFIG_FILE = "bundle-topics.json";
const SHA256 = /^[0-9a-f]{64}$/;

/** One row of files.json: path relative to the pack root. */
export type TopicFile = { path: string; sha256: string; bytes: number };
export type FilesJson = { topic_id: string; version: string; files: TopicFile[] };
type AssetRef = { sha256: string; path: string; size: number };

export function filesPathOf(topicId: string, version: string): string {
  return `topics/${topicId}/${version}/files.json`;
}

/** Slugs of the bundled topics from a config file; throws a readable error on a bad file. */
export function loadBundleConfig(file: string): string[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    throw new Error(`${file}: ${(error as Error).message}`);
  }
  const topics = (parsed as { topics?: unknown } | null)?.topics;
  if (!Array.isArray(topics) || topics.length === 0 || topics.some((slug) => typeof slug !== "string" || slug === "")) {
    throw new Error(`${file}: cần { "topics": ["<slug>", ...] } với ít nhất một slug`);
  }
  if (new Set(topics).size !== topics.length) throw new Error(`${file}: slug trùng nhau`);
  return topics as string[];
}

/** Slugs -> topic ids; an unknown or ambiguous slug is an error (never silently dropped). */
export function resolveBundleTopics(slugs: string[], topics: { id: string; slug: string; age_group: string }[]): { ids: Set<string>; error?: string } {
  const ids = new Set<string>();
  for (const slug of slugs) {
    const found = topics.filter((topic) => topic.slug === slug);
    if (found.length === 0) return { ids, error: `chủ đề đóng sẵn "${slug}" không có trong input của build` };
    if (found.length > 1) return { ids, error: `slug "${slug}" trùng ở nhiều chủ đề (${found.map((topic) => topic.age_group).join(", ")})` };
    ids.add(found[0]!.id);
  }
  return { ids };
}

/** Every asset hash a document refers to: any string that is a known asset sha256 (audio.<lang>, Image.asset, cover_image.asset). */
export function assetHashesIn(document: unknown, assets: ReadonlyMap<string, unknown>, into = new Set<string>()): Set<string> {
  const walk = (node: unknown) => {
    if (typeof node === "string") {
      if (SHA256.test(node) && assets.has(node)) into.add(node);
    } else if (Array.isArray(node)) {
      for (const child of node) walk(child);
    } else if (node && typeof node === "object") {
      for (const child of Object.values(node)) walk(child);
    }
  };
  walk(document);
  return into;
}

/**
 * files.json of one topic version: its pack.json and every asset it uses (an asset shared with another topic is
 * listed again; the app skips a file it already has, by sha). Sorted by path so the bytes are stable.
 */
export function buildFilesJson(topicId: string, version: string, pack: { path: string; text: string }, hashes: Iterable<string>, assets: ReadonlyMap<string, AssetRef>): FilesJson {
  const files: TopicFile[] = [{ path: pack.path, sha256: sha256Bytes(pack.text), bytes: Buffer.byteLength(pack.text) }];
  for (const hash of hashes) {
    const asset = assets.get(hash)!;
    files.push({ path: asset.path, sha256: asset.sha256, bytes: asset.size });
  }
  files.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  return { topic_id: topicId, version, files };
}

/** download_bytes of the manifest: pack.json + assets (files.json itself not counted). */
export const downloadBytes = (filesJson: FilesJson): number => filesJson.files.reduce((sum, file) => sum + file.bytes, 0);
