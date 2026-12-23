// SK-195: pictures of the scenes between their cues, where a layer half way through a move or a fade
// can show what no cue shows. Only a camera: runs with SK_SHOT_DIR, for a person to look at.
//   SK_SHOT_DIR=<dir> [SK_SHOT_STEP=0.5] [SK_SHOT_FROM=7 SK_SHOT_TO=8] npx playwright test e2e/195/between.spec.ts --grep eclipse
import { expect, test } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { lessons, next } from '../204/helpers.ts';

const dir = process.env.SK_SHOT_DIR;
test.skip(!dir, 'chỉ chụp ảnh (SK_SHOT_DIR)');
const step = Number(process.env.SK_SHOT_STEP ?? 0.5);

const SCENES = { daynight: 'b6bc7d0c', year: '4185216d', eclipse: 'b4b00574', shadow: '58c50fd7', water: 'f2afeece', volcano: '6f34422b' };
for (const [name, id] of Object.entries(SCENES)) {
  test(`${name}: chụp giữa các mốc`, async ({ page }) => {
    test.setTimeout(120_000);
    mkdirSync(dir!, { recursive: true });
    await page.setViewportSize({ width: 1280, height: 800 });
    const lesson = lessons.find((l) => l.id.startsWith(id))!;
    const scene = lesson.lesson.learn.find((b: { type: string }) => b.type === 'motion_scene');
    await page.goto(`/lesson/?id=${lesson.id}&step=learn`);
    for (let i = 0; i < 8 && !(await page.locator('[data-page="scene"]').count()); i++) await next(page).click();
    await page.locator('[data-option]').first().click();
    const canvas = page.getByTestId('scene-canvas');
    await expect(canvas).toHaveAttribute('data-ready', 'true');
    await page.getByTestId('scene-play').click();
    const slider = page.locator('input[type="range"]');
    const from = Number(process.env.SK_SHOT_FROM ?? scene.axis.min);
    const to = Number(process.env.SK_SHOT_TO ?? scene.axis.max);
    for (let i = 0; from + i * step <= to + 1e-6; i++) {
      const t = Math.round((from + i * step) * 100) / 100;
      await slider.evaluate((input: HTMLInputElement, value) => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, String(value));
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }, t);
      await expect.poll(async () => Math.abs(Number(await slider.inputValue()) - t)).toBeLessThan(0.02);
      await canvas.screenshot({ path: `${dir}/${name}-t${t.toFixed(2).padStart(5, '0')}.png` });
    }
  });
}
