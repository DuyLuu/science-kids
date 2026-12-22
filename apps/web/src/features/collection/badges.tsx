'use client';

// Tab Huy hiệu (`BadgesTab.swift`, `StreakWeek.swift`): the stars and the streak of the Home
// chips, this week's seven days, and a badge per strand with a ring piece per topic.
import { useState } from 'react';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { Art, cx, PaperCard, PaperIcon } from '../../ui/index.ts';
import { totalsOf } from '../home/journey.ts';
import { topicArt } from '../home/journey-map.tsx';
import { type Badge, type Day, strandBadges, streakWeek, topicsByGroup } from './logic.ts';
import { Header, Invite, Reading, type Read } from './parts.tsx';
import s from './collection.module.css';

export const Badges = () => <Reading>{(read) => <BadgeBoard read={read} />}</Reading>;

/** `TopicIcon.strandIcons`: the topic whose picture stands for a strand. */
const STRAND_ART: Record<string, string> = {
  plants_animals: 'identifying-plants-and-their-basic-parts',
  living_environment: 'living-things-and-the-environment',
  humans_health: 'human-body-parts',
  materials: 'introduction-to-states-of-matter-and-changing-states',
  energy_forces: 'introduction-to-light-and-shadows',
  earth_sky: 'earth-sun-and-moon',
};

function BadgeBoard({ read }: { read: Read }) {
  const t = useT();
  const { index, child, snapshot } = read;
  const { profile, history } = child;
  const rules = index.rules[profile.age_group];
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const now = Date.now();
  const totals = totalsOf(history, rules, timeZone, now);
  const badges = strandBadges(index.strands, topicsByGroup(index, profile.age_group).own, snapshot);
  const [selected, setSelected] = useState<string>();
  const chosen = badges.find((b) => b.strand === selected) ?? badges.find((b) => b.state !== 'notStarted') ?? badges[0];
  return (
    <>
      <Header
        title={t('badges.title')} testid="badges-stars"
        count={totals.stars} unit={t('badges.stars_unit')} label={t('badges.stars_a11y', [totals.stars])}
        icon={<PaperIcon name="star" size={20} color="var(--sk-color-role-state-current)" />}
      />
      {![...snapshot.bestStars.values()].some((n) => n >= 1) && <Invite message="badges.empty" read={read} />}
      <Streak days={totals.streakDays} week={streakWeek(history, rules, timeZone, now)} rest={rules.rest_days_per_week ?? 0} />
      <div className={s.questions}>
        <h2 className="sk-type-title">{t('badges.questions')}</h2>
        <p className={cx('sk-type-caption', s.soft)}>{t('badges.questions.hint')}</p>
      </div>
      <ul className={s.badges}>
        {badges.map((badge) => (
          <li key={badge.strand}>
            <BadgeButton badge={badge} selected={badge === chosen} onSelect={() => setSelected(badge.strand)} />
          </li>
        ))}
      </ul>
      {chosen && <Caption badge={chosen} mode={profile.language_mode} />}
    </>
  );
}

function Streak({ days, week, rest }: { days: number; week: Day[]; rest: number }) {
  const t = useT();
  const said = week
    .map((day) => {
      const name = t(`badges.week.day_long.${day.weekday}`);
      const state = day.state === 'upcoming' ? (day.today ? 'not_yet' : 'upcoming') : day.state;
      const line = t(`badges.week.${state}_a11y`, [name]);
      return day.today ? t('badges.week.today_a11y', [line]) : line;
    })
    .join('; ');
  return (
    <PaperCard className={s.streak}>
      <div className={s.streakHead}>
        <span className={s.flame} aria-hidden="true">
          <PaperIcon name="flame" size={24} color="var(--sk-color-role-action-primary)" />
          <PaperIcon name="flameCore" size={24} color="var(--sk-color-role-state-current)" />
        </span>
        <h2 className="sk-type-title" data-testid="badges-streak" data-days={days}>{days > 0 ? t('badges.streak', [days]) : t('badges.streak_none')}</h2>
        <span className={cx('sk-type-caption', s.soft)}>{t('badges.week')}</span>
      </div>
      <p className="sk-visually-hidden">{t('badges.week_a11y', [said])}</p>
      <ol className={s.week} aria-hidden="true">
        {week.map((day) => (
          <li key={day.date} data-testid="day" data-date={day.date} data-state={day.state} data-today={day.today || undefined}>
            <span className={s.square}>
              {day.state === 'studied' && <PaperIcon name="tick" size={20} />}
              {day.state === 'rest' && !day.today && <PaperIcon name="leaf" size={20} />}
              {day.state === 'missed' && <span className={s.dash} />}
            </span>
            <span className={cx('sk-type-caption-s', !day.today && s.soft)}>{t(`badges.week.day.${day.weekday}`)}</span>
            {day.today ? <span className={cx('sk-type-caption-s', s.note)}>{t('badges.week.today')}</span>
              : day.state === 'rest' && <span className={cx('sk-type-caption-s', s.note, s.restNote)}>{t('badges.week.rest')}</span>}
          </li>
        ))}
      </ol>
      {rest > 0 && <p className={cx('sk-type-caption', s.soft)}>{t('badges.week.rest_rule', [rest])}</p>}
    </PaperCard>
  );
}

const status = (badge: Badge, spokenForm: boolean): [string, number[]] => {
  const suffix = spokenForm ? '_a11y' : '';
  if (badge.state === 'notStarted') return ['badges.badge.not_started', []];
  if (badge.state === 'done') return [`badges.badge.done${suffix}`, [badge.stops.length]];
  return [`badges.badge.started${suffix}`, [badge.done, badge.stops.length]];
};

/** One filled piece of the ring per topic, from the top, clockwise (`RingPiece`). */
function ringPiece(index: number, count: number): string {
  const outer = 34;
  const inner = 27;
  const sweep = (2 * Math.PI) / count;
  const gap = count > 1 ? (6 * Math.PI) / 180 : 0.001;
  const start = -Math.PI / 2 + sweep * index + gap / 2;
  const end = start + sweep - gap;
  const at = (r: number, a: number) => `${(34 + r * Math.cos(a)).toFixed(2)} ${(34 + r * Math.sin(a)).toFixed(2)}`;
  const large = end - start > Math.PI ? 1 : 0;
  return `M${at(outer, start)} A${outer} ${outer} 0 ${large} 1 ${at(outer, end)} L${at(inner, end)} A${inner} ${inner} 0 ${large} 0 ${at(inner, start)} Z`;
}

function BadgeButton({ badge, selected, onSelect }: { badge: Badge; selected: boolean; onSelect(): void }) {
  const t = useT();
  const question = t(`strand.${badge.strand}.question`);
  return (
    <button
      type="button" className={s.badge} aria-pressed={selected} data-testid="badge" data-strand={badge.strand} data-state={badge.state}
      onClick={onSelect}
    >
      <span className={s.disc} aria-hidden="true">
        {badge.state !== 'notStarted' && (
          <svg viewBox="0 0 68 68" className={s.ring}>
            {badge.stops.map((stop, i) => (
              <path
                key={stop.topic.key} d={ringPiece(i, badge.stops.length)} data-done={i < badge.done || undefined}
                fill={`var(--sk-color-role-${i < badge.done ? 'state-current' : 'surface-inactive'})`}
              />
            ))}
          </svg>
        )}
        <span className={s.centre}>
          <Art name={topicArt(STRAND_ART[badge.strand] ?? badge.strand)} size={30} />
        </span>
        {badge.state !== 'notStarted' && (
          <span className={cx('sk-type-caption-s', s.slip)} data-done={badge.state === 'done' || undefined}>
            {badge.done}/{badge.stops.length}
          </span>
        )}
      </span>
      <span className="sk-type-caption">{question}</span>
      <span className="sk-visually-hidden">{t(...status(badge, true))}</span>
    </button>
  );
}

function Caption({ badge, mode }: { badge: Badge; mode: Read['child']['profile']['language_mode'] }) {
  const t = useT();
  return (
    <div className={s.caption} data-testid="badge-caption" aria-live="polite">
      <div className={s.captionHead}>
        <h3 className="sk-type-item-title">{t(`strand.${badge.strand}.question`)}</h3>
        <p className={cx('sk-type-caption', s.status)} data-state={badge.state}>{t(...status(badge, false))}</p>
      </div>
      <p className={cx('sk-type-caption-s', s.soft)}>{t(`strand.${badge.strand}.name`)}</p>
      <ul className={s.topics}>
        {badge.stops.map((stop) => {
          const title = spoken(stop.topic.title, mode, 'name');
          return (
            <li key={stop.topic.key} className="sk-type-caption" data-done={stop.state === 'done' || undefined} lang={title.lang}>
              {title.text}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
