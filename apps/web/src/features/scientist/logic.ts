// Pure pieces of the three Scientist steps (`ScientistSession.swift`, `Language.swift`).
import type { LanguageMode } from '@science-kids/lesson-engine';
import { keepHyphens, lessonLang, spoken, type SpokenText } from '../../i18n/spoken.ts';

/** The line the child reads: English, except in "Tiếng Việt trước". */
export const line = (value: SpokenText, mode: LanguageMode) => spoken(value, mode).text;

/** The other language, under it while the VI button is on. */
export function otherLine(value: SpokenText, mode: LanguageMode) {
  return lessonLang(mode) === 'en' ? { text: keepHyphens(value.vi), lang: 'vi' as const } : { text: value.en, lang: 'en' as const };
}

export interface Term { term_key: string; start: number; length: number }
export interface Piece { text: string; term?: string }

/**
 * A paragraph cut at its bold words (UTF-16 offsets in the English text). A word outside the text
 * or over the one before it stays plain.
 */
export function pieces(text: string, terms: readonly Term[] = []): Piece[] {
  const out: Piece[] = [];
  let at = 0;
  for (const t of [...terms].sort((a, b) => a.start - b.start)) {
    if (t.start < at || t.length <= 0 || t.start + t.length > text.length) continue;
    if (t.start > at) out.push({ text: text.slice(at, t.start) });
    out.push({ text: text.slice(t.start, t.start + t.length), term: t.term_key });
    at = t.start + t.length;
  }
  if (at < text.length) out.push({ text: text.slice(at) });
  return out;
}
