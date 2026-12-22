// Bộ thẻ, Huy hiệu, Từ vựng: `CardCollection.swift`, `StrandBadges.swift`, `WordDecks.swift`,
// `StreakWeek.swift`. Pure; no rule of its own (stars, topic state and streak are Home's).
import { computeStreak, localDate, type AttemptRecord, type Rules } from '@science-kids/lesson-engine';
import type { Collectible, Spoken, VocabTerm } from '@science-kids/content-schema';
import type { AgeGroup } from '@science-kids/lesson-engine';
import type { ContentIndex, TopicEntry, TopicFile } from '../../content/types.ts';
import { stopOf, type Snapshot, type Stop } from '../home/journey.ts';

const isDone = (snapshot: Snapshot, lessonId: string) => (snapshot.bestStars.get(lessonId) ?? 0) >= 1;

/** The child's own age group first, then the others in the order of the index. */
export function topicsByGroup(index: ContentIndex, age: AgeGroup): { own: TopicEntry[]; others: TopicEntry[] } {
  return {
    own: index.groups.find((g) => g.age_group === age)?.topics ?? [],
    others: index.groups.filter((g) => g.age_group !== age).flatMap((g) => g.topics),
  };
}

/** The own group's topics, and another group's only once one of its lessons is done: what Thẻ and Từ vựng read. */
export function keysToRead(index: ContentIndex, age: AgeGroup, snapshot: Snapshot): string[] {
  const { own, others } = topicsByGroup(index, age);
  return [...own, ...others.filter((t) => t.lessons.some((l) => isDone(snapshot, l.id)))].map((t) => t.key);
}

export interface CardSlot {
  /** Place of the lesson in its topic ("Bài 2"). */
  number: number;
  lessonId: string;
  /** `null` until won: a card not won yet has nothing to show, not even here. */
  card: Collectible | null;
}

export interface CardSet {
  key: string;
  title: Spoken;
  /** `collectible.set` of the topic's first card. */
  set: string;
  cards: CardSlot[];
  earned: number;
}

/** One set per topic with a card, in the order given (`keysToRead`). */
export function cardSets(files: readonly TopicFile[], entries: readonly TopicEntry[], snapshot: Snapshot): CardSet[] {
  return files.flatMap((file) => {
    const places = entries.find((t) => t.key === file.key)?.lessons ?? [];
    let set = '';
    const cards = places.flatMap((place, i): CardSlot[] => {
      const card = file.lessons.find((l) => l.id === place.id)?.collectible;
      if (!card) return [];
      set ||= card.set;
      return [{ number: i + 1, lessonId: place.id, card: isDone(snapshot, place.id) ? card : null }];
    });
    if (!cards.length) return [];
    return [{ key: file.key, title: file.topic.title, set, cards, earned: cards.filter((c) => c.card).length }];
  });
}

export interface WordDeck {
  lessonId: string;
  number: number;
  topicKey: string;
  topic: Spoken;
  title: Spoken;
  words: VocabTerm[];
}

/** One deck per lesson done that has words. */
export function wordDecks(files: readonly TopicFile[], entries: readonly TopicEntry[], snapshot: Snapshot): WordDeck[] {
  return files.flatMap((file) =>
    (entries.find((t) => t.key === file.key)?.lessons ?? []).flatMap((place, i): WordDeck[] => {
      const lesson = file.lessons.find((l) => l.id === place.id);
      if (!lesson || !lesson.vocab.length || !isDone(snapshot, place.id)) return [];
      return [{ lessonId: place.id, number: i + 1, topicKey: file.key, topic: file.topic.title, title: lesson.title, words: lesson.vocab }];
    }),
  );
}

/** Distinct words of the decks, and how many of them are known. */
export function wordCount(decks: readonly WordDeck[], known: ReadonlySet<string>): { known: number; total: number } {
  const ids = new Set(decks.flatMap((d) => d.words.map((w) => w.id)));
  return { known: [...ids].filter((id) => known.has(id)).length, total: ids.size };
}

/** One pass through a deck: the words not known yet first, in the content's order. */
export function reviewOrder<T extends { id: string }>(words: readonly T[], known: ReadonlySet<string>): T[] {
  return [...words.filter((w) => !known.has(w.id)), ...words.filter((w) => known.has(w.id))];
}

export interface Badge {
  strand: string;
  stops: Stop[];
  done: number;
  state: 'notStarted' | 'started' | 'done';
}

/** A badge per strand of the age group that has a topic; unknown strands share "other". */
export function strandBadges(strands: readonly string[], topics: readonly TopicEntry[], snapshot: Snapshot): Badge[] {
  const badge = (strand: string, own: readonly TopicEntry[]): Badge[] => {
    if (!own.length) return [];
    const stops = own.map((t) => stopOf(t, snapshot));
    const done = stops.filter((s) => s.state === 'done').length;
    const state = done === stops.length ? 'done' : stops.some((s) => s.state !== 'notStarted') ? 'started' : 'notStarted';
    return [{ strand, stops, done, state }];
  };
  return [
    ...strands.flatMap((strand) => badge(strand, topics.filter((t) => t.strand === strand))),
    ...badge('other', topics.filter((t) => !strands.includes(t.strand))),
  ];
}

export interface Day {
  /** `YYYY-MM-DD`. */
  date: string;
  /** ISO weekday, Monday 1. */
  weekday: number;
  state: 'studied' | 'rest' | 'missed' | 'upcoming';
  today: boolean;
}

/** Monday to Sunday of the current week: studied, a rest day the streak used, missed, or to come. */
export function streakWeek(
  history: readonly AttemptRecord[], rules: Pick<Rules, 'rest_days_per_week'>, timeZone: string, now: number,
): Day[] {
  const today = localDate(now, timeZone);
  if (typeof today !== 'string') return [];
  const studied = new Set(history.map((r) => r.local_date));
  const rest = new Set(computeStreak([...studied], today, rules).rest_days);
  const at = new Date(`${today}T00:00:00Z`);
  const monday = at.getTime() - ((at.getUTCDay() + 6) % 7) * 86_400_000;
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday + i * 86_400_000).toISOString().slice(0, 10);
    const state = studied.has(date) ? 'studied' : rest.has(date) ? 'rest' : date < today ? 'missed' : 'upcoming';
    return { date, weekday: i + 1, state, today: date === today };
  });
}
