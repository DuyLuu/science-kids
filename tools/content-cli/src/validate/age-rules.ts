// Authoring rules per age group (SK-026): read `rules.<age_group>.authoring` of content/rules.json
// for the topic's age_group and check its lessons' warmup and quiz. Runs in `validate` and in
// `build`, on documents that already passed packages/content-schema (shape + cross-file checks).
// Pure: no I/O, the caller prints. One line per issue:
//   <file> <JSON pointer> [<code>] <message>      (warnings: message starts with "cảnh báo: ")
// Archived content (SK-062: `archived: true` on the lesson or on its topic) stays in content/ but the
// app does not show it: topic-level rules (multi_choice_correct_spread) leave it out, and the
// finishing warnings (ARCHIVED_SKIPS) are not reported on it. Per-lesson rules still run on it.
import { compareAppVersions, maxAppVersion } from "../app-version.ts";
import { authoringOf, type Authoring, type ImageSlot, type Range, type Rules } from "../build/rules.ts";
import { briefKeywords, composedPartSearches, composedReuses, crossReuse, imageRefs, isComposedBrief, isOwnBrief, isReuseBrief, KEYWORDS_LABEL, reuseTarget, type Here, type ImageNode } from "../images/slots.ts";
import { displayPointer, getAt } from "../json-pointer.ts";
import { collectSpoken, locateCommon, type ContentKind } from "../spoken.ts";
import { firstAppVersion } from "./format-renderers.ts";
import { keyPointPictures, keyPointScores, keyPointWarnings, type KeyPointGroup } from "./key-points.ts";

export type Severity = "error" | "warning";
export type IssueCode =
  | "age_rules_missing"
  | "age_format_not_allowed"
  | "age_option_count"
  | "age_image_required"
  | "age_first_item_dok"
  | "age_dok_mix"
  | "age_misconception_count"
  | "age_format_variety"
  | "age_dok_order"
  | "age_words_en"
  | "format_not_rendered"
  | "image_missing"
  | "image_brief_keywords"
  | "multi_choice_correct_spread"
  | "vocab_item_uses_lesson_word"
  | "fact_words_en"
  | "fact_same_as_sentence"
  | "fact_same_as_reward"
  | "fact_age_group"
  | "fact_numbers"
  | "explorer_tray_rule"
  | "tray_rule_age"
  | "tray_message_unused"
  | "tray_unreachable"
  | "play_type_not_allowed"
  | "explorer_play_legacy"
  | "sort_image_required"
  | "sort_feedback_required"
  | "sort_image_reused"
  | "alt_words_en"
  | "key_point_picture";

/** Level of each code. format_not_rendered: error in build, warning in validate. */
export const ISSUE_LEVELS: Readonly<Record<IssueCode, Severity | "build: error, validate: warning">> = {
  age_rules_missing: "error",
  age_format_not_allowed: "error",
  age_option_count: "error",
  age_image_required: "error",
  age_first_item_dok: "error",
  age_dok_mix: "error",
  age_misconception_count: "error",
  age_format_variety: "error",
  age_dok_order: "warning",
  age_words_en: "warning",
  format_not_rendered: "build: error, validate: warning",
  image_missing: "warning",
  image_brief_keywords: "warning",
  // SK-047: a warning while content-editor reworked the 40 Discoverer lessons; an error since the
  // content passed (15/11), so validate exits 1 and build stops on it.
  multi_choice_correct_spread: "error",
  // SK-047 wave 1: an approximation (label vs vocab term), so it stays a warning.
  vocab_item_uses_lesson_word: "warning",
  // SK-070: `fact` ("Bé có biết?") of an explore_groups group.
  fact_words_en: "error",
  fact_same_as_sentence: "error",
  fact_same_as_reward: "warning",
  // SK-076: renamed from fact_not_explorer when Discoverer started showing `fact` (only Scientist left).
  fact_age_group: "warning",
  // SK-076: numbers and units of a fact (an approximation of the authoring rule, so a warning).
  fact_numbers: "warning",
  // SK-072: success_when of build_tray per age group, and a tray the child can always finish.
  explorer_tray_rule: "error",
  tray_rule_age: "error",
  tray_message_unused: "warning",
  tray_unreachable: "error",
  // SK-071: type of ## Chơi per age group; sort_into_groups (Explorer) needs pictures and feedback.
  play_type_not_allowed: "error",
  explorer_play_legacy: "warning",
  sort_image_required: "error",
  sort_feedback_required: "error",
  sort_image_reused: "error",
  // SK-069: VoiceOver text of a picture, and the picture of each key point on Tổng kết.
  alt_words_en: "warning",
  key_point_picture: "warning",
};

/** SK-033 codes: build folds them into one count line per file instead of one line each. */
export const IMAGE_WARNING_CODES: ReadonlySet<IssueCode> = new Set(["image_missing", "image_brief_keywords"]);

/**
 * SK-062: finishing warnings (pictures still to find) that mean nothing for archived content, which
 * is never published. The markdown check skips md_needs_check on it the same way.
 */
export const ARCHIVED_SKIPS: ReadonlySet<IssueCode> = new Set(["image_missing", "image_brief_keywords", "explorer_play_legacy", "alt_words_en", "key_point_picture"]);

export type Issue = { file: string; pointer: string; code: IssueCode; severity: Severity; message: string };
export type AgeDoc = {
  display: string;
  data: Record<string, unknown> & { kind: ContentKind };
  /** Markdown only: the `>` note lines (text after ">"), for what authors write there (SK-069 "Ghép ý chính"). */
  notes?: { line: number; text: string }[];
};
export type AgeRulesOptions = {
  /** Lowest app version of every topic (--min-app-version); block min_app_version can raise it. */
  minAppVersion: string;
  /** build: format_not_rendered is an error; validate: a warning. */
  mode: "build" | "validate";
  /** How the rules file is named in messages. */
  rulesDisplay: string;
};

type Entry = { key: string; image?: unknown; label?: { en?: string }; correct?: boolean };
type QuizItem = {
  key: string;
  format: string;
  dok: number;
  image?: unknown;
  misconception_id?: string;
  options?: Entry[];
  items?: Entry[];
  bank?: Entry[];
  answers?: string[];
};
type VocabTerm = { key: string; term?: { en?: string }; tier?: "core" | "extra" };

/** Array counted by option_count, per format; true_false has none. */
const COUNTED: Readonly<Record<string, { field: "options" | "items" | "bank"; noun: string }>> = {
  single_choice: { field: "options", noun: "lựa chọn" },
  multi_choice: { field: "options", noun: "lựa chọn" },
  picture_bar_chart: { field: "options", noun: "lựa chọn" },
  order_sequence: { field: "items", noun: "thẻ" },
  fill_blank_bank: { field: "bank", noun: "từ trong ngân hàng" },
};
/** Formats whose options are picture cards (choice_option). Not picture_bar_chart: the child taps a bar, options carry no image (SK-043, 14/11). */
const CHOICE_FORMATS = new Set(["single_choice", "multi_choice"]);
const SECTIONS = [
  { field: "warmup", name: "Khởi động", formats: (a: Authoring) => a.warmup_formats },
  { field: "quiz", name: "Quiz", formats: (a: Authoring) => a.quiz_formats },
] as const;

const range = ([min, max]: Range) => (min === max ? `${min}` : `${min}–${max}`);
const outside = (n: number, [min, max]: Range) => n < min || n > max;

/** Sentences of an EN string: split after . ! ? … followed by space. */
export function sentencesOf(text: string): string[] {
  return text.split(/(?<=[.!?…])\s+/).map((part) => part.trim()).filter(Boolean);
}

/** Words of one sentence: whitespace tokens with a letter or digit (a blank {1} counts as a word; "—" does not). */
export function countWords(sentence: string): number {
  return sentence.split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

/** "[<code>] <message>", the part after the pointer (build prints its problems as <file> <pointer> <text>). */
export function issueText(issue: Issue): string {
  return `[${issue.code}] ${issue.severity === "warning" ? "cảnh báo: " : ""}${issue.message}`;
}

/** <file> <JSON pointer> [<code>] <message> */
export function formatIssue(issue: Issue): string {
  return `${issue.file} ${displayPointer(issue.pointer)} ${issueText(issue)}`;
}

export function checkAgeRules(docs: AgeDoc[], rules: Rules, options: AgeRulesOptions): Issue[] {
  const issues: Issue[] = [];
  const topics = docs.filter((doc) => doc.data.kind === "topic");
  const lessons = docs.filter((doc) => doc.data.kind === "lesson");
  for (const topic of topics) {
    const group = String(topic.data.age_group);
    const authoring = authoringOf(rules, group);
    const own = lessons.filter((lesson) => lesson.data.topic_id === topic.data.id);
    // SK-062: an archived topic archives all of its lessons.
    const archived = (doc: AgeDoc) => topic.data.archived === true || doc.data.archived === true;
    const live = own.filter((lesson) => !archived(lesson));
    const push = (doc: AgeDoc, pointer: string, code: IssueCode, message: string, severity: Severity = ISSUE_LEVELS[code] === "warning" ? "warning" : "error") => {
      if (ARCHIVED_SKIPS.has(code) && archived(doc)) return;
      issues.push({ file: doc.display, pointer, code, severity, message });
    };

    if (!authoring) {
      const why = Object.hasOwn(rules, group) ? `nhóm tuổi ${group} chưa có authoring trong ${options.rulesDisplay}` : `nhóm tuổi ${group} không có trong ${options.rulesDisplay}`;
      push(topic, "/age_group", "age_rules_missing", `${why}; chưa kiểm được luật soạn theo tuổi`);
    }
    // Same as build: the topic needs the newest of --min-app-version and every block min_app_version.
    const versions = [options.minAppVersion];
    for (const doc of [topic, ...own]) for (const pointer of locateCommon(doc.data.kind, doc.data, "AppVersion")) versions.push(String(getAt(doc.data, pointer)));
    const appVersion = maxAppVersion(versions);

    for (const lesson of own) {
      for (const section of SECTIONS) {
        const list = (lesson.data[section.field] ?? []) as QuizItem[];
        list.forEach((item, i) => {
          const pointer = `/${section.field}/${i}`;
          if (authoring) checkItem(lesson, item, pointer, section.name, section.formats(authoring), authoring, group, push);
          const first = firstAppVersion(item.format, group);
          // A format the group's rules do not allow already has age_format_not_allowed: one line per problem.
          const notAllowed = authoring !== undefined && !section.formats(authoring).includes(item.format);
          if (!notAllowed && (first === null || compareAppVersions(first, appVersion) > 0)) {
            const since = first === null ? `chưa bản app nào hiện được format này ở nhóm ${group}` : `app hiện được từ ${first}, cần --min-app-version ${first} trở lên`;
            const effect = options.mode === "build" ? "app cũ sẽ bỏ câu này" : "build sẽ báo lỗi";
            push(lesson, `${pointer}/format`, "format_not_rendered", `format ${item.format} chưa hiện được ở app ${appVersion}: ${since}; ${effect}`, options.mode === "build" ? "error" : "warning");
          }
        });
      }
      if (authoring) checkQuiz(lesson, (lesson.data.quiz ?? []) as QuizItem[], authoring, group, push);
      if (authoring) checkTray(lesson, lesson.data.play as Tray | undefined, authoring, group, push);
      checkTrayRule(lesson, lesson.data.play as Tray | undefined, group, push);
      checkPlayType(lesson, lesson.data.play as { type?: string } | undefined, authoring, group, push);
      checkSort(lesson, lesson.data.play as Sort | undefined, { topic: String(topic.data.slug), slug: String(lesson.data.slug), order: Number(lesson.data.order) }, push);
      if (authoring?.vocab_item_uses_lesson_word === true) checkVocabItems(lesson, push);
    }
    if (authoring?.multi_choice_correct_spread !== undefined) checkCorrectSpread(topic, live, authoring.multi_choice_correct_spread, group, push);
    if (authoring?.image_search_keywords === true) {
      for (const doc of [topic, ...own]) checkBriefs(doc, { topic: String(topic.data.slug), slug: doc.data.kind === "lesson" ? String(doc.data.slug) : undefined, order: doc.data.kind === "lesson" ? Number(doc.data.order) : undefined }, push);
    }
    if (authoring?.max_words_en !== undefined) {
      for (const doc of [topic, ...own]) checkWords(doc, authoring.max_words_en, group, push);
    }
    for (const lesson of own) checkFacts(lesson, authoring?.max_words_en, group, push);
    // SK-069: on by default (rules.json can turn them off); not checked without authoring, like the other age rules.
    if (authoring) for (const doc of [topic, ...own]) checkAltWords(doc, authoring.alt_max_words_en ?? ALT_MAX_WORDS_EN, push);
    if (authoring && authoring.key_point_picture !== false) for (const lesson of own) checkKeyPoints(lesson, push);
  }
  return issues;
}

/** imageRefs walks the schema (slow): once per document for checkBriefs, checkSort and checkAltWords. */
const REFS = new WeakMap<object, ReturnType<typeof imageRefs>>();
function refsOf(doc: AgeDoc): ReturnType<typeof imageRefs> {
  let refs = REFS.get(doc.data);
  if (!refs) REFS.set(doc.data, (refs = imageRefs(doc.data.kind, doc.data)));
  return refs;
}

type Push = (doc: AgeDoc, pointer: string, code: IssueCode, message: string) => void;

function checkItem(doc: AgeDoc, item: QuizItem, pointer: string, sectionName: string, allowed: string[], authoring: Authoring, group: string, push: Push) {
  if (!allowed.includes(item.format)) {
    push(doc, `${pointer}/format`, "age_format_not_allowed", `format ${item.format} không dùng ở ${sectionName} của nhóm ${group} (được dùng: ${allowed.join(", ")})`);
    return;
  }
  const counted = COUNTED[item.format];
  const limits = authoring.option_count[item.format];
  if (counted && limits) {
    const n = item[counted.field]?.length ?? 0;
    if (outside(n, limits)) push(doc, `${pointer}/${counted.field}`, "age_option_count", `${item.format} có ${n} ${counted.noun}; nhóm ${group} cần ${range(limits)}`);
  }
  const missing: Missing[] = [];
  if (item.image === undefined) {
    if (item.format === "true_false") missing.push({ pointer, slot: "true_false", key: item.key });
    missing.push({ pointer, slot: "question", key: item.key });
  }
  if (CHOICE_FORMATS.has(item.format)) item.options?.forEach((option, j) => option.image === undefined && missing.push({ pointer: `${pointer}/options/${j}`, slot: "choice_option", key: option.key }));
  if (item.format === "order_sequence") item.items?.forEach((card, j) => card.image === undefined && missing.push({ pointer: `${pointer}/items/${j}`, slot: "sequence_item", key: card.key }));
  if (item.format === "fill_blank_bank") item.bank?.forEach((word, j) => word.image === undefined && missing.push({ pointer: `${pointer}/bank/${j}`, slot: "bank_word", key: word.key }));
  reportMissing(doc, missing, authoring, group, push);
}

type Missing = { pointer: string; slot: ImageSlot; key: string };
type TrayGroup = { key: string; role?: string };
type TrayItem = Entry & { group?: string };
type Tray = { type?: string; capacity?: number; groups?: TrayGroup[]; items?: TrayItem[]; messages?: Record<string, unknown>; success_when?: string };

/** What each slot is called: [noun for the message, "mọi …" for the rule]. */
const SLOT_WORDS: Readonly<Record<ImageSlot, [string, string]>> = {
  question: ["câu", "mọi câu Khởi động và Quiz có hình minh hoạ"],
  choice_option: ["lựa chọn", "mọi lựa chọn có hình"],
  sequence_item: ["thẻ", "mọi thẻ sắp thứ tự có hình"],
  true_false: ["câu true_false", "câu đúng/sai có hình"],
  bank_word: ["thẻ từ", "mọi thẻ từ trong ngân hàng có hình"],
  tray_item: ["món", "mọi món ở phần Chơi có hình"],
};

/**
 * One line per place (pointer): age_image_required (error) when a slot of the place is in
 * image_required, else image_missing (warning) when one is in image_expected, else nothing.
 * The first slot listed for a place names it (true_false before question).
 */
function reportMissing(doc: AgeDoc, missing: Missing[], authoring: Authoring, group: string, push: Push) {
  const required = new Set(authoring.image_required);
  const expected = new Set(authoring.image_expected ?? []);
  const places = new Map<string, Missing[]>();
  for (const entry of missing) places.set(entry.pointer, [...(places.get(entry.pointer) ?? []), entry]);
  for (const [pointer, slots] of places) {
    const hard = slots.find((entry) => required.has(entry.slot));
    if (hard) {
      const [noun, rule] = SLOT_WORDS[hard.slot];
      const what = hard.slot === "true_false" ? " (hình vật được nói tới)" : hard.slot === "question" ? " (hình minh hoạ câu hỏi)" : "";
      push(doc, pointer, "age_image_required", `${noun} ${hard.key} thiếu image${what}; nhóm ${group} bắt buộc ${rule}`);
      continue;
    }
    const soft = slots.find((entry) => expected.has(entry.slot));
    if (soft) {
      const [noun, rule] = SLOT_WORDS[soft.slot];
      push(doc, pointer, "image_missing", `${noun} ${soft.key} thiếu image${soft.slot === "question" ? " (hình minh hoạ câu hỏi)" : ""}; nhóm ${group} cần ${rule} (SK-033)`);
    }
  }
}

/** build_tray of ## Chơi: every item is a tray_item slot. */
function checkTray(doc: AgeDoc, play: Tray | undefined, authoring: Authoring, group: string, push: Push) {
  if (play?.type !== "build_tray") return;
  const missing: Missing[] = [];
  play.items?.forEach((item, j) => item.image === undefined && missing.push({ pointer: `/play/items/${j}`, slot: "tray_item", key: item.key }));
  reportMissing(doc, missing, authoring, group, push);
}

/** SK-072: success_when of build_tray per age group; a group not listed uses TRAY_RULE_DEFAULT. */
export const TRAY_RULE_BY_AGE: Readonly<Record<string, string>> = { explorer: "fill_no_limit" };
export const TRAY_RULE_DEFAULT = "all_required_and_no_limit";
export const trayRuleFor = (group: string): string => TRAY_RULE_BY_AGE[group] ?? TRAY_RULE_DEFAULT;

/**
 * SK-072, build_tray of ## Chơi (lessons that already passed content-schema):
 * - explorer_tray_rule (error): an Explorer tray whose success_when is not fill_no_limit.
 * - tray_rule_age (error): a Discoverer / Scientist tray whose success_when is not all_required_and_no_limit.
 * - tray_message_unused (warning): fill_no_limit with messages.full or messages.missing, which the
 *   app never says (the tray starts empty, nothing is ever "missing"). One line per field.
 * - tray_unreachable (error): the child can never finish the tray. For every success_when: fewer
 *   items outside the limit groups than capacity (one line at /play/capacity). For
 *   all_required_and_no_limit also: a required group with no item (one line at the group).
 */
function checkTrayRule(doc: AgeDoc, play: Tray | undefined, group: string, push: Push) {
  if (play?.type !== "build_tray") return;
  const rule = trayRuleFor(group);
  if (play.success_when !== rule) {
    const code: IssueCode = group === "explorer" ? "explorer_tray_rule" : "tray_rule_age";
    const why = rule === "fill_no_limit" ? "chọn đủ capacity món đúng là đạt, không đòi đủ từng nhóm" : "mỗi nhóm required phải có món";
    push(doc, "/play/success_when", code, `success_when ${String(play.success_when)}; nhóm ${group} dùng ${rule} (${why}, SK-072)`);
  }
  if (play.success_when === "fill_no_limit") {
    for (const name of ["full", "missing"] as const) {
      if (play.messages?.[name] !== undefined) {
        push(doc, `/play/messages/${name}`, "tray_message_unused", `fill_no_limit không bao giờ đọc messages.${name} (khay bắt đầu rỗng, không đòi đủ nhóm); bỏ messages.${name}${name === "missing" ? ".*" : ""} (SK-072)`);
      }
    }
  }
  const groups = play.groups ?? [];
  const items = play.items ?? [];
  const limits = new Set(groups.filter((entry) => entry.role === "limit").map((entry) => entry.key));
  const usable = items.filter((item) => !limits.has(String(item.group))).length;
  const capacity = Number(play.capacity);
  if (usable < capacity) {
    push(doc, "/play/capacity", "tray_unreachable", `khay ${capacity} chỗ mà chỉ có ${usable} món không thuộc nhóm limit: bé không bao giờ đạt; thêm món đúng hoặc giảm capacity (SK-072)`);
  }
  if (play.success_when === "all_required_and_no_limit") {
    groups.forEach((entry, g) => {
      if (entry.role === "required" && !items.some((item) => item.group === entry.key)) {
        push(doc, `/play/groups/${g}`, "tray_unreachable", `nhóm required ${entry.key} không có món nào: all_required_and_no_limit không bao giờ đạt (SK-072)`);
      }
    });
  }
}

/** SK-071: types of ## Chơi per age group when rules.<group>.authoring.play_types is absent. */
export const PLAY_TYPES_BY_AGE: Readonly<Record<string, readonly string[]>> = {
  explorer: ["sort_into_groups"],
  discoverer: ["build_tray"],
  scientist: ["build_tray"],
};
export const playTypesFor = (group: string, authoring: Authoring | undefined): readonly string[] => authoring?.play_types ?? PLAY_TYPES_BY_AGE[group] ?? ["build_tray"];

/**
 * SK-071:
 * - explorer_play_legacy (warning): build_tray at Explorer while the 64 lessons move to
 *   sort_into_groups one topic at a time (SK-071 step 2); the build still runs.
 * - play_type_not_allowed (error): any other type the age group does not use (sort_into_groups at
 *   Discoverer or Scientist).
 */
function checkPlayType(doc: AgeDoc, play: { type?: string } | undefined, authoring: Authoring | undefined, group: string, push: Push) {
  const type = play?.type;
  if (type === undefined) return;
  const allowed = playTypesFor(group, authoring);
  if (allowed.includes(type)) return;
  if (group === "explorer" && type === "build_tray") {
    push(doc, "/play/type", "explorer_play_legacy", `Chơi Explorer còn là build_tray; đổi sang sort_into_groups (xếp vào giỏ, SK-071 bước 2). App vẫn chơi được khay cũ`);
    return;
  }
  push(doc, "/play/type", "play_type_not_allowed", `type ${type} không dùng ở ## Chơi của nhóm ${group} (được dùng: ${allowed.join(", ")}, SK-071)`);
}

type SortGroup = { key: string; image?: ImageNode };
type SortItem = { key: string; group?: string; image?: ImageNode; feedback?: unknown };
type Sort = { type?: string; groups?: SortGroup[]; items?: SortItem[] };

/**
 * SK-071, sort_into_groups of ## Chơi (any age group; only Explorer may use it, checkPlayType):
 * - sort_image_required (error): a basket or a card without image (one line each).
 * - sort_feedback_required (error): a card without feedback (the hint the mascot says on a wrong basket).
 * - sort_image_reused (error): a basket shows the same picture as a card (the child would only
 *   match two equal pictures). Same picture = a "Dùng lại hình" brief that leads to the other one,
 *   both briefs reusing the same picture, or the same alt.en. build also compares the assets.
 * Counts (2–3 baskets, 4–6 cards), unique keys, item.group and a card per basket: content-schema.
 */
function checkSort(doc: AgeDoc, play: Sort | undefined, here: Here, push: Push) {
  if (play?.type !== "sort_into_groups") return;
  const groups = play.groups ?? [];
  const items = play.items ?? [];
  groups.forEach((entry, g) => {
    if (entry.image === undefined) push(doc, `/play/groups/${g}`, "sort_image_required", `giỏ ${entry.key} thiếu image (ảnh mẫu dán trên giỏ, lấy từ ô Học, SK-071)`);
  });
  items.forEach((item, j) => {
    if (item.image === undefined) push(doc, `/play/items/${j}`, "sort_image_required", `thẻ ${item.key} thiếu image (mọi thẻ xếp vào giỏ có hình, SK-071)`);
    if (item.feedback === undefined) push(doc, `/play/items/${j}`, "sort_feedback_required", `thẻ ${item.key} thiếu feedback.en/feedback.vi (gợi ý khi xếp sai, ≤ 8 từ EN, không nói đáp án, SK-071)`);
  });
  const refs = refsOf(doc);
  const pictureOf = (pointer: string): { id: string; alt: string } | undefined => {
    const ref = refs.find((entry) => entry.pointer === pointer);
    if (!ref) return undefined;
    let current = ref;
    const seen = new Set<string>([current.key]);
    for (;;) {
      const cross = crossReuse(current.image.brief, here);
      if (cross) return { id: `${cross.lesson.topic ?? here.topic}/${cross.lesson.slug ?? cross.lesson.order}/${cross.tokens[0] ?? ""}`, alt: factKey(ref.image.alt.en) };
      const target = reuseTarget(current.image.brief, refs, current.key, here);
      const next = target === undefined ? undefined : refs.find((entry) => entry.key === target);
      if (!next || seen.has(next.key)) return { id: current.key, alt: factKey(ref.image.alt.en) };
      seen.add(next.key);
      current = next;
    }
  };
  const cards = items.map((item, j) => ({ item, picture: pictureOf(`/play/items/${j}/image`) }));
  groups.forEach((entry, g) => {
    const basket = pictureOf(`/play/groups/${g}/image`);
    if (!basket) return;
    for (const { item, picture } of cards) {
      if (!picture) continue;
      const how = picture.id === basket.id ? `cùng một hình (${basket.id})` : picture.alt !== "" && picture.alt === basket.alt ? `cùng alt.en "${entry.image!.alt.en}"` : undefined;
      if (how) push(doc, `/play/groups/${g}/image`, "sort_image_reused", `ảnh giỏ ${entry.key} trùng ảnh thẻ ${item.key} (${how}): bé chỉ cần ghép hai hình giống nhau; lấy ảnh khác ở ô Học, con vật khác loài với mọi thẻ (SK-071)`);
    }
  });
}

/**
 * Every Image brief carries "Từ khoá tìm ảnh (EN): …", or reuses another picture ("Dùng lại hình
 * `<key>`…", no keywords needed). A reuse of this document must name one of its keys; a reuse of
 * another lesson is not checked here (that lesson may not be in the call). A composed brief
 * ("[sơ đồ ghép ảnh]", dev 10/11) needs keywords only for the parts still to find: it is fine
 * with keywords, "Từ khoá cho <phần>: …", or at least one reused picture in backticks. A brief
 * for a picture Science Kids draws ("[hình vẽ]", dev 10/11) needs no keywords: nothing is searched.
 */
function checkBriefs(doc: AgeDoc, here: Here, push: Push) {
  const refs = refsOf(doc);
  for (const ref of refs) {
    const brief = ref.image.brief;
    if (brief === undefined) {
      push(doc, ref.pointer, "image_brief_keywords", `hình ${ref.key} chưa có brief nên chưa có "${KEYWORDS_LABEL} …" (từ khoá tiếng Anh cho content-cli images search)`);
    } else if (isComposedBrief(brief)) {
      if (composedPartSearches(brief).length === 0 && composedReuses(brief, refs, ref.key, here).length === 0) {
        push(doc, `${ref.pointer}/brief`, "image_brief_keywords", `brief ghép của hình ${ref.key} không có "${KEYWORDS_LABEL} …" cho ảnh cần tìm và không nêu hình dùng lại nào (vd "dùng lại hình \`tray_sea\`"; bài khác thì "\`<bài>/<key>\`")`);
      }
    } else if (isReuseBrief(brief)) {
      if (!crossReuse(brief, here) && reuseTarget(brief, refs, ref.key, here) === undefined) {
        push(doc, `${ref.pointer}/brief`, "image_brief_keywords", `brief "Dùng lại …" của hình ${ref.key} không nêu key của hình nào trong bài (vd "Dùng lại hình \`tray_sea\`."; bài khác thì thêm "ở bài \`<chủ đề>/<bài>\`")`);
      }
    } else if (isOwnBrief(brief)) {
      // Drawn by Science Kids: the brief says what to draw, no search.
    } else if (briefKeywords(brief) === undefined) {
      push(doc, `${ref.pointer}/brief`, "image_brief_keywords", `brief của hình ${ref.key} thiếu "${KEYWORDS_LABEL} …" ở cuối dòng (từ khoá cho images search); hình dùng lại thì mở đầu bằng "Dùng lại hình \`<key>\`."`);
    }
  }
}

function checkQuiz(doc: AgeDoc, quiz: QuizItem[], authoring: Authoring, group: string, push: Push) {
  if (quiz.length === 0) return;
  if (quiz[0]!.dok !== authoring.first_item_dok) {
    push(doc, "/quiz/0/dok", "age_first_item_dok", `câu 1 là DOK ${quiz[0]!.dok}; nhóm ${group} cần câu 1 là DOK ${authoring.first_item_dok}`);
  }
  const mix = [1, 2, 3].map((dok) => quiz.filter((item) => item.dok === dok).length);
  if (mix.some((n, i) => n !== authoring.dok_mix[i])) {
    push(doc, "/quiz", "age_dok_mix", `phân bổ DOK 1·2·3 là ${mix.join("·")}; nhóm ${group} cần ${authoring.dok_mix.join("·")}`);
  }
  const misconceptions = quiz.filter((item) => item.misconception_id !== undefined).length;
  if (outside(misconceptions, authoring.misconception_items)) {
    push(doc, "/quiz", "age_misconception_count", `${misconceptions} câu có misconception_id; nhóm ${group} cần ${range(authoring.misconception_items)}`);
  }
  const formats = [...new Set(quiz.map((item) => item.format))];
  if (formats.length < authoring.min_formats) {
    push(doc, "/quiz", "age_format_variety", `quiz dùng ${formats.length} format (${formats.join(", ")}); nhóm ${group} cần ít nhất ${authoring.min_formats}`);
  }
  for (let i = 1; i < quiz.length; i++) {
    const [before, now] = [quiz[i - 1]!.dok, quiz[i]!.dok];
    if (now < before) push(doc, `/quiz/${i}/dok`, "age_dok_order", `DOK giảm từ ${before} (câu ${i}) xuống ${now} (câu ${i + 1}); quiz xếp dễ → khó`);
  }
}

function checkWords(doc: AgeDoc, max: number, group: string, push: Push) {
  for (const { pointer, node } of collectSpoken(doc.data.kind, doc.data)) {
    // SK-070: a group fact has its own rule (fact_words_en, an error): one line per problem.
    if (GROUP_FACT.test(pointer)) continue;
    for (const sentence of sentencesOf(node.en)) {
      const n = countWords(sentence);
      if (n > max) push(doc, `${pointer}/en`, "age_words_en", `câu EN ${n} từ, nhóm ${group} tối đa ${max}: "${sentence}"`);
    }
  }
}

/** JSON pointer of the fact of an explore_groups group: /learn/<b>/groups/<g>/fact. */
const GROUP_FACT = /^\/learn\/\d+\/groups\/\d+\/fact$/;

/** SK-070, SK-076: age groups that show `fact` on the Learn page ("Bé có biết?"). Others: fact_age_group. */
export const FACT_AGE_GROUPS: ReadonlySet<string> = new Set(["explorer", "discoverer"]);

/**
 * SK-070 rule 12 (Explorer), SK-076 decision 4 (Discoverer): at most `count` numbers in fact.en,
 * each at most `max` (Discoverer: unless the lesson itself already says that number, `taught`), no
 * unit of `units` in fact.en nor of `unitsVi` in fact.vi.
 * A group without an entry is not checked. Not in content/rules.json: that file goes into the
 * manifest and only gains keys the app reads (as TRAY_RULE_BY_AGE of SK-072).
 */
export type FactNumberRule = {
  count: number;
  max: number;
  /** A number above max is fine when another EN text of the lesson says it (SK-076 decision 4); Explorer never (decision 9). */
  taught: boolean;
  /** Units the group does not use, in fact.en (whole words, plural -s) ... */
  units: readonly string[];
  /** ... and in fact.vi (whole words). */
  unitsVi: readonly string[];
  /** "degree(s)": never, or only with zero / one hundred written in words (SK-067, SK-076). */
  degrees: "never" | "zero_or_hundred_in_words";
};
/**
 * VI of the EN units (SK-076 tester dev round 3): ton/tonne → tấn; km/kilometre → km, ki-lô-mét,
 * cây số; km/h, kph → km/h, km/giờ, ki-lô-mét/giờ; mile, mph → dặm, dặm/giờ; ° → °.
 * "degree(s)" → "độ" after a number, checked apart as EN does (factDegreesVi), since "độ" alone is
 * an everyday word ("nhiệt độ", "tốc độ").
 */
export const FACT_UNITS_VI: readonly string[] = ["tấn", "km", "ki-lô-mét", "cây số", "km/h", "km/giờ", "ki-lô-mét/giờ", "dặm", "dặm/giờ", "°"];
export const FACT_NUMBER_RULES: Readonly<Record<string, FactNumberRule>> = {
  // "Không đơn vị lạ (tấn, km)" (SK-070 brief).
  // "Số không quá mười", no exception (SK-070 rule 12, SK-076 decision 9).
  explorer: { count: 1, max: 10, taught: false, units: ["ton", "tonne", "km", "kilometre", "kilometer", "km/h", "kph", "mph", "mile", "°"], unitsVi: FACT_UNITS_VI, degrees: "never" },
  // "Không dùng tấn, km/h"; distances by comparison, no km or mile (SK-076 decision 9); temperature
  // only zero and one hundred degrees C, in words (SK-076).
  discoverer: { count: 1, max: 100, taught: true, units: ["ton", "tonne", "km", "kilometre", "kilometer", "km/h", "kph", "mph", "mile", "°"], unitsVi: FACT_UNITS_VI, degrees: "zero_or_hundred_in_words" },
};

const SMALL_NUMBERS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
const TENS: Readonly<Record<string, number>> = { thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const SCALES: Readonly<Record<string, number>> = { hundred: 100, thousand: 1_000, million: 1_000_000, billion: 1_000_000_000 };
/** "one" after these words is a pronoun ("this one", "each one"), and before "of"/"another" too. */
const ONE_PRONOUN_BEFORE = new Set(["this", "that", "each", "every", "no", "any", "the", "which", "big", "small", "little", "only", "other"]);

/** Value of one number token, or undefined. Plural scales ("millions") count as that scale; "dozen" is 12. */
function numberToken(token: string): number | undefined {
  if (/^\d+([.,]\d+)*$/.test(token)) return Number(token.replace(/,(?=\d{3}\b)/g, "").replace(",", "."));
  const small = SMALL_NUMBERS.indexOf(token);
  if (small !== -1) return small;
  if (TENS[token] !== undefined) return TENS[token];
  const scale = token.endsWith("s") ? token.slice(0, -1) : token;
  if (SCALES[scale] !== undefined) return SCALES[scale];
  if (token === "dozen" || token === "dozens") return 12;
  return undefined;
}

export type FactNumber = { text: string; value: number };

/**
 * Numbers of an EN text: runs of number tokens ("twenty-five", "one hundred and two", "3,000")
 * are one number. Ordinals ("first"), "once", "half" are not numbers; neither are "one" as a pronoun
 * ("this one", "one of") and "one by one".
 */
export function factNumbers(text: string): FactNumber[] {
  const tokens = splitDigitsFromUnits(text.toLowerCase().normalize("NFKC")).split(/[^\p{L}\p{N}.,]+/u).map((token) => token.replace(/^[.,]+|[.,]+$/g, "")).filter(Boolean);
  const numbers: FactNumber[] = [];
  let run: string[] = [];
  let total = 0;
  let current = 0;
  const close = () => {
    if (run.length > 0) numbers.push({ text: run.join(" "), value: total + current });
    run = [];
    total = 0;
    current = 0;
  };
  // "one by one", "two by two": a way of doing, not a number.
  const idiom = new Set<number>();
  tokens.forEach((token, i) => {
    if (tokens[i + 1] === "by" && tokens[i + 2] === token && numberToken(token) !== undefined) [i, i + 1, i + 2].forEach((at) => idiom.add(at));
  });
  tokens.forEach((token, i) => {
    const value = idiom.has(i) ? undefined : numberToken(token);
    const pronoun = token === "one" && run.length === 0 && (ONE_PRONOUN_BEFORE.has(tokens[i - 1] ?? "") || ["of", "another"].includes(tokens[i + 1] ?? ""));
    if (value === undefined || pronoun) {
      // "one hundred and two": "and" between two number tokens stays in the run.
      if (token === "and" && run.length > 0 && numberToken(tokens[i + 1] ?? "") !== undefined) return;
      close();
      return;
    }
    const scale = SCALES[token.endsWith("s") ? token.slice(0, -1) : token];
    if (scale !== undefined && scale >= 1_000) {
      total += (current || 1) * scale;
      current = 0;
    } else if (scale !== undefined) {
      current = (current || 1) * scale;
    } else {
      current += value;
    }
    run.push(token);
  });
  close();
  return numbers;
}

/**
 * "300km" → "300 km", "100km/h" → "100 km/h", "5kg" → "5 kg": a unit written against its number
 * (SK-076 tester dev round 2). Digit ordinals ("3rd", "21st") stay one token, as before.
 */
function splitDigitsFromUnits(text: string): string {
  return text.replace(/(\p{N})(?!(?:st|nd|rd|th)(?!\p{L}))(?=\p{L})/gu, "$1 ");
}

/**
 * Units of `units` that the EN text uses: a word unit with no letter right before or after it
 * (plural -s), so "300km" and "300 km" both count, "smile" does not; "°" and "km/h" anywhere.
 */
const EN_UNIT = new Map<string, RegExp>();
export function factUnits(text: string, units: readonly string[]): string[] {
  const lower = text.toLowerCase();
  const pattern = (unit: string) => EN_UNIT.get(unit) ?? EN_UNIT.set(unit, new RegExp(`(?<!\\p{L})${unit}s?(?!\\p{L})`, "u")).get(unit)!;
  const found = units.filter((unit) => (/^[a-z]+$/.test(unit) ? pattern(unit).test(lower) : lower.includes(unit)));
  // "km/h" is one unit, not also "km".
  return found.includes("km/h") ? found.filter((unit) => unit !== "km") : found;
}

/**
 * VI units of `units` that the text uses: no letter right before or after (case-insensitive), so
 * "300km" and "300 km" count as km; "°" anywhere ("100°C"). A unit with "/" ("km/giờ") is one unit,
 * as "km/h" for EN: its places are taken out before the shorter units are looked for, so
 * "100 km/giờ" is km/giờ only, and "đi 5 km, chạy 60 km/giờ" both. "tấn công" (attack) is not tấn.
 */
const VI_UNIT = new Map<string, RegExp>();
const VI_UNIT_NOT_BEFORE: Readonly<Record<string, string>> = { tấn: "(?!\\s+công(?!\\p{L}))" };
export function factUnitsVi(text: string, units: readonly string[]): string[] {
  let lower = text.toLowerCase().normalize("NFC");
  const pattern = (unit: string) =>
    VI_UNIT.get(unit) ??
    VI_UNIT.set(unit, new RegExp(`(?<!\\p{L})${unit.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?!\\p{L})${VI_UNIT_NOT_BEFORE[unit] ?? ""}`, "gu")).get(unit)!;
  const found = new Set<string>();
  // Longest first: "ki-lô-mét/giờ" before "km/giờ" before "km".
  for (const unit of [...units].sort((a, b) => b.length - a.length)) {
    if (/\p{L}/u.test(unit) ? pattern(unit).test(lower) : lower.includes(unit)) {
      found.add(unit);
      if (unit.includes("/")) lower = lower.replace(pattern(unit), " ");
    }
    pattern(unit).lastIndex = 0;
  }
  return units.filter((unit) => found.has(unit));
}

/** VI number words, for "hai độ", "một trăm độ" (factDegreesVi). */
const VI_NUMBER_WORDS = ["vài", "mấy", "không", "một", "mốt", "hai", "ba", "bốn", "tư", "năm", "lăm", "sáu", "bảy", "tám", "chín", "mười", "mươi", "trăm", "nghìn", "ngàn", "triệu", "linh", "lẻ"];
/** "độ" of these compounds is not a degree: "năm độ ẩm", "ba độ cao". */
const VI_DEGREE_NOT_BEFORE = ["ẩm", "cao", "sâu", "dài", "rộng", "mặn", "sáng", "cứng", "dày", "nghiêng", "chua"];
const VI_DEGREE = new RegExp(
  `(?<!\\p{L})(\\d+(?:[.,]\\d+)*|(?:${VI_NUMBER_WORDS.join("|")})(?:\\s+(?:${VI_NUMBER_WORDS.join("|")}))*)\\s*độ(?!\\p{L})(?!\\s+(?:${VI_DEGREE_NOT_BEFORE.join("|")})(?!\\p{L}))`,
  "gu",
);
/**
 * "độ" right after a number in a VI text (digits or words): the number of each, as written
 * ("100", "một trăm"). "nhiệt độ", "tốc độ", "độ ẩm" are not degrees. The VI side of the EN
 * "degree(s)" check (SK-076 tester dev round 3).
 */
export function factDegreesVi(text: string): string[] {
  return [...text.toLowerCase().normalize("NFC").matchAll(VI_DEGREE)].map((match) => match[1]!);
}

/** Text compared for "same as": lower case, letters and digits only, single spaces. */
export function factKey(text: string): string {
  return text.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

type SpokenText = { en?: string; vi?: string };
type Group = { key: string; sentence?: SpokenText; fact?: SpokenText };

/**
 * SK-070: `fact` of every explore_groups group of the lesson.
 * - fact_words_en (error): EN words of the whole fact (countWords, as age_words_en counts a sentence)
 *   above max_words_en of the age group. A fact is one sentence, so its words are not split by sentence.
 * - fact_same_as_sentence (error): EN or VI equal (factKey) to the sentence of a group of the lesson.
 * - fact_same_as_reward (warning): EN or VI equal to reward.collectible.fact.
 * - fact_age_group (warning): a fact in a lesson whose age group does not show it (FACT_AGE_GROUPS).
 * - fact_numbers (warning, SK-076): more than FACT_NUMBER_RULES count numbers in fact.en (zero and
 *   one hundred in words together count once for Discoverer); a number above max (Discoverer: that
 *   no other EN text of the lesson says); a unit the age group does not use (fact.en or fact.vi).
 * A fact missing en or vi is a content-schema error (Spoken needs both).
 */
function checkFacts(lesson: AgeDoc, max: number | undefined, group: string, push: Push) {
  const learn = (lesson.data.learn ?? []) as { type?: string; groups?: Group[] }[];
  const sentences: { key: string; sentence: SpokenText }[] = [];
  const facts: { pointer: string; key: string; fact: SpokenText }[] = [];
  learn.forEach((block, b) => {
    if (block.type !== "explore_groups") return;
    (block.groups ?? []).forEach((entry, g) => {
      if (entry.sentence) sentences.push({ key: entry.key, sentence: entry.sentence });
      if (entry.fact) facts.push({ pointer: `/learn/${b}/groups/${g}/fact`, key: entry.key, fact: entry.fact });
    });
  });
  if (facts.length === 0) return;
  const reward = ((lesson.data.reward as { collectible?: { fact?: SpokenText } } | undefined)?.collectible?.fact) ?? undefined;
  const same = (a: SpokenText, b: SpokenText): "en" | "vi" | undefined => {
    for (const lang of ["en", "vi"] as const) {
      if (a[lang] !== undefined && b[lang] !== undefined && factKey(a[lang]!) !== "" && factKey(a[lang]!) === factKey(b[lang]!)) return lang;
    }
    return undefined;
  };
  for (const { pointer, key, fact } of facts) {
    if (!FACT_AGE_GROUPS.has(group)) {
      push(lesson, pointer, "fact_age_group", `nhóm ${group} chưa hiện "Bé có biết?" (fact), app bỏ qua; fact chỉ dành cho ${[...FACT_AGE_GROUPS].join(", ")} (SK-070, SK-076)`);
    }
    const numberRule = FACT_NUMBER_RULES[group];
    if (numberRule && fact.en !== undefined) checkFactNumbers(lesson, `${pointer}/en`, fact.en, numberRule, group, push);
    if (numberRule && fact.vi !== undefined) checkFactUnitsVi(lesson, `${pointer}/vi`, fact.vi, numberRule, group, push);
    if (max !== undefined && fact.en !== undefined) {
      const n = countWords(fact.en);
      if (n > max) push(lesson, `${pointer}/en`, "fact_words_en", `fact EN ${n} từ, nhóm ${group} tối đa ${max}: "${fact.en}"`);
    }
    for (const other of sentences) {
      const lang = same(fact, other.sentence);
      if (lang) push(lesson, `${pointer}/${lang}`, "fact_same_as_sentence", `fact.${lang} trùng sentence.${lang} của group ${other.key}${other.key === key ? " (chính group này)" : ""}: fact phải là điều mới, không nhắc lại câu chính`);
    }
    if (reward) {
      const lang = same(fact, reward);
      if (lang) push(lesson, `${pointer}/${lang}`, "fact_same_as_reward", `fact.${lang} trùng fact.${lang} của thẻ thưởng: bé sẽ mất điều bất ngờ của thẻ`);
    }
  }
}

/** EN text of the lesson outside its facts, for "the lesson already says this number" (SK-076). */
function lessonTextWithoutFacts(lesson: AgeDoc): string {
  return collectSpoken(lesson.data.kind, lesson.data)
    .filter(({ pointer }) => !GROUP_FACT.test(pointer))
    .map(({ node }) => node.en)
    .join(" ");
}

/** SK-076 decision 4, SK-070 rule 12: one line per problem, all on fact.en. */
function checkFactNumbers(lesson: AgeDoc, pointer: string, en: string, rule: FactNumberRule, group: string, push: Push) {
  const numbers = factNumbers(en);
  // SK-076 decision 4: "zero" and "one hundred" in words are the two temperature marks; together
  // ("freezes at zero and boils at one hundred") they count as one number.
  const marks = rule.degrees === "zero_or_hundred_in_words" && [0, 100].every((value) => numbers.some((n) => n.value === value && !/\d/.test(n.text)));
  if (numbers.length - (marks ? 1 : 0) > rule.count) {
    push(lesson, pointer, "fact_numbers", `fact EN có ${numbers.length} con số (${numbers.map((n) => `"${n.text}"`).join(", ")}), nhóm ${group} tối đa ${rule.count}: "${en}"`);
  }
  const big = numbers.filter((n) => n.value > rule.max);
  if (big.length > 0) {
    const said = rule.taught ? new Set(factNumbers(lessonTextWithoutFacts(lesson)).map((n) => n.value)) : new Set<number>();
    for (const n of big.filter((n) => !said.has(n.value))) {
      const why = rule.taught ? "mà bài chưa dạy số này" : `(nhóm ${group} không dùng số lớn hơn ${rule.max}, kể cả số bài đã dạy)`;
      push(lesson, pointer, "fact_numbers", `fact EN có số "${n.text}" (> ${rule.max}) ${why}; nhóm ${group} so với vật quen thay cho số lớn: "${en}"`);
    }
  }
  const units = factUnits(en, rule.units);
  if (units.length > 0) push(lesson, pointer, "fact_numbers", `fact EN dùng đơn vị ${units.join(", ")}, nhóm ${group} không dùng (so với vật quen): "${en}"`);
  if (factUnits(en, ["degree"]).length > 0) {
    const inWords = numbers.length > 0 && numbers.every((n) => (n.value === 0 || n.value === 100) && !/\d/.test(n.text));
    if (rule.degrees === "never") push(lesson, pointer, "fact_numbers", `fact EN nói nhiệt độ bằng độ, nhóm ${group} không dùng: "${en}"`);
    else if (!inWords) push(lesson, pointer, "fact_numbers", `fact EN nói độ khác "zero degrees" / "one hundred degrees" viết bằng chữ; nhóm ${group} chỉ dùng hai mốc đó (SK-067): "${en}"`);
  }
}

/**
 * fact.vi: units of the rule, and "độ" after a number as EN "degree(s)": never (Explorer), or only
 * "không độ" / "một trăm độ" in words (Discoverer).
 */
function checkFactUnitsVi(lesson: AgeDoc, pointer: string, vi: string, rule: FactNumberRule, group: string, push: Push) {
  const units = factUnitsVi(vi, rule.unitsVi);
  if (units.length > 0) push(lesson, pointer, "fact_numbers", `fact VI dùng đơn vị ${units.join(", ")}, nhóm ${group} không dùng (so với vật quen): "${vi}"`);
  const degrees = factDegreesVi(vi);
  if (degrees.length === 0) return;
  if (rule.degrees === "never") push(lesson, pointer, "fact_numbers", `fact VI nói nhiệt độ bằng độ (${degrees.map((n) => `"${n} độ"`).join(", ")}), nhóm ${group} không dùng: "${vi}"`);
  else if (!degrees.every((n) => n === "không" || n === "một trăm")) {
    push(lesson, pointer, "fact_numbers", `fact VI nói độ khác "không độ" / "một trăm độ" viết bằng chữ; nhóm ${group} chỉ dùng hai mốc đó (SK-067): "${vi}"`);
  }
}

/** SK-069 mục 3: words of alt.en, a hyphenated word counting as two (as content-editor counts, SK-068). */
export const ALT_MAX_WORDS_EN = 10;
export function altWords(text: string): number {
  return text.split(/[\s\-‐–—]+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

/** alt_words_en (warning): every Image of the document whose alt.en has more than `max` words. */
function checkAltWords(doc: AgeDoc, max: number, push: Push) {
  for (const ref of refsOf(doc)) {
    const n = altWords(ref.image.alt.en);
    if (n > max) push(doc, `${ref.pointer}/alt/en`, "alt_words_en", `alt.en của hình ${ref.key} ${n} từ (từ có gạch nối tính hai), tối đa ${max}: "${ref.image.alt.en}" (SK-069)`);
  }
}

/** Groups of the first explore_groups (what the app's recap uses), as the matcher reads them. */
export function recapGroups(lesson: AgeDoc["data"]): { key: string; label: string; vi: string; group: KeyPointGroup }[] {
  const block = ((lesson.learn ?? []) as { type?: string; groups?: { key: string; label: SpokenText; sentence: SpokenText }[] }[]).find((entry) => entry.type === "explore_groups");
  return (block?.groups ?? []).map((entry) => ({ key: entry.key, label: entry.label.en ?? "", vi: entry.label.vi ?? "", group: { label: entry.label.en ?? "", sentence: entry.sentence.en ?? "" } }));
}

const ORDINAL_VI: Readonly<Record<string, number>> = { một: 1, hai: 2, ba: 3, bốn: 4, tư: 4, năm: 5, sáu: 6 };
/**
 * The `>` line "Ghép ý chính …" of a lesson: "ý một ghép ô <label> (…), ý hai ghép ô <label> …".
 * Returns key point index (from 0) -> group index, for the labels it can read (label.en, label.vi or
 * key, longest first, case-insensitive); undefined when the lesson has no such line.
 */
export function declaredKeyPoints(notes: AgeDoc["notes"], groups: ReturnType<typeof recapGroups>): { line: number; map: Map<number, number> } | undefined {
  const note = notes?.find((entry) => /ghép ý chính/iu.test(entry.text));
  if (!note) return undefined;
  const map = new Map<number, number>();
  const names = groups.flatMap((group, j) => [group.label, group.vi, group.key].filter(Boolean).map((name) => ({ name: name.toLowerCase(), j }))).sort((a, b) => b.name.length - a.name.length);
  for (const match of note.text.matchAll(/ý\s+(một|hai|ba|bốn|tư|năm|sáu|\d)\s+ghép\s+(?:vào\s+)?ô\s+/giu)) {
    const n = /\d/.test(match[1]!) ? Number(match[1]) : ORDINAL_VI[match[1]!.toLowerCase()]!;
    const after = note.text.slice(match.index! + match[0].length).replace(/^[`"“]/, "").toLowerCase();
    const hit = names.find((entry) => after.startsWith(entry.name));
    if (hit) map.set(n - 1, hit.j);
  }
  return { line: note.line, map };
}

/**
 * SK-069 mục 7 (decisions 5, 8): key_point_picture (warning), one line per problem, with the reason
 * first in the message (mục 8 counts by reason):
 * - no_shared_words: a key point shares fewer than two words with every Học group (score matrix);
 * - same_best_group: two key points have the same best group (step 3 order), one line per group;
 * - declared_mismatch: the app's group for key point i differs from the "Ghép ý chính" `>` line.
 */
function checkKeyPoints(lesson: AgeDoc, push: Push) {
  const points = ((lesson.data.key_points ?? []) as SpokenText[]).map((point) => point.en ?? "");
  const groups = recapGroups(lesson.data);
  if (points.length === 0 || groups.length === 0) return;
  const scores = keyPointScores(points, groups.map((entry) => entry.group));
  const warnings = keyPointWarnings(scores, groups.length);
  const matched = keyPointPictures(points, groups.map((entry) => entry.group));
  const name = (j: number | null | undefined) => (j === null || j === undefined ? "không ô nào" : `ô ${j + 1} "${groups[j]!.label}"`);
  for (const i of warnings.no_shared_words) {
    const best = Math.max(...scores[i]!);
    push(lesson, `/key_points/${i}/en`, "key_point_picture", `no_shared_words: ý chính ${i + 1} không chung đủ hai từ EN với ô Học nào (nhiều nhất ${best}); app vẫn lấy ảnh ${name(matched[i])} cho thẻ Tổng kết. Sửa ý chính hay câu chính ô (TEMPLATE "Khung ảnh" luật 4)`);
  }
  for (const { group, key_points } of warnings.same_best_group) {
    push(lesson, `/key_points/${key_points[0]}/en`, "key_point_picture", `same_best_group: ý chính ${key_points.map((i) => i + 1).join(" và ")} cùng nhắm ${name(group)} (điểm ${key_points.map((i) => scores[i]![group]).join(", ")}); app chỉ cho một ý ô đó: ${key_points.map((i) => `ý ${i + 1} → ${name(matched[i])}`).join(", ")}. Hai ý hay hai ô viết quá giống nhau`);
  }
  const declared = declaredKeyPoints(lesson.notes, groups);
  if (declared) {
    for (const [i, j] of declared.map) {
      if (i < matched.length && matched[i] !== j) {
        push(lesson, `/key_points/${i}/en`, "key_point_picture", `declared_mismatch: dòng > "Ghép ý chính" (dòng ${declared.line}) ghi ý ${i + 1} ghép ${name(j)}, app ghép ${name(matched[i])} (điểm ${scores[i]![j] ?? 0} và ${matched[i] === null ? 0 : scores[i]![matched[i]!]}); in bảng bằng validate --key-points`);
      }
    }
  }
}

/** "01-vi-sao-ta-phai-tho": order and slug of a lesson, as its file name. */
function lessonName(doc: AgeDoc): string {
  return `${String(doc.data.order).padStart(2, "0")}-${String(doc.data.slug)}`;
}

/** SK-047: max(1, floor(ratio × n)); the epsilon keeps 0.29 × 100 at 29. */
export function correctSpreadLimit(n: number, ratio: number): number {
  return Math.max(1, Math.floor(ratio * n + 1e-9));
}

/**
 * SK-047 (proposal 4.6, 4.7): a topic-level rule. Gathers every multi_choice of the topic's
 * lessons in this call, warm-up and quiz, and counts them by number of right answers. A number
 * of right answers held by more than correctSpreadLimit items gets one line on the topic file.
 * Only the lessons in the call count: run it on the whole topic folder. `lessons` are the lessons
 * the child can play: archived ones (SK-062) are left out by the caller.
 */
function checkCorrectSpread(topic: AgeDoc, lessons: AgeDoc[], ratio: number, group: string, push: Push) {
  const items: { where: string; right: number }[] = [];
  const ordered = [...lessons].sort((a, b) => Number(a.data.order) - Number(b.data.order));
  for (const lesson of ordered) {
    for (const section of SECTIONS) {
      for (const item of (lesson.data[section.field] ?? []) as QuizItem[]) {
        if (item.format !== "multi_choice") continue;
        items.push({ where: `${lessonName(lesson)} ${item.key}`, right: (item.options ?? []).filter((option) => option.correct === true).length });
      }
    }
  }
  const n = items.length;
  const limit = correctSpreadLimit(n, ratio);
  const byRight = new Map<number, string[]>();
  for (const item of items) byRight.set(item.right, [...(byRight.get(item.right) ?? []), item.where]);
  const spread = [...byRight.entries()].sort(([a], [b]) => a - b).map(([right, list]) => `${right} đúng × ${list.length}`).join(" · ");
  for (const [right, list] of [...byRight.entries()].sort(([a], [b]) => a - b)) {
    if (list.length <= limit) continue;
    push(
      topic,
      "",
      "multi_choice_correct_spread",
      `chủ đề ${String(topic.data.slug)}: ${list.length}/${n} câu multi_choice có ${right} đáp án đúng; nhóm ${group} cho tối đa ${limit} câu cùng số đáp án đúng ` +
        `(max(1, floor(${ratio} × ${n}))), cần đổi ít nhất ${list.length - limit} câu sang số đáp án đúng khác. Phân bố: ${spread}. Các câu: ${list.join(", ")}`,
    );
  }
}

const IRREGULAR: Readonly<Record<string, string>> = { teeth: "tooth", feet: "foot", mice: "mouse", geese: "goose", children: "child", people: "person", men: "man", women: "woman" };

/** Lower case, hyphens as spaces, no edge punctuation, no leading article: "The Air-sacs." -> "air sacs". */
function normalizeWord(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[-‐–—]/g, " ")
    .replace(/[^\p{L}\p{N}' ]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^(a|an|the) /, "");
}

/**
 * Possible base forms of the last word (wave 1, no dictionary): the word itself, plus what is
 * left after -s, -es, -ies, -ves, -ed, -ied, -ing (with or without a final e, undoubling the last
 * consonant), plus a few irregular plurals. Stems under 3 letters are dropped.
 */
export function wordForms(text: string): Set<string> {
  const phrase = normalizeWord(text);
  const cut = phrase.lastIndexOf(" ");
  const [head, word] = cut < 0 ? ["", phrase] : [phrase.slice(0, cut + 1), phrase.slice(cut + 1)];
  const bases = new Set([word]);
  const add = (base: string) => base.length >= 3 && bases.add(base);
  const undouble = (base: string) => (/([b-df-hj-np-tv-z])\1$/.test(base) ? base.slice(0, -1) : base);
  if (IRREGULAR[word]) add(IRREGULAR[word]!);
  if (word.endsWith("ies") || word.endsWith("ied")) add(`${word.slice(0, -3)}y`);
  if (word.endsWith("ves")) (add(`${word.slice(0, -3)}f`), add(`${word.slice(0, -3)}fe`));
  if (word.endsWith("es")) add(word.slice(0, -2));
  if (word.endsWith("s") && !word.endsWith("ss")) add(word.slice(0, -1));
  if (word.endsWith("ed")) (add(word.slice(0, -2)), add(word.slice(0, -1)), add(undouble(word.slice(0, -2))));
  if (word.endsWith("ing")) (add(word.slice(0, -3)), add(`${word.slice(0, -3)}e`), add(undouble(word.slice(0, -3))));
  return new Set([...bases].map((base) => `${head}${base}`));
}

/** Same word up to case and -s, -es, -ed, -ing: the two sets of base forms meet. */
export function sameWord(a: string, b: string): boolean {
  const left = wordForms(a);
  for (const form of wordForms(b)) if (left.has(form)) return true;
  return false;
}

/**
 * SK-047 wave 1 of vocab_item_uses_lesson_word: every fill_blank_bank of the quiz is a "new word"
 * item, so at least one of its answers (bank label.en) is a term.en of a core word of the lesson's
 * vocab. Core only (coordinator 15/11): content-schema calls core "new words of the lesson, tested"
 * and extra "further reading"; the recap's new-word strip shows the core words (word_list).
 * Wave 2 also checks items with skill vocab. Warm-up items recall other lessons: not checked.
 */
function checkVocabItems(doc: AgeDoc, push: Push) {
  const vocab = (doc.data.vocab ?? []) as VocabTerm[];
  const termsOf = (tier: "core" | "extra") => vocab.filter((entry) => (entry.tier ?? "core") === tier).map((entry) => entry.term?.en ?? "").filter(Boolean);
  const [core, extra] = [termsOf("core"), termsOf("extra")];
  ((doc.data.quiz ?? []) as QuizItem[]).forEach((item, i) => {
    if (item.format !== "fill_blank_bank") return;
    const labels = (item.answers ?? []).map((key) => item.bank?.find((word) => word.key === key)?.label?.en ?? key);
    if (labels.some((label) => core.some((term) => sameWord(label, term)))) return;
    const words = core.length > 0 ? core.join(", ") : "bài chưa có từ core nào";
    const extraHit = extra.filter((term) => labels.some((label) => sameWord(label, term)));
    const extraNote = extraHit.length > 0 ? `; ${extraHit.join(", ")} là từ đọc thêm (tier: extra) của bài, chưa phải từ mới: dùng một từ core, hoặc đổi tier của từ đó thành core` : "";
    push(
      doc,
      `/quiz/${i}/answers`,
      "vocab_item_uses_lesson_word",
      `câu ${item.key}: từ trong chỗ trống (${labels.join(" + ")}) không trùng từ mới nào của bài (vocab tier core: ${words})${extraNote}; fill_blank_bank ở Quiz là câu Từ mới, chỗ trống dùng một từ mới của bài (so không phân biệt hoa thường, nhận -s, -es, -ed, -ing)`,
    );
  });
}
