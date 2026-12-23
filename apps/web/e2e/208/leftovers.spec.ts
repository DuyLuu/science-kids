// SK-208 phần B: việc các ticket trước để lại. Đo và chụp; không sửa gì. Bản xuất có cờ debug.
import { expect, test, type Page } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { next } from '../204/helpers.ts';
import { autoRead, byId, complete, profile } from './states.ts';

const OUT = 'test-results/208-b';
const zoom = (page: Page, on: boolean) => page.evaluate((v) => { document.documentElement.style.fontSize = v; }, on ? '200%' : '');
const out: Record<string, unknown> = {};
const note = (key: string, value: unknown) => {
  mkdirSync(OUT, { recursive: true });
  out[key] = value;
  writeFileSync(`${OUT}/leftovers.json`, JSON.stringify(out, null, 1));
  console.log(key, JSON.stringify(value));
};

test.use({ locale: 'vi-VN' });
test.beforeEach(({ page }) => page.addInitScript(() => localStorage.setItem('sk.mute', '1')));

test('dải báo mất mạng và đầu bài, chữ 200%, màn thấp', async ({ page, context }) => {
  test.setTimeout(180_000);
  const lab = byId('fdf2deba');
  await profile(page, 'scientist');
  await autoRead(page, false);
  for (const [width, height] of [[844, 390], [1280, 640], [667, 375], [390, 844]] as const) {
    await context.setOffline(false);
    await page.setViewportSize({ width, height });
    for (const step of ['quiz:0', 'experiment']) {
      await context.setOffline(false);
      await page.goto(`/lesson/?id=${lab.id}&step=${step}`);
      await expect(page.getByTestId('lesson-step')).toBeVisible();
      await page.waitForLoadState('networkidle');
      await zoom(page, true);
      await context.setOffline(true);
      await expect(page.getByRole('status').filter({ hasText: /No internet|chưa có mạng/i })).toBeVisible();
      await page.waitForTimeout(800);
      const found = await page.evaluate(() => {
        const notice = [...document.querySelectorAll<HTMLElement>('p[role=status]')].find((e) => /No internet|chưa có mạng/i.test(e.textContent ?? ''))!;
        const n = notice.getBoundingClientRect();
        const over: string[] = [];
        for (const e of document.querySelectorAll<HTMLElement>('header *')) {
          if (e.children.length || !e.textContent?.trim() || e.closest('.sk-visually-hidden') || !e.getClientRects().length) continue;
          const r = e.getBoundingClientRect();
          const x = Math.min(r.right, n.right) - Math.max(r.left, n.left);
          const y = Math.min(r.bottom, n.bottom) - Math.max(r.top, n.top);
          if (x > 1 && y > 1) over.push(`"${e.textContent.trim().slice(0, 30)}" đè ${Math.round(x)}×${Math.round(y)}px`);
        }
        return { over, position: getComputedStyle(notice).position, notice: [n.left, n.top, n.width, n.height].map(Math.round) };
      });
      note(`dải báo ${width}x${height} 200% ${step}`, found);
      await page.screenshot({ path: `${OUT}/left-offline-${width}x${height}-${step.split(':')[0]}.png` });
      await zoom(page, false);
    }
  }
});

test('vi_first 844x390: câu cho người lớn ở thí nghiệm', async ({ page }) => {
  test.setTimeout(180_000);
  const lab = byId('fdf2deba');
  await profile(page, 'scientist', 'vi_first');
  await autoRead(page, false);
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto(`/lesson/?id=${lab.id}&step=experiment`);
  /** Is the grown-up line reachable and whole? */
  const look = async (where: string, selector: string) => {
    const target = page.locator(selector).first();
    if (!(await target.count())) return;
    const at = () => target.evaluate((e) => {
      const r = e.getBoundingClientRect();
      const cut: string[] = [];
      for (let p = e.parentElement; p && p !== document.documentElement; p = p.parentElement) {
        const c = getComputedStyle(p);
        const box = p.getBoundingClientRect();
        if (c.overflowY !== 'visible' && c.overflowY !== 'clip' && p.scrollHeight > p.clientHeight + 2) cut.push(`cuộn trong .${p.className.split(' ')[0]} (${p.scrollHeight}>${p.clientHeight})`);
        if (['hidden', 'clip'].includes(c.overflowY) && (r.bottom > box.bottom + 1)) cut.push(`cắt bởi .${p.className.split(' ')[0]} ${Math.round(r.bottom - box.bottom)}px`);
      }
      return { top: Math.round(r.top), bottom: Math.round(r.bottom), height: innerHeight, page: document.documentElement.scrollHeight, cut };
    });
    const before = await at();
    await page.screenshot({ path: `${OUT}/left-${where.replace(/\W+/g, '-')}.png` });
    await target.scrollIntoViewIfNeeded();
    note(where, { trước: before, sau_khi_cuộn: await at() });
    await page.evaluate(() => scrollTo(0, 0));
  };
  const lab_ = lab.lesson.experiment as any;
  for (const scale of [false, true]) {
    await page.goto(`/lesson/?id=${lab.id}&step=experiment`);
    await expect(page.getByTestId('lesson-step')).toBeVisible();
    await zoom(page, scale);
    const tag = scale ? '200%' : '100%';
    await look(`chuẩn bị ${tag} ô người lớn`, '[data-testid=experiment-adult]');
    await page.getByTestId('experiment-adult').click();
    await page.waitForTimeout(450);
    await next(page).click();
    await page.locator('[data-option]').first().click();
    for (let i = 0; i < lab_.steps.length; i++) {
      await page.waitForTimeout(450);
      await next(page).click();
      await look(`làm ${i + 1} ${tag} câu người lớn`, '[data-testid=experiment-step-adult]');
    }
  }
});

test('thẻ Đọc 1280x640 chữ 200%: cuộn trong', async ({ page }) => {
  const lab = byId('fdf2deba');
  await profile(page, 'scientist');
  await autoRead(page, false);
  await page.setViewportSize({ width: 1280, height: 640 });
  await page.goto(`/lesson/?id=${lab.id}&step=learn`);
  await expect(page.getByTestId('read-text')).toBeVisible();
  for (const scale of [false, true]) {
    await zoom(page, scale);
    await page.waitForTimeout(400);
    const inner = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('[data-testid=lesson-step] *')]
      .filter((e) => ['auto', 'scroll'].includes(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight + 2)
      .map((e) => `.${e.className.split(' ')[0]} thấy ${e.clientHeight}px / ${e.scrollHeight}px, tabindex ${e.getAttribute('tabindex')}`));
    note(`Đọc 1280x640 ${scale ? '200%' : '100%'}`, { cuộnTrong: inner, trang: await page.evaluate(() => `${document.documentElement.scrollHeight}/${innerHeight}`) });
    await page.screenshot({ path: `${OUT}/left-read-${scale ? 200 : 100}.png` });
  }
});

for (const [age, prefix] of [['discoverer', 'ab69269f'], ['scientist', 'fdf2deba']] as const) {
  test(`Thưởng ${age} 1023x768: nút loa có trong màn đầu không`, async ({ page }) => {
    await page.setViewportSize({ width: 1023, height: 768 });
    await profile(page, age);
    await autoRead(page, false);
    await complete(page, byId(prefix));
    await page.waitForTimeout(1500);
    await page.evaluate(() => scrollTo(0, 0));
    const found: unknown[] = [];
    for (const [width, height] of [[1023, 768], [1024, 768], [820, 1180]] as const) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(500);
      await page.evaluate(() => scrollTo(0, 0));
      found.push(await page.evaluate(() => ({
        size: `${innerWidth}x${innerHeight}`, page: document.documentElement.scrollHeight,
        loa: [...document.querySelectorAll<HTMLElement>('[data-testid=reward] button[aria-label]')]
          .filter((b) => /Listen|Nghe/.test(b.getAttribute('aria-label')!))
          .map((b) => `${b.getAttribute('aria-label')} đáy ${Math.round(b.getBoundingClientRect().bottom)}`),
        nútChính: Math.round(document.querySelector('[data-testid=lesson-next]')!.getBoundingClientRect().bottom),
      })));
      await page.screenshot({ path: `${OUT}/left-reward-${age}-${width}.png` });
    }
    note(`Thưởng ${age}`, found);
  });
}
