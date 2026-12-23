'use client';

// One basket at a time (Explorer, `OneBasketSortStep.swift`): a tap on a card is the whole
// answer, "does it belong to the open basket?". A full basket closes, then the next one opens.
import type { SortIntoGroups } from '@science-kids/content-schema';
import {
  appLine, sortHintKey, sortHintUtterance, sortMoveUtterance, sortOneBasketLine, sortOpenBasketUtterance,
  sortOpenGroup, sortPickGroupUtterance, sortShelf, utterance, type SortAction,
} from '@science-kids/lesson-engine';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { cx } from '../../ui/index.ts';
import { NextButton } from '../lesson/parts.tsx';
import type { LessonContext } from '../lesson/registry.ts';
import { Basket, basketName, type Card, type Group } from './basket.tsx';
import { fly, useDrag } from './drag.ts';
import { after, byKeyboard, useLaterFocus } from './focus.ts';
import { useGuard, useSettledRoot } from './guard.ts';
import { KeyHints, PlayBubble, type Line, type Mood } from './parts.tsx';
import { SortCard } from './sort-card.tsx';
import { useSortHint } from './use-hint.ts';
import s from './play.module.css';

/** No touch for this long: the hint again, once (`reminderDelay`). */
const REMIND_MS = 10_000;
const REFUSED_MS = 900;

export function OneBasket({ block, ctx }: { block: SortIntoGroups; ctx: LessonContext }) {
  const { session, speech, speechContext, languageMode, assets, reducedMotion } = ctx;
  const t = useT();
  const board = session.sort!.board;
  const items = sortShelf(session) as Card[];
  const placed = new Set(board.placed.map((p) => p.item));
  /** The full basket kept big while its lid falls (the engine has already gone on). */
  const [closing, setClosing] = useState<string | null>(null);
  const [refused, setRefused] = useState<string | null>(null);
  const [hops, setHops] = useState<Record<string, number>>({});
  const [cancelled, setCancelled] = useState(0);
  const [touches, setTouches] = useState(0);
  const reminded = useRef(false);
  const guard = useGuard();
  const settled = useSettledRoot();
  const root = useRef<HTMLDivElement>(null);
  const focusLater = useLaterFocus(root);
  const { hint, setHint, dismiss } = useSortHint(ctx);
  const done = board.done && !closing;
  const openKey = closing ?? board.current_group ?? null;
  const latest = useRef(ctx);
  latest.current = ctx;

  /** Returns whether the card went into the basket. */
  const move = (action: SortAction, card?: HTMLElement | null) => {
    if (closing) return false;
    // A second tap on the card just answered is not another answer.
    const answered = 'pick' in action ? action.pick : 'drag' in action ? action.drag : '';
    if (guard.held(answered)) return false;
    guard.hold(answered);
    dismiss();
    const next = ctx.dispatch({ type: 'sort_move', move: action });
    if (next === session) return false;
    const now = next.sort!.board;
    const [kind] = now.message.split('.');
    const key = 'pick' in action ? action.pick : 'drag' in action ? action.drag : '';
    const said = sortMoveUtterance(next, speechContext);
    if (said) speech.play(said);
    const went = now.placed.length > board.placed.length;
    if (went) {
      const group = now.placed.at(-1)!.group;
      fly(card ?? null, root.current?.querySelector(`[data-group="${group}"]`) ?? null, reducedMotion);
      if (kind === 'group_done' || kind === 'done') setClosing(group);
    } else if (kind === 'wrong') {
      setRefused(key);
      setHops((all) => ({ ...all, [key]: (all[key] ?? 0) + 1 }));
    }
    return went;
  };

  const drag = useDrag({
    enabled: !closing && !done,
    reducedMotion,
    // The hint stays until the drop: its words going away would move the cards under the finger.
    onDrop: (key, target) => {
      if (target === null) {
        setCancelled((n) => n + 1);
        return false;
      }
      // Right: the card is in the basket. Wrong: the copy slides home.
      return move({ drag: key, to: target });
    },
  });

  useEffect(() => {
    if (!refused) return;
    const timer = setTimeout(() => setRefused(null), REFUSED_MS);
    return () => clearTimeout(timer);
  }, [refused, hops]);

  // The praise is heard out, then the next basket opens and says its name.
  useEffect(() => {
    if (!closing) return;
    const started = Date.now();
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const spent = Date.now() - started;
      const { speech: voice, session: now, dispatch, speechContext: words } = latest.current;
      if (spent < 1400 || (voice.speaking && spent < 7000)) {
        timer = setTimeout(tick, 100);
        return;
      }
      setClosing(null);
      // The arrow comes where a card was: not on the tap that is still coming.
      guard.hold('done');
      if (now.sort!.board.done) return;
      const next = dispatch({ type: 'sort_ask_open_basket' });
      voice.play(sortPickGroupUtterance(sortOpenGroup(next)!, words));
    };
    timer = setTimeout(tick, 100);
    return () => clearTimeout(timer);
  }, [closing]);

  useEffect(() => {
    if (done) root.current?.querySelector<HTMLElement>('[data-testid="lesson-next"]')?.focus({ preventScroll: true });
  }, [done]);

  // Ten seconds with no touch: every tap or drag, also a wrong one, starts the clock again.
  useEffect(() => {
    const touched = () => setTouches((n) => n + 1);
    const events = ['pointerdown', 'keydown'] as const;
    events.forEach((e) => document.addEventListener(e, touched, true));
    return () => events.forEach((e) => document.removeEventListener(e, touched, true));
  }, []);
  useEffect(() => {
    if (reminded.current || done || closing || drag.dragging) return;
    const timer = setTimeout(() => {
      reminded.current = true;
      setHint('again');
      latest.current.speech.autoplay(sortHintUtterance(latest.current.session, 'again', latest.current.speechContext));
    }, REMIND_MS);
    return () => clearTimeout(timer);
  }, [touches, done, closing, drag.dragging, setHint]);

  const open = block.groups.find((g) => g.key === openKey) ?? null;
  const groupLine = (group: Group, text = appLine(speechContext, 'lesson.play.sort.pick_group')): Line =>
    ({ text, chip: { label: group.label, color: group.color } });

  // What the bubble says.
  const hintLine = hint && appLine(speechContext, sortHintKey(session, hint));
  const engineLine = sortOneBasketLine(session, speechContext);
  let line: Line;
  let listen;
  if (hint && hintLine) {
    line = { text: hintLine };
    listen = sortHintUtterance(session, hint, speechContext);
  } else if (closing && board.message.startsWith('group_done')) {
    const praise = appLine(speechContext, 'lesson.play.sort.group_done');
    line = { text: praise };
    listen = utterance('play.message', [praise], speechContext.voice);
  } else if (engineLine?.kind === 'pick_group') {
    const group = block.groups.find((g) => g.key === engineLine.group.key)!;
    line = groupLine(group);
    listen = sortPickGroupUtterance(group, speechContext);
  } else {
    const words = engineLine?.spoken ?? block.messages.done;
    line = { text: words };
    listen = utterance('play.message', [words], speechContext.voice);
  }
  const all: Line[] = [
    ...block.groups.map((g) => groupLine(g)),
    ...items.flatMap((i) => [{ text: i.label }, ...(i.feedback ? [{ text: i.feedback }] : [])]),
    { text: block.messages.done },
    ...(['lesson.play.sort.group_done', sortHintKey(session, 'first'), sortHintKey(session, 'again')] as const)
      .map((key) => ({ text: appLine(speechContext, key) })),
  ];
  const [kind] = board.message.split('.');
  const mood: Mood = kind === 'wrong' ? 'think' : kind === 'placed' || kind === 'group_done' || kind === 'done' ? 'happy' : 'talk';

  const inside = (group: Group) => board.placed.filter((p) => p.group === group.key).map((p) => block.items.find((i) => i.key === p.item)!);
  const name = (value: Group | Card) => spoken(value.label, languageMode, 'name').text;
  const basket = (group: Group, role: 'open' | 'done' | 'waiting') => {
    const at = block.groups.indexOf(group) + 1;
    const cards = inside(group);
    // The small baskets print no name.
    const of = [at, block.groups.length, role === 'open' ? basketName(group, languageMode, 'name') : name(group)];
    const label = role === 'done' ? t('lesson.play.a11y.basket_done', of)
      : role === 'waiting' ? t('lesson.play.a11y.basket_waiting', of)
      : cards.length ? t('lesson.play.a11y.basket_open_with', [...of, cards.map(name).join('; ')])
      : t('lesson.play.a11y.basket_open_empty', of);
    return (
      <Basket
        key={group.key}
        group={group}
        cards={role === 'open' ? cards : undefined}
        assets={assets}
        mode={languageMode}
        nameKind="name"
        size={role === 'open' ? 'open' : 'mini'}
        label={label}
        slip={`${at}/${block.groups.length}`}
        closed={role === 'done' || (role === 'open' && closing === group.key)}
        over={role === 'open' && drag.over === group.key}
        data-group={group.key}
        data-testid={`basket-${role}`}
        data-drop={role === 'open' && !closing ? group.key : undefined}
        onClick={role === 'open' && !closing
          ? () => {
              dismiss();
              const next = ctx.dispatch({ type: 'sort_ask_open_basket' });
              const said = sortOpenBasketUtterance(next, speechContext);
              if (said) speech.play(said);
            }
          : undefined}
      />
    );
  };
  const full = (group: Group) => block.items.every((i) => i.group !== group.key || placed.has(i.key));
  const others = block.groups.filter((g) => g.key !== openKey);
  const columns = items.length <= 4 ? 2 : 3;

  return (
    <div className={cx(s.play, s.sort)} ref={root} data-fill="screen" data-testid="play" data-play="one-basket" data-done={done || undefined} {...settled}>
      <p className="sk-visually-hidden" role="status">{spoken(line.text, languageMode).text}</p>
      <p className="sk-visually-hidden" role="status">
        {drag.dragging ? `${name(items.find((i) => i.key === drag.dragging)!)}, ${t('lesson.arrange.a11y.lifted')}. ${drag.over && open ? name(open) : ''}`
          : cancelled ? t('web.play.a11y.cancelled') : ''}
      </p>
      <section className={s.words_} aria-label={t('lesson.step.play')}>
        <PlayBubble ctx={ctx} line={line} all={all} utterance={listen} mood={mood} />
      </section>
      <section className={s.stage} aria-label={t('lesson.step.play')}>
        {done ? (
          <div className={s.finished}>{block.groups.map((g) => basket(g, 'done'))}</div>
        ) : (
          <>
            <div className={s.side}>{others.filter(full).map((g) => basket(g, 'done'))}</div>
            {open && basket(open, 'open')}
            <div className={s.side}>{others.filter((g) => !full(g)).map((g) => basket(g, 'waiting'))}</div>
          </>
        )}
      </section>
      <section className={s.content} aria-label={t('lesson.arrange.a11y.bank')}>
        {done ? (
          <div className={s.wayOn}>
            <NextButton ctx={ctx} label={t('lesson.explorer.play.next')} onClick={() => !guard.held('done') && ctx.dispatch({ type: 'advance' })} />
          </div>
        ) : (
          <>
            <div className={s.shelf} style={{ '--columns': columns } as CSSProperties}>
              {items.map((card, index) => (
                <SortCard
                  key={card.key}
                  ctx={ctx}
                  card={card}
                  placed={placed.has(card.key)}
                  drag={drag}
                  lit={board.hinted.includes(card.key)}
                  refused={refused === card.key}
                  hop={hops[card.key]}
                  hand={hint !== null && index === items.findIndex((i) => !placed.has(i.key))}
                  description={t('lesson.play.a11y.sort_into_open')}
                  onClick={(event) => {
                    const rest = after(items.map((i) => i.key), card.key).filter((k) => !placed.has(k));
                    focusLater(byKeyboard(event), ...rest.map((k) => `[data-card="${k}"]`), `[data-card="${card.key}"]`);
                    move({ pick: card.key }, event.currentTarget);
                  }}
                />
              ))}
            </div>
            <KeyHints lines={[['Tab', 'web.play.keys.reach'], ['Enter', 'web.play.keys.choose']]} />
          </>
        )}
      </section>
    </div>
  );
}
