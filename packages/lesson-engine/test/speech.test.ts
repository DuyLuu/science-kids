import assert from "node:assert/strict";
import { test } from "node:test";
import * as engine from "../src/index.ts";
import type { SessionState, SpeechContext } from "../src/index.ts";
import { playStep, playUntil, start } from "./helpers.ts";

const line = (key: string) => ({ en: key, vi: key, audio: { en: `${key}.en`, vi: `${key}.vi` } });
const both: SpeechContext = { voice: "both", line };
const languages = (u: engine.Utterance) => u.clips.map((c) => c.language);
const spoken = { en: "Hi", vi: "Chào", audio: { en: "e", vi: "v" } };

test("one language, or both with EN first and VI on the small button", () => {
  assert.deepEqual(languages(engine.utterance("x", [spoken], "en")), ["en"]);
  assert.deepEqual(languages(engine.utterance("x", [spoken], "vi")), ["vi"]);
  const u = engine.utterance("x", [spoken], "both");
  assert.deepEqual(languages(u), ["en", "vi"]);
  assert.deepEqual(languages(engine.firstVoice(u, "bilingual")), ["en"]);
  assert.deepEqual(engine.secondVoice(u, "bilingual"), { id: "x.second", clips: [u.clips[1]] });
  assert.deepEqual(languages(engine.firstVoice(u, "vi_first")), ["en", "vi"]);
  assert.equal(engine.secondVoice(u, "vi_first"), null);
  assert.equal(engine.secondVoice(engine.utterance("x", [spoken], "en"), "bilingual"), null);
});

test("every step of the three lessons says something or nothing, and reads ahead", () => {
  for (const age of ["explorer", "discoverer", "scientist"] as const) {
    let state: SessionState = start(age);
    while (state.progress.step.name !== "reward") {
      const u = engine.autoplayUtterance(state, both);
      if (state.progress.step.name === "learn" && age === "scientist") assert.equal(u, null);
      else assert.ok(u && u.clips.length > 0, `${age} ${state.progress.step.name}`);
      const preload = engine.clipsToPreload(state, both);
      assert.equal(new Set(preload.map((c) => c.hash)).size, preload.length);
      for (const clip of u?.clips ?? []) assert.ok(preload.some((c) => c.hash === clip.hash), `${age} ${state.progress.step.name} ${clip.text}`);
      state = playStep(state);
    }
  }
});

test("Explorer one-basket Chơi: the line, then the open basket's name and pick_group, per language", () => {
  const state = playUntil(start("explorer"), (s) => s.progress.step.name === "play");
  const u = engine.autoplayUtterance(state, both)!;
  const open = engine.sortOpenGroup(state)!;
  assert.equal(u.id, `play.message.${open.key}`);
  assert.deepEqual(languages(u), ["en", "vi", "en", "en", "vi", "vi"]);
  assert.equal(u.clips[3]!.text, "lesson.play.sort.pick_group");
  // Without the app lines the content still plays.
  assert.equal(engine.autoplayUtterance(state, { voice: "en" })!.clips.length, 2);
});

test("listen gate: opens on finish, stop, timeout; stays held when something else takes over", () => {
  const u = engine.utterance("learn.explore.a", [{ ...spoken, en: "one two three four" }], "en");
  const page = { key: "a", utterance: u, gated: true, canPlay: true };
  const held = engine.openGatePage(engine.newListenGate(), page);
  assert.equal(engine.isGateLocked(held), true);
  assert.equal(held.page!.safetyDelay, 4 * 0.5 + 1 + 3);
  assert.equal(engine.safetyDelay(u, 100), 25);
  assert.equal(engine.safetyDelay(u, 4), 7);
  const opening = (end: engine.SpeechEnd) => engine.handleSpeechEnd(held, end).page!.opening;
  assert.equal(opening({ id: "learn.explore.a", outcome: "finished" }), "finished");
  assert.equal(opening({ id: "learn.explore.a.second", outcome: "finished" }), "finished");
  assert.equal(opening({ id: "word.x", outcome: "finished" }), null);
  assert.equal(opening({ id: "learn.explore.a", outcome: "interrupted", next: null }), "stoppedOutside");
  assert.equal(opening({ id: "learn.explore.a", outcome: "interrupted", next: "word.x" }), null);
  assert.equal(engine.resumeGate(held, "learn.explore.a"), held);
  assert.equal(engine.resumeGate(held, null).page!.opening, "endedWhileAway");
  assert.equal(engine.gateTimedOut(held, held.serial - 1), held);
  const timed = engine.gateTimedOut(held, held.serial);
  assert.equal(timed.page!.opening, "safetyTimeout");
  assert.equal(engine.openGatePage(timed, page).page!.opening, "alreadyListened");
  assert.equal(engine.openGatePage(engine.newListenGate(), { ...page, canPlay: false }).page!.opening, "noPlayer");
  assert.equal(engine.openGatePage(engine.newListenGate(), { ...page, autoplayOff: true }).page!.opening, "autoplayOff");
  assert.equal(engine.openGatePage(engine.newListenGate(), { ...page, gated: false }).page!.opening, "off");
  assert.equal(engine.isListenGateOn("scientist"), false);
  assert.equal(engine.openUnheldPage(held).page, null);
});
