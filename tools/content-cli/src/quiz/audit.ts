// `quiz audit` (SK-082, docs/quiz-engine-proposal.md mục 3.1): one common yardstick for the topics
// already written. Reads the markdown structure only (syntax.ts: the same parser as validate), so a
// lesson that fails content-schema, or still has a build_tray block (SK-078 drops it from the JSON),
// is still audited. Pure: no I/O; command.ts reads the files and writes docs/audit/.
//
// Matching a question with a key point reuses the word splitter, stop words and stemmer of
// src/validate/key-points.ts (SK-069, copied from KeyPointPictures of the app) and its threshold of
// two shared words (no_shared_words). Definitions ("được hỏi", "được kiểm", "được ôn", bậc) are in
// the README section "quiz audit"; keep both in step.
import type { Block, Field, ParsedMd } from "../markdown/syntax.ts";
import { keyPointWords } from "../validate/key-points.ts";

// ---------------------------------------------------------------- model read from markdown

export type AuditCellKind = "warmup" | "play" | "quiz";

export type RecallFrom = {
  kind: string;
  /** `recall_from.lesson` as written: <topic slug>/<lesson slug>. */
  lesson?: string;
  /** The ref names a lesson of this topic. */
  same_topic: boolean;
  /** Position (1-based) of that lesson among the audited lessons of this topic; null when not found. */
  lesson_n: number | null;
};

export type AuditCell = {
  lesson: number;
  /** Block key as written: w1…w3, q1…q6, or "play". */
  cell: string;
  kind: AuditCellKind;
  /** Quiz format, or the play type (sort_into_groups, build_tray). */
  format: string | null;
  dok: number | null;
  recall_from: RecallFrom | null;
  misconception: string | null;
  /** prompt / statement / sentence (EN) the child reads. */
  question_en: string;
  /** Only the statement / sentence (EN) when the block has one: the words compared with key points (the prompt is then a stock line). Absent: question_en is used. */
  question_match_en?: string;
  /** Labels (EN) of the correct answer: correct options, `answers` bank cards, every order_sequence card, the bars of the correct option. */
  answer_en: string[];
  /** Every label (EN) of the block: options, bank cards, cards, bars; play: groups and items. */
  labels_en: string[];
  /** explanation_correct.en: not used by the counted match, only by the hint shown on `[?]` cells. */
  explanation_en: string;
  /** Options, bank cards or cards shown (true_false = 2); play: items. */
  choice_count: number | null;
  /** Play only: number of groups (baskets). */
  group_count: number | null;
};

export type AuditVocab = { key: string; tier: string; term_en: string };

export type AuditLesson = {
  n: number;
  file: string;
  slug: string;
  title_en: string;
  key_points: string[];
  warmup: AuditCell[];
  play: AuditCell | null;
  quiz: AuditCell[];
  vocab: AuditVocab[];
};

/** A lesson file skipped because it is archived inside a topic that is not (SK-062). */
export type SkippedLesson = { file: string; slug: string; reason: string };

/** A row of the lộ trình table of _topic.md (SK-081): lesson number → bậc. */
export type RouteTiers = Map<number, number>;

export type AuditTopicInput = {
  slug: string;
  dir: string;
  file: string;
  title_en: string;
  age_group: string;
  archived: boolean;
  lessons: AuditLesson[];
  skipped: SkippedLesson[];
  route_tiers: RouteTiers | null;
};

const field = (fields: Field[], name: string) => fields.find((entry) => entry.name === name)?.value.trim() ?? "";
const list = (value: string) => value.split(",").map((part) => part.trim()).filter(Boolean);
const frontValue = (doc: ParsedMd, name: string) => (doc.frontmatter ? field(doc.frontmatter.fields, name) : "");
const sectionOf = (doc: ParsedMd, name: string) => doc.sections.find((section) => section.spec.name === name);

function numberOrNull(value: string): number | null {
  if (!/^\d+$/.test(value)) return null;
  return Number(value);
}

/** One question block (Khởi động or Quiz) → cell; `lesson_n` of recall_from is filled later. */
function questionCell(block: Block, lesson: number, kind: "warmup" | "quiz", topicSlug: string): AuditCell {
  const format = field(block.fields, "format") || null;
  const question = ["prompt.en", "statement.en", "sentence.en"].map((name) => field(block.fields, name)).filter(Boolean).join(" ");
  const stem = ["statement.en", "sentence.en"].map((name) => field(block.fields, name)).filter(Boolean).join(" ");
  const label = (fields: Field[]) => field(fields, "label.en");
  const options = block.children.filter((child) => child.type === "option");
  const bank = block.children.filter((child) => child.type === "bank");
  const items = block.children.filter((child) => child.type === "item");
  const bars = block.children.filter((child) => child.type === "bar");
  const answers = new Set(list(field(block.fields, "answers")));
  const answer: string[] = [];
  answer.push(...options.filter((child) => field(child.fields, "correct") === "true").map((child) => label(child.fields)));
  answer.push(...bank.filter((child) => answers.has(child.key)).map((child) => label(child.fields)));
  if (format === "order_sequence") answer.push(...items.map((child) => label(child.fields)));
  const recallKind = field(block.fields, "recall_from.kind");
  const recallLesson = field(block.fields, "recall_from.lesson");
  const recall: RecallFrom | null = recallKind || recallLesson
    ? {
        kind: recallKind || "lesson",
        ...(recallLesson ? { lesson: recallLesson } : {}),
        same_topic: recallLesson.split("/")[0] === topicSlug,
        lesson_n: null,
      }
    : null;
  const choices = format === "true_false" ? 2 : options.length || bank.length || items.length || null;
  return {
    lesson,
    cell: block.key,
    kind,
    format,
    dok: numberOrNull(field(block.fields, "dok")),
    recall_from: recall,
    misconception: field(block.fields, "misconception") || null,
    question_en: question,
    ...(stem && stem !== question ? { question_match_en: stem } : {}),
    answer_en: answer.filter(Boolean),
    labels_en: [...options, ...bank, ...items, ...bars].map((child) => label(child.fields)).filter(Boolean),
    explanation_en: field(block.fields, "explanation_correct.en"),
    choice_count: choices,
    group_count: null,
  };
}

function playCell(block: Block, lesson: number): AuditCell {
  const groups = block.children.filter((child) => child.type === "group");
  const items = block.children.filter((child) => child.type === "item");
  const labels = [...groups, ...items].map((child) => field(child.fields, "label.en")).filter(Boolean);
  return {
    lesson,
    cell: "play",
    kind: "play",
    format: field(block.fields, "type") || null,
    dok: null,
    recall_from: null,
    misconception: null,
    question_en: field(block.fields, "prompt.en"),
    answer_en: groups.map((child) => field(child.fields, "label.en")).filter(Boolean),
    labels_en: labels,
    explanation_en: "",
    choice_count: items.length,
    group_count: groups.length,
  };
}

/** A lesson file → model. `n` is its position among the audited lessons of the topic. */
export function readLesson(doc: ParsedMd, n: number, fileName: string, topicSlug: string): AuditLesson {
  const keyPoints = sectionOf(doc, "Ý chính");
  const points: string[] = [];
  for (let i = 1; i <= 9; i++) {
    const text = keyPoints ? field(keyPoints.fields, `${i}.en`) : "";
    if (text) points.push(text);
  }
  const title = sectionOf(doc, "Tiêu đề");
  const play = sectionOf(doc, "Chơi")?.blocks[0];
  return {
    n,
    file: fileName,
    slug: frontValue(doc, "slug") || fileName.replace(/^\d{2}-/, "").replace(/\.md$/, ""),
    title_en: title ? field(title.fields, "en") : "",
    key_points: points,
    warmup: (sectionOf(doc, "Khởi động")?.blocks ?? []).map((block) => questionCell(block, n, "warmup", topicSlug)),
    play: play ? playCell(play, n) : null,
    quiz: (sectionOf(doc, "Quiz")?.blocks ?? []).map((block) => questionCell(block, n, "quiz", topicSlug)),
    vocab: (sectionOf(doc, "Từ vựng")?.blocks ?? []).map((block) => ({ key: block.key, tier: field(block.fields, "tier"), term_en: field(block.fields, "term.en") })),
  };
}

export const isArchivedDoc = (doc: ParsedMd) => frontValue(doc, "archived") === "true";
export const topicFront = (doc: ParsedMd) => ({
  slug: frontValue(doc, "slug"),
  age_group: frontValue(doc, "age_group"),
  title_en: field(sectionOf(doc, "Tiêu đề")?.fields ?? [], "en"),
});

/**
 * The lộ trình table of _topic.md as first drafted (SK-081, R6): a markdown table whose header has a
 * column "Bài" and a column "Bậc"; rows whose "Bài" cell starts with the lesson number. Read from
 * the raw text (it lives under ## Ghi chú, which the parser skips). null when the file has no such
 * table. Dev 29/11: the final syntax is the `## Lộ trình` section (### blocks with `tier:`), read
 * first by quiz/command.ts (routeSectionTiers); this table stays as a fallback.
 */
export function readRouteTiers(raw: string): RouteTiers | null {
  const lines = raw.split(/\r?\n/);
  const cells = (line: string) => line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!;
    if (!line.trim().startsWith("|")) continue;
    const header = cells(line).map((cell) => cell.replace(/[*_`]/g, "").toLowerCase());
    const lessonCol = header.findIndex((cell) => cell === "bài");
    const tierCol = header.findIndex((cell) => cell === "bậc");
    if (lessonCol === -1 || tierCol === -1) continue;
    const tiers: RouteTiers = new Map();
    for (let j = i + 2; j < lines.length && lines[j]!.trim().startsWith("|"); j++) {
      const row = cells(lines[j]!);
      const lesson = /^\D{0,3}(\d+)/.exec(row[lessonCol] ?? "");
      const tier = /([1-4])/.exec(row[tierCol] ?? "");
      if (lesson && tier) tiers.set(Number(lesson[1]), Number(tier[1]));
    }
    if (tiers.size > 0) return tiers;
  }
  return null;
}

// ---------------------------------------------------------------- matching a cell with a key point

export type KeyPointRef = { id: string; lesson: number; index: number; en: string };

export type MatchStatus = "ok" | "unsure" | "outside";

export type CellMatch = {
  /** Key point id "<lesson>.<index>" (best guess when unsure); null: none (outside, or no shared word). */
  key_point: string | null;
  /** Shared words + OWN_LESSON_BONUS (own lesson or recall_from lesson). */
  score: number;
  status: MatchStatus;
  /** Why unsure / outside; null when ok. */
  reason: string | null;
  shared: string[];
  /** Best three candidates (at least one shared word), best first; score = shared words + OWN_LESSON_BONUS. */
  candidates: { key_point: string; score: number }[];
  /**
   * `[?]` cells only: the same match with explanation_correct.en added to the words. A hint for the
   * content-editor and data to tune the matcher after the tester's check (SK-082 decision 2); never counted.
   */
  hint?: { key_point: string | null; score: number; sure: boolean };
};

/** Threshold of SK-069 (no_shared_words): fewer than two shared words is not a match. */
export const MIN_SHARED_WORDS = 2;

/**
 * Lượt 2 (tester check 29/11): a key point of the lesson the cell belongs to (Quiz, Chơi) or of the
 * lesson `recall_from.lesson` names gets this bonus on top of its shared words. Before, that
 * priority only broke ties, so a later lesson's question with two words of an earlier key point and
 * one of its own was matched for sure to the earlier one (D 4·q6, 5·q6 → 1.3).
 */
export const OWN_LESSON_BONUS = 1;

/**
 * Lượt 2: sure only when the best key point leads the next candidate by at least this much
 * (shared words + bonus). A lead of 1 was wrong in about one cell out of five on the two sample
 * topics; those cells become `[?]` with every candidate listed.
 */
export const MIN_LEAD = 2;

/** How many candidates a cell keeps (best first). */
const MAX_CANDIDATES = 3;

/**
 * Words of the question the child reads: the sentence or statement when the block has one (the
 * prompt is then a stock line such as "Pick the missing word" or "Is Na right?"), else the prompt.
 */
export function questionWordsText(cell: AuditCell): string {
  return cell.question_match_en ?? cell.question_en;
}

/** Words of a cell compared with key points: the question plus the correct answer (play: prompt, groups and items). */
export function cellWords(cell: AuditCell, withExplanation = false): Set<string> {
  const text = cell.kind === "play" ? [cell.question_en, ...cell.labels_en] : [questionWordsText(cell), ...cell.answer_en];
  if (withExplanation) text.push(cell.explanation_en);
  return keyPointWords(text.join(" "));
}

/**
 * Best key point for a cell among the key points of the lessons before it and, for a Quiz or Chơi
 * cell, of its own lesson (a question cannot ask what is taught later; Khởi động comes before the
 * Học part, so it cannot ask its own lesson). Score = shared words + OWN_LESSON_BONUS when the key
 * point is of the cell's own lesson or of the lesson `recall_from.lesson` names. Sure: at least
 * MIN_SHARED_WORDS shared words and a lead of MIN_LEAD over the next candidate; otherwise `[?]`.
 * Outside (not counted, not `[?]`): recall_from names another topic, or kind prior_knowledge.
 */
export function matchCell(cell: AuditCell, keyPoints: KeyPointRef[]): CellMatch {
  const match = matchWords(cell, keyPoints, false);
  if (match.status !== "unsure" || !cell.explanation_en) return match;
  const hint = matchWords(cell, keyPoints, true);
  return { ...match, hint: { key_point: hint.key_point, score: hint.score, sure: hint.status === "ok" } };
}

function matchWords(cell: AuditCell, keyPoints: KeyPointRef[], withExplanation: boolean): CellMatch {
  const recall = cell.recall_from;
  if (recall && recall.kind === "prior_knowledge") return { key_point: null, score: 0, status: "outside", reason: "kiến thức nền (recall_from.kind: prior_knowledge)", shared: [], candidates: [] };
  if (recall && recall.lesson && !recall.same_topic) return { key_point: null, score: 0, status: "outside", reason: `ôn chủ đề khác: ${recall.lesson}`, shared: [], candidates: [] };
  const words = cellWords(cell, withExplanation);
  const ownLesson = cell.kind === "warmup" ? null : cell.lesson;
  const favoured = (point: KeyPointRef) => point.lesson === ownLesson || (recall?.lesson_n != null && point.lesson === recall.lesson_n);
  const tier = (point: KeyPointRef) => (point.lesson === ownLesson ? 0 : recall?.lesson_n != null && point.lesson === recall.lesson_n ? 1 : 2);
  const scored = keyPoints
    .filter((point) => point.lesson < cell.lesson || point.lesson === ownLesson)
    .map((point) => {
      const shared = [...keyPointWords(point.en)].filter((word) => words.has(word));
      const bonus = shared.length > 0 && favoured(point) ? OWN_LESSON_BONUS : 0;
      return { point, words: shared.length, score: shared.length + bonus, shared, tier: tier(point) };
    })
    .filter((entry) => entry.words > 0)
    .sort((a, b) => b.score - a.score || a.tier - b.tier || b.words - a.words || a.point.lesson - b.point.lesson || a.point.index - b.point.index);
  const candidates = scored.slice(0, MAX_CANDIDATES).map((entry) => ({ key_point: entry.point.id, score: entry.score }));
  const best = scored[0];
  if (!best) return { key_point: null, score: 0, status: "unsure", reason: "không chung từ nào với ý chính", shared: [], candidates };
  const base = { key_point: best.point.id, score: best.score, shared: best.shared, candidates };
  if (best.words < MIN_SHARED_WORDS) return { ...base, status: "unsure", reason: `dưới ${MIN_SHARED_WORDS} từ chung` };
  const close = scored.slice(1).filter((entry) => best.score - entry.score < MIN_LEAD);
  if (close.length > 0) {
    const tied = close.filter((entry) => entry.score === best.score);
    const reason = tied.length > 0 ? `hoà điểm: ${[best, ...tied].map((entry) => entry.point.id).join(", ")}` : `cách ý kế dưới ${MIN_LEAD} điểm: ${best.point.id}, ${close[0]!.point.id}`;
    return { ...base, status: "unsure", reason };
  }
  return { ...base, status: "ok", reason: null };
}

// ---------------------------------------------------------------- vocabulary

/** Stems of a term (term.en); a term with no word left after the stop list keeps its raw words. */
export function termStems(term: string): string[] {
  const stems = [...keyPointWords(term)];
  return stems.length > 0 ? stems : term.toLowerCase().split(/[^a-z]+/).filter(Boolean);
}

/** The term is in the text: every stem of the term is a word of the text (key-points.ts splitter). */
export function termIn(term: string, text: string): boolean {
  const stems = termStems(term);
  if (stems.length === 0) return false;
  const words = keyPointWords(text);
  const tokens = text.toLowerCase().split(/[^a-z]+/).filter(Boolean);
  const raw = new Set(tokens);
  // A one-word term written as two words ("freshwater" / "fresh water"): two adjacent words joined.
  for (let i = 1; i < tokens.length; i++) for (const joined of keyPointWords(tokens[i - 1]! + tokens[i]!)) raw.add(joined);
  return stems.every((stem) => words.has(stem) || raw.has(stem));
}

/** Where a core word counts as tested in its own lesson: correct answer of a Quiz question, or the question of q2 (Từ mới). */
function testedIn(term: string, lesson: AuditLesson): string[] {
  return lesson.quiz.flatMap((cell) => {
    const inAnswer = cell.answer_en.some((label) => termIn(term, label));
    const inQ2 = cell.cell === "q2" && termIn(term, cell.question_en);
    return inAnswer || inQ2 ? [`${cell.cell}${inAnswer ? "" : " (câu hỏi)"}`] : [];
  });
}

/** Quiz cells of the lesson whose question has the word, other than those that count as tested. */
function inQuestion(term: string, lesson: AuditLesson, tested: string[]): string[] {
  const counted = new Set(tested.map((cell) => cell.split(" ")[0]));
  return lesson.quiz.filter((cell) => !counted.has(cell.cell) && termIn(term, cell.question_en)).map((cell) => cell.cell);
}

/** Where a core word is reviewed in a later lesson: question or any label of a Khởi động or Quiz question. */
function reviewedIn(term: string, later: AuditLesson[]): { lesson: number; cell: string }[] {
  return later.flatMap((lesson) =>
    [...lesson.warmup, ...lesson.quiz]
      .filter((cell) => termIn(term, [cell.question_en, ...cell.labels_en].join(" ")))
      .map((cell) => ({ lesson: lesson.n, cell: cell.cell })),
  );
}

// ---------------------------------------------------------------- template, bậc

export const FORMAT_ABBR: Readonly<Record<string, string>> = {
  single_choice: "SC",
  true_false: "TF",
  multi_choice: "MC",
  fill_blank_bank: "FB",
  order_sequence: "OS",
  picture_bar_chart: "BC",
};
export const abbr = (format: string | null) => (format ? FORMAT_ABBR[format] ?? format : "—");

export type PlayKind = "sort_into_groups" | "build_tray" | "none" | string;

/**
 * Estimated bậc (docs/quiz-thinking-tools-proposal.md mục 11.2) of the Chơi and of question 5.
 * build_tray has no bậc (khay cũ, chờ SK-079). Explorer: giỏ 2 giỏ ≤ 4 thẻ = 1, 2 giỏ more = 2,
 * 3 giỏ ≤ 5 thẻ = 3, 3 giỏ 6+ = 4; câu 5 with ≤ 2 choices = 1, 3+ = 2, order_sequence 3 = 2, 4+ = 4.
 * Discoverer: giỏ = 1; SC, TF, FB, MC = 1; OS, BC = 2.
 */
export function estimateTier(ageGroup: string, play: AuditCell | null, q5: AuditCell | undefined): { tier: number | null; play: number | null; q5: number | null } {
  let playTier: number | null = null;
  if (play && play.format === "sort_into_groups") {
    const groups = play.group_count ?? 0;
    const items = play.choice_count ?? 0;
    playTier = ageGroup === "explorer" ? (groups <= 2 ? (items <= 4 ? 1 : 2) : items <= 5 ? 3 : 4) : 1;
  }
  let q5Tier: number | null = null;
  if (q5?.format) {
    const choices = q5.choice_count ?? 0;
    if (ageGroup === "explorer") q5Tier = q5.format === "order_sequence" ? (choices >= 4 ? 4 : 2) : choices >= 3 ? 2 : 1;
    else q5Tier = q5.format === "order_sequence" || q5.format === "picture_bar_chart" ? 2 : 1;
  }
  const known = [playTier, q5Tier].filter((value): value is number => value !== null);
  return { tier: known.length > 0 ? Math.max(...known) : null, play: playTier, q5: q5Tier };
}

// ---------------------------------------------------------------- the audit

export type WarningCode =
  | "lp_unasked"
  | "lp_dok1_only"
  | "lp_over_asked"
  | "word_untested"
  | "word_not_reviewed"
  | "topic_quiz_same_sequence"
  | "topic_format_unused"
  | "topic_play_repeat"
  | "play_legacy_tray"
  | "warmup_same_format"
  | "topic_curve_drop"
  | "match_unsure";

export type AuditWarning = { code: WarningCode; message: string; lesson?: number; cell?: string; key_point?: string; word?: string };

export type KeyPointRow = KeyPointRef & {
  /** Khởi động and Quiz cells matched for sure (status ok). */
  asked: string[];
  asked_count: number;
  max_dok: number | null;
  /** Play cells matched for sure (not counted as asked). */
  play: string[];
  /** Unsure cells that may ask this key point: it is the best guess, another candidate, or the hint with the explanation. */
  maybe: string[];
};

/** `in_question`: Quiz cells of the same lesson whose question has the word but that do not count as tested (information only). */
export type CoreWordRow = { lesson: number; key: string; term: string; tested_in: string[]; in_question: string[]; reviewed_in: { lesson: number; cell: string }[]; last_lesson: boolean };

export type LessonTemplate = {
  lesson: number;
  quiz_formats: string[];
  warmup_formats: string[];
  warmup_distinct: number;
  play: PlayKind;
  play_groups: number | null;
  play_items: number | null;
  q5_format: string | null;
  q5_choices: number | null;
  tier: number | null;
  tier_source: "_topic.md" | "estimated" | null;
  tier_play: number | null;
  tier_q5: number | null;
};

export type AuditResult = {
  topic: { slug: string; dir: string; file: string; title_en: string; age_group: string; archived: boolean };
  lessons: (Omit<AuditLesson, "warmup" | "play" | "quiz"> & { cells: string[] })[];
  skipped_lessons: SkippedLesson[];
  cells: (AuditCell & { cell_id: string; match: CellMatch })[];
  key_points: KeyPointRow[];
  core_words: CoreWordRow[];
  extra_words: { lesson: number; key: string; term: string }[];
  template: {
    lessons: LessonTemplate[];
    allowed_formats: string[];
    unused_formats: string[];
    same_sequence_pairs: [number, number][];
    play_types: string[];
    same_play_pairs: [number, number][];
    warmup_single_format_lessons: number[];
    tier_source: "_topic.md" | "estimated";
    tier_drops: [number, number][];
    tier_trend: "tăng" | "phẳng" | "giảm" | "—";
  };
  warnings: AuditWarning[];
  counts: AuditCounts;
};

export type AuditCounts = {
  lessons: number;
  key_points: number;
  key_points_unasked: number;
  key_points_dok1_only: number;
  key_points_over_asked: number;
  core_words: number;
  core_untested: number;
  /** Untested core words that are still in the question of a Quiz cell of their lesson. */
  core_untested_in_question: number;
  core_not_reviewed: number;
  same_sequence_pairs: number;
  play_types: number;
  same_play_pairs: number;
  legacy_tray_lessons: number;
  warmup_single_format_lessons: number;
  tier_trend: string;
  unsure_cells: number;
  cells: number;
};

export type AuditOptions = { quizFormats: string[] };

/**
 * An unsure cell may ask a key point when it is its best guess, any of its candidates or the hint
 * with the explanation (lượt 2: before, only the best guess, so a key point that was only a second
 * candidate was reported unasked with no cell to look at: E 2.3, 6.3, 7.3).
 */
export function mayAsk(match: CellMatch, keyPoint: string): boolean {
  return match.key_point === keyPoint || match.candidates.some((entry) => entry.key_point === keyPoint) || match.hint?.key_point === keyPoint;
}

/** Asked more than this many times is reported (lp_over_asked). */
export const MAX_ASKED = 4;

export function auditTopic(input: AuditTopicInput, options: AuditOptions): AuditResult {
  const lessons = input.lessons;
  const bySlug = new Map(lessons.map((lesson) => [`${input.slug}/${lesson.slug}`, lesson.n]));
  for (const lesson of lessons) {
    for (const cell of lesson.warmup) if (cell.recall_from?.lesson && cell.recall_from.same_topic) cell.recall_from.lesson_n = bySlug.get(cell.recall_from.lesson) ?? null;
  }
  const keyPoints: KeyPointRef[] = lessons.flatMap((lesson) => lesson.key_points.map((en, i) => ({ id: `${lesson.n}.${i + 1}`, lesson: lesson.n, index: i + 1, en })));
  const allCells = lessons.flatMap((lesson) => [...lesson.warmup, ...(lesson.play ? [lesson.play] : []), ...lesson.quiz]);
  const cells = allCells.map((cell) => ({ ...cell, cell_id: `${cell.lesson}·${cell.cell}`, match: matchCell(cell, keyPoints) }));
  const warnings: AuditWarning[] = [];

  // Key points.
  const keyPointRows: KeyPointRow[] = keyPoints.map((point) => {
    const sure = cells.filter((cell) => cell.match.status === "ok" && cell.match.key_point === point.id);
    const asked = sure.filter((cell) => cell.kind !== "play");
    const doks = asked.map((cell) => cell.dok).filter((dok): dok is number => dok !== null);
    return {
      ...point,
      asked: asked.map((cell) => cell.cell_id),
      asked_count: asked.length,
      max_dok: doks.length > 0 ? Math.max(...doks) : null,
      play: sure.filter((cell) => cell.kind === "play").map((cell) => cell.cell_id),
      maybe: cells.filter((cell) => cell.match.status === "unsure" && mayAsk(cell.match, point.id)).map((cell) => cell.cell_id),
    };
  });
  for (const row of keyPointRows) {
    if (row.asked_count === 0) warnings.push({ code: "lp_unasked", key_point: row.id, lesson: row.lesson, message: `ý ${row.id} không được câu nào hỏi${row.maybe.length > 0 ? ` (có thể: ${row.maybe.join(", ")} [?])` : ""}: "${row.en}"` });
    else if (row.max_dok === 1) warnings.push({ code: "lp_dok1_only", key_point: row.id, lesson: row.lesson, message: `ý ${row.id} chỉ được hỏi ở DOK 1 (${row.asked.join(", ")})${row.maybe.length > 0 ? ` (có thể thêm: ${row.maybe.join(", ")} [?])` : ""}` });
    if (row.asked_count > MAX_ASKED) warnings.push({ code: "lp_over_asked", key_point: row.id, lesson: row.lesson, message: `ý ${row.id} được hỏi ${row.asked_count} lần (quá ${MAX_ASKED}): ${row.asked.join(", ")}` });
  }

  // Core words.
  const coreWords: CoreWordRow[] = [];
  const extraWords: { lesson: number; key: string; term: string }[] = [];
  const lastN = lessons.at(-1)?.n;
  for (const lesson of lessons) {
    for (const word of lesson.vocab) {
      const term = word.term_en || word.key.replace(/_/g, " ");
      if (word.tier !== "core") {
        extraWords.push({ lesson: lesson.n, key: word.key, term });
        continue;
      }
      const tested = testedIn(term, lesson);
      const row: CoreWordRow = {
        lesson: lesson.n,
        key: word.key,
        term,
        tested_in: tested,
        in_question: inQuestion(term, lesson, tested),
        reviewed_in: reviewedIn(term, lessons.filter((other) => other.n > lesson.n)),
        last_lesson: lesson.n === lastN,
      };
      coreWords.push(row);
      if (row.tested_in.length === 0) warnings.push({ code: "word_untested", lesson: lesson.n, word: term, message: `từ core "${term}" (bài ${lesson.n}) không được kiểm ở bài ${lesson.n}${row.in_question.length > 0 ? ` (chỉ có trong câu hỏi ${row.in_question.join(", ")})` : ""}` });
      if (!row.last_lesson && row.reviewed_in.length === 0) warnings.push({ code: "word_not_reviewed", lesson: lesson.n, word: term, message: `từ core "${term}" (bài ${lesson.n}) không được ôn ở bài sau` });
    }
  }

  // Template.
  const templates: LessonTemplate[] = lessons.map((lesson) => {
    const q5 = lesson.quiz.find((cell) => cell.cell === "q5") ?? lesson.quiz[4];
    const estimate = estimateTier(input.age_group, lesson.play, q5);
    const fromRoute = input.route_tiers?.get(lesson.n);
    const warmupFormats = lesson.warmup.map((cell) => cell.format ?? "—");
    return {
      lesson: lesson.n,
      quiz_formats: lesson.quiz.map((cell) => cell.format ?? "—"),
      warmup_formats: warmupFormats,
      warmup_distinct: new Set(warmupFormats).size,
      play: lesson.play?.format ?? "none",
      play_groups: lesson.play?.group_count ?? null,
      play_items: lesson.play?.choice_count ?? null,
      q5_format: q5?.format ?? null,
      q5_choices: q5?.choice_count ?? null,
      tier: input.route_tiers ? (fromRoute ?? null) : estimate.tier,
      tier_source: input.route_tiers ? (fromRoute !== undefined ? "_topic.md" : null) : estimate.tier !== null ? "estimated" : null,
      tier_play: estimate.play,
      tier_q5: estimate.q5,
    };
  });
  const samePairs: [number, number][] = [];
  const samePlay: [number, number][] = [];
  const drops: [number, number][] = [];
  for (let i = 1; i < templates.length; i++) {
    const a = templates[i - 1]!;
    const b = templates[i]!;
    if (a.quiz_formats.length > 0 && a.quiz_formats.join(",") === b.quiz_formats.join(",")) samePairs.push([a.lesson, b.lesson]);
    if (a.play !== "none" && a.play === b.play) samePlay.push([a.lesson, b.lesson]);
    if (a.tier !== null && b.tier !== null && b.tier < a.tier) drops.push([a.lesson, b.lesson]);
  }
  for (const [a, b] of samePairs) warnings.push({ code: "topic_quiz_same_sequence", lesson: b, message: `bài ${a} và bài ${b} cùng dãy format ${templates.find((t) => t.lesson === b)!.quiz_formats.map(abbr).join(" · ")} (R3)` });
  const used = new Set(lessons.flatMap((lesson) => lesson.quiz.map((cell) => cell.format)));
  const unused = options.quizFormats.filter((format) => !used.has(format));
  if (unused.length > 0) warnings.push({ code: "topic_format_unused", message: `format cho phép chưa dùng ở Quiz cả chủ đề: ${unused.join(", ")} (R3)` });
  for (const [a, b] of samePlay) warnings.push({ code: "topic_play_repeat", lesson: b, message: `bài ${a} và bài ${b} cùng dạng Chơi ${templates.find((t) => t.lesson === b)!.play} (R2)` });
  const legacy = templates.filter((t) => t.play === "build_tray").map((t) => t.lesson);
  if (legacy.length > 0) warnings.push({ code: "play_legacy_tray", message: `${legacy.length} bài Chơi còn là khay cũ (build_tray, chờ SK-079): bài ${legacy.join(", ")}` });
  const singleWarmup = templates.filter((t) => t.warmup_formats.length > 0 && t.warmup_distinct < 2).map((t) => t.lesson);
  for (const lesson of singleWarmup) warnings.push({ code: "warmup_same_format", lesson, message: `bài ${lesson}: Khởi động chỉ một dạng (${[...new Set(templates.find((t) => t.lesson === lesson)!.warmup_formats)].map(abbr).join("")}) (R5)` });
  for (const [a, b] of drops) warnings.push({ code: "topic_curve_drop", lesson: b, message: `bậc giảm từ bài ${a} (${templates.find((t) => t.lesson === a)!.tier}) sang bài ${b} (${templates.find((t) => t.lesson === b)!.tier}) (R1)` });
  const tiers = templates.map((t) => t.tier).filter((tier): tier is number => tier !== null);
  const trend: AuditResult["template"]["tier_trend"] = tiers.length < 2 ? "—" : drops.length > 0 ? "giảm" : tiers.at(-1)! > tiers[0]! ? "tăng" : "phẳng";

  const unsure = cells.filter((cell) => cell.match.status === "unsure");
  for (const cell of unsure) warnings.push({ code: "match_unsure", lesson: cell.lesson, cell: cell.cell, message: `${cell.cell_id}: không chắc ý chính nào (${cell.match.reason}) [?]` });

  const playTypes = [...new Set(templates.map((t) => t.play).filter((play) => play !== "none"))];
  return {
    topic: { slug: input.slug, dir: input.dir, file: input.file, title_en: input.title_en, age_group: input.age_group, archived: input.archived },
    lessons: lessons.map(({ warmup, play, quiz, ...rest }) => ({ ...rest, cells: [...warmup, ...(play ? [play] : []), ...quiz].map((cell) => cell.cell) })),
    skipped_lessons: input.skipped,
    cells,
    key_points: keyPointRows,
    core_words: coreWords,
    extra_words: extraWords,
    template: {
      lessons: templates,
      allowed_formats: options.quizFormats,
      unused_formats: unused,
      same_sequence_pairs: samePairs,
      play_types: playTypes,
      same_play_pairs: samePlay,
      warmup_single_format_lessons: singleWarmup,
      tier_source: input.route_tiers ? "_topic.md" : "estimated",
      tier_drops: drops,
      tier_trend: trend,
    },
    warnings,
    counts: {
      lessons: lessons.length,
      key_points: keyPoints.length,
      key_points_unasked: keyPointRows.filter((row) => row.asked_count === 0).length,
      key_points_dok1_only: keyPointRows.filter((row) => row.asked_count > 0 && row.max_dok === 1).length,
      key_points_over_asked: keyPointRows.filter((row) => row.asked_count > MAX_ASKED).length,
      core_words: coreWords.length,
      core_untested: coreWords.filter((row) => row.tested_in.length === 0).length,
      core_untested_in_question: coreWords.filter((row) => row.tested_in.length === 0 && row.in_question.length > 0).length,
      core_not_reviewed: coreWords.filter((row) => !row.last_lesson && row.reviewed_in.length === 0).length,
      same_sequence_pairs: samePairs.length,
      play_types: playTypes.length,
      same_play_pairs: samePlay.length,
      legacy_tray_lessons: legacy.length,
      warmup_single_format_lessons: singleWarmup.length,
      tier_trend: trend,
      unsure_cells: unsure.length,
      cells: cells.length,
    },
  };
}
