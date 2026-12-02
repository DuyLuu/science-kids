#!/usr/bin/env node
// Chạy mọi case của 11 bộ vector (SK-078: bỏ build-tray; SK-080: thêm arrange-board và arrange-board-scoring; SK-101: lesson-xp)
// qua bản cài tham chiếu
// (reference-engine.mjs) và so với expected.
// Dùng: node tools/run-reference.mjs [--verbose]
// Exit 0 khi mọi case khớp, 1 khi có case lệch.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SUITES, keyPointScores, keyPointWarnings } from './reference-engine.mjs';
import { deepEqual } from './mini-json-schema.mjs';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..');
const verbose = process.argv.includes('--verbose');
const SUITE_ORDER = ['item-scoring', 'lesson-score', 'stars', 'streak', 'local-date', 'warmup-selection',
  'sort-into-groups', 'arrange-board', 'arrange-board-scoring', 'key-point-pictures', 'lesson-xp'];

let failed = 0;
let total = 0;
for (const suite of SUITE_ORDER) {
  const file = JSON.parse(readFileSync(join(dir, `${suite}.json`), 'utf8'));
  const fn = SUITES[suite];
  let pass = 0;
  for (const c of file.cases) {
    total++;
    const rules = { ...file.default_rules, ...(c.rules ?? {}) }; // gộp nông, giống jsonb ||
    let actual;
    try {
      actual = fn(structuredClone(c.input), rules);
    } catch (e) {
      actual = { exception: e.message };
    }
    if (deepEqual(actual, c.expected)) {
      pass++;
      if (verbose) console.log(`  ok   ${c.id}`);
    } else {
      failed++;
      console.log(`  FAIL ${c.id}\n       expected ${JSON.stringify(c.expected)}\n       actual   ${JSON.stringify(actual)}`);
    }
  }
  console.log(`${suite.padEnd(22)} ${pass}/${file.cases.length} khớp`);
}
console.log(failed === 0 ? `\nOK: ${total}/${total} case khớp bản cài tham chiếu` : `\nLỖI: ${failed}/${total} case lệch`);

// derived.key_point_scores là ma trận điểm bước 2 (số từ chung), tính lại bằng bản cài tham chiếu.
// Đây là số mà cờ --key-points của content-cli phải in và là cơ sở của cảnh báo key_point_picture (SK-069 mục 7).
{
  const file = JSON.parse(readFileSync(join(dir, 'key-point-pictures.json'), 'utf8'));
  let bad = 0;
  for (const c of file.cases) {
    const want = keyPointScores(c.input.key_points, c.input.groups);
    if (!deepEqual(c.derived?.key_point_scores, want)) {
      bad++;
      failed++;
      console.log(`  ĐIỂM ${c.id}: derived.key_point_scores ghi ${JSON.stringify(c.derived?.key_point_scores)}, tính lại ra ${JSON.stringify(want)}`);
    }
  }
  console.log(bad === 0
    ? `key-point-pictures   ${file.cases.length}/${file.cases.length} ma trận điểm khớp`
    : `LỖI: ${bad} case có ma trận điểm lệch`);

  // Cảnh báo key_point_picture (SK-069 mục 7, Quyết định 5 và 8). Case nào ghi derived.key_point_warnings
  // thì phải khớp; các case khác chỉ in ra, để dev viết unit test TypeScript theo cùng một oracle.
  let badWarn = 0;
  const fires = [];
  for (const c of file.cases) {
    const want = keyPointWarnings(c.input.key_points, c.input.groups);
    const n = c.id.slice(-3);
    if (want.no_shared_words.length) fires.push(`${n} no_shared_words ý ${want.no_shared_words.join(',')}`);
    for (const s of want.same_best_group) fires.push(`${n} same_best_group ô ${s.group} ← ý ${s.key_points.join(',')}`);
    if (c.derived?.key_point_warnings && !deepEqual(c.derived.key_point_warnings, want)) {
      badWarn++;
      failed++;
      console.log(`  CẢNH BÁO ${c.id}: derived.key_point_warnings ghi ${JSON.stringify(c.derived.key_point_warnings)}, tính lại ra ${JSON.stringify(want)}`);
    }
  }
  const pinned = file.cases.filter((c) => c.derived?.key_point_warnings).length;
  console.log(badWarn === 0
    ? `key-point-pictures   ${pinned} case ghim cảnh báo, khớp; chỉ số ý tính từ 0 — nổ ở: ${fires.join(' · ')}`
    : `LỖI: ${badWarn} case có cảnh báo lệch`);
}

// Độ nhạy ngưỡng: case nào ra kết quả khác nhau giữa 4/6 (PRD) và 5/6 (đề xuất) thì phải ghim
// rules.pass_threshold, để khi Duy đổi default_rules thì case đó không âm thầm đổi nghĩa.
const THRESHOLDS = [{ num: 4, den: 6 }, { num: 5, den: 6 }];
let unpinned = 0;
let probed = 0;
for (const suite of SUITE_ORDER) {
  const file = JSON.parse(readFileSync(join(dir, `${suite}.json`), 'utf8'));
  for (const c of file.cases) {
    if (c.rules?.pass_threshold) continue;
    probed++;
    const outs = THRESHOLDS.map((t) => {
      try { return SUITES[suite](structuredClone(c.input), { ...file.default_rules, ...(c.rules ?? {}), pass_threshold: t }); } catch (e) { return { exception: e.message }; }
    });
    if (!deepEqual(outs[0], outs[1])) {
      unpinned++;
      console.log(`  GHIM ${c.id}: 4/6 ra ${JSON.stringify(outs[0])}, 5/6 ra ${JSON.stringify(outs[1])} → ghi rules.pass_threshold`);
    }
  }
}
console.log(unpinned === 0
  ? `OK: ${probed} case không ghim pass_threshold đều cho cùng kết quả ở 4/6 và 5/6`
  : `LỖI: ${unpinned} case phụ thuộc ngưỡng mà chưa ghim pass_threshold`);
process.exit(failed === 0 && unpinned === 0 ? 0 : 1);
