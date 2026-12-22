import type {
  ArrangeBoard,
  ArrangeBoardItem,
  ExploreGroups,
  HomeExperiment,
  Lesson,
  MotionScene,
  OpenResponse,
  QuizItem,
  ReadPassage,
  SortIntoGroups,
  WordList,
} from "@science-kids/content-schema";
import type { ArrangeAction, ArrangeState } from "../scoring/arrange.ts";
import type { LessonScore } from "../scoring/item.ts";
import type { OpenResponseOutcome, Stars, XPAward } from "../scoring/progress.ts";
import type { SortAction, SortState } from "../scoring/sort.ts";
import type { AgeGroup, AttemptProgress, AttemptRecord, Presentation, QuestionPhase, Rules, SortPlacement, Step, Try } from "../types.ts";

/** An ISO 8601 string or epoch milliseconds. The engine never reads the clock. */
export type Instant = string | number;

/** What the app can draw. A missing key means everything the engine knows. */
export interface Supports {
  questionFormats?: readonly string[];
  learnTypes?: readonly string[];
  playTypes?: readonly string[];
  experiment?: boolean;
  openResponse?: boolean;
}

export interface SessionOptions {
  /** UUID made by the app; ignored when `saved` is resumed. */
  attemptId: string;
  childId: string;
  /** The topic's `age_group` (not the profile's). */
  ageGroup: AgeGroup;
  /** IANA name, for `local_date`. */
  timeZone: string;
  now: Instant;
  contentVersion?: string;
  /** The stored attempt under way of this child and lesson, if any. */
  saved?: AttemptProgress | null;
  /** Finished attempts (any child or lesson; filtered here), for the stars. */
  history?: readonly AttemptRecord[];
  supports?: Supports;
  /** Debug: open on this step (`&step=quiz:2`). Ignored when the lesson has no such step. */
  startAt?: Step;
}

/** Something of the lesson this session leaves out; log it, never crash. */
export interface Skipped {
  kind: "question" | "block";
  key: string;
  type: string;
}

export interface LessonContent {
  warmup: QuizItem[];
  quiz: QuizItem[];
  explore: ExploreGroups | null;
  wordList: WordList | null;
  readPassage: ReadPassage | null;
  scenes: MotionScene[];
  sort: SortIntoGroups | null;
  arrange: ArrangeBoard | null;
  experiment: HomeExperiment | null;
  openResponse: OpenResponse | null;
  steps: Step[];
  skipped: Skipped[];
}

export type ExperimentStage = "prepare" | "predict" | "doing" | "observe";

export interface ExperimentState {
  stage: ExperimentStage;
  /** Index in `experiment.steps` while `doing`. */
  stepIndex: number;
  adultChecked: boolean;
  prediction: string | null;
  observation: string | null;
}

export interface LessonSummary {
  score: LessonScore;
  xp: XPAward;
  stars: Stars;
  record: AttemptRecord;
  openResponse: OpenResponseOutcome | null;
}

/** Plain data: safe to keep in React state; never mutated by the engine. */
export interface SessionState {
  lesson: Lesson;
  /** Rules of the lesson's age group. */
  rules: Rules;
  ageGroup: AgeGroup;
  presentation: Presentation;
  timeZone: string;
  contentVersion: string | null;
  history: AttemptRecord[];
  content: LessonContent;
  progress: AttemptProgress;
  sort: { start: SortPlacement[]; moves: SortAction[]; board: SortState; asksOpenBasket: boolean } | null;
  arrange: { start: Record<string, string>; moves: ArrangeAction[]; board: ArrangeState } | null;
  /** Moves on an `arrange_board` question since its last check, by `hintKey`. */
  arrangeDrafts: Record<string, ArrangeAction[]>;
  experiment: ExperimentState;
  /** "Thí nghiệm để dành": the app stores the mark ("saved") or removes it ("cleared"). */
  experimentMark: "saved" | "cleared" | null;
  thinkChoice: string | null;
  openChecked: string[];
  /** Memory only: never saved, never scored. */
  sceneGuesses: Record<string, string>;
  scenesFinished: string[];
  /** Set once, on the way into Tổng kết: the app appends `record` and deletes the progress. */
  summary: LessonSummary | null;
}

export type SessionAction =
  | { type: "advance" }
  | { type: "back_to_learn" }
  | { type: "pause" }
  | { type: "submit"; phase: QuestionPhase; key: string; try: Try }
  | { type: "mark_hint"; phase: QuestionPhase; key: string }
  | { type: "select_group"; key: string }
  | { type: "scene_guess"; scene: string; option: string }
  | { type: "scene_finished"; scene: string }
  | { type: "sort_move"; move: SortAction }
  | { type: "sort_ask_open_basket" }
  | { type: "arrange_move"; move: ArrangeAction }
  | { type: "arrange_quiz_move"; phase: QuestionPhase; key: string; move: ArrangeAction }
  | { type: "think_choose"; option: string }
  | { type: "experiment_toggle_adult" }
  | { type: "experiment_predict"; option: string }
  | { type: "experiment_observe"; option: string }
  | { type: "experiment_next" }
  | { type: "experiment_back" }
  | { type: "experiment_later" }
  | { type: "open_reveal" }
  | { type: "open_toggle_point"; point: string };

export type TimedAction = SessionAction & { now: Instant };

export type ArrangeQuestion = ArrangeBoardItem;

export type ExploreGroup = ExploreGroups["groups"][number];
