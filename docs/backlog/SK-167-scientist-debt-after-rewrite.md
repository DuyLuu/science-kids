# SK-167 · Nợ nội dung và ảnh Scientist sau viết lại (A5d)

Trạng thái: done · Ngày: 2026-12-11 · Phụ trách: pm (bước 0) → content-editor ×2 (I #9, J các chủ đề khác) ∥ designer → dev (pipeline) ∥ ios-dev (test) → tester · Tester: tester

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
- [x] Thảo luận có bảng mọi dòng nợ ở Phạm vi (`file:dòng` · việc · đề xuất · ảnh cần), I, J và designer đề xuất; pm chốt từng dòng (sửa / nhận lại có lý do) ở Quyết định trước vòng 1.

**Nội dung**
- [x] `trai-dat-dang-nong-len/04`: không câu, lựa chọn hay `explanation` nào nói con vật tự đổi thân để thích nghi trong đời nó (grep "grow thicker", "grows", "to keep warm" ở chữ bé nghe; tester đọc cả bài); q4 có `version` HEAD + 1.
- [x] `trai-dat-dang-nong-len/08` q5 hỏi theo chiều tích cực (giữ hay phục hồi đầm lầy than bùn), không kịch bản phá; `version` HEAD + 1; luật nhạy cảm `_topic.md` đạt.
- [x] Hình `read_p4` mới tỉ lệ 2 : 3 (hay 4 : 6), tester đếm bóng trên ảnh trong gói; ba dòng `>` và ghi chú `:721` khớp hình; bài 08 w1 đúng hình mới.
- [x] Mỗi lựa chọn K11 kê ở Phạm vi (I) đã đổi sang lựa chọn có lý (đã dạy, có hình) hoặc có dòng `> K11:` lý do pm nhận; tester kiểm từng dòng, có khoá ảnh.
- [x] `07` đoạn 5 kết bằng ý chính của đoạn, không bằng mặt trái; `08` có so sánh nước có ga hoặc lý do nhận; `08:224` `rubric_lead_sentence` và `07` `experiment_material_count` = 0 hoặc có dòng miễn đúng tiền tố.
- [x] `vong-doi-va-sinh-san/08`, `da-dang-su-song/06`: `terms --group scientist --unbold group` ≤ 4, hoặc pm nhận có lý do; không bài Scientist nào tăng K14 (dán bảng trước → sau, cả chế độ mặc định).
- [x] `di-truyen-va-thich-nghi/06` dòng `[CẦN KIỂM]` dẫn đúng nguồn ếch, bồ công anh (grep "rùa", "turtle" ở dòng đó = 0); `lich-su…/03` ý 3 ghép đúng ô hoặc nhận.
- [x] Tester chấm đủ K1–K16 `#9/04`, `#9/08` và mọi bài dựng lại; lưới mỗi bài một dòng × 16 cột, ô T có `file:dòng`; 0 T nặng.

**Máy, ảnh, build**
- [x] `validate` toàn kho 0 lỗi; ở bài đã sửa `age_words_en`, `hint_too_long`, `fact_numbers`, `rubric_*` = 0 trước TTS; `images check` Scientist không tăng lệch khung, `image_small`, `twice_in_run`, `option_and_card`; `same_as` chết 0, chuỗi 0.
- [x] Ảnh mới chỉ CC0/PD/CC BY hoặc giấy cắt style E, credit đủ, không AI; tester mở bằng mắt từng ảnh.
- [x] Một bản `run-vi.sh` (khoá SK-166) có dòng PID; số clip mới EN/VI, số clip VI còn cờ; sáu bước build exit 0; hash gói trước → sau.
- [x] iPhone 16 (tắt tiếng SK-113): `SK167…` chơi trọn `#9/04`, `#9/08` tới Thưởng, fit đoạn đọc 0 tràn, `ContentPackTests`, `KeyPointPicturesTests` xanh; ghi `memory_pressure`, đĩa trước/sau.

**Kết thúc**
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng `cho-duy.md` mục 9.
- [x] Commit một lần, message có `SK-167`; không push. pm cập nhật `autopilot.md` (A5d, A5 gỡ dòng đã trả), `progress-<ngày>.md`.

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

### designer (11/12)

**Số chốt: 4 → 6 quả bóng (hộp trái 4, hộp phải 6).** Phiên I giữ đúng số này trong ba dòng `>` của `02`; không có số khác.

- Đã vẽ lại `khi-nha-kinh.learn.read.read_p4` (mẫu `airJars`). Hai hộp cùng cỡ, bóng cùng cỡ (bán kính nhỏ hơn bản cũ để đủ chỗ), hai cột so le. Hộp trái hai hàng, hộp phải ba hàng nên cột bóng cao hơn thấy ngay, không cần đếm. Nền ửng cam sau hộp phải giữ nguyên. Không nét viền, màu từ kit (`co2`, `jar`), không chữ, không số.
- Xem trước: `/Users/buiduyluu/Documents/personal/science-kids/content/images/own/trai-dat-dang-nong-len/khi-nha-kinh.learn.read.read_p4.jpg` (nguồn SVG: `design/illustrations/trai-dat-dang-nong-len/svg/khi-nha-kinh.learn.read.read_p4.svg`; sinh từ `design/illustrations/trai-dat-dang-nong-len/bai2.mjs`, hàm `p4`, chạy `node design/illustrations/trai-dat-dang-nong-len/bai2.mjs --repo read_p4`). Không chạy build, không commit.
- Lệch cần báo: hình trong repo trước đó là **2 → 3** quả (tỉ lệ 1,5), không phải 2 → 7 như brief `02:196` ghi (SK-156 designer 10/12 ghi "vẽ lại" nhưng mã chưa đổi). Số 4 → 6 giờ cũng là 1,5 lần, đúng tỉ lệ thật. Dòng `02:721` ("hai hộp hai, ba quả bóng, giữ") và brief `02:196` ("hai quả", "bảy quả") đều cần sửa thành bốn và sáu; `alt` ("few balls / many balls") vẫn đúng, giữ. Vùng của content-editor, em không sửa.
- Bài 08 w1: hình câu hỏi `image.brief: Dùng lại hình read_p4` (`08:54`) mượn qua `same_as`, tự lấy hình mới, không cần đổi khoá; app ẩn hình này nên không ảnh hưởng người chơi. Bốn lựa chọn w1 (`w1_more/less/same/gone`) là hình riêng trong `bai78w.mjs` (3 · 1 · 2 · 0 quả, cỡ bóng khác), không mượn `read_p4`; các lựa chọn này không cần vẽ lại vì không so với hộp 4 → 6. Nếu phiên I muốn w1 nói bằng đúng số 4 và 6 thì báo em đổi `B3/B1/B2`.
- `03/01/05/06/07` cũng có "Dùng lại hình `read_p4`" nhưng là `read_p4` của chính bài đó, không liên quan.
- Còn lại: chưa làm bảng ảnh cho lựa chọn/thẻ phiên I đổi (chờ danh sách khoá từ phiên chính). Dev cần chạy `build` để gói nhận JPG mới.

### content-editor J (11/12)

**Giới hạn phiên:** phiên này không có shell, nên không chạy được `validate`, `terms`, `--unbold group`; không có bảng K14 trước → sau. Phiên chính chạy giúp (mục "Việc nhờ phiên chính").

| Dòng nợ | Việc đã làm | Trạng thái |
| --- | --- | --- |
| `cac-vi-sao-va-vu-tru/04` q4 · `08` q3 · `da-dang-su-song/04` q4 · `he-mat-troi-va-trong-luc/03` q3 · `trai-dat-chuyen-dong/04` q2 · `06` q3 | `instruction` → "Pick the right answer or answers." / "Em chọn đáp án đúng (có thể nhiều hơn một)." Cố ý giữ `multi_choice` (bốn lựa chọn hình hay chữ, ẩn số đáp án đúng); không đổi lựa chọn, đáp án, điều hỏi nên `version` giữ 1, có dòng `> version giữ 1 (SK-167)` dưới `instruction`. Chữ "Chọn tất cả" biến mất nên `multi_choice_single_correct` phải về 0 ở sáu câu này (chờ máy xác nhận). | Xong, chờ `validate` |
| `di-truyen-va-thich-nghi/06:176` | Dòng `[CẦN KIỂM]` bỏ nguồn rùa biển (NOAA, USFWS), dẫn Britannica "Frog", ADW "Rana temporaria", Froglife "Common frog" cho ếch; Britannica "Dandelion", Kew "Taraxacum officinale" cho bồ công anh. Số trong dòng khớp chữ đoạn một (không đổi). | Xong. Grep "rùa", "turtle" ở dòng 176 = 0 |
| `lich-su-trai-dat-va-su-song/03` ý 3 | Đổi hai từ: "In rocks all over the world" → "In faraway rocks" (VI: "Ở những nơi xa nhau, …"). Thêm từ chung "faraway" với câu đầu đoạn năm: chung faraway, same, order = 3 (trước 2). Không thêm từ chung với đoạn khác. `_topic.md` không chép ý chính, không sửa. Ý chính đổi chữ nên clip TTS ý chính cần sinh lại. | Xong, chờ `validate --key-points` đo lại khoảng cách |
| `vong-doi-va-sinh-san/08` K14 `--unbold group` 7 | **Nhận, không sửa.** Lý do: bài capstone dùng `drought` (đoạn ba, q3, ghi chú Chơi), `coral`, `habitat`, `albatross`, `calf`, `herd` ở nhiều chỗ; mỗi từ là tên con vật hay hiện tượng quen, đứng trong ví dụ và lựa chọn của q2, q3, q4, thẻ Chơi. Thay `drought` bằng lời thường ("a long dry spell") phải đổi chữ ở đoạn ba, q3 (câu hỏi và thẻ), `read_think` và hai dòng `[CẦN KIỂM]` cùng ảnh; đổi `habitat` (bẫy q2 từ Explorer) hay `species`, `endangered` (Discoverer, đã học) làm hỏng thiết kế câu hỏi. Chạm quá nhiều chỗ, không rẻ, và không đo lại được khi không có máy. Bốn từ in đậm đã đúng trần 4; phần dư 3 là từ đã học hay tên vật quen. | Nhận, pm chốt |
| `da-dang-su-song/06` K14 5 | **Nhận, không sửa** (chưa mở sửa vì không đo được số trước → sau, dễ sửa mà K14 không giảm hay làm lệch `--key-points`). Đề nghị: phiên sau có `terms --unbold group` mở file, liệt kê 5 từ, hạ các từ không in đậm nào thay được bằng lời thường. | Nhận, ghi nợ |
| `rubric_term_ceiling`, `rubric_lead_sentence` ngoài #9 (`vong-doi/01`, `da-dang/01`, `04`, `06`, `08`, `he-mat-troi/04`, `khi-hau/03`, `cac-vi-sao/01`) | **Chưa sửa.** Đây là sửa đoạn đọc (ảnh hưởng TTS, key points, ghép ý chính), cần máy đo từng dòng; làm không có `validate` thì dễ sinh lỗi mới. Giữ ghi nhận cho phiên có máy. | Nhận lại |

**Việc nhờ phiên chính:**
1. `validate` các thư mục `cac-vi-sao-va-vu-tru`, `da-dang-su-song`, `he-mat-troi-va-trong-luc`, `trai-dat-chuyen-dong`, `di-truyen-va-thich-nghi`, `lich-su-trai-dat-va-su-song` với `--min-app-version 0.4.0 --key-points`; xem `multi_choice_single_correct` còn không, và bảng ý chính của `lich-su…/03` (ý 3 phải ghép đoạn năm, không `same_best_group`).
2. `terms --group scientist` và `--unbold group`, dán bảng trước → sau (kỳ vọng không đổi vì không sửa chữ đọc ngoài ý chính ba của `lich-su…/03`).

**`[CẦN KIỂM]` mới:** không có so sánh mới. Dòng nguồn ếch, bồ công anh ở `di-truyen-va-thich-nghi/06:176` đã đổi nguồn (nguồn chưa mở, người có chuyên môn xem lại).

**Khoá ảnh cần:** không.

### content-editor I (11/12)

**Giới hạn phiên:** phiên này không có shell, nên không chạy được `validate` (kể cả `--key-points`), `terms`. Tôi đếm tay số từ, ký tự các câu đã đổi (EN ≤ 245, VI ≤ 245; câu mười lăm từ ở `01` p2 có dòng K6 trích câu). Cần phiên chính chạy: `cd tools/content-cli && npm run validate -- ../../content/scientist/trai-dat-dang-nong-len --min-app-version 0.4.0 --key-points`, kỳ vọng 0 lỗi, `rubric_*` = 0, `multi_choice_single_correct` = 0, `experiment_material_count` = 0.

**Bảng sửa** (dòng là dòng gần đúng sau sửa; `version` = số mới)

| file:dòng | Đổi gì | Khoá ảnh cần | `version` |
| --- | --- | --- | --- |
| `02-khi-nha-kinh.md:133, :196, :199, :200, :721` | Ba dòng `>` và brief `read_p4` đổi sang bốn và sáu quả bóng; ghi chú dev `:721` đổi theo; `alt` giữ | không (designer đã vẽ 4 → 6) | giữ |
| `01-nhien-lieu-hoa-thach.md` `read_p2` (câu cuối) | "harder, blacker coal" → "soft brown coal, then black coal, then shiny coal" để thẻ Chơi "Soft brown coal", "Black coal", "Hard shiny coal" có trong đoạn (K10); thêm dòng K6 trích câu 15 từ | không | giữ (chỉ đổi lời) |
| `01` q5 `q5_growing` | "Ferns grow inside coal today" (vô lý) → "Coal is made from crushed rock" | `01 q5.q5_growing`: đống đá xám vụn cạnh cục than | 2 |
| `01` q5 `q5_drawn` | "Someone drew leaves on it" (vô lý) → "Coal formed from tiny sea life" (đã dạy ở p3: dầu, khí từ sinh vật biển) | `01 q5.q5_drawn`: phù du chìm xuống đáy bùn (khác `read_think_plankton`) | 2 |
| `03-bang-tan-nuoc-bien-dang.md` q5 `q5_fish` | "More fish swam in the sea" → "The Moon pulled the sea higher" (đã dạy ở *Hệ Mặt Trời và trọng lực* bài 5) | `03 q5.q5_fish`: Mặt Trăng tròn to trên biển, mặt nước hơi nhô | 3 |
| `04-sinh-vat-khi-trai-dat-nong-len.md` `read_p5` (câu cuối) | "many bleached corals recover" → "the algae return and many corals recover" để thẻ Chơi "Algae move back in" có trong đoạn (K10); giữ thẻ, giữ hình | không | giữ |
| `04` q4 `q4_fur` (`:505` cũ) | **Viết lại theo chọn lọc nhiều thế hệ**: "Over years, more are born with thick fur" / "Qua nhiều năm, nhiều con sinh ra lông dày"; feedback "Thick fur helps in the cold. In a warmer world, living things move to cooler places." Không câu nào nói con vật tự đổi thân trong đời nó | `04 q4.q4_fur`: cáo mẹ và hai cáo con, đều lông dày (giấy cắt) | 2 |
| `04` q1 `q1_float` | "They float to the top" → "They swim away to cooler water" (ý bé hay nghĩ san hô là con vật bơi được; feedback: bám chặt vào rạn) | `04 q1.q1_float`: hai cụm san hô, một ở nước ấm cam, một ở nước mát xanh, cách nhau quãng nước trống | 2 |
| `04` q3 `q3_wing` | "wing" (lấp chỗ) → "climate" (đã học ở *Khí hậu trên Trái Đất*) | `04 q3.q3_wing`: đồng cỏ dưới nắng, mây, mưa nhẹ (không bướm) | 2 |
| `06-nang-luong-tu-gio.md` q4 (`:407`) | `instruction` → "Pick the right answer or answers." / "Em chọn đáp án đúng (có thể nhiều hơn một)." Cố ý giữ `multi_choice` một đáp án (`_topic.md` Lộ trình) | không | giữ |
| `07-nang-luong-tu-dong-nuoc.md` `read_p5` (câu cuối) | "…and the river below changes" → "…but rain keeps it full" để đoạn kết bằng ý chính (mưa làm đầy, vòng nước không dừng); câu đầu giữ nên ghép ý chính ba không đổi | không | giữ |
| `07` q3 `q3_current`, `q3_puddle` | `current` → `stream` (p1), `puddle` → `ripple` (p3): chữ đã có trong đoạn | `07 q3.q3_current`: dòng suối nhỏ giữa hai bờ cỏ; `07 q3.q3_puddle`: gợn tròn nhỏ lan trên mặt nước phẳng | 2 |
| `07` q5 `q5_same` | "…because water is water" → "…because it is one hill" (feedback dùng p2: sườn dốc làm nước nhanh hơn) | không (hình, `alt` giữ) | 2 |
| `07` thí nghiệm `exp` (`:313`) | Bỏ `ruler` (và `exp_ruler`); bước hai "just above the heap", bước năm "as high as your shoulder", `adult` "hold the tray steady"; còn bốn món. `_topic.md` Lộ trình cũng sửa | `exp.exp_s2`, `exp.exp_s5`: bỏ cây thước khỏi hình; bỏ icon `ruler` khỏi bài | `exp` 2 |
| `08-rung-va-bien-giu-carbon.md:54-56` w1 | `alt` chép lại ("few balls / many balls"); chữ w1 không nhắc số quả nên bốn lựa chọn 3 · 1 · 2 · 0 giữ nguyên | không | giữ |
| `08` `read_p2` | Thêm so sánh nước có ga: "Some gas mixes into cold seawater, like gas in a fizzy drink." | không | giữ |
| `08:224` `read_p5` câu đầu | "Carbon sinks can grow again." → "Nature's carbon stores can grow again." (bỏ thuật ngữ mới khỏi câu đầu; khớp câu hỏi trục) | không | giữ |
| `08` q5 | **Đổi sang chiều tích cực**: "A peat bog stays wet all year. What happens to its carbon?" Đáp án đúng `q5_locked` "It stays locked in the mud for ages"; `q5_air` thành lựa chọn sai "It rots fast and goes into the air"; bỏ "drain" | cả năm hình: `08 q5` (câu), `q5.q5_air`, `q5.q5_locked`, `q5.q5_coal`, `q5.q5_water`: cùng đầm lầy ẩm (mẫu `wetBog`, thay `drainedBog`), không mương, không đất nứt | 2 |

**Không làm / nhận lại, có lý do:**
- `02` ghép ý gap 1 (ngoài phạm vi).
- `_topic.md` Misconceptions, Lộ trình: ý chính không đổi nên không sửa, trừ dòng `ruler`.
- `04` q4 đáp án sai "Over years, more are born with thick fur": rủi ro còn lại là bé cho rằng "thích nghi qua nhiều năm" là đúng. Đã chọn vì feedback nói rõ lông dày có ích khi lạnh, còn nơi ấm hơn thì sinh vật dời đi; nếu tester thấy mơ hồ thì thay bằng "Plants moving to flat, hot land" (đề nghị tester SK-156).
- Không thêm "We can" nào ngoài ô cuối `08` p5; không tên nước; không số mới trong chữ bé đọc.

**`[CẦN KIỂM]` mới (đã ghi dưới khối tương ứng):**
1. `04` q4 `q4_fur`: lông dày có lợi ở nơi lạnh; chọn lọc qua nhiều thế hệ (Royal Society of Biology; Met Office Education).
2. `03` q5: thuỷ triều lên xuống theo ngày, không đổi mực nước biển cả năm (NOAA Ocean Service, "What causes tides?").
3. `08` `read_p2`: so sánh nước có ga cho khí hoà tan trong nước lạnh (NOAA Ocean acidification; NASA Earth Observatory "The ocean's carbon balance").
4. `08` q5: đầm lầy than bùn ngập nước, phân huỷ chậm, giữ các-bon (viết lại dòng cũ; IUCN, UNEP).

**Cho designer:** 14 khoá ảnh ở cột 3 (hai khoá `exp_s2`, `exp_s5` chỉ bỏ cây thước). `drainedBog` đổi tên `wetBog`; grep `same_as` khoá `08 q5.*` trước khi bỏ.
**Cho dev:** `version` mới ở bảng (01 q5 · 03 q5 · 04 q1, q3, q4 · 07 q3, q5, `exp` · 08 q5); năm đoạn đọc đổi lời cần sinh lại clip (`01` p2, `04` p5, `07` p5, `08` p2, p5); `07` đổi ghi chú dev `material_ids` bỏ `ruler`.

### designer phần 2 (11/12)

Đã vẽ lại 15 hình (13 khoá của phiên I, cộng `exp_s3` vì cũng có cây thước, cộng `08 q5` hình câu). Mở bằng mắt từng hình, JPG ở `content/images/own/trai-dat-dang-nong-len/<khoá đầy đủ>.jpg`, SVG ở `design/illustrations/trai-dat-dang-nong-len/svg/`. Giấy cắt style E, không nét viền, không chữ, không số; màu từ kit. Mã: `bai1.mjs` (01), `bai3.mjs` (03), `bai4.mjs` (04), `bai7.mjs` (07), `bai8.mjs` (08). Không chạy build/tts, không commit. Chạy lại một hình: `node design/illustrations/trai-dat-dang-nong-len/bai<N>.mjs --repo <khoá>`.

`grep same_as` trên cả chủ đề: không khoá nào trong bảng là gốc của `same_as` hay "Dùng lại hình", nên không bỏ hay đổi tên khoá nào. Chữ bé nghe (`label`, `feedback`, đoạn đọc) tôi không so; bảng chỉ so `alt`, vì các `alt` mới đã nằm trong brief của phiên I và khớp hình. Phiên I tự rà xem chữ bé nghe có nhắc chi tiết hình cũ không (cây thước, bướm, đường mương, đất nứt, đàn cá).

| Khoá (chủ đề `trai-dat-dang-nong-len`) | Ảnh mới | `alt` (EN / VI, theo brief) | Ảnh cũ tả gì (để dev/tester biết chữ nào lỗi thời) |
| --- | --- | --- | --- |
| `01 q5.q5_growing` | đống đá xám vụn có góc cạnh xếp tầng, cạnh một cục than đen | A pile of crushed grey rock beside a lump of coal / Đống đá xám vụn cạnh một cục than | cục than có dương xỉ mọc lên |
| `01 q5.q5_drawn` | nước biển bốn bậc xanh, chấm phù du xanh lục vàng chìm xuống lớp bùn nâu ở đáy, Mặt Trời nhỏ trên góc (mẫu `oilSea` giai đoạn `sink`) | Tiny sea life sinking onto a muddy seabed / Sinh vật biển tí hon chìm xuống đáy biển có bùn | cục than có lá vẽ trắng và cây bút chì |
| `03 q5.q5_fish` | Mặt Trăng tròn to màu kem treo thấp trên nền trời chàm, mặt biển phía dưới nhô thành một gò | A big full moon over the sea / Mặt Trăng tròn to trên biển | đàn cá bạc trong biển |
| `04 q4.q4_fur` | cáo mẹ và hai cáo con đứng một hàng, cả ba có lớp lông xù dày ở lưng, đuôi, ngực | A mother fox and two cubs, all with very thick fur / Cáo mẹ và hai cáo con, đều lông rất dày | một con cáo lông dày |
| `04 q1.q1_float` | hai nửa cùng bờ cát: trái nước ửng cam có một cụm san hô cành, phải nước xanh mát có một cụm cùng kiểu, giữa là quãng nước trống | One coral in warm water and one in cool water / Một cụm san hô trong nước ấm và một cụm trong nước mát | một cụm san hô lơ lửng giữa nước |
| `04 q3.q3_wing` | đồng cỏ, Mặt Trời vàng, một đám mây, bảy giọt mưa mảnh, không bướm | Meadow with sun, cloud and light rain (brief; `alt` chưa ghi trong file, phiên I thêm nếu thiếu) | một cánh bướm cam đốm đen |
| `07 q3.q3_current` | dòng suối hẹp uốn qua hai bờ cỏ xanh, có dải sáng giữa dòng | (theo brief) A small stream between grassy banks / Dòng suối nhỏ giữa hai bờ cỏ | dải nước rộng chạy ngang nền xanh nhạt (giống sông) |
| `07 q3.q3_puddle` | mặt nước phẳng với bốn vòng gợn tròn lan ra từ một điểm | (theo brief) Round ripples on still water / Gợn tròn lan trên mặt nước phẳng | vũng nước nhỏ trên đất nâu |
| `07 exp.exp_s2` | cốc "treo" ngay trên đống gạo; bỏ cây thước | alt giữ | có cây thước dựng bên phải |
| `07 exp.exp_s3` (thêm, cũng có thước) | cốc nghiêng rót, gạo văng; bỏ thước | alt giữ | có thước |
| `07 exp.exp_s5` | cốc nghiêng rót từ trên cao, hơi nước mờ; bỏ thước | alt giữ | có thước thấp |
| `08 q5` (hình câu, app ẩn) | đầm lầy ẩm phủ rêu xanh, nâu đỏ, ba vũng nước sẫm (mẫu `wetBog`) | A wet, mossy peat bog with dark pools / Đầm lầy than bùn ẩm phủ rêu, có vũng nước sẫm | nửa ẩm nửa khô, đất nứt, cọc gỗ |
| `08 q5.q5_air` | cùng đầm lầy (khung tròn), bốn quả bóng xám xanh bay lên, một khúc gỗ mục trên rêu | Grey-blue gas balls rising from a wet bog / Bóng khí xám xanh bay lên từ đầm lầy ẩm | nửa khô nứt, bóng bay lên |
| `08 q5.q5_locked` | mặt cắt: rêu xanh trên, lớp than bùn nâu dưới, bốn quả bóng nằm yên trong lớp nâu | Grey-blue balls lying still inside wet peat / Bóng khí xám xanh nằm yên trong than bùn ẩm | nửa khô nứt, bóng nằm sâu |
| `08 q5.q5_coal` | cùng đầm lầy, một mảng đen bóng như than nằm giữa rêu | A shiny black patch in the wet moss / Mảng đen bóng giữa lớp rêu ẩm | mảng than trên đất khô nứt |
| `08 q5.q5_water` | cùng đầm lầy, một dòng nước nhỏ trong chảy ngang qua rêu ra phía phải, không mương thẳng | A thin stream of water flowing out of the bog / Dòng nước nhỏ chảy ra khỏi đầm lầy | dòng nước chảy xuống từ cọc giữa đất nứt |

Để ý khi tester mở ảnh:
- `04 q4_fur`: lông xù dựng bằng các mảng tròn nên mặt hơi "búp bê"; đọc ra "lông dày" tốt, nhưng nếu muốn cáo mềm hơn thì cần kit cáo mới (ngoài phạm vi).
- `04 q1_float`: hai nửa cắt thẳng ở giữa, không đường ngăn; nước ấm bên trái ra màu nâu đục ở đáy (bảng màu `reefWater`). Hai cụm cùng một kiểu để bé hiểu "cùng cụm, đã dời sang".
- `04 q3_wing` đã đổi từ "wing" sang "climate": khoá giữ nguyên, nội dung là đồng cỏ có nắng và mưa; không còn gì liên quan đến cánh.
- `08` các lựa chọn là hình vuông có khung tròn do app cắt (`opt`), JPG là 820x1024; phần trời trên đầm lầy để trống làm chỗ cho bóng khí bay lên.
- Hàm cũ `bog(...)` (nửa ẩm nửa khô) còn trong `bai8.mjs` nhưng không còn ai gọi, thay bằng `wetBog`.
- `read_p4` bài 02 đã báo ở mục `designer (11/12)` phía trên.

### dev (11/12)

Phiên dev, trước build; không build, không commit. Log và script ở `/private/tmp/claude-501/s/235946646309/scratchpad/S167/` (`run-en.sh`, `progress.txt`, `tts-en-*.log`, `tts-vi-*.log`, `val_before.txt`, `val_after2.txt`, `terms_*.txt`).

**1. Ngưỡng `arrange_label_max_chars` Scientist: EN 22 → 44, VI 21 → 48.**
- Đổi ở `content/rules.json` (chỉ khối `scientist`; Discoverer giữ 22 / 21). Số đo: quét `SK116` trên iPhone 16 (SK-166), 87 nhãn vượt đều hiện trọn, dài nhất EN 42 / VI 46 (`validate` hiện đo lại đúng 42 / 46 ở `cac-vi-sao-va-vu-tru/08` `arrange_sun_earth`).
- Lý do chọn 44 / 48: chỉ đệm 2 ký tự (~5%). Ngưỡng càng xa số đo thật thì càng mất tác dụng cảnh báo, mà 42 / 46 là mức đã được nhìn bằng mắt trên máy; thẻ mới dài hơn thì `SK116` quét lại. Không dùng 50 / 55 vì vùng 47–55 chưa ai đo.
- `arrange_label_long` Scientist: **87 → 0** (trước là số `validate` với ngưỡng 22 / 21 trên cây làm việc hôm nay; trùng 87 của SK-166).
- Test: `tools/content-cli/test/rules.test.ts` (hằng `SK116_SCIENTIST`, khớp `rules.json`), `test/age-rules.test.ts` (test cũ chuyển sang Discoverer; test mới "SK-167": 42 / 46 và 44 / 48 không báo, 45 hoặc 49 báo có số, nhãn 26 ký tự Scientist hết báo nhưng Discoverer vẫn báo). Mô tả khoá trong `schema/rules.schema.json` cập nhật. `npm run typecheck` sạch; test non-audio **790 / 790 pass** (`audio-opus` chạy riêng, không chạy lượt này, không đổi).
- Ảnh hưởng app: không (ngưỡng chỉ ở `validate`; `iOS` không đọc `arrange_label_max_chars`; `SK116ArrangeLabelsUITests` có số riêng của nó, ios-dev tự đối chiếu).

**2. A1 `validate`.** `validate content --min-app-version 0.4.0` toàn kho: **0 lỗi, 434 cảnh báo**. Scientist (`--key-points`): 98 → **91** dòng đỏ (đã tính cả ngưỡng mới; mốc trước chạy `git archive HEAD` với `rules.json` mới).

| Mã | Trước (HEAD) | Sau |
| --- | --- | --- |
| `arrange_label_long` | 87 | **0** (ngưỡng mới) |
| `multi_choice_single_correct` | 7 | **0** |
| `rubric_lead_sentence` | 6 | 5 (`08:224` hết; còn `cac-vi-sao-va-vu-tru/01:162`, `da-dang-su-song/04:183`, `06:183`, `vong-doi-va-sinh-san/01:192`, `:201`) |
| `experiment_material_count` | 2 | 1 (`07` hết; còn `lich-su-trai-dat-va-su-song/05:337`) |
| `rubric_term_ceiling` | 5 | 5 |
| `md_needs_check` | 76 | 76 |
| `play_message_long` | 1 | 1 (nhận ở SK-166) |
| `age_words_en` | 1 | 1 (`cac-vi-sao-va-vu-tru/05:600`, cũ) |
| **`alt_words_en` (mới)** | 0 | **2** |

- `multi_choice_single_correct` Scientist 0; `experiment_material_count` và `rubric_lead_sentence` ở `#9/07`, `#9/08` 0.
- **Việc cho content-editor (→ I):** hai cảnh báo mới do phiên I, `alt.en` 11 từ (trần 10): `trai-dat-dang-nong-len/01-nhien-lieu-hoa-thach.md:537` (`q5.q5_growing`, "A pile of crushed grey rock beside a lump of coal") và `04-sinh-vat-khi-trai-dat-nong-len.md:509` (`q4.q4_fur`, "A mother fox and two cubs, all with very thick fur"). Rút còn ≤ 10 từ (từ có gạch nối tính hai) ở `alt` và brief; `alt` chỉ có trong gói ảnh nên không cần TTS lại. Cho tới đó `rubric_*` của `#9` = 0 nhưng `alt_words_en` chưa 0 (tiêu chí "`alt`… = 0 trước TTS" chưa đạt hẳn; `alt` không có tiếng).
- Ghép ý chính `lich-su-trai-dat-va-su-song/03` (`--key-points`): ý 3 → ô 5, 4 điểm [0, 1, 1, 0, 4] (4 từ chung: faraway, hold, same, order), ô kế cao nhất 1 điểm; không có `same_best_group` nào trên toàn Scientist.

**3. A2 `terms --group scientist`** (trước = `git archive HEAD content`, sau = cây làm việc): không bài nào đổi số.

| Chế độ | Bài vượt trần 4, trước | Sau | Bài tăng |
| --- | --- | --- | --- |
| mặc định | 5 | 5 | 0 |
| `--unbold group` | 17 | 17 | 0 |

So từng bài 67/67: số K14 máy giống hệt ở cả hai chế độ. `#9` mặc định: 01 4 · 02 3 · 03 4 · 04 1 · 05 2 · 06 4 · 07 3 · 08 3 (≤ 4). `vong-doi-va-sinh-san/08` (7) và `da-dang-su-song/06` (5) nhận lại như phiên J ghi, không đổi.

**4. A3 `images check`:** chưa chạy (chờ designer, theo yêu cầu). Ghi chú khi chạy: `read_p4` đã là JPG 4 → 6 (designer); 15 hình `#9` đã có JPG mới.

**5. TTS.**
- Trước khi chạy: `pgrep -x xcodebuild` rỗng, không tiến trình TTS/`run-vi`. Dọn một thư mục thừa trong build (git bỏ qua): `content/.build/json/scientist/he-mat-troi-va-trong-luc/scientist/` (bản `import` chép nhầm ngày 08/12) vì nó chặn `import` ("không phải đầu ra của import").
- `import content/scientist --min-app-version 0.4.0` exit 0, rồi EN theo bảy chủ đề (`#9`, `cac-vi-sao`, `da-dang`, `he-mat-troi`, `trai-dat-chuyen-dong`, `di-truyen`, `lich-su`): 16:45 → 16:46. **EN: 34 clip mới** (33 ở `trai-dat-dang-nong-len`, 1 ở `lich-su-trai-dat-va-su-song/03` ý chính 3); cache EN 33 919 → 33 953. Sáu `instruction` "Pick the right answer or answers." không có clip (không phải chữ Spoken): 0 clip mới ở sáu chủ đề kia.
- **VI: một bản `run-vi.sh`, PID 67776**, 16:46:51 → 17:01:28 (`#9` 820 s, `lich-su` 56 s, năm chủ đề còn lại 1 s mỗi chủ đề), `VIDONE`, mọi chủ đề exit 0. **VI: 36 clip mới** (35 ở `#9`, 1 ở `lich-su/03`); cache VI 33 751 → 33 787.
- **Cờ VI còn lại: 6 clip mới còn cờ** (đều ở `#9`: đoạn 01 p2 "Ngày xưa, dương xỉ và cây khổng lồ…", nhãn "gợn sóng", `07` p3 "Gợn sóng là sóng tí hon…", `08` p2 "Biển hút khí các-bô-níc…", `08` p5 "Kho các-bon của thiên nhiên…", `08` q5 "Một đầm lầy than bùn luôn ẩm ướt…"). Tự kiểm tìm lại seed cho 120 clip đầu ở `#9`, đổi được 13 seed. Tổng cờ còn lại: `#9` 109, `lich-su` 66 (1 clip mới đổi seed, hết cờ), `cac-vi-sao` 67, `da-dang` 80, `he-mat-troi` 66, `trai-dat-chuyen-dong` 105, `di-truyen` 41 (mấy chủ đề này không đổi, số cũ).
- `tools/content-cli/tts-vi/variants.json` thêm 334 dòng (biến thể seed đã chọn), cần đi cùng commit.
- Ghi chú máy: `loanword` "fennec" (`di-truyen/03`) là cảnh báo cũ.

**6. Việc còn lại cho phiên chính:** (a) content-editor rút hai `alt` ở mục 2; (b) designer xong thì `images check content/images/*/*/` Scientist (lệch khung, `image_small`, `twice_in_run`, `option_and_card`, `same_as` chết/chuỗi); (c) nếu `alt` hay chữ bé nghe đổi lần nữa thì chạy lại `import` + EN + một bản `run-vi.sh` (cache nên chỉ sinh clip mới); (d) `build` 6 bước (gói trước **`1196abd6afcb`** phẳng / **`d0637825415c`** tách). Lệnh dựng sẵn: `S167/run-en.sh` (import + EN bảy chủ đề) và `tools/content-cli/scripts/run-vi.sh <thư mục tiến độ> scientist/<chủ đề>…`.

**File dev đã sửa:** `content/rules.json`, `tools/content-cli/schema/rules.schema.json`, `tools/content-cli/test/rules.test.ts`, `tools/content-cli/test/age-rules.test.ts`, `tools/content-cli/tts-vi/variants.json` (do TTS), cộng cache `content/.audio` và `content/.build/` (git bỏ qua).

### dev build (11/12)

- Trước khi chạy: `pgrep -x xcodebuild` rỗng, không có TTS/`run-vi`. Sau khi phiên chính rút hai `alt`: chạy lại `import` + EN + một bản `run-vi.sh` (PID 1475, 17:04, 0 clip mới EN/VI vì `alt` không có tiếng) để JSON trong `content/.build/tts` có `alt` mới.
- Build phẳng lần đầu exit 1 (18 hình tự vẽ mới chưa có trong `content/.images`); chạy `images fetch content/images/scientist/trai-dat-dang-nong-len/*.json` (exit 0, 0 lỗi, 17 hình tự vẽ xử lý mới) rồi build lại.
- Sáu bước đều **exit 0** (`S167/build-progress.txt`, ALLDONE 18:05:04): build phẳng 48 s, `--split` 46 s, `publish --dry-run` 39 s (54 709 file, 479,3 MB, 502 531 172 byte, không upload), `check-pack` phẳng 1 212 s, `check-pack` remote 1 793 s, `check-bundle` 350 s. Ảnh webp trong gói phẳng: 5 705.
- **Hash gói** (`content_version`): phẳng `1196abd6afcb` → **`1659dd5b3ebc`**; tách `d0637825415c` → **`e238fb3d87db`**.
- Thời gian máy: 17:05 → 18:05. Không commit.

### ios-dev (11/12)

Phiên ios-dev, không chạy simulator; một lượt `build-for-testing` (generic iOS Simulator). Không commit.

**1. UI test mới `apps/ios/ScienceKidsUITests/SK167ScientistDebtUITests.swift`** (đọc mọi khoá, đáp án, chữ từ gói; tắt tiếng qua `SKApp.make()`; mở bài bằng `-SKOpenLesson`, `PlayDrag.probe`, Reduce Motion, như SK110/SK164):
- `testPackRebuiltForSK167` (không mở app): dấu SK-167 trong gói phẳng `1659dd5b3ebc`: `#9/04` q4 `version` 2, `q4_fur` "Over years, more are born with thick fur" (sai), không dòng chữ bé nghe nào khớp `grows? thick|grow thicker|to keep warm`; `q1_float` mới, q3 `version` 2, p5 "the algae return". `#9/08` q5 `version` 2 "A peat bog stays wet all year…", đáp án `q5_locked`, không chữ "drain"; p2 nước có ga; p5 câu đầu "Nature's carbon stores can grow again." `#9/01` p2 ba loại than, q5 `version` 2; `#9/06` q4 `instruction` mới; `#9/07` p5 kết "but rain keeps it full.", không `ruler`, q3 `version` 2. `lich-su/03` ý 3 "Rocks in faraway places…". `sao-hoa` `w3_earth_middle` cùng `asset` với `mat-troi-o-giua` p2 (gốc `same_as` sau SK-166). Gói cũ thì báo "(pack not rebuilt after SK-167?)".
- `testLesson4ToReward`, `testLesson8ToReward`: chơi trọn `#9/04`, `#9/08` từ Khởi động tới Thưởng (`PackPlay.scientistToReward`, Tổng kết đối chiếu gói `checkRecap`). Ảnh câu trước khi trả lời: **`sk167-l4-04-quiz-q4`** (lựa chọn `q4_fur` cáo mẹ và hai cáo con), **`sk167-l8-04-quiz-q5`** (đầm lầy ẩm). Các ảnh khác: `sk167-l4-01-read-vi`, `-02-play`, `-05-open`, `-06-recap1`, `-07-recap2`, `-08-reward` (tương tự `sk167-l8-*`).
- `testMarsWarmupEarthMiddlePicture`: `sao-hoa-co-su-song-khong` Khởi động tới w3, ảnh **`sk167-mars-w3`** có lựa chọn `w3_earth_middle` (in dòng `SK167 w3_earth_middle: label …, frame …`).
- `testChangedParagraphsWithVIFit`: đo fit SK-129 (VI bật, cỡ chữ mặc định, `PackPlay.readFit`) đúng năm đoạn đổi: `#9` 01 p2, 04 p5, 07 p5, 08 p2, 08 p5; mỗi đoạn một dòng `SK102 fit`, tóm tắt `SK102 fit summary, 5 paragraphs` (đính kèm `sk167-fit-summary`); đoạn nào cần cuộn thì fail.

**Đổi chung:** `PackPlay.scientistToReward` (trong `SK102ScientistTopic1UITests.swift`) thêm tham số `quizShots: Set<String> = []`: chụp `<prefix>-04-quiz-<key>` khi lựa chọn đầu của câu đã hiện, trước khi trả lời. Mặc định rỗng nên các test cũ không đổi hành vi.

**2. Fit đoạn đọc.** `SK102 fit summary` có sẵn đo theo cả chủ đề (`SK110ScientistTopic9UITests/testEveryParagraphWithVIFits`, 40 đoạn, hẹp lại bằng `TEST_RUNNER_SK_FIT_LESSONS`). Để lượt máy ngắn, tôi thêm `testChangedParagraphsWithVIFit` đo đúng năm đoạn đổi (khỏi cần biến môi trường). Muốn đo cả bốn bài đã đổi thì thay bằng `-only-testing:ScienceKidsUITests/SK110ScientistTopic9UITests/testEveryParagraphWithVIFits` cộng `TEST_RUNNER_SK_FIT_LESSONS=1,4,7,8` (20 đoạn). Đoạn dài nhất trong năm đoạn: `#9/04` p5 EN 237 / VI 226, `#9/08` p5 EN 228 / VI 244, p2 EN 222 / VI 238 (≤ 245).

**3. Bảng test theo số máy mới: không sửa expectation nào.**
- `KeyPointPicturesTests.table`: chạy bản JS `keyPointPictures` của `reference-engine.mjs` (cùng `leadSentence` của `LessonRecap.swift`) trên mọi bài hiện của gói phẳng `1659dd5b3ebc`: 228 bài, **0 dòng lệch** so với bảng, 181 bài dời = 181 dòng bảng (`moved == table.count` giữ). `lich-su/03` vẫn [2, 3, 5] (ý 3 → đoạn 5, 4 điểm, ô kế 1); `#9/08` vẫn [1, 2, 4] dù câu đầu p5 đổi (ý 1 với p1 6 điểm, p5 2); `#9/01`, `04`, `07` giữ. Script: `/private/tmp/claude-501/s/235946646309/scratchpad/S167ios/kpp.mjs`. `LessonPlayerTests` chỉ chạy trên iOS nên bước Mac không chạy được; tester chạy trong lệnh dưới.
- `ContentPackTests`: không có hash hay số đếm theo gói (chỉ sàn ≥ 34 chủ đề, ≥ 239 bài, số bài từng chủ đề không đổi). Chạy trên Mac (`SKKIT_PORTABLE=1 swift test --filter ContentPackTests`): **16/16 pass** trên gói mới.
- `rules.json` đổi `arrange_label_max_chars` Scientist: app không đọc; `SK116ArrangeLabelsUITests` đọc ngưỡng động từ `rules.json` (chỉ in hiệu chỉnh), không cần sửa.

**4. Build.** `./bootstrap.sh` (XcodeGen sinh lại project, nhận file mới) rồi `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'generic/platform=iOS Simulator' -derivedDataPath build/DerivedData` → **`** TEST BUILD SUCCEEDED **`**, exit 0, không lỗi, không cảnh báo Swift mới (chỉ cảnh báo `appintentsmetadataprocessor` cũ). Trước khi chạy `pgrep` không có `xcodebuild`/TTS. Đĩa trống 50 GiB trước và sau.

**Lệnh cho lượt máy tester** (iPhone 16, một lượt; `pgrep -x xcodebuild` rỗng, không chạy cùng `content-cli build`/`tts`; gói `content/.build/pack` `1659dd5b3ebc`, `pack-split` `e238fb3d87db`):
```
cd apps/ios && ./bootstrap.sh
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,name=iPhone 16' -derivedDataPath build/DerivedData > build/sk167-tester-build.log 2>&1
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,name=iPhone 16' -derivedDataPath build/DerivedData \
  -resultBundlePath build/sk167.xcresult \
  -only-testing:ContentKitTests/ContentPackTests \
  -only-testing:LessonPlayerTests/KeyPointPicturesTests \
  -only-testing:ScienceKidsUITests/SK167ScientistDebtUITests \
  -only-testing:ScienceKidsUITests/SK071OneBasketUITests \
  TEST_RUNNER_SK_MUTE_AUDIO=1 > build/sk167.log 2>&1
grep -E "SK102 fit|SK167 w3_earth_middle|Test (Case|Suite).*(failed|passed)|✘" build/sk167.log
```
- Xem bằng mắt (`xcrun xcresulttool` hoặc mở `build/sk167.xcresult`): `sk167-l4-04-quiz-q4` (cáo lông dày, không chữ nói con vật tự mọc lông), `sk167-l8-04-quiz-q5` (năm hình cùng đầm lầy ẩm, không mương, không đất nứt), `sk167-mars-w3` (hình Trái Đất ở giữa, đúng hình `mat-troi-o-giua` p2), `sk071b-01-start` … `sk071b-10-lid-motion` (màn một giỏ, `openTop` 8: khoảng bong bóng → vành, nắp rơi).
- Muốn ảnh ra thư mục: thêm `TEST_RUNNER_SK_SHOT_DIR=$PWD/build/sk167-shots`.
- Tester ghi `memory_pressure`, đĩa trước/sau theo tiêu chí; `xcrun simctl shutdown` máy sau khi xong.

**Chưa kiểm:** chưa chạy simulator (theo phân công), nên bốn test UI và `KeyPointPicturesTests` chưa có kết quả máy; iPad, iPhone 16e, 16 Pro Max không thuộc lượt này.

**File ios-dev đã sửa:** `apps/ios/ScienceKidsUITests/SK167ScientistDebtUITests.swift` (mới), `apps/ios/ScienceKidsUITests/SK102ScientistTopic1UITests.swift` (`quizShots`).

### tester review (11/12)

Tester, không sửa nội dung hay code sản phẩm, không chạy `build`/`tts`. Chạy đọc: `validate` Scientist `--key-points`, `terms` ba chế độ, `images check` (log ở `/private/tmp/claude-501/s/235946646309/scratchpad/S167/T/`).

**Số máy (chạy thật):**
- `validate content/scientist --min-app-version 0.4.0 --key-points`: **0 lỗi, 89 cảnh báo** = `md_needs_check` 76 + `rubric_lead_sentence` 5 + `rubric_term_ceiling` 5 + `experiment_material_count` 1 (`lich-su/05:337`) + `age_words_en` 1 (`cac-vi-sao/05:600`) + `play_message_long` 1 (`cac-vi-sao/04:242`). `arrange_label_long` 0, `multi_choice_single_correct` 0, `alt_words_en` 0, không `same_best_group`. Khớp số dev.
- K14 trước (`git archive HEAD`) → sau, 67 bài, ba chế độ: **0 bài đổi số**. Mặc định 5 → 5 bài vượt trần; `--unbold off` 3 → 3; `--unbold group` 17 → 17. `#9` mặc định: 01 4 · 02 3 · 03 4 · 04 1 · 05 2 · 06 4 · 07 3 · 08 3. `vong-doi/08` (7) và `da-dang/06` (5) vẫn vượt, J nhận, chờ pm chốt.
- `images check` Scientist: lệch khung 0, `image_small` 0, `image_reused` 0, `option_and_card` 0, `twice_in_run` 0, `same_as` chết 0, chuỗi 0.
- Gói `content/.build/pack` `content_version` **`1659dd5b3ebc`**; không file `.md`/ảnh nào mới hơn manifest.

**Ba dòng `>` và hình `read_p4`:** mở ảnh `read_p4` từ gói (webp, asset `5ae4a560…`): hộp trái **4** bóng, hộp phải **6** bóng, hộp phải có nền cam. `02:133`, `:196`, `:199`, `:200`, `:721` đều nói bốn và sáu; grep "hai quả|bảy quả|two balls|three balls" ở `02`, `_topic.md`: 0 chỗ cũ. `alt` "few balls / many balls" còn đúng. Bài 08 w1 mượn qua `same_as` (app ẩn hình câu).

**Sáu (thực tế bảy) `instruction`:** đổi ở `cac-vi-sao/04`, `08`, `da-dang/04`, `he-mat-troi/03`, `trai-dat-chuyen-dong/04`, `06` (J) và `trai-dat-dang-nong-len/06` (I); mỗi chỗ có dòng `> version giữ 1 (SK-167)`. Grep "Chọn tất cả|Pick all" ở bảy câu này: 0. `#9/04` q4 (hai đáp án đúng) giữ "Pick all the right answers." đúng.

**`di-truyen/06:176`:** nguồn rùa biển đã bỏ, dẫn Britannica, ADW, Froglife, Kew. **Grep "rùa" vẫn ra 1** vì chính dòng ghi "(…không còn nguồn rùa biển)" (tiêu chí "= 0" chưa đạt theo chữ; nội dung đúng). `turtle` 0. Ghi nhẹ: xoá cụm ngoặc đó là hết.

**`lich-su/03` ý 3:** "Rocks in faraway places usually hold fossils in the same order." (10 từ, không thuật ngữ). Gói có đúng câu này (key_points[2], có clip EN và VI). `--key-points`: ý 3 → ô 5, [0, 1, 1, 0, 4]; không hoà.

**Lamarck, `#9/04` (đọc cả bài EN + VI):** grep "grow thicker", "grows", "to keep warm", "thicker fur", "keep warm" trong chữ bé nghe: **0**. Không câu nào nói con vật tự đổi thân trong đời nó. Còn một ý gần: `04:622` (câu mẫu mở) "living things **need** to move to cooler places" (góp ý: "need" nghe có mục đích; đổi "can").

**Luật nhạy cảm `#9` (grep chữ bé đọc, EN + VI):**
- Tên nước: 0 (so danh sách cấm của `_topic.md:232`).
- "We can": chỉ `08:227` (ô cuối, hai câu). `02:146` "We cannot see" là phủ định khác.
- Từ doạ/đổ lỗi ("disaster", "extinct", "blame", "tuyệt chủng", "thảm hoạ"…): 0. Còn `08:135` w3 "A forest that has been cut down can never grow back" (câu sai, đáp án tích cực, không đổ lỗi, nhận) và `03:607` lựa chọn sai "A shore with its trees cleared" (cũ, nhẹ).
- Số trong chữ bé đọc: đoạn Đọc chỉ "about half" (`02:203`, `08:218`, `08:680` câu mẫu). **Nhưng còn số ngoài đoạn Đọc**, luật chữ "trừ about half" đọc nghĩa đen thì lệch: `08:291`, `08:608` "millions of years" (feedback, cũ, `08:608` được viết lại giữ nguyên cụm); `07` "twice a day", "two high tides" (thuỷ triều, `07:75`, `:215`); `03:325/360/381` ("three ice cubes", "half an hour", bước thí nghiệm); `fact` 01:685 "ten-storey", 06:653, 07:822 "three metres". Đề nghị pm làm rõ luật chỉ áp ở đoạn Đọc và câu hỏi, hay cả feedback và thí nghiệm. Không có số trong chữ mới của SK-167.

**`q4_fur` mới ("Over years, more are born with thick fur", đáp án sai): MƠ HỒ, đề nghị thay (lỗi, không chặn).** Lý do:
1. Đáp án sai chỉ vì hướng (lông dày hợp nơi lạnh, nơi nóng thì ngược); bé phải suy hai bước từ kiến thức *Di truyền và thích nghi*, không có trong `#9/04` (đoạn Đọc chỉ nói "cope, move or change habits", không nói thích nghi qua đời). Bé 9–11 vừa học "qua nhiều thế hệ, loài thích nghi" rất dễ chọn "Over years… born with…" vì nghe giống bài đó; bé đúng ở bài Di truyền thì bị phạt.
2. `04:504` feedback ("Thick fur helps in the cold. In a warmer world, living things move to cooler places.") không trả lời đúng điều bé đã chọn: nó nói "lông dày có ích khi lạnh" rồi nhảy sang "dời đi", dễ đọc thành "con vật không thay đổi, chỉ dời đi" (trái với câu một p1 "change habits"). Đây là quan niệm sai mới.
3. Hình: ba con cáo cam, lông dựng bằng mảng tròn; trong app (`sk167-l4-04-quiz-q4`) thẻ cáo nhỏ, nằm giữa khoảng trống lớn, khác ba thẻ kia vẽ kín khung, và **không đọc ra "lông rất dày"** (nhìn như cáo thường, đuôi sọc). Bé "búp bê" không gây hại, nhưng hình không chứng minh chữ.
Đề xuất thay (I chọn): (a) "Plants moving to flat, hot land" (như I đã ghi; đã dạy p3 "cooler places", feedback có "cooler"), hoặc (b) "Fish moving towards the equator" (đối xứng `q4_fish`, đã dạy p3 "towards the poles"; K11: hai lựa chọn không khác đúng một chữ, vẫn đạt vì "the poles" ≠ "the equator"). Cả hai bỏ hẳn chủ đề lông và Lamarck; cần vẽ lại một hình. Nếu pm vẫn giữ `q4_fur`: sửa feedback thành lý do thật ("Fur does not get thicker when the air gets warmer. These animals would more likely move to cooler places.") và vẽ cáo lông dày hơn, đầy khung. Mặc định đề xuất: thay (a).

**Hình 15 + `read_p4` (mở từ gói, 16 ảnh):** khớp chữ, không vật lạ.
- `q1_float`: hai cụm san hô giống hệt, trái nước ấm nâu đục, phải nước xanh, giữa trống; đọc ra "dời sang". Nước ấm màu nâu đục (hơi "bẩn") nhưng không sai nghĩa. Đạt.
- `q4_fur`: xem trên (hình mơ hồ).
- `q3_wing` (đồng cỏ, nắng, mây, mưa), `q5_growing` (đá xám vụn cạnh cục than), `q5_fish` (Mặt Trăng to, biển nhô), `q3_current` (suối), `q3_puddle` (vòng gợn), `exp_s2/s3/s5` (không còn thước; s3 rót thấp, s5 rót cao, khác nhau rõ), hình câu `08 q5` và `q5_air` (khúc gỗ mục, bóng bay lên), `q5_coal`, `q5_water` (dòng nước nhỏ, không mương, không đất nứt): đạt.
- `q5_drawn`: nhiều mảnh xanh hình lá chìm trong nước lẫn hình sao; bé có thể đọc là "lá rụng chìm" hơn là "sinh vật biển". Góp ý designer: dùng chấm tròn, bỏ hình lá.
- `08 q5_locked`: mặt cắt đất nâu, ba hình còn lại là mặt đầm lầy; lựa chọn đúng là thẻ duy nhất khác cảnh (đáp án lộ qua hình), và lớp nâu không ẩm. Góp ý designer: thêm vũng nước sẫm trên mặt, cắt ngang chung cảnh.
- `08` w1 (3 · 2 · 1 · 0 bóng) với `read_p4` (4 → 6): "Nay nhiều hơn" chỉ ba bóng trong khi hộp "ngày xưa" ở bài 2 đã có bốn. Chỉ tương đối đúng, tuyệt đối lệch. Góp ý I/designer: w1 đổi 6 · 4 · 2 · 0. `02` q4 (hai bóng, bốn+một, một) cùng chuỗi `airJars` "cùng bóng với read_p4" nay lệch cỡ và số.

**Review diff:**
- `content/rules.json`: chỉ khối `scientist` (dòng 126) 22/21 → **44/48**, Discoverer (dòng 81) giữ 22/21; `rules.schema.json` mô tả; `rules.test.ts` hằng `SK116_SCIENTIST`; `age-rules.test.ts` hai test (Discoverer vẫn báo, Scientist 42/46 và 44/48 không báo, 45 hoặc 49 báo có số, câu thông báo có "nhóm scientist"). Đúng số đo (42/46) và đệm 2 ký tự; đệm chỉ đo trên iPhone 16, chữ cỡ mặc định. **Chưa kiểm:** iPhone SE/16e, iPad, Dynamic Type lớn (ngưỡng nới thì nhãn dài hơn có thể cắt ở máy nhỏ; góp ý, không phải lỗi hôm nay).
- `SK102ScientistTopic1UITests.swift`: `quizShots` mặc định rỗng, test cũ không đổi hành vi. Đạt.
- **LỖI `SK167ScientistDebtUITests.swift:36`** `historyTopic = "lich-su-trai-dat-va-su-song"` là slug thư mục, không phải khoá syllabus (`new-earth-history-and-life`, `content/syllabus.json:2879`); `pack.lessons(ofTopic:)` so với khoá syllabus nên `:170` ném "lesson 3 of lich-su-trai-dat-va-su-song is not in content/.build/pack" ở `testPackRebuiltForSK167`. Hậu quả: test dừng ở `:89`, **hai nhóm kiểm sau đó không chạy** (ý chính 3 `lich-su/03`, `w3_earth_middle` `same_as`). Tôi đã kiểm tay hai chỗ này trên gói bằng script (đạt: key_points[2] đúng; `w3_earth_middle` cùng asset `0a97e68b…` với `mat-troi-o-giua` p2). → ios-dev.
- **LỖI NHẸ `SK167…:57-60`** regex Lamarck `grows? thick|grow thicker|to keep warm` **không khớp** bản cũ "Every animal growing thicker fur" (đã thử: 0 khớp), nên không bắt được lỗi mà ticket sinh ra; chỉ khoá EN. Đề xuất `grow(s|ing)?\b.*thick|thicker|keep(s)? warm` và quét cả VI ("mọc lông", "dày lên"). Có kiểm `q4_fur` bằng nhãn đúng nên không để lọt hôm nay.
- `testChangedParagraphsWithVIFit` đo năm đoạn, giữ `measured.count == 5`; hợp lý. Kiểm đúng cả khi đổi.
- Dev: `08:802` danh sách từ ngoài Starters còn "drain" (cũ, không còn trong chữ). Nhẹ.

**Lưới K1–K16** (Đ = đạt; T = trượt, `file:dòng`; **nặng** = K1 K3 K4 K5 K8 K10 K14 theo `learning-philosophy.md` 6). `04` = `04-sinh-vat-khi-trai-dat-nong-len.md`, `08` = `08-rung-va-bien-giu-carbon.md`, `01`, `03`, `07` = cùng thư mục. Đọc cả bài `04` và `08`; `01`, `03`, `07` đọc đoạn Đọc, câu Quiz và phần diff, không đọc lại Chơi.

| Bài | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | K10 | K11 | K12 | K13 | K14 | K15 | K16 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| #9/04 (dựng q4, q1, q3; viết lại p5) | Đ | Đ (p5 :200 hai ý, trả lời trục) | Đ | T biên `04:151` tảo "sống bên trong", `:160` vùng sống: không so sánh, dòng `>` :36 không ghi K4 | Đ (câu hỏi :142; nối "So" :191, "but" :151, hơi mỏng) | Đ | T nhẹ `04:152` "nuôi sống chúng" mơ hồ ai nuôi ai | Đ | Đ | Đ | **T `04:506` q4_fur mơ hồ (xem trên)** | T nhẹ `04:411` q3 hint chép định nghĩa; `:467` q4 hint nêu sẵn hai đáp án | T nhẹ `04:331`, `:469` không "because/so"; `:413` chép định nghĩa | Đ (1 máy, 2 tay) | Đ | Đ |
| #9/08 (viết lại q5; sửa p2, p5) | Đ | T nhẹ `08:218` p4 ba chuyện (vòng, đốt than, một nửa) | Đ (`release` `:218` hiểu qua "take it in") | Đ (nước có ga `:178`, "like plants", "lawn") | **T nặng `08:168`-`:228` không câu hỏi dẫn trong đoạn (chỉ trục :153, Dừng lại nghĩ :165); nối đoạn chỉ "so" :209** | Đ | Đ | Đ | Đ | Đ | T nhẹ `08:620` q5_water "thành nước" vô lý (cũ) | T nhẹ `08:649` q6 hint nêu cả ba đáp án | T nhẹ `08:359`, `:420`, `:475`, `:525` explanation_correct không lý do | Đ (4 tay = trần; 3 máy) | T nhẹ `08:218` bốn câu sự kiện mới | Đ ("about half") |
| #9/01 (p2 ba than; q5 hai lựa chọn) | Đ | Đ | Đ | Đ ("battery" `01:203`) | Đ (`01:144`, `:203`) | Đ biên `01:152` câu cuối đúng 15 từ, có dòng K6 | Đ | Đ | Đ | Đ ("Hard shiny coal" thẻ vs "shiny coal" đoạn, nhẹ) | Đ | Đ | Đ | Đ (4 = trần) | Đ | Đ |
| #9/03 (q5 một lựa chọn) | Đ | Đ | Đ | Đ | Đ (`03:203`) | Đ | Đ | Đ | Đ | Đ ("Moon pulled the sea" có ở *Hệ Mặt Trời* 05) | Đ | Đ | Đ | Đ (4 = trần) | Đ | Đ (đoạn Đọc không số) |
| #9/07 (p5 câu cuối; q3, q5; bỏ thước) | Đ | T nhẹ `07:224` p5 hai việc (mưa làm đầy sông; đập làm điện) | Đ | Đ | **T nặng biên `07:167`-`:224` không câu hỏi dẫn trong đoạn (như 08); nối "So" :207, "Tides are different" :215** | Đ | Đ | Đ | Đ | Đ | Đ (`07:687` "because it is one hill" hơi trùng đề, vẫn là ý bé có thể nghĩ) | Đ | Đ | Đ (3) | Đ | Đ |

Tổng: **T nặng theo chữ: 08 K5, 07 K5, 04 K4 (biên); T lỗi: 04 K11 (`q4_fur`).** Phần còn lại là T nhẹ. K5 ở 07/08 cùng khuôn với 05, 06 (không chấm); SK-156 vòng 2 đã chấm 04, 07, 08 "đạt" (đọc lướt, và coi "Dừng lại nghĩ" + câu hỏi trục là câu hỏi dẫn). **pm phán:** luật Scientist ghi rõ "không tính Dừng lại nghĩ", theo chữ thì trượt; nếu giữ, thêm một câu hỏi vào p1 hoặc p3 mỗi bài (ví dụ `08` p3 mở "Where does the carbon of rotting leaves go?").

Soát K3, K10, K11, K12, K13 ở `02` (`read_p4`, dòng `>`), `06` (instruction), `lich-su/03` (ý 3): không thấy lỗi mới; `06` q4 giải thích "Only one is right" khớp "answer or answers".

**`[CẦN KIỂM]` mới (tester, cộng `cho-duy.md` mục 9):**
1. `01` p2 (`01:152`): bậc than "soft brown coal → black coal → shiny coal" (than non → than bitum → than antraxit; "shiny" = antraxit) là sự kiện mới **chưa có dòng `[CẦN KIỂM]`** (I chỉ ghi `>` K6). Cần dòng và nguồn (USGS, "Coal rank"; Britannica, "Coal").
2. `07` p5 (`07:224`): "rain keeps it full" nói chắc cho hồ sau đập; hồ chứa vẫn xuống thấp khi hạn. Cần dòng `[CẦN KIỂM]` hoặc đổi "usually".
3. `04` q4: hướng chọn lọc (thay `q4_fur`, nếu thay thì dòng `[CẦN KIỂM]` của I (`04:512`) bỏ).
4. `08` q5_locked: hình mặt cắt đất nâu, không ẩm (hình, không phải chữ).

### tester lượt máy (11/12)

iPhone 16 (`3E0435D8-0B03-460B-B11D-6C953E81D0EA`), iOS 18.3.1, một lượt, không máy thứ hai, đã tắt tiếng (`TEST_RUNNER_SK_MUTE_AUDIO=1`). Lệnh đúng như mục ios-dev (đổi `name=iPhone 16` thành `id=` máy trên, tránh nhầm iPhone 16 khác; thêm `TEST_RUNNER_SK_SHOT_DIR`, không có tác dụng, ảnh lấy từ xcresult). `./bootstrap.sh` exit 0, `build-for-testing` exit 0, `test-without-building` exit 65 (có test đỏ). Log: `/private/tmp/claude-501/s/235946646309/scratchpad/S167/T/` (`build.log`, `test.log`, `pre.txt`, `post.txt`); xcresult `apps/ios/build/sk167t.xcresult`.

**Môi trường:** trước: `memory_pressure` free **31%**, đĩa còn **50 GiB**, `pgrep -x xcodebuild` rỗng (18:11). Sau: free **45%**, đĩa **47 GiB**, `pgrep` rỗng (18:22). Máy tự về Shutdown sau lượt (`simctl shutdown` báo đã tắt); không máy nào còn bật.

**Kết quả `xcresulttool get test-results summary`: 26 test, 25 pass, 1 FAIL.**
- `ContentPackTests` (Swift Testing, 16 test): **16/16 pass** (`builtPackOpens`, `builtPackEveryLessonDecodes`, `builtPackRefusesAChangedClip`, …).
- `KeyPointPicturesTests` (2 test: `wordsAndStems`, `designerTableOnThePack`): **2/2 pass**.
- `SK071OneBasketUITests` (3): **3/3 pass** (`testDragAndMotion` 51 s, `testOneBasketAtATime` 59 s, `testRulesFileTurnsItOn` 15 s).
- `SK167ScientistDebtUITests` (5): **4 pass** (`testLesson4ToReward` 109 s, `testLesson8ToReward` 120 s, `testMarsWarmupEarthMiddlePicture` 15 s, `testChangedParagraphsWithVIFit` 117 s), **1 FAIL: `testPackRebuiltForSK167`** (0,4 s): `SK167ScientistDebtUITests.swift:170` "XCTUnwrap failed … lesson 3 of lich-su-trai-dat-va-su-song is not in content/.build/pack". Nguyên nhân: lỗi test ở `:36` (xem mục review), không phải gói (gói có `doc-lich-su-trong-lop-da` order 3). Không chạy lại theo luật một lượt; hai nhóm kiểm sau chỗ lỗi tôi kiểm tay trên gói, đạt.
- Các nhóm kiểm của `testPackRebuiltForSK167` chạy được trước `:89` (q4 `version` 2, `q4_fur` nhãn, không Lamarck theo regex yếu, q1_float, q3, p5 "the algae return", q5 08 `version` 2 và đáp án `q5_locked`, không "drain", nước có ga, câu đầu p5, `#9/01`, `#9/06`, `#9/07`): không có dòng lỗi nào ở đó, nên đạt.

**`SK102 fit summary, 5 paragraphs` (VI bật, cỡ mặc định, cửa sổ 393×852): 0 tràn.**
Khoảng cách tới hàng dưới: `#9/01` p2 (EN 233 / VI 240) 30,3 pt · `#9/04` p5 (237 / 226) 30,3 pt · `#9/08` p5 (228 / 244) 30,3 pt · `#9/08` p2 (222 / 238) 57,3 pt · `#9/07` p5 (209 / 210) 57,7 pt. Không đoạn nào cần cuộn.

**Ảnh `sk167-*`, `sk071b-*` (xem từ xcresult):**
- `sk167-l4-04-quiz-q4`: bốn thẻ (núi, cáo, cành hoa, đàn cá). Thẻ cáo nhỏ, nằm giữa khoảng trống lớn, khác ba thẻ kia; không đọc ra "lông rất dày" (xem `q4_fur` ở mục review).
- `sk167-l8-04-quiz-q5`: bốn thẻ tròn cùng đầm lầy ẩm (than, bóng bay lên + khúc gỗ, dòng nước nhỏ, mặt cắt đất nâu có bóng nằm yên); không mương, không đất nứt. Thẻ đáp án đúng là cái duy nhất đổi cảnh (góp ý designer).
- `sk167-mars-w3`: `w3_earth_middle` nhãn "Earth in the middle", khung (200, 522, 168 × 200), hiện hình Trái Đất ở giữa quỹ đạo, đúng asset của `mat-troi-o-giua` p2 (đối chiếu gói). Hai thẻ cùng hàng dùng khung tròn, hai thẻ kia kín khung (phản ánh nguồn ảnh); không ảnh hưởng đáp án.
- `sk167-l4-*`, `sk167-l8-*` (đọc, chơi, mở, recap, thưởng): chơi trọn tới Thưởng, Tổng kết đối chiếu gói (`checkRecap`) không lỗi.
- `sk071b` màn một giỏ `openTop` 8: `01-start` bong bóng (đáy y≈920) cách vành giỏ (y≈1050) khoảng 130 px, không chồng; `04-right` chấm tròn ảnh đáp án đậu trên vành, không đụng bong bóng; `10-lid-motion` nắp đã rơi đậy giỏ, nằm dưới bong bóng "Basket done!" (đáy y≈920), không đè chữ. Đạt.

**Chưa kiểm:** iPad, iPhone 16e/16 Pro Max, Dynamic Type lớn, VoiceOver, bộ test `SK116ArrangeLabelsUITests` (không thuộc lượt này), nghe clip VI còn cờ (6 clip mới ở `#9`), `check-pack` remote/bundle (dev đã chạy, tôi không chạy lại).

**Kết luận: CHƯA ĐẠT, chưa đóng ticket.** Lý do: một test đỏ (lỗi test, một dòng), một lựa chọn mơ hồ (`q4_fur`), và K5 ở `07`/`08` chờ pm phán; còn lại đạt (máy kiểm, K14, ảnh, fit, `read_p4`, một giỏ).
- **→ ios-dev:** `SK167ScientistDebtUITests.swift:36` đổi `historyTopic` thành `"new-earth-history-and-life"`; nới regex Lamarck `:58` (cả "growing thicker", VI). Cần một lượt máy cho riêng `testPackRebuiltForSK167` (pm duyệt, vì luật một lượt).
- **→ content-editor I:** thay `04` q4 `q4_fur` (đề xuất a hoặc b), hoặc sửa feedback; `01` p2 thêm `[CẦN KIỂM]` bậc than; `07` p5 "usually" hoặc `[CẦN KIỂM]`; bỏ cụm "rùa" ở `di-truyen/06:176`; `08` w1 đổi 6 · 4 · 2 · 0 (cùng designer); `04:622` "need" → "can".
- **→ designer:** hình mới cho lựa chọn thay `q4_fur`; `q5_drawn` bỏ hình lá; `q5_locked` giữ cùng cảnh đầm lầy; `08` w1 và `02` q4 `airJars` khớp 4 → 6.
- **→ pm:** phán K5 `07`/`08` ("không tính Dừng lại nghĩ"); làm rõ luật "không số" (chỉ Đọc hay cả feedback, thí nghiệm); chốt nhận K14 `vong-doi/08`, `da-dang/06`.

### ios-dev vòng 2 (11/12)

Sửa `apps/ios/ScienceKidsUITests/SK167ScientistDebtUITests.swift` theo mục tester lượt máy; không chạy simulator, không commit.

1. **Khoá chủ đề:** `historyTopic` = `"new-earth-history-and-life"` (khoá syllabus; `Pack.lessons(ofTopic:)` đọc khoá syllabus, không đọc slug thư mục). Đã soát hai khoá còn lại trong file: `warmingTopic` lấy `SK110…topicKey` = `climate-change-and-sustainability-non-statutory`, `marsTopic` lấy `SK102…topicKey` = `earth-sun-and-moon`, đều là khoá syllabus, đúng. Chữ `lich-su-trai-dat-va-su-song` chỉ còn trong chú thích.
2. **Regex Lamarck** (hằng `lamarckEN`, `lamarckVI`), quét cả chữ EN và VI của bài 04:
   - EN: `\bgrow(s|n|ing)?\s+(a\s+)?thick(er)?\b|\bthicker\s+(fur|coat|hair)|to keep warm`
   - VI: `mọc\s+(thêm\s+)?lông\s+dày|lông\s+dày\s+(hơn|lên)|tự\s+(mọc|đổi)\s+lông|để\s+giữ\s+ấm`
   - Test tự kiểm regex: phải khớp nhãn cũ "Every animal growing thicker fur" và "Con vật nào cũng mọc lông dày hơn". Đã thử bằng Python trên gói `1659dd5b3ebc`: hai nhãn cũ khớp, feedback cũ "Nơi ấm hơn không cần lông dày hơn" cũng khớp, bài 04 hiện tại 0 dòng khớp. Thẻ thỏ rừng ("chuyển lông trắng") không bị bắt nhầm.
3. **`q4_fur` theo ý mới:** nhãn EN đúng bằng "Fish moving into warmer water"; khoá `q4_fur` còn trong q4; là đáp án sai; nhãn EN không có chữ "fur", nhãn VI không có "lông"; q4 `version` vẫn kiểm bằng 2. Khi tôi đọc lại, `04-sinh-vat-khi-trai-dat-nong-len.md:502` vẫn là bản cũ "Over years, more are born with thick fur", nên **trên gói hiện tại `testPackRebuiltForSK167` sẽ đỏ ở dòng `q4_fur`, đúng như dự kiến**, cho tới khi content-editor sửa và dev build lại gói. Feedback, `alt`, hình của lựa chọn này không kiểm theo chữ (chờ nội dung mới).

**Build:** `./bootstrap.sh` exit 0; `xcodebuild build-for-testing … -destination 'generic/platform=iOS Simulator' -derivedDataPath build/DerivedData` → `** TEST BUILD SUCCEEDED **`, exit 0, không lỗi.

**Lệnh cho tester** (sau khi gói mới có `q4_fur` mới; một lượt, pm duyệt):
```
cd apps/ios && ./bootstrap.sh
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/DerivedData > build/sk167v2-build.log 2>&1
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/DerivedData \
  -resultBundlePath build/sk167v2.xcresult \
  -only-testing:ScienceKidsUITests/SK167ScientistDebtUITests/testPackRebuiltForSK167 \
  -only-testing:ScienceKidsUITests/SK167ScientistDebtUITests/testLesson4ToReward \
  TEST_RUNNER_SK_MUTE_AUDIO=1 > build/sk167v2.log 2>&1
```
`testPackRebuiltForSK167` không mở app (khoảng 1 giây). Thêm `testLesson4ToReward` nếu muốn xem ảnh `sk167-l4-04-quiz-q4` với hình lựa chọn mới.

### content-editor I vòng 2 (11/12)

**Giới hạn:** phiên này vẫn không có shell, nên chưa chạy `validate`. Phiên chính chạy `validate` hai thư mục `trai-dat-dang-nong-len` và `di-truyen-va-thich-nghi` với `--min-app-version 0.4.0 --key-points`; kỳ vọng 0 lỗi, `alt_words_en` 0, `rubric_*` không tăng. Số ký tự dưới đây là đếm tay.

| file | Đổi gì | Chữ cần sinh lại TTS | `version` |
| --- | --- | --- | --- |
| `04` q4 `q4_fur` | **Thay hẳn, bỏ chủ đề lông**: nhãn "Fish moving into warmer water" · "Cá dời tới vùng nước ấm hơn"; feedback "Fish move to cooler water, towards the poles." · "Cá dời tới vùng nước mát hơn, về phía hai cực." Đáp án sai. Xoá `[CẦN KIỂM]` lông; ghi `> SK-167 vòng 2` | nhãn + feedback EN/VI của `q4_fur` | giữ 2 |
| `04` `open` câu mẫu | "need to move" → "can move" (VI "cần dời" → "có thể dời") | `open.sample` EN/VI | giữ 1 |
| `04` `read_p2` | K4: **nhận**, không thêm so sánh (ghi `> K4:` có lý do: thêm sẽ thành câu thứ năm, vượt K15 và trần ký tự; "vùng sống" đã có ví dụ và hình) | không | giữ |
| `07` `read_p1` | Thêm câu hỏi dẫn cuối đoạn: "Where does that push come from?" · "Sức đẩy ấy từ đâu mà có?" (EN khoảng 228, VI khoảng 232 ký tự). Đoạn hai trả lời | `read_p1` EN/VI | giữ 1 |
| `07` `read_p5` | Làm mềm: "…but rain keeps it full" → "…but rain fills it up again" · "…nhưng mưa lại làm đầy hồ" | `read_p5` EN/VI | giữ 1 |
| `08` `read_p1` | Thêm câu hỏi dẫn: "Where else is carbon kept?" · "Còn nơi nào giữ các-bon nữa?"; để vừa chữ, câu hai "Leaves take in carbon dioxide." · "Lá hút khí các-bô-níc.", câu ba "a tree turns that carbon…" (EN khoảng 237, VI khoảng 215 ký tự). Câu đầu giữ nên ghép ý chính một không đổi | `read_p1` EN/VI | giữ 1 |
| `01` `read_p2` | Thêm dòng `[CẦN KIỂM]` cho ba bậc than (than non, than bitum, than antraxit; USGS, Kentucky Geological Survey) | không | giữ |
| `di-truyen-va-thich-nghi/06:176` | Xoá cụm "SK-167 sửa, không còn nguồn rùa biển" khỏi dòng `[CẦN KIỂM]`; còn "rùa" ở các dòng khác của bài (`:159`, `:172`, `:175`, `:494`, `:852`) là ghi chú lịch sử SK-154, không ở dòng `:176` | không | giữ |

**Brief ảnh mới cho designer (một khoá):**
- `04 q4.q4_fur`: giấy cắt style E, cùng nền kem; một đàn cá bạc bơi từ vùng nước lạnh xanh lam có vài mảng băng nổi sang vùng nước ấm ửng cam, ngược chiều với `q4_fish` (cá từ ấm sang lạnh). Không bản đồ, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): school of fish swimming from cold icy water to warm orange water illustration. `alt` EN "Fish swimming from cold water into warm water", VI "Đàn cá bơi từ nước lạnh sang nước ấm". Thay file cáo mẹ và hai cáo con.

**`[CẦN KIỂM]` mới:** bậc than ở `01` `read_p2` (dòng vừa thêm). Dòng lông của `q4_fur` đã xoá.

### designer vòng 2 (11/12)

Đã vẽ lại 8 hình theo `### tester review (11/12)`, mở bằng mắt từng hình. JPG ở `content/images/own/trai-dat-dang-nong-len/`, SVG ở `design/illustrations/trai-dat-dang-nong-len/svg/`. Không chạy `build`/`tts`, không commit. Mã ở `bai1.mjs`, `bai2.mjs`, `bai4.mjs`, `bai8.mjs`, `bai78w.mjs`.

| Khoá | Hình mới | Việc content-editor phải sửa trong file (alt, brief) |
| --- | --- | --- |
| `04 q4.q4_fur` (nhãn "Fish moving into warmer water", đáp án sai) | đàn cá bạc cùng nền với `q4_fish` (nước lạnh xanh lam có mảng băng ở trên, nước ấm cam ở dưới); cá quay đầu xuống, bơi từ lạnh sang ấm. `q4_fish` giữ nguyên (đầu cá hướng lên), hai hình phân biệt hướng bằng đầu cá, không mũi tên. Hết hình cáo | đổi brief và `alt` của `q4_fur`: "A school of fish swimming down from cold, icy water into warm water" / "Đàn cá bơi từ nước lạnh có băng xuống nước ấm". Khoá giữ nguyên `q4_fur` (không đổi khoá để khỏi gãy `ids`); nếu pm muốn khoá `q4_warm` thì báo tôi đổi tên file |
| `01 q5.q5_drawn` | cùng nước biển bốn bậc xanh; chỉ còn chấm tròn phù du xanh lục, vàng chìm xuống, lớp chấm nằm trên đáy bùn; hết hình lá, hết hình sao | brief/alt giữ ("chấm sinh vật phù du", "Tiny sea life sinking onto a muddy seabed") |
| `08 q5.q5_locked` | cùng đầm lầy ẩm như ba thẻ kia (cùng trời, lớp rêu, vũng nước sẫm trên mặt), phía dưới lớp than bùn nâu sẫm có vệt nước, ba quả bóng nằm yên trong lớp này; không còn là thẻ "mặt cắt đất khô" | alt giữ |
| `08 w1.w1_more / w1_same / w1_less / w1_gone` | 6 · 4 · 2 · 0 quả (nay nhiều hơn = 6, vẫn như cũ = 4, nay ít hơn = 2, hết sạch = 0); cùng hộp, cùng nền ửng cam; bóng xếp cùng lưới với `read_p4` nên "vẫn như cũ" đúng bằng hộp ngày xưa của bài 2. Khoá đáp án không đổi | **`alt` w1 còn nhắc số cũ, sửa:** `w1_more` "three" → "six" ("Hộp trong suốt có sáu quả bóng xám"); `w1_same` "two" → "four" ("…bốn quả…"); `w1_less` "one" → "two" ("…hai quả…"); `w1_gone` giữ. Ghi chú `08:~60` "(3 · 1 · 2 · 0 quả)" → "(6 · 2 · 4 · 0 quả, theo thứ tự more, less, same, gone)". Chữ `label`, `feedback`, `hint`, `explanation` của w1 không có số, không cần đổi |
| `02 q4` (hình câu, app ẩn) | hộp có bốn quả (khớp ngày xưa của `read_p4`) | `alt` "two grey balls / hai quả" → "four grey balls / bốn quả"; brief "hai quả bóng" → "bốn quả" |
| `02 q4.q4_remove` | hộp ba quả, một quả bay ra phía trên (bốn trừ một) | brief "chỉ còn một quả bóng" → "còn ba quả bóng"; `alt` giữ (không nhắc số) |
| `02 q4.q4_add` | giữ bốn quả + một quả rơi vào (đã khớp từ đầu) | không |

Chữ q4 của `02` (prompt, hint, feedback, nhãn): không nhắc số quả, không cần đổi ngoài alt và brief ở trên.

### dev vòng 2 (11/12)

- `pgrep -x xcodebuild` rỗng, không TTS/`run-vi` đang chạy. Log ở `S167/` (`progress.txt`, `tts-en-*.log`, `tts-vi-*.log`, `images-fetch2.log`, `images-check.txt`, `val_all2.txt`, `build-progress.txt`).
- `import content/scientist` exit 0, rồi EN bảy chủ đề (18:29 → 18:30): **EN 6 clip mới** (cache 33 953 → 33 959), toàn ở `trai-dat-dang-nong-len`.
- **VI: một bản `run-vi.sh`, PID 84327**, 18:30:06 → 18:35:23, `VIDONE`, mọi chủ đề exit 0. **VI 6 clip mới** (cache 33 787 → 33 793), đều ở `#9`. **2 clip VI mới còn cờ** ("Nước chậm chỉ lăn được cát…", "Cây giữ các-bon trong gỗ, lá và rễ…"). Tổng cờ `#9` 109 (không đổi: 1 clip cũ đổi seed hết cờ, 2 clip mới có cờ, 1 đã có sẵn trong số 109); các chủ đề khác không đổi.
- `images fetch content/images/scientist/trai-dat-dang-nong-len/*.json` exit 0, 0 lỗi, **8 hình tự vẽ xử lý mới**.
- `images check content/images/scientist/*/`: 67 file, **lệch khung 0, `image_small` 0, `image_reused` 0** (`places_in_lesson` 0, `option_and_card` 0, `twice_in_run` 0); `same_as` chết 0, chuỗi 0.
- `validate content --min-app-version 0.4.0` toàn kho: **0 lỗi, 432 cảnh báo** (434 → 432).
- Build 6 bước đều **exit 0** (ALLDONE 19:32:49): phẳng 46 s, `--split` 44 s, `publish --dry-run` (54 709 file, 502 531 316 byte, không upload), `check-pack` phẳng 1 184 s, remote 1 768 s, `check-bundle` 346 s.
- **Hash:** phẳng `1659dd5b3ebc` → **`baaf45b88775`**; tách `e238fb3d87db` → **`bde69d653cff`** (gốc trước SK-167: `1196abd6afcb` / `d0637825415c`). Không commit.

### tester vòng 2 (11/12)

Gói kiểm: phẳng `baaf45b88775`, tách `bde69d653cff`. Điều kiện trước khi chạy: `pgrep -x xcodebuild` rỗng, `memory_pressure` free 49%, đĩa trống 46 GB. Chỉ iPhone 16 `3E0435D8-…`, `TEST_RUNNER_SK_MUTE_AUDIO=1`, một lượt. `bootstrap.sh` exit 0, `build-for-testing` exit 0 (`build/sk167v2t-build.log`). Máy đã ở trạng thái Shutdown sau test (không còn máy bật).

**Kết quả máy (`build/sk167v2t.log`, `build/sk167v2t.xcresult`): 1 pass, 1 fail.**
- `testLesson4ToReward`: PASS (118 s), chơi trọn `#9/04` tới Thưởng.
- `testPackRebuiltForSK167`: FAIL tại `SK167ScientistDebtUITests.swift:99` (`#9/07 paragraph 5`). Test còn đòi `hasSuffix("but rain keeps it full.")`, còn nội dung vòng 2 đã đổi thành "but rain fills it up again." (`07-nang-luong-tu-dong-nuoc.md:225`). **Lỗi ở test, không ở nội dung** → ios-dev sửa dòng 99 thành "but rain fills it up again." rồi chạy lại. Dòng `q4_fur` (dòng trước đó trong test) đã qua, nên gói có `q4_fur` mới. Các assert sau dòng 99 (ruler, q3 version) chưa được chạy vì XCTAssert không dừng nhưng test đã báo fail; cần chạy lại để biết chắc. Tôi không chạy lại (luật một lượt).

**Nội dung (đọc diff, rubric K1–K16, luật #9)**
- Đạt: `04` q4 `q4_fur` = "Fish moving into warmer water", `correct: false`; `explanation` q4 nói rõ cá dời về cực mát nên đáp án này sai và không mơ hồ về chữ. Không còn "grow thicker", "grows", "to keep warm", Lamarck trong bài 04 (grep 0; regex trong test cũng 0). Chữ 04 không còn chủ đề lông.
- Đạt: câu hỏi dẫn K5 đúng chỗ: `07` read_p1 "Where does that push come from?" (`:167`), `08` read_p1 "Where else is carbon kept?" (`:169`), VI khớp.
- Đạt: không số chữ số trong đoạn Đọc của 01, 02, 04, 07, 08; `02` chỉ còn "about half". Không tên nước, không doạ, không đổ lỗi trong phần đã sửa.
- Đạt: số bóng `08` w1: more 6, same 4, less 2, gone 0, khớp ảnh (xem bằng mắt) và `alt` EN/VI ("six", "two", "four"); `02` q4 hộp 4 bóng, `q4_remove` còn 3 bóng một quả bay ra, `q4_add` 4 + 1 rơi vào, đều khớp ảnh và alt; `read_p4` `02` hộp trái 4, hộp phải (có nền cam nhấn) 6.
- Ghi chú nhỏ: dòng ghi chú `08:57` đã cập nhật (6 · 2 · 4 · 0); không còn "3 · 1 · 2 · 0" (grep 0).
- Chưa kiểm lại đầy đủ lưới K1–K16 từng bài: vòng này chỉ soát phần đã đổi (diff), không chấm lại toàn bộ 5 bài.

**Ảnh (xem bằng mắt)**
- Đạt: `q5_drawn` (chỉ chấm phù du chìm xuống đáy, không lá/sao), `q5_locked` (cùng đầm lầy như ba thẻ kia, ba bóng nằm trong lớp than bùn), `w1_more/same/less/gone` (cùng hộp, cùng nền, đúng số), `khi-nha-kinh.q4` (4 bóng), `q4_remove` (3 + 1 bay ra), `read_p4` (4 | 6).
- **Lỗi (mức vừa, designer + content-editor) `q4_fur`/`q4_fish`:** ảnh chụp màn hình `sk167-l4-04-quiz-q4` cho thấy hai thẻ cá là ảnh gần như giống hệt nhau, chỉ khác hướng đầu cá; thẻ lựa chọn trên app chỉ hiện hình (không nhãn chữ), nên bé phải nhìn hướng đầu cá để biết cá đi lên (lạnh) hay xuống (ấm). Thêm nữa dải "nước ấm" màu cam nâu trông như cát/đáy biển, không giống nước. Hệ quả: bé chọn đúng/sai gần như ngẫu nhiên dù chữ đúng. Đề xuất: (a) thêm cue không phải hướng, ví dụ làm vùng ấm sáng cam-vàng có gợn nước, cá `q4_fur` nằm hẳn trong vùng ấm; hoặc (b) hiện nhãn dưới thẻ (cần ios-dev/pm quyết, đụng thiết kế q4). Không chặn ticket nhưng nên ghi vào Quyết định hoặc `cho-duy.md` nếu không sửa.
- Ảnh `q4_fur`: nền kem, không viền, không chữ, không mũi tên; đạt luật style E.

**Tiêu chí nghiệm thu vòng 2**
- Đạt: q4 bài 04 không Lamarck; hình `read_p4`/w1/02 q4 đúng số; q5 bài 08 hình `q5_locked` hợp ý; `q5_drawn` hợp ý; K5 07/08; ảnh mới tự vẽ, không AI.
- Không đạt: "`SK167…` chơi trọn, `ContentPackTests`, `KeyPointPicturesTests` xanh": `testPackRebuiltForSK167` đỏ vì assert cũ (lỗi test, ios-dev). `ContentPackTests`, `KeyPointPicturesTests` lượt này không chạy (chỉ hai test được duyệt) nên chưa kiểm.
- Chưa kiểm: `validate`/`images check`/hash gói (tin số liệu dev, không chạy lại); fit đoạn đọc 0 tràn của 07/08 read_p1 sau khi thêm câu hỏi dẫn (không nằm trong hai test đã chạy; cần `SK151`/fit test).

**Cần sửa**
1. ios-dev: `SK167ScientistDebtUITests.swift:99` đổi suffix thành "but rain fills it up again." và chạy lại `testPackRebuiltForSK167` (một lượt); chạy fit đoạn đọc `#9/07`, `#9/08` và `ContentPackTests`, `KeyPointPicturesTests`.
2. designer + content-editor: phân biệt `q4_fur` với `q4_fish` (xem trên).

### ios-dev vòng 3 (11/12)

Sửa `apps/ios/ScienceKidsUITests/SK167ScientistDebtUITests.swift` theo mục tester vòng 2; không chạy simulator, không build (chỉ đổi chuỗi và danh sách đoạn), không commit.

1. **Dòng lỗi vòng 2:** `#9/07` đoạn 5 đổi assert thành `hasSuffix("but rain fills it up again.")` (khớp `07-nang-luong-tu-dong-nuoc.md:225`).
2. **Rà mọi assert còn lại** với `.md` hiện tại và gói phẳng `baaf45b88775` (đọc bằng Python, chỉ đọc): `04` q4 `version` 2, `q4_fur` "Fish moving into warmer water" (EN không "fur", VI không "lông", đáp án sai), `q1_float` "They swim away to cooler water", q3 `version` 2, đoạn 5 "the algae return"; `08` q5 `version` 2, câu hỏi "A peat bog stays wet all year. What happens to its carbon?", đáp án `q5_locked`, không "drain" trong chữ EN của bài (chữ "drain" chỉ còn ở ghi chú `.md`, không vào gói), đoạn 2 "like gas in a fizzy drink", đoạn 5 mở "Nature's carbon stores can grow again."; `01` đoạn 2 ba bậc than, q5 `version` 2; `06` q4 `instruction` "Pick the right answer or answers."; `07` không `ruler`, q3 `version` 2; `lich-su/03` ý chính ba "Rocks in faraway places usually hold fossils in the same order." Tất cả khớp, không đổi. `02` vòng này chỉ đổi hình và `alt` (hộp bốn quả bóng), `di-truyen/06` chỉ đổi ghi chú `[CẦN KIỂM]`: không có assert chữ nào trong file này chạm hai bài đó, không thêm. Hình `q4_fish`/`q4_fur` vẽ lại không đổi khoá nên test không ảnh hưởng.
3. **Thêm (theo nội dung vòng 2, K5):** `#9/07` đoạn 1 kết bằng "Where does that push come from?", `#9/08` đoạn 1 kết bằng "Where else is carbon kept?". `testChangedParagraphsWithVIFit` đo thêm `7 p1`, `8 p1` (tester vòng 2 ghi "chưa kiểm fit read_p1 07/08"): bảy đoạn thay vì năm.
4. Chú thích đầu file cập nhật hash gói `baaf45b88775` / `bde69d653cff` và chữ mới.

**Lệnh cho tester** (một lượt, iPhone 16, `pgrep -x xcodebuild` rỗng trước khi chạy):
```
cd apps/ios && ./bootstrap.sh
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/DerivedData > build/sk167v3-build.log 2>&1
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/DerivedData \
  -resultBundlePath build/sk167v3.xcresult \
  -only-testing:ScienceKidsUITests/SK167ScientistDebtUITests/testPackRebuiltForSK167 \
  -only-testing:ScienceKidsUITests/SK167ScientistDebtUITests/testChangedParagraphsWithVIFit \
  -only-testing:ScienceKidsUITests/SK167ScientistDebtUITests/testLesson4ToReward \
  TEST_RUNNER_SK_MUTE_AUDIO=1 > build/sk167v3.log 2>&1
```
`testPackRebuiltForSK167` không mở app; `testChangedParagraphsWithVIFit` đo bảy đoạn (dòng `SK102 fit`, đính kèm `sk167-fit-summary`); `testLesson4ToReward` cho ảnh `sk167-l4-04-quiz-q4` — nên chạy sau khi designer thay hình `q4_fish`/`q4_fur` và dev build lại gói, để ảnh có hình mới. Xong thì `xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA`.

### designer vòng 3 (11/12)

Vẽ lại cả `q4_fish` và `q4_fur` (mã trong `design/illustrations/trai-dat-dang-nong-len/bai4.mjs`, hàm `q4Fish`, `q4Fur`; JPG và SVG đã xuất `--repo`). Không chạy build/tts, không commit.

- `q4_fish` (đúng, "Fish moving towards the poles"): mặt cắt đứng, chủ đạo xanh lam lạnh (~72% khung), ba tảng băng nổi ở mặt nước, dải nước ngọc ấm hẹp ở đáy có tia nắng vàng. 15 con cá bạc đầu hướng lên, 12 con đã ở vùng lạnh, 3 con còn ở dải ấm, vệt bọt dài sau đuôi, mũi tên giấy kem chỉ lên.
- `q4_fur` (sai, "Fish moving into warmer water"): mặt cắt ngang, trời kem có mặt trời lớn bên phải, chủ đạo xanh ngọc ấm (~70% bên phải) có tia nắng, mảng băng nhỏ ở mép trái. 12 con đầu hướng phải, 8 con đã ở vùng ấm, 4 con còn ở vùng lạnh, vệt bọt sau đuôi, mũi tên giấy kem chỉ phải.
- Nước ấm nay xanh ngọc, hết màu cát. Mũi tên giấy cắt nhỏ: tự quyết thêm, vì ở cỡ ~150 pt vệt bọt mảnh dễ mất; mũi tên là dấu thứ hai, không phải chữ hay bản đồ.
- Đề xuất cho content-editor (không sửa content/): bỏ cụm "Không mũi tên" trong brief hai hình; `q4_fish` brief "đàn cá bạc bơi lên vùng nước lạnh xanh lam có băng nổi ở trên, nước ngọc ấm ở đáy, bọt sau đuôi, một mũi tên giấy chỉ lên"; alt giữ. `q4_fur` brief "đàn cá bạc bơi từ nước lạnh có băng ở mép trái sang nước xanh ngọc ấm dưới mặt trời, bọt sau đuôi, một mũi tên giấy chỉ phải" (thay "ửng cam"); alt giữ. Nền là kem nhạt `#F1E6CC` cho cả hai.

### dev vòng 3 (11/12)

- `pgrep -x xcodebuild` rỗng. Brief `q4_fish`/`q4_fur` đổi nên chạy lại `import` + EN (`run-en.sh`) + một bản `run-vi.sh` (PID 56744, 19:3x → 19:41, `VIDONE`): **0 clip mới EN/VI** (chữ bé nghe không đổi; cache 33 959 / 33 793 giữ nguyên).
- `images fetch` chủ đề #9: exit 0, 0 lỗi, **2 hình tự vẽ xử lý mới**. `images check` Scientist: 67 file, lệch khung 0, `image_small` 0, `image_reused` 0; `same_as` chết 0, chuỗi 0.
- `validate` toàn kho: **0 lỗi, 432 cảnh báo**.
- Build 6 bước đều **exit 0** (ALLDONE 20:38:46): phẳng 19:42, `--split` 43 s, `publish --dry-run`, `check-pack` phẳng 1 185 s, remote 1 774 s, `check-bundle` 345 s.
- **Hash:** phẳng `baaf45b88775` → **`e6de51f6887f`**; tách `bde69d653cff` → **`26e6cf21160a`**. Không commit.

### tester vòng 3 (11/12)

Gói kiểm: phẳng `e6de51f6887f`, tách `26e6cf21160a`. Trước khi chạy: `pgrep -x xcodebuild` rỗng, `memory_pressure` free 36%, đĩa trống 47 GB. Một lượt, chỉ iPhone 16 `3E0435D8-…`, `TEST_RUNNER_SK_MUTE_AUDIO=1`. `bootstrap.sh` exit 0, `build-for-testing` exit 0, `test-without-building` exit 0 (`build/sk167v3t.log`, `build/sk167v3t.xcresult`). Máy ở trạng thái Shutdown sau test.

**Kết quả: 3 pass, 0 fail.**
- `testPackRebuiltForSK167` PASS (0,15 s): lỗi dòng 99 của vòng 2 đã hết.
- `testChangedParagraphsWithVIFit` PASS (125 s): bảy đoạn đổi, gồm `7 p1`, `8 p1` có câu hỏi dẫn, fit EN/VI không tràn.
- `testLesson4ToReward` PASS (110 s).

**Ảnh `sk167-l4-04-quiz-q4`:** hai thẻ cá nay phân biệt được ở cỡ thẻ. Thẻ `q4_fish`: dọc, chủ đạo xanh lạnh có băng ở trên, cá đầu hướng lên, mũi tên trắng chỉ lên. Thẻ `q4_fur`: ngang, có mặt trời, nước xanh ngọc ấm, cá đầu hướng phải, mũi tên chỉ phải. Hết dải cam giống cát. Không còn lỗi vòng 2. Ghi chú nhỏ (góp ý): ô chọn ở góc trên phải thẻ `q4_fur` che một phần tia mặt trời, không ảnh hưởng nhận biết.

**Tiêu chí:** đạt các mục tester vòng 2 còn treo (test xanh, hai thẻ cá phân biệt được, fit đoạn đổi 0 tràn). Chưa kiểm lại: `ContentPackTests`, `KeyPointPicturesTests` (ngoài ba test được duyệt), và số liệu `validate`/`images check`/hash lấy từ báo cáo của dev, không chạy lại.

### pm nghiệm thu (11/12)

**ĐẠT, đóng ticket.** Ba vòng sửa (vòng 3 là vòng cuối): lượt máy 1 25/26 (lỗi test `historyTopic`), vòng 2 1/2 (test còn đòi chữ cũ 07 p5; thẻ `q4_fish`/`q4_fur` gần giống nhau, nước ấm như cát), vòng 3 **3/3** (`testPackRebuiltForSK167`, `testChangedParagraphsWithVIFit` 7 đoạn gồm 07/08 p1, `testLesson4ToReward`). `ContentPackTests` 16/16, `KeyPointPicturesTests` 2/2, `testLesson8ToReward` pass ở lượt 1 (gói sau đó chỉ đổi chữ/hình #9, không đổi cấu trúc).
- Vòng 3: designer vẽ lại `q4_fish` (dọc, lạnh, mũi tên lên) và `q4_fur` (ngang, ấm, mặt trời, mũi tên phải); pm sửa brief hai lựa chọn trong `04` (bỏ "Không mũi tên", bỏ "ửng cam"; mũi tên giấy nhỏ được phép vì thẻ chỉ hiện hình, hướng bơi là ý của câu).
- Gói cuối: phẳng `e6de51f6887f`, tách `26e6cf21160a` (trước SK-167 `1196abd6afcb` / `d0637825415c`). `validate` 0 lỗi, `images check` Scientist 0.
- `[CẦN KIỂM]` mới: 5 ở #9 (01 ba bậc than, 02 CO₂ ~1,5 lần, 03 thuỷ triều, 08 nước có ga, 08 đầm lầy than bùn) + `di-truyen/06` sửa nguồn → `cho-duy.md` mục 9.
- Nợ nhận lại (không chặn): ô chọn góc phải che một phần tia mặt trời ở thẻ `q4_fur`; ngưỡng `arrange_label_max_chars` 44/48 mới đo iPhone 16 cỡ chữ mặc định (iPad, Dynamic Type lớn chưa đo); 2 clip VI mới còn cờ (mục 8).
