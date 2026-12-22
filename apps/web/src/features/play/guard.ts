// Two presses close together are one: the second must not answer again, lose a try or go on past
// the next screen (the quiz does the same, features/quiz).
import { useRef, type MouseEvent, type SyntheticEvent } from 'react';
import { SETTLE_MS } from '../quiz/logic.ts';
import { useSettling } from '../quiz/keys.ts';

export { SETTLE_MS };

/** `hold(key)`: the move just made; `held(key)`: the same one again too soon. */
export function createGuard(now: () => number, ms: number = SETTLE_MS) {
  const at = new Map<string, number>();
  return {
    hold: (key: string) => void at.set(key, now()),
    held: (key: string) => now() - (at.get(key) ?? -Infinity) < ms,
  };
}

export function useGuard() {
  const guard = useRef<ReturnType<typeof createGuard>>(undefined);
  return (guard.current ??= createGuard(() => performance.now()));
}

/** A second tap this near the first, this soon, is the same tap: the screen may have moved under it. */
const SPOT = 40;
const ANSWERS = '[data-card], [data-slot], [data-group], [data-testid="arrange-check"]';

/**
 * For the root of a game. In the first moment of a step a press opened, and for a second tap on
 * the spot of the first, nothing is a move. The mascot's line can still be heard.
 */
export function useSettledRoot() {
  const settling = useSettling();
  const last = useRef({ at: -Infinity, x: 0, y: 0 });
  const stop = (event: SyntheticEvent) => {
    event.preventDefault();
    event.stopPropagation();
  };
  return {
    onPointerDownCapture: (event: SyntheticEvent) => {
      if (settling && (event.target as Element).closest(ANSWERS)) stop(event);
    },
    onClickCapture: (event: MouseEvent) => {
      if (!(event.target as Element).closest(ANSWERS)) return;
      if (settling) return stop(event);
      // Enter and Space have no spot; the same card twice is held by its key.
      if (event.detail === 0) return;
      const now = performance.now();
      const { at, x, y } = last.current;
      if (now - at < SETTLE_MS && Math.hypot(event.clientX - x, event.clientY - y) < SPOT) return stop(event);
      last.current = { at: now, x: event.clientX, y: event.clientY };
    },
  };
}
