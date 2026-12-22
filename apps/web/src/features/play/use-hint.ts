'use client';

// The hint of the baskets: said the first time a child meets them (`playHintSeen`), shown until
// the first touch.
import { autoplayUtterance, sortHintOpeningUtterance, type SortHintLine, type Utterance } from '@science-kids/lesson-engine';
import { useCallback, useEffect, useState } from 'react';
import { useProgressStore } from '../../services.tsx';
import type { LessonContext } from '../lesson/registry.ts';
import { useOpeningSpeech } from '../lesson/use-opening-speech.ts';

export function useSortHint(ctx: LessonContext) {
  const store = useProgressStore();
  const [hint, setHint] = useState<SortHintLine | null>(null);
  const [first, setFirst] = useState<boolean>();
  const child = ctx.session.progress.child_id;
  const done = ctx.session.sort?.board.done === true;

  useEffect(() => {
    let live = true;
    store
      .playHintSeen(child, 'sort_into_groups')
      .then((seen) => {
        if (!live) return;
        setFirst(!seen && !done);
        if (seen || done) return;
        setHint('first');
        return store.markPlayHintSeen(child, 'sort_into_groups');
      })
      .catch(() => live && setFirst(false));
    return () => {
      live = false;
    };
    // Once per entry.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store, child]);

  let opening: Utterance | null | undefined;
  if (first !== undefined) {
    opening = (first && sortHintOpeningUtterance(ctx.session, ctx.speechContext))
      || autoplayUtterance(ctx.session, ctx.speechContext);
  }
  useOpeningSpeech(ctx, opening, 'play');
  const dismiss = useCallback(() => setHint(null), []);
  return { hint, setHint, dismiss };
}
