// Tests for scripts/export-css.mjs (SK-200). Run: npm test
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { DEFAULT_OUT, DEFAULT_TOKENS, HEADER, TokenError, diffAgainst, generateCss } from '../scripts/export-css.mjs';

const SCRIPT = fileURLToPath(new URL('../scripts/export-css.mjs', import.meta.url));
const tokens = () => JSON.parse(readFileSync(DEFAULT_TOKENS, 'utf8'));
const run = (...args) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });

test('committed tokens.css is up to date and deterministic', () => {
  const { text } = generateCss(tokens());
  assert.equal(text, generateCss(tokens()).text);
  assert.equal(readFileSync(DEFAULT_OUT, 'utf8'), text);
  assert.equal(text.split('\n')[0], HEADER);
});

test('mapping samples', () => {
  const { text } = generateCss(tokens());
  for (const line of [
    '--sk-color-palette-do-son: #A93A27;',
    '--sk-color-role-action-primary: var(--sk-color-palette-do-son);',
    '--sk-radius-discoverer: 10px;',
    '--sk-touch-target-explorer: 72px;',
    '--sk-motion-stagger-step: 60ms;',
    '--sk-shape-tilt-stamp: -8deg;',
    '--sk-typography-reading-size: 1.0625rem;',
    '--sk-typography-title-family: var(--sk-font-family-display);',
    '--sk-shadow-paper-1: 0 1px 2px 0 color-mix(in srgb, var(--sk-color-palette-muc-bong) 25%, transparent);',
  ]) assert.ok(text.includes(line), line);
  assert.match(text, /@keyframes sk-lay \{/);
  assert.match(text, /@media \(prefers-reduced-motion: no-preference\) \{\n\s+\.sk-motion-/);
  assert.match(text, /\[data-age="explorer"\] \{\n\s+--sk-age-radius: var\(--sk-radius-explorer\);/);
});

test('every leaf except svgFilter gets at least one variable', () => {
  const t = tokens();
  const { declarations } = generateCss(t);
  const names = [...declarations.keys()];
  const walk = (node, path) => {
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith('$')) continue;
      const p = [...path, k];
      if (!('$value' in v)) walk(v, p);
      else if (v.$type !== 'svgFilter') {
        const name = `--sk-${p.join('-').replace(/_/g, '-')}`;
        assert.ok(names.some((n) => n === name || n.startsWith(`${name}-`)), name);
      }
    }
  };
  walk(t, []);
});

test('new groups and unknown types need no change in the script', () => {
  const t = tokens();
  t.layout.web = { max_width: { $value: 1280, $type: 'dimension' } };
  t.focus = {
    ring: { $value: { width: 3, offset: 2, color: '{color.palette.cham}', style: 'solid' }, $type: 'outline' },
    hover_lift: { $value: 2, $type: 'dimension' },
  };
  const { text } = generateCss(t);
  for (const line of [
    '--sk-layout-web-max-width: 1280px;',
    '--sk-focus-ring-width: 3px;',
    '--sk-focus-ring-offset: 2px;',
    '--sk-focus-ring-color: var(--sk-color-palette-cham);',
    '--sk-focus-ring-style: solid;',
    '--sk-focus-hover-lift: 2px;',
  ]) assert.ok(text.includes(line), line);
});

test('bad input names the token', () => {
  const t = tokens();
  t.color.role.link.$value = '{color.palette.khong_co}';
  assert.throws(() => generateCss(t), (e) => e instanceof TokenError && /color\.role\.link/.test(e.message));
});

test('diff names only what changed', () => {
  const t = tokens();
  t.radius.discoverer.$value = 11;
  const d = diffAgainst(generateCss(tokens()).text, generateCss(t));
  assert.deepEqual(d, { changed: ['--sk-radius-discoverer'], added: [], removed: [] });
});

test('CLI --check: 0 on the real file, 1 on a changed token', () => {
  assert.equal(run('--check').status, 0);
  const dir = mkdtempSync(join(tmpdir(), 'sk200-'));
  const t = tokens();
  t.color.palette.diep.$value = '#F0E6CE';
  writeFileSync(join(dir, 'tokens.json'), JSON.stringify(t));
  const bad = run('--check', '--tokens', join(dir, 'tokens.json'));
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /lệch: --sk-color-palette-diep\n/);
});
