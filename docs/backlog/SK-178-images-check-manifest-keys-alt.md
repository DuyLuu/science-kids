# SK-178 · `images check` bắt lựa chọn có `alt` mà thiếu ảnh, khoá manifest mồ côi, `same_as` vào ảnh câu bài khác

Trạng thái: todo · Ngày: 2026-12-15 · Phụ trách: dev · Tester: tester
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
- [ ] Fixture tái hiện SK-177 vòng 1 (đổi chỗ `### q2`/`### q3` trong `.md`, manifest giữ khoá cũ) → `images check` (hoặc `validate`, dev chọn chỗ, ghi lý do) exit khác 0, báo lựa chọn `q2.q2_*` thiếu ảnh và khoá `q3.q3_*` mồ côi, có tên file và khoá.
- [ ] Fixture đúng (manifest khớp) → không báo mã mới nào.
- [ ] Luật (iii), (iv): hoặc có test và số đếm trên kho, hoặc ghi lý do không làm trong "Quyết định đã ghi".
- [ ] `npm test` content-cli exit 0 (gồm `test:audio`); số test trước/sau ghi trong ticket.
- [ ] Trên kho thật: `validate` vẫn 0 lỗi (642 cảnh báo các mã cũ không đổi, mốc SK-177); `images check` ba nhóm tuổi: số từng mã mới ghi trong ticket; **0 error mới**, hoặc mỗi error mới có danh sách file + khoá và đã chuyển sang SK-179.
- [ ] Không boot simulator, không chạy `build`/`tts`.

## Phụ thuộc
- Không. Làm trước SK-179 (xem `docs/autopilot.md` 15/12).

## Quyết định đã ghi
- (pm 15/12) Tách khỏi phần nội dung (SK-179): khác agent, khác cách kiểm (test máy so với mở ảnh). Làm trước để luật mới kiểm luôn manifest SK-179 sửa, và để mọi lỗi kho luật mới tìm ra gộp vào một lần `build` + `check-pack` của SK-179 (mỗi lần `check-pack` 26–44 phút).

## Thảo luận

## Câu hỏi còn mở
