// Hình chưa có trong gói khác với hình tải hỏng: ô trống lặng, không báo lỗi cho bé (SK-208, L1).
import { expect, test } from '@playwright/test';
import { next, pageNumber, setProfile } from '../204/helpers.ts';

test('ô "Việt Nam" chưa có bản đồ: không báo "Hình chưa hiện được"', async ({ page }) => {
  await setProfile(page, { language_mode: 'bilingual', voice_mode: 'both', age_group: 'discoverer' });
  await page.goto('/lesson/?id=547449b6-09ca-4800-82fd-3c943a13c8ba&step=learn');
  const [, of] = await pageNumber(page);
  let none = 0;
  for (let i = 1; i <= of; i++) {
    await expect.poll(async () => (await pageNumber(page))[0]).toBe(i);
    await expect(page.locator('[data-picture="failed"]')).toHaveCount(0);
    if (await page.locator('[data-picture="none"]').count()) {
      none++;
      await expect(page.getByTestId('lesson-step')).toContainText('Vietnam');
      await page.waitForTimeout(800);
      await page.screenshot({ path: 'test-results/208-missing.png' });
    }
    if (i < of) {
      await expect(next(page)).not.toHaveAttribute('data-held', 'true', { timeout: 30_000 });
      await page.waitForTimeout(420);
      await next(page).click();
    }
  }
  expect(none).toBe(1);
});
