'use client';

// A card that turns over: both sides share one cell, so it is as tall as the taller one.
import { useState, type ReactNode } from 'react';
import { cx } from '../../ui/index.ts';
import s from './flip.module.css';

export function FlipCard({
  flipped, onFlip, hint, said, front, back, className, testid = 'flip-card',
}: {
  flipped: boolean;
  onFlip(): void;
  /** What a press does, read after the side shown (the button's name is what it shows). */
  hint: string;
  /** Told to a screen reader after a turn, by the side now up. */
  said?: { front: string; back: string };
  front: ReactNode;
  back: ReactNode;
  className?: string;
  testid?: string;
}) {
  const [turned, setTurned] = useState(false);
  return (
    <div className={cx(s.holder, className)}>
      <button type="button" className={s.card} data-flipped={flipped} data-testid={testid}
        onClick={() => {
          setTurned(true);
          onFlip();
        }}
      >
        <span className={s.turn}>
          <span className={cx(s.face, s.front)} aria-hidden={flipped} data-side="front">{front}</span>
          <span className={cx(s.face, s.back)} aria-hidden={!flipped} data-side="back">{back}</span>
        </span>
        <span className="sk-visually-hidden">{hint}</span>
      </button>
      {said && (
        <span className="sk-visually-hidden" aria-live="polite" data-testid={`${testid}-said`}>
          {turned ? said[flipped ? 'back' : 'front'] : ''}
        </span>
      )}
    </div>
  );
}
