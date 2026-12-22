// SK-201, after the tester's pass.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import * as engine from "../src/index.ts";
import { ATTEMPT, playUntil, run, start } from "./helpers.ts";

const OTHER = "00000000-0000-4000-8000-000000000002";

test("APP_LINES: every lesson key of ui-voice/strings.json, same words", () => {
  const file = JSON.parse(readFileSync(new URL("../../../content/ui-voice/strings.json", import.meta.url), "utf8"));
  const lesson = Object.entries<{ en: string; vi: string }>(file.strings).filter(([key]) => key.startsWith("lesson."));
  assert.deepEqual(Object.fromEntries(lesson.map(([k, v]) => [k, { en: v.en, vi: v.vi }])), engine.APP_LINES);
});

test("without `line` the bubbles keep their words", () => {
  let state = playUntil(start("discoverer"), (s) => s.progress.step.name === "play");
  state = run(state, { type: "arrange_move", move: { check: true } });
  assert.ok(engine.arrangeBubble(state, { voice: "en" }));
  assert.equal(engine.appLine({ voice: "en" }, "lesson.arrange.revealed").en, "Here is where each card goes. Look closely.");
});

test("the hint of the baskets comes before the opening line", () => {
  const state = playUntil(start("explorer"), (s) => s.progress.step.name === "play");
  const context: engine.SpeechContext = { voice: "en", line: (key) => ({ en: key, vi: key, audio: { en: key } }) };
  const u = engine.sortHintOpeningUtterance(state, context)!;
  assert.equal(u.id, "play.hint.opening");
  assert.equal(u.clips[0]!.text, "lesson.play.hint.first.sort");
  assert.deepEqual(u.clips.slice(1), engine.autoplayUtterance(state, context)!.clips);
  assert.ok(engine.clipsToPreload(state, context).some((c) => c.hash === "lesson.play.hint.again.sort"));
  assert.equal(engine.sortHintOpeningUtterance(state, { voice: "en" }), null);
});

test("advance does nothing until the step is done", () => {
  let state = start("discoverer");
  assert.equal(run(state, { type: "advance" }), state);
  state = playUntil(state, (s) => s.progress.step.name === "play");
  assert.equal(run(state, { type: "advance" }), state);
});

test("an unreadable now changes nothing", () => {
  const state = start("discoverer");
  for (const now of ["", "soon", Number.NaN, 1e20, undefined as any]) {
    assert.equal(engine.reduce(state, { type: "pause", now }), state);
  }
});

test("any broken stored field starts a new attempt, without throwing", () => {
  const saved = playUntil(start("discoverer"), (s) => s.progress.step.name === "quiz").progress;
  const open = (value: unknown) => start("discoverer", { attemptId: OTHER, saved: value as any }).progress.attempt_id;
  assert.equal(open(saved), ATTEMPT);
  assert.equal(open({ ...saved, explore_selected: null, sort_placed: null }), ATTEMPT, "null is absent");
  const wrong: Record<string, unknown[]> = {
    attempt_id: [7, "x"], child_id: [1], lesson_id: [null], started_at: [5, "yesterday", "2026"], updated_at: [null, "x"],
    step: [null, "quiz", {}, { name: "quiz" }, { name: "quiz", index: -1 }, { name: "nap" }],
    warmup_tries: [null, [], { w1: null }, { w1: [null] }, { w1: [{}] }, { w1: [{ selected: 1 }] }],
    quiz_tries: [{ q1: "a" }], hints_used: [null, [1]], explore_seen: [{}, [null]], play_completed: ["yes", null], is_paused: [0],
    explore_selected: [3], sort_placed: [{}, [null], [{ item: "a" }]], arrange_placed: [[], { s: 1 }],
    experiment_done: ["no"], open_response_revealed: [1], open_response_points: [-1, "2", 1.5],
  };
  for (const [key, values] of Object.entries(wrong)) {
    for (const value of values) assert.equal(open({ ...saved, [key]: value }), OTHER, `${key}: ${JSON.stringify(value)}`);
  }
  for (const value of [null, 3, "x", []]) assert.equal(open(value), OTHER);
  const history = [null, {}, { id: "a", child_id: "child-1", lesson_id: saved.lesson_id }] as any;
  assert.deepEqual(start("discoverer", { history }).history, []);
});
