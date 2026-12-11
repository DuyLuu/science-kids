# SK-168 · Nợ nội dung và ảnh Discoverer sau viết lại (A5e)

Trạng thái: todo · Ngày: 2026-12-11 · Phụ trách: pm (bước 0) → content-editor ×5 (A–E, mỗi phiên ≤ 7 bài) ∥ designer → dev (pipeline) ∥ ios-dev (test) → tester · Tester: tester

Nguồn:
- `docs/autopilot.md` dòng A5 (đoạn "Thêm 09/12 lô 7" tới "Thêm 10/12 lô 11 (SK-160)").
- Mục "Nợ mới (ghi `autopilot.md` A5)" của [SK-152](SK-152-rewrite-discoverer-9-changing-states.md) (Quyết định sau vòng 3), [SK-157](SK-157-rewrite-discoverer-11-how-plants-live.md), [SK-158](SK-158-rewrite-discoverer-12-light-shadows-rainbows.md), [SK-159](SK-159-rewrite-discoverer-13-sounds.md), [SK-160](SK-160-rewrite-discoverer-14-protecting-nature.md) (mã O4–O33).
- [SK-166](SK-166-debt-tooling-image-pointers-app.md): bảng nợ chung, số trước của dev, quyết định pm từng dòng (dòng nào chuyển về đây, hướng `multi_choice`).
- **Số trước (chép từ SK-166, pm 11/12).** Đo trên HEAD `51d7239` (dev bước 0 SK-166); "sau SK-166" là số sau sửa máy kiểm và ảnh của SK-166 (chưa đổi chữ Discoverer). Chi tiết theo chủ đề ở SK-166 Thảo luận "dev số trước" mục 1, 2, 5.
  - `validate` Discoverer (108 bài + 15 topic): 199 cảnh báo, `md_needs_check` 111; `rubric_term_ceiling` 13; `rubric_lead_sentence` 1 (`be-mat-trai-dat/05:198`); `image_reuse_target_missing` 2 (*Sông hồ* `01:410`, `06:330`); `alt_words_en` 9 (`nao-bo-va-giac-quan` 4, `ho-hap` 5); `age_words_en` 3; `hint_too_long` 2; `arrange_label_long` 3 (*Sông hồ*; đã nhận lại ở SK-166: hiện trọn, dài nhất EN 26 / VI 28). Ngoài phạm vi ticket này (A5, ticket riêng sau SK-168): `topic_play_repeat` 14, `topic_play_variety` 2, `topic_last_not_capstone` 3, `topic_quiz_same_sequence` 20, `topic_format_unused` 5, `warmup_same_format` 7, `arrange_layout_mismatch` 4.
  - `multi_choice_single_correct` (luật mới SK-166): **25** câu Discoverer "Pick all…" một đáp án đúng, đủ danh sách ở SK-166 "dev số trước" mục 5 (trải 14 chủ đề, không chỉ *Ánh sáng* và *Bảo vệ thiên nhiên*).
  - `terms --group discoverer`: mặc định 13 bài vượt trần 3; `--unbold group` 30 bài vượt, gồm `ho-hap/03` 8.
  - `images check` Discoverer: lệch khung 0; `image_small` 42 → **4** sau SK-166 (`khung-long` `tray_mammoth`, `q3_mammoth`, `vocab.mammoth`, `q4_hen_eggs`); `image_reused` 169 (*Hệ Mặt Trời* 54, *Đại dương* 38 nhận lại); chuỗi `same_as` 16 → **0**, chết 0.
  - Gói: lấy hash sau SK-167 làm mốc "trước" (sau SK-166: phẳng `1196abd6afcb`, tách `d0637825415c`).
- `docs/learning-philosophy.md` mục 6 (rubric K1–K16); `content/TEMPLATE.md`; chữ cấm, tên gọi thống nhất, An toàn ở `_topic.md` từng chủ đề; memory `feedback-generic-nature-content` (G1–G5).

## Mục tiêu
Bé Discoverer (7–9 tuổi) không phải chọn giữa những lựa chọn chỉ để lấp chỗ hay chưa từng được dạy, không nghe `fact` lệch ý ô đang học, và mỗi lời giải thích có "vì… nên…": team trả các nợ nhẹ Discoverer mà lô viết lại D7–D11 đã nhận để đóng nhanh.

## Phạm vi
**1. Nội dung (content-editor, năm phiên, mỗi phiên ≤ 7 bài; mỗi phiên làm trọn vòng của mình và `_topic.md` chủ đề mình)**

| Phiên | Bài / file | Việc |
| --- | --- | --- |
| A (#11 *Cây sống thế nào?*, 5 bài) | `01` q3 "cactus" chưa dạy (đổi "sunflower"?); `02` câu gỗ đỏ "taller than a very tall building" mơ hồ, `q3_soil` lấp chỗ; `03` q3 "moonlight" ngoài ô, `:195` ô "Catching light" chỉ cây nhiệt đới Á (G5); `06` q4 "Bees, birds and bats" chỉ ở từ vựng; `08` q4 "spider plant babies" chưa dạy | K10/K11: đổi sang điều đã dạy có hình, hoặc nhận; G5 thêm một cây nơi khác |
| B (#12 *Ánh sáng, bóng và cầu vồng*, 7 bài) | K11 lựa chọn lấp chỗ: `01` q2 "salty/sticky", `02` q2 "rock/leaf", q3 "seashell/icicle", `03` q3 "snail shell", `05` q2 "smell", `06` q2 "smell/taste", `07` q2 "melt/grow"; `03:139` `fact` "Nothing… faster than light" lệch ý bài; ghi chú "mọi vật" `_topic.md:97`, `:233`, `07:33`, `:119`, `:567`, `:640` | lựa chọn sai có lý, cùng loại với đáp án; `fact` đúng ý ô |
| C (#13 *Âm thanh quanh ta*, 5 bài) | K11: `01` `q1_sunlight`, `04` `q1_moon`, `05` `q1_shiny`, `06` `q2_smell`; `fact` lệch ý ô `05:136`, `05:156`, `06:138`; dòng tự chấm `07:36` sai thứ tự (ghi chú) | như B |
| D (#14 *Bảo vệ thiên nhiên*, 6 bài) | O4 (`01` q4 ngựa vằn, sư tử chưa có ở ô Học); O5 `fact` lệch ý ô (`01:181`, `:200`, `02:135`, `:154`, `03:134`, `05:155`); O14 (`04:27`, `06:27` ý 1 tên đứng đầu); O20 (`05` q4 đề lộ nguyên nhân, lựa chọn "sea too salty"); O30 K11 (`03:383–391`, `04:328`, `05:391–407`, `:499`, `06:362–378`); O32 thiếu vì/nên (`02:348`, `:489`, `:522`, `05:522`, `:554`, `06:326`); O33 K4 thiếu so sánh "cân bằng" (02), rác trôi (04); `02:389` q3 "grass" + ảnh `q3_bare` có hang thỏ; `05:165` ví dụ cá mập lặp ý và lộ thẻ Chơi; `02:142` ví dụ hai vế | giữ luật chủ đề nhạy cảm (hy vọng, không doạ, không đổ lỗi, "We can" chỉ ô cuối 06, không tên nước cạnh việc hại) |
| E (#9, #10, #3; 6 bài) | *Nước đổi dạng* K11 nhãn gắn ảnh: `04` q2 "wind", "rain"; `06` q3 "river"; `07` q1 "sandy beach", "rice field"; *Sông hồ* `01:410`, `06:330` brief trỏ `q2_cloud` không còn (sửa rẻ bằng `w3_cloud` của `cay-song-the-nao/re-hut-nuoc`, nếu SK-166 chuyển về); *Hô hấp* `03` K14 `--unbold group` 8 (`bare`) | nhãn đổi cùng ảnh mới; K14 hạ hay nhận |

Cộng các dòng SK-166 bước 0 chuyển về đây (`instruction` `multi_choice` một đáp án *Ánh sáng* `01`, `05`, `08` q3, *Bảo vệ thiên nhiên* `02:391`, `06:387` nếu pm chọn đổi; ảnh lệch khung/`image_small` phải đổi nội dung). Luật soạn như SK-164 (`id:` giữ, `version` HEAD + 1 khi đổi đáp án/lựa chọn/điều hỏi, chỉ đổi lời thì `> version giữ 1 (SK-168): …`, mỗi so sánh mới một `> [CẦN KIỂM]`). Sau mọi lượt sửa chữ kiểm K10 cho câu Quiz dựa vào câu vừa sửa (bài học R3 SK-163).

**1b. Từ SK-166 (pm 11/12):** mỗi phiên A–E đổi `instruction` các câu `multi_choice_single_correct` của chủ đề mình (25 câu, danh sách SK-166) thành "Pick the right answer or answers." / "Em chọn đáp án đúng (có thể nhiều hơn một)." hoặc sang `single_choice` (đổi dạng thì `version` HEAD + 1); câu thuộc chủ đề ngoài A–E (*Bề mặt Trái Đất*, *Đá và đất*, *Đại dương*, *Hệ Mặt Trời*, *Khủng long*, *Não bộ*, *Thời tiết*) chia vào phiên E hoặc phiên thứ sáu nếu E quá 7 bài; luật về 0 ở Discoverer. `alt_words_en` 9 (`alt` là chữ của editor). Brief *Sông hồ* `q2_cloud` đã chốt chuyển về đây.

**2. Ảnh (designer):** từ SK-166: 4 `image_small` đổi nội dung (`mammoth` ×3 → ảnh mô hình Royal BC Museum CC BY 2.0, alt "A model of a mammoth"; `q4_hen_eggs` → `Eggs (5237987733).jpg` CC BY 2.0, alt "in straw", sửa brief md "rổ mây lót vải đỏ"); ba góp ý tester: `ho-hap/01` `q4_tank` khó nhận ra bình khí, `khung-long/04` `tray_flat_teeth` dải trắng ~45%, `red_soil` nhoè (gốc 7 chỗ): thay hoặc crop lại cùng nội dung. Lượt máy chụp một chỗ cho mỗi gốc `same_as` đổi ở SK-166 (`tray.tray_mountain`, `tray.tray_island`, `tray.tray_white_cloud`). Ảnh hay hình giấy cắt cho khoảng 26 lựa chọn/thẻ đổi (B 7, C 4, D 5, E 5, A tới 5), CC0/PD/CC BY hoặc giấy cắt style E, không AI; `02:389` ảnh `q3_bare` không hang thỏ nếu D giữ câu. Bàn giao kèm bảng "khoá · ảnh mới · `alt` · chữ bé nghe nào tả ảnh cũ". Grep `same_as` và brief "Dùng lại hình" trước khi bỏ khoá (nhiều bài Discoverer mượn khoá chéo chủ đề).

**3. App (ios-dev):** bảng test theo số máy mới; UI test `SK168…` chơi trọn một bài mỗi phiên (A–E) tới Thưởng, bật VI, lời mascot không cắt; `SK117DiscovererPlayUITests` các chủ đề chạm.

**4. Dev:** A1/A2/A3 (bảng dòng đỏ theo cột, A3 có cột A3), `tts` EN + VI một bản `run-vi.sh` (khoá SK-166), `build` 6 bước.

**5. Tester:** soát từng dòng nợ ở Phạm vi (có khoá ảnh); chấm đủ K1–K16 mọi bài dựng lại hay đổi ý chính, và ít nhất một bài mỗi chủ đề #11–#14; một lượt iPhone 16.

## Ngoài phạm vi
- Máy kiểm, chuỗi `same_as`, lệch khung/`image_small` cùng nội dung: SK-166.
- Đã nhận ở lô, không làm: `arrange_layout_mismatch` *Cây sống* `04:502`, `06:481` (tester: không lệch ý); K6 "but" *Ánh sáng* `04`, `08`; `image_reused` *Hệ Mặt Trời*, *Đại dương*; ghép ý gap 2 *Cây sống*.
- Đổi dạng Chơi, lộ trình, thứ tự/tên/số bài.
- Scientist: SK-167. Explorer: giữ A5.

## Tiêu chí nghiệm thu
**Bước 0**
- [ ] Thảo luận có bảng mọi dòng nợ ở Phạm vi (`file:dòng` theo HEAD · việc · đề xuất · ảnh cần), A–E và designer đề xuất; pm chốt từng dòng (sửa / nhận lại có lý do) ở Quyết định trước vòng 1.

**Nội dung**
- [ ] Mỗi lựa chọn K11/K10 kê ở Phạm vi (khoảng 26 chỗ) đã đổi sang lựa chọn có lý (đã dạy ở bài hay bài trước, có hình) hoặc có dòng `> K11:` lý do pm nhận; tester kiểm từng dòng, có khoá ảnh. Dán số "đổi / nhận" theo phiên.
- [ ] Mỗi `fact` lệch ý ô (*Ánh sáng* `03:139`, *Âm thanh* `05:136`, `05:156`, `06:138`, O5 ×6) nói đúng ý ô của nó; mỗi lời giải thích O32 có "vì… nên…" (hay tương đương VI); O33 có so sánh K4 hoặc lý do.
- [ ] *Bảo vệ thiên nhiên*: luật chủ đề nhạy cảm đạt sau sửa (tester grep "We can", tên nước, dự báo); O4, O14, O20, `02:389`, `05:165`, `02:142` đã sửa hoặc nhận có lý do.
- [ ] Ghi chú `>` không còn chữ cũ: "mọi vật" ở sáu dòng *Ánh sáng* (trừ dòng lịch sử ghi rõ "đã bỏ"); `07:36` *Âm thanh* đúng thứ tự; brief *Sông hồ* `01:410`, `06:330` trỏ khoá có thật (`image_reuse_target_missing` 0).
- [ ] K14: `terms --group discoverer` (mặc định và `--unbold group`) không bài nào tăng; `ho-hap/03` ≤ 4 hoặc nhận (dán bảng trước → sau).
- [ ] `_topic.md` #9–#14 khớp ý chính và lựa chọn đã đổi (tester so từng dòng đổi).
- [ ] Tester chấm đủ K1–K16 mọi bài dựng lại/đổi ý chính và ít nhất một bài mỗi chủ đề #11–#14; lưới mỗi bài một dòng × 16 cột; 0 T nặng. Bài còn lại soát K3, K10, K11, K12, K13.

**Máy, ảnh, build**
- [ ] `validate` toàn kho 0 lỗi; ở bài đã sửa `age_words_en`, `hint_too_long`, `fact_numbers`, `fact_words_en`, `rubric_*` = 0 trước TTS; `images check` Discoverer không tăng lệch khung, `image_small`, `twice_in_run`, `option_and_card` so số trước; `same_as` chết 0, chuỗi 0.
- [ ] Ảnh mới chỉ CC0/PD/CC BY hoặc giấy cắt style E, credit đủ, không AI; ảnh không mở được trang gốc ghi tên để pm đưa `cho-duy.md` mục 8; tester mở bằng mắt từng ảnh.
- [ ] Một bản `run-vi.sh` (khoá SK-166) có dòng PID; số clip mới EN/VI, số clip VI còn cờ; sáu bước build exit 0; hash gói trước → sau.
- [ ] iPhone 16 (tắt tiếng SK-113): `SK168…` (một bài mỗi phiên tới Thưởng, bật VI), `SK117DiscovererPlayUITests` chủ đề chạm, `ContentPackTests`, `KeyPointPicturesTests` xanh; ghi `memory_pressure`, đĩa trước/sau.

**Kết thúc**
- [ ] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng `cho-duy.md` mục 9.
- [ ] Commit một lần, message có `SK-168`; không push. pm cập nhật `autopilot.md` (A5e, A5 gỡ dòng đã trả), `progress-<ngày>.md`.

## Phụ thuộc
- SK-166 commit trước; SK-167 commit trước (TTS, build và lượt máy tuần tự). Bước 0 (chỉ đọc) có thể chạy khi SK-167 đang ở pipeline.
- Một simulator iPhone 16.

## Quyết định đã ghi
- (pm 11/12) Năm phiên content-editor theo chủ đề, mỗi phiên ≤ 7 bài (bài học E2, E3: phiên quá 7 bài hết ngân sách giữa vòng).
- (pm 11/12, nghiệm thu SK-166) Nhận về đây: 25 câu `multi_choice_single_correct`, `alt_words_en` 9, brief *Sông hồ* `q2_cloud` ×2, 4 `image_small` đổi nội dung, ba góp ý ảnh tester (`q4_tank`, `tray_flat_teeth`, `red_soil`), chụp mẫu ba gốc `same_as` Discoverer. Câu `multi_choice` rải 14 chủ đề nên bước 0 pm chia lại phiên (có thể thêm phiên F).

## Câu hỏi còn mở
- (→ A–E) Mỗi dòng: sửa thế nào hay xin nhận; ảnh cần.
- (→ designer) Ảnh nào có sẵn trong kho dùng lại được (giảm ảnh mới), ảnh nào phải tìm.

## Thảo luận
