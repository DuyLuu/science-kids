# SK-126 · `content/TEMPLATE.md` theo rubric K1–K16 (SK-125 bước 0)

Trạng thái: done `5320488` (tester 07/12) · Ngày: 2026-12-07 · Phụ trách: content-editor · Tester: tester (review diff, commit)
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1) và 6.5; `docs/cho-duy.md` mục 13 (Duy 07/12 "Đúng, sửa hàng loạt"; 13e team quyết theo khuyến nghị); ticket gốc SK-125.

## Mục tiêu
Biên tập viên mở `content/TEMPLATE.md` là thấy luật viết "cho học sinh lớp 5" (K1–K16), để mọi lô sửa hàng loạt và mọi bài mới viết đúng một chuẩn.

## Phạm vi
Chỉ `content/TEMPLATE.md`, làm đúng 6.5:
- Mục A "Chữ cho trẻ": thêm dòng trỏ K1–K16 (`docs/learning-philosophy.md` mục 6) và trần thuật ngữ mới K14 (Explorer ≤ 2 · Discoverer ≤ 3 · Scientist ≤ 4, luật đếm theo mục 6 "Từ dùng trong mục này"). Hạ mức dưới từ core mỗi bài: Discoverer 3–4 → **2–4**, Scientist 4–5 → **3–5** (13e). Explorer giữ.
- Mục A "Phản hồi sau mỗi lần chọn": `explanation_correct` đổi thành "nói vì sao (K13); điều bé chưa biết chỉ thêm khi lý do đã rõ". Bảng theo nhóm tuổi, ô Scientist `feedback` "Được dùng thuật ngữ đã học" đổi thành "lời thường trước, thuật ngữ đã học sau".
- Mục A "Bài Scientist › Đọc" (và chỗ tương ứng của Discoverer `## Học`): dòng `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Đọc` / `## Học` (K5); mỗi ý trừu tượng một so sánh đời thường đúng khoa học, mỗi so sánh một dòng `> [CẦN KIỂM]` (K4); mật độ (K15: Scientist mỗi đoạn ≤ 3 câu sự kiện mới, ≥ 1 câu đỡ; Discoverer câu chính một sự kiện, nên ≤ 3 ví dụ mỗi ô); luật ghép câu đầu đoạn với ý chính (cuối mục 6.2: câu đầu đoạn chứa ≥ 2 từ nội dung của ý chính ghép với đoạn đó; soạn ý chính sau câu đầu đoạn).
- Mục A "Kiểm trước khi giao": thêm "tự chấm K1–K16, ghi một dòng `>` dưới `## Ý chính`" kèm mẫu dòng (ví dụ `> K1–K16 (SK-125, <ngày>): trượt 0/16; K14 = 3 (nebula, red giant, supernova); K4 lối thoát ở đoạn 3`).
- Trần ký tự đoạn đọc Scientist theo SK-129 (designer đo 07/12): dòng 341, 886 và ghi chú dòng ~354 đổi "EN ≈ ≤ 290, VI ≈ ≤ 270" thành **"EN ≈ ≤ 260, VI ≈ ≤ 260 ký tự (SK-129: chiều cao chữ EN + VI ≤ 363 pt; EN ≤ 9 dòng và VI ≤ 6 dòng ở iPhone 16; chắc chắn khi EN ≤ 241 hoặc VI ≤ 254)"**; giữ câu "vượt thì app co ảnh 150 → 104, quá nữa thì thân thẻ cuộn". Ngưỡng máy `rules.json` (dev) đổi thành en 270 / vi 265, warning.
- Mỗi chỗ sửa ghi ngày và mã: "(SK-125/SK-126, 07/12)".

## Ngoài phạm vi
- `content/rules.json` (6.5: không đổi), bài học, `_topic.md`, `syllabus-progression.md` (SK-127), `content-cli` (SK-128).
- Sửa luật cũ không liên quan rubric (G1–G5, luật hình, SK-044, SK-047 giữ nguyên).

## Tiêu chí nghiệm thu
- [x] `grep -n "K1–K16" content/TEMPLATE.md` có ở mục A "Chữ cho trẻ" và "Kiểm trước khi giao".
- [x] `grep -n "Câu hỏi trục" content/TEMPLATE.md` có ở phần Đọc (Scientist) và Học (Discoverer), có mẫu dòng `> Câu hỏi trục: … · …`.
- [x] Mức từ core: Discoverer "2–4", Scientist "3–5"; không còn "3–4" hay "4–5" làm mức từ core của hai nhóm này (grep).
- [x] `explanation_correct` có "vì sao (K13)"; ô Scientist `feedback` có "lời thường trước".
- [x] Có luật ghép câu đầu đoạn (≥ 2 từ nội dung của ý chính).
- [x] Trần ký tự đoạn đọc Scientist ghi "EN ≈ ≤ 260, VI ≈ ≤ 260" kèm "SK-129"; không còn "290" / "270" làm trần soạn (grep).
- [x] Cú pháp lý do câu Scientist 13–15 từ (SK-128 đọc): dòng `>` nằm trong khối `#### paragraph`, trích ≥ 3 từ liền của câu hoặc ghi số từ; TEMPLATE có ví dụ.
- [x] `content-cli validate` vẫn 0 lỗi (TEMPLATE không phải bài, nhưng tester chạy để chắc không có file mẫu nào bị parser đọc).
- [x] Không file nào khác trong `content/` đổi bởi ticket này.

## Phụ thuộc
- Không chặn lô 1 (SK-130, SK-131): content-editor lô 1 soạn theo mục 6 trực tiếp.
- SK-129 (số VI) → một dòng sửa sau.

## Quyết định đã ghi
- (pm 07/12) Hạ mức dưới core theo 13e, Duy đổi được.

## Câu hỏi còn mở

## Thảo luận

**content-editor, 07/12 (nháp, chờ tester review):** đã sửa `content/TEMPLATE.md` (chỉ file này), mỗi chỗ ghi "(SK-125/SK-126, 07/12)". Số dòng sau khi sửa, có thể lệch vài dòng:
- Mục A "Chữ cho trẻ", dòng 67: mức core Discoverer 2–4, Scientist 3–5 (Explorer giữ 2–3). Dòng 68: dòng trỏ K1–K16 + trần K14 (2 · 3 · 4) + luật cũ G1–G5, hình, SK-044, SK-047 giữ.
- Mục A, khối mới "Lời đọc ở Học (Discoverer) và Đọc (Scientist) theo rubric" (trước "Hình (SK-033)", khoảng dòng 77–82): câu hỏi trục K5 kèm mẫu; K1, K3; so sánh K4 + `> [CẦN KIỂM]` mỗi so sánh + lối thoát; mật độ K15, K16; luật ghép câu đầu đoạn (≥ 2 từ nội dung).
- Mục A "Phản hồi": `explanation_correct` "vì sao (K13)" (dòng ~195); bảng nhóm tuổi ô Scientist `feedback` "Lời thường trước, thuật ngữ đã học sau" (~202).
- Mục A Scientist: bảng giới hạn chữ dòng ~349 (EN ≈ ≤ 260, VI ≈ ≤ 260, SK-129; `read_paragraph_chars` cảnh báo en 270 / vi 265); dòng ~356 từ core 3–5; ghi chú ký tự ~362 (giữ "app co ảnh 150 → 104, quá nữa thì thân thẻ cuộn"); phần Đọc thêm bullet rubric + bullet "Câu 13–15 từ ghi lý do" (cú pháp trích ≥ 3 từ liền hoặc số từ, dòng `>` trong khối `#### paragraph`, có ví dụ).
- Mục A "Kiểm trước khi giao" (~dòng 404): thêm tự chấm K1–K16 + mẫu dòng `>` dưới `## Ý chính`.
- Mục B/C mẫu: `> Câu hỏi trục` dưới `## Học` (B) và `## Đọc` (C); trong `#### paragraph read_p1` mẫu có dòng so sánh `[CẦN KIỂM]` và dòng lý do 13–15 từ; chú thích đoạn đổi 260/260.
- Chưa chắc: (1) "Kiểm trước khi giao" là mục Scientist; Discoverer chưa có mục tương ứng, mới chỉ có luật chung ở khối rubric (không thêm mục mới để khỏi ngoài phạm vi). (2) Mẫu dòng lý do 13–15 từ chỉ đúng khi SK-128 đọc đúng cú pháp pm mô tả; dev nên đối chiếu. (3) Ngưỡng `read_paragraph_chars` en 270 / vi 265 ghi theo ticket; `rules.json` do dev đổi.

- **tester 07/12:** ĐẠT. grep K1–K16 ở dòng 68, 73, 371, 406 (Chữ cho trẻ, Đọc, Kiểm trước khi giao); Câu hỏi trục ở dòng 74, 466 (Học, mẫu Discoverer), 888 (mẫu Đọc); core Discoverer 2–4, Scientist 3–5 (dòng 67, 356), các '3–4' '4–5' còn lại là mục khác (luật hình, option_count, arrange_card_count); K13 dòng 177, 'Lời thường trước' dòng 184; luật ghép câu đầu đoạn dòng 78; trần ký tự 260/260 kèm SK-129 ở dòng 349, 362 (290/270 chỉ còn trong câu 'thay mức cũ' và ngưỡng máy 270/265); cú pháp lý do câu 13–15 từ ở dòng 371 và mẫu dòng 898. `content-cli validate content`: 0 lỗi, 1396 cảnh báo. Chỉ TEMPLATE.md đổi trong content/ do ticket này.
