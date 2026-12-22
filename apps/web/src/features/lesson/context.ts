// Pure pieces of the lesson shell.
import type { Spoken } from '@science-kids/content-schema';
import { appLine, type AppLineKey, type SpeechContext, type Step, type VoiceMode } from '@science-kids/lesson-engine';
import type { ContentIndex } from '../../content/types.ts';

/** The app lines of the engine, in its own words, with a clip only when it says those very words. */
export function speechContext(voice: VoiceMode, uiVoice: ContentIndex['ui_voice']): SpeechContext {
  return {
    voice,
    line: (key: AppLineKey): Spoken | null => {
      const clips = uiVoice[key];
      if (!clips) return null;
      const { en, vi } = appLine({ voice }, key);
      return {
        en,
        vi,
        audio: {
          ...(clips.en?.text === en && { en: clips.en.sha }),
          ...(clips.vi?.text === vi && { vi: clips.vi.sha }),
        },
      };
    },
  };
}

/** `&step=learn`, `quiz`, `quiz:2` (the engine's 0-based index). */
export function parseStep(value: string | null): Step | undefined {
  const match = /^(warmup|quiz)(?::(\d+))?$|^(learn|play|experiment|open_response|recap|reward)$/.exec(value ?? '');
  if (!match) return undefined;
  if (match[1]) return { name: match[1] as 'warmup' | 'quiz', index: Number(match[2] ?? 0) };
  return { name: match[3] } as Step;
}

export const stepName = (step: Step) => ('index' in step ? `${step.name}:${step.index}` : step.name);

/** `crypto.randomUUID` needs https or localhost; a phone on the LAN has neither. */
export function uuid(): string {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6]! & 0x0f) | 0x40;
  b[8] = (b[8]! & 0x3f) | 0x80;
  const hex = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
