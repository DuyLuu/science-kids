# SK-180 · Discoverer: 4 giỏ Chơi chưa có ảnh (3 bài), cộng nợ nhỏ máy kiểm ảnh sau SK-178/179

Trạng thái: todo · Ngày: 2026-12-15 · Phụ trách: designer (ảnh giỏ, crop, file chọn ảnh), dev (luật `image_key_orphan`, test, build gói), content-editor (ghi chú `.md`) · Tester: tester
Nguồn: [SK-178](SK-178-images-check-manifest-keys-alt.md) "Chỗ kho bị báo" và Tester vòng 1 góp ý `aspect.test.ts`; [SK-179](SK-179-explorer-swamp-alt-and-image-fixes.md) dev "Cảnh báo mới (1)" và tester "Góp ý nhỏ"; `images check content/images --strict` sau `dcd07d7` (missing cảnh báo 5, orphan 11, lệch khung 1).

## Mục tiêu
Bé Discoverer (nhóm pilot) thấy ảnh trên mọi giỏ của màn Chơi như các giỏ khác cùng màn, và người soạn tin được cảnh báo `image_key_orphan` (hết báo khoá đang làm gốc cho `same_as`).

## Hiện trạng (pm đối chiếu 15/12)
- **4 giỏ đang dùng có `alt` nhưng chưa từng có ảnh** (manifest thiếu khoá; build cho `image = nil`, `SortBasket.swift:87` vẽ ô không ảnh trong khi giỏ bên cạnh có ảnh; trái chính sách "mọi lựa chọn có hình"):
  - `content/discoverer/da-va-dat/05-da-nao-tham-nuoc.md:286` `tray_permeable`, `:295` `tray_impermeable`: brief **[hình vẽ]** bộ "Bàn tay thử đá" (mặt cắt sa thạch có khe, đá cẩm thạch khít có giọt nước trên). Các thẻ cùng bài là hình tự vẽ `content/images/own/...`.
  - `content/discoverer/khung-long/02-khung-long-la-gi.md:299` `tray_small`: brief **[tranh phục dựng]** khủng long nhỏ ăn cỏ (Hypsilophodon), CC0/PD/CC BY, loại CC BY-SA, khác hai tranh thẻ.
  - `content/discoverer/be-mat-trai-dat/02-cac-chau-luc-va-dai-duong.md:283` `tray_countries`: brief **[ảnh]** hàng cột cờ nhiều quốc gia, không cờ Việt Nam/Nhật Bản, chỉ cờ thành viên Liên Hợp Quốc, không chữ/logo; `[CẦN KIỂM]` người chọn kiểm từng lá cờ, pm duyệt.
- `be-mat-trai-dat/02` `learn.explore.explore_vietnam` (bản đồ Việt Nam): **không đụng**, luật cứng nguồn nhà nước có Hoàng Sa, Trường Sa, chờ Duy (`cho-duy.md` mục 4).
- **11 `image_key_orphan`, pm đã grep:** 8 khoá là gốc của `same_as` từ bài khác hoặc cùng bài (`q4.q4_ear` ×3 chỗ trỏ, `q3.q3_tongue`, `w1.w1_egret`, `w2.w2_croc`, `q5.q5_bat`, `q3.q3_buds` ×3, `q3.q3_yellow`, `q2.q2_cloud` từ `song-ho…/song-bat-dau-tu-dau`); 2 khoá `mua-mua-bao` (`learn.explore.explore_forecast`, `q4.q4_storm`) là gốc cho bài lưu kho `an-toan-khi-co-bao-lu` qua `same_as` dạng ngắn (`"same_as": "q4_storm"` + `lesson`), có ghi chú ở `note` đầu file. Chỉ **1 khoá mồ côi thật**: `content/images/explorer/sinh-vat-song-o-dau/noi-song-cua-cay.json:224` `q3.q3_mangrove` (q3 nay chỉ còn `q3_sun`, `q3_bottle`; không manifest nào trỏ tới; ghi chú `05-noi-song-cua-cay.md:591` còn nhắc "q3_mangrove").
- `vocab.wildebeest` (`noi-song-tren-trai-dat/06`): `same_as explore_herd` crop 1:1 vào khung thẻ từ 2:1; app aspectFill nên hiện được (tester SK-179), còn 1 cảnh báo lệch khung. Thẻ `zebra`, `savanna` cùng bài đã có crop 2:1.
- `tools/content-cli/test/aspect.test.ts` hai assert (≈ dòng 310, 326) chỉ kiểm exit 1, không kiểm lý do.
- `content/explorer/noi-song-tren-trai-dat/04-rung-ngap-man-va-dam-lay.md:643–644` hai hàng bảng số chỗ mất thụt đầu dòng (có thể rơi khỏi bảng khi render); hàng `explore_mangrove` ghi "3 trong bài này (w2 trỏ bài 4 …)" khó hiểu.

## Phạm vi
1. **Ảnh 4 giỏ (designer).** Làm đúng brief từng giỏ, ghi mục vào file chọn ảnh của bài (`content/images/discoverer/da-va-dat/da-nao-tham-nuoc.json`, `khung-long/khung-long-la-gi.json`, `be-mat-trai-dat/cac-chau-luc-va-dai-duong.json`; tên file theo kho):
   - `tray_permeable`, `tray_impermeable`: hình vẽ cùng bộ "Bàn tay thử đá" (nguồn SVG/ảnh xuất ở `content/images/own/da-va-dat/`, như các thẻ cùng bài), style E, không chữ, không mũi tên.
   - `tray_small`: tranh phục dựng CC0/PD/CC BY (không BY-SA, không AI), nền trơn, khác hai tranh thẻ. Không tìm được tranh hợp lệ thì **không tự vẽ thay** (kệ không trộn hai kiểu hình): ghi vào Thảo luận `→ pm` kèm 1–2 phương án (loài nhỏ khác có tranh CC, hoặc dùng lại một tranh khủng long nhỏ có sẵn trong kho không trùng thẻ).
   - `tray_countries`: ảnh thật CC0/PD/CC BY; liệt kê từng lá cờ thấy trong ảnh (tên nước) vào `note` để pm duyệt; không cờ Việt Nam, Nhật Bản, không cờ vùng tranh chấp, không chữ/logo. Không có ảnh đạt thì báo `→ pm`, không hạ chuẩn.
   - Crop đúng khung giỏ (xem các giỏ khác cùng bài); `images check` không báo lệch khung mới.
2. **Crop 2:1 `vocab.wildebeest` (designer).** Đổi `content/images/explorer/noi-song-tren-trai-dat/dong-co-xavan.json` mục `vocab.wildebeest` từ `same_as` sang mục riêng từ cùng ảnh gốc `Wildebeest_migration_(7513599090)` (chép `source`, giấy phép, ghi công như `explore_herd`), có `crop` 2:1 giữ đàn, sừng, đầu (tham khảo cắt thử 800×400 hàng 200–600 của tester SK-179). `alt` giữ nguyên.
3. **Luật `image_key_orphan` (dev).** Không báo khoá đang là đích của bất kỳ `same_as` nào trong kho (cả dạng đầy đủ lẫn dạng ngắn theo khoá cuối, cùng cách build giải; kể cả `same_as` từ manifest bài lưu kho). Giữ bỏ qua `tray.*` như SK-178. Test: khoá chỉ được bài khác trỏ tới → không báo; khoá không ai trỏ → báo; trỏ dạng ngắn + `lesson` → không báo. README/`--help` nếu đổi mô tả.
4. **Xoá khoá mồ côi thật (dev, sau bước 3):** `noi-song-cua-cay.json` `q3.q3_mangrove` (xác nhận lại không ai trỏ tới bằng luật mới trước khi xoá). Nếu luật mới còn báo khoá khác ngoài khoá này: liệt kê vào ticket, xoá nếu không ai dùng, ≤ 5 chỗ; nhiều hơn thì ghi nợ.
5. **`aspect.test.ts` (dev):** hai assert exit 1 thêm kiểm lý do, ví dụ `assert.match(printed, /image_key_missing lỗi [1-9]/)` (góp ý tester SK-178).
6. **Ghi chú `.md` (content-editor):** `05-noi-song-cua-cay.md:591` bỏ nhắc `q3_mangrove` (q3 không còn lựa chọn đó); `04-rung-ngap-man-va-dam-lay.md:643–644` sửa thụt đầu dòng cho hai hàng nằm trong bảng, viết lại hàng `explore_mangrove` cho rõ; bốn giỏ ở mục 1: brief/ghi chú `>` ghi ảnh đã chọn (tên file, giấy phép) như các mục khác, bỏ câu "Mục chọn ảnh `tray.tray_small` chưa có" (`khung-long/02:306`); `noi-song/06` ghi chú thẻ từ `wildebeest` theo crop mới. Không đổi chữ bé đọc hay nghe (`alt`, nhãn, lời mascot giữ nguyên).
7. **Gói (dev, khi không ai dùng simulator):** `refresh --cache-only` cho các chủ đề đụng tới (`da-va-dat`, `khung-long`, `be-mat-trai-dat`, `noi-song-tren-trai-dat`, `sinh-vat-song-o-dau`); `validate`; `images check content/images --strict`; `build` phẳng và `--split` (`--min-app-version 0.4.0 --require-lang en,vi`); `check-pack` cả hai một lần; ghi hash.

## Ngoài phạm vi
- `explore_vietnam` và mọi bản đồ Việt Nam (`cho-duy.md` mục 4).
- 1061 `same_as_cross_lesson_question` (chỉ đếm, theo SK-178).
- Khoá `tray.*` mồ côi của khay cũ SK-078.
- Đổi chữ bé đọc/nghe, clip mới (`tts`, `--synth`). Nếu designer thấy `alt` giỏ không khớp ảnh tìm được thì ghi `→ content-editor` ở Thảo luận; đổi `alt` cần clip mới thì pm quyết riêng.
- Simulator: không cần (giỏ có ảnh là đường vẽ sẵn có, các giỏ khác cùng màn đã có ảnh; không đổi app).

## Tiêu chí nghiệm thu
- [ ] `images check content/images --strict`: exit 0, 0 lỗi; `image_key_missing` cảnh báo **5 → 1** (chỉ còn `explore_vietnam`); `image_key_orphan` **11 → 0** (hoặc số còn lại có danh sách và lý do); lệch khung **1 → 0**; `same_as chết` 0, chuỗi 0; `image_reused` ghi trước/sau.
- [ ] Mở ảnh thật trong gói (`content/.build/pack/assets/<hash>.webp`) của 4 giỏ và thẻ từ `wildebeest`: tester mô tả thấy gì, khớp `alt` EN/VI; hai giỏ "Bàn tay thử đá" cùng nét với thẻ cùng bài; giỏ khủng long nhỏ là tranh, khác hai tranh thẻ; ảnh cờ không có cờ Việt Nam, Nhật Bản, không chữ/logo.
- [ ] Mỗi ảnh mới có nguồn, tác giả, giấy phép CC0/PD/CC BY (không BY-SA, không AI) trong file chọn ảnh; hình tự vẽ có file nguồn trong `content/images/own/`. Ảnh cờ: `note` liệt kê từng lá cờ, pm duyệt ghi trong "Quyết định đã ghi".
- [ ] Luật orphan có test cho ba ca ở phạm vi 3; `aspect.test.ts` kiểm lý do exit; `npm test` content-cli exit 0 (số test trước/sau; gồm `test:audio`); `tsc --noEmit` sạch.
- [ ] `validate content`: exit 0, 0 lỗi, 642 cảnh báo, từng mã không đổi so với `S177/head.out` (hoặc diff có lý do).
- [ ] Cache clip `content/.audio/index.json` không tăng (68 470); mọi Spoken của các chủ đề bị đụng có `audio.en` và `audio.vi`.
- [ ] `check-pack` phẳng và remote exit 0; hash gói phẳng và tách ghi trong ticket.
- [ ] Không boot simulator, không `tts`/`--synth`.

## Phụ thuộc
- Không ticket nào chặn. Thứ tự trong ticket: designer (1, 2) và dev (3, 5) song song → dev (4) → content-editor (6) → dev (7) → tester.

## Quyết định đã ghi
- (pm 15/12) Chọn ticket này làm việc kế sau SK-179. Lý do: 4 giỏ thiếu ảnh nằm ở Discoverer, nhóm pilot, bé thấy trực tiếp (giỏ trơn cạnh giỏ có ảnh); phần còn lại là nợ máy kiểm nhỏ cùng loại (SK-178/179) nên gộp chung một lần `build` + `check-pack` (26–44 phút mỗi bản). Không cần Duy: chọn ảnh hợp giấy phép và vẽ hình là việc agent tự quyết; ảnh cờ do pm duyệt theo brief. Không đụng `explore_vietnam` (luật bản đồ).
- (pm 15/12) Luật orphan bỏ qua khoá là đích `same_as` thay vì xoá các khoá đó: 10/11 khoá đang làm gốc ảnh cho bài khác (kể cả bài lưu kho), xoá sẽ làm `same_as` chết.

## Thảo luận

## Câu hỏi còn mở
