// The store of the page (services.tsx makes one). Without IndexedDB (the server render of the
// export, an old test runner) it is the memory store; in a browser that blocks it, idb.ts falls back.
import { createIdbStore } from './idb.ts';
import { createMemoryStore } from './memory.ts';
import type { ProgressStore } from './types.ts';

export const createProgressStore = (): ProgressStore =>
  typeof window === 'undefined' ? createMemoryStore() : createIdbStore();
