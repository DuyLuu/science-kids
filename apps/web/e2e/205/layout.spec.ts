// SK-205: accessibility, touch targets and the 640 px window.
import { expect, test } from '@playwright/test';
import { createRequire } from 'node:module';
import { answer, at, openQuestion, profile, question, type At } from './helpers.ts';

const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js');

const FORMATS: At[] = [
  at('c49fbb02', 'warmup', 0), at('c49fbb02', 'warmup', 1), at('96cd1280', 'quiz', 3),
  at('abdeac8f', 'warmup', 1), at('abdeac8f', 'quiz', 2), at('abdeac8f', 'warmup', 0), at('abdeac8f', 'quiz', 5),
  at('e9a935f0', 'quiz', 3), at('fb8425d6', 'quiz', 3), at('43086cf6', 'quiz', 0),
];

async function serious(page: import('@playwright/test').Page) {
  await page.addScriptTag({ path: axe });
  return page.evaluate(async () => {
    const run = (window as unknown as { axe: { run(): Promise<{ violations: { id: string; impact: string; nodes: { html: string }[] }[] }> } }).axe.run;
    const { violations } = await run();
    return violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${v.id}: ${v.nodes[0]!.html.slice(0, 160)}`);
  });
}

for (const where of FORMATS) {
  const label = `${where.sample.age} ${where.sample.lesson[where.phase][where.n].format}`;
  test(`axe: ${label}, open and answered`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await profile(page, where.sample.age);
    await openQuestion(page, where);
    await page.waitForTimeout(400);
    expect(await serious(page)).toEqual([]);
    await answer(page, where, true);
    await page.waitForTimeout(400);
    expect(await serious(page)).toEqual([]);
  });

  test(`touch targets at 390: ${label}`, async ({ page }) => {
    const least = { explorer: 72, discoverer: 56, scientist: 48 }[where.sample.age];
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await profile(page, where.sample.age);
    await openQuestion(page, where);
    const small = async () =>
      question(page).locator('button:visible').evaluateAll(
        (all, min) => all.map((e) => ({ r: e.getBoundingClientRect(), name: e.getAttribute('aria-label') ?? e.textContent }))
          .filter(({ r }) => r.width < min - 0.5 || r.height < min - 0.5)
          .map(({ r, name }) => `${name} ${Math.round(r.width)}x${Math.round(r.height)}`),
        least,
      );
    expect(await small()).toEqual([]);
    await answer(page, where, true);
    expect(await small()).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

/** The longest text of each format and age. */
const LONG: At[] = [
  at('447565f9', 'quiz', 0), at('aa01f485', 'quiz', 4), at('7edcc4cd', 'quiz', 3),
  at('1f550f2c', 'quiz', 4), at('9a489ced', 'quiz', 5), at('ab69269f', 'quiz', 2), at('b6bc7d0c', 'quiz', 3),
  at('e2aea6b5', 'quiz', 1), at('81526b40', 'quiz', 4),
  at('8ed8b08c', 'quiz', 4), at('f4de12d5', 'quiz', 1), at('b13839c7', 'quiz', 2), at('519056eb', 'quiz', 5), at('e9269938', 'quiz', 2),
];

test('1280 x 640: the question, the answers and the main button are all in sight', async ({ page }) => {
  test.setTimeout(240_000);
  await page.setViewportSize({ width: 1280, height: 640 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const outside: string[] = [];
  for (const where of LONG) {
    await profile(page, where.sample.age);
    await openQuestion(page, where);
    const format = await question(page).getAttribute('data-format');
    const check = async (state: string) => {
      await page.waitForTimeout(500);
      const found = await page.evaluate(() => {
        const out: string[] = [];
        const seen = (e: Element, what: string) => {
          const r = e.getBoundingClientRect();
          // In sight: inside the window and not cut by the column that holds it.
          const at = document.elementFromPoint(r.left + r.width / 2, Math.min(innerHeight - 1, r.bottom - 4));
          if (r.bottom > innerHeight + 0.5 || r.top < -0.5 || !at || !(e.contains(at) || at.contains(e))) out.push(`${what} ${Math.round(r.top)}..${Math.round(r.bottom)}`);
        };
        document.querySelectorAll('[data-testid=question] h2').forEach((e) => seen(e, 'prompt'));
        document.querySelectorAll('[data-testid=question] [data-choice]').forEach((e, i) => seen(e, `choice ${i + 1}`));
        document.querySelectorAll('[data-testid=lesson-next], [data-testid=question-check]').forEach((e) => seen(e, 'button'));
        if (document.documentElement.scrollHeight > innerHeight) out.push('page scrolls');
        return out;
      });
      if (found.length) outside.push(`${where.sample.id.slice(0, 8)} ${format} ${state}: ${found.join('; ')}`);
    };
    await check('open');
    await answer(page, where, true);
    await check('answered');
  }
  expect(outside).toEqual([]);
});
