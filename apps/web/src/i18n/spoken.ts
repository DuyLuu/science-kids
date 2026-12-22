// Which language of a content string is printed, as `Language.swift` does it.
import type { LanguageMode } from '@science-kids/lesson-engine';
import type { Lang } from './index.ts';

export interface SpokenText { en: string; vi: string }

export interface Shown {
  text: string;
  lang: Lang;
  /** The other language printed under it; `null` when this profile does not see one. */
  second: { text: string; lang: Lang } | null;
}

/** SK-047: a hyphen between two letters never breaks the line ("ô-xi"). Display only. */
export const keepHyphens = (text: string) => text.replace(/(?<=\p{L})-(?=\p{L})/gu, '‑');

const pick = (value: SpokenText, lang: Lang) => ({ text: lang === 'vi' ? keepHyphens(value.vi) : value.en, lang });

/** The language of the lesson screen's own words: VI only for "Tiếng Việt trước". */
export const lessonLang = (mode: LanguageMode): Lang => (mode === 'vi_first' ? 'vi' : 'en');

/**
 * `sentence` (default): the profile's lesson language, the other one only in "Cả hai".
 * `name` (of a thing, a picture, a topic): VI unless English first; EN under it in "Cả hai".
 */
export function spoken(value: SpokenText, mode: LanguageMode, kind: 'sentence' | 'name' = 'sentence'): Shown {
  const main: Lang = kind === 'sentence' ? lessonLang(mode) : mode === 'en_first' ? 'en' : 'vi';
  return { ...pick(value, main), second: mode === 'bilingual' ? pick(value, main === 'en' ? 'vi' : 'en') : null };
}
