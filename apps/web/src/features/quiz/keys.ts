// The keyboard on a question (web-layout-spec 5): number keys and arrows move among the answers,
// Enter does what a tap does. Every answer button carries `data-choice`.
import { useEffect, useState, type RefObject, type SyntheticEvent } from 'react';
import { SETTLE_MS } from './logic.ts';

let lastInput: 'key' | 'pointer' = 'pointer';
let pressedAt = -Infinity;
if (typeof window !== 'undefined') {
  const pressed = (input: typeof lastInput) => () => {
    lastInput = input;
    pressedAt = performance.now();
  };
  window.addEventListener('keydown', pressed('key'), true);
  window.addEventListener('pointerdown', pressed('pointer'), true);
}
export const usedKeyboard = () => lastInput === 'key';

export const choicesIn = (root: ParentNode | null): HTMLElement[] =>
  [...(root?.querySelectorAll<HTMLElement>('[data-choice]:not([aria-disabled="true"])') ?? [])];

/** Number keys 1–9 and, with the focus nowhere or on a choice, the arrows. */
export function useChoiceKeys(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const pressed = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement;
      if (target.closest('input, select, textarea, dialog')) return;
      // A number key goes to the card that prints it.
      if (/^[1-9]$/.test(event.key)) {
        const card = root.current?.querySelector<HTMLElement>(`[data-choice][data-number="${event.key}"]`);
        if (!card || card.getAttribute('aria-disabled') === 'true') return;
        event.preventDefault();
        card.focus();
        // A checkbox is chosen by its number; a single answer waits for Enter.
        if (card.getAttribute('role') === 'checkbox') card.click();
        return;
      }
      const step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0;
      if (!step) return;
      const onChoice = target.hasAttribute('data-choice');
      if (!onChoice && target !== document.body && !target.hasAttribute('data-keys-back')) return;
      const open = choicesIn(root.current);
      if (!open.length) return;
      event.preventDefault();
      const at = open.indexOf(target);
      open[at < 0 ? 0 : (at + step + open.length) % open.length]!.focus();
    };
    window.addEventListener('keydown', pressed);
    return () => window.removeEventListener('keydown', pressed);
  }, [root]);
}

/** One tab stop per group: the choice last focused, else the first one still open. */
export function useRoving(open: readonly string[]) {
  const [last, setLast] = useState<string>();
  const current = last !== undefined && open.includes(last) ? last : open[0];
  return (key: string) => ({ tabIndex: key === current ? 0 : -1, onFocus: () => setLast(key) });
}

/**
 * A step this feature draws is left by keyboard: the focus goes on to the next one's way forward,
 * not to the page. A question that follows takes it to its answers first.
 */
export function useCarryFocus() {
  useEffect(() => carryFocus, []);
}

/** The same, for a step or a page that just took the place of another. */
export function carryFocus() {
  if (!usedKeyboard()) return;
  setTimeout(() => {
    if (document.activeElement !== document.body) return;
    const step = document.querySelector('[data-testid="lesson-step"]');
    // A guess comes before the way on, which waits for it.
    (step?.querySelector<HTMLElement>('[data-page="scene"] [data-option]') ?? step?.querySelector<HTMLElement>('[data-testid="lesson-next"]')
      ?? step?.querySelector<HTMLElement>('button, a[href]'))?.focus({ preventScroll: true });
  }, 0);
}

/**
 * `true` for the first moment of a step that a press opened (the way-on button of the step before),
 * so that the second tap or Enter of a double one is not taken as an answer.
 */
export function useSettling(): boolean {
  const [settling, setSettling] = useState(() => typeof window !== 'undefined' && performance.now() - pressedAt < 1000);
  useEffect(() => {
    if (!settling) return;
    const timer = setTimeout(() => setSettling(false), SETTLE_MS);
    return () => clearTimeout(timer);
  }, [settling]);
  return settling;
}

/** What answers or sends: cards, bars and their names, the check button, the board. */
const ANSWERS = '[data-choice], figure button, [data-testid="question-check"], [data-testid="arrange"] button';

/** Capture handlers for the answers while the step settles. Listening is elsewhere and goes on. */
export function swallowAnswers(settling: boolean) {
  if (!settling) return undefined;
  const stop = (event: SyntheticEvent) => {
    if (!(event.target as Element).closest(ANSWERS)) return;
    const key = (event.nativeEvent as KeyboardEvent).key;
    if (event.type === 'keydown' && key !== 'Enter' && key !== ' ') return;
    event.preventDefault();
    event.stopPropagation();
  };
  return { onClickCapture: stop, onPointerDownCapture: stop, onKeyDownCapture: stop, onDragStartCapture: stop };
}
