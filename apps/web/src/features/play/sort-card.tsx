'use client';

// A card on the shelf, or the hole it left.
import type { MouseEvent, ReactNode } from 'react';
import { spoken } from '../../i18n/spoken.ts';
import { Art, ContentPicture, cx } from '../../ui/index.ts';
import type { LessonContext } from '../lesson/registry.ts';
import type { Card } from './basket.tsx';
import type { Drag } from './drag.ts';
import s from './play.module.css';

export function SortCard({
  ctx, card, placed, drag, lit, refused, named, hand, hop, description, onClick, children,
}: {
  ctx: LessonContext;
  card: Card;
  placed: boolean;
  drag: Drag;
  lit?: boolean;
  refused?: boolean;
  /** The name under the picture (not Explorer). */
  named?: boolean;
  /** The hint's hand taps this card. */
  hand?: boolean;
  /** A new number restarts the hop of a wrong card. */
  hop?: number;
  description: string;
  onClick(event: MouseEvent<HTMLButtonElement>): void;
  children?: ReactNode;
}) {
  if (placed) return <span className={s.hole} data-hole={card.key} />;
  const name = spoken(card.label, ctx.languageMode, 'name');
  const shown = spoken(card.label, ctx.languageMode);
  return (
    <span className={s.cell}>
      <button
        type="button"
        className={cx(s.card, !!hop && (hop % 2 ? s.hopA : s.hopB))}
        data-card={card.key}
        data-lit={lit || undefined}
        data-refused={refused || undefined}
        data-lifted={drag.dragging === card.key || undefined}
        aria-label={name.second ? `${name.text}, ${name.second.text}` : name.text}
        aria-description={description}
        onClick={onClick}
        {...drag.bind(card.key)}
      >
        <span className={s.cardPicture}>
          <ContentPicture src={ctx.assets.image(card.image?.asset)?.url} alt={card.image?.alt ?? null} box="fill" size={80} className={s.fillPicture} eager />
        </span>
        {named && <span className={s.cardName} data-fit aria-hidden="true">{shown.text}</span>}
        {refused && <span className={s.fold} aria-hidden="true" />}
        {children}
      </button>
      {hand && <Art name="ArtHintHand" size={56} className={s.hand} />}
    </span>
  );
}
