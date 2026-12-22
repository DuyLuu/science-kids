// Read-only views of a session.
import type { ArrangeBoardItem, MotionScene, QuizItem, VocabTerm, WordList } from "@science-kids/content-schema";
import { arrangeBoard, arrangeBoardOrder, type ArrangeAction, type ArrangeState } from "../scoring/arrange.ts";
import { scoreItem, type ItemScore } from "../scoring/item.ts";
import { computeItemXP, type OpenResponseOutcome } from "../scoring/progress.ts";
import { SHELF_KEY, shuffled, shuffledAvoiding } from "../order.ts";
import { arrangeRulesFor, rulesForFormat } from "../rules.ts";
import type { AttemptProgress, QuestionPhase, QuestionStatus, Rules, Step, Try } from "../types.ts";
import { bankCards, sameStep, type ArrangeFields } from "./content.ts";
import type { ExploreGroup, SessionState } from "./types.ts";

export const isExplorer = (state: SessionState): boolean => state.presentation === "explorer";
export const currentStep = (state: SessionState): Step => state.progress.step;

export function questionItems(state: SessionState, phase: QuestionPhase): QuizItem[] {
  return phase === "warmup" ? state.content.warmup : state.content.quiz;
}

export function findItem(state: SessionState, phase: QuestionPhase, key: string): QuizItem | null {
  return questionItems(state, phase).find((item) => item.key === key) ?? null;
}

/** The question of the current step, `null` on other steps. */
export function currentQuestion(state: SessionState): { phase: QuestionPhase; index: number; item: QuizItem } | null {
  const step = state.progress.step;
  if (step.name !== "warmup" && step.name !== "quiz") return null;
  const item = questionItems(state, step.name)[step.index];
  return item ? { phase: step.name, index: step.index, item } : null;
}

export function triesOf(state: SessionState, phase: QuestionPhase, item: QuizItem): Try[] {
  return (phase === "warmup" ? state.progress.warmup_tries : state.progress.quiz_tries)[item.key] ?? [];
}

export function questionRules(state: SessionState, item: QuizItem): Rules {
  return rulesForFormat(state.rules, item.format);
}

export function questionStatus(state: SessionState, phase: QuestionPhase, item: QuizItem): QuestionStatus {
  const tries = triesOf(state, phase, item);
  const last = tries[tries.length - 1];
  if (!last) return { kind: "open" };
  const rules = questionRules(state, item);
  const score = scoreItem(item, tries, rules);
  if ("error" in score) return { kind: "done", correct: false, firstTry: false, last };
  if (score.final_correct) return { kind: "done", correct: true, firstTry: score.try_results.length === 1, last };
  if (tries.length >= rules.max_tries) return { kind: "done", correct: false, firstTry: false, last };
  return { kind: "retry", last };
}

export function itemScore(state: SessionState, phase: QuestionPhase, item: QuizItem): ItemScore | null {
  const tries = triesOf(state, phase, item);
  if (tries.length === 0) return null;
  const score = scoreItem(item, tries, questionRules(state, item));
  return "error" in score ? null : score;
}

/** XP of a finished quiz question; `null` in Khởi động, in Explorer and while open. */
export function xpEarned(state: SessionState, phase: QuestionPhase, item: QuizItem): number | null {
  const score = itemScore(state, phase, item);
  if (phase !== "quiz" || isExplorer(state) || !score || questionStatus(state, phase, item).kind !== "done") return null;
  return computeItemXP(score, state.rules);
}

/** Key in `hints_used` (and of a board draft). */
export function hintKey(item: { key: string }, phase: QuestionPhase): string {
  return phase === "warmup" ? `warmup/${item.key}` : item.key;
}

export function hintOpened(state: SessionState, phase: QuestionPhase, item: QuizItem): boolean {
  return state.progress.hints_used.includes(hintKey(item, phase));
}

export function quizAnsweredCount(state: SessionState): number {
  return state.content.quiz.filter((item) => questionStatus(state, "quiz", item).kind === "done").length;
}

// Order on the screen (not shuffled: true/false, bars of a chart, blanks of a sentence).

export function shownOptions(state: SessionState, item: QuizItem) {
  if (item.format === "single_choice" || item.format === "multi_choice") return shuffled(item.options, state.progress.attempt_id, item.key);
  return item.format === "picture_bar_chart" ? item.options : [];
}

export function shownBank(state: SessionState, item: QuizItem) {
  return item.format === "fill_blank_bank" ? shuffled(item.bank, state.progress.attempt_id, item.key) : [];
}

export function shownOrderCards(state: SessionState, item: QuizItem) {
  return item.format === "order_sequence" ? shuffledAvoiding(item.items, item.answer, state.progress.attempt_id, item.key) : [];
}

function bankOrder(board: ArrangeFields, attemptId: string, key: string) {
  const answers = new Map(board.slots.map((s) => [s.key, s.answer]));
  const answerOrder = arrangeBoardOrder(board).filter((slot) => !board.fixed?.includes(slot)).map((slot) => answers.get(slot)!);
  return shuffledAvoiding(bankCards(board), answerOrder, attemptId, key);
}

/** The bank of a board question. */
export function shownArrangeCards(state: SessionState, item: QuizItem) {
  return item.format === "arrange_board" ? bankOrder(item, state.progress.attempt_id, item.key) : [];
}

/** Chơi: the cards of the baskets as the shelf shows them. */
export function sortShelf(state: SessionState) {
  return state.content.sort ? shuffled(state.content.sort.items, state.progress.attempt_id, SHELF_KEY) : [];
}

/** Chơi: the bank of the board. */
export function arrangeBank(state: SessionState) {
  return state.content.arrange ? bankOrder(state.content.arrange, state.progress.attempt_id, SHELF_KEY) : [];
}

// Board questions (two tiers: the board locks, each check is one scored try).

export function arrangeQuizActions(state: SessionState, phase: QuestionPhase, item: ArrangeBoardItem): ArrangeAction[] {
  const actions: ArrangeAction[] = [];
  for (const attempt of triesOf(state, phase, item)) {
    if (!("board" in attempt)) continue;
    for (const slot of item.slots) {
      const card = attempt.board[slot.key];
      if (!item.fixed?.includes(slot.key) && card !== undefined) actions.push({ card, to: slot.key });
    }
    actions.push({ check: true });
  }
  return actions.concat(state.arrangeDrafts[hintKey(item, phase)] ?? []);
}

/** A board question always plays `check_all`. */
export function arrangeQuizRules(state: SessionState, item: QuizItem): Rules {
  return { ...questionRules(state, item), arrange_mode: "check_all" };
}

export function arrangeQuizState(state: SessionState, phase: QuestionPhase, item: QuizItem): ArrangeState | null {
  if (item.format !== "arrange_board") return null;
  const board = arrangeBoard(item, {}, arrangeQuizActions(state, phase, item), arrangeQuizRules(state, item));
  return "error" in board ? null : board;
}

// Học / Đọc.

export type LearnPage =
  | { kind: "group"; group: ExploreGroup }
  | { kind: "scene"; scene: MotionScene }
  | { kind: "words"; list: WordList };

export function learnPages(state: SessionState): LearnPage[] {
  const pages: LearnPage[] = [];
  for (const group of state.content.explore?.groups ?? []) {
    pages.push({ kind: "group", group });
    const scene = state.content.scenes.find((s) => s.after_group === group.key);
    if (scene) pages.push({ kind: "scene", scene });
  }
  const list = state.content.wordList;
  if (list && list.term_keys.length > 0) pages.push({ kind: "words", list });
  return pages;
}

/** The page to open on: the group last opened. */
export function learnPageIndex(state: SessionState): number {
  const index = learnPages(state).findIndex((p) => p.kind === "group" && p.group.key === state.progress.explore_selected);
  return Math.max(index, 0);
}

/** `complete_when: all_seen`. Đọc is complete when its last page is reached (the screen's arrow). */
export function learnComplete(state: SessionState): boolean {
  const { explore, readPassage } = state.content;
  if (readPassage || !explore) return true;
  return explore.groups.every((g) => state.progress.explore_seen.includes(g.key));
}

export type ReadPage = { kind: "paragraph"; index: number } | { kind: "stop" } | { kind: "words" };

export function readPages(state: SessionState): ReadPage[] {
  const read = state.content.readPassage;
  if (!read) return [];
  const pages: ReadPage[] = [];
  read.paragraphs.forEach((_, index) => {
    pages.push({ kind: "paragraph", index });
    const stop = read.stop_and_think;
    if (stop && stop.after_paragraph === index + 1 && index + 1 < read.paragraphs.length && stop.options.length >= 2 && stop.options.length <= 3) {
      pages.push({ kind: "stop" });
    }
  });
  if (state.content.wordList?.term_keys.length) pages.push({ kind: "words" });
  return pages;
}

export function vocabTerm(state: SessionState, key: string): VocabTerm | null {
  return state.lesson.vocab.find((v) => v.key === key) ?? null;
}

/** The arrow of a scene page opens after the guess and the last cue. */
export function sceneOpens(state: SessionState, scene: { key: string }): boolean {
  return state.sceneGuesses[scene.key] !== undefined && state.scenesFinished.includes(scene.key);
}

// Progress strip.

export type LessonPart = "warmup" | "learn" | "read" | "play" | "experiment" | "quiz";

export function lessonParts(state: SessionState): LessonPart[] {
  const { content } = state;
  const parts: LessonPart[] = ["warmup", content.readPassage ? "read" : "learn"];
  if (content.sort || content.arrange) parts.push("play");
  if (content.experiment) parts.push("experiment");
  parts.push("quiz");
  return parts;
}

export function lessonPartIndex(state: SessionState): number {
  const parts = lessonParts(state);
  const name = state.progress.step.name;
  const part: LessonPart =
    name === "learn" ? (state.content.readPassage ? "read" : "learn")
    : name === "warmup" || name === "play" || name === "experiment" ? name
    : "quiz";
  const index = parts.indexOf(part);
  return index < 0 ? parts.length - 1 : index;
}

export function stepIndex(state: SessionState): number {
  return state.content.steps.findIndex((s) => sameStep(s, state.progress.step));
}

export function stepAfter(state: SessionState, step: Step = state.progress.step): Step | null {
  const index = state.content.steps.findIndex((s) => sameStep(s, step));
  return index < 0 ? null : (state.content.steps[index + 1] ?? null);
}

// Chơi.

export const hasPlay = (state: SessionState): boolean => state.content.sort !== null || state.content.arrange !== null;
export const playDone = (state: SessionState): boolean => state.sort?.board.done === true || state.arrange?.board.done === true;

/** One basket open at a time (`play_mode`, Explorer). */
export function sortOneAtATime(state: SessionState): boolean {
  return state.content.sort !== null && rulesForFormat(state.rules, "sort_into_groups").play_mode === "one_group_at_a_time";
}

export function sortOpenGroup(state: SessionState) {
  const key = state.sort?.board.current_group;
  return state.content.sort?.groups.find((g) => g.key === key) ?? null;
}

/** All baskets at once: the one basket lit, for the card in focus, else the card last touched. */
export function sortLitGroup(state: SessionState, focus: string | null, lastTouched: string | null): string | null {
  const card = focus ?? lastTouched;
  if (!state.sort || !card || !state.sort.board.hinted.includes(card)) return null;
  return state.content.sort?.items.find((i) => i.key === card)?.group ?? null;
}

/** Explorer board: the place lit now, `null` once done. */
export function arrangeLitSlot(state: SessionState): string | null {
  const board = state.content.arrange;
  const now = state.arrange?.board;
  if (!board || !now || now.done || arrangeRulesFor(state.rules, state.presentation).arrange_mode !== "one_slot_at_a_time") return null;
  return arrangeBoardOrder(board).find((s) => !board.fixed?.includes(s) && now.placed[s] === undefined) ?? null;
}

/** The XP chips ("+10 XP"); `null` for Explorer and when the rules give none. */
export function playXP(state: SessionState): number | null {
  return !isExplorer(state) && hasPlay(state) && (state.rules.xp_game_complete ?? 0) > 0 ? state.rules.xp_game_complete! : null;
}

export function openResponseXP(state: SessionState): number | null {
  return !isExplorer(state) && (state.rules.xp_open_response ?? 0) > 0 ? state.rules.xp_open_response! : null;
}

// Scientist.

export function experimentCanGoOn(state: SessionState): boolean {
  const e = state.experiment;
  if (e.stage === "prepare") return e.adultChecked;
  if (e.stage === "predict") return e.prediction !== null;
  return e.stage === "doing" || e.observation !== null;
}

export function openResponseOutcome(state: SessionState): OpenResponseOutcome | null {
  const open = state.content.openResponse;
  if (!open || !state.content.steps.some((s) => s.name === "open_response")) return null;
  return {
    revealed: state.progress.open_response_revealed === true,
    points_checked: Math.min(state.progress.open_response_points ?? 0, open.points.length),
    points_total: open.points.length,
  };
}

/** Whether the screen's main "next" button is open (the listen gate is separate). */
export function canAdvance(state: SessionState): boolean {
  if (!stepAfter(state)) return false;
  const question = currentQuestion(state);
  if (question) return questionStatus(state, question.phase, question.item).kind === "done";
  switch (state.progress.step.name) {
    case "learn": return learnComplete(state);
    case "play": return playDone(state);
    case "experiment": return state.experiment.stage === "observe" && state.experiment.observation !== null;
    case "open_response": return state.progress.open_response_revealed === true;
    default: return true;
  }
}

/** What to store as the attempt under way; `null` once the attempt is finished (delete it). */
export function progressToSave(state: SessionState): AttemptProgress | null {
  return state.summary ? null : state.progress;
}
