# SK-101 · Format bài Scientist: đoạn đọc dài, thí nghiệm tại nhà, câu hỏi mở

Trạng thái: todo · Ngày: 2026-12-01 · Phụ trách: pm (spec, dưới) → designer (canvas iPhone + iPad dọc/ngang) · dev (schema, `rules.json › scientist`, content-cli) · tester (vector, luật) · ios-dev (app) · content-editor (TEMPLATE Scientist, bài mẫu) · Tester: tester
Nguồn: Duy 01/12 ("xong hết topics và lessons ở cả 3 category"; Scientist cần "đoạn đọc dài hơn, thí nghiệm tại nhà, câu hỏi mở — team tự thiết kế"); `syllabus.md` mục 1, 5; `syllabus-progression.md` (DOK, ngưỡng); `prd.md` (trẻ < 13: không nội dung người dùng tạo, dữ liệu tối thiểu); SK-112 (iPad); SK-080 (`arrange_board`); SK-085 (nhịp quiz).

## Mục tiêu
Bé 9–11 học một bài Scientist 10–12 phút: đọc hiểu một đoạn EN dài hơn, làm một thí nghiệm nhỏ ở nhà cùng người lớn, và trả lời một câu hỏi mở mà không phải gõ chữ gửi đi đâu.

## Spec PM (bản đầu; designer, dev được phản biện ở Thảo luận)
Cấu trúc bài: Khởi động (3) → **Đọc** (thay Học) → Từ vựng (4–6) → Chơi (giỏ / `arrange_board`, dùng lại) → **Thí nghiệm** (tuỳ bài, ≥ 1 bài mỗi chủ đề có, tối đa 1/2 số bài) → Quiz 6 câu + **1 câu mở** → Tổng kết (bản Discoverer) → Thưởng.

1. **Đọc (`read_passage`)**: 150–250 từ EN chia 3–5 đoạn, mỗi đoạn một ý chính, có ảnh hoặc sơ đồ; phụ đề VI theo đoạn (ẩn/hiện); clip EN + VI theo đoạn; câu "dừng lại nghĩ" giữa đoạn (chọn nhanh, không chấm). Từ vựng in đậm chạm để xem nghĩa. `fact` "Did you know?" như Explorer/Discoverer.
2. **Thí nghiệm (`home_experiment`)**: mục tiêu, dự đoán (bé chọn trước 1 trong 2–3 khả năng), đồ dùng (chỉ đồ nhà bếp/học tập phổ biến; không lửa, không dao, không điện lưới, không hoá chất; ô "Cùng người lớn" bắt buộc), 3–6 bước có ảnh, quan sát (bé chọn điều thấy được), giải thích. Có nút "Làm sau" (bỏ qua không mất sao). Không chụp ảnh, không ghi âm, không nhập chữ.
3. **Câu hỏi mở (`open_response`)**: câu "vì sao / điều gì sẽ xảy ra nếu…"; bé nghĩ (có thể nói to với người lớn), rồi chạm "Xem câu trả lời mẫu"; app hiện câu mẫu + 2–3 ý chấm; bé tự đánh dấu ý mình đã nghĩ tới. **Không ô nhập chữ, không lưu, không gửi**: chỉ lưu số ý tự đánh dấu trên máy để Tổng kết. Không tính vào sao (sao chỉ từ 6 câu quiz), cho +XP nỗ lực cố định.
4. DOK: Quiz Scientist theo `syllabus-progression.md` (tỉ lệ DOK 2–3 cao hơn Discoverer); câu mở tính DOK 3.
5. **iPad từ đầu**: mọi màn mới có artboard iPad dọc + ngang theo nguyên tắc SK-112 (Đọc: đoạn chữ cột 640 max + ảnh cột bên khi ngang).
6. Giọng đọc: chế độ EN / VI / cả hai như hiện tại.

## Phạm vi theo người
- designer: canvas iPhone + iPad dọc/ngang cho Đọc, Thí nghiệm (mở đầu, bước, quan sát), Câu hỏi mở; spec chuyển động + Giảm chuyển động.
- dev: schema block `read_passage`, `home_experiment`, `open_response`; `rules.json › scientist` (số từ, số đoạn, luật an toàn đồ dùng bằng danh sách cấm, `open_response` 1/bài); `validate`, `build`, `tts` theo đoạn; vector chấm (câu mở không vào sao).
- tester: vector; ca `validate` bật/tắt từng mã mới.
- ios-dev: model Codable, ba bước mới trong LessonPlayer, iPhone + iPad, VoiceOver, UI test trên fixture.
- content-editor: `content/TEMPLATE.md` phần Scientist; bài mẫu Scientist #1 bài 1 (SK-102) để kiểm toàn đường.

## Ngoài phạm vi
Ô nhập chữ, ghi âm, chụp ảnh; chấm câu mở bằng máy; Android.

## Tiêu chí nghiệm thu
- [ ] Canvas: 3 màn × (iPhone, iPad dọc, iPad ngang), style E, `canvas.json` hợp lệ.
- [ ] Schema + `rules.json › scientist`; `validate` có mã mới, tester bật/tắt đúng từng mã; `npm test` xanh (số thật).
- [ ] Vector: câu mở không đổi sao; XP nỗ lực cố định; Swift engine chạy cùng vector xanh.
- [ ] Bài mẫu Scientist đi trọn markdown → gói → app trên iPhone 16 và iPad (một lượt mỗi máy), tới Thưởng.
- [ ] Không có trường nào lưu chữ/ảnh/âm do bé tạo (tester rà schema + `AttemptStore`).

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Sau SK-100 (danh mục); song song luồng nội dung Discoverer. Layout theo SK-112.
- Quyết định PM: câu mở không nhập chữ (luật trẻ < 13, không nội dung người dùng tạo); thí nghiệm có "Làm sau".

## Thảo luận
