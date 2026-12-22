// SK-208 (tester): the joins between SK-203 and SK-204, and the corners their own tests skip.
import { expect, test, type Page } from '@playwright/test';
import { createSession, reduce, questionStatus, type SessionAction, type SessionState, type Try } from '@science-kids/lesson-engine';
import { readFileSync } from 'node:fs';
import { counts, createProfile, db } from '../203/support.ts';
import { next, pageNumber, sample, start, stats, step, watch } from '../204/helpers.ts';

const index = JSON.parse(readFileSync('.content/v1/index.json', 'utf8'));
const lessonFile = (id: string) => JSON.parse(readFileSync(`.content/v1/lessons/${id}.json`, 'utf8'));

test.use({
  locale: 'vi-VN',
  viewport: { width: 390, height: 844 },
  launchOptions: { args: ['--mute-audio', '--autoplay-policy=document-user-activation-required'] },
});

/** An attempt with every question answered, standing on the last quiz question (made by the engine). */
function almostDone(lessonId: string, childId: string) {
  const { lesson } = lessonFile(lessonId);
  const now = Date.now();
  let s: SessionState = createSession(lesson, index.rules.discoverer, {
    attemptId: '22222222-2222-4222-8222-222222222222', childId, ageGroup: 'discoverer', timeZone: 'Asia/Ho_Chi_Minh', now,
  });
  const act = (a: SessionAction) => { s = reduce(s, { ...a, now }); };
  for (const phase of ['warmup', 'quiz'] as const) {
    for (const item of phase === 'warmup' ? s.content.warmup : s.content.quiz) {
      const i = item as any;
      const right: Try =
        i.format === 'single_choice' ? { selected: i.options.find((o: any) => o.correct).key }
          : i.format === 'multi_choice' ? { selected: i.options.filter((o: any) => o.correct).map((o: any) => o.key) }
            : i.format === 'true_false' ? { value: i.answer }
              : i.format === 'order_sequence' ? { order: i.items.map((x: any) => x.key) }
                : i.format === 'picture_bar_chart' ? { selected: (i.options ?? i.chart.bars)[0].key }
                  : { filled: [i.bank[0].key] };
      for (let t = 0; t < 3 && questionStatus(s, phase, item).kind !== 'done'; t++) act({ type: 'submit', phase, key: item.key, try: right });
      expect(questionStatus(s, phase, item).kind, `${phase} ${item.key} ${i.format}`).toBe('done');
    }
  }
  for (const g of s.content.explore?.groups ?? []) act({ type: 'select_group', key: g.key });
  return { ...s.progress, step: { name: 'quiz', index: s.content.quiz.length - 1 }, play_completed: true };
}

const topics = index.groups.find((g: any) => g.age_group === 'discoverer').topics;
const plain = (id: string) => [...lessonFile(id).lesson.quiz, ...lessonFile(id).lesson.warmup].every((q: any) => q.format !== 'arrange_board');

async function answerGate(page: Page) {
  const label = (await page.getByRole('textbox').getAttribute('aria-label'))!;
  const [a, b] = label.match(/\d+/g)!.map(Number);
  await page.getByRole('textbox').fill(String(a! * b!));
  await page.keyboard.press('Enter');
}
const openDelete = async (page: Page) => {
  await page.goto('/settings/');
  await page.getByRole('button', { name: 'Xoá dữ liệu của bé trên trình duyệt này' }).click();
};

test('học xong một bài (qua vỏ bài) rồi về hành trình: trạm, sao, chuỗi ngày, tab kia, persist', async ({ page, context }) => {
  const problems = watch(page);
  await page.addInitScript(() => {
    const w = window as any;
    w.__persist = 0;
    if (navigator.storage) navigator.storage.persist = async () => { w.__persist++; return true; };
  });
  await createProfile(page);
  const topic = topics[0];
  const lesson = topic.lessons[0].id;
  expect(plain(lesson), 'bài đầu không có arrange_board').toBe(true);
  const other = await context.newPage();
  await other.goto('/home/');
  await expect(other.getByTestId('stars').filter({ visible: true })).toHaveText('0');

  const [profile] = await db<{ id: string }[]>(page, 'profile', 'all');
  await db(page, 'in_progress', 'put', almostDone(lesson, profile!.id), `${profile!.id}/${lesson}`);
  await page.reload();
  await page.getByTestId('continue').getByRole('button').first().click();
  // From a click on /home: straight in, no start screen.
  await expect(step(page)).toHaveAttribute('data-step', 'quiz:5');
  await expect(page.getByTestId('lesson-start')).toHaveCount(0);
  await expect(page.getByTestId('question-result')).toBeVisible();
  await next(page).click();
  await expect(step(page)).toHaveAttribute('data-step', 'recap');
  await expect.poll(() => db<number>(page, 'records', 'count')).toBe(1);
  await expect.poll(() => db<number>(page, 'in_progress', 'count')).toBe(0);
  const [record] = await db<any[]>(page, 'records', 'all');
  console.log('record', JSON.stringify({ ...record, answers: record.answers.length }));
  expect(await page.evaluate(() => (window as any).__persist)).toBe(1);

  const stars = String(record.stars);
  await expect(other.getByTestId('stars').filter({ visible: true })).toHaveText(stars);
  await expect(other.getByTestId('streak').filter({ visible: true })).toHaveText('1');

  await page.getByRole('button', { name: /Back to the lesson list|Về danh sách bài/ }).click();
  await expect(page).toHaveURL(/\/topic\//);
  await expect(page.getByTestId('topic-progress')).toContainText(`1/${topic.lessons.length}`);
  await page.getByRole('button', { name: /Về trang chủ|Về hành trình|Quay lại/ }).first().click();
  await expect(page).toHaveURL(/\/home\//);
  await expect(page.getByTestId('stars').filter({ visible: true })).toHaveText(stars);
  await expect(page.getByTestId('streak').filter({ visible: true })).toHaveText('1');
  await expect(page.getByTestId('continue')).toContainText(`Bài 2/${topic.lessons.length}`);
  const stop = page.locator(`[data-topic="${topic.key}"]`);
  console.log('trạm:', await stop.getAttribute('aria-label'));
  await expect(stop).toHaveAttribute('aria-label', new RegExp(`1.*${topic.lessons.length}`));
  expect(problems).toEqual([]);
});

test('Cài đặt chọn Tiếng Việt thì bài mở sau đó đọc giọng Việt', async ({ page }) => {
  await createProfile(page);
  await page.goto('/settings/');
  await page.getByRole('radio', { name: /^Tiếng Việt/ }).click();
  await expect.poll(async () => (await db<any[]>(page, 'profile', 'all'))[0].voice_mode).toBe('vi');
  const s = sample('discoverer');
  await page.goto(`/lesson/?id=${s.id}&step=learn&start=1`);
  await start(page);
  const g = s.lesson.learn[0].groups[0];
  await expect.poll(async () => (await stats(page)).heard.length, { timeout: 30_000 }).toBe(3);
  expect((await stats(page)).heard).toEqual([g.label, g.sentence, g.fact].map((x: any) => x.audio.vi));
});

test('xoá: bỏ giữa chừng (Back, tải lại, đóng tab) không mất gì', async ({ page, context }) => {
  await createProfile(page);
  const before = await counts(page);
  await openDelete(page);
  await page.goBack();
  await expect(page).not.toHaveURL(/settings/);
  expect(await counts(page)).toEqual(before);
  await openDelete(page);
  await answerGate(page);
  await page.getByRole('button', { name: 'Tiếp tục' }).click();
  await page.reload();
  await expect(page.getByRole('switch')).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  const tab = await context.newPage();
  await openDelete(tab);
  await answerGate(tab);
  await tab.close();
  expect(await counts(page)).toEqual(before);
});

test('xoá ở tab này khi tab kia đang học dở: không dữ liệu nào sống lại', async ({ page, context }) => {
  await createProfile(page);
  const s = sample('discoverer');
  const lessonTab = await context.newPage();
  await lessonTab.goto(`/lesson/?id=${s.id}&step=learn&start=1`);
  await start(lessonTab);
  await expect.poll(() => db<number>(page, 'in_progress', 'count')).toBe(1);
  await openDelete(page);
  await answerGate(page);
  await page.getByRole('button', { name: 'Tiếp tục' }).click();
  await page.getByRole('button', { name: 'Xoá hẳn' }).click();
  await expect(page).toHaveURL(/\/welcome\//);
  await lessonTab.bringToFront();
  await lessonTab.keyboard.press('ArrowRight');
  await lessonTab.waitForTimeout(1000);
  console.log('tab đang học sau khi xoá:', lessonTab.url(), 'còn màn bài:', await step(lessonTab).count());
  await lessonTab.getByRole('button', { name: /Back to the lesson list|Về danh sách bài/ }).click();
  await lessonTab.waitForTimeout(1500);
  console.log('sau khi thoát:', lessonTab.url());
  expect(await counts(page)).toEqual([0, 0, 0, 0, 0, 0, 0]);
});

test('nút đang khoá nghe: Enter và Space không sang trang; lý do có trong cây trợ năng', async ({ page }) => {
  // The clips never answer for 3 s, so the arrow stays held long enough.
  const s = sample('explorer');
  await page.goto(`/lesson/?id=${s.id}&step=learn&start=1`);
  await start(page);
  await expect(next(page)).toHaveAttribute('data-held', 'true');
  await next(page).focus();
  const [first] = await pageNumber(page);
  await page.keyboard.press('Enter');
  await page.keyboard.press('Space');
  await page.waitForTimeout(200);
  expect((await pageNumber(page))[0]).toBe(first);
  await expect(next(page)).toHaveAttribute('data-held', 'true');
  expect(await next(page).evaluate((e) => e === document.activeElement), 'còn focus khi đang khoá').toBe(true);
  const cdp = await page.context().newCDPSession(page);
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  const button = nodes.find((n: any) => n.role?.value === 'button' && n.properties?.some((p: any) => p.name === 'disabled' && p.value.value));
  console.log('cây trợ năng:', JSON.stringify({ name: button?.name?.value, description: button?.description?.value }));
  expect(button?.description?.value).toBeTruthy();
});

test.describe('bàn phím', () => {
  // Vòng 1 đỏ (đổi `key` khi mở khoá); vòng 2: một phần tử duy nhất.
  test('focus ở lại nút đi tiếp khi nút vừa mở khoá', async ({ page }) => {
    const s = sample('explorer');
    await page.goto(`/lesson/?id=${s.id}&step=learn&start=1`);
    await start(page);
    await expect(next(page)).toHaveAttribute('data-held', 'true');
    await next(page).focus();
    await expect(next(page)).not.toHaveAttribute('data-held', 'true', { timeout: 30_000 });
    expect(await page.evaluate(() => document.activeElement?.getAttribute('data-testid') ?? document.activeElement?.tagName)).toBe('lesson-next');
  });
});

// Hạn tải 5 giây tách khỏi hạn phát 750 ms (quyết định 22/12).
test('mạng chậm (mỗi clip 1,2 giây): trang đầu vẫn được đọc', async ({ page }) => {
  await page.route(/\.(ogg|caf)$/, async (route) => {
    await new Promise((r) => setTimeout(r, 1200));
    await route.continue().catch(() => {});
  });
  const s = sample('explorer');
  await page.goto(`/lesson/?id=${s.id}&step=learn&start=1`);
  await start(page);
  await page.waitForTimeout(6000);
  const got = await stats(page);
  console.log('mạng chậm: nghe được', got.heard.length, 'clip, bỏ', got.failed.length);
  expect(got.heard.length).toBeGreaterThan(0);
});

test('mất mạng giữa bài', async ({ page, context }) => {
  test.setTimeout(150_000);
  const problems: string[] = [];
  page.on('pageerror', (e) => problems.push(e.message));
  await createProfile(page);
  const s = sample('discoverer');
  await page.goto(`/lesson/?id=${s.id}&step=learn&start=1`);
  await start(page);
  await page.waitForLoadState('networkidle');
  await context.setOffline(true);
  await expect(page.getByRole('status').filter({ hasText: /No internet|chưa có mạng/ })).toBeVisible();
  const [, of] = await pageNumber(page);
  const broken: number[] = [];
  for (let i = 1; i <= of; i++) {
    await page.waitForTimeout(500);
    const bad = await page.getByRole('img', { name: /Hình chưa hiện được|did not load/ }).count();
    if (bad) broken.push(i);
    if (i < of) {
      await expect(next(page)).not.toHaveAttribute('data-held', 'true', { timeout: 30_000 });
      await next(page).click();
    }
  }
  console.log(`mất mạng: ${of} trang Học, trang có hình không hiện: ${broken.join(',') || 'không'}`);
  await next(page).click();
  await page.waitForTimeout(1000);
  console.log('mất mạng: sang bước', await step(page).getAttribute('data-step'));
  await expect.poll(async () => (await db<any[]>(page, 'in_progress', 'all'))[0]?.step.name).not.toBe('learn');
  await page.getByRole('button', { name: /Back to the journey|Về hành trình|Quay lại|Back to/ }).first().click();
  await page.waitForTimeout(3000);
  console.log('mất mạng rồi bấm quay lại:', page.url(), JSON.stringify((await page.locator('body').innerText().catch(() => '')).slice(0, 200)));
  await context.setOffline(false);
  expect(problems).toEqual([]);
});

test('Nguồn hình: thời gian hiện đủ dòng', async ({ page }) => {
  test.setTimeout(180_000);
  const t0 = Date.now();
  await page.goto('/credits/');
  await page.locator('li').first().waitFor({ timeout: 150_000 });
  console.log(`nguồn hình: dòng đầu hiện sau ${Date.now() - t0} ms; ${await page.locator('li').count()} dòng; ${await page.evaluate(() => document.getElementsByTagName('*').length)} phần tử`);
});
