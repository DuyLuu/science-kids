'use client';

// Pieces the lesson steps share: the mascot with its bubble and speaker, the big way-on button
// (held until the page is heard) and the page dots. Sources: ExplorerParts.swift, PictureBookParts.swift.
import { secondVoice, type Utterance } from '@science-kids/lesson-engine';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { useT } from '../../i18n/react.tsx';
import { useSpeechState } from '../../services.tsx';
import { Art, cx, IconButton, PaperIcon, SecondVoiceButton } from '../../ui/index.ts';
import type { LessonContext } from './registry.ts';
import s from './parts.module.css';

/** Whether this utterance (or its VI half) is the one sounding. */
export function useSounding(utterance: Utterance | null): boolean {
  const { speaking } = useSpeechState();
  return !!utterance && (speaking === utterance.id || speaking === `${utterance.id}.second`);
}

/** The speaker of an utterance, with the "VI" slip under it in "Cả hai". Nothing without clips. */
export function Speakers({ ctx, utterance, className }: { ctx: LessonContext; utterance: Utterance; className?: string }) {
  const t = useT();
  const sounding = useSounding(utterance);
  if (utterance.clips.length === 0) return null;
  return (
    <span className={cx(s.speakers, className)}>
      <IconButton
        icon="speaker" label={t('lesson.listen')} disc="screen" className={s.speaker} data-sounding={sounding || undefined}
        onClick={() => ctx.speech.play(utterance)}
      />
      {secondVoice(utterance, ctx.languageMode) && (
        <SecondVoiceButton label={t('lesson.listen.vi')} onClick={() => ctx.speech.playSecond(utterance)} />
      )}
    </span>
  );
}

/** The companion says a line: tapping the words hears it again, as the speaker does. */
export function Companion({
  ctx, utterance, main, second, bare, className,
}: {
  ctx: LessonContext;
  utterance: Utterance | null;
  main: string;
  second?: string | null;
  /** On a phone the line sits on its own paper, without the mascot (Discoverer A2). */
  bare?: boolean;
  className?: string;
}) {
  const sounding = useSounding(utterance);
  const words = (
    <>
      <span className="sk-type-item-title">{main}</span>
      {second && <span className={cx('sk-type-body-s', s.second)}>{second}</span>}
    </>
  );
  return (
    <div className={cx(s.companion, bare && s.bare, className)}>
      <Art name="ArtMascotTalk" size={96} className={cx(s.mascot, sounding && 'sk-motion-sway')} />
      <div className={s.bubble}>
        {utterance?.clips.length ? (
          <button type="button" className={s.words} onClick={() => ctx.speech.play(utterance)}>{words}</button>
        ) : (
          <p className={s.words}>{words}</p>
        )}
        {utterance && <Speakers ctx={ctx} utterance={utterance} />}
      </div>
    </div>
  );
}

/** The "listening" strip: one cell per clip, filled over the length of each clip. */
function ListeningStrip({ seconds, running }: { seconds: readonly number[]; running: boolean }) {
  let before = 0;
  return (
    <span className={s.strip} aria-hidden="true">
      {seconds.map((length, i) => {
        const delay = before;
        before += length;
        return (
          <span key={i} className={s.cell}>
            <span className={cx(running && s.fill)} style={{ animationDuration: `${length}s`, animationDelay: `${delay}s` } as CSSProperties} />
          </span>
        );
      })}
    </span>
  );
}

/**
 * The arrow forward. `held`: greyed, shakes once when tapped, never `disabled` (the tap must be
 * felt); a speaker while the page is being heard, a lock before a scene has been guessed and seen.
 * `listening`: the page's play, for the strip.
 */
export function NextButton({
  ctx, label, held, reason = 'listening', listening, onClick, className,
}: {
  ctx: LessonContext;
  label: string;
  held?: boolean;
  reason?: 'listening' | 'scene';
  listening?: Utterance | null;
  onClick(): void;
  className?: string;
}) {
  const t = useT();
  const sounding = useSounding(listening ?? null);
  const [shaking, setShaking] = useState(false);
  if (shaking && !held) setShaking(false);
  // Said once when a held button opens: its own name, to a screen reader.
  const [opened, setOpened] = useState({ held: !!held, said: '' });
  if (opened.held !== !!held) setOpened({ held: !!held, said: held ? '' : label });
  const seconds = listening?.clips.map((c) => (ctx.assets.clip(c.hash)?.ms ?? 1000) / 1000) ?? [];
  return (
    <>
      <button
        type="button"
        // One element held and open, so that the focus stays on it.
        className={cx(s.next, held ? s.held : 'sk-motion-nudge', held && shaking && s.shake, className)}
        onAnimationEnd={(event) => event.target === event.currentTarget && setShaking(false)}
        aria-label={label}
        aria-disabled={held || undefined}
        aria-description={held ? (reason === 'scene'
          ? `${t('lesson.scene.locked')}. ${t('lesson.scene.locked_hint')}`
          : `${t('lesson.learn.listening')}. ${t('lesson.learn.locked_hint')}`) : undefined}
        data-testid="lesson-next"
        data-held={held || undefined}
        onClick={() => (held ? setShaking(true) : onClick())}
      >
        {held && <PaperIcon name={reason === 'scene' ? 'lock' : 'speaker'} size={26} />}
        <PaperIcon name="arrowForward" size={40} />
        {held && listening && <ListeningStrip key={String(sounding)} seconds={seconds} running={sounding} />}
      </button>
      <span className="sk-visually-hidden" aria-live="polite">{opened.said}</span>
    </>
  );
}

/** One small piece per page in its colour, the current one long, then "n/N". */
export function PageDots({ colors, current, className }: { colors: readonly string[]; current: number; className?: string }) {
  const t = useT();
  return (
    <div className={cx(s.dots, className)} role="img" aria-label={t('lesson.learn.page_a11y', [current + 1, colors.length])} data-testid="lesson-page">
      {colors.map((color, i) => (
        <span key={i} className={s.dot} data-current={i === current || undefined} style={i <= current ? { background: color } : undefined} />
      ))}
      <span className={cx('sk-type-caption-s', s.count)}>{current + 1}/{colors.length}</span>
    </div>
  );
}

/** A paper note with a cut tag over its top edge ("Bé có biết?"). */
export function FactNote({ tag, a11y, children, className }: { tag: string; a11y: string; children: ReactNode; className?: string }) {
  return (
    <div className={cx(s.fact, className)} role="note" aria-label={a11y}>
      <span className={cx('sk-type-eyebrow', s.factTag)} aria-hidden="true">{tag}</span>
      {children}
    </div>
  );
}
