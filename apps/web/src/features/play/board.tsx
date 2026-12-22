'use client';

// The "put a card in a place" board, for Chơi and the question (`ArrangeBoardView.swift`).
// Explorer (`oneAtATime`): a tap on a card is the answer for the lit place. The others: lift a
// card, then a place (tap, drag, or arrows and Enter); a card in a place is tapped out.
import type { ArrangeBoard, Spoken } from '@science-kids/content-schema';
import { utterance, type ArrangeAction, type ArrangeState } from '@science-kids/lesson-engine';
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeys, type MouseEvent, type ReactNode } from 'react';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { ContentPicture, cx, Seal } from '../../ui/index.ts';
import type { LessonContext } from '../lesson/registry.ts';
import { fly, useDrag } from './drag.ts';
import { after, byKeyboard, useLaterFocus } from './focus.ts';
import { useGuard } from './guard.ts';
import { arrowPath, arrowShape, boardGeometry, questionBoardHeight, type Geometry } from './geometry.ts';
import { KeyHints, useMedia, type KeyLine } from './parts.tsx';
import s from './play.module.css';

export type BoardFields = Pick<ArrangeBoard, 'layout' | 'slots' | 'cards' | 'fixed' | 'axis' | 'arrows' | 'background_image'>;
type Card = BoardFields['cards'][number];
type Slot = BoardFields['slots'][number];

const REFUSED_MS = 900;

export function ArrangeGame({
  ctx, fields, bank, state, oneAtATime, litSlot, editable, title, move, place, words, foot,
}: {
  ctx: LessonContext;
  fields: BoardFields;
  /** The cards to place, in the order shown. */
  bank: readonly Card[];
  state: ArrangeState;
  oneAtATime: boolean;
  litSlot: string | null;
  editable: boolean;
  /** The board's name for a screen reader. */
  title: Spoken;
  /** Plays the move; returns the board after it, `null` when nothing changed. */
  move(action: ArrangeAction): ArrangeState | null;
  /** `play`: the whole step, its own columns on a laptop; `question`: inside the quiz's column. */
  place: 'play' | 'question';
  words?: ReactNode;
  /** The check button or the arrow. */
  foot?: ReactNode;
}) {
  const { languageMode, assets, reducedMotion, speech } = ctx;
  const t = useT();
  const [selected, setSelected] = useState<string | null>(null);
  const [refused, setRefused] = useState<string | null>(null);
  const [hops, setHops] = useState<Record<string, number>>({});
  const [said, setSaid] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const focusLater = useLaterFocus(root);
  const guard = useGuard();

  const cardOf = (key: string | undefined) => (key === undefined ? undefined : fields.cards.find((c) => c.key === key));
  const nameOf = (label: Spoken) => spoken(label, languageMode).text;
  const fixed = new Set(fields.fixed ?? []);
  const locked = new Set(state.locked);
  const inPlace = new Set(Object.values(state.placed));
  const open = fields.slots.filter((slot) => !fixed.has(slot.key) && !locked.has(slot.key));
  const lifted = editable && selected && !inPlace.has(selected) ? selected : null;
  const reveal = state.message === 'revealed';

  const apply = (action: ArrangeAction, from?: HTMLElement | null) => {
    const next = move(action);
    if (!next) return null;
    // What came of the move, in place of "lifted". A wrong card and a check speak in the bubble.
    if ('take' in action) setSaid(t('web.play.a11y.cancelled'));
    else if ('card' in action) {
      const landed = Object.values(next.placed).includes(action.card) && !next.message.startsWith('wrong.');
      const card = cardOf(action.card);
      setSaid(landed && card ? t(oneAtATime ? 'lesson.arrange.a11y.locked' : 'lesson.arrange.a11y.filled', [nameOf(card.label)]) : '');
    } else setSaid('');
    if (next.message.startsWith('wrong.')) {
      const key = next.message.slice('wrong.'.length);
      setRefused(key);
      setHops((all) => ({ ...all, [key]: (all[key] ?? 0) + 1 }));
    } else if (from && 'card' in action) {
      const at = Object.keys(next.placed).find((slot) => next.placed[slot] === action.card);
      if (at) fly(from, root.current?.querySelector(`[data-slot="${at}"]`) ?? null, reducedMotion);
    }
    return next;
  };

  const drag = useDrag({
    enabled: editable,
    reducedMotion,
    onLift: (key) => {
      setSelected(null);
      const card = cardOf(key);
      if (card) setSaid(`${nameOf(card.label)}, ${t('lesson.arrange.a11y.lifted')}`);
    },
    onDrop: (key, target) => {
      const takes = target !== null && (oneAtATime ? target === litSlot : open.some((slot) => slot.key === target));
      if (!takes) {
        setSaid(t('web.play.a11y.cancelled'));
        return false;
      }
      const next = apply(oneAtATime ? { card: key } : { card: key, to: target });
      return !!next && Object.values(next.placed).includes(key);
    },
  });

  useEffect(() => {
    if (!refused) return;
    const timer = setTimeout(() => setRefused(null), REFUSED_MS);
    return () => clearTimeout(timer);
  }, [refused, hops]);

  const cancel = () => {
    if (!lifted) return;
    setSelected(null);
    setSaid(t('web.play.a11y.cancelled'));
    focusLater(true, `[data-card="${lifted}"]`);
  };

  /** While a card is lifted: arrows go from place to place, Escape puts it back. */
  const keys = (event: ReactKeys) => {
    if (!lifted) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      return cancel();
    }
    const step = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const places = open.map((slot) => root.current!.querySelector<HTMLElement>(`[data-slot="${slot.key}"]`)!);
    const at = places.indexOf(event.target as HTMLElement);
    places[at < 0 ? 0 : (at + step + places.length) % places.length]?.focus();
  };

  const tapCard = (card: Card, event: MouseEvent<HTMLButtonElement>) => {
    // A second tap right after the first is not another answer, nor a card put down again.
    if (!editable || guard.held(card.key)) return;
    guard.hold(card.key);
    const rest = after(bank.map((c) => c.key), card.key).filter((k) => !inPlace.has(k));
    if (oneAtATime) {
      focusLater(byKeyboard(event), ...rest.map((k) => `[data-card="${k}"]`), `[data-card="${card.key}"]`, '[data-testid="lesson-next"]');
      apply({ card: card.key }, event.currentTarget);
      return;
    }
    if (selected === card.key) return setSelected(null);
    setSelected(card.key);
    setSaid(`${nameOf(card.label)}, ${t('lesson.arrange.a11y.lifted')}`);
    speech.play(utterance(`play.arrange.name.${card.key}`, [card.label], ctx.speechContext.voice));
    if (byKeyboard(event)) {
      const first = open.find((slot) => state.placed[slot.key] === undefined) ?? open[0];
      if (first) focusLater(true, `[data-slot="${first.key}"]`);
    }
  };

  const tapSlot = (slot: Slot, event: MouseEvent<HTMLButtonElement>) => {
    // A double tap on a place must not put the card there and take it out again.
    if (!editable || oneAtATime || guard.held(`slot.${slot.key}`)) return;
    guard.hold(`slot.${slot.key}`);
    const there = state.placed[slot.key];
    if (lifted) {
      const card = lifted;
      setSelected(null);
      const next = apply({ card, to: slot.key }, root.current?.querySelector<HTMLElement>(`[data-card="${card}"]`));
      if (next) {
        const rest = after(bank.map((c) => c.key), card).filter((k) => !Object.values(next.placed).includes(k));
        focusLater(byKeyboard(event), ...rest.map((k) => `[data-card="${k}"]`), '[data-testid="arrange-check"]');
      }
    } else if (there !== undefined && !locked.has(slot.key)) {
      apply({ take: slot.key });
      focusLater(byKeyboard(event), `[data-card="${there}"]`);
    }
  };

  // The board's size: the width of its column; on a laptop the height left for it too.
  const laptop = useMedia('(min-width: 1024px) and (min-height: 640px)');
  const phone = useMedia('(max-width: 743px)');
  const laptopWide = useMedia('(min-width: 1024px)');
  const fitted = place === 'play' && laptop;
  const area = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState<{ width: number; height: number; page: number }>();
  useLayoutEffect(() => {
    const el = area.current!;
    const measure = () => {
      const next = { width: el.clientWidth - 16, height: el.clientHeight - 16, page: window.innerHeight };
      setRoom((was) => (was && was.width === next.width && was.height === next.height && was.page === next.page ? was : next));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const geometry = room && room.width > 0
    ? boardGeometry({
        layout: fields.layout,
        count: fields.slots.length,
        width: Math.min(room.width, 900),
        // In the question the board shares a column with the bank under it.
        maxHeight: fitted ? room.height
          : room.width < 520 ? undefined
          : place === 'question' ? questionBoardHeight(room.page)
          : Math.max(260, room.page * 0.5),
        explorer: oneAtATime,
        named: !!fields.arrows?.length,
        ticks: !!fields.axis?.ticks?.length,
      })
    : undefined;

  const picture = (card: Card) => (
    <span className={s.facePicture}>
      <ContentPicture src={assets.image(card.image?.asset)?.url} alt={card.image?.alt ?? null} box="fill" size={80} className={s.fillPicture} eager />
    </span>
  );
  const face = (card: Card) => (
    <>
      {picture(card)}
      {!oneAtATime && <span className={s.faceName} data-fit aria-hidden="true">{nameOf(card.label)}</span>}
    </>
  );

  const slotView = (slot: Slot, index: number) => {
    const rect = geometry!.slots[index]!;
    const at: CSSProperties = { left: rect.x, top: rect.y, width: rect.w, height: rect.h };
    const card = cardOf(state.placed[slot.key]);
    const testid = `slot-${slot.key}`;
    const small = rect.w < 100 ? true : undefined;
    const shape = cx(s.slot, geometry!.landscape && s.landscape);
    if (fixed.has(slot.key) && card) {
      return (
        <div key={slot.key} className={cx(shape, s.filled)} style={at} role="img" aria-label={t('lesson.arrange.a11y.fixed', [nameOf(card.label)])} data-testid={testid} data-slot={slot.key} data-state="fixed" data-card-in={card.key} data-small={small}>
          {face(card)}
          <span className={s.pin} />
        </div>
      );
    }
    if (card) {
      const done = locked.has(slot.key);
      const still = done || !editable;
      return (
        <button
          type="button" key={`${slot.key}.${card.key}`}
          className={cx(shape, s.filled, 'sk-motion-pop')} style={at}
          data-testid={testid} data-slot={slot.key} data-card-in={card.key} data-state={done ? 'locked' : 'filled'} data-small={small}
          data-drop={still || oneAtATime ? undefined : slot.key}
          data-over={drag.over === slot.key || undefined}
          data-lifted={drag.dragging === card.key || undefined}
          aria-label={t(done ? 'lesson.arrange.a11y.locked' : 'lesson.arrange.a11y.filled', [nameOf(card.label)])}
          aria-disabled={still || oneAtATime || undefined}
          onClick={(event) => !still && tapSlot(slot, event)}
          {...(still || oneAtATime ? {} : drag.bind(card.key))}
        >
          {face(card)}
          {done && !oneAtATime && <span className={s.seal}><Seal tone="correct" size="small" icon="check" /></span>}
        </button>
      );
    }
    const answer = cardOf(slot.answer);
    if (reveal && answer) {
      return (
        <div key={slot.key} className={cx(shape, s.filled, s.shown)} style={at} role="img" aria-label={t('lesson.arrange.a11y.shown', [nameOf(answer.label)])} data-testid={testid} data-slot={slot.key} data-state="shown" data-card-in={answer.key} data-small={small}>
          {face(answer)}
        </div>
      );
    }
    const lit = slot.key === litSlot;
    const label = slot.label ? t('lesson.arrange.a11y.empty_named', [nameOf(slot.label)]) : t('lesson.arrange.a11y.empty', [index + 1, fields.slots.length]);
    const inside = fields.layout !== 'stack' && slot.label && <span className={s.tag} data-fit>{nameOf(slot.label)}</span>;
    const props = {
      className: cx(shape, s.empty), style: at,
      'data-testid': testid, 'data-slot': slot.key, 'data-state': lit ? 'lit' : 'empty', 'data-small': small,
      'data-over': drag.over === slot.key || undefined,
    };
    // Explorer never taps a place.
    if (oneAtATime) {
      return (
        <div key={slot.key} {...props} role="img" aria-label={lit ? `${label}. ${t('lesson.arrange.a11y.lit')}` : label} data-drop={lit ? slot.key : undefined}>
          {inside}
        </div>
      );
    }
    const arrow = fields.arrows?.find((a) => a.to === slot.key);
    return (
      <button
        type="button" key={slot.key} {...props}
        data-drop={slot.key}
        data-takes={!!lifted || !!drag.dragging || undefined}
        // Nothing to do on an empty place until a card is lifted.
        tabIndex={lifted ? 0 : -1}
        aria-label={label}
        aria-description={arrow ? t('lesson.arrange.a11y.after_arrow', [nameOf(arrow.label)]) : undefined}
        onClick={(event) => tapSlot(slot, event)}
      >
        {inside}
      </button>
    );
  };

  const keyLines: KeyLine[] = oneAtATime
    ? [['Tab', 'web.play.keys.reach'], ['Enter', 'web.play.keys.choose']]
    : lifted
      ? [['← →', 'web.play.keys.move'], ['Enter', 'web.play.keys.drop'], ['Esc', 'web.play.keys.cancel']]
      : [['Tab', 'web.play.keys.reach'], ['Enter', 'web.play.keys.lift']];

  return (
    <div className={cx(s.arrange, place === 'play' ? s.arrangePlay : s.arrangeQuestion, editable && s.editable)} ref={root} onKeyDown={keys} data-testid="arrange" data-layout={fields.layout}>
      <p className="sk-visually-hidden" role="status">{said}</p>
      {words && <div className={s.arrangeWords}>{words}</div>}
      <div className={s.boardArea} ref={area} data-fitted={fitted || undefined}>
        {geometry && (
          <div className={s.board} style={{ width: geometry.width, height: geometry.height }} role="group" aria-label={nameOf(title)} data-testid="arrange-board">
            <Backdrop ctx={ctx} fields={fields} geometry={geometry} />
            {fields.slots.map(slotView)}
            <Words ctx={ctx} fields={fields} geometry={geometry} explorer={oneAtATime} />
          </div>
        )}
      </div>
      {editable && (
        <div
          className={cx(s.bank, phone && !oneAtATime && bank.length >= 5 && s.strip)}
          // The question's bank is one line on a laptop, so that the check button stays in view.
          style={{ '--columns': (place === 'question' && laptopWide) || (bank.length <= (oneAtATime ? 4 : 5) && !fitted) ? bank.length : 3 } as CSSProperties}
          role="group" aria-label={t('lesson.arrange.a11y.bank')} data-testid="arrange-bank"
        >
          {bank.map((card) => {
            if (inPlace.has(card.key)) return <span key={card.key} className={s.hole} data-hole={card.key} />;
            return (
              <button
                key={card.key}
                type="button"
                className={cx(s.card, s.bankCard, !!hops[card.key] && (hops[card.key]! % 2 ? s.hopA : s.hopB))}
                data-card={card.key}
                data-lit={state.hinted.includes(card.key) || undefined}
                data-refused={refused === card.key || undefined}
                data-lifted={drag.dragging === card.key || undefined}
                aria-pressed={oneAtATime ? undefined : lifted === card.key}
                aria-label={nameOf(card.label)}
                aria-description={t(oneAtATime ? 'lesson.arrange.a11y.put_in_lit' : 'web.play.keys.lift')}
                onClick={(event) => tapCard(card, event)}
                {...drag.bind(card.key)}
              >
                {face(card)}
                {refused === card.key && <span className={s.fold} aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
      {editable && <KeyHints lines={keyLines} className={s.arrangeKeys} />}
      {foot && <div className={s.arrangeFoot} data-cover={phone ? '' : undefined}>{foot}</div>}
    </div>
  );
}

/** Under the places: the background picture or the tiers, the arrows, the axis. */
function Backdrop({ ctx, fields, geometry }: { ctx: LessonContext; fields: BoardFields; geometry: Geometry }) {
  const background = fields.layout === 'stack' || fields.layout === 'cycle' ? fields.background_image : undefined;
  const wedge = geometry.wedge;
  return (
    <>
      {background ? (
        <span className={s.backdrop} aria-hidden="true">
          <ContentPicture src={ctx.assets.image(background.asset)?.url} alt={null} box="fill" size={geometry.height} className={s.fillPicture} eager />
        </span>
      ) : fields.layout === 'stack' && (
        <span className={s.backdrop} aria-hidden="true">
          {geometry.tiers.map((tier, i) => <span key={i} className={s.tier} style={{ top: tier.y, height: tier.h }} />)}
        </span>
      )}
      <svg className={s.arrows} width={geometry.width} height={geometry.height} aria-hidden="true" data-on-picture={background ? '' : undefined}>
        {geometry.arrows.map((arrow) => {
          const shape = arrowShape(geometry, arrow);
          return (
            <g key={`${arrow.from}.${arrow.to}`}>
              <path className={s.arrowLine} d={shape.line} strokeWidth={shape.thick} />
              <path className={s.arrowHead} d={shape.head} />
            </g>
          );
        })}
        {wedge && (
          <path
            className={s.arrowHead}
            d={`M${wedge.x} ${wedge.y + wedge.h / 2 - 1.5}L${wedge.x + wedge.w} ${wedge.y}V${wedge.y + wedge.h}L${wedge.x} ${wedge.y + wedge.h / 2 + 1.5}Z`}
          />
        )}
        {geometry.feet.map((foot, i) => <rect key={i} className={s.arrowHead} x={foot.x} y={foot.y} width={foot.w} height={foot.h} />)}
      </svg>
    </>
  );
}

/** The paper words of a board: tiers, named arrows, the ends and ticks of an axis. */
function Words({ ctx, fields, geometry, explorer }: { ctx: LessonContext; fields: BoardFields; geometry: Geometry; explorer: boolean }) {
  const word = (label: Spoken) => spoken(label, ctx.languageMode).text;
  const second = (label: Spoken) => spoken(label, ctx.languageMode).second?.text;
  const tag = (key: string, label: Spoken, style: CSSProperties, both = true) => (
    <span key={key} className={cx(s.tag, s.floating)} style={style} data-fit aria-hidden="true">
      {word(label)}
      {both && second(label) && <span className={s.tagSecond}>{second(label)}</span>}
    </span>
  );
  const out: ReactNode[] = [];
  if (fields.layout === 'stack') {
    fields.slots.forEach((slot, i) => {
      if (!slot.label) return;
      const tier = geometry.tiers[i]!;
      out.push(tag(`tier.${slot.key}`, slot.label, { left: 8, top: tier.y + tier.h / 2, maxWidth: Math.max(geometry.slots[i]!.x - 16, 60), translate: '0 -50%' }));
    });
  }
  geometry.arrows.forEach((arrow) => {
    const named = fields.arrows?.find((a) => a.to === fields.slots[arrow.to]?.key);
    if (!named) return;
    const path = arrowPath(geometry, arrow);
    const from = geometry.slots[arrow.from]!;
    if (arrow.curved) {
      const x = 0.25 * path.start[0] + 0.5 * path.control[0] + 0.25 * path.end[0];
      const y = 0.25 * path.start[1] + 0.5 * path.control[1] + 0.25 * path.end[1];
      // Between two places side by side, no wider than the space they leave.
      const to = geometry.slots[arrow.to]!;
      const between = Math.max(to.x - from.x - from.w, from.x - to.x - to.w);
      const beside = Math.min(from.y + from.h, to.y + to.h) > Math.max(from.y, to.y);
      const maxWidth = beside && between > 0 ? Math.max(64, Math.min(140, between - 4)) : 140;
      out.push(tag(`arrow.${arrow.to}`, named.label, { left: x, top: y, translate: '-50% -50%', maxWidth }));
    } else if (Math.abs(path.start[0] - path.end[0]) < 1) {
      out.push(tag(`arrow.${arrow.to}`, named.label, { left: path.start[0] - 8, top: path.control[1], translate: '-100% -50%', maxWidth: Math.max(path.start[0] - 8, 60) }));
    } else {
      out.push(tag(`arrow.${arrow.to}`, named.label, { left: path.control[0], top: from.y + from.h + 4, translate: '-50% 0', maxWidth: from.w + 20 }));
    }
  });
  const wedge = geometry.wedge;
  if (wedge) {
    const y = geometry.axisFoot ?? wedge.y + wedge.h + 10;
    if (explorer) {
      out.push(<span key="low" className={s.dot} style={{ left: wedge.x, top: y, width: 10, height: 10 }} aria-hidden="true" />);
      out.push(<span key="high" className={s.dot} style={{ left: wedge.x + wedge.w - 22, top: y, width: 22, height: 22 }} aria-hidden="true" />);
    } else if (fields.axis) {
      const ticks = fields.axis.ticks ?? [];
      const wordsY = y + (ticks.length ? 26 * geometry.scale : 0);
      out.push(tag('low', fields.axis.ends.low, { left: wedge.x, top: wordsY, maxWidth: wedge.w / 2 - 6 }, false));
      out.push(tag('high', fields.axis.ends.high, { left: wedge.x + wedge.w, top: wordsY, translate: '-100% 0', maxWidth: wedge.w / 2 - 6 }, false));
      for (const tick of ticks) {
        const rect = geometry.slots[fields.slots.findIndex((slot) => slot.key === tick.slot)];
        if (rect) out.push(tag(`tick.${tick.slot}`, tick.label, { left: rect.x + rect.w / 2, top: y - 6, translate: '-50% 0', maxWidth: rect.w + 6 }, false));
      }
    }
  }
  return <>{out}</>;
}
