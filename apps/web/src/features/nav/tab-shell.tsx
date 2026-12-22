'use client';

// The frame of the four tabs (Hành trình · Thẻ · Huy hiệu · Từ vựng): bottom bar on a phone, a
// centred strip on a portrait tablet, the paper sidebar from 1024 (web-layout-spec 1).
// SK-207 wraps its tabs in it: `<TabShell tab="cards">…</TabShell>`.
import Link from 'next/link';
import type { ReactNode } from 'react';
import { loadIndex, useContent } from '../../content/index.ts';
import { useT } from '../../i18n/react.tsx';
import { Art, type ArtName, cx, type IconName, PaperIcon } from '../../ui/index.ts';
import { totalsOf } from '../home/journey.ts';
import s from './nav.module.css';
import { useChild } from './use-browser.ts';

export type Tab = 'journey' | 'cards' | 'badges' | 'words';

const TABS: { id: Tab; href: string; icon: IconName; key: string }[] = [
  { id: 'journey', href: '/home/', icon: 'journey', key: 'tab.journey' },
  { id: 'cards', href: '/cards/', icon: 'cards', key: 'tab.cards' },
  { id: 'badges', href: '/badges/', icon: 'badge', key: 'tab.badges' },
  { id: 'words', href: '/words/', icon: 'book', key: 'tab.words' },
];

export const avatarArt = (avatar: string) => `Avatar${avatar.charAt(0).toUpperCase()}${avatar.slice(1)}` as ArtName;

export function TabShell({ tab, header = tab === 'journey', children }: { tab: Tab; header?: boolean; children: ReactNode }) {
  const t = useT();
  const child = useChild();
  const index = useContent('index', loadIndex);
  if (!child) return null;
  const { profile, history } = child;
  const rules = index.data?.rules[profile.age_group];
  const totals = totalsOf(history, rules ?? {}, Intl.DateTimeFormat().resolvedOptions().timeZone, Date.now());

  const greeting = (heading: boolean) => {
    const Title = heading ? 'h1' : 'p';
    return (
      <div className={s.greeting}>
        <span className={s.avatar} role="img" aria-label={t('home.avatar_a11y', [profile.name])}>
          <Art name={avatarArt(profile.avatar)} size={48} />
        </span>
        <div className={s.hello}>
          <Title className="sk-type-title">{t('home.greeting', [profile.name])}</Title>
          {/* The UK school year of a Vietnamese grade is one more (Grade.ukYear). */}
          <p className={cx('sk-type-caption', s.soft)}>{t('home.subtitle', [t(`world.${profile.age_group}`), profile.grade + 1])}</p>
        </div>
      </div>
    );
  };
  const chips = (
    <div className={s.chips}>
      <Link href="/badges/" className={s.chip} aria-label={t('home.streak_a11y', [totals.streakDays])} data-testid="streak">
        <span className={s.flame}>
          <PaperIcon name="flame" size={20} color="var(--sk-color-role-action-primary)" />
          <PaperIcon name="flameCore" size={20} color="var(--sk-color-role-state-current)" />
        </span>
        <span className="sk-type-button-s" aria-hidden="true">{totals.streakDays}</span>
      </Link>
      <Link href="/badges/" className={s.chip} aria-label={t('home.stars_a11y', [totals.stars])} data-testid="stars">
        <PaperIcon name="star" size={20} color="var(--sk-color-role-state-current)" />
        <span className="sk-type-button-s" aria-hidden="true">{totals.stars}</span>
      </Link>
    </div>
  );
  const settings = (row: boolean) => (
    <Link href="/settings/" className={row ? s.settingsRow : s.settingsDisc} aria-label={row ? undefined : t('settings.open')}>
      <PaperIcon name="gear" size={22} />
      {row && <span className="sk-type-body-strong">{t('settings.open')}</span>}
    </Link>
  );
  const tabs = (className: string) => (
    <nav className={className} aria-label={t('tab.navigation')}>
      {TABS.map((item) => (
        <Link key={item.id} href={item.href} className={s.tab} aria-current={item.id === tab ? 'page' : undefined}>
          <span className={s.tabIcon}><PaperIcon name={item.icon} size={22} /></span>
          <span className={s.tabName}>{t(item.key)}</span>
        </Link>
      ))}
    </nav>
  );

  return (
    <div className={s.wrap} data-age={profile.age_group}>
      <div className={s.shell}>
        <aside className={s.sidebar}>
          {greeting(header)}
          {chips}
          {tabs(s.rows!)}
          {settings(true)}
        </aside>
        <main className={s.column}>
          {header && (
            <header className={s.top}>
              {greeting(true)}
              {chips}
              {settings(false)}
            </header>
          )}
          {children}
        </main>
      </div>
      {tabs(s.strip!)}
    </div>
  );
}
