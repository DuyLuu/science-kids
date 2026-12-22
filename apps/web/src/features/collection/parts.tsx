'use client';

// What the three tabs share: the header with its count, the invitation of an empty tab, and the
// content they read (the index and the topic files).
import Link from 'next/link';
import { useEffect, useMemo, type ReactNode } from 'react';
import { assetsOf } from '../../content/assets.ts';
import { loadIndex, loadTopic, useContent, type ContentIndex, type TopicFile } from '../../content/index.ts';
import { ContentGate } from '../../content/gate.tsx';
import { useT } from '../../i18n/react.tsx';
import { useSpeech } from '../../services.tsx';
import type { ChildProfile, Settings } from '../../progress/types.ts';
import { cx, PaperCard, PaperTag } from '../../ui/index.ts';
import { journeyOf, snapshotOf, type Snapshot } from '../home/journey.ts';
import { useChild, type BrowserData } from '../nav/use-browser.ts';
import { keysToRead, topicsByGroup } from './logic.ts';
import s from './collection.module.css';

export type Child = BrowserData & { profile: ChildProfile };

export interface Read {
  child: Child;
  index: ContentIndex;
  snapshot: Snapshot;
  /** The topic files asked for, in the order asked. */
  files: TopicFile[];
}

/** The child, the index and the topics `keys` picks; loading and failure are the gate's. */
export function Reading({ keys, children }: { keys?: (index: ContentIndex, child: Child, snapshot: Snapshot) => string[]; children(read: Read): ReactNode }) {
  const child = useChild();
  const index = useContent('index', loadIndex);
  if (!child) return null;
  return (
    <ContentGate content={index}>
      {(data) => <Topics index={data} child={child} keys={keys}>{children}</Topics>}
    </ContentGate>
  );
}

function Topics({ index, child, keys, children }: { index: ContentIndex; child: Child; keys?: Parameters<typeof Reading>[0]['keys']; children(read: Read): ReactNode }) {
  const snapshot = useMemo(() => snapshotOf(child.history, child.open, Date.now()), [child.history, child.open]);
  const wanted = keys?.(index, child, snapshot) ?? [];
  const content = useContent(`topics/${wanted.join()}`, () => Promise.all(wanted.map(loadTopic)));
  return <ContentGate content={content}>{(files) => children({ child, index, snapshot, files })}</ContentGate>;
}

/** The own group first: the keys of Thẻ and Từ vựng. */
export const collectionKeys = (index: ContentIndex, child: Child, snapshot: Snapshot) =>
  keysToRead(index, child.profile.age_group, snapshot);

export const entriesOf = (index: ContentIndex) => index.groups.flatMap((g) => g.topics);

/** The player ready for a collection screen: the profile's language, the clips of `files`, silent on leaving. */
export function useCollectionSpeech(index: ContentIndex, child: Child, files: readonly TopicFile[]) {
  const speech = useSpeech();
  const { language_mode } = child.profile;
  const autoRead = (child.settings as Settings).auto_read;
  useEffect(() => speech.configure({ languageMode: language_mode, autoRead }), [speech, language_mode, autoRead]);
  useEffect(() => {
    for (const file of files) speech.addSources(assetsOf(file.assets, index.ui_voice).clips());
  }, [speech, files, index]);
  useEffect(() => () => speech.stop(), [speech]);
  return speech;
}

export function Header({ title, caption, count, unit, label, icon, testid }: {
  title: string;
  caption?: string;
  count: ReactNode;
  unit: string;
  label: string;
  icon: ReactNode;
  testid: string;
}) {
  return (
    <header className={s.header}>
      <div className={s.heading}>
        <h1 className="sk-type-title">{title}</h1>
        {caption && <p className={cx('sk-type-caption', s.soft)}>{caption}</p>}
      </div>
      <p className={s.count} data-testid={testid}>
        <span className="sk-visually-hidden">{label}</span>
        <span className={s.countShown} aria-hidden="true">
          {icon}
          <span className="sk-type-button-s">{count}</span>
          <span className="sk-type-caption">{unit}</span>
        </span>
      </p>
    </header>
  );
}

/** An empty tab: what fills it, and the way to the first lesson. */
export function Invite({ message, read }: { message: string; read: Read }) {
  const t = useT();
  const speech = useSpeech();
  const { own } = topicsByGroup(read.index, read.child.profile.age_group);
  const next = journeyOf(own, read.snapshot).next;
  return (
    <PaperCard className={s.invite} data-testid="collection-empty">
      <PaperTag variant="eyebrow">{t('collection.empty.tag')}</PaperTag>
      <p>{t(message)}</p>
      {next && (
        <Link href={`/lesson/?id=${next.lesson.id}`} className={cx('sk-type-button', s.primaryLink)} onClick={() => speech.unlock()}>
          {t('collection.empty.start')}
        </Link>
      )}
    </PaperCard>
  );
}
