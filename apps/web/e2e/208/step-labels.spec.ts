// The names under the step squares of a lesson's header: never cut inside a word, never on top of
// each other, inside the window; with large text only the step under way keeps its name.
import { expect, test } from '@playwright/test';
import { lessons, setProfile } from '../204/helpers.ts';

const lab = lessons.find((l) => l.age === 'scientist' && l.lesson.experiment)!;
const discoverer = lessons.find((l) => l.age === 'discoverer')!;

for (const language_mode of ['bilingual', 'vi_first'] as const) {
  for (const [name, sample, steps] of [
    ['scientist', lab, ['warmup:0', 'learn', 'play', 'experiment', 'quiz:0']],
    ['discoverer', discoverer, ['warmup:0', 'play', 'quiz:0']],
  ] as const) {
    test(`${name} ${language_mode}`, async ({ page }) => {
      test.setTimeout(180_000);
      await setProfile(page, { language_mode, voice_mode: 'both', age_group: sample.age });
      for (const step of steps) {
        await page.goto(`/lesson/?id=${sample.id}&step=${step}`);
        await expect(page.getByTestId('lesson-step')).toBeVisible();
        for (const scale of [100, 200]) {
          await page.evaluate((s) => { document.documentElement.style.fontSize = `${s}%`; }, scale);
          for (const [width, height] of [[360, 740], [390, 844], [744, 1133], [820, 1180], [1024, 768], [1280, 640]] as const) {
            await page.setViewportSize({ width, height });
            const found = await page.evaluate(() => {
              const strip = document.querySelector('header [role=img]')!;
              const labels = [...strip.querySelectorAll(':scope > span > span:nth-child(2)')].filter((e) => e.getClientRects().length);
              const boxes = labels.map((e) => {
                const text = e.firstChild as Text;
                const range = document.createRange();
                // Every word on one line.
                const cut = [...text.data.matchAll(/\S+/g)].filter((m) => {
                  range.setStart(text, m.index);
                  range.setEnd(text, m.index + m[0].length);
                  return new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size > 1 && !m[0].includes('-');
                }).map((m) => m[0]);
                range.selectNodeContents(e);
                const r = range.getBoundingClientRect();
                return { text: text.data, cut, l: r.left, r: r.right };
              });
              return { boxes, header: Math.round(document.querySelector('header')!.getBoundingClientRect().height) };
            });
            const where = `${step} ${width}x${height} ${scale}%`;
            const { boxes } = found;
            if (step === 'experiment' || step === 'warmup:0') console.log(where, found.header, boxes.map((b) => b.text).join(' | '));
            expect.soft(boxes.flatMap((b) => b.cut), where).toEqual([]);
            for (const [i, b] of boxes.entries()) {
              expect.soft(b.l, `${where} ${b.text}`).toBeGreaterThanOrEqual(0);
              expect.soft(b.r, `${where} ${b.text}`).toBeLessThanOrEqual(width);
              if (i) expect.soft(b.l, `${where} ${b.text} lên ${boxes[i - 1]!.text}`).toBeGreaterThanOrEqual(boxes[i - 1]!.r);
            }
            if (process.env.SHOTS && step === 'experiment') await page.screenshot({ path: `${process.env.SHOTS}/hdr-${language_mode}-${width}-${scale}.png`, clip: { x: 0, y: 0, width, height: 260 } });
          }
        }
      }
    });
  }
}
