// `content-cli images check <selection file | folder>... [--cache <dir>] [--rules <file>]` (SK-069): the end-of-run
// report of `images fetch` without fetching anything (no network, writes nothing): picture shape
// vs slot (SK-043) and image_small / image_reused (SK-069) for the lessons of the selection files,
// from the pictures already in the image cache. Pictures not fetched yet are left out.
// Exit 0 (warnings only), 1 when a path is missing or the --rules file does not load.
import path from "node:path";
import { rulesFileProblems, selectionShapeWarnings, usageCountsText } from "./aspect-report.ts";
import { ImageCache } from "./cache.ts";
import { selectionFilesOf } from "./selection.ts";

/** rulesFile: `--rules` (SK-069 mục 10), content/rules.json when absent. */
export type CheckOptions = { inputs: string[]; cacheDir: string; display: (file: string) => string; rulesFile?: string };

export function runImagesCheck(options: CheckOptions): number {
  const { files, missing } = selectionFilesOf(options.inputs);
  for (const input of missing) console.log(`${options.display(input)} / không tìm thấy file`);
  if (missing.length > 0) return 1;
  const problems = options.rulesFile ? rulesFileProblems(options.rulesFile, options.display) : [];
  for (const line of problems) console.log(line);
  if (problems.length > 0) return 1;
  const report = selectionShapeWarnings(files, new ImageCache(options.cacheDir), options.display, undefined, options.rulesFile);
  if (report.lines.length > 0) {
    console.log(`Ảnh lệch khung (tỉ lệ ảnh khác chỗ dùng, tools/content-cli/image-slots.json): ${report.lines.length} hình · ${[...report.byTopic].map(([slug, n]) => `${slug} ${n}`).join(", ")}`);
    for (const line of report.lines) console.log(`  ${line}`);
  }
  if (report.usage.lines.length > 0) {
    console.log(`Ảnh nhỏ, ảnh dùng lại (SK-069): ${report.usage.lines.length} dòng · ${usageCountsText(report.usage.byTopic)}`);
    for (const line of report.usage.lines) console.log(`  ${line}`);
  }
  if (report.skipped.length > 0) console.log(`Chưa kiểm (markdown bài chưa hợp lệ hoặc không tìm thấy): ${report.skipped.join(", ")}`);
  const count = (code: string) => [...report.usage.byTopic.values()].reduce((n, counts) => n + (counts.get(code) ?? 0), 0);
  console.log(
    `\nimages check: ${files.length} file chọn ảnh · lệch khung ${report.lines.length} · image_small ${count("image_small")} · image_reused ${count("image_reused")} (${[...report.usage.byReason].map(([reason, n]) => `${reason} ${n}`).join(", ")}) · cache ${options.display(path.resolve(options.cacheDir))} (không tải, không ghi)`,
  );
  return 0;
}
