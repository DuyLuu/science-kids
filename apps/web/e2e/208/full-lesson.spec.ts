// SK-206 / SK-208 (tester): đi trọn bài đầu tiên của bản web, từ /welcome tới Tổng kết rồi về
// hành trình, bấm thật từng câu (không &step=, không nạp sẵn tiến độ). Chạy được cả trên bản dev
// lẫn bản xuất tĩnh. Scientist (SK-210): đọc từng trang, làm thí nghiệm khi bài có, mở câu trả lời
// mẫu và đánh dấu một ý. Thưởng (SK-207): kiểm sao rồi về hành trình.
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

/** Thí nghiệm: the grown-up box, a guess, every step, what was seen. */
async function experiment(page: Page, sample: Sample) {
  const e = sample.lesson.experiment as any;
  const next = page.getByTestId('lesson-next');
  const on = async () => {
    await page.waitForTimeout(PAUSE);
    await next.click();
  };
  await expect(next).toHaveAttribute('aria-disabled', 'true');
  await page.getByTestId('experiment-adult').click();
  await on();
  await page.locator('[data-option]').first().click();
  await on();
  for (const [i] of e.steps.entries()) {
    await expect(page.getByTestId(`experiment-step-${i + 1}`)).toBeVisible();
    await on();
  }
  await page.locator('[data-option]').first().click();
  await expect(page.getByTestId('experiment-explain')).toBeVisible();
  await on();
}

/** Every step up to the reward card; returns the steps seen. */
async function walk(page: Page, sample: Sample) {
  const seen: string[] = [];
  await expect(page.getByTestId('lesson-step')).toBeVisible();
  for (let guard = 0; guard < 80; guard++) {
    const step = (await stepName(page))!;
    if (seen.at(-1) !== step) seen.push(step);
    await page.waitForTimeout(250);
    if (step === 'reward') return seen;
    if (step === 'experiment') {
      await experiment(page, sample);
      await expect.poll(() => stepName(page)).not.toBe(step);
    } else if (step === 'open_response') {
      await page.waitForTimeout(PAUSE);
      await page.getByTestId('lesson-next').click();
      await page.getByRole('checkbox').first().click();
      await page.waitForTimeout(PAUSE);
      await page.getByTestId('lesson-next').click();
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

const picks = {
  explorer: { grade: 1, ...firstLesson('explorer', (s) => playOf(s)?.type === 'sort_into_groups') },
  discoverer: { grade: 3, ...firstLesson('discoverer', (s) => playOf(s)?.type === 'arrange_board') },
  scientist: { grade: 5, ...firstLesson('scientist', (s) => !!playOf(s)) },
  // Một bài Scientist có thí nghiệm.
  lab: { grade: 5, ...firstLesson('scientist', (s) => !!s.lesson.experiment && !!playOf(s)) },
};
const runs: [keyof typeof picks, number, number][] = [
  ['explorer', 390, 844], ['explorer', 1280, 640], ['discoverer', 390, 844], ['discoverer', 1280, 640], ['scientist', 390, 844], ['lab', 390, 844],
];

for (const [age, width, height] of runs) {
  test(`trọn bài ${age} ${width}x${height}`, async ({ page }) => {
    test.setTimeout(420_000);
    const { grade, sample, topic, number } = picks[age];
    await page.setViewportSize({ width, height });
    await countSources(page);
    const problems = watch(page);
    const outside: string[] = [];
    page.on('request', (r) => {
      const url = new URL(r.url());
      if (url.protocol.startsWith('http') && url.hostname !== 'localhost') outside.push(r.url());
    });
    page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));

    await createProfile(page, { grade });
    await page.locator(`[data-topic="${topic}"]`).first().click();
    await page.locator(`[data-lesson="${number}"]`).click();
    const startButton = page.getByTestId('lesson-start').getByRole('button', { name: /Bắt đầu bài|Start the lesson/ });
    await expect(page.getByTestId('lesson-step').or(page.getByTestId('lesson-start'))).toBeVisible();
    if (await startButton.count()) await startButton.click();

    const began = Date.now();
    const seen = await walk(page, sample);
    console.log(`${age} ${width}x${height} ${sample.id} (${topic} bài ${number}) ${Math.round((Date.now() - began) / 1000)}s\n  ${seen.join(' > ')}`);

    const records = await table<{ lesson_id: string; stars: number; xp: number; local_date: string }>(page, 'records');
    console.log('  records', JSON.stringify(records.map(({ stars, xp, local_date }) => ({ stars, xp, local_date }))), 'in_progress', (await table(page, 'in_progress')).length);
    // `__skSpeech` chỉ có ở bản debug; bản xuất tĩnh đếm ở tầng Web Audio.
    const speech = (await stats(page)) as Awaited<ReturnType<typeof stats>> | undefined;
    console.log('  nguồn âm', JSON.stringify(await sources(page)), 'player max', speech?.maxPlaying ?? '-', 'failed', speech?.failed.length ?? '-');

    // Thưởng: the stars of the record; Explorer without XP or a count. Then back to the journey.
    await expect(page.getByTestId('reward')).toBeVisible();
    await expect(page.getByTestId('reward-stars')).toHaveAttribute('data-stars', String(records[0]!.stars));
    await expect(page.getByTestId('reward-xp')).toHaveCount(age === 'explorer' ? 0 : 1);
    await expect(page.getByTestId('reward-score')).toHaveCount(age === 'explorer' ? 0 : 1);
    await page.waitForTimeout(PAUSE);
    const home = page.getByTestId('reward-home');
    await ((await home.count()) ? home : page.getByTestId('lesson-next')).click();
    await expect(page).toHaveURL(/\/home\//);
    await page.goto(`/topic/?key=${topic}`);
    const row = page.locator(`[data-lesson="${number}"]`);
    console.log('  topic:', (await page.getByTestId('topic-progress').innerText()).replace(/\s+/g, ' '), '|', await row.getAttribute('aria-label'));
    await page.goto('/home/');
    await expect(page.locator('[data-topic]').first()).toBeVisible();
    const stars = await page.getByTestId('stars').filter({ visible: true }).innerText();
    const streak = await page.getByTestId('streak').filter({ visible: true }).innerText();
    console.log('  home: stars', stars, 'streak', streak, '| topic', await page.locator(`[data-topic="${topic}"]`).first().getAttribute('aria-label'), '| tiếp:', (await page.getByTestId('continue').innerText()).replace(/\s+/g, ' '));

    expect(outside).toEqual([]);
    expect(problems).toEqual([]);
    expect(speech?.maxPlaying ?? 0).toBeLessThanOrEqual(1);
    expect((await sources(page)).max).toBeLessThanOrEqual(1);
    expect(records).toHaveLength(1);
    expect(stars).toBe(String(records[0]!.stars));
    expect(streak).toBe('1');
  });
}
