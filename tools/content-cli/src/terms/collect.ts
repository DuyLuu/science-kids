// SK-128: what a lesson shows a child in English, read from the parsed markdown (syntax.ts), line by
// line, so every word can be reported as <file>:<line>. Pure.
//   - text items: every `.en` field the child reads or hears (title, objective, key points, Khởi động,
//     Học/Đọc, Chơi, Thí nghiệm, Quiz incl. wrong choices and hints, Câu hỏi mở, Từ vựng, Thưởng).
//     Not: `>` notes, "Ghi chú" sections (the parser already drops them), alt and brief (not read to a child),
//     the other language.
//   - term sources (the reliable K14 candidates): **bold** words, Từ vựng terms (core and extra),
//     the labels of the Chơi cards and of the Học groups ("nhãn thẻ từ").
import type { Block, Child, Field, ParsedMd, Section } from "../markdown/syntax.ts";

export type TextItem = {
  line: number;
  /** Heading of the section it sits in: "## Đọc". */
  section: string;
  /** Field name: "text.en". */
  field: string;
  /** Text as the child sees it: bold marks and {key} references removed. */
  text: string;
  /** The raw value (with **bold**), for the bold scan. */
  raw: string;
  /**
   * SK-149: part of what the lesson teaches (a Học / Đọc text, example, fact or label; any Từ vựng text), as opposed to
   * a Quiz choice, feedback, hint, explanation, alt or note. Bold words are taught wherever they stand (see SeenText).
   */
  taught: boolean;
};

/** A card or group label of at most this many words is a word card (a term source); longer ones are sentence cards. */
export const WORD_CARD_MAX_WORDS = 2;

/** `plain` (SK-150): a term of another lesson used here without bold (not a mention of termMentions; found by analyzeLesson). */
export type TermSource = "bold" | "vocab" | "label" | "plain";
/** `tier` (vocab only): the `tier:` of the Từ vựng entry, "core" or "extra" (SK-150). */
export type TermMention = { phrase: string; line: number; source: TermSource; tier?: string };

/** Learn fields a child is taught from; `prompt`, `title` and `stop.question` ask or head, they do not teach. */
const TAUGHT_LEARN_FIELD = /^(text|sentence|fact|label)\.en$|^examples\.\d+\.en$/;

const EN_FIELD = /(^|\.)en$/;
/** Parts of a label that lists several words: "Sunrise, sunset", "Rain; snow", "Hot · cold". */
const LABEL_SEPARATOR = /\s*[,;·]\s*/u;
const NOT_CHILD_TEXT = /(^|\.)(alt|brief|image|background_image)(\.|$)/;
const BOLD = /\*\*([^*]+)\*\*(?:\{[a-z0-9_]+\})?/g;

/** "**nebula**{x}, a cloud" -> "nebula, a cloud". */
export function plainText(raw: string): string {
  return raw.replace(BOLD, "$1").replace(/\{[a-z0-9_]+\}/g, "").replace(/\*\*/g, "");
}

/** Bold phrases of a raw value: "a **red giant**{red_giant}" -> ["red giant"]. */
export function boldPhrases(raw: string): string[] {
  return [...raw.matchAll(BOLD)].map((match) => match[1]!.trim()).filter(Boolean);
}

function fieldsOf(section: Section): { owner: Section | Block | Child; fields: Field[] }[] {
  const out: { owner: Section | Block | Child; fields: Field[] }[] = [{ owner: section, fields: section.fields }];
  for (const block of section.blocks) {
    out.push({ owner: block, fields: block.fields });
    for (const child of block.children) out.push({ owner: child, fields: child.fields });
  }
  return out;
}

/** All child-facing EN text of a lesson, in file order. */
export function textItems(doc: ParsedMd): TextItem[] {
  const items: TextItem[] = [];
  for (const section of doc.sections) {
    for (const { fields } of fieldsOf(section)) {
      for (const field of fields) {
        if (!EN_FIELD.test(field.name) || NOT_CHILD_TEXT.test(field.name) || field.value === "") continue;
        const taught = section.spec.kind === "vocab" || (section.spec.kind === "learn" && TAUGHT_LEARN_FIELD.test(field.name));
        items.push({ line: field.line, section: section.heading, field: field.name, text: plainText(field.value), raw: field.value, taught });
      }
    }
  }
  return items.sort((a, b) => a.line - b.line);
}

/** Bold words, Từ vựng terms and card / group labels, with the line they are written on. */
export function termMentions(doc: ParsedMd): TermMention[] {
  const out: TermMention[] = [];
  for (const section of doc.sections) {
    const kind = section.spec.kind;
    for (const { owner, fields } of fieldsOf(section)) {
      for (const field of fields) {
        if (!EN_FIELD.test(field.name) || NOT_CHILD_TEXT.test(field.name)) continue;
        for (const phrase of boldPhrases(field.value)) out.push({ phrase, line: field.line, source: "bold" });
      }
      if (kind === "vocab" && owner !== section) {
        const term = fields.find((field) => field.name === "term.en" && field.value !== "");
        if (term) out.push({ phrase: plainText(term.value).trim(), line: term.line, source: "vocab", tier: fields.find((field) => field.name === "tier")?.value });
      }
      // Chơi cards and Học groups: the label is a word card.
      const isCard = kind === "play" && "type" in owner && owner.type === "card";
      const isGroup = kind === "learn" && "type" in owner && owner.type === "group";
      if (isCard || isGroup) {
        const label = fields.find((field) => field.name === "label.en" && field.value !== "");
        // Only a word card: a longer label is a sentence card ("In front: the star dims"), read as text, not a term.
        const phrase = label ? plainText(label.value).trim() : "";
        // SK-149: "Sunrise, sunset" is two word cards on one tile: one mention per part, never a phrase with a comma.
        if (phrase !== "" && phrase.split(/\s+/).length <= WORD_CARD_MAX_WORDS) {
          for (const part of phrase.split(LABEL_SEPARATOR)) if (part !== "") out.push({ phrase: part, line: label!.line, source: "label" });
        }
      }
    }
  }
  return out.sort((a, b) => a.line - b.line);
}
