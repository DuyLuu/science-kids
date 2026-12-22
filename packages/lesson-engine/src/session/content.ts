// What a lesson shows in this build (`LessonSession.init` of iOS): items, blocks and steps.
import type { ArrangeBoard, ArrangeBoardItem, Lesson, MotionScene, QuizItem } from "@science-kids/content-schema";
import { arrangeBoard } from "../scoring/arrange.ts";
import { sortIntoGroups } from "../scoring/sort.ts";
import type { Presentation, Step } from "../types.ts";
import type { LessonContent, Skipped, Supports } from "./types.ts";

export type ArrangeFields = ArrangeBoard | ArrangeBoardItem;

/** The cards the child places: every card but those of the fixed places, in content order. */
export function bankCards(board: ArrangeFields): ArrangeFields["cards"] {
  const fixedCards = new Set(board.slots.filter((s) => board.fixed?.includes(s.key)).map((s) => s.answer));
  return board.cards.filter((c) => !fixedCards.has(c.key));
}

/** The board can be played; otherwise it is left out instead of trapping the child. */
export function isArrangePlayable(board: ArrangeFields): boolean {
  if (!Array.isArray(board.slots) || !Array.isArray(board.cards) || board.slots.length === 0) return false;
  const answers = new Set(board.slots.map((s) => s.answer));
  const cards = new Set(board.cards.map((c) => c.key));
  if (answers.size !== board.slots.length || board.cards.length !== board.slots.length) return false;
  if (answers.size !== cards.size || ![...answers].every((k) => cards.has(k))) return false;
  if (bankCards(board).length === 0) return false;
  return !("error" in arrangeBoard(board, {}, [], { max_tries: 2 }));
}

/** A scene this build can play (`MotionScene.isPlayable` of iOS); any other is left out, so that its page never holds the child. */
export function isScenePlayable({ version, axis, frame, cues, predict }: MotionScene): boolean {
  if (version > 1 || !axis || !(axis.max > axis.min) || !(frame?.width > 0) || !(frame.height > 0)) return false;
  if (!Array.isArray(cues) || cues.length === 0 || !((predict?.options?.length ?? 0) >= 2)) return false;
  return cues.every((cue, i) => cue.t >= axis.min && cue.t <= axis.max && (i === 0 || cue.t > cues[i - 1]!.t));
}

const FORMATS: Record<Presentation, readonly string[]> = {
  explorer: ["single_choice", "true_false", "order_sequence"],
  discoverer: ["single_choice", "multi_choice", "true_false", "fill_blank_bank", "order_sequence", "picture_bar_chart", "arrange_board"],
};

function isShowable(item: QuizItem): boolean {
  switch (item.format) {
    case "single_choice":
    case "multi_choice":
      return Array.isArray(item.options);
    case "picture_bar_chart":
      return Array.isArray(item.options) && Array.isArray(item.chart?.bars);
    case "true_false":
      return typeof item.answer === "boolean";
    case "fill_blank_bank":
      return Array.isArray(item.bank) && Array.isArray(item.answers);
    case "order_sequence":
      return Array.isArray(item.items) && Array.isArray(item.answer);
    case "arrange_board":
      return isArrangePlayable(item);
    default:
      return false;
  }
}

export function lessonContent(lesson: Lesson, presentation: Presentation, supports: Supports = {}): LessonContent {
  const skipped: Skipped[] = [];
  const allows = (list: readonly string[] | undefined, type: string) => list === undefined || list.includes(type);

  const questions = (items: readonly QuizItem[] | undefined) =>
    (items ?? []).filter((item) => {
      const ok = FORMATS[presentation].includes(item.format) && allows(supports.questionFormats, item.format) && isShowable(item);
      if (!ok) skipped.push({ kind: "question", key: item.key, type: item.format });
      return ok;
    });
  const warmup = questions(lesson.warmup);
  const quiz = questions(lesson.quiz);

  const content: LessonContent = {
    warmup, quiz, explore: null, wordList: null, readPassage: null, scenes: [], sort: null, arrange: null,
    experiment: null, openResponse: null, steps: [], skipped,
  };
  const scenes: LessonContent["scenes"] = [];
  for (const block of lesson.learn ?? []) {
    const skip = () => skipped.push({ kind: "block", key: block.key, type: block.type });
    if (!allows(supports.learnTypes, block.type)) {
      skip();
    } else if (block.type === "explore_groups" && Array.isArray(block.groups)) {
      content.explore ??= block;
    } else if (block.type === "word_list" && Array.isArray(block.term_keys)) {
      content.wordList ??= block;
    } else if (block.type === "read_passage" && Array.isArray(block.paragraphs) && block.paragraphs.length > 0) {
      content.readPassage ??= block;
    } else if (block.type === "motion_scene" && isScenePlayable(block)) {
      scenes.push(block);
    } else {
      skip();
    }
  }
  const groupKeys = new Set(content.explore?.groups.map((g) => g.key));
  for (const scene of scenes) {
    if (presentation !== "explorer" && groupKeys.has(scene.after_group)) content.scenes.push(scene);
    else skipped.push({ kind: "block", key: scene.key, type: scene.type });
  }

  const { play, experiment, open_response: open } = lesson;
  if (play) {
    if (allows(supports.playTypes, play.type)) {
      if (play.type === "sort_into_groups" && Array.isArray(play.groups) && Array.isArray(play.items)) {
        const keys = new Set(play.groups.map((g) => g.key));
        // A game the engine refuses would hold the child on Chơi for good.
        const playable = play.items.length > 0 && play.items.every((i) => keys.has(i.group));
        if (playable && !("error" in sortIntoGroups(play, [], null, [], { max_tries: 2 }))) content.sort = play;
      } else if (play.type === "arrange_board" && isArrangePlayable(play)) {
        content.arrange = play;
      }
    }
    if (!content.sort && !content.arrange) skipped.push({ kind: "block", key: play.key, type: play.type });
  }
  if (presentation !== "explorer") {
    if (experiment && supports.experiment !== false && Array.isArray(experiment.steps) && experiment.predict?.options?.length && experiment.observe?.options?.length) {
      content.experiment = experiment;
    }
    if (open && supports.openResponse !== false && open.points?.length) content.openResponse = open;
  }
  if (experiment && !content.experiment) skipped.push({ kind: "block", key: experiment.key, type: experiment.type });
  if (open && !content.openResponse) skipped.push({ kind: "block", key: open.key, type: open.type });

  const steps: Step[] = content.warmup.map((_, index) => ({ name: "warmup", index }));
  if (content.explore || content.wordList || content.readPassage) steps.push({ name: "learn" });
  if (content.sort || content.arrange) steps.push({ name: "play" });
  if (content.experiment) steps.push({ name: "experiment" });
  content.quiz.forEach((_, index) => steps.push({ name: "quiz", index }));
  if (content.openResponse && content.quiz.length > 0) steps.push({ name: "open_response" });
  steps.push({ name: "recap" }, { name: "reward" });
  content.steps = steps;
  return content;
}

export function sameStep(a: Step, b: Step): boolean {
  return a.name === b.name && ("index" in a ? a.index : -1) === ("index" in b ? b.index : -1);
}
