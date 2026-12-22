import { expect, type Page } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';

export const lessons = readdirSync('.content/v1/lessons').sort().map((name) => {
  const { lesson, topic, assets } = JSON.parse(readFileSync(`.content/v1/lessons/${name}`, 'utf8'));
  return { id: lesson.id as string, lesson, topic, assets, age: topic.age_group as 'explorer' | 'discoverer' | 'scientist' };
});

export type Sample = (typeof lessons)[number];

const block = (s: Sample, type: string) => s.lesson.learn.find((b: { type: string }) => b.type === type);

/** A lesson of this age with "Bé có biết?" on its first page and no scene. */
export const sample = (age: Sample['age']) =>
  lessons.find((s) => s.age === age && block(s, 'explore_groups')?.groups[0].fact && !block(s, 'motion_scene'))!;

export function watch(page: Page) {
  const problems: string[] = [];
  page.on('console', (m) => {
    // The dev server preloads CSS it has not used yet; the export does not.
    if (['error', 'warning'].includes(m.type()) && !m.text().includes('preloaded using link preload')) problems.push(m.text().slice(0, 300));
  });
  page.on('pageerror', (e) => problems.push(e.message));
  return problems;
}

/** Counts the buffer sources that sound at one moment, beside the player's own numbers. */
export async function countSources(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { __sources: { now: number; max: number; started: number } };
    w.__sources = { now: 0, max: 0, started: 0 };
    const { start, stop } = AudioBufferSourceNode.prototype;
    AudioBufferSourceNode.prototype.start = function (this: AudioBufferSourceNode, ...args) {
      // The unlock's empty buffer is not a voice.
      if (this.buffer && this.buffer.length > 1) {
        const node = this as AudioBufferSourceNode & { over?: () => void };
        let done = false;
        node.over = () => {
          if (done) return;
          done = true;
          w.__sources.now--;
        };
        node.addEventListener('ended', node.over);
        w.__sources.started++;
        w.__sources.now++;
        w.__sources.max = Math.max(w.__sources.max, w.__sources.now);
      }
      return start.apply(this, args);
    };
    AudioBufferSourceNode.prototype.stop = function (this: AudioBufferSourceNode & { over?: () => void }, ...args) {
      this.over?.();
      return stop.apply(this, args);
    };
  });
}

export const sources = (page: Page) =>
  page.evaluate(() => (window as unknown as { __sources: { now: number; max: number; started: number } }).__sources);

interface Stats {
  sounded: string[];
  finished: string[];
  interrupted: string[];
  heard: string[];
  failed: string[];
  maxPlaying: number;
  times: { hash: string; id: string; start: number; end: number }[];
}
export const stats = (page: Page) => page.evaluate(() => (window as unknown as { __skSpeech: Stats }).__skSpeech);

export const start = (page: Page) => page.getByTestId('lesson-start').getByRole('button', { name: /Bắt đầu bài|Start the lesson/ }).click();
export const next = (page: Page) => page.getByTestId('lesson-next');
export const pageBar = (page: Page) => page.getByTestId('lesson-page');
export const step = (page: Page) => page.getByTestId('lesson-step');

export async function pageNumber(page: Page): Promise<[number, number]> {
  const label = (await pageBar(page).getAttribute('aria-label'))!;
  const [n, of] = label.match(/\d+/g)!.map(Number);
  return [n!, of!];
}

/** Writes the profile the app reads (the store's own tables). */
export async function setProfile(page: Page, profile: { language_mode: string; voice_mode: string; age_group: string }) {
  await page.goto('/lesson/?id=none');
  await expect(page.getByRole('heading').first()).toBeVisible();
  await page.evaluate(async (p) => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const open = indexedDB.open('science-kids', 1);
      open.onupgradeneeded = () => {
        for (const name of ['profile', 'settings', 'in_progress', 'records', 'words', 'hints', 'experiments']) {
          open.result.createObjectStore(name);
        }
      };
      open.onsuccess = () => resolve(open.result);
      open.onerror = () => reject(open.error);
    });
    await new Promise<void>((resolve) => {
      const tx = db.transaction('profile', 'readwrite');
      tx.objectStore('profile').put(
        { id: '11111111-1111-4111-8111-111111111111', name: 'Na', avatar: 'ca', grade: 2, created_at: '2026-12-22T00:00:00Z', ...p },
        'one',
      );
      tx.oncomplete = () => resolve();
    });
    db.close();
  }, profile);
}
