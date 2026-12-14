# SK-179 · `noi-song-tren-trai-dat`: ảnh và `alt` "đầm lầy có sen" lệch nhau (04 q6, 05 w1), cộng lỗi kho SK-178 tìm ra

Trạng thái: todo · Ngày: 2026-12-15 · Phụ trách: content-editor (chữ, chọn hướng), dev (manifest, `refresh`, build gói) · Tester: tester
Nguồn: [SK-177](SK-177-explorer-small-debt-after-sk170.md) Tester vòng 2 mục 5 và "Ghi chú .md", dev vòng 2 cuối mục "`02-dong-vat-co-vu.md:614`"; `content/explorer/noi-song-tren-trai-dat/04-rung-ngap-man-va-dam-lay.md` (q3 dòng 421–444, q4 lựa chọn `q4_swamp` ~481, q6 dòng 519–546, ghi chú hoạ sĩ 612–643); `05-bien-va-dai-duong.md` w1 (dòng ~46–60, ghi chú 633); `_topic.md` bảng Hình dùng chung (dòng 432, 473) và bảng Khung Quiz bài 4, bài 5 (dòng 588–606); `content/images/explorer/noi-song-tren-trai-dat/rung-ngap-man-va-dam-lay.json` (`learn.explore.explore_swamp` dòng 49, `q3` 159, `q4.q4_swamp` 195, `q6` 232, `vocab.swamp` 235), `bien-va-dai-duong.json` (`w1` dòng 4); [SK-178](SK-178-images-check-manifest-keys-alt.md).

## Mục tiêu
Bé Explorer thấy ảnh khớp với điều VoiceOver đọc ở hai câu về đầm lầy, và người soạn đọc ghi chú trong `.md`, `_topic.md` thấy đúng ảnh gói đang dùng.

## Hiện trạng (pm đối chiếu 15/12)
- `04` q6 "Animals stay away from muddy swamps." (TF, Sai): `.md` dòng 527 brief ghi "Dùng lại ảnh lá sen của câu q3 (manifest trỏ `q3`)", nhưng `alt` "A swamp with lotus plants" / "Đầm lầy có cây sen". Manifest `q6` = `same_as q3` (cận cảnh lá sen, Shinobazu). Ghi chú dòng 541 còn tả "Hình là đầm lầy có sen".
- `05` w1 "Swamp water is salty, like the sea." (TF, Sai): brief trỏ `q3` bài 04 (lá sen), `alt` như trên; manifest `w1` = `same_as q3` + `lesson` bài 04. Ghi chú dòng 633 và `_topic.md:432` còn ghi w1 dùng `explore_swamp`.
- `explore_swamp` (đầm sen Mỹ, xanh tốt, không con vật) trong bài 04 đang ở ô Học, `q4_swamp`, `vocab.swamp` = 3 chỗ (luật 7 tối đa ba). SK-162 đã chuyển câu TF nước ngọt (nay q3) sang lá sen vì `explore_swamp` dùng nhiều và `twice_in_run`.
- `_topic.md` bảng Khung Quiz bài 4 (dòng 594–599) còn thứ tự cũ (q2 TF, q3 còng…), chưa theo SK-177.
- `app` luôn hiện ảnh câu của `true_false` Explorer (`ChoiceAccessibility.swift:24-30`, SK-177 mục 3), nên cả hai câu bé thấy ảnh.

## Phạm vi
1. **Content-editor chọn hướng cho từng chỗ (04 q6, 05 w1), ghi lý do.** Ưu tiên hướng không cần clip mới:
   - **A. Trỏ ảnh về `explore_swamp`, không đổi `alt`** (dev sửa manifest: `q6` → `same_as learn.explore.explore_swamp`; bài 05 `w1` → `same_as learn.explore.explore_swamp` + `lesson` bài 04). Không đổi chữ, `refresh --cache-only`. Với 04 q6: `explore_swamp` lên 4 chỗ trong bài (vượt luật 7), q4 và q6 cùng ảnh cách một câu; content-editor xem `validate`/`images check` có cảnh báo mới không (`image_reused`, `twice_in_run`) và có chấp nhận không. Với 05 w1: khác bài, không tăng số chỗ trong bài 05.
   - **B. Giữ ảnh lá sen, đổi `alt` thành đúng chữ `alt` của q3** ("Green lotus leaves on still water" / "Lá sen xanh nổi trên mặt nước phẳng lặng"). Nếu `alt` có clip thì clip đã có trong cache nên vẫn `--cache-only` (dev xác nhận). Cần xem lá sen cận cảnh có hợp câu q6 ("con vật tránh xa đầm lầy đầy bùn", Sai: ảnh phải xanh tốt, không làm bằng chứng cho phía sai; dòng 626) và w1 (nước mặn, Sai) không.
   - **C. Viết `alt` mới** chỉ khi A, B đều không hợp; khi đó cần `refresh --synth` (≤ 2 clip EN + 2 VI), ghi số clip trước/sau.
   - pm nghiêng: 05 w1 theo A (ghi chú bài 05 vốn định dùng `explore_swamp`, ảnh đầm rộng hợp câu nước đầm lầy); 04 q6 content-editor cân giữa A (ảnh đúng nghĩa "đầm lầy", vượt luật 7 một chỗ) và B (không đổi ảnh, `alt` khớp). Không chốt thay content-editor.
2. **Đồng bộ ghi chú (content-editor):** brief và ghi chú `>` của 04 q6, 05 w1 theo hướng đã chọn; `04` dòng 619 (hình câu `w1` hàng rào), bảng số chỗ dòng 634–643 (`explore_swamp` đếm đúng sau khi sửa); `05` dòng 633; `_topic.md` dòng 432 (cột "Bài dùng"), dòng 473 nếu đổi `alt`, bảng Khung Quiz bài 4 theo thứ tự câu hiện tại (sau SK-177) và cột hình q6, bài 5 w1. Ghi chú lịch sử `04:391`/`:441` "khoá mới q3_mangrove" (góp ý tester SK-177) sửa cho khỏi hiểu nhầm.
3. **Lỗi kho do SK-178 tìm ra** (lựa chọn thiếu ảnh, khoá mồ côi, `same_as` lệch brief): nếu ≤ 10 chỗ và chỉ cần sửa manifest hay ghi chú (không ảnh mới, không clip mới) thì gộp vào đây; nhiều hơn hoặc cần ảnh mới thì pm mở ticket riêng. Bài 08 `noi-song` (`q4_swamp` dòng 509, từ `habitat` dòng 635, brief "Dùng lại `explore_swamp`") dev xác nhận manifest giải ra đúng `explore_swamp`.
4. **Gói (dev):** sửa manifest theo hướng đã chọn; `refresh --cache-only` (hoặc `--synth` nếu hướng C) cho các chủ đề bị đụng; `validate`, `images check` (có luật SK-178), `build` phẳng và `--split` (`--min-app-version 0.4.0 --require-lang en,vi`), `check-pack` cả hai; ghi hash. `build`/`check-pack` chỉ chạy khi không ai dùng simulator.

## Ngoài phạm vi
- Ảnh mới từ Commons (nếu A và B đều không hợp và cần ảnh khác thì ghi vào Thảo luận, pm quyết).
- 227 câu ảnh hàng rào tre bị app ẩn (SK-177 đã đóng là ảnh giữ chỗ).
- Simulator: không cần (không đổi layout, không đổi app).

## Tiêu chí nghiệm thu
- [ ] Mở ảnh thật trong gói (`content/.build/pack/assets/<hash>.webp`) của `04` q6 và `05` w1: ảnh khớp `alt` EN/VI của từng câu (tester mô tả ảnh thấy gì).
- [ ] Brief, ghi chú `>`, bảng số chỗ của bài 04, 05 và `_topic.md` (Hình dùng chung, Khung Quiz bài 4–5) khớp manifest; grep "Dùng lại hình `explore_swamp`" ở nhóm `noi-song` chỉ còn ở chỗ manifest thật sự giải ra `explore_swamp`.
- [ ] `validate` `content/`: exit 0, 0 lỗi; từng mã cảnh báo không tăng so với mốc dev ghi trước khi sửa (nếu hướng A làm tăng `image_reused`/tương tự thì ghi rõ và content-editor ghi lý do nhận).
- [ ] `images check` (đã có luật SK-178) ba nhóm: 0 error; khoá mồ côi, lựa chọn thiếu ảnh ở các bài đã sửa = 0.
- [ ] Clip: hướng A/B → cache không tăng (số trước/sau); hướng C → đúng số clip mới đã khai.
- [ ] `check-pack` phẳng và remote exit 0; hash gói phẳng và tách ghi trong ticket; mọi Spoken chủ đề bị đụng có `audio.en` và `audio.vi`.
- [ ] Không boot simulator.

## Phụ thuộc
- SK-178 (luật kiểm manifest). Làm sau SK-178.
- Nếu hướng C và lệnh chạy model bị chặn trong phiên tự chạy: dev ghi `cho-duy.md` mục mới kèm lệnh, pm chuyển việc khác (như SK-175 mục 18).

## Quyết định đã ghi
- (pm 15/12) Tách khỏi SK-178 (công cụ) nhưng làm ngay sau, để gộp mọi lỗi kho SK-178 tìm ra vào một lần `build` + `check-pack`.
- (pm 15/12) Thêm hướng B (chép `alt` của q3) vì có thể không cần clip mới; cùng mức ưu tiên với A.

## Thảo luận

## Câu hỏi còn mở
