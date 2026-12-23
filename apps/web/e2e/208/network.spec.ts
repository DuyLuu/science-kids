// SK-208 mục 6: mạng và lưu trữ. Server nội dung "chết" bằng page.route, không tắt cổng nào.
// Bản xuất có cờ debug. Mỗi test ghi điều quan sát được vào test-results/208-b/net-*.json.
import { expect, test, type BrowserContext, type Page } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { db } from '../203/support.ts';
import { next, pageNumber, stats, watch } from '../204/helpers.ts';
import { answer, question, table } from '../205/helpers.ts';
import { Child } from './drive.ts';
import { autoRead, byId, index, PROFILE_ID, profile, rightTry } from './states.ts';

const OUT = 'test-results/208-b';
const CONTENT = 'http://localhost:4100';
const save = (name: string, seen: unknown) => {
  mkdirSync(OUT, { recursive: true });
  writeFileSync(`${OUT}/net-${name}.json`, JSON.stringify(seen, null, 1));
  console.log(name, JSON.stringify(seen, null, 1));
};
const failed = (page: Page) => page.locator('[data-picture="failed"]').count();
const body = async (page: Page) => (await page.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 160);
const start = async (page: Page) => {
  const button = page.getByTestId('lesson-start').getByRole('button', { name: /Bắt đầu bài|Start the lesson|Học tiếp|Continue|Tiếp/ });
  await expect(page.getByTestId('lesson-step').or(page.getByTestId('lesson-start'))).toBeVisible();
  if (await button.count()) await button.first().click();
};

test.use({ locale: 'vi-VN', viewport: { width: 390, height: 844 } });
test.beforeEach(({ page }) => page.addInitScript(() => { if (location.protocol.startsWith('http')) localStorage.setItem('sk.mute', '1'); }));

test('mất mạng giữa bài rồi có lại', async ({ page, context }) => {
  test.setTimeout(300_000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const sample = byId('ab69269f');
  await profile(page, 'discoverer');
  await page.goto(`/lesson/?id=${sample.id}`);
  await start(page);
  await page.waitForLoadState('networkidle');
  await context.setOffline(true);
  const banner = page.getByRole('status').filter({ hasText: /No internet|chưa có mạng/i });
  const seen: Record<string, unknown> = {};
  // Bài mở bằng Khởi động: trả lời mù mạng.
  for (let n = 0; n < sample.lesson.warmup.length; n++) {
    await expect(question(page)).toBeVisible();
    seen[`khởi động ${n}: hình hỏng`] = await failed(page);
    await page.waitForTimeout(500);
    await answer(page, { sample, phase: 'warmup', n }, true);
    await page.waitForTimeout(450);
    await next(page).click();
  }
  seen['dải báo mất mạng hiện'] = await banner.count();
  await expect(page.getByTestId('lesson-step')).toHaveAttribute('data-step', 'learn');
  await page.waitForTimeout(3000);
  seen['trang Học 1: hình hỏng khi mất mạng'] = await failed(page);
  const t0 = Date.now();
  await expect(next(page)).not.toHaveAttribute('aria-disabled', 'true', { timeout: 60_000 });
  seen['mũi tên mở sau (ms) khi mất mạng'] = Date.now() - t0;
  await next(page).click();
  await page.waitForTimeout(2000);
  seen['trang Học 2: hình hỏng khi mất mạng'] = await failed(page);
  await page.screenshot({ path: `${OUT}/net-offline.png` });
  const failedClips = (await stats(page)).failed.length;

  await context.setOffline(false);
  await page.waitForTimeout(3000);
  seen['dải báo sau khi có mạng'] = await banner.count();
  seen['trang đang mở: hình vẫn hỏng sau khi có mạng'] = await failed(page);
  const heard = (await stats(page)).heard.length;
  await page.getByRole('button', { name: /^(Listen|Nghe)$/ }).first().click();
  await page.waitForTimeout(6000);
  seen['bấm nghe lại sau khi có mạng: nghe thêm clip'] = (await stats(page)).heard.length - heard;
  seen['clip bỏ khi mất mạng'] = failedClips;
  await page.getByRole('button', { name: /^(Previous page|Trang trước)$/ }).click();
  await page.waitForTimeout(1500);
  seen['lật về trang 1 sau khi có mạng: hình hỏng'] = await failed(page);

  // Mất mạng rồi bấm "về danh sách bài".
  await context.setOffline(true);
  await page.getByRole('button', { name: /Back to the lesson list|Về danh sách bài/ }).click();
  await page.waitForTimeout(4000);
  seen['mất mạng, bấm về danh sách: địa chỉ'] = page.url();
  seen['mất mạng, bấm về danh sách: màn hình'] = await body(page).catch((e) => e.message);
  await page.screenshot({ path: `${OUT}/net-offline-back.png` });
  await context.setOffline(false);
  await page.goto('/home/');
  await expect(page.getByTestId('continue')).toBeVisible();
  seen['có mạng lại, home còn HỌC TIẾP'] = (await page.getByTestId('continue').innerText()).replace(/\s+/g, ' ').slice(0, 80);
  seen.errors = errors;
  save('offline', seen);
  expect(errors).toEqual([]);
});

for (const [name, pattern] of [['clip', /\.(ogg|caf|m4a)(\?|$)/], ['hình', /\/assets\/[^?]+\.(webp|png|svg|jpe?g)(\?|$)/]] as const) {
  test(`${name} 404: bài vẫn đi được tới hết`, async ({ page }) => {
    test.setTimeout(600_000);
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    let blocked = 0;
    await page.route((url) => url.origin === CONTENT && pattern.test(url.pathname), (route) => {
      blocked++;
      return route.fulfill({ status: 404, body: 'no' });
    });
    const sample = byId('f8d6eae8');
    await profile(page, 'explorer');
    await page.goto(`/lesson/?id=${sample.id}`);
    await start(page);
    const child = new Child(page, 'click', OUT);
    let shot = false;
    const original = child.learn.bind(child);
    child.learn = async () => {
      if (!shot) {
        shot = true;
        await page.waitForTimeout(1500);
        await page.screenshot({ path: `${OUT}/net-404-${name}-learn.png`, fullPage: true });
      }
      await original();
    };
    await expect(question(page)).toBeVisible();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${OUT}/net-404-${name}-question.png`, fullPage: true });
    const labels = await question(page).locator('[data-choice]').evaluateAll((all) => all.map((e) => (e.getAttribute('aria-label') ?? e.textContent ?? '').trim()));
    const t0 = Date.now();
    const steps = await child.walk(sample);
    await expect(page.getByTestId('reward')).toBeVisible();
    await page.screenshot({ path: `${OUT}/net-404-${name}-reward.png`, fullPage: true });
    save(`404-${name}`, { blocked, steps: steps.length, seconds: Math.round((Date.now() - t0) / 1000), 'tên các lựa chọn câu đầu': labels, errors });
    expect(blocked).toBeGreaterThan(0);
    expect(errors).toEqual([]);
  });
}

test('IndexedDB bị chặn: đi trọn một bài trong bộ nhớ, có báo, tải lại thì mất', async ({ page }) => {
  test.setTimeout(420_000);
  await page.addInitScript(() => {
    Object.defineProperty(window, 'indexedDB', { configurable: true, get() { throw new DOMException('blocked', 'SecurityError'); } });
  });
  const problems = watch(page);
  const notice = () => page.getByText(/sẽ không được giữ|won.t be kept|không lưu|not be saved|trình duyệt đang chặn|is blocking/i);
  const seen: Record<string, unknown> = {};
  const child = new Child(page, 'click', OUT);
  await child.welcome('Minh', 1);
  seen['home có dải báo'] = (await body(page)).slice(0, 160);
  await page.screenshot({ path: `${OUT}/net-blocked-home.png` });
  await child.openLesson('naming-and-grouping-animals', 1);
  const steps = await child.walk(byId('f8d6eae8'));
  seen.steps = steps.length;
  await page.getByTestId('reward-home').click();
  await expect(page).toHaveURL(/\/home\//);
  seen['sao sau bài'] = await page.getByTestId('stars').filter({ visible: true }).innerText();
  await page.getByRole('link', { name: /Cài đặt|Settings/ }).filter({ visible: true }).first().click();
  await expect(page.getByRole('switch')).toBeVisible();
  seen['cài đặt báo bị chặn'] = await notice().count();
  await page.reload();
  await page.waitForTimeout(2000);
  seen['tải lại'] = `${new URL(page.url()).pathname}: ${(await body(page)).slice(0, 80)}`;
  seen.console = [...new Set(problems)];
  save('blocked', seen);
});

/** A lesson standing on quiz question 1, the warmup answered (made by the engine). */
async function atQuiz(page: Page, prefix: string) {
  const { createSession, reduce } = await import('@science-kids/lesson-engine');
  const sample = byId(prefix);
  const now = Date.now();
  let s = createSession(sample.lesson, index.rules[sample.age], {
    attemptId: '33333333-3333-4333-8333-333333333333', childId: PROFILE_ID, ageGroup: sample.age, timeZone: 'Asia/Ho_Chi_Minh', now,
  });
  for (const item of s.content.warmup) s = reduce(s, { type: 'submit', phase: 'warmup', key: item.key, try: rightTry(item), now });
  await db(page, 'in_progress', 'put', { ...s.progress, step: { name: 'quiz', index: 0 }, play_completed: true }, `${PROFILE_ID}/${sample.id}`);
  return sample;
}

test('tải lại giữa Quiz: câu trả lời, thứ tự, bước còn nguyên; XP cộng một lần', async ({ page }) => {
  test.setTimeout(420_000);
  await profile(page, 'discoverer');
  await autoRead(page, false);
  const sample = await atQuiz(page, 'ab69269f');
  const url = `/lesson/?id=${sample.id}`;
  const seen: Record<string, unknown> = {};
  const order = () => page.locator('[data-testid=question] [data-option]').evaluateAll((all) => all.map((e) => e.getAttribute('data-option')).join(','));
  const reload = async () => {
    await page.reload();
    await start(page);
    await expect(page.getByTestId('lesson-step')).toBeVisible();
  };
  await page.goto(url);
  await start(page);
  for (let n = 0; n < sample.lesson.quiz.length; n++) {
    await expect(page.getByTestId('lesson-step')).toHaveAttribute('data-step', `quiz:${n}`);
    const item = sample.lesson.quiz[n] as any;
    const before = await order();
    if (n === 0 && item.format !== 'true_false') {
      await answer(page, { sample, phase: 'quiz', n }, false);
      await reload();
      expect(await order(), 'thứ tự sau tải lại').toBe(before);
      seen['sau khi sai rồi tải lại'] = await question(page).getAttribute('data-status');
    }
    if (item.format === 'arrange_board') {
      for (const slot of item.slots.filter((x: any) => !item.fixed?.includes(x.key))) {
        await page.waitForTimeout(450);
        await page.locator(`[data-testid=question] button[data-card="${slot.answer}"]`).click();
        await page.getByTestId(`slot-${slot.key}`).click();
      }
      await page.getByTestId('arrange-check').click();
    } else await answer(page, { sample, phase: 'quiz', n }, true);
    await expect(question(page)).toHaveAttribute('data-status', 'done');
    if (n === 2) {
      await reload();
      seen['sau khi trả lời xong câu 3 rồi tải lại'] = `${await page.getByTestId('lesson-step').getAttribute('data-step')} ${await question(page).getAttribute('data-status')}`;
    }
    await page.waitForTimeout(450);
    await next(page).click();
  }
  await expect(page.getByTestId('recap')).toBeVisible();
  await expect.poll(async () => (await table(page, 'records')).length).toBe(1);
  const [first] = await table<any>(page, 'records');
  seen['bản ghi'] = { score: first.score, xp: first.xp, stars: first.stars };
  await page.reload();
  await page.waitForTimeout(2000);
  seen['tải lại ở Tổng kết'] = (await body(page)).slice(0, 100);
  await page.screenshot({ path: `${OUT}/net-reload-recap.png` });
  const records = await table<any>(page, 'records');
  seen['số bản ghi sau tải lại'] = records.length;
  seen['in_progress'] = (await table(page, 'in_progress')).length;
  save('reload', seen);
  expect(records.filter((r) => r.id === first.id)).toEqual([first]);
});

test('hai tab cùng mở một bài', async ({ page, context }) => {
  test.setTimeout(420_000);
  await profile(page, 'discoverer');
  await autoRead(page, false);
  const sample = await atQuiz(page, 'ab69269f');
  const url = `/lesson/?id=${sample.id}`;
  const errors: string[] = [];
  const other = await (context as BrowserContext).newPage();
  for (const p of [page, other]) p.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await start(page);
  await other.goto(url);
  await start(other);
  const play = async (p: Page, right: boolean) => {
    await p.bringToFront();
    for (let n = 0; n < sample.lesson.quiz.length; n++) {
      const item = sample.lesson.quiz[n] as any;
      await expect(p.getByTestId('lesson-step')).toHaveAttribute('data-step', `quiz:${n}`);
      for (let t = 0; t < 3 && (await question(p).getAttribute('data-status')) !== 'done'; t++) {
        await p.waitForTimeout(450);
        // Bản ghi dở là của chung hai tab nên không đếm lượt thử bằng nó: bấm thẳng.
        if (item.format === 'arrange_board') {
          for (const slot of item.slots.filter((x: any) => !item.fixed?.includes(x.key))) {
            await p.locator(`[data-testid=question] button[data-card="${slot.answer}"]`).click();
            await p.getByTestId(`slot-${slot.key}`).click();
          }
          await p.getByTestId('arrange-check').click();
        } else {
          const option = (k: string) => p.locator(`[data-testid=question] [data-option="${k}"]`).first();
          const tried = right || t > 0;
          if (item.format === 'true_false') await option(String(tried ? item.answer : !item.answer)).click();
          else if (item.format === 'single_choice' || item.format === 'picture_bar_chart') await option(item.options.find((o: any) => o.correct === tried).key).click();
          else if (item.format === 'multi_choice') {
            for (const o of item.options.filter((o: any) => o.correct)) if ((await option(o.key).getAttribute('aria-checked')) !== 'true') await option(o.key).click();
            await p.getByTestId('question-check').click();
          } else for (const k of item.format === 'order_sequence' ? item.answer : item.answers) await option(k).click();
        }
        await expect(question(p)).toHaveAttribute('data-status', /retry|done/);
      }
      await p.waitForTimeout(450);
      await next(p).click();
    }
    await expect(p.getByTestId('recap')).toBeVisible();
  };
  const seen: Record<string, unknown> = {};
  await play(page, true);
  const [first] = await table<any>(page, 'records');
  seen['tab 1 xong'] = { records: (await table(page, 'records')).length, in_progress: (await table(page, 'in_progress')).length, score: first.score, xp: first.xp, stars: first.stars };
  // Tab 2 còn đứng ở câu 1 của lượt đã xong: trả lời tiếp.
  await other.bringToFront();
  seen['tab 2 lúc này'] = await other.getByTestId('lesson-step').getAttribute('data-step');
  await play(other, false);
  const records = await table<any>(page, 'records');
  seen['tab 2 xong'] = { records: records.length, in_progress: (await table(page, 'in_progress')).length, 'bản ghi đầu còn nguyên': JSON.stringify(records[0]) === JSON.stringify(first) };
  const home = await context.newPage();
  await home.goto('/home/');
  await expect(home.locator('[data-topic]').first()).toBeVisible();
  seen['home'] = { sao: await home.getByTestId('stars').filter({ visible: true }).innerText(), tiếp: (await home.getByTestId('continue').innerText()).replace(/\s+/g, ' ').slice(0, 90) };
  seen.errors = errors;
  save('two-tabs', seen);
  expect(errors).toEqual([]);
  expect(records).toHaveLength(1);
});

test('server nội dung chết lúc mở app', async ({ page }) => {
  test.setTimeout(420_000);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await profile(page, 'discoverer');
  const sample = byId('ab69269f');
  const seen: Record<string, unknown> = {};
  const dead = (url: URL) => url.origin === CONTENT;
  for (const path of ['/home/', `/lesson/?id=${sample.id}`, '/topic/?key=new-weather', '/cards/', '/badges/', '/words/', '/settings/', '/credits/']) {
    await page.route(dead, (r) => r.abort('connectionrefused'));
    await page.goto(path);
    await page.waitForTimeout(2500);
    const retry = page.getByRole('button', { name: /Thử lại|Try again|Retry/ });
    const row: Record<string, unknown> = { màn: (await body(page)).slice(0, 120), 'nút thử lại': await retry.count() };
    await page.screenshot({ path: `${OUT}/net-dead-${path.split('/')[1]}.png` });
    await page.unroute(dead);
    if (await retry.count()) {
      await retry.first().click();
      await page.waitForTimeout(2500);
      row['sau khi thử lại'] = (await body(page)).slice(0, 80);
    }
    seen[path.split('?')[0]!] = row;
  }
  // Chưa có hồ sơ.
  await db(page, 'profile', 'count');
  await page.goto('/settings/');
  await page.evaluate(() => indexedDB.deleteDatabase('science-kids'));
  await page.route(dead, (r) => r.abort('connectionrefused'));
  await page.goto('/welcome/');
  await page.waitForTimeout(2000);
  seen['/welcome'] = { màn: (await body(page)).slice(0, 120) };
  await page.getByRole('button', { name: 'Tiếp', exact: true }).click();
  await page.getByLabel('Tên gọi của bé').fill('Minh');
  await page.getByRole('radio', { name: 'Ếch' }).click();
  await page.getByRole('radio', { name: 'Lớp 1', exact: true }).click();
  await page.getByRole('button', { name: 'Bắt đầu hành trình' }).click();
  await page.waitForTimeout(2500);
  seen['/welcome → tạo hồ sơ'] = `${new URL(page.url()).pathname}: ${(await body(page)).slice(0, 100)}`;
  seen['giọng của hồ sơ tạo khi mất server'] = (await db<any[]>(page, 'profile', 'all'))[0]?.voice_mode;
  seen.errors = errors;
  save('dead-server', seen);
  expect(errors).toEqual([]);
});
