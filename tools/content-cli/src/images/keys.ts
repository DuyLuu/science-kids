// SK-178: `images check` and the keys of a selection file against the lesson markdown it goes with
// (content/images/<age_group>/<topic>/<lesson>.json <-> content/<age_group>/<topic>/<nn>-<lesson>.md).
// The manifest is keyed by the image key (slots.ts: q3, q3.q3_river, learn.explore.explore_water ...), a number
// that moves when a question moves; SK-177 round 1 lost the pictures of q2 and showed q3's pictures under q2's
// alt because the markdown swapped q2/q3 and the manifest kept its keys. Three findings, all from files only:
//  - image_key_missing: an Image of the lesson (it has alt) that no entry of the manifest covers. error for the
//    pictures of a question's options, items and bank (a child loses an answer picture), warning elsewhere;
//  - image_key_orphan (warning): a manifest key that no Image of the lesson has (not even a legacy tray key).
//    When a missing key has the same tail ("q2.q2_river" vs "q3.q3_river") the message says the question may
//    have moved;
//  - same_as_cross_lesson_question (warning): a same_as of another lesson that lands on the question-level key
//    (q1, q3.q3_river, w2 ...) of that lesson, so the picture changes when that question is reworked; point at
//    the root (learn.*, tray.*, vocab.* ...) instead;
// Not done (SK-178 decision, rule iv): comparing the brief's "Dùng lại hình `X`" with the manifest. On the real
// store it flags 1531 pictures (1131 with an own picture instead of a same_as, 400 with a same_as elsewhere):
// briefs keep their first wording after the manifest was re-pointed (SK-078 dropped the tray keys they name),
// and nothing cheap tells a stale brief from a wrong picture.
// tray.* keys are never orphans: SK-078 dropped the play tray from the lesson but its manifest entries stay on
// purpose (other lessons' same_as and briefs name them).
// Reads files only. A lesson without a selection file, an archived lesson and a lesson whose markdown does not
// load are not checked (images check prints the latter as "chưa kiểm").
import path from "node:path";
import { LessonFinder } from "./lessons.ts";
import { findKey, isComposed, isSameAs, SelectionSet, TOPIC_SELECTION } from "./selection.ts";
import { imageRefs, legacyTrayKeyRefs, type ImageRef } from "./slots.ts";

export type KeyReport = {
  /** image_key_missing at a question's options, items and bank: error. */
  missingErrors: string[];
  /** image_key_missing elsewhere: warning. */
  missingWarnings: string[];
  orphans: string[];
  crossLesson: string[];
};

/** Keys of the pictures a question answers with: q3.q3_river, q2.q2_piece, q5.q5_x (never the question's own picture q3). */
const QUESTION_PART = /^q\d+\./;
/** Question-level keys (q1, w2) and their options/items: where a cross-lesson same_as is fragile. */
const QUESTION_LEVEL = /^[qw]\d+(?:\.|$)/;
/** Play tray keys (SK-078): kept in the manifest on purpose. */
const LEGACY_TRAY = /^tray\./;
const tail = (key: string) => key.slice(key.lastIndexOf(".") + 1).replace(/^[qw]\d+_/, "");
/** Same picture of a question that moved (q2.q2_river / q3.q3_river), or the same question whose picture changed place (q5 / q5.q5_x). */
const sameSpot = (a: string, b: string) => a !== b && (tail(a) === tail(b) || a.split(".")[0] === b.split(".")[0]);

export function keyReport(files: string[], display: (file: string) => string, finder: LessonFinder = new LessonFinder(undefined, display)): KeyReport {
  const report: KeyReport = { missingErrors: [], missingWarnings: [], orphans: [], crossLesson: [] };
  const sets = new Map<string, SelectionSet>();
  for (const file of files) {
    const absolute = path.resolve(file);
    if (path.basename(absolute) === TOPIC_SELECTION) continue;
    const found = finder.find(absolute);
    if (!found?.lesson || !found.topic) continue;
    const { ageGroup, root, lesson } = found;
    const set = sets.get(root) ?? new SelectionSet(root);
    sets.set(root, set);
    const selection = set.load(absolute).selection;
    if (!selection) continue;
    const where = display(absolute);
    const md = display(lesson.doc.path);

    // Cross-lesson same_as lands on a question-level key: also for archived lessons (the picture is still reused).
    for (const [key, entry] of Object.entries(selection.images)) {
      const refs = isSameAs(entry) ? [entry] : isComposed(entry) ? entry.composed.parts.filter(isSameAs) : [];
      for (const ref of refs) {
        if (ref.lesson === undefined) continue;
        const other = set.load(set.fileOf(ageGroup, ref.lesson)).selection;
        const targetKey = other ? findKey(other.images, ref.same_as) : undefined;
        if (targetKey !== undefined && QUESTION_LEVEL.test(targetKey)) {
          report.crossLesson.push(`${where}:${key} / same_as_cross_lesson_question cảnh báo: ${ref.lesson} ${targetKey} là khoá cấp câu (đổi chỗ hay đổi ảnh câu đó thì ảnh này đổi theo); trỏ thẳng về mục gốc của ảnh`);
        }
      }
    }

    const archived = (found.topic.topic.data as { archived?: boolean }).archived === true || (lesson.data as { archived?: boolean }).archived === true;
    if (archived) continue;
    const refs = imageRefs("lesson", lesson.data);
    const known = new Set<string>([...refs.map((ref) => ref.key), ...legacyTrayKeyRefs(lesson.data).map((ref) => ref.key)]);
    const missing: ImageRef[] = refs.filter((ref) => !Object.hasOwn(selection.images, ref.key));
    const orphans = Object.keys(selection.images).filter((key) => !known.has(key) && !LEGACY_TRAY.test(key));

    for (const ref of missing) {
      const line = `${md}:${lesson.loc.line(ref.pointer)} ${ref.pointer} / image_key_missing: hình ${ref.key} (alt "${ref.image.alt.en}") không có khoá trong ${where}${missingHint(ref, orphans)}`;
      (QUESTION_PART.test(ref.key) ? report.missingErrors : report.missingWarnings).push(line);
    }
    for (const key of orphans) {
      const moved = missing.find((ref) => sameSpot(ref.key, key));
      report.orphans.push(`${where}:${key} / image_key_orphan cảnh báo: khoá không ứng với hình nào trong ${md}${moved ? `; có thể câu hay lựa chọn đã đổi chỗ hoặc đổi tên, ${moved.key} đang thiếu` : ""}`);
    }

  }
  return report;
}

function missingHint(ref: ImageRef, orphans: string[]): string {
  const moved = orphans.find((key) => sameSpot(key, ref.key));
  return moved ? `; khoá ${moved} trong manifest không ứng với hình nào, có thể câu hay lựa chọn đã đổi chỗ hoặc đổi tên` : "";
}
