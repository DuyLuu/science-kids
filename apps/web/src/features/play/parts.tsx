'use client';

// What both games share: the mascot's bubble, the keyboard hints, the XP chip, the media queries.
import type { Spoken } from '@science-kids/content-schema';
import { playXP, type Utterance } from '@science-kids/lesson-engine';
import { useCallback, useSyncExternalStore, type ReactNode } from 'react';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { Art, cx, PaperIcon, type ArtName } from '../../ui/index.ts';
import { Speakers, useSounding } from '../lesson/parts.tsx';
import type { LessonContext } from '../lesson/registry.ts';
import s from './play.module.css';

export function useMedia(query: string): boolean {
  const subscribe = useCallback(
    (changed: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', changed);
      return () => media.removeEventListener('change', changed);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

export type Mood = 'talk' | 'happy' | 'think';
const MOODS: Record<Mood, ArtName> = { talk: 'ArtMascotTalk', happy: 'ArtMascotHappy', think: 'ArtMascotThink' };

export interface Line {
  text: Spoken;
  /** A basket's name, on a slip in its colour, before the words. */
  chip?: { label: Spoken; color: string };
  /** An app hint: no second language under it. */
  oneLanguage?: boolean;
}

/**
 * The mascot says a line; the words replay on a tap. `all`: every line this screen can show,
 * laid out unseen under the shown one, so that the row never moves the game below it.
 */
export function PlayBubble({
  ctx, line, all, utterance, hint, mood, testid = 'play-message', children,
}: {
  ctx: LessonContext;
  line: Line;
  all: readonly Line[];
  utterance: Utterance;
  /** After a check: the reasons of the cards that went back. */
  hint?: Utterance | null;
  mood: Mood;
  testid?: string;
  children?: ReactNode;
}) {
  const t = useT();
  const sounding = useSounding(utterance);
  const words = (value: Line, shown: boolean) => {
    const main = spoken(value.text, ctx.languageMode);
    const name = value.chip && spoken(value.chip.label, ctx.languageMode);
    return (
      <span className={cx(s.line, !shown && s.unseen)} aria-hidden={shown ? undefined : true}>
        <span className="sk-type-item-title">
          {name && <span className={s.nameSlip} style={colors(value.chip!.color)}>{name.text}</span>}
          {name && ' '}
          {main.text}
        </span>
        {main.second && !value.oneLanguage && (
          <span className={cx('sk-type-body-s', s.second)} lang={main.second.lang}>
            {name?.second && `${name.second.text}. `}
            {main.second.text}
          </span>
        )}
      </span>
    );
  };
  const inside = (
    <span className={s.lines}>
      {words(line, true)}
      {all.map((other, i) => <span key={i} className={s.ghostLine}>{words(other, false)}</span>)}
    </span>
  );
  return (
    <div className={s.companion}>
      {/* What stands with the mascot ("+10 XP") takes no room of the words or the buttons. */}
      <span className={s.speaker}>
        {children}
        <Art name={MOODS[mood]} size={96} className={cx(s.mascot, sounding && 'sk-motion-sway')} />
      </span>
      <div className={s.bubble}>
        {utterance.clips.length ? (
          <button type="button" className={s.words} data-testid={testid} onClick={() => ctx.speech.play(utterance)}>{inside}</button>
        ) : (
          <p className={s.words} data-testid={testid}>{inside}</p>
        )}
        <span className={s.tools}>
          <Speakers ctx={ctx} utterance={utterance} />
          {hint && hint.clips.length > 0 && (
            <button type="button" className={s.hintSpeaker} aria-label={t('lesson.play.listen_hint')} data-testid="play-hint-listen" onClick={() => ctx.speech.play(hint)}>
              <PaperIcon name="speaker" size={24} />
            </button>
          )}
        </span>
      </div>
    </div>
  );
}

/** A content colour's paper and letters. */
export const colors = (color: string) => ({
  background: `var(--sk-color-palette-${color.replace('_', '-')})`,
  color: `var(--sk-color-role-text-on-content-${color.replace('_', '-')})`,
});

/** "+10 XP" (Discoverer, Scientist). */
export function XpChip({ ctx }: { ctx: LessonContext }) {
  const t = useT();
  const xp = playXP(ctx.session);
  if (!xp || ctx.ageGroup === 'explorer') return null;
  return (
    <span className={cx('sk-type-number', s.xp)} data-testid="play-xp" role="img" aria-label={t('lesson.play.xp_chip_a11y', [xp])}>
      <PaperIcon name="star" size={18} />
      <span aria-hidden="true">+{xp} XP</span>
    </span>
  );
}

export type KeyLine = [cap: 'Tab' | 'Enter' | 'Esc' | '← →', key: string];

/** Shown while the focus is one the keyboard brought (the CSS of the play root and the sheet). */
export function KeyHints({ lines, className }: { lines: readonly KeyLine[]; className?: string }) {
  const t = useT();
  return (
    <div className={cx(s.keys, className)} data-testid="play-keys">
      <p className="sk-type-label">{t('web.play.keys.title')}</p>
      <ul>
        {lines.map(([cap, key]) => (
          <li key={key}>
            <kbd className={cx('sk-type-label', s.cap)} aria-hidden="true">{cap}</kbd>
            <span className="sk-type-body-strong">{t(key)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
