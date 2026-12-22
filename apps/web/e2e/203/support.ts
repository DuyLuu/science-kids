// Helpers of the SK-203 specs: make a profile through the screens, read and write the database.
import { expect, type Page } from '@playwright/test';

export async function createProfile(page: Page, { name = 'Minh', grade = 3 } = {}) {
  await page.goto('/');
  await expect(page).toHaveURL(/\/welcome\//);
  await page.getByRole('button', { name: 'Tiếp' }).click();
  await page.getByLabel('Tên gọi của bé').fill(name);
  await page.getByRole('radio', { name: 'Ếch' }).click();
  await page.getByRole('radio', { name: `Lớp ${grade}`, exact: true }).click();
  await page.getByRole('button', { name: 'Bắt đầu hành trình' }).click();
  await expect(page).toHaveURL(/\/home\//);
  await expect(page.locator('[data-topic]').first()).toBeVisible();
}

/** Run `get`/`put` on one object store of the app's database. */
export function db<T>(page: Page, store: string, op: 'all' | 'put' | 'count', value?: unknown, key?: string): Promise<T> {
  return page.evaluate(
    ({ store, op, value, key }) =>
      new Promise((resolve, reject) => {
        const open = indexedDB.open('science-kids');
        open.onerror = () => reject(open.error);
        open.onsuccess = () => {
          const tx = open.result.transaction(store, 'readwrite');
          const s = tx.objectStore(store);
          const r = op === 'all' ? s.getAll() : op === 'count' ? s.count() : s.put(value, key!);
          tx.oncomplete = () => {
            open.result.close();
            resolve(r.result as never);
          };
          tx.onabort = () => reject(tx.error);
        };
      }),
    { store, op, value, key },
  ) as Promise<T>;
}

export const STORES = ['profile', 'settings', 'in_progress', 'records', 'words', 'hints', 'experiments'];

export async function counts(page: Page) {
  const out: number[] = [];
  for (const store of STORES) out.push(await db<number>(page, store, 'count'));
  return out;
}
