// SK-191: quiz items a child can answer without having learned (docs/content-review-2026-12-20.md
// mục 3 and 5.A). All warnings. Thresholds: rules.<age_group>.authoring.quiz_lint (absent key = off).
//   quiz_true_false_count    more than true_false_max true_false items in ## Quiz
//   topic_na_balance         share of "Đúng" among the Na items of a topic outside na_true_share
//   quiz_na_absolute         a false Na statement with an absolute word (always, only, chỉ, mọi…)
//   topic_longest_answer     share of single_choice items of a topic whose right label is the only longest one
//   quiz_prompt_says_answer  a content word of the question is in the right label and in no wrong label
// Pure: no I/O. The caller (age-rules.ts) turns findings into issues.

export type QuizLintRules = {
  true_false_max?: number;
  na_true_share?: { min: { num: number; den: number }; max: { num: number; den: number } };
  na_absolute_words?: { en: string[]; vi: string[] };
  longest_answer?: { max_share: number; min_items: number };
  prompt_says_answer?: boolean;
};

export const QUIZ_LINT_CODES = ["quiz_true_false_count", "topic_na_balance", "quiz_na_absolute", "topic_longest_answer", "quiz_prompt_says_answer"] as const;
export type QuizLintCode = (typeof QUIZ_LINT_CODES)[number];

type Pair = { en?: string; vi?: string };
type Entry = { key: string; correct?: boolean; label?: Pair };
type Item = {
  key: string;
  format: string;
  speaker?: string;
  answer?: unknown;
  statement?: Pair;
  prompt?: Pair;
  sentence?: Pair;
  options?: Entry[];
  bank?: Entry[];
  answers?: string[];
};

/** What the lint reads of a topic or lesson (AgeDoc of age-rules.ts). */
export type LintDoc = {
  display: string;
  data: Record<string, unknown>;
};
export type LintFinding<Doc extends LintDoc = LintDoc> = {
  doc: Doc;
  pointer: string;
  code: QuizLintCode;
  message: string;
  /** Topic-level codes: the questions behind the line. */
  related?: { doc: Doc; pointer: string }[];
};

type Located = { item: Item; pointer: string; section: "warmup" | "quiz" };
const itemsOf = (doc: LintDoc): Located[] =>
  (["warmup", "quiz"] as const).flatMap((section) => ((doc.data[section] ?? []) as Item[]).map((item, i) => ({ item, pointer: `/${section}/${i}`, section })));
const fileName = (doc: LintDoc) => doc.display.slice(doc.display.lastIndexOf("/") + 1);
const isNa = (item: Item) => item.format === "true_false" && item.speaker === "na";

// ---------------------------------------------------------------------------------- words

/** Whole words, lower case, NFC, diacritics kept (VI "chỉ" is not "chi"). */
const words = (text: string) => text.normalize("NFC").toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];

/** The words and phrases of `list` that `text` says, whole words. */
export function absoluteWords(text: string, list: readonly string[]): string[] {
  const hay = ` ${words(text).join(" ")} `;
  return list.filter((entry) => hay.includes(` ${words(entry).join(" ")} `));
}

/** EN words that say nothing about which card is right: function words and the words a question is asked with. */
const EN_STOP = new Set(
  ("a an the this that these those is are was were be been being am do does did can could will would may might must should has have had not no yes " +
    "of in on at to for from with without by as into onto over under up down out off about around near than then so too very also just only " +
    "and or but if when while because it its they them their he she his her you your we our i my me us there here " +
    "what which who whom whose where why how some any all each every both other another more most much many few one two three " +
    "picture photo show shows showing thing things kind kinds look looks like pick choose tap find word missing answer right first last " +
    "get gets got make makes made go goes going come comes need needs use uses help helps happen happens call called keep keeps stay stays seem seems live lives part parts away")
    .split(" "),
);

/** EN words that name something, blanks ({1}) left out. */
const content = (text: string) => words(text.replace(/\{\d+\}/g, " ")).filter((word) => word.length >= 3 && !EN_STOP.has(word));

// ---------------------------------------------------------------------------------- per lesson

/** single_choice and fill_blank_bank: the labels of the right answers and of the wrong ones. */
function sides(item: Item): { right: Entry[]; wrong: Entry[] } | undefined {
  if (item.format === "single_choice") {
    const options = item.options ?? [];
    return { right: options.filter((entry) => entry.correct === true), wrong: options.filter((entry) => entry.correct !== true) };
  }
  if (item.format === "fill_blank_bank") {
    const answers = new Set(item.answers ?? []);
    const bank = item.bank ?? [];
    return { right: bank.filter((entry) => answers.has(entry.key)), wrong: bank.filter((entry) => !answers.has(entry.key)) };
  }
  return undefined;
}

export type SameWord = (a: string, b: string) => boolean;

/**
 * quiz_prompt_says_answer, EN only (the card names a child compares are EN; the VI twin splits into
 * syllables that match by chance, SK-191 quyết định): content words of the question (for
 * fill_blank_bank also the sentence) that a right label repeats and no wrong label has.
 */
export function promptLeak(item: Item, same: SameWord): string[] {
  const both = sides(item);
  if (!both || both.right.length === 0 || both.wrong.length === 0) return [];
  const asked = [...new Set([...content(item.prompt?.en ?? ""), ...(item.format === "fill_blank_bank" ? content(item.sentence?.en ?? "") : [])])];
  const labelWords = (entries: Entry[]) => entries.flatMap((entry) => content(entry.label?.en ?? ""));
  const right = labelWords(both.right);
  const wrong = labelWords(both.wrong);
  const inside = (word: string, list: readonly string[]) => list.some((other) => same(word, other));
  // "More land or more water?": a wrong card repeats another word of the question, so the question names the choices.
  if (asked.some((word) => inside(word, wrong) && !inside(word, right))) return [];
  return asked.filter((word) => inside(word, right) && !inside(word, wrong));
}

export function lintLesson<Doc extends LintDoc>(lesson: Doc, rules: QuizLintRules, same: SameWord, group: string): LintFinding<Doc>[] {
  const out: LintFinding<Doc>[] = [];
  const push = (pointer: string, code: QuizLintCode, message: string) => out.push({ doc: lesson, pointer, code, message });
  const items = itemsOf(lesson);

  if (rules.true_false_max !== undefined) {
    const trueFalse = items.filter((entry) => entry.section === "quiz" && entry.item.format === "true_false");
    if (trueFalse.length > rules.true_false_max) {
      push("/quiz", "quiz_true_false_count", `Quiz có ${trueFalse.length} câu đúng/sai (${trueFalse.map((entry) => entry.item.key).join(", ")}), nhóm ${group} tối đa ${rules.true_false_max}: đoán bừa trúng một nửa`);
    }
  }

  for (const { item, pointer } of items) {
    // Only a false statement is given away by "always/only = sai"; a true one punishes that guess.
    if (rules.na_absolute_words && isNa(item) && item.answer === false) {
      const found = (["en", "vi"] as const).flatMap((lang) => absoluteWords(item.statement?.[lang] ?? "", rules.na_absolute_words![lang]).map((word) => `"${word}"`));
      if (found.length > 0) push(`${pointer}/statement`, "quiz_na_absolute", `câu ${item.key}: lời Na sai và có chữ tuyệt đối ${found.join(", ")}, bé đoán "sai" không cần học: "${item.statement?.en}" · "${item.statement?.vi}"`);
    }
    if (rules.prompt_says_answer) {
      const leak = promptLeak(item, same);
      if (leak.length > 0) {
        const labels = sides(item)!.right.map((entry) => `"${entry.label?.en}"`).join(", ");
        push(`${pointer}/prompt`, "quiz_prompt_says_answer", `câu ${item.key}: chữ ${leak.map((word) => `"${word}"`).join(", ")} của câu hỏi chỉ có ở đáp án đúng (${labels}), không ở lựa chọn sai: bé khớp chữ là đúng`);
      }
    }
  }
  return out;
}

// ---------------------------------------------------------------------------------- per topic

/** `lessons`: the live (not archived) lessons of the topic. */
export function lintTopic<Doc extends LintDoc>(topic: Doc, lessons: readonly Doc[], rules: QuizLintRules, group: string): LintFinding<Doc>[] {
  const out: LintFinding<Doc>[] = [];
  const all = lessons.flatMap((doc) => itemsOf(doc).map((entry) => ({ doc, ...entry })));
  const list = (entries: typeof all) => entries.map((entry) => `${fileName(entry.doc)} ${entry.item.key}`).join(", ");
  const related = (entries: typeof all) => entries.map(({ doc, pointer }) => ({ doc, pointer }));

  if (rules.na_true_share) {
    const na = all.filter((entry) => isNa(entry.item));
    const yes = na.filter((entry) => entry.item.answer === true);
    const { min, max } = rules.na_true_share;
    const low = Math.floor((na.length * min.num) / min.den);
    const high = Math.ceil((na.length * max.num) / max.den);
    if (na.length > 0 && (yes.length < low || yes.length > high)) {
      // The questions to change: the side there is too much of.
      const extra = yes.length < low ? na.filter((entry) => entry.item.answer !== true) : yes;
      out.push({ doc: topic, pointer: "", code: "topic_na_balance", related: related(extra), message: `câu Na của chủ đề: ${yes.length}/${na.length} đáp án Đúng, nhóm ${group} cần ${low}–${high}; câu đang ${yes.length < low ? "Sai" : "Đúng"}: ${list(extra)}` });
    }
  }

  if (rules.longest_answer) {
    const single = all.filter((entry) => entry.item.format === "single_choice");
    const longest = single.filter(({ item }) => {
      const length = (entry: Entry) => [...(entry.label?.en ?? "").trim()].length;
      const right = (item.options ?? []).find((entry) => entry.correct === true);
      return right !== undefined && (item.options ?? []).every((entry) => entry === right || length(entry) < length(right));
    });
    const { max_share: share, min_items: min } = rules.longest_answer;
    if (single.length >= min && longest.length > share * single.length) {
      out.push({ doc: topic, pointer: "", code: "topic_longest_answer", related: related(longest), message: `${longest.length}/${single.length} câu single_choice của chủ đề có đáp án đúng là lựa chọn dài nhất duy nhất (${Math.round((100 * longest.length) / single.length)}%), nhóm ${group} tối đa ${Math.round(share * 100)}%: ${list(longest)}` });
    }
  }
  return out;
}
