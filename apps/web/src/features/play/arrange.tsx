'use client';

// Chơi with the arrange board (`ArrangeStep.swift`): Explorer is told at every card; the others
// place every card, then check.
import type { ArrangeBoard, Spoken } from '@science-kids/content-schema';
import {
  appLine, arrangeBank, arrangeBubble, arrangeLitSlot, arrangeMoveUtterance, arrangeReturnedFeedback,
  arrangeRulesFor, autoplayUtterance, utterance, type ArrangeAction, type Utterance,
} from '@science-kids/lesson-engine';
import { useEffect, useRef, useState } from 'react';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { cx, PaperIcon } from '../../ui/index.ts';
import { NextButton } from '../lesson/parts.tsx';
import type { LessonContext } from '../lesson/registry.ts';
import { useOpeningSpeech } from '../lesson/use-opening-speech.ts';
import { ArrangeGame } from './board.tsx';
import { useGuard, useSettledRoot } from './guard.ts';
import { PlayBubble, XpChip, type Line, type Mood } from './parts.tsx';
import s from './play.module.css';

export function Arrange({ block, ctx }: { block: ArrangeBoard; ctx: LessonContext }) {
  const { session, speech, speechContext, languageMode } = ctx;
  const t = useT();
  const state = session.arrange!.board;
  const oneAtATime = arrangeRulesFor(session.rules, session.presentation).arrange_mode === 'one_slot_at_a_time';
  const bank = arrangeBank(session) as ArrangeBoard['cards'];
  /** What the second speaker reads after a check with places wrong. */
  const [returned, setReturned] = useState<Utterance | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const guard = useGuard();
  const settled = useSettledRoot();
  const full = block.slots.every((slot) => state.placed[slot.key] !== undefined);

  useOpeningSpeech(ctx, autoplayUtterance(session, speechContext), 'play');
  useEffect(() => {
    if (state.done) root.current?.querySelector<HTMLElement>('[data-testid="lesson-next"]')?.focus({ preventScroll: true });
  }, [state.done]);

  const move = (action: ArrangeAction) => {
    const next = ctx.dispatch({ type: 'arrange_move', move: action });
    if (next === session) return null;
    const after = next.arrange!.board;
    // The arrow takes the check button's place: not for the second tap of a double one.
    if (after.done) guard.hold('done');
    if ('check' in action) {
      setReturned(after.message === 'check_partial' ? arrangeReturnedFeedback(block, state, after, 'play.arrange', speechContext) : null);
    }
    const said = arrangeMoveUtterance(next, speechContext);
    if (said) speech.play(said);
    return after;
  };

  const text = arrangeBubble(session, speechContext) ?? block.messages.start;
  const wrong = state.message.startsWith('wrong.') ? state.message.slice('wrong.'.length) : null;
  const listen = wrong
    ? utterance(`play.arrange.wrong.${wrong}.${state.wrong_counts[wrong] ?? 0}`, [text], speechContext.voice)
    : utterance(`play.arrange.message.${state.message}`, [text], speechContext.voice);
  const all: Line[] = ([
    block.messages.start,
    block.messages.done,
    ...(oneAtATime
      ? block.cards.flatMap((c) => (c.feedback ? [c.feedback] : []))
      : [appLine(speechContext, 'lesson.arrange.check_partial'), appLine(speechContext, 'lesson.arrange.revealed')]),
  ] as Spoken[]).map((value) => ({ text: value }));
  const mood: Mood = state.message === 'done' ? 'happy' : wrong || state.message === 'check_partial' || state.message === 'revealed' ? 'think' : 'talk';

  return (
    <div className={cx(s.play, s.arrangeStep)} ref={root} data-fill="screen" data-testid="play" data-play="arrange" data-done={state.done || undefined} {...settled}>
      <p className="sk-visually-hidden" role="status">{spoken(text, languageMode).text}</p>
      <ArrangeGame
        ctx={ctx}
        place="play"
        fields={block}
        bank={bank}
        state={state}
        oneAtATime={oneAtATime}
        litSlot={arrangeLitSlot(session)}
        editable={!state.done}
        title={block.prompt}
        move={move}
        words={
          <PlayBubble ctx={ctx} line={{ text }} all={all} utterance={listen} mood={mood} hint={state.message === 'check_partial' ? returned : null}>
            <XpChip ctx={ctx} />
          </PlayBubble>
        }
        foot={
          state.done ? (
            <div className={s.wayOn}>
              <NextButton ctx={ctx} label={t('lesson.explorer.play.next')} onClick={() => !guard.held('done') && ctx.dispatch({ type: 'advance' })} />
            </div>
          ) : !oneAtATime ? (
            <CheckButton full={full} onCheck={() => move({ check: true })} />
          ) : null
        }
      />
    </div>
  );
}

export function CheckButton({ full, disabled, onCheck }: { full: boolean; disabled?: boolean; onCheck(): void }) {
  const t = useT();
  const off = !full || disabled;
  return (
    <button
      type="button"
      className={cx('sk-type-button', s.check, off && s.checkOff)}
      aria-label={t('lesson.arrange.a11y.check')}
      aria-description={full ? undefined : t('lesson.arrange.a11y.fill_first')}
      aria-disabled={off || undefined}
      data-testid="arrange-check"
      onClick={() => !off && onCheck()}
    >
      {t('lesson.check')}
      <PaperIcon name="arrowForward" size={28} />
    </button>
  );
}
