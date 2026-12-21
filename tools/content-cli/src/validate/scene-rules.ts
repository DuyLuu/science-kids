// SK-188: authoring and consistency rules of the motion_scene block (lesson.learn), the Học page
// that plays a scene (layers + keyframes on one variable `t` + spoken cues + a guess before).
// The JSON Schema (packages/content-schema) checks the shape; this file checks what ties fields
// together and what is content policy. Limits come from rules.<age_group>.authoring.scene of
// content/rules.json; a group without the key uses SCENE_DEFAULTS (the scene rules apply to any
// lesson that has a motion_scene, whatever its age group). Pure: no I/O.
//   scene_axis_range                axis.min must be below axis.max
//   scene_t_out_of_range            a cue or keyframe t outside [axis.min, axis.max]
//   scene_cue_not_increasing        cue t equal to or below the cue before
//   scene_keyframe_not_increasing   keyframe t equal to or below the keyframe before (one track)
//   scene_cue_count                 cues outside [cue_count]
//   scene_say_too_long              say.en / say.vi over the character cap, or say.en over the word cap
//   scene_layer_missing             a track names a layer the scene does not have
//   scene_track_prop_invalid        a prop the layer cannot animate (image / shape decide)
//   scene_track_duplicate           two tracks for the same (layer, prop)
//   scene_flash_rate                an opacity track that rises more than SCENE_MAX_FLASHES times (photosensitivity)
//   scene_primitive_unknown         shape not in SCENE_PRIMITIVES
//   scene_image_missing             an image layer without asset (validate: a warning, the picture may still be coming; build: an error from build/command.ts, once images fetch can make transparent layers)
//   scene_after_group_missing       after_group is not a group key of an explore_groups of the lesson
//   scene_predict_no_answer         no option has correct: true
//   scene_predict_many_answers      more than one option has correct: true
//   scene_option_image_missing      a guess option without a picture (image policy: every choice has one)
//   scene_label_too_long           a label.en over 16 characters or 3 words, or label.vi over 20 characters (SK-188 label layer)
//   scene_layer_count               more than 12 layers that are not labels
//   scene_label_count               more than 4 label layers in one scene
//   scene_wave_ring_no_backdrop     (warning, SK-189) a wave_ring layer, but the first non-label layer is not an image covering the whole frame
//                                   (centre x = frame.width/2, y = frame.height/2, w >= frame.width, h >= frame.height, static values, 0.5 u slack).
//                                   Contract: the app draws wave_ring only on the paper of that first image (alpha >= 0.9) and clips it to the
//                                   frame's rounded corners (6 u); without the backdrop the ring has no paper to sit on.
// scene_lang_missing (EN or VI left out of a scene text) is reported by the markdown converter,
// because the schema only says "thiếu trường bắt buộc" there; scene_label_lang_missing is the same check for a label layer.
import type { SceneRules } from "../build/rules.ts";
import { charsOf, wordsOf } from "./scientist-rules.ts";
import type { AgeDoc, Push } from "./age-rules.ts";

/** Primitive shapes the app draws (SK-188 Q2). Adding one needs an app that draws it: block min_app_version. */
export const SCENE_PRIMITIVES = ["lit_disc", "wave_ring", "glow_dots"] as const;
/** Props a layer can animate: by shape for a primitive, "image" for an image layer. A layer with `orbit` also takes orbit_angle. */
export const SCENE_PROPS: Readonly<Record<string, readonly string[]>> = {
  image: ["x", "y", "scale", "rotation", "opacity"],
  lit_disc: ["x", "y", "scale", "rotation", "opacity", "angle"],
  wave_ring: ["x", "y", "opacity", "radius", "angle"],
  glow_dots: ["x", "y", "opacity", "fill"],
  label: ["x", "y", "opacity"],
};
/** Label layer limits (SK-188): short captions of a picture, not sentences. */
export const SCENE_LABEL_MAX_CHARS = { en: 16, vi: 20 } as const;
export const SCENE_LABEL_MAX_WORDS_EN = 3;
export const SCENE_LABEL_MAX_COUNT = 4;
/** Image + primitive layers; labels have their own cap (the schema allows 12 + 4 = 16 layers). */
export const SCENE_MAX_LAYERS = 12;
/** Rising runs of one opacity track (flashes) a scene may have. */
export const SCENE_MAX_FLASHES = 3;
export const SCENE_DEFAULTS: Required<SceneRules> = { cue_count: [3, 6], say_max_chars: { en: 60, vi: 70 }, say_max_words_en: 10 };

type Spoken = { en: string; vi: string };
type Layer = { key: string; kind: "image" | "primitive" | "label"; shape?: string; x?: number; y?: number; w?: number; h?: number; label?: Spoken; image?: { asset?: string }; orbit?: unknown };
type Scene = {
  type: "motion_scene";
  after_group: string;
  frame?: { width: number; height: number };
  axis: { min: number; max: number };
  layers: Layer[];
  tracks: { layer: string; prop: string; frames: { t: number; v: number }[] }[];
  cues: { t: number; say: Spoken }[];
  predict: { options: { key: string; image?: unknown; correct?: boolean }[] };
};

export function sceneBlocks(lesson: Record<string, unknown>): { pointer: string; block: Scene }[] {
  return ((lesson.learn ?? []) as { type?: string }[]).flatMap((block, i) => (block.type === "motion_scene" ? [{ pointer: `/learn/${i}`, block: block as unknown as Scene }] : []));
}

export function checkSceneLesson(lesson: AgeDoc, rules: Partial<SceneRules> | undefined, mode: "build" | "validate", push: Push): void {
  const limits = { ...SCENE_DEFAULTS, ...rules };
  const groups = new Set(((lesson.data.learn ?? []) as { type?: string; groups?: { key: string }[] }[]).flatMap((block) => (block.type === "explore_groups" ? (block.groups ?? []).map((group) => group.key) : [])));
  for (const { pointer: p, block } of sceneBlocks(lesson.data)) {
    const { min, max } = block.axis;
    if (min >= max) push(lesson, `${p}/axis`, "scene_axis_range", `axis.min (${min}) phải nhỏ hơn axis.max (${max})`);
    if (!groups.has(block.after_group)) {
      const have = [...groups];
      push(lesson, `${p}/after_group`, "scene_after_group_missing", `after_group "${block.after_group}" không phải key của #### group nào trong explore_groups của bài${have.length > 0 ? ` (có: ${have.join(", ")})` : " (bài không có explore_groups)"}`);
    }

    // Layers.
    const labels = block.layers.filter((layer) => layer.kind === "label").length;
    if (labels > SCENE_LABEL_MAX_COUNT) push(lesson, `${p}/layers`, "scene_label_count", `cảnh có ${labels} lớp nhãn (kind: label); tối đa ${SCENE_LABEL_MAX_COUNT} (nhãn gọi tên vùng của hình, không chép lại lời đọc)`);
    if (block.layers.length - labels > SCENE_MAX_LAYERS) push(lesson, `${p}/layers`, "scene_layer_count", `cảnh có ${block.layers.length - labels} lớp hình (image, primitive); tối đa ${SCENE_MAX_LAYERS} (nhãn không tính, có trần ${SCENE_LABEL_MAX_COUNT} riêng)`);
    const rings = block.layers.findIndex((layer) => layer.kind === "primitive" && layer.shape === "wave_ring");
    if (rings >= 0) {
      const frame = block.frame ?? { width: 360, height: 300 };
      const first = block.layers.find((layer) => layer.kind !== "label");
      const slack = 0.5;
      const covers = first?.kind === "image" && Math.abs((first.x ?? NaN) - frame.width / 2) <= slack && Math.abs((first.y ?? NaN) - frame.height / 2) <= slack && (first.w ?? 0) >= frame.width - slack && (first.h ?? 0) >= frame.height - slack;
      if (!covers) push(lesson, `${p}/layers/${rings}`, "scene_wave_ring_no_backdrop", `lớp ${block.layers[rings]!.key} là wave_ring nhưng lớp hình đầu tiên${first ? ` (${first.key})` : ""} không phải ảnh phủ cả khung (x ${frame.width / 2}, y ${frame.height / 2}, w ${frame.width}, h ${frame.height}); app chỉ vẽ wave_ring trên phần giấy của ảnh nền đó (alpha >= 0.9), nên đặt ảnh nền phủ khung làm lớp đầu`, "warning");
    }
    const layers = new Map<string, Layer>();
    block.layers.forEach((layer, j) => {
      layers.set(layer.key, layer);
      if (layer.kind === "label" && layer.label) {
        for (const lang of ["en", "vi"] as const) {
          const chars = charsOf(layer.label[lang]);
          if (chars > SCENE_LABEL_MAX_CHARS[lang]) push(lesson, `${p}/layers/${j}/label/${lang}`, "scene_label_too_long", `nhãn ${lang.toUpperCase()} của lớp ${layer.key} có ${chars} ký tự; tối đa ${SCENE_LABEL_MAX_CHARS[lang]}`);
        }
        const words = wordsOf(layer.label.en);
        if (words > SCENE_LABEL_MAX_WORDS_EN) push(lesson, `${p}/layers/${j}/label/en`, "scene_label_too_long", `nhãn EN của lớp ${layer.key} có ${words} từ; tối đa ${SCENE_LABEL_MAX_WORDS_EN}`);
      }
      if (layer.kind === "primitive" && layer.shape !== undefined && !(SCENE_PRIMITIVES as readonly string[]).includes(layer.shape)) {
        push(lesson, `${p}/layers/${j}/shape`, "scene_primitive_unknown", `hình nguyên thuỷ "${layer.shape}" chưa có; dùng một trong ${SCENE_PRIMITIVES.join(", ")} hoặc dùng lớp ảnh (nhờ dev thêm hình nếu cần)`);
      }
      // build resolves the pictures itself and reports scene_image_missing as an error (build/command.ts).
      if (mode === "validate" && layer.kind === "image" && layer.image && layer.image.asset === undefined) {
        push(lesson, `${p}/layers/${j}/image`, "scene_image_missing", `lớp ${layer.key} chưa có ảnh giấy cắt (asset): chọn ảnh vào file chọn ảnh của bài rồi chạy content-cli images fetch`, "warning");
      }
    });

    // Tracks.
    const seen = new Set<string>();
    block.tracks.forEach((track, k) => {
      const at = `${p}/tracks/${k}`;
      const layer = layers.get(track.layer);
      if (!layer) {
        push(lesson, `${at}/layer`, "scene_layer_missing", `track trỏ lớp "${track.layer}" nhưng cảnh không có lớp nào có key đó (có: ${[...layers.keys()].join(", ")})`);
      } else {
        const propsKey = layer.kind === "image" || layer.kind === "label" ? layer.kind : layer.shape ?? "";
        const allowed = [...(SCENE_PROPS[propsKey] ?? []), ...(layer.orbit !== undefined ? ["orbit_angle"] : [])];
        if (SCENE_PROPS[propsKey] !== undefined && !allowed.includes(track.prop)) {
          push(lesson, `${at}/prop`, "scene_track_prop_invalid", `lớp ${layer.key} (${layer.kind === "image" ? "ảnh" : layer.kind === "label" ? "nhãn" : layer.shape}) không có thuộc tính "${track.prop}" để chuyển động; dùng: ${allowed.join(", ")}`);
        }
      }
      if (track.prop === "opacity") {
        // Flash limit (SK-188 tiêu chí): a rising run of opacity is one flash; at most MAX_FLASHES per track, so no
        // segment (≥ 1 s of play) can flash more than 3 times a second.
        let flashes = 0;
        track.frames.forEach((frame, m) => {
          const before = track.frames[m - 1];
          const rising = before !== undefined && frame.v > before.v;
          const wasRising = m >= 2 && track.frames[m - 1]!.v > track.frames[m - 2]!.v;
          if (rising && !wasRising) flashes += 1;
        });
        if (flashes > SCENE_MAX_FLASHES) push(lesson, `${at}/frames`, "scene_flash_rate", `track opacity của lớp ${track.layer} sáng lên ${flashes} lần; tối đa ${SCENE_MAX_FLASHES} (không loé quá 3 lần mỗi giây, bé nhạy sáng)`);
      }
      const id = `${track.layer}.${track.prop}`;
      if (seen.has(id)) push(lesson, at, "scene_track_duplicate", `đã có track cho ${id}; mỗi cặp (layer, prop) một track, gộp các mốc vào một track`);
      seen.add(id);
      track.frames.forEach((frame, m) => {
        if (frame.t < min || frame.t > max) push(lesson, `${at}/frames/${m}/t`, "scene_t_out_of_range", `mốc t = ${frame.t} nằm ngoài [${min}, ${max}] của axis`);
        const before = track.frames[m - 1];
        if (before && frame.t <= before.t) push(lesson, `${at}/frames/${m}/t`, "scene_keyframe_not_increasing", `mốc t = ${frame.t} không lớn hơn mốc trước (${before.t}); các mốc của một track tăng dần`);
      });
    });

    // Cues.
    const [minCues, maxCues] = limits.cue_count;
    if (block.cues.length < minCues || block.cues.length > maxCues) {
      push(lesson, `${p}/cues`, "scene_cue_count", `cảnh có ${block.cues.length} mốc lời đọc (#### cue); cần ${minCues}–${maxCues}`);
    }
    block.cues.forEach((cue, j) => {
      const at = `${p}/cues/${j}`;
      if (cue.t < min || cue.t > max) push(lesson, `${at}/t`, "scene_t_out_of_range", `mốc t = ${cue.t} nằm ngoài [${min}, ${max}] của axis`);
      const before = block.cues[j - 1];
      if (before && cue.t <= before.t) push(lesson, `${at}/t`, "scene_cue_not_increasing", `mốc t = ${cue.t} không lớn hơn mốc trước (${before.t}); các mốc lời đọc tăng dần`);
      for (const lang of ["en", "vi"] as const) {
        const chars = charsOf(cue.say[lang]);
        if (chars > limits.say_max_chars[lang]) push(lesson, `${at}/say/${lang}`, "scene_say_too_long", `lời đọc ${lang.toUpperCase()} có ${chars} ký tự; tối đa ${limits.say_max_chars[lang]} (một ý mỗi mốc, vừa dưới cảnh trên iPhone)`);
      }
      const words = wordsOf(cue.say.en);
      if (words > limits.say_max_words_en) push(lesson, `${at}/say/en`, "scene_say_too_long", `lời đọc EN có ${words} từ; tối đa ${limits.say_max_words_en}`);
    });

    // Guess before watching: one right option, every option with a picture.
    const correct = block.predict.options.filter((option) => option.correct === true).length;
    if (correct === 0) push(lesson, `${p}/predict/options`, "scene_predict_no_answer", "câu đoán không có lựa chọn nào đúng; thêm \"correct: true\" cho đúng một #### option");
    if (correct > 1) push(lesson, `${p}/predict/options`, "scene_predict_many_answers", `câu đoán có ${correct} lựa chọn đúng; chỉ một lựa chọn có \"correct: true\"`);
    block.predict.options.forEach((option, j) => {
      if (option.image === undefined) push(lesson, `${p}/predict/options/${j}`, "scene_option_image_missing", `lựa chọn ${option.key} của câu đoán chưa có hình (image.brief, image.alt.en, image.alt.vi); mọi lựa chọn có hình`);
    });
  }
}

/**
 * SK-188 contract for `glow_dots`: the dot centres of a layer, the same on iOS and Android (designer preview 20/12).
 * LCG on uint32: s0 = 77; s = (s * 1664525 + 1013904223) mod 2^32; r = s / 4294967296 (Double in [0, 1)).
 * Candidate i: px = x - w/2 + r1 * w, py = y - h/2 + r2 * h (r1 first, then r2). It is accepted when it is at least
 * 11 u (distance, Double) from every accepted point; else dropped, both numbers are spent. After 500 rejections in a
 * row a candidate is accepted anyway (never loops forever). Accept until `dots` points. Dot k (0-based) is lit when
 * k < round(dots * fill) (round half away from zero), so the same points stay in place while fill grows.
 */
export const GLOW_DOTS_SEED = 77;
export const GLOW_DOTS_MIN_DISTANCE = 11;
export function glowDotPoints(layer: { x: number; y: number; w: number; h: number; dots: number }): [number, number][] {
  let s = GLOW_DOTS_SEED >>> 0;
  const next = () => {
    // 1664525 * s stays below 2^53 (s < 2^32), so Math.imul is not needed; the modulo is exact in Double.
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  const points: [number, number][] = [];
  let rejected = 0;
  while (points.length < layer.dots) {
    const px = layer.x - layer.w / 2 + next() * layer.w;
    const py = layer.y - layer.h / 2 + next() * layer.h;
    if (rejected < 500 && points.some(([a, b]) => Math.hypot(a - px, b - py) < GLOW_DOTS_MIN_DISTANCE)) {
      rejected++;
      continue;
    }
    rejected = 0;
    points.push([px, py]);
  }
  return points;
}
