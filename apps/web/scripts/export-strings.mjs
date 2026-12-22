#!/usr/bin/env node
// apps/ios/ScienceKids/Resources/Localizable.xcstrings → src/i18n/generated/strings.json
//
//   node scripts/export-strings.mjs            write
//   node scripts/export-strings.mjs --check    exit 1 and name the keys that differ
//   options: --in <xcstrings> --out <json>
//
// Web form of a key: the format specifiers are dropped ("badges.badge.done %lld" →
// "badges.badge.done"). Of a value: `%@` / `%lld` / `%2$lld` become `{0}`, `{1}`…, `%%` becomes
// `%`; a plural becomes { text, plurals: { <name>: { arg, one, other } } } where `text` holds
// `{<name>}`.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { IOS_RESOURCES, WEB_DIR, isMain } from './lib/paths.mjs';

const DEFAULT_IN = join(IOS_RESOURCES, 'Localizable.xcstrings');
const DEFAULT_OUT = join(WEB_DIR, 'src/i18n/generated/strings.json');
const SPEC = /%(?:%|(?:(\d+)\$)?(?:lld|ld|d|@))/g;
const KEY_SPEC = / %(?:lld|ld|d|@)/g;

export const webKey = (key) => key.replace(KEY_SPEC, '');

/** `%…` → `{n}`; specifiers without a position take the next one. `plural` is `%arg` inside a substitution. */
function convert(value, where, plural) {
  if (/[{}]/.test(value)) throw new Error(`${where}: chuỗi có ngoặc nhọn, trùng với cú pháp tham số web`);
  let next = 0;
  const out = value
    .replace(/%#@(\w+)@/g, '{$1}')
    .replaceAll('%arg', plural === undefined ? '%arg' : `{${plural}}`)
    .replace(SPEC, (m, position) => (m === '%%' ? '%' : `{${position ? Number(position) - 1 : next++}}`));
  if (/%(arg|[0-9]*\$?[@a-z])/i.test(out.replace(/\{\d+\}%/g, ''))) throw new Error(`${where}: còn định dạng chưa đổi được: ${value}`);
  return out;
}

function forms(variations, where, arg) {
  const plural = variations?.plural;
  if (!plural?.other) throw new Error(`${where}: chỉ hỗ trợ plural có "other"`);
  return { arg, ...Object.fromEntries(Object.entries(plural).map(([k, v]) => [k, convert(v.stringUnit.value, where, arg)])) };
}

export function convertLocalization(key, loc, where) {
  if (loc.substitutions) {
    const plurals = {};
    for (const [name, sub] of Object.entries(loc.substitutions)) plurals[name] = forms(sub.variations, where, sub.argNum - 1);
    return { text: convert(loc.stringUnit.value, where), plurals };
  }
  if (loc.variations) {
    // A top-level plural counts the first integer argument of the key.
    const specs = key.match(/%(?:lld|ld|d|@)/g) ?? [];
    const arg = specs.findIndex((s) => s !== '%@');
    if (arg < 0) throw new Error(`${where}: plural nhưng khoá không có tham số số`);
    return { text: '{count}', plurals: { count: forms(loc.variations, where, arg) } };
  }
  if (!loc.stringUnit) throw new Error(`${where}: không có stringUnit`);
  return convert(loc.stringUnit.value, where);
}

export function convertCatalog(catalog) {
  const out = {};
  for (const [key, entry] of Object.entries(catalog.strings)) {
    const web = webKey(key);
    if (web.includes('%')) throw new Error(`${key}: khoá có định dạng lạ`);
    if (web in out) throw new Error(`${key}: trùng khoá web ${web}`);
    out[web] = {};
    for (const lang of ['en', 'vi']) {
      const loc = entry.localizations?.[lang];
      if (!loc) throw new Error(`${key}: thiếu ${lang}`);
      out[web][lang] = convertLocalization(key, loc, `${key} [${lang}]`);
    }
  }
  return out;
}

const serialize = (strings) =>
  `{\n${Object.keys(strings).sort().map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(strings[k])}`).join(',\n')}\n}\n`;

function main(argv) {
  const option = (name, fallback) => {
    const i = argv.indexOf(name);
    return i < 0 ? fallback : resolve(argv[i + 1]);
  };
  const out = option('--out', DEFAULT_OUT);
  const strings = convertCatalog(JSON.parse(readFileSync(option('--in', DEFAULT_IN), 'utf8')));
  const text = serialize(strings);
  const before = existsSync(out) ? readFileSync(out, 'utf8') : null;
  const count = Object.keys(strings).length;

  if (!argv.includes('--check')) {
    if (before !== text) {
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(out, text);
    }
    console.log(`export-strings: ${count} khoá, ${before === text ? 'không đổi' : 'đã ghi'}`);
    return 0;
  }
  if (before === text) {
    console.log(`export-strings --check: ${count} khoá khớp xcstrings.`);
    return 0;
  }
  const old = before ? JSON.parse(before) : {};
  console.error('export-strings --check: strings.json lệch với Localizable.xcstrings.');
  for (const k of new Set([...Object.keys(old), ...Object.keys(strings)])) {
    if (JSON.stringify(old[k]) !== JSON.stringify(strings[k])) console.error(`  lệch: ${k}`);
  }
  console.error('Chạy: cd apps/web && npm run strings');
  return 1;
}

if (isMain(import.meta.url)) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (error) {
    console.error(`export-strings: ${error.message}`);
    process.exitCode = 1;
  }
}
