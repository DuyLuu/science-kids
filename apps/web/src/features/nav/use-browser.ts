'use client';

// What this browser remembers, read again after every change (this tab's or another's).
import type { AttemptProgress, AttemptRecord } from '@science-kids/lesson-engine';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useSyncExternalStore } from 'react';
import type { ChildProfile, ProgressStore, Settings } from '../../progress/types.ts';
import { useProgressStore } from '../../services.tsx';

export interface BrowserData {
  profile: ChildProfile | null;
  settings: Settings;
  history: AttemptRecord[];
  open: AttemptProgress[];
  savedExperiments: string[];
  persistent: boolean;
}

async function load(store: ProgressStore): Promise<BrowserData> {
  const [profile, settings] = await Promise.all([store.profile(), store.settings()]);
  const [history, open, savedExperiments] = profile
    ? await Promise.all([store.history(profile.id), store.allInProgress(profile.id), store.savedExperiments(profile.id)])
    : [[], [], []];
  return { profile, settings, history, open, savedExperiments, persistent: store.persistent };
}

/** `undefined` until the store has answered. */
export function useBrowserData(): BrowserData | undefined {
  const store = useProgressStore();
  const [data, setData] = useState<BrowserData>();
  useEffect(() => {
    let turn = 0;
    let live = true;
    const read = () => {
      const mine = ++turn;
      load(store).then(
        (next) => live && mine === turn && setData(next),
        (error) => console.warn('progress:', error),
      );
    };
    read();
    const stop = store.subscribe(read);
    return () => {
      live = false;
      stop();
    };
  }, [store]);
  return data;
}

/** A screen of the child: without a profile there is nothing to show, so `/welcome`. */
export function useChild(): (BrowserData & { profile: ChildProfile }) | undefined {
  const data = useBrowserData();
  const router = useRouter();
  const missing = data !== undefined && data.profile === null;
  useEffect(() => {
    if (missing) router.replace('/welcome/');
  }, [missing, router]);
  return data?.profile ? (data as BrowserData & { profile: ChildProfile }) : undefined;
}

export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (changed) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', changed);
      return () => list.removeEventListener('change', changed);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
