// The voice of the app. CONTRACT (locked after SK-200): SK-204 writes the real `Speech` in
// audio/index.ts, the lesson steps only use this interface.
import type { Clip, LanguageMode, SpeechEnd, Utterance } from '@science-kids/lesson-engine';
import type { ClipSource } from '../content/assets.ts';

export type { Clip, ClipSource, SpeechEnd, Utterance };

export interface SpeechSettings {
  /** `bilingual` ("Cả hai"): `play`/`autoplay` sound the first voice only (engine `firstVoice`). */
  languageMode: LanguageMode;
  /** The "Tự đọc" switch: off, `autoplay` only stops the voice. */
  autoRead: boolean;
}

/** One voice at a time: whatever starts replaces what was playing. */
export interface Speech {
  /** `true` once `unlock()` ran inside a gesture: sound can play. */
  readonly unlocked: boolean;
  readonly autoRead: boolean;
  /** Id of the utterance sounding now, for `resumeGate`. */
  readonly speaking: string | null;
  /** Call inside a click or key handler. */
  unlock(): void;
  configure(settings: SpeechSettings): void;
  /** Where each clip hash is; call when a lesson is loaded (adds to what is known). */
  addSources(sources: Record<string, ClipSource>): void;
  /** A listen button. */
  play(utterance: Utterance): void;
  /** The small VI button of "Cả hai" (engine `secondVoice`, id `<id>.second`). */
  playSecond(utterance: Utterance): void;
  /** By itself, on opening a step; `null` stops the voice. Silent while locked or "Tự đọc" off. */
  autoplay(utterance: Utterance | null): void;
  stop(): void;
  preload(clips: readonly Clip[]): void;
  /** Called after `speaking` or `unlocked` changed (lit speaker, the mascot talking). */
  subscribe(listener: () => void): () => void;
  /** Every end of a play, finished or interrupted (feed `handleSpeechEnd`). Returns the unsubscribe. */
  onEnd(listener: (end: SpeechEnd) => void): () => void;
}
