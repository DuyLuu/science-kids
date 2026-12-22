// SK-211, tester: what scene.spec.ts does not reach (rapid taps, a second viewing, leaving in the
// middle, one voice at a time, language modes, more window sizes, axe).
import { expect, test, type Page } from '@playwright/test';
import { countSources, lessons, next, pageNumber, setProfile, sources, stats, watch } from '../204/helpers.ts';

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
const slider = (page: Page) => page.locator('input[type="range"]');
const prevPage = (page: Page) => page.getByRole('button', { name: /Trang trước|Previous page/ });
const firstOption = (page: Page) => root(page).locator('[data-option]').first();
const OUT = 'test-results/211-tester';

async function open(page: Page, lesson: Lesson, unlock = true) {
  await page.goto(`/lesson/?id=${lesson.id}&step=learn`);
  for (let i = 0; i < 8 && !(await page.locator('[data-page="scene"]').count()); i++) await next(page).click();
  await expect(root(page)).toHaveAttribute('data-scene', 'predict');
  if (unlock) await root(page).getByRole('button', { name: /^(Listen|Nghe)$/ }).click();
}

test('bấm dồn ▶ năm lần cách nhau 150ms: mỗi lần một mốc (như iOS)', async ({ page }) => {
  await countSources(page);
  await open(page, moon);
  await firstOption(page).click();
  await playButton(page).click();
  const box = (await forward(page).boundingBox())!;
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  await playButton(page).click(); // run
  await playButton(page).hover();
  // Real consecutive clicks: the browser counts them (detail 1, 2, 3…), as quick taps of a child.
  for (let n = 1; n <= 5; n++) {
    await page.mouse.move(x, y);
    await page.mouse.down({ clickCount: n });
    await page.mouse.up({ clickCount: n });
    await page.waitForTimeout(150);
  }
  const cue = await attr(page, 'cue');
  console.log('cue sau 5 lần bấm ▶ liền nhau:', cue);
  const s = await sources(page);
  console.log('nguồn âm cùng lúc nhiều nhất:', s.max, 'player', (await stats(page)).maxPlaying);
  expect.soft(s.max).toBeLessThanOrEqual(1);
  expect.soft(cue).toBe('5');
});

test('chạm dồn ▶ trên cảm ứng', async ({ browser }) => {
  const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await open(page, moon);
  await firstOption(page).tap();
  await playButton(page).tap();
  await page.waitForTimeout(700);
  for (let n = 0; n < 4; n++) {
    await forward(page).tap();
    await page.waitForTimeout(150);
  }
  console.log('cue sau 4 lần chạm ▶ liền nhau:', await attr(page, 'cue'), 'playing', await attr(page, 'playing'));
  expect.soft(await attr(page, 'cue')).toBe('4');
  await context.close();
});

test('mốc cuối: nút chính ghi gì; xem lại lần hai; rời trang giữa chừng và đã xong rồi vào lại', async ({ page }) => {
  test.setTimeout(240_000);
  await countSources(page);
  const problems = watch(page);
  await open(page, echo);
  await firstOption(page).click();
  // Leave in the middle of the run and come back.
  await expect.poll(async () => Number(await attr(page, 't')), { timeout: 30_000 }).toBeGreaterThan(0.5);
  await prevPage(page).click();
  await page.waitForTimeout(100);
  await next(page).click({ timeout: 30_000 });
  await expect(root(page)).toHaveAttribute('data-scene', 'run');
  console.log('quay lại giữa chừng: t', await attr(page, 't'), 'nút', await playButton(page).innerText(), 'playing', await attr(page, 'playing'));
  await playButton(page).click();
  await slider(page).press('End');
  await expect(root(page)).toHaveAttribute('data-scene', 'done');
  console.log('ở mốc cuối (kéo/End): nút ghi', await playButton(page).innerText());
  await page.waitForTimeout(400);
  await playButton(page).click();
  await expect(root(page)).toHaveAttribute('data-scene', 'run');
  expect(await attr(page, 'playing')).toBe('true');
  expect(Number(await attr(page, 't'))).toBeLessThan(1);
  await expect(next(page)).not.toHaveAttribute('aria-disabled');
  await expect(root(page)).toHaveAttribute('data-scene', 'done', { timeout: 90_000 });
  console.log('lần hai, vừa tới mốc cuối: nút ghi', await playButton(page).innerText());
  await expect.poll(() => attr(page, 'playing'), { timeout: 60_000 }).toBe('false');
  console.log('lần hai, đọc xong: nút ghi', await playButton(page).innerText());
  // Back and in again once finished.
  await prevPage(page).click();
  await next(page).click({ timeout: 30_000 });
  await expect(root(page)).toHaveAttribute('data-scene', 'done');
  await expect(next(page)).not.toHaveAttribute('aria-disabled');
  console.log('vào lại sau khi xong: nút ghi', await playButton(page).innerText());
  await page.waitForTimeout(1500);
  expect.soft((await sources(page)).now).toBe(0);
  expect.soft((await sources(page)).max).toBeLessThanOrEqual(1);
  expect(problems).toEqual([]);
});

test('đổi trang, thoát bài giữa lúc đang đọc; bấm loa, kéo thanh khi đang đọc: một nguồn âm, không còn tiếng sau khi rời', async ({ page }) => {
  test.setTimeout(180_000);
  await countSources(page);
  const problems = watch(page);
  await open(page, moon);
  await firstOption(page).click();
  await expect.poll(async () => (await sources(page)).now).toBe(1);
  await prevPage(page).click();
  await page.waitForTimeout(1500);
  const speaking = await stats(page);
  console.log('sau khi lui trang giữa lúc đọc: interrupted', speaking.interrupted.filter((x) => x.includes('scene')));
  expect.soft(speaking.times.filter((x) => x.id.includes('.cue.') && x.end === 0)).toEqual([]);

  await next(page).click({ timeout: 30_000 });
  await playButton(page).click();
  await page.waitForTimeout(600);
  const listen = root(page).getByRole('button', { name: /Listen to this moment|Nghe mốc này/ });
  await listen.click();
  await listen.click();
  await listen.click();
  await page.waitForTimeout(400);
  console.log('nghe lại 3 lần: now', (await sources(page)).now, 'playing', await attr(page, 'playing'), 'voice', await attr(page, 'voice'));
  // Drag while the line is read.
  const box = (await slider(page).boundingBox())!;
  await page.mouse.move(box.x + 13, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height / 2, { steps: 6 });
  await page.waitForTimeout(100);
  console.log('đang kéo sang mốc khác: nguồn đang kêu', (await sources(page)).now);
  expect.soft((await sources(page)).now).toBe(0);
  await page.mouse.up();
  await page.waitForTimeout(900);
  expect.soft((await sources(page)).now).toBe(1);
  // Mash the three buttons.
  for (let i = 0; i < 30; i++) {
    await [playButton(page), forward(page), playButton(page), page.getByRole('button', { name: /^(Previous moment|Mốc trước)$/ })][i % 4]!.click();
    await page.waitForTimeout(60 + (i % 5) * 120);
  }
  expect.soft((await sources(page)).max).toBeLessThanOrEqual(1);
  // Leave the lesson while it speaks.
  await slider(page).press('Home');
  await expect.poll(async () => (await sources(page)).now).toBe(1);
  await page.locator('header button').first().click();
  await page.waitForTimeout(1200);
  console.log('thoát bài: url', page.url(), 'nguồn đang kêu', (await sources(page)).now);
  expect.soft(page.url()).not.toContain('/lesson/');
  expect.soft((await sources(page)).now).toBe(0);
  expect.soft((await sources(page)).max).toBeLessThanOrEqual(1);
  expect.soft(problems).toEqual([]);
});

test('đoán ngay khi câu hỏi đang đọc; nghe lại ở mốc cuối đọc cả giải thích', async ({ page }) => {
  await countSources(page);
  await open(page, storm);
  await firstOption(page).click();
  await page.waitForTimeout(500);
  expect.soft((await sources(page)).max).toBeLessThanOrEqual(1);
  await slider(page).press('End');
  await expect.poll(() => attr(page, 'voice'), { timeout: 60_000 }).toBe('');
  const cueId = `learn.scene.${storm.scene.key}.cue.${storm.scene.cues.at(-1).key}`;
  const clips = (await stats(page)).times.filter((x) => x.id === cueId).length;
  console.log('số clip đã đọc ở mốc cuối (say + giải thích):', clips);
  expect(clips).toBeGreaterThanOrEqual(2);
});

test('nút sang trang đang khoá ở trang Học thường: Explorer và Discoverer vẫn loa và dải nghe', async ({ page }) => {
  for (const age of ['explorer', 'discoverer'] as const) {
    const lesson = lessons.find((l) => l.age === age && !l.lesson.learn.some((b: { type: string }) => b.type === 'motion_scene'))!;
    await page.goto(`/lesson/?id=${lesson.id}&step=learn&start=1`);
    await page.getByTestId('lesson-start').getByRole('button', { name: /Bắt đầu bài|Start the lesson/ }).click();
    await expect(next(page)).toHaveAttribute('data-held', 'true');
    await page.waitForTimeout(300);
    const info = await next(page).evaluate((el) => ({
      svgs: el.querySelectorAll('svg').length,
      strip: !!el.querySelector(':scope > span[aria-hidden] > span'),
      padding: getComputedStyle(el).paddingBottom,
      description: el.getAttribute('aria-description'),
    }));
    console.log(age, JSON.stringify(info));
    expect(info.strip).toBe(true);
    expect(parseFloat(info.padding)).toBeGreaterThan(0);
    expect(info.description).toMatch(/Listening|Đang nghe/i);
    await next(page).screenshot({ path: `${OUT}/held-${age}.png` });
  }
});

test('axe: đoán, đang chạy, giải thích', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const check = async (where: string) => {
    await page.waitForTimeout(500);
    await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
    const found = await page.evaluate(async () => (await (window as any).axe.run(document)).violations
      .map((v: any) => `${v.impact} ${v.id}: ${v.nodes.slice(0, 3).map((n: any) => n.target.join(' ')).join(', ')}`));
    console.log('axe', where, JSON.stringify(found));
    expect.soft(found.filter((f: string) => /^(serious|critical)/.test(f)), where).toEqual([]);
  };
  for (const [name, lesson] of three) {
    await open(page, lesson, false);
    await check(`${name} predict`);
    await root(page).locator('[data-option]').last().click();
    await check(`${name} run`);
    const s = slider(page);
    console.log(name, 'thanh kéo: tên', await s.getAttribute('aria-label'), '| giá trị', await s.getAttribute('aria-valuetext'), '| tên hình', (await canvas(page).getAttribute('aria-label'))!.slice(0, 120));
    await s.press('End');
    await check(`${name} done`);
  }
});

test('bàn phím ở trang cảnh: phím trái khi tiêu điểm ở nút Chạy', async ({ page }) => {
  await open(page, moon, false);
  await firstOption(page).focus();
  await page.keyboard.press('Enter');
  await expect(playButton(page)).toBeFocused();
  const outline = await playButton(page).evaluate((el) => `${getComputedStyle(el).outlineStyle} ${getComputedStyle(el).outlineWidth}`);
  console.log('viền tiêu điểm nút Chạy:', outline);
  const [at] = await pageNumber(page);
  await page.keyboard.press('ArrowLeft');
  console.log('← khi ở nút Chạy: trang', at, '->', (await pageNumber(page))[0]);
});

const sizes = [
  [390, 844, 1], [360, 740, 1], [844, 390, 1], [740, 360, 1], [820, 1180, 1], [1024, 768, 1], [1280, 640, 1], [390, 844, 2], [1280, 640, 2],
] as const;

for (const mode of ['bilingual', 'vi_first', 'en_only'] as const) {
  test(`ngôn ngữ ${mode}: mọi cỡ màn, bấm Chạy thấy cảnh, nhãn không đè nhau, không cắt chữ`, async ({ page }) => {
    test.setTimeout(420_000);
    await setProfile(page, { language_mode: mode, voice_mode: 'both', age_group: 'discoverer' });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    for (const [width, height, zoom] of sizes) {
      await page.setViewportSize({ width, height });
      for (const [name, lesson] of three) {
        const tag = `${mode}-${width}x${height}${zoom > 1 ? '@200' : ''}-${name}`;
        await open(page, lesson, false);
        if (zoom > 1) await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
        await page.waitForTimeout(300);
        await root(page).locator('[data-option]').last().click();
        await expect(canvas(page)).toHaveAttribute('data-ready', 'true');
        await page.waitForTimeout(300);
        await playButton(page).click(); // pause the run that began by itself
        await playButton(page).click(); // the child presses Play
        await page.waitForTimeout(500);
        const measure = () => page.evaluate(() => {
          const svg = document.querySelector('[data-testid="scene-canvas"]')!;
          const box = svg.getBoundingClientRect();
          const footer = document.querySelector('[data-testid="lesson-next"]')!.closest('[class*="footer"]')!;
          const sticky = getComputedStyle(footer).position === 'sticky' ? footer.getBoundingClientRect().top : innerHeight;
          const bottom = Math.min(innerHeight, sticky);
          const seen = Math.max(0, Math.min(box.bottom, bottom) - Math.max(box.top, 0)) / box.height;
          const texts = [...svg.querySelectorAll('text')].map((e) => ({ t: e.textContent!, r: e.getBoundingClientRect(), g: e.closest('[data-layer]')!.getAttribute('data-layer') }));
          const overlap: string[] = [];
          const outside: string[] = [];
          texts.forEach((a, i) => {
            if (a.r.left < box.left - 1 || a.r.right > box.right + 1 || a.r.top < box.top - 1 || a.r.bottom > box.bottom + 1) outside.push(a.t);
            for (const b of texts.slice(i + 1)) {
              if (a.g === b.g) continue;
              if (Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 2 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) > 3) overlap.push(`${a.t}/${b.t}`);
            }
          });
          const px = Math.min(...[...svg.querySelectorAll('text')].map((e) => parseFloat(getComputedStyle(e).fontSize) * (e as SVGTextElement).getScreenCTM()!.a));
          const clipped = [...document.querySelectorAll<HTMLElement>('[data-scene] button, [data-scene] span, [data-scene] p, [data-scene] div')]
            .filter((e) => e.clientWidth > 4 && e.scrollWidth > e.clientWidth + 1 && !e.className.toString().includes('visually'))
            .map((e) => `${e.tagName}:${e.textContent!.slice(0, 30)}`);
          const scroller = document.querySelector('[data-scene]')!.parentElement!;
          return {
            seen: Math.round(seen * 100), canvas: Math.round(box.width), px: Math.round(px * 10) / 10, overlap, outside, clipped,
            side: Math.max(document.documentElement.scrollWidth - innerWidth, scroller.scrollWidth - scroller.clientWidth),
          };
        });
        const run = await measure();
        await page.screenshot({ path: `${OUT}/${tag}-run.png` });
        await slider(page).press('End');
        await expect(root(page)).toHaveAttribute('data-scene', 'done');
        await page.waitForTimeout(700);
        const done = await measure();
        await page.screenshot({ path: `${OUT}/${tag}-done.png` });
        console.log(tag, 'chạy', JSON.stringify(run), 'xong', JSON.stringify({ seen: done.seen, side: done.side, clipped: done.clipped, overlap: done.overlap }));
        expect.soft(run.seen, `${tag} cảnh thấy được khi chạy (%)`).toBeGreaterThanOrEqual(90);
        expect.soft(run.overlap, `${tag} nhãn đè nhau`).toEqual([]);
        expect.soft(run.outside, `${tag} nhãn ra ngoài khung`).toEqual([]);
        expect.soft(Math.max(run.side, done.side), `${tag} cuộn ngang`).toBeLessThanOrEqual(0);
      }
    }
  });
}

test('thoát bài giữa lúc đang đọc: tiếng dừng', async ({ page }) => {
  await countSources(page);
  const problems = watch(page);
  await open(page, moon);
  await firstOption(page).click();
  await expect.poll(async () => (await sources(page)).now).toBe(1);
  await page.locator('header button').first().click();
  await page.waitForTimeout(1500);
  console.log('thoát bài: url', page.url(), 'nguồn đang kêu', (await sources(page)).now);
  expect.soft(page.url()).not.toContain('/lesson/');
  expect.soft((await sources(page)).now).toBe(0);
  expect.soft((await sources(page)).max).toBeLessThanOrEqual(1);
  expect.soft(problems).toEqual([]);
});

test('đoán xong rồi tải lại trang: cảnh hỏi đoán lại, nút sang trang khoá lại (như iOS, không lưu đoán)', async ({ page }) => {
  await open(page, moon);
  await firstOption(page).click();
  await slider(page).press('End');
  await expect(next(page)).not.toHaveAttribute('aria-disabled');
  const before = await pageNumber(page);
  await page.reload();
  await expect(page.getByTestId('lesson-page').or(page.getByTestId('lesson-start'))).toBeVisible();
  const started = !(await page.getByTestId('lesson-start').count());
  console.log('sau tải lại: trang trước', before[0], '| màn Bắt đầu?', !started, '| trang', started ? (await pageNumber(page))[0] : null, '| cảnh', await root(page).count());
  for (let i = 0; i < 8 && !(await root(page).count()); i++) await next(page).click();
  await expect(root(page)).toHaveAttribute('data-scene', 'predict');
  await expect(next(page)).toHaveAttribute('aria-disabled', 'true');
});

test('giảm chuyển động ở màn giải thích: không còn animation nào đang chạy', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, echo);
  await firstOption(page).click();
  await slider(page).press('End');
  await expect(root(page)).toHaveAttribute('data-scene', 'done');
  await page.waitForTimeout(300);
  const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
  console.log('animation đang chạy:', running);
  expect(running).toBe(0);
});
