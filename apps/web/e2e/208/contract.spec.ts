// SK-208 (tester, đợt 0): hai tiêu chí của ticket sau đối chiếu với engine sau khi tải lại.
// `test.fail`: engine hiện làm đúng như iOS nên tiêu chí CHƯA đạt được. Khi pm sửa tiêu chí thì
// xoá test tương ứng; khi engine đổi thì test sẽ báo đỏ để bỏ `.fail`.
import { expect, test } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';
import { createSession, learnPages, learnPageIndex, reduce, type SessionState, type SessionAction } from '@science-kids/lesson-engine';

const rules = JSON.parse(readFileSync('.content/v1/index.json', 'utf8')).rules;
const lessons = readdirSync('.content/v1/lessons').sort().map((n) => JSON.parse(readFileSync(`.content/v1/lessons/${n}`, 'utf8')));
const options = (age: string, extra = {}) => ({
  attemptId: '00000000-0000-4000-8000-000000000000', childId: 'guest', ageGroup: age as never, timeZone: 'UTC', now: 1_000, ...extra,
});
const act = (s: SessionState, a: SessionAction) => reduce(s, { ...a, now: 2_000 });

test.fail('SK-210: ý đã đánh dấu ở Câu hỏi mở còn sau khi tải lại', () => {
  const file = lessons.find((f) => f.topic.age_group === 'scientist' && f.lesson.open_response)!;
  let s = createSession(file.lesson, rules.scientist, options('scientist', { startAt: { name: 'open_response' } }));
  s = act(s, { type: 'open_reveal' });
  s = act(s, { type: 'open_toggle_point', point: s.content.openResponse!.points[0]!.key });
  expect(s.openChecked).toHaveLength(1);
  const again = createSession(file.lesson, rules.scientist, options('scientist', { saved: structuredClone(s.progress) }));
  console.log('sau tải lại: openChecked', again.openChecked, 'open_response_points', again.progress.open_response_points);
  expect(again.openChecked).toHaveLength(1);
});

test.fail('SK-204: tải lại ở trang "Từ mới" thì về đúng trang đó', () => {
  const file = lessons.find((f) => f.topic.age_group === 'discoverer' && f.lesson.learn.some((b: { type: string }) => b.type === 'word_list'))!;
  let s = createSession(file.lesson, rules.discoverer, options('discoverer', { startAt: { name: 'learn' } }));
  const pages = learnPages(s);
  for (const p of pages) if (p.kind === 'group') s = act(s, { type: 'select_group', key: p.group.key });
  // người dùng đang ở trang cuối ("Từ mới")
  const again = createSession(file.lesson, rules.discoverer, options('discoverer', { saved: structuredClone(s.progress) }));
  console.log(`${pages.length} trang (cuối: ${pages.at(-1)!.kind}); sau tải lại mở trang ${learnPageIndex(again) + 1}`);
  expect(learnPageIndex(again)).toBe(pages.length - 1);
});
