// SK-204: every Explorer and Discoverer lesson opens Học, every page of it, with no console error.
import { expect, test } from '@playwright/test';
import { lessons, next, pageNumber, watch } from './helpers.ts';

test.use({ locale: 'vi-VN' });

test('161 bài Explorer và Discoverer: bước Học, mọi trang', async ({ page }) => {
  const list = lessons.filter((l) => l.age !== 'scientist');
  test.setTimeout(20 * 60_000);
  const problems = watch(page);
  page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
  let pages = 0;
  let scenes = 0;
  for (const lesson of list) {
    const before = problems.length;
    await page.goto(`/lesson/?id=${lesson.id}&step=learn`);
    const [, of] = await pageNumber(page);
    for (let i = 1; i < of; i++) {
      // A scene is guessed and seen to its last cue before the page turns.
      const scene = page.locator('[data-page="scene"]');
      if (await scene.count()) {
        await scene.locator('[data-option]').first().click();
        await page.getByRole('slider').press('End');
        await expect(next(page)).not.toHaveAttribute('aria-disabled');
        scenes++;
      }
      await next(page).click();
    }
    expect((await pageNumber(page))[0], lesson.id).toBe(of);
    await expect(page.getByRole('img', { name: /Hình chưa hiện được|did not load/ })).toHaveCount(0);
    for (let i = before; i < problems.length; i++) problems[i] = `${lesson.id}: ${problems[i]}`;
    pages += of;
  }
  console.log(`${list.length} bài, ${pages} trang Học, ${scenes} cảnh`);
  expect(scenes).toBe(3);
  expect(list.length).toBe(161);
  expect(problems).toEqual([]);
});
