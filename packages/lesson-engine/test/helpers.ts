import { readFileSync } from "node:fs";
import type { Lesson, QuizItem } from "@science-kids/content-schema";
import * as engine from "../src/index.ts";
import type { AgeGroup, Rules, SessionAction, SessionOptions, SessionState, Try } from "../src/index.ts";

export const fixture = <T>(name: string): T => JSON.parse(readFileSync(new URL(`./fixtures/${name}.json`, import.meta.url), "utf8")) as T;
export const RULES = fixture<Record<AgeGroup, Rules>>("rules");
export const lessonOf = (age: AgeGroup): Lesson => fixture<Lesson>(age);

export const ATTEMPT = "9f2c4e1a-6b3d-4c5e-8f7a-0b1c2d3e4f50";
export const NOW = "2026-12-22T08:00:00Z";
export const later = (seconds: number) => new Date(Date.parse(NOW) + seconds * 1000).toISOString();

export function start(age: AgeGroup, extra: Partial<SessionOptions> = {}, lesson = lessonOf(age)): SessionState {
  return engine.createSession(lesson, RULES[age], {
    attemptId: ATTEMPT, childId: "child-1", ageGroup: age, timeZone: "Asia/Ho_Chi_Minh", now: NOW, ...extra,
  });
}

export const run = (state: SessionState, action: SessionAction, now: string = NOW) => engine.reduce(state, { ...action, now });

export function rightTry(item: QuizItem): Try {
  switch (item.format) {
    case "single_choice":
    case "picture_bar_chart": return { selected: item.options.find((o) => o.correct)!.key };
    case "multi_choice": return { selected: item.options.filter((o) => o.correct).map((o) => o.key) };
    case "true_false": return { value: item.answer };
    case "fill_blank_bank": return { filled: item.answers };
    case "order_sequence": return { order: item.answer };
    case "arrange_board": return { board: Object.fromEntries(item.slots.map((s) => [s.key, s.answer])) };
  }
}

export function wrongTry(item: QuizItem): Try {
  switch (item.format) {
    case "single_choice":
    case "picture_bar_chart": return { selected: item.options.find((o) => !o.correct)!.key };
    case "multi_choice": return { selected: [item.options.find((o) => !o.correct)!.key] };
    case "true_false": return { value: !item.answer };
    case "fill_blank_bank": return { filled: item.answers.map(() => item.bank.find((w) => !item.answers.includes(w.key))!.key) };
    case "order_sequence": return { order: [...item.answer.slice(1), item.answer[0]!] };
    case "arrange_board": {
      const right = item.slots.map((s) => s.answer);
      return { board: Object.fromEntries(item.slots.map((s, i) => [s.key, right[(i + 1) % right.length]!])) };
    }
  }
}

function playBoard(state: SessionState): SessionState {
  const { sort, arrange } = state.content;
  if (sort) {
    const oneAtATime = engine.sortOneAtATime(state);
    const order = sort.groups.flatMap((g) => sort.items.filter((i) => i.group === g.key));
    for (const item of order) {
      state = run(state, { type: "sort_move", move: oneAtATime ? { pick: item.key } : { drag: item.key, to: item.group } });
    }
  } else if (arrange) {
    const oneAtATime = engine.arrangeLitSlot(state) !== null;
    for (const key of engine.arrangeBoardOrder(arrange)) {
      if (arrange.fixed?.includes(key)) continue;
      const card = arrange.slots.find((s) => s.key === key)!.answer;
      state = run(state, { type: "arrange_move", move: oneAtATime ? { card } : { card, to: key } });
    }
    if (!oneAtATime) state = run(state, { type: "arrange_move", move: { check: true } });
  }
  return state;
}

/** Does everything the current step asks, rightly, then goes on. */
export function playStep(state: SessionState): SessionState {
  const question = engine.currentQuestion(state);
  if (question) {
    state = run(state, { type: "submit", phase: question.phase, key: question.item.key, try: rightTry(question.item) });
  }
  switch (state.progress.step.name) {
    case "learn":
      for (const group of state.content.explore?.groups ?? []) state = run(state, { type: "select_group", key: group.key });
      break;
    case "play":
      state = playBoard(state);
      break;
    case "experiment": {
      const experiment = state.content.experiment!;
      state = run(state, { type: "experiment_toggle_adult" });
      state = run(state, { type: "experiment_next" });
      state = run(state, { type: "experiment_predict", option: experiment.predict.options[0]!.key });
      state = run(state, { type: "experiment_next" });
      for (const _ of experiment.steps) state = run(state, { type: "experiment_next" });
      state = run(state, { type: "experiment_observe", option: experiment.observe.options[0]!.key });
      break;
    }
    case "open_response":
      state = run(state, { type: "open_reveal" });
      break;
  }
  if (!engine.canAdvance(state)) throw new Error(`stuck at ${JSON.stringify(state.progress.step)} of ${state.lesson.slug}`);
  return run(state, { type: "advance" }, later(60));
}

export function playUntil(state: SessionState, done: (state: SessionState) => boolean): SessionState {
  for (let i = 0; i < 60 && !done(state); i++) state = playStep(state);
  if (!done(state)) throw new Error("never got there");
  return state;
}
