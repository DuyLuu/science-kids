// SK-215: the line under a language row, as `SettingsScreen.detailKey` on iOS. Words and voice are
// picked apart when the profile is made, so the row in use can have another voice than its own: its
// line then says what the child hears, and what a tap changes. A row not in use says what it gives.
import type { LanguageMode, VoiceMode } from '@science-kids/lesson-engine';
import { matchingVoice } from '../onboarding/model.ts';

const DETAIL = {
  en_first: { en: 'settings.language.en_detail', vi: 'settings.language.en_detail.voice_vi', both: 'settings.language.en_detail.voice_both' },
  vi_first: { en: 'settings.language.vi_detail.voice_en', vi: 'settings.language.vi_detail', both: 'settings.language.vi_detail.voice_both' },
  bilingual: { en: 'settings.language.both_detail.voice_en', vi: 'settings.language.both_detail.voice_vi', both: 'settings.language.both_detail' },
} as const satisfies Record<LanguageMode, Record<VoiceMode, string>>;

export const languageDetail = (mode: LanguageMode, selected: boolean, voice: VoiceMode) =>
  DETAIL[mode][selected ? voice : matchingVoice(mode)];
