// The store in memory: what SK-203 falls back to when IndexedDB is blocked.
import type { AttemptProgress, AttemptRecord } from '@science-kids/lesson-engine';
import type { ChildProfile, ProgressStore, Settings } from './types.ts';

const DEFAULTS: Settings = { auto_read: true };
const at = (childId: string, id: string) => `${childId}/${id}`;

export function createMemoryStore(): ProgressStore {
  let profile: ChildProfile | null = null;
  let settings: Settings = { ...DEFAULTS };
  const open = new Map<string, AttemptProgress>();
  const records = new Map<string, AttemptRecord>();
  const words = new Set<string>();
  const experiments = new Set<string>();
  const hints = new Set<string>();
  const listeners = new Set<() => void>();
  const changed = () => listeners.forEach((l) => l());
  const toggle = (set: Set<string>, key: string, on: boolean) => {
    if (set.has(key) === on) return;
    if (on) set.add(key);
    else set.delete(key);
    changed();
  };
  const of = (set: Set<string>, childId: string) =>
    [...set].filter((k) => k.startsWith(`${childId}/`)).map((k) => k.slice(childId.length + 1));

  return {
    persistent: false,
    profile: async () => structuredClone(profile),
    saveProfile: async (next) => {
      const first = profile === null;
      profile = structuredClone(next);
      // The first profile takes what was saved before it (idb.ts does the same).
      if (first) {
        for (const r of records.values()) if (r.child_id === 'guest') r.child_id = next.id;
        for (const [key, p] of open) {
          if (p.child_id !== 'guest') continue;
          open.delete(key);
          open.set(at(next.id, p.lesson_id), { ...p, child_id: next.id });
        }
        for (const set of [words, hints, experiments]) {
          for (const key of [...set]) {
            if (!key.startsWith('guest/')) continue;
            set.delete(key);
            set.add(at(next.id, key.slice('guest/'.length)));
          }
        }
      }
      changed();
    },
    inProgress: async (childId, lessonId) => structuredClone(open.get(at(childId, lessonId)) ?? null),
    allInProgress: async (childId) => structuredClone([...open.values()].filter((p) => p.child_id === childId)),
    saveInProgress: async (p) => { open.set(at(p.child_id, p.lesson_id), structuredClone(p)); changed(); },
    removeInProgress: async (childId, lessonId) => { if (open.delete(at(childId, lessonId))) changed(); },
    history: async (childId) => structuredClone([...records.values()].filter((r) => r.child_id === childId)),
    addRecord: async (record) => { if (!records.has(record.id)) { records.set(record.id, structuredClone(record)); changed(); } },
    knownWords: async (childId) => of(words, childId),
    setWordKnown: async (childId, wordId, known) => toggle(words, at(childId, wordId), known),
    playHintSeen: async (childId, game) => hints.has(at(childId, game)),
    markPlayHintSeen: async (childId, game) => toggle(hints, at(childId, game), true),
    savedExperiments: async (childId) => of(experiments, childId),
    setExperimentSaved: async (childId, lessonId, saved) => toggle(experiments, at(childId, lessonId), saved),
    settings: async () => ({ ...settings }),
    saveSettings: async (change) => { settings = { ...settings, ...change }; changed(); },
    clearAll: async () => {
      profile = null;
      settings = { ...DEFAULTS };
      for (const c of [open, records, words, experiments, hints]) c.clear();
      changed();
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
