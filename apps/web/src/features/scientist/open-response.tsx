'use client';

// Câu hỏi mở (`ScientistOpenResponseStep.swift`): the child thinks, says the answer to a grown-up,
// opens the model answer and ticks the ideas they thought of. No text box, no recording; nothing
// is scored. Saved: that the answer was opened, and how many ideas are ticked.
import { autoplayUtterance, openResponseXP } from '@science-kids/lesson-engine';
import type { OpenResponse as Block } from '@science-kids/content-schema';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { useT } from '../../i18n/react.tsx';
import { lessonLang } from '../../i18n/spoken.ts';
import { ContentPicture, cx, PaperIcon } from '../../ui/index.ts';
import type { LessonContext } from '../lesson/registry.ts';
import { useOpeningSpeech } from '../lesson/use-opening-speech.ts';
import { usedKeyboard } from '../quiz/keys.ts';
import { line, otherLine } from './logic.ts';
import { CheckRow, clipsOf, Folder, Line, MainButton, Page, useMove, useSubtitles, ViButton } from './parts.tsx';
import s from './scientist.module.css';

/** Two columns: the same sizes as in the style sheet. */
const BESIDE = '(min-width: 1024px), (orientation: landscape) and (max-height: 479px)';
const useBeside = () => useSyncExternalStore(
  (changed) => {
    const query = window.matchMedia(BESIDE);
    query.addEventListener('change', changed);
    return () => query.removeEventListener('change', changed);
  },
  () => window.matchMedia(BESIDE).matches,
  () => false,
);

export function OpenResponse({ ctx }: { ctx: LessonContext }) {
  const open = ctx.session.content.openResponse;
  return open ? <Question ctx={ctx} open={open} /> : null;
}

function Question({ ctx, open }: { ctx: LessonContext; open: Block }) {
  const { session, speech, languageMode } = ctx;
  const t = useT();
  const revealed = session.progress.open_response_revealed === true;
  const [vi, toggleVi] = useSubtitles(ctx);
  const move = useMove();
  const xp = openResponseXP(session);
  const checked = session.openChecked;
  useOpeningSpeech(ctx, autoplayUtterance(session, ctx.speechContext), 'open_response');

  // The answer that just opened comes into sight; with a keyboard the focus goes to it.
  const answer = useRef<HTMLDivElement>(null);
  const was = useRef(revealed);
  useEffect(() => {
    if (!revealed || was.current) return;
    was.current = true;
    if (usedKeyboard()) answer.current?.focus({ preventScroll: true });
    answer.current?.closest('section')?.scrollIntoView({ block: 'nearest' });
  }, [revealed]);

  const picture = ctx.assets.image(open.image?.asset);
  // Said to a grown-up: nothing is written or recorded. Under the hints in one column; in two it
  // goes over to the empty side, where it is in sight without scrolling.
  const beside = useBeside();
  const sayAloud = <p className={cx('sk-type-body-strong', s.sayAloud)}>{t('lesson.open.say_aloud')}</p>;
  return (
    <Page
      kind="open"
      className={cx(s.zones, s.open_response, revealed && s.revealed)}
      bottom={
        <MainButton
          description={revealed ? t('lesson.open.next_a11y') : undefined}
          onPress={() => move(() => {
            speech.stop();
            ctx.dispatch({ type: revealed ? 'advance' : 'open_reveal' });
          })}
        >
          {t(revealed ? 'lesson.open.next' : 'lesson.open.reveal')}
        </MainButton>
      }
    >
      <div className={s.zone}>
        <Folder tab={t('lesson.open.tab')} aside={<ViButton on={vi} toggle={toggleVi} />} testid="open-question">
          {open.image && (
            <figure className={cx(s.figure, s.openPicture)}>
              <ContentPicture src={picture?.url} alt={open.image.alt} width={picture?.w} height={picture?.h} box="fill" size={130} eager />
            </figure>
          )}
          <Line
            ctx={ctx} value={open.prompt} second={vi} listenLabel={t('lesson.open.listen')} testid="open-prompt"
            said={clipsOf(ctx, 'open.prompt', open.prompt)} className={revealed ? 'sk-type-item-title' : 'sk-type-title-s'}
          />
        </Folder>
        {!revealed && (
          <div className={s.thinking}>
            {open.hints.length > 0 && (
              <>
                <h3 className="sk-type-eyebrow">{t('lesson.open.hints')}</h3>
                <ul className={s.hints}>
                  {open.hints.map((hint, i) => (
                    <li key={i} className={s.hint}>
                      <span className={s.dot} aria-hidden="true" />
                      <Line ctx={ctx} value={hint} second={vi} said={clipsOf(ctx, `open.hint.${i}`, hint)} className="sk-type-body-strong" />
                    </li>
                  ))}
                </ul>
              </>
            )}
            {!beside && sayAloud}
          </div>
        )}
      </div>
      <div className={cx(s.zone, s.answerZone)}>
        {!revealed ? (
          <div className={s.placeholder}>
            <PaperIcon name="book" size={40} />
            <p className="sk-type-body-strong">{t('lesson.open.placeholder')}</p>
            {beside && sayAloud}
          </div>
        ) : (
          <div className={cx(s.answer, 'sk-motion-rise')}>
            <Folder tab={t('lesson.open.sample_tab')} label={t('lesson.open.sample_a11y')} testid="open-sample" sheetRef={answer}>
              <Line
                ctx={ctx} value={open.sample_answer} second={vi} listenLabel={t('lesson.open.sample_listen')}
                said={clipsOf(ctx, 'open.sample', open.sample_answer)}
              />
            </Folder>
            <div className={s.pointsHead}>
              <h3 className="sk-type-body-strong">{t('lesson.open.points_title')}</h3>
              {xp !== null && (
                <span className={cx('sk-type-label', s.xp, 'sk-motion-stamp')} data-testid="open-xp">
                  <span aria-hidden="true">+{xp} XP</span>
                  <span className="sk-visually-hidden">{t('lesson.open.xp_a11y', [xp])}</span>
                </span>
              )}
            </div>
            <div role="group" aria-label={t('lesson.open.points_group')} className={s.points}>
              {open.points.map((point) => (
                <CheckRow
                  key={point.key} testid={`open-point-${point.key}`} checked={checked.includes(point.key)}
                  onToggle={() => ctx.dispatch({ type: 'open_toggle_point', point: point.key })}
                  detail={vi && <span className={cx('sk-type-caption', s.secondary)} lang={otherLine(point.text, languageMode).lang}>{otherLine(point.text, languageMode).text}</span>}
                >
                  <span lang={lessonLang(languageMode)}>{line(point.text, languageMode)}</span>
                </CheckRow>
              ))}
            </div>
            <p className={cx('sk-type-caption', s.secondary, s.feedback)} role="status" data-testid="open-feedback">
              {checked.length ? t('lesson.open.feedback', [checked.length, open.points.length]) : t('lesson.open.feedback_none')}
            </p>
          </div>
        )}
      </div>
    </Page>
  );
}
