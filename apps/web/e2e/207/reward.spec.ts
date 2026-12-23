// SK-207: Thưởng.
import { expect, test, type Page } from '@playwright/test';
import { createProfile } from '../203/support.ts';
import { countSources, sources, watch } from '../204/helpers.ts';
import {
  almostDone, GRADE, lessonFile, next, noSideScroll, pick, records, seriousAxe, toReward, type Age,
} from './support.ts';

test.use({ locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh', viewport: { width: 390, height: 844 } });

const chip = (page: Page, id: string) => page.getByTestId(id).filter({ visible: true });
const openReward = async (page: Page, age: Age, lessonId: string, right = true) => {
  await almostDone(page, age, lessonId, right);
  await toReward(page, lessonId);
};

for (const age of ['explorer', 'discoverer', 'scientist'] as const) {
  test(`${age}: sao ở Thưởng, Trang chủ, Huy hiệu bằng nhau; làm lại kém hơn không tụt; tải lại không ghi thêm`, async ({ page }) => {
    test.setTimeout(90_000);
    const problems = watch(page);
    await countSources(page);
    await createProfile(page, { grade: GRADE[age] });
    const { id } = pick(age);
    await openReward(page, age, id);
    const [first] = await records(page);
    const stars = Number(await page.getByTestId('reward-stars').getAttribute('data-stars'));
    expect(stars).toBe(first!.stars);
    expect(stars).toBe(2);
    if (age === 'explorer') {
      await expect(page.getByTestId('reward-score')).toHaveCount(0);
      await expect(page.getByTestId('reward-xp')).toHaveCount(0);
      const text = await page.getByTestId('lesson-step').innerText();
      expect(text).not.toMatch(/XP|\d\s*\/\s*\d/);
      expect(first!.xp).toBe(0);
      await expect(page.getByTestId('reward-hint')).toHaveText('Review tomorrow for the 3rd star · mastery');
    } else {
      await expect(page.getByTestId('reward-score')).toContainText(`${first!.score}/6`);
      await expect(page.getByTestId('reward-xp')).toContainText(`+${first!.xp}`);
      await expect(page.getByTestId('reward-streak')).toContainText('1');
    }
    await noSideScroll(page);
    expect(await seriousAxe(page)).toEqual([]);
    expect((await sources(page)).max).toBeLessThanOrEqual(1);

    await page.reload();
    await expect(page.getByTestId('lesson-start').or(page.getByTestId('lesson-step'))).toBeVisible();
    await page.waitForTimeout(500);
    expect(await records(page)).toEqual([first]);

    await openReward(page, age, id, false);
    const after = await records(page);
    expect(after).toHaveLength(2);
    expect(Number(await page.getByTestId('reward-stars').getAttribute('data-stars'))).toBe(stars);
    await page.getByTestId('reward').getByRole('button', { name: /Về hành trình|Back to the journey/ }).click();
    await expect(page).toHaveURL(/\/home\//);
    await expect(chip(page, 'stars')).toHaveText(String(stars));
    await expect(chip(page, 'streak')).toHaveText('1');
    await page.goto('/badges/');
    await expect(page.getByTestId('badges-stars')).toContainText(`${stars}`);
    await expect(page.getByTestId('badges-streak')).toHaveAttribute('data-days', '1');
    expect(problems).toEqual([]);
  });
}

test('thẻ mới lật hai mặt bằng chuột và Enter; không lộ mặt sau khi chưa lật', async ({ page }) => {
  await createProfile(page, { grade: 3 });
  const { id } = pick('discoverer');
  await openReward(page, 'discoverer', id);
  const card = page.getByTestId('reward-card');
  await expect(card).toHaveAttribute('data-flipped', 'false');
  await expect(card.locator('[data-side=back]')).toBeHidden();
  await card.click();
  await expect(card).toHaveAttribute('data-flipped', 'true');
  await expect(card.locator('[data-side=back]')).toBeVisible();
  await expect(card.locator('[data-side=front]')).toBeHidden();
  await card.press('Enter');
  await expect(card).toHaveAttribute('data-flipped', 'false');
  await expect(card.locator('[data-side=front]')).toBeVisible();
});

test.describe('cảm ứng', () => {
  test.use({ hasTouch: true, isMobile: true });
  test('thẻ lật khi chạm', async ({ page }) => {
    await createProfile(page, { grade: 3 });
    const { id } = pick('discoverer');
    await openReward(page, 'discoverer', id);
    const card = page.getByTestId('reward-card');
    await card.tap();
    await expect(card).toHaveAttribute('data-flipped', 'true');
    await card.tap();
    await expect(card).toHaveAttribute('data-flipped', 'false');
  });
});

test('Explorer: chạm sticker để dán vào sổ, bằng bàn phím', async ({ page }) => {
  await createProfile(page, { grade: 1 });
  const { id } = pick('explorer');
  await openReward(page, 'explorer', id);
  const sticker = page.getByTestId('reward-sticker');
  await expect(sticker).toHaveAttribute('aria-pressed', 'false');
  await sticker.press('Enter');
  await expect(sticker).toHaveAttribute('aria-pressed', 'true');
});

test('"Học tiếp" bấm đúp chỉ sang một bài; bài cuối chủ đề không có nút này', async ({ page }) => {
  test.setTimeout(60_000);
  await createProfile(page, { grade: 3 });
  const { id, nextId, lastId } = pick('discoverer');
  await openReward(page, 'discoverer', id);
  await expect(next(page)).toHaveAttribute('data-next', nextId);
  await next(page).dblclick();
  await expect(page).toHaveURL(new RegExp(`/lesson/\\?id=${nextId}`));
  await page.waitForTimeout(1200);
  await expect(page).toHaveURL(new RegExp(`/lesson/\\?id=${nextId}`));
  await expect(page.getByTestId('lesson-step')).toHaveAttribute('data-step', /^warmup|^learn/);
  expect((await records(page)).map((r) => r.lesson_id)).toEqual([id]);

  await openReward(page, 'discoverer', lastId);
  await expect(page.getByTestId('reward').getByRole('button', { name: /Học tiếp|Continue/ })).toHaveCount(0);
  await expect(next(page)).toContainText(/Về hành trình|Back to the journey/);
  await page.getByTestId('reward-cards').click();
  await expect(page).toHaveURL(new RegExp(`/cards/\\?new=${lastId}`));
  await expect(page.getByTestId('card-earned')).toHaveCount(2);
  // The page opens at the card just won.
  const won = page.locator('[data-testid=card-earned][data-fresh]');
  await expect(won).toHaveCount(1);
  await expect(won).toBeInViewport({ ratio: 1 });
  await expect(won).toBeFocused();
});

test('bấm đúp ở Tổng kết không nhảy qua Thưởng', async ({ page }) => {
  await createProfile(page, { grade: 3 });
  const { id, nextId } = pick('discoverer');
  await almostDone(page, 'discoverer', id);
  await page.goto(`/lesson/?id=${id}`);
  await page.getByTestId('lesson-start').getByRole('button', { name: /Bắt đầu bài|Start the lesson|Học tiếp|Continue/ }).click();
  await page.waitForTimeout(700);
  await next(page).click();
  await expect(page.getByTestId('recap')).toBeVisible();
  await page.waitForTimeout(700);
  await next(page).click(); // page 2
  await page.waitForTimeout(700);
  await next(page).dblclick();
  await page.waitForTimeout(800);
  await expect(page.getByTestId('reward')).toBeVisible();
  expect(page.url()).not.toContain(nextId);
});

test('giấy vụn chỉ ở Thưởng, mỗi mảnh rơi một lần', async ({ page }) => {
  await createProfile(page, { grade: 3 });
  await expect(page.getByTestId('confetti')).toHaveCount(0);
  const { id } = pick('discoverer');
  await openReward(page, 'discoverer', id);
  await expect(page.getByTestId('confetti')).toHaveCount(1);
  const runs = await page.getByTestId('confetti').evaluate((box) =>
    [...box.children].map((c) => getComputedStyle(c).animationIterationCount));
  expect(new Set(runs)).toEqual(new Set(['1']));
  await page.goto('/badges/');
  await expect(page.getByTestId('badges-stars')).toBeVisible();
  await expect(page.getByTestId('confetti')).toHaveCount(0);
});

test.describe('giảm chuyển động', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });
  test('không có giấy vụn', async ({ page }) => {
    await createProfile(page, { grade: 3 });
    const { id } = pick('discoverer');
    await openReward(page, 'discoverer', id);
    await expect(page.getByTestId('confetti')).toHaveCount(0);
  });
});

for (const [w, h] of [[390, 844], [820, 1180], [1280, 640]] as const) {
  for (const age of ['discoverer', 'explorer'] as const) {
    test(`Thưởng ${age} ${w}x${h}: không cuộn ngang, các nút trong tầm mắt`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await createProfile(page, { grade: GRADE[age] });
      const { id } = pick(age);
      expect(lessonFile(id).lesson.reward.collectible).toBeTruthy();
      await openReward(page, age, id);
      await noSideScroll(page);
      for (const name of ['reward-cards', 'lesson-next']) await expect(page.getByTestId(name)).toBeInViewport({ ratio: 1 });
      expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBeLessThanOrEqual(0);
      await page.waitForTimeout(1500);
      await page.screenshot({ path: `${process.env.SHOTS ?? 'test-results'}/reward-${age}-${w}x${h}.png` });
    });
  }
}
