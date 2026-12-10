// SK-128: word handling of the K14 report (docs/learning-philosophy.md section 6, "Luật đếm 1.1").
// Pure apart from loadWordLists (reads the two files under data/ once).
import { readFileSync } from "node:fs";
import path from "node:path";
import { CLI_ROOT } from "../paths.ts";
import { keyPointStem } from "../validate/key-points.ts";

export const COMMON_WORDS_FILE = path.join(CLI_ROOT, "data", "common-words-en.txt");
export const NON_CONCEPT_WORDS_FILE = path.join(CLI_ROOT, "data", "non-concept-words-en.txt");
/** SK-161: names a 5–7 year old sees in the picture (animals, plants, outer body parts); Explorer only, K14 does not count them. */
export const EXPLORER_PICTURE_NAMES_FILE = path.join(CLI_ROOT, "data", "explorer-picture-names-en.txt");
/** SK-161: plain words for Explorer lessons only (added to `common` by analyzeGroup for an Explorer lesson). */
export const EXPLORER_COMMON_WORDS_FILE = path.join(CLI_ROOT, "data", "explorer-common-words-en.txt");
/** SK-150: words of one root written with different endings ("migrate migration"), one group per line. */
export const SAME_ROOT_WORDS_FILE = path.join(CLI_ROOT, "data", "same-root-en.txt");

/**
 * Same-root key of a word: lower case, then the stemmer of the Tổng kết matcher (plural -s/-es/-ies,
 * -ed, -ing, final e): supernova and supernovas, star and stars, core and cores share a key. Not a
 * linguistic stemmer; it only has to give the same key to the forms a lesson writes.
 */
export function stem(word: string): string {
  return keyPointStem(word.toLowerCase());
}

/** A run of letters (inner apostrophe kept: "star's"), with its place in the text. */
export type Token = { word: string; index: number; end: number };

const WORD = /\p{L}+(?:['’]\p{L}+)*/gu;

/** Tokens of an EN text. "star's" is one token; stemKeyOf cuts it at the apostrophe. */
export function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  for (const match of text.matchAll(WORD)) tokens.push({ word: match[0], index: match.index!, end: match.index! + match[0].length });
  return tokens;
}

/** SK-150: stem key -> key of the first word of its line in same-root-en.txt ("migration" -> "migrat"). */
export type RootAlias = ReadonlyMap<string, string>;

/**
 * Stem key of a token: "Star's" -> stem("star"). With `alias` (lists.sameRoot) a word of another ending but the
 * same root takes the key of the first word of its group: "migration" -> the key of "migrate".
 */
export function stemOf(word: string, alias?: RootAlias): string {
  const key = stem(word.split(/['’]/)[0]!.normalize("NFC"));
  return alias?.get(key) ?? key;
}

/** Stem keys of a phrase ("red giants" -> ["red", "giant"]). */
export function phraseKeys(text: string, alias?: RootAlias): string[] {
  return tokenize(text).map((token) => stemOf(token.word, alias));
}

/**
 * A token is a proper name when it starts with a capital and does not open a sentence (previous
 * non-space character is not . ! ? : or the start of the text, or a quote/bracket after that).
 */
export function isProperName(text: string, token: Token): boolean {
  return /^\p{Lu}/u.test(token.word) && midSentence(text, token);
}

/** The token does not open the text or a sentence (previous non-space character is not . ! ? : … nor the start). */
export function midSentence(text: string, token: Token): boolean {
  const before = text.slice(0, token.index).replace(/[\s"'“”‘’(\[]+$/u, "");
  return before !== "" && !/[.!?:…]$/.test(before);
}

export type WordLists = {
  /** Stem keys of common-words-en.txt. */
  common: ReadonlySet<string>;
  /** Stem keys of non-concept-words-en.txt (above A2, but no concept). */
  nonConcept: ReadonlySet<string>;
  /** Whole-label exemptions: lines of non-concept-words-en.txt with a space, as stem keys joined by " ". */
  nonConceptPhrases?: ReadonlySet<string>;
  /** SK-150: same-root-en.txt as an alias map; absent = no merging of endings. */
  sameRoot?: RootAlias;
  /** SK-161: explorer-picture-names-en.txt, phrases as stem keys joined by " " ("sea sponge" -> "sea spong"). Always loaded; NOT applied by itself. */
  explorerPictureNames?: ReadonlySet<string>;
  /** SK-161: explorer-common-words-en.txt as stem keys. Always loaded; analyzeGroup adds it to `common` for Explorer lessons only. */
  explorerCommon?: ReadonlySet<string>;
  /** SK-161: the picture names analyzeLesson leaves out of the count. Set per lesson by analyzeGroup (= explorerPictureNames for an Explorer lesson, absent otherwise). */
  pictureNames?: ReadonlySet<string>;
  /**
   * SK-150: terms a lesson may use without bold and still teach (bold or Từ vựng term elsewhere; the scope is lexicon.ts
   * UnboldScope), as stem keys joined by " " (alias applied). Absent = words used without bold are never candidates.
   */
  known?: ReadonlySet<string>;
  /** SK-150: `known` of one topic when the scope is narrower than the whole repository (lexicon.ts); analyzeGroup asks it per lesson. */
  knownBy?: (group: string, topicSlug: string) => ReadonlySet<string>;
};

/** Lines of same-root-en.txt: every word of a line gets the key of the first word. Only a curated list: a rule on endings would join layer/lay, flower/flow, mother/moth. */
function readSameRoot(file: string): Map<string, string> {
  const alias = new Map<string, string>();
  for (const raw of readFileSync(file, "utf8").split(/\r?\n/)) {
    const line = raw.trim();
    if (line === "" || line.startsWith("#")) continue;
    const [first, ...rest] = line.split(/\s+/).map((word) => stemOf(word));
    for (const key of rest) if (key !== first) alias.set(key, first!);
  }
  return alias;
}

function readList(file: string, alias: RootAlias, phrases?: Set<string>): Set<string> {
  const keys = new Set<string>();
  for (const raw of readFileSync(file, "utf8").split(/\r?\n/)) {
    const line = raw.trim();
    if (line === "" || line.startsWith("#")) continue;
    const parts = phraseKeys(line, alias);
    if (phrases && parts.length > 1) phrases.add(parts.join(" "));
    else for (const key of parts) keys.add(key);
  }
  return keys;
}

/** Lines of explorer-picture-names-en.txt as whole-phrase keys (one-word lines too), same stemming as the other lists. */
function readPhraseList(file: string, alias: RootAlias): Set<string> {
  const phrases = new Set<string>();
  for (const raw of readFileSync(file, "utf8").split(/\r?\n/)) {
    const line = raw.trim();
    if (line === "" || line.startsWith("#")) continue;
    const keys = phraseKeys(line, alias);
    if (keys.length > 0) phrases.add(keys.join(" "));
  }
  return phrases;
}

let cached: WordLists | undefined;
/** The word lists, read once per process. */
export function loadWordLists(): WordLists {
  if (!cached) {
    const nonConceptPhrases = new Set<string>();
    const sameRoot = readSameRoot(SAME_ROOT_WORDS_FILE);
    cached = { common: readList(COMMON_WORDS_FILE, sameRoot), nonConcept: readList(NON_CONCEPT_WORDS_FILE, sameRoot, nonConceptPhrases), nonConceptPhrases, sameRoot, explorerCommon: readList(EXPLORER_COMMON_WORDS_FILE, sameRoot), explorerPictureNames: readPhraseList(EXPLORER_PICTURE_NAMES_FILE, sameRoot) };
  }
  return cached;
}
