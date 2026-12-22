import { expect, test } from '@playwright/test';

test.use({ locale: 'vi-VN' });

const SIZES = [{ width: 390, height: 844 }, { width: 834, height: 1112 }, { width: 1280, height: 800 }];

for (const viewport of SIZES) {
  test(`/dev/ui ở ${viewport.width}: đủ ba nhóm tuổi, không lỗi, không ra ngoài localhost`, async ({ page }) => {
    const problems: string[] = [];
    const outside: string[] = [];
    page.on('console', (m) => m.type() === 'error' && !m.location().url.includes('khong-co') && problems.push(m.text()));
    page.on('pageerror', (e) => problems.push(e.message));
    page.on('request', (r) => {
      const { hostname, protocol } = new URL(r.url());
      if (protocol.startsWith('http') && hostname !== 'localhost') outside.push(r.url());
    });
    page.on('response', (r) => r.status() >= 400 && !r.url().includes('khong-co') && problems.push(`${r.status()} ${r.url()}`));
    await page.setViewportSize(viewport);
    await page.goto('/dev/ui/');
    await page.waitForLoadState('networkidle');
    for (const age of ['explorer', 'discoverer', 'scientist']) await expect(page.getByTestId(`age-${age}`)).toBeVisible();

    // A picture that fails shows the paper placeholder, never the browser's broken-image icon.
    for (const age of ['explorer', 'discoverer', 'scientist']) {
      const missing = page.getByTestId(`age-${age}`).getByRole('img', { name: /Hình chưa hiện được/ });
      // Lazy pictures load (and fail) only once near the screen.
      const picture = missing.or(page.getByTestId(`age-${age}`).locator('img[src*="khong-co"]'));
      await picture.scrollIntoViewIfNeeded();
      await expect(missing).toBeVisible();
    }

    const fonts = await page.evaluate(async () => {
      await document.fonts.ready;
      const text = 'Tiếng Việt ễ ữ ợ';
      return {
        display: document.fonts.check('900 24px "Phudu"', text),
        body: document.fonts.check('400 16px "Be Vietnam Pro"', text),
        loaded: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.weight}`),
      };
    });
    expect(fonts.display && fonts.body).toBe(true);
    expect(fonts.loaded.join()).toContain('Phudu');
    expect(fonts.loaded.join()).toContain('Be Vietnam Pro');

    for (const [age, min] of [['explorer', 72], ['discoverer', 56], ['scientist', 48]] as const) {
      const section = page.getByTestId(`age-${age}`);
      for (const id of ['primary', 'icon']) {
        const box = await section.getByTestId(id).boundingBox();
        expect(box!.height, `${age} ${id}`).toBeGreaterThanOrEqual(min);
      }
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    expect(problems).toEqual([]);
    expect(outside).toEqual([]);
    await page.screenshot({ path: `${process.env.SK_SHOTS ?? 'test-results'}/dev-ui-${viewport.width}.png`, fullPage: true });
  });
}

test('giảm chuyển động: không có animation hay transition', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/dev/ui/');
  await page.waitForLoadState('networkidle');
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  const moving = await page.getByTestId('age-explorer').getByTestId('primary').evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(moving).toBe('0s');
});

test('không giảm chuyển động: nút có transition', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/dev/ui/');
  const moving = await page.getByTestId('age-explorer').getByTestId('primary').evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(moving).not.toBe('0s');
});
