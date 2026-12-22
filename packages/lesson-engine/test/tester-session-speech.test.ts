// SK-201, tester: phần vector chung không phủ (phiên học, lời đọc), đối chiếu với iOS.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as engine from "../src/index.ts";
import type { AgeGroup, SessionState, SpeechContext, VoiceMode } from "../src/index.ts";
import { ATTEMPT, later, lessonOf, playStep, playUntil, rightTry, run, start, wrongTry } from "./helpers.ts";

const AGES = ["explorer", "discoverer", "scientist"] as const;
const OTHER = "00000000-0000-4000-8000-000000000002";
const at = (name: string, index?: number) => (s: SessionState) =>
  s.progress.step.name === name && (index === undefined || (s.progress.step as { index?: number }).index === index);
const line = (key: string) => ({ en: key, vi: key, audio: { en: `${key}.en`, vi: `${key}.vi` } });
const ctx = (voice: VoiceMode): SpeechContext => ({ voice, line });
const texts = (u: engine.Utterance | null) => u?.clips.map((c) => c.text) ?? null;

function deepFreeze<T>(value: T): T {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value);
    Object.values(value).forEach(deepFreeze);
  }
  return value;
}

test("reduce không sửa state cũ tại chỗ (chạy trọn ba bài trên state đóng băng)", () => {
  for (const age of AGES) {
    let state = deepFreeze(start(age));
    while (state.progress.step.name !== "reward") state = deepFreeze(playStep(state));
    assert.ok(state.summary);
  }
});

test("ba nhóm tuổi, ba chế độ giọng: mỗi bước chỉ có clip đúng tiếng, tải trước đủ clip tự đọc", () => {
  for (const age of AGES) {
    for (const voice of ["en", "vi", "both"] as const) {
      let state = start(age);
      while (state.progress.step.name !== "reward") {
        const u = engine.autoplayUtterance(state, ctx(voice));
        const preload = new Set(engine.clipsToPreload(state, ctx(voice)).map((c) => c.hash));
        const where = `${age} ${voice} ${state.progress.step.name}`;
        for (const clip of u?.clips ?? []) {
          assert.ok(voice === "both" || clip.language === voice, where);
          assert.ok(preload.has(clip.hash), `${where}: chưa tải trước ${clip.text}`);
        }
        state = playStep(state);
      }
    }
  }
});

test("phản hồi quiz: mọi câu của ba bài, sai rồi hết lượt, đúng", () => {
  for (const age of AGES) {
    let state = start(age);
    while (state.progress.step.name !== "recap") {
      const q = engine.currentQuestion(state);
      if (q) {
        const { phase, item, index } = q;
        let after = run(state, { type: "submit", phase, key: item.key, try: wrongTry(item) });
        let status = engine.questionStatus(after, phase, item);
        if (status.kind === "retry") {
          assert.deepEqual(engine.resultUtterance(item, status, ctx("en"))!.id, `retry.${item.key}`);
          assert.equal(texts(engine.resultUtterance(item, status, ctx("en")))!.at(-1), item.hint.en);
          after = run(after, { type: "submit", phase, key: item.key, try: wrongTry(item) });
          status = engine.questionStatus(after, phase, item);
        }
        assert.ok(status.kind === "done" && !status.correct, `${age} ${index} ${item.key}`);
        assert.equal(engine.resultUtterance(item, status, ctx("en"))!.id, `explanation.${item.key}.wrong`);
        assert.equal(texts(engine.resultUtterance(item, status, ctx("en")))!.at(-1), item.explanation_wrong.en);
        const right = run(state, { type: "submit", phase, key: item.key, try: rightTry(item) });
        const done = engine.questionStatus(right, phase, item);
        assert.deepEqual(texts(engine.resultUtterance(item, done, ctx("en"))), [item.explanation_correct.en]);
        assert.equal(engine.answerUtterance(right, phase, item, null, ctx("en")).id, `answer.${item.key}.1`);
      }
      state = playStep(state);
    }
  }
});

test("Explorer từng giỏ: id và lời sau mỗi lần chạm (LessonSession.sortOneBasketUtterance)", () => {
  let state = playUntil(start("explorer"), at("play"));
  const sort = state.content.sort!;
  const first = engine.sortOpenGroup(state)!.key;
  const wrong = sort.items.find((i) => i.group !== first)!;
  for (const n of [1, 2]) {
    state = run(state, { type: "sort_move", move: { pick: wrong.key } });
    assert.equal(engine.sortMoveUtterance(state, ctx("en"))!.id, `play.sort.wrong.${wrong.key}.${n}`);
    assert.equal(engine.sortBubbleUtterance(state, ctx("en")).id, `play.sort.wrong.${wrong.key}.${n}`);
  }
  assert.ok(state.sort!.board.hinted.length > 0);
  state = run(state, { type: "sort_move", move: { drag: wrong.key, to: null } });
  assert.equal(engine.sortMoveUtterance(state, ctx("en")), null, "thả ra ngoài: im");
  while (engine.sortOpenGroup(state)?.key === first) {
    const card = sort.items.find((i) => i.group === first && !state.sort!.board.placed.some((p) => p.item === i.key))!;
    state = run(state, { type: "sort_move", move: { pick: card.key } });
  }
  assert.equal(engine.sortMoveUtterance(state, ctx("en"))!.id, `play.sort.group_done.${first}`);
  state = run(state, { type: "sort_ask_open_basket" });
  const next = engine.sortOpenGroup(state)!;
  assert.equal(engine.sortOneBasketLine(state, ctx("en"))!.kind, "pick_group");
  const u = engine.sortOpenBasketUtterance(state, ctx("both"))!;
  assert.equal(u.id, `play.sort.open.${next.key}.0`);
  assert.deepEqual(u.clips.map((c) => c.language), ["en", "en", "vi", "vi"]);
});

test("bảng: từng ô (Explorer) và kiểm cả bảng (Discoverer)", () => {
  const lesson = structuredClone(lessonOf("explorer"));
  lesson.play = structuredClone(lessonOf("discoverer").play)!;
  let state = playUntil(start("explorer", {}, lesson), at("play"));
  const board = state.content.arrange!;
  const lit = engine.arrangeLitSlot(state)!;
  assert.equal(engine.autoplayUtterance(state, ctx("en"))!.clips.length, 2, "Explorer: prompt + start");
  const bad = board.slots.find((s) => s.key !== lit)!.answer;
  state = run(state, { type: "arrange_move", move: { card: bad } });
  assert.equal(engine.arrangeMoveUtterance(state, ctx("en"))!.id, `play.arrange.wrong.${bad}.1`);
  state = run(state, { type: "arrange_move", move: { card: board.slots.find((s) => s.key === lit)!.answer } });
  assert.match(engine.arrangeMoveUtterance(state, ctx("en"))!.id, /^play\.arrange\.placed\./);

  let two = playUntil(start("discoverer"), at("play"));
  const slots = two.content.arrange!.slots;
  slots.forEach((slot, i) => (two = run(two, { type: "arrange_move", move: { card: slots[(i + 1) % slots.length]!.answer, to: slot.key } })));
  const before = two.arrange!.board;
  two = run(two, { type: "arrange_move", move: { check: true } });
  assert.equal(engine.arrangeMoveUtterance(two, ctx("en"))!.id, "play.arrange.check_partial.1");
  const hints = engine.arrangeReturnedFeedback(two.content.arrange!, before, two.arrange!.board, "play.arrange", ctx("en"))!;
  assert.equal(hints.id, "play.arrange.hint.1");
  assert.equal(hints.clips.length, 3);
});

test("Tổng kết: đọc lần lượt 3 ý, trang 2 là ý sai, ý đúng, rồi mục tiêu", () => {
  for (const age of AGES) {
    const state = playUntil(start(age), at("recap"));
    assert.deepEqual(engine.recapReading(state, 0, ctx("en")).map((u) => u.id), [0, 1, 2].map((i) => `recap.key_point.${i}`));
    const myth = engine.lessonRecap(state).myth;
    assert.deepEqual(engine.recapReading(state, 1, ctx("en")).map((u) => u.id), myth ? ["recap.myth", "recap.objective"] : ["recap.objective"]);
  }
});

test("giọng vi mà gói không có clip tiếng Việt: không phát gì, không tải gì (LessonSpeechTests)", () => {
  const strip = (v: any): any => {
    if (Array.isArray(v)) return v.map(strip);
    if (!v || typeof v !== "object") return v;
    const o = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, strip(x)]));
    if (o.audio?.en) o.audio = { en: o.audio.en };
    return o;
  };
  for (const age of AGES) {
    let state = start(age, {}, strip(lessonOf(age)));
    while (state.progress.step.name !== "reward") {
      assert.deepEqual(engine.autoplayUtterance(state, { voice: "vi" })?.clips ?? [], []);
      assert.deepEqual(engine.clipsToPreload(state, { voice: "vi" }), []);
      state = playStep(state);
    }
  }
});

test("giỏ đã lưu mở lại đúng giỏ đang mở; thẻ không còn trong bài thì chơi lại", () => {
  let state = playUntil(start("explorer"), at("play"));
  const first = engine.sortOpenGroup(state)!.key;
  for (const card of state.content.sort!.items.filter((i) => i.group === first)) state = run(state, { type: "sort_move", move: { pick: card.key } });
  const again = start("explorer", { saved: structuredClone(state.progress) });
  assert.equal(again.sort!.board.current_group, engine.sortOpenGroup(state)!.key);
  const broken = start("explorer", { saved: { ...structuredClone(state.progress), sort_placed: [{ item: "gone", group: first }] } });
  assert.deepEqual(broken.sort!.board.placed, []);
});

test("qua nửa đêm theo múi giờ của bé: hai lượt cách 1 giây thành ngày khác, đủ 3 sao", () => {
  const finish = (attemptId: string, now: string, history: engine.AttemptRecord[]) => {
    // `advance` no longer skips an unfinished step: begin on the quiz.
    let s = start("discoverer", { attemptId, now, history, startAt: { name: "quiz", index: 0 } });
    while (s.progress.step.name !== "recap") {
      const q = engine.currentQuestion(s);
      if (q) s = run(s, { type: "submit", phase: q.phase, key: q.item.key, try: rightTry(q.item) }, now);
      s = run(s, { type: "advance" }, now);
    }
    return s.summary!;
  };
  const first = finish(ATTEMPT, "2026-12-22T16:59:59Z", []);
  const second = finish(OTHER, "2026-12-22T17:00:00Z", [first.record]);
  assert.deepEqual([first.record.local_date, second.record.local_date, second.stars.stars], ["2026-12-22", "2026-12-23", 3]);
});

test("bài dở đúng 7 ngày còn giữ, hơn 1 giây thì bỏ", () => {
  const saved = playUntil(start("discoverer"), at("quiz", 2)).progress;
  const id = (seconds: number) => start("discoverer", { attemptId: OTHER, saved, now: later(60 + 7 * 86400 + seconds) }).progress.attempt_id;
  assert.equal(saved.updated_at, "2026-12-22T08:01:00Z");
  assert.deepEqual([id(0), id(1)], [ATTEMPT, OTHER]);
});

test("gửi hai lần liền: câu đã xong, gợi ý, đoán cảnh, xem câu mẫu không đổi state", () => {
  let state = playUntil(start("discoverer"), at("quiz", 0));
  const { item } = engine.currentQuestion(state)!;
  state = run(state, { type: "mark_hint", phase: "quiz", key: item.key });
  assert.equal(run(state, { type: "mark_hint", phase: "quiz", key: item.key }), state);
  state = run(state, { type: "submit", phase: "quiz", key: item.key, try: rightTry(item) });
  assert.equal(run(state, { type: "submit", phase: "quiz", key: item.key, try: rightTry(item) }), state);
});

// ---- Lỗi tester nêu (đã sửa) ----

test("Explorer chạm sticker chỉ đọc tên (ExplorerRewardStep.swift:131)", () => {
  const state = start("explorer");
  assert.deepEqual(texts(engine.rewardUtterance(state, ctx("en"))), [state.lesson.reward.collectible!.name.en]);
});

test("câu gợi ý lần đầu của Chơi có trong APP_LINE_KEYS (content/ui-voice/strings.json)", () => {
  for (const key of ["first.sort", "again.sort", "first.sort_discoverer", "again.sort_discoverer"]) {
    assert.ok((engine.APP_LINE_KEYS as readonly string[]).includes(`lesson.play.hint.${key}`), key);
  }
});

test("bài dở hỏng (sort_placed: [null]) không được ném lỗi (AttemptStore.swift:275)", () => {
  const saved = playUntil(start("explorer"), at("quiz", 0)).progress;
  assert.doesNotThrow(() => start("explorer", { saved: { ...saved, sort_placed: [null] as any } }));
});

test("bài dở thiếu started_at thì mở bài mới, như iOS", () => {
  const saved: any = { ...playUntil(start("discoverer"), at("quiz", 2)).progress };
  delete saved.started_at;
  assert.equal(start("discoverer", { attemptId: OTHER, saved }).progress.attempt_id, OTHER);
});
