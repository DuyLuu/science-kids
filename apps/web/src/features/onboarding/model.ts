// `OnboardingModel.swift` / `ProfileSetupScreen.swift`: what the two screens decide.
import type { AgeGroup, LanguageMode, VoiceMode } from '@science-kids/lesson-engine';
import type { ChildProfile } from '../../progress/types.ts';

export const AVATARS = ['ca', 'ech', 'ga', 'meo', 'chim', 'trau'] as const;
export const GRADES = [1, 2, 3, 4, 5] as const;
export const NAME_LIMIT = 20;
export const MODES = ['bilingual', 'en_first', 'vi_first'] as const satisfies readonly LanguageMode[];

/** Lớp 1 → Explorer, lớp 2–3 → Discoverer, lớp 4–5 → Scientist. */
export const ageGroupOf = (grade: number): AgeGroup => (grade <= 1 ? 'explorer' : grade <= 3 ? 'discoverer' : 'scientist');

/** The voice that goes with a language mode, when the content says nothing else. */
export const matchingVoice = (mode: LanguageMode): VoiceMode => (mode === 'en_first' ? 'en' : mode === 'vi_first' ? 'vi' : 'both');

export type VoiceDefaults = Partial<Record<AgeGroup, Partial<Record<LanguageMode, VoiceMode>>>>;

/** `rules.default_voice_mode` of the group; before a grade is chosen, Discoverer's. */
export function suggestedVoice(mode: LanguageMode, grade: number | null, defaults: VoiceDefaults): VoiceMode {
  const group = grade === null ? 'discoverer' : ageGroupOf(grade);
  return defaults[group]?.[mode]
    ?? (group === 'explorer' || mode !== 'en_first' ? 'both' : 'en');
}

/** Cut at 20 letters as read (a Vietnamese letter with its marks is one). */
export function limitName(name: string): string {
  const letters = [...new Intl.Segmenter('vi').segment(name)];
  return letters.length <= NAME_LIMIT ? name : letters.slice(0, NAME_LIMIT).map((l) => l.segment).join('');
}

export interface Draft {
  languageMode: LanguageMode;
  name: string;
  avatar: string | null;
  grade: number | null;
  /** `null` until the parent picks one; the suggestion shows meanwhile. */
  voice: VoiceMode | null;
}

export const EMPTY_DRAFT: Draft = { languageMode: 'bilingual', name: '', avatar: null, grade: null, voice: null };

/** `null` while something is missing. */
export function profileOf(draft: Draft, defaults: VoiceDefaults, id: string, createdAt: string): ChildProfile | null {
  const name = draft.name.trim();
  if (!name || !draft.avatar || draft.grade === null) return null;
  return {
    id,
    name,
    avatar: draft.avatar,
    grade: draft.grade as ChildProfile['grade'],
    age_group: ageGroupOf(draft.grade),
    language_mode: draft.languageMode,
    voice_mode: draft.voice ?? suggestedVoice(draft.languageMode, draft.grade, defaults),
    created_at: createdAt,
  };
}
