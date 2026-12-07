// SK-128 (SK-125 bước 0): the rubric rules of docs/learning-philosophy.md section 6 that a machine can
// check, as WARNINGS only (pm 07/12: they become errors only after the SK-125 batches, by pm).
// Read from the parsed markdown (line numbers exact), per lesson that passed steps 1–3 of validate:
//   rubric_sentence_length  K6   Scientist: an EN sentence of 13–15 words in ## Đọc without a `>` line that says why
//   rubric_term_ceiling     K14  new terms (terms/analyze.ts, learning order) over the group ceiling 2 · 3 · 4
//   rubric_lead_sentence    K1,K3 first sentence of a paragraph (Scientist) / main sentence of the first group (Discoverer)
//                                has a bold word, a new term, or the shape of a definition
//   rubric_axis_question    K5   Discoverer, Scientist: no `> Câu hỏi trục:` line under ## Học / ## Đọc
//   rubric_number_density   K16  more than one number in a paragraph (Scientist) or in a group (Discoverer)
// Pure: no I/O (the caller passes the K14 analysis).
import type { LessonTerms } from "../terms/analyze.ts";
import { boldPhrases, plainText } from "../terms/collect.ts";
import { K14_CEILING } from "../terms/report.ts";
import { phraseKeys } from "../terms/words.ts";
import { foldName, type MdIssue } from "../markdown/source.ts";
import type { Block, Child, Field, ParsedMd, Section } from "../markdown/syntax.ts";
import { countWords, factNumbers, leadSentence, sentencesOf } from "./age-rules.ts";

/** Codes of this file, all warnings (README and SK-128 list the same table). */
export const RUBRIC_CODES = {
  rubric_sentence_length: "warning",
  rubric_term_ceiling: "warning",
  rubric_lead_sentence: "warning",
  rubric_axis_question: "warning",
  rubric_number_density: "warning",
} as const satisfies Record<string, "warning">;
export type RubricCode = keyof typeof RUBRIC_CODES;

/** K6 (Scientist): soạn ≤ 12 từ, 13–15 cần lý do ở dòng `>`; trần máy 15 là age_words_en. */
export const SENTENCE_REASON_MIN = 13;
export const SENTENCE_REASON_MAX = 15;

const field = (fields: readonly Field[], name: string) => fields.find((entry) => entry.name === name && entry.value !== "");
const isType = (owner: Block | Child, type: string) => owner.fields.some((entry) => entry.name === "type" && entry.value === type);

/** The lines of the markdown between `from` (1-based, exclusive) and the next heading line. */
function blockLines(doc: ParsedMd, from: number): { line: number; text: string }[] {
  const out: { line: number; text: string }[] = [];
  for (let i = from; i < doc.source.lines.length; i++) {
    const text = doc.source.lines[i]!.normalize("NFC");
    if (/^\s*#/.test(text)) break;
    out.push({ line: i + 1, text });
  }
  return out;
}

const noteTexts = (doc: ParsedMd, from: number) => blockLines(doc, from).filter((entry) => /^\s*>/.test(entry.text)).map((entry) => entry.text.replace(/^\s*>\s?/, ""));

/** The paragraphs of the lesson's read passages (Scientist): text.en and text.vi lines. */
type Paragraph = { child: Child; en: Field; vi?: Field };
function paragraphs(learn: Section): Paragraph[] {
  const out: Paragraph[] = [];
  for (const block of learn.blocks) {
    if (!isType(block, "read_passage")) continue;
    for (const child of block.children) {
      if (child.type !== "paragraph") continue;
      const en = field(child.fields, "text.en");
      if (en) out.push({ child, en, vi: field(child.fields, "text.vi") });
    }
  }
  return out;
}

/** The first group of the first explore_groups (Discoverer): what the child meets first in Học. */
function firstGroup(learn: Section): Child | undefined {
  const block = learn.blocks.find((entry) => isType(entry, "explore_groups"));
  return block?.children.find((child) => child.type === "group");
}

/**
 * Numbers K16 counts: written with digits or worth 10 and more. "one", "two", "three" in plain
 * counting ("two ways", "one of") are not the numbers the rule means (a child cannot picture a
 * thousand; nobody needs a mark for two); counting every one of them put 82 warnings on the repository.
 * The same number twice (a sentence and its example) is one number.
 */
export function countedNumbers(text: string): { text: string; value: number }[] {
  const seen = new Set<number>();
  return factNumbers(text).filter((number) => (number.value >= 10 || /\d/.test(number.text)) && !seen.has(number.value) && seen.add(number.value));
}

const keysIn = (text: string) => ` ${phraseKeys(text).join(" ")} `;

/** "X is a/an …", "… is called …", "we call …", "… gọi là …": a definition, not a familiar opening. */
export function definitionShape(en: string, vi = ""): string | undefined {
  const match = /\b(?:is|are)\s+(?:a|an)\b[^.!?]*/i.exec(en) ?? /\b(?:is|are|was|were)\s+called\b[^.!?]*|\bwe call\b[^.!?]*|\bis known as\b[^.!?]*/i.exec(en);
  if (match) return `dạng định nghĩa ("${match[0].trim().slice(0, 40)}")`;
  const viMatch = /(?:được\s+)?gọi\s+là/iu.exec(vi);
  return viMatch ? `dạng định nghĩa ("${viMatch[0]}" ở bản VI)` : undefined;
}

/** Words of `sentence` in a row, for "the note quotes this sentence": 3 words in the same order. */
function quotes(note: string, sentence: string): boolean {
  const words = phraseKeys(sentence);
  const haystack = ` ${phraseKeys(note).join(" ")} `;
  for (let at = 0; at + 3 <= words.length; at++) if (haystack.includes(` ${words.slice(at, at + 3).join(" ")} `)) return true;
  return false;
}

/** The length named next to "từ"/"words" ("14 từ", "15 words", "mười ba từ"), not a 13–15 that stands anywhere else (a year, a size). */
const NAMED_LENGTH = /\b1[345]\s*(?:từ|words?)(?![\p{L}])|mười\s+(?:ba|bốn|lăm)\s+từ(?![\p{L}])|\b(?:thirteen|fourteen|fifteen)\s+words?(?![\p{L}])/iu;

/** A `>` line gives the reason for a 13–15 word sentence when it quotes the sentence (3 words in a row) or names the length ("14 từ"). */
export function givesLengthReason(notes: readonly string[], sentence: string): boolean {
  return notes.some((note) => quotes(note, sentence) || NAMED_LENGTH.test(note));
}

type Push = (line: number, code: RubricCode, message: string) => void;

export type RubricOptions = { doc: ParsedMd; group: string; terms: LessonTerms };

export function checkRubric({ doc, group, terms }: RubricOptions): MdIssue[] {
  const issues: MdIssue[] = [];
  const push: Push = (line, code, message) => issues.push({ file: doc.display, line, pointer: "", code, severity: RUBRIC_CODES[code], message });
  const ceiling = K14_CEILING[group];

  // K14: the new terms of the lesson (any group with a ceiling).
  if (ceiling !== undefined && terms.candidates.length > ceiling) {
    const list = terms.candidates.map((candidate) => `${candidate.term} (dòng ${candidate.line})`).join(", ");
    push(terms.candidates[ceiling]!.line, "rubric_term_ceiling", `K14 máy ${terms.candidates.length} thuật ngữ mới, nhóm ${group} tối đa ${ceiling}: ${list}. Đếm theo thứ tự học trong nhóm (bài trước đã có thì không tính); in bảng bằng "content-cli terms"`);
  }

  const learn = doc.sections.find((section) => section.spec.kind === "learn");
  if (!learn || (group !== "scientist" && group !== "discoverer")) return issues;

  // K5: the axis question line under ## Học / ## Đọc.
  const axis = blockLines(doc, learn.line).some((entry) => /^\s*>/.test(entry.text) && foldName(entry.text.replace(/^\s*>\s?/, "")).startsWith("cau hoi truc"));
  if (!axis) push(learn.line, "rubric_axis_question", `thiếu dòng "> Câu hỏi trục: <EN> · <VI>" ngay dưới ${learn.heading} (K5, learning-philosophy mục 6)`);

  const newKeys = terms.candidates.map((candidate) => ({ term: candidate.term, padded: ` ${candidate.keys.join(" ")} ` }));
  const leadProblems = (en: string, vi: string): string[] => {
    const reasons: string[] = [];
    const bold = boldPhrases(en);
    if (bold.length > 0) reasons.push(`có từ in đậm (${bold.join(", ")})`);
    const padded = keysIn(plainText(en));
    const fresh = newKeys.filter((candidate) => padded.includes(candidate.padded)).map((candidate) => candidate.term);
    if (fresh.length > 0) reasons.push(`có thuật ngữ mới của bài (${fresh.join(", ")})`);
    const shape = definitionShape(plainText(en), vi);
    if (shape) reasons.push(shape);
    return reasons;
  };

  if (group === "scientist") {
    for (const { child, en, vi } of paragraphs(learn)) {
      const text = plainText(en.value);
      // K6: sentences of 13–15 words need a reason in a `>` line under the paragraph.
      const notes = noteTexts(doc, child.line);
      for (const sentence of sentencesOf(text)) {
        const n = countWords(sentence);
        if (n >= SENTENCE_REASON_MIN && n <= SENTENCE_REASON_MAX && !givesLengthReason(notes, sentence)) {
          push(en.line, "rubric_sentence_length", `câu EN ${n} từ (soạn ≤ ${SENTENCE_REASON_MIN - 1}, trần ${SENTENCE_REASON_MAX}) không có dòng ">" ghi lý do dưới đoạn ${child.key}: "${sentence}" (K6)`);
        }
      }
      // K1, K3: the first sentence of the paragraph.
      const lead = leadSentence(en.value);
      const reasons = leadProblems(lead, vi ? leadSentence(vi.value) : "");
      if (reasons.length > 0) push(en.line, "rubric_lead_sentence", `câu đầu đoạn ${child.key} ${reasons.join("; ")}: "${plainText(lead)}" (K1, K3: đoạn mở bằng điều bé đã biết, ý trước tên sau)`);
      // K16: one number per paragraph.
      const numbers = countedNumbers(text);
      if (numbers.length > 1) push(en.line, "rubric_number_density", `đoạn ${child.key} có ${numbers.length} con số (${numbers.map((number) => number.text).join(", ")}); mỗi đoạn tối đa một, kèm mốc bé hình dung được (K16)`);
    }
  } else {
    const group1 = firstGroup(learn);
    const sentence = group1 && field(group1.fields, "sentence.en");
    if (group1 && sentence) {
      const sentenceVi = field(group1.fields, "sentence.vi");
      const reasons = leadProblems(sentence.value, sentenceVi?.value ?? "");
      if (reasons.length > 0) push(sentence.line, "rubric_lead_sentence", `câu chính của ô đầu (${group1.key}) ${reasons.join("; ")}: "${plainText(sentence.value)}" (K1, K3: ô đầu nhắc lại điều bé đã biết)`);
    }
    for (const block of learn.blocks.filter((entry) => isType(entry, "explore_groups"))) {
      for (const child of block.children.filter((entry) => entry.type === "group")) {
        const main = field(child.fields, "sentence.en");
        if (!main) continue;
        const examples = child.fields.filter((entry) => /^examples\.\d+\.en$/.test(entry.name)).map((entry) => entry.value);
        const numbers = countedNumbers([main.value, ...examples].map(plainText).join(" . "));
        if (numbers.length > 1) push(main.line, "rubric_number_density", `ô ${child.key} có ${numbers.length} con số (${numbers.map((number) => number.text).join(", ")}); mỗi ô tối đa một, kèm mốc bé hình dung được (K16)`);
      }
    }
  }
  return issues;
}
