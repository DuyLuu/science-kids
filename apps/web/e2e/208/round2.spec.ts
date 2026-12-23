// SK-208 phần B vòng 2: những chỗ test sửa lỗi chưa phủ. Bản xuất có cờ debug.
// Ghi điều quan sát vào test-results/208-b2/*.json; các `expect.soft` là điều mong đợi.
import { expect, test, type Page } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { next, stats } from '../204/helpers.ts';
import { answer, question } from '../205/helpers.ts';
import { autoRead, byId, complete, profile } from './states.ts';

const OUT = 'test-results/208-b2';
const save = (name: string, seen: unknown) => {
  mkdirSync(OUT, { recursive: true });
  writeFileSync(`${OUT}/${name}.json`, JSON.stringify(seen, null, 1));
  console.log(name, JSON.stringify(seen));
};
const AGES = [['explorer', 'f8d6eae8'], ['discoverer', 'ab69269f'], ['scientist', 'fdf2deba']] as const;

/** Quên bài đang học dở. */
const clear = (page: Page) => page.evaluate(() => new Promise<void>((resolve, reject) => {
  const open = indexedDB.open('science-kids');
  open.onerror = () => reject(open.error);
  open.onsuccess = () => {
    const tx = open.result.transaction('in_progress', 'readwrite');
    tx.objectStore('in_progress').clear();
    tx.oncomplete = () => { open.result.close(); resolve(); };
  };
}));

test.use({ locale: 'vi-VN', viewport: { width: 1280, height: 720 } });
test.beforeEach(({ page }) => page.addInitScript(() => { if (location.protocol.startsWith('http')) localStorage.setItem('sk.mute', '1'); }));

const focused = (page: Page) => page.evaluate(() => {
  const e = document.activeElement as HTMLElement;
  if (!e || e === document.body) return 'BODY';
  return `${e.tagName}:${(e.getAttribute('aria-label') ?? e.textContent ?? '').trim().slice(0, 50)}${e.matches(':focus-visible') ? ' [vòng]' : ''}`;
});

/** Where the lesson stands. */
const where = (page: Page) => page.evaluate(() => {
  const step = document.querySelector('[data-testid="lesson-step"]');
  if (!step) return document.querySelector('[data-testid="lesson-start"]') ? 'start' : location.pathname;
  const at = document.querySelector('[data-testid="lesson-page"]')?.getAttribute('aria-label') ?? '';
  const scene = step.querySelector('[data-scene]')?.getAttribute('data-scene') ?? '';
  const q = step.querySelector('[data-key][data-status]');
  const head = step.querySelector('h2')?.textContent?.slice(0, 30) ?? '';
  return [step.getAttribute('data-step'), at, scene, q ? `${q.getAttribute('data-key')}=${q.getAttribute('data-status')}` : '', head].filter(Boolean).join(' | ');
});

async function hold(page: Page, selector: string) {
  await page.keyboard.press('Shift');
  const target = page.locator(selector).first();
  await target.focus();
  const trail = [await where(page)];
  for (let i = 0; i < 30; i++) {
    await page.keyboard.down('Enter');
    await page.waitForTimeout(130);
    const now = await where(page);
    if (now !== trail.at(-1)) trail.push(now);
  }
  await page.keyboard.up('Enter');
  await page.waitForTimeout(800);
  const now = await where(page);
  if (now !== trail.at(-1)) trail.push(now);
  return { trail, focus: await focused(page) };
}

test('b) giữ Enter lâu không nhảy hai bước', async ({ page }) => {
  test.setTimeout(400_000);
  const seen: Record<string, unknown> = {};
  for (const [age, id] of AGES) {
    const sample = byId(id);
    await profile(page, age);
    await autoRead(page, false);
    const open = async (step?: string) => {
      await clear(page);
      await page.goto(`/lesson/?id=${sample.id}${step ? `&step=${step}` : ''}`);
      await expect(page.getByTestId(step ? 'lesson-step' : 'lesson-start')).toBeVisible();
      await page.waitForTimeout(900);
    };
    await open();
    seen[`${age} START`] = await hold(page, '[data-testid="lesson-start"] button[aria-label*="Start the lesson"]');
    await open('warmup:0');
    await answer(page, { sample, phase: 'warmup', n: 0 }, true);
    await page.waitForTimeout(900);
    seen[`${age} Khởi động → câu kế`] = await hold(page, '[data-testid="lesson-next"]');
    await open('learn');
    seen[`${age} Học/Đọc trang 1`] = await hold(page, '[data-testid="lesson-next"]');
    await open('quiz:0');
    await answer(page, { sample, phase: 'quiz', n: 0 }, true);
    await page.waitForTimeout(900);
    seen[`${age} Quiz → câu kế`] = await hold(page, '[data-testid="lesson-next"]');
  }
  await profile(page, 'scientist');
  const lab = byId('fdf2deba');
  await clear(page);
  await page.goto(`/lesson/?id=${lab.id}&step=experiment`);
  await expect(page.getByTestId('lesson-step')).toBeVisible();
  await page.waitForTimeout(900);
  seen['thí nghiệm chặng 1'] = await hold(page, '[data-testid="lesson-next"]');
  save('giu-enter', seen);
  for (const [k, v] of Object.entries(seen)) expect.soft((v as any).trail.length, `${k}: ${(v as any).trail.join(' → ')}`).toBeLessThanOrEqual(2);
});

test('a) RouteFocus: bàn phím, chuột, Back/Forward, nội dung chậm', async ({ page }) => {
  test.setTimeout(240_000);
  const seen: Record<string, unknown> = {};
  await profile(page, 'discoverer');
  const home = async () => {
    await page.goto('/home/');
    await expect(page.locator('a[data-topic]').first()).toBeVisible();
    await page.waitForLoadState('networkidle');
  };
  const settle = () => page.waitForTimeout(900);
  const toTopic = async () => { await expect(page).toHaveURL(/\/topic\//); await settle(); return focused(page); };

  await home();
  await page.locator('a[data-topic]').first().click();
  seen['chuột: home → topic'] = await toTopic();
  await page.goBack(); await settle();
  seen['chuột rồi Back của trình duyệt'] = await focused(page);

  await home();
  await page.locator('a[data-topic]').first().focus();
  await page.keyboard.press('Enter');
  seen['phím: home → topic'] = await toTopic();
  await page.keyboard.press('Tab');
  seen['phím: Tab kế sau tiêu đề'] = await focused(page);
  await page.goBack(); await settle();
  seen['phím: Back'] = await focused(page);
  await page.goForward(); await settle();
  seen['phím: Forward'] = await focused(page);

  // Keyboard first, then the mouse: no jump.
  await home();
  await page.keyboard.press('Tab');
  await page.locator('a[data-topic]').first().click();
  seen['phím rồi chuột: home → topic'] = await toTopic();

  // Content that takes its time.
  for (const late of [2000, 6000]) {
    await home();
    await page.route('**/topics/*.json', async (route) => { await new Promise((r) => setTimeout(r, late)); await route.continue(); });
    await page.locator('a[data-topic]').first().focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('a[data-lesson]').first()).toBeVisible({ timeout: 20_000 });
    await settle();
    seen[`nội dung chậm ${late} ms`] = await focused(page);
    await page.unroute('**/topics/*.json');
  }

  // Keyboard user has already moved on while the content is late.
  await home();
  await page.route('**/topics/*.json', async (route) => { await new Promise((r) => setTimeout(r, 2000)); await route.continue(); });
  await page.locator('a[data-topic]').first().focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(500);
  await page.keyboard.press('Tab');
  const before = await focused(page);
  await page.waitForTimeout(3000);
  seen['đã Tab trong lúc chờ'] = { before, after: await focused(page) };
  await page.unroute('**/topics/*.json');

  // Tabs and settings, then the card dialog.
  await complete(page, byId('ab69269f'));
  await home();
  for (const path of ['/cards/', '/badges/', '/words/', '/home/']) {
    await page.locator(`a[href="${path}"]:visible`).first().focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(path));
    await settle();
    seen[`phím: tab ${path}`] = await focused(page);
  }
  await page.locator('a[href="/cards/"]:visible').first().focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/cards/);
  await settle();
  let found = false;
  for (let i = 0; i < 80 && !found; i++) {
    await page.keyboard.press('Tab');
    const label = await focused(page);
    if (label.startsWith('BUTTON') && !/Cài đặt|Settings|Listen|Nghe/.test(label)) {
      await page.keyboard.press('Enter');
      await page.waitForTimeout(500);
      found = (await page.locator('dialog[open]').count()) > 0;
    }
  }
  seen['mở được hộp thoại thẻ'] = found;
  seen['trong hộp thoại'] = await focused(page);
  await page.goBack(); await settle();
  seen['Back khi hộp thoại đang mở'] = { url: new URL(page.url()).pathname, dialog: await page.locator('dialog[open]').count(), focus: await focused(page) };
  save('route-focus', seen);
});

const zoom = (page: Page, percent: number) => page.evaluate((p) => { document.documentElement.style.fontSize = `${p}%`; }, percent);

test('e) dải báo mất mạng: 844x390, 667x375, 320x568, 100% và 200%', async ({ page, context }) => {
  test.setTimeout(300_000);
  const seen: Record<string, unknown> = {};
  for (const [age, id] of AGES) {
    await context.setOffline(false);
    await profile(page, age);
    await autoRead(page, false);
    for (const [width, height] of [[844, 390], [667, 375], [320, 568]] as const) {
      for (const percent of [100, 200]) {
        for (const step of ['quiz:0', 'learn']) {
          await context.setOffline(false);
          await page.setViewportSize({ width, height });
          await clear(page);
          await page.goto(`/lesson/?id=${byId(id).id}&step=${step}`);
          await expect(page.getByTestId('lesson-step')).toBeVisible();
          await page.waitForLoadState('networkidle');
          await zoom(page, percent);
          await context.setOffline(true);
          await expect(page.getByRole('status').filter({ hasText: /No internet|chưa có mạng/i })).toBeVisible();
          await page.waitForTimeout(700);
          const key = `${age} ${width}x${height} ${percent}% ${step}`;
          seen[key] = await page.evaluate(() => {
            const notice = [...document.querySelectorAll<HTMLElement>('p[role=status]')].find((e) => /No internet|chưa có mạng/i.test(e.textContent ?? ''))!;
            const n = notice.getBoundingClientRect();
            const over: string[] = [];
            for (const e of document.querySelectorAll<HTMLElement>('#sk-app header *, #sk-app button, #sk-app h1, #sk-app h2, #sk-app p')) {
              if (e === notice || notice.contains(e) || e.closest('.sk-visually-hidden') || !e.getClientRects().length) continue;
              if (e.tagName !== 'BUTTON' && e.children.length) continue;
              const r = e.getBoundingClientRect();
              const x = Math.min(r.right, n.right) - Math.max(r.left, n.left);
              const y = Math.min(r.bottom, n.bottom) - Math.max(r.top, n.top);
              if (x > 1 && y > 1) over.push(`${(e.getAttribute('aria-label') ?? e.textContent ?? '').trim().slice(0, 25)} ${Math.round(x)}x${Math.round(y)}`);
            }
            return { top: Math.round(n.top), left: Math.round(n.left), right: Math.round(n.right), bottom: Math.round(n.bottom), vw: innerWidth, over };
          });
          await page.screenshot({ path: `${OUT}/bao-${key.replace(/[ :%]/g, '-')}.png` }).catch(() => mkdirSync(OUT, { recursive: true }));
          await zoom(page, 100);
        }
      }
    }
  }
  save('dai-bao', seen);
  const bad = Object.entries(seen).filter(([, v]: any) => v.over.length || v.top < 0 || v.left < 0 || v.right > v.vw);
  expect.soft(bad).toEqual([]);
});

test('f) lưới Chơi 1280x640, 1024x640 chữ 200%, ba nhóm tuổi; d) không gì bị cắt ngang', async ({ page }) => {
  test.setTimeout(300_000);
  const seen: Record<string, unknown> = {};
  for (const [age, id] of AGES) {
    await profile(page, age);
    await autoRead(page, false);
    for (const [width, height, percent] of [[1280, 640, 200], [1024, 640, 200], [1280, 640, 100], [320, 568, 100], [320, 568, 200], [390, 844, 200]] as const) {
      for (const step of width < 700 ? ['play', 'learn', 'quiz:0'] : ['play']) {
        await page.setViewportSize({ width, height });
        await clear(page);
        await page.goto(`/lesson/?id=${byId(id).id}&step=${step}`);
        await expect(page.getByTestId('lesson-step')).toBeVisible();
        await page.waitForTimeout(900);
        await zoom(page, percent);
        await page.waitForTimeout(600);
        const key = `${age} ${width}x${height} ${percent}% ${step}`;
        await page.screenshot({ path: `${OUT}/luoi-${key.replace(/[ :%]/g, '-')}.png` }).catch(() => mkdirSync(OUT, { recursive: true }));
        seen[key] = await page.evaluate(() => {
          const covered: string[] = [];
          const cut: string[] = [];
          const root = document.querySelector<HTMLElement>('[data-testid="lesson-step"]')!;
          for (const e of document.querySelectorAll<HTMLElement>('#sk-app button, #sk-app a[href]')) {
            if (e.closest('.sk-visually-hidden, dialog') || !e.getClientRects().length) continue;
            e.scrollIntoView({ block: 'center', inline: 'center' });
            const r = e.getBoundingClientRect();
            const name = (e.getAttribute('aria-label') ?? e.textContent ?? '').trim().slice(0, 30);
            const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
            if (!hit || !(e === hit || e.contains(hit))) covered.push(`${name} @${Math.round(r.left)},${Math.round(r.top)}`);
            if (r.right > innerWidth + 1 || r.left < -1) cut.push(`${name} ${Math.round(r.left)}..${Math.round(r.right)}`);
          }
          // The words of the game under its baskets.
          const words = [...root.querySelectorAll<HTMLElement>('[data-play] > section:first-of-type')][0];
          const stage = words?.nextElementSibling as HTMLElement | null;
          const overlap = words && stage ? Math.round(words.getBoundingClientRect().bottom - stage.getBoundingClientRect().top) : undefined;
          return { covered, cut, overlap };
        });
        await zoom(page, 100);
      }
    }
  }
  save('luoi', seen);
});

test('c) tên đọc ở ba chế độ ngôn ngữ', async ({ page }) => {
  test.setTimeout(240_000);
  const seen: Record<string, unknown> = {};
  for (const mode of ['bilingual', 'vi_first', 'en_first']) {
    for (const [age, id] of AGES) {
      await profile(page, age, mode);
      await autoRead(page, false);
      if (mode === 'bilingual') await complete(page, byId(id));
      const snap = async (label: string, selector: string) => {
        seen[`${mode} ${age} ${label}`] = await page.locator(selector).evaluateAll((all) => all.filter((e) => e.getClientRects().length).slice(0, 4)
          .map((e) => ({ tên: e.getAttribute('aria-label'), hiện: (e as HTMLElement).innerText.replace(/\s+/g, ' ').trim() })));
      };
      await page.goto('/home/');
      await expect(page.locator('a[data-topic]').first()).toBeVisible();
      await snap('chặng', 'a[data-topic]');
      const href = await page.locator('a[data-topic]').first().getAttribute('href');
      await page.goto(href!);
      await expect(page.locator('a[data-lesson]').first()).toBeVisible();
      await snap('dòng bài', 'a[data-lesson]');
      await clear(page);
      await page.goto(`/lesson/?id=${byId(id).id}`);
      await expect(page.getByTestId('lesson-start')).toBeVisible();
      await snap('start', '[data-testid="lesson-start"] button[aria-label]');
      await page.goto(`/lesson/?id=${byId(id).id}&step=play`);
      await expect(page.getByTestId('lesson-step')).toBeVisible();
      await page.waitForTimeout(900);
      await snap('giỏ', '[data-testid="lesson-step"] button[data-group]');
    }
  }
  save('ten-doc', seen);
});
