// `quiz audit` output (SK-082): docs/audit/quiz-<slug>.md (tables (a)–(e) + an empty
// "## Kết luận (content-editor)"), quiz-<slug>.json (AuditResult, read back by `quiz report`,
// SK-083) and quiz-summary.md (--all). Pure: strings in, strings out.
import { abbr, FORMAT_ABBR, MIN_LEAD, MIN_SHARED_WORDS, MAX_ASKED, OWN_LESSON_BONUS, type AuditResult } from "./audit.ts";

export const CONCLUSION_HEADING = "## Kết luận (content-editor)";
export const CONCLUSION_PLACEHOLDER = "<!-- content-editor: một đoạn: thiếu gì, lặp gì, sửa ở đâu (bài, ô, việc), ước số bài phải mở. Máy không ghi đè file khi mục này có chữ (trừ --force). -->";
export const ORDER_HEADING = "## Thứ tự sửa (PM)";
export const ORDER_PLACEHOLDER = "<!-- PM: mỗi chủ đề đang chơi được → một đợt/ticket đích (SK-074, SK-071 bước 2, SK-076, SK-079, SK-081) hoặc \"soạn lại theo SK-083\" kèm lý do. Máy không ghi đè file khi mục này có chữ (trừ --force). -->";

/** JSON format of quiz-<slug>.json; bump when a field is renamed or removed. */
export const AUDIT_JSON_VERSION = "quiz-audit/1";

const esc = (text: string) => text.replace(/\|/g, "\\|").replace(/\n/g, " ");
const short = (text: string, max = 70) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);
const row = (cells: (string | number)[]) => `| ${cells.map((cell) => esc(String(cell))).join(" | ")} |`;
const table = (header: string[], rows: (string | number)[][]) => [row(header), `| ${header.map(() => "---").join(" | ")} |`, ...rows.map(row)];

/** True when the section under `heading` has text other than blank lines and HTML comments. */
export function sectionHasText(markdown: string, heading: string): boolean {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => line.trim() === heading);
  if (start === -1) return false;
  const body: string[] = [];
  for (let i = start + 1; i < lines.length && !/^##\s/.test(lines[i]!); i++) body.push(lines[i]!);
  return body.join("\n").replace(/<!--[\s\S]*?-->/g, "").trim() !== "";
}

const playLabel = (play: string, groups: number | null, items: number | null) =>
  play === "none" ? "không có" : play === "build_tray" ? `khay cũ, chờ SK-079 (build_tray, ${items ?? 0} món)` : play === "sort_into_groups" ? `giỏ (sort_into_groups), ${groups ?? 0} giỏ · ${items ?? 0} thẻ` : play;

export function renderTopicMarkdown(result: AuditResult, meta: { generatedAt: string; command: string }): string {
  const { topic, counts, template } = result;
  const out: string[] = [];
  out.push(`# Rà quiz · ${topic.title_en || topic.slug} (\`${topic.slug}\`)`);
  out.push("");
  out.push(`Máy sinh bằng \`${meta.command}\` lúc ${meta.generatedAt} (giờ VN), SK-082. Nhóm \`${topic.age_group}\`${topic.archived ? " · **chủ đề lưu kho** (`archived: true`)" : ""} · ${counts.lessons} bài · ${counts.key_points} ý chính · ${counts.core_words} từ core · ${counts.cells} ô · **${counts.unsure_cells} ô \`[?]\`**.`);
  out.push(`Nguồn: \`${topic.file}\` và các bài cùng thư mục. Định nghĩa "được hỏi", "được kiểm", "được ôn", bậc: \`tools/content-cli/README.md\` mục \`quiz audit\`.`);
  if (result.skipped_lessons.length > 0) out.push(`Bỏ qua (bài lưu kho trong chủ đề đang chạy): ${result.skipped_lessons.map((lesson) => `\`${lesson.file}\``).join(", ")}.`);
  out.push("");
  out.push("Bài:");
  for (const lesson of result.lessons) out.push(`- ${lesson.n} · \`${lesson.file}\` · ${lesson.title_en}`);
  out.push("");

  // (a)
  out.push("## (a) Ý chính × số lần hỏi");
  out.push("");
  out.push(`Đếm câu Khởi động và Quiz ghép **chắc** với ý (ô \`[?]\` không đếm; cột cuối ghi mọi ô \`[?]\` có ý này là đoán chính, ứng viên khác hoặc gợi ý lời giải). Chơi ghi riêng, không đếm. Cảnh báo: không câu nào hỏi; chỉ DOK 1; hỏi quá ${MAX_ASKED} lần.`);
  out.push("");
  out.push(...table(
    ["Ý", "Ý chính (EN)", "Số lần hỏi", "DOK cao nhất", "Câu nào", "Chơi", "[?] có thể"],
    result.key_points.map((point) => [point.id, point.en, point.asked_count, point.max_dok ?? "—", point.asked.join(", ") || "—", point.play.join(", ") || "—", point.maybe.join(", ") || "—"]),
  ));
  out.push("");

  // (b)
  out.push("## (b) Ghép từng ô → ý chính");
  out.push("");
  out.push(`Câu hỏi (EN, bỏ dòng khuôn mẫu khi có \`statement\`/\`sentence\`) + nhãn đáp án đúng, so từ với ý chính của các bài trước và (Quiz, Chơi) của bài này; Khởi động đứng trước ô Học nên không so với ý của bài mình. Điểm = số từ chung, cộng ${OWN_LESSON_BONUS} nếu ý thuộc bài này hoặc bài \`recall_from\` trỏ tới. Cột "Chắc?": \`chắc\` khi có ít nhất ${MIN_SHARED_WORDS} từ chung **và** hơn ý kế ít nhất ${MIN_LEAD} điểm; còn lại \`[?]\` (content-editor thay \`[?]\` bằng id ý đúng, hoặc \`—\` kèm lý do); \`—\` khi câu ôn chủ đề khác hoặc kiến thức nền (không đếm).`);
  out.push("");
  out.push(...table(
    ["Ô", "Format", "DOK", "Câu (EN, rút gọn)", "→ Ý (máy)", "Điểm", "Chắc?", "Ghi chú"],
    result.cells.map((cell) => {
      const notes: string[] = [];
      if (cell.recall_from) notes.push(cell.recall_from.lesson ? `recall_from: ${cell.recall_from.lesson}${cell.recall_from.same_topic ? ` (bài ${cell.recall_from.lesson_n ?? "?"})` : ""}` : `recall_from: ${cell.recall_from.kind}`);
      if (cell.misconception) notes.push(`misconception: ${cell.misconception}`);
      if (cell.match.status === "outside") notes.push(cell.match.reason ?? "");
      else if (cell.match.status === "unsure") notes.push(cell.match.reason ?? "");
      if (cell.match.shared.length > 0) notes.push(`từ chung: ${cell.match.shared.join(", ")}`);
      if (cell.match.status === "unsure" && cell.match.candidates.length > 1) notes.push(`ứng viên: ${cell.match.candidates.map((c) => `${c.key_point} (${c.score})`).join(", ")}`);
      if (cell.match.hint) notes.push(`gợi ý thêm lời giải: ${cell.match.hint.key_point ?? "—"} (${cell.match.hint.score}${cell.match.hint.sure ? "" : ", vẫn chưa chắc"})`);
      const text = cell.kind === "play" ? `[${playLabel(cell.format ?? "", cell.group_count, cell.choice_count)}] ${cell.question_en}` : cell.question_en;
      return [
        cell.cell_id,
        cell.kind === "play" ? "Chơi" : abbr(cell.format),
        cell.dok ?? "—",
        short(text),
        cell.match.key_point ?? "—",
        cell.match.status === "outside" ? "—" : cell.match.score,
        cell.match.status === "ok" ? "chắc" : cell.match.status === "unsure" ? "[?]" : "—",
        notes.join(" · ") || "—",
      ];
    }),
  ));
  out.push("");

  // (c)
  out.push("## (c) Từ core: kiểm, ôn");
  out.push("");
  out.push("Kiểm (ở bài giới thiệu): là nhãn đáp án đúng của một câu Quiz (lựa chọn đúng, thẻ đúng `fill_blank_bank`, thẻ `order_sequence`, cột của lựa chọn đúng), hoặc nằm trong câu hỏi của q2. Ôn: có trong câu hỏi hoặc nhãn bất kỳ của Khởi động, Quiz một bài sau trong chủ đề. So `term.en` sau cắt đuôi. Cột \"Chỉ trong câu hỏi\": câu Quiz khác của bài có từ trong câu hỏi nhưng không tính là kiểm (để người đọc cân nhắc).");
  out.push("");
  out.push(...table(
    ["Bài", "Từ (key)", "term.en", "Kiểm ở", "Chỉ trong câu hỏi", "Ôn ở"],
    result.core_words.map((word) => [word.lesson, word.key, word.term, word.tested_in.join(", ") || "**chưa kiểm**", word.in_question.join(", ") || "—", word.reviewed_in.map((r) => `${r.lesson}·${r.cell}`).join(", ") || (word.last_lesson ? "— (bài cuối)" : "**chưa ôn**")]),
  ));
  out.push("");
  if (result.extra_words.length > 0) {
    out.push(`Từ \`extra\` (không chấm): ${result.extra_words.map((word) => `${word.lesson}·${word.term}`).join(", ")}.`);
    out.push("");
  }

  // (d)
  out.push("## (d) Dãy format, Chơi, bậc");
  out.push("");
  out.push(`Viết tắt: ${Object.entries(FORMAT_ABBR).map(([name, short]) => `${short} = \`${name}\``).join(", ")}. Bậc: ${template.tier_source === "_topic.md" ? "đọc bảng lộ trình ở `_topic.md`" : "chưa có bảng lộ trình ở `_topic.md` (SK-081), **ước** theo bảng bậc mục 11.2 `docs/quiz-thinking-tools-proposal.md` từ Chơi và câu 5 (lấy số lớn hơn)"}.`);
  out.push("");
  out.push(...table(
    ["Bài", "Dãy format q1–q6", "Khởi động", "Chơi", "Câu 5", "Bậc"],
    template.lessons.map((t) => [
      t.lesson,
      t.quiz_formats.map(abbr).join(" · ") || "—",
      `${t.warmup_formats.map(abbr).join(" · ") || "—"} (${t.warmup_distinct} dạng)`,
      playLabel(t.play, t.play_groups, t.play_items),
      t.q5_format ? `${abbr(t.q5_format)}${t.q5_choices ? ` ${t.q5_choices} lựa chọn` : ""}` : "—",
      t.tier === null ? "—" : `${t.tier}${t.tier_source === "estimated" ? " (ước)" : ""}`,
    ]),
  ));
  out.push("");
  out.push(`- Cặp bài liền nhau cùng dãy format (R3): **${template.same_sequence_pairs.length}**${template.same_sequence_pairs.length > 0 ? ` (${template.same_sequence_pairs.map(([a, b]) => `${a}–${b}`).join(", ")})` : ""}.`);
  out.push(`- Format cho phép (\`${topic.age_group}.authoring.quiz_formats\`) chưa dùng ở Quiz: ${template.unused_formats.length > 0 ? template.unused_formats.map((f) => `\`${f}\``).join(", ") : "không"}.`);
  out.push(`- Dạng Chơi: ${template.play_types.length > 0 ? template.play_types.map((p) => `\`${p}\``).join(", ") : "không có"}${counts.legacy_tray_lessons > 0 ? ` (${counts.legacy_tray_lessons} bài khay cũ, chờ SK-079)` : ""}; cặp bài liền nhau cùng dạng Chơi (R2): **${template.same_play_pairs.length}**.`);
  out.push(`- Bài có Khởi động chỉ một dạng (R5): **${template.warmup_single_format_lessons.length}**${template.warmup_single_format_lessons.length > 0 ? ` (bài ${template.warmup_single_format_lessons.join(", ")})` : ""}.`);
  out.push(`- Bậc: ${template.tier_trend}${template.tier_drops.length > 0 ? ` (giảm ở ${template.tier_drops.map(([a, b]) => `${a}→${b}`).join(", ")})` : ""}.`);
  out.push("");

  // (e)
  out.push("## (e) Cảnh báo");
  out.push("");
  if (result.warnings.length === 0) out.push("Không có.");
  for (const warning of result.warnings) out.push(`- [${warning.code}] ${warning.message}`);
  out.push("");
  out.push(CONCLUSION_HEADING);
  out.push("");
  out.push(CONCLUSION_PLACEHOLDER);
  out.push("");
  return out.join("\n");
}

export function renderTopicJson(result: AuditResult, meta: { generatedAt: string; command: string }): string {
  return `${JSON.stringify({ format: AUDIT_JSON_VERSION, generated_at: meta.generatedAt, command: meta.command, ...result }, null, 2)}\n`;
}

const SUMMARY_HEADER = ["Chủ đề", "Nhóm", "Bài", "Ý chính", "Ý chưa hỏi", "Ý chỉ DOK 1", "Từ core", "Core chưa kiểm (chỉ trong câu hỏi)", "Core chưa ôn", "Cặp cùng dãy format", "Dạng Chơi", "Cặp cùng Chơi", "Khởi động 1 dạng", "Bậc", "Ô [?]"];

function summaryRow(result: AuditResult): (string | number)[] {
  const c = result.counts;
  const plays = result.template.play_types.map((p) => (p === "build_tray" ? "khay cũ" : p === "sort_into_groups" ? "giỏ" : p)).join(", ") || "—";
  return [
    `[${result.topic.slug}](quiz-${result.topic.slug}.md)`,
    result.topic.age_group,
    c.lessons,
    c.key_points,
    c.key_points_unasked,
    c.key_points_dok1_only,
    c.core_words,
    `${c.core_untested} (${c.core_untested_in_question})`,
    c.core_not_reviewed,
    c.same_sequence_pairs,
    `${c.play_types} (${plays})`,
    c.same_play_pairs,
    c.warmup_single_format_lessons,
    `${c.tier_trend}${result.template.tier_source === "estimated" ? " (ước)" : ""}`,
    c.unsure_cells,
  ];
}

export function renderSummary(results: AuditResult[], meta: { generatedAt: string; command: string }): string {
  const active = results.filter((result) => !result.topic.archived);
  const archived = results.filter((result) => result.topic.archived);
  const sum = (key: keyof AuditResult["counts"]) => active.reduce((n, result) => n + Number(result.counts[key]), 0);
  const out: string[] = [];
  out.push("# Rà quiz 21 chủ đề · tổng hợp (SK-082)");
  out.push("");
  out.push(`Máy sinh bằng \`${meta.command}\` lúc ${meta.generatedAt} (giờ VN). ${active.length} chủ đề đang chơi được, ${archived.length} chủ đề lưu kho (bảng riêng, không cộng vào tổng). Nội dung đang được sửa song song (khay → giỏ), số Chơi có thể đổi giữa các lần chạy: xem giờ chạy.`);
  out.push("Định nghĩa cột: `tools/content-cli/README.md` mục `quiz audit`. Mỗi chủ đề có bảng chi tiết `quiz-<slug>.md` (+ `.json`).");
  out.push("");
  out.push("## Chủ đề đang chơi được");
  out.push("");
  out.push(...table(SUMMARY_HEADER, [
    ...active.map(summaryRow),
    ["**Tổng**", "", sum("lessons"), sum("key_points"), sum("key_points_unasked"), sum("key_points_dok1_only"), sum("core_words"), `${sum("core_untested")} (${sum("core_untested_in_question")})`, sum("core_not_reviewed"), sum("same_sequence_pairs"), "", sum("same_play_pairs"), sum("warmup_single_format_lessons"), "", sum("unsure_cells")],
  ]));
  out.push("");
  out.push("## Chủ đề lưu kho (không cộng vào tổng, không vào thứ tự sửa)");
  out.push("");
  if (archived.length === 0) out.push("Không có.");
  else out.push(...table(SUMMARY_HEADER, archived.map(summaryRow)));
  out.push("");
  out.push(ORDER_HEADING);
  out.push("");
  out.push(ORDER_PLACEHOLDER);
  out.push("");
  return out.join("\n");
}
