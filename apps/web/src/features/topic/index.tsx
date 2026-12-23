'use client';

// `/topic?key=` (TopicScreen.swift, topic-lessons-spec layout A): the topic, its big question and
// every lesson in order. Rows on a phone, cards from 744; the next lesson is the raised one.
import { utterance, voiceClips, type LanguageMode } from '@science-kids/lesson-engine';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ContentGate } from '../../content/gate.tsx';
import { assetsOf, loadTopic, useContent, type Assets, type TopicFile } from '../../content/index.ts';
import { useT } from '../../i18n/react.tsx';
import { lessonLang, spoken } from '../../i18n/spoken.ts';
import type { ChildProfile } from '../../progress/types.ts';
import { useSpeech } from '../../services.tsx';
import {
  Art, ContentPicture, cx, IconButton, ListenButton, PaperFrame, PaperIcon, PaperTag, ProgressSquares, Seal,
} from '../../ui/index.ts';
import { snapshotOf, stopOf, type LessonState } from '../home/journey.ts';
import { topicArt } from '../home/journey-map.tsx';
import { useChild, type BrowserData } from '../nav/use-browser.ts';
import s from './topic.module.css';

export function Topic() {
  const key = useSearchParams().get('key') ?? '';
  const child = useChild();
  const topic = useContent(`topic/${key}`, () => loadTopic(key));
  if (!child || topic.status !== 'ready') {
    return (
      <PaperFrame age={child?.profile.age_group}>
        <ContentGate content={topic}>{() => null}</ContentGate>
      </PaperFrame>
    );
  }
  return <Loaded key={key} file={topic.data} child={child} />;
}

function Loaded({ file, child }: { file: TopicFile; child: BrowserData & { profile: ChildProfile } }) {
  const t = useT();
  const router = useRouter();
  const speech = useSpeech();
  const { profile } = child;
  const mode = profile.language_mode;
  const assets = assetsOf(file.assets);
  const stop = stopOf(
    {
      key: file.key, id: file.topic.id, number: file.number, title: file.topic.title,
      strand: file.topic.strand, level: file.topic.level,
      lessons: file.lessons.map((l) => ({ id: l.id, number: l.number, title: l.title, minutes: l.est_minutes, cover: l.cover })),
    },
    snapshotOf(child.history, child.open, Date.now()),
  );
  const title = spoken(file.topic.title, mode, 'name');
  const caption = [title.second?.text, file.topic.level ? t('topic.level', [file.topic.level]) : undefined]
    .filter(Boolean).join(' · ');
  const cover = assets.image(file.lessons.find((l) => l.cover)?.cover);
  const words = new Set(file.lessons.flatMap((l) => l.vocab.map((v) => v.key))).size;

  // Leaving the screen stops the voice (the lesson starts its own).
  useEffect(() => () => speech.stop(), [speech]);

  // Spec 2.2: when the next lesson is below the first screen, bring it into view, once.
  const next = useRef<HTMLLIElement>(null);
  useEffect(() => {
    const card = next.current;
    if (!card || card.getBoundingClientRect().bottom <= window.innerHeight) return;
    card.scrollIntoView({ block: 'center' });
  }, []);

  return (
    <div className={s.screen} data-age={file.topic.age_group}>
      <main className={s.frame}>
        <header className={s.header}>
          <IconButton icon="arrowBack" label={t('topic.back')} onClick={() => router.push('/home/')} />
          <div className={s.titles}>
            <h1 className="sk-type-title" lang={title.lang}>{title.text}</h1>
            {caption && <p className={cx('sk-type-caption', s.soft)}>{caption}</p>}
          </div>
        </header>
        <div className={s.zones}>
          <section className={s.lead} aria-label={title.text}>
            <div className={s.cover} aria-hidden="true">
              {cover ? <ContentPicture src={cover.url} alt={null} box="fill" size={180} eager /> : <Art name={topicArt(file.key)} size={120} />}
            </div>
            <div className={s.about}>
              <div className={s.progress}>
                <ProgressSquares small states={stop.squares} label={t('progress.lessons_a11y', [stop.doneCount, stop.total])} />
                <p className={cx('sk-type-caption', s.soft)} data-testid="topic-progress">{t('topic.progress', [stop.doneCount, stop.total])}</p>
              </div>
              <Question file={file} assets={assets} profile={profile} />
              {words > 0 && <Words count={words} started={stop.doneCount > 0} />}
            </div>
          </section>
          <section className={s.content} aria-label={t('topic.progress', [stop.doneCount, stop.total])}>
            <ol className={s.lessons}>
              {file.lessons.map((lesson, i) => {
                const isNext = stop.next?.id === lesson.id;
                const picture = assets.image(lesson.cover);
                return (
                  <li key={lesson.id} ref={isNext ? next : undefined}>
                    <LessonRow
                      id={lesson.id}
                      number={lesson.number}
                      title={spoken(lesson.title, mode, 'name').text}
                      minutes={lesson.est_minutes}
                      state={stop.lessonStates[i]!}
                      isNext={isNext}
                      picture={picture?.url}
                      experimentSaved={child.savedExperiments.includes(lesson.id)}
                    />
                  </li>
                );
              })}
            </ol>
          </section>
        </div>
      </main>
    </div>
  );
}

/** The big question on its slip, with its recorded voice. */
function Question({ file, assets, profile }: { file: TopicFile; assets: Assets; profile: ChildProfile }) {
  const t = useT();
  const speech = useSpeech();
  const question = file.topic.question;
  if (!question) return null;
  const mode: LanguageMode = profile.language_mode;
  const shown = spoken(question, mode);
  const clips = voiceClips(question, profile.voice_mode);
  const say = (second: boolean) => {
    speech.unlock();
    speech.configure({ languageMode: mode, autoRead: speech.autoRead });
    speech.addSources(assets.clips());
    const words = utterance('topic.question', [question], profile.voice_mode);
    if (second) speech.playSecond(words);
    else speech.play(words);
  };
  const both = mode === 'bilingual' && clips.some((c) => c.language === 'en') && clips.some((c) => c.language !== 'en');
  return (
    <div className={s.question}>
      <p className="sk-type-sentence" lang={lessonLang(mode)}>{shown.text}</p>
      <div className={s.questionFoot}>
        {shown.second && <p className={s.soft} lang={shown.second.lang}>{shown.second.text}</p>}
        {clips.length > 0 && (
          <ListenButton
            label={t('topic.listen')}
            onClick={() => say(false)}
            second={both ? { label: t('lesson.listen.vi'), onClick: () => say(true) } : undefined}
          />
        )}
      </div>
    </div>
  );
}

/** The words of the topic; before a lesson is done the Từ vựng tab would be empty, so it says why. */
function Words({ count, started }: { count: number; started: boolean }) {
  const t = useT();
  const router = useRouter();
  const [note, setNote] = useState(false);
  return (
    <div>
      <button type="button" className={cx('sk-type-caption', s.words)} onClick={() => (started ? router.push('/words/') : setNote(true))}>
        <PaperIcon name="book" size={20} />
        {t('topic.words', [count])}
      </button>
      <p className={cx('sk-type-caption', s.accent)} role="status">{note ? t('topic.words.note') : ''}</p>
    </div>
  );
}

function LessonRow({
  id, number, title, minutes, state, isNext, picture, experimentSaved,
}: {
  id: string;
  number: number;
  title: string;
  minutes: number;
  state: LessonState;
  isNext: boolean;
  picture: string | undefined;
  experimentSaved: boolean;
}) {
  const t = useT();
  const speech = useSpeech();
  const going = state.kind === 'inProgress';
  const tag = isNext && t(going ? 'topic.lesson.tag_going' : 'topic.lesson.tag_next');
  const status = state.kind === 'done' ? t('topic.lesson.number_done', [number])
    : going && !isNext ? t('topic.lesson.number_going', [number])
      : t('topic.lesson.number_min', [number, minutes]);
  // The words shown, in their order (voice control finds the row by them), then the stars.
  const label = [
    tag, title, status, experimentSaved && t('topic.lesson.experiment_saved'),
    state.kind === 'done' && t('home.journey.stars_a11y', [state.stars]),
  ].filter((part) => typeof part === 'string').map((part) => (/[.?!…]$/.test(part) ? part : `${part}.`)).join(' ');
  return (
    <Link
      href={`/lesson/?id=${id}`}
      // Inside the click: the lesson may then read by itself.
      onClick={() => speech.unlock()}
      className={cx(s.row, isNext && s.next)}
      aria-label={label}
      data-lesson={number}
    >
      <span className={s.thumb} aria-hidden="true">
        {picture ? <ContentPicture src={picture} alt={null} box="fill" size={132} /> : <span className={s.number}>{number}</span>}
        {state.kind === 'done' && <span className={s.done}><Seal tone="correct" size="small" icon="check" /></span>}
      </span>
      <span className={s.text} aria-hidden="true">
        {tag && <PaperTag variant="eyebrow">{tag}</PaperTag>}{' '}
        <span className={s.name}>{title}</span>{' '}
        {state.kind === 'done' ? (
          <span className={cx('sk-type-caption', s.soft, s.status)}>
            {status}
            <span className={s.stars}>
              {[0, 1, 2].map((i) => (
                <PaperIcon key={i} name="star" size={14} color={i < state.stars ? 'var(--sk-color-role-state-current)' : 'var(--sk-color-role-surface-inactive)'} />
              ))}
            </span>
          </span>
        ) : (
          <span className={cx('sk-type-caption', going && !isNext ? s.accent : s.soft)}>
            {status}
          </span>
        )}
        {' '}
        {experimentSaved && <span className={cx('sk-type-caption-s', s.saved)}>{t('topic.lesson.experiment_saved')}</span>}
      </span>
      {isNext && (
        <span className={cx(s.play, 'sk-motion-nudge')} aria-hidden="true">
          <PaperIcon name="play" size={22} />
        </span>
      )}
    </Link>
  );
}

