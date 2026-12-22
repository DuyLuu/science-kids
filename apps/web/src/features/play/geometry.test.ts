import assert from 'node:assert/strict';
import { test } from 'node:test';
import { boardGeometry, questionBoardHeight, type Rect } from './geometry.ts';

const overlaps = (a: Rect, b: Rect) => a.x < b.x + b.w - 0.5 && b.x < a.x + a.w - 0.5 && a.y < b.y + b.h - 0.5 && b.y < a.y + a.h - 0.5;

// Phone 320 and 390, tablet, the laptop's board at 1024 and 1280, and the quiz column.
const widths: [number, number | undefined][] = [[288, undefined], [350, undefined], [540, 420], [588, 440], [756, undefined], [781, 448], [781, 520]];

for (const layout of ['row', 'axis', 'cycle', 'stack']) {
  test(`${layout}: places stay inside the board, apart and big enough`, () => {
    for (const [width, maxHeight] of widths) {
      for (const explorer of [true, false]) {
        // The counts the lessons have: Explorer has no `axis` of five.
        for (let count = 3; count <= (explorer ? (layout === 'axis' ? 4 : 5) : 6); count++) {
          const g = boardGeometry({ layout, count, width, maxHeight, explorer, named: true, ticks: true });
          const where = `${layout} ${count} at ${width}×${maxHeight} ${explorer ? 'explorer' : 'older'}`;
          assert.equal(g.slots.length, count, where);
          assert.ok(g.width <= width, where);
          for (const [i, s] of g.slots.entries()) {
            assert.ok(s.x >= -0.5 && s.x + s.w <= g.width + 0.5 && s.y >= -0.5 && s.y + s.h <= g.height + 0.5, `${where}: place ${i} outside`);
            assert.ok(Math.min(s.w, s.h) >= (width < 300 ? 44 : explorer ? 64 : 56), `${where}: place ${i} is ${s.w}×${s.h}`);
            for (const other of g.slots.slice(i + 1)) assert.ok(!overlaps(s, other), `${where}: places overlap`);
          }
        }
      }
    }
  });
}

test('eight places, the most the schema allows, still fit a laptop', () => {
  for (const layout of ['row', 'axis', 'cycle', 'stack']) {
    const g = boardGeometry({ layout, count: 8, width: 781, maxHeight: 448, explorer: false, named: true });
    assert.ok(g.height <= 448, `${layout} is ${g.height} high`);
    for (const [i, s] of g.slots.entries()) {
      assert.ok(s.y >= -0.5 && s.y + s.h <= g.height + 0.5 && Math.min(s.w, s.h) >= 44, `${layout}: place ${i} ${s.w}×${s.h}`);
      for (const other of g.slots.slice(i + 1)) assert.ok(!overlaps(s, other), `${layout}: places overlap`);
    }
  }
});

test('a laptop keeps six places on one line', () => {
  const g = boardGeometry({ layout: 'row', count: 6, width: 781, maxHeight: 448, explorer: false });
  assert.equal(new Set(g.slots.map((s) => s.y)).size, 1);
});

test('the board of a question leaves room for the bank and the check on a laptop', () => {
  assert.equal(questionBoardHeight(640), 250);
  for (const layout of ['row', 'axis', 'cycle', 'stack']) {
    const g = boardGeometry({ layout, count: layout === 'stack' ? 4 : 5, width: 757, maxHeight: questionBoardHeight(640), explorer: false, ticks: true });
    assert.ok(g.height <= 270, `${layout} is ${g.height} high`);
    for (const slot of g.slots) assert.ok(Math.min(slot.w, slot.h) >= 36, `${layout}: ${slot.w}×${slot.h}`);
  }
});

