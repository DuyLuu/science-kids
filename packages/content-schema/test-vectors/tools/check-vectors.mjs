#!/usr/bin/env node
// Kiểm hình dạng và nhất quán của bộ test vector SK-003. Không chạy luật chấm: phần đó ở run-reference.mjs.
//
// Dùng (từ packages/content-schema):
//   node test-vectors/tools/check-vectors.mjs              kiểm tất cả
//   node test-vectors/tools/check-vectors.mjs --coverage   in thêm bảng "tình huống bắt buộc → case"
//   node test-vectors/tools/check-vectors.mjs --no-os-date bỏ bước đối chiếu với lệnh `date` (máy không có date)
// Exit 0 khi sạch, 1 khi có lỗi, 2 khi sai cách gọi.
//
// Chạy được không cần npm install. Khi có node_modules của packages/content-schema thì chạy thêm:
//   - Ajv 2020 trên vector.schema.json (phải cùng kết luận với mini-json-schema.mjs);
//   - Ajv trên schema/quiz-item.schema.json của SK-001 với từng item của item-scoring sau khi điền
//     chữ giữ chỗ cho các trường không phải đáp án (để chắc item là một câu SK-001 hợp lệ).

import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createValidator, deepEqual } from './mini-json-schema.mjs';
import { addDays, calendarLabel, dayDiff, isValidDate, isoWeek, localDate } from './calendar.mjs';

const TOOLS = dirname(fileURLToPath(import.meta.url));
const DIR = join(TOOLS, '..');
const PKG = join(DIR, '..');
const REPO = join(PKG, '..', '..');
const TICKET = join(REPO, 'docs', 'backlog', 'SK-003-scoring-test-vectors-v1.md');
const TICKET_SK071 = join(REPO, 'docs', 'backlog', 'SK-071-explorer-play-sort-into-groups.md');
const TICKET_SK080 = join(REPO, 'docs', 'backlog', 'SK-080-arrange-board-and-thinking-tool.md');
// SK-078 (28/11): bộ build-tray đã xoá, nên cũng không còn bước đối chiếu block khay với fixture bài 1
// (bài 1 nay là bài không có Chơi) và không còn mã quyết định SK-012/T1–T4.

const args = process.argv.slice(2);
const KNOWN_FLAGS = new Set(['--coverage', '--no-os-date']);
for (const a of args) {
  if (!KNOWN_FLAGS.has(a)) {
    console.error(`Không hiểu tham số ${a}. Dùng: node test-vectors/tools/check-vectors.mjs [--coverage] [--no-os-date]`);
    process.exit(2);
  }
}
const SHOW_COVERAGE = args.includes('--coverage');
const USE_OS_DATE = !args.includes('--no-os-date');

// ------------------------------------------------------------------ bảng của ticket SK-003
// Tên hàm, số case tối thiểu (bảng Phạm vi) và nơi chạy (tiêu chí nghiệm thu, gạch README).
const SUITES = {
  'item-scoring': { fn: 'score_item', min: 20, platforms: ['app'] },
  'lesson-score': { fn: 'score_lesson', min: 6, platforms: ['app', 'server'] },
  stars: { fn: 'compute_stars', min: 12, platforms: ['app', 'server'] },
  streak: { fn: 'compute_streak', min: 14, platforms: ['app', 'server'] },
  'local-date': { fn: 'local_date', min: 5, platforms: ['app', 'server'] },
  'warmup-selection': { fn: 'select_warmup', min: 10, platforms: ['server', 'app_offline'] },
  // build-tray (SK-012, SK-072) bỏ ở SK-078 (28/11): khay rút khỏi gói và app (dev sửa tối thiểu, tester rà lại).
  // SK-071 phạm vi tester: ít nhất 12 case cho Chơi Explorer "xếp vào giỏ".
  'sort-into-groups': { fn: 'sort_into_groups', min: 12, platforms: ['app'] },
  // SK-080 đợt 0, phạm vi tester: ít nhất 15 case cho arrange_board (Chơi và câu quiz, bốn layout của đợt 1).
  'arrange-board': { fn: 'arrange_board', min: 15, platforms: ['app'] },
  // SK-080 đợt 1: chỗ nối hai tầng chấm của câu quiz arrange_board (bảng → score_item), ít nhất 5 case.
  'arrange-board-scoring': { fn: 'score_arrange_item', min: 5, platforms: ['app'] },
  // SK-069 mục 7: ít nhất 8 case; chạy ở app (Swift KeyPointPictures.match) và ở tools (TypeScript của content-cli).
  'key-point-pictures': { fn: 'key_point_pictures', min: 8, platforms: ['app', 'tools'] },
  // SK-101: XP của một lượt học, có XP nỗ lực của câu hỏi mở (không vào sao); ít nhất 6 case, chạy ở app.
  'lesson-xp': { fn: 'compute_xp', min: 6, platforms: ['app'] },
};
const REQUIRED_FILES = [...Object.keys(SUITES).map((s) => `${s}.json`), 'vector.schema.json', 'README.md'];
// D1–D6 của PM (ticket), T1–T6 của tester (ghi trong ticket, mục "Quyết định đã ghi").
const KNOWN_DECISIONS = [
  ...['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6'].map((d) => `SK-003/${d}`),
  // tester, mục "Vector xếp vào giỏ" của SK-071: T1–T4 bước 1, T5–T8 chế độ "từng giỏ một" (bước 2).
  // Cả tám đã chốt nên 34 case là confirmed và không ghi decision; danh sách giữ cho case proposed về sau.
  ...['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8'].map((d) => `SK-071/${d}`),
  // tester, mục "Vector đợt 0 (tester 29/11)" của SK-080: T1–T11, hình dạng và luật tạm của arrange_board.
  // Dev chốt ở đợt 1 (29/11): cả 37 case là confirmed, không ghi decision; danh sách giữ cho case proposed về sau.
  // T12 (đợt 1, 29/11): câu arrange_board của Explorer chạy one_slot_at_a_time nên tries luôn 0 và
  // ghép hai tầng ra no_tries; luật tính điểm cho câu Explorer chưa chốt (dev/PM).
  ...['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'].map((d) => `SK-080/${d}`),
];
// Khoá rules được phép ghi lại đúng bằng default_rules: case nào phụ thuộc ngưỡng 4/6 hay 5/6 thì ghim
// pass_threshold, để khi Duy đổi default_rules thì case đó không âm thầm đổi nghĩa.
const PINNABLE_RULES = new Set(['pass_threshold']);
const SLOT_ORDER = ['recent', 'week', 'month', 'fill', 'recent_second', 'prior_knowledge']; // T6
const SK001_FORMATS = ['single_choice', 'multi_choice', 'true_false', 'fill_blank_bank', 'order_sequence', 'picture_bar_chart'];
const VI_CHARS = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
// arrange-board-scoring đứng TRƯỚC arrange-board để "arrange-board-scoring-001" không khớp nửa chừng.
const CASE_REF = /\b(item-scoring|lesson-score|stars|streak|local-date|warmup-selection|sort-into-groups|arrange-board-scoring|arrange-board|key-point-pictures|lesson-xp)-\d{3}\b/g;

// ------------------------------------------------------------------ báo lỗi
const errors = [];
const warnings = [];
const err = (file, pointer, message) => errors.push(`${file} ${pointer || '/'} ${message}`);
const warn = (message) => warnings.push(message);
const steps = [];
const step = (name, detail) => steps.push(`  ${name.padEnd(42)} ${detail}`);
// Dữ liệu sai hình dạng có thể làm một bước kiểm sau ném lỗi; báo thành một dòng lỗi thay vì stack trace.
const safely = (file, pointer, fn) => {
  try { fn(); } catch (e) { err(file, pointer, `không kiểm tiếp được (${e.message}); sửa lỗi hình dạng ở trên trước`); }
};

// ------------------------------------------------------------------ 1. đủ file
const missing = REQUIRED_FILES.filter((f) => !existsSync(join(DIR, f)));
for (const f of missing) err(f, '', 'thiếu file (bảng Phạm vi của SK-003)');
const extra = readdirSync(DIR).filter((f) => f.endsWith('.json') && !REQUIRED_FILES.includes(f));
for (const f of extra) err(f, '', 'file .json lạ: mỗi file vector phải là một bộ trong bảng của SK-003');
step(`Đủ ${REQUIRED_FILES.length} file của bảng Phạm vi`, `${REQUIRED_FILES.length - missing.length}/${REQUIRED_FILES.length}`);

const vectorSchema = JSON.parse(readFileSync(join(DIR, 'vector.schema.json'), 'utf8'));
const files = {};
for (const suite of Object.keys(SUITES)) {
  const name = `${suite}.json`;
  if (!existsSync(join(DIR, name))) continue;
  try {
    files[suite] = JSON.parse(readFileSync(join(DIR, name), 'utf8'));
  } catch (e) {
    err(name, '', `JSON không hợp lệ: ${e.message}`);
  }
}

// ------------------------------------------------------------------ 2. đúng vector.schema.json (mini + Ajv)
const mini = createValidator(vectorSchema);
let ajvVector = null;
let Ajv2020 = null;
try {
  Ajv2020 = (await import('ajv/dist/2020.js')).default;
  const ajv = new Ajv2020({ allErrors: true, strict: true, strictTypes: false, strictRequired: false });
  ajvVector = ajv.compile(vectorSchema);
} catch (e) {
  if (Ajv2020) err('vector.schema.json', '', `Ajv không biên dịch được schema: ${e.message}`);
  else warn('Không có Ajv (chưa npm install trong packages/content-schema): chỉ chạy mini-json-schema, bỏ bước kiểm SK-001 bằng Ajv.');
}
let schemaOk = 0;
for (const [suite, data] of Object.entries(files)) {
  const name = `${suite}.json`;
  const miniErrs = mini(data);
  for (const e of miniErrs) err(name, e.path, e.message);
  if (ajvVector) {
    const ajvOk = ajvVector(data);
    if (ajvOk !== (miniErrs.length === 0)) {
      err(name, '', `parity: Ajv ${ajvOk ? 'nhận' : 'từ chối'} nhưng mini-json-schema ${miniErrs.length ? 'từ chối' : 'nhận'}`
        + (ajvOk ? '' : ` (Ajv: ${ajvVector.errors.slice(0, 3).map((x) => `${x.instancePath} ${x.message}`).join('; ')})`));
    }
  }
  if (data.$schema !== './vector.schema.json') err(name, '/$schema', 'phải là "./vector.schema.json" để editor gợi ý được');
  if (data.suite !== suite) err(name, '/suite', `phải trùng tên file (${suite})`);
  if (miniErrs.length === 0) schemaOk++;
}
step('Đúng vector.schema.json', `${schemaOk}/${Object.keys(files).length} file`
  + (ajvVector ? ' (mini-json-schema và Ajv 2020 cùng kết luận)' : ' (chỉ mini-json-schema)'));

// ------------------------------------------------------------------ 3. đầu file: hàm, nơi chạy, số case, default_rules
let defaultRef = null;
for (const [suite, data] of Object.entries(files)) {
  const name = `${suite}.json`;
  const spec = SUITES[suite];
  if (typeof data.function !== 'string' || !data.function.startsWith(`${spec.fn}(`)) {
    err(name, '/function', `phải bắt đầu bằng "${spec.fn}(" theo bảng của SK-003`);
  }
  if (!deepEqual([...(data.platforms ?? [])].sort(), [...spec.platforms].sort())) {
    err(name, '/platforms', `phải là ${JSON.stringify(spec.platforms)} theo SK-003, đang là ${JSON.stringify(data.platforms)}`);
  }
  if ((data.cases?.length ?? 0) < spec.min) err(name, '/cases', `cần ít nhất ${spec.min} case, đang có ${data.cases?.length ?? 0}`);
  if (defaultRef === null) defaultRef = { suite, rules: data.default_rules };
  else if (!deepEqual(data.default_rules, defaultRef.rules)) {
    err(name, '/default_rules', `khác default_rules của ${defaultRef.suite}.json; mọi file phải dùng cùng một bản sao`);
  }
}
const counts = Object.entries(files).map(([s, d]) => `${s} ${d.cases?.length ?? 0}/${SUITES[s].min}`);
step('Số case ≥ tối thiểu', counts.join(' · '));
step('default_rules giống nhau ở mọi file', defaultRef ? 'có' : 'không đọc được');

// ------------------------------------------------------------------ 4. từng case: id, mô tả, decision, rules
const ticketTexts = {
  'SK-003': existsSync(TICKET) ? readFileSync(TICKET, 'utf8') : null,
  'SK-071': existsSync(TICKET_SK071) ? readFileSync(TICKET_SK071, 'utf8') : null,
  'SK-080': existsSync(TICKET_SK080) ? readFileSync(TICKET_SK080, 'utf8') : null,
};
for (const [k, v] of Object.entries(ticketTexts)) if (!v) warn(`Không thấy ticket ${k}: bỏ bước đối chiếu decision của ${k} với ticket.`);
const allIds = new Set();
const usedDecisions = new Set();
for (const [suite, data] of Object.entries(files)) {
  const name = `${suite}.json`;
  let prevNum = 0;
  (data.cases ?? []).forEach((c, i) => {
    const p = `/cases/${i}`;
    const m = new RegExp(`^${suite}-(\\d{3})$`).exec(c.id ?? '');
    if (!m) err(name, `${p}/id`, `id phải có dạng ${suite}-NNN, đang là ${JSON.stringify(c.id)}`);
    else {
      const n = Number(m[1]);
      if (n <= prevNum) err(name, `${p}/id`, `${c.id} không tăng dần (case trước là số ${String(prevNum).padStart(3, '0')})`);
      prevNum = Math.max(prevNum, n);
    }
    if (allIds.has(c.id)) err(name, `${p}/id`, `id ${c.id} bị trùng`);
    allIds.add(c.id);

    const d = c.description ?? '';
    if (d.trim().length < 40) err(name, `${p}/description`, 'mô tả quá ngắn: cần nêu luật đang kiểm và vì sao ra expected');
    if (!VI_CHARS.test(d)) err(name, `${p}/description`, 'mô tả phải viết bằng tiếng Việt có dấu');

    for (const ref of [].concat(c.decision ?? [])) {
      usedDecisions.add(ref);
      if (!KNOWN_DECISIONS.includes(ref)) err(name, `${p}/decision`, `${ref} không có trong danh sách quyết định (SK-003, SK-071)`);
    }
    if (c.status === 'proposed' && c.decision === undefined) err(name, `${p}/decision`, 'case proposed phải có decision');
    if (c.status === 'confirmed' && c.decision !== undefined) err(name, `${p}/decision`, 'case confirmed không được có decision: đã chốt thì xoá decision, chưa chốt thì để proposed');

    for (const [k, v] of Object.entries(c.rules ?? {})) {
      const def = data.default_rules?.[k];
      if (deepEqual(v, def) && !PINNABLE_RULES.has(k)) {
        err(name, `${p}/rules/${k}`, 'bằng default_rules: rules của case chỉ ghi phần khác mặc định');
      }
    }
  });
}
for (const ref of usedDecisions) {
  const [tk, code] = ref.split('/');
  if (ticketTexts[tk] && !new RegExp(`\\*\\*${code} ·`).test(ticketTexts[tk])) {
    err(tk, '', `decision ${ref} được dùng trong vector nhưng ticket chưa ghi "**${code} · …**"`);
  }
}
step('id duy nhất, đúng tiền tố, tăng dần', `${allIds.size} id`);
step('decision có trong ticket', `${usedDecisions.size} mã: ${[...usedDecisions].sort().map((r) => r.replace(/^SK-0*/, '')).join(', ')}`);

// Tham chiếu case trong mô tả và notes phải trỏ tới case có thật.
for (const [suite, data] of Object.entries(files)) {
  const texts = [...(data.notes ?? []).map((t, i) => [`/notes/${i}`, t]), ...(data.cases ?? []).map((c, i) => [`/cases/${i}/description`, c.description ?? ''])];
  for (const [p, t] of texts) {
    for (const ref of t.match(CASE_REF) ?? []) if (!allIds.has(ref)) err(`${suite}.json`, p, `nhắc tới ${ref} nhưng không có case này`);
  }
}

// ------------------------------------------------------------------ 5. ngày, thứ, tuần ISO bằng công cụ
// Hai nguồn độc lập: Node (calendar.mjs, Intl/ICU) và lệnh `date` của hệ điều hành (BSD hoặc GNU).
const osDate = (() => {
  if (!USE_OS_DATE) return null;
  const run = (argv, env = {}) => {
    const r = spawnSync('date', argv, { encoding: 'utf8', env: { ...process.env, LC_ALL: 'C', ...env } });
    return r.status === 0 ? r.stdout.trim() : null;
  };
  if (run(['-j', '-f', '%Y-%m-%d', '2026-12-31', '+%a %G-W%V']) === 'Thu 2026-W53') {
    return {
      kind: 'BSD',
      label: (d) => run(['-j', '-f', '%Y-%m-%d', d, '+%a %G-W%V']),
      local: (epoch, tz) => run(['-r', String(epoch), '+%Y-%m-%d'], { TZ: tz }),
    };
  }
  if (run(['-d', '2026-12-31', '+%a %G-W%V']) === 'Thu 2026-W53') {
    return {
      kind: 'GNU',
      label: (d) => run(['-d', d, '+%a %G-W%V']),
      local: (epoch, tz) => run(['-d', `@${epoch}`, '+%Y-%m-%d'], { TZ: tz }),
    };
  }
  warn('Không chạy được lệnh `date` (BSD hoặc GNU): chỉ đối chiếu bằng Node.');
  return null;
})();
const epochOf = (ts) => Math.floor(Date.parse(ts) / 1000);
let calendarChecked = 0;
let localChecked = 0;
let osChecked = 0;

function checkLocal(name, pointer, ts, tz, want) {
  localChecked++;
  const node = localDate(ts, tz);
  if (node !== want) err(name, pointer, `local_date(${ts}, ${tz}) theo Node là ${node}, vector ghi ${want}`);
  if (osDate) {
    osChecked++;
    const os = osDate.local(epochOf(ts), tz);
    if (os !== want) err(name, pointer, `local_date(${ts}, ${tz}) theo lệnh date là ${os}, vector ghi ${want}`);
  }
}

for (const [suite, data] of Object.entries(files)) {
  const name = `${suite}.json`;
  const tz = data.context?.timezone;
  (data.cases ?? []).forEach((c, i) => safely(name, `/cases/${i}`, () => {
    const p = `/cases/${i}`;
    // Mọi chuỗi ngày trong input/expected phải là ngày có thật (pattern không bắt được 2026-02-30).
    const walk = (x, path) => {
      if (typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x) && !isValidDate(x)) err(name, path, `ngày không có thật: ${x}`);
      if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) walk(v, `${path}/${k}`);
    };
    walk(c.input, `${p}/input`);
    walk(c.expected, `${p}/expected`);

    for (const [d, label] of Object.entries(c.derived?.calendar ?? {})) {
      calendarChecked++;
      const node = calendarLabel(d);
      if (node !== label) err(name, `${p}/derived/calendar/${d}`, `Node tính ${node}, vector ghi ${label}`);
      if (osDate) {
        osChecked++;
        const os = osDate.label(d);
        if (os !== label) err(name, `${p}/derived/calendar/${d}`, `lệnh date ra ${os}, vector ghi ${label}`);
      }
    }
    if (c.derived?.ages) {
      const hist = c.input?.history ?? [];
      const want = Object.fromEntries(hist.map((h) => [h.lesson_id, dayDiff(h.last_completed_date, c.input.today)]));
      if (!deepEqual(c.derived.ages, want)) err(name, `${p}/derived/ages`, `tính lại ra ${JSON.stringify(want)}, vector ghi ${JSON.stringify(c.derived.ages)}`);
    } else if (suite === 'warmup-selection' && (c.input?.history ?? []).length > 0) {
      err(name, `${p}/derived`, 'case có history phải ghi derived.ages để người đọc kiểm');
    }

    if (suite === 'stars') {
      if (!tz) err(name, '/context/timezone', 'stars cần context.timezone để kiểm local_date');
      else (c.input?.attempts ?? []).forEach((a, j) => {
        if (a.completed_at) checkLocal(name, `${p}/input/attempts/${j}/local_date`, a.completed_at, tz, a.local_date);
      });
    }
    if (suite === 'warmup-selection') {
      if (!tz) err(name, '/context/timezone', 'warmup-selection cần context.timezone để kiểm last_completed_date');
      else (c.input?.history ?? []).forEach((h, j) => {
        checkLocal(name, `${p}/input/history/${j}/last_completed_date`, h.last_completed_at, tz, h.last_completed_date);
      });
    }
    if (suite === 'local-date' && c.input) {
      checkLocal(name, `${p}/expected`, c.input.completed_at, c.input.timezone, c.expected);
    }
  }));
}

// Thứ trong mô tả ("thứ Hai 02/11", "Chủ nhật 03/01/2027") phải đúng lịch.
const VI_WEEKDAY = { 'thứ hai': 'Mon', 'thứ ba': 'Tue', 'thứ tư': 'Wed', 'thứ năm': 'Thu', 'thứ sáu': 'Fri', 'thứ bảy': 'Sat', 'chủ nhật': 'Sun' };
const WEEKDAY_IN_TEXT = /(thứ Hai|thứ Ba|thứ Tư|thứ Năm|thứ Sáu|thứ Bảy|Chủ nhật)\s+(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?/giu;
let weekdayMentions = 0;
for (const [suite, data] of Object.entries(files)) {
  (data.cases ?? []).forEach((c, i) => {
    const dates = new Set(JSON.stringify([c.input, c.expected, c.derived ?? {}]).match(/\d{4}-\d{2}-\d{2}/g) ?? []);
    for (const m of (c.description ?? '').matchAll(WEEKDAY_IN_TEXT)) {
      const mmdd = `${m[3].padStart(2, '0')}-${m[2].padStart(2, '0')}`;
      const years = m[4] ? [m[4]] : [...new Set([...dates].filter((d) => d.endsWith(mmdd)).map((d) => d.slice(0, 4)))];
      if (years.length !== 1) {
        err(`${suite}.json`, `/cases/${i}/description`, `"${m[0]}": không suy ra được năm từ ngày trong case, ghi rõ năm`);
        continue;
      }
      weekdayMentions++;
      const date = `${years[0]}-${mmdd}`;
      const want = VI_WEEKDAY[m[1].toLowerCase()];
      if (!isValidDate(date) || calendarLabel(date).slice(0, 3) !== want) {
        err(`${suite}.json`, `/cases/${i}/description`, `"${m[0]}": ${date} là ${isValidDate(date) ? calendarLabel(date) : 'ngày không có thật'}`);
      }
    }
  });
}
step('Thứ và tuần ISO (derived.calendar)', `${calendarChecked} ngày`);
step('local_date (stars, warmup, local-date)', `${localChecked} thời điểm`);
step('Thứ nhắc trong mô tả', `${weekdayMentions} chỗ`);
step('Đối chiếu với lệnh date của hệ điều hành', osDate ? `${osChecked} lần gọi date (${osDate.kind})` : 'bỏ qua');

// ------------------------------------------------------------------ 6. item-scoring dùng đúng tên trường SK-001
const sk001Path = join(PKG, 'schema', 'quiz-item.schema.json');
let contractChecked = 0;
let hydratedChecked = 0;
if (!existsSync(sk001Path)) {
  err('item-scoring.json', '', `không thấy ${relative(PKG, sk001Path)} (SK-001) để đối chiếu tên trường`);
} else if (files['item-scoring']) {
  const qs = JSON.parse(readFileSync(sk001Path, 'utf8'));
  const defs = qs.$defs;
  const deref = (s) => {
    let node = s;
    while (node && node.$ref && node.$ref.startsWith('#/$defs/')) {
      const own = { ...node };
      delete own.$ref;
      const target = defs[node.$ref.slice('#/$defs/'.length)];
      // Gộp properties của def được $ref (QuizBase) với properties riêng.
      node = { ...target, ...own, properties: { ...(target.properties ?? {}), ...(own.properties ?? {}) } };
      if (target.$ref) node.$ref = target.$ref; else delete node.$ref;
    }
    return node;
  };
  const formatDef = {};
  for (const branch of defs.QuizItem.allOf) formatDef[branch.if.properties.format.const] = deref(branch.then);
  const missingFormats = SK001_FORMATS.filter((f) => !formatDef[f]);
  for (const f of missingFormats) err('item-scoring.json', '', `SK-001 không còn format ${f}`);

  const checkFields = (obj, schema, path, name) => {
    const props = schema.properties ?? {};
    for (const [k, v] of Object.entries(obj)) {
      contractChecked++;
      if (!(k in props)) { err(name, `${path}/${k}`, `trường "${k}" không có trong SK-001 (${relative(PKG, sk001Path)})`); continue; }
      const itemSchema = props[k].items;
      if (Array.isArray(v) && itemSchema?.$ref?.startsWith('#/$defs/')) {
        v.forEach((el, j) => { if (el && typeof el === 'object') checkFields(el, deref(itemSchema), `${path}/${k}/${j}`, name); });
      }
    }
  };
  const used = new Set();
  files['item-scoring'].cases.forEach((c, i) => {
    const item = c.input?.item;
    if (!item) return;
    used.add(item.format);
    const def = formatDef[item.format];
    if (!def) { err('item-scoring.json', `/cases/${i}/input/item/format`, `format ${item.format} không có trong SK-001`); return; }
    checkFields(item, def, `/cases/${i}/input/item`, 'item-scoring.json');
  });
  for (const f of SK001_FORMATS) if (!used.has(f)) err('item-scoring.json', '/cases', `chưa phủ format ${f} (SK-003: phủ đủ 6 format của v1)`);

  // Điền chữ giữ chỗ rồi validate cả câu bằng Ajv trên schema SK-001: item phải là một câu hợp lệ
  // (vd single_choice đúng 1 đáp án đúng, order_sequence 3–6 phần tử), chỉ tries mới được sai.
  if (Ajv2020) {
    const ajv = new Ajv2020({ allErrors: true, strict: true, strictTypes: false, strictRequired: false });
    const schemaDir = join(PKG, 'schema');
    for (const f of readdirSync(schemaDir).filter((x) => x.endsWith('.schema.json'))) {
      ajv.addSchema(JSON.parse(readFileSync(join(schemaDir, f), 'utf8')));
    }
    const validateQuiz = ajv.getSchema(qs.$id);
    const sp = (s) => ({ en: s, vi: s });
    const hydrate = (item, n) => {
      const base = {
        id: `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`, key: 'q1', format: item.format, version: 1, dok: 1,
        prompt: sp('Prompt'), hint: sp('Hint'), explanation_correct: sp('Right'), explanation_wrong: sp('Not yet'),
      };
      const label = (o) => ({ ...o, label: sp(o.key) });
      switch (item.format) {
        case 'single_choice':
        case 'multi_choice':
          return { ...base, options: item.options.map(label) };
        case 'picture_bar_chart':
          return { ...base, chart: { bars: item.options.map((o, j) => ({ key: `bar_${o.key}`, label: sp(o.key), value: j + 1 })) }, options: item.options.map(label) };
        case 'true_false':
          return { ...base, answer: item.answer };
        case 'fill_blank_bank': {
          const blanks = item.answers.map((_, j) => `{${j + 1}}`).join(' and ');
          return { ...base, sentence: sp(`Food gives us ${blanks}.`), bank: item.bank.map(label), answers: item.answers };
        }
        case 'order_sequence':
          return { ...base, items: item.items.map(label), answer: item.answer };
        default:
          return { ...base, ...item };
      }
    };
    // Case có input sai hình dạng đã bị báo ở bước 2 và bước kiểm tên trường; không dựng câu từ đó.
    const badInput = new Set(mini(files['item-scoring']).map((e) => /^\/cases\/(\d+)\/input/.exec(e.path)?.[1]).filter(Boolean).map(Number));
    files['item-scoring'].cases.forEach((c, i) => safely('item-scoring.json', `/cases/${i}`, () => {
      if (!c.input?.item || badInput.has(i)) return;
      hydratedChecked++;
      const full = hydrate(c.input.item, i + 1);
      if (!validateQuiz(full)) {
        const msg = validateQuiz.errors.slice(0, 3).map((x) => `${x.instancePath || '/'} ${x.message}`).join('; ');
        err('item-scoring.json', `/cases/${i}/input/item`, `không phải câu SK-001 hợp lệ khi điền đủ chữ: ${msg}`);
      }
      // Luật kiểm chéo của SK-001 (refs) mà JSON Schema không diễn đạt được.
      const it = c.input.item;
      if (it.format === 'order_sequence') {
        const keys = it.items.map((x) => x.key).sort();
        if (!deepEqual([...it.answer].sort(), keys)) err('item-scoring.json', `/cases/${i}/input/item/answer`, 'answer phải là hoán vị của items (SK-001 quyết định 13)');
      }
      if (it.format === 'fill_blank_bank') {
        const bank = new Set(it.bank.map((x) => x.key));
        it.answers.forEach((a, j) => { if (!bank.has(a)) err('item-scoring.json', `/cases/${i}/input/item/answers/${j}`, `"${a}" không có trong bank`); });
      }
      const childKeys = [...(it.options ?? []), ...(it.bank ?? []), ...(it.items ?? [])].map((x) => x.key);
      if (new Set(childKeys).size !== childKeys.length) err('item-scoring.json', `/cases/${i}/input/item`, 'key con bị trùng (SK-001 quyết định 12)');
    }));
  }
}
step('item-scoring dùng tên trường SK-001', `${contractChecked} trường; 6/6 format`
  + (Ajv2020 ? `; ${hydratedChecked} item hợp lệ theo quiz-item.schema.json` : '; bỏ bước Ajv'));

// ------------------------------------------------------------------ 7. expected tự nhất quán (bất biến, không phải luật)
const effective = (data, c) => ({ ...data.default_rules, ...(c.rules ?? {}) });
let invariantCases = 0;
// Cảnh báo key_point_picture (SK-069 mục 7, Quyết định 5 và 8) tính thẳng từ ma trận điểm S.
// Viết lại ở đây, không gọi reference-engine.mjs, để hai công cụ là hai đường tính độc lập.
function warningsFromScores(scores) {
  const noShared = [];
  const best = [];
  scores.forEach((row, i) => {
    if (!row.some((s) => s >= 2)) noShared.push(i); // max_j S[i][j] < 2; hàng rỗng (không có ô) cũng tính
    const own = i < row.length ? row[i] : 0;
    const pairs = [];
    row.forEach((s, j) => { if (s >= 2 && (j === i || s > own)) pairs.push({ s, j }); }); // lọc như bước 3
    pairs.sort((a, b) => (b.s - a.s) || (Math.abs(i - a.j) - Math.abs(i - b.j)) || (b.j - a.j));
    best.push(pairs.length ? pairs[0].j : null); // ý không có cặp nào thì không xét
  });
  const byGroup = new Map();
  best.forEach((j, i) => { if (j !== null) byGroup.set(j, [...(byGroup.get(j) ?? []), i]); });
  return {
    no_shared_words: noShared,
    same_best_group: [...byGroup.entries()].filter(([, ids]) => ids.length >= 2)
      .sort((a, b) => a[0] - b[0]).map(([group, ids]) => ({ group, key_points: ids })),
  };
}
const INVARIANTS = {
  // SK-101: tổng bằng tổng năm phần; XP câu mở chỉ phụ thuộc revealed và rules.xp_open_response, không phụ thuộc số ý.
  'lesson-xp'(c, r, fail) {
    const e = c.expected;
    if ('error' in e) return;
    const { score, game_completed: game, open_response: open, experiment_done: experiment } = c.input;
    if (e.total !== e.correct + e.game_complete + e.lesson_complete + e.open_response + e.experiment) fail('/expected/total', 'phải bằng tổng correct + game_complete + lesson_complete + open_response + experiment');
    if (e.correct !== score.correct * r.xp_per_correct) fail('/expected/correct', 'phải bằng score.correct × xp_per_correct (B4.4)');
    if (e.game_complete !== (game ? r.xp_game_complete : 0)) fail('/expected/game_complete', 'xp_game_complete khi xong Chơi, 0 khi không');
    if (e.lesson_complete !== (score.completed ? r.xp_lesson_complete : 0)) fail('/expected/lesson_complete', 'xp_lesson_complete khi đủ 6 câu quiz');
    if (e.open_response !== (open?.revealed ? (r.xp_open_response ?? 0) : 0)) fail('/expected/open_response', 'XP câu mở = xp_open_response khi đã xem câu trả lời mẫu, không phụ thuộc số ý (SK-101 D6)');
    if (e.experiment !== (experiment ? (r.xp_experiment ?? 0) : 0)) fail('/expected/experiment', 'XP thí nghiệm = xp_experiment khi tới Giải thích, 0 khi Làm sau (SK-101 pm Q2), không phụ thuộc điểm quiz');
  },
  'item-scoring'(c, r, fail) {
    const e = c.expected;
    if ('error' in e) return;
    const n = c.input.tries.length;
    if (e.tries_used !== n) fail('/expected/tries_used', `phải bằng số phần tử của tries (${n})`);
    if (e.try_results.length !== e.tries_used) fail('/expected/try_results', 'độ dài phải bằng tries_used');
    if (e.final_correct !== e.try_results.at(-1)) fail('/expected/final_correct', 'phải bằng phần tử cuối của try_results');
    if (e.try_results.slice(0, -1).some(Boolean)) fail('/expected/try_results', 'đã đúng thì không còn lần thử sau (T1)');
    if (e.tries_used > r.max_tries) fail('/expected/tries_used', `vượt max_tries ${r.max_tries} mà không báo lỗi`);
    if (e.points === 1 && !e.try_results[0] && !(c.input.item.format === 'order_sequence' && r.partial_order_min != null)) {
      fail('/expected/points', 'lần thử 1 sai thì chỉ được điểm khi là order_sequence có partial_order_min (D1, D2)');
    }
  },
  // SK-071: luật cốt lõi của Duy 25/11 viết thành bất biến, không phải chạy lại engine.
  // (Bất biến của build-tray xoá ở SK-078 cùng bộ vector khay.)
  'sort-into-groups'(c, r, fail) {
    const b = c.input.block;
    const groupOf = new Map(b.items.map((i) => [i.key, i.group]));
    const gKeys = b.groups.map((g) => g.key);
    if (new Set(gKeys).size !== gKeys.length) fail('/input/block/groups', 'key giỏ bị trùng');
    if (new Set(groupOf.keys()).size !== b.items.length) fail('/input/block/items', 'key thẻ bị trùng');
    for (const i of b.items) if (!gKeys.includes(i.group)) fail('/input/block/items', `thẻ ${i.key} trỏ tới giỏ không có (${i.group})`);
    for (const g of gKeys) if (!b.items.some((i) => i.group === g)) fail('/input/block/groups', `giỏ ${g} không có thẻ nào (luật authoring Explorer của SK-071)`);
    const actionKeys = c.input.actions.flatMap((a) => ('pick' in a ? [a.pick] : 'drag' in a ? [a.drag] : []));
    if (c.input.actions.some((a) => 'remove' in a || 'unplace' in a)) {
      fail('/input/actions', 'không được có hành động bỏ thẻ ra khỏi giỏ (SK-071 luật cốt lõi 2)');
    }
    const e = c.expected;
    if ('error' in e) return;
    // Luật cốt lõi 1: thẻ chỉ nằm trong giỏ của chính nó, không bao giờ trong giỏ sai.
    for (const p of e.placed) {
      if (groupOf.get(p.item) !== p.group) fail('/expected/placed', `${p.item} nằm trong giỏ ${p.group} nhưng giỏ của nó là ${groupOf.get(p.item)}: thẻ sai không bao giờ vào giỏ`);
    }
    const placedItems = e.placed.map((p) => p.item);
    if (new Set(placedItems).size !== placedItems.length) fail('/expected/placed', 'một thẻ nằm trong giỏ hai lần');
    // Luật cốt lõi 2: thẻ đã vào giỏ không bao giờ ra lại; placed khởi đầu phải là tiền tố của placed cuối.
    c.input.placed.forEach((p, j) => {
      if (!deepEqual(e.placed[j], p)) fail('/expected/placed', `thẻ ${p.item} đã trong giỏ lúc bắt đầu nhưng kết quả không giữ nguyên vị trí ${j}: không có cách bỏ thẻ ra`);
    });
    if (e.held !== null && placedItems.includes(e.held)) fail('/expected/held', 'thẻ đang nhấc không được là thẻ đã trong giỏ');
    if (e.held !== null && !groupOf.has(e.held)) fail('/expected/held', 'thẻ đang nhấc không thuộc block');
    if (e.done !== (e.placed.length === b.items.length)) fail('/expected/done', 'done đúng bằng "mọi thẻ đã vào giỏ"');
    if (e.done && e.message !== 'done') fail('/expected/message', 'xong thì lời nhắn là done (thắng mọi khoá khác)');
    if (!e.done && e.message === 'done') fail('/expected/message', 'chưa xếp hết mà lời nhắn là done');
    for (const [k, n] of Object.entries(e.wrong_counts)) {
      if (!groupOf.has(k)) fail('/expected/wrong_counts', `${k} không phải thẻ của block`);
      if (!Number.isInteger(n) || n < 1) fail('/expected/wrong_counts', `${k} có số lần sai không hợp lệ`);
    }
    // Luật cốt lõi 4: số lần sai không chặn việc xong, và mọi thẻ đều có đúng một giỏ nên bé không kẹt.
    // Ngưỡng sáng khác nhau theo chế độ (SK-071/T7), nên bất biến hinted cũng phải theo chế độ.
    const oneGroup = r.play_mode === 'one_group_at_a_time';
    if (!oneGroup) {
      if ('current_group' in e) fail('/expected/current_group', 'chỉ chế độ one_group_at_a_time mới trả current_group (SK-071/T5)');
      const want = b.items.map((i) => i.key).filter((k) => !placedItems.includes(k) && (e.wrong_counts[k] ?? 0) >= r.max_tries);
      if (!deepEqual(e.hinted, want)) fail('/expected/hinted', `phải là thẻ chưa xếp đã sai ≥ max_tries (${r.max_tries}) lần, theo thứ tự thẻ trong block: ${JSON.stringify(want)}`);
    } else {
      // T5: giỏ đang mở suy thẳng từ placed = giỏ đầu tiên theo thứ tự block.groups còn thẻ chưa xếp.
      const open = gKeys.find((g) => b.items.some((i) => i.group === g && !placedItems.includes(i.key))) ?? null;
      if (!('current_group' in e)) fail('/expected/current_group', 'chế độ one_group_at_a_time phải ghi current_group (SK-071/T5)');
      else if (e.current_group !== open) fail('/expected/current_group', `phải là ${JSON.stringify(open)}: giỏ đầu tiên theo thứ tự groups còn thẻ chưa xếp (SK-071/T5)`);
      // T6: một chạm là một quyết định, không có bước nhấc lên.
      if (e.held !== null) fail('/expected/held', 'chế độ one_group_at_a_time không có bước nhấc lên nên held luôn null (SK-071/T6)');
      if (/^(pick|right)\./.test(e.message)) fail('/expected/message', `${e.message}: chế độ one_group_at_a_time không dùng pick.<thẻ> và right.<giỏ>, mà placed.<thẻ> và group_done.<giỏ> (SK-071/T6)`);
      if (e.message.startsWith('group_done.') && !gKeys.includes(e.message.slice('group_done.'.length))) {
        fail('/expected/message', `${e.message} không trỏ tới giỏ nào của block`);
      }
      if (e.message.startsWith('group_done.') && e.message.slice('group_done.'.length) === e.current_group) {
        fail('/expected/message', 'group_done.<giỏ> là giỏ VỪA ĐÓNG, không phải giỏ đang mở (SK-071/T6)');
      }
      // T7: sáng thì sáng cả giỏ đang mở (mọi thẻ đúng chưa xếp của nó), không sáng lẻ từng thẻ.
      const ofOpen = b.items.filter((i) => i.group === open && !placedItems.includes(i.key)).map((i) => i.key);
      if (e.hinted.length > 0 && !deepEqual(e.hinted, ofOpen)) {
        fail('/expected/hinted', `chế độ one_group_at_a_time sáng cả giỏ đang mở: phải là ${JSON.stringify(ofOpen)} (SK-071/T7)`);
      }
      // Cộng dồn trong giỏ không bao giờ lớn hơn tổng số lần sai của cả bài.
      const totalWrong = Object.values(e.wrong_counts).reduce((a, n) => a + n, 0);
      if (e.hinted.length > 0 && totalWrong < r.max_tries) fail('/expected/hinted', `mới ${totalWrong} lần sai cả bài mà đã sáng (max_tries ${r.max_tries})`);
    }
    const touched = new Set([...actionKeys, ...c.input.placed.map((p) => p.item), ...(c.input.held ? [c.input.held] : [])]);
    for (const k of Object.keys(e.wrong_counts)) if (!touched.has(k)) fail('/expected/wrong_counts', `${k} chưa bao giờ được chạm trong case này`);
  },
  // SK-080 đợt 0: bất biến của arrange_board viết thẳng từ ticket (bảng Hình dạng, quyết định 7 và 11,
  // mục "Đợt 0 designer" phần Explorer/Discoverer), không gọi lại bản cài tham chiếu.
  'arrange-board'(c, r, fail) {
    const b = c.input.block;
    const slotKeys = b.slots.map((s) => s.key);
    const cardKeys = b.cards.map((x) => x.key);
    const answerOf = new Map(b.slots.map((s) => [s.key, s.answer]));
    const fixed = b.fixed ?? [];
    const mode = r.arrange_mode ?? 'check_all';
    const e = c.expected;
    const code = 'error' in e ? e.error : null;

    // Case lỗi phải thật sự dựng được lỗi đó.
    if (code === 'cycle_needs_fixed' && !(b.layout === 'cycle' && fixed.length === 0)) {
      fail('/expected/error', 'cycle_needs_fixed chỉ đúng khi layout là cycle và fixed rỗng (quyết định 7)');
    }
    if (code === 'unknown_slot') {
      const refs = [...Object.keys(c.input.placed), ...fixed, ...(b.arrows ?? []).flatMap((a) => [a.from, a.to]),
        ...c.input.actions.flatMap((a) => [...(a.to === undefined ? [] : [a.to]), ...('take' in a ? [a.take] : [])])];
      if (refs.every((k) => slotKeys.includes(k))) fail('/input', 'case unknown_slot nhưng không có khoá ô lạ nào');
    }
    if (code === 'unknown_card') {
      const refs = [...Object.values(c.input.placed), ...b.slots.map((s) => s.answer),
        ...c.input.actions.flatMap((a) => ('card' in a ? [a.card] : []))];
      if (refs.every((k) => cardKeys.includes(k))) fail('/input', 'case unknown_card nhưng không có khoá thẻ lạ nào');
    }
    // Bất biến authoring; bỏ qua ở case cố tình dựng khoá lạ.
    if (code === null || code === 'invalid_placed') {
      if (new Set(slotKeys).size !== slotKeys.length) fail('/input/block/slots', 'khoá ô bị trùng');
      if (new Set(cardKeys).size !== cardKeys.length) fail('/input/block/cards', 'khoá thẻ bị trùng');
      if (slotKeys.length !== cardKeys.length) fail('/input/block', `số ô (${slotKeys.length}) phải bằng số thẻ (${cardKeys.length}): mỗi ô một thẻ đúng`);
      const answers = b.slots.map((s) => s.answer);
      if (new Set(answers).size !== answers.length) fail('/input/block/slots', 'hai ô cùng một thẻ đúng');
      for (const a of answers) if (!cardKeys.includes(a)) fail('/input/block/slots', `đáp án ${a} không có trong cards`);
      for (const k of fixed) if (!slotKeys.includes(k)) fail('/input/block/fixed', `${k} không phải ô của bảng (fixed ⊆ slots)`);
      if (b.layout === 'cycle' && fixed.length === 0) fail('/input/block/fixed', 'cycle luôn có ít nhất một ô mốc (quyết định 7)');
      if (b.arrows && !['row', 'cycle'].includes(b.layout)) fail('/input/block/arrows', 'arrows chỉ có ở row và cycle');
    }
    if (code !== null) return;

    const placedKeys = Object.keys(e.placed);
    const onBoard = Object.values(e.placed);
    for (const k of placedKeys) if (!slotKeys.includes(k)) fail('/expected/placed', `${k} không phải ô của bảng`);
    for (const k of onBoard) if (!cardKeys.includes(k)) fail('/expected/placed', `${k} không phải thẻ của bài`);
    if (new Set(onBoard).size !== onBoard.length) fail('/expected/placed', 'một thẻ nằm ở hai ô');
    for (const k of fixed) { // ô mốc hiện từ đầu và không bao giờ đổi
      if (e.placed[k] !== answerOf.get(k)) fail('/expected/placed', `ô mốc ${k} phải luôn hiện thẻ ${answerOf.get(k)}`);
      if (!e.locked.includes(k)) fail('/expected/locked', `ô mốc ${k} phải nằm trong locked`);
    }
    for (const k of e.locked) {
      if (!placedKeys.includes(k)) fail('/expected/locked', `ô ${k} khoá mà không có thẻ nào trong ô`);
      else if (e.placed[k] !== answerOf.get(k)) fail('/expected/locked', `ô ${k} khoá mà thẻ trong ô không phải đáp án: ô khoá là ô đã đúng`);
    }
    if (!deepEqual(e.locked, slotKeys.filter((k) => e.locked.includes(k)))) fail('/expected/locked', 'phải theo thứ tự slots[]');
    for (const [k, n] of Object.entries(e.wrong_counts)) {
      if (!cardKeys.includes(k)) fail('/expected/wrong_counts', `${k} không phải thẻ của bài`);
      if (!Number.isInteger(n) || n < 1) fail('/expected/wrong_counts', `${k} có số lần sai không hợp lệ`);
    }
    const touched = new Set([...Object.values(c.input.placed), ...c.input.actions.flatMap((a) => ('card' in a ? [a.card] : []))]);
    for (const k of Object.keys(e.wrong_counts)) if (!touched.has(k)) fail('/expected/wrong_counts', `${k} chưa bao giờ được chạm trong case này`);
    const checks = c.input.actions.filter((a) => 'check' in a).length;
    if (e.tries > checks) fail('/expected/tries', `nhiều hơn số hành động check trong actions (${checks})`);
    const allLocked = slotKeys.every((k) => e.locked.includes(k));
    if (e.done && !['done', 'revealed'].includes(e.message)) fail('/expected/message', 'xong thì lời nhắn là done hoặc revealed');
    if (!e.done && ['done', 'revealed'].includes(e.message)) fail('/expected/done', 'lời nhắn done hoặc revealed thì done phải true');
    if (e.message === 'done' && !allLocked) fail('/expected/message', 'done là mọi ô đã đúng và khoá');
    if (allLocked && !e.done) fail('/expected/done', 'mọi ô đã đúng và khoá thì done');
    // Khoá lời nhắn trỏ đúng loại: placed/wrong/took theo THẺ, closed/fixed/empty theo Ô.
    const [head, ref] = e.message.split('.');
    if (ref !== undefined) {
      if (['placed', 'wrong', 'took'].includes(head) && !cardKeys.includes(ref)) fail('/expected/message', `${e.message} không trỏ tới thẻ nào của bài`);
      if (['closed', 'fixed', 'empty'].includes(head) && !slotKeys.includes(ref)) fail('/expected/message', `${e.message} không trỏ tới ô nào của bảng`);
      if (head === 'fixed' && !fixed.includes(ref)) fail('/expected/message', `${e.message} không phải ô mốc`);
      if (head === 'wrong' && !(ref in e.wrong_counts)) fail('/expected/wrong_counts', `lời nhắn ${e.message} mà thẻ không có trong wrong_counts`);
      if (head === 'placed' && !onBoard.includes(ref)) fail('/expected/placed', `lời nhắn ${e.message} mà thẻ không nằm trên bảng`);
      if (head === 'empty' && placedKeys.includes(ref)) fail('/expected/message', `${e.message} nhưng ô đang có thẻ`);
    }
    if (mode === 'one_slot_at_a_time') { // Explorer, mục 9.3
      if (e.tries !== 0) fail('/expected/tries', 'chế độ từng ô một không có nút Xong nên tries luôn 0 (SK-080/T7)');
      for (const k of placedKeys) {
        if (e.placed[k] !== answerOf.get(k)) fail('/expected/placed', `ô ${k} giữ thẻ sai: từng ô một thì thẻ sai nảy về kho`);
        if (!e.locked.includes(k)) fail('/expected/locked', `ô ${k} có thẻ mà chưa khoá: từng ô một thì đặt đúng là khoá ngay`);
      }
      const order = b.layout === 'cycle'
        ? (() => { const i = slotKeys.findIndex((k) => fixed.includes(k)); return [...slotKeys.slice(i + 1), ...slotKeys.slice(0, i + 1)]; })()
        : slotKeys;
      const seq = order.filter((k) => !fixed.includes(k));
      const filled = seq.map((k) => placedKeys.includes(k));
      const hole = filled.indexOf(false);
      if (hole >= 0 && filled.slice(hole).some(Boolean)) fail('/expected/placed', 'ô đã điền phải liền mạch từ ô đầu theo thứ tự bảng (SK-080/T2)');
      const current = seq.find((k) => !placedKeys.includes(k)) ?? null;
      const want = current === null ? [] : [answerOf.get(current)];
      if (e.hinted.length && !deepEqual(e.hinted, want)) fail('/expected/hinted', `chỉ sáng thẻ đúng của ô đang sáng: phải là ${JSON.stringify(want)} (SK-080/T5)`);
      const totalWrong = Object.values(e.wrong_counts).reduce((a, n) => a + n, 0);
      if (e.hinted.length && totalWrong < r.max_tries) fail('/expected/hinted', `mới ${totalWrong} lần sai cả bài mà đã sáng (max_tries ${r.max_tries})`);
    } else { // Discoverer, Scientist: ráp rồi chấm
      if (e.hinted.length) fail('/expected/hinted', 'check_all không tự sáng thẻ đúng: hinted luôn rỗng (SK-080/T6)');
      if (e.tries > r.max_tries) fail('/expected/tries', `vượt max_tries ${r.max_tries}`);
      if (e.message === 'revealed' && (e.tries !== r.max_tries || allLocked)) fail('/expected/message', 'revealed là hết lượt chấm mà còn ô chưa đúng (SK-080/T8)');
      if (e.done && !allLocked && e.tries !== r.max_tries) fail('/expected/done', 'chưa đúng hết thì chỉ xong khi đã dùng hết max_tries lần chấm');
      if (e.tries === 0 && e.locked.some((k) => !fixed.includes(k))) fail('/expected/locked', 'chưa chấm lần nào thì chỉ ô mốc được khoá (SK-047)');
    }
  },
  // SK-080 đợt 1: chỗ nối hai tầng. Bộ này không được chứa luật mới, nên bất biến chỉ kiểm rằng
  // expected đúng là "score_item chạy trên kết quả của arrange_board" (Duy 29/11 sáng, quyết định 3).
  'arrange-board-scoring'(c, r, fail) {
    const b = c.input.block;
    const slotKeys = b.slots.map((s) => s.key);
    const cardKeys = b.cards.map((x) => x.key);
    const fixed = b.fixed ?? [];
    const e = c.expected;
    if (!['one_slot_at_a_time', 'check_all'].includes(r.arrange_mode)) {
      fail('/rules/arrange_mode', 'mọi case phải ghi rõ arrange_mode (khoá không có trong default_rules)');
    }
    if ('error' in e) {
      if (e.error === 'cycle_needs_fixed' && !(b.layout === 'cycle' && fixed.length === 0)) {
        fail('/expected/error', 'cycle_needs_fixed chỉ đúng khi layout là cycle và fixed rỗng (quyết định 7)');
      }
      if (e.error === 'board_not_done' && c.input.actions.some((a) => 'check' in a)) {
        fail('/input/actions', 'board_not_done là bé chưa bấm Kiểm tra lần nào có chấm; case này có {check: true}');
      }
      return;
    }
    // Bất biến authoring của bảng, như bộ arrange-board.
    if (slotKeys.length !== cardKeys.length) fail('/input/block', `số ô (${slotKeys.length}) phải bằng số thẻ (${cardKeys.length})`);
    if (b.layout === 'cycle' && fixed.length === 0) fail('/input/block/fixed', 'cycle luôn có ít nhất một ô mốc (quyết định 7)');
    // Luật nối: một lần chấm = một lần thử; chỉ lần cuối mới có thể đúng; done ⇔ câu đúng.
    if (e.tries_used !== e.board_tries) fail('/expected/tries_used', `phải bằng board_tries (${e.board_tries}): một lần bấm Kiểm tra có chấm là một lần thử`);
    if (e.try_results.length !== e.tries_used) fail('/expected/try_results', `phải dài bằng tries_used (${e.tries_used})`);
    if (e.board_tries > r.max_tries) fail('/expected/board_tries', `vượt max_tries ${r.max_tries}`);
    if (e.try_results.slice(0, -1).some(Boolean)) fail('/expected/try_results', 'chỉ lần chấm cuối mới được đúng: đúng rồi thì màn đã dừng');
    const last = e.try_results[e.try_results.length - 1];
    if (last !== (e.board_message === 'done')) fail('/expected/try_results', `lần chấm cuối đúng khi và chỉ khi board_message là done (đang ${e.board_message})`);
    if (e.final_correct !== last) fail('/expected/final_correct', 'phải là kết quả của lần thử cuối (score_item)');
    if (e.points !== (e.try_results[0] ? 1 : 0)) fail('/expected/points', 'chỉ lần thử 1 có điểm (score_item D1); không viết lại luật điểm ở tầng bảng');
  },
  // SK-069 mục 7: kết quả là chỉ số ô, mỗi ô nhiều nhất một ý; derived.key_point_scores là ma trận điểm.
  'key-point-pictures'(c, _r, fail) {
    const nPoints = c.input.key_points.length;
    const nGroups = c.input.groups.length;
    const e = c.expected;
    if (!Array.isArray(e) || e.length !== nPoints) { fail('/expected', `phải là mảng dài bằng key_points (${nPoints})`); return; }
    const used = e.filter((x) => x !== null);
    if (new Set(used).size !== used.length) fail('/expected', 'hai ý chính cùng lấy một ô: bước 3 và 4 chỉ phát mỗi ô một lần');
    for (const j of used) if (j < 0 || j >= nGroups) fail('/expected', `chỉ số ô ${j} nằm ngoài số ô (${nGroups})`);
    // Chỉ hết ô mới được null: số ý được ghép phải bằng min(số ý, số ô).
    if (used.length !== Math.min(nPoints, nGroups)) fail('/expected', `phải ghép đúng ${Math.min(nPoints, nGroups)} ý; bước 4 chỉ trả null khi hết ô`);
    const scores = c.derived?.key_point_scores;
    if (!scores) { fail('/derived/key_point_scores', 'case phải ghi ma trận điểm để người đọc kiểm'); return; }
    if (scores.length !== nPoints || scores.some((row) => row.length !== nGroups)) {
      fail('/derived/key_point_scores', `ma trận phải là ${nPoints} hàng × ${nGroups} cột`);
      return;
    }
    // SK-069 Quyết định 5 và 8: hai cảnh báo của validate tính trên ma trận điểm, không suy từ kết quả ghép.
    // Case nào ghi derived.key_point_warnings thì phải khớp số tính lại ở đây (đường tính thứ hai nằm ở
    // run-reference.mjs, chạy từ chữ EN qua bản cài tham chiếu).
    const w = c.derived?.key_point_warnings;
    if (w && !deepEqual(w, warningsFromScores(scores))) {
      fail('/derived/key_point_warnings', `tính lại từ ma trận điểm ra ${JSON.stringify(warningsFromScores(scores))}`);
    }
  },
  'lesson-score'(c, r, fail) {
    const e = c.expected;
    if ('error' in e) return;
    if (e.correct > e.max) fail('/expected/correct', 'không được vượt max');
    if (e.correct > c.input.quiz_results.length) fail('/expected/correct', 'không được vượt số câu đã trả lời');
  },
  stars(c, r, fail) {
    const e = c.expected;
    const done = c.input.attempts.filter((a) => a.completed);
    const dates = new Set(done.map((a) => a.local_date));
    if ((e.stars === 0) !== (done.length === 0)) fail('/expected/stars', '0 sao khi và chỉ khi không có lần làm completed');
    if ((e.stars >= 2) !== (e.first_pass_date !== null)) fail('/expected/first_pass_date', 'có first_pass_date khi và chỉ khi ≥ ⭐⭐');
    if ((e.stars === 3) !== (e.mastered_date !== null)) fail('/expected/mastered_date', 'có mastered_date khi và chỉ khi ⭐⭐⭐');
    if (e.first_pass_date && !dates.has(e.first_pass_date)) fail('/expected/first_pass_date', 'phải là local_date của một lần làm completed');
    if (e.mastered_date && !dates.has(e.mastered_date)) fail('/expected/mastered_date', 'phải là local_date của một lần làm completed');
    if (e.mastered_date && dayDiff(e.first_pass_date, e.mastered_date) < r.mastery_gap_days) {
      fail('/expected/mastered_date', `cách first_pass_date chưa đủ mastery_gap_days ${r.mastery_gap_days}`);
    }
  },
  streak(c, r, fail) {
    const e = c.expected;
    const { today } = c.input;
    const studied = new Set(c.input.studied_dates);
    if ((e.studied_days === 0) !== (e.chain_start === null)) fail('/expected/chain_start', 'null khi và chỉ khi studied_days = 0');
    if (e.chain_start === null) {
      if (e.rest_days.length) fail('/expected/rest_days', 'chuỗi rỗng thì không có ngày nghỉ');
      return;
    }
    if (!studied.has(e.chain_start)) fail('/expected/chain_start', 'phải là một ngày có học');
    if (e.chain_start > today) fail('/expected/chain_start', 'không được sau today');
    const sorted = [...e.rest_days].sort();
    if (!deepEqual(sorted, e.rest_days)) fail('/expected/rest_days', 'phải sắp tăng dần');
    const perWeek = new Map();
    for (const d of e.rest_days) {
      if (studied.has(d)) fail('/expected/rest_days', `${d} là ngày có học`);
      if (!(d > e.chain_start && d < today)) fail('/expected/rest_days', `${d} phải nằm giữa chain_start và today`);
      perWeek.set(isoWeek(d), (perWeek.get(isoWeek(d)) ?? 0) + 1);
    }
    for (const [w, n] of perWeek) if (n > r.rest_days_per_week) fail('/expected/rest_days', `${n} ngày nghỉ trong ${w}, quá rest_days_per_week ${r.rest_days_per_week}`);
    let count = 0;
    const rest = new Set(e.rest_days);
    for (let d = e.chain_start; d <= today; d = addDays(d, 1)) {
      if (studied.has(d)) count++;
      else if (!rest.has(d) && d !== today) fail('/expected', `${d} trong chuỗi mà không học cũng không phải ngày nghỉ`);
    }
    if (count !== e.studied_days) fail('/expected/studied_days', `đếm ngày có học từ chain_start tới today ra ${count}`);
  },
  'local-date'() {},
  'warmup-selection'(c, r, fail) {
    const W = r.warmup;
    const items = c.expected.items;
    const cur = c.input.current_lesson;
    if (items.length > W.max) fail('/expected/items', `quá warmup.max ${W.max}`);
    if (new Set(items.map((x) => x.item_id)).size !== items.length) fail('/expected/items', 'item_id bị trùng');
    let lastSlot = -1;
    items.forEach((x, j) => {
      const p = `/expected/items/${j}`;
      const s = SLOT_ORDER.indexOf(x.slot);
      if (s < lastSlot) fail(`${p}/slot`, `thứ tự slot phải theo ${SLOT_ORDER.join(' → ')} (T6)`);
      lastSlot = Math.max(lastSlot, s);
      if (x.slot === 'prior_knowledge') {
        if (x.from !== cur.lesson_id) fail(`${p}/from`, 'câu prior_knowledge phải lấy từ bài đang học');
        const w = cur.warmup.find((y) => y.item_id === x.item_id);
        if (!w || w.recall_from.kind !== 'prior_knowledge') fail(`${p}/item_id`, 'không phải câu warmup prior_knowledge của bài đang học');
        return;
      }
      if (x.from === cur.lesson_id) fail(`${p}/from`, 'không được lấy câu từ bài đang học (D6)');
      const h = c.input.history.find((y) => y.lesson_id === x.from);
      if (!h) { fail(`${p}/from`, `${x.from} không có trong history`); return; }
      const it = h.items.find((y) => y.item_id === x.item_id);
      if (!it) fail(`${p}/item_id`, `${x.item_id} không thuộc bài ${x.from}`);
      else {
        if (it.slot !== 'quiz') fail(`${p}/item_id`, 'ứng viên phải là câu quiz (D6)');
        if (W.exclude_dok.includes(it.dok)) fail(`${p}/item_id`, `câu DOK ${it.dok} nằm trong exclude_dok`);
      }
      const age = dayDiff(h.last_completed_date, c.input.today);
      for (const [slot, win] of [['week', W.week], ['month', W.month]]) {
        if (x.slot === slot && !(age >= win.min && age <= win.max)) fail(`${p}/slot`, `age ${age} ngoài cửa sổ ${slot} [${win.min}, ${win.max}]`);
      }
    });
  },
};
for (const [suite, data] of Object.entries(files)) {
  (data.cases ?? []).forEach((c, i) => {
    if (!c.input || c.expected === undefined) return;
    invariantCases++;
    try {
      INVARIANTS[suite](c, effective(data, c), (ptr, msg) => err(`${suite}.json`, `/cases/${i}${ptr}`, `${c.id}: ${msg}`));
    } catch (e) {
      err(`${suite}.json`, `/cases/${i}`, `${c.id}: không kiểm được bất biến (${e.message})`);
    }
  });
}
step('expected tự nhất quán', `${invariantCases} case`);

// ------------------------------------------------------------------ 8. phủ "Nội dung phải có trong từng bộ"
const byId = new Map();
for (const [suite, data] of Object.entries(files)) for (const c of data.cases ?? []) byId.set(c.id, { suite, data, c });
const R = (id) => { const x = byId.get(id); return x ? effective(x.data, x.c) : {}; };
const I = (id) => byId.get(id)?.c.input ?? {};
const COVERAGE = [
  // SK-101: XP nỗ lực của câu hỏi mở (D6): không phụ thuộc số ý, thiếu khoá = 0, không có câu mở = như cũ.
  ['lesson-xp', 'câu mở: 0 ý và 3 ý cùng XP', ['lesson-xp-001', 'lesson-xp-002'], (id) => I(id).open_response?.revealed === true],
  ['lesson-xp', 'câu mở chưa xem mẫu: 0 XP', ['lesson-xp-004'], (id) => I(id).open_response?.revealed === false],
  ['lesson-xp', 'rules thiếu xp_open_response', ['lesson-xp-006'], (id) => R(id).xp_open_response === undefined],
  ['lesson-xp', 'bài không có câu mở', ['lesson-xp-005', 'lesson-xp-007'], (id) => I(id).open_response === null],
  // SK-101 pm Q2: XP nỗ lực thí nghiệm: tới Giải thích, Làm sau, thoát trước Quiz, thiếu khoá.
  ['lesson-xp', 'thí nghiệm tới Giải thích', ['lesson-xp-011'], (id) => I(id).experiment_done === true && R(id).xp_experiment > 0],
  ['lesson-xp', 'thí nghiệm Làm sau: 0 XP', ['lesson-xp-012'], (id) => I(id).experiment_done === false && R(id).xp_experiment > 0],
  ['lesson-xp', 'thí nghiệm xong, thoát trước Quiz', ['lesson-xp-013'], (id) => I(id).experiment_done === true && I(id).score?.completed === false],
  ['lesson-xp', 'rules thiếu xp_experiment', ['lesson-xp-014'], (id) => I(id).experiment_done === true && R(id).xp_experiment === undefined],
  ['lesson-score', 'câu mở gửi nhầm vào quiz_results', ['lesson-score-012']],
  ['item-scoring', 'đúng ngay lần đầu', ['item-scoring-001']],
  ['item-scoring', 'sai rồi đúng', ['item-scoring-002']],
  ['item-scoring', 'sai hết số lần thử', ['item-scoring-003', 'item-scoring-007']],
  ['item-scoring', 'max_tries = 1', ['item-scoring-004', 'item-scoring-005'], (id) => R(id).max_tries === 1],
  ['item-scoring', 'max_tries = 3', ['item-scoring-006', 'item-scoring-007'], (id) => R(id).max_tries === 3],
  ['item-scoring', 'multi_choice chọn thiếu', ['item-scoring-010']],
  ['item-scoring', 'multi_choice chọn thừa', ['item-scoring-011']],
  ['item-scoring', 'multi_choice đúng tập, khác thứ tự (vẫn đúng)', ['item-scoring-012']],
  ['item-scoring', 'fill_blank_bank 2 ô, sai 1 ô', ['item-scoring-017'], (id) => I(id).item?.answers?.length === 2],
  ['item-scoring', 'order_sequence, partial_order_min = null', ['item-scoring-021'], (id) => R(id).partial_order_min === null],
  ['item-scoring', 'order_sequence, partial_order_min = 3', ['item-scoring-022', 'item-scoring-023', 'item-scoring-024'], (id) => R(id).partial_order_min === 3],
  ['item-scoring', 'vượt max_tries → too_many_tries', ['item-scoring-005', 'item-scoring-008'], (id) => byId.get(id)?.c.expected?.error === 'too_many_tries'],
  ['lesson-score', '6/6', ['lesson-score-001']],
  ['lesson-score', '0/6', ['lesson-score-002']],
  ['lesson-score', '5/6, có câu đúng ở lần thử 2', ['lesson-score-003']],
  ['lesson-score', 'khởi động sai hết, không ảnh hưởng điểm', ['lesson-score-004']],
  ['lesson-score', 'mới trả lời 5 câu → completed false', ['lesson-score-006'], (id) => byId.get(id)?.c.expected?.completed === false],
  ['stars', 'một lần làm điểm thấp → ⭐', ['stars-002']],
  ['stars', 'đạt trong ngày → ⭐⭐', ['stars-003']],
  ['stars', 'đạt lại cùng ngày → vẫn ⭐⭐', ['stars-005']],
  ['stars', 'đạt lại ngày hôm sau → ⭐⭐⭐', ['stars-006']],
  ['stars', 'trượt rồi mới đạt', ['stars-007', 'stars-008']],
  ['stars', 'sao không giảm khi lần sau điểm thấp', ['stars-009', 'stars-010']],
  ['stars', 'mastery_gap_days = 2', ['stars-011', 'stars-012', 'stars-013'], (id) => R(id).mastery_gap_days === 2],
  ['stars', 'cùng lịch sử, khác kết quả giữa 4/6 và 5/6 (≥ 3 cặp)', ['stars-020', 'stars-021', 'stars-022', 'stars-023', 'stars-024', 'stars-025']],
  ['stars', 'cách < 24 giờ nhưng khác local_date → cách 1 ngày', ['stars-015']],
  ['streak', 'học liền nhiều ngày', ['streak-001']],
  ['streak', 'nghỉ 1 ngày trong tuần', ['streak-002']],
  ['streak', 'nghỉ 2 ngày cùng tuần ISO → đứt', ['streak-003']],
  ['streak', 'nghỉ Chủ nhật rồi thứ Hai (2 tuần ISO) → không đứt', ['streak-004']],
  ['streak', 'hôm nay chưa học', ['streak-005', 'streak-006', 'streak-012']],
  ['streak', 'chỉ học hôm nay', ['streak-008']],
  ['streak', 'ngày nghỉ ở đầu chuỗi bị bỏ', ['streak-009']],
  ['streak', 'rest_days_per_week = 0', ['streak-011', 'streak-012'], (id) => R(id).rest_days_per_week === 0],
  ['streak', 'rest_days_per_week = 2', ['streak-013', 'streak-014'], (id) => R(id).rest_days_per_week === 2],
  ['streak', 'qua tuần 53 (2026-W53 → 2027-W01)', ['streak-015', 'streak-016'],
    (id) => Object.values(byId.get(id)?.c.derived?.calendar ?? {}).some((v) => v.endsWith('2026-W53'))],
  ['streak', 'chưa học ngày nào → 0, null', ['streak-017'], (id) => (I(id).studied_dates ?? [1]).length === 0],
  ['local-date', 'Asia/Ho_Chi_Minh 16:59:59Z → 02/11, 17:00:00Z → 03/11', ['local-date-001', 'local-date-002'],
    (id) => ['2026-11-02T16:59:59Z', '2026-11-02T17:00:00Z'].includes(I(id).completed_at)],
  ['local-date', 'Europe/London ngày đổi giờ 28/3/2027', ['local-date-003', 'local-date-004', 'local-date-005'], (id) => I(id).timezone === 'Europe/London'],
  ['local-date', 'America/Los_Angeles', ['local-date-006', 'local-date-007', 'local-date-008'], (id) => I(id).timezone === 'America/Los_Angeles'],
  ['local-date', 'qua giao thừa', ['local-date-009', 'local-date-010', 'local-date-011']],
  ['warmup-selection', 'chưa có lịch sử, có câu prior_knowledge', ['warmup-selection-001'], (id) => (I(id).history ?? [1]).length === 0],
  ['warmup-selection', 'chưa có lịch sử, không có câu soạn sẵn → rỗng', ['warmup-selection-002'], (id) => byId.get(id)?.c.expected?.items?.length === 0],
  ['warmup-selection', 'chỉ có bài gần nhất', ['warmup-selection-005', 'warmup-selection-006']],
  ['warmup-selection', 'bài gần nhất + bài ở cửa sổ tuần', ['warmup-selection-007']],
  ['warmup-selection', 'đủ cả 3 khe', ['warmup-selection-008'], (id) => byId.get(id)?.c.expected?.items?.length === 3],
  ['warmup-selection', 'biên cửa sổ 5, 10, 21, 45 và 4, 46 ngày', ['warmup-selection-009', 'warmup-selection-011', 'warmup-selection-012', 'warmup-selection-013', 'warmup-selection-010', 'warmup-selection-014']],
  ['warmup-selection', 'hai bài cách đều target', ['warmup-selection-015', 'warmup-selection-016']],
  ['warmup-selection', 'loại câu DOK 3', ['warmup-selection-017']],
  ['warmup-selection', 'ưu tiên câu lần trước làm sai', ['warmup-selection-019']],
  ['warmup-selection', 'chỉ có đúng 1 bài trong lịch sử', ['warmup-selection-005', 'warmup-selection-027'], (id) => (I(id).history ?? []).length === 1],
  // SK-072: món limit bị từ chối ở mọi nhóm tuổi; Explorer dùng fill_no_limit.
  // SK-071 phạm vi tester: danh sách ca bắt buộc của dạng Chơi "xếp vào giỏ".
  ['sort-into-groups', 'xếp đúng: thẻ vào giỏ, app đọc tên giỏ', ['sort-into-groups-003', 'sort-into-groups-012'],
    (id) => { const e = byId.get(id).c.expected; return e.placed.length === 1 && e.message.startsWith('right.'); }],
  ['sort-into-groups', 'xếp sai: placed không đổi, thẻ vẫn chưa xếp, đọc feedback', ['sort-into-groups-004', 'sort-into-groups-013'],
    (id) => { const { input: i, expected: e } = byId.get(id).c;
      return deepEqual(e.placed, i.placed) && e.held === null && e.message.startsWith('wrong.') && Object.values(e.wrong_counts).reduce((a, b) => a + b, 0) === 1; }],
  ['sort-into-groups', 'sai hai lần thì giỏ đúng sáng lên', ['sort-into-groups-005'],
    (id) => byId.get(id).c.expected.hinted.length === 1],
  ['sort-into-groups', 'chạm giỏ khi chưa nhấc thẻ', ['sort-into-groups-007'],
    (id) => byId.get(id).c.expected.message === 'pick_first'],
  ['sort-into-groups', 'nhấc thẻ khác thay thẻ đang nhấc', ['sort-into-groups-008']],
  ['sort-into-groups', 'xong: mọi thẻ vào giỏ → done', ['sort-into-groups-009', 'sort-into-groups-010', 'sort-into-groups-016'],
    (id) => byId.get(id).c.expected.done === true],
  ['sort-into-groups', 'thứ tự xếp được giữ trong placed (hai ca cùng tập thẻ, khác thứ tự)', ['sort-into-groups-009', 'sort-into-groups-010'],
    (id) => { const a = byId.get('sort-into-groups-009').c.expected.placed; const b = byId.get('sort-into-groups-010').c.expected.placed;
      return !deepEqual(a, b) && deepEqual([...a].map((p) => p.item).sort(), [...b].map((p) => p.item).sort()) && byId.has(id); }],
  ['sort-into-groups', 'thẻ đã vào giỏ bị khoá: chạm và kéo đều không bỏ ra được', ['sort-into-groups-011', 'sort-into-groups-015'],
    (id) => { const { input: i, expected: e } = byId.get(id).c; return deepEqual(e.placed, i.placed) && e.message.startsWith('locked.'); }],
  ['sort-into-groups', 'kéo thả ra ngoài giỏ: về kệ, không tính lần sai', ['sort-into-groups-014'],
    (id) => deepEqual(byId.get(id).c.expected.wrong_counts, {}) && byId.get(id).c.expected.message.startsWith('shelf.')],
  ['sort-into-groups', 'mười lần sai rồi vẫn tới done (không bao giờ kẹt)', ['sort-into-groups-016'],
    (id) => { const e = byId.get(id).c.expected; return e.done === true && Object.values(e.wrong_counts).reduce((a, b) => a + b, 0) >= 10; }],
  ['sort-into-groups', 'giỏ không giới hạn số thẻ: ba thẻ cùng một giỏ', ['sort-into-groups-018'],
    (id) => { const e = byId.get(id).c.expected; const n = {}; for (const p of e.placed) n[p.group] = (n[p.group] ?? 0) + 1; return Math.max(...Object.values(n)) >= 3; }],
  ['sort-into-groups', 'chơi tiếp từ trạng thái đã lưu (placed và held khởi đầu)', ['sort-into-groups-019'],
    (id) => byId.get(id).c.input.placed.length > 0 && byId.get(id).c.input.held !== null],
  ['sort-into-groups', 'ngưỡng sáng giỏ lấy từ rules.max_tries (3 thì sai 2 lần chưa sáng)', ['sort-into-groups-020', 'sort-into-groups-021'],
    (id) => R(id).max_tries === 3],
  ['sort-into-groups', 'khoá lạ → unknown_item, unknown_group', ['sort-into-groups-023', 'sort-into-groups-024'],
    (id) => ['unknown_item', 'unknown_group'].includes(byId.get(id).c.expected.error)],
  ['sort-into-groups', 'trạng thái khởi đầu hỏng → invalid_placed', ['sort-into-groups-025', 'sort-into-groups-026', 'sort-into-groups-027'],
    (id) => byId.get(id).c.expected.error === 'invalid_placed'],
  ['sort-into-groups', 'không có hành động "bỏ thẻ ra" ở bất kỳ case nào', ['sort-into-groups-001'],
    () => (byId.get('sort-into-groups-001') ? (files['sort-into-groups']?.cases ?? []).every((x) => x.input.actions.every((a) => 'pick' in a || 'basket' in a || 'drag' in a)) : false)],
  // SK-071 bước 2 (chế độ "từng giỏ một", Duy 28/11): sáu tình huống bắt buộc + ca ghim T7.
  ['sort-into-groups', 'từng giỏ một: vào màn, giỏ đầu theo thứ tự file đang mở', ['sort-into-groups-028'],
    (id) => { const { c } = byId.get(id); return R(id).play_mode === 'one_group_at_a_time' && c.expected.message === 'start' && c.expected.current_group === c.input.block.groups[0].key; }],
  ['sort-into-groups', 'từng giỏ một: một chạm xếp luôn vào giỏ đang mở (placed.<thẻ>, held null)', ['sort-into-groups-029'],
    (id) => { const e = byId.get(id).c.expected; return e.message.startsWith('placed.') && e.held === null && e.placed.length === 1; }],
  ['sort-into-groups', 'từng giỏ một: thẻ của giỏ khác không vào giỏ, đọc feedback của thẻ', ['sort-into-groups-030'],
    (id) => { const { input: i, expected: e } = byId.get(id).c; return deepEqual(e.placed, i.placed) && e.message.startsWith('wrong.') && Object.values(e.wrong_counts).reduce((a, b) => a + b, 0) === 1; }],
  ['sort-into-groups', 'từng giỏ một: giỏ đủ thì đóng, giỏ kế mở (group_done.<giỏ vừa đóng>)', ['sort-into-groups-031'],
    (id) => { const e = byId.get(id).c.expected; return e.message.startsWith('group_done.') && e.current_group !== null && e.done === false; }],
  ['sort-into-groups', 'từng giỏ một: sai đủ max_tries CỘNG DỒN trong giỏ → sáng cả giỏ đang mở', ['sort-into-groups-032'],
    (id) => { const e = byId.get(id).c.expected; return e.hinted.length >= 2 && Object.keys(e.wrong_counts).length >= 2 && Math.max(...Object.values(e.wrong_counts)) < R(id).max_tries; }],
  ['sort-into-groups', 'từng giỏ một: giỏ cuối xong → done, current_group null', ['sort-into-groups-033'],
    (id) => { const e = byId.get(id).c.expected; return e.done === true && e.current_group === null && e.message === 'done'; }],
  ['sort-into-groups', 'từng giỏ một: đếm sai đặt lại khi mở giỏ mới (T7)', ['sort-into-groups-034'],
    (id) => { const e = byId.get(id).c.expected; return e.hinted.length === 0 && Object.values(e.wrong_counts).reduce((a, b) => a + b, 0) >= R(id).max_tries + 1; }],
  ['sort-into-groups', 'chế độ cũ không đổi: 27 case đầu không ghi play_mode', ['sort-into-groups-001'],
    () => (files['sort-into-groups']?.cases ?? []).filter((x) => x.rules?.play_mode === undefined).length === 27],
  // SK-080 đợt 0, danh sách "ca bắt buộc" trong phạm vi tester của ticket.
  ['arrange-board', 'đủ bốn layout của đợt 1 (row, cycle, axis, stack)',
    ['arrange-board-001', 'arrange-board-006', 'arrange-board-013', 'arrange-board-015'],
    (id) => ['row', 'cycle', 'axis', 'stack'][['arrange-board-001', 'arrange-board-006', 'arrange-board-013', 'arrange-board-015'].indexOf(id)] === I(id).block.layout],
  ['arrange-board', 'mỗi ô một thẻ đúng: ráp hết cả bảng → done', ['arrange-board-005', 'arrange-board-009', 'arrange-board-021'],
    (id) => byId.get(id).c.expected.done === true],
  ['arrange-board', 'row có mũi tên giữa hai ô', ['arrange-board-021', 'arrange-board-022'],
    (id) => I(id).block.layout === 'row' && (I(id).block.arrows ?? []).length === 3],
  ['arrange-board', 'row mắt giữa trống: hai đầu là ô mốc, kho một thẻ', ['arrange-board-030', 'arrange-board-031'],
    (id) => I(id).block.layout === 'row' && I(id).block.fixed.length === 2 && I(id).block.cards.length === 3],
  ['arrange-board', 'cycle không có ô mốc → cycle_needs_fixed', ['arrange-board-010'],
    (id) => byId.get(id).c.expected.error === 'cycle_needs_fixed'],
  ['arrange-board', 'ô mốc không đổi được (cả hai chế độ)', ['arrange-board-011', 'arrange-board-031'],
    (id) => (byId.get(id).c.expected.message ?? '').startsWith('fixed.')],
  ['arrange-board', 'Explorer: đặt đúng thì ô kế sáng', ['arrange-board-002', 'arrange-board-007'],
    (id) => (byId.get(id).c.expected.message ?? '').startsWith('placed.')],
  ['arrange-board', 'Explorer: đặt sai thì thẻ nảy về kho và đếm', ['arrange-board-003', 'arrange-board-008'],
    (id) => Object.keys(byId.get(id).c.expected.placed).length === I(id).block.fixed.length
      && Object.keys(byId.get(id).c.expected.wrong_counts).length === 1],
  ['arrange-board', 'Explorer: sai đủ max_tries ở một ô → hinted', ['arrange-board-004', 'arrange-board-014'],
    (id) => byId.get(id).c.expected.hinted.length === 1],
  ['arrange-board', 'Explorer: đếm sai đặt lại khi sang ô khác', ['arrange-board-015'],
    (id) => byId.get(id).c.expected.hinted.length === 0
      && Object.values(byId.get(id).c.expected.wrong_counts).reduce((a, n) => a + n, 0) >= R(id).max_tries],
  ['arrange-board', 'Explorer: không nút Xong, không bỏ thẻ ra', ['arrange-board-005', 'arrange-board-016'],
    (id) => R(id).arrange_mode === 'one_slot_at_a_time' && byId.get(id).c.expected.tries === 0],
  ['arrange-board', 'ngưỡng sáng lấy từ rules.max_tries (3 thì sai 2 lần chưa sáng)', ['arrange-board-013', 'arrange-board-014'],
    (id) => R(id).max_tries === 3],
  ['arrange-board', 'Discoverer chấm lần 1 sai 2 ô: 2 ô đúng khoá, 2 thẻ về kho', ['arrange-board-022'],
    (id) => { const e = byId.get(id).c.expected; return e.tries === 1 && e.locked.length === 2 && Object.keys(e.placed).length === 2 && Object.keys(e.wrong_counts).length === 2; }],
  ['arrange-board', 'Discoverer chấm lần 2 đúng hết → done', ['arrange-board-023'],
    (id) => { const e = byId.get(id).c.expected; return e.tries === 2 && e.done && e.message === 'done'; }],
  ['arrange-board', 'Discoverer hết lượt mà còn sai → revealed', ['arrange-board-024'],
    (id) => byId.get(id).c.expected.message === 'revealed'],
  ['arrange-board', 'đổi chỗ thẻ trước khi chấm', ['arrange-board-025', 'arrange-board-026'],
    (id) => byId.get(id).c.expected.tries === 0 && byId.get(id).c.expected.locked.length === 0],
  ['arrange-board', 'nhấc thẻ khỏi ô, chỉ có ở check_all', ['arrange-board-027'],
    (id) => (byId.get(id).c.expected.message ?? '').startsWith('took.')],
  ['arrange-board', 'bấm Kiểm tra khi bảng chưa đủ: không tiêu một lần chấm', ['arrange-board-029'],
    (id) => byId.get(id).c.expected.message === 'fill_all' && byId.get(id).c.expected.tries === 0],
  ['arrange-board', 'ô đã khoá không nhận thẻ mới', ['arrange-board-032'],
    (id) => (byId.get(id).c.expected.message ?? '').startsWith('closed.')],
  ['arrange-board', 'xong rồi thì thao tác sau bị bỏ qua', ['arrange-board-033'],
    (id) => byId.get(id).c.expected.done && byId.get(id).c.expected.tries === 1],
  ['arrange-board', 'khoá lạ → unknown_card, unknown_slot', ['arrange-board-034', 'arrange-board-035', 'arrange-board-036'],
    (id) => ['unknown_card', 'unknown_slot'].includes(byId.get(id).c.expected.error)],
  ['arrange-board', 'trạng thái khởi đầu hỏng → invalid_placed',
    ['arrange-board-018', 'arrange-board-019', 'arrange-board-020', 'arrange-board-037'],
    (id) => byId.get(id).c.expected.error === 'invalid_placed'],
  ['arrange-board', 'mọi case ghi rõ arrange_mode (khoá không có trong default_rules)', ['arrange-board-001'],
    () => (files['arrange-board']?.cases ?? []).every((x) => ['one_slot_at_a_time', 'check_all'].includes(x.rules?.arrange_mode))],
  // SK-080 đợt 1: ba kết quả của chỗ nối hai tầng (Duy 29/11 sáng, quyết định 3).
  ['arrange-board-scoring', 'đúng ngay lần chấm 1 → 1 điểm', ['arrange-board-scoring-001', 'arrange-board-scoring-004'],
    (id) => byId.get(id).c.expected.points === 1 && byId.get(id).c.expected.tries_used === 1],
  ['arrange-board-scoring', 'đúng ở lần chấm 2 → 0 điểm nhưng final_correct', ['arrange-board-scoring-002'],
    (id) => byId.get(id).c.expected.points === 0 && byId.get(id).c.expected.final_correct === true],
  ['arrange-board-scoring', 'revealed → câu sai', ['arrange-board-scoring-003'],
    (id) => byId.get(id).c.expected.board_message === 'revealed' && byId.get(id).c.expected.final_correct === false],
  ['arrange-board-scoring', 'lần bấm fill_all không thành một lần thử', ['arrange-board-scoring-004'],
    (id) => byId.get(id).c.expected.tries_used === 1 && byId.get(id).c.input.actions.filter((a) => 'check' in a).length === 2],
  // SK-069 mục 7.
  ['key-point-pictures', 'bài thật, ô nhắc lại đứng đầu không cướp ý nào', ['key-point-pictures-001', 'key-point-pictures-002', 'key-point-pictures-003'],
    (id) => deepEqual(byId.get(id).c.expected, [1, 2, 3])],
  ['key-point-pictures', 'hoà điểm: |i − j| nhỏ thắng, rồi j lớn thắng', ['key-point-pictures-006', 'key-point-pictures-007']],
  ['key-point-pictures', 'ô cùng thứ tự chỉ mất khi ô khác HƠN điểm, hoà thì giữ', ['key-point-pictures-008', 'key-point-pictures-009']],
  ['key-point-pictures', 'hai ý tranh cùng một ô', ['key-point-pictures-010']],
  // SK-069 Quyết định 5 và 8: ba case ghim sẵn kết quả hai cảnh báo để TS và Swift dùng chung một oracle.
  ['key-point-pictures', 'cảnh báo no_shared_words và same_best_group ghim ở vector',
    ['key-point-pictures-005', 'key-point-pictures-010', 'key-point-pictures-011'],
    (id) => {
      const w = byId.get(id).c.derived?.key_point_warnings;
      return !!w && (w.no_shared_words.length > 0 || w.same_best_group.length > 0);
    }],
  ['key-point-pictures', 'dưới ngưỡng hai từ chung → bước 4 phát ô cùng thứ tự', ['key-point-pictures-005', 'key-point-pictures-011'],
    (id) => byId.get(id).c.derived.key_point_scores.every((row) => row.every((x) => x < 2))],
  ['key-point-pictures', 'không có ô nào, hoặc ít ô hơn ý → null', ['key-point-pictures-004', 'key-point-pictures-005'],
    (id) => byId.get(id).c.expected.includes(null)],
  ['key-point-pictures', 'cắt đuôi (rivers/river, flowing/flowed) và ca "flies" không gộp với "fly"', ['key-point-pictures-012', 'key-point-pictures-013']],
  ['key-point-pictures', 'gạch nối tách hai từ, từ dừng bị bỏ', ['key-point-pictures-002', 'key-point-pictures-014']],
];
let covered = 0;
for (const [suite, need, ids, pred] of COVERAGE) {
  const holds = (id) => { try { return pred(id); } catch { return false; } };
  const bad = ids.filter((id) => !byId.has(id) || byId.get(id).suite !== suite || (pred && !holds(id)));
  if (bad.length) err(`${suite}.json`, '', `tình huống bắt buộc "${need}": case ${bad.join(', ')} không có hoặc không đúng điều kiện`);
  else covered++;
}
// Biên cửa sổ: tập age của các case biên phải đúng là {4, 5, 10, 21, 45, 46}.
const edgeAges = new Set(['009', '010', '011', '012', '013', '014'].flatMap((n) => Object.values(byId.get(`warmup-selection-${n}`)?.c.derived?.ages ?? {})));
for (const a of [4, 5, 10, 21, 45, 46]) if (!edgeAges.has(a)) err('warmup-selection.json', '', `thiếu case biên với age ${a}`);
// ≥ 3 cặp stars cùng input, khác kết quả, một bên 4/6 một bên 5/6.
const pairs = [];
const starCases = files.stars?.cases ?? [];
for (let a = 0; a < starCases.length; a++) for (let b = a + 1; b < starCases.length; b++) {
  const x = starCases[a];
  const y = starCases[b];
  const tx = effective(files.stars, x).pass_threshold ?? {};
  const ty = effective(files.stars, y).pass_threshold ?? {};
  const four = (t) => t.num * 6 === 4 * t.den;
  const five = (t) => t.num * 6 === 5 * t.den;
  if (deepEqual(x.input, y.input) && ((four(tx) && five(ty)) || (five(tx) && four(ty))) && !deepEqual(x.expected, y.expected)) pairs.push(`${x.id}/${y.id}`);
}
if (pairs.length < 3) err('stars.json', '/cases', `cần ≥ 3 cặp cùng lịch sử khác kết quả giữa 4/6 và 5/6, đang có ${pairs.length}`);
step('Tình huống bắt buộc của ticket', `${covered}/${COVERAGE.length}; cặp 4/6↔5/6: ${pairs.length} (${pairs.join(', ')})`);

if (SHOW_COVERAGE) {
  console.log('Tình huống bắt buộc (SK-003 "Nội dung phải có trong từng bộ") → case:');
  for (const [suite, need, ids] of COVERAGE) console.log(`  ${suite.padEnd(17)} ${need.padEnd(56)} ${ids.join(', ')}`);
  console.log('');
}

// ------------------------------------------------------------------ kết quả
console.log('check-vectors (SK-003)');
for (const s of steps) console.log(s);
for (const w of warnings) console.log(`  ! ${w}`);
if (errors.length) {
  console.log(`\nLỖI: ${errors.length}`);
  for (const e of errors) console.log(`  ${e}`);
  process.exit(1);
}
const total = Object.values(files).reduce((n, d) => n + (d.cases?.length ?? 0), 0);
console.log(`\nOK: ${Object.keys(files).length} file vector, ${total} case, không có lỗi hình dạng hay nhất quán`);
