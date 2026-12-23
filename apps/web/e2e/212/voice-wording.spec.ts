// SK-212: the line under the voices says what the lesson then plays. Bản xuất có cờ debug.
import { expect, test, type Page } from '@playwright/test';
import { sample, stats, step } from '../204/helpers.ts';

test.use({
  locale: 'vi-VN',
  launchOptions: { args: ['--mute-audio', '--autoplay-policy=document-user-activation-required'] },
});

const MODES = [['Song ngữ', 'split'], ['Tiếng Anh trước', 'joined'], ['Tiếng Việt trước', 'joined']] as const;
const LINES = {
  split: 'Cả hai: đọc tiếng Anh, bấm nút VI để nghe tiếng Việt.',
  joined: 'Cả hai: đọc tiếng Anh trước, tiếng Việt nối theo.',
};

const whole = (page: Page, text: string) => page.getByText(text, { exact: false }).first().evaluate((e) => {
  const box = e.getBoundingClientRect();
  return e.scrollWidth <= e.clientWidth + 1 && box.left >= 0 && box.right <= innerWidth && document.documentElement.scrollWidth <= innerWidth;
});

for (const [mode, kind] of MODES) {
  test(`${mode}, giọng Cả hai: câu ở Tạo hồ sơ khớp với giọng được đọc`, async ({ page }) => {
    const lesson = sample('explorer');
    await page.goto('/welcome/');
    await page.getByRole('radio', { name: new RegExp(`^${mode}`) }).click();
    await page.getByRole('button', { name: 'Tiếp' }).click();
    await page.getByLabel('Tên gọi của bé').fill('Na');
    await page.getByRole('radio', { name: 'Ếch' }).click();
    await page.getByRole('radio', { name: 'Lớp 1', exact: true }).click();
    await page.getByRole('radio', { name: 'Cả hai', exact: true }).click();
    await expect(page.getByText(LINES[kind])).toBeVisible();
    await expect(page.getByText(/^Cả hai: /)).toHaveCount(1);
    for (const [width, height] of [[390, 844], [1280, 720]] as const) {
      await page.setViewportSize({ width, height });
      expect(await whole(page, LINES[kind]), `${width}`).toBe(true);
    }
    await page.getByRole('button', { name: 'Bắt đầu hành trình' }).click();
    await expect(page).toHaveURL(/\/home\//);

    await page.goto(`/lesson/?id=${lesson.id}&step=learn`);
    await expect(step(page)).toBeVisible();
    // The first listen button: what a tap plays, and the VI button beside it.
    await page.getByRole('button', { name: /^(Listen|Nghe)$/ }).first().click();
    const { audio } = lesson.lesson.learn.find((b: { type: string }) => b.type === 'explore_groups').groups[0].sentence;
    await expect.poll(async () => (await stats(page)).heard.includes(audio.en), { timeout: 30_000 }).toBe(true);
    if (kind === 'joined') {
      await expect.poll(async () => (await stats(page)).heard.includes(audio.vi), { timeout: 30_000 }).toBe(true);
      const { heard } = await stats(page);
      expect(heard.indexOf(audio.en)).toBeLessThan(heard.indexOf(audio.vi));
      await expect(page.getByRole('button', { name: /^VI,/ })).toHaveCount(0);
    } else {
      await page.waitForTimeout(1500);
      expect((await stats(page)).heard).not.toContain(audio.vi);
      await page.getByRole('button', { name: /^VI,/ }).first().click();
      await expect.poll(async () => (await stats(page)).heard.includes(audio.vi), { timeout: 30_000 }).toBe(true);
    }
  });
}

for (const [width, height] of [[390, 844], [1280, 720]] as const) {
  for (const locale of ['vi-VN', 'en-GB']) {
    test(`Cài đặt ${width}×${height} ${locale}: câu của Cả hai hiện trọn`, async ({ browser }) => {
      const context = await browser.newContext({ locale, viewport: { width, height } });
      const page = await context.newPage();
      await page.goto('/welcome/');
      await page.getByRole('button', { name: /^(Tiếp|Next)$/ }).click();
      await page.getByRole('textbox').fill('Na');
      await page.getByRole('radio', { name: /^(Ếch|Frog)$/ }).click();
      await page.getByRole('radio', { name: /^(Lớp|Grade|Year) 1$/ }).click();
      await page.getByRole('button', { name: /Bắt đầu hành trình|Start the journey/ }).click();
      await expect(page).toHaveURL(/\/home\//);
      await page.goto('/settings/');
      const text = locale === 'vi-VN' ? 'Đọc tiếng Anh, bấm nút VI để nghe tiếng Việt' : 'English is read aloud, tap VI to hear Vietnamese';
      await expect(page.getByText(text)).toBeVisible();
      expect(await whole(page, text)).toBe(true);
      await page.screenshot({ path: `test-results/212/settings-${width}-${locale}.png` });
      await context.close();
    });
  }
}
