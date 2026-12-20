# SK-189 · Việc còn lại sau cảnh động SK-188

Trạng thái: todo · Ngày: 2026-12-21 · Phụ trách: ios-dev, dev, designer · Tester: tester
Nguồn: [SK-188](SK-188-motion-scene-pilot.md), mục "Tester vòng 2 (21/12)", "Tester vòng 3 (21/12)", "Nghiệm thu".

## Mục tiêu
Đóng các việc không chặn mà tester ghi khi nghiệm thu SK-188, để cảnh động vững trước khi làm thêm cảnh.

## Phạm vi
1. (dev, designer) Ghi quy ước "lớp đầu là ảnh phủ cả khung; `wave_ring` chỉ vẽ trên phần giấy theo alpha ảnh đó" vào hợp đồng `motion_scene` và Spec hình; `validate` cảnh báo khi cảnh có `wave_ring` mà lớp đầu không phủ khung.
2. (designer, ios-dev, content-editor) Nhãn "From above / We see" của cảnh trăng bị cuộn khỏi khung khi tờ giải thích đoán sai dài trên màn 844 pt. Chọn: rút `explanation_wrong`, ghim phần cảnh, hoặc chấp nhận; ghi lý do.
3. (ios-dev) UI test đoán sai khi bật Giảm chuyển động (trang nhảy tới tờ giải thích, không hoạt ảnh).
4. (ios-dev) UI test vuốt đổi trang ở trang Học thường liền sau trang cảnh (vuốt trang không hỏng ngoài trang cảnh).
5. (ios-dev) Ghi vào hướng dẫn chạy test: scheme `SKKit-Package` lỗi nội bộ Xcode (exit 134); unit `MotionSceneSessionTests` chạy bằng `-only-testing:LessonPlayerTests/...` qua scheme app.
6. (dev) `test:audio` 17/20 trên máy tester, 20/20 trên máy dev (`audio-opus.test.ts`, MD5 PCM mẫu vi): ghi phiên bản `opusenc`/`ffmpeg` vào log test, ghim bản hoặc cập nhật mẫu. Có từ trước SK-188.
7. (tester) Kiểm tay VoiceOver vuốt tăng/giảm trên khung cảnh và thanh kéo; iPad khi `cho-duy.md` mục 17 có trả lời.

## Ngoài phạm vi
Cảnh mới, Explorer/Scientist, Android, playtest với trẻ (Duy sắp xếp, `cho-duy.md` mục 5), build `--split` (làm ở lần build phát hành).

## Tiêu chí nghiệm thu
- [ ] Hợp đồng và Spec hình có quy ước mặt nạ; `validate` trên fixture có `wave_ring` mà lớp đầu không phủ khung → cảnh báo có mã riêng.
- [ ] Quyết định về nhãn trăng ghi trong ticket; nếu sửa, ảnh mốc cuối đoán sai trên iPhone 16 thấy cả nhãn lẫn chữ giải thích.
- [ ] Hai UI test mới (mục 3, 4) xanh trên iPhone 16, tắt tiếng.
- [ ] Hướng dẫn chạy test có hai ghi chú mục 5.
- [ ] `test:audio` cho cùng kết quả trên hai máy, hoặc ghi rõ phiên bản và lý do lệch.
- [ ] Kết quả kiểm tay VoiceOver ghi trong ticket.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Phụ thuộc: SK-188 (commit cùng ngày).

## Thảo luận
