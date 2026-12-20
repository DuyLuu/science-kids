// SK-069 mục 1, 2: how a lesson uses its pictures, once every Image has its processed picture
// (build: the asset it gets; `images check` / `images fetch`: the cached picture its selection
// entry resolves to, through same_as, another lesson, a composed or own picture).
//   image_small   the processed picture's long edge is under IMAGE_SMALL_PX (one line per place);
//     motion_scene layers (SK-188) are exempt.
//   image_reused  one picture (same sha256, or same source_url: two crops of one photo) is
//     places_in_lesson  declared at IMAGE_REUSE_MAX_PLACES + 1 places or more in the lesson, hidden
//                       question pictures included (SK-068 decision 21, TEMPLATE luật 2);
//     option_and_card   a choice (options) of one item and a card (word bank, order card) of another
//                       item of the run (TEMPLATE luật 7), every age group, however often it is shown
//                       (SK-069 mục 9, PM decision 10); the line points at that choice;
//     twice_in_run      otherwise: shown more than imageMaxPerRun(age group) times in one run of
//                       Khởi động + Quiz (TEMPLATE luật 11; Explorer 2, Discoverer and Scientist 1,
//                       PM decision 9): every warm-up / quiz picture counts (true_false pictures too)
//                       except a question picture the app hides (image-slots.json
//                       hide_question_image_with_picture_choices).
//   One line per picture per lesson for the run: option_and_card wins over twice_in_run.
// Warnings only, never errors (SK-069 decision 1). Pure: no I/O.
import type { Authoring } from "../build/rules.ts";
import { isHiddenQuestionImage, type SlotTable } from "./aspect.ts";

export const IMAGE_SMALL_PX = 600;
/** TEMPLATE luật 2: one picture at most three places in a lesson. */
export const IMAGE_REUSE_MAX_PLACES = 3;
/**
 * TEMPLATE luật 11 per age group (SK-069 mục 9): how many times one picture may be shown in one run
 * of Khởi động + Quiz. Absent group = IMAGE_MAX_PER_RUN_DEFAULT. rules.<age_group>.authoring
 * .image_max_per_run overrides it (content/rules.json goes into the manifest, so the default lives
 * here, like TRAY_RULE_BY_AGE of SK-072).
 */
export const IMAGE_MAX_PER_RUN_BY_AGE: Readonly<Record<string, number>> = { explorer: 2 };
export const IMAGE_MAX_PER_RUN_DEFAULT = 1;
export const imageMaxPerRun = (ageGroup: string, authoring?: Pick<Authoring, "image_max_per_run">): number =>
  authoring?.image_max_per_run ?? IMAGE_MAX_PER_RUN_BY_AGE[ageGroup] ?? IMAGE_MAX_PER_RUN_DEFAULT;

/** One Image of a lesson with the picture it shows. */
export type UsedImage = { key: string; pointer: string; sha256: string; width: number; height: number; sourceUrl?: string };
export const USAGE_REASONS = ["places_in_lesson", "option_and_card", "twice_in_run"] as const;
export type UsageReason = (typeof USAGE_REASONS)[number];
export type UsageWarning =
  | { code: "image_small"; key: string; pointer: string; width: number; height: number }
  | { code: "image_reused"; reason: UsageReason; key: string; pointer: string; places: { key: string; pointer: string; hidden?: boolean }[]; maxPerRun?: number };

const RUN = /^\/(warmup|quiz)\//;
/**
 * SK-188 quyết định 24: lớp của motion_scene (`/learn/N/layers/J/image`, khoá `learn.<cảnh>.<lớp>`) là hình
 * giấy cắt đặt theo u của khung cảnh, nhỏ là bình thường: miễn image_small (luật cạnh dài >= 600 px là của ảnh thẻ).
 * Ảnh lựa chọn của câu đoán (`/learn/N/predict/options/J/image`) vẫn theo luật.
 */
const SCENE_LAYER = /^\/learn\/\d+\/layers\/\d+\/image$/;
/** "/quiz/2/options/1/image" → item "/quiz/2", role option; items/bank/cards (SK-080) → card. */
const RUN_ROLE = /^(\/(?:warmup|quiz)\/\d+)\/(options|items|bank|cards)\/\d+\/image$/;

/**
 * TEMPLATE luật 7: one place is a choice of an item and another a card of a different item.
 * Returns the choice of the first such pair in lesson order (the line the fixer opens), or undefined.
 */
function optionAndCard<T extends { pointer: string }>(places: T[]): T | undefined {
  const roles = places.flatMap((place) => {
    const match = RUN_ROLE.exec(place.pointer);
    return match ? [{ place, item: match[1]!, card: match[2] !== "options" }] : [];
  });
  return roles.find((option) => !option.card && roles.some((card) => card.card && card.item !== option.item))?.place;
}

/** Groups of places that show the same picture: same sha256, joined through a shared source_url. */
function samePicture(used: UsedImage[]): UsedImage[][] {
  const parent = used.map((_, i) => i);
  const find = (i: number): number => (parent[i] === i ? i : (parent[i] = find(parent[i]!)));
  const join = (a: number, b: number) => (parent[find(a)] = find(b));
  const first = new Map<string, number>();
  used.forEach((ref, i) => {
    for (const id of [`sha:${ref.sha256}`, ...(ref.sourceUrl ? [`url:${ref.sourceUrl}`] : [])]) {
      const at = first.get(id);
      if (at === undefined) first.set(id, i);
      else join(i, at);
    }
  });
  const groups = new Map<number, UsedImage[]>();
  used.forEach((ref, i) => groups.set(find(i), [...(groups.get(find(i)) ?? []), ref]));
  return [...groups.values()];
}

export function imageUsageWarnings(doc: unknown, ageGroup: string, used: UsedImage[], table: SlotTable, maxPerRun: number = imageMaxPerRun(ageGroup)): UsageWarning[] {
  const out: UsageWarning[] = [];
  for (const ref of used) {
    if (SCENE_LAYER.test(ref.pointer)) continue;
    if (Math.max(ref.width, ref.height) < IMAGE_SMALL_PX) out.push({ code: "image_small", key: ref.key, pointer: ref.pointer, width: ref.width, height: ref.height });
  }
  for (const group of samePicture(used)) {
    const places = group.map((ref) => ({ key: ref.key, pointer: ref.pointer, ...(isHiddenQuestionImage(doc, ref.pointer, ageGroup, table) ? { hidden: true } : {}) }));
    if (group.length > IMAGE_REUSE_MAX_PLACES) out.push({ code: "image_reused", reason: "places_in_lesson", key: group[0]!.key, pointer: group[0]!.pointer, places });
    const shown = places.filter((place) => RUN.test(place.pointer) && !place.hidden);
    // The line points at the choice of the pair, not at the first place of the run (it may be a
    // true_false question picture; SK-069 tester dev round 2).
    const choice = optionAndCard(shown);
    if (choice) out.push({ code: "image_reused", reason: "option_and_card", key: choice.key, pointer: choice.pointer, places: shown });
    else if (shown.length > maxPerRun) out.push({ code: "image_reused", reason: "twice_in_run", key: shown[0]!.key, pointer: shown[0]!.pointer, places: shown, maxPerRun });
  }
  return out;
}

/** "bài 04-… · hình q1.q1_x: …" (after the file and pointer, like the aspect warnings). */
export function usageWarningText(lesson: string, warning: UsageWarning): string {
  if (warning.code === "image_small") {
    return `[image_small] cảnh báo: bài ${lesson} · hình ${warning.key}: ảnh ${warning.width}×${warning.height}, cạnh dài dưới ${IMAGE_SMALL_PX} px (TEMPLATE luật 1); chọn ảnh lớn hơn hoặc bớt crop`;
  }
  const list = warning.places.map((place) => `${place.key}${place.hidden ? " (hình câu bị ẩn)" : ""}`).join(", ");
  if (warning.reason === "places_in_lesson") {
    return `[image_reused] cảnh báo: places_in_lesson: bài ${lesson} · một ảnh ở ${warning.places.length} chỗ (tối đa ${IMAGE_REUSE_MAX_PLACES}, tính cả hình câu bị ẩn): ${list}`;
  }
  if (warning.reason === "option_and_card") {
    return `[image_reused] cảnh báo: option_and_card: bài ${lesson} · một ảnh vừa là lựa chọn của câu này vừa là thẻ (thẻ từ, thẻ xếp thứ tự) của câu khác: ${list} (TEMPLATE luật 7)`;
  }
  return `[image_reused] cảnh báo: twice_in_run: bài ${lesson} · một ảnh hiện ${warning.places.length} lần trong một lượt Khởi động + Quiz (tối đa ${warning.maxPerRun ?? IMAGE_MAX_PER_RUN_DEFAULT}): ${list} (TEMPLATE luật 11)`;
}
