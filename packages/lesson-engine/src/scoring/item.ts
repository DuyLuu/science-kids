// Port of `ItemScoring.swift` and `LessonScoring.swift` (vectors item-scoring, lesson-score,
// arrange-board-scoring).
import type { Rules, Try } from "../types.ts";
import { arrangeBoard, type ArrangeAction, type ArrangeBlock, type ArrangeError } from "./arrange.ts";

/**
 * The answer part of a question. A content `QuizItem` satisfies it, and so does the vector's
 * `input.item`. A format this build does not know is accepted and scored as `invalid_answer`.
 */
export interface ScoringItem {
  format: string;
  options?: readonly { key: string; correct: boolean }[];
  answer?: unknown;
  bank?: readonly { key: string }[];
  answers?: readonly string[];
  items?: readonly { key: string }[];
  slots?: readonly { key: string; answer: string }[];
}

export type ScoringError = "too_many_tries" | "try_after_correct" | "no_tries" | "invalid_answer" | "invalid_results";

export interface ItemScore {
  points: number;
  try_results: boolean[];
  final_correct: boolean;
  tries_used: number;
}

const sameList = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((x, i) => x === b[i]);
const sameSet = (a: ReadonlySet<string>, b: ReadonlySet<string>) => a.size === b.size && [...a].every((x) => b.has(x));
const isStrings = (value: unknown): value is string[] => Array.isArray(value) && value.every((x) => typeof x === "string");

/** Whether one try matches the item completely; `null` when the try does not fit the item. */
function isRight(item: ScoringItem, attempt: Try): boolean | null {
  const t = (attempt ?? {}) as { selected?: unknown; value?: unknown; filled?: unknown; order?: unknown; board?: unknown };
  switch (item.format) {
    case "single_choice":
    case "picture_bar_chart": {
      if (typeof t.selected !== "string") return null;
      const option = item.options?.find((o) => o.key === t.selected);
      return option ? option.correct : null;
    }
    case "multi_choice": {
      if (!isStrings(t.selected) || !item.options) return null;
      const picked = new Set(t.selected);
      const known = new Set(item.options.map((o) => o.key));
      if (picked.size !== t.selected.length || !t.selected.every((k) => known.has(k))) return null;
      return sameSet(picked, new Set(item.options.filter((o) => o.correct).map((o) => o.key)));
    }
    case "true_false":
      return typeof t.value === "boolean" && typeof item.answer === "boolean" ? t.value === item.answer : null;
    case "fill_blank_bank": {
      if (!isStrings(t.filled) || !item.bank || !item.answers) return null;
      const known = new Set(item.bank.map((w) => w.key));
      if (t.filled.length !== item.answers.length || !t.filled.every((k) => known.has(k))) return null;
      return sameList(t.filled, item.answers);
    }
    case "order_sequence": {
      if (!isStrings(t.order) || !item.items || !isStrings(item.answer)) return null;
      const keys = new Set(item.items.map((i) => i.key));
      if (t.order.length !== item.items.length || new Set(t.order).size !== t.order.length) return null;
      if (!sameSet(new Set(t.order), keys)) return null;
      return sameList(t.order, item.answer);
    }
    case "arrange_board": {
      // SK-080, two tiers: the board decides, `{value}` carries its verdict (the vectors); the
      // session stores the board itself, `{board}`.
      if (typeof t.value === "boolean") return t.value;
      if (typeof t.board !== "object" || t.board === null || !item.slots) return null;
      const board = t.board as Record<string, unknown>;
      const answer = new Map(item.slots.map((s) => [s.key, s.answer]));
      const cards = new Set(answer.values());
      const placed = Object.entries(board);
      if (!placed.every(([slot, card]) => answer.has(slot) && typeof card === "string" && cards.has(card))) return null;
      return placed.length === answer.size && placed.every(([slot, card]) => answer.get(slot) === card);
    }
    default:
      return null;
  }
}

/** `score_item`: 1 point only when try 1 is right (or partial order, D2). */
export function scoreItem(item: ScoringItem, tries: readonly Try[], rules: Pick<Rules, "max_tries" | "partial_order_min">): ItemScore | { error: ScoringError } {
  if (tries.length === 0) return { error: "no_tries" };
  if (tries.length > rules.max_tries) return { error: "too_many_tries" };
  const results: boolean[] = [];
  for (const attempt of tries) {
    const right = isRight(item, attempt);
    if (right === null) return { error: "invalid_answer" };
    results.push(right);
  }
  if (results.slice(0, -1).includes(true)) return { error: "try_after_correct" };

  let points = results[0] ? 1 : 0;
  const minimum = rules.partial_order_min;
  const first = tries[0] as { order?: string[] };
  if (points === 0 && minimum != null && item.format === "order_sequence" && first.order && isStrings(item.answer)) {
    const answer = item.answer;
    if (first.order.filter((key, i) => key === answer[i]).length >= minimum) points = 1;
  }
  return { points, try_results: results, final_correct: results[results.length - 1]!, tries_used: tries.length };
}

export interface ItemResult {
  item_id: string;
  points: number;
  final_correct: boolean;
}

export interface LessonScore {
  correct: number;
  max: number;
  completed: boolean;
}

/** Number of quiz questions of a lesson: fixed by schema v1. */
export const QUIZ_LENGTH = 6;

/** `score_lesson`: Khởi động never counts. */
export function scoreLesson(quizResults: readonly ItemResult[], _warmupResults: readonly ItemResult[] = []): LessonScore | { error: ScoringError } {
  if (
    quizResults.length > QUIZ_LENGTH ||
    new Set(quizResults.map((r) => r.item_id)).size !== quizResults.length ||
    !quizResults.every((r) => r.points === 0 || r.points === 1)
  ) {
    return { error: "invalid_results" };
  }
  return {
    correct: quizResults.reduce((sum, r) => sum + r.points, 0),
    max: QUIZ_LENGTH,
    completed: quizResults.length === QUIZ_LENGTH,
  };
}

export interface ArrangeItemScore extends ItemScore {
  board_message: string;
  board_tries: number;
}

/** `score_arrange_item`: the board (engine) then `score_item`, one try per counted check. */
export function scoreArrangeItem(
  block: ArrangeBlock,
  actions: readonly ArrangeAction[],
  rules: Rules,
): ArrangeItemScore | { error: ArrangeError | ScoringError | "board_not_done" } {
  const board = arrangeBoard(block, {}, actions, rules);
  if ("error" in board) return board;
  if (!board.done) return { error: "board_not_done" };
  const tries: Try[] = [];
  for (let i = 0; i < board.tries; i++) tries.push({ value: i === board.tries - 1 && board.message === "done" });
  const score = scoreItem({ format: "arrange_board" }, tries, rules);
  if ("error" in score) return score;
  return { board_message: board.message, board_tries: board.tries, ...score };
}
