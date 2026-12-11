// SK-166: `images check` and same_as: a dead same_as is an error (resolved as build does), a same_as of a
// same_as (across lessons) is the warning same_as_chain with the suggested root. Selection files are
// written into a temporary root: <root>/discoverer/<topic>/<lesson>.json.
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, test } from "node:test";
import { runImagesCheck } from "../src/images/check.ts";
import { sameAsReport } from "../src/images/same-as.ts";

const picked = (name: string) => ({
  title: name,
  author: "A",
  license: "CC0 1.0",
  license_url: "https://creativecommons.org/publicdomain/zero/1.0/",
  source: "Wikimedia Commons",
  source_url: `https://commons.wikimedia.org/wiki/File:${name}.jpg`,
  file_url: `https://upload.wikimedia.org/${name}.jpg`,
});

describe("images check: same_as (SK-166)", () => {
  let root: string;
  const write = (topic: string, lesson: string, images: Record<string, unknown>) => {
    const dir = path.join(root, "discoverer", topic);
    mkdirSync(dir, { recursive: true });
    const file = path.join(dir, `${lesson}.json`);
    writeFileSync(file, JSON.stringify({ images }));
    return file;
  };
  const display = (file: string) => path.relative(root, file);
  before(() => {
    root = mkdtempSync(path.join(tmpdir(), "sk166-sameas-"));
  });
  after(() => rmSync(root, { recursive: true, force: true }));

  test("good pointers: no error, no chain", () => {
    const origin = write("t1", "origin", { a: picked("a") });
    const user = write("t1", "user", { b: { same_as: "a", lesson: "t1/origin" }, c: { same_as: "a", lesson: "t1/origin" } });
    const report = sameAsReport([origin, user], display);
    assert.deepEqual(report, { errors: [], chains: [] });
  });

  test("dead same_as: missing lesson file, missing key, in-file miss; exit 1 and file:key printed", () => {
    const file = write("t2", "dead", {
      a: picked("a"),
      no_file: { same_as: "a", lesson: "t2/nowhere" },
      no_key: { same_as: "zzz", lesson: "t2/dead" },
    });
    const broken = write("t2", "broken", { a: picked("a"), in_file: { same_as: "missing" } });
    const report = sameAsReport([file], display);
    assert.equal(report.chains.length, 0);
    assert.ok(report.errors.some((line) => line.startsWith("discoverer/t2/dead.json:no_file / ") && line.includes("t2/nowhere")), report.errors.join("\n"));
    assert.ok(report.errors.some((line) => line.startsWith("discoverer/t2/dead.json:no_key / ") && line.includes('"zzz"')), report.errors.join("\n"));
    // An in-file miss does not even load: reported with its key.
    const brokenReport = sameAsReport([broken], display);
    assert.ok(brokenReport.errors.some((line) => line.startsWith("discoverer/t2/broken.json:in_file / ")), brokenReport.errors.join("\n"));
    const printed: string[] = [];
    const log = console.log;
    console.log = (...args: unknown[]) => void printed.push(args.join(" "));
    try {
      assert.equal(runImagesCheck({ inputs: [file], cacheDir: path.join(root, "cache"), display }), 1);
    } finally {
      console.log = log;
    }
    assert.match(printed.join("\n"), /discoverer\/t2\/dead\.json:no_file /);
  });

  test("same_as_chain: a same_as of a same_as warns with the root, exit stays 0", () => {
    const origin = write("t3", "origin", { a: picked("a"), mid: { same_as: "a" } });
    const user = write("t3", "user", { b: { same_as: "mid", lesson: "t3/origin" } });
    const report = sameAsReport([origin, user], display);
    assert.deepEqual(report.errors, []);
    assert.equal(report.chains.length, 1);
    assert.match(report.chains[0]!, /^discoverer\/t3\/user\.json:b \/ same_as_chain cảnh báo: .*t3\/origin mid .* same_as tới a; trỏ thẳng t3\/origin a$/);
    const printed: string[] = [];
    const log = console.log;
    console.log = (...args: unknown[]) => void printed.push(args.join(" "));
    try {
      assert.equal(runImagesCheck({ inputs: [origin, user], cacheDir: path.join(root, "cache"), display }), 0);
    } finally {
      console.log = log;
    }
    assert.match(printed.join("\n"), /same_as chết 0 · same_as_chain 1/);
  });

  test("a composed part that is a dead same_as is an error too", () => {
    const file = write("t4", "composed", {
      a: picked("a"),
      m: { title: "M", composed: { file: "content/images/composed/t4/m.jpg", parts: [{ same_as: "a" }, { same_as: "x", lesson: "t4/gone" }] } },
    });
    const report = sameAsReport([file], display);
    assert.equal(report.errors.length, 1, report.errors.join("\n"));
    assert.match(report.errors[0]!, /^discoverer\/t4\/composed\.json:m \/ .*phần 2/);
  });
});
