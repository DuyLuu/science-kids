// SK-211: the three motion scenes against the ticket's criteria. `&step=learn` opens Học of the
// debug build; its pages are then free to turn (no start tap, so no listen gate).
import { expect, test, type Page } from '@playwright/test';
import { db } from '../203/support.ts';
import { lessons, next, pageNumber, start, stats, watch } from '../204/helpers.ts';

const byId = (prefix: string) => {
  const lesson = lessons.find((l) => l.id.startsWith(prefix))!;
  return { ...lesson, scene: lesson.lesson.learn.find((b: { type: string }) => b.type === 'motion_scene') };
};
const moon = byId('fe1d8bbd');
const echo = byId('3b374a1a');
const storm = byId('ab69269f');
const three = [['moon', moon], ['echo', echo], ['storm', storm]] as const;
type Lesson = typeof moon;

const root = (page: Page) => page.locator('[data-scene]');
const attr = (page: Page, name: 't' | 'cue' | 'playing' | 'voice') => root(page).getAttribute(`data-${name}`);
const canvas = (page: Page) => page.getByTestId('scene-canvas');
const playButton = (page: Page) => page.getByTestId('scene-play');
const forward = (page: Page) => page.getByRole('button', { name: /^(Next moment|Mốc sau)$/ });
const back = (page: Page) => page.getByRole('button', { name: /^(Previous moment|Mốc trước)$/ });
const slider = (page: Page) => page.locator('input[type="range"]');
const option = (page: Page, lesson: Lesson, right: boolean) =>
  page.locator(`[data-option="${lesson.scene.predict.options.find((o: { correct?: boolean }) => !!o.correct === right).key}"]`);
const last = (lesson: Lesson) => lesson.scene.cues.length - 1;

/** The scene page, before the guess, with the sound opened by its own listen button. */
async function open(page: Page, lesson: Lesson, unlock = true) {
  await page.goto(`/lesson/?id=${lesson.id}&step=learn`);
  for (let i = 0; i < 8 && !(await page.locator('[data-page="scene"]').count()); i++) await next(page).click();
  await expect(root(page)).toHaveAttribute('data-scene', 'predict');
  if (unlock) await root(page).getByRole('button', { name: /^(Listen|Nghe)$/ }).click();
}

async function noSideScroll(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  expect(await root(page).evaluate((el) => el.parentElement!.scrollWidth - el.parentElement!.clientWidth)).toBeLessThanOrEqual(0);
}

/** Inside the window and not under anything. */
async function inView(page: Page, selector: string) {
  const seen = await page.locator(selector).first().evaluate((el) => {
    const box = el.getBoundingClientRect();
    const at = (y: number) => el.contains(document.elementFromPoint(box.x + box.width / 2, y));
    return box.top >= 0 && box.bottom <= innerHeight + 0.5 && box.left >= 0 && box.right <= innerWidth + 0.5 && at(box.top + 8) && at(box.bottom - 8);
  });
  expect(seen, selector).toBe(true);
}

for (const [name, lesson] of three) {
  test(`${name}: chuột, chạy hết cảnh; mốc sau đợi lời mốc trước; rồi mở nút sang trang`, async ({ page }) => {
    test.setTimeout(180_000);
    const problems = watch(page);
    await open(page, lesson);
    await expect(canvas(page)).toHaveCount(0);
    await expect(next(page)).toHaveAttribute('aria-disabled', 'true');
    await option(page, lesson, true).click();
    await expect(root(page)).toHaveAttribute('data-playing', 'true');
    await expect(next(page)).toHaveAttribute('aria-disabled', 'true');
    await expect(root(page)).toHaveAttribute('data-scene', 'done', { timeout: 120_000 });
    await expect(next(page)).not.toHaveAttribute('aria-disabled', 'true');
    await expect(page.getByTestId('scene-explanation')).toContainText(lesson.scene.predict.explanation_correct.en);
    await expect.poll(() => attr(page, 'voice'), { timeout: 60_000 }).toBe('');
    // Every cue sounded in order, each after the one before had ended.
    const ids = lesson.scene.cues.map((c: { key: string }) => `learn.scene.${lesson.scene.key}.cue.${c.key}`);
    const { times, interrupted, failed } = await stats(page);
    const cues = times.filter((x) => x.id.includes('.cue.'));
    expect([...new Set(cues.map((x) => x.id))]).toEqual(ids);
    for (let i = 1; i < cues.length; i++) expect(cues[i]!.start, cues[i]!.id).toBeGreaterThanOrEqual(cues[i - 1]!.end);
    expect(interrupted.filter((id) => id.includes('.cue.'))).toEqual([]);
    expect(failed).toEqual([]);
    const [at] = await pageNumber(page);
    await next(page).click();
    expect((await pageNumber(page))[0]).toBe(at + 1);
    expect(problems).toEqual([]);
  });
}

test('đoán sai vẫn đi tiếp; tiến độ lưu không đổi (không điểm, không sao)', async ({ page }) => {
  await open(page, moon);
  const stored = async () => {
    const [row] = await db<Record<string, unknown>[]>(page, 'in_progress', 'all');
    return JSON.stringify(row, (key, value) => (/_at$|seconds|duration|time/.test(key) ? undefined : value));
  };
  const before = await stored();
  await option(page, moon, false).click();
  for (let i = 0; i < last(moon); i++) await forward(page).click();
  await expect(root(page)).toHaveAttribute('data-scene', 'done');
  await expect(page.getByTestId('scene-explanation')).toContainText(/Not quite|Chưa đúng/);
  await expect(page.getByTestId('scene-explanation')).toContainText(moon.scene.predict.explanation_wrong.en);
  expect(await stored()).toBe(before);
  // Back from the last cue: the running layout again, the arrow stays open.
  await back(page).click();
  await expect(root(page)).toHaveAttribute('data-scene', 'run');
  await expect(page.getByTestId('scene-guess')).toBeVisible();
  await expect(next(page)).not.toHaveAttribute('aria-disabled', 'true');
  const [at] = await pageNumber(page);
  await next(page).click();
  expect((await pageNumber(page))[0]).toBe(at + 1);
  // Coming back: the scene opens on its last cue.
  await page.getByRole('button', { name: /Trang trước|Previous page/ }).click();
  await expect(root(page)).toHaveAttribute('data-scene', 'done');
});

test('chuột: nút Chạy, Dừng, kéo thanh; nút sang trang đang khoá chỉ rung', async ({ page }) => {
  await open(page, echo);
  await option(page, echo, true).click();
  await playButton(page).click();
  await expect(root(page)).toHaveAttribute('data-playing', 'false');
  const stopped = await attr(page, 't');
  await page.waitForTimeout(1500);
  expect(await attr(page, 't')).toBe(stopped);
  const [at] = await pageNumber(page);
  await next(page).click({ force: true });
  expect((await pageNumber(page))[0]).toBe(at);
  const box = (await slider(page).boundingBox())!;
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + 13, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.55, y, { steps: 8 });
  await expect.poll(async () => Number(await attr(page, 't'))).toBeGreaterThan(4);
  expect(Number(await attr(page, 't'))).toBeLessThan(7);
  await expect(page.getByTestId('scene-subtitle')).toContainText(echo.scene.cues[2].say.en);
  await expect(slider(page)).toHaveAttribute('aria-valuetext', echo.scene.cues[2].alt.en);
  // Resting there says that cue.
  await expect.poll(async () => (await stats(page)).sounded).toContain(`learn.scene.${echo.scene.key}.cue.${echo.scene.cues[2].key}`);
  await page.mouse.move(box.x + box.width + 40, y, { steps: 8 });
  await page.mouse.up();
  await expect(root(page)).toHaveAttribute('data-scene', 'done');
});

test.describe('cảm ứng', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });

  test('chạm: chọn, dừng, từng mốc, kéo thanh ngang', async ({ page }) => {
    await open(page, storm);
    await option(page, storm, false).tap();
    await playButton(page).tap();
    await expect(root(page)).toHaveAttribute('data-playing', 'false');
    await forward(page).tap();
    await expect(root(page)).toHaveAttribute('data-cue', '1');
    await back(page).tap();
    await expect(root(page)).toHaveAttribute('data-cue', '0');
    await slider(page).scrollIntoViewIfNeeded();
    const box = (await slider(page).boundingBox())!;
    const y = box.y + box.height / 2;
    const cdp = await page.context().newCDPSession(page);
    const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', x?: number) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y }] });
    await touch('touchStart', box.x + 13);
    for (let i = 1; i <= 10; i++) await touch('touchMove', box.x + 13 + ((box.width - 14) * i) / 10);
    await touch('touchEnd');
    await expect(root(page)).toHaveAttribute('data-scene', 'done');
    await expect(next(page)).not.toHaveAttribute('aria-disabled', 'true');
  });
});

test('bàn phím: chọn, tiêu điểm vào nút Chạy, mũi tên nhảy mốc, giữ Enter chỉ một bước, bấm dồn đếm từng cú', async ({ page }) => {
  await open(page, moon);
  await option(page, moon, true).focus();
  // Held: the pick only, never the Play button that takes the focus.
  await page.keyboard.down('Enter');
  await page.keyboard.down('Enter');
  await page.keyboard.down('Enter');
  await page.keyboard.up('Enter');
  await expect(playButton(page)).toBeFocused();
  await expect(root(page)).toHaveAttribute('data-playing', 'true');
  await page.keyboard.press('Space');
  await expect(root(page)).toHaveAttribute('data-playing', 'false');
  await slider(page).focus();
  const [at] = await pageNumber(page);
  await page.keyboard.press('ArrowRight');
  await expect(root(page)).toHaveAttribute('data-t', '4.510');
  await page.keyboard.press('ArrowRight');
  await expect(root(page)).toHaveAttribute('data-t', '7.380');
  await page.keyboard.press('ArrowLeft');
  await expect(root(page)).toHaveAttribute('data-t', '4.510');
  await page.keyboard.press('End');
  await expect(root(page)).toHaveAttribute('data-scene', 'done');
  await page.keyboard.press('Home');
  await expect(root(page)).toHaveAttribute('data-cue', '0');
  // The arrows never turned the page.
  expect((await pageNumber(page))[0]).toBe(at);
  await forward(page).focus();
  await page.keyboard.down('Enter');
  await page.keyboard.down('Enter');
  await page.keyboard.down('Enter');
  await page.keyboard.up('Enter');
  await expect(root(page)).toHaveAttribute('data-cue', '1');
  // Every tap is a cue, as in the app.
  await forward(page).dblclick();
  await expect(root(page)).toHaveAttribute('data-cue', '3');
  // On the scene's own buttons the arrows are cues too; the page stays.
  await playButton(page).focus();
  await page.keyboard.press('ArrowLeft');
  await expect(root(page)).toHaveAttribute('data-cue', '2');
  expect((await pageNumber(page))[0]).toBe(at);
  // Tab reaches the slider, the three buttons and the way on.
  await slider(page).focus();
  const reached = new Set<string>();
  for (let i = 0; i < 9; i++) {
    await page.keyboard.press('Tab');
    reached.add(await page.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.getAttribute('data-testid') ?? ''));
  }
  expect([...reached].join('|')).toMatch(/scene-play/);
  expect([...reached].join('|')).toMatch(/Next moment|Mốc sau/);
  expect([...reached].join('|')).toMatch(/Listen to this moment|Nghe mốc này/);
});

test('giảm chuyển động: không tự chạy, "Bước kế" hiện ngay mốc sau', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, moon);
  await option(page, moon, true).click();
  await expect(playButton(page)).toHaveText(/Next step|Bước kế/);
  const drawn = () => canvas(page).innerHTML();
  await expect(canvas(page)).toHaveAttribute('data-ready', 'true');
  const first = await drawn();
  await page.waitForTimeout(3000);
  expect(await attr(page, 't')).toBe('0.000');
  expect(await attr(page, 'playing')).toBe('false');
  expect(await drawn()).toBe(first);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  for (const [i, cue] of moon.scene.cues.entries()) {
    if (!i) continue;
    await playButton(page).click();
    await expect(root(page)).toHaveAttribute('data-t', cue.t.toFixed(3));
    const still = await drawn();
    await page.waitForTimeout(150);
    expect(await drawn()).toBe(still);
  }
  await expect(root(page)).toHaveAttribute('data-scene', 'done');
  await playButton(page).click();
  await expect(root(page)).toHaveAttribute('data-cue', '0');
});

test('clip lỗi: cảnh vẫn đi tới hết', async ({ page }) => {
  test.setTimeout(120_000);
  await page.route(/\.(ogg|caf)(\?|$)/, (route) => route.abort());
  await open(page, storm);
  await option(page, storm, true).click();
  await expect(root(page)).toHaveAttribute('data-scene', 'done', { timeout: 90_000 });
  await expect(next(page)).not.toHaveAttribute('aria-disabled', 'true');
  expect((await stats(page)).failed.length).toBeGreaterThan(0);
});

test('ẩn tab thì dừng; bấm Chạy lại đọc lại câu bị cắt', async ({ page }) => {
  await open(page, moon);
  await option(page, moon, true).click();
  await expect.poll(async () => Number(await attr(page, 't')), { timeout: 30_000 }).toBeGreaterThan(0.5);
  const hide = (hidden: boolean) =>
    page.evaluate((value) => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => value });
      document.dispatchEvent(new Event('visibilitychange'));
    }, hidden);
  await hide(true);
  await expect(root(page)).toHaveAttribute('data-playing', 'false');
  const stopped = await attr(page, 't');
  await page.waitForTimeout(2500);
  expect(await attr(page, 't')).toBe(stopped);
  expect(await attr(page, 'voice')).toBe('');
  await hide(false);
  await page.waitForTimeout(500);
  expect(await attr(page, 'playing')).toBe('false');
  await playButton(page).click();
  await expect.poll(async () => Number(await attr(page, 't'))).toBeGreaterThan(Number(stopped));
});

test('đi thật từ màn bắt đầu: nghe qua các trang rồi tới cảnh, cảnh tự chạy', async ({ page }) => {
  test.setTimeout(180_000);
  const problems = watch(page);
  await page.goto(`/lesson/?id=${moon.id}&step=learn&start=1`);
  await start(page);
  for (let i = 0; i < 8 && !(await page.locator('[data-page="scene"]').count()); i++) {
    await expect(next(page)).not.toHaveAttribute('aria-disabled', 'true', { timeout: 40_000 });
    await next(page).click();
  }
  await expect.poll(async () => (await stats(page)).sounded).toContain(`learn.scene.${moon.scene.key}.question`);
  await option(page, moon, true).click();
  await expect(root(page)).toHaveAttribute('data-playing', 'true');
  await expect.poll(async () => Number(await attr(page, 't')), { timeout: 30_000 }).toBeGreaterThan(5);
  expect(problems).toEqual([]);
});

test('glow_dots, lit_disc, nhãn, mặt nạ sóng được vẽ', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, storm);
  await option(page, storm, true).click();
  await slider(page).press('End');
  await expect(canvas(page).locator('[data-part="dot"]')).toHaveCount(6); // after the bolt: fill 0.33
  await slider(page).press('ArrowLeft');
  await expect(canvas(page).locator('[data-part="dot"]')).toHaveCount(18);
  await open(page, moon);
  await option(page, moon, true).click();
  await expect(canvas(page).locator('[data-part="lit"]')).toHaveCount(0);
  await slider(page).press('ArrowRight');
  await expect(canvas(page).locator('[data-part="lit"]')).toHaveCount(1);
  await expect(canvas(page)).toContainText('From above');
  await expect(canvas(page)).toContainText('Nhìn từ trên');
  await open(page, echo);
  await option(page, echo, true).click();
  await slider(page).press('ArrowRight');
  await expect(canvas(page).locator('g[mask] [data-layer^="ring_"]').first()).toBeAttached();
});

const sizes = [[390, 844, 1], [360, 740, 1], [844, 390, 1], [820, 1180, 1], [1024, 768, 1], [1280, 640, 1], [390, 844, 2], [1280, 640, 2], [320, 568, 1], [320, 568, 2]] as const;

for (const [width, height, zoom] of sizes) {
  test(`bố cục ${width}×${height}${zoom > 1 ? ' chữ 200%' : ''}: không cuộn ngang, vùng chạm, hàng nút thấy được`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    if (zoom > 1) {
      await page.addInitScript(() =>
        document.addEventListener('DOMContentLoaded', () => (document.documentElement.style.fontSize = '200%')));
    }
    for (const [name, lesson] of three) {
      const shot = (state: string) => page.screenshot({ path: `test-results/211-layout/${width}x${height}${zoom > 1 ? '@200' : ''}-${name}-${state}.png` });
      await open(page, lesson, false);
      await noSideScroll(page);
      await page.waitForFunction(() => [...document.images].every((i) => i.complete));
      await shot('predict');
      await inView(page, '[data-testid="lesson-next"]');
      await option(page, lesson, false).click();
      await expect(canvas(page)).toHaveAttribute('data-ready', 'true');
      await noSideScroll(page);
      await shot('run');
      await inView(page, '[data-testid="lesson-next"]');
      for (const target of await root(page).locator('button, input[type="range"]').all()) {
        const box = (await target.boundingBox())!;
        expect(Math.min(box.width, box.height), await target.evaluate((e) => e.outerHTML.slice(0, 120))).toBeGreaterThanOrEqual(56);
      }
      // A tall phone at the usual text size: the three buttons are clear of the sticky way on.
      if (width === 390 && zoom === 1) await inView(page, '[data-testid="scene-play"]');
      if (width === 1280 && zoom === 1) for (const part of ['scene-canvas', 'scene-subtitle']) await inView(page, `[data-testid="${part}"]`);
      await slider(page).press('End');
      await expect(root(page)).toHaveAttribute('data-scene', 'done');
      await page.waitForTimeout(200);
      await noSideScroll(page);
      await shot('done');
      await inView(page, '[data-testid="lesson-next"]');
      if (width === 1280 && zoom === 1) {
        for (const part of ['[data-testid="scene-canvas"]', 'input[type="range"]', '[data-testid="scene-explanation"]']) await inView(page, part);
      }
    }
  });
}

test('ảnh từng mốc của ba bài, để so với scene-review.html', async ({ page }) => {
  test.setTimeout(180_000);
  await page.setViewportSize({ width: 820, height: 1180 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [name, lesson] of three) {
    await open(page, lesson, false);
    await option(page, lesson, true).click();
    await expect(canvas(page)).toHaveAttribute('data-ready', 'true');
    for (let i = 0; i <= last(lesson); i++) {
      if (i) await forward(page).click();
      await expect(root(page)).toHaveAttribute('data-cue', String(i));
      await page.waitForTimeout(150);
      await canvas(page).screenshot({ path: `test-results/211-cues/${name}-${i}.png` });
    }
  }
});

test('nút sang trang đang khoá ở trang cảnh: ổ khoá và lời của cảnh, không phải "đang nghe"', async ({ page }) => {
  await open(page, moon, false);
  await expect(next(page)).toHaveAttribute('aria-description', /guess|đoán/i);
  await expect(next(page)).not.toHaveAttribute('aria-description', /Listening|Đang nghe/i);
});

for (const [width, height] of [[844, 390], [932, 430], [740, 360]] as const) {
  test(`điện thoại nằm ngang ${width}×${height}: cảnh, lời và nút Chạy thấy cùng lúc; chữ nhãn đọc được`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const [name, lesson] of three) {
      await open(page, lesson, false);
      await option(page, lesson, false).click();
      await page.waitForTimeout(400);
      const foot = await next(page).evaluate((el) => el.closest('[class*="footer"]')!.getBoundingClientRect().top);
      const seen = async (what: string, box: { y: number; height: number } | null) => {
        console.log(name, `${width}x${height}`, what, Math.round(box!.y), Math.round(box!.y + box!.height), 'hàng nút', Math.round(foot));
        expect.soft(box!.y, `${name} ${what}`).toBeGreaterThanOrEqual(-1);
        expect.soft(box!.y + box!.height, `${name} ${what}`).toBeLessThanOrEqual(foot + 1);
      };
      await seen('cảnh', await canvas(page).boundingBox());
      await seen('nút Chạy', await playButton(page).boundingBox());
      // Its red handle, 32 high in the middle of the touch area, clear of the name above it.
      const touch = (await slider(page).boundingBox())!;
      const handle = { y: touch.y + (touch.height - 32) / 2, height: 32 };
      await seen('tay nắm', handle);
      const axis = (await slider(page).locator('xpath=preceding-sibling::*[1]').boundingBox())!;
      expect.soft(handle.y, `${name} nhãn thanh kéo`).toBeGreaterThanOrEqual(axis.y + axis.height - 1);
      const letters = await canvas(page).locator('text').evaluateAll((all) =>
        all.map((e) => ({ text: e.textContent, px: parseFloat(getComputedStyle(e).fontSize) * (e as SVGTextElement).getScreenCTM()!.a })));
      for (const l of letters) expect.soft(l.px, `${name} ${l.text}`).toBeGreaterThanOrEqual(9);
      await page.screenshot({ path: `test-results/211-layout/side-${width}x${height}-${name}.png` });
      await noSideScroll(page);
    }
  });
}

test('bấm đúp vào lựa chọn: chỉ là một lần đoán, cảnh vẫn chạy từ mốc đầu', async ({ page }) => {
  await open(page, moon);
  await option(page, moon, true).dblclick();
  await expect(root(page)).toHaveAttribute('data-playing', 'true');
  await expect(root(page)).toHaveAttribute('data-cue', '0');
});

for (const zoom of [1, 2]) {
  test(`390×844 chữ ${zoom * 100}%: cuộn tới đâu cảnh vẫn thấy trọn, và mọi nút cuộn tới được`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const [name, lesson] of three) {
      await open(page, lesson, false);
      if (zoom > 1) await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
      await option(page, lesson, false).click();
      await slider(page).press('End');
      await expect(root(page)).toHaveAttribute('data-scene', 'done');
      for (const target of [playButton(page), slider(page), page.getByTestId('scene-explanation').getByRole('button').first()]) {
        await target.focus();
        await target.scrollIntoViewIfNeeded();
        await page.waitForTimeout(350);
        const at = await target.evaluate((el) => {
          const scene = document.querySelector('[data-testid="scene-canvas"]')!.getBoundingClientRect();
          const foot = document.querySelector('[data-testid="lesson-next"]')!.closest('[class*="footer"]')!.getBoundingClientRect().top;
          const box = el.getBoundingClientRect();
          return { scene: Math.round(((Math.min(scene.bottom, foot) - Math.max(scene.top, 0)) / scene.height) * 100), under: scene.bottom - box.top, over: box.bottom - foot };
        });
        expect.soft(at.scene, `${name} cảnh`).toBeGreaterThanOrEqual(95);
        expect.soft(at.under, `${name} nút dưới cảnh`).toBeLessThanOrEqual(1);
        expect.soft(at.over, `${name} nút trên hàng nút`).toBeLessThanOrEqual(1);
      }
      await page.screenshot({ path: `test-results/211-layout/pin-${zoom}-${name}.png` });
    }
  });
}
