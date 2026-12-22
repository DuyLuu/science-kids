import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { AttemptRecord } from '@science-kids/lesson-engine';
import type { ContentIndex, TopicEntry, TopicFile } from '../../content/types.ts';
import { cardSets, keysToRead, reviewOrder, strandBadges, streakWeek, wordCount, wordDecks } from './logic.ts';

const entry = (key: string, strand: string, ids: string[]) =>
  ({ key, strand, lessons: ids.map((id) => ({ id })) }) as unknown as TopicEntry;
const file = (key: string, ids: string[]) =>
  ({
    key, topic: { title: { en: key, vi: key } },
    lessons: ids.map((id) => ({
      id, title: { en: id, vi: id }, collectible: { set: 's', name: { en: `card ${id}`, vi: id } }, vocab: [{ id: `w-${id}` }, { id: 'shared' }],
    })),
  }) as unknown as TopicFile;
const snapshot = (...ids: string[]) => ({ bestStars: new Map(ids.map((id) => [id, 2])), started: new Set<string>() });

const entries = [entry('a', 'materials', ['1', '2']), entry('b', 'new_strand', ['3'])];
const index = {
  groups: [{ age_group: 'discoverer', topics: [entries[0]] }, { age_group: 'explorer', topics: [entries[1]] }],
} as unknown as ContentIndex;

test('another group is read and shown only once one of its lessons is done', () => {
  assert.deepEqual(keysToRead(index, 'discoverer', snapshot()), ['a']);
  assert.deepEqual(keysToRead(index, 'discoverer', snapshot('3')), ['a', 'b']);
});

test('a card not won carries nothing of the collectible', () => {
  const [set] = cardSets([file('a', ['1', '2'])], entries, snapshot('2'));
  assert.equal(set!.earned, 1);
  assert.deepEqual(set!.cards[0], { number: 1, lessonId: '1', card: null });
  assert.equal(set!.cards[1]!.card!.name.en, 'card 2');
});

test('decks of the lessons done, words counted once', () => {
  const decks = wordDecks([file('a', ['1', '2'])], entries, snapshot('1', '2'));
  assert.equal(decks.length, 2);
  assert.deepEqual(wordCount(decks, new Set(['shared', 'gone'])), { known: 1, total: 3 });
  assert.deepEqual(reviewOrder(decks[0]!.words, new Set(['w-1'])).map((w) => w.id), ['shared', 'w-1']);
});

test('badges: known strands in order, the unknown share one', () => {
  const badges = strandBadges(['plants_animals', 'materials'], entries, snapshot('1', '3'));
  assert.deepEqual(badges.map((b) => [b.strand, b.state, b.done]), [['materials', 'started', 0], ['other', 'done', 1]]);
});

test('the week: studied, the one rest day, missed, to come', () => {
  const on = (...dates: string[]) => dates.map((local_date) => ({ local_date }) as unknown as AttemptRecord);
  // Friday 2026-12-25.
  const now = Date.parse('2026-12-25T05:00:00Z');
  const week = streakWeek(on('2026-12-21', '2026-12-22', '2026-12-24'), { rest_days_per_week: 1 }, 'UTC', now);
  assert.deepEqual(week.map((d) => d.state), ['studied', 'studied', 'rest', 'studied', 'upcoming', 'upcoming', 'upcoming']);
  assert.equal(week[4]!.today, true);
  assert.equal(streakWeek(on('2026-12-21'), { rest_days_per_week: 0 }, 'UTC', now)[2]!.state, 'missed');
});
