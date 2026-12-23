// Hình không có trong gói khác với hình tải hỏng: ô trống lặng, không báo lỗi cho bé; hình hỏng vì
// mất mạng tự tải lại khi có mạng (SK-208, L1 và góp ý phần B).
import { expect, test, type Page } from '@playwright/test';
import { next, pageNumber, setProfile } from '../204/helpers.ts';

const LESSON = '547449b6-09ca-4800-82fd-3c943a13c8ba';
const VIETNAM = 5;

async function toVietnam(page: Page) {
  await setProfile(page, { language_mode: 'bilingual', voice_mode: 'both', age_group: 'discoverer' });
  await page.goto(`/lesson/?id=${LESSON}&step=learn`);
  for (let i = 1; i < VIETNAM; i++) {
    await expect.poll(async () => (await pageNumber(page))[0]).toBe(i);
    await expect(next(page)).not.toHaveAttribute('data-held', 'true', { timeout: 30_000 });
    await page.waitForTimeout(420);
    await next(page).click();
  }
  await expect.poll(async () => (await pageNumber(page))[0]).toBe(VIETNAM);
  await expect(page.getByTestId('lesson-step')).toContainText('Vietnam');
}

test('ô "Việt Nam" có ảnh phong cảnh', async ({ page }) => {
  await toVietnam(page);
  const photo = page.getByRole('img', { name: 'A village and a beach by the East Sea' });
  await expect(photo).toBeVisible();
  expect(await photo.evaluate((i) => (i as HTMLImageElement).naturalWidth)).toBeGreaterThan(400);
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'test-results/208-vietnam.png' });
});

test('gói thiếu một hình: mảnh giấy trống, không báo "Hình chưa hiện được"', async ({ page }) => {
  await page.route(`**/lessons/${LESSON}*.json`, async (route) => {
    const file = await (await route.fetch()).json();
    delete file.lesson.learn[0].groups[VIETNAM - 1].image.asset;
    await route.fulfill({ json: file });
  });
  await toVietnam(page);
  await expect(page.locator('[data-picture="none"]')).toHaveCount(1);
  await expect(page.locator('[data-picture="failed"]')).toHaveCount(0);
});

test('hình hỏng vì mất mạng tự hiện lại khi có mạng', async ({ page }) => {
  let lost = true;
  await page.route('**/assets/*.webp', (route) => (lost ? route.abort('internetdisconnected') : route.continue()));
  await toVietnam(page);
  await expect(page.locator('[data-picture="failed"]')).toHaveCount(1);
  lost = false;
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(page.locator('[data-picture="failed"]')).toHaveCount(0);
  await expect(page.getByRole('img', { name: 'A village and a beach by the East Sea' })).toBeVisible();
});
