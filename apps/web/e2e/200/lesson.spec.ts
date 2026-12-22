import { createSession } from '@science-kids/lesson-engine';
import { expect, test, type Page } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';

interface Sample { id: string; age: string; key: string }

/** One lesson per age group, preferring one with as many kinds of steps as possible. */
function samples(): Sample[] {
  const dir = '.content/v1/lessons';
  const best: Record<string, Sample & { kinds: number }> = {};
  for (const name of readdirSync(dir).sort()) {
    const { lesson, topic } = JSON.parse(readFileSync(`${dir}/${name}`, 'utf8'));
    const kinds = (lesson.play ? 1 : 0) + (lesson.experiment ? 1 : 0) + (lesson.open_response ? 1 : 0) + lesson.warmup.length;
    if (kinds > (best[topic.age_group]?.kinds ?? -1)) best[topic.age_group] = { id: lesson.id, age: topic.age_group, key: topic.key, kinds };
  }
  return Object.values(best);
}

function watch(page: Page) {
  const problems: string[] = [];
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(m.text()));
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('request', (r) => {
    const { hostname, protocol } = new URL(r.url());
    if (protocol.startsWith('http') && hostname !== 'localhost') problems.push(`ra ngoài: ${r.url()}`);
  });
  return problems;
}

// The words outside a lesson follow the browser's language.
test.use({ locale: 'vi-VN' });

const step = (page: Page) => page.getByTestId('lesson-step');

for (const sample of samples()) {
  test(`/lesson ${sample.age}: màn bắt đầu rồi vào bước đầu; &step= mở từng bước`, async ({ page }) => {
    const problems = watch(page);
    await page.goto(`/lesson/?id=${sample.id}`);
    // SK-204: a page opened without a gesture asks for one tap first.
    await page.getByTestId('lesson-start').getByRole('button', { name: /Bắt đầu bài|Start the lesson/ }).click();
    await expect(step(page)).toHaveAttribute('data-step', 'warmup:0');
    // Nothing sticks out at the narrowest size.
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);

    // The placeholder's Sau/Trước buttons are gone as the renderers arrive (SK-204, SK-205):
    // every step of the lesson is opened by its address instead.
    const file = JSON.parse(readFileSync(`.content/v1/lessons/${sample.id}.json`, 'utf8'));
    const rules = JSON.parse(readFileSync('.content/v1/index.json', 'utf8')).rules[sample.age];
    const session = createSession(file.lesson, rules, {
      attemptId: '00000000-0000-4000-8000-000000000000', childId: 'guest', ageGroup: sample.age as never, timeZone: 'UTC', now: 1_000,
    });
    const names = session.content.steps.map((x) => ('index' in x ? `${x.name}:${x.index}` : x.name));
    for (const name of ['learn', 'quiz:0', 'quiz:5', 'recap', 'reward']) expect(names).toContain(name);
    for (const name of names) {
      await page.goto(`/lesson/?id=${sample.id}&step=${name}`);
      await expect(step(page)).toHaveAttribute('data-step', name);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), name).toBeLessThanOrEqual(0);
    }
    console.log(`${sample.age} ${sample.id}: ${names.join(' ')}`);
    expect(problems).toEqual([]);
  });
}

test('bài không có: trạng thái không tìm thấy; mất mạng: nút Thử lại', async ({ page }) => {
  await page.goto('/lesson/?id=khong-co-bai-nay');
  await expect(page.getByRole('heading', { name: 'Không tìm thấy bài này' })).toBeVisible();

  const [sample] = samples();
  await page.route('**/v1/lessons/**', (route) => route.abort());
  await page.goto(`/lesson/?id=${sample!.id}`);
  await expect(page.getByRole('button', { name: 'Thử lại' })).toBeVisible();
  await page.unroute('**/v1/lessons/**');
  await page.getByRole('button', { name: 'Thử lại' }).click();
  await expect(page.getByTestId('lesson-start')).toBeVisible();
});
