// SK-204: the pages of Học, resuming, Back, reduced motion, sizes.
import { expect, test } from '@playwright/test';
import { lessons, next, pageNumber, sample, start, step, watch } from './helpers.ts';

test.use({ locale: 'vi-VN' });

const explorer = sample('explorer');
const discoverer = sample('discoverer');

test('lật hết trang, "Từ mới", sang Chơi; Back về Học rồi về ngoài bài', async ({ page }) => {
  const problems = watch(page);
  await page.goto('/topic/?key=' + discoverer.topic.key);
  await page.goto(`/lesson/?id=${discoverer.id}&step=learn`);
  const [, of] = await pageNumber(page);
  for (let i = 1; i < of; i++) await next(page).click();
  await expect(page.locator('[data-page="words"]')).toBeVisible();
  await next(page).click();
  await expect(step(page)).toHaveAttribute('data-step', /^(play|quiz:0)$/);
  if ((await step(page).getAttribute('data-step')) === 'play') {
    await page.goBack();
    await expect(step(page)).toHaveAttribute('data-step', 'learn');
    // "Từ mới" is not saved: the last group page.
    expect((await pageNumber(page))[0]).toBe(of - 1);
  }
  await page.goBack();
  await expect(page).toHaveURL(/\/topic\//);
  expect(problems).toEqual([]);
});

test('tải lại và thoát rồi vào lại: đúng bước, đúng trang nhóm', async ({ page }) => {
  await page.goto(`/lesson/?id=${explorer.id}&step=learn&start=1`);
  await start(page);
  await expect(next(page)).not.toHaveAttribute('data-held', 'true', { timeout: 30_000 });
  await next(page).click();
  await expect.poll(async () => (await pageNumber(page))[0]).toBe(2);
  await page.waitForTimeout(300);
  await page.goto(`/lesson/?id=${explorer.id}`);
  await expect(page.getByRole('button', { name: /Start the lesson/ })).toContainText(/Keep going/i);
  await start(page);
  await expect(step(page)).toHaveAttribute('data-step', 'learn');
  expect((await pageNumber(page))[0]).toBe(2);
  await page.getByRole('button', { name: /Back to the lesson list|Về danh sách bài/ }).click();
  await expect(page).toHaveURL(/\/topic\//);
  await page.goto(`/lesson/?id=${explorer.id}`);
  await start(page);
  expect((await pageNumber(page))[0]).toBe(2);
});

test('giảm chuyển động: trang không trượt', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`/lesson/?id=${discoverer.id}&step=learn`);
  await next(page).click();
  const moving = await page.evaluate(() => document.getAnimations().length);
  expect(moving).toBe(0);
});

test('mũi tên mở thì báo một lần cho trình đọc màn hình; hình trang kế được tải trước; điện thoại không in tên bài', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const asked: string[] = [];
  page.on('request', (r) => r.resourceType() === 'image' && asked.push(r.url()));
  await page.goto(`/lesson/?id=${explorer.id}&step=learn&start=1`);
  await start(page);
  const said = page.locator('[aria-live="polite"]', { hasText: /Next page|Trang tiếp/ });
  await expect(said).toHaveCount(0);
  await expect(next(page)).not.toHaveAttribute('data-held', 'true', { timeout: 30_000 });
  await expect(said).toHaveCount(1);
  const image = explorer.lesson.learn[0].groups[1].image.asset;
  const hash = image.split('/').pop().split('.')[0];
  await expect.poll(() => asked.some((url) => url.includes(hash))).toBe(true);
  const title = (await page.getByRole('heading', { level: 1 }).count())
    ? await page.getByRole('heading', { level: 1 }).boundingBox()
    : null;
  expect(title?.width ?? 1).toBeLessThanOrEqual(1);
});

const sizes = [[390, 844], [820, 1180], [1280, 640]] as const;
const shots = process.env.SK_SHOTS;

for (const [width, height] of sizes) {
  for (const s of [explorer, discoverer, sample('scientist') ?? lessons.find((l) => l.age === 'scientist')!]) {
    test(`${s.age} ${width}×${height}: nút luôn thấy, không cuộn ngang`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(`/lesson/?id=${s.id}`);
      await expect(page.getByTestId('lesson-start')).toBeVisible();
      await page.waitForLoadState('networkidle');
      const fits = async () => {
        const size = await page.evaluate(() => ({
          x: document.documentElement.scrollWidth - innerWidth,
          y: document.documentElement.scrollHeight - innerHeight,
        }));
        expect(size.x).toBeLessThanOrEqual(0);
        return size.y;
      };
      expect(await fits()).toBeLessThanOrEqual(0);
      if (shots) await page.screenshot({ path: `${shots}/start-${s.age}-${width}x${height}.png` });
      if (s.age === 'scientist') return;
      await page.goto(`/lesson/?id=${s.id}&step=learn&start=1`);
      await start(page);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(700);
      expect(await fits()).toBeLessThanOrEqual(0);
      const inSight = async () => {
        const box = (await next(page).boundingBox())!;
        expect(box.y + box.height).toBeLessThanOrEqual(height);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
      };
      await inSight();
      if (shots) await page.screenshot({ path: `${shots}/learn-${s.age}-${width}x${height}-held.png` });
      await expect(next(page)).not.toHaveAttribute('data-held', 'true', { timeout: 30_000 });
      await page.waitForTimeout(400);
      if (shots) await page.screenshot({ path: `${shots}/learn-${s.age}-${width}x${height}.png` });
      await page.goto(`/lesson/?id=${s.id}&step=learn`);
      const [, of] = await pageNumber(page);
      for (let i = 1; i < of; i++) {
        await next(page).click();
        await page.waitForTimeout(450);
        await inSight();
        expect(await fits()).toBeLessThanOrEqual(0);
      }
      await page.waitForLoadState('networkidle');
      if (shots) await page.screenshot({ path: `${shots}/words-${s.age}-${width}x${height}.png` });
    });
  }
}
