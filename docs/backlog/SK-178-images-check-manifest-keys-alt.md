# SK-178 · `images check` bắt lựa chọn có `alt` mà thiếu ảnh, khoá manifest mồ côi, `same_as` vào ảnh câu bài khác

Trạng thái: done (15/12, tester vòng 1 PASS) · Ngày: 2026-12-15 · Phụ trách: dev · Tester: tester
Nguồn: [SK-177](SK-177-explorer-small-debt-after-sk170.md) mục Thảo luận (đề xuất dev vòng 2), Tester vòng 1 lỗi chặn 1 và 2, dev vòng 2 "Hai hệ quả ngoài lời giao", Tester vòng 2 mục 3 và 5; `tools/content-cli` lệnh `validate`, `images check`; `content/images/<nhóm>/<chủ đề>/<bài>.json`.

## Mục tiêu
Người sửa nội dung (content-editor, dev, phiên chính) biết ngay bằng máy khi đổi chỗ câu hỏi hay đổi ảnh làm manifest ảnh lệch khoá với markdown, thay vì phát hiện lúc tester mở từng ảnh trong gói như SK-177 vòng 1.

## Vì sao làm bây giờ (pm 15/12)
- SK-177 vòng 1 FAIL hai lỗi chặn cùng một gốc: manifest khoá theo số câu (`q2`, `q3.q3_*`) không đổi theo khi đổi chỗ câu trong `.md`. `validate`, `images check`, `check-pack` đều exit 0 trên gói sai (lựa chọn mất ảnh, `alt` lệch ảnh). Chỉ tester mở ảnh thật mới thấy.
- Dev vòng 2 suýt làm đổi ngầm 26 chỗ ở `cay-quanh-em` (trỏ `same_as q6` sang bài khác, `q6` đổi ảnh thì 26 chỗ đổi theo). Build chỉ bắt được vì tình cờ thành chuỗi `same_as`.
- Không cần Duy, không simulator, không `tts`, không `build` gói.

## Phạm vi
1. **(i) Mục có `alt` mà không có ảnh.** Với mỗi câu, lựa chọn (`#### option`), mục xếp (`#### item`), khởi động, thẻ… trong markdown có `image.alt.*` (hoặc có `image.brief`), manifest của bài phải có khoá tương ứng (đầy đủ hoặc `same_as` giải được). Thiếu thì báo. Mức: **error** cho lựa chọn và mục của câu (bé mất ảnh đáp án; SK-177 vòng 1), **warning** cho chỗ khác nếu dev thấy có chỗ hợp lệ không cần ảnh (ghi lý do).
2. **(ii) Khoá manifest mồ côi.** Khoá trong manifest (`qN`, `qN.qN_*`, `wN`, `wN.wN_*`, `learn.*`, `tray.*`, `vocab.*`…) không ứng với mục nào trong markdown của bài. Mức: **warning** `image_key_orphan` (mồ côi không làm hỏng gói nhưng là dấu hiệu lệch khoá); nếu một câu vừa có khoá mồ côi `qN.qN_*` vừa có lựa chọn thiếu khoá thì gợi ý trong thông báo "có thể đã đổi chỗ câu".
3. **(iii) `same_as` sang ảnh câu của bài khác (cân nhắc, dev quyết, ghi lý do).** Con trỏ `same_as` + `lesson` khác bài, trỏ vào khoá cấp câu (`qN`, `wN`) chứ không phải khoá gốc (`learn.*`, `tray.*`, `vocab.*`, hoặc mục gốc có `source`). Đề xuất pm: **warning** `same_as_cross_lesson_question`, gợi ý "trỏ thẳng về mục gốc". Dev đếm trên kho trước khi chọn mức; nếu quá ồn (vd > 50 chỗ) thì giữ ở `--strict` hoặc chế độ báo cáo, ghi số vào ticket.
4. **(iv) `alt` của chỗ dùng lại khác hẳn `alt` của ảnh gốc (cân nhắc, đề xuất của tester SK-177).** Đây là lỗi kiểu `noi-song/04` q6 ("A swamp with lotus plants" trên ảnh cận cảnh lá sen). Máy khó chấm "khác nghĩa"; dev chỉ làm nếu có cách rẻ và ít ồn (vd báo khi `image.brief` ghi "Dùng lại hình `X`" mà manifest `same_as` giải ra mục khác `X`; đây là đúng kiểu lệch của `noi-song/04` q6 và `05` w1). Không làm thì ghi lý do.
5. Test cho mỗi luật đã làm: fixture nhỏ (một bài đổi chỗ q2/q3 tái hiện SK-177 vòng 1; một khoá mồ côi; một `same_as` khác bài trỏ `qN`), cả ca đúng không báo. `npm test` content-cli xanh.
6. Chạy trên kho thật (`content/`): ghi bảng số từng mã mới vào "Quyết định đã ghi". Mỗi chỗ báo: hoặc là lỗi thật (liệt kê file, khoá; chuyển sang [SK-179](SK-179-explorer-swamp-alt-and-image-fixes.md) nếu là nội dung/manifest), hoặc là luật sai (sửa luật). README `content-cli` và `--help` cập nhật.

## Ngoài phạm vi
- Sửa manifest hay `.md` trong `content/` (thuộc SK-179 / content-editor; dev sửa manifest ở SK-179 bước gói nếu cần như SK-177).
- `build`, `check-pack`, `tts`. Simulator.
- So `alt` với nội dung ảnh bằng máy nhìn ảnh.

## Tiêu chí nghiệm thu
- [x] Fixture tái hiện SK-177 vòng 1 (đổi chỗ `### q2`/`### q3` trong `.md`, manifest giữ khoá cũ) → `images check` (hoặc `validate`, dev chọn chỗ, ghi lý do) exit khác 0, báo lựa chọn `q2.q2_*` thiếu ảnh và khoá `q3.q3_*` mồ côi, có tên file và khoá.
- [x] Fixture đúng (manifest khớp) → không báo mã mới nào.
- [x] Luật (iii), (iv): hoặc có test và số đếm trên kho, hoặc ghi lý do không làm trong "Quyết định đã ghi".
- [x] `npm test` content-cli exit 0 (gồm `test:audio`); số test trước/sau ghi trong ticket.
- [x] Trên kho thật: `validate` vẫn 0 lỗi (642 cảnh báo các mã cũ không đổi, mốc SK-177); `images check` ba nhóm tuổi: số từng mã mới ghi trong ticket; **0 error mới**, hoặc mỗi error mới có danh sách file + khoá và đã chuyển sang SK-179.
- [x] Không boot simulator, không chạy `build`/`tts`.

## Phụ thuộc
- Không. Làm trước SK-179 (xem `docs/autopilot.md` 15/12).

## Quyết định đã ghi
- (pm 15/12) Tách khỏi phần nội dung (SK-179): khác agent, khác cách kiểm (test máy so với mở ảnh). Làm trước để luật mới kiểm luôn manifest SK-179 sửa, và để mọi lỗi kho luật mới tìm ra gộp vào một lần `build` + `check-pack` của SK-179 (mỗi lần `check-pack` 26–44 phút).
- (dev 15/12) **Chỗ làm: `images check`**, không phải `validate`. Lý do: `validate` không đọc `content/images/`; `images check` đã đọc từng file chọn ảnh và đã ghép với bài `.md` cùng tên (SK-043/069/166). Mã mới in cùng chỗ với `same_as chết`. Code: `tools/content-cli/src/images/keys.ts` (luật), `lessons.ts` (tìm bài markdown của một file chọn ảnh, dùng chung với `aspect-report.ts`, parse mỗi chủ đề một lần), `check.ts`, cờ `--strict` ở `cli.ts`. Không đọc cache ảnh, không mạng.
- (dev 15/12) **(i) `image_key_missing`**: mọi Image có trong bài (có `alt`, theo `imageRefs`) mà manifest không có đúng khoá đó. **Lỗi, exit 1** khi khoá dạng `qN.…` (lựa chọn, mục xếp, ô kho: bé mất ảnh đáp án); **cảnh báo** ở chỗ khác (`qN`, `wN`, `learn.*`, `tray.*`, `vocab.*`). Không dùng `findKey` (khoá cuối): build tra khoá đầy đủ. Không kiểm bài chưa có file chọn ảnh, bài lưu kho, bài markdown chưa hợp lệ.
- (dev 15/12) **(ii) `image_key_orphan` (cảnh báo)**: khoá manifest không ứng với Image nào. **Bỏ qua `tray.*`**: SK-078 bỏ khay Chơi khỏi bài nhưng cố ý giữ mục ảnh cho `same_as` và brief (188 khoá, 138 Explorer + 50 Discoverer, nếu không bỏ qua thì ồn vô ích). Gợi ý "có thể câu hay lựa chọn đã đổi chỗ hoặc đổi tên" khi một khoá thiếu và một khoá mồ côi cùng đuôi (`q2.q2_egg` / `q3.q3_egg`) hoặc cùng câu (`q5` / `q5.q5_x`), cả hai phía thông báo.
- (dev 15/12) **(iii) làm, nhưng chỉ đếm mặc định**: `same_as_cross_lesson_question` = `same_as` + `lesson` (cả phần của hình ghép) trỏ tới khoá cấp câu (`qN`, `wN`, `qN.qN_*`, `wN.wN_*`) của bài khác. Hiểu theo "khoá đổi theo số câu", không theo "có `source` hay không". Trên kho **1062 chỗ** (discoverer 530, explorer 467, scientist 65) > 50 nên mặc định `images check` chỉ in số, liệt kê đủ bằng `--strict`. Gọi thẳng khoá gốc thì mất cột "đổi chỗ câu là lệch" nhưng sửa 1062 chỗ không thuộc ticket này. Không làm exit 1.
- (dev 15/12) **(iv) không làm.** Thử so brief "Dùng lại hình `X` [ở bài `T/L`]" với `same_as` của manifest: báo **1531 chỗ** trên kho (1131 là manifest có ảnh riêng thay vì `same_as`, 400 là `same_as` trỏ chỗ khác, vd Discoverer vẫn ghi `q3_island` trong khi manifest trỏ `tray.tray_island`). Brief giữ lời ban đầu sau khi manifest đổi hướng (SK-078 bỏ khay, SK-170…), máy không phân biệt brief cũ với ảnh sai. Cũng không bắt được lỗi `noi-song/04` q6: brief ghi đúng "trỏ `q3`", manifest `q6` = `same_as q3` đúng brief; lỗi là `alt` ("đầm lầy có sen") sai nghĩa so với ảnh lá sen, cần nhìn ảnh. Vẫn do tester/content-editor kiểm tay ở SK-179.
- (dev 15/12) Hai test cũ ở `test/aspect.test.ts` dùng manifest một phần (q1_rice, q5_rice, tray) nên giờ `images check` exit 1 (thiếu khoá các lựa chọn khác); sửa kỳ vọng 0 → 1 kèm lý do, phần kiểm usage giữ nguyên.

### Kết quả (dev 15/12)
- Test: `npm test` content-cli exit 0: **855** test (trước 850, +5 trong `test/image-keys.test.ts`) + `test:audio` **20**; `tsc --noEmit` sạch. Fixture: bài `markdown/valid` với manifest đủ khoá → 0 báo; đổi chỗ q2/q3 trong `.md`, manifest giữ khoá cũ → 6 lỗi `image_key_missing` (3 lựa chọn `q2.q2_*`, 3 ô kho `q3.q3_*`), 1 cảnh báo `q2`, 7 `image_key_orphan` kèm gợi ý, exit 1, có `file.md:dòng` và khoá; khoá thiếu ngoài lựa chọn chỉ cảnh báo; `same_as` khác bài sang `qN` báo, sang `learn.*` không; `--strict`.
- `validate content`: 0 lỗi, **642 cảnh báo (trước 642, không đổi)**; luật mới không nằm ở `validate`.
- `images check content/images --strict` (237 file chọn ảnh, cả ba nhóm): trước/sau — `same_as chết 0`, `same_as_chain 0`, `image_reused 308`, lệch khung 0 không đổi. Mã mới: `image_key_missing` lỗi **0**, cảnh báo **7**; `image_key_orphan` **13**; `same_as_cross_lesson_question` **1062**. Exit 0 (0 error mới). `images check` mất khoảng 30 s cho cả kho.

### Chỗ kho bị báo (cho SK-179 gộp)
`image_key_missing` cảnh báo (7; `.md:dòng`, khoá, alt EN):
- `content/discoverer/be-mat-trai-dat/02-cac-chau-luc-va-dai-duong.md:218` `learn.explore.explore_vietnam` ("A map of Vietnam and the East Sea"; bản đồ Việt Nam, luật cứng nguồn nhà nước) và `:287` `tray.tray_countries` ("Many different flags on poles")
- `content/discoverer/da-va-dat/05-da-nao-tham-nuoc.md:290` `tray.tray_permeable`, `:299` `tray.tray_impermeable`
- `content/discoverer/khung-long/02-khung-long-la-gi.md:303` `tray.tray_small`
- `content/explorer/bau-troi-ngay-va-dem/01-mat-troi-cho-anh-sang-va-hoi-am.md:470` `q5` ("Green corn growing in the sunshine"); đi cùng khoá mồ côi `q5.q5_sunny_plants` của manifest cùng bài (rất có thể là khoá cũ của chính ảnh này)
- `content/explorer/noi-song-tren-trai-dat/06-dong-co-xavan.md:524` `vocab.wildebeest`; đi cùng mồ côi `vocab.herd` cùng bài (đổi tên khoá)

`image_key_orphan` (13; file chọn ảnh dưới `content/images/`, khoá):
- discoverer/be-mat-trai-dat/dat-va-nuoc-tren-trai-dat `q2.q2_cloud`; discoverer/thoi-tiet-va-thien-tai/mua-mua-bao `learn.explore.explore_forecast`, `q4.q4_storm`
- explorer/bau-troi-ngay-va-dem/mat-troi-cho-anh-sang-va-hoi-am `q5.q5_sunny_plants`; explorer/co-the-cua-em/bo-phan-ben-ngoai-co-the `q4.q4_ear`; explorer/co-the-cua-em/nam-giac-quan-cua-em `q3.q3_tongue`
- explorer/goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan `w1.w1_egret`; …/con-vat-an-gi `w2.w2_croc`; …/dong-vat-co-vu `q5.q5_bat`
- explorer/noi-song-tren-trai-dat/dong-co-xavan `vocab.herd`; explorer/sinh-vat-song-o-dau/noi-song-cua-cay `q3.q3_mangrove`; explorer/thoi-tiet-va-cac-mua/mua-xuan-va-mua-he `q3.q3_yellow`, `q3.q3_buds`
Mồ côi chỉ làm manifest thừa (không hỏng gói); xoá hoặc đổi khoá là việc SK-179 (kể cả kiểm khoá mồ côi có còn được bài khác `same_as` vào không trước khi xoá). `same_as_cross_lesson_question` 1062: chạy `images check content/images --strict` để xem đủ, không sửa trong SK-179.

### Tester 15/12 (vòng 1): PASS
- `npm test` 855 + test:audio 20, 0 fail; `tsc --noEmit` sạch. `validate content` 0 lỗi, 642 cảnh báo (y mốc).
- Tái hiện SK-177 vòng 1 (bản sao scratchpad: `.md` noi-song/04 ở aba2b74 + manifest ở aba2b74~, chạy `images check` một file): exit 1; 3 `image_key_missing` lỗi (q2.q2_mangrove/desert/ice, kèm `.md:397/407/417` và gợi ý q3.q3_*), 3 `image_key_orphan` q3.q3_mangrove/desert/ice. Manifest đúng (hiện tại trong kho) trên cùng bản sao: 0 lỗi, 0 orphan, 0 missing.
- `images check content/images --strict` trên kho: exit 0, 27 s; same_as chết 0, chain 0, image_reused 308; mã mới: missing lỗi 0, cảnh báo 7, orphan 13, cross_lesson 1062 (đủ 1062 dòng liệt kê khi --strict). Khớp số dev.
- Mẫu 3 chỗ có thật: be-mat-trai-dat/02 .md:218 (alt bản đồ Việt Nam, manifest thiếu `learn.explore.explore_vietnam`); explorer bau-troi/01 .md:470 quiz/4 `q5` thiếu, manifest chỉ có `q5.q5_sunny_plants` (brief .md ghi đúng khoá này, nhưng ảnh nằm ở khoá câu `q5`: đúng lỗi lệch khoá); noi-song/06 .md:524 `vocab.wildebeest` thiếu, manifest chỉ có `vocab.herd` (brief ghi "Dùng lại `explore_herd`").
- Đổi kỳ vọng `aspect.test.ts` 310 và 326 (0 → 1): hợp lý, manifest trong test chỉ có q1_rice, q5_rice, tray nên bài thiếu khoá các lựa chọn khác, đúng luật mới; phần kiểm usage giữ nguyên. Góp ý nhỏ: hai assert chỉ kiểm exit code, nên thêm `assert.match(printed, /image_key_missing lỗi [1-9]/)` để chắc exit 1 do đúng lý do.

## Thảo luận

## Câu hỏi còn mở
