// Port of `SortIntoGroups.swift` (vector sort-into-groups).
import type { Rules, SortPlacement } from "../types.ts";

/** The rules part of a `sort_into_groups` block; the content block satisfies it. */
export interface SortBlock {
  groups: readonly { key: string }[];
  items: readonly { key: string; group: string }[];
}

export type SortAction = { pick: string } | { basket: string } | { drag: string; to: string | null };

export type SortError = "unknown_item" | "unknown_group" | "invalid_placed";

export interface SortState {
  /** Cards in baskets, in the order they went in. */
  placed: SortPlacement[];
  /** The card lifted now. */
  held: string | null;
  /** Wrong drops per card, only cards with at least one. */
  wrong_counts: Record<string, number>;
  /** Cards whose right basket (or themselves, one basket at a time) should light. */
  hinted: string[];
  done: boolean;
  /** "start", "pick.<card>", "right.<basket>", "wrong.<card>", "done", … */
  message: string;
  /** One basket at a time only: the open basket. */
  current_group?: string | null;
}

/** `sort_into_groups`: a wrong card never goes in; a card in a basket stays. */
export function sortIntoGroups(
  block: SortBlock,
  placed: readonly SortPlacement[],
  held: string | null,
  actions: readonly SortAction[],
  rules: Pick<Rules, "max_tries" | "play_mode">,
): SortState | { error: SortError } {
  const groupOf = new Map(block.items.map((i) => [i.key, i.group]));
  const groupKeys = new Set(block.groups.map((g) => g.key));

  const itemsIn = placed.map((p) => p.item);
  const groupsIn = placed.map((p) => p.group);
  if (held !== null) itemsIn.push(held);
  for (const action of actions) {
    if ("pick" in action) itemsIn.push(action.pick);
    else if ("basket" in action) groupsIn.push(action.basket);
    else {
      itemsIn.push(action.drag);
      if (action.to !== null) groupsIn.push(action.to);
    }
  }
  if (!itemsIn.every((k) => groupOf.has(k))) return { error: "unknown_item" };
  if (!groupsIn.every((k) => groupKeys.has(k))) return { error: "unknown_group" };
  if (
    new Set(placed.map((p) => p.item)).size !== placed.length ||
    !placed.every((p) => groupOf.get(p.item) === p.group) ||
    (held !== null && placed.some((p) => p.item === held))
  ) {
    return { error: "invalid_placed" };
  }

  const current = placed.map((p) => ({ item: p.item, group: p.group }));
  const wrong = new Map<string, number>();
  const isPlaced = (key: string) => current.some((p) => p.item === key);
  const counts = () => Object.fromEntries(block.items.filter((i) => wrong.has(i.key)).map((i) => [i.key, wrong.get(i.key)!]));
  let message = "start";

  if (rules.play_mode === "one_group_at_a_time") {
    const openGroup = () =>
      block.groups.find((g) => block.items.some((i) => i.group === g.key && !isPlaced(i.key)))?.key ?? null;
    let open = openGroup();
    let groupWrong = 0;
    const put = (card: string) => {
      if (isPlaced(card)) {
        message = `locked.${card}`;
        return;
      }
      if (open === null || groupOf.get(card) !== open) {
        wrong.set(card, (wrong.get(card) ?? 0) + 1);
        groupWrong++;
        message = `wrong.${card}`;
        return;
      }
      const group = open;
      current.push({ item: card, group });
      const next = openGroup();
      if (next !== group) {
        open = next;
        groupWrong = 0;
        message = next === null ? "done" : `group_done.${group}`;
      } else {
        message = `placed.${card}`;
      }
    };
    for (const action of actions) {
      if ("pick" in action) put(action.pick);
      else if ("basket" in action) message = "pick_first";
      else if (isPlaced(action.drag)) message = `locked.${action.drag}`;
      else if (action.to !== null && action.to === open) put(action.drag);
      else message = `shelf.${action.drag}`;
    }
    const done = current.length === block.items.length;
    if (done) message = "done";
    const hinted =
      open !== null && groupWrong >= rules.max_tries
        ? block.items.filter((i) => i.group === open && !isPlaced(i.key)).map((i) => i.key)
        : [];
    return { placed: current, held: null, wrong_counts: counts(), hinted, done, message, current_group: open };
  }

  let hold = held;
  const drop = (group: string) => {
    const card = hold;
    if (card === null) {
      message = "pick_first";
      return;
    }
    hold = null;
    if (groupOf.get(card) === group) {
      current.push({ item: card, group });
      message = `right.${group}`;
    } else {
      wrong.set(card, (wrong.get(card) ?? 0) + 1);
      message = `wrong.${card}`;
    }
  };
  for (const action of actions) {
    if ("pick" in action) {
      if (isPlaced(action.pick)) message = `locked.${action.pick}`;
      else {
        hold = action.pick;
        message = `pick.${action.pick}`;
      }
    } else if ("basket" in action) {
      drop(action.basket);
    } else if (isPlaced(action.drag)) {
      message = `locked.${action.drag}`;
    } else {
      hold = action.drag;
      if (action.to !== null) drop(action.to);
      else {
        hold = null;
        message = `shelf.${action.drag}`;
      }
    }
  }
  const done = current.length === block.items.length;
  if (done) message = "done";
  const hinted = block.items.map((i) => i.key).filter((k) => !isPlaced(k) && (wrong.get(k) ?? 0) >= rules.max_tries);
  return { placed: current, held: hold, wrong_counts: counts(), hinted, done, message };
}
