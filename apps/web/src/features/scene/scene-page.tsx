'use client';

// SK-211: a motion scene as a page of Học (iOS `ScenePage.swift`, canvas `Discoverer-Scene`):
// guess first (never scored), watch the scene cue by cue with its voice, then explore with the
// slider and ◀ ▶. The page's arrow is the step's (`footer`); it opens once the guess is picked
// and the last cue reached (`sceneOpens` of the engine).
import { sceneCueUtterance, sceneQuestionUtterance, secondVoice } from '@science-kids/lesson-engine';
import {
  useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type MouseEvent,
} from 'react';
import { useT } from '../../i18n/react.tsx';
import { lessonLang, spoken } from '../../i18n/spoken.ts';
import { ContentPicture, cx, IconButton, ListenButton, PaperIcon, Seal } from '../../ui/index.ts';
import { Speakers } from '../lesson/parts.tsx';
import type { LearnProps, LessonContext } from '../lesson/registry.ts';
import { useOpeningSpeech } from '../lesson/use-opening-speech.ts';
import { SceneCanvas } from './canvas.tsx';
import { SceneDriver, type SceneHost } from './driver.ts';
import s from './scene.module.css';

const debug = process.env.NEXT_PUBLIC_SK_DEBUG === '1';

type Block = LearnProps<'motion_scene'>['block'];

function useDriver(ctx: LessonContext, scene: Block) {
  // The latest context, for the driver's calls between two renders.
  const latest = useRef(ctx);
  latest.current = ctx;
  const [driver] = useState(() => {
    const host = (): SceneHost => {
      const now = latest.current;
      return {
        speech: now.speech,
        languageMode: now.languageMode,
        utterance: (cue) => sceneCueUtterance(now.session, scene, cue, now.speechContext),
        printed: (cue) => spoken(scene.cues[cue]!.say, now.languageMode).text,
        markFinished: () => void now.dispatch({ type: 'scene_finished', scene: scene.key }),
        frame: (callback) => requestAnimationFrame(callback),
        cancelFrame: (id) => cancelAnimationFrame(id),
      };
    };
    return new SceneDriver(scene, ctx.session.scenesFinished.includes(scene.key), host);
  });
  useSyncExternalStore(driver.subscribe, () => driver.version, () => 0);
  useEffect(() => {
    driver.attach();
    const hidden = () => document.hidden && driver.hide();
    document.addEventListener('visibilitychange', hidden);
    return () => {
      document.removeEventListener('visibilitychange', hidden);
      driver.detach();
    };
  }, [driver]);
  return driver;
}

/** Holding a key answers once. */
const noRepeat = (event: KeyboardEvent) => {
  if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
};
const once = (action: () => void) => (event: MouseEvent) => {
  if (event.detail <= 1) action();
};

export function ScenePage({ block: scene, ctx, footer }: LearnProps<'motion_scene'>) {
  const { session, speech, languageMode, reducedMotion } = ctx;
  const t = useT();
  const driver = useDriver(ctx, scene);
  const playback = driver.playback;
  const guess = session.sceneGuesses[scene.key];
  const guessed = guess !== undefined;
  const option = scene.predict.options.find((o) => o.key === guess);
  const explaining = guessed && playback.isOnLastCue;
  const index = playback.cueIndex;
  const cue = scene.cues[index]!;
  const question = sceneQuestionUtterance(scene, ctx.speechContext);
  // Before the pick the page reads its question; after it, the cues speak.
  useOpeningSpeech(ctx, guessed ? undefined : question, `scene:${scene.key}`);

  // Turned on in the middle of a run: it stops where it is.
  useEffect(() => {
    if (reducedMotion && driver.playback.isPlaying) driver.pause();
  }, [reducedMotion, driver]);

  const root = useRef<HTMLDivElement>(null);
  const play = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const picked = useRef(false);
  /** The clicks under way began on a choice: the second of a double click falls on the scene. */
  const fromChoice = useRef(false);
  // The choices are gone: the focus goes to the scene's main button, the page to its top.
  useEffect(() => {
    if (!guessed || !picked.current) return;
    picked.current = false;
    root.current?.scrollIntoView({ block: 'start' });
    play.current?.focus({ preventScroll: true });
  }, [guessed]);
  // The explanation the child has not seen yet comes into sight.
  useEffect(() => {
    if (!explaining) return;
    sheet.current?.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [explaining, reducedMotion]);

  const pick = (key: string) => {
    if (guessed) return;
    picked.current = true;
    fromChoice.current = true;
    ctx.dispatch({ type: 'scene_guess', scene: scene.key, option: key });
    if (reducedMotion) speech.stop();
    else driver.play();
  };

  /** Every tap counts, also quick ones (as the app), but not the rest of a double click on a choice. */
  const tap = (action: () => void) => (event: MouseEvent) => {
    if (event.detail <= 1) fromChoice.current = false;
    if (!fromChoice.current) action();
  };
  /** Left and right on the scene's own buttons go cue by cue; only the way on turns the page. */
  const arrows = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    if ((event.target as HTMLElement).closest(`.${s.footer}`)) return;
    if (event.key === 'ArrowLeft') driver.previous();
    else if (event.key === 'ArrowRight') driver.next();
    else return;
    event.preventDefault();
  };

  const alt = cue.alt[lessonLang(languageMode)];
  const sentence = (value: { en: string; vi: string }) => spoken(value, languageMode);
  const axis = sentence(scene.axis.label);
  const title = sentence(scene.title);
  const labels = scene.layers.flatMap((l) => (l.kind === 'label' && l.label ? [sentence(l.label).text] : []));
  const labelLanguages = [title.lang, ...(title.second ? [title.second.lang] : [])];

  const bilingualText = (value: { en: string; vi: string }, main: string, second: string) => {
    const shown = sentence(value);
    return (
      <>
        <span className={main} lang={shown.lang}>{shown.text}</span>
        {shown.second && <span className={cx(second, s.secondary)} lang={shown.second.lang}>{shown.second.text}</span>}
      </>
    );
  };

  if (!guessed) {
    return (
      <div ref={root} className={cx(s.root, s.predict)} data-scene="predict" onKeyDownCapture={noRepeat}>
        <div className={s.question}>
          <span className={s.bullet} aria-hidden="true" />
          <h2 className={s.words}>{bilingualText(scene.predict.question, 'sk-type-item-title', 'sk-type-body-s')}</h2>
          <Speakers ctx={ctx} utterance={question} />
        </div>
        <ul className={s.options}>
          {scene.predict.options.map((o) => {
            const asset = ctx.assets.image(o.image?.asset);
            return (
              <li key={o.key}>
                <button type="button" className={s.option} data-option={o.key} onClick={once(() => pick(o.key))}>
                  <ContentPicture src={asset?.url} alt={null} width={asset?.w} height={asset?.h} box="fill" size={56} className={s.optionPicture} eager />
                  <span className={s.words}>{bilingualText(o.label, 'sk-type-body-strong', 'sk-type-caption')}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className={s.hint}>
          <PaperIcon name="lock" size={24} />
          <span className="sk-type-caption">{t('lesson.scene.pick_to_open')}</span>
        </p>
        <div className={s.footer}>{footer}</div>
      </div>
    );
  }

  const right = option?.correct === true;
  const explanation = right ? scene.predict.explanation_correct : scene.predict.explanation_wrong;
  const cueVoice = sceneCueUtterance(session, scene, index, ctx.speechContext);
  const listen = cueVoice.clips.length > 0 && (
    <ListenButton
      label={t('lesson.scene.listen')}
      onClick={() => driver.listen()}
      second={secondVoice(cueVoice, languageMode) ? { label: t('lesson.listen.vi'), onClick: () => driver.listen(true) } : undefined}
    />
  );

  /** Arrows on the slider go cue by cue, not by the range's own small steps. */
  const slide = (event: KeyboardEvent) => {
    const move = {
      ArrowLeft: () => driver.previous(), ArrowDown: () => driver.previous(), PageDown: () => driver.previous(),
      ArrowRight: () => driver.next(), ArrowUp: () => driver.next(), PageUp: () => driver.next(),
      Home: () => driver.jump(0), End: () => driver.jump(scene.cues.length - 1),
    }[event.key];
    if (!move || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    move();
  };

  return (
    <div
      ref={root} className={cx(s.root, s.watch)} data-scene={explaining ? 'done' : 'run'} onKeyDownCapture={noRepeat} onKeyDown={arrows}
      {...(debug && { 'data-t': playback.t.toFixed(3), 'data-cue': index, 'data-playing': playback.isPlaying, 'data-voice': playback.voiceCue ?? '' })}
    >
      {!explaining && (
        <div className={s.guessShadow} data-testid="scene-guess">
          <div className={s.guess}>
            <span className={cx('sk-type-caption-s', s.secondary)}>{t('lesson.scene.you_guessed')}</span>
            {option && <span className="sk-type-body-strong">{sentence(option.label).text}</span>}
          </div>
        </div>
      )}
      <div className={s.picture}>
        <SceneCanvas
          scene={scene} t={playback.t} assets={ctx.assets} languages={labelLanguages}
          name={[title.text, ...labels, alt].join('. ')}
        />
      </div>
      <div className={s.track}>
        <div className={s.axis}>
          <p className={s.words} aria-hidden="true">{bilingualText(scene.axis.label, 'sk-type-body-strong', 'sk-type-caption-s')}</p>
          <span className={cx('sk-type-number', s.secondary)} data-testid="scene-count">
            <span aria-hidden="true">{index + 1}/{scene.cues.length}</span>
            <span className="sk-visually-hidden">{t('lesson.scene.cue_a11y', [index + 1, scene.cues.length])}</span>
          </span>
        </div>
        <input
          type="range" className={s.slider} min={scene.axis.min} max={scene.axis.max} step="any" value={playback.t}
          aria-label={axis.text} aria-valuetext={alt}
          onChange={(e) => driver.scrub(e.currentTarget.valueAsNumber)} onKeyDown={slide}
        />
      </div>
      <div
        className={cx(s.textShadow, explaining && cx(s.explained, 'sk-motion-rise'))} ref={sheet}
        data-testid={explaining ? 'scene-explanation' : 'scene-subtitle'}
      >
        <div className={cx(s.text, explaining && s.sheet)}>
          {explaining ? (
            <div className={s.words}>
              <p className={s.verdict}>
                <span className={cx('sk-type-caption-s', s.secondary)}>
                  {t('lesson.scene.you_guessed')}{option && `: ${sentence(option.label).text}`}
                </span>
                <span className={s.mark} data-right={right}>
                  {right && <Seal tone="correct" size="small" icon="tick" />}
                  <span className="sk-type-caption-s">{t(right ? 'lesson.scene.right' : 'lesson.scene.not_yet')}</span>
                </span>
              </p>
              <p className={s.words}>{bilingualText(explanation, 'sk-type-body-strong', 'sk-type-caption')}</p>
            </div>
          ) : (
            <p className={s.words}>{bilingualText(cue.say, 'sk-type-item-title', 'sk-type-body-s')}</p>
          )}
          {listen}
        </div>
      </div>
      <div className={s.buttons}>
        <IconButton icon="arrowBack" label={t('lesson.scene.prev_cue')} onClick={tap(() => driver.previous())} />
        <button
          type="button" ref={play} className={cx('sk-type-button-s', s.play)} data-testid="scene-play"
          onClick={tap(() => (reducedMotion ? driver.stepForward() : playback.isPlaying ? driver.pause() : driver.play()))}
        >
          {t(reducedMotion ? 'lesson.scene.step' : playback.isPlaying ? 'lesson.scene.pause' : 'lesson.scene.play')}
        </button>
        <IconButton icon="arrowForward" label={t('lesson.scene.next_cue')} onClick={tap(() => driver.next())} />
      </div>
      <div className={s.footer}>{footer}</div>
    </div>
  );
}
