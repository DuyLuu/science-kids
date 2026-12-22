#!/usr/bin/env node
// Copies the app's art and fonts from the iOS resources into public/ (generated, gitignored), and
// writes src/ui/art-files.json (name → extension, committed so typecheck needs no sync).
//   public/art/<ImagesetName>.<svg|png>    mascot, avatars, topic art, materials
//   public/fonts/<Family>/*.ttf + OFL.txt
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { IOS_RESOURCES, WEB_DIR, isMain } from './lib/paths.mjs';

const ART_SRC = join(IOS_RESOURCES, 'Assets.xcassets/Art');
const FONT_SRC = join(IOS_RESOURCES, 'Fonts');

function imagesets(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (!entry.isDirectory()) return [];
    const path = join(dir, entry.name);
    return entry.name.endsWith('.imageset') ? [path] : imagesets(path);
  });
}

/** The imageset's SVG, else its largest scale. */
function pickImage(set) {
  const images = JSON.parse(readFileSync(join(set, 'Contents.json'), 'utf8')).images.filter((i) => i.filename);
  const svg = images.find((i) => i.filename.endsWith('.svg'));
  const best = svg ?? images.sort((a, b) => parseFloat(b.scale ?? '1') - parseFloat(a.scale ?? '1'))[0];
  if (!best) throw new Error(`sync-art: ${set} không có file hình`);
  return best.filename;
}

function copyIfChanged(from, to) {
  if (existsSync(to) && statSync(to).size === statSync(from).size && readFileSync(to).equals(readFileSync(from))) return false;
  copyFileSync(from, to);
  return true;
}

export function syncArt() {
  const artOut = join(WEB_DIR, 'public/art');
  mkdirSync(artOut, { recursive: true });
  const files = {};
  let changed = 0;
  for (const set of imagesets(ART_SRC).sort()) {
    const name = set.slice(set.lastIndexOf('/') + 1, -'.imageset'.length);
    const file = pickImage(set);
    const ext = extname(file).slice(1);
    if (files[name]) throw new Error(`sync-art: hai imageset tên ${name}`);
    files[name] = ext;
    if (copyIfChanged(join(set, file), join(artOut, `${name}.${ext}`))) changed++;
  }
  const wanted = new Set(Object.entries(files).map(([n, e]) => `${n}.${e}`));
  for (const f of readdirSync(artOut)) if (!wanted.has(f)) rmSync(join(artOut, f));

  for (const family of readdirSync(FONT_SRC, { withFileTypes: true })) {
    if (!family.isDirectory()) continue;
    const out = join(WEB_DIR, 'public/fonts', family.name);
    mkdirSync(out, { recursive: true });
    for (const f of readdirSync(join(FONT_SRC, family.name))) {
      if (copyIfChanged(join(FONT_SRC, family.name, f), join(out, f))) changed++;
    }
  }

  const manifest = `${JSON.stringify(Object.fromEntries(Object.entries(files).sort()), null, 2)}\n`;
  const manifestPath = join(WEB_DIR, 'src/ui/art-files.json');
  if (!existsSync(manifestPath) || readFileSync(manifestPath, 'utf8') !== manifest) writeFileSync(manifestPath, manifest);
  return { count: Object.keys(files).length, changed };
}

if (isMain(import.meta.url)) {
  const { count, changed } = syncArt();
  console.log(`sync-art: ${count} hình, ${changed} file đổi (public/art, public/fonts)`);
}
