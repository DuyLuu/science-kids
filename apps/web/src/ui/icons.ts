// The small icons of the canvas, as in DesignSystem/Paper/PaperIcon.swift: filled pieces, pieces
// cut out of them, and (only in small icons) strokes. Pure data; drawn by paper-icon.tsx.

export interface IconShape {
  /** View box side. */
  box?: number;
  /** Filled pieces (their union). */
  fill?: string[];
  /** Cut out of the fill: the paper behind shows through. A `width` cuts a stroke. */
  cut?: { d: string; width?: number }[];
  /** Filled after the cut. */
  over?: { d: string; evenOdd?: boolean };
  stroke?: { d: string; width: number };
  /** Mirrored left to right. */
  mirror?: boolean;
}

const circle = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;

/** Point on the circle at `deg` (clockwise from 3 o'clock, as on screen). */
const at = (cx: number, cy: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${+(cx + r * Math.cos(a)).toFixed(3)} ${+(cy + r * Math.sin(a)).toFixed(3)}`;
};
const arc = (cx: number, cy: number, r: number, start: number, delta: number) =>
  `M${at(cx, cy, r, start)}A${r} ${r} 0 ${Math.abs(delta) > 180 ? 1 : 0} ${delta > 0 ? 1 : 0} ${at(cx, cy, r, start + delta)}`;

const rect = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}`
  + `h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`;

const CHECK = 'M3.5 12.5L5.9 10.1 9.8 14 18.1 5.7 20.5 8.1 9.8 18.8z';
const ARROW = 'M4 10.5H14.2L10.1 6.4 12.2 4.3 20 12 12.2 19.7 10.1 17.6 14.2 13.5H4z';
/** Eight 3.6 × 5 teeth at the top of the wheel, turned about (12, 12). */
const GEAR_TEETH = [0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
  const t = (x: number, y: number) => {
    const a = (deg * Math.PI) / 180;
    const [dx, dy] = [x - 12, y - 12];
    return `${+(12 + dx * Math.cos(a) - dy * Math.sin(a)).toFixed(3)} ${+(12 + dx * Math.sin(a) + dy * Math.cos(a)).toFixed(3)}`;
  };
  return `M${t(10.2, 1.6)}L${t(13.8, 1.6)} ${t(13.8, 6.6)} ${t(10.2, 6.6)}z`;
});

export const ICONS = {
  check: { fill: [CHECK] },
  tick: { box: 22, stroke: { d: 'M6 11.5L9.6 15.1 16.2 7.9', width: 2.6 } },
  arrowForward: { fill: [ARROW] },
  arrowBack: { fill: [ARROW], mirror: true },
  speaker: {
    fill: ['M3 9.5H7.2L13 4.8V19.2L7.2 14.5H3z'],
    stroke: { d: arc(13.1, 12, 4.6, -47.64, 95.28) + arc(12.92, 12, 8.4, -45.58, 91.16), width: 2.4 },
  },
  /** Web only: the start button of a lesson (web-layout-spec 4). */
  play: { fill: ['M7 4.5L20 12 7 19.5z'] },
  close: { box: 16, stroke: { d: 'M0 0L16 16M16 0L0 16', width: 3.4 } },
  retry: { fill: ['M3.2 4.2V10.8H9.8z'], stroke: { d: arc(12, 12.856, 7, -140.5, 319.3), width: 2.8 } },
  lock: {
    fill: ['M7.5 11V8a4.5 4.5 0 0 1 9 0V11H13.9V8a1.9 1.9 0 0 0-3.8 0V11z', rect(5, 10.5, 14, 10.5, 2)],
  },
  shield: {
    fill: ['M12 2.5L20 5.5V11.5C20 16.5 16.6 20.2 12 21.5C7.4 20.2 4 16.5 4 11.5V5.5z'],
    cut: [{ d: 'M7.75 11.85L8.95 10.65 10.9 12.6 15.05 8.45 16.25 9.65 10.9 15z' }],
  },
  star: { fill: ['M12 2.5L14.9 8.5 21.5 9.3 16.6 13.9 17.9 20.5 12 17.3 6.1 20.5 7.4 13.9 2.5 9.3 9.1 8.5z'] },
  flame: { fill: ['M12 22C16 22 19 19 19 15C19 11 16 9 15 5C13 7 12 9 12 11C11 10 10 9 10 7C8 9 5 12 5 15C5 19 8 22 12 22z'] },
  flameCore: {
    fill: ['M12 21C14.2 21 15.8 19.4 15.8 17.2C15.8 15 14.2 13.9 13.6 11.8C12.5 12.9 12 14 12 15.1C11.4 14.5 10.9 14 10.9 12.9C9.8 14 8.2 15.6 8.2 17.2C8.2 19.4 9.8 21 12 21z'],
  },
  journey: {
    fill: ['M2.5 6.2L8.5 4V18L2.5 20.2z', 'M9.6 4L14.4 6V20L9.6 18z', 'M15.5 6L21.5 3.8V17.8L15.5 20z'],
  },
  cards: {
    // Back card turned 8°, cut away along the front card's paper edge; then the front card.
    fill: ['M10.147 1.868L22.03 3.538 19.873 18.887 7.99 17.217z'],
    cut: [{ d: rect(2.3, 4.8, 15, 18.4, 2.6) }],
    over: { d: rect(3.5, 6, 12.6, 16, 2) },
  },
  badge: {
    fill: ['M8 13.5L6.5 22.5 12 19.5 17.5 22.5 16 13.5z'],
    cut: [{ d: circle(12, 9, 7) }],
    over: { d: circle(12, 9, 6) + circle(12, 9, 2.6), evenOdd: true },
  },
  book: {
    fill: [
      'M4 5.5A2.5 2.5 0 0 1 6.5 3H20V17.5H6.5A2.5 2.5 0 0 0 4 20z',
      'M6.5 18.8H20V21H6.5A1.1 1.1 0 0 1 6.5 18.8z',
    ],
    cut: [{ d: rect(8.5, 7, 8, 2.2, 1.1) }],
  },
  more: { fill: [circle(6, 12, 2.2), circle(12, 12, 2.2), circle(18, 12, 2.2)] },
  leaf: {
    fill: ['M5.5 18.5C5.5 10 10 5.5 18.5 5.5C18.5 14 14 18.5 5.5 18.5z'],
    cut: [{ d: 'M6.5 17.5L13 11', width: 1.8 }],
  },
  gear: { fill: [circle(12, 12, 7), ...GEAR_TEETH], cut: [{ d: circle(12, 12, 3) }] },
  hint: {
    fill: [
      'M12 5.8A5.2 5.2 0 0 1 15.34 14.98C14.59 15.64 14.19 16.33 14.1 17H9.9C9.81 16.33 9.41 15.64 8.66 14.98A5.2 5.2 0 0 1 12 5.8z',
      'M9.6 18h4.8v1.5H9.6z',
      'M10.2 20.2h3.6v.9a1 1 0 0 1-1 1h-1.6a1 1 0 0 1-1-1z',
      rect(11.15, 1.2, 1.7, 2.8, 0.85),
      rect(1.6, 10.15, 2.8, 1.7, 0.85),
      rect(19.6, 10.15, 2.8, 1.7, 0.85),
    ],
    cut: [{ d: 'M9.3 11.1A2.7 2.7 0 0 1 12 8.4V9.8A1.3 1.3 0 0 0 10.7 11.1z' }],
    // The two diagonal rays.
    stroke: { d: 'M5.15 4.15L5.95 4.95M18.85 4.15L18.05 4.95', width: 1.7 },
  },
  download: { fill: ['M6.6 11.6H17.4L12 17.6z'], stroke: { d: 'M12 4V13M5 20H19', width: 2.6 } },
  offline: {
    fill: ['M7.2 18.5a4.6 4.6 0 0 1-.5-9.2a5.8 5.8 0 0 1 11 1.4a3.9 3.9 0 0 1-.7 7.8z'],
    cut: [{ d: 'M4.5 4.5L19.5 19.5', width: 5 }],
    stroke: { d: 'M4.5 4.5L19.5 19.5', width: 2.6 },
  },
} satisfies Record<string, IconShape>;

export type IconName = keyof typeof ICONS;
export const ICON_NAMES = Object.keys(ICONS) as IconName[];
