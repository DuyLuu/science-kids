// SK-188: motion_scene in the content schema. Ajv and zod agree; the shape errors the validator reports.
import assert from "node:assert/strict";
import test from "node:test";
import { ajvValidate } from "../scripts/lib/ajv.mjs";
import { zodValidate } from "../scripts/lib/zod.mjs";
import { check, pointers, validLesson } from "./helpers.mjs";
import { moonScene } from "./scene-fixture.mjs";

const withScene = (change) => {
  const lesson = validLesson();
  const scene = moonScene();
  change?.(scene);
  lesson.learn.splice(1, 0, scene);
  return lesson;
};
const both = (lesson, options) => ({ ajv: pointers(ajvValidate("lesson", lesson, options)), zod: pointers(zodValidate("lesson", lesson, options)) });

test("a valid scene passes Ajv, zod and the whole validator", () => {
  const lesson = withScene();
  assert.deepEqual(both(lesson), { ajv: [], zod: [] });
  const report = check(lesson);
  assert.equal(report.ok, true, JSON.stringify(report.errors));
});

test("mutations: Ajv and zod reach the same verdict and the same pointers", () => {
  const mutations = {
    "type of a layer kind": (scene) => { scene.layers[0].kind = "video"; },
    "image layer without image": (scene) => { delete scene.layers[0].image; },
    "primitive layer without shape": (scene) => { delete scene.layers[1].shape; },
    "unknown colour token": (scene) => { scene.layers[1].color = "#ffffff"; },
    "unknown prop": (scene) => { scene.tracks[0].prop = "blur"; },
    "unknown ease": (scene) => { scene.tracks[0].frames[0].ease = "bounce"; },
    "one keyframe": (scene) => { scene.tracks[0].frames.pop(); },
    "opacity above 1": (scene) => { scene.layers[1].opacity = 2; },
    "non positive width": (scene) => { scene.layers[1].w = 0; },
    "unknown axis unit": (scene) => { scene.axis.unit = "year"; },
    "no cue": (scene) => { scene.cues = []; },
    "extra field on a cue": (scene) => { scene.cues[0].expr = "t*2"; },
    "cue without vi": (scene) => { delete scene.cues[0].say.vi; },
    "alt as plain string": (scene) => { scene.cues[0].alt = "x"; },
    "one predict option": (scene) => { scene.predict.options.pop(); },
    "four predict options": (scene) => { scene.predict.options.push(structuredClone(scene.predict.options[0]), structuredClone(scene.predict.options[0])); },
    "frame too small": (scene) => { scene.frame.width = 10; },
    "dots 2": (scene) => { scene.layers[1].dots = 2; },
    "missing after_group": (scene) => { delete scene.after_group; },
    // SK-188 label layer.
    "image layer without w": (scene) => { delete scene.layers[0].w; },
    "label without label": (scene) => { scene.layers.push({ key: "lbl", kind: "label", x: 10, y: 10, anchor: "leading", tone: "light" }); },
    "label without anchor": (scene) => { scene.layers.push({ key: "lbl", kind: "label", label: { en: "A", vi: "B" }, x: 10, y: 10, tone: "light" }); },
    "label with bad tone": (scene) => { scene.layers.push({ key: "lbl", kind: "label", label: { en: "A", vi: "B" }, x: 10, y: 10, anchor: "leading", tone: "red" }); },
    "label without vi": (scene) => { scene.layers.push({ key: "lbl", kind: "label", label: { en: "A" }, x: 10, y: 10, anchor: "leading", tone: "light" }); },
    "label with w": (scene) => { scene.layers.push({ key: "lbl", kind: "label", label: { en: "A", vi: "B" }, x: 10, y: 10, w: 50, anchor: "leading", tone: "light" }); },
    "label with image": (scene) => { scene.layers.push({ key: "lbl", kind: "label", label: { en: "A", vi: "B" }, x: 10, y: 10, anchor: "leading", tone: "light", image: { alt: { en: "a", vi: "b" }, brief: "x" } }); },
    "label with rotation": (scene) => { scene.layers.push({ key: "lbl", kind: "label", label: { en: "A", vi: "B" }, x: 10, y: 10, anchor: "leading", tone: "light", rotation: 5 }); },
  };
  for (const [name, change] of Object.entries(mutations)) {
    const { ajv, zod } = both(withScene(change));
    assert.ok(ajv.length > 0, `${name}: Ajv phải báo lỗi`);
    assert.deepEqual(zod, ajv, name);
  }
});

test("--require-assets: a layer image and a predict image need an asset, the cues need audio", () => {
  const lesson = withScene();
  const errors = pointers(ajvValidate("lesson", lesson, { requireAssets: true }));
  assert.ok(errors.some((pointer) => pointer.startsWith("/learn/1/layers/0/image")), errors.join("\n"));
  assert.ok(errors.some((pointer) => pointer.startsWith("/learn/1/cues/0/say")), errors.join("\n"));
  assert.ok(errors.some((pointer) => pointer.startsWith("/learn/1/predict/options/0/image")), errors.join("\n"));
});

test("scene keys are unique in the lesson (layer, track, cue, option keys)", () => {
  const report = check(withScene((scene) => { scene.cues[1].key = "moon"; }));
  assert.equal(report.ok, false);
  assert.ok(report.errors.some((error) => error.pointer === "/learn/1/cues/1/key"), JSON.stringify(report.errors));
});

test("SK-188 label layer: valid with opacity, no size, no TTS needed", () => {
  const lesson = withScene((scene) => {
    scene.layers.push({ key: "lbl_above", kind: "label", label: { en: "From above", vi: "Nhìn từ trên" }, x: 12, y: 24, anchor: "leading", tone: "light", opacity: 0.8 });
    scene.layers.push({ key: "lbl_see", kind: "label", label: { en: "We see", vi: "Bé thấy" }, x: 180, y: 280, anchor: "center", tone: "dark" });
  });
  assert.deepEqual(both(lesson), { ajv: [], zod: [] });
  assert.equal(check(lesson).ok, true);
  assert.deepEqual(both(lesson, { requireAssets: true }).ajv.filter((pointer) => pointer.includes("/layers/2") || pointer.includes("/layers/3")), []);
});
