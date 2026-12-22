'use client';

// Thí nghiệm tại nhà (`ScientistExperimentStep.swift`): Chuẩn bị (the grown-up box, asked every
// time) → Dự đoán → one page per step → Quan sát and Giải thích. "Làm sau" goes to the quiz. The
// stages live in the engine's session; only reaching Giải thích is saved.
import { autoplayUtterance, experimentCanGoOn, type SessionAction } from '@science-kids/lesson-engine';
import type { HomeExperiment } from '@science-kids/content-schema';
import { useEffect, useRef } from 'react';
import { useT } from '../../i18n/react.tsx';
import { lessonLang } from '../../i18n/spoken.ts';
import { artSrc, ContentPicture, cx, IconButton, PaperButton, type ArtName } from '../../ui/index.ts';
import files from '../../ui/art-files.json' with { type: 'json' };
import type { LessonContext } from '../lesson/registry.ts';
import { useOpeningSpeech } from '../lesson/use-opening-speech.ts';
import { line, otherLine } from './logic.ts';
import { CheckRow, Choices, clipsOf, Folder, Line, MainButton, Page, Shield, useMove, useSubtitles, ViButton } from './parts.tsx';
import s from './scientist.module.css';

export function Experiment({ ctx }: { ctx: LessonContext }) {
  const experiment = ctx.session.content.experiment;
  return experiment ? <Stages ctx={ctx} experiment={experiment} /> : null;
}

function Stages({ ctx, experiment }: { ctx: LessonContext; experiment: HomeExperiment }) {
  const { session, speech, languageMode } = ctx;
  const t = useT();
  const { stage, stepIndex, adultChecked, prediction, observation } = session.experiment;
  const [vi, toggleVi] = useSubtitles(ctx);
  const move = useMove();
  const count = experiment.steps.length;
  const enabled = experimentCanGoOn(session);
  const page = stage === 'doing' ? `doing:${stepIndex}` : stage;
  // Only the goal reads by itself; a new stage stops the voice.
  useOpeningSpeech(ctx, stage === 'prepare' ? autoplayUtterance(session, ctx.speechContext) : null, `experiment:${page}`);

  const go = (action: SessionAction) => move(() => {
    speech.stop();
    ctx.dispatch(action);
  });

  // Giải thích comes up under the choices: brought into sight once.
  const explain = useRef<HTMLDivElement>(null);
  const seen = stage === 'observe' && observation !== null;
  useEffect(() => {
    if (seen) explain.current?.scrollIntoView({ block: 'nearest' });
  }, [seen]);

  const viButton = <ViButton on={vi} toggle={toggleVi} />;
  const main =
    stage === 'prepare' ? t(enabled ? 'lesson.experiment.next.predict' : 'lesson.experiment.next.tick_adult')
    : stage === 'predict' ? t(enabled ? 'lesson.experiment.next.start' : 'lesson.experiment.next.pick_guess')
    : stage === 'doing' ? t('lesson.experiment.next.step_done', [stepIndex + 1])
    : t(enabled ? 'lesson.experiment.next.quiz' : 'lesson.experiment.next.pick_seen');
  const description =
    stage === 'doing'
      ? stepIndex + 1 < count
        ? t('lesson.experiment.next.step_done_a11y', [stepIndex + 1, stepIndex + 2])
        : t('lesson.experiment.next.step_last_a11y', [stepIndex + 1])
      : stage === 'observe' && enabled ? t('lesson.experiment.next.quiz_a11y') : undefined;
  const guess = experiment.predict.options.find((o) => o.key === prediction);
  const step = experiment.steps[stepIndex];
  const stepPicture = step && ctx.assets.image(step.image?.asset);

  return (
    <Page
      kind="experiment"
      bodyKey={page}
      className={cx(s.zones, s[stage])}
      bottom={
        <>
          {stage === 'doing' && (
            <IconButton icon="arrowBack" label={t('lesson.experiment.step_back')} data-testid="experiment-back" onClick={() => go({ type: 'experiment_back' })} />
          )}
          {stage !== 'observe' && (
            <span className={s.later}>
              <PaperButton
                variant="secondary" data-testid="experiment-later" aria-description={t('lesson.experiment.later_a11y')}
                onClick={() => go({ type: 'experiment_later' })}
              >
                {t('lesson.experiment.later')}
              </PaperButton>
            </span>
          )}
          <span className="sk-visually-hidden" role="status">{t(`lesson.experiment.tab.${stage === 'doing' ? 'do' : stage}`)}</span>
          <MainButton off={!enabled} icon={stage !== 'doing'} description={description} onPress={() => go({ type: 'experiment_next' })}>
            {main}
          </MainButton>
        </>
      }
    >
      {stage === 'prepare' && (
        <>
          <div className={s.zone}>
            <Folder tab={t('lesson.experiment.tab.prepare')} aside={viButton} testid="experiment-prepare">
              <h3 className="sk-type-title-s" lang={lessonLang(languageMode)} data-testid="experiment-title">{line(experiment.title, languageMode)}</h3>
              <Line ctx={ctx} value={experiment.goal} second={vi} said={clipsOf(ctx, 'experiment.goal', experiment.title, experiment.goal)} />
              <p className={cx('sk-type-caption', s.secondary)}>{t('lesson.experiment.subtitle', [experiment.minutes])}</p>
            </Folder>
          </div>
          <section className={s.zone} aria-label={t('lesson.experiment.materials')}>
            <h3 className="sk-type-eyebrow">{t('lesson.experiment.materials')}</h3>
            <ul className={s.materials}>
              {experiment.materials.map((material) => {
                const art = `Material-${material.material_id}`;
                return (
                  <li key={material.key} className={s.material}>
                    {/* An id with no icon yet leaves the well empty. */}
                    <span className={s.well} aria-hidden="true">
                      {art in files && <img src={artSrc(art as ArtName)} alt="" draggable={false} />}
                    </span>
                    <span className="sk-type-caption" lang={lessonLang(languageMode)}>{line(material.label, languageMode)}</span>
                    {vi && <span className={cx('sk-type-caption-s', s.secondary)} lang={otherLine(material.label, languageMode).lang}>{otherLine(material.label, languageMode).text}</span>}
                  </li>
                );
              })}
            </ul>
          </section>
          <div className={cx(s.zone, s.under)}>
            <div className={s.safety} data-testid="experiment-safety">
              <Shield />
              <Line ctx={ctx} value={experiment.safety} second={vi} className="sk-type-body-strong" />
            </div>
            <div className={s.adult}>
              <CheckRow
                checked={adultChecked} testid="experiment-adult" label={t('lesson.experiment.adult_a11y')}
                onToggle={() => ctx.dispatch({ type: 'experiment_toggle_adult' })}
              >
                {t('lesson.experiment.adult')}
              </CheckRow>
              <span className={cx('sk-type-eyebrow', s.required)} aria-hidden="true">{t('lesson.experiment.required')}</span>
            </div>
          </div>
        </>
      )}

      {stage === 'predict' && (
        <>
          <div className={s.zone}>
            <Folder tab={t('lesson.experiment.tab.predict')} aside={viButton}>
              <Line ctx={ctx} value={experiment.predict.question} second={vi} said={clipsOf(ctx, 'experiment.predict', experiment.predict.question)} testid="experiment-question" />
              <p className={cx('sk-type-caption', s.secondary)}>{t('lesson.experiment.predict_note')}</p>
            </Folder>
          </div>
          <div className={s.zone}>
            <Choices
              ctx={ctx} options={experiment.predict.options} chosen={prediction} second={vi} cards label={t('lesson.experiment.predict_group')}
              onPick={(option) => {
                ctx.dispatch({ type: 'experiment_predict', option: option.key });
                speech.play(clipsOf(ctx, `experiment.choice.${option.key}`, option.label));
              }}
            />
          </div>
        </>
      )}

      {stage === 'doing' && step && (
        <>
          {step.image && (
            <figure className={cx(s.figure, s.stepPicture)}>
              <ContentPicture src={stepPicture?.url} alt={step.image.alt} width={stepPicture?.w} height={stepPicture?.h} box="fill" size={200} eager />
            </figure>
          )}
          <div className={cx(s.zone, s.stepText)}>
            <div className={s.stepBar} role="img" aria-label={t('lesson.experiment.step_a11y', [stepIndex + 1, count])} data-testid="experiment-step-bar">
              {experiment.steps.map((x, i) => <span key={x.key} className={cx(s.bar, i < stepIndex && s.done, i === stepIndex && s.now)} />)}
              <span className="sk-type-caption-s">{t('lesson.experiment.step_caption', [stepIndex + 1, count])}</span>
            </div>
            <Folder tab={t('lesson.experiment.tab.do')} aside={viButton} testid={`experiment-step-${stepIndex + 1}`}>
              <Line
                ctx={ctx} value={step.text} second={vi} listenLabel={t('lesson.experiment.step_listen')} testid="experiment-step-text"
                said={clipsOf(ctx, `experiment.step.${step.key}`, step.text, step.adult)}
              />
              {step.adult && (
                <p className={cx('sk-type-body-strong', s.grownUp)} data-testid="experiment-step-adult">
                  <span lang={lessonLang(languageMode)}>{line(step.adult, languageMode)}</span>
                  {vi && <span className="sk-type-body-s" lang={otherLine(step.adult, languageMode).lang}>{otherLine(step.adult, languageMode).text}</span>}
                </p>
              )}
            </Folder>
          </div>
        </>
      )}

      {stage === 'observe' && (
        <>
          <div className={s.zone}>
            <Folder tab={t('lesson.experiment.tab.observe')} aside={viButton}>
              <Line ctx={ctx} value={experiment.observe.question} second={vi} said={clipsOf(ctx, 'experiment.observe', experiment.observe.question)} testid="experiment-question" />
            </Folder>
            {/* The guess stands beside the question and is never compared with what was seen. */}
            {guess && (
              <div className={s.guess} data-testid="experiment-guess">
                {guess.image && (
                  <ContentPicture
                    src={ctx.assets.image(guess.image.asset)?.url} alt={null} box="fill" size={40} className={s.guessPicture}
                  />
                )}
                <p>
                  <span className={cx('sk-type-caption-s', s.secondary)}>{t('lesson.experiment.your_guess')}</span>
                  <span className="sk-type-body-strong" lang={lessonLang(languageMode)}>{line(guess.label, languageMode)}</span>
                </p>
              </div>
            )}
          </div>
          <div className={s.zone}>
            <Choices
              ctx={ctx} options={experiment.observe.options} chosen={observation} second={vi} cards label={t('lesson.experiment.observe_group')}
              onPick={(option) => {
                ctx.dispatch({ type: 'experiment_observe', option: option.key });
                speech.play(clipsOf(ctx, `experiment.choice.${option.key}`, option.label));
              }}
            />
            <div ref={explain} className={s.explain} aria-live="polite">
              {seen && (
                <Folder tab={t('lesson.experiment.tab.explain')} className="sk-motion-rise" testid="experiment-explain">
                  <Line ctx={ctx} value={experiment.explanation} second={vi} said={clipsOf(ctx, 'experiment.explanation', experiment.explanation)} />
                </Folder>
              )}
            </div>
          </div>
        </>
      )}
    </Page>
  );
}
