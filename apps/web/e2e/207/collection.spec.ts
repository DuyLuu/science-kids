// SK-207: Bộ thẻ, Huy hiệu, Từ vựng.
import { expect, test, type Page } from '@playwright/test';
import { computeStreak } from '@science-kids/lesson-engine';
import { createProfile, db } from '../203/support.ts';
import { countSources, sources, watch } from '../204/helpers.ts';
import { index, noSideScroll, pick, seed, seriousAxe, topicFile, topicsOf } from './support.ts';

test.use({ locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh', viewport: { width: 390, height: 844 } });

/** Today in the browser's zone, `back` days ago. */
const day = (page: Page, back = 0) =>
  page.evaluate((back) => new Date(Date.now() - back * 86_400_000).toLocaleDateString('en-CA'), back);

const { topic, id, nextId } = pick('discoverer');
const file = topicFile(topic.key);
const lessonOf = (lessonId: string) => file.lessons.find((l: any) => l.id === lessonId);

test('tab trống: lời mời và nút vào bài đầu', async ({ page }) => {
  const problems = watch(page);
  await createProfile(page, { grade: 3 });
  for (const path of ['/cards/', '/badges/', '/words/']) {
    await page.goto(path);
    await expect(page.getByTestId('collection-empty')).toBeVisible();
    await expect(page.getByRole('link', { name: /Học bài đầu tiên|Start the first lesson/ })).toBeVisible();
  }
  await page.getByRole('link', { name: /Học bài đầu tiên|Start the first lesson/ }).click();
  await expect(page).toHaveURL(new RegExp(`/lesson/\\?id=${topicsOf('discoverer')[0]!.lessons[0]!.id}`));
  expect(problems).toEqual([]);
});

/** Nothing of a card not won may be anywhere in the page: no picture, no name, no fact. */
async function expectNoLeak(page: Page, won: string[]) {
  const html = await page.content();
  const attributes = await page.evaluate(() =>
    [...document.querySelectorAll('[data-testid=card-hidden]')].map((li) => ({
      images: li.querySelectorAll('img, [role=img], [alt], [aria-label]').length, text: li.textContent,
    })));
  expect(attributes.length).toBeGreaterThan(0);
  for (const hidden of attributes) {
    expect(hidden.images).toBe(0);
    expect(hidden.text).toMatch(/^\?(Bài|Lesson) (\d+)(Thẻ chưa có\. Học xong bài \2 để nhận|Card not won yet\. Finish lesson \2 to win it)$/);
  }
  const lessons = topicsOf('discoverer').flatMap((t) => topicFile(t.key).lessons.map((l: any) => ({ ...l, assets: topicFile(t.key).assets })));
  const shown = new Set(lessons.filter((l) => won.includes(l.id)).map((l) => l.collectible?.image.asset));
  for (const lesson of lessons) {
    const card = lesson.collectible;
    if (!card || won.includes(lesson.id)) continue;
    expect(html, card.fact.vi).not.toContain(card.fact.vi);
    expect(html, card.fact.en).not.toContain(card.fact.en);
    if (!shown.has(card.image.asset)) expect(html, card.image.alt.en).not.toContain(lesson.assets[card.image.asset].path);
  }
}

test('bộ thẻ: thẻ đã có mở và lật hai mặt bằng chuột và Enter; thẻ chưa có không lộ gì', async ({ page }) => {
  const problems = watch(page);
  await countSources(page);
  await createProfile(page, { grade: 3 });
  await seed(page, id, await day(page));
  await page.goto('/cards/');
  await expect(page.getByTestId('card-earned')).toHaveCount(1);
  await expectNoLeak(page, [id]);
  await expect(page.getByTestId('cards-count')).toContainText(/Đã có 1 trên \d+ thẻ|1 of \d+ cards/);
  expect(await seriousAxe(page)).toEqual([]);

  const name = lessonOf(id).collectible.name;
  await page.getByTestId('card-earned').click();
  const dialog = page.getByTestId('card-detail');
  const card = dialog.getByTestId('card-flip');
  await expect(card.locator('[data-side=front]')).toContainText(name.en);
  await expect(card.locator('[data-side=back]')).toBeHidden();
  expect(await seriousAxe(page)).toEqual([]);
  await card.click();
  await expect(card.locator('[data-side=back]')).toContainText(lessonOf(id).collectible.fact.en);
  await expect(card.locator('[data-side=front]')).toBeHidden();
  await dialog.getByRole('button', { name: /Nghe|Listen/ }).first().click();
  await card.press('Enter');
  await expect(card).toHaveAttribute('data-flipped', 'false');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  // The focus is back on the card that opened it, and Enter opens it again.
  await expect(page.getByTestId('card-earned')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(dialog).toBeVisible();
  expect((await sources(page)).max).toBeLessThanOrEqual(1);
  expect(problems).toEqual([]);
});

test.describe('cảm ứng', () => {
  test.use({ hasTouch: true, isMobile: true });
  test('thẻ sưu tầm mở và lật khi chạm', async ({ page }) => {
    await createProfile(page, { grade: 3 });
    await seed(page, id, await day(page));
    await page.goto('/cards/');
    await page.getByTestId('card-earned').tap();
    const card = page.getByTestId('card-flip');
    await card.tap();
    await expect(card).toHaveAttribute('data-flipped', 'true');
    await card.tap();
    await expect(card).toHaveAttribute('data-flipped', 'false');
  });
});

test('bộ thẻ vẽ dần: đầu tiên vài bộ, cuộn xuống thì đủ', async ({ page }) => {
  await createProfile(page, { grade: 3 });
  await page.goto('/cards/');
  await expect(page.getByTestId('card-set').first()).toBeVisible();
  const first = await page.getByTestId('card-set').count();
  const total = topicsOf('discoverer').filter((t) => topicFile(t.key).lessons.some((l: any) => l.collectible)).length;
  expect(first).toBeLessThan(total);
  for (let i = 0; i < 10 && (await page.getByTestId('cards-more').count()); i++) {
    await page.getByTestId('cards-more').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
  }
  await expect(page.getByTestId('card-set')).toHaveCount(total);
});

test('một bài của nhóm tuổi khác đã xong thì bộ thẻ và từ của nó hiện ra', async ({ page }) => {
  await createProfile(page, { grade: 3 });
  const other = pick('explorer');
  await seed(page, other.id, await day(page));
  await page.goto('/cards/');
  await expect(page.getByTestId('card-set').first()).toBeVisible();
  for (let i = 0; i < 10 && (await page.getByTestId('cards-more').count()); i++) {
    await page.getByTestId('cards-more').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
  }
  await expect(page.getByTestId('card-earned')).toHaveCount(1);
  await page.goto('/words/');
  await expect(page.getByTestId('deck')).toHaveCount(1);
});

test('huy hiệu: sao cao nhất mỗi bài, vòng theo chủ đề xong', async ({ page }) => {
  await createProfile(page, { grade: 3 });
  const today = await day(page);
  await seed(page, id, today, 3);
  await seed(page, id, today, 1);
  for (const lesson of topic.lessons.slice(1)) await seed(page, lesson.id, today, 2);
  await page.goto('/badges/');
  const stars = 3 + 2 * (topic.lessons.length - 1);
  await expect(page.getByTestId('badges-stars')).toContainText(`${stars}`);
  await expect(page.getByTestId('stars').filter({ visible: true })).toHaveCount(0); // phone: the tab's own header
  const strand = index.groups.find((g: any) => g.age_group === 'discoverer').topics.find((t: any) => t.key === topic.key).strand;
  const badge = page.locator(`[data-testid=badge][data-strand=${strand}]`);
  await badge.press('Enter');
  await expect(badge).toHaveAttribute('aria-pressed', 'true');
  await expect(badge.locator('path[data-done]')).toHaveCount(1);
  await expect(page.getByTestId('badge-caption').locator('li[data-done]')).toHaveCount(1);
  expect(await seriousAxe(page)).toEqual([]);
  await page.goto('/home/');
  await expect(page.getByTestId('stars').filter({ visible: true })).toHaveText(`${stars}`);
});

test('chuỗi ngày với đồng hồ giả: ba ngày, một ngày nghỉ, qua nửa đêm, đứt chuỗi', async ({ page }) => {
  const rules = index.rules.discoverer;
  expect(rules.rest_days_per_week).toBe(1);
  // Monday 2026-12-07, 10:00 in Việt Nam.
  await page.clock.setFixedTime(new Date('2026-12-07T03:00:00Z'));
  await createProfile(page, { grade: 3 });
  const studied: string[] = [];
  const study = async (date: string) => {
    studied.push(date);
    await seed(page, id, date);
  };
  const check = async (now: string, today: string, days: number, states: string) => {
    await page.clock.setFixedTime(new Date(now));
    expect(computeStreak(studied, today, rules).studied_days, `engine ${today}`).toBe(days);
    await page.goto('/badges/');
    await expect(page.getByTestId('badges-streak')).toHaveAttribute('data-days', String(days));
    await expect(page.locator('[data-testid=day][data-today]')).toHaveAttribute('data-date', today);
    const seen = await page.getByTestId('day').evaluateAll((all) => all.map((d) => d.getAttribute('data-state')![0]).join(''));
    expect(seen, today).toBe(states);
    await page.goto('/home/');
    await expect(page.getByTestId('streak').filter({ visible: true })).toHaveText(String(days));
  };
  // s studied, r rest, m missed, u upcoming; Monday first.
  await study('2026-12-07');
  await check('2026-12-07T03:00:00Z', '2026-12-07', 1, 'suuuuuu');
  await study('2026-12-08');
  await study('2026-12-09');
  await check('2026-12-09T03:00:00Z', '2026-12-09', 3, 'sssuuuu');
  // 23:59 on Wednesday, then 00:01 on Thursday, both in Việt Nam (still Wednesday in UTC).
  await check('2026-12-09T16:59:00Z', '2026-12-09', 3, 'sssuuuu');
  await check('2026-12-09T17:01:00Z', '2026-12-10', 3, 'sssuuuu');
  // Thursday skipped: the week's rest day.
  await study('2026-12-11');
  await check('2026-12-11T03:00:00Z', '2026-12-11', 4, 'sssrsuu');
  // Saturday and Sunday both skipped: the chain breaks, on Monday nothing is left.
  await check('2026-12-14T03:00:00Z', '2026-12-14', 0, 'uuuuuuu');
});

test('từ vựng: lật, nghe, "Đã nhớ" còn sau khi tải lại; hết bộ thì ôn từ đầu', async ({ page }) => {
  const problems = watch(page);
  await countSources(page);
  await createProfile(page, { grade: 3 });
  await seed(page, id, await day(page));
  await seed(page, nextId, await day(page));
  await page.goto('/words/');
  await expect(page.getByTestId('deck')).toHaveCount(2);
  expect(await seriousAxe(page)).toEqual([]);
  const vocab = lessonOf(id).vocab;
  const deck = page.locator(`[data-testid=deck][data-lesson="${id}"]`);
  await deck.press('Enter');
  await expect(page).toHaveURL(new RegExp(`deck=${id}`));
  const card = page.getByTestId('word-card');
  await expect(card.locator('[data-side=front]')).toContainText(vocab[0].term.en);
  await page.waitForTimeout(600); // the card slides in
  expect(await seriousAxe(page)).toEqual([]);
  await page.getByRole('button', { name: /^(Nghe từ|Listen to the word)$/ }).click();
  await card.press('Enter');
  await expect(card.locator('[data-side=back]')).toContainText(vocab[0].example.en);
  await page.getByRole('button', { name: /Nghe từ và câu ví dụ|Listen to the word and the example/ }).click();
  await page.getByTestId('word-known').dblclick();
  await expect(card.locator('[data-side=front]')).toContainText(vocab[1].term.en);
  await page.waitForTimeout(700);
  await expect(card.locator('[data-side=front]')).toContainText(vocab[1].term.en);
  await expect(page.getByTestId('words-progress')).toContainText(/1\b.*2/);

  await page.reload();
  await expect(card.locator('[data-side=front]')).toContainText(vocab[1].term.en);
  await page.goto('/words/');
  await expect(deck).toContainText(new RegExp(`1/${vocab.length}`));
  expect(await db<number>(page, 'words', 'count')).toBe(1);

  await deck.click();
  for (let i = 0; i < vocab.length; i++) {
    await page.waitForTimeout(700);
    await page.getByTestId(i === 0 ? 'word-again' : 'word-known').click();
  }
  await expect(page.getByTestId('deck-done')).toBeVisible();
  await page.waitForTimeout(900); // the seal is stamped
  expect(await seriousAxe(page)).toEqual([]);
  await page.getByRole('button', { name: /Ôn từ đầu|Start again/ }).click();
  // The one marked "Ôn lại" comes first again.
  await expect(card.locator('[data-side=front]')).toContainText(vocab[1].term.en);
  expect((await sources(page)).max).toBeLessThanOrEqual(1);
  expect(problems).toEqual([]);
});

test('địa chỉ bộ từ không có thật thì báo không tìm thấy', async ({ page }) => {
  await createProfile(page, { grade: 3 });
  await page.goto('/words/?deck=nope');
  await expect(page.getByRole('alert').filter({ hasText: /Không tìm thấy|can't find/ })).toBeVisible();
});

for (const tab of ['cards', 'badges', 'words']) {
  test(`${tab}: dùng được bằng bàn phím`, async ({ page }) => {
    await createProfile(page, { grade: 3 });
    await seed(page, id, await day(page));
    await page.goto(`/${tab}/`);
    const target = page.getByTestId(tab === 'cards' ? 'card-earned' : tab === 'badges' ? 'badge' : 'deck').first();
    await expect(target).toBeVisible();
    let reached = false;
    for (let i = 0; i < 40 && !reached; i++) {
      await page.keyboard.press('Tab');
      reached = await target.evaluate((e) => e === document.activeElement);
    }
    expect(reached).toBe(true);
    expect(await target.evaluate((e) => getComputedStyle(e).boxShadow)).not.toBe('none');
  });
}

for (const [w, h] of [[390, 844], [820, 1180], [1280, 640]] as const) {
  test(`ba tab ${w}x${h}: không cuộn ngang`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await createProfile(page, { grade: 3 });
    const shots = process.env.SHOTS ?? 'test-results';
    for (const [n, lesson] of topic.lessons.slice(0, 2).entries()) await seed(page, lesson.id, await day(page, n), 3 - n);
    for (const path of ['cards', 'badges', 'words', `words/?deck=${id}`]) {
      await page.goto(`/${path.includes('?') ? path : `${path}/`}`);
      await expect(page.getByTestId(path === 'cards' ? 'card-earned' : path === 'badges' ? 'badge' : path === 'words' ? 'deck' : 'word-card').first()).toBeVisible();
      await page.waitForTimeout(900);
      await noSideScroll(page);
      await page.screenshot({ path: `${shots}/${path.includes('?') ? 'deck' : path}-${w}x${h}.png` });
    }
    await page.goto('/cards/');
    await page.getByTestId('card-earned').first().click();
    await page.waitForTimeout(900);
    await noSideScroll(page);
    await page.screenshot({ path: `${shots}/card-${w}x${h}.png` });
    await page.getByTestId('card-flip').click();
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${shots}/card-back-${w}x${h}.png` });
  });
}
