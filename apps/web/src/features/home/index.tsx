'use client';

// `/home` (HomeScreen.swift): greeting and chips (the tab frame), "Học tiếp", the journey of an
// age group with three chips to look at the others. No lesson is locked.
import type { AgeGroup } from '@science-kids/lesson-engine';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ContentGate } from '../../content/gate.tsx';
import { contentUrl, loadIndex, useContent, type ContentIndex } from '../../content/index.ts';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { useProgressStore, useSpeech } from '../../services.tsx';
import {
  Art, ContentPicture, cx, PaperButton, PaperCard, PaperFrame, PaperIcon, PaperTag, ProgressSquares, Seal,
} from '../../ui/index.ts';
import { onRadioKeys, radioTab } from '../nav/radio.ts';
import { TabShell } from '../nav/tab-shell.tsx';
import { useChild, useMediaQuery, type BrowserData } from '../nav/use-browser.ts';
import type { ChildProfile } from '../../progress/types.ts';
import { journeyOf, snapshotOf, type Journey } from './journey.ts';
import { JourneyMap, topicArt } from './journey-map.tsx';
import s from './home.module.css';

const GROUPS: AgeGroup[] = ['explorer', 'discoverer', 'scientist'];

export function Home() {
  const child = useChild();
  const index = useContent('index', loadIndex);
  // The shell redirects when there is no profile.
  if (!child) return <TabShell tab="journey">{null}</TabShell>;
  return (
    <TabShell tab="journey">
      {!child.persistent && <StorageNotice />}
      {index.status === 'ready' ? (
        <JourneyPage child={child} index={index.data} />
      ) : (
        <PaperFrame>
          <ContentGate content={index}>{() => null}</ContentGate>
        </PaperFrame>
      )}
    </TabShell>
  );
}

function StorageNotice() {
  const t = useT();
  return (
    <PaperCard className={s.notice} role="status">
      <p className="sk-type-caption">{t('web.storage.blocked')}</p>
    </PaperCard>
  );
}

function JourneyPage({ child, index }: { child: BrowserData & { profile: ChildProfile }; index: ContentIndex }) {
  const t = useT();
  const store = useProgressStore();
  const landscape = useMediaQuery('(min-width: 1024px)');
  const { profile } = child;
  const group = child.settings.browse_age_group ?? profile.age_group;
  const topics = index.groups.find((g) => g.age_group === group)?.topics ?? [];
  const journey = journeyOf(topics, snapshotOf(child.history, child.open, Date.now()));
  const columns = landscape && journey.segments.length > 1
    ? [journey.segments.slice(0, Math.ceil(journey.segments.length / 2)), journey.segments.slice(Math.ceil(journey.segments.length / 2))]
    : [journey.segments];
  const count = t('home.journey.count', [journey.stops.length]);

  return (
    <>
      <ContinueSlot journey={journey} profile={profile} />
      <div className={s.heading}>
        <h2 className="sk-type-title">
          {group === profile.age_group
            ? t('home.journey.title', [profile.grade + 1])
            : t('home.journey.title_group', [t(`world.${group}`)])}
        </h2>
        <p className={cx('sk-type-caption', s.soft)}>
          {journey.startedCount ? `${count} · ${t('home.journey.count_started', [journey.startedCount])}` : count}
        </p>
        <div className={s.groups} role="radiogroup" aria-label={t('home.groups_a11y')} onKeyDown={onRadioKeys}>
          {GROUPS.map((g, i) => (
            <button
              key={g}
              type="button"
              role="radio"
              aria-checked={g === group}
              tabIndex={radioTab(g === group, true, i)}
              className={cx('sk-type-label', s.group)}
              onClick={() => void store.saveSettings({ browse_age_group: g }).catch(() => {})}
            >
              {t(`world.${g}`)}
            </button>
          ))}
        </div>
      </div>
      {journey.stops.length === 0 && <p>{t('home.empty')}</p>}
      <div className={s.maps} key={group}>
        {columns.map((segments) => (
          <JourneyMap key={segments[0]?.number ?? 0} journey={journey} segments={segments} mode={profile.language_mode} avatar={profile.avatar} />
        ))}
      </div>
      <Link href="/credits/" className={cx('sk-type-caption', s.credits)}>
        <PaperIcon name="book" size={20} />
        {t('credits.entry')}
      </Link>
      <div className={s.hills} aria-hidden="true">
        <svg viewBox="0 0 980 120" preserveAspectRatio="none">
          <path className={s.hillFar} d="M0 62C90 24 190 14 290 34S470 66 590 44 820 8 980 40V120H0Z" />
          <path className={s.hillNear} d="M0 90C150 62 300 70 450 88S760 104 980 70V120H0Z" />
        </svg>
      </div>
    </>
  );
}

/** "Học tiếp", or the "all done" card. */
function ContinueSlot({ journey, profile }: { journey: Journey; profile: ChildProfile }) {
  const t = useT();
  const router = useRouter();
  const speech = useSpeech();
  if (!journey.next) {
    if (journey.stops.length === 0) return null;
    return (
      <PaperCard className={s.allDone}>
        <div>
          <PaperTag variant="eyebrow">{t('home.all_done.tag')}</PaperTag>
          <p>{t('home.all_done.body')}</p>
        </div>
        <Seal tone="correct" icon="check" label={t('home.all_done.tag')} />
      </PaperCard>
    );
  }
  const { stop, lesson } = journey.next;
  const mode = profile.language_mode;
  const topic = spoken(stop.topic.title, mode, 'name');
  const name = spoken(lesson.title, mode, 'name');
  const start = () => {
    // Inside the click: the lesson may then read by itself.
    speech.unlock();
    router.push(`/lesson/?id=${lesson.id}`);
  };
  return (
    <section className={cx(s.continue, 'sk-motion-lay')} aria-label={t('home.continue')} data-testid="continue">
      <div className={s.cover} aria-hidden="true">
        {lesson.cover ? (
          <ContentPicture src={contentUrl(lesson.cover)} alt={null} box="fill" size={150} eager />
        ) : (
          <Art name={topicArt(stop.topic.key)} size={96} />
        )}
      </div>
      <span className={s.plate} aria-hidden="true">
        <Art name={topicArt(stop.topic.key)} size={60} />
      </span>
      <div className={s.words}>
        <PaperTag variant="eyebrow">{t('home.continue')}</PaperTag>
        <h2 className="sk-type-title-l" lang={topic.lang}>{topic.text}</h2>
        <p className={cx('sk-type-body-strong', s.soft)}>{t('home.continue.lesson', [lesson.number, stop.total, name.text])}</p>
        <div className={s.squares}>
          <ProgressSquares small states={stop.squares} label={t('progress.lessons_a11y', [stop.doneCount, stop.total])} />
        </div>
        <p className={cx('sk-type-caption', s.soft)}>{t('home.continue.progress', [stop.doneCount, stop.total, lesson.minutes])}</p>
      </div>
      <button type="button" className={cx(s.play, 'sk-motion-nudge')} aria-label={t('home.continue.start', [lesson.number])} onClick={start}>
        <PaperIcon name="play" size={28} />
      </button>
      <div className={s.go}>
        <PaperButton icon="arrowForward" onClick={start} aria-label={`${t('home.continue')}: ${t('home.continue.start', [lesson.number])}`}>
          {t('home.continue')}
        </PaperButton>
      </div>
    </section>
  );
}
