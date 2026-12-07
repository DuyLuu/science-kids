# SK-127 · `syllabus-progression.md` mục 7, 8 theo rubric K1–K16 (SK-125 bước 0)

Trạng thái: done `fcefa58` (tester 07/12) · Ngày: 2026-12-07 · Phụ trách: pm · Tester: tester (review diff, commit)
Nguồn: `docs/learning-philosophy.md` mục 6.5; `docs/cho-duy.md` mục 13 (13e); ticket gốc SK-125.

## Mục tiêu
Tài liệu tiến trình độ khó nói cùng một luật với rubric, để người soạn và dev không đọc hai con số khác nhau.

## Phạm vi
- Mục 7 "Trong phần Học": thêm "mỗi ý trừu tượng có một so sánh đời thường đúng khoa học (K4); ý trước, tên sau (K3)"; trỏ tới rubric.
- Mục 8 bảng:
  - thêm dòng "Thuật ngữ mới mỗi bài, tối đa (K14)" 2 · 3 · 4;
  - dòng "Số từ mỗi câu" ô Scientist "≤ 12–15" → "soạn ≤ 12, trần 15";
  - dòng "Từ mới mỗi bài": Discoverer 3–4 → 2–4, Scientist 4–5 → 3–5 (13e, team quyết theo khuyến nghị 07/12, Duy đổi được).
- Dòng "Sửa" ở đầu file ghi ngày 07/12/2026.

## Ngoài phạm vi
- Các mục khác của progression; `syllabus.md`; `content/`.

## Tiêu chí nghiệm thu
- [x] `grep -n "K14" syllabus-progression.md` có ở mục 8, dòng "Thuật ngữ mới mỗi bài" 2 · 3 · 4.
- [x] Mục 8 "Từ mới mỗi bài" ô Discoverer "2–4", ô Scientist "3–5"; ô Scientist "Số từ mỗi câu" "soạn ≤ 12, trần 15".
- [x] Mục 7 có K3, K4.
- [x] Đầu file có dòng sửa 07/12/2026 nhắc SK-125/SK-127.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Không phụ thuộc.

## Thảo luận
- (pm 07/12) Đã sửa `syllabus-progression.md`: khối ghi chú đầu file (dòng "07/12/2026 (SK-125/SK-127)" + "Cập nhật"); mục 7 "Trong phần Học" thêm một gạch K3, K4 trỏ rubric; mục 8 bảng: "Số từ mỗi câu" Scientist "soạn ≤ 12, trần 15", "Từ mới mỗi bài" Discoverer 2–4, Scientist 3–5, dòng mới "Thuật ngữ mới mỗi bài, tối đa (K14)" 2 · 3 · 4; thêm một đoạn dưới bảng phân biệt "từ mới" (core) và "thuật ngữ mới" (K14). → tester: kiểm bằng grep theo tiêu chí, commit cùng ticket.

- **tester 07/12:** ĐẠT. K14 ở mục 8 dòng 'Thuật ngữ mới mỗi bài' 2 · 3 · 4; Từ mới Discoverer 2–4, Scientist 3–5; Số từ mỗi câu Scientist 'soạn ≤ 12, trần 15'; mục 7 có K3, K4; đầu file có dòng 07/12/2026 (SK-125/SK-127). Diff chỉ đổi syllabus-progression.md.
