// SK-214: the line printed over a multi choice is the one the voice reads.
import { expect, test } from '@playwright/test';
import { itemOf, lessons, openQuestion, profile, question, type At, type Sample } from './helpers.ts';

/** A multi choice of the quiz whose instruction starts like this. */
const withLine = (age: Sample['age'], start: string): At => {
  for (const sample of lessons.filter((l) => l.age === age)) {
    const n = sample.lesson.quiz.findIndex((q: any) => q.format === 'multi_choice' && q.instruction?.en.startsWith(start));
    if (n >= 0) return { sample, phase: 'quiz', n };
  }
  throw new Error(`${age}: no multi choice with "${start}"`);
};

for (const [age, start] of [
  ['scientist', 'Pick the right answer or answers'],
  ['discoverer', 'Pick the right answer or answers'],
  ['discoverer', 'Pick all the right answers'],
] as const) {
  for (const [mode, language] of [['bilingual', 'en'], ['en_first', 'en'], ['vi_first', 'vi']] as const) {
    test(`${age} "${start}", ${mode}`, async ({ page }) => {
      const where = withLine(age, start);
      await page.setViewportSize({ width: 390, height: 844 });
      await profile(page, age, mode);
      await openQuestion(page, where);
      const line = question(page).getByText(itemOf(where).instruction[language], { exact: true });
      await expect(line).toBeVisible();
      expect(await line.evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
      // The questions of the old kind say this themselves.
      if (start.startsWith('Pick the')) await expect(question(page).getByText(/^(Choose all the right answers|Chọn tất cả đáp án đúng)/)).toHaveCount(0);
      if (mode === 'vi_first' && age === 'scientist') await page.screenshot({ path: 'test-results/sk214-vi.png' });
    });
  }
}
