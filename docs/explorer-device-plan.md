# Kế hoạch: Explorer trọn vẹn → bản Release trên iPhone Duy

Ngày: 2026-11-29 (chiều tối) · PM điều phối · Nguồn: Duy 29/11 qua phiên chính "làm trọn toàn bộ phần Explorer, rồi build Release cài lên iPhone thật của Duy để review một lần. Discoverer tạm dừng ở chỗ đang dở."

Luật cứng: không commit/push/branch, không production/DB; simulator chỉ iPhone 16, một agent một lúc; trong lúc ios-dev build/test không ai chạy `content-cli build`/`tts`; mỗi vùng một agent; chạy thật mới báo xong. Ảnh Explorer: Duy cho phép tìm và lấy ảnh mới qua pipeline `content-cli images search` → chọn → `images fetch` (Commons/Openverse, chỉ CC0/PD/PDM/CC BY); không AI; **không** làm bản đồ Việt Nam có Hoàng Sa, Trường Sa.

## Trạng thái lúc bắt đầu (gói `01df1e358c92`)

- Explorer 64/64 bài có Chơi: giỏ 57, `arrange_board` 7 (`cycle` 4, `row` 3) → Explorer `play_legacy_tray` = 0.
- SK-080 dev (schema, content-cli, vector 37 + 7 ca chấm) và app (model, engine 37/37 qua swiftc, `ArrangeStep` bốn layout, 0.3.0) xong code; **app chưa chạy simulator** từ sáng.
- `## Lộ trình`: chỉ Explorer #1 (và *Sông hồ*). SK-082 `[?]`: Explorer #1 xong, Explorer #2–#10 còn 360 ô.
- `validate` 0 lỗi / 297 cảnh báo; `check-pack` OK; npm test 582/582; vector 221/221.

## Bảng việc

| # | Việc | Người | Phụ thuộc | Tiêu chí xong |
| --- | --- | --- | --- | --- |
| E1a | SK-081 `## Lộ trình` cho Explorer #2–#10 (theo bài thật, dạng có sẵn: giỏ, `row`, `cycle`; `axis`/`stack` ghi đích sau); sửa `topic_route_*` thật trong bài: Khởi động cùng dạng, dãy Quiz lặp liền nhau, bài cuối `capstone`. Explorer #1 bài 4 đổi Chơi sang `cycle` vòng đời ếch theo lộ trình | content-editor 1 | — | 10/10 chủ đề Explorer có `## Lộ trình`; `topic_route_missing` Explorer 0; `topic_curve_drop`, `topic_last_not_capstone`, `warmup_same_format` Explorer 0 hoặc có lý do ghi ở `_topic.md` |
| E1b | SK-082 giải `[?]` Explorer #2–#10 (chỉ `docs/audit/`); liệt kê câu cần thêm/đổi (ý chưa hỏi, dãy lặp, từ core) theo bài | content-editor 2 | — | 0 ô `[?]` ở 9 chủ đề; danh sách sửa theo bài:câu |
| E1c | Ảnh Explorer: 5 ảnh Chơi thiếu (`chuoi-thuc-an-la-gi` g1, `cay-can-gi-de-lon` i3, `cay-co-hoa-re-than-la-hoa` g1, `la-cay-nhieu-hinh-nhieu-co` g1 + i0), ảnh mới thật sự của Explorer (`cay-quanh-em` 4: cây non nhợt trong tối, nụ sen, lá sen tròn, lá ngô; sâu bướm cải `chuoi-thuc-an/02`; giỏ tạm lô 2 `co-the-cua-em/02` `tray_bend`, `thoi-tiet-va-cac-mua/02` giỏ Spring), ảnh `image_small` Explorer nếu kịp (`--larger`) | designer | — | `images check`: ảnh Chơi Explorer thiếu 0; mọi ảnh mới giấy phép CC0/PD/PDM/CC BY có credit |
| E1d | App: chép 2 câu `lesson.arrange.*`; spec designer `ArrangeFit` (vừa 719, 5 ô hai hàng, `cycle` 5 ô) + bàn tay `.fitted`; SK-054 nhãn VoiceOver phần Explorer; chưa chạy simulator | ios-dev | — | `build-for-testing` sạch |
| E1e | Rà diff app SK-080 (phần Explorer) + kiểm mắt 64 bài Explorer (feedback lộ giỏ, giỏ đầu, câu, ảnh, bảng `arrange_board`) | tester | — | danh sách lỗi chặn/không chặn có bài:dòng |
| E2 | Áp danh sách E1b (thêm câu cho ý chưa hỏi, đa dạng dạng câu) + lỗi nội dung E1e + `[CẦN KIỂM]` Explorer kiểm được; còn lại vào checklist | content-editor | E1a, E1b, E1e | không còn lỗi chặn của tester; `[CẦN KIỂM]` Explorer chia "đã xử lý / cần chuyên gia" |
| E3 | `ids`, `validate --min-app-version 0.3.0` 0 lỗi, `images check`, `tts` + `ui-voice build`, `build`, `check-pack`, `npm test`, vector; danh sách clip VI Explorer bị cờ | dev | E1c, E2 | số thật; `content_version` mới |
| E4 | Sửa lỗi app E1e; **một lượt** unit + UI trên iPhone 16 với gói E3; đỏ thì sửa, chạy lại riêng test đỏ | ios-dev | E1d, E3 | unit + UI xanh (hoặc ghi đỏ còn lại) |
| E5 | Release: tăng build number, `MARKETING_VERSION` 0.3.0 (gói đòi `min_app_version` 0.3.0); cài "iPhone Luu" (iPhone 13 Pro Max, `BDC8A870-4C2F-5BF5-8F29-A4F9FC8199B1`) bằng `xcodebuild` + `xcrun devicectl device install app`. Ký lỗi → dừng, ghi nguyên văn, cách Duy tự build trong Xcode; không đổi team/bundle id/bảo mật | ios-dev | E4 | app mở được trên máy, gói `content_version` E3 |
| E4b | **Icon câu Đúng/Sai Explorer** (Duy 30/11): thay hình bạn gật/lắc đầu (`ArtExplorerNod`, `ArtExplorerShake`) bằng **ngón cái lên (Đúng) / ngón cái xuống (Sai)**, giấy cắt style E, phân biệt bằng hình và màu; câu UI đọc to "Đúng thì chạm bạn gật đầu…" viết lại theo ngón cái + clip EN/VI; ghi chú `>` trong bài và TEMPLATE khi tiện | designer → ios-dev; content-editor → dev | E4 | canvas + asset cùng cỡ asset cũ; VoiceOver Đúng/Sai giữ; gợi ý SK-084 khớp; `ui-voice build`, test chuỗi xanh; chạy lại test liên quan trên iPhone 16; có trong bản cài máy |
| E6 | `docs/explorer-device-review.md`: checklist 10 chủ đề (giỏ một giỏ mở, `arrange` row/cycle, gợi ý tự động, Giảm chuyển động, VoiceOver), clip VI cần nghe, ảnh còn thiếu, `[CẦN KIỂM]` còn lại | pm | E3–E5 | file có đủ mục |

## PM chốt sau E1 (29/11 tối; Duy xem lại khi review máy)

1. `cay-quanh-em/02` `tray_pale`: hướng (b) ảnh khoai tây mọc mầm nhợt trong hầm (CC0) — đúng khoa học (mọc trong tối thì nhợt); đổi nhãn/alt thẻ cho khớp.
2. "Green beans" → **"Mung beans"** ở mọi chỗ Explorer (đúng tên hạt đậu xanh); sinh lại clip EN.
3. `chuoi-thuc-an/02` q6 → "This arrow starts at the food." (EN khớp VI).
4. `cay-quanh-em/01` thẻ `arrange_sprouts` không dùng ảnh giá đỗ mọc trong tối (`explore_dark`, là đáp án "No light" ở bài 2): đổi sang ảnh nảy mầm có ánh sáng.
5. Ảnh giỏ cùng vật với thẻ (6 chỗ) và ảnh giỏ hình vẽ giữa thẻ ảnh chụp (3 bài): luật TEMPLATE áp cho cả ảnh giỏ; sửa chỗ có ảnh thay sẵn, chỗ không có thì ghi vào checklist.
6. Bậc Explorer đọc theo "từng giỏ một" (như #1 bài 1) và `row` không mốc: chấp nhận cách ghi bậc của content-editor, lý do ở dòng `>`. Cặp `cycle` liền nhau *Thời tiết và các mùa* 5–6: chấp nhận `topic_play_repeat` như giỏ (Duy đã chấp nhận R2 (1)).
7. *Bầu trời* bài 6 capstone: thử ráp 3 giỏ bằng ảnh thật có sẵn; không vẽ (không AI). Không đủ thì giữ như hiện tại, ghi vào checklist. *Lớn lên* bài 6 thẻ từ chủ đề khác, *Thời tiết* bài 6 chỉ 3 thẻ: chấp nhận cho bản review.
8. 4/7 bảng ráp lặp đúng câu `order_sequence` cùng bài (`bau-troi/03`, `cay-quanh-em/01`, `lon-len/05`, `thoi-tiet-va-cac-mua/05`): đổi câu OS đó sang SC/TF cùng vai.
9. Tiêu chí SK-080 dòng Explorer `xp_game_complete` sửa: Explorer không XP (SK-040).
10. `[CẦN KIỂM]` (881 dòng Explorer): content-editor xử lý dòng tự kiểm được bằng nguồn đã có trong bài; còn lại gom theo loại vào checklist, không xoá cờ khi chưa có người kiểm.

## Discoverer tạm dừng (trạng thái 29/11 tối)

- SK-079: 25/25 bài (a) pilot có giỏ; *Sông hồ* 2, 4 giỏ, 1, 3, 5, 6 `arrange_board` (trong gói `01df1e358c92`), bài 7 chờ `table` (đợt 2); bài (b) pilot còn lại chưa đổi; #7–#10 (a) chưa đổi. Câu gợi ý bị cắt: app sửa theo hướng (3), chưa chạy máy.
- SK-080 Discoverer: `check_all` có code, chưa chạy máy; ảnh `arrange_wet_sand` chờ Duy; `arrange_vapour` khó đọc (đề xuất vẽ giấy cắt, cần Duy).
- SK-081: *Sông hồ* có `## Lộ trình`; 10 chủ đề Discoverer còn lại chưa có. SK-082: Discoverer pilot #1–#6 + *Sông hồ* đã giải; #7–#9 còn 120 ô.
- Phần dùng chung vẫn làm: engine, `ArrangeStep`, `rules.json`, content-cli, gói build cả hai nhóm (Discoverer giữ như hiện tại).

## Tiến độ

Ghi ở `docs/progress-2026-11-29.md` mục "Explorer → máy thật".
