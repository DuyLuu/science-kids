// `select_warmup` (vector warmup-selection). Ported for the vectors and the CMS; the app and the
// web do NOT call it: a lesson's Khởi động is the authored `lesson.warmup`, as on iOS.
import { dayNumber } from "./date.ts";

export interface WarmupWindow {
  target: number;
  min: number;
  max: number;
}

export interface WarmupRules {
  warmup: { min: number; max: number; week: WarmupWindow; month: WarmupWindow; exclude_dok: readonly number[] };
}

export interface WarmupHistory {
  lesson_id: string;
  last_completed_at: string;
  last_completed_date: string;
  items: readonly { item_id: string; slot: string; order: number; dok: number; last_correct: boolean }[];
}

export interface WarmupLesson {
  lesson_id: string;
  warmup: readonly { item_id: string; order: number; recall_from: { kind: string } }[];
}

export type WarmupSlot = "recent" | "week" | "month" | "fill" | "recent_second" | "prior_knowledge";

export interface WarmupSelection {
  items: { item_id: string; from: string; slot: WarmupSlot }[];
}

export function selectWarmup(history: readonly WarmupHistory[], currentLesson: WarmupLesson, today: string, rules: WarmupRules): WarmupSelection {
  const W = rules.warmup;
  const lessons = history
    .filter((h) => h.lesson_id !== currentLesson.lesson_id)
    .map((h) => ({
      id: h.lesson_id,
      at: Date.parse(h.last_completed_at),
      age: dayNumber(today) - dayNumber(h.last_completed_date),
      ranked: h.items
        .filter((it) => it.slot === "quiz" && !W.exclude_dok.includes(it.dok))
        .sort((a, b) => Number(a.last_correct) - Number(b.last_correct) || a.order - b.order),
    }))
    .filter((h) => h.ranked.length > 0);
  type Candidate = (typeof lessons)[number];
  const byRecency = [...lessons].sort((a, b) => a.age - b.age || b.at - a.at);

  const out: WarmupSelection["items"] = [];
  const used = new Set<string>();
  const take = (lesson: Candidate, slot: WarmupSlot, index = 0) => {
    out.push({ item_id: lesson.ranked[index]!.item_id, from: lesson.id, slot });
    used.add(lesson.id);
  };

  const recent = byRecency[0];
  if (recent) take(recent, "recent");
  for (const [slot, range] of [["week", W.week], ["month", W.month]] as const) {
    const pick = lessons
      .filter((l) => !used.has(l.id) && l.age >= range.min && l.age <= range.max)
      .sort((a, b) => Math.abs(a.age - range.target) - Math.abs(b.age - range.target) || b.age - a.age || a.at - b.at)[0];
    if (pick) take(pick, slot);
  }
  while (out.length < W.min) {
    const next = byRecency.find((l) => !used.has(l.id));
    if (!next) break;
    take(next, "fill");
  }
  if (out.length < W.min && recent && recent.ranked.length > 1) take(recent, "recent_second", 1);
  const prior = currentLesson.warmup.filter((w) => w.recall_from.kind === "prior_knowledge").sort((a, b) => a.order - b.order);
  for (const w of prior) {
    if (out.length >= W.min) break;
    out.push({ item_id: w.item_id, from: currentLesson.lesson_id, slot: "prior_knowledge" });
  }
  return { items: out.slice(0, W.max) };
}
