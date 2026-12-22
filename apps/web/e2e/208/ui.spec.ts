// SK-208 (tester, đợt 0): /dev/ui bằng bàn phím và con trỏ, so với web-layout-spec 3.
import { expect, test } from '@playwright/test';

const shots = process.env.SK_SHOTS ?? 'test-results';
test.use({ locale: 'vi-VN', viewport: { width: 1280, height: 800 } });

test('Tab: mọi mảnh bấm được là nút thật, có tên, có vòng focus theo token', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto('/dev/ui/');
  await page.waitForLoadState('networkidle');
  // đếm trong DOM thường: nút của Next dev tools nằm trong shadow DOM
  const total = await page.evaluate(() => document.querySelectorAll('button:enabled, a[href], input, [tabindex="0"]').length);
  const seen: { tag: string; name: string; shadow: string; outline: string; checked: string | null; radius: string; box: number }[] = [];
  const shot = new Set<string>();
  for (let i = 0; i < total; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(200);
    if (await page.evaluate(() => !document.activeElement || document.activeElement === document.body || document.activeElement.tagName === 'NEXTJS-PORTAL')) break;
    const info = await page.evaluate(() => {
      const e = document.activeElement as HTMLElement;
      const cs = getComputedStyle(e);
      return {
        tag: e.tagName, name: (e.getAttribute('aria-label') ?? e.textContent ?? '').trim(), shadow: cs.boxShadow,
        outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`,
        checked: e.getAttribute('aria-checked') ?? e.getAttribute('aria-pressed'), radius: cs.borderRadius,
        box: e.getBoundingClientRect().height, cls: e.className,
      };
    });
    seen.push(info);
    const kind = String((info as { cls: string }).cls).split(' ').filter((c) => !c.includes('sk-type')).join('.') + info.checked;
    if (!shot.has(kind) && shot.size < 14) {
      shot.add(kind);
      const box = (await page.locator(':focus').boundingBox())!;
      await page.screenshot({
        path: `${shots}/focus-${String(shot.size).padStart(2, '0')}.png`,
        clip: { x: Math.max(0, box.x - 24), y: Math.max(0, box.y - 24), width: box.width + 48, height: box.height + 48 },
      });
    }
  }
  console.log(`${seen.length}/${total} mảnh focus được`);
  expect(seen.length).toBe(total);
  for (const s of seen) {
    expect(s.tag, s.name).toBe('BUTTON');
    expect(s.name, 'nút không tên').not.toBe('');
    // hai lớp giấy 3px + chàm sẫm 7px
    expect(s.shadow, s.name).toMatch(/0px 0px 0px 3px/);
    expect(s.shadow, s.name).toMatch(/0px 0px 0px 7px/);
    expect(s.outline, s.name).toContain('solid 3px');
    if (s.checked === 'true') expect(s.shadow, `${s.name} đang chọn`).toMatch(/12px 13px/);
  }
});

test('rê chuột: nhấc 2 và đổi bóng; mảnh tắt không đổi', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/dev/ui/');
  await page.waitForLoadState('networkidle');
  const age = page.getByTestId('age-discoverer');
  const styles = (l: import('@playwright/test').Locator) =>
    l.evaluate((e) => ({ t: getComputedStyle(e).translate, s: getComputedStyle(e.querySelector('[class*="disc"], [class*="secondSlip"]') ?? e).boxShadow }));
  const targets = {
    primary: age.getByTestId('primary'),
    secondary: age.getByRole('button', { name: 'Gợi ý' }),
    icon: age.getByRole('button', { name: 'Quay lại' }),
    second: age.getByRole('button', { name: 'Nghe tiếng Việt' }),
    choiceIdle: age.getByRole('radio', { name: 'Con cá' }),
    choiceSelected: age.getByRole('radio', { name: 'Con ốc sên' }),
  };
  for (const [name, target] of Object.entries(targets)) {
    await target.scrollIntoViewIfNeeded();
    await page.mouse.move(0, 0);
    await page.waitForTimeout(250);
    const before = await styles(target);
    await target.hover();
    await page.waitForTimeout(250);
    const after = await styles(target);
    console.log(name, JSON.stringify(before.t), '->', JSON.stringify(after.t), '| bóng đổi:', before.s !== after.s);
    expect(after.t, name).toBe('0px -2px');
    expect(after.s === before.s, `${name}: bóng`).toBe(name === 'choiceSelected');
    const box = (await target.boundingBox())!;
    await page.screenshot({ path: `${shots}/hover-${name}.png`, clip: { x: box.x - 20, y: box.y - 20, width: box.width + 40, height: box.height + 44 } });
  }
  const off = age.getByRole('button', { name: 'Tắt' });
  await off.scrollIntoViewIfNeeded();
  const before = await styles(off);
  await off.hover({ force: true });
  await page.waitForTimeout(250);
  expect(await styles(off)).toEqual(before);
});

test('axe trên /dev/ui: không lỗi nghiêm trọng', async ({ page }) => {
  await page.goto('/dev/ui/');
  await page.waitForLoadState('networkidle');
  await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
  const found = await page.evaluate(async () => {
    const r = await (window as unknown as { axe: { run(): Promise<{ violations: { id: string; impact: string; nodes: { html: string }[] }[] }> } }).axe.run();
    return r.violations.map((v) => `${v.impact} ${v.id} ×${v.nodes.length} ${v.nodes[0]!.html.slice(0, 120)}`);
  });
  console.log(found.join('\n') || 'axe: không lỗi');
  // label-content-name-mismatch (nút "VI") ghi là góp ý ở SK-200, không tính là đỏ ở đây.
  expect(found.filter((f) => /^(serious|critical)/.test(f) && !f.includes('label-content-name-mismatch'))).toEqual([]);
});
