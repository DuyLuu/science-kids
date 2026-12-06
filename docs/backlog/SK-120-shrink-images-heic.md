# SK-120 · Thu nhỏ ảnh trong gói (HEIC hoặc JPEG nén lại)

Trạng thái: todo · Ngày: 2026-12-06 · Phụ trách: dev (content-cli) + ios-dev (giải mã) → tester · Tester: tester
Nguồn: lệnh Duy 06/12 (thứ tự audio → ảnh → tách gói); [SK-119](SK-119-audio-opus-trim-silence.md).

## Mục tiêu
Phụ huynh tải bản cài nhẹ hơn nữa sau SK-119 bằng cách giảm dung lượng ảnh mà trẻ không thấy khác ở cỡ màn iPhone/iPad.

## Phạm vi
- dev: đo dung lượng ảnh trong gói sau SK-119 (5.659 ảnh ở gói `0c8f9aab8c8f`); thử 2–3 phương án trên mẫu (HEIC, JPEG chất lượng thấp hơn + giảm cạnh dài theo khung lớn nhất app dùng, WebP nếu iOS/Android cùng đọc) và ghi bảng dung lượng/chất lượng; nguồn trong `content/images` giữ nguyên, bản trong gói là sản phẩm dẫn xuất cache theo hash; `check-pack.sh` theo định dạng mới.
- designer: xem mẫu so sánh ở cỡ thẻ và cỡ iPad, chọn ngưỡng.
- ios-dev: giải mã định dạng chọn, kiểm hiệu năng cuộn danh sách.

## Ngoài phạm vi
Tách gói tải theo chủ đề (SK-121); đổi ảnh/khung; Android.

## Tiêu chí nghiệm thu
- [ ] Bảng so sánh phương án trên ≥ 30 ảnh (ảnh thật + hình giấy cắt), có dung lượng và ảnh chụp cạnh nhau; pm chốt phương án (thiết kế, agent tự quyết).
- [ ] Ảnh trong gói giảm ≥ 40% so với sau SK-119; `check-pack` exit 0; số ảnh không đổi; metadata credit/giấy phép còn.
- [ ] iPhone 16 một lượt tắt tiếng: chơi trọn 1 bài mỗi nhóm, quét nhãn SK116 không đỏ; 0 fail.

## Phụ thuộc
SK-119 done.

## Quyết định đã ghi

## Thảo luận

## Câu hỏi còn mở
