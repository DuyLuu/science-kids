# SK-197 · Cảnh động: nền dưới nhãn đủ đậm, "Trời ngày" không chạm Mặt Trời, lời giải thích Mặt Trăng gọn lại

Trạng thái: todo · Ngày: 2026-12-23 · Phụ trách: designer (hình và toạ độ trong 3 bài), content-editor (một lời giải thích) → dev (giọng đọc, dựng gói) · Tester: tester
Nguồn: designer làm [SK-196](SK-196-ios-scene-label-size.md) (23/12)

## Mục tiêu
Bé đọc rõ mọi nhãn trong cảnh, kể cả ở màn nhỏ hoặc ngoài trời sáng.

## Hiện trạng
- "East / Phía đông", "West / Phía tây" (bóng cây theo giờ) và "At the house / Ở ngôi nhà vàng" (ngày và đêm) nằm trên cỏ xanh: chữ `giay` chỉ 3,5:1, cần 4,5:1 vì chữ nhỏ.
- "Day sky / Trời ngày" (nhật thực): khe với Mặt Trời hẹp ở 13 u; ở 17 u (web điện thoại nằm ngang) chữ chạm vành Mặt Trời.
- Cảnh Mặt Trăng, lời giải thích khi đoán sai (`04-mat-trang-trang-tron-trang-khuyet.md`, `predict.explanation_wrong`): dài nhất trong 9 cảnh, EN 4 dòng và VI 4 dòng trên iPhone 16, nên thanh kéo bị che một nửa (thấy 26,7 trên 44 pt; tester SK-196).

## Phạm vi / Ngoài phạm vi
- Trong: màu hoặc hình của mảng cỏ dưới chữ; toạ độ nhãn hoặc Mặt Trời trong ô "Trời ngày". Nếu dời Mặt Trời thì dời cùng mọi lớp đi với nó (đĩa che, nhật hoa).
- Trong: rút `predict.explanation_wrong` của cảnh Mặt Trăng cho mỗi thứ tiếng còn tối đa 3 dòng (cột chữ 266 pt); vẫn gạt cả hai ý sai (bóng Trái Đất, mây) và nhắc lại ý đúng; sinh lại giọng đọc cho lời đó.
- Ngoài: hợp đồng `motion_scene`, lời đọc khác, cỡ chữ (đã chốt ở SK-196).

## Tiêu chí nghiệm thu
- [ ] Ba nhãn trên cỏ đạt ≥ 4,5:1 ở mọi mốc, kể cả khi trời tối dần.
- [ ] "Trời ngày" cách vành Mặt Trời ở 13 u và không đè ở 17 u, mọi mốc và giữa các mốc.
- [ ] Bóng cây vẫn thấy rõ trên cỏ; ba cảnh vẫn đúng khoa học (xem lại từng mốc và giữa mốc).
- [ ] iPhone 16, song ngữ, đoán sai: thanh kéo và ba nút hiện đủ ở trang giải thích của cả 9 cảnh, không phải cuộn (thêm vào UI test gói thật).
- [ ] Gói mới: `validate` và check-pack 0 lỗi; `e2e/195` đạt; web và iOS cùng một gói.

## Phụ thuộc
SK-196. Không dựng gói khi ios-dev đang build hoặc test.

## Quyết định đã ghi

## Thảo luận
