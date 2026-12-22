// All 228 lessons open Chơi on a phone and a laptop: nothing leaves its frame, no label is cut.
import { expect, test, type Page } from '@playwright/test';
import { games, open, type Game } from './support.ts';

const shots = process.env.SHOTS ?? 'test-results';

function inspect(page: Page) {
  return page.evaluate(() => {
    const play = document.querySelector<HTMLElement>('[data-testid="play"]')!;
    const frame = play.getBoundingClientRect();
    const bad: string[] = [];
    const rect = (el: Element) => el.getBoundingClientRect();
    const name = (el: Element) => `${el.getAttribute('data-testid') ?? el.getAttribute('data-card') ?? el.className}:"${(el.textContent ?? '').slice(0, 40)}"`;
    if (play.scrollWidth > play.clientWidth + 1) bad.push(`the step scrolls sideways by ${play.scrollWidth - play.clientWidth}`);
    const bank = play.querySelector('[data-testid="arrange-bank"]');
    const inStrip = (el: Element) => !!bank && bank.scrollWidth > bank.clientWidth + 1 && bank.contains(el);
    const outside = (el: Element, box: DOMRect) => {
      const r = rect(el);
      return r.left < box.left - 1.5 || r.right > box.right + 1.5;
    };
    for (const el of play.querySelectorAll('button[data-card], [data-slot], [data-group], [data-fit]')) {
      if (!inStrip(el) && outside(el, frame)) bad.push(`out of the frame: ${name(el)}`);
      // Reachable: inside what the step can scroll to.
      const r = rect(el);
      if (r.bottom - frame.top + play.scrollTop > play.scrollHeight + 1.5) bad.push(`out of reach: ${name(el)}`);
    }
    for (const label of play.querySelectorAll<HTMLElement>('[data-fit]')) {
      // A word wider than its box, or a label taller than the paper it is on.
      if (label.scrollWidth > label.clientWidth + 1 && label.clientWidth) bad.push(`cut sideways: ${name(label)}`);
      const owner = label.closest('button[data-card], [data-slot], [data-group]');
      if (owner) {
        const a = rect(label);
        const b = rect(owner);
        if (a.top < b.top - 1 || a.bottom > b.bottom + 1 || a.left < b.left - 1 || a.right > b.right + 1) bad.push(`label leaves its paper: ${name(label)}`);
      }
    }
    const apart = (selector: string) => {
      const list = [...play.querySelectorAll(selector)];
      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          const a = rect(list[i]!);
          const b = rect(list[j]!);
          const x = Math.min(a.right, b.right) - Math.max(a.left, b.left);
          const y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
          if (x > 2 && y > 2) bad.push(`${selector} overlap: ${name(list[i]!)} / ${name(list[j]!)} ${Math.round(x)}×${Math.round(y)}`);
        }
      }
    };
    apart('button[data-card]');
    apart('[data-slot]');
    apart('[data-group]');
    // Every arrow is seen: 60 % of its line is under no place.
    const places_ = [...play.querySelectorAll('[data-slot]')].map(rect);
    for (const line of play.querySelectorAll<SVGPathElement>('[data-testid="arrange-board"] svg path[stroke-width]')) {
      const length = line.getTotalLength();
      const at = line.getScreenCTM()!;
      let open = 0;
      for (let i = 0; i < 50; i++) {
        const p = line.getPointAtLength((length * (i + 0.5)) / 50).matrixTransform(at);
        if (!places_.some((r) => p.x > r.left && p.x < r.right && p.y > r.top && p.y < r.bottom)) open++;
      }
      if (open < 30) bad.push(`an arrow is ${open * 2} % seen`);
    }
    // On a phone the check button is on the screen from the start.
    const check = play.querySelector('[data-testid="arrange-check"]');
    if (check && window.innerWidth < 744) {
      const c = rect(check);
      if (c.top < frame.top || c.bottom > window.innerHeight + 1) bad.push(`check is out of the screen by ${Math.round(c.bottom - window.innerHeight)}`);
    }
    // "+10 XP" covers neither words nor a button.
    const xp = play.querySelector('[data-testid="play-xp"]');
    if (xp) {
      const a = rect(xp);
      for (const other of play.querySelectorAll('[data-testid="play-message"], [data-testid="play-message"] ~ span button')) {
        const b = rect(other);
        if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) bad.push(`XP over ${name(other)}`);
      }
    }
    // The paper words of the board cover no place, no card and each other.
    const board = play.querySelector('[data-testid="arrange-board"]');
    if (board) {
      const b = rect(board);
      const words = [...board.querySelectorAll(':scope > [data-fit]')];
      const places = [...board.querySelectorAll('[data-slot]')];
      words.forEach((w, i) => {
        const a = rect(w);
        if (a.bottom > b.bottom + 3 || a.top < b.top - 3 || a.left < b.left - 9 || a.right > b.right + 9) bad.push(`word leaves the board: ${name(w)}`);
        for (const other of [...places, ...words.slice(i + 1)]) {
          const o = rect(other);
          const x = Math.min(a.right, o.right) - Math.max(a.left, o.left);
          const y = Math.min(a.bottom, o.bottom) - Math.max(a.top, o.top);
          if (x > 4 && y > 4) bad.push(`word over ${name(other)}: ${name(w)} ${Math.round(x)}×${Math.round(y)}`);
        }
      });
      const area = board.parentElement!;
      if (area.scrollHeight > area.clientHeight + 1 || area.scrollWidth > area.clientWidth + 1) bad.push(`the board scrolls inside its column by ${area.scrollWidth - area.clientWidth}×${area.scrollHeight - area.clientHeight}`);
    }
    return {
      bad,
      scroll: play.scrollHeight - play.clientHeight,
      smallest: Math.min(...[...play.querySelectorAll<HTMLElement>('[data-slot], [data-group], button[data-card]')].map((el) => Math.min(el.offsetWidth, el.offsetHeight))),
    };
  });
}

const labels = (game: Game): string[] => {
  const b = game.block as unknown as Record<string, { label?: { en: string; vi: string } }[] | undefined>;
  return ['cards', 'items', 'slots', 'groups', 'arrows'].flatMap((k) => (b[k] ?? []).flatMap((x) => (x.label ? [x.label.en, x.label.vi] : [])));
};

for (const [width, height] of [[390, 844], [390, 700], [820, 1180], [1280, 640]] as const) {
  test(`228 lessons at ${width}×${height}`, async ({ browser, baseURL }) => {
    test.setTimeout(900_000);
    expect(games.length).toBe(228);
    expect(games.filter((g) => !g.block)).toEqual([]);
    const fresh = async () => (await browser.newContext({ baseURL, viewport: { width, height } })).newPage();
    let page = await fresh();
    const failures: string[] = [];
    let scrolled = 0;
    let smallest = { size: Infinity, id: '' };
    for (const [n, game] of games.entries()) {
      if (n && n % 50 === 0) {
        await page.context().close();
        page = await fresh();
        process.stdout.write(`${width}×${height}: ${n}/${games.length}, ${failures.length} with a problem\n`);
      }
      await open(page, game);
      const has = game.block.type === 'arrange_board' ? '[data-testid="arrange-board"]' : '[data-group]';
      await page.locator(has).first().waitFor();
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise((r) => setTimeout(r, 450));
      });
      const found = await inspect(page);
      if (found.bad.length) failures.push(`${game.id} ${game.age} ${game.block.type} ${game.block.layout ?? ''}: ${[...new Set(found.bad)].slice(0, 6).join(' | ')}`);
      if (found.scroll > 1) scrolled++;
      if (found.smallest < smallest.size) smallest = { size: found.smallest, id: game.id };
    }
    const most = games.filter((g) => g.block.slots).reduce((a, b) => (b.block.slots!.length > a.block.slots!.length ? b : a));
    const length = (g: Game) => Math.max(...labels(g).map((l) => l.length));
    const longest = games.reduce((a, b) => (length(b) > length(a) ? b : a));
    console.log(`${width}×${height}: ${games.length} lessons, ${failures.length} with a problem, ${scrolled} scroll down; smallest target ${smallest.size} (${smallest.id})`);
    console.log(`most places: ${most.id} ${most.age} ${most.block.layout} ${most.block.slots!.length}`);
    console.log(`longest label: ${longest.id} ${longest.age} ${longest.block.type} "${labels(longest).reduce((a, b) => (b.length > a.length ? b : a))}"`);
    for (const [tag, game] of [['most', most], ['longest', longest]] as const) {
      await open(page, game);
      await page.waitForTimeout(700);
      await page.screenshot({ path: `${shots}/${tag}-${width}x${height}.png` });
    }
    console.log(failures.join('\n'));
    await page.context().close();
    expect(failures).toEqual([]);
  });
}
