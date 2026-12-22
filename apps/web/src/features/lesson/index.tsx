'use client';

// `/lesson?id=`, TEMPORARY (SK-200 C). SK-204 rewrites the shell: it keeps the contract of
// registry.ts (who reads, who draws the way on), the `&step=` debug parameter and the order of
// saving in `persist`.
import {
  autoplayUtterance, canAdvance, createSession, lessonParts, lessonPartIndex, progressToSave, questionItems, reduce,
  questionUtterance, type SessionAction, type SessionState, type Step,
} from '@science-kids/lesson-engine';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { assetsOf } from '../../content/assets.ts';
import { ContentGate, Loading } from '../../content/gate.tsx';
import { loadIndex, loadLesson, useContent, type ContentIndex, type LessonFile } from '../../content/index.ts';
import { lessonLang, spoken } from '../../i18n/spoken.ts';
import { I18nProvider, useT } from '../../i18n/react.tsx';
import type { ProgressStore } from '../../progress/types.ts';
import { useProgressStore, useReducedMotion, useSpeech } from '../../services.tsx';
import {
  ContentPicture, IconButton, ListenButton, PaperButton, PaperCard, PaperFrame, PaperTag, ProgressSquares,
} from '../../ui/index.ts';
import { parseStep, speechContext, stepName, uuid } from './context.ts';
import { lessonRegistry, type LearnProps, type LessonContext } from './registry.ts';
import { useOpeningSpeech } from './use-opening-speech.ts';

export function Lesson() {
  const params = useSearchParams();
  const id = params.get('id') ?? '';
  const startAt = process.env.NEXT_PUBLIC_SK_DEBUG === '1' ? parseStep(params.get('step')) : undefined;
  const content = useContent(`lesson/${id}`, async () => Promise.all([loadLesson(id), loadIndex()]));
  if (content.status !== 'ready') {
    return (
      <PaperFrame>
        <ContentGate content={content} kind="lesson">{() => null}</ContentGate>
      </PaperFrame>
    );
  }
  const [file, index] = content.data;
  return <Loaded key={`${id}/${params.get('step') ?? ''}`} file={file} index={index} startAt={startAt} />;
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

function Loaded({ file, index, startAt }: { file: LessonFile; index: ContentIndex; startAt?: Step }) {
  const store = useProgressStore();
  const speech = useSpeech();
  const ageGroup = file.topic.age_group;
  const rules = index.rules[ageGroup];
  const [opened, setOpened] = useState<{ profile: Profile; state: SessionState }>();
  const current = useRef<SessionState>(undefined);
  const [, render] = useState(0);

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
      const state = await create(profile);
      if (!live) return;
      // Before any renderer mounts, so it can read its opening.
      speech.addSources(assetsOf(file.assets, index.ui_voice).clips());
      current.current = state;
      setOpened({ profile, state });
      await persist(store, state);
    })();
    return () => {
      live = false;
      speech.stop();
    };
  }, [create, rules, speech, store, file, index]);

  if (!opened) {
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
    void persist(store, state);
    return state;
  };
  const dispatch = (action: SessionAction) => apply(reduce(current.current!, { ...action, now: new Date().toISOString() }));
  // The engine only advances past a finished step; the bare buttons of this page also jump.
  const go = async (by: 1 | -1) => {
    const session = current.current!;
    if (by === 1 && canAdvance(session)) return void dispatch({ type: 'advance' });
    const steps = session.content.steps;
    const step = steps[steps.findIndex((s) => stepName(s) === stepName(session.progress.step)) + by];
    if (step) apply(await create(opened.profile, { saved: session.progress, step }));
  };

  return (
    <I18nProvider lang={lessonLang(opened.profile.languageMode)}>
      <Player file={file} index={index} profile={opened.profile} session={current.current!} dispatch={dispatch} go={go} />
    </I18nProvider>
  );
}

function Player({
  file, index, profile, session, dispatch, go,
}: {
  file: LessonFile;
  index: ContentIndex;
  profile: Profile;
  session: SessionState;
  dispatch: LessonContext['dispatch'];
  go(by: 1 | -1): void;
}) {
  const t = useT();
  const router = useRouter();
  const speech = useSpeech();
  const reducedMotion = useReducedMotion();
  const assets = useMemo(() => assetsOf(file.assets, index.ui_voice), [file, index]);
  const context = useMemo(() => speechContext(profile.voiceMode, index.ui_voice), [profile.voiceMode, index]);
  const step = session.progress.step;

  const ctx: LessonContext = {
    session, dispatch, speech, assets, reducedMotion,
    speechContext: context,
    topic: file.topic,
    ageGroup: file.topic.age_group,
    languageMode: profile.languageMode,
    voiceMode: profile.voiceMode,
    registry: lessonRegistry(),
    exit: () => router.push(`/topic/?key=${file.topic.key}`),
  };

  const parts = lessonParts(session);
  const part = lessonPartIndex(session);

  return (
    <PaperFrame age={ctx.ageGroup}>
      <header style={{ display: 'flex', alignItems: 'center', gap: 'var(--sk-space-s10)' }}>
        <IconButton icon="arrowBack" label={t('lesson.back')} onClick={ctx.exit} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <p className="sk-type-caption">{spoken(file.topic.title, ctx.languageMode, 'name').text}</p>
          <h1 className="sk-type-title-s">{spoken(file.lesson.title, ctx.languageMode, 'name').text}</h1>
        </div>
      </header>
      <ProgressSquares
        count={parts.length}
        current={part}
        labels={[...parts]}
        label={`${part + 1}/${parts.length}: ${parts[part]}`}
      />
      <div data-testid="lesson-step" data-step={stepName(step)} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* A new renderer for every step. */}
        <StepView key={stepName(step)} ctx={ctx} go={go} />
      </div>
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
  const at = session.content.steps.findIndex((s) => stepName(s) === step);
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
