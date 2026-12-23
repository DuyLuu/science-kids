// SK-208 phần B: đưa app vào một trạng thái mà không phải bấm cả bài (bản debug).
import { expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { createSession, reduce, questionStatus, type SessionAction, type SessionState, type Try } from '@science-kids/lesson-engine';
import { lessons, setProfile, type Sample } from '../204/helpers.ts';
import { db } from '../203/support.ts';

export const index = JSON.parse(readFileSync('.content/v1/index.json', 'utf8'));
export const PROFILE_ID = '11111111-1111-4111-8111-111111111111';
export const byId = (prefix: string) => lessons.find((l) => l.id.startsWith(prefix))!;

export function rightTry(i: any): Try {
  switch (i.format) {
    case 'single_choice':
    case 'picture_bar_chart': return { selected: i.options.find((o: any) => o.correct).key };
    case 'multi_choice': return { selected: i.options.filter((o: any) => o.correct).map((o: any) => o.key) };
    case 'true_false': return { value: i.answer };
    case 'order_sequence': return { order: i.answer };
    case 'fill_blank_bank': return { filled: i.answers };
    default: return { board: Object.fromEntries(i.slots.map((s: any) => [s.key, s.answer])) };
  }
}

export async function autoRead(page: Page, on: boolean) {
  await db(page, 'settings', 'put', { auto_read: on }, 'one');
}

export async function profile(page: Page, age: Sample['age'], language_mode = 'bilingual') {
  await setProfile(page, { language_mode, voice_mode: 'both', age_group: age });
}

/** A finished lesson in the history: every answer right, finished by the app itself on `&step=reward`. */
export async function complete(page: Page, sample: Sample) {
  const now = Date.now();
  let s: SessionState = createSession(sample.lesson, index.rules[sample.age], {
    attemptId: '22222222-2222-4222-8222-222222222222', childId: PROFILE_ID, ageGroup: sample.age, timeZone: 'Asia/Ho_Chi_Minh', now,
  });
  const act = (a: SessionAction) => { s = reduce(s, { ...a, now }); };
  for (const phase of ['warmup', 'quiz'] as const) {
    for (const item of phase === 'warmup' ? s.content.warmup : s.content.quiz) {
      act({ type: 'submit', phase, key: item.key, try: rightTry(item) });
      expect(questionStatus(s, phase, item).kind, item.key).toBe('done');
    }
  }
  await db(page, 'in_progress', 'put', { ...s.progress, step: { name: 'quiz', index: s.content.quiz.length - 1 }, play_completed: true }, `${PROFILE_ID}/${sample.id}`);
  await page.goto(`/lesson/?id=${sample.id}&step=reward`);
  await expect(page.getByTestId('reward')).toBeVisible();
  await expect.poll(() => db<number>(page, 'records', 'count')).toBeGreaterThan(0);
}
