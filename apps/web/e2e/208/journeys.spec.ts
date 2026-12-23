// SK-208 mục 4 (bàn phím), mục 7 (riêng tư) và giảm chuyển động của mục 5: trọn luồng từ /welcome
// tới Thẻ trên bản xuất. Ba lượt chỉ dùng bàn phím (không bấm chuột, không &step=), ghi mọi yêu cầu
// mạng và mọi thứ lưu trên máy. Kết quả: test-results/208-b/journey-*.json.
import { expect, test, type BrowserContext, type Page } from '@playwright/test';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { lessons, watch } from '../204/helpers.ts';
import { Child } from './drive.ts';

const OUT = 'test-results/208-b';
const NAME = 'Zyxquang';
const index = JSON.parse(readFileSync('.content/v1/index.json', 'utf8'));
function place(prefix: string) {
  for (const g of index.groups) {
    for (const t of g.topics) {
      const i = t.lessons.findIndex((l: { id: string }) => l.id.startsWith(prefix));
      if (i >= 0) return { topic: t.key as string, number: i + 1, sample: lessons.find((s) => s.id === t.lessons[i].id)! };
    }
  }
  throw new Error(prefix);
}
const runs = [
  { age: 'explorer', grade: 1, ...place('f8d6eae8') },
  { age: 'discoverer', grade: 3, ...place('ab69269f') },
  { age: 'scientist', grade: 5, ...place('fdf2deba') },
];

interface Seen { method: string; url: string; status?: number; type: string; headers: Record<string, string>; body: string | null }

/** Every request of the context, with its headers and body, and every Set-Cookie answered. */
function record(context: BrowserContext) {
  const requests: Promise<Seen>[] = [];
  const setCookie: string[] = [];
  const sockets: string[] = [];
  context.on('request', (r) => {
    requests.push((async () => ({
      method: r.method(), url: r.url(), type: r.resourceType(), headers: await r.allHeaders().catch(() => r.headers()),
      body: r.postData(), status: (await r.response().catch(() => null))?.status(),
    }))());
  });
  context.on('response', async (r) => {
    const h = await r.allHeaders().catch(() => ({} as Record<string, string>));
    if (h['set-cookie']) setCookie.push(`${r.url()} ${h['set-cookie']}`);
  });
  context.on('page', (p) => p.on('websocket', (w) => sockets.push(w.url())));
  return { requests, setCookie, sockets };
}

/** Everything a page of this origin keeps in the browser. */
const stored = (page: Page) => page.evaluate(async () => {
  const out: Record<string, unknown> = {
    localStorage: { ...localStorage }, sessionStorage: { ...sessionStorage }, cookie: document.cookie,
    cacheStorage: 'caches' in window ? await caches.keys() : [],
    serviceWorkers: (await navigator.serviceWorker?.getRegistrations())?.length ?? 0,
    historyState: JSON.stringify(history.state)?.slice(0, 200),
    persisted: await navigator.storage?.persisted?.(),
  };
  const idb: Record<string, unknown> = {};
  for (const { name } of await indexedDB.databases()) {
    const db = await new Promise<IDBDatabase>((r) => { const o = indexedDB.open(name!); o.onsuccess = () => r(o.result); });
    for (const store of db.objectStoreNames) {
      const get = <T>(q: IDBRequest<T>) => new Promise<T>((r) => { q.onsuccess = () => r(q.result); });
      const s = db.transaction(store).objectStore(store);
      const [keys, values] = await Promise.all([get(s.getAllKeys()), get(s.getAll())]);
      idb[`${name}/${store}`] = { count: keys.length, keys, sample: values[0] };
    }
    db.close();
  }
  out.indexedDB = idb;
  return out;
});

test.use({ locale: 'vi-VN', viewport: { width: 1280, height: 720 } });

for (const { age, grade, topic, number, sample } of runs) {
  test(`chỉ bàn phím, ${age}: /welcome → ${sample.id.slice(0, 8)} → Thưởng → Thẻ; ghi mạng`, async ({ page, context }) => {
    test.setTimeout(600_000);
    mkdirSync(`${OUT}/${age}`, { recursive: true });
    const problems = watch(page);
    const net = record(context);
    const child = new Child(page, 'keys', `${OUT}/${age}`);
    const report: Record<string, unknown> = { age, lesson: sample.id };
    let failure = '';
    try {
      await child.welcome(NAME, grade);
      await child.openLesson(topic, number);
      report.steps = await child.walk(sample);

      // Thưởng → Thẻ
      await expect(page.getByTestId('reward')).toBeVisible();
      await child.press('[data-testid="reward-cards"]');
      await expect(page).toHaveURL(/\/cards\//);
      const card = page.getByTestId('card-earned').first();
      await expect(card).toBeVisible();
      await child.landed('thưởng → bộ thẻ');
      await child.press(card);
      const dialog = page.getByTestId('card-detail');
      await expect(dialog).toBeVisible();
      await child.landed('mở thẻ');
      const outside: string[] = [];
      for (let i = 0; i < 8; i++) {
        await page.keyboard.press(i < 5 ? 'Tab' : 'Shift+Tab');
        const where = await page.evaluate(() => (document.querySelector('[data-testid="card-detail"]')?.contains(document.activeElement) ? '' : document.activeElement?.tagName ?? 'null'));
        if (where) outside.push(where);
        else await child.check();
      }
      report.dialogFocusLeft = outside;
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
      report.focusBackOnCard = await card.evaluate((e) => e === document.activeElement);

      // Các màn còn lại, cũng bằng bàn phím.
      for (const href of ['/badges/', '/words/']) {
        await child.press(`a[href="${href}"]`);
        await expect(page).toHaveURL(new RegExp(href));
        await child.landed(`tab ${href}`);
      }
      await child.press('a[href="/home/"]');
      await expect(page).toHaveURL(/\/home\//);
      await child.press('a[href="/settings/"]');
      await expect(page).toHaveURL(/\/settings\//);
      await child.landed('home → cài đặt');
      await child.press('a[href="/credits/"]');
      await expect(page.locator('li').first()).toBeVisible({ timeout: 60_000 });
      await child.landed('cài đặt → nguồn hình');
    } catch (error) {
      failure = (error as Error).message.replace(/\x1b\[[0-9;]*m/g, '').slice(0, 900);
      await page.screenshot({ path: `${OUT}/${age}/failed.png` });
    }

    const requests = await Promise.all(net.requests);
    const hosts: Record<string, number> = {};
    for (const r of requests) {
      const u = new URL(r.url);
      hosts[u.protocol.startsWith('http') ? u.host : u.protocol] = (hosts[u.protocol.startsWith('http') ? u.host : u.protocol] ?? 0) + 1;
    }
    const needles = [NAME, NAME.toLowerCase(), Buffer.from(NAME).toString('base64').replace(/=+$/, '')];
    const named = requests.filter((r) => needles.some((n) => `${r.url}\n${JSON.stringify(r.headers)}\n${r.body ?? ''}`.includes(n)));
    const kept = await stored(page);
    Object.assign(report, {
      failure,
      keyboard: {
        focusStopsChecked: child.stops, tabs: child.presses, longestTabRun: child.longest,
        unseen: [...child.unseen.values()], keptFocus: child.kept, droppedToBody: child.dropped,
      },
      network: {
        requests: requests.length, hosts, methods: [...new Set(requests.map((r) => r.method))],
        types: requests.reduce((a, r) => ({ ...a, [r.type]: ((a as any)[r.type] ?? 0) + 1 }), {}),
        withBody: requests.filter((r) => r.body).length,
        withCookieHeader: requests.filter((r) => r.headers.cookie).length, setCookie: net.setCookie,
        cookies: await context.cookies(), websockets: net.sockets, withName: named.map((r) => r.url),
        withQuery: [...new Set(requests.map((r) => new URL(r.url)).filter((u) => u.search).map((u) => `${u.host}${u.pathname.replace(/[0-9a-f-]{36,}/, '<id>')}?${[...u.searchParams.keys()]}`))],
        statuses: requests.reduce((a, r) => ({ ...a, [r.status ?? 'none']: ((a as any)[r.status ?? 'none'] ?? 0) + 1 }), {}),
        referers: [...new Set(requests.map((r) => r.headers.referer).filter(Boolean).map((x) => new URL(x!).origin))],
      },
      stored: kept, console: problems,
    });
    writeFileSync(`${OUT}/journey-${age}.json`, JSON.stringify(report, null, 1));
    console.log(JSON.stringify({ ...report, stored: undefined }, null, 1));

    expect(failure).toBe('');
    expect(Object.keys(hosts).filter((h) => !/^localhost:\d+$|^(data|blob):$/.test(h))).toEqual([]);
    expect(named).toEqual([]);
    expect(net.setCookie).toEqual([]);
    expect(problems).toEqual([]);
    expect.soft([...child.unseen.values()], 'focus không thấy được').toEqual([]);
    expect.soft(child.dropped, 'focus rơi về body').toEqual([]);
  });
}

test.describe('giảm chuyển động', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });
  for (const [label, run] of [['discoverer có cảnh', runs[1]!], ['scientist có thí nghiệm', runs[2]!]] as const) {
    test(`trọn bài ${label}: không chuyển động, không pháo giấy, cảnh đi từng mốc`, async ({ page }) => {
      test.setTimeout(600_000);
      expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
      const problems = watch(page);
      // Đếm mọi chuyển động CSS / Web Animations dài hơn 1 ms, lấy mẫu mỗi 100 ms.
      await page.addInitScript(() => {
        const found = new Set<string>();
        (window as any).__moved = found;
        setInterval(() => {
          for (const a of document.getAnimations()) {
            const t = a.effect?.getTiming();
            const target = (a.effect as KeyframeEffect | null)?.target as Element | null;
            if (!t || a.playState !== 'running' || Number(t.duration) <= 1) continue;
            const frames = (a.effect as KeyframeEffect).getKeyframes();
            const props = [...new Set(frames.flatMap((f) => Object.keys(f)))].filter((k) => !['offset', 'easing', 'composite', 'computedOffset'].includes(k));
            found.add(`${(a as CSSAnimation).animationName ?? (a as CSSTransition).transitionProperty ?? 'animation'} ${t.duration}ms [${props}] ${String(target?.className).split(' ')[0]}`);
          }
        }, 100);
      });
      const child = new Child(page, 'click', `${OUT}`);
      await child.welcome(NAME, run.grade);
      await child.openLesson(run.topic, run.number);
      const scene = page.getByTestId('scene-play');
      const moved = new Set<string>();
      const collect = async () => (await page.evaluate(() => [...(window as any).__moved] as string[])).forEach((m) => moved.add(m));
      let sceneLabel = '';
      const original = child.learn.bind(child);
      child.learn = async () => {
        if (await page.locator('[data-scene="predict"]').count()) {
          await page.locator('[data-page="scene"] [data-option]').first().click();
          sceneLabel = await scene.innerText();
          const slider = page.getByRole('slider');
          const before = await slider.inputValue();
          await page.waitForTimeout(1500);
          expect(await slider.inputValue(), 'cảnh không tự chạy').toBe(before);
          for (let i = 0; i < 12 && !(await page.locator('[data-scene="done"]').count()); i++) {
            await page.waitForTimeout(450);
            await scene.click();
          }
        }
        await original();
      };
      const steps = await child.walk(run.sample);
      await expect(page.getByTestId('reward')).toBeVisible();
      await page.waitForTimeout(1500);
      await collect();
      await expect(page.getByTestId('confetti')).toHaveCount(0);
      console.log(steps.join(' > '), '| nút cảnh:', JSON.stringify(sceneLabel), '\nchuyển động thấy:', JSON.stringify([...moved], null, 1));
      writeFileSync(`${OUT}/reduced-${run.age}.json`, JSON.stringify({ steps, sceneLabel, moved: [...moved] }, null, 1));
      expect(problems).toEqual([]);
      // Chỉ mờ dần / đổi màu là chấp nhận; dịch chuyển, phóng to, xoay thì đỏ.
      expect([...moved].filter((m) => /\[[^\]]*(transform|translate|scale|rotate|left|top|width|height)/i.test(m))).toEqual([]);
    });
  }
});
