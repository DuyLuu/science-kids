// `JourneyMapGeometry.swift`, the winding road (phương án A). Pure: from the items, the map width
// and the measured height of each item, where every item and the road's points go.

export type MapItem = { kind: 'milestone' } | { kind: 'stop'; current: boolean } | { kind: 'flag' };

export interface Placement {
  /** Top left corner and width of the item's box. */
  left: number;
  top: number;
  width: number;
  /** Where the road passes. */
  x: number;
  y: number;
  /** Stops: the disc on the left and the words on its right, or the other way. */
  discOnLeft: boolean;
}

export const MAX_WIDTH = 600;
export const POST = { width: 34, height: 46, x: 17, y: 26 };
export const FLAG = { width: 44, height: 56, x: 10, y: 46 };
export const discSize = (current: boolean) => (current ? 80 : 64);
const STOP_X = 70;
const TEXT_GAP = 14;
const EDGE = 20;
const MAX_TEXT = 300;

/** Widths proposed to each item, before its height is known. */
export function itemWidths(items: readonly MapItem[], width: number): number[] {
  return items.map((item) => {
    if (item.kind === 'milestone') return Math.max(width - EDGE - (width / 2 - POST.x), POST.width);
    if (item.kind === 'flag') return Math.max(width - EDGE - (width / 2 - FLAG.x), FLAG.width);
    const disc = discSize(item.current);
    return disc + TEXT_GAP + Math.max(Math.min(width - EDGE - STOP_X - disc / 2 - TEXT_GAP, MAX_TEXT), 0);
  });
}

const minimumHeight = (item: MapItem) =>
  item.kind === 'milestone' ? POST.height : item.kind === 'flag' ? FLAG.height : discSize(item.current);

function reach(item: MapItem, h: number): { above: number; below: number } {
  if (item.kind === 'stop') return { above: h / 2, below: h / 2 };
  const at = item.kind === 'milestone' ? POST.y : FLAG.y;
  return { above: at, below: h - at };
}

/** The canvas's step, grown when the words are taller, so two rows keep a gap. */
function step(a: MapItem, ha: number, b: MapItem, hb: number): number {
  const base = a.kind === 'milestone' && b.kind === 'stop' ? 96
    : a.kind === 'stop' && b.kind === 'stop' ? 124
      : a.kind === 'stop' && b.kind === 'flag' ? 110 : 104;
  const gap = a.kind === 'stop' && b.kind === 'stop' ? 46 : 24;
  return Math.max(base, reach(a, ha).below + reach(b, hb).above + gap);
}

/** `firstStop`: the place of the first stop on the whole journey (the second column of a wide map). */
export function layoutMap(
  items: readonly MapItem[], width: number, heights: readonly number[], firstStop = 0,
): { placements: Placement[]; height: number } {
  const widths = itemWidths(items, width);
  const sizes = items.map((item, i) => Math.max(heights[i] ?? 0, minimumHeight(item)));
  let y = 34;
  let stop = firstStop;
  const placements = items.map((item, i): Placement => {
    if (i > 0) y += step(items[i - 1]!, sizes[i - 1]!, item, sizes[i]!);
    const h = sizes[i]!;
    const w = widths[i]!;
    if (item.kind !== 'stop') {
      const at = item.kind === 'milestone' ? POST : FLAG;
      return { left: width / 2 - at.x, top: y - at.y, width: w, x: width / 2, y, discOnLeft: true };
    }
    const discOnLeft = stop++ % 2 === 0;
    const x = discOnLeft ? STOP_X : width - STOP_X;
    const disc = discSize(item.current);
    return { left: discOnLeft ? x - disc / 2 : x + disc / 2 - w, top: y - h / 2, width: w, x, y, discOnLeft };
  });
  const last = placements.at(-1);
  const lastItem = items.at(-1);
  const height = !last || !lastItem ? 0
    : lastItem.kind === 'flag' ? last.y + 54 : last.top + sizes.at(-1)! + 27;
  return { placements, height };
}

/** One cubic per pair of points, leaving and entering each disc vertically. */
export function roadPath(points: readonly { x: number; y: number }[]): string {
  const first = points[0];
  if (!first) return '';
  let d = `M${first.x} ${first.y}`;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]!;
    const b = points[i]!;
    const drop = 0.52 * (b.y - a.y);
    d += `C${a.x} ${a.y + drop} ${b.x} ${b.y - drop} ${b.x} ${b.y}`;
  }
  return d;
}

/** The pieces of a stop's lesson ring as SVG paths in a `size` square, clockwise from the top. */
export function ringPaths(count: number, size: number, thickness: number): string[] {
  if (count <= 0) return [];
  const gap = count > 12 ? 4 : 7;
  const slice = 360 / count;
  const c = size / 2;
  const outer = size / 2;
  const inner = outer - thickness;
  const at = (r: number, deg: number) =>
    `${(c + r * Math.cos((deg * Math.PI) / 180)).toFixed(2)} ${(c + r * Math.sin((deg * Math.PI) / 180)).toFixed(2)}`;
  return Array.from({ length: count }, (_, i) => {
    const from = -90 + i * slice + gap / 2;
    // One lesson only: a whole circle cannot be one arc.
    const to = count === 1 ? from + 359.9 - gap : -90 + (i + 1) * slice - gap / 2;
    const large = to - from > 180 ? 1 : 0;
    return `M${at(outer, from)}A${outer} ${outer} 0 ${large} 1 ${at(outer, to)}L${at(inner, to)}A${inner} ${inner} 0 ${large} 0 ${at(inner, from)}Z`;
  });
}
