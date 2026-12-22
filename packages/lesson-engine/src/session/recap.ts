// `LessonRecap.swift`: what Tổng kết shows. Nothing is scored.
import type { ExploreGroups, Image, QuizItem, Spoken, VocabTerm } from "@science-kids/content-schema";
import { leadSentence, matchKeyPointPictures } from "../scoring/keypoints.ts";
import type { SessionState } from "./types.ts";

export interface RecapKeyPoint {
  text: Spoken;
  image: Image | null;
}

/** The "Ý sai → Ý đúng" card. */
export interface RecapMyth {
  itemKey: string;
  claim: Spoken;
  truth: Spoken;
  claimIsTrue: boolean;
  speaker: string | null;
  image: Image | null;
}

export interface LessonRecap {
  keyPoints: RecapKeyPoint[];
  myth: RecapMyth | null;
  words: VocabTerm[];
  objective: Spoken;
}

function myth(quiz: readonly QuizItem[], explorer: boolean): RecapMyth | null {
  const item = [...quiz].reverse().find((q) => q.misconception_id !== undefined);
  if (!item || item.format !== "true_false" || (explorer && item.answer)) return null;
  return {
    itemKey: item.key,
    claim: item.statement ?? item.prompt,
    truth: item.explanation_correct,
    claimIsTrue: item.answer,
    speaker: item.speaker ?? null,
    image: item.image ?? null,
  };
}

function groups(explore: ExploreGroups | null, state: SessionState) {
  if (explore) return explore.groups.map((g) => ({ label: g.label.en, sentence: g.sentence.en, image: g.image }));
  return (state.content.readPassage?.paragraphs ?? []).map((p) => ({ label: "", sentence: leadSentence(p.text.en), image: p.image }));
}

export function lessonRecap(state: SessionState): LessonRecap {
  const pictures = groups(state.content.explore, state);
  const matched = matchKeyPointPictures(state.lesson.key_points.map((k) => k.en), pictures);
  return {
    keyPoints: state.lesson.key_points.map((text, i) => {
      const at = matched[i];
      return { text, image: at == null ? null : (pictures[at]?.image ?? null) };
    }),
    myth: myth(state.content.quiz, state.presentation === "explorer"),
    words: (state.content.wordList?.term_keys ?? []).flatMap((key) => state.lesson.vocab.filter((v) => v.key === key).slice(0, 1)),
    objective: state.lesson.objective,
  };
}
