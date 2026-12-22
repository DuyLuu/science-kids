// SK-207 vòng 2 (tester): chân màn Thưởng với chữ Việt và Anh ở mọi bề rộng, lịch sử trình duyệt quanh
// Chơi, bộ từ chưa học. Chạy được trên bản dev lẫn bản xuất tĩnh. Dòng "[probe]" là số đo.
import { expect, test, type Page } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import { createProfile, db } from '../203/support.ts';
import { countSources, sources, watch } from '../204/helpers.ts';
import { almostDone, GRADE, lessonFile, pick, seed, toReward, topicFile, topicsOf, type Age } from './support.ts';

test.use({ locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh' });
const log = (name: string, value: unknown) => console.log(`[probe] ${name}: ${JSON.stringify(value)}`);
const SHOTS = process.env.SHOTS ?? 'test-results';

async function language(page: Page, language_mode: string) {
  const [profile] = await db<object[]>(page, 'profile', 'all');
  await db(page, 'profile', 'put', { ...profile, language_mode }, 'one');
}

/** Every button and block of Thưởng as it is seen (clipped by its scrollers), and what is wrong. */
const inspect = (page: Page) => page.evaluate(() => {
  const root = document.querySelector('[data-testid=reward]')!;
  const names = ['reward-title', 'reward-stars', 'reward-hint', 'reward-score', 'reward-xp', 'reward-streak', 'reward-card', 'reward-sticker', 'reward-cards', 'reward-home', 'lesson-next'];
  const seen = (e: Element) => {
    const r = e.getBoundingClientRect();
    let [l, t, R, b] = [r.left, r.top, r.right, r.bottom];
    for (let p = e.parentElement; p; p = p.parentElement) {
      const style = getComputedStyle(p);
      if (style.display === 'contents' || style.overflowY === 'visible' || p === document.body || p === document.documentElement) continue;
      const q = p.getBoundingClientRect();
      [l, t, R, b] = [Math.max(l, q.left), Math.max(t, q.top), Math.min(R, q.right), Math.min(b, q.bottom)];
    }
    return { l, t, r: R, b, full: r };
  };
  const boxes = names.flatMap((n) => {
    const e = root.querySelector(`[data-testid=${n}]`);
    return e ? [{ n, e, ...seen(e) }] : [];
  });
  const lesson = root.querySelector('p.sk-type-body-strong');
  if (lesson && lesson.getBoundingClientRect().height) boxes.push({ n: 'lesson-title', e: lesson, ...seen(lesson) });
  const under = [...root.querySelectorAll('button[aria-label]')].filter((e) => !(e as HTMLElement).dataset.testid);
  under.forEach((e) => boxes.push({ n: e.getAttribute('aria-label')!, e, ...seen(e) }));
  const over: string[] = [];
  boxes.forEach((a, i) => boxes.slice(i + 1).forEach((c) => {
    const x = Math.min(a.r, c.r) - Math.max(a.l, c.l);
    const y = Math.min(a.b, c.b) - Math.max(a.t, c.t);
    // The stars are stamped with a tilt and a scale: a few px of their boxes are not ink.
    if (x > 3 && y > 3 && !a.e.contains(c.e) && !c.e.contains(a.e)) over.push(`${a.n} / ${c.n} ${Math.round(x)}x${Math.round(y)}`);
  }));
  const clipped = [...root.querySelectorAll('button, p, h1, h2, li')]
    .filter((e) => !e.closest('.sk-visually-hidden') && !e.classList.contains('sk-visually-hidden') && e.clientWidth > 2 && !!e.textContent!.trim() && e.scrollWidth > e.clientWidth + 1 && !e.matches('[data-testid=reward-sticker], [data-testid=reward-card]'))
    .map((e) => `${e.tagName} ${e.textContent!.slice(0, 30)}`);
  const hidden = boxes.filter((b) => b.b - b.t < b.full.height - 4 || b.full.bottom > innerHeight + 1)
    .map((b) => `${b.n} thấy ${Math.max(0, Math.round(Math.min(b.b, innerHeight) - b.t))}/${Math.round(b.full.height)}`);
  const lines = [...root.querySelectorAll('[data-testid=reward-cards] > span, [data-testid=reward-home] > span, [data-testid=lesson-next] > span')]
    .map((e) => Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight)));
  return { over, clipped, hidden, lines, pageScroll: document.documentElement.scrollHeight - innerHeight, sideScroll: document.documentElement.scrollWidth - innerWidth };
});

const SIZES = [[390, 844], [744, 1133], [768, 1024], [820, 1180], [834, 1194], [844, 390], [1023, 768], [1024, 640], [1024, 768], [1180, 640], [1180, 820], [1280, 640], [1280, 720], [1366, 1024]] as const;

/** The lesson of the age group whose words are longest, followed by another lesson. */
function longest(age: Age) {
  const all = topicsOf(age).flatMap((t) => t.lessons.slice(0, -1).map((l) => l.id)).filter((id) => {
    const { lesson } = lessonFile(id);
    return lesson.reward.collectible && [...lesson.quiz, ...lesson.warmup].every((q: any) => q.format !== 'arrange_board');
  });
  const size = (id: string) => {
    const { lesson } = lessonFile(id);
    return lesson.title.vi.length + lesson.reward.collectible.name.vi.length * 2 + lesson.reward.collectible.fact.vi.length / 2;
  };
  return all.sort((a, b) => size(b) - size(a))[0]!;
}

for (const age of ['explorer', 'discoverer', 'scientist'] as const) {
  for (const [mode, which] of [['vi_first', 'long'], ['bilingual', 'long'], ['vi_first', 'last'], ['bilingual', 'last']] as const) {
    test(`Thưởng ${age} ${mode} ${which}: không đè, không cắt chữ`, async ({ page }) => {
      test.setTimeout(150_000);
      await page.setViewportSize({ width: 390, height: 844 });
      await createProfile(page, { grade: GRADE[age] });
      await language(page, mode);
      const id = which === 'long' ? longest(age) : pick(age).lastId;
      await almostDone(page, age, id);
      await toReward(page, id);
      const title = await page.getByTestId('reward-cards').innerText();
      expect(title).toMatch(mode === 'vi_first' ? /Xem bộ thẻ/i : /See my cards/i);
      for (const [width, height] of SIZES) {
        await page.setViewportSize({ width, height });
        await page.waitForTimeout(700);
        const found = await inspect(page);
        const bad = found.over.length || found.clipped.length || found.hidden.length || found.lines.some((n) => n > 1) || found.sideScroll > 0;
        if (bad) log(`${age} ${mode} ${which} ${width}x${height}`, found);
        expect.soft(found.over, `đè nhau ${width}x${height}`).toEqual([]);
        expect.soft(found.clipped, `cắt chữ ${width}x${height}`).toEqual([]);
        if (which === 'long' && [744, 844, 1024, 1180, 1280].includes(width)) await page.screenshot({ path: `${SHOTS}/r2-${age}-${mode}-${width}x${height}.png` });
      }
    });
  }
}

// ---- Lịch sử trình duyệt ----
const path = (page: Page) => new URL(page.url()).pathname;
const step = (page: Page) => page.getByTestId('lesson-step');
const at = async (page: Page) => {
  await page.waitForTimeout(1500);
  const s = step(page);
  return {
    path: path(page), step: (await s.count()) ? await s.getAttribute('data-step') : (await page.getByTestId('lesson-start').count()) ? 'start' : null,
    ...(await page.evaluate(() => ({ length: history.length, game: !!history.state?.skGame }))),
    open: await db<number>(page, 'in_progress', 'count'),
  };
};
const gameOf = () => pick('discoverer');

async function begin(page: Page) {
  await expect(step(page).or(page.getByTestId('lesson-start'))).toBeVisible();
  const button = page.getByTestId('lesson-start').getByRole('button', { name: /Start the lesson|Bắt đầu bài|Học tiếp|Continue/ });
  if (await button.count()) await button.click();
  await expect(step(page)).toBeVisible();
}

/** Home → topic → the lesson, standing at the start of Chơi with every question already answered. */
async function inPlay(page: Page) {
  await createProfile(page, { grade: 3 });
  const { topic, id } = gameOf();
  await almostDone(page, 'discoverer', id);
  const [row] = await db<any[]>(page, 'in_progress', 'all');
  await db(page, 'in_progress', 'put', { ...row, step: { name: 'play' }, play_completed: false }, `${row.child_id}/${id}`);
  await page.locator(`[data-topic="${topic.key}"]`).first().click();
  await page.locator('[data-lesson="1"]').click();
  await begin(page);
  await expect(step(page)).toHaveAttribute('data-step', 'play');
  await page.waitForTimeout(500);
}

const card = (page: Page, key: string) => page.locator(`[data-testid="lesson-step"] button[data-card="${key}"]`);
async function playGame(page: Page) {
  const block = [lessonFile(gameOf().id).lesson.play].flat().find((b: any) => ['sort_into_groups', 'arrange_board'].includes(b?.type)) as any;
  const play = page.getByTestId('play');
  for (let guard = 0; guard < 40 && !(await play.getAttribute('data-done')); guard++) {
    await page.waitForTimeout(500);
    if (block.type === 'sort_into_groups') {
      const one = (await play.getAttribute('data-play')) === 'one-basket';
      const open = one ? await page.getByTestId('basket-open').getAttribute('data-group') : null;
      let target: any;
      for (const item of block.items) if ((!one || item.group === open) && (await card(page, item.key).count())) { target = item; break; }
      if (!target) { await page.waitForTimeout(1000); continue; }
      await card(page, target.key).click();
      if (!one) {
        await page.waitForTimeout(500);
        await page.locator(`[data-testid="zoom-basket"][data-group="${target.group}"]`).click();
      }
    } else {
      let filled = false;
      for (const slot of block.slots) {
        const where = page.getByTestId(`slot-${slot.key}`);
        if (await where.getAttribute('data-card-in')) continue;
        await card(page, slot.answer).click();
        await where.click();
        filled = true;
        break;
      }
      if (!filled) await page.getByTestId('arrange-check').click();
    }
  }
  await expect(play).toHaveAttribute('data-done', 'true');
  await page.waitForTimeout(500);
  await page.getByTestId('lesson-next').click();
  await expect(step(page)).toHaveAttribute('data-step', /^quiz/);
}

async function finish(page: Page) {
  for (let i = 0; i < 12 && (await step(page).getAttribute('data-step')) !== 'reward'; i++) {
    await page.waitForTimeout(700);
    await page.getByTestId('lesson-next').click();
    await page.waitForTimeout(300);
  }
  await expect(page.getByTestId('reward')).toBeVisible();
  await page.waitForTimeout(700);
}

const toList = (page: Page) => page.getByRole('button', { name: /Về danh sách bài|Back to the lesson list/ });

test.describe('lịch sử', () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test.setTimeout(120_000);

  test('H1 Back trong Chơi về Học; Forward không mở lại Chơi; Back lần nữa về chủ đề', async ({ page }) => {
    await inPlay(page);
    log('H1 in play', await at(page));
    await page.goBack();
    log('H1 back', await at(page));
    await expect(step(page)).toHaveAttribute('data-step', 'learn');
    await page.goForward();
    log('H1 forward', await at(page));
    await expect(step(page)).toHaveAttribute('data-step', 'learn');
    await page.goBack();
    const out = await at(page);
    log('H1 back again', out);
    expect(out.path).toBe('/topic/');
  });

  test('H2 nút đầu bài trong Chơi về Học; nút đầu bài lần nữa về danh sách; Back không mở lại bài', async ({ page }) => {
    await inPlay(page);
    await page.getByRole('button', { name: /Về bài học|Back to the lesson$/ }).click();
    log('H2 header back in play', await at(page));
    await expect(step(page)).toHaveAttribute('data-step', 'learn');
    await toList(page).click();
    await expect(page).toHaveURL(/\/topic\//);
    await page.goBack();
    const out = await at(page);
    log('H2 back', out);
    expect(out.path).not.toBe('/lesson/');
  });

  test('H3 tải lại giữa Chơi rồi Back về Học, Back nữa về chủ đề', async ({ page }) => {
    await inPlay(page);
    const before = await at(page);
    let loads = 0;
    page.on('load', () => loads++);
    await page.reload();
    await page.waitForTimeout(2500);
    log('H3 after reload', { loads, before, after: await at(page) });
    await begin(page);
    await expect(step(page)).toHaveAttribute('data-step', 'play');
    log('H3 resumed', await at(page));
    await page.goBack();
    log('H3 back', await at(page));
    await expect(step(page)).toHaveAttribute('data-step', 'learn');
    await page.goBack();
    const out = await at(page);
    log('H3 back again', { loads, ...out });
    expect(out.path).toBe('/topic/');
  });

  test('H3b tải lại giữa Chơi rồi Back ngay ở màn chào', async ({ page }) => {
    await inPlay(page);
    await page.reload();
    await expect(page.getByTestId('lesson-start')).toBeVisible();
    await page.waitForTimeout(1500);
    await page.goBack();
    const out = await at(page);
    log('H3b back on start', out);
    expect(out.path).toBe('/topic/');
  });

  test('H4 qua Chơi (có chơi thật), tải lại ở Quiz rồi Back', async ({ page }) => {
    await countSources(page);
    const problems = watch(page);
    await inPlay(page);
    await playGame(page);
    await page.waitForTimeout(800);
    log('H4 quiz after play', { ...(await at(page)), sources: await sources(page) });
    await page.reload();
    await begin(page);
    await expect(step(page)).toHaveAttribute('data-step', /^quiz/);
    log('H4 reloaded', await at(page));
    await page.goBack();
    const out = await at(page);
    log('H4 back', out);
    expect(out.path).toBe('/topic/');
    expect(problems).toEqual([]);
  });

  test('H5 qua Chơi, Back, Forward, Back', async ({ page }) => {
    await inPlay(page);
    await playGame(page);
    await page.goBack();
    const out = await at(page);
    log('H5 back from quiz', out);
    expect(out.path).toBe('/topic/');
    await page.goForward();
    log('H5 forward', await at(page));
    await page.goBack();
    const again = await at(page);
    log('H5 back again', again);
    expect(again.path).toBe('/topic/');
  });

  for (const way of ['reward-home', 'lesson-next', 'reward-cards', 'header'] as const) {
    test(`H6 qua Chơi tới Thưởng, ra bằng ${way}, rồi Back`, async ({ page }) => {
      await inPlay(page);
      await playGame(page);
      await finish(page);
      await (way === 'header' ? toList(page) : page.getByTestId(way)).click();
      const left = await at(page);
      await page.goBack();
      const out = await at(page);
      log(`H6 ${way}`, { left, back: out });
      expect(out.path).toBe('/topic/');
      expect(out.open).toBe(left.open);
    });
  }

  test('H7 Back bấm hai lần liền trong Chơi', async ({ page }) => {
    await inPlay(page);
    await page.evaluate(() => {
      history.back();
      setTimeout(() => history.back(), 30);
    });
    log('H7 double back', await at(page));
  });

  test('H8 mở thẳng địa chỉ bài (không có chủ đề phía trước), qua Chơi, Back không kẹt', async ({ page }) => {
    await createProfile(page, { grade: 3 });
    const { id } = gameOf();
    await almostDone(page, 'discoverer', id);
    const [row] = await db<any[]>(page, 'in_progress', 'all');
    await db(page, 'in_progress', 'put', { ...row, step: { name: 'play' }, play_completed: false }, `${row.child_id}/${id}`);
    await page.goto(`/lesson/?id=${id}`);
    await begin(page);
    await playGame(page);
    await page.goBack();
    const out = await at(page);
    log('H8 back', out);
    expect(out.path).not.toBe('/lesson/');
  });

  test('H9 bài không có bước Chơi (lọc mất): Back về chủ đề', async ({ page }) => {
    const all = readdirSync('.content/v1/lessons').map((f) => JSON.parse(readFileSync(`.content/v1/lessons/${f}`, 'utf8')));
    log('lessons without play', all.filter((f) => !f.lesson.play).length);
    // Không bài thật nào thiếu Chơi: chặn file bài và bỏ khối play.
    const { topic, id } = gameOf();
    await page.route(`**/lessons/${id}.json`, async (route) => {
      const body = await (await route.fetch()).json();
      delete body.lesson.play;
      await route.fulfill({ json: body });
    });
    await createProfile(page, { grade: 3 });
    await almostDone(page, 'discoverer', id);
    await page.locator(`[data-topic="${topic.key}"]`).first().click();
    await page.locator('[data-lesson="1"]').click();
    await begin(page);
    log('H9 in quiz', await at(page));
    await finish(page);
    await page.getByTestId('reward-home').click();
    await expect(page).toHaveURL(/\/home\//);
    await page.goBack();
    const out = await at(page);
    log('H9 back', out);
    expect(out.path).toBe('/topic/');
  });
});

// ---- Từ vựng ----
test('bộ từ chưa học không lộ chữ nào, kể cả thoáng qua; bài đang dở cũng vậy', async ({ page }) => {
  await createProfile(page, { grade: 3 });
  const { topic, id, nextId } = pick('discoverer');
  await seed(page, id, '2026-12-20');
  const file = topicFile(topic.key);
  const vocab = file.lessons.find((l: any) => l.id === nextId).vocab;
  const mine = new Set(file.lessons.find((l: any) => l.id === id).vocab.map((w: any) => w.term.en));
  const terms = vocab.flatMap((w: any) => [w.term.vi, w.example.en, w.example.vi]).filter((t: string) => t.length > 8 && !JSON.stringify([file.topic.title, file.lessons.map((l: any) => l.title)]).includes(t));
  await page.addInitScript((terms) => {
    (window as any).__leak = [];
    new MutationObserver(() => {
      if (document.querySelector('[data-testid=word-card]')) (window as any).__leak.push('card');
      const html = document.body?.innerText ?? '';
      for (const t of terms) if (html.includes(t)) (window as any).__leak.push(t);
    }).observe(document, { subtree: true, childList: true, characterData: true });
  }, terms);
  log('terms watched', { n: terms.length, mine: mine.size });
  await page.goto(`/words/?deck=${nextId}`);
  await expect(page).toHaveURL(/\/words\/$/);
  await expect(page.getByTestId('deck')).toHaveCount(1);
  expect(await page.evaluate(() => (window as any).__leak)).toEqual([]);
  await page.goto('/words/?deck=khong-co');
  await expect(page.getByRole('alert').filter({ hasText: /Không tìm thấy|can't find/ })).toBeVisible();
  await page.goto(`/words/?deck=${id}`);
  await expect(page.getByTestId('word-card')).toBeVisible();
});

test('huy hiệu và chữ Việt ở ba tab', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await createProfile(page, { grade: 3 });
  await seed(page, pick('discoverer').id, '2026-12-20');
  await language(page, 'vi_first');
  for (const tab of ['cards', 'badges', 'words']) {
    await page.goto(`/${tab}/`);
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${SHOTS}/r2-tab-${tab}.png` });
  }
});

// ---- Hai chỗ còn lại của vòng 2 ----
test('Explorer 1023 × 768: thấy trọn sticker mà không phải cuộn', async ({ page }) => {
  await page.setViewportSize({ width: 1023, height: 768 });
  await createProfile(page, { grade: 1 });
  const id = longest('explorer');
  await almostDone(page, 'explorer', id);
  await toReward(page, id);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${SHOTS}/r2-explorer-1023x768.png` });
  const shown = (await inspect(page)).hidden;
  log('hidden at 1023x768', shown);
  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${SHOTS}/r2-explorer-844x390.png` });
  await page.setViewportSize({ width: 1023, height: 768 });
  expect(shown.filter((s) => s.startsWith('reward-sticker'))).toEqual([]);
});
