// SK-210, tester: the cases the dev's spec leaves out. XP over two attempts and on Home, the held
// back button under a mouse, sound across pages and stages, clips that 404, reload and Back.
import { expect, test, type Page } from '@playwright/test';
import { countSources, lessons, setProfile, sources, stats, watch } from '../204/helpers.ts';
import { db } from '../203/support.ts';
import { almostDone, childOf, records } from '../207/support.ts';

const sci = lessons.filter((s) => s.age === 'scientist');
const passage = (s: (typeof sci)[number]) => s.lesson.learn.find((b: any) => b.type === 'read_passage');
const lab = sci.find((s) => s.lesson.experiment && passage(s).stop_and_think && passage(s).paragraphs[0].terms)!;
const steps = lab.lesson.experiment.steps.length;

const profile = (page: Page) => setProfile(page, { language_mode: 'bilingual', voice_mode: 'both', age_group: 'scientist' });
const next = (page: Page) => page.getByTestId('lesson-next');
const press = async (page: Page) => {
  await page.waitForTimeout(500);
  await next(page).click();
};
const stepName = (page: Page) => page.getByTestId('lesson-step').getAttribute('data-step');
async function open(page: Page, step: string) {
  await page.goto(`/lesson/?id=${lab.id}&step=${step}`);
  await expect(page.locator('[data-scientist]')).toBeVisible();
}
async function doExperiment(page: Page) {
  await page.getByTestId('experiment-adult').click();
  await press(page);
  await page.locator('[data-option]').first().click();
  await press(page);
  for (let i = 0; i < steps; i++) await press(page);
  await page.locator('[data-option]').first().click();
}

test.use({ locale: 'vi-VN' });
test.describe.configure({ timeout: 180_000 });

test('nút bị giữ lại vẫn trông như tắt khi chuột đang nằm trên nó', async ({ page }) => {
  await profile(page);
  await open(page, 'experiment');
  const look = () => next(page).evaluate((b) => {
    const c = getComputedStyle(b);
    return { shadow: c.boxShadow, background: c.backgroundColor, translate: c.translate };
  });
  await page.mouse.move(0, 0);
  await page.waitForTimeout(600);
  const away = await look();
  await next(page).hover();
  await page.waitForTimeout(600);
  expect(await look()).toEqual(away);
});

/** An attempt of `lab` standing on the experiment, every question answered. */
async function onExperiment(page: Page) {
  await almostDone(page, 'scientist', lab.id);
  const childId = await childOf(page);
  const [progress] = await db<any[]>(page, 'in_progress', 'all');
  await db(page, 'in_progress', 'put', { ...progress, step: { name: 'experiment' } }, `${childId}/${lab.id}`);
  await page.goto(`/lesson/?id=${lab.id}`);
  await page.getByTestId('lesson-start').getByRole('button', { name: /Bắt đầu bài|Start the lesson|Học tiếp|Continue/ }).click();
  await expect(page.locator('[data-scientist]')).toBeVisible();
}
async function toRewardFrom(page: Page) {
  for (let i = 0; i < 30; i++) {
    await page.waitForTimeout(600);
    if ((await stepName(page)) === 'reward') break;
    await next(page).click();
  }
  await expect(page.getByTestId('reward')).toBeVisible();
}

test('XP: hai lượt cả bài, quay lại Thí nghiệm từ Quiz; Thưởng và bản ghi khớp nhau', async ({ page }, info) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await profile(page);

  // Attempt 1: experiment done, then back to it from the quiz and done again.
  await onExperiment(page);
  await doExperiment(page);
  await press(page);
  await expect.poll(() => stepName(page)).toMatch(/^quiz/);
  await page.goto(`/lesson/?id=${lab.id}&step=experiment&start=1`);
  await page.getByTestId('lesson-start').getByRole('button', { name: /Bắt đầu bài|Start the lesson|Học tiếp|Continue/ }).click();
  await doExperiment(page);
  await press(page);
  await toRewardFrom(page);
  await page.screenshot({ path: info.outputPath('reward-1.png') });
  let rows = await records(page);
  expect(rows.map((r) => r.xp)).toEqual([110]); // 60 + 20 + 10 game + 10 open + 10 experiment
  await expect(page.getByTestId('reward')).toContainText('110');

  // A reload of Thưởng writes nothing more.
  await page.reload();
  await page.waitForTimeout(1000);
  expect(await records(page)).toHaveLength(1);

  // Attempt 2 of the whole lesson: "Làm sau".
  await onExperiment(page);
  await page.waitForTimeout(500);
  await page.getByTestId('experiment-later').click();
  await toRewardFrom(page);
  rows = await records(page);
  expect(rows.map((r) => r.xp).sort()).toEqual([100, 110]);
  console.log('records after two attempts', JSON.stringify(rows.map((r) => ({ xp: r.xp, stars: r.stars, score: r.score }))));
  console.log('experiments saved for later after doing it once then "Làm sau":', (await db<unknown[]>(page, 'experiments', 'all')).length);

  await page.goto('/home/');
  await page.waitForTimeout(1500);
  await page.screenshot({ path: info.outputPath('home.png') });
  console.log('HOME', (await page.locator('body').innerText()).replace(/\n+/g, ' | ').slice(0, 500));
});

test('âm thanh: một nguồn một lúc; đổi trang, chặng, bước thì tiếng cũ dừng', async ({ page }) => {
  await countSources(page);
  await profile(page);
  const problems = watch(page);
  await open(page, 'learn');
  await page.waitForTimeout(700);
  expect((await sources(page)).started, 'Đọc không tự đọc').toBe(0);
  const listen = () => page.getByRole('button', { name: 'Listen to this paragraph' }).click();
  const quiet = async (where: string) => {
    await page.waitForTimeout(150);
    expect.soft((await sources(page)).now, where).toBe(0);
  };
  const sounding = async () => expect.poll(async () => (await sources(page)).now).toBe(1);

  await listen();
  await sounding();
  await page.waitForTimeout(500);
  await next(page).click();
  await quiet('sang đoạn 2');
  await listen();
  await sounding();
  await page.keyboard.press('ArrowLeft');
  await quiet('mũi tên về đoạn 1');

  // To the last page, then on to the next step while a word is sounding.
  for (let i = 0; i < 9 && !(await page.locator('[data-word]').count()); i++) await page.keyboard.press('ArrowRight');
  await page.locator('[data-word]').last().click();
  await sounding();
  await page.waitForTimeout(500);
  await next(page).click();
  await page.waitForTimeout(400);
  const after = await stepName(page);
  console.log('after Read →', after, JSON.stringify(await sources(page)));
  expect.soft((await sources(page)).now, `sang bước ${after}: tiếng cũ dừng`).toBeLessThanOrEqual(after === 'play' ? 1 : 0);

  await open(page, 'experiment');
  await page.mouse.click(2, 300);
  await page.getByRole('button', { name: 'Listen', exact: false }).first().click();
  await sounding();
  await page.getByTestId('experiment-adult').click();
  await press(page);
  await quiet('Chuẩn bị → Dự đoán');
  await page.locator('[data-option]').first().click();
  await page.locator('[data-option]').last().click();
  await sounding();
  await press(page);
  await quiet('Dự đoán → Làm');
  await page.getByRole('button', { name: 'Listen to this step' }).click();
  await sounding();
  await page.getByTestId('experiment-back').click();
  await quiet('lùi về Dự đoán');
  await page.locator('[data-option]').first().click();
  await sounding();
  await page.getByTestId('experiment-later').click();
  await page.waitForTimeout(400);
  console.log('after later →', await stepName(page), JSON.stringify(await sources(page)));

  await open(page, 'open_response');
  await page.mouse.click(2, 300);
  await page.getByRole('button', { name: 'Listen to the question' }).click();
  await sounding();
  await press(page);
  await quiet('mở câu mẫu');
  const all = await sources(page);
  const st = await stats(page);
  console.log('sources', JSON.stringify(all), 'failed', st.failed.length, 'maxPlaying', st.maxPlaying);
  expect(all.max).toBeLessThanOrEqual(1);
  expect(problems.filter((p) => !p.includes('404'))).toEqual([]);
});

test('mọi clip trả 404: ba bước vẫn đi tiếp được', async ({ page }) => {
  let blocked = 0;
  await page.route(/\.(mp3|m4a|aac|ogg|opus|wav)(\?.*)?$/i, (route) => {
    blocked++;
    return route.fulfill({ status: 404, body: '' });
  });
  await profile(page);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await open(page, 'learn');
  for (let i = 0; i < 9; i++) {
    const listen = page.getByRole('button', { name: /^Listen/ }).first();
    if (await listen.count()) await listen.click();
    await page.waitForTimeout(500);
    const words = await page.locator('[data-word]').count();
    await next(page).click();
    if (words) break;
  }
  await expect.poll(() => stepName(page)).not.toBe('learn');
  await open(page, 'experiment');
  await doExperiment(page);
  await press(page);
  await expect.poll(() => stepName(page)).toMatch(/^quiz/);
  await open(page, 'open_response');
  await press(page);
  await page.getByRole('button', { name: 'Listen to the model answer' }).click();
  await press(page);
  await expect.poll(() => stepName(page)).not.toBe('open_response');
  console.log('blocked clips', blocked);
  expect(blocked).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

test('tải lại giữa bước, Back của trình duyệt ở từng bước, nút VI bấm dồn', async ({ page }) => {
  await profile(page);
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const step of ['learn', 'experiment', 'open_response']) {
    await page.goto(`/topic/?key=${lab.topic.key}`);
    await page.waitForTimeout(800);
    await open(page, step);
    await page.reload();
    await expect(page.locator('[data-scientist]').or(page.getByTestId('lesson-start'))).toBeVisible();
    await page.goBack();
    await expect(page).toHaveURL(/\/topic\//);
    await page.goForward();
    await expect(page.locator('[data-scientist]').or(page.getByTestId('lesson-start'))).toBeVisible();
    await expect(page.locator('dialog[open]')).toHaveCount(0);
  }
  await open(page, 'learn');
  const vi = page.getByRole('button', { name: 'VI, Vietnamese subtitles' });
  for (let i = 0; i < 15; i++) await vi.click({ delay: 0 });
  await expect(vi).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('read-vi')).toHaveCount(1);
  // The VI choice holds from page to page.
  await page.keyboard.press('ArrowRight');
  await expect(page.getByTestId('read-vi')).toHaveCount(1);
  // A word, then the page turned at once.
  await page.keyboard.press('ArrowLeft');
  await page.locator('[data-term]').first().click();
  await page.keyboard.press('Escape');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('chỉ bàn phím (Tab, Enter, Cách): trọn Đọc, Thí nghiệm, Câu hỏi mở; ghi lại tiêu điểm', async ({ page }) => {
  await profile(page);
  const focus = () => page.evaluate(() => {
    const a = document.activeElement as HTMLElement;
    return a === document.body ? 'BODY' : `${a.tagName}:${a.dataset.testid ?? a.getAttribute('aria-label') ?? a.textContent?.slice(0, 30)}`;
  });
  const tabTo = async (selector: string) => {
    const seen: string[] = [];
    for (let i = 0; i < 30; i++) {
      await page.keyboard.press('Tab');
      if (await page.evaluate((s) => document.activeElement?.matches(s), selector)) {
        const ring = await page.evaluate(() => {
          const c = getComputedStyle(document.activeElement!);
          return `${c.outlineStyle} ${c.outlineWidth}`;
        });
        expect.soft(ring, `viền tiêu điểm ${selector}`).not.toMatch(/^none|0px$/);
        return;
      }
      seen.push(await focus());
    }
    throw new Error(`Tab không tới ${selector}: ${seen.join(' > ')}`);
  };
  const enter = async (label: string) => {
    await page.waitForTimeout(550);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    console.log('focus after', label, '→', await focus(), '@', await stepName(page));
  };
  const nextSel = '[data-testid="lesson-next"]';

  await open(page, 'learn');
  await tabTo('[data-term]');
  await enter('mở từ');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  console.log('focus after Esc →', await focus());
  await tabTo(nextSel);
  await enter('đoạn 2');
  for (let i = 0; i < 9 && !(await page.locator('[data-word]').count()); i++) {
    if (await focus() === 'BODY') await tabTo(nextSel);
    await enter(`trang ${i + 3}`);
  }
  await enter('xong Đọc');

  await open(page, 'experiment');
  await tabTo('[data-testid="experiment-adult"]');
  await page.keyboard.press('Space');
  await tabTo(nextSel);
  await enter('Dự đoán');
  await page.keyboard.press('Shift+Tab');
  console.log('Shift+Tab from the held button →', await focus());
  await tabTo('[data-option]');
  await page.keyboard.press('Space');
  await tabTo(nextSel);
  await enter('Làm bước 1');
  for (let i = 0; i < steps; i++) {
    if (await focus() === 'BODY') await tabTo(nextSel);
    await enter(`sau bước ${i + 1}`);
  }
  await tabTo('[data-option]');
  await page.keyboard.press('Enter');
  await tabTo(nextSel);
  await enter('sang Quiz');
  expect(await stepName(page)).toMatch(/^quiz/);

  await open(page, 'open_response');
  await tabTo(nextSel);
  await enter('mở câu mẫu');
  await tabTo('[role="checkbox"]');
  await page.keyboard.press('Space');
  await expect(page.getByRole('checkbox').first()).toBeChecked();
  await tabTo(nextSel);
  await enter('xong câu hỏi mở');
  expect(await stepName(page)).not.toBe('open_response');
});

test('axe cả trang ở ba bước', async ({ page }) => {
  await profile(page);
  const check = async (where: string) => {
    await page.waitForTimeout(500);
    await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
    const found = await page.evaluate(async () => (await (window as any).axe.run(document)).violations
      .map((v: any) => `${v.impact} ${v.id}: ${v.nodes.slice(0, 3).map((n: any) => n.target.join(' ')).join(', ')}`));
    console.log('axe', where, JSON.stringify(found));
    expect.soft(found.filter((f: string) => /^(serious|critical)/.test(f)), where).toEqual([]);
  };
  await open(page, 'learn');
  await check('read');
  await open(page, 'experiment');
  await check('experiment');
  await open(page, 'open_response');
  await check('open');
  await press(page);
  await check('revealed');
});

/** px of the element on screen without scrolling: clipped by its scroll boxes and the sticky foot. */
const inSight = (page: Page, selector: string) =>
  page.evaluate((sel) => {
    const el = document.querySelector(sel)!;
    let top = 0;
    let bottom = innerHeight;
    for (let p = el.parentElement; p; p = p.parentElement) {
      if (getComputedStyle(p).overflowY === 'visible') continue;
      const r = p.getBoundingClientRect();
      top = Math.max(top, r.top);
      bottom = Math.min(bottom, r.bottom);
    }
    const bar = document.querySelector('[data-testid="lesson-next"]')!.closest('[data-scientist] > div:last-child')!;
    if (getComputedStyle(bar).position === 'sticky') bottom = Math.min(bottom, bar.getBoundingClientRect().top);
    const r = el.getBoundingClientRect();
    return { seen: Math.max(0, Math.round(Math.min(r.bottom, bottom) - Math.max(r.top, top))), height: Math.round(r.height) };
  }, selector);

test('chữ 200% ở 1280x640: ô "Em làm cùng người lớn" cuộn tới được trọn vẹn', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 640 });
  await profile(page);
  await open(page, 'experiment');
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await page.getByTestId('experiment-adult').scrollIntoViewIfNeeded();
  const box = await inSight(page, '[data-testid="experiment-adult"]');
  expect(box.seen).toBeGreaterThanOrEqual(box.height - 2);
});

test('điện thoại nằm ngang 844x390: bước thí nghiệm thấy câu lệnh mà không phải cuộn', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await profile(page);
  await open(page, 'experiment');
  await page.getByTestId('experiment-adult').click();
  await press(page);
  await page.locator('[data-option]').first().click();
  await press(page);
  await page.waitForTimeout(400);
  expect((await inSight(page, '[data-testid="experiment-step-text"]')).seen).toBeGreaterThan(16);
});

test('1280x640: câu "nói to với người lớn" không bị giấu hẳn ở đáy cột trái', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 640 });
  await profile(page);
  await open(page, 'open_response');
  await page.waitForTimeout(400);
  expect((await inSight(page, '[data-scientist="open"] [class*="sayAloud"]')).seen).toBeGreaterThan(8);
});

test('điện thoại nằm ngang: bước mới mở từ đầu trang, câu hỏi không bị cuộn khuất', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await profile(page);
  await open(page, 'experiment');
  await page.waitForTimeout(500);
  await page.evaluate(() => window.scrollTo(0, 1e6)); // the child has read down to the things to get
  await page.getByTestId('experiment-later').click();
  await expect.poll(() => stepName(page)).toMatch(/^quiz/);
  await page.waitForTimeout(900);
  expect(await page.evaluate(() => Math.round(scrollY))).toBe(0);
});
