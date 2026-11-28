// Picture shape vs slot after `images fetch` (Duy 13/11, SK-043): the same check as build
// (aspect.ts), on the lesson markdown next to the selection file. A selection file
// content/images/<age_group>/<topic>/<lesson>.json goes with content/<age_group>/<topic>/<nn>-<lesson>.md;
// when that markdown is missing or not schema-valid yet, the file is skipped (build checks again).
// Reads files only; warnings, never errors.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { sha256Bytes } from "../audio.ts";
import { checkMarkdown } from "../markdown/check.ts";
import { TOPIC_FILE } from "../markdown/files.ts";
import { DEFAULT_RULES_FILE } from "../paths.ts";
import { aspectWarnings, aspectWarningText, loadSlotTable, type AspectSource, type SizedRef, type SlotTable } from "./aspect.ts";
import { isSourceEntry, type ImageCache, type ImageEntry } from "./cache.ts";
import { composedCacheKey, imageCacheKey, ownCacheKey, SelectionSet, TOPIC_SELECTION, type Resolved } from "./selection.ts";
import { imageRefs } from "./slots.ts";
import { authoringOf, loadRules } from "../build/rules.ts";
import { imageMaxPerRun, imageUsageWarnings, usageWarningText, USAGE_REASONS, type UsageReason, type UsageWarning, type UsedImage } from "./usage.ts";

export type ShapeReport = {
  lines: string[];
  byTopic: Map<string, number>;
  skipped: string[];
  /** SK-069: image_small / image_reused lines, and their count per topic and code. */
  usage: { lines: string[]; byTopic: Map<string, Map<string, number>>; byReason: Map<UsageReason, number> };
};
type SourceWithoutFile = AspectSource extends infer T ? (T extends unknown ? Omit<T, "selection"> : never) : never;

/** Cache entry of a resolved picture (undefined: not fetched yet, or a composed picture not made yet). */
function cachedEntry(set: SelectionSet, resolved: Resolved, cache: ImageCache): { entry: ImageEntry; source: SourceWithoutFile } | undefined {
  if (!resolved || "error" in resolved) return undefined;
  if ("picked" in resolved) {
    const entry = cache.usable(imageCacheKey(resolved.picked));
    return entry ? { entry, source: { kind: "picked", entryKey: resolved.via ?? "", ...(resolved.picked.crop ? { crop: resolved.picked.crop } : {}) } } : undefined;
  }
  if ("own" in resolved) {
    const file = set.localPath(resolved.own.own.file);
    if (!existsSync(file)) return undefined;
    const entry = cache.usable(ownCacheKey(resolved.own.own.file, sha256Bytes(readFileSync(file))));
    return entry ? { entry, source: { kind: "own", entryKey: resolved.via ?? resolved.key, file: resolved.own.own.file } } : undefined;
  }
  const file = set.composedPath(resolved.composed.composed.file);
  if (!existsSync(file)) return undefined;
  const entry = cache.usable(composedCacheKey(sha256Bytes(readFileSync(file))));
  return entry ? { entry, source: { kind: "composed", entryKey: resolved.via ?? resolved.key, file: resolved.composed.composed.file } } : undefined;
}

/**
 * SK-069 mục 10: lines for a `--rules` file that does not load (missing, bad JSON, not rules.schema.json),
 * empty when it loads. Without this check every lesson would be "not checked" and the counts 0.
 */
export function rulesFileProblems(rulesFile: string, display: (file: string) => string): string[] {
  return loadRules(rulesFile).errors.map((error) => `${display(path.resolve(rulesFile))}${error.pointer ? ` ${error.pointer}` : ""} / ${error.message}`);
}

/**
 * Shape warnings for the lessons of these selection files (see the header). `rulesFile` (SK-069
 * mục 10, `--rules` of images check/fetch): the rules the markdown is checked with and that give
 * authoring.image_max_per_run; content/rules.json by default.
 */
export function selectionShapeWarnings(
  files: string[],
  cache: ImageCache,
  display: (file: string) => string,
  table: SlotTable = loadSlotTable(),
  rulesFile: string = DEFAULT_RULES_FILE,
): ShapeReport {
  const report: ShapeReport = { lines: [], byTopic: new Map(), skipped: [], usage: { lines: [], byTopic: new Map(), byReason: new Map(USAGE_REASONS.map((reason) => [reason, 0])) } };
  const sets = new Map<string, SelectionSet>();
  const topics = new Map<string, ReturnType<typeof checkMarkdown> | undefined>();
  // SK-069 mục 9: rules.<age_group>.authoring.image_max_per_run of rulesFile, if any.
  let rules: ReturnType<typeof loadRules>["rules"] | null = null;
  for (const file of files) {
    const absolute = path.resolve(file);
    if (path.basename(absolute) === TOPIC_SELECTION) continue;
    const topicDirInImages = path.dirname(absolute);
    const topicSlug = path.basename(topicDirInImages);
    const ageGroup = path.basename(path.dirname(topicDirInImages));
    const root = path.dirname(path.dirname(topicDirInImages));
    const topicDir = path.join(path.dirname(root), ageGroup, topicSlug);
    if (!existsSync(path.join(topicDir, TOPIC_FILE))) continue; // no markdown next to this selection root (tests, copies)
    let markdown = topics.get(topicDir);
    if (!topics.has(topicDir)) {
      try {
        markdown = checkMarkdown({ inputs: [topicDir], rulesFile, minAppVersion: "0.1.0", display, idsCommand: (target) => `ids ${target}` });
      } catch {
        markdown = undefined;
      }
      topics.set(topicDir, markdown);
    }
    const topic = markdown?.ok ? markdown.topics[0] : undefined;
    const slug = path.basename(absolute, ".json").replace(/^\d{2}-/, "");
    const lesson = topic && topic.stepReached >= 3 ? topic.lessons.find((candidate) => (candidate.data as { slug?: string }).slug === slug) : undefined;
    if (!lesson) {
      report.skipped.push(display(absolute));
      continue;
    }
    const set = sets.get(root) ?? new SelectionSet(root);
    sets.set(root, set);
    const selection = set.load(absolute).selection;
    if (!selection) continue;
    const sized: SizedRef[] = [];
    const used: UsedImage[] = [];
    const sources = new Map<string, AspectSource>();
    for (const ref of imageRefs("lesson", lesson.data)) {
      const found = cachedEntry(set, set.resolve(selection, ref.key, ageGroup, display), cache);
      if (!found) continue;
      sized.push({ key: ref.key, pointer: ref.pointer, size: { width: found.entry.width, height: found.entry.height } });
      used.push(usedImage(ref.key, ref.pointer, found.entry));
      sources.set(ref.key, { ...found.source, entryKey: found.source.entryKey || ref.key, selection: display(absolute) } as AspectSource);
    }
    const lessonName = path.basename(lesson.doc.path, ".md");
    for (const warning of aspectWarnings(lesson.data, ageGroup, sized, table)) {
      report.lines.push(`${display(lesson.doc.path)} ${aspectWarningText(lessonName, warning, sources.get(warning.key))}`);
      report.byTopic.set(topicSlug, (report.byTopic.get(topicSlug) ?? 0) + 1);
    }
    // SK-062: archived lessons are never shown; their pictures are not counted (like image_missing).
    const archived = (topic!.topic.data as { archived?: boolean }).archived === true || (lesson.data as { archived?: boolean }).archived === true;
    if (rules === null) rules = loadRules(rulesFile).rules;
    const maxPerRun = imageMaxPerRun(ageGroup, rules ? authoringOf(rules, ageGroup) : undefined);
    for (const warning of archived ? [] : imageUsageWarnings(lesson.data, ageGroup, used, table, maxPerRun)) {
      // SK-069 tester round 2: file:line of the picture's markdown entry, as validate prints.
      report.usage.lines.push(`${display(lesson.doc.path)}:${lesson.loc.line(warning.pointer)} ${warning.pointer} ${usageWarningText(lessonName, warning)}`);
      report.usage.byTopic.set(topicSlug, countUsageWarning(report.usage.byTopic.get(topicSlug), warning));
      if (warning.code === "image_reused") report.usage.byReason.set(warning.reason, (report.usage.byReason.get(warning.reason) ?? 0) + 1);
    }
  }
  return report;
}

/** SK-069: a resolved Image as image usage reads it (source_url only for a picture from a source). */
export function usedImage(key: string, pointer: string, entry: ImageEntry): UsedImage {
  return { key, pointer, sha256: entry.sha256, width: entry.width, height: entry.height, ...(isSourceEntry(entry) ? { sourceUrl: entry.credit.source_url } : {}) };
}

/**
 * Counts of one topic: +1 for the warning's code, and for image_reused also +1 under
 * "image_reused.<reason>" (SK-069 tester dev round 3), read back by usageCountsText.
 */
export function countUsageWarning(counts: Map<string, number> | undefined, warning: UsageWarning): Map<string, number> {
  const out = counts ?? new Map<string, number>();
  const add = (key: string) => out.set(key, (out.get(key) ?? 0) + 1);
  add(warning.code);
  if (warning.code === "image_reused") add(`image_reused.${warning.reason}`);
  return out;
}

/**
 * "slug image_small 3, image_reused 4 (places_in_lesson 1, option_and_card 0, twice_in_run 3)" per
 * topic: image_reused split by reason as the summary line of images check, a reason with 0 lines too.
 */
export function usageCountsText(byTopic: Map<string, Map<string, number>>): string {
  const codeText = (counts: Map<string, number>, code: string, n: number) =>
    code === "image_reused" ? `${code} ${n} (${USAGE_REASONS.map((reason) => `${reason} ${counts.get(`image_reused.${reason}`) ?? 0}`).join(", ")})` : `${code} ${n}`;
  return [...byTopic]
    .map(([slug, counts]) => `${slug} ${[...counts].filter(([key]) => !key.includes(".")).map(([code, n]) => codeText(counts, code, n)).join(", ")}`)
    .join(" · ");
}
