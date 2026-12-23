// SK-197 (tester): in the eclipse, "Day sky" keeps off the Sun and "Night" off the Moon, on a
// phone held upright (13 u) and on its side (17 u), every 0.1 of t. Discs from the pictures'
// sources: the Sun r 25 at (104, 250), the night Moon r 27 at (272, 250).
import { expect, test } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { lessons, next, setProfile } from '../204/helpers.ts';

const shots = process.env.SK_SHOT_DIR;
const eclipse = lessons.find((l) => l.id.startsWith('b4b00574'))!;
const sizes = [[844, 390], [740, 360], [390, 844]] as const;

for (const language_mode of ['bilingual', 'vi_first', 'en_first']) {
  test(`nhật thực: nhãn cách Mặt Trời và đĩa trăng: ${language_mode}`, async ({ page }) => {
    test.setTimeout(240_000);
    if (shots) mkdirSync(shots, { recursive: true });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await setProfile(page, { language_mode, voice_mode: 'both', age_group: 'discoverer' });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`/lesson/?id=${eclipse.id}&step=learn`);
    for (let i = 0; i < 8 && !(await page.locator('[data-page="scene"]').count()); i++) await next(page).click();
    await page.locator('[data-option]').first().click();
    const canvas = page.getByTestId('scene-canvas');
    await expect(canvas).toHaveAttribute('data-ready', 'true');
    const slider = page.locator('input[type="range"]');
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      const least = { sun: Infinity, moon: Infinity };
      const both: number[] = [];
      let font = '';
      for (let step = 0; step <= 90; step++) {
        const t = step / 10;
        await slider.evaluate((input: HTMLInputElement, value) => {
          Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, String(value));
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }, t);
        await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        const seen = await canvas.evaluate((svg: SVGSVGElement) => {
          const toFrame = svg.getScreenCTM()!.inverse();
          const opacity = (key: string) => Number(svg.querySelector(`[data-layer="${key}"]`)?.getAttribute('opacity') ?? 0);
          // The letters' ink, not the line box: a line box reaches under letters with no tail.
          const ctx = document.createElement('canvas').getContext('2d')!;
          const gap = (key: string, cx: number, cy: number, r: number) => Math.min(...[...svg.querySelectorAll<SVGTextElement>(`[data-layer="${key}"] text`)].map((text) => {
            const cs = getComputedStyle(text);
            ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
            const m = ctx.measureText(text.textContent!);
            const at = text.getStartPositionOfChar(0);
            const map = toFrame.multiply(text.getScreenCTM()!);
            const a = new DOMPoint(at.x - m.actualBoundingBoxLeft, at.y - m.actualBoundingBoxAscent).matrixTransform(map);
            const b = new DOMPoint(at.x + m.actualBoundingBoxRight, at.y + m.actualBoundingBoxDescent).matrixTransform(map);
            return Math.hypot(Math.max(a.x - cx, 0, cx - b.x), Math.max(a.y - cy, 0, cy - b.y)) - r;
          }));
          return {
            day: opacity('lab_day'), corona: opacity('sun_total'),
            moonShown: Math.max(opacity('moon_full'), opacity('moon_red')),
            sun: gap('lab_day', 104, 250, 25), moon: gap('lab_night', 272, 250, 27),
            font: getComputedStyle(svg.querySelector('[data-layer="lab_day"] text') ?? svg).fontSize,
          };
        });
        if (seen.day > 0.05) { least.sun = Math.min(least.sun, seen.sun); font = seen.font; }
        if (seen.moonShown > 0.05) least.moon = Math.min(least.moon, seen.moon);
        if (seen.day > 0.05 && seen.corona > 0.05) both.push(t);
        if (shots && language_mode === 'bilingual' && [0, 6, 16, 20, 80, 90].includes(step)) await canvas.screenshot({ path: `${shots}/eclipse-${width}x${height}-t${t}.png` });
      }
      console.log(`SKT197 web ${language_mode} ${width}x${height}: cỡ ${font}; Trời ngày cách Mặt Trời ${least.sun.toFixed(1)} u; Night cách đĩa trăng ${least.moon.toFixed(1)} u; nhãn cùng nhật hoa ở t = ${both.join(' ') || 'không'}`);
      expect.soft(least.sun, `${width}x${height} Trời ngày trên Mặt Trời`).toBeGreaterThan(0);
      expect.soft(least.moon, `${width}x${height} Night trên đĩa trăng`).toBeGreaterThan(0);
    }
  });
}
