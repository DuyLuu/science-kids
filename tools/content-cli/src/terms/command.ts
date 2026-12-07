// `content-cli terms` (SK-128): K14 report by learning order. Reads markdown only, writes nothing
// unless --out is given. Exit 0 = report printed, 1 = a file could not be found, 2 = wrong usage.
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { contentRootFor, DEFAULT_CONTENT_ROOT, discover, readParsed } from "../markdown/files.ts";
import { GROUP_RANK, groupLessons, knownGroup } from "./group.ts";
import { analyzeGroup, lessonsBelow, renderTerms, termsJson, type LessonReport } from "./report.ts";

export type TermsOptions = {
  inputs: string[];
  contentRoot?: string;
  /** Only this age group. */
  group?: string;
  /** Count the younger groups as already learnt (reference only). */
  below: boolean;
  json: boolean;
  /** Also write the output to this file (e.g. content/.build/terms.md; content/.build is not committed). */
  out?: string;
  unknownLimit: number;
  display: (file: string) => string;
};

export function runTerms(options: TermsOptions): number {
  if (options.group !== undefined && !knownGroup(options.group)) {
    console.error(`--group ${options.group} không hợp lệ: ${GROUP_RANK.join(", ")}.`);
    return 2;
  }
  const defaultRoot = options.contentRoot ? path.resolve(options.contentRoot) : DEFAULT_CONTENT_ROOT;
  const inputs = options.inputs.length > 0 ? options.inputs : [options.group ? path.join(defaultRoot, options.group) : defaultRoot];
  const found = discover(inputs, options.display);
  if (!found.ok) {
    for (const message of found.messages) (found.exit === 2 ? console.error : console.log)(message);
    return found.exit;
  }
  const root = contentRootFor(found.topics.map((topic) => topic.dir), options.contentRoot);
  const selected = new Set(found.topics.flatMap((topic) => topic.lessons.map((file) => path.resolve(file))));
  const extraDirs = found.topics.map((topic) => topic.dir);
  const groups = new Set<string>();
  for (const topic of found.topics) {
    const doc = readParsed(topic.topicFile, options.display);
    const group = doc.frontmatter?.fields.find((field) => field.name === "age_group")?.value ?? path.basename(path.dirname(topic.dir));
    if (knownGroup(group) && (options.group === undefined || options.group === group)) groups.add(group);
  }

  const reports: LessonReport[] = [];
  for (const group of GROUP_RANK.filter((name) => groups.has(name))) {
    const lessons = groupLessons(root, group, options.display, extraDirs);
    const below = options.below ? lessonsBelow(root, group, options.display) : [];
    reports.push(...analyzeGroup(lessons, undefined, below).filter(({ lesson }) => selected.has(path.resolve(lesson.file))));
  }
  const view = { reports, display: options.display, unknownLimit: options.unknownLimit };
  const text = options.json ? `${JSON.stringify(termsJson(view), null, 2)}\n` : `${renderTerms(view)}\n`;
  process.stdout.write(text);
  if (options.out) {
    const target = path.resolve(options.out);
    mkdirSync(path.dirname(target), { recursive: true });
    writeFileSync(target, text);
    console.error(`terms: đã ghi ${options.display(target)}`);
  }
  return 0;
}
