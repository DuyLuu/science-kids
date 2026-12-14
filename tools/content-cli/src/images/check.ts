// `content-cli images check <selection file | folder>... [--cache <dir>] [--rules <file>]` (SK-069): the end-of-run
// report of `images fetch` without fetching anything (no network, writes nothing): picture shape
// vs slot (SK-043) and image_small / image_reused (SK-069) for the lessons of the selection files,
// from the pictures already in the image cache. Pictures not fetched yet are left out.
// SK-166: a dead same_as is an error, a same_as of a same_as (same_as_chain) a warning.
// SK-178: keys of the selection file against the lesson markdown (keys.ts): image_key_missing at a question's
// options/items is an error, image_key_missing elsewhere and image_key_orphan warnings; --strict also lists
// same_as_cross_lesson_question (1000+ on the real store, so counted only by default).
// Exit 0 (warnings only), 1 when a path is missing, the --rules file does not load, a same_as is dead or a
// question option/item has no picture key.
import path from "node:path";
import { rulesFileProblems, selectionShapeWarnings, usageCountsText } from "./aspect-report.ts";
import { ImageCache } from "./cache.ts";
import { sameAsReport } from "./same-as.ts";
import { keyReport } from "./keys.ts";
import { LessonFinder } from "./lessons.ts";
import { selectionFilesOf } from "./selection.ts";

/** rulesFile: `--rules` (SK-069 mục 10), content/rules.json when absent. */
export type CheckOptions = { inputs: string[]; cacheDir: string; display: (file: string) => string; rulesFile?: string; strict?: boolean };

export function runImagesCheck(options: CheckOptions): number {
  const { files, missing } = selectionFilesOf(options.inputs);
  for (const input of missing) console.log(`${options.display(input)} / không tìm thấy file`);
  if (missing.length > 0) return 1;
  const problems = options.rulesFile ? rulesFileProblems(options.rulesFile, options.display) : [];
  for (const line of problems) console.log(line);
  if (problems.length > 0) return 1;
  const finder = new LessonFinder(options.rulesFile, options.display);
  const report = selectionShapeWarnings(files, new ImageCache(options.cacheDir), options.display, undefined, options.rulesFile, finder);
  if (report.lines.length > 0) {
    console.log(`Ảnh lệch khung (tỉ lệ ảnh khác chỗ dùng, tools/content-cli/image-slots.json): ${report.lines.length} hình · ${[...report.byTopic].map(([slug, n]) => `${slug} ${n}`).join(", ")}`);
    for (const line of report.lines) console.log(`  ${line}`);
  }
  if (report.usage.lines.length > 0) {
    console.log(`Ảnh nhỏ, ảnh dùng lại (SK-069): ${report.usage.lines.length} dòng · ${usageCountsText(report.usage.byTopic)}`);
    for (const line of report.usage.lines) console.log(`  ${line}`);
  }
  if (report.skipped.length > 0) console.log(`Chưa kiểm (markdown bài chưa hợp lệ hoặc không tìm thấy): ${report.skipped.join(", ")}`);
  const sameAs = sameAsReport(files, options.display);
  if (sameAs.errors.length > 0) {
    console.log(`same_as chết (lỗi, build sẽ không resolve được): ${sameAs.errors.length}`);
    for (const line of sameAs.errors) console.log(`  ${line}`);
  }
  if (sameAs.chains.length > 0) {
    console.log(`same_as_chain (cảnh báo, trỏ thẳng về gốc): ${sameAs.chains.length}`);
    for (const line of sameAs.chains) console.log(`  ${line}`);
  }
  const keys = keyReport(files, options.display, finder);
  if (keys.missingErrors.length > 0) {
    console.log(`image_key_missing (lỗi: lựa chọn, mục xếp hay ô kho của câu có alt mà manifest không có khoá, bé sẽ mất ảnh): ${keys.missingErrors.length}`);
    for (const line of keys.missingErrors) console.log(`  ${line}`);
  }
  if (keys.missingWarnings.length > 0) {
    console.log(`image_key_missing (cảnh báo: hình ngoài lựa chọn/mục của câu không có khoá trong manifest): ${keys.missingWarnings.length}`);
    for (const line of keys.missingWarnings) console.log(`  ${line}`);
  }
  if (keys.orphans.length > 0) {
    console.log(`image_key_orphan (cảnh báo: khoá manifest không ứng với hình nào trong bài; khoá tray.* và khoá là đích same_as bỏ qua): ${keys.orphans.length}`);
    for (const line of keys.orphans) console.log(`  ${line}`);
  }
  if (options.strict && keys.crossLesson.length > 0) {
    console.log(`same_as_cross_lesson_question (cảnh báo, --strict): ${keys.crossLesson.length}`);
    for (const line of keys.crossLesson) console.log(`  ${line}`);
  }
  const count = (code: string) => [...report.usage.byTopic.values()].reduce((n, counts) => n + (counts.get(code) ?? 0), 0);
  console.log(
    `\nimages check: ${files.length} file chọn ảnh · lệch khung ${report.lines.length} · image_small ${count("image_small")} · image_reused ${count("image_reused")} (${[...report.usage.byReason].map(([reason, n]) => `${reason} ${n}`).join(", ")}) · cache ${options.display(path.resolve(options.cacheDir))} (không tải, không ghi)`,
  );
  console.log(`same_as chết ${sameAs.errors.length} · same_as_chain ${sameAs.chains.length}`);
  console.log(
    `image_key_missing lỗi ${keys.missingErrors.length} · image_key_missing cảnh báo ${keys.missingWarnings.length} · image_key_orphan ${keys.orphans.length} · same_as_cross_lesson_question ${keys.crossLesson.length}${options.strict ? "" : " (liệt kê bằng --strict)"}`,
  );
  return sameAs.errors.length > 0 || keys.missingErrors.length > 0 ? 1 : 0;
}
