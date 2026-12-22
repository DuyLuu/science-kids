'use client';

// `JourneyMap.swift`: the road through every topic of a group, a post per stage, the finish flag.
// The DOM order is the journey's order; the places come from map-geometry.ts and the measured rows.
import Link from 'next/link';
import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import type { LanguageMode } from '@science-kids/lesson-engine';
import artFiles from '../../ui/art-files.json' with { type: 'json' };
import { Art, type ArtName, cx, PaperIcon, Seal } from '../../ui/index.ts';
import { avatarArt } from '../nav/tab-shell.tsx';
import type { Journey, Segment, Stop } from './journey.ts';
import { discSize, FLAG, layoutMap, MAX_WIDTH, POST, ringPaths, roadPath, type MapItem, type Placement } from './map-geometry.ts';
import s from './home.module.css';

export const topicArt = (key: string): ArtName => {
  const name = `Topic-${key}`;
  return (name in artFiles ? name : 'ArtTopicBowl') as ArtName;
};

type Entry =
  | { kind: 'milestone'; segment: Segment }
  | { kind: 'stop'; stop: Stop }
  | { kind: 'flag' };

export function JourneyMap({
  journey, segments, mode, avatar,
}: {
  journey: Journey;
  /** The stages drawn: all of them, or one column of the wide map. */
  segments: Segment[];
  mode: LanguageMode;
  avatar: string;
}) {
  const last = segments.at(-1)?.number === journey.segments.at(-1)?.number;
  const entries: Entry[] = [
    ...segments.flatMap((segment): Entry[] => [
      { kind: 'milestone', segment },
      ...segment.stops.map((stop): Entry => ({ kind: 'stop', stop })),
    ]),
    ...(last ? [{ kind: 'flag' } as const] : []),
  ];
  const items: MapItem[] = entries.map((e) => (e.kind === 'stop' ? { kind: 'stop', current: e.stop.isCurrent } : { kind: e.kind }));

  const box = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLElement | null)[]>([]);
  const [width, setWidth] = useState(0);
  const [heights, setHeights] = useState<number[]>([]);

  useLayoutEffect(() => {
    const element = box.current!;
    const measure = () => {
      setWidth(Math.min(element.clientWidth, MAX_WIDTH));
      const next = rows.current.slice(0, items.length).map((row) => row?.offsetHeight ?? 0);
      setHeights((old) => (old.length === next.length && old.every((h, i) => h === next[i]) ? old : next));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    rows.current.forEach((row) => row && observer.observe(row));
    return () => observer.disconnect();
  }, [items.length, width]);

  const map = layoutMap(items, width, heights, segments[0]?.start ?? 0);
  const at = (i: number): CSSProperties => {
    const p = map.placements[i]!;
    return { left: p.left, top: p.top, width: p.width };
  };

  return (
    <div ref={box} className={s.mapBox}>
      <div className={s.map} style={{ width: width || '100%', height: map.height, visibility: width ? undefined : 'hidden' }}>
        {width > 0 && <Road items={items} placements={map.placements} width={width} height={map.height} />}
        {entries.map((entry, i) => {
          const ref = (element: HTMLElement | null) => void (rows.current[i] = element);
          if (entry.kind === 'milestone') {
            return <Milestone key={`m${entry.segment.number}`} ref={ref} style={at(i)} segment={entry.segment} />;
          }
          if (entry.kind === 'flag') {
            return <Finish key="flag" ref={ref} style={at(i)} topics={journey.stops.length} done={journey.doneTopicCount} />;
          }
          return (
            <StopRow
              key={entry.stop.topic.key}
              ref={ref}
              style={at(i)}
              stop={entry.stop}
              discOnLeft={map.placements[i]!.discOnLeft}
              mode={mode}
              avatar={avatar}
            />
          );
        })}
      </div>
    </div>
  );
}

type RowProps = { ref: (element: HTMLElement | null) => void; style: CSSProperties };

function Milestone({ ref, style, segment }: RowProps & { segment: Segment }) {
  const t = useT();
  return (
    <div ref={ref} style={style} className={s.mark}>
      <svg width={POST.width} height={POST.height} viewBox="0 0 34 46" aria-hidden="true" className={s.markArt}>
        <ellipse cx="17" cy="43" rx="15" ry="3.4" fill="var(--sk-color-palette-giay-lom-deep)" />
        <path d="M3 16A14 14 0 0 1 31 16V41C31 42.2 30.2 43 29 43H5C3.8 43 3 42.2 3 41Z" fill="var(--sk-color-role-surface-paper)" />
        <path d="M3 16A14 14 0 0 1 31 16V18H3Z" fill="var(--sk-color-role-action-primary)" />
        <text x="17" y="35.5" textAnchor="middle" className={s.postNumber}>{segment.number}</text>
      </svg>
      <h3 className={s.markText}>
        <span className="sk-visually-hidden">{t('home.journey.segment_a11y', [segment.number, segment.doneCount, segment.stops.length])}</span>
        <span className="sk-type-number" aria-hidden="true">{t('home.journey.segment', [segment.number])}</span>
        <span className={cx('sk-type-caption-s', s.soft)} aria-hidden="true">{t('home.journey.segment_done', [segment.doneCount, segment.stops.length])}</span>
      </h3>
    </div>
  );
}

function Finish({ ref, style, topics, done }: RowProps & { topics: number; done: number }) {
  const t = useT();
  return (
    <div ref={ref} style={style} className={cx(s.mark, s.flagRow)}>
      <svg width={FLAG.width} height={FLAG.height} viewBox="0 0 44 56" aria-hidden="true" className={s.markArt}>
        <ellipse cx="10" cy="53" rx="12" ry="3.2" fill="var(--sk-color-palette-giay-lom-deep)" />
        <rect x="8" y="4" width="4" height="50" rx="2" fill="var(--sk-color-palette-nau-dat)" />
        <path d="M12 6H42L34 16L42 26H12Z" fill="var(--sk-color-role-action-primary)" />
        <circle cx="10" cy="4" r="3.6" fill="var(--sk-color-role-state-current)" />
      </svg>
      <p className={s.markText}>
        <span className="sk-type-number">{t('home.journey.finish')}</span>
        <span className={cx('sk-type-caption-s', s.soft)}>{`${t('home.journey.count', [topics])} · ${t('home.journey.finish_done', [done])}`}</span>
      </p>
    </div>
  );
}

const sentence = (title: string) => (/[.?!…]$/.test(title) ? `${title} ` : `${title}. `);

function StopRow({
  ref, style, stop, discOnLeft, mode, avatar,
}: RowProps & { stop: Stop; discOnLeft: boolean; mode: LanguageMode; avatar: string }) {
  const t = useT();
  const { topic, doneCount: done, total } = stop;
  const title = spoken(topic.title, mode, 'name');
  const started = stop.state !== 'notStarted';
  const counts = [done, total] as const;
  const state = stop.state === 'done'
    ? `${t('home.journey.done_a11y', counts)}, ${t('home.journey.stars_a11y', [stop.stars])}`
    : stop.isCurrent || started
      ? t('home.journey.learning_a11y', counts)
      : topic.level
        ? t('home.journey.level_a11y', [topic.level, ...counts])
        : t('home.journey.new_a11y', counts);
  const disc = discSize(stop.isCurrent);
  const ring = stop.isCurrent || stop.state === 'inProgress';
  const art = stop.isCurrent ? 48 : ring ? 40 : 44;
  const thickness = stop.isCurrent ? 7 : 6;

  return (
    <Link
      ref={ref}
      href={`/topic/?key=${topic.key}`}
      style={style}
      className={cx(s.stop, !discOnLeft && s.stopRight)}
      aria-label={sentence(title.text) + state}
      data-topic={topic.key}
    >
      <span
        className={cx(s.disc, stop.isCurrent ? s.discCurrent : stop.state === 'done' && s.discDone)}
        style={{ width: disc, height: disc }}
        aria-hidden="true"
      >
        {ring && (
          <svg width={disc} height={disc} className={s.ring}>
            {ringPaths(stop.squares.length, disc, thickness).map((d, i) => (
              <path key={d} d={d} className={s[`ring-${stop.squares[i]}`]} />
            ))}
          </svg>
        )}
        <Art name={topicArt(topic.key)} size={art} />
        {stop.state === 'done' && (
          <span className={s.seal}><Seal tone="correct" size="medium" icon="check" /></span>
        )}
        {stop.isCurrent && (
          <span className={cx(s.here, !discOnLeft && s.hereRight, 'sk-motion-pop')}>
            <Art name={avatarArt(avatar)} size={34} />
          </span>
        )}
      </span>
      <span className={s.stopText} aria-hidden="true">
        <span className="sk-type-item-title" lang={title.lang}>{title.text}</span>
        {stop.state === 'done' ? (
          <span className={cx('sk-type-caption-s', s.stopDone)}>
            <span className={s.stars}>
              {[0, 1, 2].map((i) => (
                <PaperIcon key={i} name="star" size={13} color={i < stop.stars ? 'var(--sk-color-role-state-current)' : 'var(--sk-color-palette-giay-lom-deep)'} />
              ))}
            </span>
            {t('home.journey.done', counts)}
          </span>
        ) : (
          <span className={cx('sk-type-caption-s', stop.isCurrent ? s.accent : s.soft)}>
            {stop.isCurrent || started
              ? t('home.journey.learning', counts)
              : topic.level
                ? t('home.journey.level', [topic.level, ...counts])
                : t('home.journey.new', counts)}
          </span>
        )}
      </span>
    </Link>
  );
}

/** The paper road and the small scenery beside it. */
function Road({ items, placements, width, height }: { items: MapItem[]; placements: Placement[]; width: number; height: number }) {
  return (
    <svg className={s.road} width={width} height={height} aria-hidden="true">
      {placements.map((p, i) => {
        // Under every stop that has another stop after it (not before a post or the flag).
        if (items[i]?.kind !== 'stop' || items[i + 1]?.kind !== 'stop') return null;
        const stop = items.slice(0, i).filter((x) => x.kind === 'stop').length;
        return <Scenery key={i} kind={stop % 4} x={p.discOnLeft ? 44 : width - 44} y={p.y + 74} />;
      })}
      <path d={roadPath(placements)} className={s.band} />
    </svg>
  );
}

function Scenery({ kind, x, y }: { kind: number; x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className={s.scenery}>
      {kind === 0 && (
        <>
          <path d="M-34 9C-26-8-12-10-2 9Z" fill="var(--sk-color-role-surface-inactive)" />
          <path d="M-14 9C-4-14 18-14 30 9Z" fill="var(--sk-color-role-surface-sunken)" />
        </>
      )}
      {kind === 1 && (
        <>
          <ellipse cx="0" cy="3" rx="26" ry="8" className={s.pond} />
          <path d="M12-1C12-12 22-14 24-4Z" fill="var(--sk-color-palette-giay-lom-deep)" />
        </>
      )}
      {kind === 2 && (
        <>
          <circle cx="-12" cy="0" r="8" fill="var(--sk-color-palette-giay-lom-deep)" />
          <circle cx="12" cy="1" r="7" fill="var(--sk-color-palette-giay-lom-deep)" />
          <circle cx="0" cy="-5" r="10" fill="var(--sk-color-role-surface-inactive)" />
          <rect x="-1.5" y="2" width="3" height="9" fill="var(--sk-color-palette-giay-lom-deep)" />
        </>
      )}
      {kind === 3 && (
        <g transform="skewX(-14)">
          {[-30, -14, 2, 18].map((left, i) => (
            <rect key={left} x={left} y="-6" width="12" height="14" rx="2" fill={i % 2 ? 'var(--sk-color-role-surface-sunken)' : 'var(--sk-color-role-surface-inactive)'} />
          ))}
        </g>
      )}
    </g>
  );
}
