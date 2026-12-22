// `content-cli build`: topic + lesson JSON (output of tts, with audio.<lang>) + cached clips ->
// a content pack laid out as technical-plan.md B4.3:
//   <out>/catalog/v1/manifest.json
//   <out>/topics/<topic_id>/<version>/pack.json
//   <out>/assets/<sha256>.caf     (SK-119: Opus 16 kbps in CAF, silence trimmed; --audio-format m4a keeps the
//                                  source AAC clips as assets/<sha256>.m4a. The audio.<lang> hash in pack.json is
//                                  then the sha256 of the .caf, not of the source m4a.)
//   <out>/assets/<sha256>.webp    (SK-120: WebP lossy, size by role, quality by kind; --image-format jpeg keeps the
//                                  SK-033 JPEGs as assets/<sha256>.jpg. The image hash in pack.json is then the sha256 of
//                                  the .webp.) Source pictures (SK-033: pictures chosen in content/images/…, fetched into content/.images;
//                                  composed pictures from content/images/composed/…, own pictures from
//                                  content/images/own/…, dev 10/11)
// SK-123 (--split / --bundle-topics / --bundle-config): <out>/remote/ = the tree above for every topic + topics/<id>/<version>/files.json
//   (pack.json + every asset of the topic, sha256 + bytes), <out>/bundle/ = the same layout holding only the bundled topics and the
//   audio the manifest itself names (topic titles). Both carry the same manifest.json (bundled, files_path, files_sha256, download_bytes per topic).
// Read only on the inputs, the clip cache, the image selection files and the image cache. Same
// inputs -> same bytes everywhere except manifest.generated_at.
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { validateDocuments } from "@science-kids/content-schema/validate";
import { maxAppVersion } from "../app-version.ts";
import { sha256Bytes } from "../audio.ts";
import { AudioCache, canonicalJson, type ClipEntry } from "../cache.ts";
import { DEFAULT_OPUS_DIR_NAME, ensureOpus, opusKey, OpusCache, type OpusJob } from "../audio-opus.ts";
import { COVER_EDGE, DEFAULT_WEBP_DIR_NAME, ensureWebp, RoleSizes, webpKey, webpQuality, WebpCache, type WebpJob } from "../images-webp.ts";
import { displayPointer, getAt } from "../json-pointer.ts";
import { collectSpoken, locateCommon, type ContentKind, type Lang, type SpokenNode } from "../spoken.ts";
import { checkAgeRules, formatIssue, IMAGE_WARNING_CODES, issueText } from "../validate/age-rules.ts";
import { QUIZ_LINT_CODES } from "../validate/quiz-lint.ts";
import { DEFAULT_IMAGE_CACHE_DIR, ImageCache, isComposedEntry, isOwnEntry, isSourceEntry, type Change, type ImageEntry } from "../images/cache.ts";
import { sameCredit } from "../images/fetch.ts";
import {
  composedCacheKey,
  composedCredit,
  creditOf,
  DEFAULT_SELECTION_DIR,
  imageCacheKey,
  isOwnCredit,
  ownCacheKey,
  ownCredit,
  partCredit,
  partCreditOf,
  sameComposedCredit,
  sameOwnCredit,
  SelectionSet,
  selectionFileFor,
  type Credit,
  type OwnCredit,
  type PartCredit,
  type Selection,
} from "../images/selection.ts";
import { duplicateKeys, imageRefs, legacyTrayKeyRefs } from "../images/slots.ts";
import { aspectWarnings, aspectWarningText, loadSlotTable, type AspectSource, type SizedRef, type SlotTable } from "../images/aspect.ts";
import { countUsageWarning, usageCountsText, usedImage } from "../images/aspect-report.ts";
import { imageMaxPerRun, imageUsageWarnings, usageWarningText, type UsedImage } from "../images/usage.ts";
import { AGE_GROUPS, authoringOf, loadRules, type Rules } from "./rules.ts";
import { buildReportIndex, checkReportIndex, issueLine, REPORT_INDEX_PATH, reportIndexText } from "./report-index.ts";
import { assetHashesIn, buildFilesJson, downloadBytes, filesPathOf, resolveBundleTopics, type FilesJson } from "./split.ts";

export const CATALOG_PATH = "catalog/v1/manifest.json";
/** Hex characters kept of a sha256 for `version` and `content_version`. */
const VERSION_LENGTH = 12;
const PACK_ENTRIES = new Set(["catalog", "topics", "assets"]);
const SPLIT_ENTRIES = new Set(["bundle", "remote"]);
const IGNORED_ENTRIES = new Set([".DS_Store"]);
/**
 * SK-078: lowest app version of every topic of a pack built by this content-cli. A lesson may have no
 * `play` key now; apps before 0.2.0 decode `play` as required and would fail on it, and they skip a
 * topic whose min_app_version is higher than their own (ContentPack.appTooOld) instead. iOS
 * MARKETING_VERSION 0.1.0 -> 0.2.0 ships the optional play (ios-dev, SK-078). Raised again only by a
 * later format change; --min-app-version and block min_app_version can only raise it.
 * SK-080 (dev 29/11): arrange_board (app 0.3.0) does not raise this floor. An app before 0.3.0 still
 * decodes such a pack (unknown Chơi / question -> skipped), so it is a per-format gate like SK-026:
 * build refuses the pack (format_not_rendered) until it runs with --min-app-version 0.3.0.
 */
export const PACK_MIN_APP_VERSION = "0.2.0";

export type BuildOptions = {
  files: string[];
  out: string;
  cacheDir: string;
  rulesFile: string;
  minAppVersion: string;
  /**
   * Languages every Spoken must have a clip for (default ["en"]). `--require-lang en,vi` once every
   * lesson in the pack has VI audio (SK-024); an audio.vi that is present is always checked.
   */
  requireLangs?: Lang[];
  /** SK-033: image selection files, default content/images (<age_group>/<topic_slug>/<lesson_slug>.json). */
  selectionDir?: string;
  /** SK-033: processed pictures + index.json written by `images fetch`, default content/.images (read only). */
  imageCacheDir?: string;
  /** --require-assets: every Image must get a picture (else an error per Image). */
  requireAssets?: boolean;
  /** SK-119: "caf" (default) = trim silence + Opus in .caf; "m4a" = copy the cached AAC clips as they are. */
  audioFormat?: "caf" | "m4a";
  /** SK-119: derived Opus cache (default content/.audio-opus, next to the clip cache dir). */
  opusDir?: string;
  /** SK-119: parallel ffmpeg jobs for the transcode (default 6). */
  opusConcurrency?: number;
  /** SK-120: "webp" (default) = WebP lossy by role; "jpeg" = the SK-033 JPEGs as they are. */
  imageFormat?: "webp" | "jpeg";
  /** SK-120: derived WebP cache (default content/.images-webp, next to the image cache dir). */
  webpDir?: string;
  /** SK-120: parallel encodes (default 3). */
  webpConcurrency?: number;
  /** SK-120: pause the encode while free swap is below this many GB (default 0.5). */
  minFreeSwapGb?: number;
  /**
   * SK-123: slugs of the topics shipped inside the app. Given: `--out` gets `bundle/` (manifest + those topics + the
   * manifest's own audio) and `remote/` (the whole tree + a files.json per topic version) instead of one flat pack.
   * Absent: the flat pack of SK-015 (no files.json, no new manifest fields).
   */
  bundleTopics?: string[];
  /** Paths are printed relative to this. */
  display: (target: string) => string;
  /** Slot ratios for the picture-shape warning (Duy 13/11, SK-043), default tools/content-cli/image-slots.json. */
  slotTable?: SlotTable;
};

type Doc = Record<string, unknown> & { kind: ContentKind; id: string };
type Input = { path: string; display: string; text: string; data: Doc };
type Problem = { file: string; pointer: string; message: string };
type AudioRef = { input: Input; pointer: string; lang: Lang; hash: string; en: string };
type AudioAsset = { sha256: string; size: number; kind: "audio"; lang: Lang; path: string; /** SK-119: only for .caf. */ duration_ms?: number; bytes: Buffer };
/** SK-033 contract: credit = title, author, license, license_url, source, source_url (+ changes: what fetch did to the source picture). */
export type ImageCredit = Credit & { changes: Change[] };
/**
 * Composed picture (SK-033 dev 10/11): title, author "Science Kids", license (the strictest of
 * the parts), license_url, source "composed", changes (always has "composed"), parts (credit of each source picture).
 */
export type ComposedImageCredit = { title: string; author: string; license: string; license_url: string; source: "composed"; changes: Change[]; parts: PartCredit[] };
/**
 * Own picture (SK-033 dev 10/11): title, author "Science Kids", license "Science Kids", license_url "",
 * source "Science Kids", changes [<method>] ("drawn"). No source_url.
 */
export type OwnImageCredit = OwnCredit & { changes: Change[] };
type ImageSource = { file: string; kind: "real" | "drawn" };
/** `alpha` (SK-188): a transparent scene layer, already a WebP in the cache; it skips the JPEG -> WebP step. */
type ImageAsset = { sha256: string; size: number; kind: "image"; path: string; width: number; height: number; credit: ImageCredit | ComposedImageCredit | OwnImageCredit; bytes: Buffer; alpha?: true };
type Asset = AudioAsset | ImageAsset;
type WithoutBytes<T> = T extends unknown ? Omit<T, "bytes"> : never;

export type ManifestTopic = {
  id: string;
  slug: string;
  age_group: string;
  order: number;
  title: SpokenNode;
  is_free: boolean;
  version: string;
  path: string;
  sha256: string;
  size: number;
  min_app_version: string;
  /** SK-123, only in a split build. true = the topic's files are inside `bundle/` (shipped with the app). */
  bundled?: boolean;
  /** SK-123: `topics/<id>/<version>/files.json` and its sha256. */
  files_path?: string;
  files_sha256?: string;
  /** SK-123: bytes of pack.json + every asset the topic uses (what the app downloads for it). */
  download_bytes?: number;
};
export type Manifest = {
  schema_version: number;
  generated_at: string;
  content_version: string;
  topics: ManifestTopic[];
  rules: Rules;
  assets: WithoutBytes<Asset>[];
};

const nf = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 });
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${nf.format(bytes / 1024)} KB`;
  return `${nf.format(bytes / (1024 * 1024))} MB`;
}

const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`;
const shortHash = (value: unknown) => sha256Bytes(canonicalJson(value)).slice(0, VERSION_LENGTH);

/** Why `out` cannot be replaced, or undefined when it is missing, empty or an earlier pack. */
export function outDirProblem(out: string, split = false): string | undefined {
  if (!existsSync(out)) return undefined;
  if (!statSync(out).isDirectory()) return "không phải thư mục";
  const entries = readdirSync(out).filter((name) => !IGNORED_ENTRIES.has(name));
  if (split) {
    if (entries.length === 0) return undefined;
    const stray = entries.filter((name) => !SPLIT_ENTRIES.has(name));
    if (stray.length > 0) return `có ${stray.join(", ")}, ngoài bundle/ và remote/ của build tách gói; chọn thư mục khác hoặc tự xoá`;
    if (!existsSync(path.join(out, "remote", CATALOG_PATH))) return `không có remote/${CATALOG_PATH}, không phải gói tách do build tạo; chọn thư mục khác hoặc tự xoá`;
    return undefined;
  }
  if (entries.length === 0) return undefined;
  const strangers = entries.filter((name) => !PACK_ENTRIES.has(name));
  if (strangers.length > 0) return `có ${strangers.map((name) => JSON.stringify(name)).join(", ")}, không phải gói do build tạo; chọn thư mục khác hoặc tự xoá`;
  if (!existsSync(path.join(out, CATALOG_PATH))) return `không có ${CATALOG_PATH}, không phải gói do build tạo; chọn thư mục khác hoặc tự xoá`;
  return undefined;
}

export async function runBuild(options: BuildOptions): Promise<number> {
  const log = (line: string) => console.log(line);
  const outDir = path.resolve(options.out);
  const split = options.bundleTopics !== undefined;
  const outProblem = outDirProblem(outDir, split);
  if (outProblem) {
    console.error(`--out ${options.display(outDir)}: ${outProblem}. build thay cả thư mục này.`);
    return 2;
  }

  // 1. Read + validate the inputs with packages/content-schema (Ajv + zod + cross-file checks).
  const inputs: Input[] = [];
  for (const file of options.files) {
    const absolute = path.resolve(file);
    if (!existsSync(absolute) || !statSync(absolute).isFile()) {
      console.error(`${options.display(absolute)} / không tìm thấy file`);
      return 1;
    }
    const text = readFileSync(absolute, "utf8");
    let data: Doc;
    try {
      data = JSON.parse(text);
    } catch (error) {
      console.error(`${options.display(absolute)} / JSON không hợp lệ: ${(error as Error).message}`);
      return 1;
    }
    if (inputs.some((input) => input.path === absolute)) continue;
    inputs.push({ path: absolute, display: options.display(absolute), text, data });
  }
  const validation = validateDocuments(inputs.map((input) => ({ file: input.display, text: input.text })));
  if (!validation.ok) {
    for (const error of validation.errors) console.error(`${error.file} ${displayPointer(error.pointer)} ${error.message}`);
    console.error(`\nInput chưa hợp lệ theo content-schema (${validation.errors.length} lỗi). Bài lẻ thì đưa kèm topic.json.`);
    return 1;
  }
  const topics = inputs.filter((input) => input.data.kind === "topic");
  const lessons = inputs.filter((input) => input.data.kind === "lesson");
  if (topics.length === 0) {
    console.error("Thiếu topic.json: gói chủ đề cần file topic và các bài của nó.");
    return 1;
  }

  const problems: Problem[] = [];
  const warnings: string[] = [];
  const imageWarnings = new Map<string, number>();
  let quizWarnings = 0;

  // 2. rules (B5.3): one source, copied into the manifest. Then the authoring rules of each
  //    topic's age group (SK-026), same lines as `validate`; a topic whose age group is not in the
  //    file gets age_rules_missing. format_not_rendered is an error here.
  const rulesDisplay = options.display(path.resolve(options.rulesFile));
  const { rules, errors: rulesErrors } = loadRules(path.resolve(options.rulesFile));
  for (const error of rulesErrors) problems.push({ file: rulesDisplay, pointer: error.pointer, message: error.message });
  if (rules) {
    for (const issue of checkAgeRules(inputs, rules, { minAppVersion: options.minAppVersion, mode: "build", rulesDisplay })) {
      if (issue.severity === "error") problems.push({ file: issue.file, pointer: issue.pointer, message: issueText(issue) });
      else if (IMAGE_WARNING_CODES.has(issue.code)) imageWarnings.set(issue.file, (imageWarnings.get(issue.file) ?? 0) + 1);
      else if ((QUIZ_LINT_CODES as readonly string[]).includes(issue.code)) quizWarnings += 1;
      else warnings.push(formatIssue(issue));
    }
  }
  if (quizWarnings > 0) warnings.push(`${quizWarnings} cảnh báo câu quiz (SK-191: quiz_*, topic_na_balance, topic_longest_answer); xem từng dòng bằng validate`);
  for (const [file, count] of imageWarnings) warnings.push(`${file}: ${count} cảnh báo hình (image_missing, image_brief_keywords); xem từng dòng bằng validate`);

  // 3. Every AssetHash, located through the schema: Spoken audio or Image asset, nothing else.
  const audioRefs: AudioRef[] = [];
  const imagesByInput = new Map<Input, string[]>();
  for (const input of inputs) {
    const known = new Set<string>();
    for (const { pointer, node } of collectSpoken(input.data.kind, input.data)) {
      for (const lang of options.requireLangs ?? ["en"]) {
        if (!node.audio?.[lang]) {
          problems.push({ file: input.display, pointer, message: `thiếu audio.${lang}: "${node[lang]}". Chạy content-cli tts --lang ${lang} rồi build từ JSON đầu ra của tts` });
        }
      }
      for (const lang of Object.keys(node.audio ?? {}) as Lang[]) {
        const hash = node.audio![lang]!;
        known.add(`${pointer}/audio/${lang}`);
        audioRefs.push({ input, pointer: `${pointer}/audio/${lang}`, lang, hash, en: node.en });
      }
    }
    const images = locateCommon(input.data.kind, input.data, "Image");
    imagesByInput.set(input, images);
    for (const pointer of images) {
      const image = getAt(input.data, pointer) as { asset?: string };
      if (image.asset === undefined) continue;
      known.add(`${pointer}/asset`);
      problems.push({ file: input.display, pointer: `${pointer}/asset`, message: "image.asset do build điền từ file chọn ảnh (content/images/…, SK-033), không viết trong nội dung; bỏ asset" });
    }
    for (const pointer of locateCommon(input.data.kind, input.data, "AssetHash")) {
      if (!known.has(pointer)) problems.push({ file: input.display, pointer, message: "AssetHash ở chỗ build chưa biết (không phải audio của Spoken hay asset của Image)" });
    }
    if (input.data.ai_draft === true) {
      warnings.push(`${input.display}: ai_draft = true (bản nháp AI chưa duyệt); vẫn build vì là bản thử`);
    }
  }

  // 4. Each referenced clip: in index.json, file present, bytes hash to the name it will get.
  const cache = new AudioCache(path.resolve(options.cacheDir));
  const cacheDisplay = options.display(cache.dir);
  const bySha = cache.bySha256();
  const assets = new Map<string, Asset>();
  const sourceFileOf = new Map<string, string>();
  const refsByHash = new Map<string, AudioRef[]>();
  for (const ref of audioRefs) refsByHash.set(ref.hash, [...(refsByHash.get(ref.hash) ?? []), ref]);
  for (const [hash, refs] of refsByHash) {
    const langs = [...new Set(refs.map((ref) => ref.lang))];
    const report = (message: string) => {
      for (const ref of refs) problems.push({ file: ref.input.display, pointer: ref.pointer, message: `${message} · "${ref.en}"` });
    };
    if (langs.length > 1) {
      report(`cùng một clip ${hash.slice(0, 12)}… dùng cho ${langs.join(" và ")}`);
      continue;
    }
    const lang = langs[0]!;
    const entries = (bySha.get(hash) ?? []).filter(({ entry }) => entry.lang === lang);
    if (entries.length === 0) {
      report(`không có clip ${lang} sha256 ${hash.slice(0, 12)}… trong ${cacheDisplay}/index.json. Chạy lại content-cli tts`);
      continue;
    }
    // Several cache keys may record the same sha256: every one that is present must really have
    // those bytes, otherwise assets/<sha256> would be ambiguous.
    let chosen: { entry: ClipEntry; bytes: Buffer } | undefined;
    const gone: string[] = [];
    const changed: string[] = [];
    for (const { entry } of entries) {
      const file = path.join(cache.dir, entry.file);
      if (!existsSync(file)) {
        gone.push(`${cacheDisplay}/${entry.file}`);
        continue;
      }
      const bytes = readFileSync(file);
      const actual = sha256Bytes(bytes);
      if (actual !== hash) changed.push(`${cacheDisplay}/${entry.file} (sha256 thật ${actual.slice(0, 12)}…)`);
      else chosen ??= { entry, bytes };
    }
    if (changed.length > 0) {
      report(`hash trùng mà khác nội dung: index.json ghi sha256 ${hash.slice(0, 12)}… nhưng ${changed.join(", ")}. Xoá file đó rồi chạy lại content-cli tts`);
      continue;
    }
    if (!chosen) {
      report(`thiếu clip ${lang}: ${gone.join(", ")} không còn trong cache (index.json vẫn ghi sha256 ${hash.slice(0, 12)}…). Chạy lại content-cli tts; clip sinh lại có hash mới`);
      continue;
    }
    const assetPath = `assets/${hash}.m4a`;
    assets.set(hash, { sha256: hash, size: chosen!.bytes.length, kind: "audio", lang, path: assetPath, bytes: chosen!.bytes });
    sourceFileOf.set(hash, path.join(cache.dir, chosen!.entry.file));
  }

  // 4b. Pictures (SK-033): image key -> selection file -> image cache (content/.images). The
  //     credit in the cache must be the one written in the selection file (fetch checked it at
  //     the source); bytes must hash to the recorded sha256. One file per picture however often used.
  const selectionDir = path.resolve(options.selectionDir ?? DEFAULT_SELECTION_DIR);
  const selections = new SelectionSet(selectionDir);
  const imageCache = new ImageCache(path.resolve(options.imageCacheDir ?? DEFAULT_IMAGE_CACHE_DIR));
  const imageCacheDisplay = options.display(imageCache.dir);
  const assetOfImage = new Map<Input, Map<string, string>>();
  const roleSizes = new RoleSizes();
  const imageSourceOf = new Map<string, ImageSource>();
  let imagesWithAsset = 0;
  let imagesWithoutAsset = 0;
  const selectionsUsed = new Set<string>();
  const notComposedYet = new Set<string>();
  // Picture shape vs slot (Duy 13/11, SK-043): warnings only, counted per topic.
  const slotTable = options.slotTable ?? loadSlotTable();
  const shapeWarnings: string[] = [];
  const shapeByTopic = new Map<string, number>();
  // SK-069: image_small, image_reused (warnings), counted per topic.
  const usageLines: string[] = [];
  const usageByTopic = new Map<string, Map<string, number>>();
  for (const input of inputs) {
    const refs = imageRefs(input.data.kind, input.data);
    const chosen = new Map<string, string>();
    assetOfImage.set(input, chosen);
    const topic = input.data.kind === "topic" ? input : topics.find((candidate) => candidate.data.id === input.data.topic_id);
    if (!topic) continue;
    const selectionFile = selectionFileFor(selectionDir, String(topic.data.age_group), String(topic.data.slug), input.data.kind === "lesson" ? String(input.data.slug) : undefined);
    const selectionDisplay = options.display(selectionFile);
    let selection: Selection | undefined;
    if (existsSync(selectionFile)) {
      const loaded = selections.load(selectionFile);
      for (const error of loaded.errors) problems.push({ file: selectionDisplay, pointer: error.pointer, message: error.message });
      selection = loaded.selection;
      if (selection) selectionsUsed.add(selectionDisplay);
    }
    const sized: SizedRef[] = [];
    const used: UsedImage[] = [];
    const sourceOf = new Map<string, AspectSource>();
    for (const key of duplicateKeys(refs)) problems.push({ file: input.display, pointer: "", message: `hai hình cùng khoá ${key}: lỗi của content-cli, báo dev` });
    for (const ref of refs) {
      if (ref.image.asset !== undefined) continue; // reported in step 3
      const resolved = selection ? selections.resolve(selection, ref.key, String(topic.data.age_group), options.display) : undefined;
      if (resolved && "error" in resolved) {
        problems.push({ file: input.display, pointer: ref.pointer, message: `hình ${ref.key}: ${selectionDisplay} ${resolved.error}` });
        continue;
      }
      const at = { file: input.display, pointer: ref.pointer };
      let entry: ImageEntry | undefined;
      if (resolved && "composed" in resolved) {
        // Composed picture: the designer's file must be there and fetched (cache key = its bytes);
        // no file yet means not made yet: placeholder, like a picture not chosen.
        const composedPath = selections.composedPath(resolved.composed.composed.file);
        if (!existsSync(composedPath)) {
          imagesWithoutAsset++;
          notComposedYet.add(`${options.display(composedPath)} (${selectionDisplay} ${resolved.key})`);
          if (options.requireAssets) problems.push({ ...at, message: `hình ${ref.key} chưa có ảnh (--require-assets): hình ghép ${options.display(composedPath)} chưa có; designer ghép rồi chạy content-cli images fetch ${selectionDisplay}` });
          continue;
        }
        const found = imageCache.usable(composedCacheKey(sha256Bytes(readFileSync(composedPath))));
        if (!found || !isComposedEntry(found)) {
          problems.push({ ...at, message: `hình ${ref.key}: hình ghép ${options.display(composedPath)} (mới hoặc đã sửa) chưa có trong ${imageCacheDisplay}. Chạy content-cli images fetch ${selectionDisplay}` });
          continue;
        }
        if (!sameComposedCredit(found.credit, composedCredit(resolved.composed.title, resolved.parts.map(partCredit)))) {
          problems.push({ ...at, message: `hình ${ref.key}: ${selectionDisplay} đổi title hoặc ảnh thành phần của hình ghép sau lần fetch trước; chạy lại content-cli images fetch ${selectionDisplay}` });
          continue;
        }
        entry = found;
        sourceOf.set(ref.key, { kind: "composed", selection: selectionDisplay, entryKey: resolved.via ?? resolved.key, file: resolved.composed.composed.file });
      } else if (resolved && "own" in resolved) {
        // Own picture: the file must be there (an own entry says the picture is made) and fetched
        // (cache key = its path + bytes); title and method as at fetch.
        const ownPath = selections.localPath(resolved.own.own.file);
        if (!existsSync(ownPath)) {
          problems.push({ ...at, message: `hình ${ref.key}: hình tự vẽ ${options.display(ownPath)} chưa có (${selectionDisplay} ${resolved.key}); designer vẽ, xuất JPEG vào đó rồi chạy content-cli images fetch ${selectionDisplay}` });
          continue;
        }
        const found = imageCache.usable(ownCacheKey(resolved.own.own.file, sha256Bytes(readFileSync(ownPath))));
        if (!found || !isOwnEntry(found)) {
          problems.push({ ...at, message: `hình ${ref.key}: hình tự vẽ ${options.display(ownPath)} (mới hoặc đã sửa) chưa có trong ${imageCacheDisplay}. Chạy content-cli images fetch ${selectionDisplay}` });
          continue;
        }
        if (!sameOwnCredit(found.credit, ownCredit(resolved.own.title)) || found.own.method !== resolved.own.own.method) {
          problems.push({ ...at, message: `hình ${ref.key}: ${selectionDisplay} đổi title hoặc method của hình tự vẽ sau lần fetch trước; chạy lại content-cli images fetch ${selectionDisplay}` });
          continue;
        }
        entry = found;
        sourceOf.set(ref.key, { kind: "own", selection: selectionDisplay, entryKey: resolved.via ?? resolved.key, file: resolved.own.own.file });
      } else if (resolved) {
        const found = imageCache.usable(imageCacheKey(resolved.picked));
        if (!found || !isSourceEntry(found)) {
          problems.push({ ...at, message: `hình ${ref.key}: ảnh đã chọn trong ${selectionDisplay} chưa có trong ${imageCacheDisplay}. Chạy content-cli images fetch ${selectionDisplay}` });
          continue;
        }
        if (!sameCredit(found.credit, creditOf(resolved.picked))) {
          problems.push({ ...at, message: `hình ${ref.key}: ${selectionDisplay} đổi nguồn hoặc giấy phép sau lần fetch trước; chạy lại content-cli images fetch ${selectionDisplay}` });
          continue;
        }
        entry = found;
        sourceOf.set(ref.key, { kind: "picked", selection: selectionDisplay, entryKey: resolved.via ?? ref.key, ...(resolved.picked.crop ? { crop: resolved.picked.crop } : {}) });
      } else {
        imagesWithoutAsset++;
        if (options.requireAssets) problems.push({ ...at, message: `hình ${ref.key} chưa có ảnh (--require-assets): chọn ảnh vào ${selectionDisplay} rồi chạy content-cli images fetch` });
        continue;
      }
      const bytes = readFileSync(imageCache.filePath(entry));
      const actual = sha256Bytes(bytes);
      if (actual !== entry.sha256) {
        problems.push({ ...at, message: `hình ${ref.key}: ${imageCacheDisplay}/${entry.file} có sha256 ${actual.slice(0, 12)}…, index.json ghi ${entry.sha256.slice(0, 12)}…; xoá file đó rồi chạy lại images fetch --force` });
        continue;
      }
      chosen.set(ref.pointer, entry.sha256);
      roleSizes.add(entry.sha256, ref.pointer);
      imageSourceOf.set(entry.sha256, { file: imageCache.filePath(entry), kind: isOwnEntry(entry) ? "drawn" : "real" });
      sized.push({ key: ref.key, pointer: ref.pointer, size: { width: entry.width, height: entry.height } });
      used.push(usedImage(ref.key, ref.pointer, entry));
      imagesWithAsset++;
      if (!assets.has(entry.sha256)) {
        const credit: ImageCredit | ComposedImageCredit | OwnImageCredit = isComposedEntry(entry)
          ? {
              title: entry.credit.title,
              author: entry.credit.author,
              license: entry.credit.license,
              license_url: entry.credit.license_url,
              source: entry.credit.source,
              changes: entry.changes,
              parts: entry.credit.parts.map(partCreditOf),
            }
          : isOwnEntry(entry)
            ? { ...ownCredit(entry.credit.title), changes: entry.changes }
            : { ...creditOf(entry.credit), changes: entry.changes };
        assets.set(entry.sha256, { sha256: entry.sha256, size: bytes.length, kind: "image", path: `assets/${entry.sha256}.${entry.alpha ? "webp" : "jpg"}`, width: entry.width, height: entry.height, credit, bytes, ...(entry.alpha ? { alpha: true as const } : {}) });
      }
    }
    // SK-188: a scene layer is a paper cut-out the scene cannot do without: no picture in the pack is an error
    // (--require-assets or not), unlike a picture of a card that the app replaces with a placeholder.
    for (const ref of refs) {
      if (/^\/learn\/\d+\/layers\/\d+\/image$/.test(ref.pointer) && ref.image.asset === undefined && !chosen.has(ref.pointer)) {
        problems.push({ file: input.display, pointer: ref.pointer, message: `[scene_image_missing] lớp ảnh ${ref.key} của cảnh chưa có ảnh trong gói: designer xuất SVG/PNG có nền trong suốt vào content/images/own/…, thêm mục own vào ${selectionDisplay} rồi chạy content-cli images fetch` });
      }
    }
    if (input.data.kind === "lesson") {
      // SK-071: a basket picture must not be a card picture (same asset after same_as, composed…).
      const play = input.data.play as { type?: string; groups?: { key: string }[]; items?: { key: string }[] } | undefined;
      if (play?.type === "sort_into_groups") {
        play.groups?.forEach((group, g) => {
          const basket = chosen.get(`/play/groups/${g}/image`);
          play.items?.forEach((item, j) => {
            if (basket !== undefined && chosen.get(`/play/items/${j}/image`) === basket) {
              problems.push({ file: input.display, pointer: `/play/groups/${g}/image`, message: `[sort_image_reused] ảnh giỏ ${group.key} là cùng ảnh với thẻ ${item.key} (asset ${basket.slice(0, 12)}…): lấy ảnh khác ở ô Học (SK-071)` });
            }
          });
        });
      }
      const lessonName = path.basename(input.path, ".json");
      for (const warning of aspectWarnings(input.data, String(topic.data.age_group), sized, slotTable)) {
        shapeWarnings.push(`${input.display} ${aspectWarningText(lessonName, warning, sourceOf.get(warning.key))}`);
        const topicSlug = String(topic.data.slug);
        shapeByTopic.set(topicSlug, (shapeByTopic.get(topicSlug) ?? 0) + 1);
      }
      const archived = topic.data.archived === true || input.data.archived === true; // SK-062: never shown
      const ageGroup = String(topic.data.age_group);
      const maxPerRun = imageMaxPerRun(ageGroup, rules ? authoringOf(rules, ageGroup) : undefined);
      for (const warning of archived ? [] : imageUsageWarnings(input.data, ageGroup, used, slotTable, maxPerRun)) {
        usageLines.push(`${input.display} ${warning.pointer} ${usageWarningText(lessonName, warning)}`);
        const topicSlug = String(topic.data.slug);
        usageByTopic.set(topicSlug, countUsageWarning(usageByTopic.get(topicSlug), warning));
      }
    }
    if (selection) {
      // SK-078: a lesson without `play` lost its markdown ### tray (build_tray, dropped by convert); the
      // pictures of that tray stay in the selection file as material for SK-071 step 2 / SK-079 and as
      // same_as targets of other places. import lists their keys in legacy_tray_images: exactly those
      // keys get no warning (never in the pack). Any other unknown key, "tray.*" included, still does.
      const legacyTray = new Set(input.data.kind === "lesson" && input.data.play === undefined ? legacyTrayKeyRefs(input.data).map((ref) => ref.key) : []);
      for (const key of Object.keys(selection.images)) {
        if (legacyTray.has(key)) continue;
        if (!refs.some((ref) => ref.key === key)) warnings.push(`${selectionDisplay} /images/${key}: ${input.display} không có hình nào mang khoá này (bài đổi key?); bỏ qua`);
      }
    }
  }

  if (shapeWarnings.length > 0) {
    warnings.push(`ảnh lệch khung (tỉ lệ ảnh khác chỗ dùng, tools/content-cli/image-slots.json): ${shapeWarnings.length} hình · ${[...shapeByTopic].map(([slug, n]) => `${slug} ${n}`).join(", ")}`);
    warnings.push(...shapeWarnings);
  }
  if (usageLines.length > 0) {
    warnings.push(`ảnh nhỏ, ảnh dùng lại (SK-069): ${usageLines.length} dòng · ${usageCountsText(usageByTopic)}`);
    warnings.push(...usageLines);
  }
  for (const file of notComposedYet) warnings.push(`hình ghép chưa có file: ${file}; app vẽ hình giữ chỗ (designer ghép rồi chạy images fetch)`);

  if (problems.length > 0) {
    for (const problem of problems) console.error(`${problem.file} ${displayPointer(problem.pointer)} ${problem.message}`);
    console.error(`\nKhông build được (${problems.length} lỗi). Chưa ghi gì vào ${options.display(outDir)}.`);
    return 1;
  }

  // 4c. SK-119: source m4a (read only) -> trimmed Opus in .caf, derived cache keyed by the m4a sha256.
  //     assets/ then holds the .caf under the sha256 of its own bytes; pack.json gets those hashes.
  const audioRewrite = new Map<string, string>();
  const audioAssets = [...assets.values()].filter((asset): asset is AudioAsset => asset.kind === "audio");
  if ((options.audioFormat ?? "caf") === "caf" && audioAssets.length > 0) {
    const opusCache = new OpusCache(path.resolve(options.opusDir ?? path.join(path.dirname(cache.dir), DEFAULT_OPUS_DIR_NAME)));
    const jobs: OpusJob[] = audioAssets.map((asset) => ({ lang: asset.lang, srcSha256: asset.sha256, srcFile: sourceFileOf.get(asset.sha256)! }));
    let opus;
    try {
      opus = await ensureOpus(opusCache, jobs, { concurrency: options.opusConcurrency, log });
    } catch (error) {
      console.error(`Chuyển mã Opus lỗi: ${(error as Error).message}`);
      return 1;
    }
    for (const asset of audioAssets) {
      const srcSha = asset.sha256;
      const entry = opus.get(opusKey(srcSha))!;
      const bytes = readFileSync(path.join(opusCache.dir, entry.caf));
      const cafSha = sha256Bytes(bytes);
      if (cafSha !== entry.caf_sha256) {
        console.error(`${options.display(path.join(opusCache.dir, entry.caf))} có sha256 ${cafSha.slice(0, 12)}…, index.json ghi ${entry.caf_sha256.slice(0, 12)}…; xoá file đó rồi build lại`);
        return 1;
      }
      assets.delete(srcSha);
      audioRewrite.set(srcSha, cafSha);
      assets.set(cafSha, { sha256: cafSha, size: bytes.length, kind: "audio", lang: asset.lang, path: `assets/${cafSha}.caf`, duration_ms: entry.duration_ms, bytes });
    }
  }

  // 4d. SK-120: source JPEG (content/.images, read only) -> WebP by role, derived cache keyed by the JPEG sha256 + size + quality.
  //     One asset, one size: the largest edge over every role that refers to it (the lesson cover counts as a learn picture).
  const imageRewrite = new Map<string, string>();
  const imageAssets = [...assets.values()].filter((asset): asset is ImageAsset => asset.kind === "image" && !asset.alpha);
  const webpStats = { assets: 0, jpegBytes: 0, webpBytes: 0, byEdge: new Map<number, { count: number; bytes: number }>() };
  if ((options.imageFormat ?? "webp") === "webp" && imageAssets.length > 0) {
    for (const input of inputs) {
      const cover = input.data.kind === "lesson" ? (input.data.cover_image as { image_key?: string } | undefined) : undefined;
      if (typeof cover?.image_key !== "string") continue;
      const ref = imageRefs("lesson", input.data).find((candidate) => candidate.key === cover.image_key);
      const sha = ref ? assetOfImage.get(input)?.get(ref.pointer) : undefined;
      if (sha !== undefined) roleSizes.bump(sha, COVER_EDGE);
    }
    const webpCache = new WebpCache(path.resolve(options.webpDir ?? path.join(path.dirname(imageCache.dir), DEFAULT_WEBP_DIR_NAME)));
    const jobs: WebpJob[] = imageAssets.map((asset) => ({ srcSha256: asset.sha256, srcFile: imageSourceOf.get(asset.sha256)!.file, edge: roleSizes.edgeOf(asset.sha256), kind: imageSourceOf.get(asset.sha256)!.kind }));
    let encoded;
    try {
      encoded = await ensureWebp(webpCache, jobs, { concurrency: options.webpConcurrency, minFreeSwapGb: options.minFreeSwapGb, log });
    } catch (error) {
      console.error(`Chuyển WebP lỗi: ${(error as Error).message}`);
      return 1;
    }
    for (const asset of imageAssets) {
      const srcSha = asset.sha256;
      const edge = roleSizes.edgeOf(srcSha);
      const entry = encoded.get(webpKey(srcSha, edge, webpQuality(imageSourceOf.get(srcSha)!.kind, edge)))!;
      const bytes = readFileSync(path.join(webpCache.dir, entry.file));
      const webpSha = sha256Bytes(bytes);
      if (webpSha !== entry.sha256) {
        console.error(`${options.display(path.join(webpCache.dir, entry.file))} có sha256 ${webpSha.slice(0, 12)}…, index.json ghi ${entry.sha256.slice(0, 12)}…; xoá file đó rồi build lại`);
        return 1;
      }
      assets.delete(srcSha);
      imageRewrite.set(srcSha, webpSha);
      assets.set(webpSha, { ...asset, sha256: webpSha, size: bytes.length, path: `assets/${webpSha}.webp`, width: entry.width, height: entry.height, bytes });
      webpStats.assets++;
      webpStats.jpegBytes += asset.size;
      webpStats.webpBytes += bytes.length;
      const tier = webpStats.byEdge.get(edge) ?? { count: 0, bytes: 0 };
      tier.count++;
      tier.bytes += bytes.length;
      webpStats.byEdge.set(edge, tier);
    }
  }

  // 5. pack.json per topic: topic + its lessons (by order), Image.brief removed (SK-001), and the
  //    authoring-only legacy_tray_images (SK-078: image keys of the dropped markdown tray).
  const strip = (input: Input): Doc => {
    const copy = structuredClone(input.data);
    delete copy.legacy_tray_images;
    if (audioRewrite.size > 0) {
      for (const { node } of collectSpoken(copy.kind, copy)) {
        for (const lang of Object.keys(node.audio ?? {}) as Lang[]) node.audio![lang] = audioRewrite.get(node.audio![lang]!) ?? node.audio![lang]!;
      }
    }
    for (const pointer of imagesByInput.get(input) ?? []) {
      const image = getAt(copy, pointer) as { brief?: string; asset?: string };
      delete image.brief;
      const asset = assetOfImage.get(input)?.get(pointer);
      if (asset !== undefined) image.asset = imageRewrite.get(asset) ?? asset;
    }
    // Topic list thumbnail: cover_image.image_key names an Image of this lesson (validate checked it,
    // cover_image_unknown); the pack gets that Image's asset. No picture yet: no asset, the app picks one.
    const cover = copy.cover_image as { image_key?: string; asset?: string } | undefined;
    if (input.data.kind === "lesson" && typeof cover?.image_key === "string") {
      const ref = imageRefs("lesson", input.data).find((candidate) => candidate.key === cover.image_key);
      const asset = ref ? assetOfImage.get(input)?.get(ref.pointer) : undefined;
      if (asset !== undefined) cover.asset = imageRewrite.get(asset) ?? asset;
      else warnings.push(`${input.display} /cover_image: hình ${cover.image_key} chưa có ảnh; gói không có cover_image.asset, app tự chọn ảnh thu nhỏ`);
    }
    return copy;
  };
  const groupIndex = (input: Input) => AGE_GROUPS.indexOf(input.data.age_group as (typeof AGE_GROUPS)[number]);
  const orderedTopics = [...topics].sort((a, b) => groupIndex(a) - groupIndex(b) || Number(a.data.order) - Number(b.data.order) || String(a.data.slug).localeCompare(String(b.data.slug)));
  const packs: { topic: Input; lessons: Input[]; entry: ManifestTopic; text: string }[] = [];
  const stripped: { file: string; data: Doc }[] = [];
  for (const topic of orderedTopics) {
    const own = lessons.filter((lesson) => lesson.data.topic_id === topic.data.id).sort((a, b) => Number(a.data.order) - Number(b.data.order));
    if (own.length === 0) warnings.push(`${topic.display}: chủ đề chưa có bài nào trong input`);
    const topicData = strip(topic);
    const lessonData = own.map(strip);
    stripped.push({ file: topic.display, data: topicData }, ...own.map((lesson, i) => ({ file: lesson.display, data: lessonData[i]! })));
    const schemaVersion = Number(topicData.schema_version);
    const version = shortHash({ schema_version: schemaVersion, topic: topicData, lessons: lessonData });
    const text = json({ schema_version: schemaVersion, topic_id: topicData.id, version, topic: topicData, lessons: lessonData });
    const appVersions = [options.minAppVersion, PACK_MIN_APP_VERSION];
    for (const [input, data] of [[topic, topicData] as const, ...own.map((lesson, i) => [lesson, lessonData[i]!] as const)]) {
      for (const pointer of locateCommon(input.data.kind, data, "AppVersion")) appVersions.push(String(getAt(data, pointer)));
    }
    const packPath = `topics/${topicData.id}/${version}/pack.json`;
    packs.push({
      topic,
      lessons: own,
      text,
      entry: {
        id: topicData.id,
        slug: String(topicData.slug),
        age_group: String(topicData.age_group),
        order: Number(topicData.order),
        title: topicData.title as SpokenNode,
        is_free: topicData.is_free === true,
        version,
        path: packPath,
        sha256: sha256Bytes(text),
        size: Buffer.byteLength(text),
        min_app_version: maxAppVersion(appVersions),
      },
    });
  }
  // The pack content must still be valid schema v1 (checked under the input names, so the
  // folder-based checks see the same folder as for the inputs).
  const strippedValidation = validateDocuments(stripped);
  if (!strippedValidation.ok) {
    for (const error of strippedValidation.errors) console.error(`${error.file} ${displayPointer(error.pointer)} ${error.message}`);
    console.error("\nNội dung gói (sau khi bỏ brief) không hợp lệ: đây là lỗi của content-cli, báo dev.");
    return 1;
  }
  const schemaVersions = new Set(packs.map((pack) => Number(pack.topic.data.schema_version)));
  if (schemaVersions.size !== 1) {
    console.error(`Các chủ đề có schema_version khác nhau (${[...schemaVersions].join(", ")}): mỗi lần build một schema_version.`);
    return 1;
  }

  // 5a. SK-185: report-index.json (objective, vocabulary, quiz items of every lesson that is not archived), written next to the
  //     manifest in the flat pack and in bundle/ (the app embeds it; remote/ stays exactly what files.json lists, so publish is unchanged).
  const reportIndex = buildReportIndex(topics.map((input) => input.data), lessons.map((input) => input.data));
  const reportIssues = checkReportIndex(reportIndex, lessons.filter((input) => input.data.archived !== true).map((input) => input.data.id));
  if (reportIssues.length > 0) {
    for (const issue of reportIssues.slice(0, 50)) console.error(issueLine(REPORT_INDEX_PATH, issue));
    console.error(`\nreport-index.json không hợp lệ (${reportIssues.length} lỗi): bài thiếu mục tiêu, từ vựng hay câu quiz. Sửa nội dung rồi build lại.`);
    return 1;
  }
  const reportIndexText_ = reportIndexText(reportIndex);
  const reportIndexFile = { relative: REPORT_INDEX_PATH, data: reportIndexText_, sha256: sha256Bytes(reportIndexText_), size: Buffer.byteLength(reportIndexText_) };

  // 5b. SK-123: split. files.json per topic version (pack.json + every asset the topic uses); manifest topics get
  //     bundled, files_path, files_sha256, download_bytes. bundle/ = bundled topics + the audio the manifest itself names.
  const filesJsons = new Map<string, { path: string; text: string; data: FilesJson }>();
  const bundleAssets = new Set<string>();
  const bundleTopicIds = new Set<string>();
  if (split) {
    const resolved = resolveBundleTopics(options.bundleTopics!, packs.map(({ entry }) => entry));
    if (resolved.error) {
      console.error(`${resolved.error}. Đổi danh sách --bundle-topics / bundle-topics.json.`);
      return 1;
    }
    for (const id of resolved.ids) bundleTopicIds.add(id);
    assetHashesIn(packs.map(({ entry }) => entry.title), assets, bundleAssets);
    for (const pack of packs) {
      const hashes = assetHashesIn(JSON.parse(pack.text), assets);
      const data = buildFilesJson(pack.entry.id, pack.entry.version, { path: pack.entry.path, text: pack.text }, hashes, assets);
      const text = json(data);
      const filesPath = filesPathOf(pack.entry.id, pack.entry.version);
      filesJsons.set(pack.entry.id, { path: filesPath, text, data });
      Object.assign(pack.entry, { bundled: bundleTopicIds.has(pack.entry.id), files_path: filesPath, files_sha256: sha256Bytes(text), download_bytes: downloadBytes(data) });
      if (bundleTopicIds.has(pack.entry.id)) for (const hash of hashes) bundleAssets.add(hash);
    }
  }

  // 6. Manifest.
  const assetList = [...assets.values()].sort((a, b) => a.sha256.localeCompare(b.sha256));
  const body = {
    schema_version: [...schemaVersions][0]!,
    topics: packs.map((pack) => pack.entry),
    rules: rules!,
    assets: assetList.map(({ bytes: _bytes, ...asset }) => asset),
  };
  const manifest: Manifest = {
    schema_version: body.schema_version,
    generated_at: new Date().toISOString(),
    content_version: shortHash(body),
    topics: body.topics,
    rules: body.rules,
    assets: body.assets,
  };
  const manifestText = json(manifest);

  // 7. Write into a sibling temp folder, check it, then swap it in for --out.
  //    Flat: the pack at the root of --out. Split (SK-123): <out>/remote = everything, <out>/bundle = the app's part.
  type TreeFile = { relative: string; data: string | Buffer; sha256: string; size: number };
  const packFile = (pack: (typeof packs)[number]): TreeFile => ({ relative: pack.entry.path, data: pack.text, sha256: pack.entry.sha256, size: pack.entry.size });
  const assetFile = (asset: (typeof assetList)[number]): TreeFile => ({ relative: asset.path, data: asset.bytes, sha256: asset.sha256, size: asset.size });
  const trees = new Map<string, TreeFile[]>();
  if (!split) {
    trees.set("", [...packs.map(packFile), ...assetList.map(assetFile), reportIndexFile]);
  } else {
    const filesJsonFile = (pack: (typeof packs)[number]): TreeFile => {
      const entry = filesJsons.get(pack.entry.id)!;
      return { relative: entry.path, data: entry.text, sha256: pack.entry.files_sha256!, size: Buffer.byteLength(entry.text) };
    };
    trees.set("remote", [...packs.map(packFile), ...packs.map(filesJsonFile), ...assetList.map(assetFile)]);
    trees.set("bundle", [...packs.filter((pack) => bundleTopicIds.has(pack.entry.id)).map(packFile), ...assetList.filter((asset) => bundleAssets.has(asset.sha256)).map(assetFile), reportIndexFile]);
  }
  const parent = path.dirname(outDir);
  mkdirSync(parent, { recursive: true });
  const staging = path.join(parent, `.${path.basename(outDir)}.tmp-${process.pid}`);
  const retired = path.join(parent, `.${path.basename(outDir)}.old-${process.pid}`);
  rmSync(staging, { recursive: true, force: true });
  try {
    for (const [name, treeFiles] of trees) {
      const root = path.join(staging, name);
      const write = (relative: string, data: string | Buffer) => {
        const file = path.join(root, relative);
        mkdirSync(path.dirname(file), { recursive: true });
        writeFileSync(file, data);
      };
      write(CATALOG_PATH, manifestText);
      for (const file of treeFiles) write(file.relative, file.data);
      const expected = new Map(treeFiles.map((file) => [file.relative, file] as const));
      const onDisk = listFiles(root).filter((relative) => relative !== CATALOG_PATH);
      if (onDisk.length !== expected.size) throw new Error(`gói tạm ${name || "."} có ${onDisk.length} file, cần ${expected.size}`);
      for (const relative of onDisk) {
        const want = expected.get(relative);
        const bytes = readFileSync(path.join(root, relative));
        if (!want || want.size !== bytes.length || want.sha256 !== sha256Bytes(bytes)) throw new Error(`${name ? `${name}/` : ""}${relative} không khớp manifest`);
      }
    }
    // Every file of a topic's files.json is in remote/ with that sha (the contract the app downloads by).
    const remote = new Map((trees.get("remote") ?? []).map((file) => [file.relative, file] as const));
    for (const { data } of filesJsons.values()) {
      for (const file of data.files) {
        const have = remote.get(file.path);
        if (!have || have.sha256 !== file.sha256 || have.size !== file.bytes) throw new Error(`files.json của ${data.topic_id}: ${file.path} không khớp remote/`);
      }
    }

    rmSync(retired, { recursive: true, force: true });
    if (existsSync(outDir)) renameSync(outDir, retired);
    renameSync(staging, outDir);
    rmSync(retired, { recursive: true, force: true });
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }

  // 8. Report.
  const dirSize = (dir: string) => {
    const list = listFiles(dir);
    return { count: list.length, bytes: list.reduce((sum, relative) => sum + statSync(path.join(dir, relative)).size, 0) };
  };
  const { count: fileCount, bytes: total } = dirSize(split ? path.join(outDir, "remote") : outDir);
  const bundleSize = split ? dirSize(path.join(outDir, "bundle")) : undefined;
  const assetBytes = assetList.reduce((sum, asset) => sum + asset.size, 0);
  const composedAssets = assetList.filter((asset) => asset.kind === "image" && asset.credit.source === "composed").length;
  const ownAssets = assetList.filter((asset) => asset.kind === "image" && isOwnCredit(asset.credit)).length;
  const imageKinds = [composedAssets > 0 ? `${composedAssets} hình ghép` : "", ownAssets > 0 ? `${ownAssets} hình tự vẽ` : ""].filter(Boolean).join(", ");
  const byLang = new Map<string, number>();
  for (const asset of assetList) {
    const label = asset.kind === "audio" ? `audio ${asset.lang}` : "image";
    byLang.set(label, (byLang.get(label) ?? 0) + 1);
  }
  const lines = [
    "",
    `Build gói nội dung · schema v${manifest.schema_version} · content_version ${manifest.content_version}`,
    `Input: ${inputs.map((input) => path.basename(input.path)).join(", ")}`,
    `Chủ đề: ${packs.length} · bài: ${packs.reduce((sum, pack) => sum + pack.lessons.length, 0)} · asset: ${assetList.length} (${[...byLang].map(([kind, n]) => `${kind} ${n}`).join(", ") || "không có"})`,
    ...packs.map((pack) => `  ${pack.entry.age_group} #${pack.entry.order} ${pack.entry.slug}: ${pack.lessons.length} bài · version ${pack.entry.version} · min_app_version ${pack.entry.min_app_version} · pack.json ${formatBytes(pack.entry.size)}`),
    `Hình: ${assetList.filter((asset) => asset.kind === "image").length} file ảnh${imageKinds ? ` (${imageKinds})` : ""} cho ${imagesWithAsset} Image · ${imagesWithoutAsset} Image chưa có ảnh (app vẽ hình giữ chỗ); đã bỏ brief` +
      (selectionsUsed.size > 0 ? ` · file chọn ảnh: ${[...selectionsUsed].join(", ")}` : ""),
    ...(webpStats.assets > 0
      ? [`WebP (SK-120): ${webpStats.assets} ảnh · JPEG nguồn ${formatBytes(webpStats.jpegBytes)} -> WebP ${formatBytes(webpStats.webpBytes)} · ${[...webpStats.byEdge].sort((a, b) => b[0] - a[0]).map(([edge, t]) => `${edge}px ${t.count} (${formatBytes(t.bytes)})`).join(", ")}`]
      : []),
    `Chỉ mục báo cáo (SK-185): ${REPORT_INDEX_PATH} · ${Object.keys(reportIndex.lessons).length} bài · ${Object.values(reportIndex.lessons).reduce((sum, lesson) => sum + Object.keys(lesson.items).length, 0)} câu quiz · ${formatBytes(reportIndexFile.size)}${split ? " (trong bundle/, không có trong remote/)" : ""}`,
    `Rules: ${Object.keys(manifest.rules).join(", ")} (từ ${rulesDisplay})`,
    `Tổng dung lượng gói: ${formatBytes(total)} (${nf.format(total)} byte, ${fileCount} file) · asset ${formatBytes(assetBytes)} · manifest ${formatBytes(Buffer.byteLength(manifestText))}`,
    ...(bundleSize
      ? [
          `Tách gói (SK-123): remote/ ${formatBytes(total)} (${fileCount} file) · bundle/ ${formatBytes(bundleSize.bytes)} (${bundleSize.count} file)`,
          ...packs.map((pack) => `  ${pack.entry.bundled ? "đóng sẵn" : "tải về  "} ${pack.entry.age_group} #${pack.entry.order} ${pack.entry.slug}: tải ${formatBytes(pack.entry.download_bytes!)}`),
        ]
      : []),
    `Gói: ${options.display(outDir)} (manifest: ${CATALOG_PATH}${split ? ", trong bundle/ và remote/" : ""})`,
    `Cảnh báo: ${warnings.length}`,
    ...warnings.map((warning) => `  ${warning}`),
  ];
  log(lines.join("\n"));
  return 0;
}

/** Files under `dir`, relative with "/" separators, sorted. */
export function listFiles(dir: string): string[] {
  const out: string[] = [];
  const walk = (relative: string) => {
    for (const name of readdirSync(path.join(dir, relative)).sort()) {
      const child = relative ? `${relative}/${name}` : name;
      if (statSync(path.join(dir, child)).isDirectory()) walk(child);
      else out.push(child);
    }
  };
  walk("");
  return out;
}
