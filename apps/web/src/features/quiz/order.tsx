'use client';

// `order_sequence` (`ExplorerOrderSequence.swift`): numbered places on a sunken strip, the cards
// still to place under it. A tap (or Enter) puts a card in the next empty place, or takes a
// placed one out; dragging works too. The last card placed is the try.
import { shownOrderCards, triesOf } from '@science-kids/lesson-engine';
import type { QuizItem } from '@science-kids/content-schema';
import { Fragment, useEffect, useRef, useState, type DragEvent } from 'react';
import { useT } from '../../i18n/react.tsx';
import { spoken } from '../../i18n/spoken.ts';
import { ContentPicture, cx, PaperIcon, Seal } from '../../ui/index.ts';
import type { LessonContext, QuestionBodyProps } from '../lesson/registry.ts';
import { AnswerCard } from './card.tsx';
import { useQuestion } from './context.ts';
import { choicesIn, usedKeyboard } from './keys.ts';
import { draftSlots, firstWrongPlace, hintedCard, lockedPlaces, placing, shownSlots, type Slots } from './logic.ts';
import s from './quiz.module.css';

type Order = Extract<QuizItem, { format: 'order_sequence' }>;
type Card = Order['items'][number];

function CardFace({ ctx, card }: { ctx: LessonContext; card: Card }) {
  const name = spoken(card.label, ctx.languageMode).text;
  const asset = ctx.assets.image(card.image?.asset);
  if (!card.image) return <span className={cx('sk-type-body-strong', s.cardText)}>{name}</span>;
  return (
    <>
      <ContentPicture src={asset?.url} alt={null} width={asset?.w} height={asset?.h} box="fill" size={104} className={s.cardPicture} eager />
      {!asset && <span className={cx('sk-type-caption-s', s.cardName)}>{name}</span>}
    </>
  );
}

export function OrderSequence({ item, status, disabled, onTry, ctx }: QuestionBodyProps<'order_sequence'>) {
  const { phase, naming, hint, goOn, sayWord, touch } = useQuestion();
  const t = useT();
  const cards = shownOrderCards(ctx.session, item) as Card[];
  const tries = triesOf(ctx.session, phase, item);
  const locked = lockedPlaces(item.answer, status);
  const [slots, setSlots] = useState<Slots>(() => draftSlots(item.answer, locked));
  useEffect(() => {
    setSlots(draftSlots(item.answer, lockedPlaces(item.answer, status)));
    // Only a new try empties the places again.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tries.length]);

  const editing = !disabled;
  const shown = shownSlots(slots, item.answer, status, naming !== null);
  const rowRight = naming === null && status.kind === 'done' && status.correct;
  const strongPlace = hint === 'strong' ? firstWrongPlace(item.answer, status) : null;
  const softCard = hint === 'soft' ? hintedCard(item.answer, slots) : null;
  const byKey = (key: string) => item.items.find((c) => c.key === key)!;
  const name = (card: Card) => spoken(card.label, ctx.languageMode).text;

  const root = useRef<HTMLDivElement>(null);
  /** Where the keyboard goes once the card it was on has moved. */
  const refocus = useRef(false);
  useEffect(() => {
    if (!refocus.current) return;
    refocus.current = false;
    if (usedKeyboard() && !root.current?.contains(document.activeElement)) {
      const pool = root.current?.querySelector<HTMLElement>(`.${s.pool}`);
      (choicesIn(pool ?? null)[0] ?? choicesIn(root.current)[0])?.focus();
    }
  }, [slots]);

  const put = (key: string, index: number) => {
    if (!editing) return;
    const next = placing(key, index, slots, locked);
    if (!next) return;
    refocus.current = true;
    touch();
    setSlots(next);
    const filled = next.filter((k): k is string => k !== null);
    if (filled.length === next.length) onTry({ order: filled });
    else sayWord(key);
  };

  const drag = (key: string) => ({
    draggable: editing,
    onDragStart: (e: DragEvent) => {
      e.dataTransfer.setData('text/plain', key);
      e.dataTransfer.effectAllowed = 'move';
      touch();
    },
  });
  const dropOn = (index: number) => ({
    onDragOver: (e: DragEvent) => editing && !locked.has(index) && e.preventDefault(),
    onDrop: (e: DragEvent) => {
      e.preventDefault();
      const key = e.dataTransfer.getData('text/plain');
      if (item.items.some((c) => c.key === key)) put(key, index);
    },
  });

  return (
    <div className={s.order} ref={root} data-count={item.items.length}>
      <ol className={cx(s.places, rowRight && s.placesRight)} aria-label={t('lesson.explorer.order.places')}>
        {item.answer.map((_, index) => {
          const key = shown[index] ?? null;
          const card = key ? byKey(key) : null;
          const isLocked = locked.has(index);
          const strong = strongPlace === index;
          return (
            <Fragment key={index}>
              {index > 0 && <li className={s.arrow} aria-hidden="true"><PaperIcon name="arrowForward" size={22} /></li>}
              <li className={s.place} {...dropOn(index)}>
                {card ? (
                  <AnswerCard
                    look={isLocked || (status.kind === 'done' && !rowRight && naming === null) ? (isLocked ? 'right' : 'answer') : 'idle'}
                    hint={strong ? 'strong' : 'off'}
                    fitted
                    locked={!strong && (!editing || isLocked)}
                    label={t('lesson.explorer.order.place_filled', [index + 1, name(card)]) + (isLocked ? `, ${t('lesson.order.locked_a11y')}` : '')}
                    data-place={index + 1}
                    {...(editing && !isLocked ? drag(card.key) : {})}
                    onClick={() => {
                      if (strong) return goOn();
                      if (!editing || isLocked) return;
                      refocus.current = true;
                      touch();
                      setSlots(slots.map((k, i) => (i === index ? null : k)));
                    }}
                  >
                    <CardFace ctx={ctx} card={card} />
                  </AnswerCard>
                ) : (
                  <span className={cx('sk-type-title-xl', s.empty)} role="img" aria-label={t('lesson.explorer.order.place_empty', [index + 1])} data-place={index + 1}>
                    <span aria-hidden="true">{index + 1}</span>
                  </span>
                )}
                {card && <span className={cx('sk-type-label', s.order_no)} aria-hidden="true">{index + 1}</span>}
              </li>
            </Fragment>
          );
        })}
      </ol>
      {rowRight && <span className={s.rowSeal}><Seal tone="correct" icon="check" size="row" label={t('lesson.mark.correct')} /></span>}
      {editing && (
        <div className={s.pool} role="group" aria-label={t('lesson.arrange.a11y.bank')}>
          {cards.map((card, i) => (
            <div key={card.key} className={s.poolCell}>
              {slots.includes(card.key) ? (
                <span className={s.hole} aria-hidden="true" />
              ) : (
                <AnswerCard
                  look="idle"
                  number={i + 1}
                  hint={softCard === card.key ? 'soft' : 'off'}
                  label={name(card)}
                  aria-description={t('lesson.explorer.order.put_hint')}
                  data-option={card.key}
                  {...drag(card.key)}
                  onClick={() => put(card.key, slots.indexOf(null))}
                >
                  <CardFace ctx={ctx} card={card} />
                </AnswerCard>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
