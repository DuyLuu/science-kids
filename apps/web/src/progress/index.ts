// SK-203 replaces the body of `createProgressStore` with the IndexedDB store. One per page
// (services.tsx).
import { createMemoryStore } from './memory.ts';
import type { ProgressStore } from './types.ts';

export const createProgressStore = (): ProgressStore => createMemoryStore();
