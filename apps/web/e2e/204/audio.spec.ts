// SK-204: the start screen, one voice at a time, voice modes, the listen gate, `.caf`.
import { expect, test } from '@playwright/test';
import {
  countSources, next, pageNumber, sample, setProfile, sources, start, stats, step, watch,
} from './helpers.ts';

test.use({
  locale: 'vi-VN',
  // As strict as a phone: no sound before a tap.
  launchOptions: { args: ['--mute-audio', '--autoplay-policy=document-user-activation-required'] },
});

const explorer = sample('explorer');
const discoverer = sample('discoverer');

test('mở thẳng bài: chưa chạm thì không tiếng, không lỗi; chạm thì clip đầu chạy', async ({ page }) => {
  const problems = watch(page);
  await countSources(page);
  await page.goto(`/lesson/?id=${explorer.id}`);
  await expect(page.getByTestId('lesson-start')).toBeVisible();
  await page.waitForTimeout(1500);
  expect((await sources(page)).started).toBe(0);
  expect((await stats(page)).heard).toEqual([]);
  expect(problems).toEqual([]);
  await start(page);
  await expect(step(page)).toHaveAttribute('data-step', 'warmup:0');
  await expect.poll(async () => (await stats(page)).heard.length).toBeGreaterThan(0);
  expect((await sources(page)).started).toBeGreaterThan(0);
  expect(problems).toEqual([]);
});

test('bấm nhanh 10 lần, sang trang lúc đang đọc: không bao giờ hai giọng', async ({ page }) => {
  const problems = watch(page);
  await countSources(page);
  await page.goto(`/lesson/?id=${discoverer.id}&step=learn&start=1`);
  await start(page);
  await expect.poll(async () => (await sources(page)).started).toBeGreaterThan(0);
  const listen = page.getByRole('button', { name: /^(Nghe|Listen)$/ }).first();
  for (let i = 0; i < 10; i++) await listen.click();
  const vi = page.getByRole('button', { name: /^VI,/ }).first();
  for (let i = 0; i < 10; i++) await (i % 2 ? vi : listen).click();
  await page.waitForTimeout(500);
  // Turn while speaking: open every page by hearing it being skipped through the arrows.
  await page.goto(`/lesson/?id=${discoverer.id}&step=learn`);
  await page.getByRole('button', { name: /^(Nghe|Listen)$/ }).first().click();
  const [, of] = await pageNumber(page);
  for (let i = 1; i < of; i++) {
    await next(page).click();
    await page.waitForTimeout(150);
  }
  for (let i = 1; i < of; i++) await page.keyboard.press('ArrowLeft');
  await page.waitForTimeout(800);
  expect((await sources(page)).max).toBe(1);
  expect((await stats(page)).maxPlaying).toBe(1);
  expect(problems).toEqual([]);
});

test('khoá nghe: mũi tên mở khi clip kết thúc; khoảng lặng giữa hai clip', async ({ page }) => {
  test.slow();
  // Slow files (700 ms, over the bound below): a clip that was not read ahead shows as a gap.
  await page.route(/\.(ogg|caf)$/, async (route) => {
    await new Promise((r) => setTimeout(r, 700));
    await route.continue().catch(() => {});
  });
  await page.goto(`/lesson/?id=${explorer.id}&step=learn&start=1`);
  // The clips are read on the start screen: the gap measured below is the player's, not the network's.
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  await start(page);
  await expect(next(page)).toHaveAttribute('data-held', 'true');
  const [first] = await pageNumber(page);
  // `aria-disabled`: Playwright would wait for it to open, a child's finger does not.
  await next(page).click({ force: true });
  expect((await pageNumber(page))[0]).toBe(first);
  await page.keyboard.press('ArrowRight');
  expect((await pageNumber(page))[0]).toBe(first);
  await expect(next(page)).not.toHaveAttribute('data-held', 'true', { timeout: 30_000 });
  const s = await stats(page);
  expect(s.finished.length).toBeGreaterThan(0);
  const gaps = s.times.slice(1).flatMap((t, i) => (t.id === s.times[i]!.id ? [Math.round(t.start - s.times[i]!.end)] : []));
  console.log(`khoảng lặng giữa hai clip (ms): ${gaps.join(', ')}`);
  expect(gaps.length).toBeGreaterThan(0);
  // The gap is one turn of the event loop; the bound leaves room for a busy machine and stays
  // under the 700 ms a file takes.
  expect(Math.max(...gaps)).toBeLessThan(500);
  await next(page).click();
  await expect.poll(async () => (await pageNumber(page))[0]).toBe(first + 1);
});

test('file clip trả 404: mũi tên vẫn mở, bài đi tiếp', async ({ page }) => {
  await page.route(/\.(ogg|caf|m4a)$/, (route) => route.fulfill({ status: 404 }));
  await page.goto(`/lesson/?id=${explorer.id}&step=learn&start=1`);
  await start(page);
  await expect(next(page)).not.toHaveAttribute('data-held', 'true', { timeout: 5000 });
  const [first] = await pageNumber(page);
  await next(page).click();
  await expect.poll(async () => (await pageNumber(page))[0]).toBe(first + 1);
  expect((await stats(page)).heard).toEqual([]);
});

test('file clip treo: bỏ khi hết hạn tải 5 giây', async ({ page }) => {
  await page.route(/\.(ogg|caf|m4a)$/, () => {});
  await page.goto(`/lesson/?id=${explorer.id}&step=learn&start=1`);
  await start(page);
  await expect(next(page)).not.toHaveAttribute('data-held', 'true', { timeout: 10_000 });
});

test('tắt Tự đọc hoặc chưa mở tiếng: mũi tên mở ngay', async ({ page }) => {
  await page.goto(`/lesson/?id=${explorer.id}&step=learn`);
  await expect(next(page)).toBeVisible();
  await expect(next(page)).not.toHaveAttribute('data-held', 'true');
});

test('Ogg không được nhận thì tải .caf', async ({ page }) => {
  await page.addInitScript(() => {
    const can = HTMLMediaElement.prototype.canPlayType;
    HTMLMediaElement.prototype.canPlayType = function (type) {
      return type.includes('ogg') ? '' : can.call(this, type);
    };
  });
  const asked: string[] = [];
  page.on('request', (r) => /\.(ogg|caf)$/.test(r.url()) && asked.push(r.url().split('.').pop()!));
  await page.goto(`/lesson/?id=${explorer.id}`);
  await expect(page.getByTestId('lesson-start')).toBeVisible();
  await expect.poll(() => asked.length).toBeGreaterThan(0);
  expect([...new Set(asked)]).toEqual(['caf']);
});

for (const [language_mode, voice_mode] of [['en_first', 'en'], ['vi_first', 'vi'], ['bilingual', 'both']] as const) {
  test(`chế độ giọng ${voice_mode}`, async ({ page }) => {
    await setProfile(page, { language_mode, voice_mode, age_group: 'discoverer' });
    await page.goto(`/lesson/?id=${discoverer.id}&step=learn&start=1`);
    await start(page);
    const group = discoverer.lesson.learn[0].groups[0];
    const spoken = [group.label, group.sentence, group.fact];
    const main = voice_mode === 'vi' ? 'vi' : 'en';
    const caf = (hash: string) => hash;
    const want = spoken.map((x) => caf(x.audio[main]));
    await expect(next(page)).not.toHaveAttribute('data-held', 'true', { timeout: 30_000 });
    expect((await stats(page)).heard).toEqual(want);
    const vi = page.getByRole('button', { name: /^VI,/ });
    if (voice_mode !== 'both') return void (await expect(vi).toHaveCount(0));
    await vi.first().click();
    await expect.poll(async () => (await stats(page)).heard.length, { timeout: 30_000 }).toBe(want.length + spoken.length);
    expect((await stats(page)).heard.slice(want.length)).toEqual(spoken.map((x) => x.audio.vi));
  });
}

test('ẩn tab và rời bài thì dừng', async ({ page }) => {
  await countSources(page);
  await page.goto(`/lesson/?id=${explorer.id}&step=learn&start=1`);
  await start(page);
  await expect.poll(async () => (await sources(page)).now).toBe(1);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: true, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  expect((await sources(page)).now).toBe(0);
  await page.evaluate(() => Object.defineProperty(document, 'hidden', { value: false, configurable: true }));
  await page.getByRole('button', { name: /^(Nghe|Listen)$/ }).first().click();
  await expect.poll(async () => (await sources(page)).now).toBe(1);
  await page.getByRole('button', { name: /Back to the lesson list|Về danh sách bài/ }).click();
  await expect(page).toHaveURL(/\/topic\//);
  await expect.poll(async () => (await sources(page)).now).toBe(0);
});
