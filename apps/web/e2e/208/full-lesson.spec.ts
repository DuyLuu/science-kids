// SK-206 / SK-208 (tester): chín lượt trọn luồng như bé thật, ba nhóm tuổi × ba cỡ màn: hồ sơ mới
// từ /welcome → một bài → Tổng kết → Thưởng → Thẻ → hành trình. Bấm (cỡ cảm ứng: chạm) thật từng
// câu, có câu sai rồi đúng và câu sai hết lượt; không &step=, không nạp sẵn tiến độ. Chạy được cả
// trên bản dev lẫn bản xuất tĩnh. Bảng ghi từng lượt (thứ tự lựa chọn, câu trả lời, bản ghi) ở
// test-results/208-full/record-*.json để `ios/compare.mjs --records` cho engine Swift làm lại.
import { expect, test, type Page } from '@playwright/test';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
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

/** What the iOS harness needs of a run, gathered while the child plays. */
interface Seen {
  orders: Record<string, string[]>;
  warmupTries: Record<string, unknown[]>;
  experiment: boolean;
  openPoints: number | null;
  wrong: string[];
}
const unique = (list: (string | null)[]) => [...new Set(list.filter((x): x is string => !!x))];
const shown = (page: Page, selector: string, name: string) =>
  page.locator(selector).evaluateAll((all, n) => all.map((e) => e.getAttribute(n)), name).then(unique);
const SHUFFLED = ['single_choice', 'multi_choice', 'picture_bar_chart', 'fill_blank_bank', 'order_sequence', 'arrange_board'];

async function answerQuestion(page: Page, sample: Sample, phase: 'warmup' | 'quiz', record: Seen) {
  await expect(question(page)).toBeVisible();
  const key = await question(page).getAttribute('data-key');
  const n = sample.lesson[phase].findIndex((q: any) => q.key === key);
  const item = sample.lesson[phase][n] as any;
  if ((await question(page).getAttribute('data-status')) !== 'done') {
    if (SHUFFLED.includes(item.format)) {
      await expect(question(page)).not.toHaveAttribute('data-settling');
      record.orders[key!] = item.format === 'arrange_board'
        ? await shown(page, '[data-testid=question] [data-card]', 'data-card')
        : await shown(page, '[data-testid=question] [data-option]', 'data-option');
    }
    // Quiz câu 2 sai một lần rồi đúng; câu 4 sai cho hết lượt.
    if (phase === 'quiz' && item.format !== 'arrange_board' && (n === 1 || n === 3)) {
      for (let t = 0; t < 4 && (await question(page).getAttribute('data-status')) !== 'done'; t++) {
        await page.waitForTimeout(PAUSE);
        await answer(page, { sample, phase, n }, false);
        record.wrong.push(`${key}`);
        if (n === 1) break;
      }
      await page.waitForTimeout(PAUSE);
    }
  }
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
  if (phase === 'warmup') {
    const [saved] = await table<{ warmup_tries: Record<string, unknown[]> }>(page, 'in_progress');
    Object.assign(record.warmupTries, saved?.warmup_tries);
  }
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
async function walk(page: Page, sample: Sample, record: Seen) {
  const seen: string[] = [];
  await expect(page.getByTestId('lesson-step')).toBeVisible();
  for (let guard = 0; guard < 80; guard++) {
    const step = (await stepName(page))!;
    if (seen.at(-1) !== step) seen.push(step);
    await page.waitForTimeout(250);
    if (step === 'reward') return seen;
    if (step === 'experiment') {
      await experiment(page, sample);
      record.experiment = true;
      await expect.poll(() => stepName(page)).not.toBe(step);
    } else if (step === 'open_response') {
      await page.waitForTimeout(PAUSE);
      await page.getByTestId('lesson-next').click();
      await page.getByRole('checkbox').first().click();
      record.openPoints = 1;
      await page.waitForTimeout(PAUSE);
      await page.getByTestId('lesson-next').click();
      await expect.poll(() => stepName(page)).not.toBe(step);
    } else if (step.startsWith('warmup') || step.startsWith('quiz')) {
      await answerQuestion(page, sample, step.split(':')[0] as 'warmup' | 'quiz', record);
    } else if (step === 'learn') {
      // Cảnh động: đoán, để cảnh chạy hết theo lời rồi mũi tên mới mở.
      const guess = page.locator('[data-page="scene"] [data-option]');
      if ((await page.locator('[data-scene="predict"]').count()) && (await guess.count())) {
        await page.waitForTimeout(PAUSE);
        await guess.first().click();
        await expect(page.locator('[data-scene="done"]')).toHaveCount(1, { timeout: 120_000 });
        record.orders['#scene-played'] ??= [];
      }
      const next = page.getByTestId('lesson-next');
      await expect(next).not.toHaveAttribute('aria-disabled', 'true', { timeout: 90_000 });
      await next.click();
      await page.waitForTimeout(PAUSE);
    } else if (step === 'play') {
      await expect(page.getByTestId('play')).toBeVisible();
      record.orders[playOf(sample).type === 'sort_into_groups' ? '#sort' : '#arrange'] =
        await shown(page, '[data-testid=play] [data-card]', 'data-card');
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

/** The lesson `prefix`, with its place in the journey. */
const byPrefix = (age: Sample['age'], prefix: string) => firstLesson(age, (x) => x.id.startsWith(prefix));
const picks = {
  explorer: { grade: 1, ...firstLesson('explorer', (s) => playOf(s)?.type === 'sort_into_groups') },
  discoverer: { grade: 3, ...firstLesson('discoverer', (s) => playOf(s)?.type === 'arrange_board') },
  // Một bài Discoverer có cảnh động (sét, SK-211).
  scene: { grade: 3, ...byPrefix('discoverer', 'ab69269f') },
  scientist: { grade: 5, ...firstLesson('scientist', (s) => !!playOf(s)) },
  // Một bài Scientist có thí nghiệm.
  lab: { grade: 5, ...firstLesson('scientist', (s) => !!s.lesson.experiment && !!playOf(s)) },
};
const runs: [keyof typeof picks, number, number, boolean][] = [
  ['explorer', 390, 844, true], ['scene', 390, 844, true], ['lab', 390, 844, true],
  ['explorer', 820, 1180, true], ['discoverer', 820, 1180, true], ['scientist', 820, 1180, true],
  ['explorer', 1280, 640, false], ['scene', 1280, 640, false], ['lab', 1280, 640, false],
];
const OUT = 'test-results/208-full';

/** On a touch size every click of the run is a tap. */
function tapInstead(page: Page) {
  const proto = Object.getPrototypeOf(page.locator('html'));
  const click = proto.click;
  proto.click = function (this: ReturnType<Page['locator']>, options?: object) { return this.tap(options); };
  return () => { proto.click = click; };
}

for (const [age, width, height, touch] of runs) {
  test.describe(`${width}x${height} ${age}`, () => {
  test.use({ hasTouch: touch, viewport: { width, height } });
  test(`trọn bài ${age} ${width}x${height}${touch ? ' chạm' : ' chuột'}`, async ({ page }) => {
    test.setTimeout(600_000);
    const restore = touch ? tapInstead(page) : () => {};
    try {
    const { grade, sample, topic, number } = picks[age];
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
    const record: Seen = { orders: {}, warmupTries: {}, experiment: false, openPoints: null, wrong: [] };
    const seen = await walk(page, sample, record);
    if (age === 'scene') expect(record.orders['#scene-played'], 'cảnh động đã chạy').toBeDefined();
    delete record.orders['#scene-played'];
    console.log(`${age} ${width}x${height} ${sample.id} (${topic} bài ${number}) ${Math.round((Date.now() - began) / 1000)}s\n  ${seen.join(' > ')}`);

    const records = await table<{ id: string; lesson_id: string; stars: number; xp: number; local_date: string }>(page, 'records');
    // Một tệp mỗi lượt: một lượt đỏ làm Playwright dựng worker mới, không được mất lượt trước.
    const label = `${age} ${width}x${height}`;
    mkdirSync(OUT, { recursive: true });
    writeFileSync(`${OUT}/record-${age}-${width}.json`, JSON.stringify({ label, lesson: sample.id, record: records[0], playCompleted: true, ...record }, null, 1));
    console.log('  câu cố ý sai', record.wrong.join(' ') || '-');
    console.log('  records', JSON.stringify(records.map(({ stars, xp, local_date }) => ({ stars, xp, local_date }))), 'in_progress', (await table(page, 'in_progress')).length);
    // `__skSpeech` chỉ có ở bản debug; bản xuất tĩnh đếm ở tầng Web Audio.
    const speech = (await stats(page)) as Awaited<ReturnType<typeof stats>> | undefined;
    console.log('  nguồn âm', JSON.stringify(await sources(page)), 'player max', speech?.maxPlaying ?? '-', 'failed', speech?.failed.length ?? '-');

    // Thưởng: the stars of the record; Explorer without XP or a count. Then back to the journey.
    await expect(page.getByTestId('reward')).toBeVisible();
    await expect(page.getByTestId('reward-stars')).toHaveAttribute('data-stars', String(records[0]!.stars));
    await expect(page.getByTestId('reward-xp')).toHaveCount(sample.age === 'explorer' ? 0 : 1);
    await expect(page.getByTestId('reward-score')).toHaveCount(sample.age === 'explorer' ? 0 : 1);
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${OUT}/${age}-${width}-thuong.png`, fullPage: true });
    // Thưởng → Thẻ: thẻ vừa nhận có hình, mở được.
    await page.getByTestId('reward-cards').click();
    await expect(page).toHaveURL(/\/cards\//);
    const earned = page.getByTestId('card-earned');
    await expect(page.getByTestId('card-set').first()).toBeVisible();
    // Trang mở ngay tại thẻ vừa nhận, bé không phải cuộn đi tìm.
    await expect(earned.first()).toBeInViewport({ ratio: 1 });
    await expect(earned.first()).toBeFocused();
    await expect.poll(() => page.locator('img').evaluateAll((list) => list.filter((i) => (i as HTMLImageElement).complete && !(i as HTMLImageElement).naturalWidth).length)).toBe(0);
    await page.waitForTimeout(PAUSE);
    console.log('  thẻ đã nhận', await earned.count());
    await earned.first().click();
    await expect(page.getByTestId('card-detail')).toBeVisible();
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${OUT}/${age}-${width}-the.png` });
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
    expect(await page.evaluate(() => matchMedia('(pointer: coarse)').matches)).toBe(touch);
    } finally {
      restore();
    }
  });
  });
}
