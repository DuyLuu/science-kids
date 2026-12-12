# SK-168 · Nợ nội dung và ảnh Discoverer sau viết lại (A5e)

Trạng thái: done (12/12) · Ngày: 2026-12-11 · Phụ trách: pm (bước 0) → content-editor ×5 (A–E, mỗi phiên ≤ 7 bài) ∥ designer → dev (pipeline) ∥ ios-dev (test) → tester · Tester: tester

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
- [x] Thảo luận có bảng mọi dòng nợ ở Phạm vi (`file:dòng` theo HEAD · việc · đề xuất · ảnh cần), A–E và designer đề xuất; pm chốt từng dòng (sửa / nhận lại có lý do) ở Quyết định trước vòng 1. (pm 12/12: bảng 52 dòng A1–G4 theo HEAD `0854791`; chốt ở Quyết định "pm 12/12".)

**Nội dung**
- [x] Mỗi lựa chọn K11/K10 kê ở Phạm vi (khoảng 26 chỗ) đã đổi sang lựa chọn có lý (đã dạy ở bài hay bài trước, có hình) hoặc có dòng `> K11:` lý do pm nhận; tester kiểm từng dòng, có khoá ảnh. Dán số "đổi / nhận" theo phiên.
- [x] Mỗi `fact` lệch ý ô (*Ánh sáng* `03:139`, *Âm thanh* `05:136`, `05:156`, `06:138`, O5 ×6) nói đúng ý ô của nó; mỗi lời giải thích O32 có "vì… nên…" (hay tương đương VI); O33 có so sánh K4 hoặc lý do.
- [x] *Bảo vệ thiên nhiên*: luật chủ đề nhạy cảm đạt sau sửa (tester grep "We can", tên nước, dự báo); O4, O14, O20, `02:389`, `05:165`, `02:142` đã sửa hoặc nhận có lý do.
- [x] Ghi chú `>` không còn chữ cũ: "mọi vật" ở sáu dòng *Ánh sáng* (trừ dòng lịch sử ghi rõ "đã bỏ"); `07:36` *Âm thanh* đúng thứ tự; brief *Sông hồ* `01:410`, `06:330` trỏ khoá có thật (`image_reuse_target_missing` 0).
- [x] K14: `terms --group discoverer` (mặc định và `--unbold group`) không bài nào tăng; `ho-hap/03` ≤ 4 hoặc nhận (dán bảng trước → sau).
- [x] `_topic.md` #9–#14 khớp ý chính và lựa chọn đã đổi (tester so từng dòng đổi).
- [x] Tester chấm đủ K1–K16 mọi bài dựng lại/đổi ý chính và ít nhất một bài mỗi chủ đề #11–#14; lưới mỗi bài một dòng × 16 cột; 0 T nặng. Bài còn lại soát K3, K10, K11, K12, K13.

**Máy, ảnh, build**
- [x] `validate` toàn kho 0 lỗi; ở bài đã sửa `age_words_en`, `hint_too_long`, `fact_numbers`, `fact_words_en`, `rubric_*` = 0 trước TTS; `images check` Discoverer không tăng lệch khung, `image_small`, `twice_in_run`, `option_and_card` so số trước; `same_as` chết 0, chuỗi 0.
- [x] Ảnh mới chỉ CC0/PD/CC BY hoặc giấy cắt style E, credit đủ, không AI; ảnh không mở được trang gốc ghi tên để pm đưa `cho-duy.md` mục 8; tester mở bằng mắt từng ảnh.
- [x] Một bản `run-vi.sh` (khoá SK-166) có dòng PID; số clip mới EN/VI, số clip VI còn cờ; sáu bước build exit 0; hash gói trước → sau.
- [x] iPhone 16 (tắt tiếng SK-113): `SK168…` (một bài mỗi phiên tới Thưởng, bật VI), `SK117DiscovererPlayUITests` chủ đề chạm, `ContentPackTests`, `KeyPointPicturesTests` xanh; ghi `memory_pressure`, đĩa trước/sau.

**Kết thúc**
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng `cho-duy.md` mục 9.
- [x] Commit một lần, message có `SK-168`; không push. pm cập nhật `autopilot.md` (A5e, A5 gỡ dòng đã trả), `progress-<ngày>.md`.

## Phụ thuộc
- SK-166 commit trước; SK-167 commit trước (TTS, build và lượt máy tuần tự). Bước 0 (chỉ đọc) có thể chạy khi SK-167 đang ở pipeline.
- Một simulator iPhone 16.

## Quyết định đã ghi
- (pm 11/12) Năm phiên content-editor theo chủ đề, mỗi phiên ≤ 7 bài (bài học E2, E3: phiên quá 7 bài hết ngân sách giữa vòng).
- (pm 11/12, nghiệm thu SK-166) Nhận về đây: 25 câu `multi_choice_single_correct`, `alt_words_en` 9, brief *Sông hồ* `q2_cloud` ×2, 4 `image_small` đổi nội dung, ba góp ý ảnh tester (`q4_tank`, `tray_flat_teeth`, `red_soil`), chụp mẫu ba gốc `same_as` Discoverer. Câu `multi_choice` rải 14 chủ đề nên bước 0 pm chia lại phiên (có thể thêm phiên F).

### pm 12/12 (bước 0, chốt từng dòng của bảng "pm bước 0" ở Thảo luận)

**Luật chung cho mọi phiên**
- `multi_choice` một đáp án (25 câu): **giữ `multi_choice`, đổi `instruction`** thành "Pick the right answer or answers." / "Em chọn đáp án đúng (có thể nhiều hơn một)." Không câu nào đổi sang `single_choice`. Lý do: rẻ hơn (không đổi `version`, không động bảng phân bố `multi_choice_correct_spread` ở `_topic.md`), và bé vẫn phải tự quyết số đáp án (hướng SK-166, tiền lệ SK-167 J). Dưới `instruction` thêm `> version giữ (SK-168): chỉ đổi instruction`. Ghi chú `>` nào còn nói "`instruction` vẫn/giữ Pick all" thì sửa cùng lượt (5 dòng, xem A8, C9, E6).
- `version` HEAD + 1 khi đổi đáp án, lựa chọn, thẻ từ hay điều hỏi; chỉ đổi lời (Học, `fact`, giải thích, ghi chú, `alt`, brief) thì giữ và ghi `> version giữ (SK-168): …`. Mỗi so sánh hay `fact` mới một `> [CẦN KIỂM]`.
- K11 sửa theo hướng SK-167: lựa chọn sai thay bằng điều **đã dạy** ở bài này hay bài trước trong chủ đề, **cùng loại** với đáp án, có hình. Khi lựa chọn đúng chưa được dạy mà khoá ảnh đang bị bài khác mượn (`q3_cactus`, `q3_moonlight`), **dạy nó ở Học** (một ví dụ hay `fact`) thay vì đổi lựa chọn: rẻ hơn, không gãy `same_as`.
- Ngưỡng câu chữ giữ như TEMPLATE (câu chính ≤ 10 từ, ví dụ ≤ 8, `fact` ≤ 10, không số trong chữ bé đọc). Sau mỗi lượt sửa, kiểm K10 cho câu Quiz dựa vào câu vừa sửa (R3 SK-163).

**Chốt từng dòng**
- **Sửa (49 dòng):** A1–A9, B1–B11, C1–C9, D1–D7, D9–D11, E2–E4, E6–E8, G1–G4.
- **Sửa một phần, nhận phần còn lại (1):** D8: thay ảnh `q3_bare` (hang thỏ sai với thỏ rừng); **nhận** `q3_grass` "The grass grows thicker": lựa chọn sai có lý, là chiều ngược của ý chính ba, đã dạy ở ô Balance.
- **Sửa có điều kiện, nhận nếu không đạt (2):** E1 (*Nước đổi dạng* 04 q2): nếu không tìm được hai danh từ đã dạy mà đặt vào câu vẫn có nghĩa nhưng sai, nhận bằng `> K11:` (lý do: câu hỏi một khái niệm `temperature`, mọi danh từ đo lường khác chưa dạy ở Discoverer). E5 (*Hô hấp* 03 K14): hạ ≤ 4 nếu thay được từ không in đậm bằng lời thường mà không chạm ý chính, Quiz, Chơi; không thì nhận, ghi bảng từ (tiền lệ SK-167 J `vong-doi/08`).
- **Thêm so với Phạm vi (pm tìm khi đọc HEAD):** B4 (*Ánh sáng* `03` q2 "melt/grow", cùng lỗi với `07` q2), `01:236` trong B10 (ghi chú "mọi vật" thứ bảy), các ghi chú "`instruction` vẫn Pick all" trong A8, C9, E6. Lý do: cùng bài đã mở, sửa cùng lượt rẻ hơn mở lại sau.
- **Chia phiên cho 12 câu `multi_choice` ngoài #3, #9–#14** (bảy chủ đề không thuộc A–E): A và C nhẹ nhất (5 bài nội dung mỗi phiên) nên nhận. A: *Bề mặt Trái Đất*, *Đá và đất*, *Đại dương*, *Khủng long* (7 câu). C: *Hệ Mặt Trời*, *Thời tiết*, *Não bộ* (5 câu + `alt` *Não bộ* 4). Không cần phiên F: đổi `instruction` và `alt` không tính vào trần 7 bài.
- **Số bài sửa nội dung lớn mỗi phiên:** A 5 · B 6 · C 5 · D 6 · E 6 (đều ≤ 7).
- **Ảnh:** 32 chỗ lựa chọn/thẻ đổi hình (A 1 · B 14 · C 3 · D 9 · E 5), designer mượn ảnh có sẵn trước, chỉ tìm mới khi mượn làm tăng `twice_in_run`/`option_and_card`; cộng 5 ảnh gốc từ SK-166 (G2). Ticket ước "khoảng 26" thấp hơn vì chưa tính bank hai thẻ ở `fill_blank_bank` và B4.
- **Chụp mẫu ba gốc `same_as`** (`tray.tray_mountain`, `tray.tray_island`, `tray.tray_white_cloud`): chuyển từ designer sang lượt máy tester/ios-dev (G3), vì là chụp màn trong app.

### pm nghiệm thu (12/12)
- **E5 `ho-hap/03` K14 nhận** (điều kiện "không thì nhận" ở pm 12/12): 8 từ `--unbold group` là blood, muscles, heart (khái niệm của bài) cùng shade, calm, compare, bar (từ thường, nằm ở nhãn ô và Chơi) và brain (đã dạy ở *Não bộ*). Hạ về ≤ 4 phải đổi nhãn ô và thẻ Chơi, chạm `version` hai câu; không đáng cho một cảnh báo. Tiền lệ SK-167 J `vong-doi/08`. Số K14 toàn nhóm không tăng (mặc định 13, `--unbold group` 30, như HEAD).
- **Nợ nhỏ nhận, ghi `autopilot.md` A5:** `explore_three` alt bài 1/3/4 *Nước đổi dạng* còn nói "lake" (ảnh sông Teno); `q3_floor` sáng; `red_soil` nhạt, loại đá gốc chưa xác nhận (`cho-duy` mục 9); `q1_boulder` hơi giống `q1_lake`; `am-thanh/06` `fact` không tả ảnh giấy cắt (C7); *Ánh sáng* 03 q2 thẻ động từ `turn`/`make` ảnh trừu tượng (cáo, hạt), xem lại khi làm ticket đa dạng Chơi; một `multi_choice` một đáp án dùng câu khác câu chuẩn (không "Pick all"); "Cô-xta" `bao-ve/06` có thể đọc kiểu Anh; 1 277 dòng cờ VI cộng dồn chưa nghe.
- **Lượt máy:** tester một lượt (`ContentPackTests` 16/16, `KeyPointPicturesTests` 2/2, `SK168…` 6/6). Lệnh phiên chính giao tester bỏ sót `SK117DiscovererPlayUITests` chủ đề chạm (lỗi giao việc, không phải lỗi app); phiên chính chạy bổ sung một lần trên cùng bản build (`test-without-building`, không build lại, iPhone 16, `TEST_RUNNER_SK_MUTE_AUDIO=1`): 12/12 pass, gồm `testNaturePackRebuiltForSK160`, 910 s; đĩa trống 50 GiB trước và sau. Log `apps/ios/build/sk168-sk117.log`.
- **Ảnh xem bằng mắt** (phiên chính, từ `sk168.xcresult`): `a-02-quiz-q3` (rễ, lông hút, lá, hoa trắng), `b-02-quiz-q2` (block/turn/make), `b-02-quiz-q3` (`q3_floor`), `c-02-quiz-q1` (mưa to, gió qua cỏ, sét), `d-02-quiz-q2` (common/gone/endangered), `d-02-quiz-q4` (tê tê, hoa dại, ruộng), `e-02-quiz-q3` (sương mù, mây, sương trên lá, hơi thở bò rừng), `a-00-play` (bong bóng có dòng VI): khớp nhãn, không cắt chữ.
- `cho-duy.md` mục 9 thêm 21 `[CẦN KIỂM]` SK-168. Gói `48828155575f` / tách `b84197142694`. **Done.**

## Câu hỏi còn mở
- ~~(→ A–E) Mỗi dòng: sửa thế nào hay xin nhận; ảnh cần.~~ pm chốt 12/12 (Quyết định "pm 12/12"); đề xuất câu chữ trong bảng chỉ là gợi ý, editor được đổi nếu giữ đúng hướng, ghi lý do.
- (→ designer) Trong 32 chỗ ở G1, chỗ nào mượn được ảnh có sẵn, chỗ nào phải tìm; bàn giao bảng "khoá · ảnh mới · `alt` · chữ bé nghe nào tả ảnh cũ".
- (→ C) C2: *Giông, sấm và sét* đã dạy "sấm không do mây va nhau" chưa? Chưa thì dùng "heavy rain".

## Thảo luận

### pm bước 0 (12/12)
Đọc trên HEAD `0854791` (cây sạch; `content/discoverer` không đổi từ SK-167). Số dòng `multi_choice_single_correct` và `alt_words_en` lấy từ `validate` cuối SK-167 (`/private/tmp/claude-501/s/235946646309/scratchpad/S167/val_all3.txt`), khớp đúng 25 và 9 câu của SK-166. Đường dẫn dưới đây bỏ tiền tố `content/discoverer/`; dòng là dòng của khoá hay khối (`#### option …`, `fact.en`, `instruction.en`). Cột "Ảnh": số hình lựa chọn/thẻ phải đổi (0 = không). Chốt từng dòng ở Quyết định "pm 12/12".

**Phiên A: #11 *Cây sống thế nào?* + `multi_choice` bốn chủ đề + md *Khủng long* (5 bài nội dung)**

| # | `file:dòng` | Việc | Đề xuất | Ảnh |
| --- | --- | --- | --- | --- |
| A1 | `cay-song-the-nao/01:483` (q3 `q3_cactus`, giải thích `:459`, `:461`) | K10: cactus chưa dạy ở bài 1 | Giữ lựa chọn và khoá (bài 09 mượn `q3_cactus` ở `09:282`, `09:320`). Dạy ở Học: `explore_anchor` ví dụ 3 `:198` → "a sunflower or a cactus stands on its roots" / "hướng dương hay xương rồng đều đứng nhờ rễ". q3 `version` giữ | 0 |
| A2 | `cay-song-the-nao/02:251` (ví dụ ô Tall trees) | So sánh mơ hồ "taller than a very tall building" | So với vật bé biết, không số: "a redwood is taller than a football field is long" / "cây gỗ đỏ còn cao hơn sân bóng đá dài"; sửa `[CẦN KIỂM]` `:258` (gỗ đỏ cao nhất khoảng 115 m, sân bóng khoảng 105 m) | 0 |
| A3 | `cay-song-the-nao/02:455` (q3 `q3_soil`; ghi chú `:338`, `:669`) | K11: "the soil" không phải bộ phận cây, lấp chỗ | Đổi thành "root hairs" / "lông hút" (dạy ở bài 1; nằm dưới, gửi nước lên, không nhận từ thân). `feedback` theo chiều nước. `version` 1 → 2 | 1 (ảnh chụp lông hút CC; không có thì mượn `q2_hairs` giấy cắt bài 01 và sửa dòng "Kiểu hình" `:338`) |
| A4 | `cay-song-the-nao/03:464` (q3 `q3_moonlight`) | K10: "ánh trăng quá yếu" chưa có ở Học | Giữ lựa chọn và khoá (bài 09 w2 mượn `09:110`). Dạy ở `fact` ô Making food `:206` → "Moonlight is too dim. Leaves make food by day." / "Ánh trăng quá yếu. Lá làm thức ăn ban ngày."; chuyển dòng `[CẦN KIỂM]` `:428` lên dưới `fact`. `version` giữ | 0 |
| A5 | `cay-song-the-nao/03:195` (ô Catching light ví dụ 2) | G5: chỉ cây nhiệt đới châu Á | "banana and giant water lily leaves are huge" / "lá chuối, lá súng nia rất to" (súng nia Nam Mỹ) + `[CẦN KIỂM]` | 0 |
| A6 | `cay-song-the-nao/06:439` (q4 câu; `[CẦN KIỂM]` dơi `:449`) | K10: "birds and bats" chỉ có ở thẻ thưởng | "Bees and butterflies that help flowers are {1}." / "Ong và bướm giúp hoa đều là {1}." (ô `explore_nectar` có bướm; ảnh `q4_pollinators` là ong và bướm). Bỏ dòng dơi `:449`. `version` 1 → 2 | 0 |
| A7 | `cay-song-the-nao/08:440` (q4 `q4_spider`; ghi chú `:438`) | K10: lan chi chưa dạy | Dạy ở Học: `explore_copy` ví dụ 2 `:207` → "a spider plant's babies have its striped leaves" / "cây con của lan chi cũng có lá sọc như mẹ". Sửa ghi chú `:438` (bỏ "bé chưa thấy lan chi ở Học"). `version` giữ | 0 |
| A8 | `multi_choice` 10 câu: `cay-song-the-nao/04:401`, `06:386`, `08:427`; `be-mat-trai-dat/01:395`, `05:500` (+ ghi chú `05:510`, `05:822`); `da-va-dat/10-mary-anning-nguoi-san-hoa-thach:496`, `14:453`; `dai-duong/03:411`, `06:431`; `khung-long/05:480` | "Pick all…" mà một đáp án đúng | Đổi `instruction` (luật chung ở Quyết định); hai ghi chú `be-mat-trai-dat/05` viết lại theo chữ mới | 0 |
| A9 | `khung-long/02:362` (`tray_mammoth`), `:555` (`q3_mammoth`), `:749` (từ `mammoth`); `khung-long/03:592` (brief `q4_hen_eggs`) | Chữ md theo ảnh mới G2 (SK-166) | `alt.en` "A model of a mammoth" (VI "Mô hình voi ma mút"), brief nói ảnh mô hình bảo tàng; brief trứng bỏ "rổ mây lót vải đỏ", `alt` nói "in straw". Làm sau khi designer chốt ảnh | 0 (ảnh ở G2) |

**Phiên B: #12 *Ánh sáng, bóng và cầu vồng* (6 bài nội dung)**

| # | `file:dòng` | Việc | Đề xuất | Ảnh |
| --- | --- | --- | --- | --- |
| B1 | `anh-sang-bong-va-cau-vong/01:400` `q2_salty`, `:409` `q2_sticky` (câu `:382`) | K11 thẻ lấp chỗ | Hai tính từ về ánh sáng đã dạy ở bài: gợi ý "bright" (sai nếu câu nói ban đêm: có thể sửa câu thành "At night, owls can still see in {1} light.") và một từ của ô Total darkness. `version` + 1 | 2 |
| B2 | `02:420` `q2_rock`, `:429` `q2_leaf` (câu `:402`) | K11 | Danh từ vật chỉ hắt sáng đã dạy: "dewdrop" (thẻ Chơi `:330`) + một vật hắt sáng khác của bài 1–2. **Tránh "beetle"** (đom đóm là bọ cánh cứng, câu thành đúng). `version` + 1 | 2 |
| B3 | `02:466` `q3_shell`, `:485` `q3_ice` | K11: vỏ sò, cột băng chưa dạy | "a shiny beetle" (thẻ Chơi `:310`), "a snowy mountain" (thẻ Chơi `:320`, ô Bounced light "water and snow"). Không dùng Moon, still lake (đã là lựa chọn q1 `:376`, `:386`). `version` + 1 | 2 (khác ảnh thẻ Chơi) |
| B4 | `03:371` `q2_melt`, `:380` `q2_grow` (câu `:353`) | K11, **thêm** (cùng lỗi `07` q2) | Động từ đã dạy: "make" (bài 2), "turn" (ô Round corners). Không dùng "bounce" (lá có hắt một phần ánh sáng). `version` + 1 | 2 |
| B5 | `03:417` `q3_spiral` (giải thích `:405`) | K11: vỏ ốc không phải ánh sáng | "a dim forest floor" (ô `Dim forest floor` `:192`: không thấy tia). Sửa `explanation_wrong` `:405`. `version` + 1 | 1 (khác thẻ Chơi `:253`) |
| B6 | `03:139` (`fact` ô Sunbeams; `[CẦN KIỂM]` `:141`) | `fact` lệch ý ô (tốc độ ánh sáng) | Nói về đường thẳng: "Dust or mist lets us see light's straight path." / "Bụi hay sương cho ta thấy đường thẳng của ánh sáng." + nguồn mới | 0 |
| B7 | `05:382` `q2_smell` (câu `:354`) | K11 | "size" / "kích thước" (ô Closer to light). `version` + 1 | 1 |
| B8 | `06:381` `q2_smell`, `:390` `q2_taste` (câu `:362`) | K11 | "colour" (bài 5) + một danh từ của bóng không đổi trong ngày. **Tránh** "direction", "shape", "position" (đổi thật, câu thành đúng). `version` + 1 | 2 |
| B9 | `07:392` `q2_melt`, `:401` `q2_grow` (câu `:373`) | K11 | "block" (từ core bài 3), "make" (bài 2). `version` + 1 | 2 |
| B10 | Ghi chú "mọi vật hắt sáng": `_topic.md:97`, `:233`, `01:236`, `07:33`, `:119`, `:567`, `:640` | Ghi chú lệch câu chính đã sửa ("most things", `07:135`) | Đổi thành "hầu hết vật"; giữ dòng lịch sử `07:126` (đã ghi rõ đổi). `_topic.md:76` là câu quan niệm sai, giữ | 0 |
| B11 | `multi_choice`: `01:425`, `05:398`, `08:400` | "Pick all…" một đáp án | Đổi `instruction` | 0 |

**Phiên C: #13 *Âm thanh quanh ta* + `multi_choice` ba chủ đề + `alt` *Não bộ* (5 bài nội dung)**

| # | `file:dòng` | Việc | Đề xuất | Ảnh |
| --- | --- | --- | --- | --- |
| C1 | `am-thanh-quanh-ta/01:370` `q1_sunlight` | K11 | Cùng dạng "something …": "something very big" / "một vật rất to" (sai: cánh ong nhỏ cũng kêu, `fact` `:182`). `version` + 1 | 1 (vật to đứng yên, ví dụ tảng đá) |
| C2 | `04:330` `q1_moon` | K11 | "clouds bumping together" / "mây va vào nhau" (quan niệm sai hay gặp; editor kiểm *Giông, sấm và sét* đã nói; chưa thì "heavy rain"). `version` + 1 | 1 |
| C3 | `05:358` `q1_shiny` (câu `:330`) | K11 | "quiet" / "nhỏ" (ô High is not loud: to/nhỏ khác cao/thấp). `feedback` nói ễnh ương kêu to. `version` + 1 | 1 |
| C4 | `06:389` `q2_smell` (câu `:362`) | K11 | "flash" / "ánh chớp" (bài 4 ô Flash, then boom; thứ ta nhìn). `version` + 1 | 0 (mượn `explore_lightning` *Giông, sấm và sét*) |
| C5 | `05:136` (`fact` ô High and low; nguồn `:138`) | `fact` lệch ý (chim hót lúc rạng sáng) | "Small birds have tiny throats, so they sing high." (không trùng giải thích q1 `:335`) + `[CẦN KIỂM]` | 0 |
| C6 | `05:156` (`fact` ô High is not loud; nguồn `:158`) | `fact` lệch ý (sấm kéo dài) | "A lion's roar is loud and low." + `[CẦN KIỂM]` | 0 |
| C7 | `06:138` (`fact` ô What is an echo?; nguồn `:141`) | `fact` lệch ý (tiếng dơi quá cao) | Câu về tiếng vọng, ví dụ "A shout in an empty hall can come back." (không trùng ví dụ ô, không trùng bài 7) + `[CẦN KIỂM]` | 0 |
| C8 | `07:36` | Ghi chú tự chấm sai thứ tự | Xếp lại theo số K (K4, K5, K10, K11, K12, K13) | 0 |
| C9 | `multi_choice` 7 câu: `am-thanh-quanh-ta/01:444`, `05:420`; `he-mat-troi/02:424`, `07:468`; `thoi-tiet-va-thien-tai/05-an-toan-khi-co-bao-lu:474`, `05-sat-lo-dat-va-lu-quet:498` (+ ghi chú `:509`); `nao-bo-va-giac-quan/01:475`. `alt_words_en` 4: `nao-bo-va-giac-quan/03:136`, `:403`, `:613`, `04-giac-quan-cua-con-vat:173` | `instruction`; `alt` 11 từ > 10 | `instruction` như luật chung. `alt.en` → "An eye, ear, nose, tongue and hand" (7 từ), VI giữ | 0 |

**Phiên D: #14 *Bảo vệ thiên nhiên* (6 bài nội dung; giữ luật chủ đề nhạy cảm)**

| # | `file:dòng` | Việc | Đề xuất | Ảnh |
| --- | --- | --- | --- | --- |
| D1 | `bao-ve-thien-nhien/01:493` q4 (`q4_lion` `:513`, `q4_zebra` `:527`) | O4: ngựa vằn, sư tử chưa có ở Học | Giữ câu (thẻ `q4_zebra` là hình câu `02:344`). Dạy ở Học: `explore_consumers` ví dụ 3 `:210` → "zebras eat grass; lions hunt zebras" hay ví dụ ô Food web. `version` giữ | 0 |
| D2 | O5 `fact` lệch ý ô: `01:181` (Producers), `01:200` (Consumers), `02:135` (Predator and prey), `02:155` (Up and down), `03:134` (One kind), `05:155` (Caught or picked) | `fact` nói chuyện khác ý ô | Gợi ý: `01:181` "Seaweed grows where sunlight reaches, so it can make food."; `01:200` "A giraffe eats leaves, because it cannot make food."; `02:135` "A hare can zigzag fast to escape a lynx."; `02:155` "When hares grow few, lynx numbers soon drop too."; `03:134` "Sea otters only have babies with other sea otters."; `05:155` câu về bị bắt/hái quá nhiều, không doạ, không tên nước. Mỗi câu một `[CẦN KIỂM]` | 0 |
| D3 | O14: `04:27`, `06:27` (ý chính 1) | K1: thuật ngữ đứng đầu | `04` "Food, water and a hiding place make a habitat."; `06` "Wild habitats stay safe inside a nature reserve." + VI; câu chính ô tương ứng và `_topic.md` Lộ trình theo; `--key-points` chạy lại | 0 |
| D4 | O20: `05:467` q4 (đề `:472`; `q4_caught` `:494`, `feedback` `:496`; `q4_salt` `:504`) | Đề lộ nguyên nhân; "sea too salty" vô lý | Đề không nói nguyên nhân (gợi ý "Gibbons swing in tall trees. Now this land is fields. Why are few left?"). `q4_salt` → "Too many wild flowers were picked" (ô Caught or picked; sai vì vượn không phải cây). `feedback` `q4_caught` theo đề mới. `version` + 1 | 1 |
| D5 | O30 K11: `03:374` `q2_grow`, `:383` `q2_swim`; `04:329` `q1_rock`; `05:394` `q2_tiny`, `:403` `q2_frozen`; `06:364` `q2_melt`, `:373` `q2_bounce` | Thẻ lấp chỗ | `03`: "recover" (ô Coming back), "hunt" (bài 2). `04`: "food web" (bài 1). `05`: "common" (sai: còn rất ít), "gone" (bài 3; sai: hổ vẫn còn). `06`: "cut" (bài 4), "pick" (bài 5). Mỗi câu `version` + 1 | 7 |
| D6 | O32 thiếu vì/nên: `02:349` (q2), `02:490` (q5), `02:523` (q6), `05:527` (q5), `05:560` (q6), `06:327` (q1) (EN và VI dòng kế) | Giải thích không có lý do | Thêm "so…/because…" (ví dụ `02:349` "Yes! An eagle hunts snakes and fish, so it is a predator."). `version` giữ | 0 |
| D7 | O33 K4: `02:168` (ô Balance), `04:167` (ô `explore_water`, rác trôi) | Thiếu so sánh đời thường | `02`: cân bằng như cái bập bênh; `04`: sông mang rác ra biển như thuyền lá trôi. Mỗi so sánh một `[CẦN KIỂM]` (chỗ khác thật) | 0 |
| D8 | `02:407` `q3_bare` (brief `:411`, `alt` `:412`); `:415` `q3_grass` | Ảnh có hang thỏ (thỏ rừng không đào hang); "grass" | Ảnh mới bãi cỏ gặm trụi không hang; `alt` bỏ "rabbit holes". `q3_grass` nhận (xem Quyết định). `version` giữ | 1 |
| D9 | `05:165` (ví dụ 3 ô Caught or picked; nguồn `:167`) | Lặp ý ví dụ 2 (cá), lộ thẻ Chơi `tray_shark` `:281` | Thay bằng ví dụ "picked" hay loài không có ở Chơi; sửa hay bỏ `[CẦN KIỂM]` `:167` | 0 |
| D10 | `02:142` (ví dụ 1 ô Predator and prey) | Ví dụ hai vế | Tách: ví dụ 1 "the lynx is the predator", ví dụ 3 (thay diệc `:146`) "the hare is its prey"; giữ cả hai từ core trong ô | 0 |
| D11 | `multi_choice`: `02:392`, `06:389` | "Pick all…" một đáp án | Đổi `instruction` | 0 |

**Phiên E: #9 *Nước đổi dạng*, #10 *Sông hồ*, #3 *Hô hấp* (6 bài nội dung)**

| # | `file:dòng` | Việc | Đề xuất | Ảnh |
| --- | --- | --- | --- | --- |
| E1 | `nuoc-doi-dang/04:406` `q2_wind`, `:422` `q2_rain` (câu `:394`) | K11 | Hai danh từ đã dạy ở bài 1–4 mà đặt vào câu vẫn đọc được nhưng sai; tránh "thermometer" (gần đúng). Không có thì nhận `> K11:`. `version` + 1 nếu đổi | 2 (nếu đổi) |
| E2 | `nuoc-doi-dang/06:435` `q3_river` | K11: sông không phải giọt nước bay | "dew" / "sương đọng" (ô Dew: giọt trên lá, không bay trong không khí). `version` + 1 | 1 (khác ảnh `q1_dew` `:322`) |
| E3 | `nuoc-doi-dang/07:357` `q1_beach`, `:375` `q1_rice` | K11: biển cát, ruộng lúa lấp chỗ | "a frozen puddle" (bài 4 thẻ Frozen puddle `04:313`), "melting lake ice" (bài 4 `04:322`): có băng nhưng không cả năm. `version` + 1 | 2 (mượn bài 4 nếu không tăng `twice_in_run`) |
| E4 | `song-ho-va-vong-tuan-hoan-nuoc/01:410`, `06:330` (brief; ghi chú `01:678`) | `image_reuse_target_missing` | Brief → "Dùng lại hình `w3_cloud` ở bài `cay-song-the-nao/re-hut-nuoc`" (tiền lệ `am-thanh-quanh-ta/02:332`); sửa ghi chú `01:678`. `version` giữ | 0 (designer kiểm `same_as` JSON) |
| E5 | `ho-hap/03` (K14 `--unbold group` 8) | Vượt trần | Hạ ≤ 4 nếu rẻ, không thì nhận kèm bảng 8 từ | 0 |
| E6 | `multi_choice`: `nuoc-doi-dang/07:440`; `song-ho-va-vong-tuan-hoan-nuoc/07:478` (+ ghi chú `:490`); `ho-hap/03:407` (+ `ho-hap/_topic.md:296`) | "Pick all…" một đáp án | Đổi `instruction`; hai ghi chú viết lại | 0 |
| E7 | `alt_words_en` 5: `ho-hap/02:199`; `03:593`; `04-moi-loai-tho-mot-kieu:239`, `:432`, `:665` | `alt.en` > 10 từ | `02:199` "Two paths in a body: to the stomach and lungs"; `03:593` "A body drawing with blood paths to arms and legs"; ba dòng `04` "A caterpillar with tiny dots along its side" | 0 |
| E8 | `ho-hap/01:529` `q4_tank` | Ảnh khó nhận ra bình khí (tester SK-166) | Chữ `alt`, brief md theo ảnh mới G2 | 0 (ảnh ở G2) |

**Designer**

| # | Việc | Chi tiết | Ảnh |
| --- | --- | --- | --- |
| G1 | Hình lựa chọn/thẻ đổi | A3 1 · B1–B5, B7–B9 14 · C1–C3 3 · D4 1, D5 7, D8 1 · E1–E3 5 = **32 chỗ**. Mượn ảnh có sẵn (khác bài, không trùng lượt, không trùng thẻ Chơi cùng bài) trước; tìm mới CC0/PD/CC BY hay giấy cắt style E, không AI | 32 chỗ |
| G2 | Năm ảnh gốc từ SK-166 | `mammoth` (một ảnh cho 3 khoá `khung-long/02` `tray_mammoth`, `q3_mammoth`, `vocab.mammoth`; mô hình Royal BC Museum CC BY 2.0); `q4_hen_eggs` (`khung-long/03:586`, `Eggs (5237987733).jpg` CC BY 2.0); `q4_tank` (`ho-hap/01:529`); `tray_flat_teeth` (`khung-long/04:295`, dải trắng ~45%); `red_soil` (một gốc, 7 chỗ, nhoè) | 5 |
| G3 | Chụp mẫu ba gốc `same_as` | `tray.tray_mountain`, `tray.tray_island`, `tray.tray_white_cloud`: chuyển sang lượt máy tester/ios-dev | 0 |
| G4 | Grep trước khi đổi/bỏ khoá | `same_as` và brief "Dùng lại hình": đặc biệt `q3_cactus`, `q3_moonlight` (bài 09 mượn, **không đổi**), `q4_zebra` (`02:344`), `q3_bare`, `q2_cloud`/`w3_cloud` | 0 |

### pm giao việc vòng 1 (12/12)
Chung cho cả năm phiên: đọc mục Quyết định "pm 12/12" trước; đọc lại file ngay trước mỗi lần sửa (dòng có thể trôi khi phiên khác sửa `_topic.md`); `id:` giữ; `version` + 1 chỉ khi đổi lựa chọn/thẻ/điều hỏi; chỉ sửa trong `content/`; xong ghi vào Thảo luận một bảng "`file:dòng` · đổi gì · khoá ảnh cần (mô tả hình) · `version`", danh sách `[CẦN KIỂM]` mới, và việc nhờ phiên chính chạy (`validate --min-app-version 0.4.0 --key-points` thư mục mình, `terms --group discoverer` cả mặc định và `--unbold group`). Gợi ý câu chữ trong bảng là gợi ý; đổi thì ghi lý do.

**→ content-editor phiên A**
1. `cay-song-the-nao/01:198` thêm cactus vào ví dụ ô Holding on (A1); q3 giữ.
2. `cay-song-the-nao/02:251` + `:258` so sánh gỗ đỏ (A2); `02:455` `q3_soil` → "root hairs", `version` 1 → 2, ghi chú `:338`, `:669` (A3).
3. `cay-song-the-nao/03:206` `fact` ánh trăng, chuyển `[CẦN KIỂM]` `:428` (A4); `03:195` ví dụ súng nia (A5).
4. `cay-song-the-nao/06:439` câu q4 ong và bướm, bỏ `:449`, `version` 1 → 2 (A6).
5. `cay-song-the-nao/08:207` ví dụ lan chi, sửa ghi chú `:438` (A7).
6. `instruction` 10 câu (A8): `cay-song-the-nao/04:401`, `06:386`, `08:427`; `be-mat-trai-dat/01:395`, `05:500` + ghi chú `05:510`, `05:822`; `da-va-dat/10-mary-anning-nguoi-san-hoa-thach:496`, `da-va-dat/14:453`; `dai-duong/03:411`, `06:431`; `khung-long/05:480`.
7. Sau khi designer chốt G2: `khung-long/02:362`, `:555`, `:749` `alt`/brief mô hình voi ma mút; `khung-long/03:592` brief, `alt` trứng (A9).
8. `cay-song-the-nao/_topic.md`: dòng nào nhắc lựa chọn/ví dụ vừa đổi thì sửa theo.

**→ content-editor phiên B**
1. `anh-sang-bong-va-cau-vong/01:400`, `:409` hai thẻ q2 (B1).
2. `02:420`, `:429` thẻ q2 (B2); `02:466`, `:485` lựa chọn q3 (B3).
3. `03:371`, `:380` thẻ q2 (B4); `03:417` lựa chọn q3 + `:405` (B5); `03:139` `fact` + `:141` (B6).
4. `05:382` thẻ q2 (B7); `06:381`, `:390` thẻ q2 (B8); `07:392`, `:401` thẻ q2 (B9). Mỗi câu `version` + 1.
5. Ghi chú "mọi vật": `_topic.md:97`, `:233`, `01:236`, `07:33`, `:119`, `:567`, `:640` → "hầu hết vật" (B10).
6. `instruction`: `01:425`, `05:398`, `08:400` (B11).

**→ content-editor phiên C**
1. `am-thanh-quanh-ta/01:370` (C1), `04:330` (C2, trả lời câu hỏi mở về *Giông, sấm và sét*), `05:358` (C3), `06:389` (C4); mỗi câu `version` + 1.
2. `fact`: `05:136` + `:138` (C5), `05:156` + `:158` (C6), `06:138` + `:141` (C7).
3. `07:36` xếp lại thứ tự K (C8).
4. `instruction` (C9): `am-thanh-quanh-ta/01:444`, `05:420`; `he-mat-troi/02:424`, `07:468`; `thoi-tiet-va-thien-tai/05-an-toan-khi-co-bao-lu:474`, `05-sat-lo-dat-va-lu-quet:498` + ghi chú `:509`; `nao-bo-va-giac-quan/01:475`.
5. `alt.en` (C9): `nao-bo-va-giac-quan/03:136`, `:403`, `:613`; `04-giac-quan-cua-con-vat:173`.

**→ content-editor phiên D** (giữ luật `_topic.md`: hy vọng, không doạ, không đổ lỗi, "We can" chỉ ô cuối `06`, không tên nước cạnh việc hại)
1. `bao-ve-thien-nhien/01:210` ví dụ ngựa vằn, sư tử (D1); q4 giữ.
2. `fact`: `01:181`, `01:200`, `02:135`, `02:155`, `03:134`, `05:155`, mỗi câu một `[CẦN KIỂM]` (D2).
3. Ý chính 1: `04:27`, `06:27` + câu chính ô, `_topic.md` (D3).
4. `05:467–512` q4: đề, `q4_salt`, `feedback` `q4_caught`; `version` + 1 (D4).
5. Thẻ: `03:374`, `:383`; `04:329`; `05:394`, `:403`; `06:364`, `:373`; mỗi câu `version` + 1 (D5).
6. Vì/nên: `02:349`, `02:490`, `02:523`, `05:527`, `05:560`, `06:327` (D6).
7. So sánh K4: `02:168`, `04:167` (D7).
8. `02:411`, `:412` brief, `alt` `q3_bare` không hang (D8).
9. `05:165` + `:167` (D9); `02:142`, `:146` (D10).
10. `instruction`: `02:392`, `06:389` (D11).

**→ content-editor phiên E**
1. `nuoc-doi-dang/04:406`, `:422` (E1, nhận nếu không có từ hợp); `06:435` (E2); `07:357`, `:375` (E3).
2. `song-ho-va-vong-tuan-hoan-nuoc/01:410`, `06:330` brief `w3_cloud`, ghi chú `01:678` (E4).
3. `ho-hap/03`: nhờ phiên chính chạy `terms --group discoverer --unbold group` lấy 8 từ, hạ ≤ 4 hay nhận (E5).
4. `instruction`: `nuoc-doi-dang/07:440`; `song-ho-va-vong-tuan-hoan-nuoc/07:478` + ghi chú `:490`; `ho-hap/03:407` + `ho-hap/_topic.md:296` (E6).
5. `alt.en`: `ho-hap/02:199`, `03:593`, `04-moi-loai-tho-mot-kieu:239`, `:432`, `:665` (E7).
6. Sau khi designer chốt G2: `ho-hap/01:529` `alt`/brief `q4_tank` (E8).

**→ designer**
1. G2 trước (năm ảnh gốc đã có nguồn ở SK-166): `mammoth` ×3 khoá, `q4_hen_eggs`, `q4_tank`, `tray_flat_teeth`, `red_soil` (thay hay crop lại cùng nội dung). Báo `alt` mới cho phiên A (A9) và E (E8).
2. G1: chờ bảng khoá của từng phiên (cột "khoá ảnh cần"), làm theo thứ tự phiên xong trước. Mượn trước, tìm mới sau; mỗi ảnh ghi credit đủ; ảnh không mở được trang gốc ghi tên để pm đưa `cho-duy.md` mục 8.
3. D8 `q3_bare`: ảnh bãi cỏ gặm trụi không hang (thỏ rừng không đào hang).
4. E4: kiểm `same_as` JSON của `song-ho-va-vong-tuan-hoan-nuoc/01` `q2.q2_cloud`, `06` `arrange.arrange_cloud`; trỏ `w3_cloud` nếu cần, giữ khoá `q2_cloud` ở `dat-va-nuoc-tren-trai-dat.json` khi còn bài khác dùng.
5. G4 trước khi đổi hay bỏ khoá nào. Bàn giao bảng "khoá · ảnh mới · `alt` · chữ bé nghe nào tả ảnh cũ"; không chạy `build`.

**[CẦN KIỂM] mới dự kiến:** A2, A4 (chuyển), A5, B6, C5, C6, C7, D2 ×6, D7 ×2. Phiên ghi đủ ở Thảo luận để pm cộng `cho-duy.md` mục 9.

### content-editor E vòng 1 (12/12)
Phiên E: *Nước đổi dạng*, *Sông hồ*, *Hô hấp*. Không commit; không chạy `validate`/`terms` (không có shell).

| Mã | `file:dòng` (theo HEAD) | Đổi gì | Khoá ảnh cho designer | `version` |
| --- | --- | --- | --- | --- |
| E1 | `nuoc-doi-dang/04` `q2_wind`, `q2_rain` | **Nhận** (`> K11:` thêm sau ghi chú "dựa trên" của q2, lý do ở dưới). Không đổi chữ, ảnh | 0 | giữ 1 |
| E2 | `nuoc-doi-dang/06` q3 | Lựa chọn sai `q3_river` ("river") thành `q3_dew` ("dew on a leaf" · "sương trên lá"); feedback "Dew sits on leaves. It does not float." · "Sương đọng trên lá, không lơ lửng trong không khí."; sửa ghi chú DOK 2, ghi chú Chơi (dòng 225), ghi chú hoạ sĩ | **Ảnh mới** `option q3_dew`: vài giọt sương tròn trên một chiếc lá xanh to, chụp gần từ trên, không côn trùng/mạng nhện/chữ. Alt "Round drops resting on a green leaf". Không mượn được: `explore_dew` (mạng nhện, đã là `q1_dew`), `tray_dew_grass` và `dewdrops_card` (thẻ Chơi/thưởng của chính bài, luật "không thẻ Chơi nào là lựa chọn Quiz") | 1 → 2 |
| E3 | `nuoc-doi-dang/07` q1 | `q1_beach` thành `q1_puddle` ("frozen puddle" · "vũng nước đóng băng"), `q1_rice` thành `q1_lake` ("melting lake ice" · "băng hồ đang tan"); feedback mới mỗi lựa chọn nói vì sao băng không còn quanh năm; sửa ghi chú hoạ sĩ | Mượn, 0 ảnh mới: `q1_puddle` = `tray_frozen_puddle` (bài 3). **Cảnh báo:** ảnh này đã là hình câu `w3` (Khởi động) của chính bài 07, nên đếm hai chỗ trong bài; nếu `twice_in_run`/`option_and_card` vướng thì dùng bản cắt khác hay đổi sang `explore_freeze` ("frozen lake") rồi báo lại. `q1_lake` = `explore_three` (bài 1; cùng ảnh thẻ `arrange_lake_thaw` bài 4) | 1 → 2 |
| E4 | `song-ho-va-vong-tuan-hoan-nuoc/01` `q2_cloud` (brief `:410`, ghi chú `:678`); `06` `arrange_cloud` (brief `:330`, bảng `:767`) | Brief trỏ `w3_cloud` ở bài `cay-song-the-nao/re-hut-nuoc` (slug thật `01-re-hut-nuoc`) | 0; designer kiểm `same_as` JSON (`q2.q2_cloud` ở 01, `arrange.arrange_cloud` ở 06) | giữ |
| E5 | `ho-hap/03` K14 `--unbold group` 8 | **Chưa đổi, chờ số liệu.** Không có shell nên không biết 8 từ nào. Đề xuất cho phiên chính chạy `terms --group discoverer --unbold group` rồi theo thứ tự: bỏ in đậm hoặc thay bằng lời thường `skipping` (explore_faster ví dụ một, "jumping rope"), `running a race` (ví dụ hai, "a fast run"), `faster`, `rest` (từ thường, nhãn ô); giữ `muscle`, `blood`, `breath`; `heart` chỉ ở ví dụ ba ô Cơ bắp ("your heart pumps the blood to your legs"), có thể bỏ in đậm nhưng còn khối từ vựng `heart` nên cần pm xem. Nếu còn > 4 sau các bước đó thì nhận, bảng 8 từ lấy từ máy | 0 | giữ |
| E6 | `nuoc-doi-dang/07` q3; `song-ho-va-vong-tuan-hoan-nuoc/07` q3 (+ ghi chú, 2 chỗ); `ho-hap/03` q3 (+ `_topic.md:296`) | `instruction` thành "Pick the right answer or answers." · "Em chọn đáp án đúng (có thể nhiều hơn một)."; thêm `> version giữ (SK-168): chỉ đổi instruction`; ghi chú "vẫn Pick all" sửa. Thêm: ghi chú `nuoc-doi-dang/04` q3 (`instruction` đã đổi từ trước, ghi chú còn nói "vẫn giữ Chọn tất cả") sửa cho khớp | 0 | giữ |
| E7 | `ho-hap/02:199`; `03:593`; `04-moi-loai-tho-mot-kieu:239`, `:432`, `:665` | `alt.en` rút còn 10 hoặc 8 từ: "Two paths in a body: to the stomach and lungs" · "A body drawing with blood paths to arms and legs" · ba dòng "A caterpillar with tiny dots along its side". `alt.vi` giữ | 0 | giữ |
| E8 | `ho-hap/01:529` `q4_tank` | **Chưa làm, chờ designer G2** (ảnh bình khí mới). Khi có ảnh sẽ sửa `alt`/brief; vòng sau | 0 (ảnh ở G2) | giữ |

**Lý do nhận E1.** Câu "Ice melts when the {1} rises above zero." hỏi đúng một khái niệm `temperature`. Danh từ đã dạy ở bài 1 đến 4 đặt vào câu: `heat` gần nghĩa nên thành đáp án đúng thứ hai (bé nói "nhiệt rises"); `air`, `water`, `ice` làm câu đúng một nửa hoặc tự mâu thuẫn. `wind` và `rain` giữ được tính "đọc được nhưng sai", cùng loại với đáp án (danh từ thời tiết, ảnh chụp). Chưa dạy ở bài 1–4 nhưng là từ quen và đã có ở *Hô hấp*, *Thời tiết*.

**Chữ bé nghe cần làm lại (TTS/ảnh cũ):** `nuoc-doi-dang/06` q3: label, feedback của lựa chọn mới; `nuoc-doi-dang/07` q1: label, feedback hai lựa chọn mới; `instruction` EN/VI mới ở ba câu (07 *Nước đổi dạng*, 07 *Sông hồ*, 03 *Hô hấp*). `alt` đã rút ở *Hô hấp* (5 chỗ) không đọc to.

**[CẦN KIỂM] mới:** không có dữ kiện khoa học mới ngoài hai câu đã có sẵn: (1) băng trên vũng nước tan khi trời ấm lên; (2) sương đọng trên lá và không lơ lửng (đã `[CẦN KIỂM]` NWS "Dew" ở `06`).

**Cần phiên chính:** chạy `validate --min-app-version 0.4.0 --key-points` cho `nuoc-doi-dang`, `song-ho-va-vong-tuan-hoan-nuoc`, `ho-hap`; `terms --group discoverer` mặc định và `--unbold group` cho `ho-hap` (E5). Hai bài sửa lựa chọn (`nuoc-doi-dang/06` q3, `07` q1) cần `version` 2 trong gói; `07` q1 nhắc ios-dev/dev nếu có test vector theo khoá `q1_beach`, `q1_rice`, `q3_river`.

### content-editor A vòng 1 (12/12)
Bản nháp AI, chờ người duyệt. Đường dẫn bỏ tiền tố `content/discoverer/`. Không chạy `validate`/`terms`/`tts`; nhờ phiên chính chạy `validate --min-app-version 0.4.0 --key-points` cho `cay-song-the-nao`, `be-mat-trai-dat`, `da-va-dat`, `dai-duong`, `khung-long` và `terms --group discoverer` (mặc định và `--unbold group`).

| Mã | `file` · đổi gì | Khoá ảnh cho designer | `version` |
| --- | --- | --- | --- |
| A1 | `cay-song-the-nao/01` ví dụ 3 ô Holding on → "a sunflower or a cactus stands on its roots" (dạy xương rồng); q3 giữ | không | giữ (ghi `> version giữ`) |
| A2 | `cay-song-the-nao/02` ví dụ 1 ô Tall trees → "a redwood is taller than a football field is long" (10 từ, bằng câu cũ, quá ngưỡng ví dụ ≤ 8 như câu cũ; ngắn hơn thì mất nghĩa, xin nhận); `[CẦN KIỂM]` viết lại | không | giữ |
| A3 | `cay-song-the-nao/02` q3: `q3_soil` "the soil" → `q3_hairs` "root hairs" / "lông hút", feedback mới, ghi chú q3, "Ảnh mượn", `_topic.md` (bảng ảnh, bảng MC) | `q3_hairs`: mượn `q2_hairs` bài 01 (giấy cắt "rễ cây con có lớp lông hút trắng"); thay bằng ảnh chụp nếu tìm được CC0/PD/CC BY. Khoá `q3_soil` bỏ; thẻ Chơi `arrange_soil` giữ (còn một chỗ). alt mới "A seedling root covered in fine white hairs" | 1 → 2 |
| A4 | `cay-song-the-nao/03` `fact` ô Making food → "Moonlight is too dim. Leaves make food by day." (9 từ); `[CẦN KIỂM]` ánh trăng chuyển lên dưới `fact`, chỗ cũ dưới q3 còn một dòng trỏ | không (`q3_moonlight` giữ cho bài 09) | giữ |
| A5 | `cay-song-the-nao/03` ví dụ 2 ô Catching light → "banana and giant water lily leaves are huge" (8 từ) / "lá chuối, lá súng nia rất to" | không (ảnh ô Học không đổi; không còn ví dụ lá sen ở đây, ảnh thẻ `q4_sunlight` lá sen vẫn đúng chỗ khác) | giữ |
| A6 | `cay-song-the-nao/06` q4 → "Bees and butterflies that help flowers are {1}." / "Ong và bướm giúp hoa đều là {1}."; bỏ `[CẦN KIỂM]` dơi (chữ dơi không còn trong bài) | không (`q4_pollinators` vốn là ong và bướm) | 1 → 2 |
| A7 | `cay-song-the-nao/08` ví dụ 2 ô Giống cây mẹ → "a spider plant's babies hang from long stems" (8 từ) / "cây con của lan chi treo trên những cọng dài" (khác gợi ý pm "lá sọc": chọn "treo trên cọng" vì đúng điều q4 cần nhận ra, còn ý "lá giống cây mẹ" vẫn có ở câu chính, `fact`, ví dụ 1); ghi chú q4 sửa | không | giữ |
| A8 | `instruction` → "Pick the right answer or answers." / "Em chọn đáp án đúng (có thể nhiều hơn một)." ở 10 câu: `cay-song-the-nao/04` (q3 `:401`), `06` (q3), `08` (q4), `be-mat-trai-dat/01`, `05` (+ hai ghi chú, viết lại), `da-va-dat/10-mary-anning…`, `da-va-dat/14`, `dai-duong/03`, `dai-duong/06`, `khung-long/05`; mỗi câu có `> version giữ (SK-168): chỉ đổi instruction` | không | giữ cả 10 |
| A9 | `khung-long/02`: `tray_mammoth` brief → ảnh mô hình Royal BC Museum CC BY 2.0, `alt` "A model of a mammoth" / "Mô hình voi ma mút"; cùng `alt` ở `q3_mammoth` ("A model of an animal with long hair and tusks"), từ `mammoth`, và **thêm** `w1_mammoths` (`:82`, cùng ảnh, ngoài danh sách pm, sửa để khớp). `khung-long/03` `q4_hen_eggs` brief → trứng gà trên ổ rơm (`Eggs (5237987733).jpg`, CC BY 2.0), `alt` "Hen's eggs in straw" / "Trứng gà trong ổ rơm"; sửa dòng "trứng gà trong rổ" ở `03:780` | G2 của designer (mammoth ×4 chỗ, `q4_hen_eggs`); nếu designer đổi nguồn ảnh khác nguồn SK-166 thì sửa lại brief và `alt` | giữ |

**Nhận lại, kèm lý do**
- A2: ví dụ 10 từ vượt ngưỡng ví dụ ≤ 8, nhưng bằng đúng độ dài câu cũ; bản ngắn "a redwood is taller than a football field" mơ hồ (sân bóng là mặt phẳng, bé có thể hiểu chiều rộng).
- A3: chưa có ảnh chụp lông hút CC (SK-166 designer 02/12 đã thử); dùng lại giấy cắt, nên q3 bài này có một hình giấy cắt giữa ba ảnh chụp: designer xem có cần vẽ bản khác kiểu để không lặp `q2_hairs` trong cùng lượt ôn.
- `_topic.md` chủ đề #11: chỉ sửa hai dòng (bảng MC q3 bài 2, bảng ảnh `arrange_soil`); không dòng nào khác nhắc ví dụ/lựa chọn vừa đổi.

**Kiểm K10 sau sửa:** 01 q3 cactus (dạy ở ví dụ 3), 03 q3 ánh trăng (dạy ở `fact` Making food), 08 q4 lan chi (dạy ở ví dụ 2), 06 q4 (bướm có ở `explore_nectar`), 02 q3 lông hút (dạy ở bài 1). Đều đã dạy trước câu Quiz.

**`[CẦN KIỂM]` mới:** (1) A2 sân bóng đá dài 100 tới 110 mét so với cây gỗ đỏ cao nhất khoảng 115 mét (NPS; FIFA Laws of the Game); (2) A4 ánh trăng quá yếu để quang hợp đáng kể (đã có, chuyển chỗ, thêm NASA "Moonlight"); (3) A5 súng nia khổng lồ (Victoria amazonica) lá rộng tới hơn hai mét, nguồn Kew, Britannica; (4) A7 dùng lại dòng lan chi đã có ở `q4_spider` (không thêm dữ kiện mới). A9: không thêm dữ kiện; ảnh mô hình voi ma mút và trứng cần credit đủ khi designer chốt.

**Việc nhờ phiên chính:** chạy `validate` và `terms` như trên; `--key-points` cho `cay-song-the-nao` (ví dụ ô Học đổi, ý chính không đổi). Từ mới không tăng: `football field` không là từ core; "giant water lily", "cactus" đã có từ trước.

### content-editor C vòng 1 (12/12)
Bản nháp AI, chờ người duyệt. Đường dẫn bỏ tiền tố `content/discoverer/`. Không chạy `validate`/`terms`/`tts`. Trả lời câu hỏi mở C2: *Giông, sấm và sét* **chưa** dạy "sấm không do mây va nhau" (chỉ dạy băng trong mây cọ nhau tạo điện), nên dùng "heavy rain".

| Mã | `file` · đổi gì | Khoá ảnh cho designer | `version` |
| --- | --- | --- | --- |
| C1 | `am-thanh-quanh-ta/01` q1: thẻ sai `q1_sunlight` "bright sunlight" → `q1_boulder` "something very big" / "một vật rất to"; feedback "A big rock sits still. Size does not make sound." / "Tảng đá lớn nằm yên. Vật to không tự phát ra tiếng."; bỏ `tray_sunlight` khỏi "Ảnh mượn" | **`q1_boulder` (mới)**: tảng đá tròn rất lớn nằm yên trong cỏ, thấy rõ to; mượn ảnh tảng đá lớn đã có (bài *Đá và đất*) nếu hợp. alt "A huge round rock resting in the grass" / "Tảng đá tròn khổng lồ nằm yên trong cỏ". Đổi tên khoá `q1_sunlight` → `q1_boulder` (chỉ ở bài này; `02:316` và `cay-song-the-nao/04:328` có `q1_sunlight` riêng, không đụng) | 1 → 2 |
| C2 | `am-thanh-quanh-ta/04` q1: thẻ sai `q1_moon` "the Moon" → `q1_rain` "heavy rain" / "mưa to"; feedback "Storms bring heavy rain, but rain does not make thunder." / "Cơn giông có mưa to, nhưng mưa không tạo ra tiếng sấm."; ghi chú q1 và "Ảnh mượn" sửa; `[CẦN KIỂM]` mới | **`q1_rain`**: mượn `tray_rain` của *Giông, sấm và sét* (mưa to trên nhà giữa vườn, gốc `q1_rain` ở `be-mat-trai-dat/nui-lua`), alt "Heavy rain falling" / "Mưa to đang rơi". Designer kiểm không lặp trong lượt q1; bỏ mượn `q1_moon` ở bài này | 1 → 2 |
| C3 | `am-thanh-quanh-ta/05` q1 (câu `fill_blank_bank`): thẻ sai `q1_shiny` "shiny" → `q1_quiet` "quiet" / "nhỏ"; feedback "A bullfrog croaks loudly. Quiet is not low." / "Ễnh ương kêu rất to. Tiếng nhỏ không phải tiếng trầm."; ghi chú, "Ảnh mượn" sửa; `[CẦN KIỂM]` mới | **`q1_quiet` (mới)**: mèo ngủ cuộn tròn trên ghế, yên tĩnh (hay vật yên lặng cùng loại đã có, miễn không trùng ảnh trong lượt q1 bài này). alt "A cat asleep, curled up on a chair" / "Chú mèo ngủ cuộn tròn trên chiếc ghế". Bỏ mượn `tray_snow` ở bài này | 2 → 3 (HEAD là 2) |
| C4 | `am-thanh-quanh-ta/06` q2: thẻ sai `q2_smell` "smell" → `q2_flash` "flash" / "ánh chớp"; feedback "A flash comes from lightning, not from a click." / "Ánh chớp đến từ tia sét, không phải từ tiếng lách cách." (khác feedback thẻ `colour` để hai thẻ cùng "thứ nhìn thấy" không nói trùng); ghi chú, "Ảnh mượn" sửa | **`q2_flash`**: mượn `explore_lightning` của *Giông, sấm và sét*, alt "A lightning bolt in the night sky" / "Tia sét trên bầu trời đêm". Hết dùng `w1_lotus` ở bài này | 1 → 2 |
| C5 | `05` `fact` ô High and low → "Small birds have tiny throats, so they often sing high." (10 từ) / "Chim nhỏ có cổ họng bé xíu, nên thường hót giọng cao."; thêm "often" vì là xu hướng; bỏ `[CẦN KIỂM]` chim hót rạng sáng, thay `[CẦN KIỂM]` mới (giữ dòng `pitch`) | không | giữ (ghi `> version giữ`) |
| C6 | `05` `fact` ô High is not loud → "Thunder can rattle windows, yet it sounds low." (8 từ) / "Sấm có thể làm rung cửa sổ, nhưng tiếng vẫn trầm." **Khác gợi ý pm** ("A lion's roar is loud and low."): ảnh ô này là mây giông nên `fact` về sấm khớp hình; sư tử chưa có ở bài. Ví dụ 1 ("thunder is loud, but it is low") giữ, `fact` thêm điều mới (đủ mạnh để làm rung cửa sổ); `[CẦN KIỂM]` viết lại | không | giữ |
| C7 | `06` `fact` ô What is an echo? → "A shout in a big, empty room can come back." (10 từ) / "Tiếng hét trong căn phòng lớn, trống trải có thể vọng lại."; bỏ `[CẦN KIỂM]` siêu âm dơi, thêm `[CẦN KIỂM]` mới | không (ảnh ô là giấy cắt dơi và vách đá, `fact` không tả ảnh; xin nhận vì `fact` đứng cạnh câu chính "âm thanh dội lại từ vách") | giữ |
| C8 | `07` dòng K1–K16 (ghi chú tự chấm): xếp lại theo số K: K4, K5, K10, K11, K12, K13, rồi `arrange_label_long` | không | giữ |
| C9 | `instruction` → "Pick the right answer or answers." / "Em chọn đáp án đúng (có thể nhiều hơn một)." ở 7 câu: `am-thanh-quanh-ta/01` q3, `05` q3, `he-mat-troi/02`, `07`, `thoi-tiet-va-thien-tai/05-an-toan-khi-co-bao-lu`, `05-sat-lo-dat-va-lu-quet` (+ ghi chú sửa: "vẫn Pick all" → bản mới), `nao-bo-va-giac-quan/01`; mỗi câu có `> version giữ (SK-168): chỉ đổi instruction`. `alt.en` 11 từ → "An eye, ear, nose, tongue and hand" (7 từ), VI giữ: `nao-bo-va-giac-quan/03` ×3 (`:136`, `:403`, `:613`) và `04-giac-quan-cua-con-vat` ×1 | không | giữ cả 7 và 4 `alt` |

**Nhận lại, kèm lý do**
- C6: không theo gợi ý sư tử (xem bảng).
- C7: `fact` không tả ảnh (ảnh giấy cắt dơi); nhận vì ô nói về ý "dội lại" chung, `fact` bổ sung cảnh quen.
- C9: `nao-bo-va-giac-quan/04-ngu-du-giac-va-doi-mu-bao-hiem.md` cũng có hai chỗ `Pick all` nhưng không nằm trong bảng của pm (bài lưu kho khác tên); không sửa.

**Kiểm K10/K11 sau sửa:** C1 (thẻ "mặt hồ lặng" và "vật rất to" cùng là vật yên, chọn đúng "rung" vẫn rõ); C2 mưa đã có thẻ "Water pouring down" ở bài giông; C3 "quiet" dạy ở bài 4 (thẻ `q2_quiet`) và ô High is not loud; C4 "flash" dạy ở bài 4 ô Flash, then boom. Câu EN mỗi feedback ≤ 10 từ.

**`[CẦN KIỂM]` mới (cho `cho-duy.md` mục 9):** (1) C2 mưa to đi cùng cơn giông nhưng không tạo ra tiếng sấm; (2) C3 ễnh ương kêu rất to (`feedback`, "nghe được xa hàng trăm mét" ở ghi chú có thể bỏ nếu người duyệt không xác nhận); (3) C5 chim nhỏ thường có thanh quản nhỏ nên hót cao hơn; (4) C6 sấm gần đủ mạnh làm rung cửa kính, năng lượng chính ở vùng tần số thấp; (5) C7 tiếng hét trong phòng lớn, trống, tường cứng dội lại thành tiếng vọng.

**Khoá ảnh designer cần làm (tóm):** mới 2 (`am-thanh-quanh-ta/01` `q1_boulder`, `05` `q1_quiet`); mượn 2 (`04` `q1_rain` và `06` `q2_flash`, cả hai từ *Giông, sấm và sét*); 4 `alt` *Não bộ* chỉ đổi chữ, không đụng ảnh. Dev: đổi tên khoá `q1_sunlight` → `q1_boulder`, `q1_shiny` → `q1_quiet`, `q1_moon` → `q1_rain` (04), `q2_smell` → `q2_flash` (06) trong file ảnh; grep `same_as` nếu có khoá gốc.

**Việc nhờ phiên chính:** chạy `validate --min-app-version 0.4.0 --key-points` cho `am-thanh-quanh-ta`, `he-mat-troi`, `thoi-tiet-va-thien-tai`, `nao-bo-va-giac-quan` và `terms --group discoverer` (mặc định và `--unbold group`); 4 câu đổi lựa chọn cần sinh lại clip (EN, VI) cho feedback và nhãn thẻ mới, cộng `fact` C5, C6, C7 và 7 `instruction`.

### content-editor D vòng 1 (12/12)
Bản nháp AI, chờ người duyệt. Phiên D: `bao-ve-thien-nhien` 01 đến 06 và `_topic.md`. Không chạy `validate`, `terms`, `tts`, `build`. Giữ luật chủ đề: không tên nước cạnh việc hại, không doạ, không đổ lỗi, "We can" chỉ ô cuối 06 (không đụng).

| Mã | File · đổi gì | Khoá ảnh cho designer | `version` |
| --- | --- | --- | --- |
| D1 | `01`: ví dụ 2 ô Consumers (diệc ăn cá) → "zebras eat grass; lions hunt zebras" / "ngựa vằn ăn cỏ; sư tử săn ngựa vằn" (thay ví dụ 2 chứ không phải 3, để ví dụ 3 trừu tượng đứng cuối). q4 giữ | không | giữ |
| D2 | 6 `fact` đổi, mỗi câu một `[CẦN KIỂM]` (dòng `> [CẦN KIỂM] SK-168 (D2)`): `01` Producers "Seaweed grows where sunlight reaches, so it can make food."; `01` Consumers "A giraffe eats leaves, because it cannot make food."; `02` Predator and prey "A hare can zigzag fast to escape a lynx."; `02` Up and down "When hares grow few, lynx numbers soon drop too."; `03` One kind "Sea otters only have babies with other sea otters."; `05` Caught or picked "A pangolin curls up, so it is easy to catch." (khác gợi ý pm: ô này không thể nói "bị bắt quá nhiều" mà không doạ; câu chỉ nêu việc xảy ra, không số, không tên nước) | không (ảnh ô giữ nguyên; `02` linh miêu, `alt` vẫn nhắc "chân to", không sai) | giữ cả 6 |
| D3 | `04` ý chính 1 → "Food, water and a hiding place make a habitat." / "Thức ăn, nước và chỗ nấp tạo nên một nơi sống."; `06` ý chính 1 → "Wild places stay safe inside a nature reserve." / "Những nơi hoang dã được giữ an toàn trong khu bảo tồn thiên nhiên." (khác gợi ý "Wild habitats": "places" trùng chữ với câu chính ô Safe places "People keep wild places safe…"). Ô `04` Habitats vẫn tả cái ao (K3, K8), nên ý một ghép ô qua ba từ chung, không nguyên câu. `_topic.md` Lộ trình dòng 4 và 6 sửa theo | không | giữ |
| D4 | `05` q4 (gibbon): đề → "Gibbons swing in tall trees. Now this land is fields. Why are few left?" / "Vượn đu trên những cây cao. Giờ đất này là ruộng. Vì sao còn ít vượn?"; `q4_salt` → `q4_picked` "Too many wild flowers were picked" / "Quá nhiều hoa dại bị hái", feedback "Gibbons are animals, not flowers."; feedback `q4_caught` → "Think about the tall trees. Where did they go?"; `explanation_correct`/`wrong` theo đề mới (rừng thành ruộng) | **`q4_picked` (mới)**: hoa dại trên bãi cỏ, chụp cận, vài thân hoa ngắn, không tay, không bó. alt "Wild flowers growing in a meadow" / "Hoa dại mọc trên bãi cỏ". Mượn ảnh hoa dại có sẵn nếu không trùng `q3_flowers`/`q6` trong lượt và thẻ Chơi. Ảnh `q4_salt` (`explore_dried`) bỏ khỏi bài | 1 → 2 |
| D5 | 7 thẻ K11: `03` q2 `q2_grow`/`q2_swim` → `q2_recover` "recover"/"hồi phục" (ô Coming back) và `q2_hunt` "hunt"/"đi săn" (bài 2); `04` q1 `q1_rock` → `q1_predator` "predator" (ticket gợi "food web", nhưng "a pond is the food web of frogs" nghe gần đúng nên đổi: ghi ở ghi chú câu); `05` q2 `q2_tiny`/`q2_frozen` → `q2_common` "common"/"phổ biến" và `q2_gone` "gone"/"biến mất hết"; `06` q2 `q2_melt`/`q2_bounce` → `q2_cut` "cut"/"chặt" và `q2_pick` "pick"/"hái" (kèm đổi câu thành "People {1} trees so a forest can grow back." vì "People cut trees where an old forest was cut" nghe vẫn có nghĩa). Mỗi thẻ có feedback mới. Để dạy "common" (chưa có ở Học): ví dụ thẻ Từ mới `rare` ở `05` → "Red pandas are rare, not common." | **Mượn, không ảnh mới trừ q4_picked:** `03` `q2_recover` giữ ảnh cũ `explore_space` (cây non mọc lại; designer có thể thay bằng tảo bẹ mọc lại), `q2_hunt` ← `explore_hunt` (02); `04` `q1_predator` ← `explore_hunt` (02); `05` `q2_common` ← `explore_birds` (*Hồ, đầm và vùng ngập nước*, đàn sếu đông), `q2_gone` ← `explore_gone` (03); `06` `q2_cut` ← `explore_forest` (04), `q2_pick` ← `q4_picked` (05). Designer kiểm `twice_in_run`, `option_and_card` (đặc biệt `explore_hunt` mượn hai chỗ; `explore_forest` đã là `q4_home` ở `05`) | 03, 04, 05, 06: mỗi câu 1 → 2 |
| D6 | thêm "so/because" vào 6 lời giải thích: `02` q2 "…so it is a predator."; `02` q5 "Wolves hunt elk, so elk may eat fewer young trees."; `02` q6 "Predators stop prey eating too much, so nature stays in balance."; `05` q5 "Fewer whales were caught, so many humpbacks are back."; `05` q6 "Too many orchids were picked, so plants can be in danger too."; `06` q1 "A reserve keeps its trees safe, so people do not cut them." Hai câu q6 là `correction` của `predators_are_bad` và `only_animals_endangered`: sửa `correction` trong `_topic.md` cùng chữ (validator đòi trùng) | không | giữ cả 6 |
| D7 | `02` ô Balance: ví dụ 1 mới "balance is like a seesaw held level" / "cân bằng giống như cái bập bênh giữ ngang" (ví dụ cũ dồn xuống; bỏ "willows grew back" vì đã nằm trong `fact`); `04` ô Rivers and seas: ví dụ 1 → "like leaf boats, rubbish floats out to sea" / "như những chiếc thuyền lá, rác trôi theo sông ra biển" (giữ ý "ra biển" mà câu Quiz q4 dựa vào). Mỗi so sánh một `[CẦN KIỂM]` | không | giữ |
| D8 | `02` q3 `q3_bare`: brief và `alt` bỏ hang thỏ; `alt` → "Bare ground with only short, nibbled grass" / "Bãi đất trơ, chỉ còn cỏ ngắn bị gặm". `q3_grass` nhận (theo pm) | **`q3_bare` (thay ảnh)**: đồng cỏ bị gặm trụi, lộ đất, không hang, không lỗ đào | giữ |
| D9 | `05` ví dụ 3 ô Caught or picked: cá mập → "too many wild flowers are picked" / "quá nhiều hoa dại bị hái"; bỏ `[CẦN KIỂM]` cá mập khỏi ô (thẻ `tray_shark` còn nguồn ở ghi chú Chơi), thêm `[CẦN KIỂM]` hoa dại | không | giữ |
| D10 | `02` ô Predator and prey: ví dụ 1 "the lynx is the predator"; ví dụ 3 (diệc) "the hare is its prey"; ví dụ 2 (đại bàng) giữ; "predator" và "prey" đều vẫn có trong ô | không | giữ |
| D11 | `instruction` → "Pick the right answer or answers." / "Em chọn đáp án đúng (có thể nhiều hơn một)." ở `02` q3 và `06` q3, kèm `> version giữ (SK-168)` | không | giữ |

**Nhận lại, kèm lý do:** D1 thay ví dụ 2 thay vì ví dụ 3 (xem bảng); D3 `06` dùng "places" thay "habitats"; D5 `04` dùng "predator" thay "food web"; D2 `05` fact khác gợi ý. Không có dòng nào xin bỏ hẳn.

**Khoá ảnh cần designer:** mới 2 (`05` `q4_picked`, `02` `q3_bare` thay); mượn 7 chỗ (D5, xem bảng). Khoá đổi tên cho dev: `q4_salt` → `q4_picked` (`05`); `q2_grow` → `q2_recover`, `q2_swim` → `q2_hunt` (`03`); `q1_rock` → `q1_predator` (`04`); `q2_tiny` → `q2_common`, `q2_frozen` → `q2_gone` (`05`); `q2_melt` → `q2_cut`, `q2_bounce` → `q2_pick` (`06`).

**`[CẦN KIỂM]` mới (cho `cho-duy.md` mục 9):** (1) D2 `01` rong biển cần nắng, sống ở nước nông; (2) D2 `01` hươu cao cổ ăn lá, không tự làm thức ăn; (3) D2 `02` thỏ chạy ngoằn ngoèo thoát linh miêu; (4) D2 `02` số linh miêu giảm sau khi thỏ giảm; (5) D2 `03` loài là nhóm sinh con được với nhau, rái cá chỉ sinh con với rái cá; (6) D2 `05` tê tê cuộn tròn nên dễ bị bắt; (7) D7 `02` bập bênh cân bằng khác thiên nhiên cân bằng ở chỗ nào; (8) D7 `04` thuyền lá tan còn rác nhựa thì không; (9) D9 `05` hoa dại giảm vì bị hái quá nhiều (câu ví dụ "hoa tuyết" trong ghi chú chỉ là gợi, người duyệt có thể bỏ).

**Việc nhờ phiên chính:** chạy `validate --min-app-version 0.4.0 --key-points` cho `bao-ve-thien-nhien` (04 và 06 đổi ý chính một; `correction` hai key đổi) và `terms --group discoverer` (thêm từ `common` ở ví dụ `rare`, mặc định và `--unbold group`); kiểm EN ≤ 10 từ cho `fact` D2 và ≤ 8 từ cho ví dụ mới; sinh lại clip (EN, VI) cho `fact` D2, ví dụ D1, D7, D9, D10, ý chính D3, đề và lựa chọn D4, thẻ D5, lời giải thích D6, `instruction` D11, và `correction` hai key. Chưa kiểm K10 bằng máy câu Quiz bài 02 q6 và 05 q6 sau đổi lời giải thích (chữ mới ≤ 12 từ).

### content-editor B vòng 1 (12/12)
Bản nháp AI, chờ người duyệt. Phiên B: `anh-sang-bong-va-cau-vong` 01 tới 08 và `_topic.md`. Đường dẫn bỏ tiền tố `content/discoverer/anh-sang-bong-va-cau-vong/`. Không chạy `validate`, `terms`, `tts`, `build` (không có shell). Mỗi câu fill_blank/multi_choice đổi lựa chọn đã đổi tên khoá lựa chọn cho khớp nghĩa; `id:` câu giữ.

| Mã | `file` · đổi gì | Khoá ảnh cho designer | `version` |
| --- | --- | --- | --- |
| B1 | `01` q2: thẻ `q2_salty`, `q2_sticky` → `q2_bright` "bright"/"chói", `q2_strong` "strong"/"mạnh"; **câu đổi** thành "At night, owls can still see well in {1} light." / "Ban đêm, cú vẫn nhìn rõ trong ánh sáng {1}." (vì câu cũ với "bright" không còn sai chắc: ban ngày cú cũng nhìn được); feedback mới mỗi thẻ | `q2_bright` mượn `arrange_noon` (bài 01; nếu `twice_in_run`/`option_and_card` báo thì ảnh khác cùng ý nắng chói); `q2_strong` **mới**: nắng gắt giữa trưa, bóng cây ngắn đậm, khác `arrange_noon`/`explore_light`, alt "Harsh midday sun and short tree shadows". Bỏ `q2_sticky` (mật ong); `q2_salty` xem lưu ý dưới | 1 → 2 |
| B2 | `02` q2: `q2_rock`, `q2_leaf` → `q2_dewdrop` "dewdrop"/"giọt sương", `q2_moon` "moon"/"mặt trăng"; không dùng "beetle". Câu "A firefly is a tiny {1} with wings." giữ | `q2_dewdrop`: ảnh một giọt sương lớn trên ngọn cỏ, **khác** thẻ Chơi `tray_dew` (nếu `option_and_card` không báo thì mượn `tray_dew`); `q2_moon`: trăng khuyết khác `q1_moon`, `explore_sunlit`, mượn ảnh trăng khuyết ở `he-mat-troi/mat-trang-trang-tron-trang-khuyet` nếu có. Bỏ khoá `q2_rock` (mượn `w1_stone`), `q2_leaf` (mượn `q1_leaves`) | 1 → 2 |
| B3 | `02` q3: `q3_shell` → `q3_beetle` "a shiny beetle"/"bọ cánh cứng óng ánh"; `q3_ice` → `q3_mountain` "a snowy mountain"/"núi tuyết"; feedback mới; `_topic.md` bảng MC sửa | `q3_beetle`: bọ óng ánh trên cành, **khác** thẻ Chơi `tray_beetle` (bọ xanh trên lá); `q3_mountain`: dãy núi tuyết nhìn từ thung lũng, **khác** `tray_snow` (một đỉnh). Mượn được ảnh khác của chính hai vật thì mượn. **Khoá `q3_ice` cũ (cột băng) có bài 04, 05 mượn: đã sửa brief 04 `tray_icicle` thành chủ ảnh, 05 `q3_ice` trỏ `04 tray_icicle`; designer chuyển file ảnh cột băng sang khoá `tray_icicle` của 04** | 1 → 2 |
| B4 | `03` q2: `q2_melt`, `q2_grow` → `q2_make` "make"/"tạo ra", `q2_turn` "turn"/"làm rẽ"; không dùng "bounce" | `q2_make` mượn `explore_living` (bài 02, đom đóm); `q2_turn` mượn `explore_corner` (bài 03, cáo sau khúc gỗ; nếu vượt ba chỗ thì ảnh khác cùng ý "vật chắn che"). **`q2_melt` (cột băng tan) còn bài 07 mượn; bài 07 đã bỏ, nên khoá có thể bỏ**; `q2_grow` không ai mượn | 1 → 2 |
| B5 | `03` q3: `q3_spiral` (vỏ ốc) → `q3_floor` "a dim forest floor"/"nền rừng tối mờ"; feedback và `explanation_wrong` đổi ("A dim floor shows no beam."); ghi chú "Dựa trên ô" và `_topic.md` bảng MC sửa | **`q3_floor` mới**: nền rừng rậm tối mờ, **không có tia nắng nào**, khác `explore_forest`, `arrange_floor`, `arrange_shade`; alt "A dark forest floor with no sunbeams" | 1 → 2 |
| B6 | `03` `fact` ô Sunbeams → "Dust or mist lets us see light's straight path." / "Bụi hay sương cho ta thấy đường thẳng của ánh sáng." (9 từ); `[CẦN KIỂM]` viết lại, nguồn mới | không | giữ (ghi `> [CẦN KIỂM]`, chữ ô đổi, không đổi đáp án hay lựa chọn) |
| B7 | `05` q2: `q2_smell` → `q2_size` "size"/"kích thước"; `explanation_wrong` đổi theo ("Colour and size are not the edge."); feedback "Size is how big a shadow is, not its edge." | `q2_size` mượn `explore_closer` (giấy cắt bướm đêm: bóng to rồi nhỏ). Nếu vượt ba chỗ (bài 06 cũng mượn `explore_closer`) thì vẽ hình giấy cắt khác: hai bóng cùng một vật, một to một nhỏ. **`q2_smell` (cáo) bài 06 đã bỏ mượn, nên khoá có thể bỏ** | **2 → 3** (HEAD là 2) |
| B8 | `06` q2: `q2_smell`, `q2_taste` → `q2_colour` "colour"/"màu sắc", `q2_darkness` "darkness"/"độ tối"; không dùng "direction", "shape", "position" | `q2_colour` mượn **gốc** `q1_flower` (`cay-song-the-nao/re-hut-nuoc`), không trỏ qua `q2_colour` bài 05 (tránh chuỗi `same_as`); `q2_darkness`: mượn ảnh bóng sẫm bài 05 (`explore_shape` hay `explore_cloud`) nếu không tăng `twice_in_run`, nếu không thì ảnh mới: bóng đen đậm trên nền sáng, khác `explore_long`/`explore_block`, alt "A dark shadow on bright sand". Bỏ khoá `q2_taste` (mượn `q2_salty`) | 1 → 2 |
| B9 | `07` q2: `q2_melt`, `q2_grow` → `q2_block` "block"/"chắn", `q2_make` "make"/"tạo ra" | `q2_block` mượn gốc `explore_forest` (bài 03); `q2_make` mượn gốc `explore_living` (bài 02; đã mượn ở bài 07 ở chỗ khác, nếu `twice_in_run` báo thì dùng `tray_firefly` hay `tray_lava` bài 02). Không trỏ qua `q2_make` bài 03 (tránh chuỗi). Bỏ `q2_melt` (mượn bài 03), `q2_grow` (mượn `tray_sunflower`) | 1 → 2 |
| B10 | "mọi vật" → "hầu hết vật" ở `_topic.md:97`, `:233` (bảng Lộ trình), `01:236`, `07:33`, `:119`, `:568`, và dòng "Màu" ô Học `07:641` (nhãn ô giờ là "Hầu hết vật hắt sáng"). Giữ `_topic.md:76` (câu quan niệm sai), `07:126` (dòng lịch sử đã ghi "đổi"), `_topic.md:50`, `:292` ("mọi vật lấp lánh", nói chung nhiều vật, ghi chú dài khác; xin pm xem có cần đổi); `01` ý một "nhìn thấy mọi vật" là chữ trẻ đọc của ý chính một, không phải ghi chú, giữ | không | giữ |
| B11 | `instruction` → "Pick the right answer or answers." / "Em chọn đáp án đúng (có thể nhiều hơn một)." ở q3 của `01`, `05`, `08`; mỗi câu có `> version giữ (SK-168): chỉ đổi instruction` | không | giữ cả 3 |

**Việc làm thêm cho khỏi gãy `same_as` (ngoài bảng pm):** `04` thẻ `tray_salt`-lựa chọn "salt" (brief dòng 109): trước trỏ `01 q2_salty` (nay bỏ), đổi trỏ gốc `crystal` ở `dai-duong/vi-sao-nuoc-bien-man`. `04` `tray_icicle` thành chủ ảnh cột băng (xem B3); `05` `q3_ice` trỏ `04 tray_icicle`; sửa dòng "Ảnh mượn" ở 02, 04, 05, 06, 07. **Designer grep `same_as` JSON của khoá `q2.q2_salty` (01), `q3.q3_ice` (02), `q2.q2_melt` (03), `q2.q2_smell` (05) trước khi bỏ khoá**; ảnh muối, cột băng giữ lại (chỉ đổi chủ).

**Nhận lại, kèm lý do / khác gợi ý pm:**
- B1: không dùng gợi ý "một từ của ô Total darkness" ("dark" làm "dark light" lạ); chọn "strong" (đối của "weak" ở giải thích, và `feedback` thẻ Chơi "high and strong"). "Bright" gặp ở trục Chơi "Very bright" và thẻ "Sunny noon". Câu đổi nên có "At night".
- B2: dùng "dewdrop" và "moon" thay "một vật hắt sáng khác của bài 1–2" để cả hai là vật bé đã thấy ở bài 02 (Chơi và q1). Brief ghi: khác ảnh thẻ Chơi cùng bài, nếu không tránh được thì mượn.
- B5: pm nói ảnh "khác thẻ Chơi `:253`"; brief ghi khác `explore_forest`, `arrange_floor`, `arrange_shade`.
- B7: "size" là chữ gần ô Closer to light (bóng to nhỏ), nhưng chữ "size" chưa in ở Học (ô nói "bigger", "small"). Nhận: bé 7–9 tuổi biết từ "size"; nếu người duyệt muốn chặt hơn thì thêm "size" vào ví dụ ô Closer to light.
- B8: "darkness" đã học ở bài 01 (từ mới) và bài 05 ("Shadows are dark"); xem `[CẦN KIỂM]` dưới.
- B9: không dùng `tray_sunflower`; đúng gợi ý pm ("block", "make").

**Kiểm K10/K11 sau sửa:** mỗi lựa chọn mới là điều đã gặp ở bài này hay bài trước (nắng chói/mạnh, giọt sương/Mặt Trăng, bọ óng ánh/núi tuyết, "make"/"turn"/"block", nền rừng tối, kích thước bóng, màu/độ tối bóng). Mỗi feedback ≤ 10 từ EN. Câu 01 q2 mới 10 từ.

**`[CẦN KIỂM]` mới (cho `cho-duy.md` mục 9):** (1) B6 `03` `fact`: bụi, sương làm ta thấy đường thẳng của tia sáng (hiệu ứng Tyndall, tán xạ); (2) B8 `06` q2: "bóng vẫn tối cả ngày, chỉ chiều dài đổi" (ở mức bé: độ đậm phụ thuộc vật chắn sáng, không phụ thuộc giờ).

**Chữ bé nghe cần làm lại (TTS/clip):** `01` q2 câu EN và VI, label và feedback hai thẻ mới; `02` q2 label, feedback hai thẻ, q3 label, feedback hai lựa chọn; `03` `fact` Sunbeams (EN, VI), q2 label, feedback hai thẻ, q3 label, feedback `q3_floor`, `explanation_wrong` q3 (EN, VI); `05` q2 label, feedback `q2_size`, `explanation_wrong` (EN, VI), `instruction` q3; `06` q2 label, feedback hai thẻ; `07` q2 label, feedback hai thẻ; `instruction` q3 `01`, `08`.

**Số:** đổi lựa chọn có hình mới/mượn: 14 chỗ (B1 2, B2 2, B3 2, B4 2, B5 1, B7 1, B8 2, B9 2), 6 chắc chắn cần ảnh mới (`q2_strong`, `q3_floor`, `q3_beetle`, `q3_mountain` và có thể `q2_dewdrop`, `q2_moon`), còn lại mượn. `instruction`: 3 câu. Nhận: không dòng nào bỏ hẳn.

**Việc nhờ phiên chính:** chạy `validate --min-app-version 0.4.0 --key-points` cho `anh-sang-bong-va-cau-vong` (có `image_reuse_target_missing`, `option_and_card` mới ở lựa chọn mượn); `terms --group discoverer` (mặc định và `--unbold group`): không thêm từ in đậm; ios-dev/dev: nếu có test vector theo khoá `q2_salty`, `q2_sticky`, `q2_rock`, `q2_leaf`, `q3_shell`, `q3_ice` (02), `q2_melt`, `q2_grow` (03, 07), `q3_spiral`, `q2_smell`, `q2_taste` thì đổi theo khoá mới.

### designer vòng 1 phần 1 (12/12)

Làm G2 (5 ảnh gốc từ SK-166) và G4. Chỉ sửa JSON chọn ảnh và một file ảnh ghép; không sửa `content/discoverer/*.md`, không chạy `build`/`tts`/`images fetch`. Mọi ảnh mới là Wikimedia Commons, CC0/PD/CC BY, đã mở API trang gốc kiểm giấy phép; không ảnh AI. Chưa chạy `images fetch`/`check` nên `image_small` và lệch khung chưa đo lại; cần phiên chính chạy.

| Khoá | Ảnh mới | Giấy phép · credit | Crop / ghi chú | `alt` đề xuất (EN · VI) | Chữ bé nghe tả ảnh cũ |
| --- | --- | --- | --- | --- | --- |
| `khung-long-la-gi` `tray.tray_mammoth` | `Woolly mammoth model Royal BC Museum in Victoria.jpg` (5472×3648), mô hình ở bảo tàng, không phải tranh | CC BY 2.0 · Thomas Quine | vuông 1:1 `0,2 / 0 / 0,667 / 1` (đủ hai ngà, bốn chân) | A model of a mammoth · Mô hình voi ma mút | `02:367` và `:757` "A painting of a mammoth" |
| `q3.q3_mammoth` | cùng ảnh, mục riêng | như trên | 4:5 `0,32 / 0 / 0,5333 / 1` (mất đầu mút ngà trái) | A model of a mammoth with long hair and tusks · Mô hình voi ma mút lông dài, có ngà | `02:561` brief, alt "A painting of an animal with long hair and tusks" |
| `vocab.mammoth` | cùng ảnh, mục riêng | như trên | 4:3 `0,1 / 0 / 0,8884 / 1` | A model of a mammoth · Mô hình voi ma mút | `02:756` brief, `:757` alt |
| `hoa-thach-ke-chuyen-khung-long` `q4.q4_hen_eggs` | `Eggs (5237987733).jpg` (3840×2390), trứng nâu trên rơm | CC BY 2.0 · Moyan Brenn | 4:5 `0,41 / 0,12 / 0,398 / 0,8` (bỏ bảng chữ đen trái, trứng xanh, dòng bản quyền đáy); còn một mẩu quai giỏ ở góc trên phải | Brown eggs in straw · Trứng nâu trên rơm (hiện "in straw" theo SK-166, nên giữ hoặc dùng bản này) | `03:592` brief "rổ mây lót vải đỏ" → "trứng gà nâu xếp trên rơm" |
| `ho-hap/vi-sao-ta-phai-tho` `q4.q4_tank` | **chưa đổi.** SK-166 đã đổi sang ảnh hai bình khí lặn vàng, cắt 5:2 phần đầu bình (hai van và vai bình), CC BY 4.0 R. Henrik Nilsson, 1904×3892 | giữ | Chưa tìm được ảnh thay chắc hơn trong lượt này; chưa tải lại để nhìn crop trong app. Nếu tester vẫn thấy khó nhận ra, lượt 2 thử crop dọc 4:5 cả hai bình | giữ "Air tanks for diving" · "Bình khí của thợ lặn" | không đổi |
| `khung-long-an-gi-song-ra-sao` `tray.tray_flat_teeth` | cùng bài báo Xing và cộng sự, **ô C** (bộ răng xếp khít) thay ô A; không đệm trắng | CC BY 4.0 · Hai Xing, Jordan C. Mallon, Margaret L. Currie | file `content/images/composed/khung-long/khung-long-an-gi-song-ra-sao.tray.tray_flat_teeth.jpg` viết lại: crop gốc 425×425 phóng 720×720, dải trắng 45% → 0 | giữ "A fossil jaw with many flat teeth" | không đổi; `q2.q2_flat` vẫn cắt riêng ô A, nên hai chỗ không còn trùng ảnh: brief `04:465` "Dùng lại hình tray_flat_teeth, cắt cận" chuyển thành "cắt cận một đoạn khác của cùng hàm hoá thạch" |
| `be-mat-trai-dat/nui-lua` `tray.tray_red_soil` (gốc của 7 chỗ) và `da-va-dat/cac-loai-dat-o-viet-nam` `vocab.red_soil` | `Estradinha perto de - Terra Roxa - PR, Brasil - 103 - panoramio.jpg` (1600×1200), con đường đất đỏ ba-dan ở Paraná, nét, không nhoè | CC BY 3.0 · joão Scarpi | tray `0,35 / 0,6167 / 0,4 / 0,3833` (bỏ cây, cỏ, rác nhựa ở mép); vocab `0,37 / 0,6167 / 0,36 / 0,3833`. Màu đỏ cam nhạt hơn ảnh cũ; **không phải ruộng cày nữa** | Red soil on a dirt path · Đất đỏ trên đường đất (đổi ở mọi chỗ "in a field" · "trên ruộng") | `nui-lua` `04:322–332` brief "ruộng đất đỏ… vừa cày… cỏ nhỏ" và alt; các brief "Dùng lại hình `tray_red_soil`" ở `da-va-dat` 07, 09 không đổi |

**Việc nhờ phiên chính / content-editor:** (1) chạy `images fetch` + `images check` cho `khung-long`, `be-mat-trai-dat/nui-lua`, `da-va-dat/cac-loai-dat-o-viet-nam` (ảnh mới cần tải về cache; `tray_flat_teeth` đã là file ghép sẵn, cần `fetch` ghi cache ghép). (2) `[CẦN KIỂM]` loại đá gốc của ảnh đường đất Terra Roxa: trang Commons không ghi; thành phố Terra Roxa (Paraná) nằm trên cao nguyên ba-dan nên khớp "đất đỏ từ đá núi lửa", nhưng nên có người có chuyên môn xác nhận. (3) Nếu pm thấy ảnh đường đất kém hợp "ruộng" thì quay về ảnh São Paulo cũ (CC0, nhoè); tôi không tìm được ruộng đất đỏ sắc nét CC0/PD/CC BY trên Commons trong lượt này. (4) Ba khoá `mammoth` nay là ảnh mô hình, còn `w1.w1_mammoths` (`02:75–82`) vẫn là tranh Mauricio Antón cắt bốn con (brief ghi "Dùng lại hình tray_mammoth" không còn đúng, alt "A painting of a mammoth" vẫn đúng với ảnh đó): đề xuất brief → "cắt dải bốn con voi ma mút từ tranh của Mauricio Antón (mục riêng `w1.w1_mammoths`)", ghi chú hai khoá cùng một con vật nhưng khác kiểu ảnh (tranh/mô hình); `q3_mammoth` và `w1_mammoths` hết trùng ảnh, tốt cho `option_and_card`.

**G4 (grep `same_as`):** đã tra `mammoth`, `q4_hen_eggs`, `tray_flat_teeth`, `tray_red_soil`: chỉ `khung-long/trai-dat-rat-lau-ve-truoc` (đã có mục Royal BC riêng từ SK-166/SK-117, không mượn `tray_mammoth` của `khung-long-la-gi`) và `hoa-thach-ke-chuyen-khung-long` (`w3.w3_mammoth` → `q3.q3_mammoth` của bài 02 trai-dat; không đổi) liên quan; `tray_red_soil` nối tới `da-va-dat/07`, `09`, `song-boi-dat` (mục riêng, không mượn). Không khoá nào bị bỏ. `q3_cactus`, `q3_moonlight`, `q4_zebra`, `q3_bare`, `q2_cloud`/`w3_cloud` chưa động tới (thuộc phần 2).

**Soát kho cho phần 2:** chưa làm (chưa có bảng khoá của các phiên); sẽ làm khi nhận bảng.

### ios-dev vòng 1 (12/12)
Phạm vi mục 3. Không chạy simulator (gói chưa build lại: designer đang đổi ảnh, dev build sau); không commit.

**File mới** `apps/ios/ScienceKidsUITests/SK168DiscovererDebtUITests.swift` (đọc gói phẳng `content/.build/pack` qua `Pack`, khoá syllabus không phải slug thư mục; mỗi bài còn kiểm `slug` đúng số bài):

| Test | Kiểm |
| --- | --- |
| `testPackRebuiltForSK168` (không mở app) | A `what-plants-do-and-what-they-need` 2 q3: có `q3_hairs` ("root hairs"/"lông hút", sai), không `q3_soil`, `version` 2, đáp án đúng `q3_leaf`+`q3_flower`. B `introduction-to-light-and-shadows` 3 q2: bank đúng `q2_block`, `q2_make`, `q2_turn` (không `q2_melt`/`q2_grow`), `version` 2. C `introduction-to-sound` 4 q1: `q1_lightning`, `q1_wind`, `q1_rain` "heavy rain"/"mưa to", `version` 2. D `living-things-and-the-environment` 5 q4: đề mới (gibbon, không nói nguyên nhân), `q4_home`/`q4_caught`/`q4_picked` "Too many wild flowers were picked", `version` 2. E `introduction-to-states-of-matter-and-changing-states` 6 q3: `q3_dew` "dew on a leaf"/"sương trên lá", không `q3_river`, `version` 2. 1b: mọi `multi_choice` (Khởi động + Quiz) của các chủ đề Discoverer trong syllabus có đúng 1 đáp án mà `instruction` EN bắt đầu "Pick all" hay VI "Chọn tất cả"/"Em chọn tất cả" → đỏ, in danh sách; dòng log `SK168 multi_choice Discoverer: … checked, … with one right answer (… say "Pick the right answer or answers."), 0 still Pick all`. Gói cũ đỏ kèm "(pack not rebuilt after SK-168?)". |
| `testSessionAPlantsLesson2ToReward` · `…BLightLesson3…` · `…CSoundLesson4…` · `…DNatureLesson5…` · `…EWaterLesson6…` | Khởi động → Học → Chơi (row · stack · axis · giỏ · stack) → Quiz đúng hết → Tổng kết đối chiếu gói (`PackPlay.recapToRewardCheckingPack`) → Thưởng. Hồ sơ Song ngữ (VI bật): bong bóng mascot Chơi đo hai lần (đầu Chơi và khi xong) bằng probe `lesson.play.message.first/.second`: phải có dòng VI (`second=true`) và cả EN, VI `fit85=whole`; dòng cắt gom lại, đỏ ở cuối (để vẫn có đủ ảnh), log `SK168 bubble <slug>: …`. |

**Ảnh (XCTAttachment, giữ luôn):** `sk168-<a…e>-00-play`, `-01-play-done`, `-02-quiz-<key>` (câu đổi, chụp trước khi trả lời: A `q3`; B `q2`, `q3` (lựa chọn `q3_floor` B5); C `q1`; D `q2` (bank `fill_blank_bank`), `q4`; E `q3`), `-03-recap1`, `-04-recap2`, `-05-reward`.

**Quyết định:** chọn đúng 5 bài như phiên chính giao (mỗi bài có câu đổi lựa chọn). "Bật VI" ở Discoverer là hồ sơ Song ngữ (`-SKTestProfile YES`): Discoverer không có nút VI như Scientist; chữ VI trẻ thấy là dòng thứ hai của bong bóng Chơi. Quiz Discoverer không có probe đo chữ (đề chỉ in một ngôn ngữ, phản hồi nằm ở sheet kết quả) nên "lời mascot không cắt" đo ở bong bóng Chơi; quiz xem bằng mắt qua ảnh. `SK117DiscovererPlayUITests` không cần sửa: không test nào trỏ khoá cũ (đã grep `q3_soil`, `q2_melt`, `q1_moon`, `q4_salt`, `q3_river`, … trong `apps/ios`), mọi test chủ đề chạm đọc gói.

**Build:** `./bootstrap.sh` exit 0; `xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids -destination 'generic/platform=iOS Simulator' -derivedDataPath build/DerivedData` → `** TEST BUILD SUCCEEDED **`, exit 0, không cảnh báo ở file mới (`pgrep -x xcodebuild` rỗng trước khi chạy; log `/private/tmp/claude-501/s/235946646309/scratchpad/sk168-build.log`). Đĩa trống 57 GiB sau.

**Lệnh cho lượt máy tester** (sau khi dev build lại gói; iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, một lượt; `pgrep -x xcodebuild` rỗng, không chạy cùng `content-cli build`/`tts`):
```
cd apps/ios && ./bootstrap.sh
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/DerivedData > build/sk168-build.log 2>&1
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/DerivedData \
  -resultBundlePath build/sk168.xcresult \
  -only-testing:ContentKitTests/ContentPackTests \
  -only-testing:LessonPlayerTests/KeyPointPicturesTests \
  -only-testing:ScienceKidsUITests/SK168DiscovererDebtUITests \
  TEST_RUNNER_SK_MUTE_AUDIO=1 TEST_RUNNER_SK_SHOT_DIR=$PWD/build/sk168-shots > build/sk168.log 2>&1
grep -E "SK168 (multi_choice|bubble)|Test (Case|Suite).*(failed|passed)|✘" build/sk168.log
xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA
```
- Tiêu chí còn đòi `SK117DiscovererPlayUITests` chủ đề chạm: nếu muốn trong cùng lượt thì thêm `-only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testPlantsLesson6RowToReward`, `…/testEveryPlantsLessonOpensItsPlay`, `…/testLightLesson7BasketsToReward`, `…/testSoundLesson5BasketsToReward`, `…/testEveryLightAndSoundLessonOpensItsPlay`, `…/testNatureLesson1BasketsToReward`, `…/testEveryNatureLessonOpensItsPlay`, `…/testWaterLesson6StackToReward`, `…/testEveryLessonOfBothTopicsOpensItsPlay`, `…/testRiversLesson6CycleToReward`, `…/testBreathingLesson2RowToReward` (chủ đề #9–#14, #3); `testNaturePackRebuiltForSK160` có thể đỏ nếu D đổi câu nó kiểm, khi đó báo ios-dev.
- Xem bằng mắt: `sk168-*-02-quiz-*` (ảnh lựa chọn mới khớp nhãn: lông hút, mưa to, hoa dại, sương trên lá; thẻ "make"/"turn"), `sk168-*-00-play` (bong bóng có dòng VI).

### designer vòng 1 phần 2 (12/12)

Làm khoá ảnh mới/mượn của 5 phiên A–E. Chỉ sửa JSON chọn ảnh (`content/images/discoverer/…`) và cache `content/.images` (qua `images fetch`); không sửa `content/discoverer/*.md`, không build/tts. Ảnh mới đều Wikimedia Commons, CC0/PD/CC BY, đã xem bằng mắt; không AI.

**Kết quả máy (`images fetch` các chủ đề đổi + `images check` cả 106 file):** lệch khung **0**; `image_small` **0**; `same_as` chết **0**, chuỗi **0**; `image_reused` 169 → **167** (không dòng nào mới ở *Ánh sáng*, *Âm thanh*, *Bảo vệ thiên nhiên*, *Nước đổi dạng*, *Cây sống thế nào*; 7 dòng `khung-long` và phần còn lại là dòng cũ, gồm `q3_mammoth`/`q5_mammoth` ở `khung-long/01`, không do lượt này). Ba chỗ mượn vướng `twice_in_run`/`option_and_card` (`q2_make` 03, `q2_bright` 01, `q1_puddle` 07) đã đổi nguồn; bốn khoá (`q2_colour`, `q2_pick`, `q1_lake`, `q1_puddle`) thành mục riêng có crop đúng khung để hết lệch khung.

**Chủ ảnh đổi khi bỏ khoá cũ (đã grep `same_as` toàn kho trước khi bỏ):**

| Khoá bỏ | Ai trỏ vào | Chủ mới |
| --- | --- | --- |
| `anh-sang/01` `q2.q2_salty` (ảnh muối) | `anh-sang/04` `w2.w2_salt`; `anh-sang/06` `q2.q2_taste` (bỏ cùng) | `anh-sang/04-vat-nao-cho-anh-sang-di-qua` `w2.w2_salt` thành mục gốc (ảnh "Do These Look Like Ice Cubes?", CC BY 2.0). Brief `crystal` ở `dai-duong/vi-sao-nuoc-bien-man` **không còn khoá đó** (SK-148 đã bỏ `vocab.crystal`); `nuoc-doi-dang/06` `q1_salt` là mục riêng, không mượn |
| `anh-sang/02` `q3.q3_ice` (cột băng) | `anh-sang/04` `tray.tray_icicle`, `q3.q3_ice`; `anh-sang/05` `q3.q3_ice` | `anh-sang/04` `tray.tray_icicle` gốc ("Icicle On Twig", CC BY 4.0); `04 q3_ice` → `tray_icicle`; `05 q3_ice` → `tray_icicle` của 04 (một bước) |
| `anh-sang/03` `q3.q3_spiral` (vỏ ốc) | `am-thanh/01` `w2.w2_shell` | `am-thanh-quanh-ta/01` `w2.w2_shell` thành mục gốc ("To Rent…", CC BY 2.0) |
| `anh-sang/03` `q2_melt`, `anh-sang/05` `q2_smell` | `anh-sang/07` `q2_melt`, `anh-sang/06` `q2_smell` (đều bị bỏ) | không cần chủ; ảnh "Icicle Drop" và "That smells familiar" hết dùng |
| Các khoá còn lại (`q2_sticky`, `q2_rock`, `q2_leaf`, `q3_shell`, `q2_grow`, `q2_taste`; C `q1_sunlight`, `q1_moon`, `q1_shiny`, `q2_smell`; D toàn bộ; E `q3_river`, `q1_beach`, `q1_rice`; A `q3_soil`) | không ai | bỏ hẳn |

**Bảng khoá mới (bàn giao cho ios-dev/tester xem bằng mắt):**

| Khoá | Ảnh | Nguồn · giấy phép · credit | Crop |
| --- | --- | --- | --- |
| `anh-sang/01 q2_bright` | mượn `explore_sun` (lá xanh sáng rực dưới nắng) | `cay-song-the-nao/la-lam-thuc-an-cho-cay`, CC0 | không crop (đổi từ `arrange_noon` vì `option_and_card` với `q3_noon`) |
| `anh-sang/01 q2_strong` | mượn `explore_short` (cọ giữa trưa, bóng ngắn) | `bong-doi-theo-gio`, "Palm trees at noon" CC0 | có sẵn |
| `anh-sang/02 q2_dewdrop` | **mới** một giọt sương tròn to trên ngọn cỏ | Wikimedia "Drop On A Blade Of Grass (276538639)", Audrey from Central Pennsylvania, CC BY 2.0 | vuông 648 |
| `anh-sang/02 q2_moon` | mượn `explore_shapes` (trăng khuyết lúc hoàng hôn) | `he-mat-troi/mat-trang-trang-tron-trang-khuyet`, CC BY 2.0 | có sẵn |
| `anh-sang/02 q3_beetle` | **mới** bọ cánh cứng xanh óng, nền trắng | Wikimedia "Wood's Jewel Scarab … cropped", Insects Unlocked, CC0 | 4:5 |
| `anh-sang/02 q3_mountain` | **mới** dãy núi tuyết nhiều đỉnh | Wikimedia "Alp mountains covered with snow", Rosendahl, PD | 4:5 |
| `anh-sang/03 q2_make` | mượn `tray_firefly` của 02 (đom đóm đậu trên đá, đuôi sáng) | CC0 | thay `explore_living` vì `twice_in_run` với hình câu `w1` |
| `anh-sang/03 q2_turn` | mượn `explore_corner` (cáo ló dưới khúc gỗ) | cùng bài, CC BY 2.0 | có sẵn |
| `anh-sang/03 q3_floor` | **mới** nền rừng lá rộng râm, không tia nắng | Wikimedia "Fallen wood on a hardwood forest floor under green canopy…", Z3lvs, CC0 | 4:5 |
| `anh-sang/05 q2_size` | mượn `explore_closer` (giấy cắt bướm đêm) | `05` | có sẵn |
| `anh-sang/06 q2_colour` | mục riêng, chép ảnh hoa dâm bụt đỏ của `q1_flower` (re-hut-nuoc), cắt vuông | CC0, Maina Tudu | vuông 1079 |
| `anh-sang/06 q2_darkness` | mượn `explore_shape` (bóng lạc đà) của 05 | CC BY 2.0 | có sẵn |
| `anh-sang/07 q2_block` | mượn `explore_forest` của 03 | CC0 | có sẵn |
| `anh-sang/07 q2_make` | mượn `explore_living` của 02 (đom đóm trong rừng đêm) | CC BY 2.0 | có sẵn |
| `am-thanh/01 q1_boulder` | **mới** tảng đá khổng lồ trên bãi cỏ | Wikimedia "Glacial erratic at Martha Lake Airport Park", PinchyCC, CC BY 4.0 | 5:2 |
| `am-thanh/04 q1_rain` | mượn gốc `q1.q1_rain` của `be-mat-trai-dat/nui-lua` (không qua `tray_rain` của bài giông, tránh chuỗi) | có sẵn | |
| `am-thanh/05 q1_quiet` | **mới** mèo tam thể ngủ trên ghế sắt | Wikimedia "SleepingGreekCat", Robert Calderon, CC BY 3.0 | vuông 1024 |
| `am-thanh/06 q2_flash` | mượn `explore_lightning` của `giong-sam-va-set` | PD | có sẵn |
| `bao-ve/03 q2_recover` | mượn `explore_space` (cây non mọc lại), giữ ảnh cũ | CC0 | có sẵn |
| `bao-ve/03 q2_hunt`, `04 q1_predator` | mượn `explore_hunt` (linh miêu trên tuyết) của 02 | CC BY 2.0 | có sẵn |
| `bao-ve/05 q2_common` | mượn `explore_birds` (đàn sếu) của `ho-dam-va-vung-ngap-nuoc` | CC BY 2.0 | có sẵn |
| `bao-ve/05 q2_gone` | mượn `explore_gone` của 03 | CC BY 4.0 | có sẵn |
| `bao-ve/05 q4_picked` | **mới** hoa dại xanh (ngô đồng) mọc giữa cỏ | Wikimedia "Cornflowers In The Morning", Terry Lucas, CC BY 3.0 | 5:2 |
| `bao-ve/06 q2_cut` | mượn `explore_forest` của 04 | CC BY 2.0 | có sẵn |
| `bao-ve/06 q2_pick` | mục riêng, chép `q4_picked`, cắt vuông 1055 | như trên | vuông |
| `bao-ve/02 q3_bare` | **đổi crop** ảnh cũ sang nửa dưới (đất cát trơ, 740×296), bỏ hai hang thỏ | Mary Gillham Archive Project, CC BY 2.0 | 5:2 |
| `nuoc-doi-dang/06 q3_dew` | **mới** nhiều giọt tròn trên lá xanh xám to | Wikimedia "Water Drops on Sunray Leaves", Andrew Cattoir (Lake Mead NRA), PD | 4:5 |
| `nuoc-doi-dang/07 q1_puddle` | **mới** mặt vũng đóng băng có chiếc lá vàng | Wikimedia "20171202Eispfuetze Hockenheim1", AnRo0002, CC0 (đổi từ `tray_frozen_puddle` vì `twice_in_run` với `w3`) | 5:2 |
| `nuoc-doi-dang/07 q1_lake` | mục riêng, chép `explore_three` (sông Teno băng vỡ) cắt 5:2 | CC BY 2.0, Ninara | 5:2 |
| `cay-song/02 q3_hairs` | mượn `q2_hairs` của `re-hut-nuoc` (giấy cắt style E) | không crop | không lặp trong cùng lượt (bài 01 dùng ở q2/q4 của bài 01) |
| Phần 1 (nhắc lại) | mammoth ×3, `q4_hen_eggs`, `tray_flat_teeth`, `tray_red_soil` + `vocab.red_soil` | xem mục "phần 1"; `vocab.red_soil` crop lại 672×504 (hết `image_small`) | |

**Đề xuất sửa `alt`/brief cho content-editor** (`file:dòng` theo md hiện tại; chữ cũ → chữ mới):

| `file:dòng` | Chữ cũ → chữ mới |
| --- | --- |
| `anh-sang/01:405-406` `q2_bright` | brief "Dùng lại hình `arrange_noon`…" → "Dùng lại hình `explore_sun` ở bài `cay-song-the-nao/la-lam-thuc-an-cho-cay`"; alt "A bright green field under the midday sun" → "Green leaves glowing in bright sunlight" · VI "Lá xanh sáng rực dưới nắng" |
| `anh-sang/01:414-415` `q2_strong` | brief "[ảnh, cần ảnh mới nếu không mượn được]…" → "Dùng lại hình `explore_short` ở bài `anh-sang-bong-va-cau-vong/bong-doi-theo-gio`"; alt giữ ("Harsh midday sun and short tree shadows" khớp ảnh cọ giữa trưa) |
| `anh-sang/02:425-426` `q2_dewdrop` | alt giữ ("A big dewdrop on a blade of grass" khớp); brief bỏ "cần ảnh khác tray_dew": ảnh đã chọn, giọt trên ngọn lá cỏ |
| `anh-sang/02:434-435` `q2_moon` | brief → "Dùng lại hình `explore_shapes` ở bài `he-mat-troi/mat-trang-trang-tron-trang-khuyet`"; alt "A thin crescent moon in a blue evening sky" → "A crescent moon at sunset" (trăng khuyết lúc hoàng hôn, không nền xanh đậm) |
| `anh-sang/02:473-474` `q3_beetle` | alt "A shiny beetle on a twig in the sun" → "A shiny green beetle" · VI "Con bọ cánh cứng xanh óng ánh"; brief bỏ "bò trên cành" (ảnh trên nền trắng, nhìn từ trên) |
| `anh-sang/02:493-494` `q3_mountain` | alt "Snowy mountains shining in the sun" → "A range of snowy mountains" · VI "Dãy núi phủ tuyết"; brief bỏ "nhìn từ thung lũng" (ảnh nhìn từ trên đỉnh tuyết) |
| `anh-sang/03:376-377` `q2_make` | brief "Dùng lại hình `explore_living`…" → "Dùng lại hình `tray_firefly` ở bài `anh-sang-bong-va-cau-vong/nguon-sang-trong-tu-nhien`"; alt "Many fireflies glowing in a forest at night" → "A firefly on a rock, its tail glowing" · VI "Con đom đóm đậu trên đá, đuôi phát sáng" |
| `anh-sang/03:424-425` `q3_floor` | alt "A dark forest floor with no sunbeams" → "A shady forest floor with no sunbeams" · VI "Nền rừng rợp bóng, không có tia nắng"; brief "tối mờ" → "râm, ánh sáng tản" (ảnh trời râm, không tối hẳn) |
| `anh-sang/04:109-111` `w2_salt` | brief "Dùng lại hình `crystal` ở bài `dai-duong/vi-sao-nuoc-bien-man`…" → "Ảnh tinh thể muối ăn hình khối chụp rất gần trên nền tối (gốc ở chính khoá này, `w2_salt`; trước ở `q2_salty` bài 01)"; alt giữ |
| `anh-sang/06:395-396` `q2_darkness` | brief giữ; ghi "mượn `explore_shape` bài 05 (lạc đà)"; alt giữ ("A dark shadow on bright sand" hợp bóng trên cát) |
| `am-thanh/01:101` `w2_shell` | brief "Dùng lại hình `q3_spiral` ở bài `anh-sang-bong-va-cau-vong/anh-sang-di-theo-duong-thang`" → "Ảnh gốc ở chính bài này (vỏ ốc xoắn trên rêu; trước ở `q3_spiral` bài Ánh sáng 03, khoá đó nay là `q3_floor`)" |
| `am-thanh/01:376-377` `q1_boulder` | alt "A huge round rock resting in the grass" → "A huge rock resting in the grass" · VI "Tảng đá khổng lồ nằm yên trên bãi cỏ" (đá tảng góc cạnh, không tròn); brief bỏ "tròn" |
| `am-thanh/05:367-368` `q1_quiet` | alt "A cat asleep, curled up on a chair" → "A cat asleep on a chair" · VI "Chú mèo ngủ trên chiếc ghế" (mèo nằm duỗi, không cuộn) |
| `am-thanh/04:338` `q1_rain` | brief "Dùng lại hình `tray_rain` ở bài `thoi-tiet-va-thien-tai/giong-sam-va-set`" → "Dùng lại hình `q1_rain` ở bài `be-mat-trai-dat/nui-lua`" (gốc của `tray_rain`; JSON trỏ thẳng gốc) |
| `bao-ve/02:418-419` `q3_bare` | alt "Bare ground with only short, nibbled grass" → "Bare, bumpy ground with only a few small plants" · VI "Mặt đất trơ, chỉ còn vài cây nhỏ"; brief bỏ "vài nhúm cỏ ngắn" (crop nửa dưới, không còn cỏ; không hang) |
| `bao-ve/05:514-515` `q4_picked` | alt giữ ("Wild flowers growing in a meadow" khớp); brief bỏ "vài thân hoa ngắn như đã bị ngắt" (ảnh hoa nguyên cây, mọc tự nhiên) |
| `nuoc-doi-dang/07:363-364` `q1_puddle` | brief "Dùng lại hình `tray_frozen_puddle`… (cắt vuông 1:1)" → "[ảnh] Mặt vũng nước đóng băng có một chiếc lá vàng nằm trên băng; ảnh riêng, khác hình câu `w3`"; alt "A frozen puddle with icy patterns" → "A puddle frozen over, with a leaf on the ice" · VI "Vũng nước đóng băng, có chiếc lá nằm trên băng" |
| `nuoc-doi-dang/07:382-383` `q1_lake` | brief "(cắt vuông 1:1, mảng băng…)" → "(cắt ngang 5:2, dải băng vỡ trên sông)"; alt "Ice floating on a cold lake" → "Ice breaking up on a river" · VI "Băng đang vỡ trên mặt sông" (ảnh là sông Teno, không phải hồ; nếu giữ chữ "lake" ở nhãn thì sửa nhãn "melting river ice") |
| `nuoc-doi-dang/06:336` brief `q1_salt` | "Dùng lại hình `q2_salty` ở bài `anh-sang-bong-va-cau-vong/can-anh-sang-de-nhin-thay`" → "Dùng lại hình `w2_salt` ở bài `anh-sang-bong-va-cau-vong/vat-nao-cho-anh-sang-di-qua`" (JSON là mục riêng cùng ảnh) |
| `nuoc-doi-dang/06:441-442` `q3_dew` | alt giữ; brief "Vài giọt sương tròn… lá xanh to… nền xanh mờ" → "nhiều giọt nước tròn trên một chiếc lá xanh xám to, chụp gần từ trên; không rõ là sương hay nước mưa" |
| `khung-long/02:81-83` `w1_mammoths` | brief "Dùng lại hình `khung-long-la-gi/tray_mammoth`" → "Cắt dải bốn voi ma mút từ tranh của Mauricio Antón (mục riêng `w1.w1_mammoths`, không dùng lại `tray_mammoth` vì `tray_mammoth` nay là ảnh mô hình)"; alt "A model of a mammoth" → "A painting of mammoths" · VI "Tranh vẽ những con voi ma mút" (JSON vẫn là tranh) |
| `khung-long/02:366-367, 561-562, 756-757` | đã khớp ảnh mô hình (alt "A model of a mammoth"); giữ |
| `khung-long/03:592-594` `q4_hen_eggs` | giữ (alt "Hen's eggs in straw" khớp ảnh); brief giữ |
| `khung-long/04:465-467` `q2_flat` | brief "Dùng lại hình `tray_flat_teeth`, cắt cận…" → "Ô A của cùng ảnh gốc (hàm hoá thạch Edmontosaurus), cắt dải; không còn là ảnh `tray_flat_teeth` (nay là ô C)" |
| `be-mat-trai-dat/04:328-330` `tray_red_soil`; `da-va-dat/07:416-417`; `da-va-dat/09:231-232, 694-695, 738-739` (+ ghi chú `:164`) | brief "Một mảnh ruộng đất đỏ ba-dan vừa được cày xới ở bang São Paulo (Brasil)…" → "Một con đường đất đỏ ba-dan ở bang Paraná (Brasil), cắt sát mặt đường, không cây; không có ảnh ruộng cày sắc nét hợp giấy phép"; alt "Red soil in a field" · "Đất đỏ trên ruộng" → "Red soil on a dirt path" · "Đất đỏ trên đường đất" |

**Còn lại / lưu ý:** (1) loại đá gốc của ảnh đất đỏ Terra Roxa chưa xác nhận (ghi ở phần 1). (2) `q3_floor` là rừng trời râm, không tối hẳn; `q3_mountain` chụp từ trên cao; `q1_boulder` là đá tảng góc cạnh: nếu editor muốn đúng chữ cũ thì cần ảnh khác, báo lại. (3) `images fetch` còn nhắc 33 ảnh cache có crop dưới 1000 px mà Commons có bản lớn hơn (`--larger`), việc cũ, không chặn. (4) Phiên chính chạy `build` để điền `image.asset`; chưa chạy build/tts.

### content-editor đồng bộ ảnh (12/12)

Chỉ sửa `content/discoverer/**/*.md` (alt EN ≤ 10 từ, brief); không chạy build/tts, không commit. Dòng đã kiểm lại theo khoá, không theo số dòng cũ.

**Đã áp (đúng bảng designer):** `anh-sang/01` `q2_bright`, `q2_strong`; `anh-sang/02` `q2_dewdrop`, `q2_moon`, `q3_beetle`, `q3_mountain`; `anh-sang/03` `q2_make`, `q3_floor`; `anh-sang/04` `w2_salt`; `anh-sang/06` `q2_darkness`; `am-thanh/01` `w2_shell`, `q1_boulder`; `am-thanh/04` `q1_rain`; `am-thanh/05` `q1_quiet`; `bao-ve/02` `q3_bare`; `bao-ve/05` `q4_picked`; `nuoc-doi-dang/06` `q1_salt`, `q3_dew`; `nuoc-doi-dang/07` `q1_puddle`, `q1_lake`; `khung-long/02` `w1_mammoths`; `khung-long/04` `q2_flat`; `be-mat-trai-dat/04` `tray_red_soil`; `da-va-dat/07`, `09` (3 chỗ) `red_soil` alt "Red soil on a dirt path" · "Đất đỏ trên đường đất".
- Ba brief trỏ khoá đã bỏ: `am-thanh/01` `w2_shell` (nay "ảnh gốc ở chính bài này"), `anh-sang/04` `w2_salt` (nay mục gốc), `nuoc-doi-dang/06` `q1_salt` (trỏ `w2_salt`).
- `w1_mammoths`: brief và alt về đúng tranh Antón ("A painting of mammoths" · "Tranh vẽ những con voi ma mút"), bỏ câu "Dùng lại `tray_mammoth`"; sửa luôn dòng ghi chú cuối bài (`w1_mammoths dùng tray_mammoth` → mục riêng).
- `q4_hen_eggs`: designer ghi "giữ", nhưng theo giao việc đổi alt thành "Brown eggs in straw" · "Trứng nâu trên rơm" và brief "trứng gà nâu xếp trên rơm". Ghi chú tản văn ở `khung-long/03` dòng ~780 còn "trứng gà trong ổ rơm", không phải alt nên để.
- Đã tuỳ ý thêm một chỗ ngoài bảng: `da-va-dat/09` w3_red (dòng ~162) alt "A deep red field" · "Mặt ruộng màu đỏ sẫm" dùng đúng ảnh đất đỏ nay là đường đất, đổi thành "Deep red soil on a path" · "Đất màu đỏ sẫm trên đường đất" và sửa ghi chú dòng 164.

**Không áp / giữ:** `khung-long/02` ba chỗ mô hình (`tray_mammoth`, `q3_mammoth`, `mammoth` vocab): đã khớp, giữ; `anh-sang/02` `q2_dewdrop` alt giữ; `anh-sang/01` `q2_strong` alt giữ; `bao-ve/05` `q4_picked` alt giữ; `nuoc-doi-dang/06` `q3_dew` alt giữ; `anh-sang/06` `q2_darkness` alt giữ. Các brief "Dùng lại hình `tray_red_soil`" ở `da-va-dat` 07, 09 giữ (designer ghi không đổi); từ khoá tìm ảnh "red soil field Vietnam basalt" ở đó chưa đổi (chỉ là từ khoá).

**Ba ảnh không khớp hẳn chữ (mục 3):**
- `anh-sang/03` `q3_floor`: alt → "A shady forest floor with no sunbeams" · "Nền rừng rợp bóng, không có tia nắng"; brief "râm, ánh sáng tản, khúc gỗ đổ". Nhãn "a dim forest floor" · "nền rừng tối mờ", feedback, explanation giữ (rừng râm vẫn "dim" so với chỗ có tia nắng, câu vẫn một nghĩa).
- `anh-sang/02` `q3_mountain`: alt → "A range of snowy mountains" · "Dãy núi phủ tuyết"; brief "nhìn từ trên cao". Nhãn "a snowy mountain" và feedback giữ.
- `am-thanh/01` `q1_boulder`: alt → "A huge rock resting in the grass" · "Tảng đá khổng lồ nằm yên trên bãi cỏ"; brief bỏ "tròn", thêm "góc cạnh". Nhãn "something very big" và feedback giữ (feedback đã nói "big rock").
- Ngoài ra `nuoc-doi-dang/07` `q1_lake`: ảnh là sông, nên đổi nhãn "melting lake ice" · "băng hồ đang tan" → "melting river ice" · "băng sông đang tan" và feedback "lake" → "river". `> version giữ (SK-168)` đã ghi ở câu (chỉ đổi chữ, câu vẫn đúng một nghĩa); khoá `q1_lake` giữ.

**Việc nhờ designer/dev:**
1. Nhãn trong `content/images/discoverer/nuoc-doi-dang/bang-o-hai-cuc-va-tren-nui-cao.json` (~dòng 235) còn "melting lake ice", cần đồng bộ "melting river ice" (tôi không sửa vùng designer). Thẻ `arrange_lake_thaw` / "băng hồ đang tan" ở `nuoc-doi-dang/04` và `_topic.md:139` dùng cùng ảnh sông Teno, chưa đụng; đề xuất pm/designer xét có đổi sang "sông" không.
2. Alt trong JSON ảnh cần khớp alt mới (phiên chính chạy `build` rồi `validate`; chưa chạy).

### tester review vòng 1 (12/12)
Chỉ đọc: không simulator, không `build`/`tts`, không sửa nội dung, không commit. Đã chạy: `validate ../../content --min-app-version 0.4.0` (exit 0, **0 lỗi**, 402 cảnh báo; HEAD 432); `validate --key-points` từng thư mục #3, #9–#14 (0 `key_point_*`); `terms --group discoverer` mặc định và `--unbold group`, so với bản HEAD `0854791` giải nén ra thư mục tạm bằng `--content-root`; `images check ../../content/images/discoverer` (lệch khung 0, `image_small` 0, `same_as` chết 0 · chuỗi 0, `image_reused` 167 gồm `option_and_card` 46, `twice_in_run` 62, không dòng nào ở bài đã sửa của #9–#14).

**Số liệu**
| Mục | Trước (HEAD) | Sau | Kết |
| --- | --- | --- | --- |
| `multi_choice_single_correct` | 25 | 0 | đạt |
| `alt_words_en` | 9 | 0 | đạt |
| `image_reuse_target_missing` | 2 | 0 | đạt |
| `rubric_*` Discoverer | `term_ceiling` 13, `lead_sentence` 1 | giữ 13 và 1 (không đổi) | không tăng |
| `age_words_en` ở bài đã sửa | 0 | **4** (bao-ve 02:354, 02:531, 05:565, 06:328) | **không đạt** (lỗi 1) |
| `image_brief_keywords` | 0 | **2** (khung-long 02 `w1_mammoths`, 04 `q2_flat`) | **không đạt** (lỗi 2) |
| `terms` mặc định / `--unbold group` | 13 / 30 bài vượt | 13 / 30, từng bài đúng số cũ (diff rỗng) | đạt |
| `ho-hap/03` K14 `--unbold group` | 8 | 8: blood, shade, muscles, heart, calm, compare, brain, bar | nhận (xem dưới) |
| `image_small`, lệch khung | 4, 0 | 0, 0 | đạt |

**Kết từng mục tiêu chí**
- Bước K11/K10 (A1–A9, B1–B11, C1–C9, D1–D11, E1–E8, G): đổi / nhận theo phiên. A: 9 sửa, A2 nhận độ dài ví dụ (nhưng xem lỗi 3). B: 11 sửa (B1 khác gợi ý pm; xem lỗi 4). C: 9 sửa (C6 khác gợi ý, hợp lý). D: 11 sửa, D8 nhận `q3_grass`. E: E1 nhận (lý do đủ), E2, E3, E4, E6, E7 sửa; E5 chưa đổi chữ (nhận kèm bảng 8 từ ở trên, pm ghi Quyết định); E8 không đổi ảnh `q4_tank` (đã mở: hai van trên hai bình vàng nhận ra được). **Đạt có lỗi 1–6.**
- `fact` hết lệch ý ô (B6, C5, C6, C7, D2 ×6): đạt, từng câu nói đúng ý ô, ≤ 10 từ, 0 chữ số, mỗi câu một `[CẦN KIỂM]`. C7 vẫn không tả ảnh giấy cắt dơi (đã nhận có lý do, chấp nhận).
- O32 vì/nên (D6): nội dung đạt, nhưng 4 trong 6 câu vượt 10 từ (lỗi 1). O33 K4 (D7): đạt (bập bênh, thuyền lá, có `[CẦN KIỂM]`).
- Chủ đề nhạy cảm *Bảo vệ thiên nhiên*: **đạt**. Grep "We can": chỉ `06:203` (ô cuối) và các dòng `>` ghi chú; không tên nước cạnh việc hại (tên nước chỉ ở brief ảnh và ví dụ tích cực `06` Costa Rica "became forest again"); không doạ, không đổ lỗi (`05` tê tê "curls up, so it is easy to catch" chỉ nêu việc xảy ra). O4, O14 (`04:27`, `06:27`), O20 (đề `05` gibbon không lộ nguyên nhân, `q4_picked` sai chắc), `02:389` (đã thay ảnh), `05:165` (hoa dại), `02:142` (tách hai vế): đạt.
- Ghi chú `>` không còn chữ cũ: **đạt**. "mọi vật" trong *Ánh sáng* còn 5 chỗ, đều không phải ghi chú sai ý (`01:29,165,332` chữ trẻ đọc "nhìn thấy mọi vật"; `_topic.md:76` câu quan niệm sai; `_topic.md:50,292` "mọi vật lấp lánh", xin pm xem có đổi thành "nhiều vật"); `am-thanh/07:36` đúng thứ tự K4, K5, K10, K11, K12, K13; brief *Sông hồ* `01:410`, `06:330` trỏ `w3_cloud`, `image_reuse_target_missing` 0. Không còn "vẫn Pick all" trong ghi chú.
- K14: đạt, không bài nào tăng; `ho-hap/03` còn 8 vì năm từ thường không in đậm (shade, calm, compare, brain, bar) và blood, muscles, heart; phiên chính đã nhận chỉ ba từ khái niệm. Tester đồng ý nhận.
- `_topic.md` #9–#14 khớp: đạt (bảng MC *Ánh sáng* 397–398, *Cây sống* bài 2 q3, `correction` hai key *Bảo vệ*, Lộ trình 04/06 đều đã sửa; validator không báo lệch).
- Ảnh (đã mở bằng mắt từ `content/.images`): `q2_dewdrop`, `q3_beetle`, `q3_mountain`, `q3_floor`, `q1_boulder`, `q1_quiet`, `q4_picked`, `q3_dew`, `q1_puddle`, `q3_bare`, `mammoth` (mô hình), `q4_hen_eggs`, `red_soil`, `tray_flat_teeth`, `q4_tank`: đều không AI, đúng loại giấy phép ghi ở JSON (CC0/PD/CC BY). Không có hang thỏ ở `q3_bare`; `tray_flat_teeth` hết dải trắng. Khớp chữ: có ba chỗ lệch nhẹ (góp ý 2, 3, 4). **Chưa mở** các ảnh mượn nguyên (`q2_bright`, `q2_strong`, `q2_moon`, `q2_make`, `q2_turn`, `q3_hairs`, `q1_rain`, `q2_flash`, `q2_recover`, `q2_hunt`, `q1_predator`, `q2_common`, `q2_gone`, `q2_cut`): không đổi nguồn, `images check` không báo lặp; còn `q1_lake` (sông Teno, đã mở dạng cắt) khớp nhãn "river".
- **Chưa kiểm** (không chạy simulator, theo luật một máy): G3 chụp mẫu ba gốc `same_as`; `SK168…`, `SK117DiscovererPlayUITests`, `ContentPackTests`, `KeyPointPicturesTests`; TTS/gói/hash (dev đang chạy `tts` am-thanh).

**Lưới K1–K16** (Đ = đạt, T = trượt kèm `file:dòng` trong `content/discoverer/`; K1, K6, K9, K14, K16 theo máy `validate`/`terms`; K3, K4, K5, K8, K10–K13 đọc ô Học và Quiz của bài; K2, K7, K15 đọc mẫu, chưa đọc từng chữ VI ngoài phần đã sửa)
| Bài | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | K10 | K11 | K12 | K13 | K14 | K15 | K16 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| #11 `cay-song-the-nao/02` (đổi A2, A3) | Đ | Đ | Đ | **T** `02:251` (xem lỗi 3) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T** `02:251` (cùng chỗ, "a redwood" chung, mất "can") |
| #11 `cay-song-the-nao/03` (đổi A4, A5) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (1) | Đ | Đ |
| #12 `anh-sang-bong-va-cau-vong/01` (đổi B1) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | **T** `01:382,400–416` (xem lỗi 4) | Đ | Đ | Đ (2) | Đ | Đ |
| #12 `anh-sang-bong-va-cau-vong/03` (đổi B4, B5, B6) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (2) | Đ | Đ |
| #13 `am-thanh-quanh-ta/05` (đổi C3, C5, C6) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (2) | Đ | Đ |
| #14 `bao-ve-thien-nhien/02` (đổi D2, D6, D7, D8, D10) | Đ | Đ | Đ | Đ | Đ | **T** `02:354`, `02:531` (11 và 10+ từ) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (3) | Đ | Đ |
| #14 `bao-ve-thien-nhien/04` (đổi ý chính D3, D5, D7) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (3) | Đ | Đ |
| #14 `bao-ve-thien-nhien/05` (đổi D2, D4, D5, D6, D9) | Đ | Đ | Đ | Đ | Đ | **T** `05:565` (12 từ) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (2) | Đ | Đ |
| #14 `bao-ve-thien-nhien/06` (đổi ý chính D3, D5, D6) | Đ | Đ | Đ | Đ | Đ | **T** `06:328` (12 từ) | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ (3) | Đ | Đ |
Số T nặng (K1, K3, K4, K5, K8, K10, K14): **1** (`cay-song-the-nao/02:251`, K4); còn lại là T nhẹ. K14 trong ngoặc là số thuật ngữ máy đếm (trần 3).

**Lỗi (người sửa)**
1. **`age_words_en` ×4 do D6** (K6, tiêu chí "= 0 trước TTS"): `bao-ve-thien-nhien/02-san-moi-va-can-bang-tu-nhien.md:354` "An eagle hunts snakes and fish, so it is a predator." (11 từ), `02:531` "Predators stop prey eating too much, so nature stays in balance." (≥ 11), `05-loai-dang-gap-nguy-hiem.md:565` "Too many orchids were picked, so plants can be in danger too." (12), `06-giu-thien-nhien.md:328` "A reserve keeps its trees safe, so people do not cut them." (12). Hai câu `_topic.md` `correction` khớp chữ cũng phải đổi theo (validator đòi trùng). Mong đợi: mỗi câu ≤ 10 từ (vd "Yes! An eagle hunts snakes, so it is a predator." tách thành hai câu ngắn). Thực tế: 4 cảnh báo mới (HEAD 0). → content-editor phiên D.
2. **`image_brief_keywords` ×2** (brief mất "Từ khoá tìm ảnh (EN): …" ở cuối dòng): `khung-long/02-khung-long-la-gi.md:81` (`w1_mammoths`) và `khung-long/04-khung-long-an-gi-song-ra-sao.md:465` (`q2_flat`). HEAD 0, nay 2. → content-editor phiên A (thêm từ khoá, vd `mammoth herd painting`, `edmontosaurus jaw teeth fossil`).
3. **A2 sai khoa học nhẹ, K16/K4** `cay-song-the-nao/02:251` (EN) và dòng VI kế: "a redwood is taller than a football field is long" / "cây gỗ đỏ còn cao hơn sân bóng đá dài". Chỉ cây gỗ đỏ cao nhất (khoảng 115 m, `[CẦN KIỂM]` ghi đúng) mới hơn sân 100 đến 110 m; phần lớn gỗ đỏ thấp hơn. Câu cũ có "can be / có thể". Mong đợi: giữ "can be" ("a redwood can be taller than a football field is long", 11 từ, nhận độ dài như lý do A2). Thực tế: câu nói về mọi cây gỗ đỏ. → content-editor phiên A.
4. **B1 K11 không "sai chắc"** `anh-sang-bong-va-cau-vong/01-can-anh-sang-de-nhin-thay.md:382` (câu), `:400` (`q2_bright`), `:409` (`q2_strong`): "At night, owls can still see well in {1} light." Ban đêm vẫn có ánh sáng chói/mạnh (trăng rằm, đèn đường) nên bé có lý khi chọn "bright"; feedback `q2_bright` "At night, there is no bright light." là dữ kiện không đúng; feedback `q2_strong` "Strong light is not weak. Dim light is weak." đi vòng. Mong đợi: hai thẻ sai là ý bé có thể nghĩ nhưng sai chắc với câu. Thực tế: câu vẫn đúng với một nghĩa của "bright/strong". Gợi ý: đổi câu sang cảnh chắc là ánh sáng yếu ("In a dark cave, a tarsier sees in {1} light" có sẵn ô Dim/Total darkness) hoặc đổi hai thẻ về từ không đo độ sáng. → content-editor phiên B.

**Góp ý (không chặn)**
1. `nuoc-doi-dang/04-nong-len-lanh-di.md:322` thẻ Chơi `arrange_lake_thaw` nhãn "Melting lake ice" dùng cùng ảnh sông Teno với `07:380` `q1_lake` nay "melting river ice": bé học "lake" ở bài 4 rồi gặp "river" ở bài 7, ảnh bài 4 là sông. Đổi nhãn bài 4 thành "river" (hoặc đổi ảnh) cho khớp; `_topic.md:139` theo. → content-editor E hoặc pm.
2. `anh-sang-bong-va-cau-vong/03:418–425` nhãn `q3_floor` "a dim forest floor" / "nền rừng tối mờ" (VI còn trong `explanation_wrong` `:406`), ảnh là rừng râm khá sáng, alt đã sửa thành "shady". Câu vẫn một nghĩa (không có tia nắng); nếu muốn khớp thì đổi nhãn "a shady forest floor" hoặc đổi ảnh tối hơn. → content-editor B / designer.
3. `da-va-dat/09-cac-loai-dat-o-viet-nam.md:162` alt "Deep red soil on a path" / "Đất màu đỏ sẫm trên đường đất", nhưng ảnh `tray_red_soil` (đường đất Paraná) màu hồng cam nhạt, không "sẫm"; ảnh mới cũng không phải ruộng, bài nói đất Việt Nam. Đổi alt thành "Red soil on a dirt path" như ba chỗ kia. → content-editor A.
4. `am-thanh-quanh-ta/01:370–380`: hai lựa chọn sai `q1_boulder` ("a big rock sits still") và `q1_lake` ("something keeping still") cùng nói "đứng yên"; ảnh `q1_boulder` là tảng đá góc cạnh, chữ "something very big" trừu tượng hơn ảnh. Chấp nhận được; nếu muốn, thêm "very big" vào ví dụ ô Vibration để K10 chặt.
5. `anh-sang/06:390` `q2_darkness`: "bóng vẫn tối cả ngày" hơi mạnh (bóng nhạt khi mây che hay khi Mặt Trời thấp); editor đã ghi `[CẦN KIỂM]`, giữ.
6. `nuoc-doi-dang/06` q3 `hint` ("water vapour meets cold") và `explanation_correct` cũng đúng với sương `q3_dew`; chỉ chữ "floating" trong đề phân biệt. Hợp lệ, nhưng hint nên nhắc "floating" hơn là "cold".
7. `cay-song-the-nao/03:196` VI "lá súng nia": tên gọi chưa chắc quen với trẻ (thường "súng Victoria" hay "sen Victoria"); người duyệt chuyên môn xác nhận cùng `[CẦN KIỂM]` A5.
8. `bao-ve-thien-nhien/06` q2 `q2_cut` ("People cut trees so a forest can grow back"): với người lớn, tỉa thưa vẫn đúng; bé 7–9 tuổi theo bài thì sai, chấp nhận.
9. `[CẦN KIỂM]` mới đủ: A2, A4, A5 (+ A7 dùng lại); B6, B8; C2–C7; D2 ×6, D7 ×2, D9; E (E2 sương, E3 băng vũng); ảnh đất đỏ Terra Roxa (loại đá gốc). pm cộng vào `cho-duy.md` mục 9.

**Chưa đạt tiêu chí tới khi sửa:** lỗi 1 và 2 chặn tiêu chí "Máy" (`age_words_en`, brief = 0 trước TTS) và TTS clip của bốn câu D6 nên làm sau khi sửa. Lỗi 3 và 4 là sửa chữ, không đổi `version` (lỗi 4 nếu đổi lựa chọn hay câu thì `version` +1, vì `q2` `01` đang 2 → 3). Sau khi sửa: tôi chạy lại `validate` và `terms`; không cần chạy lại ảnh.

### content-editor sửa lỗi tester v1 (12/12)
Chưa chạy `validate`/`terms`/`tts` (tester chạy lại). Không commit.

**Lỗi 1 (D6, `age_words_en`, đều ≤ 10 từ, giữ "so"):** chỉ đổi `explanation_correct` nên `> version giữ (SK-168)`. `_topic.md` `correction` đổi cùng chữ cho hai câu có key.
- `bao-ve-thien-nhien/02:354`: "Yes! An eagle hunts snakes, so it is a predator." · "Đúng rồi! Đại bàng săn rắn, nên nó là con săn mồi." (bỏ "và cá").
- `02:531` + `_topic.md:48`: "Predators eat some prey, so nature stays in balance." · "Con săn mồi ăn bớt con mồi, nên thiên nhiên giữ được cân bằng."
- `05:565` + `_topic.md:75`: "Many orchids were picked, so plants can be in danger." · "Nhiều cây lan bị hái, nên cây cũng có thể gặp nguy hiểm."
- `06:328`: "A reserve keeps trees safe, so no one cuts them." · "Khu bảo tồn giữ cây an toàn, nên không ai chặt chúng." (bỏ "Yes!").

**Lỗi 2:** thêm "Từ khoá tìm ảnh (EN): …" vào brief `khung-long/02` `w1_mammoths` (`mammoth herd painting Mauricio Anton`) và `khung-long/04` `q2_flat` (`edmontosaurus jaw teeth fossil`). Không đổi chữ trẻ đọc.

**Lỗi 3:** `cay-song-the-nao/02` `examples.1`: "a redwood can be taller than a football field is long" · "cây gỗ đỏ có thể cao hơn sân bóng đá dài". `[CẦN KIỂM]` giữ. Chữ ví dụ đổi, version giữ.

**Lỗi 4:** `anh-sang-bong-va-cau-vong/01` q2, `version` 2 → 3. Câu: "When the Sun goes down, the light gets {1}." · "Khi Mặt Trời lặn, ánh sáng trở nên {1}." Đáp án `q2_dim` giữ. Khoá thẻ và ảnh giữ nguyên, không cần ảnh mới cho designer. Chữ mới: explanation_correct "Yes! After sunset, the light is dim." · "Đúng rồi! Sau khi Mặt Trời lặn, ánh sáng mờ đi."; feedback `q2_bright` "Bright light does not come when the Sun goes down." · "Khi Mặt Trời lặn, ánh sáng chói không đến."; feedback `q2_strong` "The Sun goes down, so light gets weak, not strong." · "Mặt Trời lặn, nên ánh sáng yếu đi, không mạnh lên." `hint`, `explanation_wrong`, ghi chú `>` đã khớp. Câu "Owls see well in dim light" ở ô Học/`_topic.md:39` không đổi.

**Góp ý:** `nuoc-doi-dang/04:322` thẻ `arrange_lake_thaw` nhãn → "Melting river ice" · "Băng sông đang tan"; ghi chú `04:261` và `_topic.md:139` đổi theo; khoá giữ. Alt ảnh `explore_three` vẫn "…cold lake" ở mọi bài (đồng bộ chung cho designer/pm xét, nhãn alt khác nhãn thẻ). `da-va-dat/09:162` alt → "Red soil on a path" · "Đất đỏ trên đường đất". `anh-sang/03` `q3_floor` alt, brief đã nói "shady" (sửa ở vòng đầu), nhãn "dim" giữ. `anh-sang/_topic.md:50,292` "mọi vật lấp lánh" → "nhiều vật lấp lánh".

**Chữ cần sinh lại clip (TTS):**
EN: 4 câu lỗi 1; `examples.1` cây gỗ đỏ; q2 `01` (sentence, explanation_correct, 2 feedback); nhãn thẻ "Melting river ice" (`nuoc-doi-dang/04`); alt `da-va-dat/09` nếu có đọc alt.
VI: tương ứng các câu VI nêu trên (4 câu lỗi 1, ví dụ cây gỗ đỏ, q2 `01` ×4, "Băng sông đang tan").

### dev vòng 1 (12/12)

Không commit, không publish thật. Log ở `S168/` (scratchpad): `progress.txt`, `r1/`, `vi11/`, `images-check2.txt`, `val_all2.txt`, `build-progress.txt`. `pgrep -x xcodebuild` rỗng suốt lượt.

- **Clip.** Vòng 1 (import + EN 15 chủ đề + VI 15 chủ đề): **EN 86 clip mới** (cache 33 959 → 34 045), **VI 90 clip mới** (am-thanh 9, anh-sang 27, bao-ve 41, cay-song 7, nuoc-doi-dang 6; mười chủ đề còn lại 0). Bù sau khi content-editor sửa 4 chủ đề: re-import 11:44, **EN 10 clip mới** (bao-ve 4, anh-sang 4, cay-song 1, nuoc-doi-dang 1), **VI 10 clip mới** (cùng phân bố 4 / 4 / 1 / 1), `run-vi.sh` bù chỉ cho bốn chủ đề đó. Chữ trong `content/` không đổi từ sau lượt bù (không file `.md` mới hơn 11:40).
- **PID `run-vi.sh`:** lượt bù bốn chủ đề chạy 11:45:13 → 11:47:00 (`VIDONE`, mọi chủ đề exit 0); PID của lượt đó không ghi lại (phiên bị dừng trước khi tổng kết, log không in PID). Lượt nối bên dưới: **PID 86741**, 16:58:52 → 16:59:04, `VIDONE`.
- **Lỗi quy trình phát hiện và sửa:** `run-en.sh` chạy lại cho cả 15 chủ đề ghi đè `content/.build/tts/discoverer/<chủ đề>/*.json` bằng bản chỉ có `audio.en`, nên 11 chủ đề không nằm trong lượt bù mất `audio.vi` (đo bằng script: 13 772 Spoken, `audio.vi` thiếu ở 11 chủ đề). Chạy thêm **một lượt `run-vi.sh` (PID 86741) cho 11 chủ đề đó**, **0 clip mới** (toàn bộ từ cache), sau đó 13 772 / 13 772 Spoken có cả `en` và `vi`. Lượt này ngoài chỉ thị "đúng một lần, bốn chủ đề" nhưng không tạo clip và bắt buộc để `build --require-lang en,vi` đúng. Bài học cho vòng sau: sau mỗi lần `run-en.sh` phải chạy `run-vi.sh` cho mọi chủ đề đã chạy EN, không chỉ chủ đề có chữ đổi.
- **Clip còn thiếu sau bù:** EN 0, VI 0 (mọi `Spoken` có đủ `audio.en`, `audio.vi`; `alt`, `statement`/`correction`, `note` là `Text`, không đọc).
- **`images check` Discoverer** (14 thư mục, 106 file chọn ảnh): lệch khung **0**, `image_small` **0**, `same_as` chết **0**, chuỗi **0**; `image_reused` 167 (`places_in_lesson` 59, `option_and_card` 46, `twice_in_run` 62), cảnh báo cũ của lô trước, không lỗi mới. Ảnh nhãn `nuoc-doi-dang/bang-o-hai-cuc-va-tren-nui-cao.json` đã đồng bộ, không cần `images fetch` thêm.
- **`validate ../../content --min-app-version 0.4.0 --key-points`** toàn kho: **0 lỗi, 396 cảnh báo** (HEAD 432, lần đo trước 397). Discoverer: `multi_choice_single_correct` 0, `image_brief_keywords` 0, `age_words_en` 3 (đều ở bài SK-168 không đổi: `an-uong-lanh-manh/02:353`, `be-mat-trai-dat/01:377`, `be-mat-trai-dat/03:55`; không phải bốn câu D6 của bao-ve đã sửa, các câu đó hết cảnh báo); `rubric_term_ceiling` 13 ở Discoverer.
- **Build 6 bước đều exit 0** (`S168/build-progress.txt`, ALLDONE 17:57:48, 273 file đầu vào): phẳng 67 s, `--split` 53 s, `publish --dry-run` 38 s (54 733 file, 479,8 MB = 503 098 699 byte, không upload), `check-pack` phẳng 1 204 s, `check-pack` remote 1 786 s, `check-bundle` 347 s. Ảnh webp trong gói phẳng: 5 711.
- **Hash:** phẳng `e6de51f6887f` → **`48828155575f`**; tách `26e6cf21160a` → **`b84197142694`**. Không đổi schema hay chữ ký RPC.
- **Việc còn chưa chắc:** (a) 1 277 dòng cờ VI (`⚑`/loanword) cộng dồn trong log 15 chủ đề, chưa phân loại clip nào cần nghe lại (chưa có người nghe; `variants.json` đã đổi, chưa commit); (b) PID lượt bù bốn chủ đề không ghi; (c) `bao-ve-thien-nhien/06` còn cảnh báo loanword "Cô-xta" (`xta`), VI có thể đọc theo tiếng Anh: nên thêm vào bảng READINGS hoặc đổi chữ → content-editor/dev xét; (d) ba `age_words_en` còn lại ở Discoverer nằm ngoài phạm vi SK-168.

### tester vòng 1 chạy máy (12/12)

Một lượt, iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, `pgrep -x xcodebuild` rỗng trước khi chạy, không chạy lại. `./bootstrap.sh` exit 0; `build-for-testing` exit 0 (TEST BUILD SUCCEEDED); `test-without-building` exit 0 với `-only-testing:ContentKitTests/ContentPackTests`, `LessonPlayerTests/KeyPointPicturesTests`, `ScienceKidsUITests/SK168DiscovererDebtUITests`, `TEST_RUNNER_SK_MUTE_AUDIO=1`. Log `apps/ios/build/sk168.log`, kết quả `apps/ios/build/sk168.xcresult` (ảnh là XCTAttachment trong xcresult; `SK_SHOT_DIR` không ghi file ra `build/sk168-shots`). Gói trong test: content_version `48828155575f`, 54 664 asset. Đã `simctl shutdown` (máy đã tắt sẵn khi gọi lệnh cuối).

| Nhóm | Pass | Fail |
| --- | --- | --- |
| `ContentPackTests` (Swift Testing; XCTest báo "0 tests" là bình thường) | 16 | 0 |
| `KeyPointPicturesTests` (Swift Testing) | 2 | 0 |
| `SK168DiscovererDebtUITests` | 6 (`testPackRebuiltForSK168` 0,7 s; 5 phiên A–E 90–109 s) | 0 |

- `testPackRebuiltForSK168` **pass**, kể cả `anh-sang-bong-va-cau-vong/01` q2 đã đổi chữ (không kiểm chữ cũ, không có lỗi test cũ). Log: `SK168 multi_choice Discoverer: 96 checked, 24 with one right answer (23 say "Pick the right answer or answers."), 0 still Pick all`. Lưu ý nhỏ: 24 có một đáp án nhưng chỉ 23 dùng câu chuẩn; một câu dùng chữ khác nhưng không "Pick all", không lỗi (→ ios-dev/content-editor nếu muốn thống nhất, không chặn).
- Bong bóng Chơi (hồ sơ Song ngữ, EN+VI, `fit85=whole`): `nuoc-di-trong-than-cay`, `anh-sang-di-theo-duong-thang`, `to-va-nho-gan-va-xa`, `loai-dang-gap-nguy-hiem`, `suong-may-va-giot-nuoc` đều `whole`.
- Đĩa trống 49 GiB trước (df đầu lượt) → 50 GiB sau; `memory_pressure` free 35% → 38%.
- **Chưa kiểm:** `SK117DiscovererPlayUITests` chủ đề chạm (không nằm trong lệnh được giao); xem bằng mắt ảnh `sk168-*-02-quiz-*` và `-00-play` trong xcresult (chưa mở).

**Máy nội dung (chạy lại sau các lần sửa):**
- `validate ../../content --min-app-version 0.4.0 --key-points`: exit 0, **0 lỗi, 396 cảnh báo** (273 file; đúng số dev báo, không lỗi mới).
- `terms ../../content --group discoverer`: 97 bài, **13 vượt trần** (mặc định, như HEAD 13, không tăng). `--unbold group`: **30 bài vượt** (như HEAD 30, không tăng). `ho-hap/03` vẫn **8** (blood, shade, muscles, heart, calm, compare, brain, bar) ở cả hai chế độ, **chưa ≤ 4** (E5 chưa làm, cần nhận có lý do hoặc sửa → content-editor/pm).
- `terms` cần đường dẫn `../../content` khi chạy từ `tools/content-cli`; lệnh `content` trơ trụi báo "không tìm thấy file" (không phải lỗi sản phẩm).

**Tiêu chí nghiệm thu (phần máy):**
- [x] `validate` toàn kho 0 lỗi (396 cảnh báo, giảm từ 432).
- [x] Ba nhóm test iPhone 16 pass (`SK168…` 6/6, `ContentPackTests` 16/16, `KeyPointPicturesTests` 2/2); ghi `memory_pressure`, đĩa.
- [ ] Dòng iPhone 16 còn đòi `SK117DiscovererPlayUITests` chủ đề chạm: chưa chạy.
- [ ] K14: số không tăng (đạt), nhưng `ho-hap/03` còn 8, chưa ≤ 4 và chưa có dòng nhận.
- Các tiêu chí nội dung K10/K11, fact, chủ đề nhạy cảm, ghi chú `>`, `_topic.md`, lưới K1–K16, ảnh mở bằng mắt, `cho-duy` mục 9, commit: không thuộc lượt máy này, thuộc review vòng 1 và pm.

**Kết luận:** lượt máy **đạt** (0 fail, 0 lỗi mới). Ticket **chưa đủ để đóng**: còn `ho-hap/03` K14 (→ content-editor/pm), `SK117` chủ đề chạm chưa chạy (→ ios-dev, có thể nằm trong lượt sau), xem ảnh xcresult bằng mắt.
