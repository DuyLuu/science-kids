// Bản cài tham chiếu (oracle) của luật chấm v1, chỉ để tester chạy thử vector.
// KHÔNG phải engine sản phẩm: engine thật viết bằng Swift/Kotlin/SQL ở sprint 1–2 và phải qua
// cùng bộ vector này. Nếu vector và file này lệch nhau thì một trong hai sai — sửa theo luật
// trong SK-003 (D1–D6, T1–T6 của SK-003), không sửa vector cho khớp code.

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
    case 'arrange_board': {
      // SK-080 đợt 1 (Duy 29/11 sáng, quyết định 3): câu ráp hình chấm hai tầng. Tầng bảng
      // (arrangeBoard) đã quyết đúng/sai của mỗi lần bấm Kiểm tra, nên lần thử chỉ mang kết quả đó:
      // {"value": true} = lần chấm ấy đúng hết. Không chấm lại bảng ở đây ("không viết lại luật điểm").
      if (typeof t.value !== 'boolean') return INVALID;
      return { correct: t.value };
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

// build_tray (SK-012, SK-072) bỏ ở SK-078 (28/11): khay rút khỏi gói và app, vector build-tray.json đã xoá.

// ---------------------------------------------------------------- sort_into_groups (SK-071)
// Chơi Explorer: bé chạm một thẻ (nhấc lên) rồi chạm một giỏ, hoặc kéo thẻ thả vào giỏ.
// Luật cốt lõi (Duy 25/11): thẻ sai KHÔNG bao giờ vào giỏ; thẻ đã vào giỏ bị khoá, không có cách bỏ ra;
// giỏ không giới hạn số thẻ; mọi thẻ đều có đúng một giỏ nên bé không bao giờ kẹt.
// Một hành động (actions[]) là một trong ba dạng: {pick: thẻ} · {basket: giỏ} · {drag: thẻ, to: giỏ|null}.
// Lời nhắn mô tả hành động cuối (SK-071/T2): done thắng tất cả > right.<giỏ> | wrong.<thẻ> | pick.<thẻ> |
//   locked.<thẻ> | shelf.<thẻ> | pick_first | start (chưa có hành động nào).
// hinted (SK-071/T3) = các thẻ chưa xếp đã sai ≥ rules.max_tries lần: giỏ đúng của thẻ đó sáng lên.
// Dữ liệu hỏng trả lỗi, không đoán (SK-071/T4).
//
// SK-071 bước 2 (Duy 28/11, đề xuất 9.2 "từng giỏ một"): rules.play_mode = 'one_group_at_a_time' đổi luật chơi,
// KHÔNG đổi nội dung bài (block giữ nguyên hình dạng). Vắng khoá, hay 'all_at_once' (trước 29/11 gọi là 'free'), là chế độ trên.
// Chế độ mới (T5–T8, xem README mục sort-into-groups):
//   - current_group = giỏ đầu tiên theo thứ tự block.groups còn thẻ chưa xếp (null khi xong); chỉ chế độ này trả khoá đó;
//   - một chạm là một quyết định: pick xếp luôn vào giỏ đang mở, không có bước nhấc lên nên held luôn null;
//   - lời nhắn mới placed.<thẻ> (xếp đúng, app đọc tên hình) và group_done.<giỏ vừa đóng>; không dùng pick.<thẻ>, right.<giỏ>;
//   - hinted đếm lần sai CỘNG DỒN TRONG GIỎ đang mở (đặt lại khi mở giỏ khác), sáng mọi thẻ đúng chưa xếp của giỏ đó;
//   - kéo thả ra ngoài, hay vào giỏ không phải giỏ đang mở: thẻ về kệ (shelf.<thẻ>), KHÔNG tính lần sai.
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
  const wrongCountsOf = () => {
    const out = {};
    for (const i of block.items) if (wrong.has(i.key)) out[i.key] = wrong.get(i.key);
    return out;
  };

  // ------------------------------------------------ chế độ "từng giỏ một" (SK-071 bước 2, đề xuất 9.2)
  if ((rules.play_mode ?? 'all_at_once') === 'one_group_at_a_time') {
    const openGroup = () => block.groups.map((g) => g.key)
      .find((g) => block.items.some((i) => i.group === g && !isPlaced(i.key))) ?? null;
    let current = openGroup();
    let groupWrong = 0; // lần sai cộng dồn trong giỏ đang mở; về 0 khi mở giỏ khác (T7)
    let message = 'start';
    const place = (card) => {
      if (isPlaced(card)) { message = `locked.${card}`; return; } // thẻ trong giỏ: chỉ đọc lại tên
      if (groupOf.get(card) === current) {
        cur.push({ item: card, group: current });
        const next = openGroup();
        if (next !== current) { // giỏ vừa đủ: đóng lại, khen ngắn, giỏ kế mở
          const closed = current;
          current = next;
          groupWrong = 0;
          message = next === null ? 'done' : `group_done.${closed}`;
        } else message = `placed.${card}`; // app đọc tên hình
      } else { // thẻ không thuộc giỏ đang mở: lắc, về kệ, linh vật đọc feedback của thẻ
        wrong.set(card, (wrong.get(card) ?? 0) + 1);
        groupWrong += 1;
        message = `wrong.${card}`;
      }
    };
    for (const a of actions) {
      if ('pick' in a) place(a.pick); // chạm hình là một quyết định luôn: không có bước nhấc lên
      else if ('basket' in a) message = 'pick_first'; // chạm giỏ: nhắc bé chạm một hình, không tính sai
      else if (isPlaced(a.drag)) message = `locked.${a.drag}`;
      else if (a.to === null || a.to !== current) message = `shelf.${a.drag}`; // ra ngoài, hay vào giỏ đã đóng
      else place(a.drag);
    }
    const done = cur.length === block.items.length;
    if (done) message = 'done';
    const hinted = (current !== null && groupWrong >= rules.max_tries)
      ? block.items.filter((i) => i.group === current && !isPlaced(i.key)).map((i) => i.key)
      : [];
    return { placed: cur, held: null, wrong_counts: wrongCountsOf(), hinted, current_group: current, done, message };
  }

  // ------------------------------------------------ chế độ all_at_once (mọi giỏ mở cùng lúc)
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
  return { placed: cur, held: hold, wrong_counts: wrongCountsOf(), hinted, done, message };
}

// ---------------------------------------------------------------- arrange_board (SK-080 đợt 0)
// Ráp "hình tư duy": bé chạm thẻ trong kho rồi đặt vào ô trên bảng. Một dạng, bốn layout của đợt 1
// (row, cycle, axis, stack); mỗi ô có đúng một thẻ đúng (chấm như order_sequence).
// Hai chế độ, lấy từ rules.arrange_mode (SK-080 Hình dạng, quyết định 11):
//   - one_slot_at_a_time (Explorer): ô sáng lần lượt; thẻ sai nảy về kho, không bao giờ nằm trên bảng;
//     sai đủ max_tries lần Ở CÙNG MỘT Ô thì thẻ đúng sáng trong kho (hinted); không nút Xong, không bỏ thẻ ra.
//   - check_all (Discoverer, Scientist; mặc định khi vắng khoá): đặt và đổi chỗ thoải mái, nút Kiểm tra;
//     chấm lần 1 khoá ô đúng và trả thẻ sai về kho (SK-047); hết max_tries lần chấm thì kết thúc (revealed).
// Lựa chọn tạm của tester SK-080/T1–T11 (mục "Vector đợt 0 (tester 29/11)" của ticket), dev chốt khi làm đợt 1.
export function arrangeBoard(block, placed, actions, rules) {
  const slotKeys = block.slots.map((s) => s.key);
  const answerOf = new Map(block.slots.map((s) => [s.key, s.answer]));
  const cardKeys = new Set(block.cards.map((c) => c.key));
  const fixed = block.fixed ?? [];
  const mode = rules.arrange_mode ?? 'check_all'; // T7

  // T11: thứ tự kiểm lỗi — cycle_needs_fixed, rồi khoá lạ, rồi trạng thái khởi đầu hỏng.
  if (block.layout === 'cycle' && fixed.length === 0) return { error: 'cycle_needs_fixed' }; // quyết định 7
  const slotsIn = [...Object.keys(placed), ...fixed,
    ...(block.arrows ?? []).flatMap((a) => [a.from, a.to]),
    ...actions.flatMap((a) => [...(a.to === undefined ? [] : [a.to]), ...('take' in a ? [a.take] : [])])];
  if (slotsIn.some((k) => !answerOf.has(k))) return { error: 'unknown_slot' };
  const cardsIn = [...Object.values(placed), ...block.slots.map((s) => s.answer),
    ...actions.flatMap((a) => ('card' in a ? [a.card] : []))];
  if (cardsIn.some((k) => !cardKeys.has(k))) return { error: 'unknown_card' };
  const vals = Object.values(placed);
  if (new Set(vals).size !== vals.length) return { error: 'invalid_placed' }; // một thẻ ở hai ô
  if (Object.keys(placed).some((k) => fixed.includes(k))) return { error: 'invalid_placed' }; // T10: ô mốc không nằm ở input

  // T2: thứ tự ô trên bảng là thứ tự slots[] (row, axis trái → phải; stack trên → xuống);
  // cycle bắt đầu ngay sau ô mốc đầu tiên rồi vòng lại.
  const order = block.layout === 'cycle'
    ? (() => { const i = slotKeys.findIndex((k) => fixed.includes(k)); return [...slotKeys.slice(i + 1), ...slotKeys.slice(0, i + 1)]; })()
    : slotKeys;

  const board = new Map(); // ô → thẻ đang nằm trên bảng
  for (const k of slotKeys) if (fixed.includes(k)) board.set(k, answerOf.get(k)); // ô mốc hiện từ đầu
  for (const [k, c] of Object.entries(placed)) board.set(k, c);
  const locked = new Set(fixed);
  const wrong = new Map();
  let tries = 0;
  let done = false;
  let message = 'start';
  let hinted = [];
  const result = () => ({
    placed: Object.fromEntries(slotKeys.filter((k) => board.has(k)).map((k) => [k, board.get(k)])),
    locked: slotKeys.filter((k) => locked.has(k)),
    wrong_counts: Object.fromEntries(block.cards.map((c) => c.key).filter((k) => wrong.has(k)).map((k) => [k, wrong.get(k)])),
    hinted,
    tries,
    done,
    message,
  });
  const slotOf = (card) => slotKeys.find((k) => board.get(k) === card);

  // ------------------------------------------------ Explorer: từng ô một (mục 9.3)
  if (mode === 'one_slot_at_a_time') {
    for (const [k, c] of Object.entries(placed)) if (answerOf.get(k) !== c) return { error: 'invalid_placed' }; // thẻ sai không bao giờ trên bảng
    const seq = order.filter((k) => !fixed.includes(k));
    const filled = seq.map((k) => board.has(k));
    const hole = filled.indexOf(false);
    if (hole >= 0 && filled.slice(hole).some(Boolean)) return { error: 'invalid_placed' }; // ô đã điền phải là tiền tố
    for (const k of Object.keys(placed)) locked.add(k);
    let current = seq.find((k) => !board.has(k)) ?? null;
    let slotWrong = 0; // T5: đếm sai cộng dồn TRONG ô đang sáng, về 0 khi sang ô khác
    for (const a of actions) {
      if (done) continue; // T9
      if ('check' in a) { message = 'no_check'; continue; } // không có nút Xong
      if ('take' in a) { message = 'no_take'; continue; } // không bỏ thẻ ra, không đổi chỗ
      if (a.to !== undefined && a.to !== current) { // ô chưa tới lượt là lỗ lõm, không nhận chạm
        message = fixed.includes(a.to) ? `fixed.${a.to}` : `closed.${a.to}`;
        continue;
      }
      const at = slotOf(a.card);
      if (at !== undefined) { message = fixed.includes(at) ? `fixed.${at}` : `closed.${at}`; continue; }
      if (current !== null && answerOf.get(current) === a.card) {
        board.set(current, a.card);
        locked.add(current);
        slotWrong = 0;
        current = seq.find((k) => !board.has(k)) ?? null;
        message = current === null ? 'done' : `placed.${a.card}`;
        if (current === null) done = true;
      } else { // thẻ nảy về kho, không dấu sai, chỉ đếm
        wrong.set(a.card, (wrong.get(a.card) ?? 0) + 1);
        slotWrong += 1;
        message = `wrong.${a.card}`;
      }
    }
    if (current === null) { done = true; message = 'done'; }
    hinted = (current !== null && slotWrong >= rules.max_tries) ? [answerOf.get(current)] : [];
    return result();
  }

  // ------------------------------------------------ Discoverer, Scientist: ráp rồi chấm
  for (const a of actions) {
    if (done) continue; // T9
    if ('check' in a) {
      const open = slotKeys.filter((k) => !locked.has(k));
      if (open.some((k) => !board.has(k))) { message = 'fill_all'; continue; } // nút mờ, không tính một lần chấm
      tries += 1;
      for (const k of open) {
        const c = board.get(k);
        if (c === answerOf.get(k)) locked.add(k); // ô đúng khoá lại
        else { board.delete(k); wrong.set(c, (wrong.get(c) ?? 0) + 1); } // thẻ sai về kho (SK-047)
      }
      if (locked.size === slotKeys.length) { done = true; message = 'done'; }
      else if (tries >= rules.max_tries) { done = true; message = 'revealed'; } // T8: hết lượt, app hiện đáp án từ slots[].answer
      else message = 'check_partial';
      continue;
    }
    if ('take' in a) {
      if (fixed.includes(a.take)) { message = `fixed.${a.take}`; continue; }
      if (locked.has(a.take)) { message = `closed.${a.take}`; continue; }
      if (!board.has(a.take)) { message = `empty.${a.take}`; continue; }
      message = `took.${board.get(a.take)}`;
      board.delete(a.take);
      continue;
    }
    if (a.to === undefined) { message = 'pick_slot'; continue; } // mới nhấc thẻ, chưa chọn ô
    if (fixed.includes(a.to)) { message = `fixed.${a.to}`; continue; }
    if (locked.has(a.to)) { message = `closed.${a.to}`; continue; }
    const from = slotOf(a.card);
    if (from !== undefined) {
      if (fixed.includes(from)) { message = `fixed.${from}`; continue; }
      if (locked.has(from)) { message = `closed.${from}`; continue; }
      board.delete(from); // thẻ rời ô cũ
    }
    if (board.has(a.to)) board.delete(a.to); // thẻ cũ của ô đích về kho
    board.set(a.to, a.card);
    message = `placed.${a.card}`;
  }
  return result(); // T6: check_all không tự sáng, hinted luôn rỗng
}

// ------------------------------------------------- score_arrange_item (SK-080 đợt 1, nối hai tầng)
// Câu quiz format arrange_board. Duy chốt 29/11 sáng (quyết định 3): arrangeBoard lo TRẠNG THÁI BẢNG
// (khoá ô, thẻ về kho, tries, done, revealed) với rules.max_tries; khi done thì câu ĐÚNG nếu
// message là 'done' và SAI nếu 'revealed'; kết quả đó vào scoreItem như mọi câu (sao, xp_per_correct).
// Luật điểm nằm nguyên ở scoreItem (D1: chỉ lần thử 1 có điểm), hàm này chỉ là chỗ nối:
//   - một lần bấm Kiểm tra CÓ CHẤM = một lần thử của scoreItem (bấm khi bảng chưa đủ là fill_all,
//     không tính, nên không thành lần thử);
//   - mọi lần chấm trừ lần cuối là sai (nếu đúng thì màn đã dừng ở đó);
//   - lần cuối đúng khi message là 'done'.
// Lỗi của tầng bảng truyền thẳng lên. Bảng chưa xong thì câu chưa được chấm: board_not_done.
export function scoreArrangeItem(block, actions, rules) {
  const board = arrangeBoard(block, {}, actions, rules);
  if (board.error) return { error: board.error };
  if (!board.done) return { error: 'board_not_done' };
  const tries = [];
  for (let i = 0; i < board.tries; i++) tries.push({ value: i === board.tries - 1 && board.message === 'done' });
  const score = scoreItem({ format: 'arrange_board' }, tries, rules);
  if (score.error) return { error: score.error };
  return { board_message: board.message, board_tries: board.tries, ...score };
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
// ---------------------------------------------------------------- compute_xp (SK-101)
// B4.4: xp_per_correct × điểm quiz, xp_game_complete khi xong Chơi, xp_lesson_complete khi đủ 6 câu.
// SK-101 D6: câu hỏi mở không chấm, không vào sao; bé xem câu trả lời mẫu thì cộng xp_open_response
// (thiếu khoá = 0), không phụ thuộc số ý tự đánh dấu.
// SK-101 pm Q2 (02/12): thí nghiệm tại nhà tới bước Giải thích thì cộng xp_experiment (thiếu khoá = 0);
// "Làm sau" hay bài không có thí nghiệm thì experiment_done = false, 0 XP; không phụ thuộc điểm quiz.
export function computeXp(score, gameCompleted, open, experimentDone, rules) {
  if (open) {
    if (open.points_checked > open.points_total || (open.revealed && !score.completed)) return { error: 'invalid_open_response' };
  }
  const correct = Math.max(0, score.correct) * rules.xp_per_correct;
  const game = gameCompleted ? rules.xp_game_complete : 0;
  const lesson = score.completed ? rules.xp_lesson_complete : 0;
  const openXp = open?.revealed ? (rules.xp_open_response ?? 0) : 0;
  const experiment = experimentDone ? (rules.xp_experiment ?? 0) : 0;
  return { correct, game_complete: game, lesson_complete: lesson, open_response: openXp, experiment, total: correct + game + lesson + openXp + experiment };
}

export const SUITES = {
  'item-scoring': (input, rules) => scoreItem(input.item, input.tries, rules),
  'lesson-score': (input) => scoreLesson(input.quiz_results, input.warmup_results),
  stars: (input, rules) => computeStars(input.attempts, rules),
  streak: (input, rules) => computeStreak(input.studied_dates, input.today, rules),
  'local-date': (input) => localDate(input.completed_at, input.timezone),
  'warmup-selection': (input, rules) => selectWarmup(input.history, input.current_lesson, input.today, rules),
  'sort-into-groups': (input, rules) => sortIntoGroups(input.block, input.placed, input.held, input.actions, rules),
  'arrange-board': (input, rules) => arrangeBoard(input.block, input.placed, input.actions, rules),
  'arrange-board-scoring': (input, rules) => scoreArrangeItem(input.block, input.actions, rules),
  'key-point-pictures': (input) => keyPointPictures(input.key_points, input.groups),
  'lesson-xp': (input, rules) => computeXp(input.score, input.game_completed, input.open_response, input.experiment_done, rules),
};
