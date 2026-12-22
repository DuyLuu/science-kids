'use client';

// Tổng kết (`RecapStep.swift`): "Em đã học" (the three key points, read one after the other) and
// "Nhớ nhé" (the wrong idea and the right one, the new words, "I can…"). Two pages; from 1024
// both open side by side as a book. Nothing is scored here and no score is shown.
import {
  isExplorer, lessonRecap, recapKeyPointUtterance, recapMythUtterance, recapObjectiveUtterance,
  recapReading, utterance, type LessonRecap, type Utterance,
} from '@science-kids/lesson-engine';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useT } from '../../../i18n/react.tsx';
import { spoken } from '../../../i18n/spoken.ts';
import { useSpeechState } from '../../../services.tsx';
import { Art, ContentPicture, cx, IconButton, PaperIcon, PaperTag, Seal } from '../../../ui/index.ts';
import { Companion, NextButton, Speakers, useSounding } from '../../lesson/parts.tsx';
import type { LessonContext } from '../../lesson/registry.ts';
import { useOpeningSpeech } from '../../lesson/use-opening-speech.ts';
import { useCarryFocus, useSettling } from '../keys.ts';
import s from './recap.module.css';

const BOOK = '(min-width: 1024px)';
const TURN_GUARD_MS = 600;
const useBook = () =>
  useSyncExternalStore(
    (changed) => {
      const query = window.matchMedia(BOOK);
      query.addEventListener('change', changed);
      return () => query.removeEventListener('change', changed);
    },
    () => window.matchMedia(BOOK).matches,
    () => false,
  );

export function Recap({ ctx }: { ctx: LessonContext }) {
  const { session, speech, speechContext } = ctx;
  const t = useT();
  const book = useBook();
  const [page, setPage] = useState<0 | 1>(0);
  const recap = lessonRecap(session);
  useCarryFocus();
  // Opened by the last question's way on: the second tap of a double one does nothing here.
  const settling = useSettling();

  // The page reads itself, one line after the other; a tap elsewhere or leaving stops it.
  const reading = useRef<Utterance[] | null>(null);
  const linesOf = (p: 0 | 1) => (book ? [...recapReading(session, 0, speechContext), ...recapReading(session, 1, speechContext)] : recapReading(session, p, speechContext));
  reading.current ??= linesOf(0);
  useOpeningSpeech(ctx, reading.current[0] ?? null, 'recap');
  useEffect(
    () =>
      speech.onEnd((end) => {
        const queue = reading.current;
        if (!queue?.length) return;
        if (end.outcome === 'finished' && end.id === queue[0]!.id) {
          queue.shift();
          if (queue[0]) speech.autoplay(queue[0]);
        } else if (end.outcome === 'finished' || end.next !== queue[0]!.id) {
          reading.current = [];
        }
      }),
    [speech],
  );
  // The arrow of page 2 sits where page 1's was: a second tap of a double one must not skip it.
  const turned = useRef(-TURN_GUARD_MS);
  const turn = (to: 0 | 1) => {
    if (settling) return;
    turned.current = performance.now();
    setPage(to);
    reading.current = linesOf(to);
    speech.autoplay(reading.current[0] ?? null);
  };

  const first = <Learned ctx={ctx} recap={recap} />;
  const second = <Remember ctx={ctx} recap={recap} />;
  const advance = () => {
    if (settling || performance.now() - turned.current < TURN_GUARD_MS) return;
    reading.current = [];
    speech.stop();
    ctx.dispatch({ type: 'advance' });
  };

  return (
    <div
      className={s.recap}
      data-fill="screen"
      data-testid="recap"
      data-explorer={isExplorer(session) || undefined}
      // A held Enter must not turn and then leave.
      onKeyDownCapture={(e) => e.key === 'Enter' && e.repeat && e.preventDefault()}
    >
      {book ? (
        <div className={s.book}>
          <section className={s.sheet} aria-label={t('lesson.recap.learned_a11y')}>{first}</section>
          <section className={s.sheet} aria-label={t('lesson.recap.remember_a11y')}>{second}</section>
        </div>
      ) : (
        <section className={cx(s.single, 'sk-motion-slide')} key={page} aria-label={t(page === 0 ? 'lesson.recap.learned_a11y' : 'lesson.recap.remember_a11y')}>
          {page === 0 ? first : second}
        </section>
      )}
      <div className={s.foot}>
        {!book && page === 1 && <IconButton icon="arrowBack" label={t('lesson.learn.prev_page')} onClick={() => turn(0)} />}
        {!book && (
          <span className={s.pages} role="img" aria-label={t('lesson.learn.page_a11y', [page + 1, 2])}>
            <span data-current={page === 0 || undefined} />
            <span data-current={page === 1 || undefined} />
          </span>
        )}
        <div className={s.way}>
          {!book && page === 0 ? (
            <NextButton ctx={ctx} label={t('lesson.learn.next_page')} onClick={() => turn(1)} />
          ) : (
            <NextButton ctx={ctx} label={t('lesson.recap.to_reward')} onClick={advance} />
          )}
        </div>
      </div>
    </div>
  );
}

function Learned({ ctx, recap }: { ctx: LessonContext; recap: LessonRecap }) {
  const { session, speechContext, assets, languageMode, speech } = ctx;
  const t = useT();
  const { speaking } = useSpeechState();
  const explorer = isExplorer(session);
  const says = recap.keyPoints.map((_, i) => recapKeyPointUtterance(session, i, speechContext));
  const reading = says.findIndex((u) => speaking === u.id || speaking === `${u.id}.second`);
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    if (reading >= 0) setSelected(reading);
  }, [reading]);

  if (explorer) {
    const point = recap.keyPoints[selected] ?? recap.keyPoints[0];
    const line = point && spoken(point.text, languageMode);
    return (
      <>
        <h2 className="sk-visually-hidden">{t('lesson.recap.learned_a11y')}</h2>
        {line && <Companion ctx={ctx} utterance={says[selected] ?? null} main={line.text} second={line.second?.text} />}
        <ul className={s.pictures}>
          {recap.keyPoints.map((k, i) => {
            const asset = assets.image(k.image?.asset);
            return (
              <li key={i}>
                <button
                  type="button"
                  className={cx(s.picture, reading === i && s.lifted)}
                  aria-label={`${t('lesson.recap.key_point_a11y', [i + 1, recap.keyPoints.length])}: ${spoken(k.text, languageMode).text}`}
                  data-testid="recap-point"
                  onClick={() => {
                    setSelected(i);
                    speech.play(says[i]!);
                  }}
                >
                  <ContentPicture src={asset?.url} alt={null} width={asset?.w} height={asset?.h} box="fill" size={168} className={s.fill} eager />
                </button>
              </li>
            );
          })}
        </ul>
      </>
    );
  }
  return (
    <>
      <h2 className="sk-visually-hidden">{t('lesson.recap.learned_a11y')}</h2>
      <ol className={s.points}>
        {recap.keyPoints.map((k, i) => {
          const asset = assets.image(k.image?.asset);
          return (
            <li key={i} className={cx(s.point, reading === i && s.lifted)} data-testid="recap-point">
              <ContentPicture src={asset?.url} alt={k.image?.alt ?? null} width={asset?.w} height={asset?.h} box="square" size={120} className={s.pointPicture} eager />
              <p className="sk-type-item-title">{spoken(k.text, languageMode).text}</p>
              <Speakers ctx={ctx} utterance={says[i]!} />
            </li>
          );
        })}
      </ol>
    </>
  );
}

function Remember({ ctx, recap }: { ctx: LessonContext; recap: LessonRecap }) {
  const { session, speechContext, assets, languageMode, speech } = ctx;
  const t = useT();
  const explorer = isExplorer(session);
  const { myth } = recap;
  const mythSaid = myth ? recapMythUtterance(myth, speechContext) : null;
  const goalSaid = recapObjectiveUtterance(session, speechContext);
  const mythSounding = useSounding(mythSaid);
  const goalSounding = useSounding(goalSaid);
  const line = (value: { en: string; vi: string }, className: string, struck = false) => {
    const shown = spoken(value, languageMode);
    return (
      <>
        <p className={cx(className, struck && s.struck)}>{shown.text}</p>
        {shown.second && <p className={cx('sk-type-body-s', s.second, struck && s.struck)} lang={shown.second.lang}>{shown.second.text}</p>}
      </>
    );
  };
  const open = session.summary?.openResponse;
  // `r-x2-none`: Explorer without the card of the wrong idea, the words take rows.
  const rows = explorer && !myth;
  const mythImage = assets.image(myth?.image?.asset);
  return (
    <>
      <h2 className="sk-visually-hidden">{t('lesson.recap.remember_a11y')}</h2>
      {myth && explorer && (
        <div className={cx(s.mythExplorer, mythSounding && s.lifted)} data-testid="recap-myth">
          <div className={s.mythPhoto}>
            {myth.image && <ContentPicture src={mythImage?.url} alt={myth.image.alt} width={mythImage?.w} height={mythImage?.h} box="fill" size={120} className={s.fill} />}
            <Art name="ArtExplorerThumbDown" size={56} alt={t('lesson.recap.not_true_a11y')} className={s.thumbDown} />
          </div>
          <div className={s.mythLines}>
            {line(myth.claim, cx('sk-type-body-strong', s.claimText), true)}
            {line(myth.truth, 'sk-type-sentence')}
          </div>
          <Speakers ctx={ctx} utterance={mythSaid!} />
        </div>
      )}
      {myth && !explorer && (
        <div className={cx(s.myth, mythSounding && s.lifted)} data-testid="recap-myth">
          <div className={cx(s.claim, !myth.claimIsTrue && s.wrongClaim)}>
            <Art name="ArtSpeakerNa" size={56} alt={t(myth.claimIsTrue ? 'lesson.recap.na_right_a11y' : 'lesson.recap.na_wrong_a11y')} />
            <div>{line(myth.claim, 'sk-type-item-title', !myth.claimIsTrue)}</div>
          </div>
          <div className={s.truth}>
            <div>{line(myth.truth, 'sk-type-sentence')}</div>
            <Speakers ctx={ctx} utterance={mythSaid!} />
          </div>
        </div>
      )}
      {recap.words.length > 0 && (
        <div className={s.wordsBlock}>
          <h3 className={s.wordsTag}><PaperTag variant="eyebrow">{t('lesson.learn.words_tag')}</PaperTag></h3>
          <ul className={rows ? s.wordRows : s.words}>
            {recap.words.map((term) => {
              const asset = assets.image(term.image?.asset);
              const said = utterance(`word.${term.key}`, [term.term], speechContext.voice);
              return (
                <li key={term.key}>
                  <button type="button" className={rows ? cx(s.word, s.wordRow) : s.word} onClick={() => speech.play(said)} data-testid="recap-word">
                    <ContentPicture src={asset?.url} alt={null} width={asset?.w} height={asset?.h} box="fill" size={rows ? 92 : 72} className={s.wordPicture} />
                    <span className={s.wordText}>
                      <span className={cx('sk-type-title-s', s.term)} lang="en">{term.term.en}</span>
                      {languageMode !== 'en_first' && <span className={cx('sk-type-caption', s.second)} lang="vi">{spoken(term.term, 'vi_first').text}</span>}
                    </span>
                    {rows && <PaperIcon name="speaker" size={20} />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <div className={cx(s.goal, goalSounding && s.lifted)} data-testid="recap-goal">
        <Seal tone="correct" icon="check" size="goal" label={t('lesson.recap.goal_a11y')} />
        <div className={s.goalText}>{line(recap.objective, 'sk-type-item-title')}</div>
        <Speakers ctx={ctx} utterance={goalSaid} />
      </div>
      {!explorer && open?.revealed && (
        <div className={s.goal}>
          <PaperIcon name="hint" size={24} />
          <p className={cx('sk-type-body-strong', s.goalText)}>{t('lesson.recap.open_response', [open.points_checked, open.points_total])}</p>
        </div>
      )}
    </>
  );
}
