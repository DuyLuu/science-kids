// SK-208 (tester, đợt 0): một tập bài phủ mọi dạng block Học, Chơi, câu hỏi, ba nhóm tuổi;
// mở từng bước bằng &step=, không lỗi console, không yêu cầu ra ngoài localhost.
import { expect, test } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';
import { createSession } from '@science-kids/lesson-engine';

const dir = '.content/v1/lessons';
const rules = JSON.parse(readFileSync('.content/v1/index.json', 'utf8')).rules;

interface Sample { id: string; age: string; tags: Set<string>; steps: string[]; skipped: number }

const all: Sample[] = readdirSync(dir).sort().map((name) => {
  const { lesson, topic } = JSON.parse(readFileSync(`${dir}/${name}`, 'utf8'));
  const age = topic.age_group as 'explorer' | 'discoverer' | 'scientist';
  const s = createSession(lesson, rules[age], {
    attemptId: '00000000-0000-4000-8000-000000000000', childId: 'guest', ageGroup: age, timeZone: 'UTC', now: 0,
  });
  const tags = new Set<string>([`age:${age}`]);
  for (const b of lesson.learn) tags.add(`learn:${b.type}`);
  if (s.content.sort) tags.add(`play:sort:${age}`);
  if (s.content.arrange) tags.add(`play:arrange:${s.content.arrange.layout}:${age}`);
  for (const q of [...s.content.warmup, ...s.content.quiz]) tags.add(`q:${q.format}`);
  return {
    id: lesson.id, age, tags, skipped: s.content.skipped.length,
    steps: s.content.steps.map((x) => ('index' in x ? `${x.name}:${x.index}` : x.name)),
  };
});

// Greedy cover, then one more per age until at least 12.
const wanted = new Set(all.flatMap((s) => [...s.tags]));
const picked: Sample[] = [];
while (wanted.size) {
  const best = all.reduce((a, b) => ([...b.tags].filter((t) => wanted.has(t)).length > [...a.tags].filter((t) => wanted.has(t)).length ? b : a));
  picked.push(best);
  for (const t of best.tags) wanted.delete(t);
}
for (const s of all) {
  if (picked.length >= 14) break;
  if (!picked.includes(s) && picked.filter((p) => p.age === s.age).length < 5) picked.push(s);
}

test.use({ locale: 'vi-VN', viewport: { width: 1280, height: 640 } });

test('tập bài phủ mọi dạng', () => {
  console.log(`${all.length} bài, chọn ${picked.length}; phần bị engine bỏ qua: ${all.reduce((n, s) => n + s.skipped, 0)}`);
  console.log([...new Set(picked.flatMap((s) => [...s.tags]))].sort().join(' '));
  expect(picked.length).toBeGreaterThanOrEqual(12);
});

for (const sample of picked) {
  test(`${sample.age} ${sample.id}`, async ({ page }) => {
    const problems: string[] = [];
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(m.text().slice(0, 300)));
    page.on('pageerror', (e) => problems.push(e.message));
    page.on('requestfailed', (r) => r.failure()?.errorText !== 'net::ERR_ABORTED' && problems.push(`fail ${r.url()}`));
    page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
    page.on('request', (r) => {
      const { hostname, protocol } = new URL(r.url());
      if (protocol.startsWith('http') && hostname !== 'localhost') problems.push(`ra ngoài: ${r.url()}`);
    });
    for (const step of sample.steps) {
      await page.goto(`/lesson/?id=${sample.id}&step=${step}`);
      await expect(page.getByTestId('lesson-step')).toHaveAttribute('data-step', step);
      await page.waitForLoadState('networkidle');
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `cuộn ngang ${step}`).toBeLessThanOrEqual(0);
    }
    console.log(`${sample.steps.length} bước · ${[...sample.tags].join(' ')}`);
    expect(problems).toEqual([]);
  });
}
