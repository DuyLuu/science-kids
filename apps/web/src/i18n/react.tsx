'use client';

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, type ReactNode } from 'react';
import { translate, type Lang, type Params } from './index.ts';

const LangContext = createContext<Lang | null>(null);

const deviceLang = (): Lang => (navigator.languages?.[0]?.toLowerCase().startsWith('vi') ? 'vi' : 'en');
const subscribe = (changed: () => void) => {
  window.addEventListener('languagechange', changed);
  return () => window.removeEventListener('languagechange', changed);
};

/**
 * The language of the app's own words. Without `lang` it follows the browser (outside lessons,
 * like iOS follows the device); a lesson passes `lessonLang(languageMode)`.
 */
export function I18nProvider({ lang, children }: { lang?: Lang; children: ReactNode }) {
  const device = useSyncExternalStore(subscribe, deviceLang, () => 'vi' as const);
  const value = lang ?? device;
  useEffect(() => {
    document.documentElement.lang = value;
  }, [value]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = (): Lang => useContext(LangContext) ?? 'vi';

/** `t(key, params)`: `params` fill `{0}`, `{1}`… and pick plurals. */
export function useT() {
  const lang = useLang();
  return useCallback((key: string, params?: Params) => translate(key, lang, params), [lang]);
}
