// SK-210: Đọc, Thí nghiệm tại nhà and Câu hỏi mở, against the ticket's criteria. `&step=` opens a
// step of the debug build; the XP cases go through the saved progress like a child coming back.
import { expect, test, type Locator, type Page } from '@playwright/test';
import { createRequire } from 'node:module';
import { lessons, setProfile, stats, watch, type Sample } from '../204/helpers.ts';
import { db } from '../203/support.ts';
import { almostDone, childOf } from '../207/support.ts';
import { counts } from './count.mjs';

const scientist = lessons.filter((s) => s.age === 'scientist');
const labs = scientist.filter((s) => s.lesson.experiment);
const passage = (s: Sample) => s.lesson.learn.find((b: any) => b.type === 'read_passage');
/** The paragraph with the most letters, both languages together. */
const longest = scientist
  .flatMap((s) => passage(s).paragraphs.map((p: any, i: number) => ({ s, i, size: p.text.en.length + p.text.vi.length })))
  .sort((a, b) => b.size - a.size)[0]!;
/** A passage with a two-word bold word and a "Did you know?". */
const rich = scientist.find((s) => passage(s).paragraphs[0].terms && passage(s).paragraphs.some((p: any) => p.fact))!;

const GUARD = 450; // longer than the guard against a double press

const profile = (page: Page, language_mode = 'bilingual') =>
  setProfile(page, { language_mode, voice_mode: 'both', age_group: 'scientist' });

async function open(page: Page, s: Sample, step: 'learn' | 'experiment' | 'open_response') {
  await page.goto(`/lesson/?id=${s.id}&step=${step}`);
  await expect(page.locator('[data-scientist]')).toBeVisible();
}
const next = (page: Page) => page.getByTestId('lesson-next');
const press = async (page: Page) => {
  await page.waitForTimeout(GUARD);
  await next(page).click();
};
const stepName = (page: Page) => page.getByTestId('lesson-step').getAttribute('data-step');
const stored = async (page: Page) => (await db<any[]>(page, 'in_progress', 'all'))[0];

function lessonProblems(page: Page) {
  const problems = watch(page);
  return () => problems.filter((p) => !p.includes('none.json') && !p.includes('status of 404'));
}

test.use({ locale: 'vi-VN' });

test('số bài có từng bước khớp gói: 67 Đọc, 20 Thí nghiệm, 67 Câu hỏi mở', () => {
  const { version, web, pack } = counts();
  console.log(JSON.stringify({ version, web, pack }));
  expect(version.web).toBe(version.pack);
  expect(web).toEqual(pack);
  expect(web).toEqual({ lessons: 67, read_passage: 67, home_experiment: 20, open_response: 67 });
});

test('67 bài: Đọc lật hết mọi trang, không lỗi console', async ({ page }) => {
  test.setTimeout(900_000);
  await profile(page);
  const problems = lessonProblems(page);
  for (const s of scientist) {
    await open(page, s, 'learn');
    const { paragraphs, stop_and_think: stop } = passage(s);
    let words = 0;
    for (let i = 0; i < paragraphs.length; i++) {
      const card = page.getByTestId(`read-paragraph-${i + 1}`);
      await expect(card.getByTestId('read-text')).toHaveText(paragraphs[i].text.en);
      words += (paragraphs[i].terms ?? []).length;
      await expect(card.locator('[data-term]')).toHaveCount((paragraphs[i].terms ?? []).length);
      await page.keyboard.press('ArrowRight');
      if (stop && stop.after_paragraph === i + 1 && i + 1 < paragraphs.length) {
        await expect(page.getByTestId('read-stop').locator('[data-option]')).toHaveCount(stop.options.length);
        await page.keyboard.press('ArrowRight');
      }
    }
    const list = s.lesson.learn.find((b: any) => b.type === 'word_list');
    await expect(page.locator('[data-word]')).toHaveCount(list.term_keys.length);
    expect(words, `${s.id} has bold words`).toBeGreaterThan(0);
    expect(problems(), s.id).toEqual([]);
  }
});

test('20 bài có Thí nghiệm: đi hết bốn chặng, không lỗi console', async ({ page }) => {
  test.setTimeout(900_000);
  await profile(page);
  const problems = lessonProblems(page);
  for (const s of labs) {
    const e = s.lesson.experiment;
    await open(page, s, 'experiment');
    await expect(page.getByTestId('experiment-title')).toBeVisible();
    // Every thing to get has its drawing.
    await expect(page.locator('[data-scientist] img[src*="/art/Material-"]')).toHaveCount(e.materials.length);
    await page.getByTestId('experiment-adult').click();
    await press(page);
    await page.locator('[data-option]').first().click();
    await press(page);
    for (const [i, step] of e.steps.entries()) {
      await expect(page.getByTestId('experiment-step-text')).toHaveText(step.text.en);
      await expect(page.getByTestId('experiment-step-adult')).toHaveCount(step.adult ? 1 : 0);
      await expect(page.getByTestId(`experiment-step-${i + 1}`)).toBeVisible();
      await press(page);
    }
    await page.locator('[data-option]').first().click();
    await expect(page.getByTestId('experiment-explain')).toContainText(e.explanation.en);
    await press(page);
    await expect.poll(() => stepName(page)).toBe('quiz:0');
    expect(problems(), s.id).toEqual([]);
  }
});

test('67 bài Câu hỏi mở: mở câu mẫu, không ô nhập chữ, không lỗi console', async ({ page }) => {
  test.setTimeout(900_000);
  await profile(page);
  const problems = lessonProblems(page);
  const typed = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
  for (const s of scientist) {
    const q = s.lesson.open_response;
    await open(page, s, 'open_response');
    await expect(page.getByTestId('open-prompt')).toHaveText(q.prompt.en);
    await expect(page.locator(typed)).toHaveCount(0);
    await press(page);
    await expect(page.getByTestId('open-sample')).toContainText(q.sample_answer.en);
    await expect(page.getByRole('checkbox')).toHaveCount(q.points.length);
    await expect(page.locator(typed)).toHaveCount(0);
    expect(problems(), s.id).toEqual([]);
  }
});

/** Every line of the element can be brought to where nothing covers or cuts it. */
async function readable(text: Locator) {
  const hidden = await text.evaluate((el) => {
    const scrollerOf = (node: Element): Element => {
      for (let p = node.parentElement; p; p = p.parentElement) {
        if (/auto|scroll/.test(getComputedStyle(p).overflowY) && p.scrollHeight > p.clientHeight + 1) return p;
      }
      return document.scrollingElement!;
    };
    const scroller = scrollerOf(el);
    const range = document.createRange();
    range.selectNodeContents(el);
    const count = range.getClientRects().length;
    const out: string[] = [];
    for (let i = 0; i < count; i++) {
      let line = range.getClientRects()[i]!;
      if (line.width < 4) continue;
      const box = scroller === document.scrollingElement ? { top: 0, height: innerHeight } : scroller.getBoundingClientRect();
      scroller.scrollBy(0, line.top - (box.top + box.height / 3));
      line = range.getClientRects()[i]!;
      for (const x of [line.left + 2, line.right - 2]) {
        const hit = document.elementFromPoint(x, line.top + line.height / 2);
        if (!hit || !el.contains(hit)) out.push(`line ${i} of ${count} at ${Math.round(x)},${Math.round(line.top)}: ${hit?.tagName}.${hit?.className}`);
      }
    }
    return out;
  });
  expect(hidden).toEqual([]);
}

for (const [width, height] of [[390, 844], [820, 1180], [1280, 640]] as const) {
  for (const zoom of [100, 200]) {
    test(`đoạn dài nhất đọc được trọn ở ${width}x${height}, chữ ${zoom}%`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await profile(page);
      await open(page, longest.s, 'learn');
      await page.evaluate((z) => { document.documentElement.style.fontSize = `${z}%`; }, zoom);
      for (let i = 0; i < longest.i; i++) {
        await page.keyboard.press('ArrowRight');
        if (passage(longest.s).stop_and_think?.after_paragraph === i + 1) await page.keyboard.press('ArrowRight');
      }
      await page.getByRole('button', { name: 'VI, Vietnamese subtitles' }).click();
      const card = page.getByTestId(`read-paragraph-${longest.i + 1}`);
      await readable(card.getByTestId('read-text'));
      await readable(card.getByTestId('read-vi'));
      expect(await page.evaluate(() => document.scrollingElement!.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      await next(page).click({ trial: true });
    });
  }
}

/** The way on is on screen, on top, and apart from its neighbours. */
async function wayOn(page: Page, where: string) {
  await page.waitForTimeout(350); // the page slides in
  const bad = await page.evaluate(() => {
    const out: string[] = [];
    const buttons = [...document.querySelectorAll<HTMLElement>(
      '[data-testid="lesson-next"], [data-testid="experiment-later"], [data-testid="experiment-back"], [data-testid="read-prev"]',
    )];
    const rects = buttons.map((b) => b.getBoundingClientRect());
    buttons.forEach((b, i) => {
      const r = rects[i]!;
      if (r.left < 0 || r.right > innerWidth + 0.5 || r.top < 0 || r.bottom > innerHeight + 0.5) out.push(`${b.dataset.testid} off screen ${r.top}-${r.bottom}`);
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (!b.contains(hit)) out.push(`${b.dataset.testid} covered by ${hit?.className}`);
      // The round arrows are the shared icon button, whose 50px disc is a hair wider than its target.
      if (/lesson-next|later/.test(b.dataset.testid!) && b.scrollWidth > b.clientWidth + 1) out.push(`${b.dataset.testid} words spill`);
      rects.forEach((o, j) => {
        if (j > i && r.left < o.right && o.left < r.right && r.top < o.bottom && o.top < r.bottom) out.push(`${b.dataset.testid} over ${buttons[j]!.dataset.testid}`);
      });
    });
    return out;
  });
  expect(bad, where).toEqual([]);
}

/** The lesson with an experiment whose words are the longest. */
const bigLab = [...labs].sort((a, b) => JSON.stringify(b.lesson.experiment).length - JSON.stringify(a.lesson.experiment).length)[0]!;

for (const [width, height] of [[390, 844], [744, 1024], [1023, 768], [844, 390], [1024, 768], [1280, 640]] as const) {
  test(`nút đi tiếp không bị che ở ${width}x${height}, tiếng Việt trước`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await profile(page, 'vi_first');
    const problems = lessonProblems(page);
    await open(page, longest.s, 'learn');
    for (let i = 0; i < 9; i++) {
      await wayOn(page, `read page ${i}`);
      if (await page.locator('[data-word]').count()) break;
      await page.keyboard.press('ArrowRight');
    }
    await open(page, bigLab, 'experiment');
    await wayOn(page, 'prepare');
    await page.getByTestId('experiment-adult').click();
    await press(page);
    await wayOn(page, 'predict');
    await page.locator('[data-option]').first().click();
    await press(page);
    for (let i = 0; i < bigLab.lesson.experiment.steps.length; i++) {
      await wayOn(page, `step ${i}`);
      await press(page);
    }
    await page.locator('[data-option]').first().click();
    await wayOn(page, 'observe');
    await open(page, bigLab, 'open_response');
    await wayOn(page, 'open');
    await press(page);
    await page.getByRole('checkbox').first().click();
    await wayOn(page, 'revealed');
    expect(await page.evaluate(() => document.scrollingElement!.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    expect(problems()).toEqual([]);
  });
}

test('từ mới: chuột, Enter, Cách, Esc, chạm ngoài; tiêu điểm về đúng từ; đọc được', async ({ page }) => {
  await profile(page);
  await open(page, rich, 'learn');
  const term = page.locator('[data-term]').first();
  const vocab = rich.lesson.vocab.find((v: any) => v.key === passage(rich).paragraphs[0].terms[0].term_key);
  const dialog = page.getByRole('dialog', { name: `Meaning of the word ${vocab.term.en}` });
  await expect(term).toHaveAttribute('role', 'button');
  await expect(term).toHaveAttribute('aria-expanded', 'false');

  await term.click();
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText(vocab.example.en);
  await dialog.getByRole('button', { name: 'Close the meaning' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(term).toBeFocused();

  for (const key of ['Enter', ' ']) {
    await term.focus();
    await page.keyboard.press(key);
    await expect(dialog).toBeVisible();
    // The focus is inside the slip, and arrows do not turn the page behind it.
    expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
    await page.keyboard.press('ArrowRight');
    await expect(page.getByTestId('read-paragraph-1')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(term).toBeFocused();
  }

  // A held Enter opens it once and presses nothing inside.
  await term.focus();
  await page.keyboard.down('Enter');
  for (let i = 0; i < 4; i++) await page.keyboard.down('Enter');
  await page.keyboard.up('Enter');
  await expect(dialog).toBeVisible();

  await page.mouse.click(5, 5);
  await expect(dialog).toHaveCount(0);

  // The browser's Back with the slip open leaves no slip behind.
  await term.click();
  await page.goBack();
  await expect(page.getByTestId('read-slip')).toHaveCount(0);
});

test('chạm (màn cảm ứng): mở và đóng từ mới', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 }, locale: 'vi-VN' });
  const page = await context.newPage();
  await profile(page);
  await open(page, rich, 'learn');
  await page.locator('[data-term]').first().tap();
  await expect(page.getByTestId('read-slip')).toBeVisible();
  await page.getByTestId('slip-close').tap();
  await expect(page.getByTestId('read-slip')).toHaveCount(0);
  await page.locator('[data-term]').first().tap();
  await page.touchscreen.tap(20, 20);
  await expect(page.getByTestId('read-slip')).toHaveCount(0);
  await context.close();
});

test('axe: Đọc, hộp nghĩa từ, bốn chặng Thí nghiệm, Câu hỏi mở', async ({ page }) => {
  const path = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
  await profile(page);
  const check = async (where: string) => {
    await page.waitForTimeout(500);
    await page.addScriptTag({ path });
    const found = await page.evaluate(async () => {
      const result = await (window as any).axe.run('[data-testid="lesson-step"]', { rules: { 'color-contrast': { enabled: true } } });
      return result.violations.map((v: any) => `${v.id}: ${v.nodes.slice(0, 3).map((n: any) => n.target.join(' ')).join(', ')}`);
    });
    expect(found, where).toEqual([]);
  };
  await open(page, rich, 'learn');
  await check('paragraph');
  await page.locator('[data-term]').first().click();
  await check('slip');
  await page.keyboard.press('Escape');
  for (let i = 0; i < 9 && !(await page.locator('[data-word]').count()); i++) {
    if (await page.getByTestId('read-stop').count()) await check('stop');
    await page.keyboard.press('ArrowRight');
  }
  await check('words');
  await open(page, bigLab, 'experiment');
  await check('prepare');
  await page.getByTestId('experiment-adult').click();
  await press(page);
  await check('predict');
  await page.locator('[data-option]').first().click();
  await press(page);
  await check('doing');
  for (let i = 0; i < bigLab.lesson.experiment.steps.length; i++) await press(page);
  await page.locator('[data-option]').first().click();
  await check('observe');
  await open(page, bigLab, 'open_response');
  await check('open');
  await press(page);
  await check('revealed');
});

test('Đọc không tự đọc, không khoá; nút nghe đoạn và nút VI chạy', async ({ page }) => {
  await profile(page);
  await open(page, rich, 'learn');
  await page.mouse.click(5, 5);
  await page.waitForTimeout(600);
  expect((await stats(page)).sounded).toEqual([]);
  await expect(next(page)).not.toHaveAttribute('aria-disabled', 'true');
  await page.getByRole('button', { name: 'Listen to this paragraph' }).click();
  await expect.poll(async () => (await stats(page)).sounded.length).toBe(1);
  await expect(page.getByTestId('read-vi')).toHaveCount(0);
  const vi = page.getByRole('button', { name: 'VI, Vietnamese subtitles' });
  await expect(vi).toHaveAttribute('aria-pressed', 'false');
  await vi.click();
  await expect(page.getByTestId('read-vi')).toHaveText(/\S/);
  await expect(vi).toHaveAttribute('aria-pressed', 'true');
});

test('bấm đúp và giữ Enter chỉ đi một trang, một chặng', async ({ page }) => {
  await profile(page);
  await open(page, rich, 'learn');
  await page.waitForTimeout(GUARD);
  await next(page).dblclick();
  await expect(page.getByTestId('read-paragraph-2')).toBeVisible();
  await page.waitForTimeout(GUARD);
  await next(page).focus();
  await page.keyboard.down('Enter');
  for (let i = 0; i < 12; i++) {
    await page.waitForTimeout(100);
    await page.keyboard.down('Enter');
  }
  await page.keyboard.up('Enter');
  await expect(page.getByTestId('read-indicator')).not.toContainText('New words');
  expect(await stepName(page)).toBe('learn');
  await expect(page.getByTestId('read-stop').or(page.getByTestId('read-paragraph-3'))).toBeVisible();

  await open(page, bigLab, 'experiment');
  await page.getByTestId('experiment-adult').click();
  await page.waitForTimeout(GUARD);
  await next(page).dblclick();
  await expect(page.getByTestId('lesson-next')).toHaveText('Pick a guess');
  await page.locator('[data-option]').first().click();
  await page.waitForTimeout(GUARD);
  await next(page).dblclick();
  await expect(page.getByTestId('experiment-step-1')).toBeVisible();

  await open(page, bigLab, 'open_response');
  await page.waitForTimeout(GUARD);
  await next(page).dblclick();
  await expect(page.getByTestId('open-sample')).toBeVisible();
  expect(await stepName(page)).toBe('open_response');
});

test('chưa đánh dấu "làm cùng người lớn" thì không sang Dự đoán, lần nào cũng hỏi lại', async ({ page }) => {
  await profile(page);
  await open(page, bigLab, 'experiment');
  const box = page.getByRole('checkbox', { name: 'I am doing this with a grown-up. Required' });
  await expect(box).not.toBeChecked();
  await expect(next(page)).toHaveAttribute('aria-disabled', 'true');
  await expect(next(page)).toHaveText('Tick the grown-up box');
  await page.waitForTimeout(GUARD);
  await next(page).click({ force: true });
  await next(page).focus();
  await page.keyboard.press('Enter');
  await expect(box).toBeVisible();
  await box.click();
  await expect(next(page)).toHaveText('Next: predict');
  await page.reload();
  await expect(box).not.toBeChecked();
});

/** A Scientist lesson with every question answered, standing on `step`, opened as a child would. */
async function resumeAt(page: Page, step: 'experiment' | 'open_response') {
  await page.setViewportSize({ width: 390, height: 844 });
  await profile(page);
  await almostDone(page, 'scientist', bigLab.id);
  const childId = await childOf(page);
  const progress = await stored(page);
  await db(page, 'in_progress', 'put', { ...progress, step: { name: step } }, `${childId}/${bigLab.id}`);
  await comeBack(page);
}
async function comeBack(page: Page) {
  await page.goto(`/lesson/?id=${bigLab.id}`);
  await page.getByTestId('lesson-start').getByRole('button', { name: /Bắt đầu bài|Start the lesson/ }).click();
  await expect(page.locator('[data-scientist]')).toBeVisible();
}
async function doExperiment(page: Page) {
  await page.getByTestId('experiment-adult').click();
  await press(page);
  await page.locator('[data-option]').first().click();
  await press(page);
  for (let i = 0; i < bigLab.lesson.experiment.steps.length; i++) await press(page);
  await page.locator('[data-option]').nth(1).click();
}
/** From any step after the experiment to Thưởng; the record written. */
async function finish(page: Page) {
  for (let i = 0; i < 30; i++) {
    await page.waitForTimeout(GUARD);
    const step = (await stepName(page))!;
    if (step === 'reward') break;
    if (step === 'open_response' && !(await page.getByTestId('open-sample').count())) await next(page).click();
    else await next(page).click();
  }
  await expect(page.getByTestId('reward')).toBeVisible();
  const records = await db<any[]>(page, 'records', 'all');
  expect(records).toHaveLength(1);
  return records[0];
}
const saved = (page: Page) => db<unknown[]>(page, 'experiments', 'all');

// 6 right answers 60, the lesson 20, the game 10, the open question 10; the experiment 10.
test('"Làm sau": bài vẫn xong, XP không cộng thí nghiệm, có nhãn để dành', async ({ page }) => {
  await resumeAt(page, 'experiment');
  await page.waitForTimeout(GUARD);
  await page.getByTestId('experiment-later').click();
  await expect.poll(() => stepName(page)).toMatch(/^quiz/);
  await expect.poll(async () => (await saved(page)).length).toBe(1); // "để dành"
  expect((await finish(page)).xp).toBe(100);
});

test('làm thí nghiệm, tải lại, làm lần nữa rồi tải lại và "Làm sau": XP cộng đúng một lần', async ({ page }) => {
  await resumeAt(page, 'experiment');
  await doExperiment(page);
  await expect.poll(async () => (await stored(page)).experiment_done).toBe(true);
  await comeBack(page);
  await expect(page.getByTestId('experiment-adult')).not.toBeChecked();
  await doExperiment(page);
  await comeBack(page);
  await page.waitForTimeout(GUARD);
  await page.getByTestId('experiment-later').click();
  expect((await finish(page)).xp).toBe(110);
  expect(await saved(page)).toHaveLength(0); // done: nothing is left for later
});

test('Câu hỏi mở: tải lại giữa bước mở đúng bước, các ý đánh dấu lại từ đầu, XP một lần', async ({ page }) => {
  await resumeAt(page, 'open_response');
  await expect(page.getByTestId('open-sample')).toHaveCount(0);
  await press(page);
  const boxes = page.getByRole('checkbox');
  await boxes.nth(0).click();
  await boxes.nth(1).click();
  await expect(page.getByTestId('open-xp')).toContainText('+10 XP');
  await expect.poll(async () => (await stored(page)).open_response_points).toBe(2);
  await comeBack(page);
  await expect.poll(() => stepName(page)).toBe('open_response');
  await expect(page.getByTestId('open-sample')).toBeVisible();
  for (let i = 0; i < (await boxes.count()); i++) await expect(boxes.nth(i)).not.toBeChecked();
  // 0 ideas ticked still goes on. No experiment reached in this attempt: 100.
  expect((await finish(page)).xp).toBe(100);
});

test('bàn phím: đi hết Câu hỏi mở và Thí nghiệm, tiêu điểm không rơi mất', async ({ page }) => {
  await profile(page);
  await open(page, bigLab, 'experiment');
  await page.getByTestId('experiment-adult').focus();
  await page.keyboard.press('Space');
  await next(page).focus();
  await page.waitForTimeout(GUARD);
  await page.keyboard.press('Enter');
  // The same button, now held back: the focus stays on it.
  await expect(next(page)).toHaveText('Pick a guess');
  await expect(next(page)).toBeFocused();

  await open(page, bigLab, 'open_response');
  await page.waitForTimeout(GUARD);
  await next(page).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('open-sample').locator(':focus')).toHaveCount(1);

  await open(page, rich, 'learn');
  await page.waitForTimeout(GUARD);
  await next(page).focus();
  await page.keyboard.press('Enter');
  await page.getByTestId('read-prev').focus();
  await page.keyboard.press('Enter');
  await expect(next(page)).toBeFocused();
});

test('"Did you know?": nhãn mở hộp trên điện thoại, mảnh ghi chú trên iPad', async ({ page }, info) => {
  const i = passage(rich).paragraphs.findIndex((p: any) => p.fact);
  const fact = passage(rich).paragraphs[i].fact;
  const goTo = async () => {
    await open(page, rich, 'learn');
    for (let n = 0; n < i; n++) {
      await page.keyboard.press('ArrowRight');
      if (passage(rich).stop_and_think?.after_paragraph === n + 1) await page.keyboard.press('ArrowRight');
    }
    await expect(page.getByTestId(`read-paragraph-${i + 1}`)).toBeVisible();
  };
  await page.setViewportSize({ width: 390, height: 844 });
  await profile(page);
  await goTo();
  const tag = page.getByRole('button', { name: 'Did you know? Open the fun fact' });
  await page.screenshot({ path: info.outputPath('fact-phone.png') });
  await tag.click();
  await expect(page.getByTestId('read-slip')).toContainText(fact.en);
  await page.screenshot({ path: info.outputPath('fact-slip.png') });
  await page.keyboard.press('Escape');
  await expect(tag).toBeFocused();

  await page.setViewportSize({ width: 820, height: 1180 });
  await goTo();
  await expect(page.getByTestId('read-fact')).toContainText(fact.en);
  await expect(tag).toBeHidden();
  await page.waitForTimeout(500); // the page slides in
  await page.screenshot({ path: info.outputPath('fact-ipad.png') });
});

/** The control, scrolled to the middle, is whole on screen with nothing over it (the stuck foot). */
const whole = (control: Locator) => control.evaluate((el) => {
  el.scrollIntoView({ block: 'center', behavior: 'instant' });
  const r = el.getBoundingClientRect();
  const inside = (x: number, y: number) => {
    const hit = document.elementFromPoint(x, y);
    return !!hit && el.contains(hit);
  };
  const points = [[r.left + r.width / 2, r.top + 6], [r.left + r.width / 2, r.bottom - 6], [r.left + 12, r.top + r.height / 2], [r.right - 12, r.top + r.height / 2]] as const;
  return points.every(([x, y]) => inside(x, y)) ? '' : `${Math.round(r.top)}-${Math.round(r.bottom)} of ${innerHeight}`;
});

const SIZES = [[1280, 640], [1024, 768], [844, 390]] as const;

/** Every control of `controls`, at the three sizes and both text sizes; what could not be reached. */
async function reach(page: Page, controls: Locator, where: string, bad: string[]) {
  for (const zoom of [100, 200]) {
    await page.evaluate((z) => { document.documentElement.style.fontSize = `${z}%`; }, zoom);
    for (const [width, height] of SIZES) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(50);
      const n = await controls.count();
      expect(n, where).toBeGreaterThan(0);
      for (let i = 0; i < n; i++) {
        const why = await whole(controls.nth(i));
        if (why) bad.push(`${where} ${width}x${height} ${zoom}% control ${i}: ${why}`);
      }
    }
  }
  await page.evaluate(() => { document.documentElement.style.fontSize = ''; window.scrollTo(0, 0); });
  await page.setViewportSize({ width: 1280, height: 720 });
}

test('20 bài Thí nghiệm: ô người lớn và mọi lựa chọn cuộn tới được trọn vẹn', async ({ page }) => {
  test.setTimeout(900_000);
  await profile(page);
  const bad: string[] = [];
  for (const s of labs) {
    await open(page, s, 'experiment');
    await page.waitForTimeout(350);
    await reach(page, page.getByTestId('experiment-adult'), `${s.id} prepare`, bad);
    await page.getByTestId('experiment-adult').click();
    await press(page);
    await page.waitForTimeout(350);
    await reach(page, page.locator('[data-option]'), `${s.id} predict`, bad);
    await page.locator('[data-option]').first().click();
    await press(page);
    for (let i = 0; i < s.lesson.experiment.steps.length; i++) await press(page);
    await page.waitForTimeout(350);
    await reach(page, page.locator('[data-option]'), `${s.id} observe`, bad);
  }
  expect(bad).toEqual([]);
});

test('67 bài Câu hỏi mở: mọi ô đánh dấu ý cuộn tới được trọn vẹn', async ({ page }) => {
  test.setTimeout(900_000);
  await profile(page);
  const bad: string[] = [];
  for (const s of scientist) {
    await open(page, s, 'open_response');
    await press(page);
    await page.waitForTimeout(350);
    await reach(page, page.getByRole('checkbox'), `${s.id} revealed`, bad);
  }
  expect(bad).toEqual([]);
});

test('360x740, chữ 200%: nút đang có tiêu điểm ở Chuẩn bị không nằm khuất dưới hàng nút', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await profile(page);
  await open(page, labs[0]!, 'experiment');
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await page.waitForTimeout(400);
  const seen: string[] = [];
  for (let i = 0; i < 24; i++) {
    await page.keyboard.press('Tab');
    const at = await page.evaluate(async () => {
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      const el = document.activeElement as HTMLElement;
      const foot = document.querySelector<HTMLElement>('[data-scientist] > :last-child')!;
      if (el === document.body || foot.contains(el)) return null;
      const r = el.getBoundingClientRect();
      const top = foot.getBoundingClientRect().top;
      return { name: el.getAttribute('aria-label') ?? el.textContent!.trim().slice(0, 30), seen: Math.round(Math.min(r.bottom, top) - Math.max(r.top, 0)), height: Math.round(r.height), room: Math.round(top) };
    });
    if (!at) continue;
    seen.push(`${at.name}: ${at.seen}/${at.height}`);
    expect.soft(at.seen, at.name).toBeGreaterThanOrEqual(Math.min(at.height, at.room) / 2);
  }
  console.log('tiêu điểm', seen.join(' · '));
  expect(seen.length).toBeGreaterThan(3);
});

test('hình của Đọc: hai cột thấy gần trọn hình, không cắt mất vật mà chữ nhắc tới', async ({ page }) => {
  test.setTimeout(900_000);
  await profile(page);
  for (const [width, height, least] of [[1024, 768, 0.95], [1280, 640, 0.75], [1440, 900, 0.8]] as const) {
    await page.setViewportSize({ width, height });
    const seen: { part: number; where: string }[] = [];
    for (const s of scientist.filter((_, i) => i % 6 === 0)) {
      await open(page, s, 'learn');
      const { paragraphs, stop_and_think: stop } = passage(s);
      for (let i = 0; i < paragraphs.length; i++) {
        await expect(page.getByTestId(`read-paragraph-${i + 1}`)).toBeVisible();
        const picture = page.locator('[class*="sidePicture"] img');
        if (paragraphs[i].image) {
          const part = await picture.evaluate(async (img: HTMLImageElement) => {
            await img.decode();
            const box = img.getBoundingClientRect();
            const ratio = box.width / box.height / (img.naturalWidth / img.naturalHeight);
            return Math.min(ratio, 1 / ratio);
          });
          seen.push({ part, where: `${s.lesson.slug} ${i + 1}` });
        }
        await page.keyboard.press('ArrowRight');
        if (stop && stop.after_paragraph === i + 1 && i + 1 < paragraphs.length) await page.keyboard.press('ArrowRight');
      }
    }
    seen.sort((x, y) => x.part - y.part);
    console.log(`${width}x${height}`, seen.length, 'hình, thấy ít nhất', seen.slice(0, 4).map((x) => `${Math.round(x.part * 100)}% ${x.where}`).join(' · '));
    expect.soft(seen[0]!.part, `${width}x${height} ${seen[0]!.where}`).toBeGreaterThanOrEqual(least);
  }
});

for (const [width, height] of [[844, 390], [932, 430], [740, 360]] as const) {
  test(`điện thoại nằm ngang ${width}x${height}: việc cần làm thấy được, chưa cuộn`, async ({ page }) => {
    test.setTimeout(900_000);
    await page.setViewportSize({ width, height });
    await profile(page);
    /** px of the element above the stuck foot, as the page opens. */
    const seen = (selector: string) => page.evaluate((sel) => {
      const r = document.querySelector(sel)!.getBoundingClientRect();
      const foot = document.querySelector('[data-scientist] > div:last-child')!.getBoundingClientRect().top;
      return Math.max(0, Math.round(Math.min(r.bottom, foot, innerHeight) - Math.max(r.top, 0)));
    }, selector);
    const bad: string[] = [];
    const need = async (selector: string, px: number, where: string) => {
      const got = await seen(selector);
      if (got < px) bad.push(`${where} ${selector}: ${got}px`);
    };
    for (const s of labs) {
      await open(page, s, 'experiment');
      await page.waitForTimeout(350);
      await need('[data-testid="experiment-adult"]', 24, `${s.id} prepare`);
      await page.getByTestId('experiment-adult').click();
      await press(page);
      await page.waitForTimeout(350);
      await need('[data-testid="experiment-question"]', 18, `${s.id} predict`);
      await need('[data-option]', 32, `${s.id} predict`);
      await page.locator('[data-option]').first().click();
      await press(page);
      for (const [i, step] of s.lesson.experiment.steps.entries()) {
        await page.waitForTimeout(350);
        await need('[data-testid="experiment-step-text"]', 18, `${s.id} step ${i + 1}`);
        if (step.adult) await need('[data-testid="experiment-step-adult"]', 18, `${s.id} step ${i + 1}`);
        await press(page);
      }
      await page.waitForTimeout(350);
      await need('[data-testid="experiment-question"]', 18, `${s.id} observe`);
      await need('[data-option]', 32, `${s.id} observe`);
      await open(page, s, 'open_response');
      await page.waitForTimeout(350);
      await need('[data-testid="open-prompt"]', 18, `${s.id} open`);
    }
    console.log(`${width}x${height}: ${bad.length} chỗ thiếu`);
    expect(bad).toEqual([]);
  });
}
