// The journey of one age group with the child's progress: `JourneyProgress.swift`,
// `LessonProgressSource.swift` and `HomeProgress`. Pure; the streak is the engine's.
// `index.json` already holds the syllabus laid over the content, every lesson written.
import {
  computeStreak, isAttemptExpired, localDate, type AttemptProgress, type AttemptRecord, type Rules,
} from '@science-kids/lesson-engine';
import type { LessonEntry, TopicEntry } from '../../content/types.ts';

export interface Snapshot {
  /** Best stars of each lesson finished. */
  bestStars: Map<string, number>;
  /** Lessons with an attempt under way, not expired. */
  started: Set<string>;
}

export function snapshotOf(history: readonly AttemptRecord[], open: readonly AttemptProgress[], now: number): Snapshot {
  const bestStars = new Map<string, number>();
  for (const r of history) bestStars.set(r.lesson_id, Math.max(bestStars.get(r.lesson_id) ?? 0, r.stars));
  return { bestStars, started: new Set(open.filter((p) => !isAttemptExpired(p, now)).map((p) => p.lesson_id)) };
}

export type LessonState = { kind: 'done'; stars: number } | { kind: 'inProgress' } | { kind: 'notStarted' };

export function lessonState(id: string, snapshot: Snapshot): LessonState {
  const stars = snapshot.bestStars.get(id) ?? 0;
  if (stars >= 1) return { kind: 'done', stars };
  return snapshot.started.has(id) ? { kind: 'inProgress' } : { kind: 'notStarted' };
}

export type Square = 'done' | 'current' | 'upcoming';

export interface Stop {
  topic: TopicEntry;
  state: 'done' | 'inProgress' | 'notStarted';
  lessonStates: LessonState[];
  /** The first lesson not done: where "Học tiếp" goes in this topic. */
  next: LessonEntry | null;
  doneCount: number;
  total: number;
  /** Mean of the best stars, rounded down; a lesson not done counts 0. */
  stars: number;
  squares: Square[];
  /** The topic of the "Học tiếp" card. */
  isCurrent: boolean;
}

export function stopOf(topic: TopicEntry, snapshot: Snapshot): Stop {
  const lessonStates = topic.lessons.map((l) => lessonState(l.id, snapshot));
  const total = topic.lessons.length;
  const doneCount = lessonStates.filter((s) => s.kind === 'done').length;
  const next = topic.lessons.find((_, i) => lessonStates[i]!.kind !== 'done') ?? null;
  const sum = lessonStates.reduce((n, s) => n + (s.kind === 'done' ? Math.min(Math.max(s.stars, 0), 3) : 0), 0);
  return {
    topic,
    state: total > 0 && doneCount === total ? 'done'
      : doneCount > 0 || lessonStates.some((s) => s.kind === 'inProgress') ? 'inProgress' : 'notStarted',
    lessonStates,
    next,
    doneCount,
    total,
    stars: total ? Math.floor(sum / total) : 0,
    squares: topic.lessons.map((l, i) => (lessonStates[i]!.kind === 'done' ? 'done' : l === next ? 'current' : 'upcoming')),
    isCurrent: false,
  };
}

/** At most this many topics in a stage (`JourneySegment.maxTopics`). */
const MAX_TOPICS = 5;

/** `JourneySegment.sizes`: the fewest stages of at most 5, even, the larger ones first. */
export function segmentSizes(count: number): number[] {
  if (count <= 0) return [];
  const stages = Math.ceil(count / MAX_TOPICS);
  const base = Math.floor(count / stages);
  const extra = count % stages;
  return Array.from({ length: stages }, (_, i) => base + (i < extra ? 1 : 0));
}

export interface Segment {
  number: number;
  stops: Stop[];
  /** Index of its first stop on the whole journey. */
  start: number;
  doneCount: number;
}

export interface Journey {
  stops: Stop[];
  segments: Segment[];
  /** "Học tiếp"; `null` when every lesson is done. */
  next: { stop: Stop; lesson: LessonEntry } | null;
  startedCount: number;
  doneTopicCount: number;
}

export function journeyOf(topics: readonly TopicEntry[], snapshot: Snapshot): Journey {
  const stops = topics.map((t) => stopOf(t, snapshot));
  const current = stops.find((s) => s.next);
  if (current) current.isCurrent = true;
  let start = 0;
  const segments = segmentSizes(stops.length).map((size, i) => {
    const own = stops.slice(start, start + size);
    const segment = { number: i + 1, stops: own, start, doneCount: own.filter((s) => s.state === 'done').length };
    start += size;
    return segment;
  });
  return {
    stops,
    segments,
    next: current?.next ? { stop: current, lesson: current.next } : null,
    startedCount: stops.filter((s) => s.state !== 'notStarted').length,
    doneTopicCount: stops.filter((s) => s.state === 'done').length,
  };
}

/** The header chips: stars are the best of each lesson, summed; the streak is `computeStreak`. */
export function totalsOf(
  history: readonly AttemptRecord[], rules: Pick<Rules, 'rest_days_per_week'>, timeZone: string, now: number,
): { stars: number; streakDays: number } {
  const best = snapshotOf(history, [], now).bestStars;
  const today = localDate(now, timeZone);
  return {
    stars: [...best.values()].reduce((a, b) => a + b, 0),
    streakDays: typeof today === 'string' ? computeStreak(history.map((r) => r.local_date), today, rules).studied_days : 0,
  };
}
