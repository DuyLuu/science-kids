// The app's words: the iOS catalogue (generated/strings.json), the keys of the shared web screens
// (web.json: loading, errors, old browser) and one `features/<name>/strings.json` per feature. Pure; React bindings are in react.tsx.
import generated from './generated/strings.json' with { type: 'json' };
import web from './web.json' with { type: 'json' };
import collection from '../features/collection/strings.json' with { type: 'json' };
import credits from '../features/credits/strings.json' with { type: 'json' };
import home from '../features/home/strings.json' with { type: 'json' };
import learn from '../features/learn/strings.json' with { type: 'json' };
import lesson from '../features/lesson/strings.json' with { type: 'json' };
import nav from '../features/nav/strings.json' with { type: 'json' };
import onboarding from '../features/onboarding/strings.json' with { type: 'json' };
import play from '../features/play/strings.json' with { type: 'json' };
import quiz from '../features/quiz/strings.json' with { type: 'json' };
import reward from '../features/reward/strings.json' with { type: 'json' };
import scene from '../features/scene/strings.json' with { type: 'json' };
import scientist from '../features/scientist/strings.json' with { type: 'json' };
import settings from '../features/settings/strings.json' with { type: 'json' };
import topic from '../features/topic/strings.json' with { type: 'json' };

export type Lang = 'en' | 'vi';
export interface Plural { arg: number; one?: string; other: string; [category: string]: string | number | undefined }
export type Value = string | { text: string; plurals: Record<string, Plural> };
export type Catalog = Record<string, { en: Value; vi: Value }>;
export type Params = readonly (string | number)[];

export function mergeCatalogs(parts: Record<string, Catalog>): Catalog {
  const out: Catalog = {};
  const from: Record<string, string> = {};
  for (const [name, part] of Object.entries(parts)) {
    for (const [key, value] of Object.entries(part)) {
      if (key in out) throw new Error(`i18n: khoá "${key}" có ở cả ${from[key]} và ${name}`);
      out[key] = value;
      from[key] = name;
    }
  }
  return out;
}

export const catalog: Catalog = mergeCatalogs({
  generated: generated as Catalog,
  web,
  collection, credits, home, learn, lesson, nav, onboarding, play, quiz, reward, scene, scientist, settings, topic,
});

const locale = (lang: Lang) => (lang === 'vi' ? 'vi-VN' : 'en-GB');

const fill = (text: string, lang: Lang, params: Params) =>
  text.replace(/\{(\d+)\}/g, (m, i) => {
    const value = params[Number(i)];
    return value === undefined ? m : typeof value === 'number' ? value.toLocaleString(locale(lang)) : value;
  });

export function format(value: Value, lang: Lang, params: Params = []): string {
  if (typeof value === 'string') return fill(value, lang, params);
  const text = value.text.replace(/\{([A-Za-z_]\w*)\}/g, (m, name: string) => {
    const plural = value.plurals[name];
    if (!plural) return m;
    const category = new Intl.PluralRules(locale(lang)).select(Number(params[plural.arg]));
    const form = plural[category];
    return typeof form === 'string' ? form : plural.other;
  });
  return fill(text, lang, params);
}

const warned = new Set<string>();

/** A missing key shows as itself (and is logged once), never crashes. */
export function translate(key: string, lang: Lang, params?: Params): string {
  const entry = catalog[key];
  if (entry) return format(entry[lang], lang, params);
  if (!warned.has(key)) {
    warned.add(key);
    console.warn(`i18n: không có khoá ${key}`);
  }
  return key;
}
