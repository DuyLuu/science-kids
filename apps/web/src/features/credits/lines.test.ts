import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import type { CreditsFile } from '../../content/types.ts';
import { creditCards, creditLines, type CreditLines } from './lines.ts';

test('our own drawing has no licence line, a composed picture no source line', () => {
  assert.equal(creditLines({ license: 'Science Kids', source: 'Science Kids' }).license, undefined);
  const lines = creditLines({ source: 'composed', changes: ['composed', 'flipped'], parts: [{ author: 'A' }] });
  assert.equal(lines.source, undefined);
  assert.deepEqual(lines.changes, ['credits.change.composed', 'credits.change.edited']);
  assert.equal(lines.parts[0]!.author, 'A');
});

const built = new URL('../../../.content/v1/credits.json', import.meta.url);
test('every CC BY picture of the build names its author and licence', { skip: !existsSync(built) }, () => {
  const { credits } = JSON.parse(readFileSync(built, 'utf8')) as CreditsFile;
  assert.ok(credits.length > 0);
  const all = (l: CreditLines): CreditLines[] => [l, ...l.parts.flatMap(all)];
  const bad = credits.filter((c) => all(creditLines(c.credit)).some((l) => l.license?.startsWith('CC BY') && !l.author));
  assert.deepEqual(bad.map((c) => c.path), []);
  assert.equal(credits.filter((c) => c.credit.license?.startsWith('CC BY') && !creditLines(c.credit).license).length, 0);
});

test('one card per source picture, with every change made to any of its files', () => {
  const cards = creditCards([
    { sha: 'a', credit: { source_url: 'u1', title: 'First', changes: ['cropped'] } },
    { sha: 'b', credit: { title: 'Drawn', license: 'Science Kids' } },
    { sha: 'c', credit: { source_url: ' u1 ', title: 'Other crop', changes: ['resized', 'cropped'] } },
    { sha: 'd', credit: { title: 'Drawn', license: 'Science Kids', changes: ['drawn'] } },
    { sha: 'e', credit: { title: 'Another', license: 'Science Kids' } },
  ]);
  assert.deepEqual(cards.map((c) => [c.id, c.files]), [['a', ['a', 'c']], ['b', ['b', 'd']], ['e', ['e']]]);
  assert.equal(cards[0]!.lines.title, 'First');
  assert.deepEqual(cards[0]!.lines.changes, ['credits.change.cropped', 'credits.change.resized']);
  assert.deepEqual(cards[1]!.lines.changes, ['credits.change.drawn']);
});

test('the build: every picture on exactly one card, no CC BY picture loses its author or licence', { skip: !existsSync(built) }, () => {
  const { credits } = JSON.parse(readFileSync(built, 'utf8')) as CreditsFile;
  const cards = creditCards(credits);
  assert.ok(cards.length < credits.length);
  const cardOf = new Map(cards.flatMap((card) => card.files.map((sha) => [sha, card] as const)));
  assert.equal(cards.reduce((n, c) => n + c.files.length, 0), credits.length);
  assert.equal(cardOf.size, new Set(credits.map((c) => c.sha)).size);
  const lost = credits.filter((entry) => {
    const own = creditLines(entry.credit);
    const card = cardOf.get(entry.sha)!.lines;
    if (own.license?.startsWith('CC BY') && (card.author !== own.author || card.license !== own.license)) return true;
    return own.parts.some((p) => p.license?.startsWith('CC BY')
      && !card.parts.some((q) => q.author === p.author && q.license === p.license));
  });
  assert.deepEqual(lost.map((c) => c.path), []);
});
