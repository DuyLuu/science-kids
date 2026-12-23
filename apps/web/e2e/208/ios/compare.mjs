// SK-208 mục 3: engine web (packages/lesson-engine) và `LessonSession` của iOS với cùng
// attempt_id và cùng câu trả lời. Chạy từ apps/web:
//   e2e/208/ios/build.sh /tmp/sk208-ios && node e2e/208/ios/compare.mjs /tmp/sk208-ios/sk
// Mặc định 228 bài × 6 lượt làm (câu trả lời ngẫu nhiên có hạt giống: đúng ngay, sai rồi đúng,
// sai hết lượt, mở gợi ý, chơi xong hay chưa, thí nghiệm, câu hỏi mở; lượt sau có lịch sử để
// tính sao theo giãn cách). `--records test-results/208-full`: thay vào đó đối chiếu các lượt đã làm trên
// trình duyệt (record-*.json do full-lesson.spec.ts ghi).
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import * as E from '../../../../../packages/lesson-engine/src/index.ts';

const [bin, flag, recordsDir] = process.argv.slice(2);
const dir = resolve('.content/v1/lessons');
const index = JSON.parse(readFileSync('.content/v1/index.json', 'utf8'));
const rulesFile = resolve(bin, '../rules.json');
writeFileSync(rulesFile, JSON.stringify(index.rules));
const CHILD = '11111111-1111-4111-8111-111111111111';
const load = (id) => JSON.parse(readFileSync(`${dir}/${id}.json`, 'utf8'));

let seed = 208;
const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
const pick = (list) => list[Math.floor(rnd() * list.length)];
const uuid = () => 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => Math.floor(rnd() * 16).toString(16));
const mix = (list) => list.map((x) => [rnd(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);

/** A try of this question, right or wrong. */
function oneTry(item, right) {
  switch (item.format) {
    case 'true_false': return { value: right ? item.answer : !item.answer };
    case 'single_choice':
    case 'picture_bar_chart': return { selected: pick(item.options.filter((o) => o.correct === right)).key };
    case 'multi_choice': {
      const good = item.options.filter((o) => o.correct).map((o) => o.key);
      const bad = item.options.filter((o) => !o.correct).map((o) => o.key);
      return { selected: right ? good : [...good.slice(1), ...(bad.length ? [pick(bad)] : [])] };
    }
    case 'fill_blank_bank': {
      if (right) return { filled: item.answers };
      const other = item.bank.map((w) => w.key).filter((k) => !item.answers.includes(k));
      return { filled: [other.length ? pick(other) : item.answers.at(-1), ...item.answers.slice(1)] };
    }
    case 'order_sequence': return { order: right ? item.answer : [...item.answer].reverse() };
    case 'arrange_board': {
      const board = Object.fromEntries(item.slots.map((s) => [s.key, s.answer]));
      if (!right) {
        const free = item.slots.filter((s) => !item.fixed?.includes(s.key));
        const [a, b] = mix(free);
        if (b) [board[a.key], board[b.key]] = [board[b.key], board[a.key]];
      }
      return { board };
    }
    default: throw new Error(`dạng ${item.format}`);
  }
}

/** The web's half: orders, steps, XP per question and the record. */
function web(c, history) {
  const { lesson } = load(c.lessonId);
  const now = c.now * 1000;
  const saved = {
    attempt_id: c.attemptId, child_id: CHILD, lesson_id: lesson.id, started_at: new Date(now).toISOString().replace('.000Z', 'Z'),
    updated_at: new Date(now).toISOString().replace('.000Z', 'Z'), step: { name: 'warmup', index: 0 }, warmup_tries: {}, quiz_tries: {},
    hints_used: [], explore_seen: [], play_completed: c.playCompleted, is_paused: false,
  };
  let s = E.createSession(lesson, index.rules[c.ageGroup], {
    attemptId: c.attemptId, childId: CHILD, ageGroup: c.ageGroup, timeZone: 'Asia/Ho_Chi_Minh', now, saved, history,
  });
  const act = (a) => { s = E.reduce(s, { ...a, now }); };
  const orders = {};
  for (const item of [...s.content.warmup, ...s.content.quiz]) {
    const f = item.format;
    const shown = f === 'single_choice' || f === 'multi_choice' || f === 'picture_bar_chart' ? E.shownOptions(s, item)
      : f === 'fill_blank_bank' ? E.shownBank(s, item)
        : f === 'order_sequence' ? E.shownOrderCards(s, item)
          : f === 'arrange_board' ? E.shownArrangeCards(s, item) : [];
    orders[item.key] = shown.map((x) => x.key);
  }
  orders['#sort'] = (E.sortShelf(s) ?? []).map((x) => x.key);
  orders['#arrange'] = (E.arrangeBank(s) ?? []).map((x) => x.key);
  const steps = s.content.steps.map((x) => (x.name === 'warmup' || x.name === 'quiz' ? `${x.name}:${x.index}` : x.name === 'open_response' ? 'open_response' : x.name));
  const itemXP = {};
  for (let guard = 0; !s.summary; guard++) {
    if (guard > 60) throw new Error(`${lesson.id}: bài không kết thúc ở ${JSON.stringify(s.progress.step)}`);
    const step = s.progress.step;
    if (step.name === 'warmup' || step.name === 'quiz') {
      const item = s.content[step.name][step.index];
      if (step.name === 'quiz' && c.hints.includes(item.key)) act({ type: 'mark_hint', phase: 'quiz', key: item.key });
      for (const t of c.tries[item.key] ?? []) act({ type: 'submit', phase: step.name, key: item.key, try: t });
      const xp = E.xpEarned(s, step.name, item);
      if (xp !== null) itemXP[item.key] = xp;
    } else if (step.name === 'experiment') {
      if (c.experiment) {
        const e = s.content.experiment;
        act({ type: 'experiment_toggle_adult' });
        act({ type: 'experiment_next' });
        act({ type: 'experiment_predict', option: e.predict.options[0].key });
        act({ type: 'experiment_next' });
        for (const _ of e.steps) act({ type: 'experiment_next' });
        act({ type: 'experiment_observe', option: e.observe.options[0].key });
        act({ type: 'experiment_next' });
      } else act({ type: 'experiment_later' });
      continue;
    } else if (step.name === 'open_response' && c.openPoints !== null) {
      act({ type: 'open_reveal' });
      for (const p of s.content.openResponse.points.slice(0, c.openPoints)) act({ type: 'open_toggle_point', point: p.key });
    } else if (step.name === 'learn') {
      for (const g of s.content.explore?.groups ?? []) act({ type: 'select_group', key: g.key });
      for (const scene of s.content.scenes ?? []) {
        act({ type: 'scene_guess', scene: scene.key, option: scene.predict.options[0].key });
        act({ type: 'scene_finished', scene: scene.key });
      }
    }
    const before = s.progress.step;
    act({ type: 'advance' });
    // Chơi chưa xong: engine web không cho "advance"; đi thẳng như app (bỏ qua ván).
    if (s.progress.step === before) {
      const next = E.stepAfter(s);
      s = E.createSession(lesson, index.rules[c.ageGroup], {
        attemptId: c.attemptId, childId: CHILD, ageGroup: c.ageGroup, timeZone: 'Asia/Ho_Chi_Minh', now, history,
        saved: s.progress, startAt: next,
      });
    }
  }
  return { orders, steps, itemXP, record: s.summary.record };
}

function makeCases() {
  const cases = [];
  const results = new Map();
  for (const [n, name] of readdirSync(dir).sort().entries()) {
    const file = JSON.parse(readFileSync(`${dir}/${name}`, 'utf8'));
    const { lesson } = file;
    const ageGroup = file.topic.age_group;
    const rules = index.rules[ageGroup];
    const history = [];
    let now = Date.parse('2026-12-01T16:30:00Z') / 1000; // gần nửa đêm giờ Việt Nam
    for (let k = 0; k < 6; k++) {
      // Bài chẵn: đúng hết rồi sai hết; bài lẻ ngược lại (để có cả 1 sao). Lượt 4 đúng hết, còn lại trộn.
      const skill = k === 4 ? 1 : k < 2 ? Number(k === n % 2) ^ 1 : rnd();
      const tries = {};
      const hints = [];
      for (const item of [...lesson.warmup, ...lesson.quiz]) {
        const max = E.rulesForFormat(rules, item.format).max_tries;
        const list = [];
        for (let t = 0; t < max; t++) {
          const right = rnd() < skill;
          list.push(oneTry(item, right));
          if (right) break;
        }
        tries[item.key] = list;
        if (rnd() < 0.2) hints.push(item.key);
      }
      now += pick([0, 3600, 86400, 3 * 86400, 8 * 86400, 31 * 86400]);
      const c = {
        id: `${lesson.id}#${k}`, lessonId: lesson.id, file: `${dir}/${name}`, ageGroup, rules: rulesFile, attemptId: uuid(), childId: CHILD,
        now, fresh: k === 0, tries, hints, playCompleted: rnd() < 0.6, experiment: rnd() < 0.5,
        openPoints: rnd() < 0.3 ? null : Math.floor(rnd() * 4),
      };
      const out = web(c, history);
      history.push(out.record);
      // SK_MUTATE=1: tự kiểm bộ so, cho Swift một attempt_id khác thì phải lệch.
      cases.push(process.env.SK_MUTATE ? { ...c, attemptId: uuid() } : c);
      results.set(c.id, out);
    }
  }
  return { cases, results };
}

const swift = (cases) => new Map(
  execFileSync(bin, { input: cases.map((c) => JSON.stringify(c)).join('\n') + '\n', maxBuffer: 1 << 30, encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] })
    .split('\n').filter((l) => l.startsWith('{')).map((l) => JSON.parse(l)).map((o) => [o.id ?? o.error, o]),
);

// Trường so: điểm, sao, XP, từng câu. `content_version` iOS lấy từ gói đang mở, không so.
const FIELDS = ['id', 'score', 'max_score', 'xp', 'stars', 'local_date', 'answers'];
const trim = (r) => Object.fromEntries(FIELDS.map((f) => [f, f === 'id' ? String(r.id).toLowerCase() : r[f]]));
const same = (a, b) => isDeepStrictEqual(a, b);
const failures = [];
const count = { cases: 0, orders: 0, answers: 0 };

function check(label, mine, theirs, orderKeys) {
  count.cases++;
  if (!theirs) return failures.push(`${label}: Swift không trả kết quả`);
  for (const key of orderKeys ?? Object.keys(theirs.orders)) {
    const a = mine.orders[key] ?? [];
    const b = theirs.orders[key] ?? [];
    if (a.length || b.length) count.orders++;
    if (!same(a, b)) failures.push(`${label} thứ tự ${key}: web ${a} · iOS ${b}`);
  }
  if (mine.steps && !same(mine.steps, theirs.steps)) failures.push(`${label} bước: web ${mine.steps} · iOS ${theirs.steps}`);
  if (mine.itemXP && !same(mine.itemXP, theirs.itemXP)) failures.push(`${label} XP từng câu: web ${JSON.stringify(mine.itemXP)} · iOS ${JSON.stringify(theirs.itemXP)}`);
  const a = trim(mine.record);
  const b = trim(theirs.record);
  count.answers += a.answers.length;
  for (const f of FIELDS) if (!same(a[f], b[f])) failures.push(`${label} ${f}: web ${JSON.stringify(a[f])} · iOS ${JSON.stringify(b[f])}`);
}

if (flag === '--records') {
  // Lượt làm thật trên trình duyệt: lấy câu trả lời từ bản ghi đã lưu, cho Swift làm lại.
  const runs = readdirSync(recordsDir).filter((f) => /^record-.*\.json$/.test(f)).sort()
    .map((f) => JSON.parse(readFileSync(`${recordsDir}/${f}`, 'utf8')));
  if (!runs.length) throw new Error(`không có record-*.json trong ${recordsDir}`);
  const cases = runs.map((run, i) => {
    const file = load(run.lesson);
    const byId = Object.fromEntries(file.lesson.quiz.map((q) => [q.id, q.key]));
    return {
      id: `${run.label}#${i}`, lessonId: run.lesson, file: `${dir}/${run.lesson}.json`, ageGroup: file.topic.age_group, rules: rulesFile,
      attemptId: run.record.id, childId: CHILD, now: Date.parse(run.record.completed_at) / 1000, fresh: true,
      tries: { ...run.warmupTries, ...Object.fromEntries(run.record.answers.map((a) => [byId[a.item_id], a.answer])) },
      hints: run.record.answers.filter((a) => a.hint_used).map((a) => byId[a.item_id]),
      playCompleted: run.playCompleted, experiment: run.experiment, openPoints: run.openPoints,
    };
  });
  const out = swift(cases);
  for (const [i, run] of runs.entries()) {
    const theirs = out.get(cases[i].id);
    check(cases[i].id, run, theirs, Object.keys(run.orders));
    if (theirs) console.log(`${run.label} ${run.lesson.slice(0, 8)} điểm ${run.record.score}/${theirs.record.score} sao ${run.record.stars}/${theirs.record.stars} XP ${run.record.xp}/${theirs.record.xp} thứ tự ${Object.keys(run.orders).length} danh sách (web/iOS)`);
  }
} else {
  const { cases, results } = makeCases();
  const out = swift(cases);
  for (const c of cases) check(c.id, results.get(c.id), out.get(c.id));
  const spread = {};
  for (const [, r] of results) spread[`${r.record.stars} sao`] = (spread[`${r.record.stars} sao`] ?? 0) + 1;
  console.log('phân bố', JSON.stringify(spread), 'XP khác 0:', [...results.values()].filter((r) => r.record.xp).length);
}
console.log(`${count.cases} lượt, ${count.orders} thứ tự lựa chọn, ${count.answers} câu quiz đã chấm; ${failures.length} chỗ lệch`);
console.log(failures.slice(0, 30).join('\n'));
process.exit(failures.length ? 1 : 0);
