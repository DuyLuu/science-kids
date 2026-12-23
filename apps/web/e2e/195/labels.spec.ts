// SK-195: the names printed in a scene stay inside its picture and clear of one another, on every
// size and in every language mode. All scenes of the pack.
import { expect, test } from '@playwright/test';
import { lessons, next, setProfile } from '../204/helpers.ts';

const scenes = lessons.flatMap((l) => {
  const scene = l.lesson.learn.find((b: { type: string }) => b.type === 'motion_scene');
  return scene ? [{ id: l.id as string, key: l.id.slice(0, 8), cues: scene.cues.length as number }] : [];
});
const sizes = [[390, 844], [360, 740], [320, 568], [844, 390], [740, 360], [820, 1180], [1280, 640]] as const;

for (const language_mode of ['bilingual', 'vi_first', 'en_first']) {
  test(`nhãn trong cảnh nằm trọn trong hình, không đè nhau: ${language_mode}`, async ({ page }) => {
    test.setTimeout(400_000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await setProfile(page, { language_mode, voice_mode: 'both', age_group: 'discoverer' });
    const bad: string[] = [];
    for (const { id, key, cues } of scenes) {
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(`/lesson/?id=${id}&step=learn`);
      for (let i = 0; i < 8 && !(await page.locator('[data-page="scene"]').count()); i++) await next(page).click();
      await page.locator('[data-option]').first().click();
      await expect(page.getByTestId('scene-canvas')).toHaveAttribute('data-ready', 'true');
      for (let cue = 0; cue < cues; cue++) {
        if (cue) await page.getByRole('button', { name: /^(Next moment|Mốc sau)$/ }).click();
        await page.waitForTimeout(80);
        for (const [width, height] of sizes) {
          await page.setViewportSize({ width, height });
          // The new size reaches the page with a frame, and the names are moved in the next one.
          await page.evaluate(() => new Promise((r) => { let n = 3; const tick = () => (n-- ? requestAnimationFrame(tick) : r(null)); tick(); }));
          const found = await page.getByTestId('scene-canvas').evaluate((svg) => {
            // The paper starts 6 of 360 inside the frame.
            const drawn = svg.getBoundingClientRect();
            const inset = (drawn.width / 360) * 6;
            const frame = { left: drawn.left + inset, right: drawn.right - inset, top: drawn.top + inset, bottom: drawn.bottom - inset };
            const shown = (e: Element) => {
              for (let at: Element | null = e; at && at !== svg; at = at.parentElement) if (Number(getComputedStyle(at).opacity) < 0.05) return false;
              return true;
            };
            const names = [...svg.querySelectorAll('text')].filter(shown).map((e) => ({ text: e.textContent!, box: e.getBoundingClientRect(), group: e.parentElement }));
            const out = names.flatMap(({ text, box }) => {
              const by = Math.max(frame.left - box.left, box.right - frame.right, frame.top - box.top, box.bottom - frame.bottom);
              return by > 1 ? [`"${text}" tràn ${Math.round(by)} px`] : [];
            });
            for (const a of names) for (const b of names) {
              if (a.group === b.group || a.text >= b.text) continue;
              const x = Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left);
              const y = Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top);
              if (x > 1 && y > 2) out.push(`"${a.text}" đè "${b.text}" ${Math.round(x)}x${Math.round(y)}`);
            }
            return out;
          });
          for (const line of found) bad.push(`${key} mốc ${cue + 1} ${width}x${height}: ${line}`);
        }
        await page.setViewportSize({ width: 1280, height: 800 });
      }
    }
    expect([...new Set(bad)], bad.join('\n')).toEqual([]);
  });
}
