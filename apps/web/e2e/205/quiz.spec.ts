// SK-205: the question screens. One sample question per format and age group.
import { expect, test } from '@playwright/test';
import { computeItemXP, scoreItem, type Rules } from '@science-kids/lesson-engine';
import {
  answer, at, byId, index, itemOf, openQuestion, profile, question, ready, rulesOf, table, triesStored, watched, type At,
} from './helpers.ts';

const SAMPLES: [string, At][] = [
  ['explorer single_choice', at('c49fbb02', 'warmup', 0)],
  ['explorer true_false', at('c49fbb02', 'warmup', 1)],
  ['explorer order_sequence', at('96cd1280', 'quiz', 3)],
  ['discoverer single_choice', at('abdeac8f', 'warmup', 1)],
  ['discoverer true_false', at('abdeac8f', 'warmup', 2)],
  ['discoverer true_false (Na)', at('abdeac8f', 'quiz', 5)],
  ['discoverer multi_choice', at('abdeac8f', 'quiz', 2)],
  ['discoverer fill_blank_bank', at('abdeac8f', 'warmup', 0)],
  ['discoverer fill_blank_bank x2', at('80c089ce', 'quiz', 1)],
  ['discoverer order_sequence', at('e9a935f0', 'quiz', 3)],
  ['discoverer picture_bar_chart', at('fb8425d6', 'quiz', 3)],
  ['scientist single_choice', at('43086cf6', 'warmup', 1)],
  ['scientist true_false', at('43086cf6', 'warmup', 0)],
  ['scientist multi_choice', at('c7f121b0', 'quiz', 2)],
  ['scientist fill_blank_bank', at('43086cf6', 'quiz', 0)],
  ['scientist order_sequence', at('c577fef6', 'quiz', 3)],
  ['scientist picture_bar_chart', at('35df83b7', 'quiz', 3)],
];

for (const [name, where] of SAMPLES) {
  const rules = () => rulesOf(where, itemOf(where).format) as Rules;
  for (const [path, tries] of [['right first', [true]], ['wrong then right', [false, true]], ['out of tries', null]] as const) {
    test(`${name}: ${path}`, async ({ page }) => {
      const item = itemOf(where);
      const max = rules().max_tries;
      const plan: boolean[] = tries ? [...tries] : Array(max).fill(false);
      test.skip(plan.length > max, `${item.format} has ${max} try`);
      const problems = await watched(page, where.sample.age);
      await openQuestion(page, where);
      for (const right of plan) await answer(page, where, right);

      const made = await triesStored(page, where);
      const score = scoreItem(item, made, rules());
      if ('error' in score) throw new Error(score.error);
      const correct = plan[plan.length - 1]!;
      expect(score.tries_used).toBe(plan.length);
      expect(score.final_correct).toBe(correct);
      expect(score.points).toBe(plan[0] ? 1 : 0);
      await expect(question(page)).toHaveAttribute('data-status', 'done');
      const explorer = where.sample.age === 'explorer';
      if (explorer) {
        await expect(page.getByTestId('question-result')).toHaveCount(0);
        await expect(page.getByTestId('question-xp')).toHaveCount(0);
      } else {
        await expect(page.getByTestId('question-result')).toHaveAttribute('data-correct', String(correct));
        const xp = where.phase === 'quiz' ? computeItemXP(score, index.rules[where.sample.age]) : 0;
        await expect(page.getByTestId('question-xp')).toHaveCount(xp ? 1 : 0);
        if (xp) await expect(page.getByTestId('question-xp')).toContainText(`+${xp}`);
      }
      await expect(page.getByTestId('lesson-next')).toBeVisible();
      expect(problems).toEqual([]);
    });
  }
}

test('Explorer: the idle hint comes after 8 s, once', async ({ page }) => {
  const where = at('c49fbb02', 'warmup', 0);
  await profile(page, 'explorer');
  await page.clock.install();
  await openQuestion(page, where);
  const q = question(page);
  await page.clock.runFor(7000);
  await expect(q).toHaveAttribute('data-idle', 'no');
  const hint = itemOf(where).hint.en;
  await expect(q).not.toContainText(hint);
  // Any voice of the opening ends, then eight quiet seconds.
  for (let i = 0; i < 6 && (await q.getAttribute('data-idle')) === 'no'; i++) await page.clock.runFor(5000);
  await expect(q).toHaveAttribute('data-idle', 'said');
  await expect(q).toContainText(hint);
  const said = () => page.evaluate(() => (window as unknown as { __skSpeech: { sounded: string[] } }).__skSpeech.sounded.filter((id) => id.endsWith('.idle')).length);
  const first = await said();
  await page.mouse.click(5, 5);
  for (let i = 0; i < 6; i++) await page.clock.runFor(10_000);
  expect(await said()).toBe(first);
});

test('Discoverer: the hint button prints the hint, is recorded, and costs nothing', async ({ page }) => {
  const where = at('abdeac8f', 'quiz', 2);
  await profile(page, 'discoverer');
  await openQuestion(page, where);
  await expect(page.getByTestId('question-hint-slip')).toHaveCount(0);
  await page.getByTestId('question-hint').click();
  await expect(page.getByTestId('question-hint-slip')).toContainText(itemOf(where).hint.en);
  const used = async () => (await table<{ hints_used: string[] }>(page, 'in_progress'))[0]?.hints_used;
  await expect.poll(used).toContain(itemOf(where).key);
  await answer(page, where, true);
  const score = scoreItem(itemOf(where), await triesStored(page, where), rulesOf(where, 'multi_choice'));
  expect(score).toMatchObject({ points: 1 });
});

test('a reload mid-question keeps the order and the wrong try; true/false and bars are not shuffled', async ({ page }) => {
  const order = () => page.locator('[data-testid=question] [data-option]').evaluateAll((all) => all.map((e) => e.getAttribute('data-option')));
  await profile(page, 'discoverer');
  for (const where of [at('abdeac8f', 'warmup', 1), at('abdeac8f', 'quiz', 2), at('abdeac8f', 'warmup', 0)]) {
    await openQuestion(page, where);
    await answer(page, where, false);
    const before = await order();
    await page.reload();
    await expect(question(page)).toHaveAttribute('data-status', 'retry');
    expect(await order()).toEqual(before);
  }
  await openQuestion(page, at('abdeac8f', 'warmup', 2));
  expect(await order()).toEqual(['true', 'false']);
  const chart = at('fb8425d6', 'quiz', 3);
  await openQuestion(page, chart);
  expect(await order()).toEqual(itemOf(chart).options.map((o: { key: string }) => o.key));
});

test('the six quiz questions and the recap by keyboard only; the attempt is saved once', async ({ page }) => {
  test.setTimeout(180_000);
  const sample = byId('abdeac8f');
  const problems = await watched(page, 'discoverer');
  await openQuestion(page, { sample, phase: 'quiz', n: 0 });
  /** The number printed on a card; the focus moves there. */
  const press = async (key: string) => {
    const number = await page.locator(`[data-testid=question] [data-option="${key}"]`).getAttribute('data-number');
    await page.keyboard.press(number!);
  };
  for (const [n, item] of sample.lesson.quiz.entries()) {
    await expect(question(page)).toHaveAttribute('data-key', item.key);
    await ready(page);
    if (item.format === 'multi_choice') {
      for (const o of item.options.filter((o: { correct: boolean }) => o.correct)) await press(o.key);
      await page.keyboard.press('Enter');
    } else if (item.format === 'order_sequence') {
      for (const key of item.answer) {
        await press(key);
        await page.keyboard.press('Enter');
      }
    } else {
      const keys: string[] =
        item.format === 'true_false' ? [String(item.answer)]
        : item.format === 'fill_blank_bank' ? item.answers
        : [item.options.find((o: { correct: boolean }) => o.correct).key];
      for (const key of keys) {
        await press(key);
        await page.keyboard.press('Enter');
      }
    }
    await expect(question(page), `quiz ${n}`).toHaveAttribute('data-status', 'done');
    await expect(page.getByTestId('lesson-next')).toBeFocused();
    await page.keyboard.press('Enter');
  }
  await expect(page.getByTestId('recap')).toBeVisible();
  await expect.poll(async () => (await table(page, 'records')).length).toBe(1);
  // The open book reads itself, one line after the other: the three points, the idea, "I can…".
  const read = () => page.evaluate(() => (window as unknown as { __skSpeech: { finished: string[] } }).__skSpeech.finished.filter((id) => id.startsWith('recap.')));
  await expect.poll(async () => (await read()).join(), { timeout: 90_000 }).toContain('recap.objective');
  expect(await read()).toEqual(['recap.key_point.0', 'recap.key_point.1', 'recap.key_point.2', 'recap.myth', 'recap.objective']);
  await page.reload();
  await expect(page.getByRole('heading').first()).toBeVisible();
  await page.waitForTimeout(500);
  expect(await table(page, 'records')).toHaveLength(1);
  expect(problems).toEqual([]);
});

test('arrows move among the answers and do not answer', async ({ page }) => {
  await profile(page, 'discoverer');
  await openQuestion(page, at('abdeac8f', 'warmup', 1));
  const cards = page.getByRole('radio');
  await page.keyboard.press('ArrowRight');
  await expect(cards.nth(0)).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(cards.nth(1)).toBeFocused();
  await expect(question(page)).toHaveAttribute('data-status', 'open');
});

test('recap: Explorer shows no number; narrow is two pages, 1280 is both sheets', async ({ page }) => {
  await profile(page, 'explorer');
  const id = byId('c49fbb02').id;
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/lesson/?id=${id}&step=recap`);
  const recap = page.getByTestId('recap');
  await expect(recap).toBeVisible();
  expect(await recap.innerText()).not.toMatch(/\d/);
  await expect(page.getByTestId('recap-goal')).toHaveCount(0);
  await page.getByTestId('lesson-next').click();
  await expect(page.getByTestId('recap-goal')).toBeVisible();
  expect(await recap.innerText()).not.toMatch(/\d/);
  await page.setViewportSize({ width: 1280, height: 640 });
  await expect(page.getByTestId('recap-point')).toHaveCount(3);
  await expect(page.getByTestId('recap-goal')).toBeVisible();
  for (const point of await page.getByTestId('recap-point').all()) expect((await point.boundingBox())!.width).toBeGreaterThan(72);
});

test('order_sequence: dragging a card puts it in a place; a wrong try keeps the right places', async ({ page }) => {
  const where = at('e9a935f0', 'quiz', 3);
  const { answer: right } = itemOf(where);
  await profile(page, 'discoverer');
  await openQuestion(page, where);
  const card = (key: string) => page.locator(`[data-testid=question] [data-option="${key}"]`);
  const place = (n: number) => page.locator(`[data-testid=question] [data-place="${n}"]`);
  await card(right[0]).dragTo(place(1));
  await expect(place(1)).toHaveAttribute('aria-label', /1/);
  await expect(card(right[0])).toHaveCount(0);
  // The other three the wrong way round: place 1 stays, the rest come back.
  await card(right[2]).dragTo(place(2));
  await card(right[3]).dragTo(place(3));
  await card(right[1]).dragTo(place(4));
  await expect(question(page)).toHaveAttribute('data-status', 'retry');
  await expect(card(right[0])).toHaveCount(0);
  for (const key of right.slice(1)) await expect(card(key)).toBeVisible();
});
