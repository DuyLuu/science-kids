import { expect, type Page } from '@playwright/test';
import { rulesForFormat, type Rules, type Try } from '@science-kids/lesson-engine';
import { readFileSync } from 'node:fs';
import { lessons, setProfile, watch, type Sample } from '../204/helpers.ts';

export { lessons, watch, type Sample };

export const index = JSON.parse(readFileSync('.content/v1/index.json', 'utf8'));
export type Phase = 'warmup' | 'quiz';
export interface At {
  sample: Sample;
  phase: Phase;
  n: number;
}

export const byId = (prefix: string) => lessons.find((l) => l.id.startsWith(prefix))!;
export const at = (prefix: string, phase: Phase, n: number): At => ({ sample: byId(prefix), phase, n });
export const itemOf = ({ sample, phase, n }: At) => sample.lesson[phase][n];
export const rulesOf = ({ sample }: At, format: string) => rulesForFormat(index.rules[sample.age] as Rules, format);

export const question = (page: Page) => page.getByTestId('question');

export async function profile(page: Page, age: Sample['age'], language_mode = 'bilingual') {
  await setProfile(page, { language_mode, voice_mode: 'en', age_group: age });
}

/** Watches the console from here on: the profile page's made-up lesson id logs a 404 by design. */
export async function watched(page: Page, age: Sample['age']) {
  await profile(page, age);
  await page.goto('about:blank');
  return watch(page);
}

export async function openQuestion(page: Page, where: At) {
  await page.goto(`/lesson/?id=${where.sample.id}&step=${where.phase}:${where.n}`);
  await expect(question(page)).toHaveAttribute('data-key', itemOf(where).key);
}

/** Every value of one of the app's tables. */
export const table = <T>(page: Page, name: string) =>
  page.evaluate(async (store) => {
    const db = await new Promise<IDBDatabase>((resolve) => {
      const open = indexedDB.open('science-kids');
      open.onsuccess = () => resolve(open.result);
    });
    const all = await new Promise<unknown[]>((resolve) => {
      const get = db.transaction(store).objectStore(store).getAll();
      get.onsuccess = () => resolve(get.result);
    });
    db.close();
    return all;
  }, name) as Promise<T[]>;

export async function triesStored(page: Page, where: At): Promise<Try[]> {
  const saved = await table<{ lesson_id: string; warmup_tries: Record<string, Try[]>; quiz_tries: Record<string, Try[]> }>(page, 'in_progress');
  const progress = saved.find((p) => p.lesson_id === where.sample.id);
  return progress?.[`${where.phase}_tries`][itemOf(where).key] ?? [];
}

const option = (page: Page, key: string) => page.locator(`[data-testid=question] [data-option="${key}"]`).first();
const open = async (page: Page, key: string) => (await option(page, key).getAttribute('aria-disabled')) !== 'true';
/** The result is on screen or a try is left: the name beat is over. */
const settled = (page: Page) => expect(question(page)).toHaveAttribute('data-status', /retry|done/);

/** A question a press opened takes no answer at once. */
export const ready = (page: Page) => expect(question(page)).not.toHaveAttribute('data-settling');

/** One try, right or wrong, by taps. */
export async function answer(page: Page, where: At, right: boolean) {
  await ready(page);
  const item = itemOf(where);
  const before = (await triesStored(page, where)).length;
  if (item.format === 'true_false') {
    await option(page, String(right ? item.answer : !item.answer)).click();
  } else if (item.format === 'single_choice' || item.format === 'picture_bar_chart') {
    const picks = item.options.filter((o: { correct: boolean }) => o.correct === right);
    for (const o of picks) {
      if (await open(page, o.key)) {
        await option(page, o.key).click();
        break;
      }
    }
  } else if (item.format === 'multi_choice') {
    const good = item.options.filter((o: { correct: boolean }) => o.correct).map((o: { key: string }) => o.key);
    const chosen: string[] = [];
    for (const o of item.options) if ((await option(page, o.key).getAttribute('aria-checked')) === 'true') chosen.push(o.key);
    let extra = '';
    if (!right) for (const o of item.options) if (!o.correct && (await open(page, o.key))) extra = o.key;
    for (const key of right ? good : [good[0], extra]) if (!chosen.includes(key)) await option(page, key).click();
    // After a wrong try the button may wait a moment.
    const check = page.getByTestId('question-check');
    await expect(check).not.toHaveAttribute('aria-disabled');
    await check.click();
  } else if (item.format === 'fill_blank_bank') {
    const keys: string[] = [...item.answers];
    if (!right) {
      for (const w of item.bank) {
        if (!item.answers.includes(w.key) && (await open(page, w.key))) {
          keys[0] = w.key;
          break;
        }
      }
    }
    for (const key of keys) await option(page, key).click();
  } else if (item.format === 'order_sequence') {
    const order: string[] = right ? item.answer : [...item.answer].reverse();
    for (const key of order) if (await option(page, key).count()) await option(page, key).click();
  }
  await expect.poll(async () => (await triesStored(page, where)).length).toBe(before + 1);
  await settled(page);
}
