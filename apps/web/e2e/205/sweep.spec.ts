// SK-205: every Khởi động and Quiz question of every built lesson renders, one after the other.
// Slow, so only with SK_SWEEP=1. SK_SWEEP_ONLY=<lesson id prefix> keeps to some lessons.
// One tab at a time, and a new context every RECYCLE pages: a tab left open for the whole run
// grows past 2 GB.
import { expect, test, type BrowserContext, type Page } from '@playwright/test';
import { lessons, profile, question, watch } from './helpers.ts';

const RECYCLE = 50;

test('every question of every lesson renders', async ({ browser, baseURL }) => {
  test.skip(!process.env.SK_SWEEP, 'SK_SWEEP=1');
  test.setTimeout(3_600_000);
  const problems: string[] = [];
  const counts: Record<string, number> = {};
  const failed: string[] = [];
  const picked = lessons.filter((l) => l.id.startsWith(process.env.SK_SWEEP_ONLY ?? ''));
  const total = picked.reduce((n, l) => n + l.lesson.warmup.length + l.lesson.quiz.length, 0);

  let context: BrowserContext | undefined;
  let page: Page;
  let watched: string[] = [];
  let age = '';
  let used = 0;
  let done = 0;
  async function fresh(wanted: typeof lessons[number]['age']) {
    problems.push(...watched);
    await context?.close();
    context = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 } });
    page = await context.newPage();
    await page.addInitScript(() => localStorage.setItem('sk.mute', '1'));
    // Watched only after the profile page: its made-up lesson id logs a 404 by design.
    await profile(page, (age = wanted));
    await page.goto('about:blank');
    watched = watch(page);
    used = 0;
  }

  for (const sample of [...picked].sort((a, b) => a.age.localeCompare(b.age))) {
    for (const phase of ['warmup', 'quiz'] as const) {
      for (const [n, item] of sample.lesson[phase].entries()) {
        if (!context || used >= RECYCLE || sample.age !== age) await fresh(sample.age);
        used++;
        const name = `${sample.id} ${phase}:${n} ${item.format}`;
        counts[`${sample.age} ${item.format}`] = (counts[`${sample.age} ${item.format}`] ?? 0) + 1;
        const before = watched.length;
        try {
          await page!.goto(`/lesson/?id=${sample.id}&step=${phase}:${n}`);
          await expect(question(page!)).toHaveAttribute('data-key', item.key, { timeout: 15_000 });
          const answers =
            item.format === 'true_false' ? 2
            : item.format === 'fill_blank_bank' ? item.bank.length
            : item.format === 'order_sequence' ? item.items.length
            : item.format === 'arrange_board' ? null
            : item.options.length;
          if (answers !== null) await expect(question(page!).locator('[data-choice]')).toHaveCount(answers);
          await expect
            .poll(
              () => question(page!).locator('img').evaluateAll((all) => all.filter((i) => !(i as HTMLImageElement).complete || !(i as HTMLImageElement).naturalWidth).map((i) => (i as HTMLImageElement).src)),
              { timeout: 15_000 },
            )
            .toEqual([]);
          const wide = await page!.evaluate(() => document.documentElement.scrollWidth - innerWidth);
          if (wide > 0) failed.push(`${name}: ${wide} px too wide`);
        } catch (error) {
          failed.push(`${name}: ${(error as Error).message.split('\n').slice(0, 8).join(' ')}`);
        }
        if (watched.length > before) failed.push(`${name}: ${watched.slice(before).join(' | ')}`);
        if (++done % 100 === 0 || done === total) console.log(`${done}/${total}, ${failed.length} failed`);
      }
    }
  }
  problems.push(...watched);
  await context?.close();
  console.log(`swept ${done} questions of ${picked.length} lessons`, JSON.stringify(counts, null, 1));
  console.log(`console problems: ${problems.length}`);
  console.log(failed.join('\n') || 'all rendered');
  expect(failed).toEqual([]);
});
