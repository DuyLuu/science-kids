'use client';

// Paper confetti falling once over Thưởng (`Confetti` of RewardStep.swift, positions on a 390 frame).
import type { CSSProperties } from 'react';
import s from './reward.module.css';

const PIECES: [x: number, y: number, w: number, h: number, angle: number, colour: string, triangle?: boolean][] = [
  [10, 44, 16, 10, 20, 'do-son'],
  [284, 34, 16, 18, 0, 'vang-hoe', true],
  [306, 166, 14, 9, -25, 'gi-dong'],
  [58, 174, 14, 16, 0, 'cham', true],
  [196, 22, 12, 12, 35, 'vang-hoe'],
  [236, 48, 10, 16, 15, 'cham'],
  [126, 38, 16, 16, 0, 'do-son', true],
  [14, 198, 14, 9, -12, 'gi-dong'],
  [352, 206, 10, 14, 28, 'do-son'],
  [62, 26, 14, 14, 0, 'gi-dong', true],
];

export function Confetti() {
  return (
    <div className={s.confetti} aria-hidden="true" data-testid="confetti">
      {PIECES.map(([x, y, w, h, angle, colour, triangle], i) => (
        <span key={i} className="sk-motion-fall" style={{ left: `${(x / 390) * 100}%`, top: y, '--sk-i': i + 2 } as CSSProperties}>
          <span
            className={triangle ? s.triangle : s.strip}
            style={{ width: w, height: h, rotate: `${angle}deg`, background: `var(--sk-color-palette-${colour})` }}
          />
        </span>
      ))}
    </div>
  );
}
