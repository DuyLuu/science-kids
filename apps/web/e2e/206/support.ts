import { expect, type Locator, type Page } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';
import { setProfile, watch } from '../204/helpers.ts';

export { setProfile, watch };

interface Block {
  type: 'sort_into_groups' | 'arrange_board';
  layout?: string;
  groups?: { key: string }[];
  items?: { key: string; group: string; label: { en: string; vi: string } }[];
  slots?: { key: string; answer: string }[];
  cards?: { key: string; label: { en: string; vi: string } }[];
  fixed?: string[];
}

export const games = readdirSync('.content/v1/lessons').sort().map((name) => {
  const { lesson, topic } = JSON.parse(readFileSync(`.content/v1/lessons/${name}`, 'utf8'));
  const block = (lesson.play as Block[] | Block | undefined);
  const play = (Array.isArray(block) ? block : block ? [block] : []).find((b) => b.type === 'sort_into_groups' || b.type === 'arrange_board');
  return { id: lesson.id as string, age: topic.age_group as 'explorer' | 'discoverer' | 'scientist', block: play!, quiz: lesson.quiz as (Block & { format: string; key: string })[] };
});
export type Game = (typeof games)[number];

export const oneBasket = () => games.find((g) => g.age === 'explorer' && g.block.type === 'sort_into_groups' && g.block.groups!.length === 3)!;
export const allBaskets = () => games.find((g) => g.age === 'discoverer' && g.block.type === 'sort_into_groups' && g.block.groups!.length === 3)!;
export const board = (layout: string, age?: Game['age']) =>
  games.find((g) => g.block.type === 'arrange_board' && g.block.layout === layout && (age ? g.age === age : true))!;

export async function open(page: Page, game: Game, step = 'play') {
  await page.goto(`/lesson/?id=${game.id}&step=${step}`);
  await expect(page.getByTestId(step === 'play' ? 'play' : 'question')).toBeVisible({ timeout: 30_000 });
  if (step === 'play') await expect(page.getByTestId('play')).toBeVisible();
}

/** What the store holds of this lesson: the engine's own progress. */
export const saved = (page: Page, lesson: string) =>
  page.evaluate(async (id) => {
    const db = await new Promise<IDBDatabase>((resolve) => {
      const request = indexedDB.open('science-kids');
      request.onsuccess = () => resolve(request.result);
    });
    const all = await new Promise<{ lesson_id: string; sort_placed?: { item: string; group: string }[]; arrange_placed?: Record<string, string> }[]>((resolve) => {
      const request = db.transaction('in_progress').objectStore('in_progress').getAll();
      request.onsuccess = () => resolve(request.result);
    });
    db.close();
    return all.find((p) => p.lesson_id === id);
  }, lesson);

export type How = 'drag' | 'touch' | 'tap' | 'keys';

const middle = async (target: Locator) => {
  await target.scrollIntoViewIfNeeded();
  const box = (await target.boundingBox())!;
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
};

export async function mouseDrag(page: Page, from: Locator, to: Locator | { x: number; y: number }) {
  const a = await middle(from);
  const b = 'x' in to ? to : await middle(to);
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  await page.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: 4 });
  await page.mouse.move(b.x, b.y, { steps: 4 });
  await page.mouse.up();
}

/**
 * Brings the whole of a card on screen. The cards are shuffled, and in the strip of a phone the usual
 * scroll may leave one half outside: its middle is then on the very edge, and a touch there misses it.
 */
export const reach = async (target: Locator) => {
  await target.scrollIntoViewIfNeeded();
  await target.evaluate((el) => el.scrollIntoView({ block: 'nearest', inline: 'start' }));
};

/** A finger (CDP): `hold` waits before moving, as on a page that scrolls. */
export async function touchDrag(page: Page, from: Locator, to: Locator | { x: number; y: number }, hold = 300) {
  await reach(from);
  const client = await page.context().newCDPSession(page);
  const a = (await from.boundingBox())!;
  const start = { x: a.x + a.width / 2, y: a.y + a.height / 2 };
  const b = 'x' in to ? to : await to.boundingBox().then((box) => ({ x: box!.x + box!.width / 2, y: box!.y + box!.height / 2 }));
  await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [start] });
  await page.waitForTimeout(hold);
  for (let i = 1; i <= 8; i++) {
    await client.send('Input.dispatchTouchEvent', {
      type: 'touchMove', touchPoints: [{ x: start.x + ((b.x - start.x) * i) / 8, y: start.y + ((b.y - start.y) * i) / 8 }],
    });
    await page.waitForTimeout(16);
  }
  await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await client.detach();
}

/** Tab until the wanted element has the focus, as a child would. */
export async function tabTo(page: Page, target: Locator) {
  for (let i = 0; i < 60; i++) {
    if (await target.evaluate((el) => el === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('Tab never reached the element');
}

export const sweepDone = (page: Page) => expect(page.getByTestId('play')).toHaveAttribute('data-done', 'true', { timeout: 30_000 });
