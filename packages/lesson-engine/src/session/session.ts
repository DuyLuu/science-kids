// `LessonSession.swift`, `ArrangeSession.swift`, `ScientistSession.swift` as pure functions.
import type { Lesson, QuizItem } from "@science-kids/content-schema";
import { arrangeBoard } from "../scoring/arrange.ts";
import { localDate } from "../scoring/date.ts";
import { QUIZ_LENGTH, scoreItem, scoreLesson, type ItemResult } from "../scoring/item.ts";
import { computeLessonXP, computeStars, type LessonAttempt, type XPAward } from "../scoring/progress.ts";
import { sortIntoGroups } from "../scoring/sort.ts";
import { isUUID } from "../order.ts";
import { arrangeRulesFor, rulesForFormat } from "../rules.ts";
import type { AttemptAnswer, AttemptProgress, AttemptRecord, Rules, Step, Try } from "../types.ts";
import { lessonContent, sameStep } from "./content.ts";
import { isReadableRecord, readProgress } from "./saved.ts";
import * as read from "./selectors.ts";
import type { ExperimentState, Instant, LessonContent, SessionOptions, SessionState, TimedAction } from "./types.ts";

/** An attempt left this long without a change is dropped (B4.4). */
export const MAX_IDLE_MS = 7 * 24 * 60 * 60 * 1000;

/** Epoch milliseconds; `NaN` for what is not a time. */
const millis = (at: Instant): number => new Date(typeof at === "number" ? at : Date.parse(at)).getTime();

/** ISO 8601 cut to whole seconds, as Swift writes it. */
function stamp(at: Instant): string {
  return new Date(Math.floor(millis(at) / 1000) * 1000).toISOString().replace(".000Z", "Z");
}

export function isAttemptExpired(progress: AttemptProgress, now: Instant): boolean {
  return millis(now) - Date.parse(progress.updated_at) > MAX_IDLE_MS;
}

const NEW_EXPERIMENT: ExperimentState = { stage: "prepare", stepIndex: 0, adultChecked: false, prediction: null, observation: null };

const finishesTheAttempt = (step: Step) => step.name === "recap" || step.name === "reward";

/** The stored attempt, when it can go on: same child and lesson, fresh, on a step that exists. */
function resumable(lesson: Lesson, content: LessonContent, options: SessionOptions): AttemptProgress | null {
  // Stored data may be broken: anything off and the lesson starts over, as on iOS.
  const saved = readProgress(options.saved);
  if (!saved || saved.child_id !== options.childId || saved.lesson_id !== lesson.id) return null;
  if (!isUUID(saved.attempt_id)) return null;
  if (!(millis(options.now) - Date.parse(saved.updated_at) <= MAX_IDLE_MS)) return null;
  return content.steps.some((s) => sameStep(s, saved.step)) ? saved : null;
}

/** SK-047: saved tries the content refuses now open their question again. */
function reconciled(saved: AttemptProgress, content: LessonContent, rules: Rules): AttemptProgress {
  const progress: AttemptProgress = { ...saved, hints_used: [...saved.hints_used] };
  let firstReopened: number | undefined;
  for (const phase of ["warmup", "quiz"] as const) {
    const items = phase === "warmup" ? content.warmup : content.quiz;
    const stored = phase === "warmup" ? saved.warmup_tries : saved.quiz_tries;
    const kept: Record<string, Try[]> = {};
    items.forEach((item, index) => {
      const tries = stored[item.key];
      if (!tries) return;
      if (!("error" in scoreItem(item, tries, rulesForFormat(rules, item.format)))) {
        kept[item.key] = tries;
        return;
      }
      progress.hints_used = progress.hints_used.filter((k) => k !== read.hintKey(item, phase));
      if (phase === "quiz") firstReopened ??= index;
    });
    if (phase === "warmup") progress.warmup_tries = kept;
    else progress.quiz_tries = kept;
  }
  if (firstReopened !== undefined) {
    const step = progress.step;
    if ((step.name === "quiz" && step.index > firstReopened) || ["open_response", "recap", "reward"].includes(step.name)) {
      progress.step = { name: "quiz", index: firstReopened };
    }
  }
  if (content.explore) {
    const groups = new Set(content.explore.groups.map((g) => g.key));
    progress.explore_seen = progress.explore_seen.filter((k) => groups.has(k));
    if (progress.explore_selected !== undefined && !groups.has(progress.explore_selected)) delete progress.explore_selected;
  }
  return progress;
}

function freshProgress(lesson: Lesson, options: SessionOptions, step: Step): AttemptProgress {
  const at = stamp(options.now);
  return {
    attempt_id: options.attemptId.toLowerCase(),
    child_id: options.childId,
    lesson_id: lesson.id,
    started_at: at,
    updated_at: at,
    step,
    warmup_tries: {},
    quiz_tries: {},
    hints_used: [],
    explore_seen: [],
    play_completed: false,
    is_paused: false,
  };
}

// The boards of Chơi: replayed by the engine from the state when the screen opened.

function openSort(state: SessionState): SessionState {
  const block = state.content.sort;
  if (!block) return state;
  const rules = rulesForFormat(state.rules, "sort_into_groups");
  let start = state.progress.sort_placed ?? [];
  let board = sortIntoGroups(block, start, null, [], rules);
  let progress = state.progress;
  if ("error" in board) {
    // A saved state the content refuses now: the game starts again.
    progress = { ...progress };
    delete progress.sort_placed;
    start = [];
    board = sortIntoGroups(block, start, null, [], rules);
  }
  if ("error" in board) return state;
  return { ...state, progress, sort: { start, moves: [], board, asksOpenBasket: false } };
}

function openArrange(state: SessionState): SessionState {
  const block = state.content.arrange;
  if (!block) return state;
  const rules = arrangeRulesFor(state.rules, state.presentation);
  let start = state.progress.arrange_placed ?? {};
  let board = arrangeBoard(block, start, [], rules);
  let progress = state.progress;
  if ("error" in board) {
    progress = { ...progress };
    delete progress.arrange_placed;
    start = {};
    board = arrangeBoard(block, start, [], rules);
  }
  if ("error" in board) return state;
  return { ...state, progress, arrange: { start, moves: [], board } };
}

function prepareStep(state: SessionState): SessionState {
  const step = state.progress.step;
  if (step.name === "experiment") return { ...state, experiment: NEW_EXPERIMENT };
  if (step.name === "play") return openArrange(openSort(state));
  const first = state.content.explore?.groups[0];
  if (step.name === "learn" && state.progress.explore_selected === undefined && first) {
    const seen = state.progress.explore_seen;
    return {
      ...state,
      progress: { ...state.progress, explore_selected: first.key, explore_seen: seen.includes(first.key) ? seen : [...seen, first.key] },
    };
  }
  return state;
}

function save(state: SessionState, patch: Partial<AttemptProgress>, now: Instant): SessionState {
  const progress = { ...state.progress, ...patch };
  if (!state.summary) progress.updated_at = stamp(now);
  return { ...state, progress };
}

/** Scores the attempt and writes `summary`; once. */
function finish(state: SessionState, now: Instant): SessionState {
  if (state.summary) return state;
  const { content, progress, rules } = state;
  const completedAt = stamp(now);
  const answers: AttemptAnswer[] = [];
  const quizResults: ItemResult[] = [];
  content.quiz.forEach((item, index) => {
    const tries = read.triesOf(state, "quiz", item);
    const score = scoreItem(item, tries, rulesForFormat(rules, item.format));
    if ("error" in score) return;
    quizResults.push({ item_id: item.id, points: score.points, final_correct: score.final_correct });
    answers.push({
      item_id: item.id, slot: index + 1, correct: score.final_correct, points: score.points, answer: tries,
      hint_used: progress.hints_used.includes(item.key), tries: score.tries_used,
    });
  });
  const scored = scoreLesson(quizResults);
  const score = "error" in scored ? { correct: 0, max: QUIZ_LENGTH, completed: false } : scored;

  // Explorer earns no XP (SK-026 D1).
  let xp: XPAward = { correct: 0, game_complete: 0, lesson_complete: 0, open_response: 0, experiment: 0, total: 0 };
  const openResponse = read.openResponseOutcome(state);
  if (state.presentation !== "explorer") {
    const experimentDone = progress.experiment_done === true && content.experiment !== null;
    let award = computeLessonXP(score, progress.play_completed, openResponse, experimentDone, rules);
    if ("error" in award) award = computeLessonXP(score, progress.play_completed, null, false, rules);
    if (!("error" in award)) xp = award;
  }

  const local = localDate(completedAt, state.timeZone);
  const date = typeof local === "string" ? local : completedAt.slice(0, 10);
  const attempts: LessonAttempt[] = state.history.map((r) => ({
    attempt_id: r.id, completed: true, completed_at: r.completed_at, local_date: r.local_date, correct: r.score, max: r.max_score,
  }));
  attempts.push({
    attempt_id: progress.attempt_id, completed: score.completed, completed_at: completedAt, local_date: date,
    correct: score.correct, max: score.max,
  });
  const stars = computeStars(attempts, rules);

  const record: AttemptRecord = {
    id: progress.attempt_id,
    child_id: progress.child_id,
    lesson_id: progress.lesson_id,
    ...(state.contentVersion === null ? {} : { content_version: state.contentVersion }),
    started_at: progress.started_at,
    completed_at: completedAt,
    score: score.correct,
    max_score: score.max,
    duration_s: Math.max(0, Math.floor((Date.parse(completedAt) - Date.parse(progress.started_at)) / 1000)),
    xp: xp.total,
    stars: stars.stars,
    local_date: date,
    answers,
  };
  return { ...state, summary: { score, xp, stars, record, openResponse } };
}

function enter(state: SessionState, now: Instant): SessionState {
  return finishesTheAttempt(state.progress.step) ? finish(state, now) : save(state, {}, now);
}

/**
 * Opens the attempt under way of this lesson (not older than 7 days) or starts one.
 * Unknown or unshowable content is left out (`content.skipped`), never thrown on. Throws only
 * on a programming error: an `attemptId` that is not a UUID or an unreadable `now`.
 */
export function createSession(lesson: Lesson, rules: Rules, options: SessionOptions): SessionState {
  if (!isUUID(options.attemptId)) throw new TypeError(`attemptId is not a UUID: ${options.attemptId}`);
  if (Number.isNaN(millis(options.now))) throw new TypeError(`now is not a time: ${options.now}`);
  const presentation = options.ageGroup === "explorer" ? "explorer" : "discoverer";
  const content = lessonContent(lesson, presentation, options.supports);
  const saved = resumable(lesson, content, options);
  let progress: AttemptProgress;
  if (saved) {
    progress = reconciled({ ...saved, is_paused: false }, content, rules);
    if (!content.sort && !content.arrange) progress.play_completed = false;
  } else {
    progress = freshProgress(lesson, options, content.steps[0]!);
  }
  if (progress.open_response_revealed) progress.open_response_points = 0;
  const start = options.startAt;
  if (start && content.steps.some((s) => sameStep(s, start))) progress.step = start;

  let state: SessionState = {
    lesson,
    rules,
    ageGroup: options.ageGroup,
    presentation,
    timeZone: options.timeZone,
    contentVersion: options.contentVersion ?? null,
    history: (options.history ?? []).filter(isReadableRecord).filter(
      (r) => r.child_id === options.childId && r.lesson_id === lesson.id && r.id !== progress.attempt_id,
    ),
    content,
    progress,
    sort: null,
    arrange: null,
    arrangeDrafts: {},
    experiment: NEW_EXPERIMENT,
    experimentMark: null,
    thinkChoice: null,
    openChecked: [],
    sceneGuesses: {},
    scenesFinished: [],
    summary: null,
  };
  // The boards exist from the start, so a screen can read them before Chơi opens.
  state = openArrange(openSort(state));
  return enter(prepareStep(state), options.now);
}

function advance(state: SessionState, now: Instant): SessionState {
  const next = read.stepAfter(state);
  if (!next) return state;
  const played = state.progress.step.name === "play" && read.playDone(state);
  const moved = { ...state, progress: { ...state.progress, step: next, ...(played ? { play_completed: true } : {}) } };
  return enter(prepareStep(moved), now);
}

function submit(state: SessionState, phase: "warmup" | "quiz", item: QuizItem, attempt: Try, now: Instant): SessionState {
  if (read.questionStatus(state, phase, item).kind === "done") return state;
  // A board question takes the board itself.
  if (item.format === "arrange_board" && !("board" in attempt)) return state;
  const tries = [...read.triesOf(state, phase, item), attempt];
  if ("error" in scoreItem(item, tries, read.questionRules(state, item))) return state;
  const field = phase === "warmup" ? "warmup_tries" : "quiz_tries";
  return save(state, { [field]: { ...state.progress[field], [item.key]: tries } }, now);
}

const samePairs = (a: Record<string, string>, b: Record<string, string>) =>
  Object.keys(a).length === Object.keys(b).length && Object.entries(a).every(([k, v]) => b[k] === v);

/**
 * One action of the child. Pure. An action that does not fit the state (a try after the question
 * is done, an unknown key) returns the same state object.
 */
export function reduce(state: SessionState, action: TimedAction): SessionState {
  const { now } = action;
  if (Number.isNaN(millis(now))) return state;
  const { content, progress } = state;
  const step = progress.step.name;
  switch (action.type) {
    case "advance":
      // Not before the step is done: a double click or a held Enter must not skip a question.
      return read.canAdvance(state) ? advance(state, now) : state;
    case "back_to_learn":
      if (step !== "play" || !content.steps.some((s) => s.name === "learn")) return state;
      return save(state, { step: { name: "learn" } }, now);
    case "pause":
      return state.summary ? state : save(state, { is_paused: true }, now);
    case "submit": {
      const item = read.findItem(state, action.phase, action.key);
      return item ? submit(state, action.phase, item, action.try, now) : state;
    }
    case "mark_hint": {
      const item = read.findItem(state, action.phase, action.key);
      if (!item || read.questionStatus(state, action.phase, item).kind === "done" || read.hintOpened(state, action.phase, item)) return state;
      return save(state, { hints_used: [...progress.hints_used, read.hintKey(item, action.phase)] }, now);
    }
    case "select_group": {
      if (!content.explore?.groups.some((g) => g.key === action.key)) return state;
      const seen = progress.explore_seen.includes(action.key) ? progress.explore_seen : [...progress.explore_seen, action.key];
      return save(state, { explore_selected: action.key, explore_seen: seen }, now);
    }
    case "scene_guess": {
      const scene = content.scenes.find((s) => s.key === action.scene);
      if (!scene || state.sceneGuesses[scene.key] !== undefined || !scene.predict.options.some((o) => o.key === action.option)) return state;
      return { ...state, sceneGuesses: { ...state.sceneGuesses, [scene.key]: action.option } };
    }
    case "scene_finished":
      if (state.scenesFinished.includes(action.scene) || !content.scenes.some((s) => s.key === action.scene)) return state;
      return { ...state, scenesFinished: [...state.scenesFinished, action.scene] };
    case "sort_move": {
      const sort = state.sort;
      if (!content.sort || !sort) return state;
      const moves = [...sort.moves, action.move];
      const board = sortIntoGroups(content.sort, sort.start, null, moves, rulesForFormat(state.rules, "sort_into_groups"));
      if ("error" in board) return state;
      const next = { ...state, sort: { start: sort.start, moves, board, asksOpenBasket: false } };
      const before = progress.sort_placed ?? [];
      const changed = board.placed.length !== before.length || board.placed.some((p, i) => p.item !== before[i]?.item);
      return changed ? save(next, { sort_placed: board.placed }, now) : next;
    }
    case "sort_ask_open_basket":
      return state.sort ? { ...state, sort: { ...state.sort, asksOpenBasket: true } } : state;
    case "arrange_move": {
      const arrange = state.arrange;
      const block = content.arrange;
      if (!block || !arrange) return state;
      const moves = [...arrange.moves, action.move];
      const board = arrangeBoard(block, arrange.start, moves, arrangeRulesFor(state.rules, state.presentation));
      if ("error" in board) return state;
      const next = { ...state, arrange: { start: arrange.start, moves, board } };
      const placed = Object.fromEntries(Object.entries(board.placed).filter(([slot]) => !block.fixed?.includes(slot)));
      return samePairs(placed, progress.arrange_placed ?? {}) ? next : save(next, { arrange_placed: placed }, now);
    }
    case "arrange_quiz_move": {
      const item = read.findItem(state, action.phase, action.key);
      if (!item || item.format !== "arrange_board" || read.questionStatus(state, action.phase, item).kind === "done") return state;
      const rules = read.arrangeQuizRules(state, item);
      const base = read.arrangeQuizActions(state, action.phase, item);
      const before = arrangeBoard(item, {}, base, rules);
      const after = arrangeBoard(item, {}, [...base, action.move], rules);
      if ("error" in before || "error" in after) return state;
      const key = read.hintKey(item, action.phase);
      if ("check" in action.move && after.tries > before.tries) {
        const cleared = { ...state, arrangeDrafts: { ...state.arrangeDrafts, [key]: [] } };
        return submit(cleared, action.phase, item, { board: before.placed }, now);
      }
      return { ...state, arrangeDrafts: { ...state.arrangeDrafts, [key]: [...(state.arrangeDrafts[key] ?? []), action.move] } };
    }
    case "think_choose":
      return content.readPassage?.stop_and_think?.options.some((o) => o.key === action.option)
        ? { ...state, thinkChoice: action.option }
        : state;
    case "experiment_toggle_adult":
      if (step !== "experiment") return state;
      return { ...state, experiment: { ...state.experiment, adultChecked: !state.experiment.adultChecked } };
    case "experiment_predict":
      if (step !== "experiment" || !content.experiment?.predict.options.some((o) => o.key === action.option)) return state;
      return { ...state, experiment: { ...state.experiment, prediction: action.option } };
    case "experiment_observe": {
      if (step !== "experiment" || !content.experiment?.observe.options.some((o) => o.key === action.option)) return state;
      const next = { ...state, experiment: { ...state.experiment, observation: action.option } };
      // Reaching Giải thích earns `xp_experiment` and clears the "để dành" mark.
      return progress.experiment_done ? next : save({ ...next, experimentMark: "cleared" }, { experiment_done: true }, now);
    }
    case "experiment_next": {
      const experiment = content.experiment;
      if (step !== "experiment" || !experiment || !read.experimentCanGoOn(state)) return state;
      const e = state.experiment;
      const to = (patch: Partial<ExperimentState>) => ({ ...state, experiment: { ...e, ...patch } });
      if (e.stage === "prepare") return to({ stage: "predict" });
      if (e.stage === "predict") return to({ stage: experiment.steps.length ? "doing" : "observe", stepIndex: 0 });
      if (e.stage === "doing") return e.stepIndex + 1 < experiment.steps.length ? to({ stepIndex: e.stepIndex + 1 }) : to({ stage: "observe" });
      return advance(state, now);
    }
    case "experiment_back": {
      if (step !== "experiment") return state;
      const e = state.experiment;
      if (e.stage === "predict") return { ...state, experiment: { ...e, stage: "prepare" } };
      if (e.stage !== "doing") return state;
      return { ...state, experiment: e.stepIndex > 0 ? { ...e, stepIndex: e.stepIndex - 1 } : { ...e, stage: "predict" } };
    }
    case "experiment_later":
      if (step !== "experiment" || state.experiment.stage === "observe") return state;
      return advance(progress.experiment_done ? state : { ...state, experimentMark: "saved" }, now);
    case "open_reveal":
      if (step !== "open_response" || progress.open_response_revealed) return state;
      return save(state, { open_response_revealed: true, open_response_points: state.openChecked.length }, now);
    case "open_toggle_point": {
      if (!progress.open_response_revealed || !content.openResponse?.points.some((p) => p.key === action.point)) return state;
      const checked = state.openChecked.includes(action.point)
        ? state.openChecked.filter((k) => k !== action.point)
        : [...state.openChecked, action.point];
      return save({ ...state, openChecked: checked }, { open_response_points: checked.length }, now);
    }
    default:
      return state;
  }
}
