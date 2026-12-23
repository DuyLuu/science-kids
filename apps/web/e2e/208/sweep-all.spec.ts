// SK-208 mục 1 (tester): mọi bài, mọi bước (&step=), mọi trang Học/Đọc và mọi chặng Thí nghiệm.
// Cần bản xuất có cờ debug (lệnh ở ticket SK-208). Chậm, nên chỉ chạy khi SK_SWEEP=1.
// SK_SWEEP_ONLY=<đầu mã bài> để giữ vài bài. Bảng bài × bước: test-results/208-sweep/sweep.csv.
// "Tự đọc" tắt để mũi tên không chờ nghe hết; clip vẫn được tải, nên lỗi tải vẫn bị bắt.
import { expect, test, type BrowserContext, type Page } from '@playwright/test';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createSession } from '@science-kids/lesson-engine';
import { lessons, next, pageNumber, setProfile, type Sample } from '../204/helpers.ts';

const index = JSON.parse(readFileSync('.content/v1/index.json', 'utf8'));
const OUT = 'test-results/208-sweep';
const RECYCLE = 40; // bài: một tab mở quá lâu phình bộ nhớ
const AGES = { explorer: 64, discoverer: 97, scientist: 67 } as const;

const engine = (s: Sample) =>
  createSession(s.lesson, index.rules[s.age], {
    attemptId: '00000000-0000-4000-8000-000000000000', childId: 'guest', ageGroup: s.age, timeZone: 'UTC', now: 0,
  });

/** Bài đang chờ hình: bản đồ Việt Nam (cho-duy.md mục 4). Có hình rồi thì bỏ khỏi đây. */
const WAITING = ['547449b6-09ca-4800-82fd-3c943a13c8ba'];

interface Row { lesson: string; age: string; step: string; pages: number; problems: string[] }

test.use({ locale: 'vi-VN' });

test('228 bài: số bài theo index.json, không bước nào bị engine bỏ, mọi tệp của bài tải được', async ({ request }) => {
  test.setTimeout(10 * 60_000);
  const ids: string[] = [];
  for (const g of index.groups) {
    const of = g.topics.flatMap((t: any) => t.lessons);
    expect(of.length, g.age_group).toBe(AGES[g.age_group as keyof typeof AGES]);
    ids.push(...of.map((l: any) => l.id));
  }
  expect(ids.length).toBe(228);
  expect([...ids].sort()).toEqual(lessons.map((l) => l.id).sort());
  const skipped = lessons.flatMap((s) => engine(s).content.skipped.map((x) => `${s.id} ${JSON.stringify(x)}`));
  expect(skipped).toEqual([]);

  const { assetsOf } = await import('../../src/content/assets.ts');
  const urls = new Set<string>();
  for (const s of lessons) {
    const file = JSON.parse(readFileSync(`.content/v1/lessons/${s.id}.json`, 'utf8'));
    const assets = assetsOf(file.assets, index.ui_voice);
    for (const { ogg, caf, m4a } of Object.values(assets.clips())) for (const url of [ogg, caf, m4a]) if (url) urls.add(url);
    for (const sha of Object.keys(file.assets)) {
      const image = assets.image(sha);
      if (image) urls.add(image.url);
    }
  }
  const bad: string[] = [];
  const list = [...urls];
  for (let i = 0; i < list.length; i += 16) {
    await Promise.all(list.slice(i, i + 16).map(async (url) => {
      const r = await request.head(url);
      if (!r.ok()) bad.push(`${r.status()} ${url}`);
    }));
  }
  console.log(`${list.length} tệp (hình và clip) được HEAD, ${bad.length} hỏng`);
  expect(bad).toEqual([]);
});

test('quét mọi bước của mọi bài, 1280x720', async ({ browser, baseURL }) => {
  test.skip(!process.env.SK_SWEEP, 'SK_SWEEP=1');
  test.setTimeout(3 * 3600_000);
  const began = Date.now();
  const picked = lessons
    .filter((l) => l.id.startsWith(process.env.SK_SWEEP_ONLY ?? ''))
    .sort((a, b) => a.age.localeCompare(b.age) || a.id.localeCompare(b.id));
  const rows: Row[] = [];
  let problems: string[] = [];
  const inflight = new Set<unknown>();
  const seenFiles = { images: 0, audio: 0 };
  let context: BrowserContext | undefined;
  let page!: Page;
  let age = '';
  let used = 0;

  async function fresh(wanted: Sample['age']) {
    await context?.close();
    context = await browser.newContext({ baseURL, viewport: { width: 1280, height: 720 }, locale: 'vi-VN' });
    page = await context.newPage();
    await page.addInitScript(() => localStorage.setItem('sk.mute', '1'));
    await setProfile(page, { language_mode: 'bilingual', voice_mode: 'both', age_group: (age = wanted) });
    await page.evaluate(() => new Promise<void>((resolve, reject) => {
      const open = indexedDB.open('science-kids');
      open.onsuccess = () => {
        const tx = open.result.transaction('settings', 'readwrite');
        tx.objectStore('settings').put({ auto_read: false }, 'one');
        tx.oncomplete = () => { open.result.close(); resolve(); };
        tx.onerror = () => reject(tx.error);
      };
    }));
    await page.goto('about:blank');
    inflight.clear();
    // Chỉ nghe từ đây: trang đặt hồ sơ cố ý dùng một mã bài không có (404).
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(`console: ${m.text().slice(0, 250)}`));
    page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
    page.on('request', (r) => {
      inflight.add(r);
      const url = new URL(r.url());
      if (url.protocol.startsWith('http') && url.hostname !== 'localhost') problems.push(`ra ngoài: ${r.url()}`);
    });
    page.on('requestfinished', (r) => inflight.delete(r));
    page.on('requestfailed', (r) => {
      inflight.delete(r);
      if (r.failure()?.errorText !== 'net::ERR_ABORTED') problems.push(`hỏng: ${r.failure()?.errorText} ${r.url()}`);
    });
    page.on('response', (r) => {
      if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`);
      else if (/\.(webp|png|svg|jpe?g)(\?|$)/.test(r.url())) seenFiles.images++;
      else if (/\.(ogg|m4a|caf)(\?|$)/.test(r.url())) seenFiles.audio++;
    });
    used = 0;
  }

  /** Mạng yên 150 ms (tối đa 15 s), mọi <img> đã giải mã. */
  async function settle() {
    const limit = Date.now() + 15_000;
    let quiet = 0;
    while (quiet < 3 && Date.now() < limit) {
      await page.waitForTimeout(50);
      quiet = inflight.size ? 0 : quiet + 1;
    }
    if (quiet < 3) problems.push(`còn ${inflight.size} yêu cầu sau 15 s`);
  }

  async function look(where: string) {
    await settle();
    const found = await page.evaluate(async () => {
      const images = [...document.querySelectorAll('img')];
      await Promise.all(images.map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 5000); }))));
      const names = [...document.querySelectorAll('button')].map((b) => b.textContent?.trim());
      return {
        broken: images.filter((i) => !i.complete || !i.naturalWidth).map((i) => i.src),
        missing: [...document.querySelectorAll('[role=img]')].filter((e) => /Hình chưa hiện được|did not load/.test(e.getAttribute('aria-label') ?? '')).length,
        none: document.querySelectorAll('[data-picture="none"]').length,
        placeholder: names.includes('Trước') && names.includes('Sau'),
        wide: document.documentElement.scrollWidth - innerWidth,
        empty: (document.querySelector('[data-testid="lesson-step"]')?.textContent ?? '').trim().length === 0
          && !document.querySelector('[data-testid="lesson-step"] img'),
      };
    });
    if (found.broken.length) problems.push(`${where}: hình không hiện ${found.broken.join(' ')}`);
    if (found.missing) problems.push(`${where}: ${found.missing} ô "Hình chưa hiện được"`);
    if (found.none && !WAITING.some((id) => page.url().includes(id))) problems.push(`${where}: ${found.none} ô chưa có hình trong gói`);
    if (found.placeholder) problems.push(`${where}: thẻ giữ chỗ`);
    if (found.wide > 0) problems.push(`${where}: cuộn ngang ${found.wide}px`);
    if (found.empty) problems.push(`${where}: bước trống`);
  }

  const press = async () => {
    await expect(next(page)).not.toHaveAttribute('aria-disabled', 'true', { timeout: 15_000 });
    await next(page).click();
  };

  /** Mọi trang của Học hoặc Đọc; trả số trang đã xem. */
  async function learn(): Promise<number> {
    const bar = page.getByTestId('lesson-page');
    if (!(await bar.count())) return 1;
    const [, of] = await pageNumber(page);
    for (let i = 1; i <= of; i++) {
      await expect.poll(async () => (await pageNumber(page))[0], { timeout: 10_000 }).toBe(i);
      await look(`trang ${i}/${of}`);
      if (i === of) break;
      const scene = page.locator('[data-page="scene"]');
      if (await scene.count()) {
        await scene.locator('[data-option]').first().click();
        await page.getByRole('slider').press('End');
        await look(`cảnh, trang ${i}`);
      }
      await page.waitForTimeout(420); // khoá chống bấm đúp
      await press();
    }
    return of;
  }

  async function experiment(s: Sample): Promise<number> {
    const e = s.lesson.experiment as any;
    let stages = 0;
    const at = async (name: string) => { await look(name); stages++; };
    const on = async () => { await page.waitForTimeout(420); await press(); };
    await at('chuẩn bị');
    await page.getByTestId('experiment-adult').click();
    await on();
    await at('dự đoán');
    await page.locator('[data-option]').first().click();
    await on();
    for (const [i] of e.steps.entries()) {
      await expect(page.getByTestId(`experiment-step-${i + 1}`)).toBeVisible();
      await at(`làm ${i + 1}`);
      await on();
    }
    await at('quan sát');
    await page.locator('[data-option]').first().click();
    await expect(page.getByTestId('experiment-explain')).toBeVisible();
    await at('giải thích');
    return stages;
  }

  for (const [n, sample] of picked.entries()) {
    if (!context || used >= RECYCLE || sample.age !== age) await fresh(sample.age);
    used++;
    const steps = engine(sample).content.steps.map((x) => ('index' in x ? `${x.name}:${x.index}` : x.name));
    for (const step of steps) {
      problems = [];
      let pages = 1;
      try {
        await page.goto(`/lesson/?id=${sample.id}&step=${step}`);
        await expect(page.getByTestId('lesson-step')).toHaveAttribute('data-step', step, { timeout: 15_000 });
        const name = step.split(':')[0]!;
        if (name === 'warmup' || name === 'quiz') {
          await expect(page.getByTestId('question')).toHaveAttribute('data-key', (sample.lesson as any)[name][Number(step.split(':')[1])].key);
          await look(step);
        } else if (name === 'learn') {
          await look(step);
          pages = await learn();
        } else if (name === 'experiment') {
          pages = await experiment(sample);
        } else if (name === 'open_response') {
          await look(step);
          await page.waitForTimeout(420);
          await press();
          await expect(page.getByTestId('open-sample')).toBeVisible();
          await look('câu trả lời mẫu');
          pages = 2;
        } else {
          if (name === 'play') await expect(page.getByTestId('play')).toBeVisible();
          if (name === 'recap') await expect(page.getByTestId('recap')).toBeVisible();
          await look(step);
        }
      } catch (error) {
        problems.push(`đỏ: ${(error as Error).message.split('\n').slice(0, 6).join(' ').replace(/\x1b\[[0-9;]*m/g, '')}`);
      }
      rows.push({ lesson: sample.id, age: sample.age, step, pages, problems: [...new Set(problems)] });
    }
    if ((n + 1) % 20 === 0 || n + 1 === picked.length) {
      const bad = rows.filter((r) => r.problems.length).length;
      console.log(`${n + 1}/${picked.length} bài, ${rows.length} bước, ${bad} bước có lỗi, ${Math.round((Date.now() - began) / 1000)} s`);
      mkdirSync(OUT, { recursive: true });
      const q = (v: unknown) => `"${String(v).replace(/"/g, '""')}"`;
      writeFileSync(`${OUT}/sweep.csv`, ['lesson,age,step,pages,ok,problems', ...rows.map((r) => [r.lesson, r.age, r.step, r.pages, r.problems.length ? 0 : 1, q(r.problems.join(' | '))].join(','))].join('\n') + '\n');
    }
  }
  await context?.close();

  const bad = rows.filter((r) => r.problems.length);
  const byAge = Object.fromEntries(Object.keys(AGES).map((a) => [a, new Set(rows.filter((r) => r.age === a).map((r) => r.lesson)).size]));
  const byStep: Record<string, [number, number]> = {};
  for (const r of rows) {
    const k = r.step.split(':')[0]!;
    byStep[k] ??= [0, 0];
    byStep[k][0]++;
    byStep[k][1] += r.pages;
  }
  const summary = { seconds: Math.round((Date.now() - began) / 1000), lessons: byAge, rows: rows.length, screens: rows.reduce((n, r) => n + r.pages, 0), byStep, files: seenFiles, failedRows: bad.length };
  console.log(JSON.stringify(summary));
  writeFileSync(`${OUT}/summary.json`, JSON.stringify(summary, null, 2));
  console.log(bad.slice(0, 80).map((r) => `${r.age} ${r.lesson} ${r.step}: ${r.problems.join(' | ')}`).join('\n') || 'không bước nào lỗi');
  if (!process.env.SK_SWEEP_ONLY) expect(byAge).toEqual(AGES);
  expect(bad).toEqual([]);
});
