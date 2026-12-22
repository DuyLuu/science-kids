// Where the keyboard goes after a move. A click with `detail` 0 came from Enter or Space.
import { useLayoutEffect, useRef, type MouseEvent, type RefObject } from 'react';

export const byKeyboard = (event: MouseEvent) => event.detail === 0;

/**
 * Asks for a focus after the next render: the first of the selectors that is there. `shown` is
 * false after a press with a pointer: the place is kept, without a ring and without scrolling.
 */
export function useLaterFocus(root: RefObject<HTMLElement | null>) {
  const wanted = useRef<{ shown: boolean; selectors: string[] }>(undefined);
  useLayoutEffect(() => {
    if (!wanted.current) return;
    const { shown, selectors } = wanted.current;
    for (const selector of selectors) {
      const found = root.current?.querySelector<HTMLElement>(selector);
      if (!found) continue;
      wanted.current = undefined;
      found.focus(shown ? undefined : ({ preventScroll: true, focusVisible: false } as FocusOptions));
      return;
    }
  });
  return (shown: boolean, ...selectors: string[]) => {
    wanted.current = { shown, selectors };
  };
}

/** The keys after `key` in `order`, going round, without `key`. */
export const after = <T,>(order: readonly T[], key: T): T[] => {
  const at = order.indexOf(key);
  return [...order.slice(at + 1), ...order.slice(0, Math.max(at, 0))];
};
