// SK-195: the six new scenes of the built pack. Each opens at its page in Học, takes a guess, runs
// to the last cue with the real narration, then every cue is stepped and shot (SK_SHOT_DIR).
import { expect, test } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { lessons, next, pageNumber, stats, watch } from '../204/helpers.ts';

const SIX = { daynight: 'b6bc7d0c', year: '4185216d', eclipse: 'b4b00574', shadow: '58c50fd7', water: 'f2afeece', volcano: '6f34422b' };
const shots = process.env.SK_SHOT_DIR;
if (shots) mkdirSync(shots, { recursive: true });

for (const [name, id] of Object.entries(SIX)) {
  for (const [size, viewport] of [['1280', { width: 1280, height: 800 }], ['390', { width: 390, height: 844 }]] as const) {
    test(`${name} ${size}: đoán, chạy hết có tiếng, từng mốc`, async ({ page }) => {
      test.setTimeout(150_000);
      await page.setViewportSize(viewport);
      const lesson = lessons.find((l) => l.id.startsWith(id))!;
      const scene = lesson.lesson.learn.find((b: { type: string }) => b.type === 'motion_scene');
      expect(scene, `${name}: gói web chưa có cảnh`).toBeTruthy();
      const problems = watch(page);
      const missing: string[] = [];
      page.on('response', (r) => r.status() >= 400 && missing.push(r.url()));
      const root = page.locator('[data-scene]');
      const wide = size === '1280';
      const right = scene.predict.options.find((o: { correct?: boolean }) => !!o.correct === wide);
      await page.goto(`/lesson/?id=${lesson.id}&step=learn`);
      for (let i = 0; i < 8 && !(await page.locator('[data-page="scene"]').count()); i++) await next(page).click();
      // It stands right after its after_group page.
      const groups = lesson.lesson.learn.find((b: { type: string }) => b.type === 'explore_groups').groups;
      expect((await pageNumber(page))[0]).toBe(groups.findIndex((g: { key: string }) => g.key === scene.after_group) + 2);
      await expect(root).toHaveAttribute('data-scene', 'predict');
      await root.getByRole('button', { name: /^(Listen|Nghe)$/ }).click();
      if (shots) await page.screenshot({ path: `${shots}/${name}-${size}-0.png` });
      await page.locator(`[data-option="${right.key}"]`).click();
      if (wide) {
        await expect(root).toHaveAttribute('data-scene', 'done', { timeout: 100_000 });
        const { times, failed } = await stats(page);
        const heard = [...new Set(times.map((x) => x.id).filter((x) => x.includes('.cue.')))];
        expect(heard).toEqual(scene.cues.map((c: { key: string }) => `learn.scene.${scene.key}.cue.${c.key}`));
        expect(failed).toEqual([]);
        for (let i = 1; i < scene.cues.length; i++) await page.getByRole('button', { name: /^(Previous moment|Mốc trước)$/ }).click();
      } else await page.getByTestId('scene-play').click();
      for (let i = 0; i < scene.cues.length; i++) {
        if (i) await page.getByRole('button', { name: /^(Next moment|Mốc sau)$/ }).click();
        await page.waitForTimeout(500);
        await expect(page.getByTestId('scene-subtitle').or(page.getByTestId('scene-explanation')).first()).toBeVisible();
        if (shots) await page.screenshot({ path: `${shots}/${name}-${size}-${i + 1}.png` });
      }
      await expect(root).toHaveAttribute('data-scene', 'done');
      await expect(page.getByTestId('scene-explanation')).toContainText(scene.predict[wide ? 'explanation_correct' : 'explanation_wrong'].en);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      expect(missing).toEqual([]);
      expect(problems).toEqual([]);
    });
  }
}
