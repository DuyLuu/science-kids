'use client';

// One Khởi động or Quiz question (`ExplorerQuestionStep.swift`, `DiscovererQuestionStep.swift`,
// `IPadQuizParts.swift`): the words column (question, hint), the pictures and answers, and the
// dock (check button, the slip after a wrong try, then the result sheet). Explorer and the two
// older groups differ on purpose: Explorer has no hint button, no sheet and no number, its
// bubble says everything and the right answer itself gives the hint.
import {
  answerFeedback, answerName, answerUtterance, appLine, autoplayUtterance, explorerIdleUtterance, explorerLine,
  explorerLineUtterance, hintOpened, hintUtterance, isExplorer, isFirstTrueFalse, questionItems, questionSpoken,
  questionStatus, questionUtterance, resultLines, resultUtterance, triesOf, utterance, xpEarned,
  type QuestionStatus, type Try,
} from '@science-kids/lesson-engine';
import type { QuizItem, Spoken } from '@science-kids/content-schema';
import { useCallback, useEffect, useMemo, useRef, useState, type FC } from 'react';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { useSpeechState } from '../../services.tsx';
import { Art, ContentPicture, cx, IconButton, PaperIcon, PaperTag, ProgressSquares, Seal, type ArtName } from '../../ui/index.ts';
import { NextButton, Speakers, useSounding } from '../lesson/parts.tsx';
import type { LessonContext, QuestionBodyProps, QuestionProps } from '../lesson/registry.ts';
import { useOpeningSpeech } from '../lesson/use-opening-speech.ts';
import { QuestionContext, type QuestionState } from './context.ts';
import { blankSentence } from './fill.tsx';
import { choicesIn, swallowAnswers, usedKeyboard, useCarryFocus, useChoiceKeys, useSettling } from './keys.ts';
import {
  hintLevel, IDLE_HINT_MS, NAME_BEAT_MS, SCROLL_AFTER_MS, SOFT_FALLBACK_MS, SOFT_MAX_WAIT_MS, triedKeys,
} from './logic.ts';
import s from './quiz.module.css';

/** The key a try is read by name for; `null` when nothing is named (several choices, a board). */
function pickOf(attempt: Try): string | null {
  if ('selected' in attempt) return typeof attempt.selected === 'string' ? attempt.selected : null;
  if ('value' in attempt) return String(attempt.value);
  if ('filled' in attempt) return attempt.filled.at(-1) ?? null;
  if ('order' in attempt) return attempt.order.at(-1) ?? null;
  return null;
}

const nameOf = (item: QuizItem, key: string | null): Spoken | null =>
  key === null ? null : answerName(item, item.format === 'true_false' ? key === 'true' : key);

/** SK-054: the question's picture only where the answers have none. */
function showsPicture(item: QuizItem, explorer: boolean): boolean {
  if (!('image' in item) || !item.image) return false;
  switch (item.format) {
    case 'true_false':
    case 'picture_bar_chart':
      return true;
    case 'single_choice':
    case 'multi_choice':
      return item.options.some((o) => !o.image);
    case 'order_sequence':
      return item.items.some((i) => !i.image);
    default:
      return explorer;
  }
}

export function Question({ phase, index, item, ctx }: QuestionProps) {
  const { session, speech, speechContext, languageMode, ageGroup, assets } = ctx;
  const t = useT();
  const explorer = isExplorer(session);
  const count = questionItems(session, phase).length;
  const status = questionStatus(session, phase, item);
  const tries = triesOf(session, phase, item);
  const tried = triedKeys(tries);
  const { speaking } = useSpeechState();

  const [naming, setNaming] = useState<string | null>(null);
  const [idleSaid, setIdleSaid] = useState(false);
  const [softAfter, setSoftAfter] = useState<number | null>(null);
  const [touches, setTouches] = useState(0);
  const done = status.kind === 'done' && naming === null;
  const retry = status.kind === 'retry' && naming === null;
  const hint = explorer ? hintLevel(status, tries.length, naming !== null, softAfter) : 'off';

  useOpeningSpeech(ctx, autoplayUtterance(session, speechContext), `${phase}:${index}`);

  useEffect(() => {
    if (naming === null) return;
    const timer = setTimeout(() => setNaming(null), NAME_BEAT_MS);
    return () => clearTimeout(timer);
  }, [naming, tries.length]);

  /** A tap is the answer: scored now; the name, then the hint or explanation, play as one. */
  const read = useRef(tries.length);
  const onTry = useCallback(
    (attempt: Try) => {
      if (naming !== null) return;
      const next = ctx.dispatch({ type: 'submit', phase, key: item.key, try: attempt });
      const count = triesOf(next, phase, item).length;
      // A try the engine refused changes nothing on screen.
      if (count === read.current) return;
      read.current = count;
      const pick = pickOf(attempt);
      const name = nameOf(item, pick);
      if (name) setNaming(pick);
      setTouches((n) => n + 1);
      speech.play(answerUtterance(next, phase, item, name, speechContext, explorer));
    },
    [naming, ctx, phase, item, speech, speechContext, explorer],
  );
  // A body that scores through its own action (the board): read what came of it.
  useEffect(() => {
    if (tries.length <= read.current) return;
    read.current = tries.length;
    speech.play(answerUtterance(session, phase, item, null, speechContext, explorer));
  }, [tries.length, session, phase, item, speech, speechContext, explorer]);

  // SK-084: 8 s without a touch while the mascot is silent: the question, then the hint. Once.
  const idleRuns = explorer && !idleSaid && status.kind !== 'done' && naming === null && speaking === null;
  useEffect(() => {
    if (!idleRuns) return;
    let timer: ReturnType<typeof setTimeout>;
    const fire = () => {
      if (document.hidden) return;
      setIdleSaid(true);
      speech.autoplay(explorerIdleUtterance(item, speechContext));
    };
    const arm = () => {
      clearTimeout(timer);
      timer = setTimeout(fire, IDLE_HINT_MS);
    };
    arm();
    const events = ['pointerdown', 'keydown', 'visibilitychange'] as const;
    events.forEach((e) => document.addEventListener(e, arm, true));
    return () => {
      clearTimeout(timer);
      events.forEach((e) => document.removeEventListener(e, arm, true));
    };
    // `item` and the context are remade with every state; the clock restarts on these only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idleRuns, touches, tries.length]);

  // The soft bounce waits until the words after a wrong try are over.
  const [waited, setWaited] = useState({ least: 0, most: 0 });
  useEffect(() => {
    if (!explorer || status.kind !== 'retry') return;
    const n = tries.length;
    const least = setTimeout(() => setWaited((w) => ({ ...w, least: n })), SOFT_FALLBACK_MS);
    const most = setTimeout(() => setWaited((w) => ({ ...w, most: n })), SOFT_MAX_WAIT_MS);
    return () => {
      clearTimeout(least);
      clearTimeout(most);
    };
  }, [explorer, status.kind, tries.length]);
  useEffect(() => {
    if (status.kind !== 'retry') return;
    if (waited.most === tries.length || (waited.least === tries.length && speaking === null)) setSoftAfter(tries.length);
  }, [waited, speaking, status.kind, tries.length]);

  const advance = useCallback(() => void ctx.dispatch({ type: 'advance' }), [ctx]);
  const sayName = useCallback(
    (key: string) => {
      const name = nameOf(item, key);
      if (name) speech.play(utterance(`explorer.${item.key}.name.${key}`, [name], speechContext.voice));
    },
    [item, speech, speechContext],
  );
  const sayWord = useCallback(
    (key: string) => speech.play(utterance(`word.${key}`, [nameOf(item, key)], speechContext.voice)),
    [item, speech, speechContext],
  );
  const touch = useCallback(() => setTouches((n) => n + 1), []);
  const state = useMemo<QuestionState>(
    () => ({ phase, naming, hint, goOn: advance, sayName, sayWord, touch }),
    [phase, naming, hint, advance, sayName, sayWord, touch],
  );

  // The keyboard: answers by number and arrows; the focus goes to the result, then to the next
  // question's answers.
  const content = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLDivElement>(null);
  const slip = useRef<HTMLDivElement>(null);
  useChoiceKeys(content);
  useCarryFocus();
  const settling = useSettling();
  useEffect(() => {
    if (usedKeyboard() && document.activeElement === document.body) choicesIn(content.current)[0]?.focus();
  }, []);
  // The slip and the result sheet take room from the answers (`scrollTarget` on iOS): after a
  // wrong try the end of the answers comes up to the slip; once done too, but never so far that
  // right cards which all fit go out at the top.
  useEffect(() => {
    if (!retry && !done) return;
    // After the sheet is laid out, and past the second tap of a double one.
    const timer = setTimeout(() => {
      const answers = content.current;
      if (!answers) return;
      const right = done ? [...answers.querySelectorAll('[data-look="right"], [data-look="answer"]')] : [];
      // On a phone the whole column scrolls; from 1024 the answers do by themselves.
      const box = [answers, answers.parentElement!].find(
        (e) => getComputedStyle(e).overflowY === 'auto' && e.scrollHeight > e.clientHeight,
      );
      if (!box) return right.at(-1)?.scrollIntoView({ block: 'nearest' });
      let top = box.scrollHeight - box.clientHeight;
      if (right.length) {
        const rects = right.map((e) => e.getBoundingClientRect());
        const offset = box.scrollTop - box.getBoundingClientRect().top;
        // 14: the seal stands above its card.
        const first = Math.min(...rects.map((r) => r.top)) + offset - 14;
        const last = Math.max(...rects.map((r) => r.bottom)) + offset;
        if (last - first <= box.clientHeight) top = Math.min(top, first);
      }
      box.scrollTo({ top, behavior: ctx.reducedMotion ? 'auto' : 'smooth' });
    }, SCROLL_AFTER_MS);
    return () => clearTimeout(timer);
  }, [retry, done, tries.length, ctx.reducedMotion]);
  useEffect(() => {
    if (done) dock.current?.querySelector<HTMLElement>('[data-testid="lesson-next"]')?.focus({ preventScroll: true });
  }, [done]);
  useEffect(() => {
    if (!retry) return;
    if (!explorer && slip.current) slip.current.focus({ preventScroll: true });
    else if (usedKeyboard() && !content.current?.contains(document.activeElement)) choicesIn(content.current)[0]?.focus();
  }, [retry, explorer, tries.length]);
  // On a phone the right card may be under the fold.
  useEffect(() => {
    if (hint === 'strong') content.current?.querySelector('[data-hint="strong"]')?.scrollIntoView({ block: 'nearest' });
  }, [hint]);

  const Body = ctx.registry.questionBody[item.format] as FC<QuestionBodyProps> | undefined;
  useEffect(() => {
    if (!Body) console.warn(`quiz: no renderer for "${item.format}" (${item.id})`);
  }, [Body, item]);

  const last = index === count - 1;
  const nextLabel = !last ? t('lesson.quiz.next_question') : t(phase === 'warmup' ? 'lesson.warmup.done' : 'lesson.next');
  const lines = status.kind === 'open' || naming !== null ? [] : resultLines(item, status.kind === 'done' && status.correct, status.last);
  const announced = done
    ? `${t(status.correct ? 'lesson.mark.correct' : 'lesson.mark.wrong')}. ${lines.map((l) => spoken(l, languageMode).text).join(' ')}`
    : retry ? `${t('lesson.mark.wrong')}.` : '';

  const picture = showsPicture(item, explorer) && 'image' in item ? item.image : undefined;
  const asset = assets.image(picture?.asset);
  const statement = item.format === 'true_false' ? item.statement : undefined;

  return (
    <QuestionContext.Provider value={state}>
      <div
        className={s.quiz}
        data-fill="screen"
        data-testid="question"
        data-format={item.format}
        data-key={item.key}
        data-status={naming !== null ? 'naming' : status.kind}
        data-explorer={explorer || undefined}
        data-idle={explorer ? (idleSaid ? 'said' : 'no') : undefined}
        data-hint-level={explorer ? hint : undefined}
        data-settling={settling || undefined}
        // Out of tries: the right card holds still while another one is being named.
        data-cell-naming={speaking?.startsWith(`explorer.${item.key}.name.`) || undefined}
        // A held Enter must not answer and then skip on.
        onKeyDownCapture={(e) => e.key === 'Enter' && e.repeat && e.preventDefault()}
      >
        <p className="sk-visually-hidden" role="status">{announced}</p>
        <div className={s.scroller}>
          <section className={s.lead} aria-label={t('web.quiz.question')}>
            <div className={s.pips}>
              <ProgressSquares
                count={count}
                current={index + (done ? 1 : 0)}
                label={t(phase === 'warmup' ? 'lesson.warmup.progress_a11y' : 'lesson.quiz.progress_a11y', [index + 1, count])}
              />
              {phase === 'warmup' && !explorer && <PaperTag variant="eyebrow">{t('lesson.warmup.tag')}</PaperTag>}
            </div>
            {explorer ? (
              <ExplorerBubble ctx={ctx} item={item} status={status} naming={naming} idleSaid={idleSaid} />
            ) : (
              <QuestionBubble ctx={ctx} item={item} phase={phase} status={status} naming={naming} statement={statement} />
            )}
          </section>
          <div className={s.content} ref={content} data-picture={picture ? '' : undefined} {...swallowAnswers(settling)}>
            {picture && (
              <div className={cx(s.qpic, item.format === 'picture_bar_chart' && s.qpicChart, statement && s.qpicNa)}>
                <ContentPicture src={asset?.url} alt={picture.alt} width={asset?.w} height={asset?.h} box="whole" size={240} className={s.qpicImage} eager />
              </div>
            )}
            {Body ? (
              <Body item={item} status={status} disabled={naming !== null || status.kind === 'done'} onTry={onTry} ctx={ctx} />
            ) : (
              <p className="sk-type-body-strong">{t('web.quiz.unsupported')}</p>
            )}
          </div>
        </div>
        <div className={s.dock} ref={dock} data-done={done || undefined}>
          {retry && !explorer && <RetrySlip ctx={ctx} item={item} phase={phase} status={status} slipRef={slip} back={content} />}
          {done && !explorer && (
            <ResultSheet ctx={ctx} item={item} phase={phase} status={status} lines={lines} nextLabel={nextLabel} onNext={advance} />
          )}
          {done && explorer && (
            <div className={s.wayOn} data-still={hint === 'strong' || undefined}>
              <NextButton ctx={ctx} label={nextLabel} onClick={advance} />
            </div>
          )}
        </div>
      </div>
    </QuestionContext.Provider>
  );
}

const MOOD = (status: QuestionStatus, naming: boolean): ArtName =>
  naming || status.kind === 'open' ? 'ArtMascotTalk'
  : status.kind === 'retry' ? 'ArtMascotThink'
  : status.correct ? 'ArtMascotHappy' : 'ArtMascot';

/** The mascot tells: the question, then what came of the tap. The words replay on a tap. */
function ExplorerBubble({
  ctx, item, status, naming, idleSaid,
}: { ctx: LessonContext; item: QuizItem; status: QuestionStatus; naming: string | null; idleSaid: boolean }) {
  const { session, speechContext, languageMode } = ctx;
  const idle = status.kind === 'open' && idleSaid && naming === null;
  const name = nameOf(item, naming);
  const lines: Spoken[] = name ? [name]
    : idle ? [...questionSpoken(item), item.hint]
    : explorerLine(item, naming !== null ? { kind: 'open' } : status, true);
  const listen = naming !== null ? null
    : idle ? explorerIdleUtterance(item, speechContext)
    : explorerLineUtterance(session, item, status, speechContext, true);
  // The first true/false of the lesson says how to answer.
  if (item.format === 'true_false' && status.kind === 'open' && naming === null && !idle && isFirstTrueFalse(session, item)) {
    lines.push(appLine(speechContext, 'lesson.explorer.tf_intro'));
  }
  const sounding = useSounding(listen);
  const words = lines.map((line, i) => {
    const shown = spoken(line, languageMode);
    return (
      <span key={i} className={s.line}>
        <span className="sk-type-item-title">{shown.text}</span>
        {shown.second && <span className={cx('sk-type-body-s', s.second)} lang={shown.second.lang}>{shown.second.text}</span>}
      </span>
    );
  });
  return (
    <div className={s.companion}>
      <Art name={MOOD(status, naming !== null)} size={96} className={cx(s.mascot, sounding && 'sk-motion-sway')} />
      <div className={s.bubble}>
        <h2 className={s.words}>
          {listen?.clips.length ? (
            <button type="button" className={s.wordsButton} onClick={() => ctx.speech.play(listen)}>{words}</button>
          ) : words}
        </h2>
        {listen && <Speakers ctx={ctx} utterance={listen} />}
      </div>
    </div>
  );
}

/** Discoverer, Scientist: one printed question with its speaker and the hint's bulb. */
function QuestionBubble({
  ctx, item, phase, status, naming, statement,
}: {
  ctx: LessonContext; item: QuizItem; phase: QuestionProps['phase']; status: QuestionStatus; naming: string | null; statement?: Spoken;
}) {
  const { session, speechContext, languageMode, speech } = ctx;
  const t = useT();
  const said = questionUtterance(session, item, speechContext);
  const opened = hintOpened(session, phase, item);
  const hasHint = !!(item.hint.en.trim() || item.hint.vi.trim());
  const done = status.kind === 'done';
  const hintSaid = hintUtterance(item, speechContext);
  const speaker = item.format === 'true_false' ? item.speaker : undefined;
  return (
    <>
      <div className={cx(s.companion, statement && s.speakerLine)}>
        {statement && speaker ? (
          <span className={s.face}>
            <Art name={`ArtSpeaker${speaker[0]!.toUpperCase()}${speaker.slice(1)}` as ArtName} size={64} alt={t(`speaker.${speaker}`)} />
          </span>
        ) : (
          <Art name={MOOD(status, naming !== null)} size={96} className={s.mascot} />
        )}
        <div className={s.bubble}>
          <h2 className={cx(s.words, 'sk-type-item-title')} data-testid="question-prompt">
            {item.format === 'fill_blank_bank' ? blankSentence(ctx, item, phase, status, naming)
              : spoken(statement ?? item.prompt, languageMode).text}
          </h2>
          <span className={s.tools}>
            {hasHint && (
              <button
                type="button"
                className={cx(s.bulb, done && s.bulbGone)}
                aria-label={t('lesson.hint.button')}
                aria-pressed={opened}
                disabled={done}
                data-testid="question-hint"
                onClick={() => {
                  ctx.dispatch({ type: 'mark_hint', phase, key: item.key });
                  speech.play(hintSaid);
                }}
              >
                <span><PaperIcon name="hint" size={26} /></span>
              </button>
            )}
            <Speakers ctx={ctx} utterance={said} />
          </span>
        </div>
      </div>
      {hasHint && opened && (
        <div className={cx(s.hintSlip, 'sk-motion-lay')} data-testid="question-hint-slip">
          <span className={s.hintMark} aria-hidden="true"><PaperIcon name="hint" size={22} /></span>
          <p className="sk-type-item-title">{spoken(item.hint, languageMode).text}</p>
          <Speakers ctx={ctx} utterance={hintSaid} />
        </div>
      )}
    </>
  );
}

/** The folded slip after a wrong try with a try left: the option's feedback, else the hint. */
function RetrySlip({
  ctx, item, phase, status, slipRef, back,
}: {
  ctx: LessonContext; item: QuizItem; phase: QuestionProps['phase']; status: QuestionStatus;
  slipRef: React.RefObject<HTMLDivElement | null>; back: React.RefObject<HTMLDivElement | null>;
}) {
  const t = useT();
  if (status.kind !== 'retry') return null;
  const feedback = answerFeedback(item, status.last);
  // With the hint already on the screen the slip only prints a feedback.
  if (!feedback && hintOpened(ctx.session, phase, item)) return null;
  const said = resultUtterance(item, status, ctx.speechContext);
  return (
    <div
      className={cx(s.slip, 'sk-motion-lay')}
      ref={slipRef}
      tabIndex={-1}
      role="group"
      aria-label={t('lesson.mark.wrong')}
      data-testid="question-retry"
      data-keys-back
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget || (e.key !== 'Enter' && e.key !== 'Escape')) return;
        e.preventDefault();
        choicesIn(back.current)[0]?.focus();
      }}
    >
      <span className={s.slipPaper} aria-hidden="true" />
      <span className={s.slipFlap} aria-hidden="true" />
      <Art name="ArtMascotThink" size={44} className={s.slipMascot} />
      <p className="sk-type-item-title">{spoken(feedback ?? item.hint, ctx.languageMode).text}</p>
      {said && <Speakers ctx={ctx} utterance={said} />}
    </div>
  );
}

/** The result, at the bottom of the answers: seal or mascot, one explanation, XP, the way on. */
function ResultSheet({
  ctx, item, phase, status, lines, nextLabel, onNext,
}: {
  ctx: LessonContext; item: QuizItem; phase: QuestionProps['phase']; status: QuestionStatus;
  lines: Spoken[]; nextLabel: string; onNext(): void;
}) {
  const t = useT();
  if (status.kind !== 'done') return null;
  const xp = xpEarned(ctx.session, phase, item);
  const said = resultUtterance(item, status, ctx.speechContext);
  return (
    <div className={cx(s.sheet, 'sk-motion-rise')} data-testid="question-result" data-correct={status.correct}>
      {status.correct ? (
        <Seal tone="correct" icon="check" label={t('lesson.mark.correct')} />
      ) : (
        <Art name="ArtMascot" size={52} />
      )}
      <div className={s.sheetWords}>
        <h3 className={cx('sk-type-title-s', status.correct && s.correctTitle)}>
          {t(!status.correct ? 'lesson.result.wrong' : status.firstTry ? 'lesson.result.correct_first' : 'lesson.result.correct_later')}
        </h3>
        <p className="sk-type-body-strong">{lines.map((l) => spoken(l, ctx.languageMode).text).join(' ')}</p>
      </div>
      {!!xp && (
        <span className={cx('sk-type-number', s.xp)} data-testid="question-xp">
          <PaperIcon name="star" size={20} />
          <span aria-hidden="true">{t('lesson.reward.xp', [xp])}</span>
          <span className="sk-visually-hidden">{t('lesson.xp_plus', [xp])}</span>
        </span>
      )}
      {said && <Speakers ctx={ctx} utterance={said} />}
      <div className={s.sheetNext}>
        <NextButton ctx={ctx} label={nextLabel} onClick={onNext} />
      </div>
    </div>
  );
}
