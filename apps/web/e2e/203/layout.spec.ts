// Three sizes: nothing scrolls sideways; every screen works with the keyboard and shows focus.
import { expect, test, type Page } from '@playwright/test';
import { createProfile, db } from './support.ts';

test.use({ locale: 'vi-VN' });

const SIZES = [
  { width: 390, height: 844 },
  { width: 820, height: 1180 },
  { width: 1280, height: 640 },
];
const shots = process.env.SK_SHOTS;

async function check(page: Page, name: string, width: number) {
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(900);
  const overflow = await page.evaluate(() => {
    const wide = [...document.querySelectorAll('main, main *')].filter((e) => {
      const r = e.getBoundingClientRect();
      return r.width > 0 && r.right > window.innerWidth + 24 && !e.closest('[aria-hidden="true"], .sk-visually-hidden');
    });
    const scrolled = [...document.querySelectorAll('*')].filter(
      (e) => e.scrollWidth > e.clientWidth + 1 && ['auto', 'scroll'].includes(getComputedStyle(e).overflowX),
    );
    return {
      page: document.documentElement.scrollWidth - window.innerWidth,
      wide: wide.slice(0, 3).map((e) => e.outerHTML.slice(0, 120)),
      scrolled: scrolled.length,
    };
  });
  expect(overflow, name).toEqual({ page: 0, wide: [], scrolled: 0 });
  if (shots) await page.screenshot({ path: `${shots}/${name}-${width}.png` });
}

/** Tab through the page: every stop is on screen and looks different from when it is not focused. */
async function keyboard(page: Page, name: string) {
  // No transitions, so that both looks are read at rest.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const seen = new Set<string>();
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(30);
    const stop = await page.evaluate(() => {
      const e = document.activeElement as HTMLElement | null;
      if (!e || e === document.body) return null;
      const look = () =>
        [e, ...e.querySelectorAll('*')].flatMap((x) =>
          [null, '::before', '::after'].map((pseudo) => {
            const c = getComputedStyle(x, pseudo);
            return `${c.boxShadow}|${c.outlineStyle} ${c.outlineWidth} ${c.outlineColor}`;
          })).join(';');
      const id = e.outerHTML.slice(0, 160);
      const r = e.getBoundingClientRect();
      const onScreen = r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
      // A ring of its own: the paper shadow every button has does not count.
      const focused = look();
      e.blur();
      const resting = look();
      e.focus({ preventScroll: true });
      return { id, ring: focused !== resting, onScreen };
    });
    if (!stop) continue;
    if (stop.id.startsWith('<nextjs')) continue;
    if (seen.has(stop.id)) break;
    seen.add(stop.id);
    expect(stop, `${name}: ${stop.id}`).toMatchObject({ ring: true, onScreen: true });
  }
  expect(seen.size, name).toBeGreaterThan(0);
}

for (const size of SIZES) {
  test(`${size.width} × ${size.height}`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize(size);
    await page.goto('/welcome/');
    await check(page, 'welcome', size.width);
    await keyboard(page, 'welcome');
    await page.getByRole('button', { name: 'Tiếp' }).click();
    await page.getByLabel('Tên gọi của bé').fill('Minh Anh');
    await page.getByRole('radio', { name: 'Ếch' }).click();
    await page.getByRole('radio', { name: 'Lớp 3', exact: true }).click();
    await check(page, 'profile', size.width);
    await keyboard(page, 'profile');
    await page.getByRole('button', { name: 'Bắt đầu hành trình' }).click();
    await expect(page.locator('[data-topic]').first()).toBeVisible();
    await check(page, 'home-new', size.width);

    // A journey under way: one topic done, the next one begun.
    const [profile] = await db<{ id: string }[]>(page, 'profile', 'all');
    const lessons = await page.evaluate(async () => {
      const index = await (await fetch('http://localhost:4100/v1/index.json')).json().catch(() => null);
      return index?.groups[1].topics.slice(0, 2).flatMap((t: { lessons: { id: string }[] }, i: number) =>
        t.lessons.slice(0, i ? 2 : undefined).map((l) => l.id));
    });
    const today = new Intl.DateTimeFormat('en-CA').format(Date.now());
    for (const [i, lesson] of (lessons ?? []).entries()) {
      await db(page, 'records', 'put', { id: `s${i}`, child_id: profile!.id, lesson_id: lesson, stars: (i % 3) + 1, local_date: today, completed_at: new Date().toISOString(), xp: 0 }, `s${i}`);
    }
    await page.reload();
    await expect(page.locator('[data-topic]').first()).toBeVisible();
    await check(page, 'home', size.width);
    await keyboard(page, 'home');
    await page.locator('[data-topic]').nth(1).click();
    await expect(page.locator('[data-lesson="1"]')).toBeVisible();
    await check(page, 'topic', size.width);
    await keyboard(page, 'topic');
    await page.goto('/settings/');
    await expect(page.getByRole('switch')).toBeVisible();
    await check(page, 'settings', size.width);
    await keyboard(page, 'settings');
    await page.getByRole('button', { name: 'Xoá dữ liệu của bé trên trình duyệt này' }).click();
    await check(page, 'gate', size.width);
    await keyboard(page, 'gate');
    const label = (await page.getByRole('textbox').getAttribute('aria-label'))!;
    const [a, b] = label.match(/\d+/g)!.map(Number);
    await page.getByRole('textbox').fill(String(a! * b!));
    await page.keyboard.press('Enter');
    await check(page, 'delete-step1', size.width);
    await page.goto('/credits/');
    await expect(page.locator('li').first()).toBeVisible();
    await check(page, 'credits', size.width);
    await keyboard(page, 'credits');
  });
}
