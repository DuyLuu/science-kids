# SK-209 · Web: chuẩn bị đưa lên mạng

Trạng thái: todo (phần dev) · chờ Duy (phần đưa lên) · Ngày: 2026-12-22 · Phụ trách: dev → Duy · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 11; [cho-duy.md](../cho-duy.md) mục 23, 1c, 21c; `technical-plan.md` B19, B20; Duy giao 22/12

## Mục tiêu
Khi Duy chọn hosting và mức công khai, đưa bản web lên chỉ còn vài lệnh đã thử khô.

## Phạm vi
**Được sửa:** `apps/web/scripts/release/**`, `apps/web/README.md`, `apps/web/public/` (chỉ `robots.txt`, file header của hosting).

### Dev làm ngay, không gọi dịch vụ ngoài
- `npm run release:check`: build sạch, chạy `check:css`, `export-strings --check`, `typecheck`, `npm test`, kiểm `out/` không chứa trang `/dev`, khoá bí mật hay đường dẫn máy.
- `npm run release:content -- --dry-run`: danh sách file sẽ đẩy (JSON, `.webp`, `.ogg`, `.caf`), tổng dung lượng, phần đã có từ gói iOS theo sha, header `Content-Type` và `Cache-Control` (file theo sha giữ một năm, `index.json` ngắn), CORS chỉ cho tên miền của web.
- Header bảo mật: CSP chỉ cho app và server nội dung, `Referrer-Policy: no-referrer`, chặn nhúng khung. `robots.txt` và thẻ `noindex` tới khi Duy cho mở.
- Hướng dẫn từng bước trong README cho phương án Duy chọn: tạo dự án, biến môi trường, đẩy nội dung, đẩy app, quay lại bản trước.

### Chờ Duy (`cho-duy.md` mục 23)
Tạo tài khoản, bucket, tên miền; đẩy thật lần đầu; bật công khai; chính sách quyền riêng tư.

## Ngoài phạm vi
Upload thật, tạo tài khoản, mua tên miền, CI tự đẩy, đăng nhập, trang giới thiệu.

## Tiêu chí nghiệm thu
- [ ] `release:check` xanh trên bản sạch; chèn thử một trang `/dev` vào `out/` thì đỏ.
- [ ] `--dry-run` in đủ số file và dung lượng, không mở kết nối ra ngoài (chạy khi tắt mạng vẫn xong).
- [ ] Phục vụ `out/` ở máy với đúng header CSP: trọn một bài chạy không vi phạm CSP.
- [ ] README đủ để người chưa đọc code làm theo; mỗi bước tốn tiền hoặc cần tài khoản ghi rõ "Duy làm".
- [ ] Không có secret nào trong git; biến cần khai nằm ở `.env.example` không giá trị.
- [ ] (sau khi Duy trả lời) Bản trên mạng mở được trên iPhone, iPad, laptop; chạy lại mục 7 của SK-208 với tên miền thật.

## Phụ thuộc
Phần dev: SK-208. Phần đưa lên: `cho-duy.md` 23a, 23b, 23c, 23d.

## Quyết định đã ghi
- (22/12, pm) Nội dung không đặt cùng chỗ với app: khoảng 55.000 file, vượt giới hạn số file của hosting tĩnh thông thường (dev kiểm lại con số của gói Duy chọn).

## Câu hỏi còn mở
Toàn bộ mục 23 trong `cho-duy.md`.

## Thảo luận
