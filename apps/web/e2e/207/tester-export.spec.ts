// SK-207 (tester), chạy trên bản xuất tĩnh: trọn bài Discoverer tới Thưởng, ba tab, Back sau Thưởng,
// mất mạng ở Thưởng. Phần đi bài chép từ e2e/208/full-lesson.spec.ts.
import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { countSources, lessons, sources, stats, watch, type Sample } from '../204/helpers.ts';
import { answer, question, table } from '../205/helpers.ts';
import { createProfile } from '../203/support.ts';

const index = JSON.parse(readFileSync('.content/v1/index.json', 'utf8')) as {
  groups: { age_group: Sample['age']; topics: { key: string; lessons: { id: string }[] }[] }[];
};

/** The first lesson of the journey, for this age, that `fits`. */
function firstLesson(age: Sample['age'], fits: (s: Sample) => boolean) {
  for (const topic of index.groups.find((g) => g.age_group === age)!.topics) {
    for (const [i, l] of topic.lessons.entries()) {
      const sample = lessons.find((s) => s.id === l.id)!;
      if (fits(sample)) return { sample, topic: topic.key, number: i + 1 };
    }
  }
  throw new Error('no such lesson');
}

const playOf = (s: Sample) => [s.lesson.play].flat().find((b: any) => b?.type === 'sort_into_groups' || b?.type === 'arrange_board') as any;
const PAUSE = 450; // a child is slower than the guard against a double tap

const stepName = (page: Page) => page.getByTestId('lesson-step').getAttribute('data-step');
const card = (page: Page, key: string) => page.locator(`[data-testid="lesson-step"] button[data-card="${key}"]`);

async function playGame(page: Page, sample: Sample) {
  const block = playOf(sample);
  const play = page.getByTestId('play');
  await expect(play).toBeVisible();
  for (let guard = 0; guard < 40 && !(await play.getAttribute('data-done')); guard++) {
    await page.waitForTimeout(PAUSE);
    if (block.type === 'sort_into_groups') {
      const one = (await play.getAttribute('data-play')) === 'one-basket';
      const open = one ? await page.getByTestId('basket-open').getAttribute('data-group') : null;
      let target: any;
      for (const item of block.items) {
        if ((!one || item.group === open) && (await card(page, item.key).count())) { target = item; break; }
      }
      if (!target) { await page.waitForTimeout(1000); continue; } // the full basket is closing
      await card(page, target.key).click();
      if (!one) {
        await page.waitForTimeout(PAUSE);
        await page.locator(`[data-testid="zoom-basket"][data-group="${target.group}"]`).click();
      }
      await expect(card(page, target.key)).toHaveCount(0);
    } else {
      const explorer = sample.age === 'explorer';
      let filled = false;
      for (const slot of block.slots) {
        const at = page.getByTestId(`slot-${slot.key}`);
        if (await at.getAttribute('data-card-in')) continue;
        await card(page, slot.answer).click();
        if (!explorer) await at.click();
        await expect(at).toHaveAttribute('data-card-in', slot.answer);
        filled = true;
        break;
      }
      if (!filled && !explorer) await page.getByTestId('arrange-check').click();
    }
  }
  await expect(play).toHaveAttribute('data-done', 'true');
  await page.waitForTimeout(PAUSE);
  await page.getByTestId('lesson-next').click();
}

async function answerQuestion(page: Page, sample: Sample, phase: 'warmup' | 'quiz') {
  await expect(question(page)).toBeVisible();
  const key = await question(page).getAttribute('data-key');
  const n = sample.lesson[phase].findIndex((q: any) => q.key === key);
  const item = sample.lesson[phase][n] as any;
  if ((await question(page).getAttribute('data-status')) !== 'done') {
    if (item.format === 'arrange_board') {
      await expect(question(page)).not.toHaveAttribute('data-settling');
      for (const slot of item.slots.filter((s: any) => !item.fixed?.includes(s.key))) {
        await page.waitForTimeout(PAUSE);
        await card(page, slot.answer).click();
        await page.getByTestId(`slot-${slot.key}`).click();
      }
      await page.getByTestId('arrange-check').click();
      await expect(question(page)).toHaveAttribute('data-status', 'done');
    } else {
      await answer(page, { sample, phase, n }, true);
    }
  }
  await expect(question(page)).toHaveAttribute('data-status', 'done');
  await page.waitForTimeout(PAUSE);
  await page.getByTestId('lesson-next').click();
  await expect(page.locator(`[data-testid="question"][data-key="${key}"]`)).toHaveCount(0);
}

/** Every step up to the reward card; returns the steps seen and what a placeholder said. */
async function walk(page: Page, sample: Sample) {
  const seen: string[] = [];
  const placeholders: string[] = [];
  await expect(page.getByTestId('lesson-step')).toBeVisible();
  for (let guard = 0; guard < 80; guard++) {
    const step = (await stepName(page))!;
    if (seen.at(-1) !== step) seen.push(step);
    const later = page.getByRole('button', { name: 'Sau', exact: true });
    const sau = page.getByTestId('lesson-step').getByRole('button', { name: 'Trước', exact: true });
    await page.waitForTimeout(250);
    if (step === 'reward') return { seen, placeholders };
    if (await sau.count()) {
      placeholders.push(`${step}: ${(await page.getByTestId('lesson-step').innerText()).replace(/\s+/g, ' ').slice(0, 120)} | Sau ${(await later.isEnabled()) ? 'bật' : 'tắt'}`);
      await later.click();
      await expect.poll(() => stepName(page)).not.toBe(step);
    } else if (step.startsWith('warmup') || step.startsWith('quiz')) {
      await answerQuestion(page, sample, step.split(':')[0] as 'warmup' | 'quiz');
    } else if (step === 'learn') {
      const next = page.getByTestId('lesson-next');
      await expect(next).not.toHaveAttribute('aria-disabled', 'true', { timeout: 90_000 });
      await next.click();
      await page.waitForTimeout(PAUSE);
    } else if (step === 'play') {
      await playGame(page, sample);
      await expect.poll(() => stepName(page)).not.toBe('play');
    } else if (step === 'recap') {
      await expect(page.getByTestId('recap')).toBeVisible();
      await page.getByTestId('lesson-next').click();
      await page.waitForTimeout(PAUSE);
    } else {
      throw new Error(`bước lạ ${step}`);
    }
  }
  throw new Error('bài không kết thúc');
}

test.use({ locale: 'vi-VN' });

const log = (name: string, value: unknown) => console.log(`[probe] ${name}: ${JSON.stringify(value)}`);
const at = (page: Page) => page.url().replace(/^https?:\/\/[^/]+/, '');
const look = async (page: Page) => {
  await page.waitForTimeout(2000);
  const step = page.getByTestId('lesson-step');
  return { url: at(page), step: (await step.count()) ? await step.getAttribute('data-step') : null, open: (await table(page, 'in_progress')).length, records: (await table(page, 'records')).length };
};

async function lessonToReward(page: Page, number?: number) {
  const { topic, sample } = firstLesson('discoverer', (s) => playOf(s)?.type === 'arrange_board');
  const n = number ?? firstLesson('discoverer', (s) => playOf(s)?.type === 'arrange_board').number;
  await page.locator(`[data-topic="${topic}"]`).first().click();
  await page.locator(`[data-lesson="${n}"]`).click();
  await expect(page.getByTestId('lesson-step').or(page.getByTestId('lesson-start'))).toBeVisible();
  const begin = page.getByTestId('lesson-start').getByRole('button', { name: /Bắt đầu bài|Start the lesson/ });
  if (await begin.count()) await begin.click();
  return { ...(await walk(page, sample)), topic, sample };
}

test.use({ viewport: { width: 390, height: 844 } });

for (const way of ['reward-home', 'continue'] as const) {
  test(`bản tĩnh: tới Thưởng rồi "${way}", bấm Back của trình duyệt`, async ({ page }) => {
    test.setTimeout(300_000);
    const problems = watch(page);
    page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
    await createProfile(page, { grade: 3 });
    const { seen } = await lessonToReward(page);
    log('steps', seen);
    await page.waitForTimeout(700);
    await (way === 'continue' ? page.getByTestId('lesson-next') : page.getByTestId('reward-home')).click();
    log(`after ${way}`, await look(page));
    await page.goBack();
    const back = await look(page);
    log(`Back after ${way}`, back);
    if (way === 'reward-home') {
      for (const tab of ['cards', 'badges', 'words']) {
        await page.goto(`/${tab}/`);
        await expect(page.getByTestId(tab === 'cards' ? 'card-earned' : tab === 'badges' ? 'badge' : 'deck').first()).toBeVisible();
        await page.reload();
        await expect(page.getByTestId(tab === 'cards' ? 'card-earned' : tab === 'badges' ? 'badge' : 'deck').first()).toBeVisible();
      }
      await page.getByTestId('deck').first().click();
      await expect(page.getByTestId('word-card')).toBeVisible();
    }
    log('problems', problems);
    // Mong đợi: Back không đưa bé vào lại bài vừa xong.
    expect.soft(back.url, 'Back không mở lại bài vừa xong').not.toContain('/lesson/');
  });
}

test('bản tĩnh: mất mạng ở Thưởng', async ({ page, context }) => {
  test.setTimeout(300_000);
  await createProfile(page, { grade: 3 });
  await lessonToReward(page);
  await page.waitForTimeout(1500);
  await context.setOffline(true);
  await page.waitForTimeout(500);
  log('offline notice', await page.getByRole('status').allInnerTexts());
  await page.getByTestId('reward-card').click();
  await expect(page.getByTestId('reward-card')).toHaveAttribute('data-flipped', 'true');
  await page.getByTestId('reward-home').click();
  await page.waitForTimeout(3000);
  log('offline "Về hành trình"', { url: page.url(), text: (await page.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 200) });
  await context.setOffline(false);
  await page.goto('/home/');
  await expect(page.getByTestId('stars').filter({ visible: true })).toHaveText('2');
});
