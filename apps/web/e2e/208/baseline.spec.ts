// SK-208 (số nền cho SK-209): lần tải đầu của /home và một bài (bộ nhớ đệm trống), dữ liệu cả bài,
// thời gian tới lúc bấm được trên máy này. Bản xuất KHÔNG debug. `npm run preview` không nén, nên
// "nguyên" là số byte đi qua dây; "gzip" là ước lượng khi hosting có nén (HTML, JS, CSS, JSON, SVG).
import { expect, test, type CDPSession, type Page } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { lessons } from '../204/helpers.ts';
import { Child } from './drive.ts';

const OUT = 'test-results/208-b';
const LESSONS = { explorer: ['f8d6eae8', 1], discoverer: ['ab69269f', 3], scientist: ['fdf2deba', 5] } as const;
const NETS = { 'không bóp': null, '10 Mbps / 40 ms': [10_000_000, 40], '1,6 Mbps / 150 ms': [1_600_000, 150] } as const;

function kindOf(url: string) {
  const u = new URL(url);
  const content = u.port === '4100';
  const ext = u.pathname.split('.').pop()!;
  if (ext === 'js') return 'JS';
  if (ext === 'css') return 'CSS';
  if (['woff2', 'ttf'].includes(ext)) return 'font';
  if (content && ext === 'json') return 'nội dung JSON';
  if (['webp', 'png', 'svg', 'jpg', 'ico'].includes(ext)) return content ? 'hình nội dung' : 'hình của app';
  if (['ogg', 'caf', 'm4a'].includes(ext)) return 'tiếng';
  return 'HTML và dữ liệu trang';
}

/** Bytes by kind from now on: over the wire, and what gzip would leave of the text files. */
async function meter(page: Page) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Network.enable');
  const open = new Map<string, string>();
  const sizes = new Map<string, { files: number; raw: number; gzip: number }>();
  const inflight = new Set<string>();
  const work: Promise<void>[] = [];
  cdp.on('Network.requestWillBeSent', (e) => { if (e.request.url.startsWith('http')) { open.set(e.requestId, e.request.url); inflight.add(e.requestId); } });
  cdp.on('Network.loadingFailed', (e) => inflight.delete(e.requestId));
  cdp.on('Network.loadingFinished', (e) => {
    inflight.delete(e.requestId);
    const url = open.get(e.requestId);
    if (!url) return;
    const kind = kindOf(url);
    const row = sizes.get(kind) ?? sizes.set(kind, { files: 0, raw: 0, gzip: 0 }).get(kind)!;
    row.files++;
    row.raw += e.encodedDataLength;
    work.push((async () => {
      if (!/\.(js|css|json|svg|html|txt)(\?|$)|\/(\?[^/]*)?$/.test(url)) { row.gzip += e.encodedDataLength; return; }
      const b = await cdp.send('Network.getResponseBody', { requestId: e.requestId }).catch(() => null);
      row.gzip += b ? gzipSync(Buffer.from(b.body, b.base64Encoded ? 'base64' : 'utf8')).length : e.encodedDataLength;
    })());
  });
  return {
    cdp,
    async idle() {
      let quiet = 0;
      for (let i = 0; i < 600 && quiet < 20; i++) {
        await page.waitForTimeout(100);
        quiet = inflight.size ? 0 : quiet + 1;
      }
    },
    async table() {
      await Promise.all(work);
      const rows = Object.fromEntries([...sizes].sort().map(([k, v]) => [k, { tệp: v.files, 'KB nguyên': Math.round(v.raw / 102.4) / 10, 'KB gzip': Math.round(v.gzip / 102.4) / 10 }]));
      const sum = (f: (v: { files: number; raw: number; gzip: number }) => number) => [...sizes.values()].reduce((n, v) => n + f(v), 0);
      return { ...rows, TỔNG: { tệp: sum((v) => v.files), 'KB nguyên': Math.round(sum((v) => v.raw) / 1024), 'KB gzip': Math.round(sum((v) => v.gzip) / 1024) } };
    },
    reset() { sizes.clear(); work.length = 0; },
  };
}

async function cold(cdp: CDPSession, net: readonly [number, number] | null) {
  await cdp.send('Network.clearBrowserCache');
  await cdp.send('Network.emulateNetworkConditions', net
    ? { offline: false, latency: net[1], downloadThroughput: net[0] / 8, uploadThroughput: net[0] / 8 }
    : { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
}

test.use({ locale: 'vi-VN', viewport: { width: 390, height: 844 } });

test('lần tải đầu: welcome, home, ba bài', async ({ page }) => {
  test.setTimeout(900_000);
  // Lúc thứ bấm được đầu tiên của trang hiện ra, tính từ lúc điều hướng.
  await page.addInitScript(() => {
    const ready = '[data-topic], [data-testid="lesson-start"] button, [data-testid="lesson-next"], [role="radio"]';
    const seen = () => {
      if (!document.querySelector(ready)) return;
      (window as any).__ready = performance.now();
      observer.disconnect();
    };
    const observer = new MutationObserver(seen);
    observer.observe(document, { subtree: true, childList: true });
  });
  const m = await meter(page);
  const out: Record<string, unknown> = {};
  const load = async (name: string, path: string) => {
    for (const [label, net] of Object.entries(NETS)) {
      const times: number[] = [];
      for (let i = 0; i < (net ? 3 : 5); i++) {
        await page.goto('about:blank');
        await cold(m.cdp, net);
        m.reset();
        await page.goto(path);
        await page.waitForFunction(() => (window as any).__ready, undefined, { timeout: 90_000 });
        times.push(Math.round(await page.evaluate(() => (window as any).__ready)));
        if (i === 0 && !net) {
          const atReady = await m.table();
          await m.idle();
          out[`${name}: tới lúc bấm được`] = atReady;
          out[`${name}: tới lúc mạng yên`] = await m.table();
        }
      }
      times.sort((a, b) => a - b);
      out[`${name}: ms bấm được, ${label}`] = { giữa: times[Math.floor(times.length / 2)], các_lượt: times };
    }
    await cold(m.cdp, null);
  };
  await load('welcome (lần đầu, chưa hồ sơ)', '/welcome/');
  const child = new Child(page, 'click', OUT);
  await child.welcome('Minh', 3);
  await load('home', '/home/');
  for (const [age, [prefix]] of Object.entries(LESSONS)) {
    await load(`bài ${age} ${prefix}`, `/lesson/?id=${lessons.find((l) => l.id.startsWith(prefix))!.id}`);
  }
  mkdirSync(OUT, { recursive: true });
  writeFileSync(`${OUT}/baseline-load.json`, JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1));
});

for (const [age, [prefix, grade]] of Object.entries(LESSONS)) {
  test(`cả bài ${age}: dữ liệu từ lúc mở hành trình tới Thưởng`, async ({ page }) => {
    test.setTimeout(600_000);
    const sample = lessons.find((l) => l.id.startsWith(prefix))!;
    const child = new Child(page, 'click', OUT);
    await child.welcome('Minh', grade);
    const m = await meter(page);
    await cold(m.cdp, null);
    await page.goto(`/lesson/?id=${sample.id}`);
    await page.getByTestId('lesson-start').getByRole('button', { name: /Bắt đầu bài|Start the lesson/ }).click();
    await child.walk(sample);
    await expect(page.getByTestId('reward')).toBeVisible();
    await m.idle();
    const table = await m.table();
    writeFileSync(`${OUT}/baseline-lesson-${age}.json`, JSON.stringify(table, null, 1));
    console.log(age, JSON.stringify(table));
  });
}
