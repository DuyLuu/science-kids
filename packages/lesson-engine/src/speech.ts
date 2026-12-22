// `LessonSpeech.swift`: which clips a step, a listen button or a move plays. Data only.
//
// Utterances carry every clip of the profile's voice. In "Cả hai" (`language_mode: bilingual`)
// the player sounds `firstVoice` by itself and puts `secondVoice` behind the small VI button.
import type { MotionScene, QuizItem, Spoken } from "@science-kids/content-schema";
import type { ArrangeState } from "./scoring/arrange.ts";
import type { SortState } from "./scoring/sort.ts";
import { bankCards, type ArrangeFields } from "./session/content.ts";
import { lessonRecap, type RecapMyth } from "./session/recap.ts";
import * as read from "./session/selectors.ts";
import type { ExploreGroup, SessionState } from "./session/types.ts";
import type { LanguageMode, QuestionPhase, QuestionStatus, Step, Try, VoiceMode } from "./types.ts";

export interface Clip {
  /** sha256 of the audio. */
  hash: string;
  language: "en" | "vi";
  /** The words the clip says. */
  text: string;
}

export interface Utterance {
  id: string;
  clips: Clip[];
}

/**
 * The app lines of the lesson screens: every `lesson.*` key of `content/ui-voice/strings.json`,
 * with its printed words (the other keys there belong to "Ai đang học?" and the parent gate).
 */
export const APP_LINES = {
  "lesson.play.sort.pick_first": {
    en: "Tap a picture first.",
    vi: "Em chạm một hình trước nhé.",
  },
  "lesson.play.sort.pick_group": {
    en: "Tap the pictures for this basket.",
    vi: "Em chạm vào những hình hợp với giỏ này nhé.",
  },
  "lesson.play.sort.group_done": {
    en: "Basket done! Great job!",
    vi: "Xong một giỏ rồi! Em giỏi lắm!",
  },
  "lesson.play.hint.first.sort": {
    en: "Look at the basket. Tap a picture that fits.",
    vi: "Em nhìn cái giỏ nhé. Rồi chạm vào hình hợp với giỏ.",
  },
  "lesson.play.hint.again.sort": {
    en: "Your turn! Look at the basket. Tap a picture that fits.",
    vi: "Đến lượt em rồi! Em nhìn cái giỏ, rồi chạm vào hình hợp với giỏ nhé.",
  },
  "lesson.play.hint.first.sort_discoverer": {
    en: "Tap a picture to see it up close. Then tap the basket where it belongs. You can also drag it there.",
    vi: "Em chạm vào một hình để xem to hơn. Rồi em chạm vào giỏ hợp với hình đó. Em cũng có thể kéo hình vào giỏ.",
  },
  "lesson.play.hint.again.sort_discoverer": {
    en: "Your turn! Read the names on the baskets. Tap a picture, then tap its basket.",
    vi: "Đến lượt em rồi! Em đọc tên trên các giỏ nhé. Rồi chạm một hình, và chạm vào giỏ của nó.",
  },
  "lesson.arrange.revealed": {
    en: "Here is where each card goes. Look closely.",
    vi: "Đây là chỗ đúng của từng thẻ. Em xem kỹ nhé.",
  },
  "lesson.arrange.check_partial": {
    en: "Not every card is right yet. Try again.",
    vi: "Vẫn còn thẻ chưa đúng chỗ. Em thử lại nhé.",
  },
  "lesson.explorer.tf_intro": {
    en: "True? Tap the thumbs up. Not true? Tap the thumbs down.",
    vi: "Đúng thì chạm ngón tay cái chỉ lên, sai thì chạm ngón tay cái chỉ xuống.",
  },
} as const satisfies Record<string, { en: string; vi: string }>;
export type AppLineKey = keyof typeof APP_LINES;
export const APP_LINE_KEYS = Object.keys(APP_LINES) as AppLineKey[];

export interface SpeechContext {
  voice: VoiceMode;
  /**
   * The app line of a key with its `ui-voice` hashes, given only when the clip says those very
   * words. `null` or absent: the engine's own words (`APP_LINES`), with no sound.
   */
  line?: (key: AppLineKey) => Spoken | null;
}

type Line = Spoken | null | undefined;

/** `en` the EN clip, `vi` the VI clip, `both` EN then VI. A missing clip is left out. */
export function voiceClips(spoken: Spoken, voice: VoiceMode): Clip[] {
  const clips: Clip[] = [];
  if (voice !== "vi" && spoken.audio?.en) clips.push({ hash: spoken.audio.en, language: "en", text: spoken.en });
  if (voice !== "en" && spoken.audio?.vi) clips.push({ hash: spoken.audio.vi, language: "vi", text: spoken.vi });
  return clips;
}

export function utterance(id: string, spoken: readonly Line[], voice: VoiceMode): Utterance {
  return { id, clips: spoken.flatMap((s) => (s ? voiceClips(s, voice) : [])) };
}

/** What sounds by itself and on the main button: EN only in "Cả hai", when there is EN. */
export function firstVoice(u: Utterance, language: LanguageMode): Utterance {
  if (language !== "bilingual") return u;
  const clips = u.clips.filter((c) => c.language === "en");
  return clips.length ? { id: u.id, clips } : u;
}

/** The small VI button of "Cả hai"; `null` when it would do nothing new. */
export function secondVoice(u: Utterance, language: LanguageMode): Utterance | null {
  if (language !== "bilingual") return null;
  const clips = u.clips.filter((c) => c.language !== "en");
  return clips.length && clips.length < u.clips.length ? { id: `${u.id}.second`, clips } : null;
}

/** The words of an app line, to print or to read. */
export function appLine(context: SpeechContext, key: AppLineKey): Spoken {
  return context.line?.(key) ?? APP_LINES[key];
}

// Questions.

/** Instruction tag, then the sentence / the character's statement, then the prompt. */
export function questionSpoken(item: QuizItem): Spoken[] {
  const spoken = item.instruction ? [item.instruction] : [];
  if (item.format === "fill_blank_bank") spoken.push(item.prompt, item.sentence);
  else if (item.format === "true_false") spoken.push(...(item.statement ? [item.statement] : []), item.prompt);
  else spoken.push(item.prompt);
  return spoken;
}

export function isFirstTrueFalse(state: SessionState, item: QuizItem): boolean {
  return [...state.content.warmup, ...state.content.quiz].find((q) => q.format === "true_false")?.id === item.id;
}

export function questionUtterance(state: SessionState, item: QuizItem, context: SpeechContext): Utterance {
  const spoken: Line[] = questionSpoken(item);
  if (read.isExplorer(state) && isFirstTrueFalse(state, item)) spoken.push(appLine(context, "lesson.explorer.tf_intro"));
  return utterance(`question.${item.key}`, spoken, context.voice);
}

/** The name of a picture, word or bar, read after a tap; `true`/`false` for the two cards. */
export function answerName(item: QuizItem, key: string | boolean): Spoken | null {
  if (typeof key === "boolean") return item.format === "true_false" && item.labels ? item.labels[key ? "true" : "false"] : null;
  switch (item.format) {
    case "single_choice":
    case "multi_choice": return item.options.find((o) => o.key === key)?.label ?? null;
    case "order_sequence": return item.items.find((i) => i.key === key)?.label ?? null;
    case "arrange_board": return item.cards.find((c) => c.key === key)?.label ?? null;
    case "fill_blank_bank": return item.bank.find((w) => w.key === key)?.label ?? null;
    case "picture_bar_chart": return item.chart.bars[item.options.findIndex((o) => o.key === key)]?.label ?? null;
    default: return null;
  }
}

export function rightAnswerName(item: QuizItem): Spoken | null {
  if (item.format === "single_choice") return item.options.find((o) => o.correct)?.label ?? null;
  return item.format === "true_false" ? answerName(item, item.answer) : null;
}

/** The `feedback` of what a try picked (an order sequence has none). */
export function answerFeedback(item: QuizItem, attempt: Try): Spoken | null {
  if (item.format === "single_choice" && "selected" in attempt) {
    return item.options.find((o) => o.key === attempt.selected && !o.correct)?.feedback ?? null;
  }
  if (item.format === "picture_bar_chart" && "selected" in attempt) {
    return item.options.find((o) => o.key === attempt.selected && !o.correct)?.feedback ?? null;
  }
  if (item.format === "multi_choice" && "selected" in attempt && Array.isArray(attempt.selected)) {
    const picked = attempt.selected;
    return item.options.find((o) => picked.includes(o.key) && !o.correct && o.feedback)?.feedback ?? null;
  }
  if (item.format === "fill_blank_bank" && "filled" in attempt) {
    for (const [i, key] of attempt.filled.entries()) {
      if (i < item.answers.length && item.answers[i] !== key) {
        const feedback = item.bank.find((w) => w.key === key)?.feedback;
        if (feedback) return feedback;
      }
    }
    return null;
  }
  if (item.format === "true_false" && "value" in attempt) {
    if (attempt.value === item.answer) return null;
    return (attempt.value ? item.feedback_true : item.feedback_false) ?? null;
  }
  return null;
}

const present = (lines: readonly Line[]): Spoken[] => lines.filter((l): l is Spoken => !!l);

export function retryLines(item: QuizItem, last: Try): Spoken[] {
  return present([answerFeedback(item, last), item.hint]);
}

export function resultLines(item: QuizItem, correct: boolean, last: Try): Spoken[] {
  return correct ? [item.explanation_correct] : present([answerFeedback(item, last), item.explanation_wrong]);
}

/** The mascot's bubble. `namesAnswer` (Explorer): out of tries, the right answer's name first. */
export function explorerLine(item: QuizItem, status: QuestionStatus, namesAnswer = false): Spoken[] {
  if (status.kind === "open") return questionSpoken(item);
  if (status.kind === "retry") return retryLines(item, status.last);
  if (!namesAnswer || status.correct) return resultLines(item, status.correct, status.last);
  return present([answerFeedback(item, status.last), rightAnswerName(item), item.explanation_wrong]);
}

export function explorerLineUtterance(state: SessionState, item: QuizItem, status: QuestionStatus, context: SpeechContext, namesAnswer = false): Utterance {
  if (status.kind === "open") return questionUtterance(state, item, context);
  const suffix = status.kind === "retry" ? "hint" : status.correct ? "correct" : "wrong";
  return utterance(`explorer.${item.key}.${suffix}`, explorerLine(item, status, namesAnswer), context.voice);
}

/** The idle reminder (8 s): the question again, then the hint. */
export function explorerIdleUtterance(item: QuizItem, context: SpeechContext): Utterance {
  return utterance(`explorer.${item.key}.idle`, [...questionSpoken(item), item.hint], context.voice);
}

/** After a tap that answers: the name, then the hint or explanation, as one utterance. */
export function answerUtterance(state: SessionState, phase: QuestionPhase, item: QuizItem, name: Spoken | null, context: SpeechContext, namesAnswer = false): Utterance {
  const status = read.questionStatus(state, phase, item);
  const line = status.kind === "open" ? [] : explorerLine(item, status, namesAnswer);
  return utterance(`answer.${item.key}.${read.triesOf(state, phase, item).length}`, [name, ...line], context.voice);
}

/** The feedback sheet's listen button (Discoverer); `null` while open. */
export function resultUtterance(item: QuizItem, status: QuestionStatus, context: SpeechContext): Utterance | null {
  if (status.kind === "open") return null;
  if (status.kind === "retry") return utterance(`retry.${item.key}`, retryLines(item, status.last), context.voice);
  return utterance(`explanation.${item.key}.${status.correct ? "correct" : "wrong"}`, resultLines(item, status.correct, status.last), context.voice);
}

export function hintUtterance(item: QuizItem, context: SpeechContext): Utterance {
  return utterance(`hint.${item.key}`, [item.hint], context.voice);
}

// Học.

/** "Bé có biết?": Explorer and Discoverer. */
export function showsLearnFact(ageGroup: string): boolean {
  return ageGroup === "explorer" || ageGroup === "discoverer";
}

/** Name, sentence, then the fact; without one, the examples. */
export function groupUtterance(state: SessionState, group: ExploreGroup, context: SpeechContext): Utterance {
  const rest = showsLearnFact(state.ageGroup) && group.fact ? [group.fact] : group.examples;
  return utterance(`learn.explore.${group.key}`, [group.label, group.sentence, ...rest], context.voice);
}

export function sceneQuestionUtterance(scene: MotionScene, context: SpeechContext): Utterance {
  return utterance(`learn.scene.${scene.key}.question`, [scene.predict.question], context.voice);
}

/** A cue's `say`; on the last cue, the explanation for the guess after it. */
export function sceneCueUtterance(state: SessionState, scene: MotionScene, index: number, context: SpeechContext): Utterance {
  const cue = scene.cues[index];
  if (!cue) return { id: `learn.scene.${scene.key}.none`, clips: [] };
  const spoken = [cue.say];
  const guess = state.sceneGuesses[scene.key];
  if (index === scene.cues.length - 1 && guess !== undefined) {
    const right = scene.predict.options.find((o) => o.key === guess)?.correct === true;
    spoken.push(right ? scene.predict.explanation_correct : scene.predict.explanation_wrong);
  }
  return utterance(`learn.scene.${scene.key}.cue.${cue.key}`, spoken, context.voice);
}

// Chơi · baskets.

const sortItem = (state: SessionState, key: string) => state.content.sort?.items.find((i) => i.key === key);
const sortGroup = (state: SessionState, key: string) => state.content.sort?.groups.find((g) => g.key === key);
const idAfter = (message: string) => message.slice(message.indexOf(".") + 1);

/** The words of the all-at-once bubble. */
export function sortBubble(state: SessionState, context: SpeechContext): Spoken | null {
  const block = state.content.sort;
  const message = state.sort?.board.message;
  if (!block || message === undefined) return null;
  const kind = message.split(".")[0];
  if (kind === "wrong") return sortItem(state, idAfter(message))?.feedback ?? block.messages.start;
  if (kind === "pick_first") return appLine(context, "lesson.play.sort.pick_first");
  if (kind === "done") return block.messages.done;
  if (kind === "placed") return sortItem(state, idAfter(message))?.label ?? block.messages.start;
  if (kind === "group_done") return appLine(context, "lesson.play.sort.group_done");
  return block.messages.start;
}

export function sortBubbleUtterance(state: SessionState, context: SpeechContext): Utterance {
  const board = state.sort?.board;
  const text = sortBubble(state, context);
  if (board?.message.startsWith("wrong.")) {
    const item = idAfter(board.message);
    return utterance(`play.sort.wrong.${item}.${board.wrong_counts[item] ?? 0}`, [text], context.voice);
  }
  return utterance("play.message", [text], context.voice);
}

/** The open basket's name, then `pick_group`, then `after`; one phrase per language. */
export function sortPickGroupUtterance(group: { key: string; label: Spoken }, context: SpeechContext, after: readonly Spoken[] = []): Utterance {
  const phrase = present([group.label, appLine(context, "lesson.play.sort.pick_group")]);
  const voices: VoiceMode[] = context.voice === "both" ? ["en", "vi"] : [context.voice];
  const clips = voices.flatMap((v) => phrase.flatMap((s) => voiceClips(s, v)));
  return { id: `play.sort.open.${group.key}.${after.length}`, clips: clips.concat(after.flatMap((s) => voiceClips(s, context.voice))) };
}

function oneBasketUtterance(state: SessionState, board: SortState, context: SpeechContext): Utterance | null {
  const block = state.content.sort!;
  const kind = board.message.split(".")[0];
  const key = idAfter(board.message);
  if (kind === "placed") return utterance(`play.sort.placed.${key}`, [sortItem(state, key)?.label], context.voice);
  if (kind === "wrong") return utterance(`play.sort.wrong.${key}.${board.wrong_counts[key] ?? 0}`, [sortItem(state, key)?.feedback], context.voice);
  if (kind === "group_done") return utterance(`play.sort.group_done.${key}`, [appLine(context, "lesson.play.sort.group_done")], context.voice);
  if (kind === "done") return utterance("play.sort.done", [block.messages.done], context.voice);
  if (kind === "locked") return utterance(`play.sort.name.${key}`, [sortItem(state, key)?.label], context.voice);
  return null;
}

/** What the voice says after a `sort_move` (call with the state after it). */
export function sortMoveUtterance(state: SessionState, context: SpeechContext): Utterance | null {
  const block = state.content.sort;
  const board = state.sort?.board;
  if (!block || !board) return null;
  if (read.sortOneAtATime(state)) return oneBasketUtterance(state, board, context);
  const kind = board.message.split(".")[0];
  const key = idAfter(board.message);
  const count = board.placed.length;
  if (kind === "right") return utterance(`play.sort.right.${key}.${count}`, [sortGroup(state, key)?.label], context.voice);
  if (kind === "done") {
    const last = board.placed[count - 1];
    return utterance("play.sort.done", [last ? sortGroup(state, last.group)?.label : null, block.messages.done], context.voice);
  }
  // Discoverer prints a wrong card's feedback and reads it when its speaker is tapped.
  if (kind === "wrong") {
    return read.isExplorer(state)
      ? utterance(`play.sort.wrong.${key}.${board.wrong_counts[key] ?? 0}`, [sortItem(state, key)?.feedback], context.voice)
      : null;
  }
  if (kind === "pick" || kind === "locked") return utterance(`play.sort.name.${key}`, [sortItem(state, key)?.label], context.voice);
  if (kind === "pick_first") return utterance("play.sort.pick_first", [appLine(context, "lesson.play.sort.pick_first")], context.voice);
  return null;
}

/** A basket tapped with no card held: its name, then its cards, or "Tap a picture first". */
export function sortBasketUtterance(state: SessionState, groupKey: string, context: SpeechContext): Utterance | null {
  const group = sortGroup(state, groupKey);
  if (!group) return null;
  const inside = present((state.sort?.board.placed ?? []).filter((p) => p.group === groupKey).map((p) => sortItem(state, p.item)?.label));
  return inside.length === 0
    ? utterance(`play.sort.basket.${groupKey}`, [group.label, appLine(context, "lesson.play.sort.pick_first")], context.voice)
    : utterance(`play.sort.basket.${groupKey}.${inside.length}`, [group.label, ...inside], context.voice);
}

/** One basket at a time: the open basket tapped (dispatch `sort_ask_open_basket` too). */
export function sortOpenBasketUtterance(state: SessionState, context: SpeechContext): Utterance | null {
  const open = read.sortOpenGroup(state);
  if (!open) return null;
  const inside = present((state.sort?.board.placed ?? []).filter((p) => p.group === open.key).map((p) => sortItem(state, p.item)?.label));
  return sortPickGroupUtterance(open, context, inside);
}

export type SortLine = { kind: "pick_group"; group: { key: string; label: Spoken } } | { kind: "line"; spoken: Spoken | null };

/** One basket at a time: what the bubble says. */
export function sortOneBasketLine(state: SessionState, context: SpeechContext): SortLine | null {
  const block = state.content.sort;
  const board = state.sort?.board;
  if (!block || !board) return null;
  const open = read.sortOpenGroup(state);
  const ask: SortLine = open ? { kind: "pick_group", group: open } : { kind: "line", spoken: block.messages.done };
  if (state.sort!.asksOpenBasket) return ask;
  const kind = board.message.split(".")[0];
  const item = () => sortItem(state, idAfter(board.message));
  if (kind === "placed") { const s = item()?.label; return s ? { kind: "line", spoken: s } : ask; }
  if (kind === "wrong") { const s = item()?.feedback; return s ? { kind: "line", spoken: s } : ask; }
  if (kind === "group_done") return { kind: "line", spoken: appLine(context, "lesson.play.sort.group_done") };
  if (kind === "done") return { kind: "line", spoken: block.messages.done };
  return ask;
}

// Chơi · the hint of the baskets (`SortAppLine.hintKey`). The app keeps "seen" per child.

export type SortHintLine = "first" | "again";

export function sortHintKey(state: SessionState, line: SortHintLine): AppLineKey {
  return `lesson.play.hint.${line}.sort${state.ageGroup === "discoverer" ? "_discoverer" : ""}`;
}

/** The hint in the mascot's bubble (and its speaker). */
export function sortHintUtterance(state: SessionState, line: SortHintLine, context: SpeechContext): Utterance {
  const key = sortHintKey(state, line);
  return utterance(`play.hint.${key}`, [appLine(context, key)], context.voice);
}

/**
 * The first time a child opens the baskets: the hint, then the line Chơi opens with. `null` when
 * there is nothing to add (no baskets, game done, no clip of the hint): play `autoplayUtterance`.
 */
export function sortHintOpeningUtterance(state: SessionState, context: SpeechContext): Utterance | null {
  if (!state.content.sort || read.playDone(state)) return null;
  const hint = sortHintUtterance(state, "first", context);
  if (hint.clips.length === 0) return null;
  const opening = autoplayUtterance(state, context, { name: "play" });
  return { id: "play.hint.opening", clips: hint.clips.concat(opening?.clips ?? []) };
}

// Chơi · board.

export function arrangeBubble(state: SessionState, context: SpeechContext): Spoken | null {
  const block = state.content.arrange;
  const board = state.arrange?.board;
  if (!block || !board) return null;
  if (board.message === "done") return block.messages.done;
  if (board.message === "revealed") return appLine(context, "lesson.arrange.revealed");
  if (board.message === "check_partial") return appLine(context, "lesson.arrange.check_partial");
  if (board.message.startsWith("wrong.")) return block.cards.find((c) => c.key === idAfter(board.message))?.feedback ?? block.messages.start;
  return block.messages.start;
}

/** What the voice says after a move on Chơi's board (call with the state after it). */
export function arrangeMoveUtterance(state: SessionState, context: SpeechContext): Utterance | null {
  const block = state.content.arrange;
  const board = state.arrange?.board;
  if (!block || !board) return null;
  const kind = board.message.split(".")[0];
  const key = idAfter(board.message);
  const card = () => block.cards.find((c) => c.key === key);
  if (kind === "placed") return utterance(`play.arrange.placed.${key}`, [card()?.label], context.voice);
  if (kind === "wrong") {
    return read.isExplorer(state) ? utterance(`play.arrange.wrong.${key}.${board.wrong_counts[key] ?? 0}`, [card()?.feedback], context.voice) : null;
  }
  if (kind === "done") return utterance("play.arrange.done", [block.messages.done], context.voice);
  if (kind === "check_partial") return utterance(`play.arrange.check_partial.${board.tries}`, [appLine(context, "lesson.arrange.check_partial")], context.voice);
  if (kind === "revealed") return utterance("play.arrange.revealed", [appLine(context, "lesson.arrange.revealed")], context.voice);
  return null;
}

/** Discoverer: after a check, the `feedback` of every card sent back; `null` when none has one. */
export function arrangeReturnedFeedback(fields: ArrangeFields, before: ArrangeState, after: ArrangeState, id: string, context: SpeechContext): Utterance | null {
  const back = Object.entries(before.placed).filter(([slot]) => !fields.fixed?.includes(slot) && after.placed[slot] === undefined);
  const lines = present(back.map(([, card]) => bankCards(fields).find((c) => c.key === card)?.feedback));
  return lines.length ? utterance(`${id}.hint.${after.tries}`, lines, context.voice) : null;
}

// Tổng kết and Thưởng.

export function recapKeyPointUtterance(state: SessionState, index: number, context: SpeechContext): Utterance {
  return utterance(`recap.key_point.${index}`, [state.lesson.key_points[index]], context.voice);
}

export function recapMythUtterance(myth: RecapMyth, context: SpeechContext): Utterance {
  return utterance("recap.myth", [myth.claim, myth.truth], context.voice);
}

export function recapObjectiveUtterance(state: SessionState, context: SpeechContext): Utterance {
  return utterance("recap.objective", [state.lesson.objective], context.voice);
}

/** Page 1 reads the key points one after the other; page 2 the myth and the objective. */
export function recapReading(state: SessionState, page: 0 | 1, context: SpeechContext): Utterance[] {
  const list: Utterance[] = [];
  if (page === 0) state.lesson.key_points.forEach((_, i) => list.push(recapKeyPointUtterance(state, i, context)));
  else {
    const { myth } = lessonRecap(state);
    if (myth) list.push(recapMythUtterance(myth, context));
    list.push(recapObjectiveUtterance(state, context));
  }
  return list.filter((u) => u.clips.length > 0);
}

export function rewardUtterance(state: SessionState, context: SpeechContext): Utterance | null {
  const collectible = state.lesson.reward.collectible;
  if (!collectible) return null;
  // Explorer: the mascot only names the sticker; the card of the older ones also tells the fact.
  return utterance("reward.card", read.isExplorer(state) ? [collectible.name] : [collectible.name, collectible.fact], context.voice);
}

// Steps.

/**
 * What plays by itself when a step opens; `null`: silence (stop the voice). On Học the app opens
 * the listen gate first, then plays this (`groupUtterance` for the next pages).
 */
export function autoplayUtterance(state: SessionState, context: SpeechContext, step: Step = state.progress.step): Utterance | null {
  const { content } = state;
  switch (step.name) {
    case "warmup":
    case "quiz": {
      const item = read.questionItems(state, step.name)[step.index];
      return item ? questionUtterance(state, item, context) : null;
    }
    case "learn": {
      if (content.readPassage) return null;
      const groups = content.explore?.groups ?? [];
      const group = groups.find((g) => g.key === state.progress.explore_selected) ?? groups[0];
      return group ? groupUtterance(state, group, context) : null;
    }
    case "play": {
      const { arrange, sort } = content;
      if (arrange) {
        const bubble = arrangeBubble(state, context);
        return utterance("play.message", read.isExplorer(state) ? [arrange.prompt, bubble] : [bubble], context.voice);
      }
      if (!sort) return null;
      if (read.sortOneAtATime(state)) {
        const open = read.sortOpenGroup(state);
        if (!open) return utterance("play.message", [sort.messages.done], context.voice);
        const start = utterance("play.start", [sort.messages.start], context.voice);
        return { id: `play.message.${open.key}`, clips: start.clips.concat(sortPickGroupUtterance(open, context).clips) };
      }
      const bubble = sortBubble(state, context);
      return utterance("play.message", state.ageGroup === "discoverer" ? [bubble] : [sort.prompt, bubble], context.voice);
    }
    case "experiment":
      return content.experiment ? utterance("experiment.goal", [content.experiment.title, content.experiment.goal], context.voice) : null;
    case "open_response":
      return content.openResponse ? utterance("open.prompt", [content.openResponse.prompt], context.voice) : null;
    case "recap":
      return recapReading(state, 0, context)[0] ?? null;
    case "reward": {
      // Explorer: the mascot names the new sticker; the others celebrate quietly.
      const collectible = state.lesson.reward.collectible;
      return read.isExplorer(state) && collectible ? utterance("reward.card", [collectible.name], context.voice) : null;
    }
  }
}

function questionStrings(item: QuizItem): Line[] {
  const answers: Line[] = [];
  const feedback: Line[] = [];
  const push = (list: readonly { label: Spoken; feedback?: Spoken | undefined }[]) => {
    for (const o of list) {
      answers.push(o.label);
      feedback.push(o.feedback);
    }
  };
  switch (item.format) {
    case "single_choice":
    case "multi_choice": push(item.options); break;
    case "fill_blank_bank": push(item.bank); break;
    case "picture_bar_chart":
      answers.push(...item.chart.bars.map((b) => b.label));
      feedback.push(...item.options.map((o) => o.feedback));
      break;
    case "order_sequence": answers.push(...item.items.map((i) => i.label)); break;
    case "true_false":
      answers.push(item.labels?.true, item.labels?.false);
      feedback.push(item.feedback_true, item.feedback_false);
      break;
    case "arrange_board":
      answers.push(...boardWords(item));
      feedback.push(...item.cards.map((c) => c.feedback));
      break;
  }
  return [...questionSpoken(item), ...answers, ...feedback, item.hint, item.explanation_correct, item.explanation_wrong];
}

function boardWords(board: ArrangeFields): Line[] {
  return [
    ...board.cards.map((c) => c.label),
    ...board.slots.map((s) => s.label),
    ...(board.arrows ?? []).map((a) => a.label),
    board.axis?.ends.low,
    board.axis?.ends.high,
    ...(board.axis?.ticks ?? []).map((t) => t.label),
  ];
}

/** Every string a step can read, app lines included. */
export function spokenShown(state: SessionState, context: SpeechContext, step: Step = state.progress.step): Spoken[] {
  const { content, lesson } = state;
  const lines: Line[] = [];
  switch (step.name) {
    case "warmup":
    case "quiz": {
      const item = read.questionItems(state, step.name)[step.index];
      if (item) lines.push(...questionStrings(item));
      // Read ahead too (iOS does not): on the web the clip comes over the network.
      if (item && read.isExplorer(state) && isFirstTrueFalse(state, item)) lines.push(appLine(context, "lesson.explorer.tf_intro"));
      break;
    }
    case "learn": {
      lines.push(lesson.title, lesson.objective);
      for (const p of content.readPassage?.paragraphs ?? []) lines.push(p.text, p.fact);
      const stop = content.readPassage?.stop_and_think;
      if (stop) lines.push(stop.question, ...stop.options.map((o) => o.label));
      if (content.readPassage) for (const v of lesson.vocab) lines.push(v.term, v.example);
      if (content.explore) {
        lines.push(content.explore.prompt);
        for (const g of content.explore.groups) lines.push(g.label, g.sentence, ...g.examples, g.fact);
      }
      for (const scene of content.scenes) {
        const p = scene.predict;
        lines.push(p.question, ...p.options.map((o) => o.label), p.explanation_correct, p.explanation_wrong, ...scene.cues.map((c) => c.say));
      }
      if (content.wordList) {
        lines.push(content.wordList.title, ...content.wordList.term_keys.map((k) => lesson.vocab.find((v) => v.key === k)?.term));
      }
      break;
    }
    case "play": {
      const { arrange, sort } = content;
      if (arrange) {
        lines.push(arrange.prompt, arrange.messages.start, arrange.messages.done, ...boardWords(arrange), ...arrange.cards.map((c) => c.feedback),
          appLine(context, "lesson.arrange.check_partial"), appLine(context, "lesson.arrange.revealed"));
      } else if (sort) {
        lines.push(sort.prompt, ...sort.groups.map((g) => g.label), ...sort.items.map((i) => i.label), ...sort.items.map((i) => i.feedback),
          sort.messages.start, sort.messages.done, appLine(context, "lesson.play.sort.pick_first"));
        lines.push(appLine(context, sortHintKey(state, "first")), appLine(context, sortHintKey(state, "again")));
        if (read.sortOneAtATime(state)) lines.push(appLine(context, "lesson.play.sort.pick_group"), appLine(context, "lesson.play.sort.group_done"));
      }
      break;
    }
    case "experiment": {
      const e = content.experiment;
      if (e) {
        lines.push(e.title, e.goal, e.safety, e.predict.question, e.observe.question, e.explanation, ...e.materials.map((m) => m.label),
          ...e.predict.options.map((o) => o.label), ...e.observe.options.map((o) => o.label), ...e.steps.flatMap((s) => [s.text, s.adult]));
      }
      break;
    }
    case "open_response": {
      const open = content.openResponse;
      if (open) lines.push(open.prompt, open.sample_answer, ...open.hints, ...open.points.map((p) => p.text));
      break;
    }
    case "recap": {
      const recap = lessonRecap(state);
      lines.push(...recap.keyPoints.map((k) => k.text), recap.myth?.claim, recap.myth?.truth, ...recap.words.map((w) => w.term), recap.objective);
      break;
    }
    case "reward": {
      const c = lesson.reward.collectible;
      lines.push(lesson.title, c?.name, c?.tag, c?.fact);
      break;
    }
  }
  return present(lines);
}

/** Clips of this step and the next, in the profile's voice, each once. */
export function clipsToPreload(state: SessionState, context: SpeechContext): Clip[] {
  const next = read.stepAfter(state);
  const steps = next ? [state.progress.step, next] : [state.progress.step];
  const clips = new Map<string, Clip>();
  for (const step of steps) {
    for (const spoken of spokenShown(state, context, step)) {
      for (const clip of voiceClips(spoken, context.voice)) clips.set(clip.hash, clip);
    }
  }
  return [...clips.values()];
}
