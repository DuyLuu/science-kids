// Port of `ArrangeBoard.swift` (vector arrange-board, T1–T11).
import type { Rules } from "../types.ts";

/** The rules part of an `arrange_board` (Chơi block or quiz item). */
export interface ArrangeBlock {
  /** `row`, `cycle`, `axis`, `stack`. */
  layout: string;
  slots: readonly { key: string; answer: string }[];
  cards: readonly { key: string }[];
  fixed?: readonly string[];
  arrows?: readonly { from: string; to: string }[];
}

export type ArrangeAction = { card: string; to?: string } | { take: string } | { check: true };

export type ArrangeError = "cycle_needs_fixed" | "unknown_slot" | "unknown_card" | "invalid_placed";

export interface ArrangeState {
  /** `{slot: card}`, fixed places included. */
  placed: Record<string, string>;
  locked: string[];
  wrong_counts: Record<string, number>;
  hinted: string[];
  tries: number;
  done: boolean;
  /** "start", "placed.<card>", "wrong.<card>", "check_partial", "done", "revealed", … */
  message: string;
}

/** The order the places light and are read; `cycle` starts after the first fixed place (T2). */
export function arrangeBoardOrder(block: ArrangeBlock): string[] {
  const keys = block.slots.map((s) => s.key);
  const fixed = block.fixed ?? [];
  const first = keys.findIndex((k) => fixed.includes(k));
  if (block.layout !== "cycle" || first < 0) return keys;
  return [...keys.slice(first + 1), ...keys.slice(0, first + 1)];
}

/** `arrange_board`. `placed`: the places the child had filled (never a fixed one). */
export function arrangeBoard(
  block: ArrangeBlock,
  placed: Readonly<Record<string, string>>,
  actions: readonly ArrangeAction[],
  rules: Pick<Rules, "max_tries" | "arrange_mode">,
): ArrangeState | { error: ArrangeError } {
  const slotKeys = block.slots.map((s) => s.key);
  const answerOf = new Map(block.slots.map((s) => [s.key, s.answer]));
  const cardKeys = new Set(block.cards.map((c) => c.key));
  const fixed = block.fixed ?? [];

  if (block.layout === "cycle" && fixed.length === 0) return { error: "cycle_needs_fixed" };
  const slotsIn = [...Object.keys(placed), ...fixed, ...(block.arrows ?? []).flatMap((a) => [a.from, a.to])];
  const cardsIn = [...Object.values(placed), ...block.slots.map((s) => s.answer)];
  for (const action of actions) {
    if ("card" in action) {
      cardsIn.push(action.card);
      if (action.to !== undefined) slotsIn.push(action.to);
    } else if ("take" in action) slotsIn.push(action.take);
  }
  if (!slotsIn.every((k) => answerOf.has(k))) return { error: "unknown_slot" };
  if (!cardsIn.every((k) => cardKeys.has(k))) return { error: "unknown_card" };
  if (new Set(Object.values(placed)).size !== Object.keys(placed).length || Object.keys(placed).some((k) => fixed.includes(k))) {
    return { error: "invalid_placed" };
  }

  const board = new Map<string, string>();
  for (const key of slotKeys) if (fixed.includes(key)) board.set(key, answerOf.get(key)!);
  for (const [slot, card] of Object.entries(placed)) board.set(slot, card);
  const locked = new Set(fixed);
  const wrong = new Map<string, number>();
  let tries = 0;
  let done = false;
  let message = "start";
  let hinted: string[] = [];
  const slotOf = (card: string) => slotKeys.find((k) => board.get(k) === card);
  const miss = (card: string) => wrong.set(card, (wrong.get(card) ?? 0) + 1);
  const result = (): ArrangeState => ({
    placed: Object.fromEntries(slotKeys.filter((k) => board.has(k)).map((k) => [k, board.get(k)!])),
    locked: slotKeys.filter((k) => locked.has(k)),
    wrong_counts: Object.fromEntries(block.cards.filter((c) => wrong.has(c.key)).map((c) => [c.key, wrong.get(c.key)!])),
    hinted,
    tries,
    done,
    message,
  });

  if (rules.arrange_mode === "one_slot_at_a_time") {
    if (!Object.entries(placed).every(([slot, card]) => answerOf.get(slot) === card)) return { error: "invalid_placed" };
    const sequence = arrangeBoardOrder(block).filter((k) => !fixed.includes(k));
    const filled = sequence.map((k) => board.has(k));
    const hole = filled.indexOf(false);
    if (hole >= 0 && filled.slice(hole).includes(true)) return { error: "invalid_placed" };
    for (const key of Object.keys(placed)) locked.add(key);
    let current = sequence.find((k) => !board.has(k));
    let slotWrong = 0;
    for (const action of actions) {
      if (done) continue;
      if ("check" in action) {
        message = "no_check";
        continue;
      }
      if ("take" in action) {
        message = "no_take";
        continue;
      }
      if (action.to !== undefined && action.to !== current) {
        message = fixed.includes(action.to) ? `fixed.${action.to}` : `closed.${action.to}`;
        continue;
      }
      const card = action.card;
      const at = slotOf(card);
      if (at !== undefined) {
        message = fixed.includes(at) ? `fixed.${at}` : `closed.${at}`;
        continue;
      }
      if (current !== undefined && answerOf.get(current) === card) {
        board.set(current, card);
        locked.add(current);
        slotWrong = 0;
        current = sequence.find((k) => !board.has(k));
        if (current === undefined) {
          done = true;
          message = "done";
        } else {
          message = `placed.${card}`;
        }
      } else {
        miss(card);
        slotWrong++;
        message = `wrong.${card}`;
      }
    }
    if (current === undefined) {
      done = true;
      message = "done";
    } else if (slotWrong >= rules.max_tries) {
      hinted = [answerOf.get(current)!];
    }
    return result();
  }

  for (const action of actions) {
    if (done) continue;
    if ("check" in action) {
      const open = slotKeys.filter((k) => !locked.has(k));
      if (open.some((k) => !board.has(k))) {
        message = "fill_all";
        continue;
      }
      tries++;
      for (const key of open) {
        const card = board.get(key)!;
        if (card === answerOf.get(key)) locked.add(key);
        else {
          board.delete(key);
          miss(card);
        }
      }
      if (locked.size === slotKeys.length) {
        done = true;
        message = "done";
      } else if (tries >= rules.max_tries) {
        done = true;
        message = "revealed";
      } else {
        message = "check_partial";
      }
    } else if ("take" in action) {
      const key = action.take;
      const card = board.get(key);
      if (fixed.includes(key)) message = `fixed.${key}`;
      else if (locked.has(key)) message = `closed.${key}`;
      else if (card !== undefined) {
        message = `took.${card}`;
        board.delete(key);
      } else message = `empty.${key}`;
    } else if (action.to === undefined) {
      message = "pick_slot";
    } else {
      const { card, to } = action;
      if (fixed.includes(to)) message = `fixed.${to}`;
      else if (locked.has(to)) message = `closed.${to}`;
      else {
        const from = slotOf(card);
        if (from !== undefined && fixed.includes(from)) {
          message = `fixed.${from}`;
          continue;
        }
        if (from !== undefined && locked.has(from)) {
          message = `closed.${from}`;
          continue;
        }
        if (from !== undefined) board.delete(from);
        board.set(to, card);
        message = `placed.${card}`;
      }
    }
  }
  return result();
}
