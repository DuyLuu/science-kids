// What the frame of a question shares with the bodies of this feature. A body from another one
// (`arrange_board`, SK-206) gets only `QuestionBodyProps`.
import type { QuestionPhase } from '@science-kids/lesson-engine';
import { createContext, useContext } from 'react';
import type { HintLevel } from './logic.ts';

export interface QuestionState {
  phase: QuestionPhase;
  /** The key being named right after a tap; the result is not shown yet. */
  naming: string | null;
  /** SK-084, Explorer only. */
  hint: HintLevel;
  /** Out of tries, the right answer tapped: the next step. */
  goOn(): void;
  /** Out of tries, another card tapped: its name only. */
  sayName(key: string): void;
  /** A word or card read out while it is put somewhere (not a try). */
  sayWord(key: string): void;
  /** A touch on the answers: the idle clock starts again. */
  touch(): void;
}

export const QuestionContext = createContext<QuestionState | null>(null);

export function useQuestion(): QuestionState {
  const value = useContext(QuestionContext);
  if (!value) throw new Error('quiz: body outside a question');
  return value;
}
