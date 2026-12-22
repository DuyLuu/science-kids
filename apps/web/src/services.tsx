'use client';

// The one `Speech` and the one `ProgressStore` of the page. CONTRACT (locked): the implementations
// are swapped in audio/index.ts and progress/index.ts, not here.
import { createContext, useCallback, useContext, useState, useSyncExternalStore, type ReactNode } from 'react';
import { createSpeech } from './audio/index.ts';
import type { Speech } from './audio/types.ts';
import { createProgressStore } from './progress/index.ts';
import type { ProgressStore } from './progress/types.ts';

const Services = createContext<{ speech: Speech; store: ProgressStore } | null>(null);

export function ServicesProvider({ children }: { children: ReactNode }) {
  // Lazy: the export renders this once without a browser, where neither does anything.
  const [services] = useState(() => ({ speech: createSpeech(), store: createProgressStore() }));
  return <Services.Provider value={services}>{children}</Services.Provider>;
}

function useServices() {
  const services = useContext(Services);
  if (!services) throw new Error('ServicesProvider is missing');
  return services;
}

export const useSpeech = (): Speech => useServices().speech;
/** `speaking` and `unlocked` of the page's `Speech`, redrawn when they change. */
export function useSpeechState(): { speaking: string | null; unlocked: boolean } {
  const { speech } = useServices();
  const subscribe = useCallback((changed: () => void) => speech.subscribe(changed), [speech]);
  return {
    speaking: useSyncExternalStore(subscribe, () => speech.speaking, () => null),
    unlocked: useSyncExternalStore(subscribe, () => speech.unlocked, () => false),
  };
}

export const useProgressStore = (): ProgressStore => useServices().store;

const reducedQuery = '(prefers-reduced-motion: reduce)';

export const useReducedMotion = (): boolean =>
  useSyncExternalStore(
    (changed) => {
      const query = window.matchMedia(reducedQuery);
      query.addEventListener('change', changed);
      return () => query.removeEventListener('change', changed);
    },
    () => window.matchMedia(reducedQuery).matches,
    () => false,
  );
