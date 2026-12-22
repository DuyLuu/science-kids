// Where the places of an arrange board sit, in px of the board (`ArrangeBoardGeometry.swift`).
// Narrow boards (a phone) are the app's iPhone sizes; wide ones (tablet, laptop) follow
// web-layout-spec 1.2: one row where the places fit, a wide ring, a fitted stack.
export interface Rect { x: number; y: number; w: number; h: number }
export interface Arrow { from: number; to: number; curved: boolean }
export interface Geometry {
  /** In `slots[]` order. */
  slots: Rect[];
  width: number;
  height: number;
  arrows: Arrow[];
  wedge?: Rect;
  /** Staggered `axis`: paper feet from the places to the wedge. */
  feet: Rect[];
  /** `stack`: each tier's band. */
  tiers: Rect[];
  /** `axis`: top of the line with the ticks and the end words. */
  axisFoot?: number;
  /** `stack`: the card face is picture left, name right. */
  landscape: boolean;
  scale: number;
}

export interface GeometryInput {
  layout: string;
  count: number;
  /** The board's width. */
  width: number;
  /** A laptop: the board must not be taller than this (it shrinks, down to a floor). */
  maxHeight?: number;
  explorer: boolean;
  /** Named arrows. */
  named?: boolean;
  ticks?: boolean;
}

/** Below this width the board is the phone's. */
export const WIDE_FROM = 520;
const CANVAS = 350;
const TAG_ROOM = 30;
const WEDGE = { gap: 12, height: 14 };
const END_WORDS = 34;
const TICKS = 26;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v));
const chain = (count: number): Arrow[] => range(count - 1).map((i) => ({ from: i, to: i + 1, curved: false }));
const ring = (count: number): Arrow[] => (count > 1 ? range(count).map((i) => ({ from: i, to: (i + 1) % count, curved: true })) : []);
const around = (cx: number, cy: number, w: number, h: number): Rect => ({ x: cx - w / 2, y: cy - h / 2, w, h });
const base = { arrows: [], feet: [], tiers: [], landscape: false };

export function boardGeometry(input: GeometryInput): Geometry {
  const count = Math.max(input.count, 1);
  const width = Math.max(input.width, 120);
  const q = { ...input, count, width };
  const wide = width >= WIDE_FROM;
  if (q.layout === 'cycle') return wide ? wideCycle(q) : cycle(q);
  if (q.layout === 'stack') return wide ? wideStack(q) : stack(q);
  if (wide) return wideRow(q) ?? wideSnake(q);
  return narrowRow(q);
}

/** One line of places at least 96 wide; `null` when they do not fit. */
function wideRow({ layout, count, width, maxHeight, explorer, named, ticks }: GeometryInput): Geometry | null {
  const axis = layout === 'axis';
  const least = 96;
  const tightest = axis ? 8 : 14;
  if (count * least + (count - 1) * tightest > width) return null;
  const gap = Math.min(axis ? 16 : 24, count > 1 ? (width - count * least) / (count - 1) : 24);
  // A laptop's board (`slot_size_short`) keeps places of 120.
  const w = Math.min(maxHeight ? 120 : explorer ? 140 : 130, (width - (count - 1) * gap) / count);
  const top = 12;
  const under = axis ? WEDGE.gap + WEDGE.height + (ticks ? TICKS : 0) + END_WORDS + 8 : named ? TAG_ROOM + 20 : 12;
  // A name takes up to four lines under its picture.
  const h = Math.max(72, Math.min(explorer ? w : w + 40, maxHeight ? maxHeight - top - under : Infinity));
  const left = (width - (count * w + (count - 1) * gap)) / 2;
  const slots = range(count).map((i) => ({ x: left + i * (w + gap), y: top, w, h }));
  const wedge = axis ? { x: left, y: top + h + WEDGE.gap, w: width - 2 * left, h: WEDGE.height } : undefined;
  return {
    ...base, slots, width, height: top + h + under, arrows: axis ? [] : chain(count), wedge,
    axisFoot: wedge && wedge.y + wedge.h + 10, scale: 1,
  };
}

/** Too many places for one line of a wide board (seven or eight): two lines. */
function wideSnake(input: GeometryInput): Geometry {
  const { count, width, maxHeight, explorer } = input;
  const columns = Math.ceil(count / 2);
  const w = Math.min(120, (width - (columns - 1) * 24) / columns);
  const h = Math.min(explorer ? w : w + 40, maxHeight ? (maxHeight - 24 - 48 - TAG_ROOM) / 2 : Infinity);
  const span = columns * w + (columns - 1) * 32;
  const fitted = Math.min(width, span);
  const gap = (fitted - columns * w) / (columns - 1);
  const slots = range(count).map((i) => {
    const row = Math.floor(i / columns);
    const step = i % columns;
    return { x: (width - fitted) / 2 + (row ? columns - 1 - step : step) * (w + gap), y: 12 + row * (h + 48), w, h };
  });
  return { ...base, slots, width, height: 2 * h + 48 + 24 + (input.named ? TAG_ROOM : 0), arrows: chain(count), scale: 1 };
}

function narrowRow(input: GeometryInput): Geometry {
  const { layout, count, width, explorer, named, ticks } = input;
  const scale = clamp(width / CANVAS, 0.5, 1.2);
  if (layout !== 'axis' && count >= 5) return snake(input, scale, 3, explorer ? 96 : 92, explorer ? 100 : 112);
  if (!explorer && layout !== 'axis' && count === 4) return snake(input, scale, 2, 132, 112);
  if (!explorer && layout === 'axis' && count >= 5) return staggered(input, scale);
  const axis = layout === 'axis';
  const four = !explorer && axis && count === 4;
  const gap = (axis ? (explorer ? 12 : four ? 6 : 10) : explorer ? (count >= 4 ? 18 : 31) : 23) * scale;
  const most = four ? { w: 80, h: 112 } : { w: explorer ? 96 : 70, h: explorer ? 100 : 120 };
  const w = Math.min(most.w * scale * (count <= 3 ? 1.15 : 1), (width - (count - 1) * gap) / count);
  const h = four ? most.h * scale : Math.max((w * most.h) / most.w, w);
  const rowWidth = count * w + (count - 1) * gap;
  const left = (width - rowWidth) / 2;
  const top = 8 * scale;
  const slots = range(count).map((i) => ({ x: left + i * (w + gap), y: top, w, h }));
  const wedge = axis ? { x: left, y: top + h + WEDGE.gap * scale, w: rowWidth, h: WEDGE.height * scale } : undefined;
  const height = axis
    ? top + h + (WEDGE.gap + WEDGE.height) * scale + (ticks ? TICKS * scale : 0) + END_WORDS * scale
    : top + h + 8 * scale + (named ? TAG_ROOM * scale : 0);
  return { ...base, slots, width, height, arrows: axis ? [] : chain(count), wedge, axisFoot: wedge && wedge.y + wedge.h + 10 * scale, scale };
}

/** `row` folded into rows going back and forth. */
function snake({ count, width, explorer, named }: GeometryInput, scale: number, columns: number, cw: number, ch: number): Geometry {
  const w = cw * scale;
  const h = ch * scale;
  const span = Math.min(width, CANVAS * scale);
  const columnGap = (span - columns * w) / (columns - 1);
  const rowGap = (explorer ? 44 : named ? 48 : 40) * scale;
  const top = 8 * scale;
  const left = (width - span) / 2;
  const rows = Math.ceil(count / columns);
  const slots = range(count).map((i) => {
    const row = Math.floor(i / columns);
    const step = i % columns;
    const column = row % 2 === 0 ? step : columns - 1 - step;
    return { x: left + column * (w + columnGap), y: top + row * (h + rowGap), w, h };
  });
  const height = top + rows * h + (rows - 1) * rowGap + top + (named ? TAG_ROOM * scale : 0);
  return { ...base, slots, width, height, arrows: chain(count), scale };
}

/** Discoverer `axis` of 5–6 on a phone: two rows either side of the wedge. */
function staggered({ count, width, ticks }: GeometryInput, scale: number): Geometry {
  const w = (count === 5 ? 104 : 92) * scale;
  const h = 108 * scale;
  const span = CANVAS * scale;
  const left = (width - span) / 2;
  const step = (span - w) / (count - 1);
  const wedge = { x: left, y: 126 * scale, w: span, h: WEDGE.height * scale };
  const foot = { w: 6 * scale, h: 12 * scale };
  const slots = range(count).map((i) => ({ x: left + i * step, y: (i % 2 === 0 ? 8 : 150) * scale, w, h }));
  const feet = slots.map((s, i) => ({ x: s.x + w / 2 - foot.w / 2, y: i % 2 === 0 ? s.y + h : wedge.y + wedge.h - 2 * scale, ...foot }));
  return { ...base, slots, width, height: (300 + (ticks ? TICKS : 0)) * scale, wedge, feet, axisFoot: 266 * scale, scale };
}

const PRESETS: Record<string, { side: [number, number]; centres: [number, number][] }> = {
  'e5': { side: [92, 92], centres: [[175, 60], [300, 196], [250, 374], [100, 374], [50, 196]] },
  'e6': { side: [84, 84], centres: [[175, 50], [296, 150], [296, 290], [175, 390], [54, 290], [54, 150]] },
  // Smaller and wider apart than the app's: there the arrows from the top are little but a head.
  'd5': { side: [92, 104], centres: [[175, 56], [298, 200], [250, 366], [100, 366], [52, 200]] },
  'd6': { side: [88, 104], centres: [[175, 56], [298, 162], [298, 322], [175, 424], [52, 322], [52, 162]] },
};

/** Discoverer and older, four places: the corners from the bottom left, clockwise. */
const corners = (left: number, right: number, top: number, bottom: number): [number, number][] =>
  [[left, bottom], [left, top], [right, top], [right, bottom]];

function cycle({ count, width, explorer }: GeometryInput): Geometry {
  const scale = clamp(width / CANVAS, 0.5, 1);
  const height = (explorer ? 440 : count === 6 ? 480 : 420) * scale;
  const w = 100 * scale;
  const h = (explorer ? 100 : 122) * scale;
  const inset = 14 * scale;
  const preset = PRESETS[`${explorer ? 'e' : 'd'}${count}`];
  let slots: Rect[];
  if (preset) {
    const left = (width - CANVAS * scale) / 2;
    slots = preset.centres.map(([x, y]) => around(left + x * scale, y * scale, preset.side[0] * scale, preset.side[1] * scale));
  } else {
    const centres: [number, number][] = !explorer && count === 4
      ? corners(inset + w / 2, width - inset - w / 2, inset + h / 2, height - inset - h / 2)
      : range(count).map((i) => {
          const angle = -Math.PI / 2 + (2 * Math.PI * i) / count;
          return [width / 2 + (width / 2 - inset - w / 2) * Math.cos(angle), height / 2 + (height / 2 - inset - h / 2) * Math.sin(angle)];
        });
    slots = centres.map(([x, y]) => around(x, y, w, h));
  }
  return { ...base, slots, width, height, arrows: ring(count), scale };
}

function wideCycle({ count, width, maxHeight, explorer }: GeometryInput): Geometry {
  const height = clamp(maxHeight ?? 500, Math.min(380, maxHeight ?? 380), 520);
  // The more places, the smaller and the wider apart: an arrow needs room to be seen.
  const w = Math.min(120, Math.round(height * (count <= 4 ? 0.27 : count === 5 ? 0.22 : count === 6 ? 0.19 : 0.17)));
  const h = explorer ? w : Math.round(w * (count >= 6 ? 1.1 : 1.2));
  const ry = height / 2 - h / 2 - 4;
  const rx = Math.min(width / 2 - w / 2 - 8, ry * (count <= 4 ? 1.5 : 2));
  const centres: [number, number][] = !explorer && count === 4
    ? corners(width / 2 - rx, width / 2 + rx, height / 2 - ry, height / 2 + ry)
    : range(count).map((i) => {
        const angle = -Math.PI / 2 + (2 * Math.PI * i) / count;
        return [width / 2 + rx * Math.cos(angle), height / 2 + ry * Math.sin(angle)];
      });
  return { ...base, slots: centres.map(([x, y]) => around(x, y, w, h)), width, height, arrows: ring(count), scale: 1 };
}

function stack({ count, width, explorer }: GeometryInput): Geometry {
  const scale = clamp(width / CANVAS, 0.5, 1);
  const tier = (explorer ? (count <= 3 ? 150 : 112) : count <= 4 ? 105 : 84) * scale;
  const tiers = range(count).map((i) => ({ x: 0, y: i * tier, w: width, h: tier }));
  const slots = tiers.map((band) => {
    if (explorer) {
      const side = Math.min(110 * scale, tier - 16 * scale);
      return around(width / 2, band.y + tier / 2, side, side);
    }
    const w = 150 * scale;
    const h = Math.max(Math.min(96 * scale, tier - 9 * scale), Math.min(56, tier));
    return { x: width - w - 8 * scale, y: band.y + (tier - h) / 2, w, h };
  });
  return { ...base, slots, width, height: tier * count, tiers, landscape: !explorer, scale };
}

function wideStack({ count, width, maxHeight, explorer }: GeometryInput): Geometry {
  const span = Math.min(width, 600);
  const height = clamp(maxHeight ?? count * 112, count * 56, count * (explorer ? 150 : 120));
  const tier = height / count;
  const tiers = range(count).map((i) => ({ x: 0, y: i * tier, w: span, h: tier }));
  const landscape = !explorer && tier < 132;
  const slots = tiers.map((band) => {
    const h = Math.min(explorer ? 130 : landscape ? 104 : 140, tier - 8);
    const w = explorer ? h : landscape ? 230 : 140;
    return { x: explorer ? (span - w) / 2 : span - w - 12, y: band.y + (tier - h) / 2, w, h };
  });
  return { ...base, slots, width: span, height, tiers, landscape, scale: 1 };
}

// Arrows.

export interface ArrowPath { start: [number, number]; control: [number, number]; end: [number, number] }

/** The point on `r`'s edge on the way to `[tx, ty]`, `pad` outside it. */
function edge(r: Rect, [tx, ty]: [number, number], pad: number): [number, number] {
  const cx = r.x + r.w / 2;
  const cy = r.y + r.h / 2;
  const dx = tx - cx;
  const dy = ty - cy;
  const length = Math.hypot(dx, dy) || 1;
  const reach = Math.min(dx ? r.w / 2 / Math.abs(dx) : Infinity, dy ? r.h / 2 / Math.abs(dy) : Infinity) + pad / length;
  return [cx + dx * reach, cy + dy * reach];
}

export function arrowPath(g: Geometry, arrow: Arrow): ArrowPath {
  const a = g.slots[arrow.from]!;
  const b = g.slots[arrow.to]!;
  const mid = (r: Rect): [number, number] => [r.x + r.w / 2, r.y + r.h / 2];
  const [ax, ay] = mid(a);
  const [bx, by] = mid(b);
  if (!arrow.curved) {
    const pad = 4 * g.scale;
    let start: [number, number];
    let end: [number, number];
    if (Math.abs(ax - bx) < 1) {
      const down = by > ay;
      start = [ax, down ? a.y + a.h + pad : a.y - pad];
      end = [bx, down ? b.y - pad : b.y + b.h + pad];
    } else {
      const right = bx > ax;
      start = [right ? a.x + a.w + pad : a.x - pad, ay];
      end = [right ? b.x - pad : b.x + b.w + pad, ay];
    }
    return { start, end, control: [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2] };
  }
  const start = edge(a, mid(b), 6 * g.scale);
  const end = edge(b, mid(a), 10 * g.scale);
  const middle: [number, number] = [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2];
  const out: [number, number] = [middle[0] - g.width / 2, middle[1] - g.height / 2];
  const length = Math.max(Math.hypot(...out), 1);
  const bend = Math.hypot(end[0] - start[0], end[1] - start[1]) * 0.18;
  return { start, end, control: [middle[0] + (out[0] / length) * bend, middle[1] + (out[1] / length) * bend] };
}

/** The paper strip of an arrow and its head, as two SVG paths. */
export function arrowShape(g: Geometry, arrow: Arrow): { line: string; head: string; thick: number } {
  const p = arrowPath(g, arrow);
  const thick = 9 * g.scale;
  const long = 14 * g.scale;
  const half = 8 * g.scale;
  const dx = p.end[0] - p.control[0];
  const dy = p.end[1] - p.control[1];
  const length = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / length, dy / length];
  const at: [number, number] = [p.end[0] - ux * long, p.end[1] - uy * long];
  const n = (v: number) => Math.round(v * 10) / 10;
  const point = ([x, y]: [number, number]) => `${n(x)} ${n(y)}`;
  return {
    line: arrow.curved ? `M${point(p.start)}Q${point(p.control)} ${point(at)}` : `M${point(p.start)}L${point(at)}`,
    head: `M${point(p.end)}L${point([at[0] - uy * half, at[1] + ux * half])}L${point([at[0] + uy * half, at[1] - ux * half])}Z`,
    thick,
  };
}

/**
 * The board of the question, by the window's height: the header, the bank in one line and the
 * check button under it must fit a laptop of 640 (about 390 of the height are theirs).
 */
export const questionBoardHeight = (page: number) => Math.max(230, Math.min(page * 0.42, page - 390));
