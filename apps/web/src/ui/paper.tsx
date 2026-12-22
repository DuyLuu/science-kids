// Sheets of paper: the screen frame, the card, tags, the seal, the progress squares, the slips.
// Sources: DesignSystem/{Layout/PaperFrame, Components/{PaperCard, PaperTag, Seal, ProgressSquares,
// PaperChoice}}.swift. Sizes without a token are PaperMetrics.swift values, in ui.module.css.
import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react';
import { cx } from './cx.ts';
import type { IconName } from './icons.ts';
import { PaperIcon } from './paper-icon.tsx';
import s from './ui.module.css';

export type AgeGroup = 'explorer' | 'discoverer' | 'scientist';

/**
 * Screen container. `column` (≤ 600, the iPad paper frame) for one-column screens, `wide`
 * (≤ 1280) for the landscape layouts of web-layout-spec 1. Sets the age group for everything inside.
 */
export function PaperFrame({
  age = 'discoverer', width = 'column', className, children, ...rest
}: { age?: AgeGroup; width?: 'column' | 'wide' } & HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cx(s.screen, className)} data-age={age} {...rest}>
      <main className={width === 'wide' ? s.frameWide : s.frame}>{children}</main>
    </div>
  );
}

export function PaperCard({
  variant = 'paper', className, ref, ...rest
}: { variant?: 'paper' | 'sunken' | 'inactive'; ref?: Ref<HTMLDivElement> } & HTMLAttributes<HTMLDivElement>) {
  return <div ref={ref} className={cx(s.card, s[variant], className)} {...rest} />;
}

export function PaperTag({
  variant = 'cut', dot, fill, ink, children,
}: {
  variant?: 'cut' | 'eyebrow' | 'chip' | 'label';
  /** Colour of the chip's dot. */
  dot?: string;
  /** Paper and letters of a cut tag on a content colour. */
  fill?: string;
  ink?: string;
  children: ReactNode;
}) {
  if (variant === 'label') return <h3 className={cx('sk-type-label', s.tagLabel)}>{children}</h3>;
  if (variant === 'chip') {
    return (
      <span className={cx('sk-type-caption', s.chip)}>
        <span className={s.chipDot} style={{ background: dot }} aria-hidden="true" />
        {children}
      </span>
    );
  }
  return (
    <span className={s.tagShadow}>
      <span className={cx(variant === 'eyebrow' ? 'sk-type-eyebrow' : 'sk-type-label', s.tag)} style={{ background: fill, color: ink }}>
        {children}
      </span>
    </span>
  );
}

/**
 * Triện. `correct` (lá tre) for a right answer or something done, `mark` (đỏ son) to mark. With
 * an icon it needs `label`, else it is decorative.
 */
export function Seal({
  tone = 'mark', size = 'large', icon, label, delayIndex, children,
}: {
  tone?: 'correct' | 'mark';
  size?: 'small' | 'medium' | 'row' | 'goal' | 'large';
  icon?: IconName;
  label?: string;
  delayIndex?: number;
  children?: ReactNode;
}) {
  const glyph = { small: 14, medium: 17, row: 19, goal: 25, large: 22 }[size];
  return (
    <span
      className={cx(s.seal, s[`seal-${size}`], tone === 'correct' ? s.sealCorrect : s.sealMark, 'sk-motion-stamp')}
      style={{ '--sk-i': delayIndex } as CSSProperties}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={!label && icon ? true : undefined}
    >
      {icon ? <PaperIcon name={icon} size={glyph} /> : <span className="sk-type-stamp">{children}</span>}
    </span>
  );
}

export type StepState = 'done' | 'current' | 'upcoming';

export const stepState = (index: number, current: number): StepState =>
  index < current ? 'done' : index === current ? 'current' : 'upcoming';

/** One square per step or question. Read as one element with `label` ("Step 2 of 4: Learn"). */
export function ProgressSquares({
  count = 0, current = 0, states, labels, label, small,
}: {
  count?: number;
  current?: number;
  /** For lessons done out of order. */
  states?: StepState[];
  labels?: string[];
  label: string;
  small?: boolean;
}) {
  const all = states ?? Array.from({ length: count }, (_, i) => stepState(i, current));
  return (
    <div className={cx(s.progress, labels && s.progressLabelled, small && s.progressSmall)} role="img" aria-label={label}>
      {all.map((state, i) => (
        <span key={i} className={s.step}>
          <span className={cx(s.square, s[state])}>{state === 'done' && <PaperIcon name="tick" size={small ? 18 : 22} />}</span>
          {labels?.[i] && <span className={cx('sk-type-caption-s', s.stepLabel, state === 'current' && s.stepLabelCurrent)}>{labels[i]}</span>}
        </span>
      ))}
    </div>
  );
}

/** Wrong-answer note: a slip with its corner folded. No red, no cross. */
export function FoldNote({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className={s.foldShadow}>
      <div className={s.fold}>
        <h3 className="sk-type-title-s">{title}</h3>
        {children && <div className="sk-type-body-strong">{children}</div>}
      </div>
      <span className={s.foldFlap} aria-hidden="true" />
    </div>
  );
}

/** The sheet that slides up from the bottom (torn top edge): the result of a question. */
export function BottomSheet({
  className, children, ref, ...rest
}: { ref?: Ref<HTMLElement> } & HTMLAttributes<HTMLElement>) {
  return (
    <section ref={ref} className={cx(s.sheetShadow, 'sk-motion-rise', className)} tabIndex={-1} {...rest}>
      <div className={s.sheet}>{children}</div>
    </section>
  );
}
