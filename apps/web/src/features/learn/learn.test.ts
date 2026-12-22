import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { SessionState } from '@science-kids/lesson-engine';
import { drawnPages, openingPage, swipeDirection } from './pages.ts';

const group = (key: string) => ({ key, color: 'do_son' });
const session = (selected: string | null): SessionState =>
  ({
    content: {
      explore: { type: 'explore_groups', groups: [group('a'), group('b')] },
      scenes: [{ type: 'motion_scene', after_group: 'a' }],
      wordList: { type: 'word_list', term_keys: ['x'] },
    },
    progress: { explore_selected: selected },
  }) as unknown as SessionState;

test('a scene page is drawn only with a renderer for it', () => {
  assert.deepEqual(drawnPages(session(null), true).map((p) => p.kind), ['group', 'scene', 'group', 'words']);
  assert.deepEqual(drawnPages(session(null), false).map((p) => p.kind), ['group', 'group', 'words']);
});

test('Học opens at the page of the group last opened, else at the first', () => {
  assert.equal(openingPage(session('b'), drawnPages(session('b'), true)), 2);
  assert.equal(openingPage(session(null), drawnPages(session(null), true)), 0);
  assert.equal(openingPage(session('gone'), drawnPages(session('gone'), false)), 0);
});

test('a swipe turns the page only when mostly sideways and long enough', () => {
  assert.equal(swipeDirection(-60, 10), 1);
  assert.equal(swipeDirection(60, -10), -1);
  assert.equal(swipeDirection(-30, 0), null);
  assert.equal(swipeDirection(-60, 70), null);
});
