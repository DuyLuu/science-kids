import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { AttemptProgress, AttemptRecord } from '@science-kids/lesson-engine';
import { IDBCursor, IDBFactory, IDBObjectStore } from 'fake-indexeddb';
import { createIdbStore, MIGRATIONS, type IdbOptions } from './idb.ts';
import type { ChildProfile } from './types.ts';

const profile: ChildProfile = {
  id: 'c1', name: 'Minh', avatar: 'ca', grade: 2, age_group: 'discoverer',
  language_mode: 'bilingual', voice_mode: 'both', created_at: '2026-12-22T00:00:00Z',
};
const attempt = (lesson: string, child = 'c1') =>
  ({ attempt_id: `a-${lesson}`, child_id: child, lesson_id: lesson, step: { name: 'learn' }, updated_at: '2026-12-22T00:00:00Z' }) as AttemptProgress;
const record = (id: string, child = 'c1') => ({ id, child_id: child, lesson_id: 'l1', stars: 2 }) as AttemptRecord;

let n = 0;
function world(options: IdbOptions = {}) {
  const factory = new IDBFactory();
  const name = `sk-test-${process.pid}-${n++}`;
  const stores: ReturnType<typeof createIdbStore>[] = [];
  return {
    factory,
    name,
    store(more: IdbOptions = {}) {
      const s = createIdbStore({ factory, name, ...options, ...more });
      stores.push(s);
      return s;
    },
    close: () => stores.forEach((s) => s.close()),
  };
}

test('what is saved is read back by a new store of the same browser', async () => {
  const w = world();
  const a = w.store();
  await a.saveProfile(profile);
  await a.saveInProgress(attempt('l1'));
  await a.addRecord(record('r1'));
  await a.addRecord({ ...record('r1'), stars: 0 });
  await a.setWordKnown('c1', 'w1', true);
  await a.markPlayHintSeen('c1', 'sort_into_groups');
  await a.setExperimentSaved('c1', 'l1', true);
  await a.saveSettings({ auto_read: false });
  await a.saveSettings({ browse_age_group: 'explorer' });

  const b = w.store();
  assert.equal(b.persistent, true);
  assert.deepEqual(await b.profile(), profile);
  assert.deepEqual(await b.inProgress('c1', 'l1'), attempt('l1'));
  assert.equal((await b.allInProgress('c1')).length, 1);
  assert.deepEqual(await b.history('c1'), [record('r1')]);
  assert.deepEqual(await b.knownWords('c1'), ['w1']);
  assert.equal(await b.playHintSeen('c1', 'sort_into_groups'), true);
  assert.equal(await b.playHintSeen('c1', 'arrange_board'), false);
  assert.deepEqual(await b.savedExperiments('c1'), ['l1']);
  assert.deepEqual(await b.settings(), { auto_read: false, browse_age_group: 'explorer' });
  await b.removeInProgress('c1', 'l1');
  await b.setWordKnown('c1', 'w1', false);
  assert.equal(await a.inProgress('c1', 'l1'), null);
  assert.deepEqual(await a.knownWords('c1'), []);
  w.close();
});

test('the other tab is told, and cannot write back what was deleted', async () => {
  const w = world();
  const a = w.store();
  const b = w.store();
  await a.saveProfile(profile);
  await b.profile();
  const told = new Promise<void>((resolve) => b.subscribe(resolve));
  await a.addRecord(record('r1'));
  await told;
  await a.clearAll();
  await b.saveInProgress(attempt('l1'));
  await b.addRecord(record('r2'));
  assert.equal(await a.profile(), null);
  assert.deepEqual(await a.history('c1'), []);
  assert.deepEqual(await a.allInProgress('c1'), []);
  assert.deepEqual(await a.settings(), { auto_read: true });
  w.close();
});

test('an upgrade keeps the data and runs only the new steps', async () => {
  const w = world();
  const old = w.store({ onStale: () => {} });
  await old.saveProfile(profile);
  const ran: number[] = [];
  const next = w.store({
    migrations: [
      () => ran.push(1),
      (_db, tx) => {
        ran.push(2);
        const s = tx.objectStore('profile');
        const r = s.get('one');
        r.onsuccess = () => void s.put({ ...r.result, name: 'Minh 2' }, 'one');
      },
    ],
  });
  assert.equal((await next.profile())?.name, 'Minh 2');
  assert.deepEqual(ran, [2]);
  assert.equal(MIGRATIONS.length, 1);
  w.close();
});

test('a database of a newer version is left alone: memory, and nothing claimed deleted', async () => {
  const w = world();
  const newer = w.store({ migrations: [...MIGRATIONS, () => {}] });
  await newer.saveProfile(profile);
  const old = w.store();
  assert.equal(await old.profile(), null);
  assert.equal(old.persistent, false);
  await assert.rejects(old.clearAll());
  assert.deepEqual(await newer.profile(), profile);
  w.close();
});

test('blocked IndexedDB runs in memory', async () => {
  const blocked = { open: () => { throw new DOMException('no', 'SecurityError'); } } as unknown as IDBFactory;
  const store = createIdbStore({ factory: blocked, name: 'sk-blocked' });
  let told = 0;
  store.subscribe(() => told++);
  await store.saveProfile(profile);
  await store.addRecord(record('r1'));
  assert.equal(store.persistent, false);
  assert.ok(told >= 2);
  assert.deepEqual(await store.profile(), profile);
  assert.equal((await store.history('c1')).length, 1);
  await store.clearAll();
  assert.equal(await store.profile(), null);
  store.close();
});

test('an open that never answers counts as blocked', async () => {
  const hung = { open: () => ({}) } as unknown as IDBFactory;
  const store = createIdbStore({ factory: hung, name: 'sk-hung', timeoutMs: 20 });
  assert.equal(await store.profile(), null);
  assert.equal(store.persistent, false);
  store.close();
});

test('a delete that fails half way deletes nothing', async (t) => {
  const w = world();
  const store = w.store();
  await store.saveProfile(profile);
  await store.addRecord(record('r1'));
  await store.saveInProgress(attempt('l1'));
  const clear = IDBObjectStore.prototype.clear;
  let calls = 0;
  t.mock.method(IDBObjectStore.prototype, 'clear', function (this: IDBObjectStore) {
    if (++calls === 4) throw new Error('disk');
    return clear.call(this);
  });
  await assert.rejects(store.clearAll());
  assert.deepEqual(await store.profile(), profile);
  assert.equal((await store.history('c1')).length, 1);
  assert.equal((await store.allInProgress('c1')).length, 1);
  w.close();
});

/** A lesson finished and one left half way, by a child without a profile. */
async function learnAsGuest(store: ReturnType<typeof createIdbStore>) {
  await store.addRecord({ ...record('g1', 'guest'), lesson_id: 'l1' });
  await store.saveInProgress(attempt('l2', 'guest'));
  await store.setWordKnown('guest', 'w1', true);
  await store.markPlayHintSeen('guest', 'sort_into_groups');
  await store.setExperimentSaved('guest', 'l1', true);
}

async function assertOwnedBy(store: ReturnType<typeof createIdbStore>, child: string) {
  assert.deepEqual((await store.history(child)).map((r) => [r.id, r.child_id]), [['g1', child]]);
  assert.deepEqual(await store.inProgress(child, 'l2'), attempt('l2', child));
  assert.equal((await store.allInProgress(child)).length, 1);
  assert.deepEqual(await store.knownWords(child), ['w1']);
  assert.equal(await store.playHintSeen(child, 'sort_into_groups'), true);
  assert.deepEqual(await store.savedExperiments(child), ['l1']);
}

test('the first profile takes what was saved without one', async () => {
  const w = world();
  const store = w.store();
  await learnAsGuest(store);
  await assertOwnedBy(store, 'guest');
  await store.saveProfile(profile);
  await assertOwnedBy(w.store(), 'c1');
  assert.deepEqual(await store.history('guest'), []);
  assert.deepEqual(await store.allInProgress('guest'), []);
  assert.deepEqual(await store.knownWords('guest'), []);
  // A later save of the profile (Settings) moves nothing.
  await store.saveProfile({ ...profile, language_mode: 'en_first' });
  await assertOwnedBy(store, 'c1');
  w.close();
});

test('a profile that fails half way loses nothing and creates nothing', async (t) => {
  const w = world();
  const store = w.store();
  await learnAsGuest(store);
  const del = IDBCursor.prototype.delete;
  let calls = 0;
  t.mock.method(IDBCursor.prototype, 'delete', function (this: IDBCursor) {
    if (++calls === 2) throw new Error('disk');
    return del.call(this);
  });
  await assert.rejects(store.saveProfile(profile));
  assert.equal(await store.profile(), null);
  await assertOwnedBy(store, 'guest');
  w.close();
});

test('blocked IndexedDB: the memory store hands the guest data over too', async () => {
  const blocked = { open: () => { throw new DOMException('no', 'SecurityError'); } } as unknown as IDBFactory;
  const store = createIdbStore({ factory: blocked, name: 'sk-blocked-guest' });
  await learnAsGuest(store);
  await store.saveProfile(profile);
  await assertOwnedBy(store, 'c1');
  store.close();
});
