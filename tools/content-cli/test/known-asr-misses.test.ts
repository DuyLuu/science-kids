// SK-172: known ASR misses table (parser), classification k/q/m, tts report labels, `asr-flags` CLI.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { describe, test } from "node:test";
import { canonWord, classifyClip, diffWords, flagCodesFromLabels, labelClips, loadMissTable, parseMissTable, words } from "../src/tts/known-asr-misses.ts";
import { classifyRecords, recordsFromLog, recordsFromReport, renderAsrFlags } from "../src/tts/asr-flags.ts";
import { CLI_ROOT } from "./helpers.ts";

const table = (text: string) => parseMissTable(text);
const T = table(["ong → ông", "li → ly # SK-170 25 clip", "thợ lặn → thở lặng", "me ri → mary", "# cả dòng chú thích", "trong → trông", "sóng → sống", "giun → dung"].join("\n"));
const asr = (hyp: string[], flags = ["asr"]) => ({ flags, hyp });

describe("known-asr-misses: parser", () => {
  test("chú thích đầu dòng và cuối dòng, nguồn sau # được giữ", () => {
    assert.equal(T.errors.length, 0);
    assert.equal(T.pairs.size, 7);
    assert.equal([...T.pairs.values()].find((p) => p.x[0] === "li")!.source, "SK-170 25 clip");
  });
  test("cặp nhiều tiếng, maxX/maxY", () => {
    assert.equal(T.maxX, 2);
    assert.equal(T.maxY, 2);
  });
  test("NFC: dấu rời cho cùng kết quả với dấu dựng sẵn; chữ hoa không khác", () => {
    const decomposed = "ông".normalize("NFD"); // "ông" kiểu tổ hợp
    const a = table("ong → " + decomposed);
    const b = table("ONG → ÔNG");
    assert.deepEqual([...a.pairs.keys()], [...b.pairs.keys()]);
    assert.deepEqual([...a.pairs.values()][0]!.y, ["ông"]);
    assert.equal(canonWord("hoá".normalize("NFD")), canonWord("hóa"));
  });
  test("thiếu → : lỗi có số dòng", () => {
    const t = table("ong → ông\n\nsai dòng này\n");
    assert.deepEqual(t.errors.map((e) => e.line), [3]);
    assert.match(t.errors[0]!.message, /thiếu/);
  });
  test("vế trái rỗng và vế phải rỗng: lỗi có số dòng", () => {
    const t = table("→ ông\nme ri → \nong → ông # ok");
    assert.deepEqual(t.errors.map((e) => e.line), [1, 2]);
    assert.equal(t.pairs.size, 1);
  });
  test("cặp trùng: cảnh báo kèm dòng đầu, giữ dòng đầu; hoa thường và dấu kiểu cũ cũng là trùng", () => {
    const t = table("ong → ông\nvì → vị\nONG → Ông\nhoá → hóa\nhóa → hoá");
    assert.equal(t.pairs.size, 3);
    assert.deepEqual(t.warnings.map((w) => w.line), [3, 5]);
    assert.match(t.warnings[0]!.message, /dòng 1/);
  });
  test("hai dấu → trong một dòng là lỗi", () => {
    assert.equal(table("a → b → c").errors.length, 1);
  });
  test("file trong git: không lỗi, không trùng, đủ cặp tối thiểu, không có cặp 'không thêm'", () => {
    const real = loadMissTable();
    assert.equal(real.warnings.length, 0);
    const has = (x: string, y: string) => real.pairs.has(`${x.split(" ").map(canonWord).join(" ")}→${y.split(" ").map(canonWord).join(" ")}`);
    const need = [
      "ong/ông",
      "vồng/vòng",
      "li/ly",
      "cuội/cụi",
      "me ri/mary",
      "vảy/vẫy",
      "đọng/động",
      "trong/trông",
      "trong/trồng",
      "muỗi/mũi",
      "sóng/sống",
      "hươu/hưu",
      "hươu/hư",
      "nhím/nhiếm",
      "nhím/nhiễm",
      "diều/dìu",
      "hoá/hóa",
      "ễnh/ảnh",
      "rệp/rẹp",
      "vì/vị",
      "long/lông",
      "dung/dùng",
      "giun/dung",
      "giun/dùng",
      "pô líp/polyp",
      "mác ma/magma",
      "ruồi/rùi",
      "thằn/thằng",
      "thìa/thịa",
      "nòng/nồng",
      "dơi/giời",
      "sưởi/sửa",
      "sưởi/sửi",
      "nguội/ngụi",
      "nguội/ngụy",
      "chũi/chuỗi",
      "sương/xương",
      "xốp/sốt",
      "ô xi/oxy",
      "ti vi/tv",
      "ca na đa/canada",
      "xa ha ra/sahara",
      "grin len/greenland",
      "thợ lặn/thở lặng",
    ];
    for (const pair of need) {
      const [x, y] = pair.split("/");
      assert.ok(has(x!, y!), `thiếu cặp ${pair}`);
    }
    for (const [x, y] of [["họng", "hồng"], ["loé", "lé"], ["trầm", "chầm"], ["trơ", "chơ"], ["ghềnh", "gền"], ["sưởi", "sử"], ["sét", "xét"], ["cuội", "cùi"], ["thằn lằn", "thằng làng"], ["chong chóng", "trong trống"]]) {
      assert.ok(!has(x!, y!), `không được có cặp ${x} → ${y}`);
    }
    for (const pair of real.pairs.values()) assert.ok(pair.y.length > 0 && pair.x.length > 0);
  });
});

describe("known-asr-misses: phân loại", () => {
  test("clip không cờ: không phân loại", () => {
    assert.equal(classifyClip("ong bay", { flags: [], hyp: ["ông bay", "ông bay"] }, T), null);
  });
  test("chỉ lệch cặp quen ở cả hai lượt: q, ghi cặp đã khớp", () => {
    const r = classifyClip("Con ong bay.", asr(["con ông bay", "con ông bay"]), T)!;
    assert.equal(r.class, "q");
    assert.deepEqual(r.known_pairs, ["ong→ông"]);
    assert.deepEqual(r.unknown_pairs, []);
  });
  test("một lượt nghe đúng, một lượt lệch cặp quen: q", () => {
    assert.equal(classifyClip("Con ong bay.", asr(["con ong bay", "con ông bay"]), T)!.class, "q");
  });
  test("một lượt có thêm chỗ lệch lạ: m, ghi chỗ lạ", () => {
    const r = classifyClip("Con ong bay trên cao.", asr(["con ông bay trên cao", "con ông bay trên cào"]), T)!;
    assert.equal(r.class, "m");
    assert.deepEqual(r.unknown_pairs, ["cao→cào"]);
    assert.deepEqual(r.known_pairs, ["ong→ông"]);
  });
  test("cặp ngược chiều không có trong bảng: m", () => {
    assert.equal(classifyClip("Con ông bay", asr(["con ong bay", "con ong bay"]), T)!.class, "m");
    assert.equal(classifyClip("rừng trông", asr(["rừng trong", "rừng trong"]), T)!.class, "m");
  });
  test("biến thể dấu kiểu cũ/mới và hoa thường, dấu câu, gạch nối: q không cần dòng bảng", () => {
    const empty = table("");
    assert.equal(classifyClip("Hoá thạch, loé sáng", asr(["hóa thạch lóe sáng", "hóa thạch lóe sáng"]), empty)!.class, "m", "không chỗ lệch nào: không giải thích được cờ");
    assert.equal(classifyClip("Hoá thạch ong", asr(["hóa thạch ông", "hóa thạch ông"]), table("ong → ông"))!.class, "q");
    assert.equal(classifyClip("loé khoẻ ong", asr(["lóe khỏe ông", "lóe khỏe ông"]), table("ong → ông"))!.class, "q");
    assert.equal(classifyClip("Ha-oai, ong!", asr(["ha oai ông", "ha oai ông"]), table("ong → ông"))!.class, "q");
    assert.deepEqual(diffWords(words("hoá"), words("hóa")), []);
  });
  test("không bỏ thanh điệu nói chung: hoá ≠ hòa", () => {
    assert.equal(classifyClip("hoá học", asr(["hòa học", "hòa học"]), table("ong → ông"))!.class, "m");
  });
  test("cờ kỹ thuật kèm cặp quen: vẫn k, không bao giờ hạ xuống q", () => {
    for (const flag of ["long_pause", "cut_end", "no_lead", "engine_retry", "too_short", "silent"]) {
      const r = classifyClip("Con ong bay.", asr(["con ông bay", "con ông bay"], ["asr", flag]), T)!;
      assert.equal(r.class, "k", flag);
      assert.ok(r.reasons.includes(flag));
    }
    assert.equal(classifyClip("Con ong bay.", asr(["con ong bay", "con ong bay"], ["long_pause"]), T)!.class, "k");
  });
  test("máy nghe rỗng ở một lượt: k", () => {
    const r = classifyClip("mây", asr(["", "mây"]), T)!;
    assert.equal(r.class, "k");
    assert.deepEqual(r.reasons, ["asr_empty"]);
    assert.equal(classifyClip("ong", asr([""]), T)!.class, "k");
    assert.equal(classifyClip("ong", asr([]), T)!.class, "k", "không có lượt nào");
    assert.equal(classifyClip("ong", asr(["…", "ông"]), T)!.class, "k", "chỉ còn dấu câu = rỗng");
  });
  test("độ dài lệch quá nửa hoặc gấp đôi: k; đúng ½ và đúng gấp đôi chưa tới ngưỡng", () => {
    assert.equal(classifyClip("một hai ba bốn", asr(["một", "một"]), T)!.class, "k");
    assert.equal(classifyClip("một hai", asr(["một hai ba bốn ba", "một hai ba bốn ba"]), T)!.class, "k");
    assert.notEqual(classifyClip("ong bay cao lắm", asr(["ông bay", "ông bay"]), T)!.class, "k");
    assert.notEqual(classifyClip("ong bay", asr(["ông bay thật cao", "ông bay thật cao"]), T)!.class, "k");
  });
  test("cặp nhiều tiếng khớp đúng; cắt đôi một cặp nhiều tiếng thì không tính", () => {
    const r = classifyClip("Thợ lặn xuống biển", asr(["thở lặng xuống biển", "thở lặng xuống biển"]), T)!;
    assert.equal(r.class, "q");
    assert.deepEqual(r.known_pairs, ["thợ lặn→thở lặng"]);
    assert.equal(classifyClip("Thợ lặn xuống biển", asr(["thở lặn xuống biển", "thở lặn xuống biển"]), T)!.class, "m");
  });
  test("hunk ghép từ nhiều cặp liền nhau: me ri + ong", () => {
    const r = classifyClip("me ri ong", asr(["mary ông", "mary ông"]), T)!;
    assert.equal(r.class, "q");
    assert.deepEqual(r.known_pairs.sort(), ["me ri→mary", "ong→ông"]);
  });
  test("bỏ mất chữ hoặc thêm chữ (vế rỗng) không bao giờ là cặp quen", () => {
    assert.equal(classifyClip("Cá voi me ri bơi", asr(["cá voi bơi", "cá voi bơi"]), T)!.class, "m");
    assert.equal(classifyClip("Cá voi bơi", asr(["cá voi mary bơi", "cá voi mary bơi"]), T)!.class, "m");
  });
  test("chữ lệch cùng số tiếng: báo từng tiếng lạ riêng, tiếng quen ghi vào known", () => {
    const r = classifyClip("ong và cuội", asr(["ông và cụi", "ông và cụi"]), T)!;
    assert.equal(r.class, "m");
    assert.deepEqual(r.known_pairs, ["ong→ông"]);
    assert.deepEqual(r.unknown_pairs, ["cuội→cụi"]);
  });
  test("cờ asr nhưng không tìm ra chỗ lệch: m (cần nghe), lý do no_text_diff", () => {
    const r = classifyClip("ong bay", asr(["ong bay", "ong bay"]), T)!;
    assert.equal(r.class, "m");
    assert.deepEqual(r.reasons, ["no_text_diff"]);
  });
  test("nhãn cờ trong log về mã cờ", () => {
    assert.deepEqual(flagCodesFromLabels("máy nghe ra sai chữ hoặc sai thanh; ngắt quá 0,8 s"), ["asr", "long_pause"]);
  });
});

describe("tts report: nhãn asr_class cho CheckResult giả", () => {
  const clips = [
    { text: "Con ong bay", check: { flags: ["asr"], hyp: ["con ông bay", "con ông bay"] } },
    { text: "Con ong bay cao", check: { flags: ["asr"], hyp: ["con ông bay cào", "con ông bay cào"] } },
    { text: "Con ong bay xa", check: { flags: ["asr", "long_pause"], hyp: ["con ông bay xa", "con ông bay xa"] } },
    { text: "Con ong sạch", check: { flags: [], hyp: ["con ong sạch", "con ong sạch"] } },
    { text: "chưa kiểm" },
  ];
  test("k/q/m đếm đúng; clip không cờ hoặc chưa kiểm không có nhãn", () => {
    const out = labelClips(clips, T);
    assert.deepEqual([out.k, out.q, out.m], [1, 1, 1]);
    assert.equal(out.labels.get(clips[0]!)!.class, "q");
    assert.deepEqual(out.labels.get(clips[0]!)!.known_pairs, ["ong→ông"]);
    assert.deepEqual(out.labels.get(clips[1]!)!.unknown_pairs, ["cao→cào"]);
    assert.equal(out.labels.get(clips[2]!)!.class, "k");
    assert.equal(out.labels.has(clips[3]!), false);
    assert.equal(out.labels.has(clips[4]!), false);
  });
  test("command.ts gắn asr_class, known_pairs, unknown_pairs, flagged_known, flagged_listen và giữ still_flagged", () => {
    const source = readFileSync(path.join(CLI_ROOT, "src/tts/command.ts"), "utf8");
    for (const name of ["asr_class", "known_pairs", "unknown_pairs", "flagged_known", "flagged_listen", "still_flagged"]) assert.ok(source.includes(name), name);
  });
});

describe("asr-flags: đọc log và báo cáo, gom theo chữ", () => {
  const log = [
    "Input: x",
    `  ⚑ "Con ong bay": máy nghe ra sai chữ hoặc sai thanh · máy nghe: "con ông bay" / "con ông bay"`,
    `  ⚑ "Con \\"ong\\" bay": máy nghe ra sai chữ hoặc sai thanh · máy nghe: "con ông bay" / "con ông bay" · nhóm q`,
    `  ⚑ "Đá nóng": ngắt quá 0,8 s · máy nghe: "đá nóng"`,
    `  ⚑ "mây": máy nghe ra sai chữ hoặc sai thanh · máy nghe: "" / "mây"`,
    `  ⚑ "Con ong cao": máy nghe ra sai chữ hoặc sai thanh · máy nghe: "con ông cào" / "con ông cao"`,
  ].join("\n");
  test("log: nhãn về mã, chuỗi có dấu nháy kép, đuôi nhóm bị bỏ qua", () => {
    const records = recordsFromLog("/x/tts-vi-discoverer-dai-duong.log", log);
    assert.equal(records.length, 5);
    assert.deepEqual(records[1]!.text, 'Con "ong" bay');
    assert.deepEqual(records[1]!.hyp, ["con ông bay", "con ông bay"]);
    assert.deepEqual(records[2]!.flags, ["long_pause"]);
    assert.deepEqual(records[0]!.topics, ["dai-duong"]);
  });
  test("báo cáo json: chỉ clip còn cờ; chủ đề lấy từ topic.json", () => {
    const json = {
      inputs: [{ file: "/r/content/.build/tts/discoverer/dai-duong/topic.json", kind: "topic" }],
      clips: [
        { text: "Con ong bay", check: { flags: ["asr"], heard: ["con ông bay", "con ông bay"] } },
        { text: "Sạch", check: { flags: [], heard: ["sạch"] } },
        { text: "Không kiểm" },
      ],
    };
    const records = recordsFromReport("/r/content/.audio/report-dai-duong-01-vi.json", json);
    assert.deepEqual(records.map((r) => [r.text, r.topics[0]]), [["Con ong bay", "dai-duong"]]);
  });
  test("gom cùng chữ từ hai log, tổng k+q+m = số clip, k không bị bỏ", () => {
    const a = recordsFromLog("/x/tts-vi-discoverer-dai-duong.log", log);
    const b = recordsFromLog("/y/tts-vi-discoverer-da-va-dat.log", log);
    const report = classifyRecords([...a, ...b], T);
    assert.equal(report.rawRecords, 10);
    assert.equal(report.clips.length, 5, "'Con ong bay' và 'Con \"ong\" bay' là hai chữ khác nhau");
    assert.equal(report.k.length + report.q.length + report.m.length, report.clips.length);
    assert.deepEqual(report.k.map((c) => c.text).sort(), ["mây", "Đá nóng"].sort());
    assert.deepEqual(report.k.find((c) => c.text === "Đá nóng")!.topics, ["da-va-dat", "dai-duong"]);
    const md = renderAsrFlags(report, ["a.log"]);
    assert.match(md, /## \(k\)/);
    assert.match(md, /\| ong \| ông \| 2 \|/);
    for (const clip of report.clips) assert.ok(md.includes(JSON.stringify(clip.text)), `mất clip ${clip.text}`);
  });
  test("hai lượt từ hai log gộp: một lượt lệch lạ làm cả clip thành m", () => {
    const one = recordsFromLog("/x/tts-vi-discoverer-a.log", `  ⚑ "Con ong cao": máy nghe ra sai chữ hoặc sai thanh · máy nghe: "con ông cao" / "con ông cao"`);
    const two = recordsFromLog("/y/tts-vi-discoverer-b.log", `  ⚑ "Con ong cao": máy nghe ra sai chữ hoặc sai thanh · máy nghe: "con ông cào" / "con ông cào"`);
    assert.equal(classifyRecords(one, T).q.length, 1);
    assert.equal(classifyRecords([...one, ...two], T).m.length, 1);
  });
});

describe("asr-flags: CLI không sinh audio, không spawn", () => {
  test("in số k/q/m, ghi markdown, exit 0; thiếu đối số exit 2", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "asr-flags-"));
    try {
      const logFile = path.join(dir, "tts-vi-discoverer-dai-duong.log");
      writeFileSync(logFile, `  ⚑ "Con ong bay": máy nghe ra sai chữ hoặc sai thanh · máy nghe: "con ông bay" / "con ông bay"\n  ⚑ "mây": máy nghe ra sai chữ hoặc sai thanh · máy nghe: "" / "mây"\n`);
      const out = path.join(dir, "out.md");
      const run = spawnSync("node", ["src/cli.ts", "asr-flags", logFile, "--out", out], { cwd: CLI_ROOT, encoding: "utf8" });
      assert.equal(run.status, 0, run.stderr);
      assert.match(run.stdout, /\(k\) kỹ thuật 1 · \(q\) nhầm quen 1 · \(m\) cần nghe 0/);
      assert.match(readFileSync(out, "utf8"), /"mây"/);
      assert.equal(spawnSync("node", ["src/cli.ts", "asr-flags"], { cwd: CLI_ROOT, encoding: "utf8" }).status, 2);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe("SK-172 tester: ca biên (k không bị hạ, bảng thật)", () => {
  test("cùng chữ ở hai log: log A chỉ asr cặp quen, log B có ngắt quá dài: gộp cờ thành k", () => {
    const a = recordsFromLog("/x/tts-vi-discoverer-a.log", `  ⚑ "Con ong bay": máy nghe ra sai chữ hoặc sai thanh · máy nghe: "con ông bay" / "con ông bay" · nhóm q`);
    const b = recordsFromLog("/y/tts-vi-discoverer-b.log", `  ⚑ "Con ong bay": ngắt quá 0,8 s · máy nghe: "con ong bay" / "con ong bay"`);
    assert.equal(classifyRecords(a, T).q.length, 1);
    const both = classifyRecords([...a, ...b], T);
    assert.equal(both.k.length, 1);
    assert.equal(both.q.length, 0);
  });
  test("nhãn cờ lạ trong log không bị coi là asr: k", () => {
    const rec = recordsFromLog("/x/tts-vi-discoverer-a.log", `  ⚑ "Con ong bay": nhãn mới chưa biết · máy nghe: "con ông bay" / "con ông bay"`);
    assert.equal(classifyRecords(rec, T).k.length, 1);
  });
  test("bảng thật: không có dòng nào vế phải rỗng, cặp (k) của SK-170 vẫn k dù mọi chữ lệch đều trong bảng", () => {
    const real = loadMissTable();
    assert.equal(real.errors.length, 0);
    assert.equal(real.warnings.length, 0);
    const r = classifyClip("Con ong bay", { flags: ["asr", "cut_end"], hyp: ["con ông bay", "con ông bay"] }, real)!;
    assert.equal(r.class, "k");
    assert.equal(classifyClip("ong", { flags: ["asr"], hyp: ["ông", ""] }, real)!.class, "k");
  });
  test("bảng thật: chiều ngược và cặp 'không thêm' không tự khớp", () => {
    const real = loadMissTable();
    const one = (ref: string, heard: string) => classifyClip(ref, { flags: ["asr"], hyp: [heard, heard] }, real)!.class;
    assert.equal(one("ông bay cao", "ong bay cao"), "m");
    for (const [x, y] of [["họng", "hồng"], ["trầm", "chầm"], ["trơ", "chơ"], ["ghềnh", "gền"], ["sét", "xét"], ["cuội", "cùi"], ["thằn lằn", "thằng làng"], ["chong chóng", "trong trống"]]) {
      assert.equal(one(`${x} bay cao`, `${y} bay cao`), "m", `${x} → ${y}`);
    }
  });
});
