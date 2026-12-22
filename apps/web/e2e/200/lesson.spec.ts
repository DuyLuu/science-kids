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
  test(`/lesson ${sample.age}: đi Sau tới Thưởng, Trước, và &step=`, async ({ page }) => {
    const problems = watch(page);
    await page.goto(`/lesson/?id=${sample.id}`);
    await expect(step(page)).toHaveAttribute('data-step', 'warmup:0');
    // Nothing sticks out at the narrowest size.
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    const next390 = await page.getByRole('button', { name: 'Sau', exact: true }).boundingBox();
    expect(next390!.x + next390!.width).toBeLessThanOrEqual(390);
    const seen = ['warmup:0'];
    const next = page.getByRole('button', { name: 'Sau', exact: true });
    while (await next.isEnabled()) {
      const before = seen.at(-1)!;
      await next.click();
      await expect(step(page)).not.toHaveAttribute('data-step', before);
      seen.push((await step(page).getAttribute('data-step'))!);
    }
    expect(seen.at(-1)).toBe('reward');
    for (const name of ['learn', 'quiz:0', 'quiz:5', 'recap']) expect(seen).toContain(name);
    console.log(`${sample.age} ${sample.id}: ${seen.join(' ')}`);
    await page.getByRole('button', { name: 'Trước' }).click();
    await expect(step(page)).toHaveAttribute('data-step', seen.at(-2)!);

    for (const name of seen) {
      await page.goto(`/lesson/?id=${sample.id}&step=${name}`);
      await expect(step(page)).toHaveAttribute('data-step', name);
    }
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
  await expect(step(page)).toBeVisible();
});
