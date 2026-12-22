// Port of `Stars.swift`, `Streak.swift`, `XP.swift` (vectors stars, streak, lesson-xp).
import type { Rules } from "../types.ts";
import { dayNumber, fromDayNumber, isoWeekday } from "./date.ts";
import type { ItemScore, LessonScore } from "./item.ts";

export interface LessonAttempt {
  attempt_id: string;
  completed: boolean;
  completed_at?: string | null;
  local_date?: string | null;
  correct: number;
  max: number;
}

export interface Stars {
  stars: number;
  first_pass_date: string | null;
  mastered_date: string | null;
}

/** `compute_stars`: every attempt of one profile at one lesson, so stars never go down. */
export function computeStars(attempts: readonly LessonAttempt[], rules: Pick<Rules, "pass_threshold" | "mastery_gap_days">): Stars {
  const completed = attempts
    .filter((a) => a.completed && a.completed_at != null && a.local_date != null)
    .map((a) => ({ a, at: Date.parse(a.completed_at!) }))
    .sort((x, y) => x.at - y.at || (x.a.attempt_id < y.a.attempt_id ? -1 : 1))
    .map((x) => x.a);
  if (completed.length === 0) return { stars: 0, first_pass_date: null, mastered_date: null };
  const { num, den } = rules.pass_threshold;
  const passes = completed.filter((a) => a.correct * den >= num * a.max);
  const first = passes[0]?.local_date;
  if (!first) return { stars: 1, first_pass_date: null, mastered_date: null };
  const mastered = passes.slice(1).find((a) => dayNumber(a.local_date!) - dayNumber(first) >= rules.mastery_gap_days)?.local_date ?? null;
  return { stars: mastered ? 3 : 2, first_pass_date: first, mastered_date: mastered };
}

export interface Streak {
  studied_days: number;
  chain_start: string | null;
  rest_days: string[];
}

/** `compute_streak`: at most `rest_days_per_week` skipped days per ISO week (SK-003 D5). */
export function computeStreak(studiedDates: readonly string[], today: string, rules: Pick<Rules, "rest_days_per_week">): Streak {
  const todayNumber = dayNumber(today);
  const studied = new Set(studiedDates.map(dayNumber).filter((d) => d <= todayNumber));
  if (studied.size === 0) return { studied_days: 0, chain_start: null, rest_days: [] };
  let earliest = todayNumber;
  for (const d of studied) earliest = Math.min(earliest, d);

  let studiedDays = 0;
  let chainStart: number | null = null;
  if (studied.has(todayNumber)) {
    studiedDays = 1;
    chainStart = todayNumber;
  }
  const restUsed = new Map<number, number>(); // Monday of the ISO week → rest days used
  const rest: number[] = [];
  for (let day = todayNumber - 1; day >= earliest; day--) {
    if (studied.has(day)) {
      studiedDays++;
      chainStart = day;
      continue;
    }
    const week = day - (isoWeekday(day) - 1);
    const used = restUsed.get(week) ?? 0;
    if (used >= (rules.rest_days_per_week ?? 0)) break;
    restUsed.set(week, used + 1);
    rest.push(day);
  }
  const start = chainStart;
  const kept = start === null ? [] : rest.filter((d) => d > start).sort((a, b) => a - b);
  return { studied_days: studiedDays, chain_start: start === null ? null : fromDayNumber(start), rest_days: kept.map(fromDayNumber) };
}

export interface OpenResponseOutcome {
  revealed: boolean;
  points_checked: number;
  points_total: number;
}

export interface XPAward {
  correct: number;
  game_complete: number;
  lesson_complete: number;
  open_response: number;
  experiment: number;
  total: number;
}

export type XPRules = Pick<Rules, "xp_per_correct" | "xp_lesson_complete" | "xp_game_complete" | "xp_open_response" | "xp_experiment">;

/** XP of one quiz question ("+10 XP"), the same rule the lesson sums. */
export function computeItemXP(score: ItemScore, rules: XPRules): number {
  return Math.max(0, score.points) * (rules.xp_per_correct ?? 0);
}

/** `compute_xp`. The open question and the experiment add fixed effort XP (SK-101). */
export function computeLessonXP(
  score: LessonScore,
  gameCompleted: boolean,
  openResponse: OpenResponseOutcome | null,
  experimentDone: boolean,
  rules: XPRules,
): XPAward | { error: "invalid_open_response" } {
  if (
    openResponse &&
    (openResponse.points_checked < 0 || openResponse.points_checked > openResponse.points_total || (openResponse.revealed && !score.completed))
  ) {
    return { error: "invalid_open_response" };
  }
  const correct = Math.max(0, score.correct) * (rules.xp_per_correct ?? 0);
  const game = gameCompleted ? (rules.xp_game_complete ?? 0) : 0;
  const lesson = score.completed ? (rules.xp_lesson_complete ?? 0) : 0;
  const open = openResponse?.revealed ? (rules.xp_open_response ?? 0) : 0;
  const experiment = experimentDone ? (rules.xp_experiment ?? 0) : 0;
  return {
    correct,
    game_complete: game,
    lesson_complete: lesson,
    open_response: open,
    experiment,
    total: correct + game + lesson + open + experiment,
  };
}
