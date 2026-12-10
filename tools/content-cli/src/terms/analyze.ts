// SK-128: the K14 analysis of one lesson against what the group has shown before it (pure).
//   term candidates ("K14 máy"): bold words, Từ vựng terms, card / group labels, not yet seen in an
//     earlier lesson of the group, and not made only of common or non-concept words, and (Explorer, SK-161) not a
//     name the child sees in the picture (data/explorer-picture-names-en.txt).
//   other strange words: EN words of any child-facing text that are not common, not candidates,
//     not proper names, and not seen before.
// "Seen" = the word (same stem) appeared anywhere in the EN text of an earlier lesson, not only as a term.
//   Exception (SK-149, phrase rule only): a word of a multi-word phrase counts as seen only when an earlier lesson
//   TAUGHT it (Học / Đọc text, example, fact, label; Từ vựng; bold), not when it only passed in a wrong choice,
//   feedback, hint, explanation, title or question.
import type { ParsedMd } from "../markdown/syntax.ts";
import { boldPhrases, termMentions, textItems, type TermMention, type TermSource, type TextItem } from "./collect.ts";
import { isProperName, midSentence, phraseKeys, stemOf, tokenize, type RootAlias, type WordLists } from "./words.ts";

/** Text of everything the group has shown so far, as stem keys: " star | form gas | ". Phrase test = substring. */
export class SeenText {
  private text = " ";
  /** Stem keys alone: a one-word question (most of them) and the quick "no" for a phrase need no scan of `text`. */
  private readonly words = new Set<string>();
  /** SK-149: stem keys of what earlier lessons taught (TextItem.taught) or wrote in bold. */
  private readonly taught = new Set<string>();
  private readonly alias: RootAlias | undefined;

  /** `alias`: lists.sameRoot, so "migration" written before counts for "migrate" (SK-150). */
  constructor(alias?: RootAlias) {
    this.alias = alias;
  }

  /** Adds the EN text of one lesson (items are separated so a phrase never spans two fields). */
  add(items: readonly TextItem[]): void {
    for (const item of items) {
      const keys = phraseKeys(item.text, this.alias);
      for (const key of keys) this.words.add(key);
      this.text += `${keys.join(" ")} | `;
      if (item.taught) for (const key of keys) this.taught.add(key);
      for (const phrase of boldPhrases(item.raw)) for (const key of phraseKeys(phrase, this.alias)) this.taught.add(key);
    }
  }

  /** One word (stem key) taught or written in bold before (not merely seen in a choice, feedback, hint…). */
  hasTaughtWord(key: string): boolean {
    return this.taught.has(key);
  }

  /** Every word of the phrase, in that order, written before. */
  has(keys: readonly string[]): boolean {
    if (keys.length === 0 || !keys.every((key) => this.words.has(key))) return false;
    return keys.length === 1 || this.text.includes(` ${keys.join(" ")} `);
  }
}

export type Candidate = {
  /** Phrase as the lesson writes it first ("red giant"). */
  term: string;
  keys: string[];
  /** First line of the lesson where the term appears in any child text. */
  line: number;
  sources: TermSource[];
};
export type StrangeWord = { word: string; line: number };

export type LessonTerms = {
  /** Names of people, places, stars: written with a capital in the middle of a sentence and never without one. Not counted ("tên riêng chỉ tính khi Quiz hỏi tới"). */
  proper: string[];
  /** Candidates not seen in an earlier lesson: their number is "K14 máy". */
  candidates: Candidate[];
  /** Candidates that were seen before (listed for the reader, not counted). */
  alreadySeen: Candidate[];
  /**
   * SK-145: multi-word candidates not counted because every word is plain (common / non-concept) or taught in an
   * earlier lesson (SK-149: taught, not merely seen), and the lesson neither lists the phrase under Từ vựng nor writes it in bold.
   */
  compoundSeen: Candidate[];
  /**
   * SK-161 (Explorer only, lists.pictureNames): names the child sees in the picture (a dolphin, fur, a shell). Not counted;
   * listed so the reader sees which words the K14 count skipped. Empty for any other group.
   */
  pictureNames: Candidate[];
  /** Words dropped from the count because every word is common or non-concept. */
  ignored: string[];
  strange: StrangeWord[];
  items: TextItem[];
};

const allIn = (keys: readonly string[], ...sets: ReadonlySet<string>[]) => keys.every((key) => sets.some((set) => set.has(key)));

/** First line (file order) of the items that contain the phrase; falls back to the mention line. */
function firstLine(keys: readonly string[], itemKeys: { line: number; padded: string }[], fallback: number): number {
  const needle = ` ${keys.join(" ")} `;
  return itemKeys.find((item) => item.padded.includes(needle))?.line ?? fallback;
}

/**
 * Leading and trailing plain words dropped: "more continents" -> "continents"; all plain -> [].
 * `whole`: set when a plain word at the end was dropped ("Shooting star" -> "Shooting"): the label read as one
 * phrase, leading plain words dropped, trailing kept (SK-149).
 */
function trimCommon(phrase: string, lists: WordLists): { keys: string[]; text: string; whole?: { keys: string[]; text: string } } {
  const plain = (key: string) => lists.common.has(key) || lists.nonConcept.has(key);
  const tokens = tokenize(phrase);
  const keys = tokens.map((token) => stemOf(token.word, lists.sameRoot));
  let from = 0;
  let to = keys.length;
  while (from < to && plain(keys[from]!)) from++;
  while (to > from && plain(keys[to - 1]!)) to--;
  const text = from < to ? phrase.slice(tokens[from]!.index, tokens[to - 1]!.end) : "";
  const whole = to < keys.length && from < to ? { keys: keys.slice(from), text: phrase.slice(tokens[from]!.index, tokens.at(-1)!.end) } : undefined;
  return { keys: keys.slice(from, to), text, whole };
}

/**
 * True when the phrase is written with a capital on every word, in the middle of a sentence, at least once
 * and never in lower case there: "Asia", "Pacific Ocean". A phrase seen only at the start of a text
 * ("Crust" as a label) is undecided and counts as a term.
 */
export function isProperPhrase(keys: readonly string[], items: readonly TextItem[], alias?: RootAlias): boolean {
  let capital = 0;
  let lower = 0;
  for (const item of items) {
    const tokens = tokenize(item.text);
    for (let at = 0; at + keys.length <= tokens.length; at++) {
      if (!keys.every((key, k) => stemOf(tokens[at + k]!.word, alias) === key)) continue;
      const first = tokens[at]!;
      if (!midSentence(item.text, first)) continue;
      if (keys.every((_, k) => /^\p{Lu}/u.test(tokens[at + k]!.word))) capital++;
      else lower++;
    }
  }
  return capital > 0 && lower === 0;
}

/**
 * SK-145: a phrase of 2+ words whose every word is plain or already taught (SK-149) is not a new term, unless the lesson
 * teaches it (Từ vựng) or marks it in bold ("rain shadow", "climate zone" stay counted; "earthquake waves" in
 * running text does not).
 */
export function isSeenCompound(keys: readonly string[], sources: ReadonlySet<TermSource>, seen: SeenText, lists: WordLists): boolean {
  if (keys.length < 2 || sources.has("bold") || sources.has("vocab")) return false;
  return keys.every((key) => lists.common.has(key) || lists.nonConcept.has(key) || seen.hasTaughtWord(key));
}

/** Longest phrase of a term of another lesson (SK-150), in words. */
const KNOWN_PHRASE_MAX_WORDS = 4;

/**
 * SK-150: terms of other lessons ("known": bold or Từ vựng term anywhere in the repository) that THIS lesson uses without
 * bold, anywhere a child reads or hears them (Học, ví dụ, Chơi, Quiz kể cả lựa chọn sai…): the rubric counts a new term
 * whether or not it is in bold. Longest phrase first ("rain shadow" before "rain"); a term already a mention of the lesson
 * (bold, Từ vựng, label) or a word of one ("giant" inside "red giant") is not added again, so a term in bold and plain
 * in one lesson counts once. Plain words (common / non-concept) are never added. Whether it is NEW (not seen
 * before, not a compound of taught words) is decided by the caller as for any candidate.
 */
function addUnboldTerms(merged: Map<string, { mention: TermMention; sources: Set<TermSource>; whole?: { keys: string[]; text: string } }>, items: readonly TextItem[], lists: WordLists): void {
  const known = lists.known!;
  const inMentions = new Set([...merged.keys()].flatMap((id) => id.split(" ")));
  for (const item of items) {
    const tokens = tokenize(item.text);
    const keys = tokens.map((token) => stemOf(token.word, lists.sameRoot));
    for (let at = 0; at < keys.length; ) {
      let matched = 0;
      for (let size = Math.min(KNOWN_PHRASE_MAX_WORDS, keys.length - at); size >= 1; size--) {
        if (known.has(keys.slice(at, at + size).join(" "))) {
          matched = size;
          break;
        }
      }
      if (matched === 0) {
        at++;
        continue;
      }
      const span = keys.slice(at, at + matched);
      const id = span.join(" ");
      const plain = span.every((key) => lists.common.has(key) || lists.nonConcept.has(key));
      if (!plain && !merged.has(id) && !span.some((key) => inMentions.has(key))) {
        const phrase = item.text.slice(tokens[at]!.index, tokens[at + matched - 1]!.end);
        merged.set(id, { mention: { phrase, line: item.line, source: "plain" }, sources: new Set<TermSource>(["plain"]) });
      }
      at += matched;
    }
  }
}

export function analyzeLesson(doc: ParsedMd, seen: SeenText, lists: WordLists): LessonTerms {
  const items = textItems(doc);
  const alias = lists.sameRoot;
  const itemKeys = items.map((item) => ({ line: item.line, padded: ` ${phraseKeys(item.text, alias).join(" ")} ` }));
  // `whole`: the label a fragment came from ("Shooting star") while every mention of the id is such a fragment.
  const merged = new Map<string, { mention: TermMention; sources: Set<TermSource>; whole?: { keys: string[]; text: string } }>();
  const ignored: string[] = [];
  for (const mention of termMentions(doc)) {
    // A label ("More continents", "Old volcanoes") is title case and often carries plain words around the term.
    // SK-161: a label that is a picture name as written ("Sea sponge") is kept whole, not trimmed to "sponge".
    const asWritten = mention.source === "label" && lists.pictureNames?.has(phraseKeys(mention.phrase, alias).join(" "));
    const trimmed = mention.source === "label" && !asWritten ? trimCommon(mention.phrase, lists) : undefined;
    const keys = trimmed ? trimmed.keys : phraseKeys(mention.phrase, alias);
    if (keys.length === 0) {
      ignored.push(mention.phrase);
      continue;
    }
    const whole = trimmed?.whole;
    if (trimmed) mention.phrase = trimmed.text;
    const id = keys.join(" ");
    const known = merged.get(id);
    if (known) {
      known.sources.add(mention.source);
      if (!whole) known.whole = undefined;
    } else merged.set(id, { mention, sources: new Set([mention.source]), whole });
  }

  // "clusters" next to "galaxy cluster", "dwarf" next to "white dwarf": one concept, the longer phrase keeps it.
  for (const [id, entry] of [...merged]) {
    const head = id.split(" ");
    if (head.length !== 1) continue;
    const longer = [...merged].find(([other]) => other !== id && other.split(" ").length > 1 && other.split(" ").at(-1) === id);
    if (!longer) continue;
    for (const source of entry.sources) longer[1].sources.add(source);
    merged.delete(id);
  }

  // SK-149: a word left over from "Shooting star" and written nowhere else is not a term of its own: the label is,
  // and it joins the same phrase written in bold or under Từ vựng. A word seen before stays "đã gặp" as it was.
  for (const [id, entry] of [...merged]) {
    const { whole } = entry;
    if (!whole || seen.has(id.split(" "))) continue;
    merged.delete(id);
    const wholeId = whole.keys.join(" ");
    const known = merged.get(wholeId);
    if (known) for (const source of entry.sources) known.sources.add(source);
    else merged.set(wholeId, { mention: { ...entry.mention, phrase: whole.text }, sources: entry.sources });
  }

  if (lists.known) addUnboldTerms(merged, items, lists);

  const candidates: Candidate[] = [];
  const alreadySeen: Candidate[] = [];
  const compoundSeen: Candidate[] = [];
  const pictureNames: Candidate[] = [];
  const proper: string[] = [];
  for (const [id, { mention, sources }] of merged) {
    const keys = id.split(" ");
    if (allIn(keys, lists.common, lists.nonConcept) || lists.nonConceptPhrases?.has(id)) {
      ignored.push(mention.phrase);
      continue;
    }
    if (isProperPhrase(keys, items, alias)) {
      proper.push(mention.phrase);
      continue;
    }
    const candidate: Candidate = { term: mention.phrase.toLowerCase(), keys, line: firstLine(keys, itemKeys, mention.line), sources: [...sources] };
    if (lists.pictureNames?.has(id)) pictureNames.push(candidate);
    else if (seen.has(keys)) alreadySeen.push(candidate);
    else if (isSeenCompound(keys, sources, seen, lists)) compoundSeen.push(candidate);
    else candidates.push(candidate);
  }
  const byLine = (a: { line: number }, b: { line: number }) => a.line - b.line;
  candidates.sort(byLine);
  alreadySeen.sort(byLine);
  compoundSeen.sort(byLine);
  pictureNames.sort(byLine);

  // Words that belong to a candidate phrase are not "other strange words".
  const termWords = new Set([...candidates, ...alreadySeen, ...compoundSeen, ...pictureNames].flatMap((candidate) => candidate.keys));
  const strangeByKey = new Map<string, StrangeWord>();
  for (const item of items) {
    for (const token of tokenize(item.text)) {
      const key = stemOf(token.word, alias);
      if (key.length < 3 || lists.common.has(key) || termWords.has(key) || strangeByKey.has(key)) continue;
      if (isProperName(item.text, token) || seen.has([key])) continue;
      strangeByKey.set(key, { word: token.word.toLowerCase(), line: item.line });
    }
  }
  return { proper, candidates, alreadySeen, compoundSeen, pictureNames, ignored, strange: [...strangeByKey.values()].sort(byLine), items };
}
