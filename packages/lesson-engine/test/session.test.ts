import assert from "node:assert/strict";
import { test } from "node:test";
import type { Lesson } from "@science-kids/content-schema";
import * as engine from "../src/index.ts";
import type { AgeGroup, SessionState } from "../src/index.ts";
import { ATTEMPT, fixture, later, lessonOf, NOW, playStep, playUntil, rightTry, run, start, wrongTry } from "./helpers.ts";

const names = (state: SessionState) => state.content.steps.map((s) => s.name);
const atEnd = (s: SessionState) => s.progress.step.name === "reward";
const atQuiz = (index: number) => (s: SessionState) => s.progress.step.name === "quiz" && s.progress.step.index === index;

const RECORD_KEYS = ["answers", "child_id", "completed_at", "content_version", "duration_s", "id", "lesson_id", "local_date", "max_score", "score", "stars", "started_at", "xp"];
const ANSWER_KEYS = ["answer", "correct", "hint_used", "item_id", "points", "slot", "tries"];

const EXPECTED: Record<AgeGroup, { steps: string[]; xp: number }> = {
  explorer: { steps: ["warmup", "warmup", "learn", "play", "quiz", "quiz", "quiz", "quiz", "quiz", "quiz", "recap", "reward"], xp: 0 },
  discoverer: { steps: ["warmup", "warmup", "warmup", "learn", "play", "quiz", "quiz", "quiz", "quiz", "quiz", "quiz", "recap", "reward"], xp: 90 },
  scientist: { steps: ["warmup", "warmup", "learn", "play", "experiment", "quiz", "quiz", "quiz", "quiz", "quiz", "quiz", "open_response", "recap", "reward"], xp: 110 },
};

for (const age of ["explorer", "discoverer", "scientist"] as const) {
  test(`a whole ${age} lesson: steps, score, stars, XP, record`, () => {
    let state = start(age, { contentVersion: "v-test" });
    assert.deepEqual(names(state), EXPECTED[age].steps);
    assert.deepEqual(state.content.skipped, []);
    state = playUntil(state, atEnd);

    const summary = state.summary!;
    assert.deepEqual(summary.score, { correct: 6, max: 6, completed: true });
    assert.equal(summary.stars.stars, 2);
    assert.equal(summary.xp.total, EXPECTED[age].xp);
    const record = summary.record;
    assert.deepEqual(Object.keys(record).sort(), RECORD_KEYS);
    assert.equal(record.id, ATTEMPT);
    assert.equal(record.lesson_id, lessonOf(age).id);
    assert.equal(record.content_version, "v-test");
    assert.equal(record.local_date, "2026-12-22");
    assert.equal(record.completed_at, "2026-12-22T08:01:00Z");
    assert.equal(record.duration_s, 60);
    assert.equal(record.xp, EXPECTED[age].xp);
    assert.deepEqual(record.answers.map((a) => a.slot), [1, 2, 3, 4, 5, 6]);
    assert.deepEqual(record.answers.map((a) => a.item_id), lessonOf(age).quiz.map((q) => q.id));
    for (const answer of record.answers) assert.deepEqual(Object.keys(answer).sort(), ANSWER_KEYS);
    assert.equal(engine.progressToSave(state), null);
    assert.equal(engine.lessonRecap(state).keyPoints.length, 3);
    // The same record on the way to the reward: scored once.
    assert.equal(run(state, { type: "advance" }, later(999)), state);
  });
}

test("same input, same output", () => {
  assert.deepEqual(playUntil(start("discoverer"), atEnd), playUntil(start("discoverer"), atEnd));
});

test("a later pass the next day makes the third star", () => {
  const first = playUntil(start("discoverer"), atEnd).summary!.record;
  const second = playUntil(
    start("discoverer", { attemptId: "00000000-0000-4000-8000-000000000001", now: "2026-12-23T08:00:00Z", history: [first] }),
    (s) => s.progress.step.name === "quiz",
  );
  const done = (function go(state: SessionState): SessionState {
    while (state.progress.step.name !== "recap") {
      const q = engine.currentQuestion(state);
      if (q) state = run(state, { type: "submit", phase: q.phase, key: q.item.key, try: rightTry(q.item) }, "2026-12-23T08:05:00Z");
      state = run(state, { type: "advance" }, "2026-12-23T08:05:00Z");
    }
    return state;
  })(second);
  assert.equal(done.summary!.stars.stars, 3);
});

function quizState(): SessionState {
  return playUntil(start("discoverer"), atQuiz(0));
}

test("wrong then right: no point, the question is correct", () => {
  let state = quizState();
  const { item } = engine.currentQuestion(state)!;
  state = run(state, { type: "submit", phase: "quiz", key: item.key, try: wrongTry(item) });
  assert.equal(engine.questionStatus(state, "quiz", item).kind, "retry");
  assert.equal(engine.canAdvance(state), false);
  state = run(state, { type: "submit", phase: "quiz", key: item.key, try: rightTry(item) });
  assert.deepEqual(engine.questionStatus(state, "quiz", item), { kind: "done", correct: true, firstTry: false, last: rightTry(item) });
  assert.equal(engine.itemScore(state, "quiz", item)!.points, 0);
  assert.equal(engine.xpEarned(state, "quiz", item), 0);
});

test("out of tries: done, and another try changes nothing", () => {
  let state = quizState();
  const { item } = engine.currentQuestion(state)!;
  for (let i = 0; i < 2; i++) state = run(state, { type: "submit", phase: "quiz", key: item.key, try: wrongTry(item) });
  const status = engine.questionStatus(state, "quiz", item);
  assert.ok(status.kind === "done" && !status.correct);
  assert.equal(run(state, { type: "submit", phase: "quiz", key: item.key, try: rightTry(item) }), state);
});

test("true/false has one try", () => {
  let state = playUntil(start("discoverer"), atQuiz(4));
  const { item } = engine.currentQuestion(state)!;
  assert.equal(item.format, "true_false");
  state = run(state, { type: "submit", phase: "quiz", key: item.key, try: wrongTry(item) });
  assert.equal(engine.questionStatus(state, "quiz", item).kind, "done");
});

test("a try of another shape is ignored", () => {
  const state = quizState();
  const { item } = engine.currentQuestion(state)!;
  assert.equal(run(state, { type: "submit", phase: "quiz", key: item.key, try: { value: true } }), state);
  assert.equal(run(state, { type: "submit", phase: "quiz", key: "nope", try: rightTry(item) }), state);
});

test("opening the hint changes no point and is recorded, Khởi động apart", () => {
  let state = start("discoverer");
  const warmup = engine.currentQuestion(state)!.item;
  state = run(state, { type: "mark_hint", phase: "warmup", key: warmup.key });
  assert.deepEqual(state.progress.hints_used, [`warmup/${warmup.key}`]);
  state = playUntil(state, atQuiz(0));
  const { item } = engine.currentQuestion(state)!;
  state = run(state, { type: "mark_hint", phase: "quiz", key: item.key });
  state = playUntil(state, atEnd);
  assert.equal(state.summary!.score.correct, 6);
  assert.deepEqual(state.summary!.record.answers.map((a) => a.hint_used), [true, false, false, false, false, false]);
});

test("reload in the middle of the quiz goes on at the same question, same order", () => {
  let state = playUntil(start("discoverer"), atQuiz(2));
  const { item } = engine.currentQuestion(state)!;
  state = run(state, { type: "submit", phase: "quiz", key: item.key, try: wrongTry(item) });
  const stored = JSON.parse(JSON.stringify(engine.progressToSave(state)));
  const again = start("discoverer", { attemptId: "00000000-0000-4000-8000-000000000001", saved: stored, now: later(3600) });
  assert.equal(again.progress.attempt_id, ATTEMPT);
  assert.deepEqual(again.progress.step, { name: "quiz", index: 2 });
  assert.equal(engine.questionStatus(again, "quiz", item).kind, "retry");
  assert.deepEqual(engine.shownOptions(again, item), engine.shownOptions(state, item));
  assert.equal(playUntil(again, atEnd).summary!.score.correct, 5);
});

test("an attempt left 8 days is dropped, 7 days is kept", () => {
  const stored = playUntil(start("discoverer"), atQuiz(2)).progress;
  const options = { attemptId: "00000000-0000-4000-8000-000000000001", saved: stored };
  const eight = start("discoverer", { ...options, now: "2026-12-30T09:00:00Z" });
  assert.equal(eight.progress.attempt_id, options.attemptId);
  assert.deepEqual(eight.progress.step, { name: "warmup", index: 0 });
  assert.equal(engine.isAttemptExpired(stored, "2026-12-30T09:00:00Z"), true);
  assert.equal(start("discoverer", { ...options, now: "2026-12-29T08:00:00Z" }).progress.attempt_id, ATTEMPT);
});

test("content changed under a saved attempt: the refused question opens again", () => {
  let state = playUntil(start("discoverer"), atQuiz(3));
  const stored = structuredClone(state.progress);
  const first = state.content.quiz[0]!;
  stored.quiz_tries[first.key] = [{ selected: "gone" }];
  const again = start("discoverer", { saved: stored });
  assert.deepEqual(again.progress.step, { name: "quiz", index: 0 });
  assert.equal(engine.questionStatus(again, "quiz", first).kind, "open");
});

test("a lesson without Chơi", () => {
  const lesson = structuredClone(lessonOf("discoverer"));
  delete lesson.play;
  const state = start("discoverer", {}, lesson);
  assert.ok(!names(state).includes("play"));
  assert.ok(!engine.lessonParts(state).includes("play"));
  const summary = playUntil(state, atEnd).summary!;
  assert.equal(summary.xp.game_complete, 0);
  assert.equal(summary.xp.total, 80);
});

test("Scientist: experiment and open question", () => {
  let state = playUntil(start("scientist"), (s) => s.progress.step.name === "experiment");
  assert.equal(run(state, { type: "experiment_next" }), state, "the grown-up box comes first");
  const later_ = run(state, { type: "experiment_later" });
  assert.equal(later_.experimentMark, "saved");
  assert.deepEqual(later_.progress.step, { name: "quiz", index: 0 });
  assert.equal(playUntil(later_, atEnd).summary!.xp.experiment, 0);

  state = playUntil(state, (s) => s.progress.step.name === "open_response");
  assert.equal(state.experimentMark, "cleared");
  const point = state.content.openResponse!.points[0]!.key;
  assert.equal(run(state, { type: "open_toggle_point", point }), state, "not before the model answer");
  state = run(state, { type: "open_reveal" });
  state = run(state, { type: "open_toggle_point", point });
  assert.equal(state.progress.open_response_points, 1);
  state = run(state, { type: "advance" });
  assert.equal(state.summary!.openResponse!.points_checked, 1);
  assert.equal(state.summary!.xp.open_response, 10);
  assert.equal(state.summary!.xp.experiment, 10);
});

test("unknown content is left out, never thrown on", () => {
  const lesson = structuredClone(lessonOf("discoverer")) as any;
  lesson.quiz[0] = { id: lesson.quiz[0].id, key: "q1", format: "hologram" };
  lesson.learn.push({ id: "x", key: "x", type: "vr_tour", version: 9 });
  lesson.play = { id: "y", key: "y", type: "race", version: 1 };
  const state = start("discoverer", {}, lesson as Lesson);
  assert.deepEqual(state.content.skipped.map((s) => s.type), ["hologram", "vr_tour", "race"]);
  assert.ok(!names(state).includes("play"));
  const summary = playUntil(state, atEnd).summary!;
  assert.deepEqual(summary.score, { correct: 5, max: 6, completed: false });
});

test("what the app cannot draw is left out", () => {
  const state = start("scientist", { supports: { playTypes: [], experiment: false, openResponse: false } });
  assert.deepEqual(names(state).filter((n) => n !== "warmup" && n !== "quiz"), ["learn", "recap", "reward"]);
});

test("Explorer: one basket at a time, the board replays after a reload", () => {
  let state = playUntil(start("explorer"), (s) => s.progress.step.name === "play");
  assert.equal(engine.sortOneAtATime(state), true);
  assert.equal(engine.playXP(state), null);
  const open = engine.sortOpenGroup(state)!.key;
  const card = state.content.sort!.items.find((i) => i.group === open)!.key;
  state = run(state, { type: "sort_move", move: { pick: card } });
  const again = start("explorer", { saved: state.progress });
  assert.deepEqual(again.sort!.board.placed, [{ item: card, group: open }]);
});

test("a board question: each counted check is a try", () => {
  const lesson = structuredClone(lessonOf("discoverer")) as any;
  const slots = [{ key: "s1", answer: "a" }, { key: "s2", answer: "b" }];
  lesson.quiz[0] = { ...lesson.quiz[0], format: "arrange_board", layout: "row", slots, cards: [{ key: "a" }, { key: "b" }] };
  let state = playUntil(start("discoverer", {}, lesson), atQuiz(0));
  const move = (m: engine.ArrangeAction) => (state = run(state, { type: "arrange_quiz_move", phase: "quiz", key: "q1", move: m }));
  move({ check: true });
  assert.equal(state.progress.quiz_tries.q1, undefined, "an unfinished board is not a try");
  move({ card: "b", to: "s1" });
  move({ card: "a", to: "s2" });
  move({ check: true });
  const item = state.content.quiz[0]!;
  assert.equal(engine.questionStatus(state, "quiz", item).kind, "retry");
  move({ card: "a", to: "s1" });
  move({ card: "b", to: "s2" });
  move({ check: true });
  assert.equal(engine.arrangeQuizState(state, "quiz", item)!.message, "done");
  assert.equal(engine.itemScore(state, "quiz", item)!.points, 0);
  assert.equal(state.progress.quiz_tries.q1!.length, 2);
});

test("motion scene: its page, the guess once, nothing saved", () => {
  let state = playUntil(start("discoverer"), (s) => s.progress.step.name === "learn");
  const scene = state.content.scenes[0]!;
  assert.ok(engine.learnPages(state).some((p) => p.kind === "scene"));
  const saved = state.progress;
  state = run(state, { type: "scene_guess", scene: scene.key, option: scene.predict.options[0]!.key });
  assert.equal(run(state, { type: "scene_guess", scene: scene.key, option: scene.predict.options[1]!.key }), state);
  assert.equal(engine.sceneOpens(state, scene), false);
  state = run(state, { type: "scene_finished", scene: scene.key });
  assert.equal(engine.sceneOpens(state, scene), true);
  assert.equal(state.progress, saved);
});

test("motion scene: one this build cannot play is left out, the lesson goes on", () => {
  const broken: [string, (scene: any) => void][] = [
    ["a newer version", (s) => (s.version = 2)],
    ["no cue", (s) => (s.cues = [])],
    ["an empty axis", (s) => (s.axis.max = s.axis.min)],
    ["cues out of order", (s) => s.cues.reverse()],
    ["a cue off the axis", (s) => (s.cues.at(-1).t = s.axis.max + 1)],
    ["a frame without an area", (s) => (s.frame.width = 0)],
    ["one choice", (s) => (s.predict.options.length = 1)],
  ];
  for (const [name, change] of broken) {
    const lesson = structuredClone(lessonOf("discoverer"));
    change(lesson.learn!.find((b) => b.type === "motion_scene"));
    const { scenes, skipped } = engine.lessonContent(lesson, "discoverer");
    assert.deepEqual(scenes, [], name);
    assert.ok(skipped.some((x) => x.type === "motion_scene"), name);
  }
});

test("startAt opens a step; pause is kept until the lesson opens again", () => {
  let state = start("scientist", { startAt: { name: "quiz", index: 2 } });
  assert.deepEqual(state.progress.step, { name: "quiz", index: 2 });
  state = run(state, { type: "pause" });
  assert.equal(state.progress.is_paused, true);
  assert.equal(start("scientist", { saved: state.progress }).progress.is_paused, false);
  assert.equal(start("scientist", { startAt: { name: "recap" } }).summary!.score.correct, 0);
});

test("broken stored progress starts the lesson over", () => {
  const state = start("discoverer", { saved: { child_id: "child-1", lesson_id: lessonOf("discoverer").id } as any, now: NOW });
  assert.deepEqual(state.progress.step, { name: "warmup", index: 0 });
  assert.ok(fixture("rules"));
  assert.ok(playStep(state));
});
