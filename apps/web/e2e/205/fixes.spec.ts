// SK-205 round 2: the tester's findings (ticket, Thảo luận), B1 to B6.
import { expect, test, type Locator, type Page } from '@playwright/test';
import { answer, at, byId, openQuestion, profile, question, table, triesStored, watched, itemOf, type At } from './helpers.ts';

const card = (page: Page, key: string) => page.locator(`[data-testid=question] [data-option="${key}"]`);
const box = async (locator: Locator) => (await locator.boundingBox())!;
/** Two clicks on one spot of the screen, `gap` ms apart, whatever is there the second time. */
async function twice(page: Page, locator: Locator, gap: number | 'double') {
  await locator.scrollIntoViewIfNeeded();
  const r = await box(locator);
  const [x, y] = [r.x + r.width / 2, r.y + r.height / 2];
  if (gap === 'double') return page.mouse.dblclick(x, y);
  await page.mouse.click(x, y);
  await page.waitForTimeout(gap);
  await page.mouse.click(x, y);
}
const wrongPair = (where: At) => {
  const options: { key: string; correct: boolean }[] = itemOf(where).options;
  return [options.find((o) => o.correct)!.key, options.find((o) => !o.correct)!.key];
};

const MULTI = at('abdeac8f', 'quiz', 2);
for (const size of [{ width: 390, height: 844 }, { width: 1280, height: 640 }]) {
  for (const [how, press] of [
    ['double click', (page: Page) => twice(page, page.getByTestId('question-check'), 'double')],
    ['two clicks 120 ms apart', (page: Page) => twice(page, page.getByTestId('question-check'), 120)],
    ['Enter twice', async (page: Page) => {
      await page.getByTestId('question-check').focus();
      await page.keyboard.press('Enter');
      await page.keyboard.press('Enter');
    }],
    ['Enter twice 120 ms apart', async (page: Page) => {
      await page.getByTestId('question-check').focus();
      await page.keyboard.press('Enter');
      await page.waitForTimeout(120);
      await page.keyboard.press('Enter');
    }],
  ] as const) {
    test(`B1 multi_choice ${size.width}: ${how} on Check spends one try`, async ({ page }) => {
      await page.setViewportSize(size);
      await profile(page, 'discoverer');
      await openQuestion(page, MULTI);
      const [right, wrong] = wrongPair(MULTI);
      await card(page, right!).click();
      await card(page, wrong!).click();
      await press(page);
      await page.waitForTimeout(900);
      expect(await triesStored(page, MULTI)).toHaveLength(1);
      await expect(question(page)).toHaveAttribute('data-status', 'retry');
      // The wrong card is out, so the button opens by itself, with the right one still chosen.
      const check = page.getByTestId('question-check');
      await expect(check).not.toHaveAttribute('aria-disabled');
      await expect(card(page, right!)).toHaveAttribute('aria-checked', 'true');
      expect(await triesStored(page, MULTI)).toHaveLength(1);
    });
  }
}

for (const gap of ['double', 120] as const) {
  test(`B1 the other formats: ${gap} on the answer that sends spends one try`, async ({ page }) => {
    await profile(page, 'discoverer');
    const run = async (where: At, before: string[], last: string) => {
      await openQuestion(page, where);
      for (const key of before) await card(page, key).click();
      await twice(page, card(page, last), gap);
      await page.waitForTimeout(1500);
      expect(await triesStored(page, where), itemOf(where).format).toHaveLength(1);
    };
    const single = at('abdeac8f', 'warmup', 1);
    await run(single, [], wrongPair(single)[1]!);
    const fill = at('80c089ce', 'quiz', 1);
    const [first, second] = itemOf(fill).answers;
    await run(fill, [second], first);
    const order = at('e9a935f0', 'quiz', 3);
    const keys: string[] = [...itemOf(order).answer].reverse();
    await run(order, keys.slice(0, -1), keys.at(-1)!);
    const chart = at('fb8425d6', 'quiz', 3);
    await run(chart, [], wrongPair(chart)[1]!);
  });
}

test('B2 recap at 1280 x 640: the word pictures take the room there is', async ({ page }) => {
  const pictures = async (id: string, age: 'discoverer' | 'explorer', height: number) => {
    await profile(page, age);
    await page.setViewportSize({ width: 1280, height });
    await page.goto(`/lesson/?id=${byId(id).id}&step=recap`);
    const words = page.getByTestId('recap-word');
    await expect(words.first()).toBeVisible();
    await page.waitForTimeout(800);
    await page.screenshot({ path: `test-results/recap-${age}-${height}.png` });
    const found = await Promise.all((await words.all()).map((word) => box(word.locator('> span').first())));
    console.log(id, height, found.map((r) => `${Math.round(r.width)}x${Math.round(r.height)}`).join(' '));
    // "I can…" is on the sheet without scrolling, above the arrow.
    const goal = await box(page.getByTestId('recap-goal'));
    expect(goal.y + goal.height).toBeLessThan((await box(page.getByTestId('lesson-next'))).y);
    return found;
  };
  for (const r of await pictures('abdeac8f', 'discoverer', 640)) expect(r.height).toBeGreaterThanOrEqual(75);
  for (const r of await pictures('c49fbb02', 'explorer', 640)) expect([Math.round(r.width), Math.round(r.height)]).toEqual([112, 64]);
  // With the height for it, the rows of the iOS screen.
  for (const r of await pictures('c49fbb02', 'explorer', 800)) expect([Math.round(r.width), Math.round(r.height)]).toEqual([140, 92]);
});

test('B3 the bulb and the speaker stand 8 px apart', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const where of [at('abdeac8f', 'warmup', 1), at('43086cf6', 'warmup', 1)]) {
    await profile(page, where.sample.age);
    await openQuestion(page, where);
    const bulb = await box(page.getByTestId('question-hint'));
    const speaker = await box(question(page).getByRole('button', { name: /^(Nghe|Listen)$/ }).first());
    console.log(where.sample.age, 'gap', speaker.x - (bulb.x + bulb.width));
    expect(speaker.x - (bulb.x + bulb.width)).toBeGreaterThanOrEqual(8);
  }
});

for (const height of [844, 700]) {
  test(`B4 390 x ${height}: after an answer the dock covers no card that matters`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height });
    await profile(page, 'discoverer');
    const dockTop = async () => {
      await page.waitForTimeout(2200);
      return (await box(page.locator('[data-testid=question-retry], [data-testid=question-result]'))).y;
    };
    /** The top of the column that scrolls. */
    const top = async () => (await box(page.locator('[data-testid=question] > div').first())).y;
    const whole = async (locator: Locator, dock: number, what: string) => {
      const r = await box(locator);
      console.log(height, what, `${Math.round(r.y)}..${Math.round(r.y + r.height)}`, 'dock at', Math.round(dock));
      expect(r.y + r.height, what).toBeLessThanOrEqual(dock + 0.5);
      expect(r.y, what).toBeGreaterThanOrEqual((await top()) - 0.5);
    };

    const order = at('e9a935f0', 'quiz', 3);
    await openQuestion(page, order);
    for (const key of [...itemOf(order).answer].reverse()) await card(page, key).click();
    let dock = await dockTop();
    const pool = page.locator('[data-testid=question] [data-option]');
    expect(await pool.count()).toBeGreaterThan(0);
    for (const [i, one] of (await pool.all()).entries()) await whole(one, dock, `order card ${i + 1}`);
    const widths = await pool.evaluateAll((all) => all.map((e) => Math.round(e.getBoundingClientRect().width)));
    expect(new Set(widths).size).toBe(1);

    const multi = at('e2aea6b5', 'quiz', 2);
    await openQuestion(page, multi);
    await answer(page, multi, true);
    dock = await dockTop();
    const rights = question(page).locator('[data-look=right]');
    await whole(rights.last(), dock, 'last right of five');

    const single = at('abdeac8f', 'warmup', 1);
    await openQuestion(page, single);
    await answer(page, single, true);
    dock = await dockTop();
    await whole(question(page).locator('[data-look=right]'), dock, 'the right card');
  });
}

test('B5 a double tap on the arrow of recap page 1 stays on page 2', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await profile(page, 'discoverer');
  for (const gap of ['double', 120] as const) {
    await page.goto(`/lesson/?id=${byId('abdeac8f').id}&step=recap`);
    await expect(page.getByTestId('recap-point').first()).toBeVisible();
    await twice(page, page.getByTestId('lesson-next'), gap);
    await page.waitForTimeout(400);
    await expect(page.getByTestId('recap-goal')).toBeVisible();
  }
  await page.waitForTimeout(400);
  await page.getByTestId('lesson-next').click();
  await expect(page.getByTestId('recap')).toHaveCount(0);
});

test('B6 390: an answered question never scrolls over the header', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await profile(page, 'discoverer');
  const where = at('e2aea6b5', 'quiz', 2);
  await openQuestion(page, where);
  await answer(page, where, true);
  await page.waitForTimeout(1200);
  const header = await page.getByTestId('lesson-step').evaluate((e) => e.previousElementSibling!.getBoundingClientRect().bottom);
  const column = await box(page.locator('[data-testid=question] > div').first());
  console.log('header ends', header, 'column starts', column.y);
  expect(column.y).toBeGreaterThanOrEqual(header - 0.5);
});

test('less motion keeps the lift; the keyboard is carried past the last question and the recap', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const problems = await watched(page, 'discoverer');
  const single = at('abdeac8f', 'warmup', 1);
  await openQuestion(page, single);
  await answer(page, single, false);
  await answer(page, single, false);
  const explorer = at('c49fbb02', 'warmup', 0);
  await profile(page, 'explorer');
  await openQuestion(page, explorer);
  await answer(page, explorer, false);
  await answer(page, explorer, false);
  await expect(question(page).locator('[data-hint=strong]')).toHaveCSS('translate', '0px -6px');

  await profile(page, 'discoverer');
  const sample = byId('abdeac8f');
  for (const [phase, n] of [['warmup', sample.lesson.warmup.length - 1], ['quiz', 5]] as const) {
    const where: At = { sample, phase, n };
    await openQuestion(page, where);
    await page.keyboard.press(`1`);
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('lesson-next')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(question(page)).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => document.activeElement !== document.body)).toBe(true);
  }
  expect(await table(page, 'profile')).toHaveLength(1);
  expect(problems.filter((p) => !p.includes('none.json') && !p.includes('404'))).toEqual([]);
});


test('multi_choice: all the right cards and a wrong one, then only a wait and Check again', async ({ page }) => {
  const where = at('c7f121b0', 'quiz', 2);
  await profile(page, 'scientist');
  await openQuestion(page, where);
  const [right, wrong] = wrongPair(where);
  await card(page, right!).click();
  await card(page, wrong!).click();
  const check = page.getByTestId('question-check');
  await check.click();
  // Locked for a moment, with the focus free to sit on it.
  await expect(check).toHaveAttribute('aria-disabled', 'true');
  await check.focus();
  await check.click({ force: true });
  await page.waitForTimeout(300);
  await expect(check).toHaveAttribute('aria-disabled', 'true');
  expect(await triesStored(page, where)).toHaveLength(1);
  await check.focus();
  await expect(check).not.toHaveAttribute('aria-disabled');
  await expect(check).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(question(page)).toHaveAttribute('data-status', 'done');
  await expect(page.getByTestId('question-result')).toHaveAttribute('data-correct', 'true');
});

test('multi_choice: the same cards as the wrong try stay locked until one is added or taken out', async ({ page }) => {
  const where = at('abdeac8f', 'quiz', 2);
  await profile(page, 'discoverer');
  await openQuestion(page, where);
  const good: string[] = itemOf(where).options.filter((o: { correct: boolean }) => o.correct).map((o: { key: string }) => o.key);
  await card(page, good[0]!).click();
  const check = page.getByTestId('question-check');
  await check.click();
  await page.waitForTimeout(1200);
  await expect(check).toHaveAttribute('aria-disabled', 'true');
  await expect(check).toHaveAttribute('aria-description', /\S/);
  await card(page, good[1]!).click();
  await expect(check).not.toHaveAttribute('aria-disabled');
  await card(page, good[1]!).click();
  await expect(check).toHaveAttribute('aria-disabled', 'true');
});

/** Two presses of the way on: the second falls on the question it opened. */
for (const [age, id] of [['explorer', 'c49fbb02'], ['discoverer', 'abdeac8f'], ['scientist', '43086cf6']] as const) {
  for (const gap of ['double', 120] as const) {
    test(`a ${gap === 'double' ? 'double click' : 'second click 120 ms later'} on the way on answers nothing (${age})`, async ({ page }) => {
      test.setTimeout(90_000);
      await page.setViewportSize({ width: 390, height: 844 });
      await profile(page, age);
      const sample = byId(id);
      await openQuestion(page, { sample, phase: 'quiz', n: 0 });
      let hit = 0;
      for (let n = 0; n < 5; n++) {
        const where: At = { sample, phase: 'quiz', n };
        await answer(page, where, true);
        const next = page.getByTestId('lesson-next');
        const spot = await box(next);
        const [x, y] = [spot.x + spot.width / 2, spot.y + spot.height / 2];
        await twice(page, next, gap);
        const after: At = { sample, phase: 'quiz', n: n + 1 };
        await expect(question(page)).toHaveAttribute('data-key', itemOf(after).key);
        // What the second click came down on.
        if (await page.evaluate(([px, py]) => !!document.elementFromPoint(px!, py!)?.closest('[data-choice], [data-testid=question-check]'), [x, y])) hit++;
        await page.waitForTimeout(600);
        expect(await triesStored(page, after), `quiz ${n + 2}`).toHaveLength(0);
        await expect(question(page).locator('[data-choice][aria-checked=true], [data-place][data-choice]')).toHaveCount(0);
      }
      console.log(age, gap, 'second click over an answer or check:', hit, 'of 5');
    });
  }
}

for (const [age, id] of [['explorer', 'c49fbb02'], ['discoverer', 'abdeac8f']] as const) {
  test(`a question a press opened takes keys and taps again after a moment; listening at once (${age})`, async ({ page }) => {
  const sample = byId(id);
  await profile(page, age);
  await openQuestion(page, { sample, phase: 'warmup', n: 0 });
  await answer(page, { sample, phase: 'warmup', n: 0 }, true);
  await page.clock.install();
  await page.getByTestId('lesson-next').click();
  const q = question(page);
  await expect(q).toHaveAttribute('data-settling', 'true');
  const first = q.locator('[data-choice]').first();
  await first.focus();
  await page.keyboard.press('Enter');
  await first.click({ force: true });
  await expect(q).toHaveAttribute('data-status', 'open');
  await q.getByRole('button', { name: /^(Nghe|Listen)$/ }).first().click();
  await page.clock.runFor(500);
  await expect(q).not.toHaveAttribute('data-settling');
  await first.click();
  await expect(q).not.toHaveAttribute('data-status', 'open');
});
}

for (const height of [844, 700]) {
  test(`390 x ${height}: Check stays at the foot of the screen, over no card at the end`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height });
    await profile(page, 'discoverer');
    const where = at('e2aea6b5', 'quiz', 2);
    await openQuestion(page, where);
    const check = page.getByTestId('question-check');
    const cards = question(page).locator('[data-choice]');
    await expect(cards).toHaveCount(5);
    await page.waitForTimeout(500);
    const inSight = async () => {
      const r = await box(check);
      console.log(height, 'check', `${Math.round(r.y)}..${Math.round(r.y + r.height)}`);
      expect(r.y + r.height).toBeLessThanOrEqual(height);
      expect(r.y).toBeGreaterThan(height / 2);
    };
    await inSight();
    await page.screenshot({ path: `test-results/multi5-${height}-open.png` });
    await page.locator('[data-testid=question] > div').first().evaluate((e) => (e.scrollTop = e.scrollHeight));
    await inSight();
    const last = await box(cards.last());
    expect(last.y + last.height).toBeLessThanOrEqual((await box(check)).y + 0.5);
    await cards.first().click();
    await cards.last().click();
    await inSight();
    await page.screenshot({ path: `test-results/multi5-${height}-chosen.png` });
  });

  test(`390 x ${height}: the board's Check is in sight; a double click spends one try`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height });
    await profile(page, 'discoverer');
    const where = at('987bdfd1', 'quiz', 4);
    await openQuestion(page, where);
    const check = page.getByTestId('arrange-check');
    await expect(check).toBeVisible();
    const r = await box(check);
    expect(r.y + r.height).toBeLessThanOrEqual(height);
    // One card to each place, the wrong way round.
    const { slots } = itemOf(where) as { slots: { key: string; answer: string }[] };
    for (const [i, slot] of slots.entries()) {
      await page.locator(`[data-card="${slots[slots.length - 1 - i]!.answer}"]`).click();
      await page.locator(`[data-slot="${slot.key}"]`).click();
    }
    await expect(check).not.toHaveAttribute('aria-disabled');
    await twice(page, check, 'double');
    await page.waitForTimeout(900);
    const saved = await table<{ quiz_tries: Record<string, unknown[]> }>(page, 'in_progress');
    expect(saved[0]!.quiz_tries[itemOf(where).key]).toHaveLength(1);
  });
}
