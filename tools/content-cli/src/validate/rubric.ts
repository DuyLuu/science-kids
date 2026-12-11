// SK-128 (SK-125 bước 0): the rubric rules of docs/learning-philosophy.md section 6 that a machine can
// check, as WARNINGS only (pm 07/12: they become errors only after the SK-125 batches, by pm).
// Read from the parsed markdown (line numbers exact), per lesson that passed steps 1–3 of validate:
//   rubric_sentence_length  K6   Scientist: an EN sentence of 13–15 words in ## Đọc without a `>` line that says why
//   rubric_term_ceiling     K14  new terms (terms/analyze.ts, learning order) over the group ceiling 2 · 3 · 4
//   rubric_lead_sentence    K1,K3 first sentence of a paragraph (Scientist) / main sentence of the first group (Discoverer)
//                                has a bold word, a new term, or the shape of a definition
//   rubric_axis_question    K5   Discoverer, Scientist, Explorer (SK-161): no `> Câu hỏi trục:` line under ## Học / ## Đọc
//   rubric_number_density   K16  more than one number in a paragraph (Scientist) or in a group (Discoverer, Explorer)
//   rubric_basis_missing    K10  Explorer only (SK-161): a Khởi động / Quiz question with no `> dựa trên ô <nhãn>` / `> ôn bài <slug>, ô <nhãn>` line
// Pure: no I/O (the caller passes the K14 analysis).
import type { LessonTerms } from "../terms/analyze.ts";
import { boldPhrases, plainText, termMentions } from "../terms/collect.ts";
import { K14_CEILING } from "../terms/report.ts";
import { phraseKeys, stemOf, tokenize } from "../terms/words.ts";
import { foldName, type MdIssue } from "../markdown/source.ts";
import type { Block, Child, Field, ParsedMd, Section } from "../markdown/syntax.ts";
import { countWords, factNumbers, leadSentence, sentencesOf } from "./age-rules.ts";

/**
 * Codes of this file (README and SK-128 list the same table). SK-166 (11/12): the codes that were 0 on the
 * whole repository (all three age groups) are errors now; the others still have lines and stay warnings.
 */
export const RUBRIC_CODES = {
  rubric_sentence_length: "error",
  rubric_term_ceiling: "warning",
  rubric_lead_sentence: "warning",
  rubric_axis_question: "error",
  rubric_number_density: "error",
  rubric_key_point_name: "error",
  rubric_basis_missing: "error",
} as const satisfies Record<string, "warning" | "error">;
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

/** The lines of a `###` block with its `####` children: from `from` (1-based, exclusive) to the next `##` or `###` heading. */
function blockSpanNotes(doc: ParsedMd, from: number): string[] {
  const out: string[] = [];
  for (let i = from; i < doc.source.lines.length; i++) {
    const text = doc.source.lines[i]!.normalize("NFC");
    if (/^#{1,3}(\s|$)/.test(text)) break;
    if (/^\s*>/.test(text)) out.push(text.replace(/^\s*>\s?/, ""));
  }
  return out;
}

/**
 * SK-161 K10 (Explorer): "> dựa trên ô <nhãn>" (Quiz) or "> ôn bài <slug>, ô <nhãn>" (Khởi động); either shape is taken in either
 * section. The "ôn bài" shape needs a ", ô <nhãn>" after the lesson (a slug, or "kiến thức nền" for the first lesson of a group, which has no lesson before it): a prose note that merely starts "Ôn bài bảy của chủ đề…" is not a basis line.
 */
const BASIS_LINE = /^(?:dua tren o\s+\S|on bai\s+\S.*,\s*o\s+\S)/;
export const hasBasisLine = (notes: readonly string[]): boolean => notes.some((note) => BASIS_LINE.test(foldName(note)));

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

/**
 * "X is a/an …", "X is the place where …", "X is where …", "… is called …", "we call …", "… gọi là …":
 * a definition, not a familiar opening. (SK-162 D0.2: "is the place where …" and "is where …" are definitions too.)
 */
export function definitionShape(en: string, vi = ""): string | undefined {
  const match = /\b(?:is|are)\s+(?:a|an)\b[^.!?]*/i.exec(en)
    ?? /(?<!\b(?:here|this|that|it|there)\s+)\b(?:is|are)\s+(?:the\s+place\s+)?where\b[^.!?]*/i.exec(en) // not "This is where I sleep", "Here is the place where we play" (a scene the child sees)
    ?? /\b(?:is|are|was|were)\s+called\b[^.!?]*|\bwe call\b[^.!?]*|\bis known as\b[^.!?]*/i.exec(en);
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

/**
 * SK-135 K8: a key point whose main part is naming. A point has "naming shape" when one sentence
 * says "is/are called X", "we call it X", "is known as X" or "is a/an X" (VI "gọi là", "được gọi là"
 * are read with their EN twin, see below). It is flagged when, with the naming phrase and the
 * term masked, fewer than KEY_POINT_MIN_CONTENT content words are left in the WHOLE point:
 *   "Under the ground, the same rock is called magma."  -> ground, rock = 2  -> flagged
 *   "Deep under the ground, hot melted rock waits. We call it magma." -> deep, ground, hot, melted, rock, waits = 6 -> ok
 *   "Very big areas of land are called continents." -> big, areas, land = 3 -> ok
 * Why this and not "one sentence with a definition shape": a point of two sentences whose first
 * one describes is what K8 asks for (describe first, name second), and a long single sentence
 * that names at the end ("Hot melted rock, lava, flows out ...") still tells the child a thing.
 * What is left to say is the measure; 3 content words is the least that is still a picture
 * ("big areas of land"). The VI twin is not scored on its own: it translates the same idea, and
 * Vietnamese content words cannot be told apart without a word list.
 */
export const KEY_POINT_MIN_CONTENT = 3;
const FUNCTION_WORDS = new Set(
  ("a an the of in on at to from by with and or but it its this that these those same is are was were be been am do does did has have had we you he she they them us our your their i me my not no very so as for " +
    "under over up down out into onto about around also too just can will would may might could should one ones thing things there here when what which who how why if then than each every all some any more most other another such like " +
    "called call known name named")
    .split(" "),
);
const NAMING = /\b(?<call>(?:is|are|was|were)\s+called|we\s+call(?:\s+(?:it|them|this|these|that|those))?|(?:is|are)\s+known\s+as)\b[^.!?]*|\b(?<isa>(?:is|are)\s+(?:a|an))\b/i;

/**
 * SK-141 K8, second shape: "<subject> is/are <term> ..." where the predicate OPENS with a term of the
 * lesson (a `## Từ vựng` entry or a bold word) and nothing stands before it: no a/an/the/this/some/
 * adjective. "Teeth and footprints are clues to how they lived." (clue is a term) is the child learning
 * a word as the answer; "Fossils are found in rock", "Rocks are hard or soft", "Lava is hot rock" are not.
 * `terms` are phrase stem-key lists (phraseKeys of the term). Narrowed so the K8 shape "describe first,
 * name second" is never flagged ("Plants make their own food. They are producers."):
 *   - only the FIRST sentence of the point is read (nothing described before it);
 *   - only the first is/are of that sentence, and its subject is a noun phrase, not a pronoun
 *     (they, it, this, that, these, those, he, she, we, you, there, here);
 *   - the term is not followed by ":" or "," (a description follows: "are warm-blooded: their bodies stay warm").
 * Returns the matched snippet.
 */
const IS_ARE = /\b(?:is|are)\s+(?=\p{L})/iu;
const PRONOUN_SUBJECT = /^\s*(?:they|it|this|that|these|those|he|she|we|you|there|here|which|who)\b/i;
export function bareTermPredicate(sentence: string, terms: readonly (readonly string[])[]): string | undefined {
  if (terms.length === 0) return undefined;
  const match = IS_ARE.exec(sentence);
  if (!match) return undefined;
  // The clause the verb belongs to: after the last ":" or ";" before it ("... no backbone: they are invertebrates").
  const clause = sentence.slice(0, match.index).split(/[:;]/).pop()!;
  if (PRONOUN_SUBJECT.test(clause)) return undefined;
  const rest = sentence.slice(match.index + match[0].length);
  const tokens = tokenize(rest);
  const padded = ` ${tokens.map((token) => stemOf(token.word)).join(" ")} `;
  const hit = terms.find((keys) => keys.length > 0 && padded.startsWith(` ${keys.join(" ")} `));
  if (!hit) return undefined;
  const end = tokens[hit.length - 1]!.end;
  if (/^[:,]/.test(rest.slice(end))) return undefined;
  return `${match[0].trim()} ${rest.slice(0, tokens[Math.min(hit.length + 1, tokens.length - 1)]!.end)}`;
}

/** The reason a key point is mostly a name, or undefined. */
export function keyPointNamesOnly(en: string, terms: readonly (readonly string[])[] = []): string | undefined {
  const text = plainText(en);
  const bare = bareTermPredicate(sentencesOf(text)[0] ?? "", terms);
  if (bare) return `ý chính dạng "X is/are <thuật ngữ>" không mạo từ ("${bare.slice(0, 40)}"): thuật ngữ là phần chính của câu`;
  const bold = boldPhrases(en);
  let content = 0;
  let naming: string | undefined;
  for (const sentence of sentencesOf(text)) {
    const match = NAMING.exec(sentence);
    let rest = sentence;
    if (match) {
      naming ??= match[0].trim();
      // "is called magma", "we call it magma", "is known as ...": mask the phrase and the term it brings.
      // "X is a/an Y" describes with its predicate, so only the verb is masked (X and Y both count).
      rest = match.groups?.isa ? sentence.replace(match[0], " ") : sentence.slice(0, match.index);
    }
    for (const phrase of bold) rest = rest.split(phrase).join(" ");
    content += (rest.toLowerCase().match(/[\p{L}][\p{L}'-]*/gu) ?? []).filter((word) => !FUNCTION_WORDS.has(word)).length;
  }
  if (naming === undefined || content >= KEY_POINT_MIN_CONTENT) return undefined;
  return `ý chính chủ yếu là đặt tên ("${naming.slice(0, 40)}"), chỉ còn ${content} từ mô tả khi che thuật ngữ`;
}

/**
 * SK-135: a place is exempt when a `>` line of the same block starts with the K code and a colon
 * ("> K1: …", "> K3: …", "> K16: …", "> K8: …"; "> K1, K3: …" too) or names the code ("rubric_lead_sentence").
 * The self-grade line "> K1–K16 (…)" is neither: no colon after the code.
 */
export function exemptedBy(notes: readonly string[], marks: readonly string[], codeName: string): boolean {
  return notes.some((note) => {
    if (note.includes(codeName)) return true;
    const head = /^\s*((?:K\d+\s*(?:,|\/|và|and)\s*)*K\d+)\s*:/i.exec(note);
    return head ? marks.some((mark) => new RegExp(`\\b${mark}\\b`, "i").test(head[1]!)) : false;
  });
}

type Push = (line: number, code: RubricCode, message: string) => void;

/** `exempt`: called for each place a `>` line silenced (SK-135), so the report can count them. */
export type RubricOptions = { doc: ParsedMd; group: string; terms: LessonTerms; exempt?: (code: RubricCode, line: number) => void };

export function checkRubric({ doc, group, terms, exempt }: RubricOptions): MdIssue[] {
  const issues: MdIssue[] = [];
  const push: Push = (line, code, message) => issues.push({ file: doc.display, line, pointer: "", code, severity: RUBRIC_CODES[code], message });
  /** push unless a `>` line of the block that starts below `blockFrom` exempts it. */
  const pushUnlessExempt = (blockFrom: number, marks: readonly string[], line: number, code: RubricCode, message: string) => {
    if (exemptedBy(noteTexts(doc, blockFrom), marks, code)) exempt?.(code, line);
    else push(line, code, message);
  };
  const ceiling = K14_CEILING[group];

  // K14: the new terms of the lesson (any group with a ceiling).
  if (ceiling !== undefined && terms.candidates.length > ceiling) {
    const list = terms.candidates.map((candidate) => `${candidate.term} (dòng ${candidate.line})`).join(", ");
    push(terms.candidates[ceiling]!.line, "rubric_term_ceiling", `K14 máy ${terms.candidates.length} thuật ngữ mới, nhóm ${group} tối đa ${ceiling}: ${list}. Đếm theo thứ tự học trong nhóm (bài trước đã có thì không tính); in bảng bằng "content-cli terms"`);
  }

  // K10 (Explorer, SK-161 D0.4): each Khởi động / Quiz question says which Học group it rests on.
  if (group === "explorer") {
    for (const section of doc.sections.filter((entry) => entry.spec.kind === "quiz")) {
      const shape = section.spec.name === "Khởi động" ? "> ôn bài <slug>, ô <nhãn>" : "> dựa trên ô <nhãn>";
      for (const block of section.blocks) {
        if (!hasBasisLine(blockSpanNotes(doc, block.line))) push(block.line, "rubric_basis_missing", `câu ${block.key} (${section.heading}) thiếu dòng "${shape}" trong khối của nó (K10: điều bé cần để chọn đã nói ở ô Học hay thấy trong hình ô đó)`);
      }
    }
  }

  const learn = doc.sections.find((section) => section.spec.kind === "learn");
  // SK-161 (D0.3): Explorer takes the Discoverer branch (K8, K5, K1/K3, K16); its thresholds are in learning-philosophy.md section 6, Explorer table.
  if (!learn || (group !== "scientist" && group !== "discoverer" && group !== "explorer")) return issues;

  // K8: the key points (## Ý chính); `> K8:` under the heading exempts the section.
  const points = doc.sections.find((section) => section.spec.kind === "numbered" && section.spec.json === "key_points");
  if (points) {
    // Terms of the lesson (SK-141): Từ vựng entries and bold words, not card/group labels (those are often plain nouns).
    const lessonTerms = termMentions(doc).filter((mention) => mention.source !== "label").map((mention) => phraseKeys(mention.phrase));
    for (const entry of points.fields.filter((item) => /^\d+\.en$/.test(item.name))) {
      const reason = keyPointNamesOnly(entry.value, lessonTerms);
      if (reason) pushUnlessExempt(points.line, ["K8"], entry.line, "rubric_key_point_name", `ý ${entry.name.split(".")[0]}: ${reason}: "${plainText(entry.value)}" (K8: mô tả trước, tên sau; che thuật ngữ thì ý vẫn phải còn nghĩa)`);
    }
  }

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
      if (reasons.length > 0) pushUnlessExempt(child.line, ["K1", "K3"], en.line, "rubric_lead_sentence", `câu đầu đoạn ${child.key} ${reasons.join("; ")}: "${plainText(lead)}" (K1, K3: đoạn mở bằng điều bé đã biết, ý trước tên sau)`);
      // K16: one number per paragraph.
      const numbers = countedNumbers(text);
      if (numbers.length > 1) pushUnlessExempt(child.line, ["K16"], en.line, "rubric_number_density", `đoạn ${child.key} có ${numbers.length} con số (${numbers.map((number) => number.text).join(", ")}); mỗi đoạn tối đa một, kèm mốc bé hình dung được (K16)`);
    }
  } else {
    const group1 = firstGroup(learn);
    const sentence = group1 && field(group1.fields, "sentence.en");
    if (group1 && sentence) {
      const sentenceVi = field(group1.fields, "sentence.vi");
      const reasons = leadProblems(sentence.value, sentenceVi?.value ?? "");
      if (reasons.length > 0) pushUnlessExempt(group1.line, ["K1", "K3"], sentence.line, "rubric_lead_sentence", `câu chính của ô đầu (${group1.key}) ${reasons.join("; ")}: "${plainText(sentence.value)}" (K1, K3: ô đầu nhắc lại điều bé đã biết)`);
    }
    for (const block of learn.blocks.filter((entry) => isType(entry, "explore_groups"))) {
      for (const child of block.children.filter((entry) => entry.type === "group")) {
        const main = field(child.fields, "sentence.en");
        if (!main) continue;
        // Explorer (SK-161): a group with a `fact` is heard as label + sentence + fact; the examples are not read, so not counted.
        const fact = field(child.fields, "fact.en");
        const examples = group === "explorer" && fact ? [fact.value] : child.fields.filter((entry) => /^examples\.\d+\.en$/.test(entry.name)).map((entry) => entry.value);
        const numbers = countedNumbers([main.value, ...examples].map(plainText).join(" . "));
        if (numbers.length > 1) pushUnlessExempt(child.line, ["K16"], main.line, "rubric_number_density", `ô ${child.key} có ${numbers.length} con số (${numbers.map((number) => number.text).join(", ")}); mỗi ô tối đa một, kèm mốc bé hình dung được (K16)`);
      }
    }
  }
  return issues;
}
