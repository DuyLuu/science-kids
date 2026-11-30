// Topic-level rules R1–R6 (SK-081): the `## Lộ trình` table of _topic.md against the lessons of
// the topic. Every code is a warning (SK-081 decision 3): nothing here blocks validate or build.
//
// The table says the *target* of each lesson (play form, format of quiz items 5 and 6, tier 1–4,
// capstone). R1–R4 are checked on that target: tiers and capstone exist only in the table, the
// play form is the declared one, and the 6-format sequence of a lesson is its real items 1–4 plus
// the declared items 5 and 6. R5 (warm-up) reads the lesson files. R6 compares the table with the
// lesson files (topic_route_mismatch): while SK-079 / SK-080 / SK-071 step 2 are under way the
// table runs ahead of the lessons on purpose and this count measures progress.
//
// A topic with no `## Lộ trình` gets one topic_route_missing line and nothing else. Archived
// lessons (SK-062) are left out (so "next to each other" skips them); an archived topic is not
// checked. Pure: no I/O, the caller (src/markdown/check.ts) prints.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { Block, Section } from "../markdown/syntax.ts";
import { suggest } from "../markdown/source.ts";
import { QUIZ_FORMATS } from "./format-renderers.ts";

export const TOPIC_CODES = {
  topic_curve_drop: "warning",
  topic_play_repeat: "warning",
  topic_play_variety: "warning",
  topic_quiz_same_sequence: "warning",
  topic_format_unused: "warning",
  topic_last_not_capstone: "warning",
  warmup_same_format: "warning",
  topic_route_missing: "warning",
  topic_route_unknown_lesson: "warning",
  topic_route_mismatch: "warning",
  // dev 29/11: a line of ## Lộ trình the machine cannot read (unknown key, bad value, slug twice).
  topic_route_invalid: "warning",
} as const;
export type TopicCode = keyof typeof TOPIC_CODES;

/** rules.<age_group>.topic (schema/rules.schema.json#/$defs/TopicRules). */
export type TopicRules = { min_play_types: number; curve: "rising"; required_formats: string[] };

/**
 * SK-080 table of layouts (arrange_board), all seven planned ones: the route may plan wave-2 layouts
 * (tree, table, groups, venn) before the content schema has them (ArrangeLayout, wave 1: row, cycle,
 * axis, stack).
 */
export const ARRANGE_LAYOUTS = ["row", "axis", "cycle", "stack", "tree", "table", "groups", "venn"] as const;
/** SK-080: the 12 thinking tools, from the content schema (common.schema.json ThinkingTool). */
export const THINKING_TOOLS: readonly string[] = JSON.parse(readFileSync(fileURLToPath(import.meta.resolve("@science-kids/content-schema/schema/common.schema.json")), "utf8")).$defs.ThinkingTool.enum;
/** Formats the table may name for items 5 and 6 before the content schema has them (wave 2, SK-080). */
const PLANNED_FORMATS = ["claim_check", "web_effect"];
const ROUTE_KEYS = ["thinking_tool", "play", "q5", "q6", "tier", "capstone"] as const;
const REQUIRED_KEYS = ["thinking_tool", "play", "q5", "q6", "tier"] as const;
const ONE_GROUP = "one_group_at_a_time";

export type RouteLesson = {
  /** File name without .md (the key of its ### block). */
  key: string;
  archived: boolean;
  /** Real play form: "none", "sort_into_groups", "sort_into_groups/one_group", "arrange_board/<layout>". */
  play: string;
  /** "khay cũ" when the lesson still has a build_tray (dropped since SK-078). */
  playNote?: string;
  /** SK-080: thinking_tool of the lesson's frontmatter, when it has one. */
  thinkingTool?: string;
  /** Real formats of the quiz ("format" or "format/layout"), and of the warm-up. */
  quiz: string[];
  warmup: string[];
  /** Where warmup_same_format points. */
  display: string;
  warmupLine: number;
};

export type RouteTopic = {
  /** _topic.md as printed. */
  display: string;
  slug: string;
  group: string;
  archived: boolean;
  /** `play_mode` of the age group (rules.json): one_group_at_a_time makes every basket "sort_into_groups/one_group". */
  playMode?: string;
  route?: Section;
  /** Every lesson file of the topic, in order (archived ones too). */
  lessons: RouteLesson[];
};

export type TopicIssue = { file: string; line: number; code: TopicCode; message: string };

export type TopicSummary = {
  slug: string;
  group: string;
  archived: boolean;
  hasRoute: boolean;
  lessons: number;
  realPlays: string[];
  routePlays: (string | undefined)[];
  tiers: (number | undefined)[];
  /** Adjacent pairs with the same 6 formats: real lessons, and with the declared items 5–6. */
  sameRealPairs: number;
  sameTargetPairs?: number;
  /** Lessons that share the most common real sequence. */
  commonReal: number;
  counts: Partial<Record<TopicCode, number>>;
};

type Entry = {
  key: string;
  line: number;
  lines: Partial<Record<string, number>>;
  thinkingTool?: string;
  play?: string;
  q5?: string;
  q6?: string;
  tier?: number;
  capstone: boolean;
};

const distinct = (list: string[]) => [...new Set(list)];
/** Short name of a play form in messages. */
export const playName = (form: string) => (form === "none" ? "none (không Chơi)" : form);
const baseFormat = (format: string) => format.split("/")[0]!;
const sameList = (a: string[], b: string[]) => a.length === b.length && a.every((value, i) => value === b[i]);

/** Real play form of a lesson (`play` of the JSON; a dropped build_tray is "none"). */
export function realPlayForm(play: { type?: unknown; layout?: unknown } | undefined, legacy: boolean, playMode: string | undefined): string {
  if (legacy || !play || typeof play.type !== "string") return "none";
  if (play.type === "sort_into_groups") return playMode === ONE_GROUP ? "sort_into_groups/one_group" : "sort_into_groups";
  return typeof play.layout === "string" ? `${play.type}/${play.layout}` : play.type;
}

/** Real format of a quiz item: "format", or "format/layout" (arrange_board, SK-080). */
export function realFormat(item: { format?: unknown; layout?: unknown }): string {
  const format = String(item.format ?? "");
  return typeof item.layout === "string" ? `${format}/${item.layout}` : format;
}

/** A `play:` value -> its form, or why it cannot be read. */
function readPlay(value: string, playMode: string | undefined): { form?: string; problem?: string } {
  if (value === "none") return { form: "none" };
  if (value === "sort_into_groups") return { form: playMode === ONE_GROUP ? "sort_into_groups/one_group" : "sort_into_groups" };
  if (value === "sort_into_groups/one_group") {
    return playMode === ONE_GROUP ? { form: value } : { problem: `nhóm tuổi này mở mọi giỏ cùng lúc (rules.json không có play_mode: ${ONE_GROUP}); viết "play: sort_into_groups"` };
  }
  const arrange = /^arrange_board\/(.+)$/.exec(value);
  if (arrange) {
    return (ARRANGE_LAYOUTS as readonly string[]).includes(arrange[1]!) ? { form: value } : { problem: `layout "${arrange[1]}" không có; layout: ${ARRANGE_LAYOUTS.join(", ")}` };
  }
  return { problem: `"play: ${value}" không đọc được; viết none, sort_into_groups${playMode === ONE_GROUP ? ", sort_into_groups/one_group" : ""} hoặc arrange_board/<layout> (${ARRANGE_LAYOUTS.join(", ")})` };
}

/** A `q5:` / `q6:` value: a format of the content schema, a planned one, or arrange_board/<layout>. */
function readFormat(value: string): string | undefined {
  if ([...QUIZ_FORMATS, ...PLANNED_FORMATS].includes(value)) return undefined;
  const arrange = /^arrange_board\/(.+)$/.exec(value);
  if (arrange && (ARRANGE_LAYOUTS as readonly string[]).includes(arrange[1]!)) return undefined;
  if (value === "arrange_board") return `"arrange_board" cần layout: arrange_board/<layout> (${ARRANGE_LAYOUTS.join(", ")})`;
  const hint = suggest(value, [...QUIZ_FORMATS, ...PLANNED_FORMATS]);
  return `format "${value}" không có${hint && hint !== value ? ` (có phải "${hint}"?)` : ""}; format: ${[...QUIZ_FORMATS, ...PLANNED_FORMATS].join(", ")}, arrange_board/<layout>`;
}

/** One ### block of ## Lộ trình -> its entry; problems go to `invalid`. */
function readEntry(block: Block, playMode: string | undefined, invalid: (line: number, message: string) => void): Entry {
  const entry: Entry = { key: block.key, line: block.line, lines: {}, capstone: false };
  const where = `khối "### ${block.key}"`;
  for (const child of block.children) invalid(child.line, `${where}: "${child.heading}" không dùng trong ## Lộ trình; mỗi bài chỉ có các dòng ${ROUTE_KEYS.join(", ")}`);
  const seen = new Map<string, number>();
  for (const field of block.fields) {
    const name = field.name;
    const value = field.value;
    if (!(ROUTE_KEYS as readonly string[]).includes(name)) {
      const hint = suggest(name, ROUTE_KEYS);
      invalid(field.line, `${where}: dòng "${name}:" không có trong ## Lộ trình${hint ? ` (có phải "${hint}"?)` : ""}; các dòng: ${ROUTE_KEYS.join(", ")}; ghi chú thì bắt đầu bằng ">"`);
      continue;
    }
    if (seen.has(name)) {
      invalid(field.line, `${where}: "${name}:" viết hai lần (lần đầu ở dòng ${seen.get(name)}); giữ một dòng`);
      continue;
    }
    seen.set(name, field.line);
    entry.lines[name] = field.line;
    if (value === "") {
      invalid(field.line, `${where}: "${name}:" đang trống`);
      continue;
    }
    if (name === "thinking_tool") {
      if ((THINKING_TOOLS as readonly string[]).includes(value)) entry.thinkingTool = value;
      else {
        const hint = suggest(value, THINKING_TOOLS);
        invalid(field.line, `${where}: thinking_tool "${value}" không có${hint ? ` (có phải "${hint}"?)` : ""}; 12 hình tư duy: ${THINKING_TOOLS.join(", ")}`);
      }
    } else if (name === "play") {
      const { form, problem } = readPlay(value, playMode);
      if (form) entry.play = form;
      else invalid(field.line, `${where}: ${problem}`);
    } else if (name === "q5" || name === "q6") {
      const problem = readFormat(value);
      if (problem) invalid(field.line, `${where}: ${name}: ${problem}`);
      else entry[name] = value;
    } else if (name === "tier") {
      if (/^[1-4]$/.test(value)) entry.tier = Number(value);
      else invalid(field.line, `${where}: "tier: ${value}" phải là 1, 2, 3 hoặc 4 (bảng bậc SK-081)`);
    } else if (name === "capstone") {
      if (value === "true" || value === "false") entry.capstone = value === "true";
      else invalid(field.line, `${where}: "capstone: ${value}" phải là true hoặc false (chỉ bài cuối ghi capstone: true)`);
    }
  }
  const missing = REQUIRED_KEYS.filter((name) => !seen.has(name));
  if (missing.length > 0) invalid(block.line, `${where} thiếu dòng ${missing.map((name) => `"${name}:"`).join(", ")}`);
  return entry;
}

/** Topic-level rules of one topic; `rules` undefined (no rules.<group>.topic): nothing is checked. */
export function checkTopicRoute(topic: RouteTopic, rules: TopicRules | undefined): { issues: TopicIssue[]; summary: TopicSummary } {
  const issues: TopicIssue[] = [];
  const push = (file: string, line: number, code: TopicCode, message: string) => issues.push({ file, line, code, message });
  const live = topic.lessons.filter((lesson) => !lesson.archived);
  const realSequences = live.map((lesson) => lesson.quiz);
  const sequenceCounts = new Map<string, number>();
  for (const sequence of realSequences) sequenceCounts.set(sequence.join(","), (sequenceCounts.get(sequence.join(",")) ?? 0) + 1);
  const summary: TopicSummary = {
    slug: topic.slug,
    group: topic.group,
    archived: topic.archived,
    hasRoute: topic.route !== undefined,
    lessons: topic.archived ? topic.lessons.length : live.length,
    realPlays: live.map((lesson) => lesson.play),
    routePlays: [],
    tiers: [],
    sameRealPairs: realSequences.slice(1).filter((sequence, i) => sameList(sequence, realSequences[i]!)).length,
    commonReal: Math.max(0, ...sequenceCounts.values()),
    counts: {},
  };
  const done = () => {
    for (const issue of issues) summary.counts[issue.code] = (summary.counts[issue.code] ?? 0) + 1;
    return { issues, summary };
  };
  if (topic.archived || !rules) return done();

  const route = topic.route;
  if (!route) {
    push(topic.display, 1, "topic_route_missing", `chủ đề chưa có mục "## Lộ trình" (SK-081): thêm trước "## Ghi chú", mỗi bài một khối "### <tên file bài>" với thinking_tool, play, q5, q6, tier (bài cuối thêm capstone: true); luật cấp chủ đề R1–R5 chưa kiểm`);
    return done();
  }

  // Read the table.
  const invalid = (line: number, message: string) => push(topic.display, line, "topic_route_invalid", message);
  // A `name: value` line under ## Lộ trình before the first ### is already an md_unknown_field error
  // (syntax.ts), so the topic stops at step 1 and never reaches here (tester SK-081, 29/11).
  const keys = topic.lessons.map((lesson) => lesson.key);
  const entries = new Map<string, Entry>();
  for (const block of route.blocks) {
    // A block that matches no lesson gets only topic_route_unknown_lesson (its lines are not read).
    if (!keys.includes(block.key)) {
      const hint = suggest(block.key, keys);
      push(topic.display, block.line, "topic_route_unknown_lesson", `"### ${block.key}": chủ đề không có bài nào tên "${block.key}.md"${hint ? `; có phải "${hint}"?` : ""} (khoá khối là tên file bài, bỏ ".md")`);
      continue;
    }
    const entry = readEntry(block, topic.playMode, invalid);
    if (entries.has(block.key)) {
      invalid(block.line, `"### ${block.key}" viết hai lần (lần đầu ở dòng ${entries.get(block.key)!.line}); gộp vào một khối`);
      continue;
    }
    entries.set(block.key, entry);
  }
  const rows = live.map((lesson) => ({ lesson, entry: entries.get(lesson.key) }));
  summary.routePlays = rows.map((row) => row.entry?.play);
  summary.tiers = rows.map((row) => row.entry?.tier);
  const lacking = rows.filter((row) => !row.entry).map((row) => row.lesson.key);
  if (lacking.length > 0) {
    push(topic.display, route.line, "topic_route_missing", `## Lộ trình thiếu khối của ${lacking.length} bài: ${lacking.join(", ")} (mỗi bài chưa lưu kho một khối "### <tên file bài>")`);
  }

  // R1: tiers never go down (compared with the last lesson that has a tier).
  let last: { tier: number; key: string } | undefined;
  for (const { lesson, entry } of rows) {
    if (entry?.tier === undefined) continue;
    if (rules.curve === "rising" && last && entry.tier < last.tier) {
      push(topic.display, entry.lines.tier ?? entry.line, "topic_curve_drop", `"${lesson.key}" bậc ${entry.tier} thấp hơn bậc ${last.tier} của "${last.key}" trước nó; đường bậc không giảm (R1)`);
    }
    last = { tier: entry.tier, key: lesson.key };
  }

  // R2: two lessons next to each other never share a play form; enough forms in the topic. Like R1,
  // a lesson with no block (or no readable play:) is skipped, so its neighbours count as next to each
  // other (tester SK-081 29/11); a declared "none" is a real lesson and breaks the chain.
  let lastPlay: { play: string; key: string } | undefined;
  for (const { lesson, entry } of rows) {
    if (!entry?.play) continue;
    if (entry.play !== "none" && lastPlay && entry.play === lastPlay.play) {
      push(topic.display, entry.lines.play ?? entry.line, "topic_play_repeat", `"${lesson.key}" và "${lastPlay.key}" liền nhau cùng dạng Chơi ${entry.play}; đổi dạng một trong hai bài (R2)`);
    }
    lastPlay = { play: entry.play, key: lesson.key };
  }
  const forms = distinct(rows.flatMap((row) => (row.entry?.play && row.entry.play !== "none" ? [row.entry.play] : [])));
  const needForms = Math.min(rules.min_play_types, live.length);
  if (forms.length < needForms) {
    push(topic.display, route.line, "topic_play_variety", `chủ đề dùng ${forms.length} dạng Chơi khác nhau (${forms.join(", ") || "không có"}), cần ít nhất ${needForms} (rules.json topic.min_play_types, R2)`);
  }

  // R3: the 6 formats (real 1–4, declared 5–6) differ between neighbours; required formats appear.
  const target = rows.map(({ lesson, entry }) => (lesson.quiz.length === 6 ? [...lesson.quiz.slice(0, 4), entry?.q5 ?? lesson.quiz[4]!, entry?.q6 ?? lesson.quiz[5]!] : lesson.quiz));
  let sameTarget = 0;
  rows.forEach(({ lesson, entry }, i) => {
    if (i === 0 || target[i]!.length !== 6 || !sameList(target[i]!, target[i - 1]!)) return;
    sameTarget += 1;
    push(topic.display, entry?.line ?? route.line, "topic_quiz_same_sequence", `"${lesson.key}" và "${rows[i - 1]!.lesson.key}" liền nhau cùng dãy 6 format ${target[i]!.join(" · ")} (câu 1–4 trong bài, câu 5–6 theo lộ trình); đổi format ít nhất một câu (R3)`);
  });
  summary.sameTargetPairs = sameTarget;
  const used = new Set(target.flat().map(baseFormat));
  const unused = rules.required_formats.filter((format) => !used.has(format));
  if (unused.length > 0) {
    push(topic.display, route.line, "topic_format_unused", `cả chủ đề chưa có câu Quiz nào dạng ${unused.join(", ")} (rules.json topic.required_formats, R3; câu 5–6 tính theo lộ trình)`);
  }

  // R4: the last lesson is the capstone (tier 4, capstone: true); no other lesson says capstone.
  const final = rows[rows.length - 1];
  for (const { lesson, entry } of rows) {
    if (!entry) continue;
    if (lesson === final?.lesson) {
      const why = [entry.tier !== undefined && entry.tier < 4 ? `bậc ${entry.tier}` : undefined, entry.capstone ? undefined : "chưa có capstone: true"].filter(Boolean);
      if (why.length > 0) push(topic.display, entry.line, "topic_last_not_capstone", `bài cuối "${lesson.key}" là bài ráp hình lớn: cần tier: 4 và capstone: true, đang ${why.join(", ")} (R4)`);
    } else if (entry.capstone) {
      invalid(entry.lines.capstone ?? entry.line, `"${lesson.key}" không phải bài cuối; capstone: true chỉ ở bài cuối "${final?.lesson.key}"`);
    }
  }

  // R5: three warm-up items use at least two formats.
  for (const { lesson } of rows) {
    if (lesson.warmup.length === 3 && distinct(lesson.warmup).length === 1) {
      push(lesson.display, lesson.warmupLine, "warmup_same_format", `3 câu Khởi động cùng dạng ${lesson.warmup[0]}; dùng ít nhất 2 dạng (R5)`);
    }
  }

  // R6: the table against the lesson files.
  for (const { lesson, entry } of rows) {
    if (!entry) continue;
    const diffs: string[] = [];
    if (entry.thinkingTool && lesson.thinkingTool && entry.thinkingTool !== lesson.thinkingTool) diffs.push(`hình tư duy khai báo ${entry.thinkingTool}, frontmatter bài ghi thinking_tool: ${lesson.thinkingTool}`);
    if (entry.play && entry.play !== lesson.play) diffs.push(`Chơi khai báo ${entry.play}, bài là ${lesson.playNote ? `${lesson.play} (${lesson.playNote}, bỏ từ SK-078)` : playName(lesson.play)}`);
    if (entry.q5 && lesson.quiz[4] !== undefined && entry.q5 !== lesson.quiz[4]) diffs.push(`câu 5 khai báo ${entry.q5}, bài là ${lesson.quiz[4]}`);
    if (entry.q6 && lesson.quiz[5] !== undefined && entry.q6 !== lesson.quiz[5]) diffs.push(`câu 6 khai báo ${entry.q6}, bài là ${lesson.quiz[5]}`);
    if (diffs.length > 0) push(topic.display, entry.line, "topic_route_mismatch", `"${lesson.key}" chưa theo lộ trình: ${diffs.join("; ")} (R6; thước đo tiến độ SK-079, SK-080)`);
  }
  return done();
}

/** validate --topic-summary: a few lines per topic. */
export function topicSummaryLines(summaries: TopicSummary[]): string[] {
  const lines = ["", "Lộ trình theo chủ đề (validate --topic-summary, SK-081):"];
  const short = (form: string | undefined) => (form === undefined ? "?" : form === "none" ? "none" : form.replace("sort_into_groups/one_group", "giỏ1").replace("sort_into_groups", "giỏ").replace("arrange_board/", ""));
  for (const s of summaries) {
    const head = `${s.group}/${s.slug} · ${s.lessons} bài`;
    if (s.archived) {
      lines.push(`${head} · lưu kho, không kiểm`);
      continue;
    }
    const realForms = distinct(s.realPlays.filter((form) => form !== "none"));
    lines.push(`${head} · lộ trình: ${s.hasRoute ? "có" : "chưa có"}`);
    lines.push(`  Chơi trong bài: ${s.realPlays.map(short).join(" · ")} → ${realForms.length} dạng`);
    if (s.hasRoute) {
      const routeForms = distinct(s.routePlays.filter((form): form is string => form !== undefined && form !== "none"));
      lines.push(`  Chơi lộ trình: ${s.routePlays.map(short).join(" · ")} → ${routeForms.length} dạng`);
      lines.push(`  bậc: ${s.tiers.map((tier) => tier ?? "?").join(" · ")}`);
    }
    lines.push(`  dãy Quiz trùng bài liền trước: ${s.sameRealPairs} cặp trong bài${s.sameTargetPairs !== undefined ? `, ${s.sameTargetPairs} cặp theo lộ trình` : ""} · dãy phổ biến nhất ${s.commonReal}/${s.lessons} bài`);
    const counts = Object.entries(s.counts).map(([code, n]) => `${code} ${n}`);
    lines.push(`  cảnh báo: ${counts.join(", ") || "0"}`);
  }
  const total = new Map<string, number>();
  for (const s of summaries) for (const [code, n] of Object.entries(s.counts)) total.set(code, (total.get(code) ?? 0) + n!);
  lines.push(`Tổng: ${[...total].map(([code, n]) => `${code} ${n}`).join(", ") || "0 cảnh báo cấp chủ đề"}`);
  return lines;
}
