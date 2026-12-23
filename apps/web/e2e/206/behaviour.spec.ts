// Scroll and drop with a finger, reload, the quiz's two boards, sizes, focus, reduced motion, hint.
import { expect, test, type Locator, type Page } from '@playwright/test';
import { countSources, stats } from '../204/helpers.ts';
import { at, itemOf, openQuestion, question, triesStored, watched } from '../205/helpers.ts';
import { allBaskets, board, mouseDrag, oneBasket, open, reach, saved, tabTo, touchDrag, watch } from './support.ts';

const SETTLE = 500;
const card = (page: Page, key: string) => page.locator(`button[data-card="${key}"]`);
const scrollTop = (page: Page) => page.getByTestId('play').evaluate((el) => el.scrollTop);

test.describe('a phone and a finger', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 700 } });

  test('held at the edge, a card takes the page to a place out of sight', async ({ page }) => {
    const game = board('stack', 'scientist');
    await open(page, game);
    const top = game.block.slots![0]!;
    const view = page.getByTestId('play');
    await view.evaluate((el) => (el.scrollTop = el.scrollHeight));
    const before = await scrollTop(page);
    const from = card(page, top.answer);
    await reach(from);
    const client = await page.context().newCDPSession(page);
    const box = (await from.boundingBox())!;
    const start = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', point?: { x: number; y: number }) =>
      client.send('Input.dispatchTouchEvent', { type, touchPoints: point ? [point] : [] });
    await touch('touchStart', start);
    // The card is up: not a matter of how fast the machine is.
    await expect(page.locator('[data-dragged]')).toHaveCount(1);
    await touch('touchMove', { x: start.x, y: 40 });
    await expect.poll(() => scrollTop(page), { timeout: 10_000 }).toBeLessThan(before - 100);
    await expect.poll(async () => (await page.getByTestId(`slot-${top.key}`).boundingBox())!.y, { timeout: 10_000 }).toBeGreaterThan(60);
    const to = (await page.getByTestId(`slot-${top.key}`).boundingBox())!;
    await touch('touchMove', { x: to.x + to.width / 2, y: to.y + to.height / 2 });
    await touch('touchEnd');
    await expect(page.getByTestId(`slot-${top.key}`)).toHaveAttribute('data-card-in', top.answer);
  });

  for (const [name, game] of [['a place', board('stack', 'scientist')], ['a basket', allBaskets()]] as const) {
    test(`let go by the lower edge of ${name}, a card goes in after any number of small moves`, async ({ page }) => {
      for (const moves of [1, 2, 3, 4]) {
        await open(page, game);
        const sorting = game.block.type === 'sort_into_groups';
        const key = sorting ? game.block.items![moves - 1]!.key : game.block.slots!.at(-1)!.answer;
        const target = sorting
          ? page.locator(`[data-testid="basket"][data-group="${game.block.items![moves - 1]!.group}"]`)
          : page.getByTestId(`slot-${game.block.slots!.at(-1)!.key}`);
        const from = card(page, key);
        await reach(from);
        const client = await page.context().newCDPSession(page);
        const box = (await from.boundingBox())!;
        const start = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
        const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', point?: { x: number; y: number }) =>
          client.send('Input.dispatchTouchEvent', { type, touchPoints: point ? [point] : [] });
        await touch('touchStart', start);
        await expect(page.locator('[data-dragged]')).toHaveCount(1);
        const to = (await target.boundingBox())!;
        expect(to.y, 'the target is on the screen').toBeGreaterThan(0);
        expect(to.y + to.height).toBeLessThan(700);
        const end = { x: to.x + to.width / 2, y: to.y + to.height - 3 };
        for (let i = moves - 1; i >= 0; i--) {
          await touch('touchMove', { x: end.x + i, y: end.y });
          await page.waitForTimeout(250);
        }
        await touch('touchEnd');
        await client.detach();
        if (sorting) await expect(from, `${moves} moves`).toHaveCount(0);
        else {
          await expect(target, `${moves} moves`).toHaveAttribute('data-card-in', key);
          await target.click();
          // Saved before the next round opens the page again, or the card is still in its place there.
          await expect.poll(async () => Object.values((await saved(page, game.id))?.arrange_placed ?? {})).not.toContain(key);
        }
      }
    });
  }

  test('check stays in view; over it a card is let go outside, above it into the place', async ({ page }) => {
    const game = board('cycle', 'scientist');
    await open(page, game);
    const check = page.getByTestId('arrange-check');
    await expect(check).toBeInViewport({ ratio: 1 });
    const free = game.block.slots!.filter((s) => !game.block.fixed?.includes(s.key));
    const key = free[0]!.answer;
    const button = (await check.boundingBox())!;
    await mouseDrag(page, card(page, key), { x: button.x + button.width / 2, y: button.y + button.height / 2 });
    await expect(card(page, key)).toBeVisible();
    expect((await saved(page, game.id))?.arrange_placed ?? {}).toEqual({});
    for (const s of free) {
      await card(page, s.answer).click();
      await page.getByTestId(`slot-${s.key}`).click();
      await expect(page.getByTestId('arrange').getByRole('status')).not.toContainText('lifted');
      await page.waitForTimeout(SETTLE);
    }
    // At the end of the page the strip covers no card and no place.
    await page.getByTestId('play').evaluate((el) => (el.scrollTop = el.scrollHeight));
    const strip = (await check.locator('..').boundingBox())!;
    // Across the whole column: nothing shows beside the button.
    expect(strip.width).toBeGreaterThanOrEqual(await page.getByTestId('arrange').evaluate((el) => el.clientWidth));
    for (const s of game.block.slots!) {
      const box = (await page.getByTestId(`slot-${s.key}`).boundingBox())!;
      expect(box.y + box.height, s.key).toBeLessThanOrEqual(strip.y + 1);
    }
    await check.click();
    await expect(page.getByTestId('lesson-next')).toBeInViewport({ ratio: 1 });
  });

  test('a swipe over a card scrolls, a held drag does not, a drop outside returns', async ({ page }) => {
    const game = allBaskets();
    await open(page, game);
    const item = game.block.items![0]!;
    const target = page.locator(`[data-testid="basket"][data-group="${item.group}"]`);
    // The page is taller than the window here.
    expect(await page.getByTestId('play').evaluate((el) => el.scrollHeight - el.clientHeight)).toBeGreaterThan(40);

    await touchDrag(page, card(page, item.key), { x: 195, y: 150 }, 0);
    await expect.poll(() => scrollTop(page)).toBeGreaterThan(30);
    await expect(card(page, item.key)).toBeVisible();
    await expect(page.getByTestId('play-zoom')).toHaveCount(0);

    await page.getByTestId('play').evaluate((el) => (el.scrollTop = 0));
    await page.waitForTimeout(600);
    await reach(card(page, item.key));
    const at = await scrollTop(page);
    const before = await card(page, item.key).boundingBox();
    await touchDrag(page, card(page, item.key), { x: 8, y: 600 });
    await expect(page.locator('[data-dragged]')).toHaveCount(0);
    expect(await scrollTop(page)).toBe(at);
    expect(await card(page, item.key).boundingBox()).toEqual(before);
    expect((await saved(page, game.id))?.sort_placed ?? []).toEqual([]);

    // While the finger holds a card, nothing under it moves: not the page, not the other cards.
    await reach(card(page, item.key));
    const other = card(page, game.block.items![1]!.key);
    const where = { scroll: await scrollTop(page), other: await other.boundingBox() };
    const client = await page.context().newCDPSession(page);
    const box = (await card(page, item.key).boundingBox())!;
    const from = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    const to = (await target.boundingBox())!;
    const end = { x: to.x + to.width / 2, y: Math.max(80, to.y + to.height / 2) };
    await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [from] });
    await page.waitForTimeout(300);
    await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from.x, y: from.y - 20 }] });
    await expect(page.locator('[data-dragged]')).toHaveCount(1);
    expect({ scroll: await scrollTop(page), other: await other.boundingBox() }).toEqual(where);
    await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [end] });
    await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await expect(card(page, item.key)).toHaveCount(0);
  });
});

test('a mouse drop outside changes nothing and says so', async ({ page }) => {
  const game = board('row', 'discoverer');
  await open(page, game);
  const key = game.block.cards!.find((c) => !game.block.fixed?.includes(game.block.slots!.find((s) => s.answer === c.key)?.key ?? ''))!.key;
  await mouseDrag(page, card(page, key), { x: 5, y: 5 });
  await expect(card(page, key)).toBeVisible();
  await expect(page.locator('[data-dragged]')).toHaveCount(0);
  expect((await saved(page, game.id))?.arrange_placed ?? {}).toEqual({});
  await expect(page.getByTestId('arrange').getByRole('status')).not.toBeEmpty();
});

test('a lifted card: pressed, Escape returns it, a tap on a filled place takes it out', async ({ page }) => {
  const game = board('axis', 'discoverer');
  await open(page, game);
  const s = game.block.slots![0]!;
  const key = s.answer;
  await tabTo(page, card(page, key));
  await page.keyboard.press('Enter');
  await expect(card(page, key)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId(`slot-${s.key}`)).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByTestId(`slot-${game.block.slots![1]!.key}`)).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(card(page, key)).toHaveAttribute('aria-pressed', 'false');
  await expect(card(page, key)).toBeFocused();
  await page.waitForTimeout(SETTLE);
  await card(page, key).click();
  await page.getByTestId(`slot-${s.key}`).click();
  await expect(page.getByTestId(`slot-${s.key}`)).toHaveAttribute('data-card-in', key);
  await page.waitForTimeout(SETTLE);
  await page.getByTestId(`slot-${s.key}`).click();
  await expect(card(page, key)).toBeVisible();
  await expect(page.getByTestId(`slot-${s.key}`)).not.toHaveAttribute('data-card-in', /./);
});

test('the big view: Escape and the close button give the focus back', async ({ page }) => {
  const game = allBaskets();
  await open(page, game);
  const key = game.block.items![0]!.key;
  await tabTo(page, card(page, key));
  await page.keyboard.press('Enter');
  const zoom = page.getByTestId('play-zoom');
  await expect(zoom).toBeVisible();
  await expect(zoom.getByTestId('play-keys')).toBeVisible();
  // The focus stays in the sheet.
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    expect(await zoom.evaluate((el) => el.contains(document.activeElement) || document.activeElement === document.body)).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(zoom).toHaveCount(0);
  await expect(card(page, key)).toBeFocused();
  await card(page, key).click();
  await zoom.getByRole('button').first().click();
  await expect(zoom).toHaveCount(0);
  expect((await saved(page, game.id))?.sort_placed ?? []).toEqual([]);
});

for (const [name, game] of [['baskets', allBaskets()], ['one basket', oneBasket()], ['board', board('cycle', 'scientist')], ['board, one place', board('row', 'explorer')]] as const) {
  test(`reload keeps the placed cards: ${name}`, async ({ page }) => {
    await open(page, game);
    if (game.block.type === 'sort_into_groups') {
      const first = game.age === 'explorer' ? (await page.getByTestId('basket-open').getAttribute('data-group'))! : game.block.items![0]!.group;
      const item = game.block.items!.find((i) => i.group === first)!;
      await mouseDrag(page, card(page, item.key), page.locator(`[data-drop="${first}"]`));
      await expect.poll(async () => (await saved(page, game.id))?.sort_placed).toEqual([{ item: item.key, group: first }]);
      await page.reload();
      await expect(page.getByTestId('play')).toBeVisible();
      await expect(card(page, game.block.items!.find((i) => i.key !== item.key)!.key)).toBeVisible();
      await expect(card(page, item.key)).toHaveCount(0);
      await expect(page.locator(`[data-disc="${item.key}"]`)).toHaveCount(1);
    } else {
      const s = game.block.slots!.find((x) => !game.block.fixed?.includes(x.key))!;
      await mouseDrag(page, card(page, s.answer), page.getByTestId(`slot-${s.key}`));
      await expect.poll(async () => (await saved(page, game.id))?.arrange_placed).toEqual({ [s.key]: s.answer });
      await page.reload();
      await expect(page.getByTestId(`slot-${s.key}`)).toHaveAttribute('data-card-in', s.answer);
      await expect(card(page, s.answer)).toHaveCount(0);
    }
  });
}

for (const prefix of ['987bdfd1', 'f2afeece']) {
  test(`quiz arrange_board ${prefix}: one try per scored check`, async ({ page }) => {
    const where = at(prefix, 'quiz', 4);
    const item = itemOf(where);
    expect(item.format).toBe('arrange_board');
    const problems = await watched(page, where.sample.age);
    await page.setViewportSize({ width: 1280, height: 640 });
    await openQuestion(page, where);
    // The check button is in view from the start, without scrolling.
    await expect(page.getByTestId('arrange-check')).toBeInViewport({ ratio: 1 });
    const slots = item.slots.filter((s: { key: string }) => !item.fixed?.includes(s.key));
    const put = async (key: string, to: string) => {
      await card(page, key).click();
      await page.getByTestId(`slot-${to}`).click();
    };
    const two = prefix === '987bdfd1';
    if (two) {
      await put(slots[1].answer, slots[0].key);
      await put(slots[0].answer, slots[1].key);
      for (const s of slots.slice(2)) await put(s.answer, s.key);
      expect(await triesStored(page, where)).toHaveLength(0);
      await page.getByTestId('arrange-check').click();
      await expect(question(page)).toHaveAttribute('data-status', 'retry');
      await expect.poll(() => triesStored(page, where)).toHaveLength(1);
      // A second press before anything changes is not a try.
      await expect(page.getByTestId('arrange-check')).toHaveAttribute('aria-disabled', 'true');
      await page.waitForTimeout(SETTLE);
      for (const s of slots.slice(0, 2)) await put(s.answer, s.key);
    } else {
      for (const s of slots) await put(s.answer, s.key);
    }
    await page.getByTestId('arrange-check').click();
    await expect(question(page)).toHaveAttribute('data-status', 'done');
    await expect.poll(() => triesStored(page, where)).toHaveLength(two ? 2 : 1);
    await expect(page.getByTestId('arrange-bank')).toHaveCount(0);
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${process.env.SHOTS ?? 'test-results'}/quiz-${prefix}.png` });
    expect(problems).toEqual([]);
  });
}

for (const age of ['explorer', 'discoverer', 'scientist'] as const) {
  test(`touch targets of the cards, ${age}`, async ({ page }) => {
    const min = { explorer: 72, discoverer: 56, scientist: 48 }[age];
    await page.setViewportSize({ width: 390, height: 844 });
    const list = [board('row', age === 'scientist' ? 'scientist' : age)];
    if (age === 'explorer') list.push(oneBasket());
    if (age === 'discoverer') list.push(allBaskets(), board('stack', 'discoverer'));
    if (age === 'scientist') list.push(board('stack', 'scientist'), board('cycle', 'scientist'));
    for (const game of list) {
      await open(page, game);
      const sizes = await page.locator('button[data-card]').evaluateAll((els) => els.map((el) => Math.min((el as HTMLElement).offsetWidth, (el as HTMLElement).offsetHeight)));
      expect(sizes.length).toBeGreaterThan(1);
      expect(Math.min(...sizes), `${game.id} cards`).toBeGreaterThanOrEqual(min);
      const places = await page.locator('[data-slot], [data-testid="basket"]').evaluateAll((els) => els.map((el) => Math.min((el as HTMLElement).offsetWidth, (el as HTMLElement).offsetHeight)));
      if (places.length) expect(Math.min(...places), `${game.id} places`).toBeGreaterThanOrEqual(min);
    }
  });
}

test('the keyboard focus is visible and the hints show only for the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 640 });
  for (const game of [oneBasket(), allBaskets(), board('row', 'discoverer'), board('row', 'explorer')]) {
    await open(page, game);
    await expect(page.getByTestId('play-keys')).toBeHidden();
    const first = page.locator('button[data-card]').first();
    await tabTo(page, first);
    await expect(page.getByTestId('play-keys')).toBeVisible();
    const ring = await first.evaluate((el) => {
      const s = getComputedStyle(el);
      return `${s.outlineStyle} ${s.outlineWidth} ${s.boxShadow}`;
    });
    expect(ring, game.id).not.toMatch(/^none 0px none$/);
    await page.screenshot({ path: `${process.env.SHOTS ?? 'test-results'}/focus-${game.block.type}-${game.age}.png` });
  }
});

test('reduced motion: no flying copy, no hop', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const game = allBaskets();
  await open(page, game);
  await page.evaluate(() => {
    const w = window as unknown as { flew: number };
    w.flew = 0;
    new MutationObserver(() => (w.flew += document.querySelectorAll('[data-flying]').length)).observe(document.body, { childList: true });
  });
  const [item] = game.block.items!;
  const wrong = game.block.groups!.find((g) => g.key !== item!.group)!.key;
  for (const to of [wrong, item!.group]) {
    await page.waitForTimeout(SETTLE);
    await card(page, item!.key).click();
    await page.waitForTimeout(SETTLE);
    await page.locator(`[data-testid="zoom-basket"][data-group="${to}"]`).click();
    if (to === wrong) expect(await card(page, item!.key).evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
  }
  await expect(card(page, item!.key)).toHaveCount(0);
  expect(await page.evaluate(() => (window as unknown as { flew: number }).flew)).toBe(0);
});

test('the hint is said once, goes on a touch, and comes back after ten quiet seconds', async ({ page }) => {
  await countSources(page);
  const problems = watch(page);
  const game = oneBasket();
  await open(page, game);
  const message = page.getByTestId('play-message');
  const opening = await message.innerText();
  await message.click();
  await page.locator('[data-testid="basket-open"]').click();
  await expect(message).not.toHaveText(opening);
  await page.waitForTimeout(10_800);
  const again = await message.innerText();
  expect(again).not.toBe(opening);
  console.log('first:', opening.replace(/\n/g, ' '), '| again:', again.replace(/\n/g, ' '), '| heard', (await stats(page)).heard);
  // Second visit: the first hint is not said again.
  await page.reload();
  await expect(message).toBeVisible();
  await page.waitForTimeout(600);
  expect(await message.innerText()).not.toBe(opening);
  expect(problems).toEqual([]);
});

// Two presses close together (at once, or 120 ms apart) are one.
for (const gap of [0, 120]) {
  const twice = async (page: Page, target: Locator) => {
    const box = (await target.boundingBox())!;
    const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
    await page.mouse.click(x, y);
    await page.waitForTimeout(gap);
    await page.mouse.click(x, y);
  };

  test(`a double press ${gap} ms apart: one wrong answer, and the last one does not skip Play`, async ({ page }) => {
    const game = board('row', 'explorer');
    await open(page, game);
    const slots = game.block.slots!.filter((s) => !game.block.fixed?.includes(s.key));
    await twice(page, card(page, slots[1]!.answer));
    await expect(card(page, slots[1]!.answer)).toBeVisible();
    // One wrong answer: the card is not lit as the hint does after two.
    await expect(card(page, slots[1]!.answer)).not.toHaveAttribute('data-lit', 'true');
    await page.waitForTimeout(SETTLE);
    for (const s of slots.slice(0, -1)) {
      await card(page, s.answer).click();
      await page.waitForTimeout(SETTLE);
    }
    await twice(page, card(page, slots.at(-1)!.answer));
    await page.waitForTimeout(600);
    await expect(page.getByTestId('play')).toHaveAttribute('data-done', 'true');
  });

  test(`a double press ${gap} ms apart on Check does not go on past the board`, async ({ page }) => {
    const game = board('axis', 'discoverer');
    await open(page, game);
    for (const s of game.block.slots!) {
      await card(page, s.answer).click();
      await page.getByTestId(`slot-${s.key}`).click();
    }
    await twice(page, page.getByTestId('arrange-check'));
    await page.waitForTimeout(600);
    await expect(page.getByTestId('play')).toHaveAttribute('data-done', 'true');
    await twice(page, page.getByTestId('lesson-next'));
    // On to the quiz, its first question still to be answered.
    await expect(page.getByTestId('question')).toHaveAttribute('data-status', 'open');
  });
}

test('a place made with the mouse keeps the focus on the next card, without a ring', async ({ page }) => {
  const game = board('axis', 'discoverer');
  await open(page, game);
  const [first] = game.block.slots!;
  await card(page, first!.answer).click();
  await page.getByTestId(`slot-${first!.key}`).click();
  const focused = page.locator('button[data-card]:focus');
  await expect(focused).toHaveCount(1);
  expect(await focused.evaluate((el) => el.matches(':focus-visible'))).toBe(false);
  await expect(page.getByTestId('play-keys')).toBeHidden();
});
