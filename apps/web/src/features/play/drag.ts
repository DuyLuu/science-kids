'use client';

// Dragging a card with the mouse or a finger (Pointer Events; HTML5 drag does not work on touch),
// and the flight of a card to its place. Where the page scrolls, a finger holds the card before
// it lifts (`PlayDragMode` of the app); where it does not, moving 8 px lifts it at once.
import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent as ReactPointerEvent } from 'react';

const THRESHOLD = 8;
const HOLD_MS = 200;
const HOLD_SLOP = 20;
const BACK_MS = 280;
export const FLY_MS = 340;

/** A copy of `card` over the page, at `box`. */
function copyOf(card: HTMLElement, box: DOMRect): HTMLElement {
  const paper = document.createElement('div');
  paper.setAttribute('aria-hidden', 'true');
  paper.dataset.age = card.closest<HTMLElement>('[data-age]')?.dataset.age ?? '';
  Object.assign(paper.style, {
    position: 'fixed', left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px`,
    pointerEvents: 'none', zIndex: '50',
  });
  const copy = card.cloneNode(true) as HTMLElement;
  copy.removeAttribute('data-testid');
  copy.removeAttribute('data-card');
  copy.removeAttribute('id');
  copy.tabIndex = -1;
  // It must not play its entrance again.
  for (const name of [...copy.classList]) if (name.startsWith('sk-motion')) copy.classList.remove(name);
  Object.assign(copy.style, { position: 'relative', left: '0', top: '0', width: '100%', height: '100%', margin: '0' });
  paper.append(copy);
  document.body.append(paper);
  return paper;
}

/** A card flies from `from` into the middle of `to` and is gone (not under reduced motion). */
export function fly(card: HTMLElement | null, to: Element | null, reducedMotion: boolean) {
  if (reducedMotion || !card || !to) return;
  const box = card.getBoundingClientRect();
  const target = to.getBoundingClientRect();
  if (!box.width || !target.width) return;
  const paper = copyOf(card, box);
  paper.dataset.flying = '';
  const dx = target.left + target.width / 2 - (box.left + box.width / 2);
  const dy = target.top + target.height / 2 - (box.top + box.height / 2);
  const scale = Math.min(1, target.width / box.width, target.height / box.height);
  const rise = Math.min(56, Math.hypot(dx, dy) * 0.22);
  const flight = paper.animate(
    [
      { transform: 'translate(0, 0) scale(1)' },
      { transform: `translate(${dx / 2}px, ${Math.min(0, dy) / 2 + Math.max(0, dy) / 2 - rise}px) scale(${(1 + scale) / 2})`, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 0.4 },
    ],
    { duration: FLY_MS, easing: 'ease-in-out', fill: 'forwards' },
  );
  const gone = () => paper.remove();
  flight.addEventListener('finish', gone);
  flight.addEventListener('cancel', gone);
}

/** Held near the top or bottom of the window, a card takes the page with it. */
const EDGE = 64;
const EDGE_STEP = 9;

/** `el`'s box, stretched over where it lay before a target lifted itself to say "here". */
function reach(el: Element) {
  const box = el.getBoundingClientRect();
  const lift = parseFloat(getComputedStyle(el).translate.split(' ')[1] ?? '') || 0;
  return { left: box.left, right: box.right, top: Math.min(box.top, box.top - lift), bottom: Math.max(box.bottom, box.bottom - lift) };
}

/** Under the pointer is a bar that lies over the page (`data-cover`): nothing below it takes a card. */
const covered = (x: number, y: number) => !!document.elementFromPoint(x, y)?.closest('[data-cover]');

/**
 * The `data-drop` under the pointer. A lifted target leaves its lower edge empty: a card let go
 * there is still on it, else it would come and go with each small move of the finger.
 */
function dropAt(x: number, y: number, last: string | null): string | null {
  const under = document.elementFromPoint(x, y);
  if (under?.closest('[data-cover]')) return null;
  const found = under?.closest<HTMLElement>('[data-drop]')?.dataset.drop;
  if (found !== undefined) return found;
  const near = [...document.querySelectorAll<HTMLElement>('[data-drop]')].filter((el) => {
    // A copy in the air is not a place.
    if (el.closest('[data-dragged], [data-returning], [data-flying]')) return false;
    const box = reach(el);
    return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
  });
  return (near.find((el) => el.dataset.drop === last) ?? near[0])?.dataset.drop ?? null;
}

/** The box that scrolls `card` up and down, if any. */
function scrollerOf(card: HTMLElement): Element | null {
  for (let el = card.parentElement; el; el = el.parentElement) {
    if (/(auto|scroll)/.test(getComputedStyle(el).overflowY) && el.scrollHeight > el.clientHeight + 1) return el;
  }
  return document.scrollingElement;
}

/** Whether a finger on `card` could also be scrolling something. */
function canScroll(card: HTMLElement): boolean {
  for (let el = card.parentElement; el; el = el.parentElement) {
    const style = getComputedStyle(el);
    if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight + 1) return true;
    if (/(auto|scroll)/.test(style.overflowX) && el.scrollWidth > el.clientWidth + 1) return true;
  }
  const page = document.documentElement;
  return page.scrollHeight > page.clientHeight + 1;
}

export interface Drag {
  /** The card in the air. */
  dragging: string | null;
  /** The `data-drop` under it. */
  over: string | null;
  /** On the card's button. */
  bind(key: string): {
    onPointerDown(event: ReactPointerEvent<HTMLElement>): void;
    onClickCapture(event: MouseEvent): void;
    onContextMenu(event: MouseEvent): void;
  };
}

export function useDrag({
  enabled, reducedMotion, onLift, onDrop,
}: {
  enabled: boolean;
  reducedMotion: boolean;
  onLift?(key: string): void;
  /** `target`: the `data-drop` it was let go on, or `null`. `card` is the card's element. */
  onDrop(key: string, target: string | null, card: HTMLElement, ghost: DOMRect): boolean | void;
}): Drag {
  const [dragging, setDragging] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const latest = useRef({ enabled, reducedMotion, onLift, onDrop });
  latest.current = { enabled, reducedMotion, onLift, onDrop };
  /** The click that ends a drag is not a tap. */
  const swallow = useRef(false);
  const end = useRef<() => void>(undefined);
  /** Set while a finger's move must not scroll. */
  const holding = useRef<() => boolean>(undefined);
  useEffect(() => {
    // On the document from the start: a listener added at touch start may be too late to block.
    const still = (event: TouchEvent) => {
      if (holding.current?.() && event.cancelable) event.preventDefault();
    };
    document.addEventListener('touchmove', still, { passive: false });
    return () => {
      document.removeEventListener('touchmove', still);
      end.current?.();
    };
  }, []);

  const bind = useCallback<Drag['bind']>((key) => ({
    onContextMenu: (event) => event.preventDefault(),
    onClickCapture: (event) => {
      if (!swallow.current) return;
      event.preventDefault();
      event.stopPropagation();
    },
    onPointerDown: (event) => {
      if (!latest.current.enabled || !event.isPrimary || event.button !== 0 || end.current) return;
      const card = event.currentTarget;
      const start = { x: event.clientX, y: event.clientY };
      const id = event.pointerId;
      const held = event.pointerType === 'touch' && canScroll(card);
      let paper: HTMLElement | null = null;
      let target: string | null = null;
      let moved = false;
      let box = card.getBoundingClientRect();
      let point = start;
      let frame = 0;
      let scroller: Element | null = null;

      const hit = () => {
        const found = dropAt(point.x, point.y, target);
        if (found !== target) {
          target = found;
          setOver(found);
        }
      };
      // Only towards where the finger went, so that lifting a card at an edge moves nothing.
      const roll = () => {
        frame = requestAnimationFrame(roll);
        if (!moved || !scroller) return;
        const step = point.y < EDGE && point.y < start.y - THRESHOLD ? -EDGE_STEP
          : (point.y > window.innerHeight - EDGE || covered(point.x, point.y)) && point.y > start.y + THRESHOLD ? EDGE_STEP : 0;
        if (!step) return;
        const at = scroller.scrollTop;
        scroller.scrollTop = at + step;
        if (scroller.scrollTop !== at) hit();
      };

      const lift = () => {
        box = card.getBoundingClientRect();
        paper = copyOf(card, box);
        paper.dataset.dragged = '';
        setDragging(key);
        latest.current.onLift?.(key);
        scroller = scrollerOf(card);
        frame = requestAnimationFrame(roll);
      };
      const downAt = event.timeStamp;
      const timer = held ? setTimeout(lift, HOLD_MS) : undefined;

      const move = (e: PointerEvent) => {
        if (e.pointerId !== id) return;
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        const far = Math.hypot(dx, dy);
        if (!paper) {
          // A swipe before the hold is over scrolls the page. The times of the events tell, not
          // the timer: a busy page hands a move over before a timer that is already due.
          if (held && e.timeStamp - downAt < HOLD_MS) {
            if (far > HOLD_SLOP) stop();
            return;
          }
          if (far < THRESHOLD) return;
          clearTimeout(timer);
          lift();
        }
        moved ||= far >= THRESHOLD;
        paper!.style.transform = `translate(${dx}px, ${dy}px)`;
        point = { x: e.clientX, y: e.clientY };
        hit();
      };
      const finish = (drop: boolean) => {
        const ghost = paper;
        stop();
        if (!ghost) return;
        if (!moved) return void ghost.remove();
        swallow.current = true;
        setTimeout(() => (swallow.current = false), 0);
        const at = ghost.firstElementChild!.getBoundingClientRect();
        const taken = drop && latest.current.onDrop(key, target, card, at) !== false && target !== null;
        if (taken || latest.current.reducedMotion) return void ghost.remove();
        const from = ghost.style.transform;
        const back = ghost.animate([{ transform: from }, { transform: 'translate(0, 0)' }], { duration: BACK_MS, easing: 'ease-out' });
        ghost.dataset.returning = '';
        back.addEventListener('finish', () => ghost.remove());
        back.addEventListener('cancel', () => ghost.remove());
      };
      const up = (e: PointerEvent) => e.pointerId === id && finish(true);
      const cancel = (e: PointerEvent) => e.pointerId === id && finish(false);
      const escape = (e: KeyboardEvent) => {
        if (e.key !== 'Escape' || !paper) return;
        e.preventDefault();
        finish(false);
      };
      function stop() {
        clearTimeout(timer);
        cancelAnimationFrame(frame);
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', cancel);
        window.removeEventListener('keydown', escape, true);
        holding.current = undefined;
        paper = null;
        end.current = undefined;
        setDragging(null);
        setOver(null);
      }
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', cancel);
      window.addEventListener('keydown', escape, true);
      // A finger that holds a card must not scroll the page under it.
      holding.current = () => paper !== null || !held || performance.now() - downAt >= HOLD_MS;
      end.current = () => {
        paper?.remove();
        stop();
      };
    },
  }), []);

  return { dragging, over, bind };
}
