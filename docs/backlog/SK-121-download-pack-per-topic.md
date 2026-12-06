# SK-121 · Tách gói nội dung tải theo chủ đề

Trạng thái: todo (phần hosting/băng thông chờ Duy, `cho-duy.md` mục 1c) · Ngày: 2026-12-06 · Phụ trách: dev (build, Storage) + ios-dev (tải, cache) + designer (màn tải) → tester · Tester: tester
Nguồn: lệnh Duy 06/12; `technical-plan.md` (content pack, Storage); [SK-119](SK-119-audio-opus-trim-silence.md), [SK-120](SK-120-shrink-images-heic.md).

## Mục tiêu
Bản cài chỉ chứa phần tối thiểu (ví dụ chủ đề đầu mỗi nhóm), phụ huynh/trẻ tải thêm chủ đề khi cần, để bản cài nhỏ và không tốn bộ nhớ cho nhóm tuổi không dùng.

## Phạm vi (sơ bộ, pm chi tiết khi mở)
- dev: `build` xuất gói theo chủ đề (manifest chung + gói con có hash), upload staging; RPC/Edge cấp URL tải nếu cần.
- ios-dev: tải nền, tiếp tục khi đứt, kiểm sha, xoá chủ đề đã tải, hoạt động offline với chủ đề đã có.
- designer: trạng thái "chưa tải / đang tải / sẵn sàng" trên thẻ chủ đề theo style E.

## Ngoài phạm vi
Chọn nhà cung cấp hosting/CDN và mọi chi phí (Duy quyết); production.

## Tiêu chí nghiệm thu (sơ bộ)
- [ ] Bản cài không chứa chủ đề ngoài bộ tối thiểu; tải một chủ đề từ staging, chơi trọn offline sau khi tải.
- [ ] Tải đứt giữa chừng rồi tiếp tục; sha sai thì không mở gói.
- [ ] Không gửi dữ liệu trẻ ra ngoài khi tải (chỉ id chủ đề, phiên bản).

## Phụ thuộc
SK-119, SK-120 done; Duy chọn hosting (`cho-duy.md` mục 1c).

## Quyết định đã ghi

## Thảo luận

## Câu hỏi còn mở
- (→ Duy) Hosting và băng thông: xem `cho-duy.md` mục 1c.
