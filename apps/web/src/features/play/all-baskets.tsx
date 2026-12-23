'use client';

// Every basket at once (Discoverer, `SortStep.swift`): a tap on a card opens it big, with a row
// of small baskets; a card is also dragged onto a basket.
import type { SortIntoGroups } from '@science-kids/content-schema';
import {
  appLine, sortBasketUtterance, sortBubble, sortBubbleUtterance, sortHintKey, sortHintUtterance, sortLitGroup,
  sortMoveUtterance, sortShelf, utterance, type SortAction,
} from '@science-kids/lesson-engine';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { ContentPicture, cx, IconButton } from '../../ui/index.ts';
import { NextButton, Speakers } from '../lesson/parts.tsx';
import type { LessonContext } from '../lesson/registry.ts';
import { Basket, basketName, type Card, type Group } from './basket.tsx';
import { fly, useDrag } from './drag.ts';
import { after, byKeyboard, useLaterFocus } from './focus.ts';
import { useGuard, useSettledRoot } from './guard.ts';
import { KeyHints, PlayBubble, useMedia, XpChip, type Line, type Mood } from './parts.tsx';
import { SortCard } from './sort-card.tsx';
import { useSortHint } from './use-hint.ts';
import s from './play.module.css';

const REFUSED_MS = 900;

export function AllBaskets({ block, ctx }: { block: SortIntoGroups; ctx: LessonContext }) {
  const { session, speech, speechContext, languageMode, assets, reducedMotion } = ctx;
  const t = useT();
  const board = session.sort!.board;
  const items = sortShelf(session) as Card[];
  const placed = new Set(board.placed.map((p) => p.item));
  const [zoom, setZoom] = useState<string | null>(null);
  const [touched, setTouched] = useState<string | null>(null);
  const [refused, setRefused] = useState<string | null>(null);
  const [hops, setHops] = useState<Record<string, number>>({});
  const [cancelled, setCancelled] = useState(0);
  const closed = useRef(0);
  const reminded = useRef(false);
  const guard = useGuard();
  const settled = useSettledRoot();
  const phone = useMedia('(max-width: 743px)');
  const root = useRef<HTMLDivElement>(null);
  const focusLater = useLaterFocus(root);
  const { hint, setHint, dismiss } = useSortHint(ctx);
  const done = board.done;

  const move = (action: SortAction) => {
    dismiss();
    const next = ctx.dispatch({ type: 'sort_move', move: action });
    if (next === session) return next;
    // The last card brings the arrow: not for the second tap of a double one.
    if (next.sort!.board.done) guard.hold('done');
    const said = sortMoveUtterance(next, speechContext);
    if (said) speech.play(said);
    return next;
  };

  /** `from`: the card on the shelf, when it has to fly (a choice in the big view). */
  const sortInto = (key: string, group: string | null, from?: HTMLElement | null) => {
    setTouched(key);
    const next = move({ drag: key, to: group });
    const now = next.sort!.board;
    if (now.placed.some((p) => p.item === key)) {
      if (from) fly(from, root.current?.querySelector(`[data-group="${group}"]`) ?? null, reducedMotion);
      return true;
    }
    if (now.message.startsWith('wrong.')) {
      setRefused(key);
      setHops((all) => ({ ...all, [key]: (all[key] ?? 0) + 1 }));
    }
    return false;
  };

  const drag = useDrag({
    enabled: !done && !zoom,
    reducedMotion,
    // The hint stays until the drop: its words going away would move the cards under the finger.
    onLift: (key) => setTouched(key),
    onDrop: (key, target) => {
      if (target === null) {
        setCancelled((n) => n + 1);
        return false;
      }
      return sortInto(key, target);
    },
  });

  useEffect(() => {
    if (!refused) return;
    const timer = setTimeout(() => setRefused(null), REFUSED_MS);
    return () => clearTimeout(timer);
  }, [refused, hops]);
  useEffect(() => {
    if (done) root.current?.querySelector<HTMLElement>('[data-testid="lesson-next"]')?.focus({ preventScroll: true });
  }, [done]);

  const lit = sortLitGroup(session, drag.dragging ?? zoom, touched);
  const name = (value: Group | Card) => spoken(value.label, languageMode, 'name').text;
  const inside = (group: Group) => board.placed.filter((p) => p.group === group.key).map((p) => block.items.find((i) => i.key === p.item)!);
  const basketLabel = (group: Group) => {
    const cards = inside(group);
    const shown = basketName(group, languageMode);
    return cards.length ? t('lesson.play.a11y.basket_with', [shown, cards.map(name).join('; ')]) : t('lesson.play.a11y.basket_empty', [shown]);
  };

  const text = hint ? appLine(speechContext, sortHintKey(session, hint)) : sortBubble(session, speechContext) ?? block.messages.start;
  // The app's own hint prints one language, the voice still reads both (`isHint`).
  const line: Line = { text, oneLanguage: !!hint };
  const listen = hint ? sortHintUtterance(session, hint, speechContext) : sortBubbleUtterance(session, speechContext);
  const all: Line[] = [
    { text: block.messages.start },
    { text: block.messages.done },
    ...items.flatMap((i) => (i.feedback ? [{ text: i.feedback }] : [])),
    { text: appLine(speechContext, 'lesson.play.sort.pick_first') },
    ...(['first', 'again'] as const).map((n) => ({ text: appLine(speechContext, sortHintKey(session, n)), oneLanguage: true })),
  ];
  const [kind] = board.message.split('.');
  const mood: Mood = kind === 'wrong' ? 'think' : kind === 'right' || kind === 'done' ? 'happy' : 'talk';
  const zoomed = items.find((i) => i.key === zoom);
  // A phone gives up to six cards two columns, so that a picture is wide enough to be read.
  const columns = items.length <= (phone ? 6 : 4) ? 2 : items.length <= (phone ? 8 : 6) ? 3 : 4;

  const closeZoom = () => {
    const key = zoom!;
    setZoom(null);
    speech.stop();
    focusLater(true, `[data-card="${key}"]`);
    // The third look without a card in a basket: the hint again, once (`PlayHintState`).
    closed.current++;
    if (closed.current >= 3 && !reminded.current && board.placed.length === 0) {
      reminded.current = true;
      setHint('again');
      speech.autoplay(sortHintUtterance(session, 'again', speechContext));
    }
  };

  return (
    <div className={cx(s.play, s.sort, s.allBaskets)} ref={root} data-fill="screen" data-testid="play" data-play="all-baskets" data-done={done || undefined} {...settled}>
      <p className="sk-visually-hidden" role="status">{spoken(text, languageMode).text}</p>
      <p className="sk-visually-hidden" role="status">
        {drag.dragging
          ? `${name(items.find((i) => i.key === drag.dragging)!)}, ${t('lesson.arrange.a11y.lifted')}. ${block.groups.filter((g) => g.key === drag.over).map(name).join('')}`
          : cancelled ? t('web.play.a11y.cancelled') : ''}
      </p>
      <section className={s.words_} aria-label={t('lesson.step.play')}>
        <PlayBubble ctx={ctx} line={line} all={all} utterance={listen} mood={mood}>
          <XpChip ctx={ctx} />
        </PlayBubble>
      </section>
      <section className={s.stage} aria-label={t('lesson.step.play')}>
        <div className={s.row} style={{ '--columns': block.groups.length } as CSSProperties}>
          {block.groups.map((group) => (
            <Basket
              key={group.key}
              group={group}
              cards={inside(group)}
              assets={assets}
              mode={languageMode}
              size="row"
              label={basketLabel(group)}
              lit={lit === group.key}
              dim={lit !== null && lit !== group.key}
              over={drag.over === group.key}
              data-group={group.key}
              data-drop={group.key}
              data-testid="basket"
              onClick={() => {
                dismiss();
                const empty = inside(group).length === 0;
                const now = empty ? ctx.dispatch({ type: 'sort_move', move: { basket: group.key } }) : session;
                const said = sortBasketUtterance(now, group.key, speechContext);
                if (said) speech.play(said);
              }}
            />
          ))}
        </div>
      </section>
      <section className={s.content} aria-label={t('lesson.arrange.a11y.bank')}>
        {done && (
          <div className={s.wayOn}>
            <NextButton ctx={ctx} label={t('lesson.explorer.play.next')} onClick={() => !guard.held('done') && ctx.dispatch({ type: 'advance' })} />
          </div>
        )}
        {!done && (
          <>
            <div className={s.shelf} style={{ '--columns': columns } as CSSProperties}>
              {items.map((card, index) => (
                <SortCard
                  key={card.key}
                  ctx={ctx}
                  card={card}
                  named
                  placed={placed.has(card.key)}
                  drag={drag}
                  lit={board.hinted.includes(card.key)}
                  refused={refused === card.key}
                  hop={hops[card.key]}
                  hand={hint !== null && index === items.findIndex((i) => !placed.has(i.key))}
                  description={t('web.play.a11y.shelf_hint')}
                  onClick={() => {
                    dismiss();
                    setTouched(card.key);
                    setZoom(card.key);
                    speech.play(utterance(`play.sort.name.${card.key}`, [card.label], speechContext.voice));
                  }}
                />
              ))}
            </div>
            <KeyHints lines={[['Tab', 'web.play.keys.reach'], ['Enter', 'web.play.keys.zoom']]} />
          </>
        )}
      </section>
      {zoomed && (
        <Zoom
          ctx={ctx}
          card={zoomed}
          groups={block.groups}
          inside={inside}
          label={basketLabel}
          onClose={closeZoom}
          onChoose={(group, event) => {
            const from = root.current?.querySelector<HTMLElement>(`[data-card="${zoomed.key}"]`);
            setZoom(null);
            const right = sortInto(zoomed.key, group, from);
            const rest = after(items.map((i) => i.key), zoomed.key).filter((k) => !placed.has(k));
            const cards = (right ? rest : [zoomed.key]).map((k) => `[data-card="${k}"]`);
            focusLater(byKeyboard(event), ...cards);
          }}
        />
      )}
    </div>
  );
}

/** `PlayZoomSheet`: a modal of its own, the focus stays inside, Escape closes it. */
function Zoom({
  ctx, card, groups, inside, label, onClose, onChoose,
}: {
  ctx: LessonContext;
  card: Card;
  groups: readonly Group[];
  inside(group: Group): Card[];
  label(group: Group): string;
  onClose(): void;
  onChoose(group: string, event: React.MouseEvent): void;
}) {
  const t = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const sheet = dialog.current!;
    if (!sheet.open) sheet.showModal();
    sheet.querySelector<HTMLElement>('[data-group]')?.focus();
  }, []);
  const name = spoken(card.label, ctx.languageMode);
  const asset = ctx.assets.image(card.image?.asset);
  return (
    <dialog
      ref={dialog}
      className={s.zoom}
      aria-label={name.text}
      data-testid="play-zoom"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === event.currentTarget && event.detail < 2 && onClose()}
    >
      <div className={cx(s.sheet, 'sk-motion-lay')}>
        <IconButton icon="close" label={t('lesson.play.a11y.zoom_close')} className={s.close} onClick={onClose} />
        <ContentPicture src={asset?.url} alt={card.image?.alt ?? null} width={asset?.w} height={asset?.h} box="fill" size={260} className={s.zoomPicture} eager />
        <div className={s.zoomName}>
          <div>
            <p className="sk-type-title-l">{name.text}</p>
            <p className={cx('sk-type-body-strong', s.second)}>
              {name.second && `${name.second.text} · `}
              {t('lesson.play.zoom.tap_basket')}
            </p>
          </div>
          <Speakers ctx={ctx} utterance={utterance(`play.sort.name.${card.key}`, [card.label], ctx.speechContext.voice)} />
        </div>
        <div className={s.zoomRow} style={{ '--columns': groups.length } as CSSProperties}>
          {groups.map((group) => (
            <Basket
              key={group.key}
              group={group}
              assets={ctx.assets}
              mode={ctx.languageMode}
              size="row"
              label={label(group)}
              data-group={group.key}
              data-testid="zoom-basket"
              data-count={inside(group).length}
              // The click's own event tells the keyboard from the pointer.
              onClick={(event) => onChoose(group.key, event)}
            />
          ))}
        </div>
        <KeyHints lines={[['Tab', 'web.play.keys.basket'], ['Esc', 'web.play.keys.close']]} />
      </div>
    </dialog>
  );
}
