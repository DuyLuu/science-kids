// SK-208 mục 5: axe trên mọi màn và mọi dạng câu, chữ 200% không mất nút, cây trợ năng.
// Bản xuất có cờ debug (dùng &step=). Kết quả: test-results/208-b/a11y-*.json và ảnh chữ 200%.
import { expect, test, type Page } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { lessons, next, pageNumber, type Sample } from '../204/helpers.ts';
import { answer, question } from '../205/helpers.ts';
import { autoRead, byId, complete, index, profile } from './states.ts';

const OUT = 'test-results/208-b';
const SIZES = [[390, 844], [1280, 640]] as const;

interface Found { screen: string; size: string; kind: string; detail: string }
const found: Found[] = [];
const screens: string[] = [];
const minor = new Map<string, Set<string>>();

/** Buttons, links and fields a child or parent can use now. */
const controls = (page: Page) => page.evaluate(() => {
  const top = [...document.querySelectorAll('dialog[open]')].at(-1) ?? document;
  const out: { name: string; problem: string }[] = [];
  for (const e of top.querySelectorAll<HTMLElement>('button, a[href], input, [role=button][tabindex]')) {
    const c = getComputedStyle(e);
    if (e.closest('[hidden], [inert], .sk-visually-hidden') || c.visibility === 'hidden' || !e.getClientRects().length) continue;
    const name = (e.getAttribute('aria-label') ?? e.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40) || e.getAttribute('type') || e.tagName;
    e.scrollIntoView({ block: 'center', inline: 'nearest' });
    const r = e.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    const problem = r.width < 1 || r.height < 1 ? 'không có kích thước'
      : r.left < -1 || r.right > innerWidth + 1 ? `tràn ngang (${Math.round(r.left)}…${Math.round(r.right)})`
        : !hit ? 'cuộn không tới' : !e.contains(hit) && !hit.contains(e) ? `bị che bởi .${String(hit.className).split(' ')[0]}` : '';
    out.push({ name, problem });
  }
  scrollTo(0, 0);
  return out;
});

/** Text cut off inside its own box. */
const clipped = (page: Page) => page.evaluate(() => {
  const out: string[] = [];
  for (const e of document.querySelectorAll<HTMLElement>('body *')) {
    const c = getComputedStyle(e);
    if (e.closest('.sk-visually-hidden, [aria-hidden=true]') || !e.getClientRects().length || e.clientWidth <= 1) continue;
    const x = ['hidden', 'clip'].includes(c.overflowX) && e.scrollWidth > e.clientWidth + 2;
    const y = ['hidden', 'clip'].includes(c.overflowY) && e.scrollHeight > e.clientHeight + 2;
    if ((x || y) && e.innerText?.trim()) out.push(`.${String(e.className).split(' ')[0]} "${e.innerText.trim().slice(0, 30)}" ${x ? 'ngang' : 'dọc'}`);
  }
  return out;
});

async function audit(page: Page, screen: string) {
  screens.push(screen);
  for (const [width, height] of SIZES) {
    const size = `${width}x${height}`;
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(700); // hết chuyển động vào màn
    if (!(await page.evaluate(() => !!(window as any).axe))) await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
    const violations = await page.evaluate(async () => (await (window as any).axe.run()).violations.map((v: any) => ({
      impact: v.impact, id: v.id, n: v.nodes.length, html: v.nodes.slice(0, 2).map((x: any) => x.html.slice(0, 140)).join(' | '),
      why: (v.nodes[0].any[0]?.message ?? v.nodes[0].all[0]?.message ?? '').slice(0, 200),
    })));
    for (const v of violations) {
      if (v.impact === 'serious' || v.impact === 'critical') found.push({ screen, size, kind: `axe ${v.impact} ${v.id}`, detail: `×${v.n} ${v.html} :: ${v.why}` });
      else (minor.get(`${v.impact} ${v.id}: ${v.html.slice(0, 90)}`) ?? minor.set(`${v.impact} ${v.id}: ${v.html.slice(0, 90)}`, new Set()).get(`${v.impact} ${v.id}: ${v.html.slice(0, 90)}`)!).add(screen);
    }
    const before = await controls(page);
    const cutBefore = new Set(await clipped(page));
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    await page.waitForTimeout(400);
    const after = await controls(page);
    const names = after.map((c) => c.name);
    for (const c of before) {
      const at = names.indexOf(c.name);
      if (at < 0) found.push({ screen, size, kind: '200% mất nút', detail: c.name });
      else names.splice(at, 1);
    }
    for (const c of after) if (c.problem) found.push({ screen, size, kind: '200% nút', detail: `${c.name}: ${c.problem}` });
    for (const c of before) if (c.problem) found.push({ screen, size, kind: '100% nút', detail: `${c.name}: ${c.problem}` });
    for (const c of await clipped(page)) if (!cutBefore.has(c)) found.push({ screen, size, kind: '200% chữ bị cắt', detail: c });
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (wide > 0) found.push({ screen, size, kind: '200% cuộn ngang', detail: `${wide}px` });
    await page.screenshot({ path: `${OUT}/200/${screen.replace(/[^\p{L}\p{N}]+/gu, '-')}-${width}.png` });
    await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
  }
  await page.setViewportSize({ width: 390, height: 844 });
}

test.use({ locale: 'vi-VN', viewport: { width: 390, height: 844 } });
test.beforeEach(async ({ page }) => {
  mkdirSync(`${OUT}/200`, { recursive: true });
  await page.addInitScript(() => localStorage.setItem('sk.mute', '1'));
  found.length = 0;
  screens.length = 0;
  minor.clear();
});

function finish(name: string) {
  const all = { screens, found: [...found], minor: [...minor].map(([k, v]) => ({ k, screens: v.size, first: [...v][0] })) };
  writeFileSync(`${OUT}/a11y-${name}.json`, JSON.stringify(all, null, 1));
  console.log(`${name}: ${screens.length} màn × ${SIZES.length} cỡ`);
  const groups = new Map<string, string[]>();
  for (const f of found) (groups.get(`${f.kind} | ${f.detail}`) ?? groups.set(`${f.kind} | ${f.detail}`, []).get(`${f.kind} | ${f.detail}`)!).push(`${f.screen}@${f.size}`);
  console.log([...groups].map(([k, v]) => `${k}\n      ở ${v.slice(0, 4).join(', ')}${v.length > 4 ? ` (+${v.length - 4})` : ''}`).join('\n') || 'không lỗi');
  console.log('axe mức nhẹ:', JSON.stringify(all.minor));
}

const formats = (age: Sample['age']) => {
  const out = new Map<string, { sample: Sample; phase: 'warmup' | 'quiz'; n: number }>();
  for (const sample of lessons.filter((l) => l.age === age)) {
    for (const phase of ['warmup', 'quiz'] as const) {
      sample.lesson[phase].forEach((q: any, n: number) => out.has(q.format) || out.set(q.format, { sample, phase, n }));
    }
  }
  return out;
};

test('màn chung: welcome, cài đặt, cổng, xoá, nguồn hình, không tìm thấy, trình duyệt cũ, mất server', async ({ page }) => {
  test.setTimeout(900_000);
  await page.goto('/welcome/');
  await expect(page.getByRole('radio').first()).toBeVisible();
  await audit(page, 'welcome 1');
  await page.getByRole('button', { name: 'Tiếp', exact: true }).click();
  await expect(page.getByLabel('Tên gọi của bé')).toBeVisible();
  await audit(page, 'welcome 2');
  await page.getByLabel('Tên gọi của bé').fill('Minh');
  await page.getByRole('radio', { name: 'Lớp 3', exact: true }).click();
  await audit(page, 'welcome 2 đã điền');
  await page.goto('/khong-co/');
  await expect(page.getByRole('heading').first()).toBeVisible();
  await audit(page, 'không tìm thấy trang');
  await page.evaluate(() => document.documentElement.classList.add('sk-old'));
  await audit(page, 'trình duyệt cũ');

  await profile(page, 'discoverer');
  await page.goto('/settings/');
  await expect(page.getByRole('switch')).toBeVisible();
  await audit(page, 'cài đặt');
  await page.getByRole('button', { name: 'Xoá dữ liệu của bé trên trình duyệt này' }).click();
  await audit(page, 'cổng phụ huynh');
  const label = (await page.getByRole('textbox').getAttribute('aria-label'))!;
  const [a, b] = label.match(/\d+/g)!.map(Number);
  await page.getByRole('textbox').fill(String(a! * b!));
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await audit(page, 'xoá bước 1');
  await page.getByRole('button', { name: 'Tiếp tục' }).click();
  await audit(page, 'xoá bước 2');
  await page.goto('/credits/');
  await expect(page.locator('li').first()).toBeVisible({ timeout: 60_000 });
  await audit(page, 'nguồn hình');
  await page.goto('/lesson/?id=khong-co');
  await expect(page.getByRole('heading').first()).toBeVisible();
  await audit(page, 'không tìm thấy bài');
  await page.goto('/topic/?key=khong-co');
  await expect(page.getByRole('heading').first()).toBeVisible();
  await audit(page, 'không tìm thấy chủ đề');
  await page.goto('/home/');
  await expect(page.locator('[data-topic]').first()).toBeVisible();
  await audit(page, 'home trống');
  await page.goto('/cards/');
  await expect(page.getByRole('heading').first()).toBeVisible();
  await page.waitForTimeout(1500);
  await audit(page, 'thẻ trống');
  await page.goto('/badges/');
  await expect(page.getByRole('heading').first()).toBeVisible();
  await audit(page, 'huy hiệu trống');
  await page.goto('/words/');
  await expect(page.getByRole('heading').first()).toBeVisible();
  await audit(page, 'từ vựng trống');
  await page.route('http://localhost:4100/**', (r) => r.abort());
  await page.goto('/home/');
  await expect(page.getByRole('alert').filter({ has: page.getByRole('button') })).toBeVisible();
  await audit(page, 'mất server nội dung');
  finish('chung');
  expect.soft(found).toEqual([]);
});

const MAIN = { explorer: 'f8d6eae8', discoverer: 'ab69269f', scientist: 'fdf2deba' } as const;

for (const age of ['explorer', 'discoverer', 'scientist'] as const) {
  test(`${age}: các tab, bài, mọi bước, mọi dạng câu`, async ({ page }) => {
    test.setTimeout(1_800_000);
    const sample = byId(MAIN[age]);
    const open = async (step: string, id = sample.id) => {
      await page.goto(`/lesson/?id=${id}&step=${step}`);
      await expect(page.getByTestId('lesson-step')).toHaveAttribute('data-step', step);
      await page.waitForLoadState('networkidle');
    };
    await profile(page, age);
    await autoRead(page, false);
    await complete(page, sample);
    await audit(page, `${age} thưởng`);
    const topic = index.groups.find((g: any) => g.age_group === age).topics.find((t: any) => t.lessons.some((l: any) => l.id === sample.id)).key;
    for (const [name, url, ready] of [
      ['home', '/home/', '[data-topic]'], ['chủ đề', `/topic/?key=${topic}`, '[data-lesson]'], ['thẻ', `/cards/?new=${sample.id}`, '[data-testid=card-earned]'],
      ['huy hiệu', '/badges/', '[data-testid=badge]'], ['từ vựng', '/words/', '[data-testid=deck]'],
    ] as const) {
      await page.goto(url);
      await expect(page.locator(ready).first()).toBeVisible();
      await audit(page, `${age} ${name}`);
    }
    await page.goto(`/words/?deck=${sample.id}`);
    await expect(page.getByTestId('deck-pass')).toBeVisible();
    await audit(page, `${age} bộ từ`);
    for (let i = 0; i < 20 && !(await page.getByTestId('deck-done').count()); i++) {
      await page.waitForTimeout(450);
      await page.getByTestId('word-known').click();
    }
    await audit(page, `${age} bộ từ xong`);
    await page.goto(`/cards/?new=${sample.id}`);
    await page.getByTestId('card-earned').first().click();
    await audit(page, `${age} thẻ mở`);

    await page.goto(`/lesson/?id=${sample.id}&step=warmup:0&start=1`);
    await expect(page.getByTestId('lesson-start')).toBeVisible();
    await audit(page, `${age} màn bắt đầu bài`);

    for (const [format, where] of formats(age)) {
      await open(`${where.phase}:${where.n}`, where.sample.id);
      await expect(question(page)).toBeVisible();
      await audit(page, `${age} câu ${format}`);
      if (format !== 'arrange_board') {
        await answer(page, where, false);
        if ((await question(page).getAttribute('data-status')) === 'retry') {
          await audit(page, `${age} câu ${format} làm lại`);
          await answer(page, where, true);
        }
      } else {
        const item = where.sample.lesson[where.phase][where.n] as any;
        for (const slot of item.slots.filter((x: any) => !item.fixed?.includes(x.key))) {
          await page.waitForTimeout(450);
          await page.locator(`[data-testid=question] button[data-card="${slot.answer}"]`).click();
          await page.getByTestId(`slot-${slot.key}`).click();
        }
        await page.getByTestId('arrange-check').click();
      }
      await expect(question(page)).toHaveAttribute('data-status', 'done');
      await audit(page, `${age} câu ${format} kết quả`);
    }

    // Học / Đọc: mọi trang của bài chính.
    await open('learn');
    if (await page.getByTestId('lesson-page').count()) {
      const [, of] = await pageNumber(page);
      for (let i = 1; i <= of; i++) {
        await expect.poll(async () => (await pageNumber(page))[0]).toBe(i);
        if (await page.locator('[data-scene="predict"]').count()) {
          await audit(page, `${age} cảnh đoán`);
          await page.locator('[data-page="scene"] [data-option]').first().click();
          await audit(page, `${age} cảnh đang chạy`);
          await page.getByRole('slider').press('End');
          await audit(page, `${age} cảnh xong`);
        } else await audit(page, `${age} học trang ${i}`);
        if (i < of) {
          await page.waitForTimeout(450);
          await next(page).click();
        }
      }
    } else {
      // Đọc của Scientist.
      for (let i = 1; i <= 12 && (await page.getByTestId('lesson-step').getAttribute('data-step')) === 'learn'; i++) {
        await audit(page, `${age} đọc trang ${i}`);
        const term = page.getByTestId('read-text').locator('[data-term]').first();
        if (i === 1 && (await term.count())) {
          await term.click();
          await audit(page, `${age} phiếu nghĩa từ`);
          await page.keyboard.press('Escape');
        }
        await page.waitForTimeout(450);
        await next(page).click();
        await page.waitForTimeout(300);
      }
    }

    await open('play');
    await audit(page, `${age} chơi`);
    if (await page.getByTestId('zoom-basket').count() === 0 && age !== 'explorer') {
      const card = page.locator('[data-testid=play] button[data-card]').first();
      await page.waitForTimeout(450);
      await card.click();
      await audit(page, `${age} chơi, đã cầm thẻ`);
    }
    // Một ván của dạng còn lại (xếp giỏ / ráp).
    const block = (s: Sample) => [s.lesson.play].flat().find((b: any) => b?.type) as any;
    const other = lessons.find((l) => l.age === age && block(l) && block(l).type !== block(sample).type);
    if (other) {
      await open('play', other.id);
      await audit(page, `${age} chơi ${block(other).type}`);
    }

    if (sample.lesson.experiment) {
      const e = sample.lesson.experiment as any;
      await open('experiment');
      const on = async () => { await page.waitForTimeout(450); await next(page).click(); };
      await audit(page, `${age} thí nghiệm chuẩn bị`);
      await page.getByTestId('experiment-adult').click();
      await on();
      await audit(page, `${age} thí nghiệm dự đoán`);
      await page.locator('[data-option]').first().click();
      await on();
      for (const [i] of e.steps.entries()) {
        await audit(page, `${age} thí nghiệm làm ${i + 1}`);
        await on();
      }
      await audit(page, `${age} thí nghiệm quan sát`);
      await page.locator('[data-option]').first().click();
      await expect(page.getByTestId('experiment-explain')).toBeVisible();
      await audit(page, `${age} thí nghiệm giải thích`);
    }
    if (sample.lesson.open_response) {
      await open('open_response');
      await audit(page, `${age} câu hỏi mở`);
      await page.waitForTimeout(450);
      await next(page).click();
      await expect(page.getByTestId('open-sample')).toBeVisible();
      await audit(page, `${age} câu trả lời mẫu`);
    }
    await open('recap');
    await expect(page.getByTestId('recap')).toBeVisible();
    await audit(page, `${age} tổng kết`);
    await page.waitForTimeout(450);
    await next(page).click();
    if ((await page.getByTestId('lesson-step').getAttribute('data-step')) === 'recap') await audit(page, `${age} tổng kết trang 2`);
    finish(age);
    expect.soft(found.filter((f) => f.kind.startsWith('axe') || f.kind === '200% mất nút')).toEqual([]);
  });
}

test('cây trợ năng: thanh kéo cảnh động và nút trong bài', async ({ page }) => {
  test.setTimeout(300_000);
  await profile(page, 'discoverer');
  await autoRead(page, false);
  const out: Record<string, unknown> = {};
  const cdp = await page.context().newCDPSession(page);
  const tree = async () => (await cdp.send('Accessibility.getFullAXTree')).nodes as any[];
  const named = (nodes: any[]) => nodes.filter((n) => !n.ignored && ['button', 'slider', 'checkbox', 'radio', 'switch', 'link', 'textbox'].includes(n.role?.value))
    .map((n) => `${n.role.value} "${n.name?.value ?? ''}"`);
  for (const prefix of ['ab69269f', 'fe1d8bbd', '3b374a1a']) {
    await page.goto(`/lesson/?id=${byId(prefix).id}&step=learn`);
    for (let i = 0; i < 10 && !(await page.locator('[data-page="scene"]').count()); i++) {
      await page.waitForTimeout(450);
      await next(page).press('Enter');
    }
    out[`${prefix} trang đoán`] = named(await tree());
    await page.locator('[data-page="scene"] [data-option]').first().click();
    const slider = page.getByRole('slider');
    await slider.press('Home');
    const read = async () => {
      const node = (await tree()).find((n) => n.role?.value === 'slider');
      return {
        name: node.name?.value, value: node.value?.value,
        props: Object.fromEntries((node.properties ?? []).map((p: any) => [p.name, p.value.value])),
        dom: await slider.evaluate((e: HTMLInputElement) => ({ min: e.min, max: e.max, step: e.step, value: e.value, valuetext: e.getAttribute('aria-valuetext') })),
      };
    };
    out[`${prefix} thanh kéo`] = await read();
    out[`${prefix} stepUp`] = await slider.evaluate((e: HTMLInputElement) => { try { e.stepUp(); return `được, ${e.value}`; } catch (error) { return (error as Error).name; } });
    const texts: string[] = [];
    for (let i = 0; i < 8; i++) {
      await slider.press('ArrowRight');
      await page.waitForTimeout(1300);
      texts.push(`${(await slider.inputValue())}: ${(await slider.getAttribute('aria-valuetext'))!.slice(0, 50)}`);
    }
    out[`${prefix} mũi tên`] = [...new Set(texts)];
    out[`${prefix} trang cảnh`] = named(await tree());
  }
  writeFileSync(`${OUT}/a11y-tree.json`, JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1));
  expect(Object.values(out).flat().filter((x) => typeof x === 'string' && / ""$/.test(x))).toEqual([]);
});
