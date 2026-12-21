// SK-188: the motion_scene block end to end on a fixture (no model, no real content):
// markdown (### moon_scene with #### layer, track, cue, predict) -> JSON, one test per scene_* code
// (JSON edits through checkAgeRules; markdown edits through checkMarkdown to see the file:line), the
// Spoken strings and pictures the pipeline (tts, images, build) finds in a scene, and build putting it into the pack.
// Fixture: test/fixtures/scene/discoverer/an-uong-lanh-manh = the Discoverer markdown fixture of SK-027
// plus one scene after the first group of its Học. The moon here is test text, not lesson content.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, describe, mock, test } from "node:test";
import sharp from "sharp";
import { runImagesFetch } from "../src/images/fetch.ts";
import { CACHE_FORMAT } from "../src/cache.ts";
import { loadRules, type Rules } from "../src/build/rules.ts";
import { imageRefs } from "../src/images/slots.ts";
import { checkMarkdown } from "../src/markdown/check.ts";
import { collectSpoken } from "../src/spoken.ts";
import { checkAgeRules, ISSUE_LEVELS, type AgeDoc, type Issue, type IssueCode } from "../src/validate/age-rules.ts";
import { BLOCK_FIRST_APP_VERSION } from "../src/validate/format-renderers.ts";
import { glowDotPoints, SCENE_DEFAULTS, SCENE_PRIMITIVES, SCENE_PROPS } from "../src/validate/scene-rules.ts";
import { CLI_ROOT, rulesFileWithoutRubric } from "./helpers.ts";

const cli = path.join(CLI_ROOT, "src", "cli.ts");
const FIXTURE_ROOT = path.join(CLI_ROOT, "test", "fixtures", "scene");
const TOPIC_DIR = path.join(FIXTURE_ROOT, "discoverer", "an-uong-lanh-manh");
const LESSON_MD = "01-thuc-an-cho-ta-nhung-gi.md";
const sha = (data: string | Buffer) => createHash("sha256").update(data).digest("hex");

const SCENE_CODES = [
  "scene_axis_range", "scene_t_out_of_range", "scene_cue_not_increasing", "scene_keyframe_not_increasing", "scene_cue_count", "scene_say_too_long", "scene_layer_missing",
  "scene_track_prop_invalid", "scene_track_duplicate", "scene_flash_rate", "scene_primitive_unknown", "scene_image_missing", "scene_after_group_missing", "scene_predict_no_answer", "scene_predict_many_answers",
  "scene_option_image_missing", "scene_label_too_long", "scene_label_count", "scene_layer_count", "scene_wave_ring_no_backdrop",
] as const;

let scratch: string;
let rulesFile: string;
let rules: Rules;
let topicJson: Record<string, any>;
let lessonJson: Record<string, any>;

function check(inputs: string[], file = rulesFile, minAppVersion = "0.5.0") {
  return checkMarkdown({ inputs, rulesFile: file, minAppVersion, display: (f) => path.relative(CLI_ROOT, f), idsCommand: () => "ids" });
}

before(() => {
  scratch = mkdtempSync(path.join(tmpdir(), "content-cli-sk188-"));
  rulesFile = rulesFileWithoutRubric();
  const loaded = loadRules(rulesFile);
  assert.deepEqual(loaded.errors, []);
  rules = loaded.rules!;
  const report = check([TOPIC_DIR]);
  assert.ok(report.ok, JSON.stringify(report));
  assert.deepEqual(report.issues.filter((issue) => issue.severity === "error"), [], "the fixture has no error");
  topicJson = report.topics[0]!.topic.data as Record<string, any>;
  lessonJson = report.topics[0]!.lessons[0]!.data as Record<string, any>;
});
after(() => rmSync(scratch, { recursive: true, force: true }));

const doc = (data: Record<string, any>, display = "lesson.json"): AgeDoc => ({ display, data: data as AgeDoc["data"] });
function ageIssues(lesson: Record<string, any>, opts: { minAppVersion?: string; mode?: "build" | "validate"; rules?: Rules } = {}): Issue[] {
  return checkAgeRules([doc(topicJson, "topic.json"), doc(lesson)], opts.rules ?? rules, { minAppVersion: opts.minAppVersion ?? "0.5.0", mode: opts.mode ?? "validate", rulesDisplay: "rules.json" });
}
const sceneCodes = (issues: Issue[]) => issues.filter((issue) => issue.code.startsWith("scene_")).map((issue) => `${issue.code} ${issue.severity} ${issue.pointer}`);
/** The lesson with its scene (learn[1]) changed. */
const editScene = (change: (scene: Record<string, any>) => void) => {
  const copy = structuredClone(lessonJson);
  change(copy.learn[1]);
  return copy;
};
const SCENE = "/learn/1";

describe("markdown → JSON (SK-188 hợp đồng)", () => {
  test("### moon_scene: learn = [explore_groups, motion_scene, word_list]; khoá theo thứ tự properties của schema", () => {
    assert.deepEqual(lessonJson.learn.map((block: { type: string }) => block.type), ["explore_groups", "motion_scene", "word_list"]);
    const scene = lessonJson.learn[1];
    assert.deepEqual(Object.keys(scene), ["id", "key", "type", "version", "min_app_version", "after_group", "title", "frame", "axis", "layers", "tracks", "cues", "predict"]);
    assert.equal(scene.after_group, "explore_carb");
    assert.deepEqual(scene.frame, { width: 360, height: 300 });
    assert.deepEqual(scene.axis, { unit: "day", min: 0, max: 29.5, label: { en: "One trip, about a month", vi: "Một vòng, khoảng một tháng" } });
    assert.deepEqual(scene.layers.map((layer: any) => [layer.key, layer.kind]), [["space", "image"], ["earth", "image"], ["moon_top", "primitive"], ["moon_sky", "primitive"]]);
    assert.deepEqual(Object.keys(scene.layers[0]), ["key", "kind", "image", "x", "y", "w", "h"]);
    assert.deepEqual(Object.keys(scene.layers[2]), ["key", "kind", "shape", "color", "dark_color", "x", "y", "w", "h", "rotation", "angle", "orbit", "orbit_angle"]);
    assert.deepEqual(scene.layers[2].orbit, { cx: 95, cy: 150, radius: 60 });
    assert.deepEqual(scene.tracks[0], { key: "moon_top_orbit", layer: "moon_top", prop: "orbit_angle", frames: [{ t: 0, v: 180 }, { t: 29.5, v: 540 }] });
    assert.deepEqual(scene.cues.map((cue: any) => cue.t), [0, 7.4, 14.75, 29.5]);
    assert.deepEqual(Object.keys(scene.cues[0]), ["key", "t", "say", "alt"]);
    assert.deepEqual(Object.keys(scene.predict), ["question", "options", "explanation_correct", "explanation_wrong"]);
    assert.deepEqual(scene.predict.options.map((option: any) => [option.key, option.correct]), [["opt_same", undefined], ["opt_change", true], ["opt_gone", undefined]]);
  });

  test("bài mẫu: không lỗi; hai cảnh báo scene_image_missing (hai lớp ảnh chưa có ảnh); không format_not_rendered ở app 0.5.0", () => {
    const issues = ageIssues(lessonJson);
    assert.deepEqual(sceneCodes(issues), [`scene_image_missing warning ${SCENE}/layers/0/image`, `scene_image_missing warning ${SCENE}/layers/1/image`]);
    assert.equal(issues.filter((issue) => issue.code === "format_not_rendered").length, 0);
    assert.equal(issues.filter((issue) => issue.severity === "error").length, 0, JSON.stringify(issues.filter((issue) => issue.severity === "error")));
  });

  test("bảng mức: 20 mã scene_*, scene_image_missing build lỗi / validate cảnh báo, scene_wave_ring_no_backdrop cảnh báo, 18 mã còn lại là lỗi; app 0.4.0 chưa vẽ motion_scene (build: lỗi, validate: cảnh báo)", () => {
    assert.deepEqual(Object.fromEntries(SCENE_CODES.map((code) => [code, ISSUE_LEVELS[code]])), { ...Object.fromEntries(SCENE_CODES.map((code) => [code, "error"])), scene_image_missing: "build: error, validate: warning", scene_wave_ring_no_backdrop: "warning" });
    assert.equal(BLOCK_FIRST_APP_VERSION.motion_scene, "0.5.0");
    const lesson = structuredClone(lessonJson);
    delete lesson.learn[1].min_app_version;
    const build = ageIssues(lesson, { minAppVersion: "0.4.0", mode: "build" }).filter((issue) => issue.code === "format_not_rendered");
    assert.deepEqual(build.map((issue) => `${issue.severity} ${issue.pointer}`), [`error ${SCENE}/type`]);
    const validate = ageIssues(lesson, { minAppVersion: "0.4.0" }).filter((issue) => issue.code === "format_not_rendered");
    assert.deepEqual(validate.map((issue) => `${issue.severity} ${issue.pointer}`), [`warning ${SCENE}/type`]);
  });

  test("hình nguyên thuỷ và thuộc tính chuyển động của từng loại lớp (hợp đồng cho ios-dev)", () => {
    assert.deepEqual([...SCENE_PRIMITIVES], ["lit_disc", "wave_ring", "glow_dots"]);
    assert.deepEqual(Object.keys(SCENE_PROPS).sort(), ["glow_dots", "image", "label", "lit_disc", "wave_ring"]);
    assert.deepEqual(SCENE_PROPS.label, ["x", "y", "opacity"]);
    assert.deepEqual(SCENE_DEFAULTS, { cue_count: [3, 6], say_max_chars: { en: 60, vi: 70 }, say_max_words_en: 10 });
  });
});

describe("mã lỗi của validate (JSON, mỗi mã một chỉnh sửa)", () => {
  const only = (lesson: Record<string, any>, code: IssueCode) => sceneCodes(ageIssues(lesson).filter((issue) => issue.code === code));

  test("scene_wave_ring_no_backdrop (cảnh báo): wave_ring cần lớp hình đầu là ảnh phủ cả khung 360x300 (tâm 180,150); đúng thì im", () => {
    const ring = { key: "ring", kind: "primitive", shape: "wave_ring", x: 100, y: 100, w: 120, h: 120 };
    const backdrop = { key: "bg", kind: "image", image: { asset: "a.webp", alt: { en: "a", vi: "b" } }, x: 180, y: 150, w: 360, h: 300 };
    const run = (layers: unknown[]) => only(editScene((scene) => { scene.layers = layers; scene.tracks = [{ key: "t1", layer: "ring", prop: "radius", frames: [{ t: 0, v: 0 }, { t: 1, v: 50 }] }]; }), "scene_wave_ring_no_backdrop");
    assert.deepEqual(run([backdrop, ring]), []);
    assert.deepEqual(run([{ ...backdrop, w: 380, h: 320 }, ring]), []);
    assert.deepEqual(run([{ key: "lbl", kind: "label", label: { en: "A", vi: "B" }, x: 1, y: 1, anchor: "leading", tone: "light" }, backdrop, ring]), [], "nhãn không tính là lớp đầu");
    assert.deepEqual(run([ring, backdrop]), [`scene_wave_ring_no_backdrop warning ${SCENE}/layers/0`]);
    assert.deepEqual(run([{ ...backdrop, w: 200 }, ring]), [`scene_wave_ring_no_backdrop warning ${SCENE}/layers/1`]);
    assert.deepEqual(run([{ ...backdrop, x: 100 }, ring]), [`scene_wave_ring_no_backdrop warning ${SCENE}/layers/1`]);
    assert.deepEqual(run([{ key: "bg", kind: "primitive", shape: "lit_disc", x: 180, y: 150, w: 360, h: 300 }, ring]), [`scene_wave_ring_no_backdrop warning ${SCENE}/layers/1`]);
  });

  test("scene_cue_not_increasing: mốc 3 có t = 5 sau mốc 2 có t = 7.4; trùng t cũng lỗi", () => {
    assert.deepEqual(only(editScene((scene) => { scene.cues[2].t = 5; }), "scene_cue_not_increasing"), [`scene_cue_not_increasing error ${SCENE}/cues/2/t`]);
    assert.deepEqual(only(editScene((scene) => { scene.cues[2].t = 7.4; }), "scene_cue_not_increasing"), [`scene_cue_not_increasing error ${SCENE}/cues/2/t`]);
  });

  test("scene_keyframe_not_increasing: mốc keyframe lùi hoặc trùng trong một track", () => {
    assert.deepEqual(only(editScene((scene) => { scene.tracks[1].frames.splice(1, 0, { t: 10, v: 180 }, { t: 9, v: 200 }); }), "scene_keyframe_not_increasing"), [`scene_keyframe_not_increasing error ${SCENE}/tracks/1/frames/2/t`]);
    assert.deepEqual(only(editScene((scene) => { scene.tracks[0].frames[1].t = 0; }), "scene_keyframe_not_increasing"), [`scene_keyframe_not_increasing error ${SCENE}/tracks/0/frames/1/t`]);
  });

  test("scene_t_out_of_range: cue hoặc keyframe ngoài [axis.min, axis.max]", () => {
    assert.deepEqual(only(editScene((scene) => { scene.cues[3].t = 30; }), "scene_t_out_of_range"), [`scene_t_out_of_range error ${SCENE}/cues/3/t`]);
    assert.deepEqual(only(editScene((scene) => { scene.tracks[0].frames[0].t = -1; }), "scene_t_out_of_range"), [`scene_t_out_of_range error ${SCENE}/tracks/0/frames/0/t`]);
  });

  test("scene_axis_range: axis.min không nhỏ hơn axis.max", () => {
    const codes = only(editScene((scene) => { scene.axis.max = 0; }), "scene_axis_range");
    assert.deepEqual(codes, [`scene_axis_range error ${SCENE}/axis`]);
  });

  test("scene_layer_missing: track trỏ lớp moon_x không có", () => {
    assert.deepEqual(only(editScene((scene) => { scene.tracks[0].layer = "moon_x"; }), "scene_layer_missing"), [`scene_layer_missing error ${SCENE}/tracks/0/layer`]);
  });

  test("scene_track_prop_invalid: wave_ring không có angle, ảnh không có fill, lit_disc không có orbit_angle nếu lớp không có orbit; lớp có orbit nhận orbit_angle", () => {
    const only1 = (change: (scene: Record<string, any>) => void) => only(editScene(change), "scene_track_prop_invalid");
    assert.deepEqual(only1((scene) => { scene.tracks[1].prop = "radius"; }), [`scene_track_prop_invalid error ${SCENE}/tracks/1/prop`]); // moon_sky is a lit_disc
    assert.deepEqual(only1((scene) => { scene.tracks[0].layer = "space"; }), [`scene_track_prop_invalid error ${SCENE}/tracks/0/prop`]); // image layer: no orbit_angle
    assert.deepEqual(only1((scene) => { scene.tracks[1].layer = "moon_top"; scene.tracks[1].prop = "angle"; }), []); // lit_disc: angle
    assert.deepEqual(only1(() => {}), []); // moon_top has orbit: orbit_angle is fine
  });

  test("scene_track_duplicate: hai track cho cùng (layer, prop)", () => {
    assert.deepEqual(only(editScene((scene) => { scene.tracks.push({ ...structuredClone(scene.tracks[1]), key: "moon_sky_again" }); }), "scene_track_duplicate"), [`scene_track_duplicate error ${SCENE}/tracks/2`]);
  });

  test("scene_flash_rate: track opacity sáng lên quá 3 lần; một lần mờ dần hay hiện dần chỉ là một lần", () => {
    const flicker = (n: number) => editScene((scene) => {
      const frames: { t: number; v: number; ease?: string }[] = [];
      for (let i = 0; i < n; i++) frames.push({ t: i * 2, v: 0, ease: "hold" }, { t: i * 2 + 1, v: 1, ease: "hold" });
      frames.push({ t: n * 2, v: 0 });
      scene.layers.push({ key: "bolt", kind: "image", image: { alt: { en: "A bolt", vi: "Tia sét" } }, x: 10, y: 10, w: 10, h: 10 });
      scene.tracks.push({ key: "bolt_opacity", layer: "bolt", prop: "opacity", frames });
    });
    assert.deepEqual(only(flicker(3), "scene_flash_rate"), []);
    assert.deepEqual(only(flicker(4), "scene_flash_rate"), [`scene_flash_rate error ${SCENE}/tracks/2/frames`]);
    assert.deepEqual(only(editScene((scene) => { scene.layers[0].key = "sky"; scene.tracks.push({ key: "sky_fade", layer: "sky", prop: "opacity", frames: [{ t: 0, v: 0 }, { t: 5, v: 0.5 }, { t: 10, v: 1 }, { t: 20, v: 0 }] }); }), "scene_flash_rate"), []);
  });

  const label = (key: string, en: string, vi: string) => ({ key, kind: "label", label: { en, vi }, x: 12, y: 24, anchor: "leading", tone: "light" });

  test("lớp nhãn (kind: label) hợp lệ: không cần ảnh, không lỗi, không cảnh báo ảnh; track x, y, opacity được, rotation/scale không", () => {
    const base = editScene((scene) => { scene.layers.push(label("lbl_above", "From above", "Nhìn từ trên")); });
    assert.deepEqual(sceneCodes(ageIssues(base)).filter((line) => line.includes("/layers/4")), []);
    for (const prop of ["x", "y", "opacity"]) {
      assert.deepEqual(only(editScene((scene) => { scene.layers.push(label("lbl_above", "From above", "Nhìn từ trên")); scene.tracks.push({ key: "lbl_t", layer: "lbl_above", prop, frames: [{ t: 0, v: 0 }, { t: 5, v: 1 }] }); }), "scene_track_prop_invalid"), [], prop);
    }
    for (const prop of ["rotation", "scale"]) {
      assert.deepEqual(only(editScene((scene) => { scene.layers.push(label("lbl_above", "From above", "Nhìn từ trên")); scene.tracks.push({ key: "lbl_t", layer: "lbl_above", prop, frames: [{ t: 0, v: 0 }, { t: 5, v: 1 }] }); }), "scene_track_prop_invalid"), [`scene_track_prop_invalid error ${SCENE}/tracks/${lessonJson.learn[1].tracks.length}/prop`], prop);
    }
  });

  test("scene_label_too_long: EN 17 ký tự, EN 4 từ, VI 21 ký tự; 16, 3 từ, 20 thì được", () => {
    const run = (en: string, vi: string) => only(editScene((scene) => { scene.layers.push(label("lbl", en, vi)); }), "scene_label_too_long");
    assert.deepEqual(run("From above", "Nhìn từ trên"), []);
    assert.deepEqual(run("a".repeat(16), "ă".repeat(20)), []);
    assert.deepEqual(run("a".repeat(17), "ok"), [`scene_label_too_long error ${SCENE}/layers/4/label/en`]);
    assert.deepEqual(run("a b c d", "ok"), [`scene_label_too_long error ${SCENE}/layers/4/label/en`]);
    assert.deepEqual(run("ok", "ă".repeat(21)), [`scene_label_too_long error ${SCENE}/layers/4/label/vi`]);
  });

  test("scene_label_count: 5 nhãn một cảnh; 4 thì được", () => {
    const withLabels = (n: number) => editScene((scene) => { for (let i = 0; i < n; i++) scene.layers.push(label(`lbl${i}`, "Moon", "Trăng")); });
    assert.deepEqual(only(withLabels(4), "scene_label_count"), []);
    assert.deepEqual(only(withLabels(5), "scene_label_count"), [`scene_label_count error ${SCENE}/layers`]);
  });

  test("scene_layer_count: nhãn không tính vào trần 12 lớp hình; 13 lớp hình thì lỗi", () => {
    const filler = (n: number) => Array.from({ length: n }, (_, i) => ({ key: `fill${i}`, kind: "primitive", shape: "lit_disc", x: 1, y: 1, w: 10, h: 10 }));
    const lesson = (shapes: number, labels: number) => editScene((scene) => {
      scene.layers.push(...filler(shapes - scene.layers.length), ...Array.from({ length: labels }, (_, i) => label(`lbl${i}`, "Moon", "Trăng")));
    });
    assert.deepEqual(only(lesson(12, 4), "scene_layer_count"), []);
    assert.deepEqual(only(lesson(13, 0), "scene_layer_count"), [`scene_layer_count error ${SCENE}/layers`]);
  });

  test("scene_primitive_unknown: shape không có trong danh sách", () => {
    assert.deepEqual(only(editScene((scene) => { scene.layers[3].shape = "lightning_bolt"; }), "scene_primitive_unknown"), [`scene_primitive_unknown error ${SCENE}/layers/3/shape`]);
  });

  test("scene_image_missing: cảnh báo khi lớp ảnh chưa có asset, hết khi có asset", () => {
    const asset = "a".repeat(64);
    const lesson = editScene((scene) => { scene.layers[0].image.asset = asset; });
    assert.deepEqual(only(lesson, "scene_image_missing"), [`scene_image_missing warning ${SCENE}/layers/1/image`]);
    assert.deepEqual(only(editScene((scene) => { for (const layer of scene.layers.slice(0, 2)) layer.image.asset = asset; }), "scene_image_missing"), []);
  });

  test("scene_say_too_long: EN 61 ký tự, VI 71 ký tự, EN 11 từ", () => {
    const en61 = `${"a".repeat(60)}b`;
    assert.equal(en61.length, 61);
    assert.deepEqual(only(editScene((scene) => { scene.cues[0].say.en = en61; }), "scene_say_too_long"), [`scene_say_too_long error ${SCENE}/cues/0/say/en`]);
    assert.deepEqual(only(editScene((scene) => { scene.cues[0].say.en = "a".repeat(60); }), "scene_say_too_long"), []);
    assert.deepEqual(only(editScene((scene) => { scene.cues[1].say.vi = "ă".repeat(71); }), "scene_say_too_long"), [`scene_say_too_long error ${SCENE}/cues/1/say/vi`]);
    assert.deepEqual(only(editScene((scene) => { scene.cues[1].say.en = "one two three four five six seven eight nine ten eleven"; }), "scene_say_too_long"), [`scene_say_too_long error ${SCENE}/cues/1/say/en`]);
  });

  test("scene_say_too_long: trần đổi được ở rules.<nhóm>.authoring.scene", () => {
    const custom = structuredClone(rules) as Record<string, any>;
    custom.discoverer.authoring.scene = { cue_count: [3, 6], say_max_chars: { en: 40, vi: 70 }, say_max_words_en: 10 };
    const codes = sceneCodes(ageIssues(lessonJson, { rules: custom as Rules }).filter((issue) => issue.code === "scene_say_too_long"));
    assert.deepEqual(codes, [`scene_say_too_long error ${SCENE}/cues/0/say/en`, `scene_say_too_long error ${SCENE}/cues/3/say/en`]);
  });

  test("scene_cue_count: 2 mốc và 7 mốc", () => {
    assert.deepEqual(only(editScene((scene) => { scene.cues.splice(1, 2); }), "scene_cue_count"), [`scene_cue_count error ${SCENE}/cues`]);
    const seven = editScene((scene) => {
      scene.cues = Array.from({ length: 7 }, (_, i) => ({ key: `cue${i}`, t: i * 4, say: { en: "Look.", vi: "Nhìn." }, alt: { en: "A view.", vi: "Một cảnh." } }));
    });
    assert.deepEqual(only(seven, "scene_cue_count"), [`scene_cue_count error ${SCENE}/cues`]);
  });

  test("scene_after_group_missing: after_group không phải group nào của explore_groups", () => {
    assert.deepEqual(only(editScene((scene) => { scene.after_group = "explore_water"; }), "scene_after_group_missing"), [`scene_after_group_missing error ${SCENE}/after_group`]);
  });

  test("scene_predict_no_answer, scene_predict_many_answers", () => {
    assert.deepEqual(only(editScene((scene) => { delete scene.predict.options[1].correct; }), "scene_predict_no_answer"), [`scene_predict_no_answer error ${SCENE}/predict/options`]);
    assert.deepEqual(only(editScene((scene) => { scene.predict.options[0].correct = true; }), "scene_predict_many_answers"), [`scene_predict_many_answers error ${SCENE}/predict/options`]);
  });

  test("scene_option_image_missing: lựa chọn của câu đoán không có hình", () => {
    assert.deepEqual(only(editScene((scene) => { delete scene.predict.options[2].image; }), "scene_option_image_missing"), [`scene_option_image_missing error ${SCENE}/predict/options/2`]);
  });
});

describe("mã lỗi qua markdown: file:dòng đúng chỗ", () => {
  /** The fixture lesson with its text changed; issues of the whole topic and the changed text. */
  function mdCheck(edit: (text: string) => string, name: string) {
    const root = path.join(scratch, name);
    cpSync(FIXTURE_ROOT, root, { recursive: true });
    const file = path.join(root, "discoverer", "an-uong-lanh-manh", LESSON_MD);
    const text = edit(readFileSync(file, "utf8"));
    writeFileSync(file, text);
    const report = check([path.dirname(file)]);
    assert.ok(report.ok, JSON.stringify(report));
    const lineOf = (needle: string, from = 1) => text.split("\n").findIndex((line, i) => i + 1 >= from && line.includes(needle)) + 1;
    const errors = report.issues.filter((issue) => issue.severity === "error").map((issue) => `${issue.code} ${issue.line} ${issue.pointer}`);
    return { errors, lineOf, report };
  }

  test("scene_cue_not_increasing ở dòng t: của mốc lùi; scene_layer_missing ở dòng layer: của track; scene_t_out_of_range, scene_after_group_missing, scene_say_too_long", () => {
    const { errors, lineOf } = mdCheck((text) => text
      .replace("t: 14.75", "t: 5")
      .replace("layer: moon_sky", "layer: moon_x")
      .replace("axis.max: 29.5", "axis.max: 20")
      .replace("after_group: explore_carb", "after_group: explore_none")
      .replace("say.en: Now we see half of its lit side.", `say.en: ${"a".repeat(61)}`), "md-codes");
    assert.deepEqual(errors.sort(), [
      `scene_after_group_missing ${lineOf("after_group: explore_none")} /learn/1/after_group`,
      `scene_cue_not_increasing ${lineOf("t: 5")} /learn/1/cues/2/t`,
      `scene_layer_missing ${lineOf("layer: moon_x")} /learn/1/tracks/1/layer`,
      `scene_say_too_long ${lineOf("a".repeat(61))} /learn/1/cues/1/say/en`,
      `scene_t_out_of_range ${lineOf("t: 29.5")} /learn/1/cues/3/t`,
      `scene_t_out_of_range ${lineOf("kf.2: 29.5 | 360")} /learn/1/tracks/1/frames/1/t`,
      `scene_t_out_of_range ${lineOf("kf.2: 29.5 | 540")} /learn/1/tracks/0/frames/1/t`,
    ].sort());
  });

  test("scene_lang_missing: thiếu EN hoặc VI ở lời đọc, alt, câu đoán; kf sai chỗ thì md_bad_value", () => {
    const { errors, lineOf, report } = mdCheck((text) => text
      .replace(/^say\.vi: Trăng non.*\n/m, "")
      .replace(/^alt\.en: The Moon is right of Earth.*\n/m, "")
      .replace("label.en: Always round\n", "")
      .replace("kf.1: 0 | 0\n", "kf.1: 0 | zero\n"), "md-lang");
    const codes = report.issues.filter((issue) => issue.code === "scene_lang_missing").map((issue) => `${issue.line} ${issue.pointer}`).sort();
    assert.deepEqual(codes, [`${lineOf("say.en: At new Moon")} /learn/1/cues/0/say`, `${lineOf("alt.vi: Mặt Trăng ở bên phải Trái Đất. Cả vầng trăng sáng.")} /learn/1/cues/2/alt`, `${lineOf("label.vi: Luôn tròn")} /learn/1/predict/options/0/label`].sort());
    assert.ok(errors.includes(`md_bad_value ${lineOf("kf.1: 0 | zero")} /learn/1/tracks/1/frames/0`), errors.join("\n"));
  });

  const LABEL_MD = (extra: string) => `#### layer lbl_above
kind: label
label.en: From above
label.vi: Nhìn từ trên
x: 12
y: 24
anchor: leading
tone: light
${extra}
`;

  test("#### layer kind: label → JSON theo hợp đồng; thiếu EN hoặc VI báo scene_label_lang_missing ở dòng label; w/h thì schema từ chối", () => {
    const addLabel = (md: string) => (text: string) => text.replace("#### track moon_top_orbit", `${md}\n#### track moon_top_orbit`);
    const ok = mdCheck(addLabel(LABEL_MD("opacity: 0.9")), "md-label");
    assert.deepEqual(ok.errors, []);
    const layer = (ok.report.topics[0]!.lessons[0]!.data as any).learn[1].layers.find((entry: any) => entry.key === "lbl_above");
    assert.deepEqual(layer, { key: "lbl_above", kind: "label", label: { en: "From above", vi: "Nhìn từ trên" }, x: 12, y: 24, anchor: "leading", tone: "light", opacity: 0.9 });
    const noVi = mdCheck(addLabel(LABEL_MD("").replace("label.vi: Nhìn từ trên\n", "")), "md-label-vi");
    assert.ok(noVi.errors.some((error) => error.startsWith("scene_label_lang_missing") && error.endsWith("/layers/2/label")) || noVi.report.issues.some((issue) => issue.code === "scene_label_lang_missing"), noVi.errors.join("\n"));
    const sized = mdCheck(addLabel(LABEL_MD("w: 50")), "md-label-w");
    assert.ok(sized.errors.length > 0, "nhãn có w phải lỗi");
  });

  test("CLI validate: thoát 1 và in file:dòng của scene_cue_not_increasing", () => {
    const root = path.join(scratch, "cli");
    cpSync(FIXTURE_ROOT, root, { recursive: true });
    const file = path.join(root, "discoverer", "an-uong-lanh-manh", LESSON_MD);
    writeFileSync(file, readFileSync(file, "utf8").replace("t: 14.75", "t: 5"));
    const run = spawnSync(process.execPath, [cli, "validate", path.dirname(file), "--rules", rulesFile, "--min-app-version", "0.5.0"], { cwd: CLI_ROOT, encoding: "utf8" });
    assert.equal(run.status, 1, run.stdout + run.stderr);
    const line = readFileSync(file, "utf8").split("\n").findIndex((text) => text === "t: 5") + 1;
    assert.match(run.stdout, new RegExp(`${LESSON_MD.replace(/\./g, "\\.")}:${line} /learn/1/cues/2/t \\[scene_cue_not_increasing\\]`));
  });

  test("ids điền id cho ### motion_scene còn trống (type motion_scene được nhận ra)", () => {
    const root = path.join(scratch, "ids");
    cpSync(FIXTURE_ROOT, root, { recursive: true });
    const file = path.join(root, "discoverer", "an-uong-lanh-manh", LESSON_MD);
    writeFileSync(file, readFileSync(file, "utf8").replace(/^id: 9b1f2c7e.*$/m, "id:"));
    const run = spawnSync(process.execPath, [cli, "ids", path.dirname(file)], { cwd: CLI_ROOT, encoding: "utf8" });
    assert.equal(run.status, 0, run.stdout + run.stderr);
    assert.match(readFileSync(file, "utf8"), /### moon_scene\nid: [0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[0-9a-f]{4}-[0-9a-f]{12}\ntype: motion_scene/);
  });
});

describe("pipeline: tts, ảnh, build nhận khoá mới", () => {
  test("Spoken: lời đọc từng mốc (EN + VI), câu đoán, lựa chọn, hai lời giải thích; không có title, axis.label, alt (là Text, không đọc)", () => {
    const pointers = collectSpoken("lesson", lessonJson).map((ref) => ref.pointer);
    for (const pointer of ["/learn/1/cues/0/say", "/learn/1/cues/3/say", "/learn/1/predict/question", "/learn/1/predict/options/1/label", "/learn/1/predict/explanation_correct", "/learn/1/predict/explanation_wrong"]) assert.ok(pointers.includes(pointer), pointer);
    for (const pointer of pointers) assert.doesNotMatch(pointer, /^\/learn\/1\/(title|axis|cues\/\d+\/alt)/, pointer);
  });

  test("ảnh: lớp ảnh và lựa chọn của câu đoán có khoá ảnh learn.<cảnh>.<lớp> để chọn ảnh; hình nguyên thuỷ không có ảnh", () => {
    const keys = imageRefs("lesson", lessonJson).map((ref) => ref.key).filter((key) => key.startsWith("learn.moon_scene"));
    assert.deepEqual([...keys].sort(), ["learn.moon_scene.earth", "learn.moon_scene.opt_change", "learn.moon_scene.opt_gone", "learn.moon_scene.opt_same", "learn.moon_scene.space"]);
  });

  test("build: --min-app-version 0.5.0 ra gói có motion_scene (không brief, clip EN + VI của mọi mốc); 0.4.0 thì dừng ở format_not_rendered; lớp thiếu ảnh chặn build; lớp SVG/PNG nền trong suốt thành WebP alpha trong gói", async () => {
    const root = path.join(scratch, "build");
    const inDir = path.join(root, "in", "an-uong-lanh-manh");
    const cacheDir = path.join(root, "cache");
    const noImages = path.join(root, "no-images");
    mkdirSync(inDir, { recursive: true });
    for (const lang of ["en", "vi"]) mkdirSync(path.join(cacheDir, lang), { recursive: true });
    mkdirSync(noImages, { recursive: true });
    const clips: Record<string, object> = {};
    const files: string[] = [];
    for (const [name, data] of [["topic.json", topicJson], ["01-thuc-an-cho-ta-nhung-gi.json", lessonJson]] as const) {
      const copy = structuredClone(data);
      if (copy.kind === "lesson") delete copy.learn[1].min_app_version; // the pack floor then comes from --min-app-version
      for (const { node } of collectSpoken(copy.kind, copy)) {
        node.audio = {};
        for (const lang of ["en", "vi"] as const) {
          const bytes = Buffer.from(`fake m4a ${lang}: ${node[lang]}`);
          const key = sha(`key ${lang}: ${node[lang]}`);
          writeFileSync(path.join(cacheDir, lang, `${key}.m4a`), bytes);
          clips[key] = { lang, file: `${lang}/${key}.m4a`, sha256: sha(bytes), bytes: bytes.length, duration_ms: 1000, text: node[lang], engine: "fake", model: "fake", voice: "fake", speed: 1, created_at: "2026-12-20T00:00:00.000Z" };
          node.audio[lang] = sha(bytes);
        }
      }
      const file = path.join(inDir, name);
      writeFileSync(file, `${JSON.stringify(copy, null, 2)}\n`);
      files.push(file);
    }
    writeFileSync(path.join(cacheDir, "index.json"), `${JSON.stringify({ format: CACHE_FORMAT, clips }, null, 2)}\n`);
    const build = (out: string, version: string, ...extra: string[]) =>
      spawnSync(process.execPath, [cli, "build", ...files, "--out", out, "--cache", cacheDir, "--rules", rulesFile, "--min-app-version", version, "--images", noImages, "--image-cache", noImages, "--audio-format", "m4a", "--image-format", "jpeg", ...extra], { encoding: "utf8" });

    const old = build(path.join(root, "pack-old"), "0.4.0");
    assert.equal(old.status, 1, old.stdout);
    assert.match(old.stderr, /\/learn\/1\/type \[format_not_rendered\] motion_scene chưa hiện được ở app 0\.4\.0/);

    // SK-188: a scene layer without a picture blocks the build (also without --require-assets).
    const bare = build(path.join(root, "pack-bare"), "0.5.0");
    assert.equal(bare.status, 1, bare.stdout);
    assert.match(bare.stderr, /\/learn\/1\/layers\/0\/image \[scene_image_missing\] lớp ảnh learn\.moon_scene\.space của cảnh chưa có ảnh trong gói/);
    assert.match(bare.stderr, /\/learn\/1\/layers\/1\/image \[scene_image_missing\] lớp ảnh learn\.moon_scene\.earth/);

    // Own transparent layers: SVG and PNG with alpha -> fetch -> WebP with alpha in the pack.
    const own = path.join(root, "images", "own", "an-uong-lanh-manh");
    mkdirSync(own, { recursive: true });
    writeFileSync(path.join(own, "space.svg"), '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="300" viewBox="0 0 360 300"><circle cx="180" cy="150" r="60" fill="#c0392b"/></svg>');
    writeFileSync(path.join(own, "earth.png"), await sharp({ create: { width: 200, height: 200, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite([{ input: { create: { width: 80, height: 80, channels: 4, background: { r: 40, g: 90, b: 200, alpha: 1 } } }, left: 60, top: 60 }]).png().toBuffer());
    const imagesRoot = path.join(root, "images");
    const imageCache = path.join(root, "image-cache");
    mkdirSync(path.join(imagesRoot, "discoverer", "an-uong-lanh-manh"), { recursive: true });
    writeFileSync(
      path.join(imagesRoot, "discoverer", "an-uong-lanh-manh", "thuc-an-cho-ta-nhung-gi.json"),
      JSON.stringify({ images: {
        "learn.moon_scene.space": { own: { file: "content/images/own/an-uong-lanh-manh/space.svg", method: "drawn" }, title: "Space layer" },
        "learn.moon_scene.earth": { own: { file: "content/images/own/an-uong-lanh-manh/earth.png", method: "drawn" }, title: "Earth layer" },
      } }),
    );
    const log = mock.method(console, "log", () => {});
    let fetched;
    try {
      fetched = await runImagesFetch({ inputs: [path.join(imagesRoot, "discoverer", "an-uong-lanh-manh", "thuc-an-cho-ta-nhung-gi.json")], cacheDir: imageCache, force: false, http: async (url) => { throw new Error(`không gọi mạng: ${url}`); }, sleep: async () => {}, quotaFile: path.join(root, "quota.json"), display: (file) => file });
    } finally {
      log.mock.restore();
    }
    assert.equal(fetched, 0);
    const withImages = (out: string, ...extra: string[]) =>
      spawnSync(process.execPath, [cli, "build", ...files, "--out", out, "--cache", cacheDir, "--rules", rulesFile, "--min-app-version", "0.5.0", "--images", imagesRoot, "--image-cache", imageCache, "--audio-format", "m4a", ...extra], { encoding: "utf8" });

    const out = path.join(root, "pack");
    const run = withImages(out);
    assert.equal(run.status, 0, run.stderr + run.stdout);
    const alphaAssets = JSON.parse(readFileSync(path.join(out, "catalog/v1/manifest.json"), "utf8")).assets.filter((asset: { kind: string }) => asset.kind === "image");
    assert.equal(alphaAssets.length, 2);
    for (const asset of alphaAssets) {
      assert.match(asset.path, /^assets\/[0-9a-f]{64}\.webp$/);
      const meta = await sharp(readFileSync(path.join(out, asset.path))).metadata();
      assert.equal(meta.format, "webp");
      assert.equal(meta.hasAlpha, true, `${asset.path} giữ kênh alpha`);
      assert.equal(asset.sha256, sha(readFileSync(path.join(out, asset.path))));
    }
    const corner = await sharp(readFileSync(path.join(out, alphaAssets[0].path))).ensureAlpha().raw().toBuffer();
    assert.equal(corner[3], 0, "góc ngoài hình vẫn trong suốt");
    const manifest = JSON.parse(readFileSync(path.join(out, "catalog/v1/manifest.json"), "utf8"));
    assert.equal(manifest.topics[0].min_app_version, "0.5.0");
    const packText = readFileSync(path.join(out, manifest.topics[0].path), "utf8");
    assert.doesNotMatch(packText, /"brief"/);
    const scene = JSON.parse(packText).lessons[0].learn[1];
    assert.equal(scene.type, "motion_scene");
    assert.deepEqual(scene.tracks, lessonJson.learn[1].tracks);
    assert.deepEqual(scene.layers.slice(2), lessonJson.learn[1].layers.slice(2));
    for (const cue of scene.cues) {
      assert.ok(cue.say.audio.en && cue.say.audio.vi, `clip EN + VI của mốc ${cue.key}`);
      for (const lang of ["en", "vi"] as const) assert.ok(existsSync(path.join(out, "assets", `${cue.say.audio[lang]}.m4a`)), `${cue.key} ${lang}`);
    }
    assert.ok(scene.predict.explanation_wrong.audio.vi);
  });
});

const EXPECTED_FIRST_THREE = [[147.863712, 91.5613], [197.572731, 102.797591], [226.356259, 88.603947]];

describe("glow_dots: điểm rải có seed (hợp đồng chung iOS + Android)", () => {
  test("seed 77, lớp charge của cảnh storm (x 190, y 102, 180 × 44, 18 chấm): 18 điểm cách nhau ≥ 11 u, trong khung lớp, 3 điểm đầu cố định", () => {
    const layer = { x: 190, y: 102, w: 180, h: 44, dots: 18 };
    const points = glowDotPoints(layer);
    assert.equal(points.length, 18);
    for (const [px, py] of points) {
      assert.ok(px >= 100 && px <= 280 && py >= 80 && py <= 124, `${px},${py} trong khung`);
    }
    points.forEach((p, i) => points.slice(0, i).forEach((q) => assert.ok(Math.hypot(p[0] - q[0], p[1] - q[1]) >= 11)));
    // Pinned values: iOS and Android tests compare the same numbers (tolerance 1e-9).
    assert.deepEqual(points.slice(0, 3).map(([a, b]) => [Number(a.toFixed(6)), Number(b.toFixed(6))]), EXPECTED_FIRST_THREE);
    assert.deepEqual(glowDotPoints(layer), points, "lần nào cũng như nhau");
  });
});
