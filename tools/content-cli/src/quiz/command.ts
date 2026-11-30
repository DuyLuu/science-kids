// `content-cli quiz audit` (SK-082): reads topic folders (markdown only, no network, no picture),
// writes docs/audit/quiz-<slug>.md + .json per topic and, with --all, quiz-summary.md. Never writes
// under content/. A .md whose "## Kết luận (content-editor)" has text (quiz-summary.md: "## Thứ tự
// sửa (PM)") is kept unless --force; the .json is always rewritten.
// Exit 0 = done, 1 = a topic could not be read, 2 = wrong usage.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { discover, readParsed } from "../markdown/files.ts";
import { REPO_ROOT } from "../paths.ts";
import { auditTopic, isArchivedDoc, readLesson, readRouteTiers, topicFront, type AuditLesson, type AuditResult, type RouteTiers, type SkippedLesson } from "./audit.ts";
import { CONCLUSION_HEADING, ORDER_HEADING, renderSummary, renderTopicJson, renderTopicMarkdown, sectionHasText } from "./render.ts";

export const DEFAULT_AUDIT_DIR = path.join(REPO_ROOT, "docs", "audit");
export const DEFAULT_AUDIT_CONTENT_ROOT = path.join(REPO_ROOT, "content");

export type QuizAuditOptions = {
  /** Absolute topic folders (or folders holding topic folders); ignored with all. */
  inputs: string[];
  all: boolean;
  contentRoot: string;
  rulesFile: string;
  out: string;
  force: boolean;
  display: (file: string) => string;
  /** The command as shown in the output files. */
  command: string;
  /** Injected in tests; default: now, Asia/Ho_Chi_Minh. */
  now?: () => string;
};

export function vietnamTime(date = new Date()): string {
  return date.toLocaleString("sv-SE", { timeZone: "Asia/Ho_Chi_Minh" }).slice(0, 16);
}

/** One topic folder → AuditResult (pure analysis in audit.ts). */
export function auditTopicDir(dir: string, topicFile: string, lessonFiles: string[], quizFormatsOf: (ageGroup: string) => string[], display: (file: string) => string): AuditResult {
  const topicDoc = readParsed(topicFile, display);
  const front = topicFront(topicDoc);
  const slug = front.slug || path.basename(dir);
  const archivedTopic = isArchivedDoc(topicDoc);
  const lessons: AuditLesson[] = [];
  const names: string[] = [];
  const skipped: SkippedLesson[] = [];
  for (const file of lessonFiles) {
    const doc = readParsed(file, display);
    const name = path.basename(file);
    if (!archivedTopic && isArchivedDoc(doc)) {
      skipped.push({ file: name, slug: name.replace(/^\d{2}-/, "").replace(/\.md$/, ""), reason: "archived: true" });
      continue;
    }
    lessons.push(readLesson(doc, lessons.length + 1, name, slug));
    names.push(name.replace(/\.md$/, ""));
  }
  return auditTopic(
    {
      slug,
      dir: display(dir),
      file: topicDoc.display,
      title_en: front.title_en,
      age_group: front.age_group,
      archived: archivedTopic,
      lessons,
      skipped,
      route_tiers: routeSectionTiers(topicDoc, names) ?? readRouteTiers(readFileSync(topicFile, "utf8")),
    },
    { quizFormats: quizFormatsOf(front.age_group) },
  );
}

/**
 * SK-081: tiers of the `## Lộ trình` section (one `### <lesson file name>` block per lesson with
 * `tier: 1–4`), keyed by the lesson number of the audit (order among the lessons read). null when
 * _topic.md has no such section; then the older markdown table (readRouteTiers) is tried.
 */
function routeSectionTiers(topicDoc: ReturnType<typeof readParsed>, names: string[]): RouteTiers | null {
  const route = topicDoc.sections.find((section) => section.spec.kind === "route");
  if (!route) return null;
  const tiers: RouteTiers = new Map();
  for (const block of route.blocks) {
    const n = names.indexOf(block.key) + 1;
    const tier = block.fields.find((field) => field.name === "tier")?.value ?? "";
    if (n > 0 && /^[1-4]$/.test(tier)) tiers.set(n, Number(tier));
  }
  return tiers;
}

function writeGuarded(file: string, text: string, heading: string, force: boolean, display: (file: string) => string): "written" | "kept" {
  if (!force && existsSync(file) && sectionHasText(readFileSync(file, "utf8"), heading)) {
    console.log(`  giữ ${display(file)}: mục "${heading.replace(/^##\s*/, "")}" đã có chữ (ghi đè thì thêm --force)`);
    return "kept";
  }
  writeFileSync(file, text);
  return "written";
}

export function runQuizAudit(options: QuizAuditOptions): number {
  const found = discover(options.all ? [options.contentRoot] : options.inputs, options.display);
  if (!found.ok) {
    for (const message of found.messages) (found.exit === 2 ? console.error : console.log)(message);
    return found.exit;
  }
  let rules: Record<string, { authoring?: { quiz_formats?: string[] } }>;
  try {
    rules = JSON.parse(readFileSync(options.rulesFile, "utf8"));
  } catch (error) {
    console.error(`--rules ${options.display(options.rulesFile)}: không đọc được (${(error as Error).message})`);
    return 2;
  }
  const quizFormatsOf = (ageGroup: string) => rules[ageGroup]?.authoring?.quiz_formats ?? [];
  const meta = { generatedAt: (options.now ?? (() => vietnamTime()))(), command: options.command };
  mkdirSync(options.out, { recursive: true });

  const results: AuditResult[] = [];
  let failed = 0;
  let kept = 0;
  for (const topic of found.topics) {
    let result: AuditResult;
    try {
      result = auditTopicDir(topic.dir, topic.topicFile, topic.lessons, quizFormatsOf, options.display);
    } catch (error) {
      console.log(`${options.display(topic.dir)}: không đọc được (${(error as Error).message})`);
      failed += 1;
      continue;
    }
    results.push(result);
    const base = path.join(options.out, `quiz-${result.topic.slug}`);
    writeFileSync(`${base}.json`, renderTopicJson(result, meta));
    if (writeGuarded(`${base}.md`, renderTopicMarkdown(result, meta), CONCLUSION_HEADING, options.force, options.display) === "kept") kept += 1;
    const c = result.counts;
    console.log(
      `${result.topic.slug}${result.topic.archived ? " (lưu kho)" : ""}: ${c.lessons} bài · ý chưa hỏi ${c.key_points_unasked}/${c.key_points} · chỉ DOK 1 ${c.key_points_dok1_only} · ` +
        `core chưa kiểm ${c.core_untested}/${c.core_words} · chưa ôn ${c.core_not_reviewed} · cặp cùng dãy ${c.same_sequence_pairs} · cặp cùng Chơi ${c.same_play_pairs} · ` +
        `Khởi động 1 dạng ${c.warmup_single_format_lessons} · bậc ${c.tier_trend} · [?] ${c.unsure_cells}/${c.cells}`,
    );
  }
  if (options.all && results.length > 0) {
    const summary = path.join(options.out, "quiz-summary.md");
    if (writeGuarded(summary, renderSummary(results, meta), ORDER_HEADING, options.force, options.display) === "kept") kept += 1;
  }
  const unsure = results.reduce((n, result) => n + result.counts.unsure_cells, 0);
  console.log(
    `\nquiz audit: ${results.length} chủ đề · ${results.length * 2 + (options.all && results.length > 0 ? 1 : 0) - kept} file ghi vào ${options.display(options.out)}` +
      `${kept > 0 ? ` · giữ ${kept} file .md đã có kết luận` : ""} · ${unsure} ô [?] · lúc ${meta.generatedAt}${failed > 0 ? ` · ${failed} chủ đề lỗi` : ""}`,
  );
  return failed > 0 ? 1 : 0;
}
