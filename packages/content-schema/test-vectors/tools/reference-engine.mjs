// Bản cài tham chiếu (oracle) của luật chấm v1, chỉ để tester chạy thử vector.
// KHÔNG phải engine sản phẩm: engine thật viết bằng Swift/Kotlin/SQL ở sprint 1–2 và phải qua
// cùng bộ vector này. Nếu vector và file này lệch nhau thì một trong hai sai — sửa theo luật
// trong SK-003 (D1–D6, T1–T6 của SK-003; T1–T4 của SK-012 cho build_tray), không sửa vector cho khớp code.

import { addDays, dayDiff, isoWeek, localDate as tzLocalDate } from './calendar.mjs';

const QUIZ_LENGTH = 6; // B4.4: score = số câu đúng / 6; SK-001: quiz đúng 6 câu.

// ---------------------------------------------------------------- score_item
const INVALID = Symbol('invalid');

function judgeTry(item, t) {
  switch (item.format) {
    case 'single_choice':
    case 'picture_bar_chart': {
      if (typeof t.selected !== 'string') return INVALID;
      const opt = item.options.find((o) => o.key === t.selected);
      if (!opt) return INVALID;
      return { correct: opt.correct };
    }
    case 'multi_choice': {
      if (!Array.isArray(t.selected)) return INVALID;
      const keys = new Set(item.options.map((o) => o.key));
      if (new Set(t.selected).size !== t.selected.length) return INVALID; // T3: chọn trùng
      if (!t.selected.every((k) => keys.has(k))) return INVALID;
      const want = new Set(item.options.filter((o) => o.correct).map((o) => o.key));
      const got = new Set(t.selected);
      return { correct: got.size === want.size && [...got].every((k) => want.has(k)) };
    }
    case 'true_false': {
      if (typeof t.value !== 'boolean') return INVALID;
      return { correct: t.value === item.answer };
    }
    case 'fill_blank_bank': {
      if (!Array.isArray(t.filled) || t.filled.length !== item.answers.length) return INVALID;
      const bank = new Set(item.bank.map((b) => b.key));
      if (!t.filled.every((k) => bank.has(k))) return INVALID;
      return { correct: t.filled.every((k, i) => k === item.answers[i]) };
    }
    case 'order_sequence': {
      if (!Array.isArray(t.order)) return INVALID;
      const keys = item.items.map((i) => i.key);
      const isPermutation = t.order.length === keys.length
        && new Set(t.order).size === keys.length
        && t.order.every((k) => keys.includes(k));
      if (!isPermutation) return INVALID;
      const inPlace = t.order.filter((k, i) => k === item.answer[i]).length;
      return { correct: inPlace === keys.length, inPlace };
    }
    default:
      throw new Error(`format chưa hỗ trợ: ${item.format}`);
  }
}

export function scoreItem(item, tries, rules) {
  if (tries.length === 0) return { error: 'no_tries' }; // T2
  if (tries.length > rules.max_tries) return { error: 'too_many_tries' }; // D1
  const judged = [];
  for (let i = 0; i < tries.length; i++) {
    const j = judgeTry(item, tries[i]);
    if (j === INVALID) return { error: 'invalid_answer' }; // T3
    if (i > 0 && judged[i - 1].correct) return { error: 'try_after_correct' }; // T1
    judged.push(j);
  }
  const first = judged[0];
  let points = first.correct ? 1 : 0; // D1: chỉ lần thử 1 có điểm
  const k = rules.partial_order_min;
  if (!points && item.format === 'order_sequence' && k != null && first.inPlace >= k) points = 1; // D2
  return {
    points,
    try_results: judged.map((j) => j.correct),
    final_correct: judged[judged.length - 1].correct,
    tries_used: judged.length,
  };
}

// ---------------------------------------------------------------- score_lesson
export function scoreLesson(quizResults, _warmupResults) {
  const ids = new Set(quizResults.map((r) => r.item_id));
  if (ids.size !== quizResults.length || quizResults.length > QUIZ_LENGTH) return { error: 'invalid_results' }; // T5
  return {
    correct: quizResults.reduce((s, r) => s + r.points, 0),
    max: QUIZ_LENGTH,
    completed: quizResults.length === QUIZ_LENGTH, // T4: khởi động không ảnh hưởng
  };
}

// ---------------------------------------------------------------- compute_stars
export function computeStars(attempts, rules) {
  const { num, den } = rules.pass_threshold;
  const passes = (a) => a.correct * den >= num * a.max; // D3: so nguyên
  const done = attempts
    .filter((a) => a.completed)
    .sort((a, b) => Date.parse(a.completed_at) - Date.parse(b.completed_at));
  if (done.length === 0) return { stars: 0, first_pass_date: null, mastered_date: null };
  const firstIdx = done.findIndex(passes);
  if (firstIdx < 0) return { stars: 1, first_pass_date: null, mastered_date: null };
  const firstDate = done[firstIdx].local_date;
  const mastered = done
    .slice(firstIdx + 1)
    .find((a) => passes(a) && dayDiff(firstDate, a.local_date) >= rules.mastery_gap_days); // D4: ngày lịch
  return {
    stars: mastered ? 3 : 2,
    first_pass_date: firstDate,
    mastered_date: mastered ? mastered.local_date : null,
  };
}

// ---------------------------------------------------------------- compute_streak
export function computeStreak(studiedDates, today, rules) {
  const studied = new Set(studiedDates.filter((d) => d <= today));
  const earliest = [...studied].sort()[0];
  let studiedDays = 0;
  let chainStart = null;
  const rest = [];
  const usedPerWeek = new Map();
  if (studied.has(today)) { studiedDays = 1; chainStart = today; } // D5: hôm nay chưa học thì bỏ qua
  for (let d = addDays(today, -1); earliest && d >= earliest; d = addDays(d, -1)) {
    if (studied.has(d)) { studiedDays++; chainStart = d; continue; }
    const week = isoWeek(d);
    const used = usedPerWeek.get(week) ?? 0;
    if (used >= rules.rest_days_per_week) break; // hết phần nghỉ của tuần ISO → đứt
    usedPerWeek.set(week, used + 1);
    rest.push(d);
  }
  const restDays = chainStart ? rest.filter((d) => d > chainStart).sort() : []; // bỏ ngày nghỉ trước ngày học đầu
  return { studied_days: studiedDays, chain_start: chainStart, rest_days: restDays };
}

// ---------------------------------------------------------------- local_date
export function localDate(completedAt, timezone) {
  return tzLocalDate(completedAt, timezone);
}

// ---------------------------------------------------------------- select_warmup
export function selectWarmup(history, currentLesson, today, rules) {
  const W = rules.warmup;
  const rank = (items) => items
    .filter((it) => it.slot === 'quiz' && !W.exclude_dok.includes(it.dok))
    .sort((a, b) => Number(a.last_correct) - Number(b.last_correct) || a.order - b.order);
  const lessons = history
    .filter((h) => h.lesson_id !== currentLesson.lesson_id)
    .map((h) => ({ ...h, age: dayDiff(h.last_completed_date, today), ranked: rank(h.items) }))
    .filter((h) => h.ranked.length > 0);
  const byRecency = [...lessons].sort((a, b) => a.age - b.age
    || Date.parse(b.last_completed_at) - Date.parse(a.last_completed_at));

  const out = [];
  const used = new Set();
  const take = (lesson, slot, index = 0) => {
    out.push({ item_id: lesson.ranked[index].item_id, from: lesson.lesson_id, slot });
    used.add(lesson.lesson_id);
  };

  const recent = byRecency[0];
  if (recent) take(recent, 'recent');
  for (const [slot, win] of [['week', W.week], ['month', W.month]]) {
    const pick = lessons
      .filter((l) => !used.has(l.lesson_id) && l.age >= win.min && l.age <= win.max)
      .sort((a, b) => Math.abs(a.age - win.target) - Math.abs(b.age - win.target)
        || b.age - a.age // cách đều target → bài cũ hơn
        || Date.parse(a.last_completed_at) - Date.parse(b.last_completed_at))[0];
    if (pick) take(pick, slot);
  }
  while (out.length < W.min) { // lấp bằng bài kế tiếp có age nhỏ nhất
    const next = byRecency.find((l) => !used.has(l.lesson_id));
    if (!next) break;
    take(next, 'fill');
  }
  if (out.length < W.min && recent && recent.ranked.length > 1) take(recent, 'recent_second', 1);
  const prior = currentLesson.warmup
    .filter((w) => w.recall_from.kind === 'prior_knowledge')
    .sort((a, b) => a.order - b.order);
  for (const w of prior) {
    if (out.length >= W.min) break; // T6: mỗi bước dự phòng chỉ lấp tới min
    out.push({ item_id: w.item_id, from: currentLesson.lesson_id, slot: 'prior_knowledge' });
  }
  return { items: out.slice(0, W.max) };
}

// ---------------------------------------------------------------- build_tray (SK-012, SK-072)
// Chạy lần lượt từng lần chạm trên mâm. full và refused là cờ của LẦN CHẠM CUỐI, không bao giờ cùng true (SK-072 A):
//   chạm món đang trên mâm → bỏ ra, cả hai tắt; chạm món mới thuộc nhóm limit → bị từ chối (refused, mâm không đổi),
//   xét TRƯỚC chỗ trống; chạm món mới thường khi mâm đã đủ capacity → full; thêm được món → cả hai tắt.
// has_limited = trên mâm có món limit: từ SK-072 chỉ xảy ra khi mâm ban đầu (tray) đã có món đó.
// Luật đạt theo block.success_when (SK-072 B): fill_no_limit = đủ capacity món, không món limit, missing luôn [];
//   mọi giá trị khác (all_required_and_no_limit, hay giá trị lạ) = mỗi nhóm required có món và không món limit.
// Ưu tiên lời nhắn: balanced (khi success, kể cả refused/full, T2 SK-012) > has_limited khi refused > full >
//   has_limited khi mâm có món limit > start khi mâm rỗng > start (fill_no_limit) | missing.<nhóm required đầu theo groups>.
// Dữ liệu hỏng trả lỗi, không đoán (T4).
export function buildTray(block, tray, taps) {
  const groupOf = new Map(block.items.map((i) => [i.key, i.group]));
  if ([...tray, ...taps].some((k) => !groupOf.has(k))) return { error: 'unknown_item' };
  if (new Set(tray).size !== tray.length || tray.length > block.capacity) return { error: 'invalid_tray' };
  const roleOf = new Map(block.groups.map((g) => [g.key, g.role]));
  const isLimit = (k) => roleOf.get(groupOf.get(k)) === 'limit';
  let cur = [...tray];
  let full = false;
  let refused = false;
  for (const k of taps) {
    if (cur.includes(k)) { cur = cur.filter((x) => x !== k); full = false; refused = false; }
    else if (isLimit(k)) { refused = true; full = false; }
    else if (cur.length >= block.capacity) { full = true; refused = false; }
    else { cur.push(k); full = false; refused = false; }
  }
  const fill = block.success_when === 'fill_no_limit';
  const present = new Set(cur.map((k) => groupOf.get(k)));
  const missing = fill ? [] : block.groups.filter((g) => g.role === 'required' && !present.has(g.key)).map((g) => g.key);
  const hasLimited = block.groups.some((g) => g.role === 'limit' && present.has(g.key));
  const success = !hasLimited && (fill ? cur.length === block.capacity : missing.length === 0);
  let message;
  if (success) message = 'balanced';
  else if (refused) message = 'has_limited';
  else if (full) message = 'full';
  else if (hasLimited) message = 'has_limited';
  else if (cur.length === 0 || fill) message = 'start';
  else message = `missing.${missing[0]}`;
  return { tray: cur, full, refused, missing, has_limited: hasLimited, success, message };
}

// ---------------------------------------------------------------- sort_into_groups (SK-071)
// Chơi Explorer: bé chạm một thẻ (nhấc lên) rồi chạm một giỏ, hoặc kéo thẻ thả vào giỏ.
// Luật cốt lõi (Duy 25/11): thẻ sai KHÔNG bao giờ vào giỏ; thẻ đã vào giỏ bị khoá, không có cách bỏ ra;
// giỏ không giới hạn số thẻ; mọi thẻ đều có đúng một giỏ nên bé không bao giờ kẹt.
// Một hành động (actions[]) là một trong ba dạng: {pick: thẻ} · {basket: giỏ} · {drag: thẻ, to: giỏ|null}.
// Lời nhắn mô tả hành động cuối (SK-071/T2): done thắng tất cả > right.<giỏ> | wrong.<thẻ> | pick.<thẻ> |
//   locked.<thẻ> | shelf.<thẻ> | pick_first | start (chưa có hành động nào).
// hinted (SK-071/T3) = các thẻ chưa xếp đã sai ≥ rules.max_tries lần: giỏ đúng của thẻ đó sáng lên.
// Dữ liệu hỏng trả lỗi, không đoán (SK-071/T4).
export function sortIntoGroups(block, placed, held, actions, rules) {
  const groupOf = new Map(block.items.map((i) => [i.key, i.group]));
  const groupKeys = new Set(block.groups.map((g) => g.key));
  const itemsIn = [...placed.map((p) => p.item), ...(held === null ? [] : [held]),
    ...actions.flatMap((a) => ('pick' in a ? [a.pick] : 'drag' in a ? [a.drag] : []))];
  if (itemsIn.some((k) => !groupOf.has(k))) return { error: 'unknown_item' };
  const groupsIn = [...placed.map((p) => p.group),
    ...actions.flatMap((a) => ('basket' in a ? [a.basket] : 'drag' in a && a.to !== null ? [a.to] : []))];
  if (groupsIn.some((k) => !groupKeys.has(k))) return { error: 'unknown_group' };
  if (new Set(placed.map((p) => p.item)).size !== placed.length) return { error: 'invalid_placed' };
  if (placed.some((p) => groupOf.get(p.item) !== p.group)) return { error: 'invalid_placed' };
  if (held !== null && placed.some((p) => p.item === held)) return { error: 'invalid_placed' };

  const cur = placed.map((p) => ({ item: p.item, group: p.group }));
  const isPlaced = (k) => cur.some((p) => p.item === k);
  const wrong = new Map();
  let hold = held;
  let message = 'start';
  const drop = (group) => { // thả thẻ đang nhấc vào một giỏ
    if (hold === null) { message = 'pick_first'; return; }
    const card = hold;
    hold = null;
    if (groupOf.get(card) === group) { cur.push({ item: card, group }); message = `right.${group}`; }
    else { wrong.set(card, (wrong.get(card) ?? 0) + 1); message = `wrong.${card}`; }
  };
  for (const a of actions) {
    if ('pick' in a) {
      if (isPlaced(a.pick)) message = `locked.${a.pick}`; // thẻ trong giỏ chỉ đọc lại tên, không nhấc ra
      else { hold = a.pick; message = `pick.${a.pick}`; }
    } else if ('basket' in a) {
      drop(a.basket);
    } else {
      if (isPlaced(a.drag)) { message = `locked.${a.drag}`; continue; } // kéo thẻ trong giỏ: không nhấc ra được
      hold = a.drag;
      if (a.to === null) { hold = null; message = `shelf.${a.drag}`; } // thả ra ngoài giỏ: về kệ, không tính sai
      else drop(a.to);
    }
  }
  const done = cur.length === block.items.length;
  if (done) message = 'done';
  const hinted = block.items.map((i) => i.key)
    .filter((k) => !isPlaced(k) && (wrong.get(k) ?? 0) >= rules.max_tries);
  const wrongCounts = {};
  for (const i of block.items) if (wrong.has(i.key)) wrongCounts[i.key] = wrong.get(i.key);
  return { placed: cur, held: hold, wrong_counts: wrongCounts, hinted, done, message };
}

// ---------------------------------------------------------------- key_point_pictures (SK-069 mục 7)
// Bản chép sang JS của KeyPointPictures.match (apps/ios/Packages/SKKit/Sources/LessonPlayer/LessonRecap.swift,
// dòng 118–188 ở commit 8363323). Dùng để tester kiểm vector; TypeScript của content-cli và Swift phải ra
// cùng kết quả. Trả về chỉ số ô Học của từng ý chính (null khi hết ô).
export const KEY_POINT_STOP_WORDS = new Set((
  'the a an and or but of to in on at by for with from is are was were be been it its this '
  + 'that these those your our you we they them their there here some many very just more most '
  + 'also only can could will would than then when what which who how why not no yes all each '
  + 'every other another into out over under too like have has had do does did one two three four five'
).split(' '));

export function keyPointStem(word) {
  for (const ending of ['ies', 'es', 's', 'ed', 'ing']) {
    if (word.endsWith(ending) && word.length - ending.length >= 3) {
      word = word.slice(0, word.length - ending.length) + (ending === 'ies' ? 'y' : '');
      break;
    }
  }
  if (word.endsWith('e') && word.length > 3) word = word.slice(0, -1);
  return word;
}

export function keyPointWords(text) {
  const out = new Set();
  let cur = '';
  const flush = () => {
    if (cur.length > 2 && !KEY_POINT_STOP_WORDS.has(cur)) out.add(keyPointStem(cur));
    cur = '';
  };
  for (const ch of text.toLowerCase()) {
    if (ch.length === 1 && ch >= 'a' && ch <= 'z') cur += ch;
    else flush();
  }
  flush();
  return out;
}

export function keyPointScores(keyPoints, groups) {
  const pointWords = keyPoints.map(keyPointWords);
  const groupWords = groups.map((g) => keyPointWords(`${g.label} ${g.sentence}`));
  return pointWords.map((p) => groupWords.map((g) => [...p].filter((w) => g.has(w)).length));
}

export function keyPointPictures(keyPoints, groups) {
  const scores = keyPointScores(keyPoints, groups);
  const own = (i) => (i < groups.length ? scores[i][i] : 0);
  const pairs = [];
  for (let i = 0; i < keyPoints.length; i++) {
    for (let j = 0; j < groups.length; j++) {
      if (scores[i][j] >= 2 && (j === i || scores[i][j] > own(i))) pairs.push({ score: scores[i][j], i, j });
    }
  }
  // Thứ tự lấy cặp: điểm cao trước, rồi |i − j| nhỏ trước, rồi i nhỏ trước, rồi j LỚN trước.
  pairs.sort((a, b) => (b.score - a.score) || (Math.abs(a.i - a.j) - Math.abs(b.i - b.j)) || (a.i - b.i) || (b.j - a.j));
  const result = new Array(keyPoints.length).fill(null);
  const used = new Set();
  for (const p of pairs) {
    if (result[p.i] === null && !used.has(p.j)) { result[p.i] = p.j; used.add(p.j); }
  }
  for (let i = 0; i < keyPoints.length; i++) {
    if (result[i] !== null) continue;
    let j = i < groups.length && !used.has(i) ? i : groups.findIndex((_, k) => !used.has(k));
    if (j === -1) j = null;
    result[i] = j;
    if (j !== null) used.add(j);
  }
  return result;
}

// Cảnh báo key_point_picture của validate (SK-069 mục 7, Quyết định 5 và 8). Không phải kết quả của match:
// cả hai cảnh báo tính trên ma trận điểm S của bước 2, nên validate báo được cả khi match vẫn phát ô cho mọi ý.
//   no_shared_words: chỉ số ý chính i (tính từ 0) mà max_j S[i][j] < 2.
//   same_best_group: các ô mà từ hai ý chính trở lên cùng nhắm tới. "Ô tốt nhất" của ý i là ô j của cặp (i, j)
//   đứng đầu danh sách cặp đã lọc và sắp ở bước 3 của match (điểm ≥ 2 và (j = i hoặc điểm > S[i][i]);
//   sắp theo điểm giảm, |i − j| tăng, j giảm). Ý không có cặp nào thì không xét.
export function keyPointWarningsFromScores(scores) {
  const noShared = [];
  const best = [];
  scores.forEach((row, i) => {
    if (!row.some((s) => s >= 2)) noShared.push(i);
    const own = i < row.length ? row[i] : 0;
    const pairs = [];
    row.forEach((s, j) => { if (s >= 2 && (j === i || s > own)) pairs.push({ s, j }); });
    pairs.sort((a, b) => (b.s - a.s) || (Math.abs(i - a.j) - Math.abs(i - b.j)) || (b.j - a.j));
    best.push(pairs.length ? pairs[0].j : null);
  });
  const byGroup = new Map();
  best.forEach((j, i) => { if (j !== null) byGroup.set(j, [...(byGroup.get(j) ?? []), i]); });
  const same = [...byGroup.entries()].filter(([, ids]) => ids.length >= 2)
    .sort((a, b) => a[0] - b[0]).map(([group, ids]) => ({ group, key_points: ids }));
  return { no_shared_words: noShared, same_best_group: same };
}

export function keyPointWarnings(keyPoints, groups) {
  return keyPointWarningsFromScores(keyPointScores(keyPoints, groups));
}

// ---------------------------------------------------------------- bảng gọi theo suite
export const SUITES = {
  'item-scoring': (input, rules) => scoreItem(input.item, input.tries, rules),
  'lesson-score': (input) => scoreLesson(input.quiz_results, input.warmup_results),
  stars: (input, rules) => computeStars(input.attempts, rules),
  streak: (input, rules) => computeStreak(input.studied_dates, input.today, rules),
  'local-date': (input) => localDate(input.completed_at, input.timezone),
  'warmup-selection': (input, rules) => selectWarmup(input.history, input.current_lesson, input.today, rules),
  'build-tray': (input) => buildTray(input.block, input.tray, input.taps),
  'sort-into-groups': (input, rules) => sortIntoGroups(input.block, input.placed, input.held, input.actions, rules),
  'key-point-pictures': (input) => keyPointPictures(input.key_points, input.groups),
};
