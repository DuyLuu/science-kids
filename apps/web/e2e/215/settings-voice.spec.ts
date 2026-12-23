// SK-215: the line under the language in use says what the lesson plays, for each of the nine pairs
// of words and voice; a tap on that row does what the line says. Bản xuất có cờ debug.
import { expect, test, type Page } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { sample, setProfile, stats, step } from '../204/helpers.ts';

test.use({ launchOptions: { args: ['--mute-audio', '--autoplay-policy=document-user-activation-required'] } });

const shots = process.env.SK_SHOT_DIR;
if (shots) mkdirSync(shots, { recursive: true });

const OWN = { en_first: 'en', vi_first: 'vi', bilingual: 'both' } as const;
const ROW = { en_first: 0, vi_first: 1, bilingual: 2 } as const;
const PLAIN = {
  vi: ['Chỉ chữ và giọng tiếng Anh', 'Chữ và giọng tiếng Việt; từ mới vẫn có từ tiếng Anh', 'Tiếng Anh kèm tiếng Việt bên dưới. Đọc tiếng Anh, bấm nút VI để nghe tiếng Việt'],
  en: ['English words and voice only', 'Vietnamese words and voice; new words keep the English word', 'English with Vietnamese under it. English is read aloud, tap VI to hear Vietnamese'],
};
const OTHER: Record<string, Record<'en' | 'vi', string>> = {
  'en_first vi': { vi: 'Chữ tiếng Anh, bé đang nghe tiếng Việt. Chạm để nghe tiếng Anh', en: 'English words, but your child hears Vietnamese. Tap to hear English' },
  'en_first both': { vi: 'Chữ tiếng Anh, bé đang nghe tiếng Anh rồi tiếng Việt. Chạm để chỉ nghe tiếng Anh', en: 'English words. Your child hears English, then Vietnamese. Tap for English only' },
  'vi_first en': { vi: 'Chữ tiếng Việt, bé đang nghe tiếng Anh. Chạm để nghe tiếng Việt', en: 'Vietnamese words, but your child hears English. Tap to hear Vietnamese' },
  'vi_first both': { vi: 'Chữ tiếng Việt, bé đang nghe tiếng Anh rồi tiếng Việt. Chạm để chỉ nghe tiếng Việt', en: 'Vietnamese words. Your child hears English, then Vietnamese. Tap for Vietnamese only' },
  'bilingual en': { vi: 'Chữ hai thứ tiếng, bé chỉ nghe tiếng Anh. Chạm để có thêm nút VI nghe tiếng Việt', en: 'Both languages shown, English voice only. Tap to add a VI button for Vietnamese' },
  'bilingual vi': { vi: 'Chữ hai thứ tiếng, bé chỉ nghe tiếng Việt. Chạm để nghe tiếng Anh, nút VI đọc tiếng Việt', en: 'Both languages shown, Vietnamese voice only. Tap for English, with a VI button for Vietnamese' },
};
const rows = (page: Page) => page.getByRole('radiogroup').first().getByRole('radio');

/** What the first listen button of Học plays, in order, and whether VI stands beside it. */
async function heard(page: Page) {
  const lesson = sample('discoverer');
  await page.goto(`/lesson/?id=${lesson.id}&step=learn`);
  await expect(step(page)).toBeVisible();
  const { audio } = lesson.lesson.learn.find((b: { type: string }) => b.type === 'explore_groups').groups[0].sentence;
  await page.getByRole('button', { name: /^(Listen|Nghe)$/ }).first().click();
  const langs = async () => (await stats(page)).heard.filter((id) => id === audio.en || id === audio.vi).map((id) => (id === audio.en ? 'en' : 'vi'));
  await expect.poll(async () => (await langs()).length, { timeout: 20_000 }).toBeGreaterThan(0);
  // Long enough for the second voice of a joined pair to start.
  await expect.poll(async () => (await stats(page)).times.length > 0 && new Set(await langs()).size > 1, { timeout: 7_000 }).toBe(true).catch(() => {});
  return { langs: [...new Set(await langs())].join(' '), vi: (await page.getByRole('button', { name: /^VI,/ }).count()) > 0 };
}
const PLAYS = { en: { langs: 'en', vi: false }, vi: { langs: 'vi', vi: false }, both: { langs: 'en vi', vi: false }, split: { langs: 'en', vi: true } };

for (const mode of ['en_first', 'vi_first', 'bilingual'] as const) {
  for (const voice of ['en', 'vi', 'both'] as const) {
    test(`${mode}, giọng ${voice}: câu ở Cài đặt đúng với giọng phát, chạm thì đổi như câu nói`, async ({ browser }) => {
      test.setTimeout(90_000);
      for (const ui of ['vi', 'en'] as const) {
        const context = await browser.newContext({ locale: ui === 'vi' ? 'vi-VN' : 'en-GB', viewport: { width: 390, height: 844 } });
        const page = await context.newPage();
        await setProfile(page, { language_mode: mode, voice_mode: voice, age_group: 'discoverer' });
        await page.goto('/settings/');
        const at = ROW[mode];
        const own = OWN[mode] === voice;
        for (let i = 0; i < 3; i++) {
          await expect(rows(page).nth(i)).toContainText(i === at && !own ? OTHER[`${mode} ${voice}`]![ui] : PLAIN[ui][i]!);
        }
        await expect(rows(page).nth(at)).toHaveAttribute('aria-checked', 'true');
        for (const width of [320, 390, 1280]) {
          await page.setViewportSize({ width, height: 800 });
          expect(await rows(page).nth(at).evaluate((e) => e.scrollWidth <= e.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth), `${width}`).toBe(true);
          if (shots) await rows(page).nth(at).screenshot({ path: `${shots}/${mode}-${voice}-${ui}-${width}.png` });
        }
        if (ui === 'vi') {
          expect(await heard(page)).toEqual(PLAYS[mode === 'bilingual' && voice === 'both' ? 'split' : voice]);
          await page.goto('/settings/');
          await rows(page).nth(at).click();
          await expect(rows(page).nth(at)).toContainText(PLAIN[ui][at]!);
          expect(await heard(page)).toEqual(PLAYS[mode === 'bilingual' ? 'split' : OWN[mode]]);
        }
        await context.close();
      }
    });
  }
}
