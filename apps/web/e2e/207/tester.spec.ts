// SK-207 (tester): hai lỗi tìm được khi nghiệm thu, giữ làm test hồi quy (lỗi Back ở tester-export.spec.ts).
import { expect, test } from '@playwright/test';
import { createProfile } from '../203/support.ts';
import { almostDone, pick, seed, toReward } from './support.ts';

test.use({ locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh' });

test('Thưởng trên tablet dọc: "Về hành trình" không bị nút chính đè', async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1180 });
  await createProfile(page, { grade: 3 });
  const { id } = pick('discoverer');
  await almostDone(page, 'discoverer', id);
  await toReward(page, id);
  for (const [width, height] of [[744, 1133], [820, 1180]] as const) {
    await page.setViewportSize({ width, height });
    const home = (await page.getByTestId('reward-home').boundingBox())!;
    const main = (await page.getByTestId('lesson-next').boundingBox())!;
    const shared = Math.min(home.x + home.width, main.x + main.width) - Math.max(home.x, main.x);
    const sameRow = home.y < main.y + main.height && main.y < home.y + home.height;
    expect.soft(sameRow ? shared : 0, `đè nhau ở ${width}px`).toBeLessThanOrEqual(0);
  }
});

test('bộ từ của bài chưa học không mở được bằng địa chỉ', async ({ page }) => {
  await createProfile(page, { grade: 3 });
  const { id, nextId } = pick('discoverer');
  await seed(page, id, '2026-12-20');
  await page.goto(`/words/?deck=${nextId}`);
  await expect(page.getByRole('heading').first()).toBeVisible();
  await page.waitForTimeout(1500);
  await expect(page.getByTestId('word-card')).toHaveCount(0);
});
