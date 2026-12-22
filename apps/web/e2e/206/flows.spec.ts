// Each game by drag, finger, tap and keyboard: the saved state is what the engine says for the
// same moves.
import { expect, test, type Page } from '@playwright/test';
import { arrangeBoard, sortIntoGroups, type ArrangeAction, type SortAction } from '@science-kids/lesson-engine';
import { allBaskets, board, mouseDrag, oneBasket, open, saved, sweepDone, tabTo, touchDrag, watch, type Game, type How } from './support.ts';

const card = (page: Page, key: string) => page.locator(`[data-testid="play"] button[data-card="${key}"], [data-testid="question"] button[data-card="${key}"]`);
const slot = (page: Page, key: string) => page.getByTestId(`slot-${key}`);

async function sortOne(page: Page, how: How, item: string, group: string, oneAtATime: boolean) {
  const target = page.locator(oneAtATime ? `[data-testid="basket-open"]` : `[data-testid="basket"][data-group="${group}"]`);
  if (how === 'drag') return mouseDrag(page, card(page, item), target);
  if (how === 'touch') return touchDrag(page, card(page, item), target);
  if (how === 'tap') {
    // A child takes longer than the guard against a double tap between two moves.
    await page.waitForTimeout(450);
    await card(page, item).click();
    if (!oneAtATime) await page.waitForTimeout(450);
    if (!oneAtATime) await page.locator(`[data-testid="zoom-basket"][data-group="${group}"]`).click();
    return;
  }
  await tabTo(page, card(page, item));
  await page.keyboard.press('Enter');
  if (!oneAtATime) {
    await tabTo(page, page.locator(`[data-testid="zoom-basket"][data-group="${group}"]`));
    await page.keyboard.press('Enter');
  }
}

async function playSort(page: Page, game: Game, how: How, oneAtATime: boolean) {
  const block = game.block as never;
  const items = game.block.items!;
  await open(page, game);
  const actions: SortAction[] = [];
  const placed = new Set<string>();
  let wrong = false;
  while (placed.size < items.length) {
    const openGroup = oneAtATime ? (await page.getByTestId('basket-open').getAttribute('data-group'))! : null;
    if (oneAtATime && items.filter((i) => i.group === openGroup).every((i) => placed.has(i.key))) {
      // The full basket is closing; the next one opens.
      await expect(page.getByTestId('basket-open')).not.toHaveAttribute('data-group', openGroup!, { timeout: 15_000 });
      continue;
    }
    if (!wrong) {
      // One wrong answer first.
      wrong = true;
      const other = oneAtATime
        ? items.find((i) => i.group !== openGroup)!
        : items[0]!;
      const to = oneAtATime ? openGroup! : game.block.groups!.find((g) => g.key !== other.group)!.key;
      await sortOne(page, how, other.key, to, oneAtATime);
      actions.push(oneAtATime ? { pick: other.key } : { drag: other.key, to });
      await expect(card(page, other.key)).toBeVisible();
      continue;
    }
    const next = items.find((i) => !placed.has(i.key) && (!openGroup || i.group === openGroup))!;
    await sortOne(page, how, next.key, next.group, oneAtATime);
    actions.push(oneAtATime ? { pick: next.key } : { drag: next.key, to: next.group });
    placed.add(next.key);
    await expect(card(page, next.key)).toHaveCount(0);
  }
  await sweepDone(page);
  const result = sortIntoGroups(block, [], null, actions, { max_tries: 2, play_mode: oneAtATime ? 'one_group_at_a_time' : undefined });
  if ('error' in result) throw new Error(result.error);
  expect(result.done).toBe(true);
  await expect.poll(async () => (await saved(page, game.id))?.sort_placed).toEqual(result.placed);
}

async function arrangeOne(page: Page, how: How, key: string, to: string, explorer: boolean) {
  if (how === 'drag') return mouseDrag(page, card(page, key), slot(page, to));
  if (how === 'touch') return touchDrag(page, card(page, key), slot(page, to));
  if (how === 'tap') {
    await card(page, key).click();
    if (!explorer) await slot(page, to).click();
    return;
  }
  await tabTo(page, card(page, key));
  await page.keyboard.press('Enter');
  if (explorer) return;
  for (let i = 0; i < 10; i++) {
    if (await slot(page, to).evaluate((el) => el === document.activeElement)) break;
    await page.keyboard.press('ArrowRight');
  }
  await expect(slot(page, to)).toBeFocused();
  await page.keyboard.press('Enter');
}

async function check(page: Page, how: How) {
  const button = page.getByTestId('arrange-check');
  if (how !== 'keys') return button.click();
  await tabTo(page, button);
  await page.keyboard.press('Enter');
}

async function playArrange(page: Page, game: Game, how: How) {
  const explorer = game.age === 'explorer';
  const fixed = new Set(game.block.fixed ?? []);
  const slots = game.block.slots!.filter((s) => !fixed.has(s.key));
  await open(page, game);
  const actions: ArrangeAction[] = [];
  if (explorer) {
    // A wrong card for the lit place first.
    const other = slots[1]!.answer;
    await arrangeOne(page, how, other, slots[0]!.key, true);
    actions.push({ card: other });
    // The same card again, past the guard against two presses close together.
    await page.waitForTimeout(500);
    for (const s of slots) {
      await arrangeOne(page, how, s.answer, s.key, true);
      actions.push({ card: s.answer });
      await expect(slot(page, s.key)).toHaveAttribute('data-card-in', s.answer);
    }
  } else {
    // Two cards swapped, checked, then put right.
    const order = [slots[1]!.answer, slots[0]!.answer, ...slots.slice(2).map((s) => s.answer)];
    for (const [i, s] of slots.entries()) {
      await arrangeOne(page, how, order[i]!, s.key, false);
      actions.push({ card: order[i]!, to: s.key });
      await expect(slot(page, s.key)).toHaveAttribute('data-card-in', order[i]!);
    }
    await check(page, how);
    actions.push({ check: true });
    await expect(slot(page, slots[0]!.key)).not.toHaveAttribute('data-card-in', /./);
    // Past the guard against two presses close together.
    await page.waitForTimeout(500);
    for (const s of slots.slice(0, 2)) {
      await arrangeOne(page, how, s.answer, s.key, false);
      actions.push({ card: s.answer, to: s.key });
      await expect(slot(page, s.key)).toHaveAttribute('data-card-in', s.answer);
    }
    await check(page, how);
    actions.push({ check: true });
  }
  await sweepDone(page);
  const result = arrangeBoard(game.block as never, {}, actions, { max_tries: 2, arrange_mode: explorer ? 'one_slot_at_a_time' : 'check_all' });
  if ('error' in result) throw new Error(result.error);
  expect(result.done).toBe(true);
  // The store keeps only what the child placed; the engine's board also holds the fixed cards.
  const own = Object.fromEntries(Object.entries(result.placed).filter(([k]) => !fixed.has(k)));
  await expect.poll(async () => (await saved(page, game.id))?.arrange_placed).toEqual(own);
}

const cases: [string, () => Game, (page: Page, game: Game, how: How) => Promise<void>][] = [
  ['every basket at once', allBaskets, (p, g, h) => playSort(p, g, h, false)],
  ['one basket at a time', oneBasket, (p, g, h) => playSort(p, g, h, true)],
  ['row', () => board('row', 'discoverer'), playArrange],
  ['row, one place at a time', () => board('row', 'explorer'), playArrange],
  ['cycle', () => board('cycle', 'scientist'), playArrange],
  ['axis', () => board('axis', 'discoverer'), playArrange],
  ['stack', () => board('stack', 'scientist'), playArrange],
];

for (const how of ['drag', 'touch', 'tap', 'keys'] as const) {
  test.describe(how, () => {
    test.use({ hasTouch: how === 'touch', viewport: how === 'touch' ? { width: 820, height: 1180 } : { width: 1280, height: 800 } });
    for (const [name, game, run] of cases) {
      test(`${name} by ${how}`, async ({ page }) => {
        const problems = watch(page);
        await run(page, game(), how);
        expect(problems).toEqual([]);
      });
    }
  });
}
