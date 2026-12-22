'use client';

// `ExplorerCardFace`: the paper of an answer in its look. Right: lá tre behind it and a seal.
// Wrong: sunken, grey, its corner folded (no cross, no shake). The number slip shows only when
// the keyboard is in the group.
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { useT } from '../../i18n/react.tsx';
import { cx, PaperIcon, Seal } from '../../ui/index.ts';
import type { CardLook, HintLevel } from './logic.ts';
import s from './quiz.module.css';

const VALUE: Partial<Record<CardLook, string>> = {
  right: 'lesson.mark.correct', tried: 'lesson.mark.wrong', answer: 'lesson.mark.answer',
};

export function AnswerCard({
  role, checked, number, look, hint = 'off', fitted, retry, locked, label, corner, className, children, ...rest
}: {
  role?: 'radio' | 'checkbox';
  checked?: boolean;
  number?: number;
  look: CardLook;
  hint?: HintLevel;
  /** A small cell: the still hand sits in its corner. */
  fitted?: boolean;
  /** A try is left after this wrong one. */
  retry?: boolean;
  /** Tapping does nothing now. Not `disabled`: the focus must stay. */
  locked?: boolean;
  label: string;
  corner?: ReactNode;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const t = useT();
  const value = VALUE[look];
  return (
    <button
      type="button"
      role={role}
      aria-checked={role ? checked : undefined}
      aria-disabled={locked || undefined}
      aria-label={value ? `${label}, ${t(value)}` : label}
      className={cx(s.card, className)}
      data-choice=""
      data-number={number}
      data-look={look}
      data-hint={hint}
      {...rest}
    >
      <span className={s.paper} aria-hidden="true" />
      <span className={s.inside}>{children}</span>
      {look === 'tried' && (
        <span className={cx(s.flap, 'sk-motion-pop')} aria-hidden="true">
          {retry && <PaperIcon name="retry" size={22} />}
        </span>
      )}
      {look === 'right' && <span className={s.seal} aria-hidden="true"><Seal tone="correct" icon="check" size="goal" /></span>}
      {corner}
      {number !== undefined && <span className={cx('sk-type-label', s.key)} aria-hidden="true">{number}</span>}
      {hint === 'strong' && <img className={cx(s.hand, fitted && s.handFitted)} src="/art/ArtHintHand.png" alt="" />}
    </button>
  );
}
