'use client';

// CONTRACT (locked after SK-200): how every step renderer reads its opening (see registry.ts).
import type { Utterance } from '@science-kids/lesson-engine';
import { useEffect } from 'react';
import type { LessonContext } from './registry.ts';

/**
 * Plays `utterance` by itself once for every new `pageKey` (a step, a page, a card):
 * `autoplay`, so it is silent while the page is locked or "Tự đọc" is off.
 *
 * - `null`: nothing to read here; the voice of the page before stops.
 * - `undefined`: not known yet (waiting for the store); nothing happens until it is.
 *
 * A new `utterance` with the same `pageKey` (the state changed) does not play again.
 */
export function useOpeningSpeech(ctx: LessonContext, utterance: Utterance | null | undefined, pageKey: string): void {
  const { speech } = ctx;
  const ready = utterance !== undefined;
  useEffect(() => {
    if (!ready) return;
    // Deferred: React's StrictMode runs the effect twice and only the last one plays; the
    // renderer's own effects (the listen gate, `onEnd`) are also in place by then.
    const timer = setTimeout(() => speech.autoplay(utterance), 0);
    return () => clearTimeout(timer);
    // `utterance` is remade on every render; `pageKey` says when to read.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speech, pageKey, ready]);
}
