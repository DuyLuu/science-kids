# SK-100 · Danh mục Scientist 9 chủ đề / 65 bài

Trạng thái: todo · Ngày: 2026-12-01 · Phụ trách: content-editor (tên bài EN/VI, `_topic.md` khung), dev (danh mục trong content-cli/schema, test đếm), ios-dev (test đếm, chặng bản đồ Scientist), designer (icon chủ đề), pm (`syllabus.md` mục 5) · Tester: tester
Nguồn: Duy 01/12 (đích "xong hết topics và lessons ở cả 3 category"); `syllabus.md` mục 5 (9 chủ đề, 65 bài, "đề xuất, chờ Duy chốt"); `docs/syllabus-review-2026-11-18.md` mục 4.3 (danh sách bài); SK-062 (mẫu đổi danh mục Discoverer); SK-064 (chặng bản đồ: Scientist 4).

## Mục tiêu
Danh mục Scientist trong repo khớp `syllabus.md` mục 5, mỗi bài có tên EN/VI và thứ tự, để soạn từng chủ đề (SK-102–SK-110) và app hiện đủ 65 bài (bài chưa soạn báo "chưa có nội dung").

## Phạm vi
- Đối chiếu danh sách bài 4.3 với 9 chủ đề mục 5 (bản 18/11 bản 2); lệch Oak thì ghi rõ (luật "theo đúng Oak, lệch thì ghi"); tiêu chí G1–G5 (không bài an toàn/nghề/dụng cụ, ví dụ chung thế giới).
- Thư mục `content/scientist/<slug>/_topic.md` khung (tên, mạch, `level`, danh sách bài, `## Lộ trình` nháp).
- Danh mục trong content-cli/schema; icon 9 chủ đề; chặng bản đồ Scientist.

## Tiêu chí nghiệm thu
- [ ] 9 `_topic.md`, tổng 65 bài; `validate` 0 lỗi; test đếm (content-cli, schema, app) khớp 65.
- [ ] App iPhone 16: tab Scientist hiện 9 chủ đề, 65 tên bài, chạm báo chưa có nội dung.
- [ ] `syllabus.md` mục 5 đổi "đề xuất, chờ Duy chốt" thành "làm theo lệnh Duy 01/12, Duy đổi được" (pm).
- [ ] Mọi chỗ lệch Oak ghi trong `_topic.md`.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Quyết định PM 01/12: lấy danh mục mục 5 làm phạm vi (Duy giao làm hết; `cho-duy.md` mục 10 để Duy đổi).

## Thảo luận
