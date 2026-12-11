# SK-167 · Nợ nội dung và ảnh Scientist sau viết lại (A5d)

Trạng thái: todo · Ngày: 2026-12-11 · Phụ trách: pm (bước 0) → content-editor ×2 (I #9, J các chủ đề khác) ∥ designer → dev (pipeline) ∥ ios-dev (test) → tester · Tester: tester

Nguồn:
- `docs/autopilot.md` dòng A5 (đoạn "Thêm 09/12 lô 7", "Thêm 10/12 lô 8", "Thêm 10/12 lô 9").
- [SK-156](SK-156-rewrite-scientist-9-warming-planet.md) mục "Nợ mới (ghi `autopilot.md` A5)" (dòng ~780); [SK-154](SK-154-rewrite-scientist-6-inheritance-adaptation.md) (`06:176` nguồn rùa biển, K14 `drought`); [SK-151](SK-151-rewrite-scientist-5-earth-history.md) (`03` ý 3 ghép).
- [SK-166](SK-166-debt-tooling-image-pointers-app.md): bảng nợ chung, số trước của dev, quyết định pm từng dòng (dòng nào chuyển về đây).
- **Số trước (chép từ SK-166, pm 11/12).** Đo trên HEAD `51d7239` (dev bước 0 SK-166), cột "sau SK-166" là số sau các sửa máy kiểm và ảnh của SK-166 (chưa đổi chữ Scientist):
  - `validate` Scientist (67 bài + 9 topic): 180 cảnh báo, `md_needs_check` 76; `rubric_term_ceiling` 5 (`he-mat-troi-va-trong-luc/04:223`, `khi-hau-tren-trai-dat/03:197`, `vong-doi-va-sinh-san/01:273`, `da-dang-su-song/01:271`, `08:305`); `rubric_lead_sentence` 6 (`cac-vi-sao-va-vu-tru/01:162`, `vong-doi-va-sinh-san/01:192`, `:201`, `da-dang-su-song/04:183`, `06:183`, `trai-dat-dang-nong-len/08:224`); `experiment_material_count` 2 (`lich-su-trai-dat-va-su-song/05:337`, `trai-dat-dang-nong-len/07:313`); `play_message_long` 3 → **1** sau SK-166 (`cac-vi-sao-va-vu-tru/04:242`, nhận lại); `age_words_en` 1; `key_point_picture`, `topic_play_*`, `topic_last_not_capstone`, `arrange_layout_mismatch`, `image_reuse_target_missing` 0.
  - **`arrange_label_long` 87 (18/16/23/15/15 ở 5 chủ đề): đã nhận lại ở SK-166, khỏi sửa chữ.** Quét `SK116` trên iPhone 16: 87 nhãn vượt đều hiện trọn, 0 cắt; dài nhất hiện trọn **EN 42 / VI 46**. Việc còn lại là dev nâng ngưỡng (Phạm vi mục 4).
  - `multi_choice_single_correct` (luật mới SK-166): **7** câu Scientist "Pick all…" một đáp án đúng: `cac-vi-sao-va-vu-tru/04:550` q4 · `08:414` q3 · `da-dang-su-song/04:432` q4 · `he-mat-troi-va-trong-luc/03:378` q3 · `trai-dat-chuyen-dong/04:359` q2 · `06:420` q3 · `trai-dat-dang-nong-len/06:407` q4.
  - `terms --group scientist`: mặc định 5 bài vượt trần 4 (như `rubric_term_ceiling`); `--unbold group` 17 bài vượt, gồm `vong-doi-va-sinh-san/08` 7, `da-dang-su-song/06` 5.
  - `images check` Scientist: lệch khung 0, `image_small` 0, `image_reused` 0; chuỗi `same_as` 1 → **0** (`sao-hoa-co-su-song-khong` `w3.w3_earth_middle` trỏ thẳng `mat-troi-o-giua` `learn.read.read_p2`), chết 0.
  - Gói sau SK-166 (mốc "trước" cho SK-167): phẳng **`1196abd6afcb`**, tách **`d0637825415c`**.
- `docs/learning-philosophy.md` mục 6 (rubric K1–K16, ngưỡng Scientist); `content/TEMPLATE.md`; `_topic.md` từng chủ đề (luật nhạy cảm *Trái Đất đang nóng lên*: không doạ, không đổ lỗi, không chính trị, không tên nước; *Di truyền*: không Lamarck).

## Mục tiêu
Bé Scientist (9–11 tuổi) không gặp câu nào nghe như "con vật tự mọc lông dày vì lạnh" (Lamarck), không gặp kịch bản phá thiên nhiên để làm câu hỏi, không thấy hình phóng đại số liệu khí hậu, và không phải chọn giữa những lựa chọn vô lý hay chưa từng được dạy: team trả các nợ nhẹ Scientist mà lô viết lại 5–9 đã nhận để đóng nhanh.

## Phạm vi
**1. Nội dung (content-editor, hai phiên, mỗi phiên ≤ 7 bài; đọc lại file ngay trước mỗi lần sửa)**

| Phiên | Bài / file | Việc |
| --- | --- | --- |
| I (#9 *Trái Đất đang nóng lên*, 6 bài) | `02` (`>` `:133`, `:199`, `:200`, ghi chú `:721` "hai bóng, ba bóng" theo hình `read_p4` mới); `01` q5 hai lựa chọn vô lý (`:530`, `:540`), thẻ Chơi "Soft brown coal", "Hard shiny coal" chưa có trong đoạn (`:273`, `:291`); `03` `q5_fish` (K11); `04` thẻ "Algae move back in", **`q4_fur` (`:505`, nghe như Lamarck)**, `q1_float`, `q3_wing`; `07` đoạn 5 kết bằng mặt trái của đập, q3 "current/puddle", `q5_same`, `experiment_material_count`; **`08` q5 kịch bản tháo nước đầm lầy than bùn (đổi sang chiều tích cực)**, so sánh nước có ga còn thiếu, `:224` `rubric_lead_sentence` | ưu tiên `04` `q4_fur` và `08` q5 (chạm luật nhạy cảm); giữ luật `_topic.md` (không doạ, không đổ lỗi, "We can" chỉ ô cuối 08, không số trong chữ bé đọc ngoài "about half") |
| J (4 bài khác) | `vong-doi-va-sinh-san/08` K14 `--unbold group` 7 (`drought`, `coral`, `habitat`); `da-dang-su-song/06` K14 5; `di-truyen-va-thich-nghi/06` dòng `[CẦN KIỂM]` ếch/bồ công anh còn dẫn nguồn rùa biển (`:176`); `lich-su-trai-dat-va-su-song/03` ý 3 ghép hơn ô kế 1 điểm | K14: hạ về ≤ 4 nếu rẻ (dạy bằng lời thường), không thì nhận có lý do; ghép ý: sửa nếu đổi một hai từ, không thì nhận |

Cộng các dòng SK-166 bước 0 chuyển về đây (ví dụ `instruction` `multi_choice` một đáp án ở Scientist nếu pm chọn đổi; ảnh lệch khung phải đổi nội dung). Ý chính đổi thì `_topic.md` đổi cùng vòng. Luật soạn như SK-164: `id:` giữ, `version` HEAD + 1 khi đổi đáp án/lựa chọn/điều hỏi, chỉ đổi lời thì `> version giữ 1 (SK-167): …`, mỗi so sánh mới một `> [CẦN KIỂM]`.

**2. Ảnh (designer)**
- Vẽ lại `trai-dat-dang-nong-len/02` `read_p4` (mẫu `airJars`) theo tỉ lệ 2 : 3 (hay 4 : 6) mà vẫn thấy rõ "nhiều hơn"; bài 08 w1 mượn hình này, kiểm cả hai chỗ.
- Ảnh hay hình giấy cắt cho các lựa chọn và thẻ mà phiên I đổi (khoảng 11 chỗ). CC0/PD/CC BY hoặc giấy cắt style E, không AI. Bàn giao kèm bảng "khoá · ảnh mới · `alt` · chữ bé nghe nào tả ảnh cũ".
- Grep `same_as` và brief "Dùng lại hình" trước khi bỏ hay đổi khoá nào.

**3. App (ios-dev):** bảng test theo số máy mới (`KeyPointPicturesTests` nếu ghép ý đổi); UI test `SK167…` chơi trọn `trai-dat-dang-nong-len/04` và `08` tới Thưởng; fit đoạn đọc Scientist (`SK102 fit summary`) cho mọi đoạn đổi.

**4. Dev:** A1/A2/A3 như lô viết lại (bảng dòng đỏ theo cột, A3 có cột A3), `tts` EN + VI một bản `run-vi.sh` (khoá SK-166), `build` 6 bước. Thêm (pm 11/12, từ SK-166): nâng `authoring.arrange_label_max_chars` nhóm Scientist theo đo thật (dài nhất hiện trọn EN 42 / VI 46; để đệm, dev chọn và ghi lý do), test `validate` theo ngưỡng mới; số `arrange_label_long` Scientist 87 → sau.

**4b. Từ SK-166 (pm 11/12):** content-editor phiên J (hay I nếu bài thuộc #9) đổi `instruction` 7 câu `multi_choice_single_correct` ở "Số trước" thành "Pick the right answer or answers." / "Em chọn đáp án đúng (có thể nhiều hơn một)." (hoặc đổi sang `single_choice` nếu không cố ý dùng dạng nhiều lựa chọn; đổi dạng thì `version` HEAD + 1); luật về 0 ở Scientist. Lượt máy tester thêm: `SK071OneBasketUITests` một lần, xem ảnh màn một giỏ với `openTop` 8 (khoảng bong bóng → vành, nắp rơi); chụp một màn có `sao-hoa-co-su-song-khong` `w3.w3_earth_middle` (gốc `same_as` đổi ở SK-166).

**5. Tester:** chấm đủ K1–K16 `04`, `08` của #9 và mọi bài đổi ý chính hay dựng lại câu; soát K3, K10, K11, K12, K13 bài còn lại; kiểm luật nhạy cảm (`grep` tên nước, "We can", số trong chữ bé đọc); một lượt iPhone 16.

## Ngoài phạm vi
- Máy kiểm, chuỗi `same_as`, lệch khung/`image_small` cùng nội dung: SK-166.
- `06` "fluffy" trong `explanation_wrong` (đã nhận ở SK-156); ghép ý gap 1 ở `02` ý 1, `03` ý 1 (không hoà): chỉ soát khi chạm đoạn đó.
- Đổi dạng Chơi, thứ tự/tên/số bài; đổi ngưỡng rubric.
- Discoverer: SK-168.

## Tiêu chí nghiệm thu
**Bước 0**
- [ ] Thảo luận có bảng mọi dòng nợ ở Phạm vi (`file:dòng` · việc · đề xuất · ảnh cần), I, J và designer đề xuất; pm chốt từng dòng (sửa / nhận lại có lý do) ở Quyết định trước vòng 1.

**Nội dung**
- [ ] `trai-dat-dang-nong-len/04`: không câu, lựa chọn hay `explanation` nào nói con vật tự đổi thân để thích nghi trong đời nó (grep "grow thicker", "grows", "to keep warm" ở chữ bé nghe; tester đọc cả bài); q4 có `version` HEAD + 1.
- [ ] `trai-dat-dang-nong-len/08` q5 hỏi theo chiều tích cực (giữ hay phục hồi đầm lầy than bùn), không kịch bản phá; `version` HEAD + 1; luật nhạy cảm `_topic.md` đạt.
- [ ] Hình `read_p4` mới tỉ lệ 2 : 3 (hay 4 : 6), tester đếm bóng trên ảnh trong gói; ba dòng `>` và ghi chú `:721` khớp hình; bài 08 w1 đúng hình mới.
- [ ] Mỗi lựa chọn K11 kê ở Phạm vi (I) đã đổi sang lựa chọn có lý (đã dạy, có hình) hoặc có dòng `> K11:` lý do pm nhận; tester kiểm từng dòng, có khoá ảnh.
- [ ] `07` đoạn 5 kết bằng ý chính của đoạn, không bằng mặt trái; `08` có so sánh nước có ga hoặc lý do nhận; `08:224` `rubric_lead_sentence` và `07` `experiment_material_count` = 0 hoặc có dòng miễn đúng tiền tố.
- [ ] `vong-doi-va-sinh-san/08`, `da-dang-su-song/06`: `terms --group scientist --unbold group` ≤ 4, hoặc pm nhận có lý do; không bài Scientist nào tăng K14 (dán bảng trước → sau, cả chế độ mặc định).
- [ ] `di-truyen-va-thich-nghi/06` dòng `[CẦN KIỂM]` dẫn đúng nguồn ếch, bồ công anh (grep "rùa", "turtle" ở dòng đó = 0); `lich-su…/03` ý 3 ghép đúng ô hoặc nhận.
- [ ] Tester chấm đủ K1–K16 `#9/04`, `#9/08` và mọi bài dựng lại; lưới mỗi bài một dòng × 16 cột, ô T có `file:dòng`; 0 T nặng.

**Máy, ảnh, build**
- [ ] `validate` toàn kho 0 lỗi; ở bài đã sửa `age_words_en`, `hint_too_long`, `fact_numbers`, `rubric_*` = 0 trước TTS; `images check` Scientist không tăng lệch khung, `image_small`, `twice_in_run`, `option_and_card`; `same_as` chết 0, chuỗi 0.
- [ ] Ảnh mới chỉ CC0/PD/CC BY hoặc giấy cắt style E, credit đủ, không AI; tester mở bằng mắt từng ảnh.
- [ ] Một bản `run-vi.sh` (khoá SK-166) có dòng PID; số clip mới EN/VI, số clip VI còn cờ; sáu bước build exit 0; hash gói trước → sau.
- [ ] iPhone 16 (tắt tiếng SK-113): `SK167…` chơi trọn `#9/04`, `#9/08` tới Thưởng, fit đoạn đọc 0 tràn, `ContentPackTests`, `KeyPointPicturesTests` xanh; ghi `memory_pressure`, đĩa trước/sau.

**Kết thúc**
- [ ] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng `cho-duy.md` mục 9.
- [ ] Commit một lần, message có `SK-167`; không push. pm cập nhật `autopilot.md` (A5d, A5 gỡ dòng đã trả), `progress-<ngày>.md`.

## Phụ thuộc
- SK-166 commit trước (kiểm `same_as` chết trong `images check`, khoá `run-vi.sh`, số trước, quyết định dòng chuyển về).
- Bước 0 (chỉ đọc) có thể chạy song song với bước 3–4 của SK-166.
- TTS, build tuần tự; một simulator iPhone 16.

## Quyết định đã ghi
- (pm 11/12) Scientist làm trước Discoverer: ít bài hơn (≈10 so ≈30) và có hai lỗi chạm luật nhạy cảm (`q4_fur`, `08` q5) nên đáng trả sớm.
- (pm 11/12, nghiệm thu SK-166) Nhận về đây: 7 câu `multi_choice_single_correct`, nâng ngưỡng `arrange_label_long` Scientist (đã nhận lại 87 nhãn, khỏi sửa chữ; đo EN 42 / VI 46), xem bằng mắt màn một giỏ `openTop` 8, chụp mẫu gốc `same_as` Scientist. `play_message_long` `cac-vi-sao-va-vu-tru/04:242` đã nhận lại ở SK-166 (đo `messages.done` 0 cắt).

## Câu hỏi còn mở
- (→ I) Câu thay cho `04` `q4_fur`, `08` q5; lựa chọn thay cho `01` q5, `03` `q5_fish`, `07` q3; ảnh cần.
- (→ designer) Bố cục `read_p4` 2 : 3 mà vẫn đọc ra "nhiều hơn rõ".
- (→ J) `vong-doi/08`, `da-dang/06` hạ K14 bằng cách nào, hay nhận.

## Thảo luận
