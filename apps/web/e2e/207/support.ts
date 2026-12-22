// Helpers of the SK-207 specs: a lesson one press from its end (made by the engine), records and
// screens.
import { expect, type Page } from '@playwright/test';
import { createSession, questionStatus, reduce, type SessionAction, type SessionState, type Try } from '@science-kids/lesson-engine';
import { readFileSync } from 'node:fs';
import { db } from '../203/support.ts';

const read = (path: string) => JSON.parse(readFileSync(`.content/v1/${path}`, 'utf8'));
export const index = read('index.json');
export const lessonFile = (id: string) => read(`lessons/${id}.json`);
export const topicFile = (key: string) => read(`topics/${key}.json`);
export type Age = 'explorer' | 'discoverer' | 'scientist';
export const GRADE: Record<Age, number> = { explorer: 1, discoverer: 3, scientist: 5 };
export const topicsOf = (age: Age): { key: string; lessons: { id: string; title: { vi: string; en: string } }[] }[] =>
  index.groups.find((g: any) => g.age_group === age).topics;

const plain = (id: string) => {
  const { lesson } = lessonFile(id);
  return !!lesson.reward.collectible && [...lesson.quiz, ...lesson.warmup].every((q: any) => q.format !== 'arrange_board');
};

/** A lesson followed by another in its topic, and the last lesson of a topic. */
export function pick(age: Age) {
  const topic = topicsOf(age).find((t) => t.lessons.length > 2 && plain(t.lessons[0]!.id))!;
  const last = topicsOf(age).find((t) => plain(t.lessons.at(-1)!.id))!;
  return { topic, id: topic.lessons[0]!.id, nextId: topic.lessons[1]!.id, lastId: last.lessons.at(-1)!.id };
}

export const childOf = async (page: Page) => (await db<{ id: string }[]>(page, 'profile', 'all'))[0]!.id;

function tryOf(i: any, right: boolean): Try {
  const wrong = (all: string[], good: string[]) => all.find((k) => !good.includes(k))!;
  if (i.format === 'single_choice' || i.format === 'picture_bar_chart') {
    const options = i.options ?? i.chart.bars;
    const good = options.filter((o: any) => o.correct).map((o: any) => o.key);
    return { selected: right ? (good[0] ?? options[0].key) : wrong(options.map((o: any) => o.key), good) };
  }
  if (i.format === 'multi_choice') {
    const good = i.options.filter((o: any) => o.correct).map((o: any) => o.key);
    return { selected: right ? good : [wrong(i.options.map((o: any) => o.key), good)] };
  }
  if (i.format === 'true_false') return { value: right ? i.answer : !i.answer };
  if (i.format === 'order_sequence') {
    const order = i.items.map((x: any) => x.key);
    return { order: right ? order : [...order].reverse() };
  }
  const others = i.bank.map((b: any) => b.key).filter((k: string) => !i.answers.includes(k));
  return { filled: right ? i.answers : i.answers.map((_: string, n: number) => others[n] ?? [...i.answers].reverse()[n]) };
}

/** Puts an attempt with every question answered, standing on the last quiz question. */
export async function almostDone(page: Page, age: Age, lessonId: string, right = true) {
  const childId = await childOf(page);
  const { lesson } = lessonFile(lessonId);
  const now = await page.evaluate(() => Date.now());
  let s: SessionState = createSession(lesson, index.rules[age], {
    attemptId: crypto.randomUUID(), childId, ageGroup: age, timeZone: 'Asia/Ho_Chi_Minh', now,
  });
  const act = (a: SessionAction) => { s = reduce(s, { ...a, now }); };
  for (const phase of ['warmup', 'quiz'] as const) {
    for (const item of phase === 'warmup' ? s.content.warmup : s.content.quiz) {
      const i = item as any;
      for (let t = 0; t < 4 && questionStatus(s, phase, item).kind !== 'done'; t++) {
        act({ type: 'submit', phase, key: i.key, try: tryOf(i, right) });
      }
      expect(questionStatus(s, phase, item).kind, `${phase} ${i.key} ${i.format}`).toBe('done');
    }
  }
  for (const g of s.content.explore?.groups ?? []) act({ type: 'select_group', key: g.key });
  const progress = { ...s.progress, step: { name: 'quiz', index: s.content.quiz.length - 1 }, play_completed: true };
  await db(page, 'in_progress', 'put', progress, `${childId}/${lessonId}`);
}

export const next = (page: Page) => page.getByTestId('lesson-next');

/** From the topic-less deep link to Thưởng, through the last question and Tổng kết. */
export async function toReward(page: Page, lessonId: string) {
  await page.goto(`/lesson/?id=${lessonId}`);
  const start = page.getByTestId('lesson-start').getByRole('button', { name: /Bắt đầu bài|Start the lesson|Học tiếp|Continue/ });
  await expect(page.getByTestId('lesson-step').or(page.getByTestId('lesson-start'))).toBeVisible();
  if (await start.count()) await start.click();
  const step = page.getByTestId('lesson-step');
  for (let guard = 0; guard < 8; guard++) {
    await page.waitForTimeout(700);
    if ((await step.getAttribute('data-step')) === 'reward') break;
    // Scientist's steps still waiting for SK-210 are placeholder cards with "Sau".
    const placeholder = step.getByRole('button', { name: 'Sau', exact: true });
    await ((await placeholder.count()) ? placeholder : next(page)).click();
  }
  await expect(page.getByTestId('reward')).toBeVisible();
  await page.waitForTimeout(700);
}

export interface Row { id: string; child_id: string; lesson_id: string; stars: number; xp: number; score: number; local_date: string }
export const records = (page: Page) => db<Row[]>(page, 'records', 'all');

/** A lesson done on `local_date`, written straight into the store. */
export async function seed(page: Page, lessonId: string, local_date: string, stars = 2) {
  const child_id = await childOf(page);
  const id = crypto.randomUUID();
  const at = `${local_date}T03:00:00.000Z`;
  await db(page, 'records', 'put', {
    id, child_id, lesson_id: lessonId, started_at: at, completed_at: at, score: 5, max_score: 6, duration_s: 60,
    xp: 60, stars, local_date, answers: [],
  }, `${child_id}/${id}`);
}

export const noSideScroll = async (page: Page) =>
  expect(await page.evaluate(() => {
    const wide = [document.documentElement, ...document.querySelectorAll('main, [data-testid=reward] > div, dialog')];
    return wide.filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.tagName + '.' + e.className);
  })).toEqual([]);

export async function seriousAxe(page: Page) {
  await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
  return page.evaluate(async () => {
    const found = await (window as any).axe.run(document, { resultTypes: ['violations'] });
    return found.violations
      .filter((v: any) => ['serious', 'critical'].includes(v.impact))
      .map((v: any) => `${v.id}: ${v.nodes.slice(0, 3).map((n: any) => n.target.join(' ')).join(', ')}`);
  });
}
