// SK-128: `content-cli terms`: the K14 table of a group (or part of it), in learning order, and its
// text / JSON forms. Pure apart from reading files in groupLessons (group.ts).
import { analyzeLesson, SeenText, type Candidate, type LessonTerms } from "./analyze.ts";
import { GROUP_RANK, groupLessons, type GroupLesson } from "./group.ts";
import { textItems } from "./collect.ts";
import { loadWordLists, type WordLists } from "./words.ts";

/** K14 ceilings per group (docs/learning-philosophy.md K14): Explorer 2 · Discoverer 3 · Scientist 4. */
export const K14_CEILING: Readonly<Record<string, number>> = { explorer: 2, discoverer: 3, scientist: 4 };

export type LessonReport = { lesson: GroupLesson; terms: LessonTerms };

/**
 * Every lesson of the group in learning order, each analysed against the text of the lessons before
 * it. `below`: lessons of the younger groups count as seen too (reference only; pm 07/12 counts
 * "đã học" inside the group).
 */
export function analyzeGroup(lessons: readonly GroupLesson[], lists: WordLists = loadWordLists(), below: readonly GroupLesson[] = []): LessonReport[] {
  const seen = new SeenText(lists.sameRoot);
  for (const lesson of below) seen.add(textItems(lesson.doc));
  const reports: LessonReport[] = [];
  for (const lesson of lessons) {
    const known = lists.knownBy?.(lesson.group, lesson.topicSlug) ?? lists.known;
    const terms = analyzeLesson(lesson.doc, seen, known === lists.known ? lists : { ...lists, known });
    reports.push({ lesson, terms });
    seen.add(terms.items);
  }
  return reports;
}

/** Lessons of every group below `group`, learning order (for --below). */
export function lessonsBelow(root: string, group: string, display: (file: string) => string): GroupLesson[] {
  return GROUP_RANK.slice(0, Math.max(0, GROUP_RANK.indexOf(group))).flatMap((lower) => groupLessons(root, lower, display));
}

/** "01-sao-sinh-ra-va-chet-di.md:27": the file name is enough inside a block headed by the full path. */
const place = (file: string, line: number) => `${file.slice(file.lastIndexOf("/") + 1)}:${line}`;

/** Source names as the report prints them: `plain` is a term of another lesson used without bold (SK-150). */
const SOURCE_NAME: Readonly<Record<string, string>> = { plain: "không in đậm" };

function candidateLine(candidate: Candidate, display: string): string {
  return `${candidate.term} (${place(display, candidate.line)}; ${candidate.sources.map((source) => SOURCE_NAME[source] ?? source).join("+")})`;
}

export type TermsView = { reports: LessonReport[]; display: (file: string) => string; unknownLimit: number };

/** Plain text, one block per lesson, topics headed; ends with a markdown table of the K14 counts. */
export function renderTerms(view: TermsView): string {
  const out: string[] = [];
  const rows: string[] = ["| Nhóm | Chủ đề | Bài | K14 máy | Trần | Thuật ngữ mới |", "| --- | --- | --- | --- | --- | --- |"];
  let heading = "";
  for (const { lesson, terms } of view.reports) {
    const here = `${lesson.group} #${lesson.topicOrder} ${lesson.topicSlug}`;
    if (here !== heading) {
      heading = here;
      out.push("", `## ${here}`);
    }
    const file = view.display(lesson.file);
    const ceiling = K14_CEILING[lesson.group] ?? Infinity;
    const count = terms.candidates.length;
    const flag = count > ceiling ? " VƯỢT TRẦN" : "";
    out.push("", `${file} · K14 máy ${count} (trần ${ceiling})${flag}`);
    out.push(`  thuật ngữ mới: ${count === 0 ? "(không)" : terms.candidates.map((candidate) => candidateLine(candidate, file)).join(", ")}`);
    if (terms.alreadySeen.length > 0) out.push(`  đã gặp ở bài trước (không tính): ${terms.alreadySeen.map((candidate) => candidate.term).join(", ")}`);
    if (terms.compoundSeen.length > 0) out.push(`  cụm từ đã gặp, không tính: ${terms.compoundSeen.map((candidate) => candidate.term).join(", ")}`);
    if (terms.proper.length > 0) out.push(`  tên riêng (không tính; chỉ tính nếu Quiz hỏi tới): ${terms.proper.join(", ")}`);
    if (terms.ignored.length > 0) out.push(`  bỏ qua (từ thường): ${terms.ignored.join(", ")}`);
    const shown = terms.strange.slice(0, view.unknownLimit);
    const more = terms.strange.length - shown.length;
    out.push(`  từ lạ khác (${terms.strange.length}): ${shown.length === 0 ? "(không)" : shown.map((word) => `${word.word} (${place(file, word.line)})`).join(", ")}${more > 0 ? `, … +${more}` : ""}`);
    rows.push(`| ${lesson.group} | #${lesson.topicOrder} ${lesson.topicSlug} | ${String(lesson.lessonOrder).padStart(2, "0")} | ${count}${flag ? " (!)" : ""} | ${ceiling} | ${terms.candidates.map((candidate) => candidate.term).join(", ")} |`);
  }
  out.push("", ...rows);
  const over = view.reports.filter(({ lesson, terms }) => terms.candidates.length > (K14_CEILING[lesson.group] ?? Infinity)).length;
  out.push("", `terms: ${view.reports.length} bài · ${over} bài vượt trần K14`);
  return out.join("\n").replace(/^\n/, "");
}

/** The same data as JSON (--json). */
export function termsJson(view: TermsView): unknown {
  return view.reports.map(({ lesson, terms }) => ({
    file: view.display(lesson.file),
    group: lesson.group,
    topic: lesson.topicSlug,
    topic_order: lesson.topicOrder,
    lesson_order: lesson.lessonOrder,
    ceiling: K14_CEILING[lesson.group] ?? null,
    k14: terms.candidates.length,
    terms: terms.candidates.map((candidate) => ({ term: candidate.term, line: candidate.line, sources: candidate.sources })),
    already_seen: terms.alreadySeen.map((candidate) => candidate.term),
    compound_seen: terms.compoundSeen.map((candidate) => candidate.term),
    proper_names: terms.proper,
    ignored: terms.ignored,
    strange: terms.strange.map((word) => ({ word: word.word, line: word.line })),
  }));
}
