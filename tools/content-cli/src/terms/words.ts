// SK-128: word handling of the K14 report (docs/learning-philosophy.md section 6, "Luật đếm 1.1").
// Pure apart from loadWordLists (reads the two files under data/ once).
import { readFileSync } from "node:fs";
import path from "node:path";
import { CLI_ROOT } from "../paths.ts";
import { keyPointStem } from "../validate/key-points.ts";

export const COMMON_WORDS_FILE = path.join(CLI_ROOT, "data", "common-words-en.txt");
export const NON_CONCEPT_WORDS_FILE = path.join(CLI_ROOT, "data", "non-concept-words-en.txt");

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

/** Stem key of a token: "Star's" -> stem("star"). */
export function stemOf(word: string): string {
  return stem(word.split(/['’]/)[0]!.normalize("NFC"));
}

/** Stem keys of a phrase ("red giants" -> ["red", "giant"]). */
export function phraseKeys(text: string): string[] {
  return tokenize(text).map((token) => stemOf(token.word));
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
};

function readList(file: string, phrases?: Set<string>): Set<string> {
  const keys = new Set<string>();
  for (const raw of readFileSync(file, "utf8").split(/\r?\n/)) {
    const line = raw.trim();
    if (line === "" || line.startsWith("#")) continue;
    const parts = phraseKeys(line);
    if (phrases && parts.length > 1) phrases.add(parts.join(" "));
    else for (const key of parts) keys.add(key);
  }
  return keys;
}

let cached: WordLists | undefined;
/** The two word lists, read once per process. */
export function loadWordLists(): WordLists {
  if (!cached) {
    const nonConceptPhrases = new Set<string>();
    cached = { common: readList(COMMON_WORDS_FILE), nonConcept: readList(NON_CONCEPT_WORDS_FILE, nonConceptPhrases), nonConceptPhrases };
  }
  return cached;
}
