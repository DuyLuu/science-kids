// CONTRACT (locked after SK-200): what a lesson step gets, and where each feature puts its
// renderer. A feature writes only its own `features/<name>/register.ts` (exporting `register`).
//
// WHO DOES WHAT IN A STEP (web-plan.md 9):
// - The shell draws the header, picks the renderer, and mounts it only after `speech.addSources`
//   has the lesson's clips. It never calls `autoplay` for a renderer; it stops the voice when the
//   child leaves the lesson.
// - A step renderer reads its own opening aloud with `useOpeningSpeech(ctx, utterance, pageKey)`
//   (use-opening-speech.ts), every renderer, also with `null` (silence), so that the voice of the
//   step before does not go on. Never `speech.autoplay` in an effect of its own.
// - A step renderer draws its own way on: its button dispatches `advance` (or turns its page).
// - The screens that lead into a lesson (`/home`, `/topic`) call `speech.unlock()` inside the click.
import type { LearnBlock, PlayBlock, QuizItem } from '@science-kids/content-schema';
import type {
  AgeGroup, LanguageMode, QuestionPhase, QuestionStatus, SessionAction, SessionState, SpeechContext, Try, VoiceMode,
} from '@science-kids/lesson-engine';
import type { FC, ReactNode } from 'react';
import type { Speech } from '../../audio/types.ts';
import type { Assets } from '../../content/assets.ts';
import type { TopicSummary } from '../../content/types.ts';
import { register as learn } from '../learn/register.ts';
import { register as play } from '../play/register.ts';
import { register as quiz } from '../quiz/register.ts';
import { register as reward } from '../reward/register.ts';
import { register as scene } from '../scene/register.ts';
import { register as scientist } from '../scientist/register.ts';

export interface LessonContext {
  /** Plain data of the engine; `session.lesson` is the lesson, `session.content` its parts. */
  session: SessionState;
  /**
   * Applies the action now (the shell adds `now`, saves) and returns the new state, so that a move
   * can be read out: `const next = ctx.dispatch(…)`, then `ctx.speech.play(…)` with
   * `sortMoveUtterance(next, ctx.speechContext)` when it is not `null`.
   * An action that does not fit returns the same object.
   */
  dispatch(action: SessionAction): SessionState;
  speech: Speech;
  /** For the engine's utterance functions: the profile's voice and the app's own lines. */
  speechContext: SpeechContext;
  assets: Assets;
  topic: TopicSummary;
  ageGroup: AgeGroup;
  languageMode: LanguageMode;
  voiceMode: VoiceMode;
  reducedMotion: boolean;
  /** The merged registry, for a renderer that draws another one (question body, scene page). */
  registry: LessonRegistry;
  /** Leave the lesson (the attempt under way stays saved). */
  exit(): void;
}

export type LearnType = LearnBlock['type'];
export type PlayType = PlayBlock['type'];
export type QuestionFormat = QuizItem['format'];

export interface LearnProps<T extends LearnType = LearnType> {
  block: Extract<LearnBlock, { type: T }>;
  ctx: LessonContext;
  /** Given by a renderer that pages through others (the scene page): its page button, to place. */
  footer?: ReactNode;
}

export interface QuestionProps {
  phase: QuestionPhase;
  index: number;
  item: QuizItem;
  ctx: LessonContext;
}

export interface QuestionBodyProps<F extends QuestionFormat = QuestionFormat> {
  item: Extract<QuizItem, { format: F }>;
  status: QuestionStatus;
  disabled: boolean;
  onTry(attempt: Try): void;
  ctx: LessonContext;
}

export interface LessonRegistry {
  /** `read_passage` draws the whole Đọc step (its word list included). */
  learn: { [T in LearnType]?: FC<LearnProps<T>> };
  play: { [T in PlayType]?: FC<{ block: Extract<PlayBlock, { type: T }>; ctx: LessonContext }> };
  /** The frame of a Khởi động or Quiz question. */
  question?: FC<QuestionProps>;
  questionBody: { [F in QuestionFormat]?: FC<QuestionBodyProps<F>> };
  steps: {
    experiment?: FC<{ ctx: LessonContext }>;
    open_response?: FC<{ ctx: LessonContext }>;
    recap?: FC<{ ctx: LessonContext }>;
    reward?: FC<{ ctx: LessonContext }>;
  };
}

export type Registration = Partial<LessonRegistry>;

export function mergeRegistrations(parts: Record<string, Registration>): LessonRegistry {
  const out: LessonRegistry = { learn: {}, play: {}, questionBody: {}, steps: {} };
  const put = (into: object, from: object | undefined, where: string) => {
    for (const [key, value] of Object.entries(from ?? {})) {
      if (key in into) throw new Error(`registry: ${where}.${key} đăng ký hai lần`);
      (into as Record<string, unknown>)[key] = value;
    }
  };
  for (const [name, part] of Object.entries(parts)) {
    put(out.learn, part.learn, `${name}: learn`);
    put(out.play, part.play, `${name}: play`);
    put(out.questionBody, part.questionBody, `${name}: questionBody`);
    put(out.steps, part.steps, `${name}: steps`);
    if (part.question) put(out, { question: part.question }, name);
  }
  return out;
}

let merged: LessonRegistry | undefined;

/** Merged on first use, so a feature may import this file without an import cycle biting. */
export const lessonRegistry = (): LessonRegistry =>
  (merged ??= mergeRegistrations({ learn, quiz, play, scientist, scene, reward }));
