'use client';

// The `arrange_board` question (Khởi động, Quiz): the same board, placed then checked; every
// check the engine scores is one try.
import { arrangeQuizState, shownArrangeCards, type ArrangeAction } from '@science-kids/lesson-engine';
import type { QuestionBodyProps } from '../lesson/registry.ts';
import { CheckButton } from './arrange.tsx';
import { ArrangeGame } from './board.tsx';

export function ArrangeQuestion({ item, status, disabled, ctx }: QuestionBodyProps<'arrange_board'>) {
  const { session } = ctx;
  const phase = session.progress.step.name === 'warmup' ? 'warmup' : 'quiz';
  const state = arrangeQuizState(session, phase, item)!;
  const editable = !disabled && status.kind !== 'done';
  const bank = shownArrangeCards(session, item) as typeof item.cards;
  const full = item.slots.every((slot) => state.placed[slot.key] !== undefined);

  const move = (action: ArrangeAction) => {
    const next = ctx.dispatch({ type: 'arrange_quiz_move', phase, key: item.key, move: action });
    if (next === session) return null;
    // The frame speaks after a scored try.
    return arrangeQuizState(next, phase, item)!;
  };

  return (
    <ArrangeGame
      ctx={ctx}
      place="question"
      fields={item}
      bank={bank}
      state={state}
      oneAtATime={false}
      litSlot={null}
      editable={editable}
      title={item.prompt}
      move={move}
      foot={editable ? <CheckButton full={full} onCheck={() => move({ check: true })} /> : null}
    />
  );
}
