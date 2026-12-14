// SK-178: `images check` and the keys of a selection file against the lesson markdown (src/images/keys.ts).
// Fixture: the markdown fixture lesson (test/fixtures/markdown/valid) with a complete manifest, then the
// markdown of SK-177 round 1 (q2 and q3 swapped, the manifest keeps its old keys).
import assert from "node:assert/strict";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";
import { runImagesCheck } from "../src/images/check.ts";
import { keyReport } from "../src/images/keys.ts";
import { LessonFinder } from "../src/images/lessons.ts";
import { selectionFileFor } from "../src/images/selection.ts";
import { imageRefs } from "../src/images/slots.ts";
import { CLI_ROOT } from "./helpers.ts";

const PICK = {
  title: "x",
  author: "A",
  license: "CC0 1.0",
  license_url: "https://creativecommons.org/publicdomain/zero/1.0/",
  source: "Wikimedia Commons",
  source_url: "https://commons.wikimedia.org/wiki/File:x.jpg",
  file_url: "https://upload.wikimedia.org/x.jpg",
};
const TOPIC = "an-uong-lanh-manh";
const LESSON = "thuc-an-cho-ta-nhung-gi";
const MD = path.join("content", "discoverer", TOPIC, `01-${LESSON}.md`);

describe("images check: khoá manifest so với markdown (SK-178)", () => {
  let root: string;
  let selection: string;
  const display = (file: string) => path.relative(root, file);
  const writeManifest = (images: Record<string, unknown>) => {
    mkdirSync(path.dirname(selection), { recursive: true });
    writeFileSync(selection, JSON.stringify({ images }, null, 2));
  };
  const report = () => keyReport([selection], display, new LessonFinder(undefined, display));
  const keysOfMarkdown = () => {
    const lesson = new LessonFinder(undefined, display).find(selection)?.lesson;
    assert.ok(lesson, "markdown fixture must load");
    return imageRefs("lesson", lesson.data).map((ref) => ref.key);
  };
  /** q2 and q3 swapped in the markdown, the keys q2_* / q3_* renamed with them: what SK-177 round 1 did. */
  const swapQ2Q3 = () => {
    const file = path.join(root, MD);
    const text = readFileSync(file, "utf8");
    const q2 = text.indexOf("### q2\n");
    const q3 = text.indexOf("### q3\n");
    const q4 = text.indexOf("### q4\n");
    const swapped = text.slice(0, q2) + text.slice(q3, q4).replaceAll("q3", "q2") + text.slice(q2, q3).replaceAll("q2", "q3") + text.slice(q4);
    writeFileSync(file, swapped);
  };

  before(() => {
    root = mkdtempSync(path.join(tmpdir(), "sk178-keys-"));
    cpSync(path.join(CLI_ROOT, "test", "fixtures", "markdown", "valid"), path.join(root, "content"), { recursive: true });
    selection = selectionFileFor(path.join(root, "content", "images"), "discoverer", TOPIC, LESSON);
  });
  after(() => rmSync(root, { recursive: true, force: true }));

  test("manifest khớp markdown (tray.* thừa cũng được): không báo mã mới nào", () => {
    writeManifest({ ...Object.fromEntries(keysOfMarkdown().map((key) => [key, PICK])), "tray.tray_legacy_old": PICK });
    const result = report();
    assert.deepEqual(result, { missingErrors: [], missingWarnings: [], orphans: [], crossLesson: [] });
  });

  test("tái hiện SK-177 vòng 1: đổi chỗ q2/q3 trong .md, manifest giữ khoá cũ: lựa chọn q2.q2_* và ô kho q3.q3_* thiếu (lỗi), khoá q3.q3_* mồ côi, exit 1", () => {
    writeManifest(Object.fromEntries(keysOfMarkdown().map((key) => [key, PICK])));
    swapQ2Q3();
    const result = report();
    const missing = result.missingErrors.filter((line) => /image_key_missing: hình q2\.q2_(sweet_potato|egg|water_spinach)/.test(line));
    assert.equal(missing.length, 3, result.missingErrors.join("\n"));
    for (const line of missing) {
      assert.ok(line.startsWith(`${MD}:`), line); // file .md + dòng
      assert.ok(line.includes("không có khoá trong content/images/discoverer/an-uong-lanh-manh/thuc-an-cho-ta-nhung-gi.json"), line);
      assert.match(line, /có thể câu hay lựa chọn đã đổi chỗ/);
    }
    assert.ok(result.orphans.some((line) => line.includes(":q3.q3_egg / image_key_orphan") && line.includes("q2.q2_egg đang thiếu")), result.orphans.join("\n"));
    assert.ok(result.orphans.some((line) => line.includes(":q2.q2_nutrients / image_key_orphan")), result.orphans.join("\n"));
    const printed: string[] = [];
    const log = console.log;
    console.log = (...args: unknown[]) => void printed.push(args.join(" "));
    try {
      assert.equal(runImagesCheck({ inputs: [selection], cacheDir: path.join(root, "image-cache"), display, rulesFile: path.join(CLI_ROOT, "..", "..", "content", "rules.json") }), 1);
    } finally {
      console.log = log;
    }
    const text = printed.join("\n");
    assert.match(text, /image_key_missing \(lỗi/);
    assert.match(text, /image_key_orphan/);
    assert.match(text, /image_key_missing lỗi 6 /);
  });

  test("khoá thiếu ngoài lựa chọn của câu (khoá câu q1, vocab) chỉ là cảnh báo, exit 0", () => {
    swapQ2Q3(); // back to the original order
    writeManifest(Object.fromEntries(keysOfMarkdown().filter((key) => key !== "q1" && key !== "q3" && !key.startsWith("vocab.nutrient")).map((key) => [key, PICK])));
    const result = report();
    assert.deepEqual(result.missingErrors, []);
    assert.ok(result.missingWarnings.some((line) => /image_key_missing: hình vocab\.nutrient /.test(line)), result.missingWarnings.join("\n"));
  });

  test("same_as sang bài khác trỏ khoá cấp câu: same_as_cross_lesson_question; trỏ khoá gốc (learn.*) thì không", () => {
    const other = selectionFileFor(path.join(root, "content", "images"), "discoverer", TOPIC, "other-lesson");
    mkdirSync(path.dirname(other), { recursive: true });
    writeFileSync(other, JSON.stringify({ images: { q1: PICK, "q2.q2_a": PICK, "learn.explore.explore_x": PICK } }));
    const own = Object.fromEntries(keysOfMarkdown().map((key) => [key, PICK]));
    writeManifest({
      ...own,
      "q1": { same_as: "q1", lesson: `${TOPIC}/other-lesson` },
      "vocab.nutrient": { same_as: "q2_a", lesson: `${TOPIC}/other-lesson` },
      "vocab.fat": { same_as: "explore_x", lesson: `${TOPIC}/other-lesson` },
    });
    const result = report();
    assert.equal(result.crossLesson.length, 2, result.crossLesson.join("\n"));
    assert.ok(result.crossLesson.some((line) => line.includes(":q1 / same_as_cross_lesson_question") && line.includes("q1 là khoá cấp câu")));
    assert.ok(result.crossLesson.some((line) => line.includes(":vocab.nutrient / ") && line.includes("q2.q2_a")));
    assert.ok(!result.crossLesson.some((line) => line.includes("vocab.fat")));
  });

  test("--strict liệt kê same_as_cross_lesson_question; mặc định chỉ đếm", () => {
    const run = (strict: boolean) => {
      const printed: string[] = [];
      const log = console.log;
      console.log = (...args: unknown[]) => void printed.push(args.join(" "));
      try {
        runImagesCheck({ inputs: [selection], cacheDir: path.join(root, "image-cache"), display, rulesFile: path.join(CLI_ROOT, "..", "..", "content", "rules.json"), strict });
      } finally {
        console.log = log;
      }
      return printed.join("\n");
    };
    assert.doesNotMatch(run(false), /same_as_cross_lesson_question cảnh báo/);
    assert.match(run(false), /same_as_cross_lesson_question 2 \(liệt kê bằng --strict\)/);
    assert.match(run(true), /same_as_cross_lesson_question \(cảnh báo, --strict\): 2/);
  });

  test("SK-180: khoá là đích same_as (bài khác dạng đầy đủ hoặc ngắn + lesson, hay cùng file) không bị báo mồ côi; khoá không ai trỏ vẫn bị báo", () => {
    const other = selectionFileFor(path.join(root, "content", "images"), "discoverer", TOPIC, "other-lesson");
    writeFileSync(other, JSON.stringify({ images: {
      q1: { same_as: "q8.q8_full", lesson: `${TOPIC}/${LESSON}` },
      "q2.q2_a": { same_as: "q8_short", lesson: `${TOPIC}/${LESSON}` },
    } }));
    writeManifest({
      ...Object.fromEntries(keysOfMarkdown().map((key) => [key, PICK])),
      "q8.q8_full": PICK,
      "q8.q8_short": PICK,
      "q8.q8_same_file": PICK,
      "q8.q8_pointer": { same_as: "q8_same_file" },
      "q8.q8_nobody": PICK,
    });
    const orphans = report().orphans.map((line) => /:(q8\.\w+) \/ image_key_orphan/.exec(line)?.[1]);
    // q8_pointer is itself an orphan (nobody points at it); the three targets are not; q8_nobody is.
    assert.deepEqual(orphans.sort(), ["q8.q8_nobody", "q8.q8_pointer"]);
    rmSync(other);
  });
});
