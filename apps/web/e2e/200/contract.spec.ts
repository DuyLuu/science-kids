// What SK-200 promises the later tickets and no other test sees.
import { expect, test } from '@playwright/test';

test.use({ locale: 'vi-VN' });

test('ô đã chấm giữ màu của nó khi có focus', async ({ page }) => {
  await page.goto('/dev/ui/');
  await page.waitForLoadState('networkidle');
  const age = page.getByTestId('age-discoverer');
  const colour = (name: string) =>
    page.evaluate((v) => {
      const probe = document.body.appendChild(document.createElement('i'));
      probe.style.color = `var(${v})`;
      const value = getComputedStyle(probe).color;
      probe.remove();
      return value;
    }, name);
  for (const [text, token] of [['Lá cây', '--sk-color-role-feedback-correct'], ['Hòn đá', '--sk-color-role-feedback-wrong'], ['Con ốc sên', '--sk-color-palette-vang-hoe']] as const) {
    const cell = age.getByRole(text === 'Con ốc sên' ? 'radio' : 'button', { name: new RegExp(text) });
    await cell.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(cell).toBeFocused();
    await page.waitForTimeout(250);
    const shadow = await cell.evaluate((e) => getComputedStyle(e).boxShadow);
    expect(shadow, text).toContain(`${await colour(token)} 12px 13px`);
  }
});

test('nền là ảnh giấy', async ({ page }) => {
  await page.goto('/');
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundImage)).toMatch(/paper.*\.webp/);
});

test('tắt JavaScript: chỉ còn lời nhờ bật lại', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: baseURL! });
  const page = await context.newPage();
  await page.goto('/home/');
  // Playwright's text engine skips <noscript>, so by CSS.
  const words = page.locator('noscript p[lang="vi"]');
  await expect(words).toHaveText('Bố mẹ hãy bật JavaScript để dùng Science Kids.');
  await expect(words).toBeVisible();
  await expect(page.locator('#sk-app')).toBeHidden();
  await context.close();
});

test('trình duyệt thiếu tính năng: trang trình duyệt cũ, không phải app', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Trình duyệt này đã cũ quá')).toBeHidden();
  await page.addInitScript(() => {
    delete (window as { structuredClone?: unknown }).structuredClone;
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Trình duyệt này đã cũ quá' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'This browser is too old' })).toBeVisible();
  await expect(page.locator('#sk-app')).toBeHidden();
});

test('màn không tìm thấy có nút nghe lời nhờ bố mẹ, bấm thì tải tiếng', async ({ page }) => {
  await page.goto('/khong-co/');
  await page.getByRole('button', { name: 'Nghe', exact: true }).click();
  await expect(page.getByText('Nhờ bố mẹ giúp em nhé.')).toBeVisible();
});
