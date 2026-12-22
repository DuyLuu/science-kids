// `LessonRules.swift`: the per-format tries and the missing-key defaults.
import type { Presentation, Rules } from "./types.ts";

/** Used when the rules have no `max_tries_by_format` (Duy 14/11). */
const DEFAULT_MAX_TRIES_BY_FORMAT: Readonly<Record<string, number>> = { true_false: 1 };

/** The rules of one question or game: `max_tries` of its format when the rules give one. */
export function rulesForFormat(rules: Rules, format: string): Rules {
  const tries = (rules.max_tries_by_format ?? DEFAULT_MAX_TRIES_BY_FORMAT)[format];
  return tries !== undefined && tries >= 1 ? { ...rules, max_tries: tries } : rules;
}

/** The board rules: a manifest without `arrange_mode` gives Explorer one place at a time. */
export function arrangeRulesFor(rules: Rules, presentation: Presentation): Rules {
  const own = rulesForFormat(rules, "arrange_board");
  if (own.arrange_mode !== undefined) return own;
  return { ...own, arrange_mode: presentation === "explorer" ? "one_slot_at_a_time" : "check_all" };
}
