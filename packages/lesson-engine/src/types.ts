// Shapes shared by the engine. Field names that are stored or compared with test vectors are
// snake_case, exactly as in the vectors and in `AttemptStore.swift`.

export type AgeGroup = "explorer" | "discoverer" | "scientist";
/** Scientist plays like Discoverer and keeps its own blocks (`LessonPresentation`). */
export type Presentation = "explorer" | "discoverer";
/** `child_profiles.language_mode`. `bilingual` is "Cả hai". */
export type LanguageMode = "bilingual" | "en_first" | "vi_first";
/** `child_profiles.voice_mode`. */
export type VoiceMode = "en" | "vi" | "both";
export type QuestionPhase = "warmup" | "quiz";
export type PlayMode = "all_at_once" | "one_group_at_a_time";
export type ArrangeMode = "check_all" | "one_slot_at_a_time";

/**
 * Scoring parameters of one age group: the flat object of `content/rules.json`
 * (`rules[ageGroup]`). Only the keys the engine reads are typed; others are ignored.
 */
export interface Rules {
  max_tries: number;
  max_tries_by_format?: Record<string, number>;
  partial_order_min?: number | null;
  pass_threshold: { num: number; den: number };
  mastery_gap_days: number;
  rest_days_per_week?: number;
  play_mode?: PlayMode | (string & {});
  arrange_mode?: ArrangeMode | (string & {});
  xp_per_correct?: number;
  xp_lesson_complete?: number;
  xp_game_complete?: number;
  xp_open_response?: number;
  xp_experiment?: number;
}

/** One answer of the child (vector `input.tries[i]`, `quiz_answers.answer`). */
export type Try =
  | { selected: string }
  | { selected: string[] }
  | { value: boolean }
  | { filled: string[] }
  | { order: string[] }
  | { board: Record<string, string> };

export type QuestionStatus =
  | { kind: "open" }
  /** Wrong, with a try left: show the hint, "Thử lại". */
  | { kind: "retry"; last: Try }
  | { kind: "done"; correct: boolean; firstTry: boolean; last: Try };

export type Step =
  | { name: "warmup"; index: number }
  | { name: "learn" }
  | { name: "play" }
  | { name: "experiment" }
  | { name: "quiz"; index: number }
  | { name: "open_response" }
  | { name: "recap" }
  | { name: "reward" };

export interface SortPlacement {
  item: string;
  group: string;
}

/** An attempt under way (`AttemptProgress`). Dates are ISO 8601, whole seconds, `Z`. */
export interface AttemptProgress {
  attempt_id: string;
  child_id: string;
  lesson_id: string;
  started_at: string;
  updated_at: string;
  step: Step;
  warmup_tries: Record<string, Try[]>;
  quiz_tries: Record<string, Try[]>;
  /** Quiz questions by key, Khởi động ones as `warmup/<key>`. */
  hints_used: string[];
  explore_seen: string[];
  explore_selected?: string;
  sort_placed?: SortPlacement[];
  arrange_placed?: Record<string, string>;
  play_completed: boolean;
  is_paused: boolean;
  experiment_done?: boolean;
  open_response_revealed?: boolean;
  open_response_points?: number;
}

export interface AttemptAnswer {
  item_id: string;
  /** 1-based position in the quiz. */
  slot: number;
  correct: boolean;
  points: number;
  answer: Try[];
  hint_used: boolean;
  tries: number;
}

/** A finished attempt (`AttemptRecord`). */
export interface AttemptRecord {
  id: string;
  child_id: string;
  lesson_id: string;
  content_version?: string;
  started_at: string;
  completed_at: string;
  score: number;
  max_score: number;
  duration_s: number;
  xp: number;
  stars: number;
  local_date: string;
  answers: AttemptAnswer[];
}
