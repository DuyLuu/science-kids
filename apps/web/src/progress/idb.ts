// The real `ProgressStore`: IndexedDB, written by hand (SK-203). Two tabs hear each other through
// BroadcastChannel; when IndexedDB cannot be opened everything runs in memory (`persistent` false).
import type { AttemptProgress, AttemptRecord } from '@science-kids/lesson-engine';
import { createMemoryStore } from './memory.ts';
import type { ChildProfile, ProgressStore, Settings } from './types.ts';

export const DB_NAME = 'science-kids';

/**
 * The data version is the number of steps: append a step to change the shape of what is stored,
 * never edit one that shipped. A step runs inside the upgrade transaction.
 */
export type Migration = (db: IDBDatabase, tx: IDBTransaction) => void;
export const MIGRATIONS: readonly Migration[] = [
  (db) => {
    for (const name of ['profile', 'settings', 'in_progress', 'records', 'words', 'hints', 'experiments']) {
      db.createObjectStore(name);
    }
  },
];

export interface IdbOptions {
  factory?: IDBFactory;
  name?: string;
  migrations?: readonly Migration[];
  /** An open that neither succeeds nor fails in this time counts as blocked. */
  timeoutMs?: number;
  /** A newer version of the app took the database over. */
  onStale?: () => void;
}

export type IdbStore = ProgressStore & { close(): void };

const DEFAULTS: Settings = { auto_read: true };
const ONE = 'one';
/** Who a lesson is saved under while this browser has no profile (features/lesson). */
const GUEST = 'guest';
const at = (childId: string, id: string) => `${childId}/${id}`;

const request = <T>(r: IDBRequest<T>) =>
  new Promise<T>((resolve, reject) => {
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });

/**
 * Everything saved before there was a profile becomes the profile's. Only queues requests: it is
 * part of the transaction that writes the profile, so both happen or neither.
 */
function adoptGuest(tx: IDBTransaction, childId: string) {
  const each = (store: string, work: (cursor: IDBCursorWithValue) => void) => {
    const r = tx.objectStore(store).openCursor();
    r.onsuccess = () => {
      const cursor = r.result;
      if (!cursor) return;
      work(cursor);
      cursor.continue();
    };
  };
  each('records', (cursor) => {
    const record = cursor.value as AttemptRecord;
    if (record.child_id === GUEST) cursor.update({ ...record, child_id: childId });
  });
  // The other stores are keyed `child/id`.
  for (const store of ['in_progress', 'words', 'hints', 'experiments']) {
    each(store, (cursor) => {
      const key = String(cursor.key);
      if (!key.startsWith(`${GUEST}/`)) return;
      const value = store === 'in_progress' ? { ...(cursor.value as AttemptProgress), child_id: childId } : cursor.value;
      tx.objectStore(store).put(value, at(childId, key.slice(GUEST.length + 1)));
      cursor.delete();
    });
  }
}

export function createIdbStore(options: IdbOptions = {}): IdbStore {
  const { name = DB_NAME, migrations = MIGRATIONS, timeoutMs = 4000 } = options;
  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach((l) => l());
  const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel(name) : undefined;
  if (channel) channel.onmessage = notify;
  const changed = () => {
    notify();
    channel?.postMessage('changed');
  };

  let opening: Promise<IDBDatabase | null> | undefined;
  let memory: ProgressStore | undefined;
  /** IndexedDB refused for a reason that may leave data behind (blocked, newer version). */
  let dataMayRemain = false;
  let failedWrite = false;

  function open(): Promise<IDBDatabase | null> {
    opening ??= new Promise<IDBDatabase | null>((resolve) => {
      let settled = false;
      const fail = (reason: unknown) => {
        if (settled) return;
        settled = true;
        console.warn('progress: IndexedDB is not available, nothing will be kept:', reason);
        const error = reason as { name?: string } | undefined;
        dataMayRemain = error?.name !== 'SecurityError' && error?.name !== 'InvalidStateError';
        memory = createMemoryStore();
        memory.subscribe(notify);
        resolve(null);
        notify();
      };
      let timer: ReturnType<typeof setTimeout> | undefined;
      try {
        const factory = options.factory ?? globalThis.indexedDB;
        if (!factory) return fail({ name: 'SecurityError' });
        const r = factory.open(name, migrations.length);
        timer = setTimeout(() => fail({ name: 'TimeoutError' }), timeoutMs);
        r.onupgradeneeded = (event) => {
          for (const step of migrations.slice(event.oldVersion)) step(r.result, r.transaction!);
        };
        r.onsuccess = () => {
          clearTimeout(timer);
          const db = r.result;
          if (settled) return db.close();
          settled = true;
          db.onversionchange = () => {
            db.close();
            opening = undefined;
            (options.onStale ?? (() => globalThis.location?.reload()))();
          };
          resolve(db);
        };
        r.onerror = (event) => {
          event.preventDefault();
          clearTimeout(timer);
          fail(r.error);
        };
      } catch (error) {
        clearTimeout(timer);
        fail(error);
      }
    });
    return opening;
  }

  /** One transaction: `work` only queues requests, the result is there once it has committed. */
  async function run<T>(db: IDBDatabase, stores: string[], mode: IDBTransactionMode, work: (tx: IDBTransaction) => () => T): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const tx = db.transaction(stores, mode);
      let result: () => T;
      tx.oncomplete = () => resolve(result());
      tx.onabort = () => reject(tx.error ?? new Error('transaction aborted'));
      try {
        result = work(tx);
      } catch (error) {
        tx.abort();
        reject(error);
      }
    });
  }

  async function read<T>(store: string, key: string | null, fromMemory: (m: ProgressStore) => Promise<T>, pick: (values: unknown) => T): Promise<T> {
    const db = await open();
    if (!db) return fromMemory(memory!);
    const value = await run(db, [store], 'readonly', (tx) => {
      const s = tx.objectStore(store);
      const r = key === null ? s.getAll() : s.get(key);
      return () => r.result as unknown;
    });
    return pick(value);
  }

  async function keysOf(store: string, childId: string): Promise<string[]> {
    const db = (await open())!;
    const keys = await run(db, [store], 'readonly', (tx) => {
      const r = tx.objectStore(store).getAllKeys();
      return () => r.result as string[];
    });
    return keys.filter((k) => k.startsWith(`${childId}/`)).map((k) => k.slice(childId.length + 1));
  }

  /**
   * A write of one child. It is dropped when that child is not the profile of this browser any
   * more: a tab left open must not bring deleted data back.
   */
  async function writeChild(store: string, childId: string, work: (s: IDBObjectStore) => void): Promise<boolean> {
    const db = (await open())!;
    let written = false;
    try {
      await run(db, ['profile', store], 'readwrite', (tx) => {
        const r = tx.objectStore('profile').get(ONE);
        r.onsuccess = () => {
          const id = (r.result as ChildProfile | undefined)?.id ?? GUEST;
          if (id !== childId) return;
          written = true;
          work(tx.objectStore(store));
        };
        return () => undefined;
      });
    } catch (error) {
      // A full disk must not stop the lesson; the screens say that nothing is kept.
      console.warn(`progress: could not save ${store}:`, error);
      failedWrite = true;
      notify();
      return false;
    }
    if (written) changed();
    return written;
  }

  const flag = async (store: string, childId: string, id: string, on: boolean) => {
    await writeChild(store, childId, (s) => void (on ? s.put(true, at(childId, id)) : s.delete(at(childId, id))));
  };

  return {
    get persistent() {
      return !memory && !failedWrite;
    },
    profile: () => read('profile', ONE, (m) => m.profile(), (v) => (v as ChildProfile | undefined) ?? null),
    async saveProfile(profile) {
      const db = await open();
      if (!db) return memory!.saveProfile(profile);
      await run(db, [...db.objectStoreNames], 'readwrite', (tx) => {
        const profiles = tx.objectStore('profile');
        const before = profiles.count();
        before.onsuccess = () => {
          profiles.put(profile, ONE);
          if (before.result === 0) adoptGuest(tx, profile.id);
        };
        return () => undefined;
      });
      changed();
    },

    inProgress: (childId, lessonId) =>
      read('in_progress', at(childId, lessonId), (m) => m.inProgress(childId, lessonId), (v) => (v as AttemptProgress | undefined) ?? null),
    allInProgress: (childId) =>
      read('in_progress', null, (m) => m.allInProgress(childId), (v) => (v as AttemptProgress[]).filter((p) => p.child_id === childId)),
    async saveInProgress(progress) {
      if (!(await open())) return memory!.saveInProgress(progress);
      await writeChild('in_progress', progress.child_id, (s) => void s.put(progress, at(progress.child_id, progress.lesson_id)));
    },
    async removeInProgress(childId, lessonId) {
      if (!(await open())) return memory!.removeInProgress(childId, lessonId);
      await writeChild('in_progress', childId, (s) => void s.delete(at(childId, lessonId)));
    },

    history: (childId) =>
      read('records', null, (m) => m.history(childId), (v) => (v as AttemptRecord[]).filter((r) => r.child_id === childId)),
    async addRecord(record) {
      if (!(await open())) return memory!.addRecord(record);
      let first = false;
      const written = await writeChild('records', record.child_id, (s) => {
        const count = s.count();
        count.onsuccess = () => {
          first = count.result === 0;
          const existing = s.get(record.id);
          existing.onsuccess = () => {
            if (existing.result === undefined) s.put(record, record.id);
          };
        };
      });
      // After the first lesson there is something worth keeping: ask the browser not to evict it.
      if (written && first) void globalThis.navigator?.storage?.persist?.().catch(() => {});
    },

    async knownWords(childId) {
      if (!(await open())) return memory!.knownWords(childId);
      return keysOf('words', childId);
    },
    async setWordKnown(childId, wordId, known) {
      if (!(await open())) return memory!.setWordKnown(childId, wordId, known);
      await flag('words', childId, wordId, known);
    },
    async playHintSeen(childId, game) {
      if (!(await open())) return memory!.playHintSeen(childId, game);
      return (await keysOf('hints', childId)).includes(game);
    },
    async markPlayHintSeen(childId, game) {
      if (!(await open())) return memory!.markPlayHintSeen(childId, game);
      await flag('hints', childId, game, true);
    },
    async savedExperiments(childId) {
      if (!(await open())) return memory!.savedExperiments(childId);
      return keysOf('experiments', childId);
    },
    async setExperimentSaved(childId, lessonId, saved) {
      if (!(await open())) return memory!.setExperimentSaved(childId, lessonId, saved);
      await flag('experiments', childId, lessonId, saved);
    },

    settings: () => read('settings', ONE, (m) => m.settings(), (v) => ({ ...DEFAULTS, ...(v as Partial<Settings> | undefined) })),
    async saveSettings(change) {
      const db = await open();
      if (!db) return memory!.saveSettings(change);
      // Read and write in one transaction: two tabs never lose each other's switch.
      await run(db, ['settings'], 'readwrite', (tx) => {
        const s = tx.objectStore('settings');
        const r = s.get(ONE);
        r.onsuccess = () => void s.put({ ...DEFAULTS, ...(r.result as Partial<Settings> | undefined), ...change }, ONE);
        return () => undefined;
      });
      changed();
    },

    async clearAll() {
      const db = await open();
      if (!db) {
        if (dataMayRemain) throw new Error('IndexedDB cannot be reached: nothing was deleted');
        await memory!.clearAll();
      } else {
        const stores = [...db.objectStoreNames];
        // One transaction over every store: all of them or none.
        await run(db, stores, 'readwrite', (tx) => {
          for (const store of stores) tx.objectStore(store).clear();
          return () => undefined;
        });
        failedWrite = false;
      }
      for (const storage of ['localStorage', 'sessionStorage'] as const) {
        try {
          globalThis.window?.[storage].clear();
        } catch {
          // Blocked storage holds nothing.
        }
      }
      changed();
    },

    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    close() {
      channel?.close();
      void opening?.then((db) => db?.close());
    },
  };
}
