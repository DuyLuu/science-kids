// The buttons of style E. Sources: DesignSystem/Components/{TwoLayerButton, PaperIconButton,
// PaperChoice}.swift, LessonPlayer/LessonSpeech.swift (ListenButton, SecondVoiceButton); hover and
// focus from web-layout-spec 3.
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import { cx } from './cx.ts';
import type { IconName } from './icons.ts';
import { PaperIcon } from './paper-icon.tsx';
import s from './ui.module.css';

type Native = ButtonHTMLAttributes<HTMLButtonElement> & { ref?: Ref<HTMLButtonElement> };

/** `primary`: two layers of paper, the main action. `secondary`: one sheet of bright paper. */
export function PaperButton({
  variant = 'primary', icon, leadingIcon, className, children, type = 'button', ...rest
}: { variant?: 'primary' | 'secondary'; icon?: IconName; leadingIcon?: boolean } & Native) {
  const glyph = icon && <PaperIcon name={icon} />;
  return (
    <button
      type={type}
      className={cx(s.button, variant === 'primary' ? 'sk-type-button' : 'sk-type-button-s', s[`button-${variant}`], className)}
      {...rest}
    >
      {leadingIcon && glyph}
      <span>{children}</span>
      {!leadingIcon && glyph}
    </button>
  );
}

/** Round icon-only button on a paper disc. `disc="screen"` when it sits on a paper sheet. */
export function IconButton({
  icon, label, disc = 'paper', className, type = 'button', ...rest
}: { icon: IconName; label: string; disc?: 'paper' | 'screen' } & Omit<Native, 'aria-label'>) {
  return (
    <button type={type} className={cx(s.iconButton, className)} aria-label={label} {...rest}>
      <span className={cx(s.disc, disc === 'screen' && s.discScreen)}>
        <PaperIcon name={icon} size={icon === 'close' ? 16 : 24} />
      </span>
    </button>
  );
}

/** "Cả hai": the Vietnamese voice on request, a small "VI" slip. */
export function SecondVoiceButton({ label, type = 'button', ...rest }: { label: string } & Omit<Native, 'aria-label'>) {
  return (
    // The name starts with the printed "VI", so that saying what one sees finds the button.
    <button type={type} className={s.secondVoice} aria-label={`VI, ${label}`} {...rest}>
      <span className={cx('sk-type-label', s.secondSlip)}>
        <PaperIcon name="speaker" size={20} />
        VI
      </span>
    </button>
  );
}

/** Speaker, with the second-language button under it when there is one. */
export function ListenButton({
  label, onClick, disc = 'screen', second, ...rest
}: {
  label: string;
  disc?: 'paper' | 'screen';
  second?: { label: string; onClick: () => void };
} & Omit<Native, 'aria-label'>) {
  return (
    <span className={s.listen}>
      <IconButton icon="speaker" label={label} disc={disc} onClick={onClick} {...rest} />
      {second && <SecondVoiceButton label={second.label} onClick={second.onClick} />}
    </span>
  );
}

export type ChoiceState = 'idle' | 'selected' | 'correct' | 'wrong' | 'missed';

/**
 * Answer cell. Chosen is a piece of vàng hoè behind it, never an outline; checked: lá tre behind
 * a right one, giấy lõm behind a wrong one. `mark` is the word on the slip once checked. Pass
 * `role="radio"` / `"checkbox"` with `aria-checked` for a real choice group.
 */
export function ChoiceCard({
  state = 'idle', mark, className, children, type = 'button', role, ...rest
}: { state?: ChoiceState; mark?: string; children: ReactNode } & Native) {
  const chosen = state === 'selected' || state === 'correct' || state === 'wrong';
  return (
    <button
      type={type}
      role={role}
      aria-pressed={role ? undefined : chosen}
      className={cx(s.choice, s[`choice-${state}`], className)}
      data-state={state}
      {...rest}
    >
      {children}
      {mark && (state === 'correct' || state === 'wrong' || state === 'missed') && (
        <span className={cx(s.mark, s[`mark-${state}`], 'sk-motion-stamp')}>{mark}</span>
      )}
    </button>
  );
}
