// SK-215: the line in Cài đặt against what the three age groups play (Học and a question),
// and the multi choice cards after a reload. Bản xuất có cờ debug.
import { expect, test, type Page } from '@playwright/test';
import { index, itemOf, lessons, openQuestion, profile, question, ready, triesStored, type At } from '../205/helpers.ts';
import { setProfile, stats, step } from '../204/helpers.ts';

test.use({ launchOptions: { args: ['--mute-audio', '--autoplay-policy=document-user-activation-required'] } });

/** clip hash → language, from a lesson file and the app's own lines. */
function languages(root: unknown) {
  const out = new Map<string, 'en' | 'vi'>();
  const walk = (v: any) => {
    if (!v || typeof v !== 'object') return;
    for (const lang of ['en', 'vi'] as const) {
      const clip = v.audio?.[lang];
      if (typeof clip === 'string') out.set(clip, lang);
    }
    Object.values(v).forEach(walk);
  };
  walk(root);
  for (const line of Object.values<any>(index.ui_voice)) for (const lang of ['en', 'vi'] as const) if (line[lang]) out.set(line[lang].sha, lang);
  return out;
}

/** Presses the first listen button, waits, and says which languages sounded and whether VI is there. */
async function listen(page: Page, map: Map<string, 'en' | 'vi'>, wait: number) {
  const button = page.getByRole('button', { name: /^(Listen|Nghe)/ }).first();
  await button.click();
  // Scientist reads whole paragraphs: wait long enough for the second voice of a joined pair.
  const both = async () => new Set((await stats(page)).heard.map((id) => map.get(id))).size > 1;
  await expect.poll(both, { timeout: wait }).toBe(true).catch(() => {});
  const heard = (await stats(page)).heard;
  const unknown = heard.filter((id) => !map.has(id));
  return {
    langs: [...new Set(heard.map((id) => map.get(id)).filter(Boolean))].sort().join(' '),
    unknown: unknown.length,
    // The second-voice button, not Scientist's subtitle switch (aria-pressed).
    vi: (await page.locator('button[aria-label^="VI,"]:not([aria-pressed])').count()) > 0,
  };
}

const PAIRS = [
  ['en_first', 'vi', { langs: 'vi', vi: false }],
  ['en_first', 'both', { langs: 'en vi', vi: false }],
  ['vi_first', 'en', { langs: 'en', vi: false }],
  ['vi_first', 'both', { langs: 'en vi', vi: false }],
  ['bilingual', 'en', { langs: 'en', vi: false }],
  ['bilingual', 'vi', { langs: 'vi', vi: false }],
  ['bilingual', 'both', { langs: 'en', vi: true }],
] as const;

for (const age of ['explorer', 'discoverer', 'scientist'] as const) {
  for (const [mode, voice, want] of PAIRS) {
    test(`giọng phát ${age} ${mode} × ${voice}`, async ({ browser }) => {
      test.setTimeout(120_000);
      const sample = lessons.find((l) => l.age === age)!;
      const map = languages(sample);
      for (const at of ['learn', 'quiz:0']) {
        const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
        const page = await context.newPage();
        await setProfile(page, { language_mode: mode, voice_mode: voice, age_group: age });
        await page.goto(`/lesson/?id=${sample.id}&step=${at}`);
        await expect(at === 'learn' ? step(page) : question(page)).toBeVisible();
        const got = await listen(page, map, age === 'scientist' ? 30_000 : 8_000);
        expect.soft(got, `${at}`).toEqual({ ...want, unknown: 0 });
        await context.close();
      }
    });
  }
}

/** A quiz multi choice with at least two right cards. */
const multi = (): At => {
  for (const sample of lessons.filter((l) => l.age === 'discoverer')) {
    const n = sample.lesson.quiz.findIndex((q: any) => q.format === 'multi_choice' && q.options.filter((o: any) => o.correct).length >= 2);
    if (n >= 0) return { sample, phase: 'quiz', n };
  }
  throw new Error('no multi choice');
};

const card = (page: Page, key: string) => page.locator(`[data-testid=question] [data-option="${key}"]`).first();
const cards = async (page: Page) =>
  page.locator('[data-testid=question] [data-option]').evaluateAll((all) =>
    all.map((e) => `${e.getAttribute('data-option')}:${e.getAttribute('aria-checked')}:${e.getAttribute('aria-disabled') === 'true'}`));
const check = (page: Page) => page.getByTestId('question-check');

async function submit(page: Page, where: At, keys: string[]) {
  await ready(page);
  const before = (await triesStored(page, where)).length;
  for (const key of keys) if ((await card(page, key).getAttribute('aria-checked')) !== 'true') await card(page, key).click();
  await expect(check(page)).not.toHaveAttribute('aria-disabled');
  await check(page).click();
  await expect.poll(async () => (await triesStored(page, where)).length).toBe(before + 1);
}

for (const shape of ['không ô nào đúng', 'đủ ô đúng thừa một ô sai'] as const) {
  test(`mở lại câu chọn nhiều: ${shape}; rồi hết lượt`, async ({ page }) => {
    const where = multi();
    const item = itemOf(where);
    const good: string[] = item.options.filter((o: any) => o.correct).map((o: any) => o.key);
    const bad: string[] = item.options.filter((o: any) => !o.correct).map((o: any) => o.key);
    const none = shape === 'không ô nào đúng';
    await profile(page, 'discoverer');
    await openQuestion(page, where);
    await submit(page, where, none ? [bad[0]!] : [...good, bad[0]!]);
    await expect(question(page)).toHaveAttribute('data-status', 'retry');
    const order = (await cards(page)).map((c) => c.split(':')[0]);
    await page.reload();
    await expect(question(page)).toHaveAttribute('data-status', 'retry');
    expect((await cards(page)).map((c) => c.split(':')[0]), 'thứ tự').toEqual(order);
    for (const key of good) await expect(card(page, key)).toHaveAttribute('aria-checked', String(!none));
    await expect(card(page, bad[0]!)).toHaveAttribute('aria-disabled', 'true');
    if (none) await expect(check(page)).toHaveAttribute('aria-disabled', 'true');
    else await expect(check(page)).not.toHaveAttribute('aria-disabled');
    // The last try, wrong: one right card only, plus another wrong one when there is one.
    await ready(page);
    if (!none) await card(page, good[1]!).click();
    await submit(page, where, none ? [good[0]!] : [good[0]!]);
    await expect(question(page)).toHaveAttribute('data-status', 'done');
    const live = await cards(page);
    await page.reload();
    await expect(question(page)).toHaveAttribute('data-status', 'done');
    console.log(`SK215 done ${shape}\n  ngay sau lượt: ${live.join(' ')}\n  mở lại:        ${(await cards(page)).join(' ')}`);
    await page.screenshot({ path: `test-results/208-tmp-done-${none ? 'a' : 'b'}.png` });
  });
}
