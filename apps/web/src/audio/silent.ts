// The stand-in until SK-204: no sound; a play "finishes" at once, so nothing waits for it.
import { firstVoice, secondVoice, type LanguageMode } from '@science-kids/lesson-engine';
import type { Speech, SpeechEnd, Utterance } from './types.ts';

export function createSilentSpeech(): Speech {
  const ends = new Set<(end: SpeechEnd) => void>();
  const changes = new Set<() => void>();
  let unlocked = false;
  let autoRead = true;
  let speaking: string | null = null;
  let playing = 0;
  let language: LanguageMode = 'bilingual';

  const changed = () => changes.forEach((l) => l());
  const end = (event: SpeechEnd) => ends.forEach((l) => l(event));
  const start = (utterance: Utterance | null) => {
    const last = speaking;
    const turn = ++playing;
    speaking = utterance?.id ?? null;
    if (last !== null) end({ id: last, outcome: 'interrupted', next: speaking });
    if (last !== speaking) changed();
    if (!utterance) return;
    queueMicrotask(() => {
      if (turn !== playing) return;
      speaking = null;
      changed();
      end({ id: utterance.id, outcome: 'finished' });
    });
  };
  const listen = <T>(set: Set<T>, listener: T) => {
    set.add(listener);
    return () => void set.delete(listener);
  };
  return {
    get unlocked() { return unlocked; },
    get autoRead() { return autoRead; },
    get speaking() { return speaking; },
    unlock: () => {
      if (unlocked) return;
      unlocked = true;
      changed();
    },
    configure: (settings) => { ({ autoRead, languageMode: language } = settings); },
    addSources: () => {},
    play: (u) => start(firstVoice(u, language)),
    playSecond: (u) => start(secondVoice(u, language)),
    autoplay: (u) => start(u && unlocked && autoRead ? firstVoice(u, language) : null),
    stop: () => start(null),
    preload: () => {},
    onEnd: (listener) => listen(ends, listener),
    subscribe: (listener) => listen(changes, listener),
  };
}
