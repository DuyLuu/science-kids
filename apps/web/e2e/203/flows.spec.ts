import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { creditCards } from '../../src/features/credits/lines.ts';
import { start, step } from '../204/helpers.ts';
import { counts, createProfile, db } from './support.ts';

test.use({ locale: 'vi-VN', viewport: { width: 390, height: 844 } });

const content = JSON.parse(readFileSync(new URL('../../.content/v1/index.json', import.meta.url), 'utf8')) as {
  groups: { age_group: string; topics: { key: string; title: { vi: string }; lessons: { id: string }[] }[] }[];
};
const discoverer = content.groups.find((g) => g.age_group === 'discoverer')!.topics;

test('trình duyệt sạch: tạo hồ sơ, chọn chủ đề, mở bài; tải lại vào thẳng /home', async ({ page }) => {
  await createProfile(page);
  expect(page.url()).not.toContain('Minh');
  await expect(page.getByText('Discoverer · Year 4').filter({ visible: true })).toBeVisible();
  await page.reload();
  await expect(page).toHaveURL(/\/home\//);
  await page.goto('/');
  await expect(page).toHaveURL(/\/home\//);
  await page.locator('[data-topic]').first().click();
  await expect(page).toHaveURL(/\/topic\/\?key=/);
  await expect(page.locator('[data-lesson="1"]')).toBeVisible();
  await page.locator('[data-lesson="1"]').click();
  await expect(page).toHaveURL(new RegExp(`/lesson/\\?id=${discoverer[0]!.lessons[0]!.id}`));
  await expect(page.getByTestId('lesson-step')).toBeVisible();
});

for (const [grade, world] of [[1, 'Explorer'], [5, 'Scientist']] as const) {
  test(`lớp ${grade} → ${world}`, async ({ page }) => {
    await createProfile(page, { grade });
    await expect(page.getByText(`${world} · Year ${grade + 1}`).filter({ visible: true })).toBeVisible();
  });
}

test('hành trình đủ chủ đề và bài, đúng thứ tự', async ({ page }) => {
  await createProfile(page);
  for (const group of content.groups) {
    const name = group.age_group.charAt(0).toUpperCase() + group.age_group.slice(1);
    await page.getByRole('radio', { name }).click();
    await expect(page.getByRole('radio', { name })).toBeChecked();
    await expect.poll(() => page.locator('[data-topic]').evaluateAll((all) => all.map((a) => a.getAttribute('data-topic'))))
      .toEqual(group.topics.map((t) => t.key));
  }
  let lessons = 0;
  for (const topic of discoverer) {
    await page.goto(`/topic/?key=${topic.key}`);
    await expect(page.locator('[data-lesson]')).toHaveCount(topic.lessons.length);
    lessons += await page.locator('[data-lesson]').count();
  }
  expect(lessons).toBe(97);
});

test('lượt đã xong trong kho: sao cao nhất, thẻ Học tiếp, chuỗi ngày', async ({ page }) => {
  await createProfile(page);
  const [profile] = await db<{ id: string }[]>(page, 'profile', 'all');
  const day = (back: number) => new Intl.DateTimeFormat('en-CA').format(Date.now() - back * 86_400_000);
  const lessons = discoverer[0]!.lessons;
  const seed = [
    { id: 'r1', lesson_id: lessons[0]!.id, stars: 1, local_date: day(1) },
    { id: 'r2', lesson_id: lessons[0]!.id, stars: 3, local_date: day(0) },
    { id: 'r3', lesson_id: lessons[1]!.id, stars: 2, local_date: day(0) },
  ];
  for (const r of seed) await db(page, 'records', 'put', { ...r, child_id: profile!.id, completed_at: new Date().toISOString(), xp: 0 }, r.id);
  await page.reload();
  await expect(page.getByTestId('stars').filter({ visible: true })).toHaveText('5');
  await expect(page.getByTestId('streak').filter({ visible: true })).toHaveText('2');
  const card = page.getByTestId('continue');
  await expect(card).toContainText(`Bài 3/${lessons.length}`);
  await expect(card).toContainText(`2/${lessons.length} bài`);
  await page.locator('[data-topic]').first().click();
  await expect(page.getByTestId('topic-progress')).toContainText(`2/${lessons.length}`);
  await expect(page.locator('[data-lesson="1"]')).toHaveAttribute('aria-label', /3/);
});

test('bài dở dang: thẻ ghi đang học, bấm vào mở đúng bước', async ({ page }) => {
  await createProfile(page);
  const key = discoverer[0]!.key;
  await page.goto(`/topic/?key=${key}`);
  await page.locator('[data-lesson="1"]').click();
  await expect(page.getByTestId('lesson-step')).toBeVisible();
  await expect.poll(() => db<number>(page, 'in_progress', 'count')).toBe(1);
  const [saved] = await db<{ child_id: string; lesson_id: string }[]>(page, 'in_progress', 'all');
  await db(page, 'in_progress', 'put', { ...saved, step: { name: 'play' } }, `${saved!.child_id}/${saved!.lesson_id}`);
  await page.goto(`/topic/?key=${key}`);
  const row = page.locator('[data-lesson="1"]');
  await expect(row).toContainText('Đang học');
  await row.click();
  await expect(page.getByTestId('lesson-step')).toHaveAttribute('data-step', 'play');
});

test('Cài đặt: đổi ngôn ngữ đổi giọng, giữ qua lần tải lại', async ({ page }) => {
  await createProfile(page);
  await page.goto('/settings/');
  await page.getByRole('radio', { name: /^English/ }).click();
  await expect(page.getByRole('radio', { name: /^English/ })).toBeChecked();
  const sw = page.getByRole('switch');
  await sw.click();
  await expect(sw).not.toBeChecked();
  await expect.poll(async () => (await db<{ voice_mode: string }[]>(page, 'profile', 'all'))[0]!.voice_mode).toBe('en');
  await page.reload();
  await expect(page.getByRole('radio', { name: /^English/ })).toBeChecked();
  await expect(page.getByRole('switch')).not.toBeChecked();
});

const answerGate = async (page: import('@playwright/test').Page) => {
  const label = (await page.getByRole('textbox').getAttribute('aria-label'))!;
  const [a, b] = label.match(/\d+/g)!.map(Number);
  await page.getByRole('textbox').fill(String(a! * b!));
  await page.keyboard.press('Enter');
};

test('xoá dữ liệu: cổng, bước một, bước hai; huỷ không mất gì; xoá thì sạch', async ({ page }) => {
  await createProfile(page);
  await page.goto('/settings/');
  const open = page.getByRole('button', { name: 'Xoá dữ liệu của bé trên trình duyệt này' });
  await expect(open).toBeVisible();
  const before = await counts(page);

  await open.click();
  await page.getByRole('textbox').fill('1');
  await page.getByRole('button', { name: 'Xác nhận' }).click();
  await expect(page.getByText('Chưa đúng, thử lại nhé.')).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(open).toBeFocused();

  await open.click();
  await answerGate(page);
  await expect(page.getByRole('button', { name: 'Giữ hồ sơ' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(open).toBeFocused();

  await open.click();
  await answerGate(page);
  await page.getByRole('button', { name: 'Tiếp tục' }).click();
  await page.getByRole('button', { name: 'Giữ hồ sơ' }).click();
  expect(await counts(page)).toEqual(before);

  await page.evaluate(() => localStorage.setItem('sk-something', '1'));
  await open.click();
  await answerGate(page);
  await page.getByRole('button', { name: 'Tiếp tục' }).click();
  await page.getByRole('button', { name: 'Xoá hẳn' }).click();
  await expect(page).toHaveURL(/\/welcome\//);
  await expect(page.getByText('Đã xoá dữ liệu của bé.')).toBeVisible();
  expect(await counts(page)).toEqual([0, 0, 0, 0, 0, 0, 0]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
});

test('xoá hỏng giữa chừng: chưa mất gì', async ({ page }) => {
  await createProfile(page);
  await page.goto('/settings/');
  const open = page.getByRole('button', { name: 'Xoá dữ liệu của bé trên trình duyệt này' });
  await open.click();
  const before = await counts(page);
  await page.evaluate(() => {
    const clear = IDBObjectStore.prototype.clear;
    let calls = 0;
    IDBObjectStore.prototype.clear = function () {
      if (++calls === 3) throw new Error('disk');
      return clear.call(this);
    };
  });
  await answerGate(page);
  await page.getByRole('button', { name: 'Tiếp tục' }).click();
  await page.getByRole('button', { name: 'Xoá hẳn' }).click();
  await expect(page.getByText('Chưa có gì bị xoá', { exact: false })).toBeVisible();
  await expect(page).toHaveURL(/\/settings\//);
  expect(await counts(page)).toEqual(before);
});

test('IndexedDB bị chặn: vẫn học được, có một dòng báo', async ({ page }) => {
  await page.addInitScript(() => {
    IDBFactory.prototype.open = () => {
      throw new DOMException('blocked', 'SecurityError');
    };
  });
  await createProfile(page);
  await expect(page.getByText('Trình duyệt này không lưu được tiến độ', { exact: false })).toBeVisible();
});

test('hai tab: xoá ở tab này thì tab kia về Chào mừng', async ({ page, context }) => {
  await createProfile(page);
  const other = await context.newPage();
  await other.goto('/home/');
  await expect(other.locator('[data-topic]').first()).toBeVisible();
  await page.goto('/settings/');
  await page.getByRole('button', { name: 'Xoá dữ liệu của bé trên trình duyệt này' }).click();
  await answerGate(page);
  await page.getByRole('button', { name: 'Tiếp tục' }).click();
  await page.getByRole('button', { name: 'Xoá hẳn' }).click();
  await expect(other).toHaveURL(/\/welcome\//);
});

test('Nguồn hình: một thẻ mỗi ảnh gốc, số trên đầu trang là số thẻ', async ({ page }) => {
  const { credits } = JSON.parse(readFileSync(new URL('../../.content/v1/credits.json', import.meta.url), 'utf8')) as {
    credits: { sha: string; credit: Record<string, unknown> }[];
  };
  const cards = creditCards(credits).length;
  await page.goto('/credits/');
  await expect(page.locator('li')).toHaveCount(cards, { timeout: 30_000 });
  await expect(page.getByText(`Số hình trong bản này: ${cards.toLocaleString('vi-VN')}`)).toBeVisible();
});

test('học khi chưa có hồ sơ, tạo hồ sơ: hành trình thấy bài đã xong và bài đang dở', async ({ page }) => {
  const [done, open] = discoverer[0]!.lessons;
  // Left half way for real, through the lesson screen.
  await page.goto(`/lesson/?id=${open!.id}&start=1`);
  await start(page);
  await expect(step(page)).toBeVisible();
  await expect.poll(() => db<number>(page, 'in_progress', 'count')).toBe(1);
  // Finished: written as the lesson screen writes it (finishing is covered by SK-208).
  const today = new Intl.DateTimeFormat('en-CA').format(Date.now());
  await db(page, 'records', 'put', { id: 'g1', child_id: 'guest', lesson_id: done!.id, stars: 3, local_date: today, completed_at: new Date().toISOString(), xp: 0 }, 'g1');

  await createProfile(page);
  await expect(page.getByTestId('stars').filter({ visible: true })).toHaveText('3');
  await expect(page.getByTestId('streak').filter({ visible: true })).toHaveText('1');
  await expect(page.getByTestId('continue')).toContainText(`Bài 2/${discoverer[0]!.lessons.length}`);
  await page.goto(`/topic/?key=${discoverer[0]!.key}`);
  await expect(page.locator('[data-lesson="1"]')).toContainText('Đã xong');
  await expect(page.locator('[data-lesson="2"]')).toContainText('Đang học');
});
