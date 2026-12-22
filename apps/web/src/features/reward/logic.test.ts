import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { AttemptRecord } from '@science-kids/lesson-engine';
import type { ContentIndex } from '../../content/types.ts';
import { nextLesson, starsHint, streakWith } from './logic.ts';

const lesson = (id: string) => ({ id, number: 1, title: { en: id, vi: id }, minutes: 5, cover: null });
const index = {
  groups: [{ age_group: 'discoverer', topics: [{ key: 'a', lessons: [lesson('1'), lesson('2')] }, { key: 'b', lessons: [lesson('3')] }] }],
} as unknown as ContentIndex;

test('next lesson stays inside the topic', () => {
  assert.equal(nextLesson(index, 'a', '1')?.id, '2');
  assert.equal(nextLesson(index, 'a', '2'), null);
  assert.equal(nextLesson(index, 'b', '3'), null);
  assert.equal(nextLesson(index, 'a', 'nope'), null);
});

const record = (id: string, local_date: string) =>
  ({ id, lesson_id: 'l', child_id: 'c', local_date, stars: 2, completed_at: `${local_date}T05:00:00Z` }) as unknown as AttemptRecord;

test('the streak counts the new attempt once, saved or not', () => {
  const now = Date.parse('2026-12-22T05:00:00Z');
  const fresh = record('new', '2026-12-22');
  const rules = { rest_days_per_week: 1 };
  assert.equal(streakWith([record('old', '2026-12-21')], fresh, rules, 'UTC', now), 2);
  assert.equal(streakWith([record('old', '2026-12-21'), fresh], fresh, rules, 'UTC', now), 2);
});

test('the Explorer hint follows iOS', () => {
  assert.equal(starsHint(3, 1).key, 'lesson.reward.hint_mastered');
  assert.equal(starsHint(2, 1).key, 'lesson.reward.hint_tomorrow');
  assert.deepEqual(starsHint(2, 3), { key: 'lesson.reward.hint_days', params: [3] });
  assert.equal(starsHint(1, 1).key, 'lesson.explorer.reward.hint_again');
});
