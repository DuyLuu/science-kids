#!/usr/bin/env node
// Bakes the paper of the screen background (tokens `illustration.background_fiber` and
// `background_diep` over `color.role.bg_screen`) into one seamless tile, src/styles/paper.webp.
// Run again (`npm run texture`) when those tokens change; the file is committed.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { REPO_DIR, WEB_DIR, isMain } from './lib/paths.mjs';

const TILE = 256;
const OUT = join(WEB_DIR, 'src/styles/paper.webp');

export function paperSvg(tokens, size = TILE) {
  const resolve = (value) =>
    value.startsWith('{') ? resolve(value.slice(1, -1).split('.').reduce((node, k) => node[k], tokens).$value) : value;
  const layers = ['background_fiber', 'background_diep'].map((name) => tokens.illustration[name].$value);
  const filters = layers.map(({ turbulence: t, color_matrix }, i) =>
    `<filter id="f${i}" x="0" y="0" width="100%" height="100%">`
    + `<feTurbulence type="fractalNoise" baseFrequency="${t.base_frequency.join(' ')}" numOctaves="${t.octaves}" seed="${t.seed}" stitchTiles="stitch"/>`
    + `<feColorMatrix type="matrix" values="${color_matrix.join(' ')}"/></filter>`);
  const rects = layers.map((l, i) => `<rect width="${size}" height="${size}" filter="url(#f${i})" opacity="${l.opacity}"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${filters.join('')}`
    + `<rect width="${size}" height="${size}" fill="${resolve(tokens.color.role.bg_screen.$value)}"/>${rects.join('')}</svg>`;
}

if (isMain(import.meta.url)) {
  const tokens = JSON.parse(readFileSync(join(REPO_DIR, 'packages/design-tokens/tokens.json'), 'utf8'));
  const webp = await sharp(Buffer.from(paperSvg(tokens))).removeAlpha().webp({ quality: 90 }).toBuffer();
  writeFileSync(OUT, webp);
  console.log(`paper-texture: ${TILE}×${TILE}, ${(webp.length / 1024).toFixed(1)} KB → src/styles/paper.webp`);
}
