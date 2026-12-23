'use client';

// `/lesson?id=`: the shell of a lesson (`LessonPlayerView.swift`). Loads the lesson, opens or
// resumes the session, asks for the one tap that opens sound, draws the header and the step's
// renderer from the registry, saves after every change. Debug builds: `&step=` opens a step
// without the start screen (`&start=1` keeps it).
import {
  autoplayUtterance, canAdvance, clipsToPreload, createSession, progressToSave, questionItems, questionUtterance,
  reduce, type SessionAction, type SessionState, type Step,
} from '@science-kids/lesson-engine';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { assetsOf } from '../../content/assets.ts';
import { contentUrl } from '../../content/client.ts';
import { ContentGate, Loading } from '../../content/gate.tsx';
import { loadIndex, loadLesson, useContent, type ContentIndex, type LessonFile } from '../../content/index.ts';
import { lessonLang, spoken } from '../../i18n/spoken.ts';
import { I18nProvider, useT } from '../../i18n/react.tsx';
import type { ProgressStore } from '../../progress/types.ts';
import { useProgressStore, useReducedMotion, useSpeech } from '../../services.tsx';
import { ContentPicture, ListenButton, PaperButton, PaperCard, PaperFrame, PaperTag } from '../../ui/index.ts';
import { carryFocus } from '../quiz/keys.ts';
import { parseStep, speechContext, stepName, uuid } from './context.ts';
import { LessonHeader, type Position } from './header.tsx';
import { lessonRegistry, type LearnProps, type LessonContext } from './registry.ts';
import { StartScreen } from './start-screen.tsx';
import { useOpeningSpeech } from './use-opening-speech.ts';
import s from './lesson.module.css';

const debug = process.env.NEXT_PUBLIC_SK_DEBUG === '1';

export function Lesson() {
  const params = useSearchParams();
  const id = params.get('id') ?? '';
  const at = params.get('step');
  // The same object until the address changes: a new one would open the session anew, and
  // `history` moves of our own (`useBackToLearn`) draw this again.
  const startAt = useMemo(() => (debug ? parseStep(at) : undefined), [at]);
  const skipStart = !!startAt && params.get('start') !== '1';
  const content = useContent(`lesson/${id}`, async () => Promise.all([loadLesson(id), loadIndex()]));
  if (content.status !== 'ready') {
    return (
      <PaperFrame>
        <ContentGate content={content} kind="lesson">{() => null}</ContentGate>
      </PaperFrame>
    );
  }
  const [file, index] = content.data;
  return <Loaded key={`${id}/${at ?? ''}`} file={file} index={index} startAt={startAt} skipStart={skipStart} />;
}

type Profile = Pick<LessonContext, 'languageMode' | 'voiceMode'> & { childId: string };

async function persist(store: ProgressStore, state: SessionState) {
  const { child_id, lesson_id } = state.progress;
  if (state.experimentMark) await store.setExperimentSaved(child_id, lesson_id, state.experimentMark === 'saved');
  const open = progressToSave(state);
  if (open) return store.saveInProgress(open);
  await store.addRecord(state.summary!.record);
  await store.removeInProgress(child_id, lesson_id);
}

interface Opened {
  profile: Profile;
  autoRead: boolean;
  /** There was a lesson under way. */
  resume: boolean;
  /** The child is past the start screen. */
  started: boolean;
}

/** Where the lesson sits in its topic, and its cover. */
function place(index: ContentIndex, file: LessonFile): Position & { cover?: string } {
  const lessons = index.groups.flatMap((g) => g.topics).find((t) => t.key === file.topic.key)?.lessons ?? [];
  const at = lessons.findIndex((l) => l.id === file.lesson.id);
  const cover = lessons[at]?.cover;
  return { number: at + 1 || 1, count: lessons.length || 1, cover: cover ? contentUrl(cover) : undefined };
}

function Loaded({ file, index, startAt, skipStart }: { file: LessonFile; index: ContentIndex; startAt?: Step; skipStart: boolean }) {
  const store = useProgressStore();
  const speech = useSpeech();
  const ageGroup = file.topic.age_group;
  const rules = index.rules[ageGroup];
  const [opened, setOpened] = useState<Opened>();
  const current = useRef<SessionState>(undefined);
  const saving = useRef<Promise<unknown>>(Promise.resolve());
  const [, render] = useState(0);
  const router = useRouter();

  /** One after the other, so that an older state never lands on a newer one. */
  const save = useCallback(
    (state: SessionState) => {
      saving.current = saving.current.then(() => persist(store, state)).catch((error) => console.warn('lesson: not saved', error));
    },
    [store],
  );

  const create = useCallback(
    async (profile: Profile, from?: { saved: SessionState['progress']; step: Step }) =>
      createSession(file.lesson, rules, {
        attemptId: uuid(),
        childId: profile.childId,
        ageGroup,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        now: new Date().toISOString(),
        contentVersion: index.content_version,
        saved: from?.saved ?? (await store.inProgress(profile.childId, file.lesson.id)),
        history: await store.history(profile.childId),
        startAt: from?.step ?? startAt,
      }),
    [file, index, rules, ageGroup, store, startAt],
  );

  useEffect(() => {
    let live = true;
    (async () => {
      const [child, settings] = await Promise.all([store.profile(), store.settings()]);
      const languageMode = child?.language_mode ?? 'bilingual';
      const profile: Profile = {
        childId: child?.id ?? 'guest',
        languageMode,
        voiceMode: child?.voice_mode ?? (rules.default_voice_mode?.[languageMode] as Profile['voiceMode'] | undefined) ?? 'both',
      };
      speech.configure({ languageMode, autoRead: settings.auto_read });
      const resume = !!(await store.inProgress(profile.childId, file.lesson.id));
      const state = await create(profile);
      if (!live) return;
      // Before any renderer mounts, so it can read its opening.
      speech.addSources(assetsOf(file.assets, index.ui_voice).clips());
      current.current = state;
      // A tap that led here already opened sound: straight in.
      const started = skipStart || speech.unlocked;
      setOpened({ profile, autoRead: settings.auto_read, resume, started });
      // Looking at the start screen is not a lesson under way.
      if (started) save(state);
    })();
    return () => {
      live = false;
      speech.stop();
    };
  }, [create, rules, speech, store, file, index, skipStart, save]);

  // The clips of this step and the next, ahead of the taps.
  const session = current.current;
  const step = session && stepName(session.progress.step);
  useEffect(() => {
    if (!opened || !current.current) return;
    speech.preload(clipsToPreload(current.current, speechContext(opened.profile.voiceMode, index.ui_voice)));
  }, [opened, step, speech, index]);

  if (!opened || !session) {
    return (
      <PaperFrame age={ageGroup}>
        <Loading lesson />
      </PaperFrame>
    );
  }

  const apply = (state: SessionState) => {
    if (state === current.current) return state;
    current.current = state;
    render((n) => n + 1);
    save(state);
    return state;
  };
  const dispatch = (action: SessionAction) => apply(reduce(current.current!, { ...action, now: new Date().toISOString() }));
  // The engine only advances past a finished step; the bare buttons of the placeholder also jump.
  const go = async (by: 1 | -1) => {
    const now = current.current!;
    if (by === 1 && canAdvance(now)) return void dispatch({ type: 'advance' });
    const steps = now.content.steps;
    const to = steps[steps.findIndex((x) => stepName(x) === stepName(now.progress.step)) + by];
    if (to) apply(await create(opened.profile, { saved: now.progress, step: to }));
  };
  /** Leave; the lesson under way stays saved. */
  const exit = () => {
    dispatch({ type: 'pause' });
    // Replaced, so that the browser's Back does not come back into the lesson.
    router.replace(`/topic/?key=${file.topic.key}`);
  };
  const begin = () => {
    speech.unlock();
    save(current.current!);
    setOpened({ ...opened, started: true });
  };

  return (
    <I18nProvider lang={lessonLang(opened.profile.languageMode)}>
      <Player
        file={file} index={index} opened={opened} session={current.current!}
        dispatch={dispatch} go={go} exit={exit} begin={begin}
      />
    </I18nProvider>
  );
}

/**
 * In Chơi the back button returns to Học, and the browser's Back does the same: an extra history
 * entry stands for "in the game". It is there only while the game is open.
 */
function useBackToLearn(inGame: boolean, back: () => void) {
  /** Our own `history.back()` is on its way. */
  const dropping = useRef(false);
  const latest = useRef({ inGame, back });
  latest.current = { inGame, back };
  useEffect(() => {
    const push = () => {
      if (!history.state?.skGame) history.pushState({ ...history.state, skGame: true }, '');
    };
    // The extra entry goes as soon as the game is left forwards, or `router.replace` would later
    // replace only it and leave the lesson underneath. Also an entry that outlived a reload.
    const drop = () => {
      if (dropping.current || !history.state?.skGame) return;
      dropping.current = true;
      history.back();
    };
    const popped = () => {
      if (dropping.current) {
        dropping.current = false;
        if (latest.current.inGame) push();
      } else if (history.state?.skGame) {
        // The browser's Forward onto an entry of a game that is not open.
        if (!latest.current.inGame) drop();
      } else if (latest.current.inGame) latest.current.back();
    };
    window.addEventListener('popstate', popped);
    if (inGame) push();
    else drop();
    return () => window.removeEventListener('popstate', popped);
  }, [inGame]);
}

/** In a low window the page itself scrolls: every step and every question starts at its top. */
function useStartAtTop(shown: string) {
  const last = useRef(shown);
  // After the effects of the step inside, so that one that takes the focus does not scroll past this.
  useEffect(() => {
    if (last.current === shown) return;
    last.current = shown;
    window.scrollTo(0, 0);
  }, [shown]);
}

const onlineChanges = (changed: () => void) => {
  window.addEventListener('online', changed);
  window.addEventListener('offline', changed);
  return () => {
    window.removeEventListener('online', changed);
    window.removeEventListener('offline', changed);
  };
};

function Player({
  file, index, opened, session, dispatch, go, exit, begin,
}: {
  file: LessonFile;
  index: ContentIndex;
  opened: Opened;
  session: SessionState;
  dispatch: LessonContext['dispatch'];
  go(by: 1 | -1): void;
  exit(): void;
  begin(): void;
}) {
  const t = useT();
  const speech = useSpeech();
  const reducedMotion = useReducedMotion();
  const online = useSyncExternalStore(onlineChanges, () => navigator.onLine, () => true);
  const { profile } = opened;
  const assets = useMemo(() => assetsOf(file.assets, index.ui_voice), [file, index]);
  const context = useMemo(() => speechContext(profile.voiceMode, index.ui_voice), [profile.voiceMode, index]);
  const where = useMemo(() => place(index, file), [index, file]);
  const step = session.progress.step;

  const ctx: LessonContext = {
    session, dispatch, speech, assets, reducedMotion,
    speechContext: context,
    topic: file.topic,
    ageGroup: file.topic.age_group,
    languageMode: profile.languageMode,
    voiceMode: profile.voiceMode,
    registry: lessonRegistry(),
    exit,
  };

  const inGame = opened.started && step.name === 'play' && session.content.steps.some((x) => x.name === 'learn');
  const backToLearn = () => dispatch({ type: 'back_to_learn' });
  useBackToLearn(inGame, backToLearn);
  const shown = opened.started ? stepName(step) : 'start';
  useStartAtTop(shown);
  // The button that led here is gone: by keyboard, on with the step and not back to the page.
  useEffect(() => {
    if (shown !== 'start') carryFocus();
  }, [shown]);

  return (
    <PaperFrame age={ctx.ageGroup} width="wide" className={s.screen}>
      {!opened.started ? (
        <StartScreen
          ageGroup={ctx.ageGroup}
          languageMode={ctx.languageMode}
          autoRead={opened.autoRead}
          resume={opened.resume}
          title={file.lesson.title}
          topic={file.topic.title}
          position={where}
          cover={where.cover}
          // Leaving a lesson opens its topic, not the journey.
          backLabel={t('lesson.scientist.back')}
          onBack={exit}
          onStart={begin}
        />
      ) : (
        <>
          <LessonHeader
            ctx={ctx}
            position={where}
            backLabel={t(inGame ? 'lesson.play.back' : 'lesson.scientist.back')}
            // Through the browser's history, so that its entry for the game goes with it.
            onBack={inGame ? () => history.back() : exit}
          />
          {!online && <p className={`sk-type-caption sk-motion-slide ${s.notice}`} role="status">{t('topic.alert.offline.title')}</p>}
          <div data-testid="lesson-step" data-step={stepName(step)} className={s.step}>
            {/* A new renderer for every step. */}
            <StepView key={stepName(step)} ctx={ctx} go={go} />
          </div>
        </>
      )}
    </PaperFrame>
  );
}

type Go = (by: 1 | -1) => void;

/** The current step through the registry, or a card saying what belongs there. */
function StepView({ ctx, go }: { ctx: LessonContext; go: Go }) {
  const { session, registry, speech } = ctx;
  const step = session.progress.step;
  const { content } = session;
  const placeholder = (name: string, children?: React.ReactNode) => (
    <Placeholder ctx={ctx} go={go} name={name}>{children}</Placeholder>
  );

  if (step.name === 'warmup' || step.name === 'quiz') {
    const item = questionItems(session, step.name)[step.index];
    if (!item) return placeholder(step.name);
    const Frame = registry.question;
    if (Frame) return <Frame phase={step.name} index={step.index} item={item} ctx={ctx} />;
    const picture = 'image' in item ? item.image : undefined;
    const asset = ctx.assets.image(picture?.asset);
    return placeholder(
      `${step.name} ${step.index + 1} · ${item.format}`,
      <>
        {picture && <ContentPicture src={asset?.url} alt={picture.alt} width={asset?.w} height={asset?.h} box="whole" size={180} eager />}
        <p>{spoken(item.prompt, ctx.languageMode).text}</p>
        <ListenButton label="Nghe" onClick={() => speech.play(questionUtterance(session, item, ctx.speechContext))} />
      </>,
    );
  }
  if (step.name === 'learn') {
    const block = content.readPassage ?? content.explore ?? content.wordList;
    if (!block) return placeholder('learn');
    const Renderer = registry.learn[block.type] as React.FC<LearnProps> | undefined;
    return Renderer ? <Renderer block={block} ctx={ctx} /> : placeholder(`learn · ${block.type}`);
  }
  if (step.name === 'play') {
    const block = content.sort ?? content.arrange;
    if (!block) return placeholder('play');
    const Renderer = registry.play[block.type] as React.FC<{ block: typeof block; ctx: LessonContext }> | undefined;
    return Renderer ? <Renderer block={block} ctx={ctx} /> : placeholder(`play · ${block.type}`);
  }
  const Renderer = registry.steps[step.name];
  return Renderer ? <Renderer ctx={ctx} /> : placeholder(step.name);
}

/** A renderer as the contract wants it: reads its opening, draws its way on. */
function Placeholder({ ctx, go, name, children }: { ctx: LessonContext; go: Go; name: string; children?: React.ReactNode }) {
  const { session } = ctx;
  const step = stepName(session.progress.step);
  useOpeningSpeech(ctx, autoplayUtterance(session, ctx.speechContext), step);
  const at = session.content.steps.findIndex((x) => stepName(x) === step);
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--sk-layout-section-gap)' }}>
      <PaperCard style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--sk-space-s10)' }}>
        <PaperTag variant="eyebrow">{name}</PaperTag>
        {children}
      </PaperCard>
      <div style={{ marginTop: 'auto', display: 'flex', gap: 'var(--sk-space-s14)', alignItems: 'flex-start' }}>
        <PaperButton variant="secondary" icon="arrowBack" leadingIcon disabled={at <= 0} onClick={() => go(-1)}>
          Trước
        </PaperButton>
        <PaperButton icon="arrowForward" disabled={at >= session.content.steps.length - 1} onClick={() => go(1)}>
          Sau
        </PaperButton>
      </div>
    </div>
  );
}
