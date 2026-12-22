import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import type { AttemptProgress, AttemptRecord } from '@science-kids/lesson-engine';
import type { ContentIndex, TopicEntry } from '../../content/types.ts';
import { journeyOf, segmentSizes, snapshotOf, totalsOf } from './journey.ts';
import { layoutMap, ringPaths, roadPath, type MapItem } from './map-geometry.ts';

const now = Date.parse('2026-12-22T10:00:00Z');
const topic = (key: string, ids: string[]) =>
  ({ key, id: key, number: 1, title: { en: key, vi: key }, strand: 'materials', level: 1,
    lessons: ids.map((id, i) => ({ id, number: i + 1, title: { en: id, vi: id }, minutes: 8, cover: null })) }) as TopicEntry;
const record = (lesson: string, stars: number, date = '2026-12-22') =>
  ({ id: `${lesson}-${stars}-${date}`, lesson_id: lesson, stars, local_date: date }) as AttemptRecord;
const open = (lesson: string, updated = '2026-12-22T09:00:00Z') => ({ lesson_id: lesson, updated_at: updated }) as AttemptProgress;

test('stages are cut as JourneySegment.sizes', () => {
  const table: [number, number[]][] = [
    [0, []], [1, [1]], [5, [5]], [6, [3, 3]], [7, [4, 3]], [8, [4, 4]], [9, [5, 4]], [10, [5, 5]],
    [11, [4, 4, 3]], [12, [4, 4, 4]], [13, [5, 4, 4]], [14, [5, 5, 4]], [15, [5, 5, 5]], [16, [4, 4, 4, 4]], [17, [5, 4, 4, 4]],
  ];
  for (const [n, sizes] of table) assert.deepEqual(segmentSizes(n), sizes, String(n));
});

test('best stars, the next lesson, started and done topics', () => {
  const topics = [topic('a', ['a1', 'a2']), topic('b', ['b1', 'b2', 'b3']), topic('c', ['c1'])];
  const snapshot = snapshotOf(
    [record('a1', 1), record('a1', 3), record('a1', 2), record('a2', 2), record('b2', 1)],
    [open('b1'), open('c1', '2026-12-01T00:00:00Z')],
    now,
  );
  const journey = journeyOf(topics, snapshot);
  assert.deepEqual(journey.stops.map((s) => s.state), ['done', 'inProgress', 'notStarted']);
  assert.equal(journey.stops[0]!.stars, 2);
  assert.deepEqual(journey.stops[1]!.lessonStates.map((s) => s.kind), ['inProgress', 'done', 'notStarted']);
  assert.deepEqual(journey.stops[1]!.squares, ['current', 'done', 'upcoming']);
  assert.equal(journey.next?.lesson.id, 'b1');
  assert.deepEqual(journey.stops.map((s) => s.isCurrent), [false, true, false]);
  assert.equal(journey.startedCount, 2);
  assert.equal(journey.doneTopicCount, 1);
});

test('nothing left: no "Học tiếp"', () => {
  assert.equal(journeyOf([topic('a', ['a1'])], snapshotOf([record('a1', 1)], [], now)).next, null);
});

test('stars summed over lessons, streak from computeStreak', () => {
  const history = [record('a', 2, '2026-12-22'), record('a', 3, '2026-12-21'), record('b', 1, '2026-12-19')];
  assert.deepEqual(totalsOf(history, { rest_days_per_week: 1 }, 'UTC', now), { stars: 4, streakDays: 3 });
  assert.deepEqual(totalsOf(history, { rest_days_per_week: 0 }, 'UTC', now), { stars: 4, streakDays: 2 });
});

const built = new URL('../../../.content/v1/index.json', import.meta.url);
test('the built content: 10 / 14 / 9 topics, 64 / 97 / 67 lessons', { skip: !existsSync(built) }, () => {
  const index = JSON.parse(readFileSync(built, 'utf8')) as ContentIndex;
  const counts = index.groups.map((g) => {
    const journey = journeyOf(g.topics, snapshotOf([], [], now));
    return [g.age_group, journey.stops.length, journey.stops.reduce((n, s) => n + s.total, 0), journey.segments.map((s) => s.stops.length)];
  });
  assert.deepEqual(counts, [
    ['explorer', 10, 64, [5, 5]], ['discoverer', 14, 97, [5, 5, 4]], ['scientist', 9, 67, [5, 4]],
  ]);
});

test('the map: stops left and right in turn, posts and flag in the middle, the canvas height', () => {
  const stage = (n: number): MapItem[] => [{ kind: 'milestone' }, ...Array.from({ length: n }, (): MapItem => ({ kind: 'stop', current: false }))];
  const items: MapItem[] = [...stage(5), ...stage(5), ...stage(4), { kind: 'flag' }];
  const map = layoutMap(items, 390, []);
  assert.equal(map.height, 2058);
  assert.deepEqual(map.placements.filter((_, i) => items[i]!.kind === 'milestone').map((p) => p.y), [34, 730, 1426]);
  assert.equal(map.placements.at(-1)!.y, 2004);
  assert.deepEqual(map.placements.slice(1, 4).map((p) => [p.x, p.discOnLeft]), [[70, true], [320, false], [70, true]]);
  assert.ok(roadPath(map.placements).startsWith('M195 34C'));
  assert.equal(layoutMap(items, 390, [], 1).placements[1]!.discOnLeft, false);
  assert.equal(ringPaths(5, 80, 7).length, 5);
});
