// SK-209: the release export behind its real headers (scripts/release/serve.mjs). Every page, a
// reload of each, and moving inside the app: nothing may be refused by the Content-Security-Policy.
// The last test proves the listener sees a refusal. Whole lessons: e2e/208/full-lesson.spec.ts.
import { expect, test, type Page } from '@playwright/test';
import { createProfile } from '../203/support.ts';

test.use({ locale: 'vi-VN' });
// Only behind serve.mjs: the dev server of the other tests sends none of these headers.
test.skip(!process.env.SK_RELEASE, 'cần bản release sau scripts/release/serve.mjs (SK_RELEASE=1)');

async function violations(page: Page) {
  const seen: string[] = [];
  await page.exposeFunction('__cspSeen', (what: string) => seen.push(what));
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (e) => {
      (window as unknown as { __cspSeen(w: string): void }).__cspSeen(`${e.effectiveDirective} ${e.blockedURI} @ ${location.pathname}`);
    });
  });
  page.on('console', (m) => m.type() === 'error' && /Content Security Policy/i.test(m.text()) && seen.push(m.text().slice(0, 200)));
  page.on('pageerror', (e) => seen.push(e.message));
  return seen;
}

test('headers of the release', async ({ request }) => {
  const response = await request.get('/');
  const headers = response.headers();
  expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(headers['referrer-policy']).toBe('no-referrer');
  expect(headers['x-frame-options']).toBe('DENY');
  expect(headers['x-robots-tag']).toContain('noindex');
  expect(await response.text()).toMatch(/<meta http-equiv="Content-Security-Policy" content="default-src 'none'/);
});

test('the not-found page carries the policy and the headers, and there is no /dev', async ({ request }) => {
  for (const path of ['/khong-co-trang-nay/', '/a/b/c.html', '/dev/ui/']) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(404);
    expect(response.headers()['content-security-policy'], path).toContain("frame-ancestors 'none'");
    expect(response.headers()['x-robots-tag'], path).toContain('noindex');
    expect(await response.text(), path).toMatch(/<meta http-equiv="Content-Security-Policy" content="default-src 'none'/);
  }
});

test('every page without a refusal', async ({ page }) => {
  const seen = await violations(page);
  await createProfile(page, { grade: 3 });
  for (const path of ['/', '/welcome/', '/home/', '/words/', '/cards/', '/badges/', '/settings/', '/credits/', '/topic/?key=khong-co', '/khong-co-trang-nay/']) {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    expect(seen, path).toEqual([]);
  }
});

test('control: an injected script and a foreign address are refused and reported', async ({ page }) => {
  const seen = await violations(page);
  await page.goto('/welcome/');
  await page.waitForLoadState('networkidle');
  expect(seen).toEqual([]);
  const ran = await page.evaluate(async () => {
    const script = document.createElement('script');
    script.textContent = 'window.__injected = true';
    document.body.append(script);
    await fetch('http://127.0.0.1:9/').catch(() => {});
    return Boolean((window as unknown as { __injected?: boolean }).__injected);
  });
  expect(ran).toBe(false);
  await expect.poll(() => seen.join('\n')).toMatch(/script-src/);
  await expect.poll(() => seen.join('\n')).toMatch(/connect-src/);
});
