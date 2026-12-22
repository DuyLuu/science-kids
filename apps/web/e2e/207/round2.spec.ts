// SK-207 vòng 2: chân màn Thưởng không chồng nhau, bố cục ngang, Back của trình duyệt, bộ từ chưa
// học, hộp thoại thẻ.
import { expect, test, type Page } from '@playwright/test';
import { createProfile, db } from '../203/support.ts';
import { almostDone, noSideScroll, pick, seed, seriousAxe, toReward } from './support.ts';

test.use({ locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh' });

const box = async (page: Page, testid: string) => (await page.getByTestId(testid).boundingBox())!;
type Box = { x: number; y: number; width: number; height: number };
const over = (a: Box, b: Box) =>
  Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) > 0.5 && Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y) > 0.5;

async function reward(page: Page, age: 'explorer' | 'discoverer', which: 'id' | 'lastId' = 'id') {
  await createProfile(page, { grade: age === 'explorer' ? 1 : 3 });
  const [profile] = await db<object[]>(page, 'profile', 'all');
  await db(page, 'profile', 'put', { ...profile, language_mode: 'vi_first' }, 'one');
  const id = pick(age)[which];
  await almostDone(page, age, id);
  await toReward(page, id);
}

const SIZES = [[744, 1133], [820, 1180], [1023, 1100], [1024, 700], [1280, 640], [1440, 900]] as const;

for (const age of ['discoverer', 'explorer'] as const) {
  for (const which of ['id', 'lastId'] as const) {
    test(`Thưởng ${age} ${which}: nút không chồng nhau, chữ Việt và Anh, không cuộn trang`, async ({ page }) => {
      await page.setViewportSize({ width: 820, height: 1180 });
      await reward(page, age, which);
      const ids = ['reward-cards', ...(which === 'id' ? ['reward-home'] : []), 'lesson-next'];
      for (const lang of ['vi', 'en']) {
        if (lang === 'en') {
          const [profile] = await db<object[]>(page, 'profile', 'all');
          await db(page, 'profile', 'put', { ...profile, language_mode: 'en_first' }, 'one');
          await page.reload();
          await expect(page.getByTestId('lesson-step').or(page.getByTestId('lesson-start'))).toBeVisible();
          await almostDone(page, age, pick(age)[which]);
          await toReward(page, pick(age)[which]);
        }
        for (const [width, height] of SIZES) {
          await page.setViewportSize({ width, height });
          await page.waitForTimeout(500);
          const boxes = await Promise.all(ids.map((i) => box(page, i)));
          const at = `${lang} ${width}x${height}`;
          for (let i = 0; i < boxes.length; i++) {
            expect.soft(boxes[i]!.y + boxes[i]!.height, `${ids[i]} trong màn ${at}`).toBeLessThanOrEqual(height);
            for (let j = i + 1; j < boxes.length; j++) expect.soft(over(boxes[i]!, boxes[j]!), `${ids[i]} đè ${ids[j]} ${at}`).toBe(false);
          }
          // A label that does not fit its button shows as inner overflow.
          const clipped = await page.locator('[data-testid=reward] button').evaluateAll((all) => all.filter((b) => b.scrollWidth > b.clientWidth + 1).map((b) => b.textContent));
          expect.soft(clipped, `chữ tràn nút ${at}`).toEqual([]);
          await noSideScroll(page);
          expect.soft(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight), `cuộn trang ${at}`).toBeLessThanOrEqual(1);
          if (width >= 1024) {
            const main = boxes.at(-1)!;
            const cards = boxes[0]!;
            expect.soft(cards.y, `hai nút phụ dưới nút chính ${at}`).toBeGreaterThan(main.y + main.height - 1);
            expect.soft(main.width, `nút chính rộng hết cột ${at}`).toBeGreaterThan(330);
            const lines = await page.locator('[data-testid=reward-cards] > span, [data-testid=reward-home] > span').evaluateAll((all) => all.map((e) => e.getClientRects()[0]!.height / parseFloat(getComputedStyle(e).lineHeight)));
            expect.soft(Math.max(...lines), `nhãn nút phụ một dòng ${at}`).toBeLessThan(1.5);
            const zone = await box(page, age === 'explorer' ? 'reward-sticker' : 'reward-card');
            expect.soft(zone.x, `thẻ ở cột phải ${at}`).toBeGreaterThan(main.x + main.width);
            expect.soft(zone.y + zone.height, `thẻ trọn trong màn ${at}`).toBeLessThanOrEqual(height);
            console.log(`[probe] ${age} ${at} column=${Math.round(main.width)} gapToCard=${Math.round(zone.x - main.x - main.width)} card=${Math.round(zone.width)}x${Math.round(zone.height)}`);
            if (age === 'explorer') expect.soft(zone.width).toBeGreaterThanOrEqual(width >= 1280 ? 299 : 200);
            const scrolls = await page.locator('[data-testid=reward] > div > div').evaluateAll((all) => all.filter((e) => getComputedStyle(e).overflowY === 'auto' && e.scrollHeight > e.clientHeight + 1).length);
            expect.soft(scrolls, `vùng thẻ phải cuộn ${at}`).toBe(0);
          }
          if (which === 'id' && lang === 'vi' && [744, 820, 1280, 1440].includes(width)) {
            await page.mouse.move(0, 0);
            await page.waitForTimeout(900);
            await page.screenshot({ path: `${process.env.SHOTS ?? 'test-results'}/reward-${age}-${width}x${height}.png` });
          }
        }
      }
      expect(await seriousAxe(page)).toEqual([]);
    });
  }
}

const url = (page: Page) => new URL(page.url()).pathname;

/** A lesson opened from its topic, standing in Chơi's step just after Học. */
async function inPlay(page: Page) {
  await createProfile(page, { grade: 3 });
  const { topic, id } = pick('discoverer');
  await almostDone(page, 'discoverer', id);
  const rows = await db<any[]>(page, 'in_progress', 'all');
  const child = (await db<{ id: string }[]>(page, 'profile', 'all'))[0]!.id;
  await db(page, 'in_progress', 'put', { ...rows[0], step: { name: 'play' }, play_completed: false }, `${child}/${id}`);
  await page.goto(`/topic/?key=${topic.key}`);
  await page.locator('[data-lesson="1"]').click();
  await resume(page);
  await expect(page.getByTestId('lesson-step')).toHaveAttribute('data-step', 'play');
}
async function resume(page: Page) {
  await expect(page.getByTestId('lesson-step').or(page.getByTestId('lesson-start'))).toBeVisible();
  const begin = page.getByTestId('lesson-start').getByRole('button', { name: /Start the lesson|Bắt đầu bài|Học tiếp/ });
  if (await begin.count()) await begin.click();
}
const step = (page: Page) => page.getByTestId('lesson-step');
const historyAt = (page: Page) => page.evaluate(() => ({ length: history.length, game: !!history.state?.skGame }));

test('Back trong Chơi về Học, vào lại Chơi rồi thoát từ đầu bài không để lại bài trong lịch sử', async ({ page }) => {
  await inPlay(page);
  expect((await historyAt(page)).game).toBe(true);
  const length = (await historyAt(page)).length;
  await page.goBack();
  await expect(step(page)).toHaveAttribute('data-step', 'learn');
  expect(url(page)).toBe('/lesson/');
  expect((await historyAt(page)).game).toBe(false);
  // Chơi lại: Học tới hết thẻ.
  for (let i = 0; i < 20 && (await step(page).getAttribute('data-step')) === 'learn'; i++) {
    const next = page.getByTestId('lesson-next');
    await expect(next).not.toHaveAttribute('aria-disabled', 'true', { timeout: 90_000 });
    await next.click();
    await page.waitForTimeout(500);
  }
  await expect(step(page)).toHaveAttribute('data-step', 'play');
  expect(await historyAt(page)).toEqual({ length, game: true });
  // Nút đầu bài trong Chơi.
  await page.getByRole('button', { name: /Back to the lesson$|Về bài học/ }).click();
  await expect(step(page)).toHaveAttribute('data-step', 'learn');
  expect((await historyAt(page)).game).toBe(false);
  await page.getByRole('button', { name: /Về danh sách bài|Back to the lesson list/ }).click();
  await expect(page).toHaveURL(/\/topic\//);
  await page.goBack();
  await page.waitForTimeout(1500);
  expect(url(page)).not.toBe('/lesson/');
});

test('tải lại khi đang ở Chơi: không thêm mục thừa, thoát rồi Back không mở lại bài', async ({ page }) => {
  await inPlay(page);
  const length = (await historyAt(page)).length;
  await page.reload();
  await resume(page);
  await expect(step(page)).toHaveAttribute('data-step', 'play');
  await page.waitForTimeout(800);
  expect(await historyAt(page)).toEqual({ length, game: true });
  await page.goBack();
  await expect(step(page)).toHaveAttribute('data-step', 'learn');
  await page.getByRole('button', { name: /Về danh sách bài|Back to the lesson list/ }).click();
  await expect(page).toHaveURL(/\/topic\//);
  await page.goBack();
  await page.waitForTimeout(1500);
  expect(url(page)).not.toBe('/lesson/');
});

test('tải lại ở Chơi rồi thoát ngay từ màn chào', async ({ page }) => {
  await inPlay(page);
  await page.reload();
  await expect(page.getByTestId('lesson-start')).toBeVisible();
  await page.waitForTimeout(800);
  await page.getByRole('button', { name: /Về danh sách bài|Back to the lesson list/ }).click();
  await expect(page).toHaveURL(/\/topic\//);
  await page.goBack();
  await page.waitForTimeout(1500);
  expect(url(page)).not.toBe('/lesson/');
});

test.describe(() => {
test.use({ viewport: { width: 390, height: 844 } });
test('hộp thoại thẻ: bấm nền thì đóng, bấm trong thẻ thì không; lật thẻ có lời báo; huy hiệu chưa bắt đầu', async ({ page }) => {
  await createProfile(page, { grade: 3 });
  await seed(page, pick('discoverer').id, '2026-12-20');
  await page.goto('/cards/');
  await page.getByTestId('card-earned').first().click();
  const dialog = page.getByTestId('card-detail');
  await expect(page.getByTestId('card-flip-said')).toHaveText('');
  await page.getByTestId('card-flip').click();
  await expect(page.getByTestId('card-flip-said')).toContainText('Mặt sau thẻ');
  await expect(dialog).toBeVisible();
  const at = (await dialog.boundingBox())!;
  await page.mouse.click(at.x + 4, at.y + at.height / 2);
  await expect(dialog).toBeVisible();
  // Kéo từ trong ra ngoài không đóng.
  await page.mouse.move(at.x + 40, at.y + 40);
  await page.mouse.down();
  await page.mouse.move(5, 5);
  await page.mouse.up();
  await expect(dialog).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(dialog).toHaveCount(0);
  await page.goto('/badges/');
  await expect(page.getByTestId('badge').first()).toBeVisible();
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${process.env.SHOTS ?? 'test-results'}/badges-390x844.png` });
  expect(await seriousAxe(page)).toEqual([]);
});
});
