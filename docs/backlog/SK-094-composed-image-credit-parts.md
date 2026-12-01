# SK-094 · Màn Nguồn hình ghi công tác giả của ảnh ghép CC BY

Trạng thái: todo · Ngày: 2026-12-01 · Phụ trách: tester (kiểm) → ios-dev/dev (sửa nếu thiếu) · Tester: tester
Nguồn: `docs/tasks.md` mục 4 (SK-068 tester vòng 2 góp ý 1): ảnh `composed` ghi `author: "Science Kids"`, tác giả thật nằm trong `credit.parts`; CC BY đòi ghi công tác giả.

## Tiêu chí nghiệm thu
- [ ] Tester liệt kê mọi ảnh `composed` trong gói có `parts` CC BY (số thật từ manifest).
- [ ] Màn Nguồn hình hiện tên từng tác giả + giấy phép của mọi `parts` (ảnh chụp 2 ví dụ).
- [ ] Nếu thiếu: sửa (gói hoặc app), test đọc manifest kiểm mọi `parts` CC BY có tác giả không rỗng.

## Thảo luận
