// The shape of what the app stored. iOS decodes it (`AttemptStore.swift`) and drops the file when
// that fails: here the same, as a check. Nothing is repaired.
import type { AttemptProgress, AttemptRecord } from "../types.ts";

type Check = (value: unknown) => boolean;

const object = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const text: Check = (v) => typeof v === "string";
const flag: Check = (v) => typeof v === "boolean";
const count: Check = (v) => Number.isInteger(v) && (v as number) >= 0;
const listOf = (item: Check): Check => (v) => Array.isArray(v) && v.every(item);
const mapOf = (item: Check): Check => (v) => object(v) && Object.values(v).every(item);
/** `2026-12-22T08:00:00Z`, with or without milliseconds or an offset. */
const time: Check = (v) =>
  typeof v === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:?\d{2})$/.test(v) && !Number.isNaN(Date.parse(v));

const texts = listOf(text);
const aTry: Check = (v) =>
  object(v) &&
  (text(v.selected) || texts(v.selected) || flag(v.value) || texts(v.filled) || texts(v.order) || mapOf(text)(v.board));
const tries = mapOf(listOf(aTry));
const step: Check = (v) => {
  if (!object(v)) return false;
  if (v.name === "warmup" || v.name === "quiz") return count(v.index);
  return ["learn", "play", "experiment", "open_response", "recap", "reward"].includes(v.name as string);
};

const REQUIRED: Record<string, Check> = {
  attempt_id: text, child_id: text, lesson_id: text, started_at: time, updated_at: time, step,
  warmup_tries: tries, quiz_tries: tries, hints_used: texts, explore_seen: texts, play_completed: flag, is_paused: flag,
};
const OPTIONAL: Record<string, Check> = {
  explore_selected: text,
  sort_placed: listOf((v) => object(v) && text(v.item) && text(v.group)),
  arrange_placed: mapOf(text),
  experiment_done: flag,
  open_response_revealed: flag,
  open_response_points: count,
};

/** A copy of the stored attempt (`null` fields left out), or `null` when anything is off. */
export function readProgress(value: unknown): AttemptProgress | null {
  if (!object(value)) return null;
  const copy: Record<string, unknown> = { ...value };
  for (const [key, check] of Object.entries(REQUIRED)) if (!check(copy[key])) return null;
  for (const [key, check] of Object.entries(OPTIONAL)) {
    if (copy[key] === undefined || copy[key] === null) delete copy[key];
    else if (!check(copy[key])) return null;
  }
  return copy as unknown as AttemptProgress;
}

/** A finished attempt fit to count for the stars; a broken one is left out. */
export function isReadableRecord(value: unknown): value is AttemptRecord {
  return (
    object(value) && text(value.id) && text(value.child_id) && text(value.lesson_id) && time(value.completed_at) &&
    text(value.local_date) && /^\d{4}-\d{2}-\d{2}$/.test(value.local_date as string) && count(value.score) && count(value.max_score)
  );
}
