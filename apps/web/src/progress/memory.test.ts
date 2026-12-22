import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createMemoryStore } from './memory.ts';

test('memory store: copies, one record per id, flags per child, clearAll', async () => {
  const store = createMemoryStore();
  let changes = 0;
  store.subscribe(() => changes++);
  const record = { id: 'r', child_id: 'c', lesson_id: 'l' } as never;
  await store.addRecord(record);
  await store.addRecord(record);
  assert.equal((await store.history('c')).length, 1);
  assert.equal((await store.history('other')).length, 0);
  await store.markPlayHintSeen('c', 'sort_into_groups');
  assert.equal(await store.playHintSeen('c', 'sort_into_groups'), true);
  assert.equal(await store.playHintSeen('other', 'sort_into_groups'), false);
  await store.setExperimentSaved('c', 'l', true);
  assert.deepEqual(await store.savedExperiments('c'), ['l']);
  assert.ok(changes >= 3);
  await store.clearAll();
  assert.deepEqual(await store.history('c'), []);
  assert.equal(await store.playHintSeen('c', 'sort_into_groups'), false);
  assert.equal((await store.settings()).auto_read, true);
});
