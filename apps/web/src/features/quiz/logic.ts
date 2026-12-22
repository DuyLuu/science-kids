// Pure pieces of the question screens (no DOM, no React): what a card looks like, the Explorer
// hint ladder (`ExplorerHint.swift`), the order board (`ExplorerOrderBoard`). Scoring, tries and
// what is said come from `lesson-engine`; nothing here decides a point.
import type { QuestionStatus, Try } from '@science-kids/lesson-engine';

/** `ExplorerCardLook`. */
export type CardLook = 'idle' | 'naming' | 'right' | 'tried' | 'answer';
export type HintLevel = 'off' | 'soft' | 'strong';

/** Seconds (ms) without a touch, the mascot silent, before the idle hint. */
export const IDLE_HINT_MS = 8000;
/** The soft bounce waits for the words after a wrong try, at least this long… */
export const SOFT_FALLBACK_MS = 1600;
/** …and at most this long, so a clip that never ends cannot hold the hint back. */
export const SOFT_MAX_WAIT_MS = 20_000;
/** A step that a press opened takes no answer for this long: the second tap of a double one. */
export const SETTLE_MS = 400;
/** After a wrong try the check button, on a changed choice, waits this long. */
export const RECHECK_MS = 800;

export const sameSet = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((k) => b.includes(k));

/** The answers scroll once the slip or the sheet is on screen. */
export const SCROLL_AFTER_MS = 450;
/** "Reading the name" beat after a tap, before the result shows. */
export const NAME_BEAT_MS = 900;

/** The keys of the tries, in order: the picked key, "true"/"false", or the keys joined. */
export function triedKeys(tries: readonly Try[]): string[] {
  return tries.map((t) => {
    if ('selected' in t) return typeof t.selected === 'string' ? t.selected : t.selected.join(',');
    if ('value' in t) return String(t.value);
    if ('filled' in t) return t.filled.join(',');
    if ('order' in t) return t.order.join(',');
    return Object.values(t.board).join(',');
  });
}

/**
 * The look of card `key`. While a card is named the result is not shown yet: the try is already
 * scored, but the cards keep the look they had before it.
 */
export function cardLook(
  key: string, tried: readonly string[], isCorrect: boolean, status: QuestionStatus, naming: string | null,
): CardLook {
  if (naming !== null) {
    if (key === naming) return 'naming';
    return tried.slice(0, -1).includes(key) ? 'tried' : 'idle';
  }
  if (status.kind === 'open') return 'idle';
  if (status.kind === 'retry') return tried.includes(key) ? 'tried' : 'idle';
  if (status.correct && isCorrect && tried[tried.length - 1] === key) return 'right';
  if (!status.correct && isCorrect) return 'answer';
  return tried.includes(key) ? 'tried' : 'idle';
}

/** How loud the hint on the right answer is. `softAfterTries`: set once the words after a wrong try ended. */
export function hintLevel(status: QuestionStatus, tries: number, naming: boolean, softAfterTries: number | null): HintLevel {
  if (naming) return 'off';
  if (status.kind === 'retry') return softAfterTries === tries ? 'soft' : 'off';
  if (status.kind === 'done') return status.correct ? 'off' : 'strong';
  return 'off';
}

/** What a tap on an Explorer card does. */
export type TapKind = 'answer' | 'goOn' | 'nameOnly' | 'none';

export function explorerTap(isCorrect: boolean, alreadyTried: boolean, status: QuestionStatus): TapKind {
  if (status.kind !== 'done') return alreadyTried ? 'none' : 'answer';
  if (status.correct) return 'none';
  return isCorrect ? 'goOn' : 'nameOnly';
}

// Multi choice.

/** Wrong cards some try picked: they stay sunken. */
export function wrongPicked(tries: readonly Try[], right: ReadonlySet<string>): Set<string> {
  const out = new Set<string>();
  for (const t of tries) if ('selected' in t && Array.isArray(t.selected)) for (const k of t.selected) if (!right.has(k)) out.add(k);
  return out;
}

export function multiLook(
  key: string, isCorrect: boolean, chosen: readonly string[], wrong: ReadonlySet<string>, status: QuestionStatus,
): CardLook {
  if (status.kind === 'done') {
    if (isCorrect) return status.correct ? 'right' : 'answer';
    return wrong.has(key) ? 'tried' : 'idle';
  }
  if (wrong.has(key)) return 'tried';
  return chosen.includes(key) ? 'naming' : 'idle';
}

// Fill in the blanks.

/** Words some try put in a wrong blank. */
export function wrongBankKeys(tries: readonly Try[], answers: readonly string[]): Set<string> {
  const out = new Set<string>();
  for (const t of tries) if ('filled' in t) t.filled.forEach((key, i) => answers[i] !== key && out.add(key));
  return out;
}

export function bankLook(
  key: string, placed: readonly string[], lastFilled: readonly string[], wrong: ReadonlySet<string>,
  answers: readonly string[], status: QuestionStatus, naming: boolean,
): CardLook {
  if (naming) return lastFilled.includes(key) ? 'naming' : wrong.has(key) ? 'tried' : 'idle';
  if (status.kind === 'open') return placed.includes(key) ? 'naming' : 'idle';
  if (status.kind === 'retry') return wrong.has(key) ? 'tried' : placed.includes(key) ? 'naming' : 'idle';
  if (answers.includes(key)) return status.correct ? 'right' : 'answer';
  return wrong.has(key) ? 'tried' : 'idle';
}

/** The words in the blanks: the draft while editing, the try while named, the right words once done. */
export function blankKeys(
  placed: readonly string[], lastFilled: readonly string[], answers: readonly string[], status: QuestionStatus, naming: boolean,
): readonly string[] {
  if (naming) return lastFilled;
  if (status.kind !== 'done') return placed;
  return status.correct ? lastFilled : answers;
}

// Order.

export type Slots = readonly (string | null)[];

/** `key` put at `index`: out of its old place, the card there back to the pool. `null`: not allowed. */
export function placing(key: string, index: number, slots: Slots, locked: ReadonlySet<number>): (string | null)[] | null {
  if (index < 0 || index >= slots.length || locked.has(index)) return null;
  const from = slots.indexOf(key);
  if (from >= 0 && locked.has(from)) return null;
  const next = slots.map((s) => (s === key ? null : s));
  next[index] = key;
  return next;
}

/** After a wrong try with a try left, the places that had the right card stay. */
export function lockedPlaces(answer: readonly string[], status: QuestionStatus): Set<number> {
  const out = new Set<number>();
  if (status.kind !== 'retry' || !('order' in status.last)) return out;
  status.last.order.forEach((k, i) => answer[i] === k && out.add(i));
  return out;
}

export const draftSlots = (answer: readonly string[], locked: ReadonlySet<number>): (string | null)[] =>
  answer.map((k, i) => (locked.has(i) ? k : null));

/** What the places show. */
export function shownSlots(draft: Slots, answer: readonly string[], status: QuestionStatus, naming: boolean): Slots {
  const last = status.kind !== 'open' && 'order' in status.last ? status.last.order : null;
  if (naming && last) return last;
  if (status.kind !== 'done') return draft;
  return status.correct && last ? last : answer;
}

/** Bậc 1: the card that belongs in the first empty place. */
export function hintedCard(answer: readonly string[], slots: Slots): string | null {
  const free = slots.indexOf(null);
  return free < 0 ? null : (answer[free] ?? null);
}

/** Bậc 2: the first place the last try had wrong. */
export function firstWrongPlace(answer: readonly string[], status: QuestionStatus): number | null {
  if (status.kind === 'open' || !('order' in status.last)) return answer.length ? 0 : null;
  const last = status.last.order;
  const at = answer.findIndex((k, i) => last[i] !== k);
  return at < 0 ? null : at;
}

/** Bars are blocks to count when every value is a whole number from 0 to 10. */
export const usesBlocks = (values: readonly number[]) =>
  values.length > 0 && values.every((v) => v >= 0 && v <= 10 && Number.isInteger(v));
