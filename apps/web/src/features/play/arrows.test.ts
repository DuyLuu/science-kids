// Every arrow of every board of the 228 lessons must be seen: at the three sizes of the ticket,
// at least 60 % of it is under no place, and what is seen is long enough to read as an arrow.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { arrowPath, boardGeometry, type Arrow, type Geometry, type GeometryInput } from './geometry.ts';

const dir = new URL('../../../.content/v1/lessons/', import.meta.url);

/** The board's room at each window, as `board.tsx` measures it (the laptop's column by its grid). */
const SIZES = [
  { name: '390×844', width: 334, maxHeight: undefined },
  { name: '820×1180', width: 740, maxHeight: 590 },
  { name: '1280×640', width: 724, maxHeight: 400 },
  { name: '1280×640, a shorter column', width: 700, maxHeight: 370 },
];

function seen(g: Geometry, arrow: Arrow) {
  const { start, control, end } = arrowPath(g, arrow);
  const at = (t: number) => [0, 1].map((i) => (1 - t) ** 2 * start[i]! + 2 * t * (1 - t) * control[i]! + t * t * end[i]!) as [number, number];
  let whole = 0;
  let open = 0;
  for (let i = 0; i < 100; i++) {
    const a = at(i / 100);
    const b = at((i + 1) / 100);
    const piece = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const [x, y] = at((i + 0.5) / 100);
    whole += piece;
    if (!g.slots.some((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h)) open += piece;
  }
  return { share: whole ? open / whole : 0, open };
}

test('every arrow is seen', { skip: !existsSync(dir) && 'the content is not built' }, () => {
  const boards: { id: string; input: Omit<GeometryInput, 'width' | 'maxHeight'> }[] = [];
  for (const file of readdirSync(dir)) {
    const { lesson, topic } = JSON.parse(readFileSync(new URL(file, dir), 'utf8'));
    for (const b of [lesson.play, ...lesson.warmup, ...lesson.quiz].flat()) {
      if (!b?.layout) continue;
      boards.push({
        id: lesson.id,
        input: {
          layout: b.layout, count: b.slots.length, explorer: topic.age_group === 'explorer',
          named: !!b.arrows?.length, ticks: !!b.axis?.ticks?.length,
        },
      });
    }
  }
  assert.ok(boards.length > 100);
  const hidden = new Set<string>();
  for (const size of SIZES) {
    for (const { id, input } of boards) {
      const g = boardGeometry({ ...input, width: size.width, maxHeight: size.maxHeight });
      // A ring needs a longer piece than the short step between two places of a row.
      const least = input.layout === 'cycle' ? 28 : 12;
      for (const arrow of g.arrows) {
        const { share, open } = seen(g, arrow);
        if (share < 0.6 || open < least) {
          hidden.add(`${size.name} ${input.layout} ${input.count}${input.explorer ? ' explorer' : ''} ${arrow.from}→${arrow.to}: ${Math.round(share * 100)} %, ${Math.round(open)} px (${id.slice(0, 8)})`.replace(/ \([0-9a-f]{8}\)$/, ''));
        }
      }
    }
  }
  assert.deepEqual([...hidden], []);
});
