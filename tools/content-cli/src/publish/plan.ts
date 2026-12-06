// SK-123: what `publish` pushes: the files of <pack>/remote in upload order, with the headers each one gets,
// after checking the tree against its own manifest and files.json (so a broken build is never uploaded).
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { CATALOG_PATH, listFiles } from "../build/command.ts";

export type Group = "asset" | "topic" | "manifest";
export type PlanFile = { key: string; group: Group; bytes: number; sha256: string; contentType: string; cacheControl: string };

const IMMUTABLE = "public, max-age=31536000, immutable";
const MANIFEST_CACHE = "public, max-age=300";
const CONTENT_TYPES: Record<string, string> = {
  ".caf": "audio/x-caf",
  ".webp": "image/webp",
  ".m4a": "audio/mp4",
  ".jpg": "image/jpeg",
  ".json": "application/json",
};

export function contentTypeOf(key: string): string {
  return CONTENT_TYPES[path.extname(key).toLowerCase()] ?? "application/octet-stream";
}
/** Names of assets, pack.json and files.json carry a hash or a version (immutable); only the manifest changes in place. */
export function cacheControlOf(key: string): string {
  return key === CATALOG_PATH ? MANIFEST_CACHE : IMMUTABLE;
}
export function groupOf(key: string): Group {
  return key === CATALOG_PATH ? "manifest" : key.startsWith("assets/") ? "asset" : "topic";
}
const sha256File = (file: string) => createHash("sha256").update(readFileSync(file)).digest("hex");

/** The directory to publish: `<pack>/remote` of a split build. */
export function remoteDirOf(pack: string): { dir?: string; error?: string } {
  const remote = path.join(pack, "remote");
  if (existsSync(path.join(remote, CATALOG_PATH))) return { dir: remote };
  if (existsSync(path.join(pack, CATALOG_PATH))) return { error: `${pack} là gói phẳng (không có remote/); chạy build với --split trước` };
  return { error: `không có ${path.join(remote, CATALOG_PATH)}; chạy build --split trước hoặc chỉ --pack tới thư mục tách gói` };
}

type ManifestShape = { topics: { id: string; files_path?: string; files_sha256?: string; download_bytes?: number; path: string; sha256: string }[] };
type FilesShape = { files: { path: string; sha256: string; bytes: number }[] };

/** Plan = remote files, assets first, then pack.json + files.json, the manifest last. Throws a readable Error when the tree is inconsistent. */
export function planRemote(dir: string): PlanFile[] {
  const manifest = JSON.parse(readFileSync(path.join(dir, CATALOG_PATH), "utf8")) as ManifestShape;
  const listed = new Map<string, { sha256: string; bytes: number }>();
  for (const topic of manifest.topics) {
    if (!topic.files_path || !topic.files_sha256) throw new Error(`manifest: chủ đề ${topic.id} không có files_path/files_sha256 (gói chưa build --split)`);
    const filesFile = path.join(dir, topic.files_path);
    if (!existsSync(filesFile)) throw new Error(`thiếu ${topic.files_path}`);
    if (sha256File(filesFile) !== topic.files_sha256) throw new Error(`${topic.files_path}: sha256 không khớp manifest.files_sha256`);
    listed.set(topic.files_path, { sha256: topic.files_sha256, bytes: statSync(filesFile).size });
    const files = (JSON.parse(readFileSync(filesFile, "utf8")) as FilesShape).files;
    let total = 0;
    for (const file of files) {
      total += file.bytes;
      const previous = listed.get(file.path);
      if (previous && (previous.sha256 !== file.sha256 || previous.bytes !== file.bytes)) throw new Error(`${file.path}: hai files.json ghi sha256 hoặc bytes khác nhau`);
      listed.set(file.path, { sha256: file.sha256, bytes: file.bytes });
    }
    if (topic.download_bytes !== undefined && topic.download_bytes !== total) throw new Error(`${topic.id}: manifest.download_bytes ${topic.download_bytes} khác tổng files.json ${total}`);
  }
  const onDisk = listFiles(dir).filter((key) => key !== CATALOG_PATH);
  const missing = [...listed.keys()].filter((key) => !onDisk.includes(key));
  if (missing.length > 0) throw new Error(`thiếu ${missing.length} file trong remote/ (vd ${missing[0]})`);
  const known = new Set(listed.keys());
  const stray = onDisk.filter((key) => !known.has(key));
  if (stray.length > 0) throw new Error(`remote/ có ${stray.length} file không nằm trong files.json nào (vd ${stray[0]})`);
  const files: PlanFile[] = [];
  for (const key of onDisk) {
    const want = listed.get(key)!;
    const file = path.join(dir, key);
    if (statSync(file).size !== want.bytes || sha256File(file) !== want.sha256) throw new Error(`${key}: file thật không khớp files.json`);
    files.push({ key, group: groupOf(key), bytes: want.bytes, sha256: want.sha256, contentType: contentTypeOf(key), cacheControl: cacheControlOf(key) });
  }
  const manifestFile = path.join(dir, CATALOG_PATH);
  files.push({ key: CATALOG_PATH, group: "manifest", bytes: statSync(manifestFile).size, sha256: sha256File(manifestFile), contentType: contentTypeOf(CATALOG_PATH), cacheControl: cacheControlOf(CATALOG_PATH) });
  const rank: Record<Group, number> = { asset: 0, topic: 1, manifest: 2 };
  return files.sort((a, b) => rank[a.group] - rank[b.group] || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
}
