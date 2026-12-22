'use client';

// What the three Scientist steps share (`ScientistParts.swift`): the page with its way on at the
// bottom, the folder card with its tab, a line with its speaker and the VI subtitle, picture
// choices, the tick box, and the guards against a second press.
import { secondVoice, utterance, type Utterance } from '@science-kids/lesson-engine';
import type { HomeExperiment } from '@science-kids/content-schema';
import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react';
import { useT } from '../../i18n/react.tsx';
import { lessonLang, spoken, type SpokenText } from '../../i18n/spoken.ts';
import { ContentPicture, cx, IconButton, PaperButton, PaperIcon, Seal, SecondVoiceButton } from '../../ui/index.ts';
import { useSounding } from '../lesson/parts.tsx';
import type { LessonContext } from '../lesson/registry.ts';
import { useGuard } from '../play/guard.ts';
import { useCarryFocus, useSettling } from '../quiz/keys.ts';
import { line, otherLine } from './logic.ts';
import s from './scientist.module.css';

/** The VI button holds for the whole attempt, from one step to the next (not saved). */
const subtitles = new Map<string, boolean>();

export function useSubtitles(ctx: LessonContext): [boolean, () => void] {
  const id = ctx.session.progress.attempt_id;
  const [on, setOn] = useState(() => subtitles.get(id) ?? ctx.languageMode === 'vi_first');
  return [on, () => {
    subtitles.set(id, !on);
    setOn(!on);
  }];
}

export function ViButton({ on, toggle }: { on: boolean; toggle(): void }) {
  const t = useT();
  return (
    <button type="button" className={cx('sk-type-label', s.vi)} aria-pressed={on} aria-label={`VI, ${t('lesson.scientist.vi')}`} onClick={toggle}>
      VI
    </button>
  );
}

/**
 * A press that moves on. Nothing in the first moment of a step another press opened, and a second
 * press right after one is the same press.
 */
export function useMove() {
  const settling = useSettling();
  const guard = useGuard();
  useCarryFocus();
  return (move: () => void) => {
    if (settling || guard.held('move')) return;
    guard.hold('move');
    move();
  };
}

/** The page of a step: what is read scrolls, the way on stays at the bottom. */
export function Page({
  kind, children, bottom, bodyKey, className,
}: { kind: string; children: ReactNode; bottom: ReactNode; bodyKey?: string; className?: string }) {
  // A new page starts at its top, also where the window itself scrolls.
  const shown = useRef(bodyKey);
  useEffect(() => {
    if (shown.current === bodyKey) return;
    shown.current = bodyKey;
    window.scrollTo(0, 0);
  }, [bodyKey]);
  return (
    <div
      className={s.screen}
      data-fill="screen"
      data-scientist={kind}
      // A held Enter must not run through the pages.
      onKeyDownCapture={(e) => (e.key === 'Enter' || e.key === ' ') && e.repeat && e.preventDefault()}
    >
      {/* A new box for every page, so that it starts at its top. */}
      <div key={bodyKey} className={cx(s.body, 'sk-motion-slide', className)}>{children}</div>
      <div className={s.bottom}>{bottom}</div>
    </div>
  );
}

/** The main button. Held back with `off`, never `disabled`: the focus stays on it. */
export function MainButton({
  children, off, arrow, onPress, label, description, icon = true,
}: {
  children?: ReactNode;
  off?: boolean;
  /** Only the arrow: a narrower button, named by `label`. */
  arrow?: boolean;
  onPress(): void;
  label?: string;
  description?: string;
  icon?: boolean;
}) {
  return (
    <span className={cx(s.main, arrow && s.arrow)}>
      <PaperButton
        icon={icon && !off ? 'arrowForward' : undefined}
        className={s.mainButton}
        aria-disabled={off || undefined}
        aria-label={label}
        aria-description={description}
        data-testid="lesson-next"
        onClick={() => !off && onPress()}
      >
        {children}
      </PaperButton>
    </span>
  );
}

/** The folder card: a tab on the left edge, `aside` to its right, then the sheet. */
export function Folder({
  tab, aside, children, className, label, testid, sheetRef,
}: {
  tab: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
  label?: string;
  testid?: string;
  sheetRef?: Ref<HTMLDivElement>;
}) {
  return (
    <section className={cx(s.folder, className)} aria-label={label ?? tab} data-testid={testid}>
      <div className={s.tabRow}>
        <h2 className={cx('sk-type-eyebrow', s.tab)}>{tab}</h2>
        {aside && <span className={s.aside}>{aside}</span>}
      </div>
      <div className={s.sheet} ref={sheetRef} tabIndex={sheetRef ? -1 : undefined}>{children}</div>
    </section>
  );
}

export const clipsOf = (ctx: LessonContext, id: string, ...said: (SpokenText | undefined | null)[]) =>
  utterance(id, said as Parameters<typeof utterance>[1], ctx.speechContext.voice);

/** The chàm speaker, with the "VI" slip under it in "Cả hai". */
export function Listen({ ctx, said, label, className }: { ctx: LessonContext; said: Utterance; label: string; className?: string }) {
  const t = useT();
  const sounding = useSounding(said);
  if (!said.clips.length) return null;
  return (
    <span className={cx(s.listen, className)}>
      <IconButton
        icon="speaker" label={label} disc="screen" className={s.speaker} data-sounding={sounding || undefined}
        onClick={() => ctx.speech.play(said)}
      />
      {secondVoice(said, ctx.languageMode) && <SecondVoiceButton label={t('lesson.listen.vi')} onClick={() => ctx.speech.playSecond(said)} />}
    </span>
  );
}

/** A line of the lesson with its speaker and, with VI on, the other language under it. */
export function Line({
  ctx, value, second, said, listenLabel, className = 'sk-type-item-title', testid,
}: {
  ctx: LessonContext;
  value: SpokenText;
  second: boolean;
  said?: Utterance;
  listenLabel?: string;
  className?: string;
  testid?: string;
}) {
  const t = useT();
  const other = otherLine(value, ctx.languageMode);
  return (
    <div className={s.line}>
      {said && <Listen ctx={ctx} said={said} label={listenLabel ?? t('lesson.listen')} className={s.floated} />}
      <p className={className} lang={lessonLang(ctx.languageMode)} data-testid={testid}>{line(value, ctx.languageMode)}</p>
      {second && <p className={cx('sk-type-body-s', s.secondary)} lang={other.lang}>{other.text}</p>}
    </div>
  );
}

type PictureChoice = HomeExperiment['predict']['options'][number];

/** Dừng lại nghĩ, Dự đoán, Quan sát: pictures with no right answer. Chosen is never "correct". */
export function Choices({
  ctx, options, chosen, second, label, onPick, cards,
}: {
  ctx: LessonContext;
  options: readonly PictureChoice[];
  chosen: string | null;
  second: boolean;
  label: string;
  onPick(option: PictureChoice): void;
  /** Cards side by side from a tablet up (rows on a phone). */
  cards?: boolean;
}) {
  const t = useT();
  return (
    <div role="group" aria-label={label} className={cx(s.choices, cards && s.cards)}>
      {options.map((option) => {
        const other = otherLine(option.label, ctx.languageMode);
        const asset = ctx.assets.image(option.image?.asset);
        const picked = chosen === option.key;
        return (
          <button
            key={option.key} type="button" className={s.choice} aria-pressed={picked} data-option={option.key}
            aria-description={picked ? t('lesson.scientist.chosen') : undefined}
            onClick={() => onPick(option)}
          >
            {option.image && (
              <ContentPicture src={asset?.url} alt={null} width={asset?.w} height={asset?.h} box="fill" size={54} className={s.choicePicture} eager />
            )}
            <span className={s.choiceText}>
              <span className="sk-type-body-strong" lang={lessonLang(ctx.languageMode)}>{spoken(option.label, ctx.languageMode).text}</span>
              {second && <span className={cx('sk-type-caption', s.secondary)} lang={other.lang}>{other.text}</span>}
            </span>
            {picked && <span className={s.chosen} aria-hidden="true"><Seal size="small" icon="tick" /></span>}
          </button>
        );
      })}
    </div>
  );
}

/** A box the child ticks. */
export function CheckRow({
  checked, onToggle, children, detail, testid, label,
}: { checked: boolean; onToggle(): void; children: ReactNode; detail?: ReactNode; testid: string; label?: string }) {
  return (
    <button type="button" role="checkbox" aria-checked={checked} aria-label={label} className={s.check} data-testid={testid} onClick={onToggle}>
      <span className={s.box} aria-hidden="true">{checked && <Seal size="small" icon="tick" />}</span>
      <span className={s.choiceText}>
        <span className="sk-type-body-strong">{children}</span>
        {detail}
      </span>
    </button>
  );
}

export function Shield() {
  return <PaperIcon name="shield" size={22} color="var(--sk-color-palette-gi-dong)" />;
}
