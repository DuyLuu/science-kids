# SK-116 · Nhãn thẻ Chơi và bong bóng mascot bị cắt trên iPhone 16

Trạng thái: done `d4f8284` (05/12, lượt 9: quét `fit85` cả gói `cc7854f05ce4` 95 bảng / 755 tên / 0 cắt; `SK116ArrangeLabelsUITests` 7/7. pm: giữ 3 luật nhãn ở mức warning — 106 cảnh báo `arrange_label_long` còn lại máy đo không cắt; chỉ chuyển sang error nếu ngưỡng validate được chỉnh khớp `fit85`) · Ngày: 2026-12-04 · Phụ trách: designer (quy tắc chữ thẻ) → ios-dev → tester · Tester: tester
Nguồn: tester 04/12 (SK-105, SK-098), ảnh `sk098-l6-00-bank.png`, `sk105-l4-02-play.png`, `sk105-l7-02-play.png` (scratchpad `t-shots/`); `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/ArrangeBoardView.swift:467` (`nameLines = 3` + `minimumScaleFactor`).

## Mục tiêu
Bé đọc đủ nhãn mọi thẻ Chơi `arrange_board` và câu mascot trên iPhone 16 và iPad, không có "…".

## Phạm vi
- Thẻ trên băng 5–6 thẻ (Scientist nhãn tới ~45 ký tự: `trai-dat-chuyen-dong`, `cac-vi-sao-va-vu-tru`, `khi-hau-tren-trai-dat` bài 4); bong bóng mascot cắt dòng EN ("What ha…") ở màn Chơi.
- `stack` 5 thẻ chồng mép che ảnh (SK-105 bài 7).
- Hướng: designer chốt cách (băng cuộn ngang với thẻ rộng hơn, hoặc nhãn hiện dưới thẻ khi chọn, hoặc giới hạn ký tự trong `rules.json` để validate chặn); ios-dev làm; dev thêm luật validate nếu chọn giới hạn ký tự.

## Tiêu chí nghiệm thu
- [ ] UI test duyệt mọi thẻ `arrange_board` trong gói trên iPhone 16: không nhãn nào bị cắt (đo bằng ảnh hoặc so `Text` đo kích thước).
- [ ] Bong bóng mascot màn Chơi hiện đủ câu EN và VI.
- [ ] `stack` 5 thẻ: ảnh mỗi thẻ thấy ≥ 60%.

## Quyết định đã ghi
- (pm 04/12) Không chặn các chủ đề đang làm; content-editor rút nhãn mới khi tiện. Đo thật (SK-098 bài 6, hàng sáu ô, iPhone 16): nhãn 22 ký tự vẫn bị cắt, chỉ hiện 19; tạm dùng EN ≤ 18, VI ≤ 17 ký tự cho hàng sáu ô.
- (designer 04/12) Chốt hướng **C + A**: ngưỡng ký tự nhãn thẻ do validate chặn (EN ≤ 22, VI ≤ 21, từ EN dài nhất ≤ 10; một ngưỡng cho Discoverer và Scientist, mọi bố cục và số thẻ), và app nới hình học để mọi mặt thẻ có chữ rộng ≥ 66 pt chữ trên iPhone 16 (kho 5–6 thẻ thành băng cuộn ngang, `axis` 5–6 xếp so le hai hàng, `row` 4 gập 2 × 2, `stack` mặt thẻ ngang, `cycle` 5 ô to hơn). Bong bóng: hàng lời cao theo câu dài nhất của màn, không cắt; validate chặn EN > 78 / VI > 100 (Explorer 66 / 80). Lý do: thẻ 62 pt (băng 5 ô) chỉ chứa ~18 ký tự và cắt giữa từ ("Albatros s"); chỉ nới app thì bảng không đủ rộng cho nhãn 40–58 ký tự; chỉ rút nhãn thì ngưỡng 18 quá chặt cho Scientist và vẫn gãy từ ≥ 8 ký tự. Ngưỡng tạm EN ≤ 18 / VI ≤ 17 của pm thay bằng ngưỡng này khi ios-dev xong phần app. Spec ở mục "Spec designer (04/12)", canvas `Discoverer-Arrange-LongLabels.dc.html`.

- (pm 05/12) Nhận hướng C + A của designer (spec S1–S11). Thứ tự: ios-dev làm S1–S9 (iPhone; iPad giữ SK-112) + probe → dev thêm khoá `rules.json` + luật validate (warning) → tester đo bằng probe, xác nhận ngưỡng EN 22 / VI 21 → content-editor rút 149 thẻ / 41 bài theo S10 theo lô chủ đề (đi cùng lượt build của chủ đề đó) → khi danh sách về 0, pm chuyển luật sang error. Ngưỡng tạm 18/17 giữ cho nội dung mới tới khi probe xác nhận.

- (pm 05/12, sau tester vòng 1) Vòng 2 cho ios-dev: 4 lỗi tester (`showCard` hittability, `ArrangeFitTests:160`, `ArrangeLongLabelsTests:65`, probe in đè chữ) + cập nhật hai bảng ghim cũ (`WordFitLayoutTests` 198 kho, `KeyPointPicturesTests` `lam-sao-biet-trai-dat-tron`) để bộ thu hẹp xanh. **Rút nhãn:** vì app co chữ tới 0,85 nên thẻ ~38 ký tự vẫn in đủ; validate giữ warning 22/21 cho nội dung mới (in đủ không co), còn 149 thẻ cũ chỉ bắt buộc rút những thẻ mà lượt quét cả gói trên iPhone 16 (probe đo **sau** co chữ) báo cắt. ios-dev cho probe báo cả hai trạng thái `fits@1.0` và `fits@0.85`; tiêu chí nghiệm thu 1 dùng `fits@0.85`.

- (content-editor 05/12) Rút đủ **43 nhãn / 19 bài** của bảng `fit85=cut` (tester vòng 2) về EN ≤ 22, VI ≤ 21 ký tự, từ EN ≤ 10 (bỏ "sedimentary", "metamorphic" 11 ký tự và "underwater" khỏi nhãn); giữ khoá thẻ, `answer` của ô, thứ tự, `id:`, DOK. Thẻ không có trong bảng (vd `arrange_west`, `arrange_sink`, `arrange_owl`) chưa đụng. Chi tiết bỏ khỏi nhãn đã có sẵn trong `feedback` của thẻ hoặc đoạn Đọc, chỉ đổi thêm một `messages.start` (bài 8 bên dưới). **Bài đã đổi chữ Spoken (dev sinh clip EN + VI lại):**
  - `discoverer/am-thanh-quanh-ta/07-tieng-vong-trong-hang-va-trong-nui.md`: `arrange_out` "The howl spreads out" · "Tiếng tru lan ra".
  - `scientist/cac-vi-sao-va-vu-tru/03-chom-sao.md`: `arrange_dawn` "East, before dawn" · "Phía đông, rạng sáng"; `arrange_east` "East, in the evening" · "Phía đông, đầu tối".
  - `scientist/cac-vi-sao-va-vu-tru/06-nam-anh-sang.md`: `arrange_travel` "Light crosses space" · "Ánh sáng đi rất lâu".
  - `scientist/cac-vi-sao-va-vu-tru/07-hanh-tinh-quanh-sao-khac.md`: `arrange_back` "It swings round again" · "Vòng lại phía trước" (sửa cả ghi chú dòng 288).
  - `scientist/cac-vi-sao-va-vu-tru/08-vu-tru-bat-dau-the-nao.md`: `arrange_explode` "Old stars explode" · "Sao già nổ tung".
  - `scientist/khi-hau-tren-trai-dat/02-vi-sao-xich-dao-nong.md`: `arrange_cold` EN "Ground stays frozen" (VI giữ).
  - `scientist/khi-hau-tren-trai-dat/03-cac-doi-khi-hau.md`: `arrange_temperate` "Temperate: mild" · "Đới ôn hoà: dịu mát".
  - `scientist/khi-hau-tren-trai-dat/04-gio-mua.md`: `arrange_sea_wind` "Moist wind off the sea" · "Gió ẩm từ biển vào"; **đồng bộ** lựa chọn Quiz `q3_sea_wind` (dùng lại thẻ) cùng chữ EN + VI.
  - `scientist/khi-hau-tren-trai-dat/06-dong-hai-luu.md`: `arrange_warm` "Warms, flows to a pole" · "Ấm lên, chảy về cực"; `arrange_floor` "Creeps along the floor" · "Bò chậm dọc đáy biển"; `arrange_cool` "Cools near the pole" · "Lạnh dần gần cực"; `arrange_rise` "Far away, it rises" · "Nơi xa, nước trồi lên".
  - `scientist/khi-hau-tren-trai-dat/07-khi-hau-va-su-song.md`: `arrange_bushes` "Bushes: cool and misty" · "Bụi thấp: nhiều sương".
  - `scientist/trai-dat-chuyen-dong/04-vanh-dai-lua.md`: `arrange_deep` "Deep, flowing mantle" · "Lớp manti sâu".
  - `scientist/trai-dat-chuyen-dong/05-dut-gay-va-dong-dat.md`: `arrange_shake` "The ground shakes" · "Mặt đất rung"; `arrange_slip` "Rocks suddenly slip" · "Đá đột ngột trượt"; `arrange_waves` "Seismic waves spread" · "Sóng địa chấn lan ra".
  - `scientist/trai-dat-chuyen-dong/07-chu-trinh-da.md`: `arrange_magma` "Rock melts into magma" · "Đá chảy thành mác-ma"; `arrange_sedimentary` "Layers press into rock" · "Các lớp nén thành đá"; `arrange_deposit` "Rivers drop the bits" · "Sông thả mảnh vụn"; `arrange_metamorphic` "Buried rock changes" · "Vùi sâu, đá biến đổi"; `arrange_igneous` "Magma cools into rock" · "Mác-ma nguội thành đá"; `arrange_worn` "Lifted rock wears away" · "Đá lộ ra, bị bào mòn". Tên ba loại đá vẫn ở đoạn Đọc, từ vựng và `feedback`.
  - `scientist/vong-doi-va-sinh-san/02-vong-doi-cua-chim.md`: `arrange_penguin` "Penguin: walks, is fed" · "Cánh cụt: được mớm"; `arrange_hen_chick` EN "Chick: feeds itself" · VI "Gà con: tự mổ thức ăn"; `arrange_brush_turkey` "Brush-turkey: alone" · "Gà tây bụi: tự lập".
  - `scientist/vong-doi-va-sinh-san/03-vong-doi-ech-va-con-trung.md`: `arrange_nymph` "Nymph hunts in water" · "Thiếu trùng săn mồi"; `arrange_moult` "Nymph sheds its skin" · "Thiếu trùng lột xác".
  - `scientist/vong-doi-va-sinh-san/05-hat-hay-canh.md`: `arrange_fertilise` "Ovules become seeds" · "Noãn thành hạt"; `arrange_flower` EN "The plant flowers" (VI giữ); `arrange_spread` "The seeds spread" · "Hạt phát tán"; `arrange_sprout` "A seedling sprouts" · "Hạt nảy mầm".
  - `scientist/vong-doi-va-sinh-san/06-hat-ngu-cho-nay-mam.md`: `arrange_rest` "A dry seed rests" · "Hạt khô nằm ngủ".
  - `scientist/vong-doi-va-sinh-san/07-di-xa-de-sinh-san.md`: `arrange_hatch` "Young salmon hatch" · "Cá hồi con nở ra"; `arrange_sea` "They grow big at sea" · "Lớn lên ngoài biển"; `arrange_smell` "Smell leads them home" · "Lần theo mùi về sông"; `arrange_spawn` "They spawn upstream" · "Ngược dòng, đẻ trứng".
  - `scientist/vong-doi-va-sinh-san/08-loai-de-it.md`: `arrange_mouse` "Mouse: dozens a year" · "Chuột: hàng chục con"; `arrange_sparrow` "Sparrow: twelve eggs" · "Sẻ: mười hai trứng"; `arrange_deer` "Red deer: one a year" · "Hươu đỏ: năm một con"; `arrange_albatross` "Albatross: few eggs" · "Hải âu lớn: ít trứng"; `arrange_elephant` "Elephant: fewest young" · "Voi: ít con nhất"; **`messages.start`** EN "Look at the pictures. How many young does each animal have in a year?" · VI "Em nhìn hình nhé. Mỗi năm, mỗi con vật có bao nhiêu con non?". Lý do: nhãn hai số không thể vừa 22/21; số con mỗi năm một mình đã xếp đúng cả năm thẻ, tuổi bắt đầu sinh sản đã có sẵn trong `feedback` từng thẻ; ghi chú capstone trong bài đã cập nhật. → pm: bài capstone nay bé gộp "tuổi bắt đầu" qua phản hồi thay vì đọc trên nhãn; nếu muốn giữ hai số trên nhãn thì cần thêm chỗ hiển thị (ngoài phạm vi content).
  - Chưa chạy validate/build/tts (theo lệnh). Đếm ký tự bằng tay; dài nhất EN 22 (`arrange_warm`, `arrange_floor`, `arrange_worn`, `arrange_sedimentary`, `arrange_penguin`, `arrange_sea_wind`, `arrange_elephant`, `arrange_bushes`), VI 21 (`arrange_cold`, `arrange_hen_chick`, `arrange_rise`, `arrange_bushes`); nhờ dev chạy `validate` để xác nhận 0 `arrange_label_long` / `arrange_word_long` ở 19 bài này.
- (dev 05/12, pipeline lượt 9) Nhãn rút của content-editor đã qua import → TTS EN/VI → build. Clip mới cho 5 chủ đề có nhãn: `vong-doi-va-sinh-san` EN 19 / VI 18, `trai-dat-chuyen-dong` 10/10, `khi-hau-tren-trai-dat` 8/7, `cac-vi-sao-va-vu-tru` 5/5, `am-thanh-quanh-ta` 1/1. Cờ VI trong clip mới: 2 ("Hươu đỏ: năm một con" máy nghe "hưu đỏ"; "Tiếng tru lan ra" máy nghe "tiếng chù") → `content/.build/tts/vi-asr-flags-sk108-sk116.md`. Gói **`cc7854f05ce4`** (32 chủ đề / 225 bài, kèm SK-108), `check-pack.sh` **exit 0**. Version mới: `am-thanh-quanh-ta` `1dfc611a3d99`, `cac-vi-sao-va-vu-tru` `d1960110b455`, `trai-dat-chuyen-dong` `7c3ed9c65a42`, `khi-hau-tren-trai-dat` `12af13da78e0`, `vong-doi-va-sinh-san` `85bc9f9fbab4`. **Validate cả 32 chủ đề** (`--min-app-version 0.4.0`): `arrange_label_long` **106** (trước 149), `arrange_word_long` **1** (trước 3; `cay-song-the-nao/06` "butterflies"), `play_message_long` **5** (không đổi: `cac-vi-sao/04`, `khi-hau/07`, `trai-dat-chuyen-dong/07`, `vong-doi/05`, `vong-doi/08`). Đối chiếu bảng 43 thẻ `fit85=cut` (`scratchpad/l8-dd/sk116-cut.tsv`): **0/43 còn cảnh báo**. 106 cảnh báo còn lại là thẻ vượt ngưỡng validate nhưng máy đo không cắt (chủ yếu Scientist: `khi-hau` 23, `cac-vi-sao` 18, `he-mat-troi-va-trong-luc` 16, `vong-doi` 15, `trai-dat-chuyen-dong` 13; Discoverer `am-thanh` 10, `anh-sang` 6, `song-ho` 3, `bao-ve` 1, `cay-song` 1). Tester cần đo lại 43 thẻ trên iPhone 16 với gói này.

## Đo thêm (tester 04/12, lượt 2 — SK-106, gói `c0db1e5d1c43`, iPhone 16)

- **Bài 8 *Vì sao loài đẻ ít dễ bị đe doạ?* (axis, băng 5 thẻ): cả năm nhãn bị cắt.** "Mouse: dozens of babi…", "Sparrow: about twelve…", "Red deer: one cal…", "Albatros s: one egg ev…" (ngắt giữa từ "Albatross"), "Elephant : one calf every f…". Nhãn gốc 25–31 ký tự EN. Ảnh: scratchpad `t2-shots/sk106-l8-02-play.png`.
- **Bong bóng mascot màn Chơi cắt cả hai thứ tiếng** ở cùng màn: EN "…and how many yo…", VI "…mỗi năm có bao nh…" (câu hai dòng mỗi thứ tiếng, bị giới hạn số dòng). Trước đây mới ghi nhận cắt dòng EN.
- **Bài 6 (row, băng 5 thẻ): một nhãn bị cắt** — "A dry seed rests, using almost no fo…" (38 ký tự); bốn nhãn còn lại ≤ 30 ký tự hiện đủ ba dòng. Ảnh: `t2-shots/sk106-l6-02-play.png`.
- Đối chứng đã đạt: SK-098 bài 6 sau khi rút còn ≤ 18 ký tự EN — cả năm thẻ hiện đủ, không "…" (`t2-shots/sk098-l6-00-bank.png`). Ngưỡng tạm EN ≤ 18 / VI ≤ 17 dùng được cho băng 5–6 thẻ.

## Spec designer (04/12)

Canvas: `design/play-ui/project/Discoverer-Arrange-LongLabels.dc.html` (mới, board cạnh `Discoverer-Arrange-Stack`; tweak `state`: 1 axis 5 so le + kho băng cuộn, 2 đã đặt ba thẻ và nhấc một thẻ, 3 stack 5 mặt ngang khi hiện đáp án). Nhãn trên canvas là mẫu đã rút theo ngưỡng, chữ thật do content-editor chốt. Không đổi token (`packages/design-tokens` giữ nguyên); số đo dưới đây là hằng của `ArrangeBoardGeometry` / `ArrangeFit` / `ArrangeCardFace`.

### S1. Vì sao không chỉ một cách
Đo trên ảnh tester (iPhone 16, bảng rộng 348): thẻ kho 5 ô và ô `axis` 5 rộng 61,6 pt → chữ 51,6 pt → Be Vietnam Pro Bold 13 chứa ~7 ký tự một dòng, ba dòng ~18 ký tự, từ ≥ 8 ký tự gãy giữa từ ("Albatros s", "Elephant :"). Công thức đã khớp số đo (18 vừa, 22 cắt): **sức chứa ≈ 3 × (bề rộng chữ / 7) − 4**. Nhãn Scientist trung vị 25, p90 40, tối đa 58 ký tự EN: không bố cục nào trên 393 pt chứa nổi. Nên: app nới để mọi mặt thẻ có chữ rộng ≥ 66 pt (sức chứa ~24), validate chặn ở 22.

### S2. Ngưỡng (dev thêm vào `content/rules.json` + `content-cli validate`)
Áp cho `card.label` của khối `arrange_board` (Chơi và Quiz) ở **discoverer** và **scientist**; đếm ký tự Unicode sau NFC, tính cả dấu cách, dấu câu.

| Khoá đề xuất (`authoring`) | Discoverer | Scientist | Explorer |
| --- | --- | --- | --- |
| `arrange_label_max_chars` `{en, vi}` | 22 / 21 | 22 / 21 | không áp (thẻ Explorer không in tên) |
| `arrange_label_max_word_chars_en` | 10 | 10 | không áp |
| `play_message_max_chars` `{en, vi}` (mọi `messages.*`, `feedback` trong mục Chơi) | 78 / 100 | 78 / 100 | 66 / 80 |

Một ngưỡng cho mọi bố cục và số thẻ (3–6), để content-editor không phải tra bảng. Mức lỗi: **warning** từ hôm nay, đổi thành **error** khi danh sách S7 về 0 (pm chốt lúc đổi; đúng ý pm "không chặn chủ đề đang làm"). Thông báo nêu khoá thẻ, độ dài và ngưỡng, ví dụ `arrange_mouse: label.en 51 > 22`.

### S3. Mặt thẻ (`ArrangeCardFace`, Discoverer và Scientist)
- Tên: giữ `SortStepMetrics.cardName` (Be Vietnam Pro Bold 13 / 1,22), tối đa 3 dòng, ngắt theo từ. `minimumScaleFactor 0.85` giữ lại **chỉ làm dư cho Dynamic Type** (fixedBox phóng tới × 1,12 ở xLarge; 1,12 × 0,85 ≈ 0,95): ở cỡ chữ mặc định nhãn đạt ngưỡng phải in đủ ở 1,0, không co.
- Mặt dọc (kho; ô `row`, `axis`, `cycle`): padding 5, ảnh trên, tên dưới, khe 3; ảnh lấy phần cao còn lại sau khi đo tên (như hiện nay), ảnh không dưới 40 pt.
- Mặt ngang (ô `stack`): ảnh vuông bên trái, cạnh = min(cao ô − 10, 56); khe 6; tên bên phải canh trái, canh giữa dọc, tối đa 3 dòng. Ảnh luôn thấy 100 % (tiêu chí ≥ 60 %).

### S4. Hình học trên iPhone (compact; bảng rộng 348–350, iPhone 16)
Mọi thay đổi chỉ khi `!isRegular`; iPad giữ như SK-112.

| Bố cục · số ô | Hiện nay (mặt × chữ rộng) | Spec mới | Chữ rộng mới |
| --- | --- | --- | --- |
| kho 3 · 4 thẻ | 109 · 79,5 (một hàng) | giữ | 99 · 69,5 |
| kho 5 · 6 thẻ | 61,6 (5 một hàng) · 109 (3 × 2) | **băng cuộn ngang** một hàng, thẻ 96 × 104, khe 10 | 86 |
| `row` 3 | 80,5 | giữ | 70,5 |
| `row` 4 | 69,75 (một hàng) | **gập 2 × 2** theo luật rắn: hai cột, ô 132 × 112, cột cách 86, hàng cách 40 (48 có mũi tên tên), mũi tên thẳng xuống ở cột phải; cao 280 (+30 có tên) | 122 |
| `row` 5–6 (rắn) | 92 × 112 | giữ | 82 |
| `axis` 3 | 80,5 | giữ | 70,5 |
| `axis` 4 | 70 × 120, khe 10 | ô 80 × 112, khe 6 | 70 |
| `axis` 5 · 6 | 61,6 · 49,7 | **so le hai hàng** (S5) | 94 · 82 |
| `cycle` 4 · 6 | 100 × 122 (× 0,857 khi co) | giữ | 76 |
| `cycle` 5 | 88 × 108 | ô **100 × 112**, tâm giữ nguyên (đã kiểm không chồng, trong khung 350 × 420) | 76 (sau co × 0,857) |
| `stack` 4 · 5 | 120 × min(96, tầng − 9), mặt dọc | ô **150** × min(96, tầng − 9), cách mép phải 8, **mặt ngang** (S3); khi co chỉ co **chiều cao** (tầng 84 → ≥ 60), bảng giữ rộng 350, nền ảnh `fillWidth` cắt trên dưới | 78–80 |

Hẹp nhất còn 69,5 pt (kho 4 thẻ) → sức chứa ~25 → ngưỡng 22 có dư 3 ký tự cho ngắt dòng. Nền `stack`: ô phủ ≤ 45 % bề rộng bảng (trước 34 %), chữ tầng bên trái còn ≥ 170 pt.

### S5. `axis` 5–6 so le (canvas state 1, 2)
- Ô 104 × 108 (5 ô) / 92 × 108 (6 ô). Tâm ngang chia đều: x_i = trái + w/2 + i × bước, bước = (rộng − w)/(n − 1) (5 ô: 61,5; hai ô cùng hàng cách 19; 6 ô: 51,2, cách 10).
- Ô chỉ số chẵn (1, 3, 5 theo thứ tự đọc) ở hàng trên y = 8; ô lẻ ở hàng dưới y = 150. Nêm giấy giữa hai hàng: y 126, cao 14, chạy hết bề rộng, mỏng trái dày phải như cũ.
- Mỗi ô có **chân giấy** 6 × 12 cùng màu nêm (`giayLomDeep`) nối tâm mép ô với nêm, để mắt đọc vị trí trên trục theo chiều ngang. Hình khối tô, không nét.
- Hai chữ đầu trục dưới hàng dưới: y = 262, trái canh trái, phải canh phải. Có `ticks`: chữ vạch đặt ngay trên/ dưới chân giấy, cộng 26 vào cao.
- Cao bảng 300 (326 có ticks). VoiceOver và thứ tự chạm vẫn theo `slots[]`.

### S6. Kho băng cuộn (5–6 thẻ, canvas state 1, 2)
- `ScrollView(.horizontal)`, không thanh cuộn, `contentMargins` trái 0 phải 20, băng **chạy tới mép phải màn** (lấn `gridTrailingInset` và lề 20) để thấy ba thẻ và ló ~55 pt thẻ thứ tư: đó là dấu hiệu "còn nữa", không dùng gradient, không mũi tên.
- `.scrollClipDisabled()` để thẻ đang nhấc (−6, −3°, × 1,06) và bóng vàng hoè không bị cắt; chỗ thẻ đã đặt vẫn là lỗ lõm, băng không dồn.
- Không tự cuộn khi đặt hay trả thẻ; thẻ bị trả về (chấm sai) nằm đúng chỗ cũ, nếu chỗ đó ngoài màn thì cuộn tới bằng `scrollTo` **không animation khi giảm chuyển động**, có animation 0,25 s khi không.
- Kéo thả: `.draggable` bắt đầu bằng nhấn giữ nên không tranh với vuốt cuộn; chạm-nhấc-chạm ô vẫn là cách chính.
- VoiceOver: một nhóm "Kho thẻ", vuốt qua từng thẻ tự cuộn theo.
- `ArrangeFit`: kho băng là một hàng; ô kho 104 → 96 khi thiếu chỗ như cũ.

### S7. Bong bóng lời màn Chơi (`DiscovererPlayMessageRow`, `PlayBubbleRow`)
- **Không cắt chữ.** Discoverer/Scientist: EN tối đa 4 dòng, VI tối đa 4 dòng (một thứ tiếng: 5 dòng như cũ); Explorer: 3 + 3. `minimumScaleFactor 0.85` chỉ còn là dư cho Dynamic Type.
- Chiều cao hàng = **max(cao tối thiểu hiện nay, cao đo của câu dài nhất có thể hiện ở màn đó)**: đo một lần khi dựng màn trên mọi câu `messages.*` và mọi `feedback` của thẻ (cùng bề rộng bubble), rồi giữ cố định, để bảng không nhảy khi lời đổi giữa chừng (cách `SortStep.messageRowHeight` đang làm). Số đo iPhone 16: chữ bubble rộng ~204 pt; EN 16 Bold ~20 ký tự/dòng, VI 14 ~28 ký tự/dòng; 2 + 2 dòng = 92, 3 + 3 = 131, 4 + 3 = 151, 4 + 4 = 169.
- `ArrangeFit.of` (và `DiscovererSortLayout`) nhận chiều cao hàng lời đo được thay hằng 118/100; còn thiếu chỗ thì co bảng `cycle`/`stack` như cũ, hết bậc co thì trang cuộn dọc (`fits = false`), không bao giờ cắt chữ. Ví dụ axis 5 so le: 162 + 151 + 300 + 104 = 717 ≤ 719, vừa một màn.
- Linh vật giữ đáy trái, loa giữa dọc; không animation chiều cao (đo trước nên không cần).
- Dynamic Type lớn hơn xLarge: chữ bubble lớn theo, hàng cao theo, trang cuộn; mặt thẻ giữ fixedBox như cũ.

### S8. iPad (regular)
Giữ bố cục SK-112 (kho lưới 150 × 176 / 160 × 160, chữ rộng ≥ 140; bảng × tới 1,55, ô `axis` 5 rộng 108). Thêm một ràng buộc: `heightLimit` không được co bảng tới mức mặt thẻ có tên hẹp hơn 80 pt (chữ 70); thiếu chỗ thì vùng bảng cuộn. Bong bóng iPad theo S7 (không cắt, cao theo câu).

### S9. Đo cho tester (tiêu chí 1)
ios-dev thêm probe DEBUG như `BubbleLineProbe` cho tên thẻ: mỗi thẻ kho và ô có định danh `lesson.arrange.card.<key>.name` / `lesson.arrange.slot.<key>.name`, value `whole|cut;shown=…;needs=…` đo ở cỡ 1,0 không co; UI test duyệt mọi `arrange_board` trong gói trên iPhone 16 và đòi `whole`, cộng `lesson.play.message.first` (đã có) cho bubble cả hai dòng (thêm `.second`). `stack`: probe ảnh `lesson.arrange.slot.<key>.picture` trả cạnh ảnh; đạt khi ≥ 0,6 × cao ô − 10.

### S10. Nhãn cần rút (content-editor) — đếm 04/12 trên `content/`
Theo ngưỡng S2: **149 thẻ trong 41 bài** (Discoverer 22 thẻ / 9 bài, Scientist 127 thẻ / 32 bài; Explorer 0). Số sau tên thẻ là độ dài EN/VI. Gợi ý viết: tên + một ý ngắn ("Mouse: dozens a year"), chi tiết chuyển sang `feedback` của thẻ hoặc `messages.start`; ảnh gánh phần so sánh (số trứng, cỡ con).

- `discoverer/am-thanh-quanh-ta/02-am-thanh-di-toi-tai.md` (row 4, 4/4): throat 24/16, ear 26/25, spread 35/33, air 25/27
- `discoverer/am-thanh-quanh-ta/04-to-va-nho-gan-va-xa.md` (axis 4, 1/4): forest 23/15
- `discoverer/am-thanh-quanh-ta/06-doi-va-ca-heo-nhin-bang-am-thanh.md` (cycle 4, 2/4): click 14/24, hit 21/23
- `discoverer/am-thanh-quanh-ta/07-tieng-vong-trong-hang-va-trong-nui.md` (row 6, 4/6): throat 24/16, back 24/20, hear 23/19, out 32/26
- `discoverer/anh-sang-bong-va-cau-vong/03-anh-sang-di-theo-duong-thang.md` (stack 4, 1/4): shade 18/23
- `discoverer/anh-sang-bong-va-cau-vong/08-cau-vong-anh-sang-co-nhieu-mau.md` (row 6, 5/6): split 27/17, eyes 25/17, straight 25/17, bounce 23/16, enter 26/21
- `discoverer/bao-ve-thien-nhien/04-con-nguoi-thay-doi-noi-song.md` (axis 4, 1/4): field 17/24
- `discoverer/cay-song-the-nao/06-ong-buom-giup-hoa.md` (row 5, 1/5): bees 26/14
- `discoverer/song-ho-va-vong-tuan-hoan-nuoc/03-song-boi-dat.md` (row 5, 3/5): carry 23/21, slow 24/28, pile 26/21
- `scientist/cac-vi-sao-va-vu-tru/03-chom-sao.md` (cycle 5, 4/5): west 28/29, hidden 25/29, dawn 30/31, east 33/23
- `scientist/cac-vi-sao-va-vu-tru/05-thien-ha-va-vu-tru.md` (axis 5, 3/5): small 21/23, cluster 22/25, universe 23/24
- `scientist/cac-vi-sao-va-vu-tru/06-nam-anh-sang.md` (row 5, 5/5): shine 22/24, change 27/31, see 26/34, travel 37/38, arrive 31/22
- `scientist/cac-vi-sao-va-vu-tru/07-hanh-tinh-quanh-sao-khac.md` (cycle 5, 5/5): front 23/28, behind 25/26, off 32/29, back 32/26, edge 34/32
- `scientist/cac-vi-sao-va-vu-tru/08-vu-tru-bat-dau-the-nao.md` (row 6, 6/6): hot 27/27, galaxies 26/30, cool 20/24, sun_earth 31/46, first_stars 31/40, explode 38/29
- `scientist/he-mat-troi-va-trong-luc/01-lam-sao-biet-trai-dat-tron.md` (row 5, 1/5): sails 18/27
- `scientist/he-mat-troi-va-trong-luc/03-trong-luc-giu-cac-hanh-tinh.md` (stack 5, 1/5): centre 23/15
- `scientist/he-mat-troi-va-trong-luc/04-vi-sao-co-mua.md` (row 6, 3/6): lean 25/28, packed 29/24, warm 23/20
- `scientist/he-mat-troi-va-trong-luc/05-mat-trang-va-thuy-trieu.md` (stack 4, 4/4): low_half 21/32, high_full 22/24, low_full 21/26, high_half 22/30
- `scientist/he-mat-troi-va-trong-luc/07-mat-troi-o-giua.md` (cycle 5, 3/5): watch 22/32, test 29/33, model 26/26
- `scientist/he-mat-troi-va-trong-luc/08-sao-hoa-co-su-song-khong.md` (row 6, 4/6): orbit 28/35, life 22/29, warm 25/30, distance 30/33
- `scientist/khi-hau-tren-trai-dat/01-thoi-tiet-va-khi-hau.md` (axis 5, 2/5): shower 24/25, climate 25/20
- `scientist/khi-hau-tren-trai-dat/02-vi-sao-xich-dao-nong.md` (row 5, 5/5): slant 31/23, air 29/31, spread 27/31, reflect 29/35, cold 30/21
- `scientist/khi-hau-tren-trai-dat/03-cac-doi-khi-hau.md` (stack 5, 4/5): polar 19/27, cold 25/35, temperate 37/27, tropical 21/32
- `scientist/khi-hau-tren-trai-dat/04-gio-mua.md` (cycle 5, 5/5): hot_land 28/30, sea_wind 32/23, rain 28/16, cool_land 28/31, dry_wind 25/20
- `scientist/khi-hau-tren-trai-dat/05-sa-mac-hinh-thanh.md` (row 5, 5/5): rain 40/34, desert 37/31, wind 30/23, sink 31/35, rise 37/32
- `scientist/khi-hau-tren-trai-dat/06-dong-hai-luu.md` (cycle 5, 5/5): sink 36/40, warm 42/44, floor 36/34, cool 42/36, rise 40/35
- `scientist/khi-hau-tren-trai-dat/07-khi-hau-va-su-song.md` (stack 5, 5/5): cloud 38/31, ice 33/32, grass 38/29, rock 42/29, bushes 43/42
- `scientist/trai-dat-chuyen-dong/01-cac-lop-cua-trai-dat.md` (axis 5, 1/5): stiff 23/28
- `scientist/trai-dat-chuyen-dong/02-cac-mang-troi-cham.md` (row 5, 3/5): crack 29/25, valley 24/28, ocean 25/26
- `scientist/trai-dat-chuyen-dong/03-nui-moc-len-the-nao.md` (axis 5, 1/5): hills 23/21
- `scientist/trai-dat-chuyen-dong/04-vanh-dai-lua.md` (stack 5, 3/5): melting 28/26, slab 23/24, deep 27/23
- `scientist/trai-dat-chuyen-dong/05-dut-gay-va-dong-dat.md` (row 5, 5/5): push 35/40, shake 42/36, slip 39/31, waves 38/33, bend 33/31
- `scientist/trai-dat-chuyen-dong/06-khoang-vat-va-tinh-the.md` (stack 5, 4/5): mountain 18/25, pattern 32/36, grains 28/30, crystal 27/31
- `scientist/trai-dat-chuyen-dong/07-chu-trinh-da.md` (cycle 6, 6/6): magma 32/35, sedimentary 38/33, deposit 30/32, metamorphic 45/37, igneous 29/28, worn 39/45
- `scientist/vong-doi-va-sinh-san/01-vong-doi-dong-vat-co-vu.md` (row 5, 3/5): inside 23/21, milk 23/16, adult 19/26
- `scientist/vong-doi-va-sinh-san/02-vong-doi-cua-chim.md` (axis 5, 5/5): sparrow 30/32, owl 36/29, penguin 41/46, hen_chick 41/28, brush_turkey 45/38
- `scientist/vong-doi-va-sinh-san/03-vong-doi-ech-va-con-trung.md` (cycle 5, 4/5): nymph 22/29, moult 30/30, emerge 26/38, lay 25/32
- `scientist/vong-doi-va-sinh-san/05-hat-hay-canh.md` (cycle 6, 6/6): seed 23/21, flower 29/17, spread 37/24, sprout 36/25, pollinate 24/25, fertilise 46/47
- `scientist/vong-doi-va-sinh-san/06-hat-ngu-cho-nay-mam.md` (row 5, 5/5): split 25/13, shoot 39/28, rest 38/43, root 32/22, soak 34/28
- `scientist/vong-doi-va-sinh-san/07-di-xa-de-sinh-san.md` (cycle 6, 6/6): eggs 35/34, sea 39/43, spawn 42/42, hatch 41/34, smell 47/45, down 30/27
- `scientist/vong-doi-va-sinh-san/08-loai-de-it.md` (axis 5, 5/5): deer 47/43, mouse 51/52, elephant 58/45, sparrow 47/51, albatross 54/50

Lời Chơi vượt S2 (7 câu, đều Discoverer/Scientist): `discoverer/be-mat-trai-dat/03-ben-trong-trai-dat.md:229` start.en 79 · `discoverer/khung-long/05-vi-sao-khung-long-bien-mat.md:284` start.en 87 · `scientist/cac-vi-sao-va-vu-tru/04-dai-ngan-ha.md:228` done.en 80 · `scientist/khi-hau-tren-trai-dat/07-khi-hau-va-su-song.md:273` feedback.en 80 · `scientist/trai-dat-chuyen-dong/07-chu-trinh-da.md:301` feedback.en 82 · `scientist/vong-doi-va-sinh-san/05-hat-hay-canh.md:195` done.en 82 · `scientist/vong-doi-va-sinh-san/08-loai-de-it.md:253` done.en 97.

### S11. Việc theo vai
- **ios-dev**: S3–S8 trong `ArrangeBoardGeometry`, `ArrangeFit`, `ArrangeBoardView` (`ArrangeCardFace`, `bankView`), `PlayParts` (`DiscovererPlayMessageRow`, `PlayBubbleRow`), `ArrangeStep`, `SortStep` (chiều cao hàng lời); cập nhật unit test hình học (mọi bố cục × 3–6 ô: chữ rộng ≥ 66 trên 348, không ô chồng nhau, `axis` so le, `row` 4 gập 2 × 2); probe S9. Có thể làm trước khi content rút: nhãn dài vẫn cắt cho tới khi rút, nhưng ít hơn.
- **dev**: khoá S2 trong `rules.json` (ba nhóm tuổi), luật validate (warning → error theo pm), test cho `content-cli validate`.
- **content-editor**: rút 149 nhãn và 7 câu theo S10, rồi build lại gói các chủ đề bị đụng.
- **tester**: tiêu chí 1–3 bằng probe S9 sau khi cả ba phần xong.

## dev (05/12)

Khoá S2 và luật validate xong, mức **warning** (build không dừng). Chưa rút nhãn, không build, không tts.

- File đổi: `content/rules.json` (Discoverer, Scientist: `arrange_label_max_chars {en 22, vi 21}`, `arrange_label_max_word_chars_en 10`, `play_message_max_chars {en 78, vi 100}`; Explorer chỉ `play_message_max_chars {en 66, vi 80}`), `tools/content-cli/schema/rules.schema.json` (ba khoá, tuỳ chọn), `tools/content-cli/src/build/rules.ts` (kiểu `Authoring`), `tools/content-cli/src/validate/age-rules.ts` (`checkArrangeLabels`, `checkPlayMessages`, `labelWords`), `tools/content-cli/test/age-rules.test.ts` (+5 test SK-116, ghim mức ba mã), `tools/content-cli/test/rules.test.ts` (ghim khoá mới). App không đọc `authoring` nên không ảnh hưởng bản app đang chạy; gói mới chỉ khác `manifest.rules` ở lần build kế.
- Mã cảnh báo (thông báo nêu khoá thẻ, độ dài, ngưỡng):
  - `arrange_label_long` — pointer `…/cards/<j>/label`, một dòng mỗi thẻ gộp EN và VI, ví dụ `arrange_mouse: label.en 51 > 22, label.vi 52 > 21 ký tự …`. Áp mọi `arrange_board` ở Chơi và Khởi động/Quiz, kể cả thẻ ô mốc.
  - `arrange_word_long` — pointer `…/label/en`, ví dụ `arrange_sedimentary: từ EN "sedimentary" 11 > 10 ký tự`.
  - `play_message_long` — pointer `/play/messages/<tên>/<lang>` hoặc `/play/cards|items/<j>/feedback/<lang>`, một dòng mỗi câu mỗi thứ tiếng.
- Quyết định đã ghi (dev): (1) đếm bằng `charsOf` như `read_paragraph_chars` (code point sau NFC, kể cả dấu cách, dấu câu); (2) từ EN tách theo dấu cách và **sau gạch nối** (SwiftUI ngắt dòng sau "-"), dấu câu dính từ tính vào từ vì nó chiếm chỗ trên dòng ("Albatross:" = 10, đạt); (3) mã lời đặt là `play_message_long` thay `play_prompt_long` vì luật áp cho `messages.*` và `feedback`, không áp `prompt`; (4) thiếu khoá thì không kiểm, nên Explorer không bị luật nhãn thẻ; (5) `play_message_long` áp cả `sort_into_groups` (feedback của items) vì cùng bong bóng.
- Test: content-cli **630/630 đạt**, `tsc` sạch. content-schema 224/225: 1 fail có sẵn, không do thay đổi này (`SK-100 … số bài từng chủ đề` trong `content/syllabus.json`, do chủ đề Scientist "Đa dạng sự sống" SK-107 đang soạn dở).
- `validate ../../content --min-app-version 0.4.0` (exit 1 vì 16 lỗi `md_*` của `scientist/da-dang-su-song` đang soạn, chủ đề này dừng ở bước markdown nên chưa được đếm): **157 cảnh báo mới** = 149 `arrange_label_long` + 3 `arrange_word_long` + 5 `play_message_long`.

| Chủ đề | label_long (thẻ) | word_long | message_long |
| --- | --- | --- | --- |
| discoverer/am-thanh-quanh-ta | 11 (4 bài) | | |
| discoverer/anh-sang-bong-va-cau-vong | 6 (2 bài) | | |
| discoverer/bao-ve-thien-nhien | 1 | | |
| discoverer/cay-song-the-nao | 1 | 1 (bees: "butterflies") | |
| discoverer/song-ho-va-vong-tuan-hoan-nuoc | 3 | | |
| scientist/cac-vi-sao-va-vu-tru | 23 (5 bài) | | 1 |
| scientist/he-mat-troi-va-trong-luc | 16 (6 bài) | | |
| scientist/khi-hau-tren-trai-dat | 31 (7 bài) | | 1 |
| scientist/trai-dat-chuyen-dong | 23 (7 bài) | 2 (sedimentary, metamorphic) | 1 |
| scientist/vong-doi-va-sinh-san | 34 (7 bài) | | 2 |
| Explorer | 0 | 0 | 0 |

- Đối chiếu S10: **khớp 149 thẻ / 41 bài** (Discoverer 22 / 9, Scientist 127 / 32); 3 thẻ `arrange_word_long` đều đã nằm trong 149 nên không thêm thẻ. Lời: **5 / 7** — thiếu `discoverer/be-mat-trai-dat/03…:229` và `discoverer/khung-long/05…:284` vì ## Chơi của hai bài này còn là khay `build_tray` (có `capacity`, `success_when`), từ SK-078 khay bị bỏ khỏi JSON và gói, app không hiện bong bóng đó; content-editor có thể bỏ qua hai câu này trừ khi đổi khay sang `arrange_board`/`sort_into_groups`. Lưu ý chủ đề mới `scientist/da-dang-su-song` chưa được đếm (dừng ở bước markdown); khi điền id xong cần chạy validate lại.
- Còn lại: pm đổi ba mã sang `error` (sửa `ISSUE_LEVELS` + test ghim mức) khi danh sách về 0; tester kiểm bằng `validate` sau mỗi lô content-editor rút.

## ios-dev (05/12)

Đã làm S1–S9 trên iPhone (iPad giữ SK-112, thêm S8). Chỉ `xcodegen generate` + `xcodebuild build-for-testing` (iPhone 16 `3E0435D8…`, derivedData scratchpad `l8-dd`): **TEST BUILD SUCCEEDED**. Chưa chạy test, chưa boot simulator, chưa chụp màn.

**File đã đổi** (`apps/ios/`)
- `Packages/SKKit/Sources/LessonPlayer/ArrangeBoardGeometry.swift`: S4/S5 cho Discoverer trên iPhone (`wide`): `row` 4 gập 2 × 2 (ô 132 × 112, cột cách 86, `columns = 2`), `axis` 4 ô 80 × 112 khe 6, `axis` 5–6 so le (`staggered`, `feet`, `axisFoot`, cao 300/326), `cycle` 5 ô 100 × 112, `stack` ô 150 mặt ngang + `heightScale` (co chiều cao, giữ bề rộng, ô ≥ 56); S8 `leastNamedSlotWidth = 80` chặn `heightLimit`.
- `Packages/SKKit/Sources/LessonPlayer/ArrangeFit.swift`: kho Discoverer 5–6 thẻ là băng một hàng (`stripFrom`, `stripCardWidth = 96`, ô 104 → 96); `messageNeed` (hàng lời = max(118/100 hoặc 112, đo)).
- `Packages/SKKit/Sources/LessonPlayer/Views/ArrangeBoardView.swift`: băng cuộn ngang (S6: lấn tới mép màn, `contentMargins` phải 20, `scrollClipDisabled`, cuộn tới thẻ bị chấm trả nếu ngoài màn, không animation khi giảm chuyển động, id `lesson.arrange.bank`); chân giấy trục so le; `ArrangeCardFace` mặt ngang + ảnh dọc ≥ 40; probe S9 (`ArrangeFaceProbes`, `ArrangeNameProbe`, `ProbeMarker`).
- `Packages/SKKit/Sources/LessonPlayer/Views/PlayParts.swift`: `DiscovererPlayMessageRow` / `PlayBubbleRow` nhận `firstLines`/`secondLines` (mặc định 2 + 2 cho màn rổ), `MeasuredRow` đo chiều cao, probe `.second`; `PlayBubbleRow` thêm `minHeight`, `probes`.
- `Packages/SKKit/Sources/LessonPlayer/Views/ArrangeStep.swift`: đo một lần mọi câu có thể hiện (`messages.start/done`, câu chấm lại, câu hiện đáp án; Explorer thêm `feedback` thẻ), Discoverer 4 + 4, Explorer 3 + 3; iPad: vùng bảng cuộn khi không co được nữa.
- `Packages/SKKit/Sources/LessonPlayer/LessonSession.swift`: cờ DEBUG `-SKOpenAtPlay YES` mở thẳng Chơi (cho UI test quét cả gói).
- Test: `Packages/SKKit/Tests/LessonPlayerTests/ArrangeLongLabelsTests.swift` (mới: mọi bố cục × 3–6 ô chữ rộng ≥ 66 trên 348, không ô chồng, so le, 2 × 2, stack ngang ảnh đủ, hàng lời theo câu, iPad ≥ 80), `ArrangeFitTests.swift` (helper theo stack co chiều cao); `ScienceKidsUITests/SK116ArrangeLabelsUITests.swift` (mới), `SK047FlowUITests.swift` (`Pack.arrangeLessons()`), `SK102ScientistTopic1UITests.swift` (`PackPlay.showCard` vuốt băng tới thẻ, `put` dùng nó), `SK101ScientistUITests.swift`, `SK098NatureUITests.swift`, `SK080ArrangeUITests.swift` (gọi `showCard` trước khi chạm thẻ).

**Quyết định đã ghi (ios-dev)**
- Số dòng bong bóng 4 + 4 / 3 + 3 chỉ áp cho Chơi `arrange_board`; màn rổ (`SortStep`, `OneBasketSortStep`) giữ 2 + 2 vì hàng lời ở đó cố định theo `DiscovererSortLayout` (đổi số dòng mà không đổi chiều cao sẽ làm VI bị đẩy mất). Lý do: giữ phạm vi ticket.
- Discoverer: `feedback` thẻ không tính vào chiều cao hàng lời vì ở `check_all` bong bóng không bao giờ in feedback (chỉ loa đọc); Explorer có tính.
- Thêm preset `cycle` 6 Discoverer trên iPhone (lục giác, ô 100 × 112): hình elip cũ đặt ô 1 và 2 cách 95 pt với ô rộng 100 → chồng nhau (lỗi cũ, lộ ra khi viết test "không ô chồng"). iPad giữ elip (SK-112). → designer xác nhận.
- `axis` so le có `ticks`: chữ vạch đặt dưới hàng dưới (y ≈ 274), hai chữ đầu trục dời xuống 26; `axisFoot` = 266 thay 262 để thẻ chữ hai thứ tiếng (~36 cao) không đè hàng dưới. → designer xem.
- `row` 4 gập 2 × 2 có mũi tên tên: tên mũi tên ngang đặt ngay trên mũi tên giữa hai cột (tránh đè tên mũi tên rẽ ở khe giữa hai hàng).
- Stack co chiều cao: ô không thấp hơn 56 (vùng chạm) khi tầng còn ≥ 56; tầng 60 → ô 56.
- Probe tên thẻ thêm `word=fits|breaks` (từ dài nhất có vừa một dòng không), để bắt lỗi gãy giữa từ kiểu "Albatros s"; `whole|cut` chỉ tính bị cắt.
- iPad S8: hạ sàn co (`heightLimit`) tại ô rộng 80; bảng cao hơn vùng thì vùng bảng cuộn dọc (`ScrollView`, `scrollBounceBehavior(.basedOnSize)`, bảng vừa thì vẫn canh giữa như cũ).

**Lệnh test cho tester** (một máy iPhone 16, một lượt; UI test tự tắt tiếng qua `SKApp.make()`; sau boot bấm VOLUME_DOWN 20 lần nếu có tool simulator)
```sh
DD=/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/l8-dd
SIM=3E0435D8-0B03-460B-B11D-6C953E81D0EA
xcrun simctl boot $SIM
# 1) unit LessonPlayer (mới + cũ)
SK_MUTE_AUDIO=1 xcodebuild test-without-building -xctestrun $DD/Build/Products/ScienceKids_iphonesimulator18.4-arm64.xctestrun \
  -destination "platform=iOS Simulator,id=$SIM" \
  -only-testing:LessonPlayerTests   # cả target: ArrangeLongLabelsTests (mới), ArrangeFitTests, ArrangePackTests, ArrangeSessionTests…
# 2) UI: bảng tiêu biểu + test cũ có đụng (ảnh vào thư mục SK_SHOT_DIR)
TEST_RUNNER_SK_SHOT_DIR=$DD/../t116-shots TEST_RUNNER_SK_MUTE_AUDIO=1 xcodebuild test-without-building -xctestrun $DD/Build/Products/ScienceKids_iphonesimulator18.4-arm64.xctestrun \
  -destination "platform=iOS Simulator,id=$SIM" \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testSK106Lesson6RowStrip \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testSK106Lesson8AxisStaggered \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testSK105Lesson7StackLandscape \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testSK098Lesson6ShortNamesWhole \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testExplorerBubble \
  -only-testing:ScienceKidsUITests/SK080ArrangeUITests \
  -only-testing:ScienceKidsUITests/SK098NatureUITests/testLesson6ArrangeRowToReward
# 3) quét cả gói (tiêu chí 1–2; ~71 bảng, ước 30–40 phút): in "SK116 <bài>: <id> cut;…" cho từng nhãn bị cắt
TEST_RUNNER_SK_MUTE_AUDIO=1 xcodebuild test-without-building -xctestrun $DD/Build/Products/ScienceKids_iphonesimulator18.4-arm64.xctestrun \
  -destination "platform=iOS Simulator,id=$SIM" \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryExplorerBoard \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryDiscovererBoard \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryScientistBoard
xcrun simctl shutdown $SIM
```

**Việc tester cần kiểm**
- Sweep Discoverer/Scientist **sẽ fail** cho tới khi content-editor rút nhãn S10: danh sách `cut` in ra là thước đo để xác nhận ngưỡng EN 22 / VI 21 (so `width`, `needs`, `word`). `testSK098Lesson6ShortNamesWhole` và `testExplorerBubble` phải pass ngay.
- Bốn test tiêu biểu kiểm hình học trên máy thật (băng 96, so le, stack 150, ảnh `ok`); bubble `.first`/`.second` của SK-106 bài 8 (done.en 97 ký tự) có thể `cut` tới khi rút câu.
- Nhìn ảnh: băng ló thẻ thứ tư ở mép phải, thẻ nhấc không bị cắt, chân giấy so le, mặt stack ngang; so canvas `Discoverer-Arrange-LongLabels.dc.html` state 1–3.
- Chưa kiểm: iPad (S8 vùng bảng cuộn), iPhone 16e/Pro Max (chỉ có unit test bề rộng 348–361), Dynamic Type lớn.
- Pack đang nhúng khi build là gói trong `content/.build/pack` lúc 05/12; nếu dev/designer build lại gói thì build lại app trước khi test.

## Tester (05/12)

Kết luận: **pha 1 chưa đạt, không commit.** Swap trống 1,34 GB trước khi chạy (`vm.swapusage: free = 1375.06M`), không có xcodebuild/content-cli nào chạy song song. Một máy iPhone 16 `3E0435D8…`, mỗi bộ chạy **một lần**, không chạy lại; đã `xcrun simctl shutdown` sau khi xong. Phiên này không có tool điều khiển simulator nên không bấm VOLUME_DOWN; UI test tự tắt tiếng qua `SKApp.make()` + `TEST_RUNNER_SK_MUTE_AUDIO=1`.

### Bộ đã chạy

| Bộ | Kết quả | Ghi chú |
| --- | --- | --- |
| content-cli `npm test` | **630/630 đạt** | khớp số dev báo; 5 test SK-116 mới đều xanh |
| `LessonPlayerTests` (xctestrun `l8-dd`) | **323 đạt / 4 đỏ** | 2 đỏ do SK-116, 2 đỏ có sẵn (gói) |
| UI thu hẹp (SK116 5 test, SK080 4, SK098 bài 6, SK101 3) | **9 đạt / 4 đỏ** | cả 4 đỏ cùng một nguyên nhân: helper `PackPlay.showCard` |
| Quét cả gói (`testEveryDiscovererBoard`, `…Scientist…`, `…Explorer…`) | **không chạy** | xem lỗi 1: sweep đi qua đúng `PackPlay.put` → `showCard` đang lỗi, chạy 30–40 phút cũng chỉ ra lỗi đó, không ra số thẻ cắt dùng được |

Log: `/private/tmp/claude-501/…/scratchpad/t116-ui.log`, xcresult `t116-unit.xcresult`, `t116-ui.xcresult`; ảnh `…/scratchpad/t116-shots/` (48 ảnh, 9 ảnh `sk116-*`).

### Lỗi chặn

**1. `PackPlay.showCard` ném lỗi khi thẻ nằm ngoài màn → 4 UI test đỏ** (`apps/ios/ScienceKidsUITests/SK102ScientistTopic1UITests.swift:196–198`, log ghi dòng 197)
- Tái hiện: chạy bất cứ test nào đặt thẻ trên bảng có băng cuộn 5–6 thẻ (SK-098 bài 6, SK-101 `testSampleLessonFromTheMap`, SK-116 `testSK106Lesson6RowStrip`, `testSK105Lesson7StackLandscape`).
- Mong đợi: `card.isHittable` trả `false` cho thẻ ngoài màn, vòng lặp vuốt băng tới thẻ rồi chạm.
- Thực tế: `error: Failed to determine hittability of "lesson.arrange.card.arrange_hunters" Button: Activation point invalid and no suggested hit points based on element frame` → test dừng. Cùng lỗi với `arrange_high` (SK-101), `arrange_ice` (SK-105 bài 7), `arrange_rest` (SK-106 bài 6).
- Nguyên nhân (đề nghị ios-dev kiểm): `scrollClipDisabled()` + băng lấn ra ngoài màn làm thẻ chưa cuộn tới có frame rỗng/ngoài cửa sổ; `isHittable` (và `frame`) trên phần tử như vậy ném lỗi chứ không trả `false`. Cách thường dùng: `strip.scrollLeft/Right` theo số thẻ, hoặc `XCUIElement.firstMatch.frame` bọc trong kiểm `exists && frame.width > 0`, hoặc dùng `app.scrollViews.element(matching:).swipeLeft()` một số lần cố định rồi mới hỏi `isHittable`.
- Hệ quả: tiêu chí 1 (quét cả gói) và tiêu chí 3 (ảnh `stack` ≥ 60 %) **chưa kiểm được** — `testSK105Lesson7StackLandscape` chết trước khi đọc probe `….picture`; ảnh `sk116-sk105-l7-01-placed.png` không có.

**2. `ArrangeFitTests/cycleOfFiveUsesTheDesignersCentres()` đỏ** (`apps/ios/Packages/SKKit/Tests/LessonPlayerTests/ArrangeFitTests.swift:160`)
- `#expect(discoverer.slots.allSatisfy { $0.width == 88 && $0.height == 108 })` còn ghim số cũ, trong khi S4 đổi `cycle` 5 Discoverer trên iPhone thành **100 × 112** (code đúng spec, test chưa cập nhật). ios-dev sửa test (không sửa code).

**3. `ArrangeLongLabelsTests/rowOfFourFoldsTwoByTwo()` đỏ** (`apps/ios/Packages/SKKit/Tests/LessonPlayerTests/ArrangeLongLabelsTests.swift:65`)
- `#expect(Self.discoverer("row", 4, width: 350, named: true).size.height == 280 + 8 + 30)` → báo `(… → 318.0) == (280 + 8 + 30 → 318)` **fail dù hai vế đều 318**. xcresult cho thấy vế phải là `Swift.AnyHashable(Swift.Int 318)`: trình biên dịch chọn `AnyHashable == AnyHashable` nên `CGFloat(318.0) != Int(318)`. Hình học **đúng** (318 = 8 + 2 × 112 + 48 + 8 + 30); chỉ là test luôn đỏ. Sửa: `== CGFloat(280 + 8 + 30)` hoặc `== 318`.

### Lỗi

**4. Probe tên thẻ in đè chữ lên mặt thẻ khi bật `-SKPlayProbe`** (`apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/ArrangeBoardView.swift:727`, kèm `hiddenMeasures()` ở dòng 753–755)
- Tái hiện: chạy bất cứ test SK-116 nào (có `PlayDrag.probe`) và xem ảnh — `sk116-sk106-l6-00-strip.png`, `sk116-sk106-l8-00-staggered.png`, `sk116-sk098-l6-01-placed.png`.
- Mong đợi: mọi phần tử đo của `ArrangeNameProbe` vô hình.
- Thực tế: `Text(verbatim: word)` (từ dài nhất) **không có `.opacity(0)`** như hai `measured` bên cạnh, còn `hiddenMeasures()` chỉ ép khung 1 × 1 mà không `.clipped()`/`.hidden()`, nên từ dài nhất vẽ đè lên tên thẻ: "The se**ed**/splits", "Elephant**Elephant**", "Mouse:**Mouse:**", "bare", "native", "Trees"… Chỉ ảnh hưởng bản DEBUG có probe (trẻ không thấy), nhưng làm hỏng mọi ảnh dùng để nghiệm thu tiêu chí 1.

### Đỏ có sẵn, không do SK-116 (nợ của các ticket nội dung)

Hai test này đọc gói nhúng, không nằm trong diff SK-116 và không liên quan hình học:
- `WordFitLayoutTests/bankColumnsKeepEveryWordWhole()`: `banks.count → 198` còn ghim `136` (số của gói 25/11, SK-068). Gói nay có thêm Discoverer #12–#14 và Scientist #2–#7.
- `KeyPointPicturesTests/designerTableOnThePack()`: `he-mat-troi-va-trong-luc/lam-sao-biet-trai-dat-tron` ghép `[2, 3, 5]`, bảng ghim `[1, 2, 3]`.
→ Đề nghị pm mở ticket nhỏ cho dev/ios-dev cập nhật hai bảng ghim; từ SK-097 tới SK-106 không ticket nào chạy cả target `LessonPlayerTests` nên nợ này tích lại.

### Đã đạt (ghi nhận)

- `testSK098Lesson6ShortNamesWhole` **đạt**: sáu thẻ bài 6 SK-098 (EN ≤ 18) đều `whole` cả ở kho và ở ô — xác nhận ngưỡng rút nhãn hoạt động (`sk116-sk098-l6-00-bank.png`, `-01-placed.png`).
- `testExplorerBubble` **đạt**: bong bóng Explorer 3 + 3 dòng, EN và VI `whole`.
- `testSK106Lesson8AxisStaggered` **đạt**: 5 ô so le đúng (1-3-5 hàng trên, 2-4 hàng dưới), ô ≥ 102 rộng, có nêm + chân giấy, băng cuộn ló thẻ thứ tư ở mép phải (`sk116-sk106-l8-00-staggered.png`).
- `SK080ArrangeUITests` 4/4 **đạt** — không hồi quy ở các bảng ≤ 4 thẻ.
- `SK101ScientistUITests` 2/3 (chỉ `testSampleLessonFromTheMap` chết vì lỗi 1).
- **Bong bóng mascot: đã hết cắt** trên ba màn xem được: SK-106 bài 8 EN 4 dòng + VI 3 dòng in đủ (trước đây "…and how many yo…"), SK-106 bài 6 EN 3 + VI 2, SK-105 bài 7 EN 3 + VI 2. Tiêu chí 2 **đạt trên ba bảng này**; cả gói thì chưa (sweep không chạy).
- Băng cuộn ngang, mặt `stack` ngang 150 pt sát mép phải, nền núi `fillWidth`: đúng canvas state 1 và 3 (`sk116-sk105-l7-00-bank.png`).

### Số thẻ cắt — đo được tới đâu

- **Trên máy: chưa có số theo chủ đề** (sweep không chạy, lý do ở lỗi 1). Khi ios-dev sửa `showCard`, chạy lại đúng lệnh mục 3 là ra.
- Theo luật validate (chạy lại hôm nay cùng bộ `npm test`, khớp số dev báo): **149 thẻ / 41 bài**, đúng bằng S10 (Discoverer 22 / 9, Scientist 127 / 32, Explorer 0) — bảng theo chủ đề ở mục "dev (05/12)" đã đối chiếu, tester không thấy lệch.
- **Cảnh báo về ngưỡng 22 (cho designer và pm):** probe đo ở cỡ 1,0 **không co**, còn màn thật vẫn bật `minimumScaleFactor 0.85`, nên hai con số lệch nhau. Đo mắt trên ảnh `sk116-sk106-l6-00-strip.png` (băng, cột chữ 86): "The seed coat splits open" (25 ký tự) và "A dry seed rests, using almost no food" (38) **in đủ, không "…"** vì chữ co lại; còn `sk116-sk106-l8-00-staggered.png` (nhãn 47–58 ký tự) thì cắt thật ("about twelve eggs a year, f…"). Nghĩa là: ngưỡng 22 là ngưỡng **in đủ ở 1,0** (đúng ý S3), không phải ngưỡng "bắt đầu cắt" — sweep sẽ liệt kê nhiều thẻ hơn số thẻ trẻ thấy bị cắt. Nên ghi rõ điều này khi pm chuyển luật sang `error`, kẻo content-editor rút cả những nhãn thực tế vẫn đọc được.

### Review diff (không chặn)

- `content/rules.json`, `tools/content-cli`: đọc hết diff, không thấy lỗi logic; `charsOf` NFC, `labelWords` tách sau gạch nối, thiếu khoá thì không kiểm (Explorer không dính luật nhãn) — khớp mô tả dev, có test ghim cả ba mức `warning`. Không secret, không hard-code màu.
- **Góp ý 1:** `ArrangeNameProbe.word` (`ArrangeBoardView.swift:714`) tách từ **chỉ theo dấu cách**, còn `labelWords` của validate tách thêm **sau gạch nối**. "Brush-turkey" → validate nói đạt, probe sẽ nói `word=breaks`. Nên cho probe tách như validate.
- **Góp ý 2:** `ArrangeStep.noteMessage` chỉ cho `messageNeed` **lớn lên**; trong một bài thì đúng, nhưng nếu view được tái dùng cho bài khác (iPad, đổi hồ sơ) hàng lời sẽ giữ chiều cao của bài cũ. Nên reset theo `lesson.id`.
- **Góp ý 3:** `ArrangeBoardGeometry.stack` dòng ~296: `max(min(96 * scale, tier - 9 * scale), min(56, tier))` — `56` không nhân `scale`, khác các hằng khác trong hàm. Trên iPhone `scale ≈ 1` nên không lộ, nhưng nên thống nhất.
- **Góp ý 4:** `PackPlay.showCard` vuốt tối đa 6 lần rồi **im lặng bỏ qua** (không `XCTFail`); khi băng dài hơn, test sẽ đỏ ở chỗ khác khó đọc. Nên báo lỗi rõ khi hết lượt vuốt.

### Chưa kiểm

iPad (S8 vùng bảng cuộn), iPhone 16e / Pro Max, Dynamic Type lớn, VoiceOver của băng cuộn, tiêu chí 1 (quét cả gói) và tiêu chí 3 (ảnh `stack` ≥ 60 %).

### Vòng kế

Lỗi 1–3 về **ios-dev** (ba chỗ đều trong vùng `apps/ios`, đều là test/helper trừ phần cần xem lại `isHittable`), lỗi 4 về **ios-dev** (probe). Sửa xong thì tester chạy lại đúng hai lệnh mục 1–2 cộng lệnh 3 (quét cả gói) trong một lượt. dev không phải sửa gì.

## ios-dev vòng 2 (05/12)

Chỉ sửa code theo lời pm (dev đang chạy tts): **chưa build, chưa chạy test, chưa boot simulator**; pm gọi `build-for-testing` cùng SK-107.

**Sửa 4 lỗi tester**
1. `PackPlay.showCard` (`ScienceKidsUITests/SK102ScientistTopic1UITests.swift`): bỏ hẳn `isHittable`; thẻ "trong màn" khi `frame` khác rỗng và nằm trong cửa sổ (lùi 2 pt). Kéo băng bằng toạ độ (press 0,05 s rồi kéo, chậm) trên phần băng nằm trong cửa sổ (20 % ↔ 80 % bề rộng), không `swipeLeft` trên phần tử; băng dưới mép thì vuốt trang lên trước. Tối đa 8 lượt, hết lượt thì `XCTFail` ghi frame thẻ, băng, cửa sổ (góp ý 4). Nhận `file`/`line` từ `put`.
2. `ArrangeFitTests.swift:160`: `cycle` 5 Discoverer 100 × 112.
3. `ArrangeLongLabelsTests.swift:65`: `== CGFloat(280 + 8 + 30)`.
4. Probe tên (`ArrangeBoardView.swift`, `ArrangeNameProbe`): mọi chữ đo nằm trong `Group { … }.hidden()` (đo bố cục, không vẽ), `hiddenMeasures()` thêm `.clipped()`.

**Probe 1,0 và 0,85 (pm 05/12)**
- Tên thẻ: `whole|cut;fit85=whole|cut;shown;needs;width;word=fits|breaks;word85=fits|breaks`. Token đầu giữ nghĩa cũ (1,0). `fit85`: đo chữ 1,0 trong bề rộng `width / 0.85` (chữ co 0,85 trong `width` gãy dòng y hệt), so ba dòng với cả tên; `word85`: từ dài nhất × 0,85 ≤ bề rộng.
- Bong bóng (`BubbleLineProbe`, `PlayParts.swift`): thêm `fit85` cùng cách; probe nay nhận số dòng của dòng đó (`lines`) và tự đo sức chứa ở 1,0 thay vì lấy chiều cao chữ thật (chữ thật đã co thì chiều cao không còn là sức chứa).
- UI test quét gói (`SK116ArrangeLabelsUITests`): tiêu chí là `fit85=whole` và không `word85=breaks` (tên), `fit85=whole` (bong bóng). Thẻ còn cắt ghi ra attachment `SK116-cut-<group>` (giữ lại, kể cả khi pass) và log `SK116 CUT`: một dòng mỗi thẻ (gộp kho + ô), cột `file` (`content/<group>/<chủ đề>/<NN>-<slug>.md`), `card`, `EN <độ dài> "…"`, `VI <độ dài> "…"`, giá trị probe. `Pack.repoRoot` bỏ `private` để tìm file nguồn.

**Góp ý tester**
- (1) Tách từ của probe theo `labelWords`: dấu cách và sau gạch nối (`-`, U+2010, U+2011) — `ArrangeNameProbe.longestWord`.
- (2) `ArrangeStep`: `messageNeed` reset khi đổi bài, chế độ ngôn ngữ hay hiện/ẩn dòng thứ hai (`messageKey`), và lớp đo dựng lại theo `.id(messageKey)` để đo lại từ đầu.
- (3) `ArrangeBoardGeometry.stack` (`wide`): sàn ô `min(max(56, 56 × scale), tier)` — nhân `scale` khi lớn hơn 1 (iPad), không bao giờ dưới 56 (vùng chạm không co).

**Hai bảng ghim cũ (kiểm trên `content/.build/pack` 05/12 trước khi ghim)**
- `WordFitLayoutTests.bankColumnsKeepEveryWordWhole`: 198 = 99 câu `fill_blank_bank` Discoverer (không tính bài archived) × EN, VI; đếm bằng Python trên gói.
- `KeyPointPicturesTests.designerTableOnThePack`: không chỉ một dòng — xcresult `t116-unit` của tester có **60** dòng đỏ (tester chỉ nêu dòng đầu). Thêm 60 dòng (Discoverer #12–#14, Scientist #2–#7), gồm `lam-sao-biet-trai-dat-tron` [2, 3, 5]. Đối chiếu: chạy `keyPointPictures` của `reference-engine.mjs` trên mọi bài của gói → 147 bài lệch 1-2-3, khớp từng dòng với 60 giá trị của xcresult và 87 dòng cũ; `moved == table.count` = 147.

**Quyết định đã ghi (ios-dev vòng 2)**
- Tiêu chí quét tên dùng cả `word85` vì gãy giữa từ ("Albatros s") là lỗi trẻ thấy dù không có "…"; `word` (1,0) chỉ để tham khảo.
- Sàn ô `stack` không co dưới 56 trên máy nhỏ (luật vùng chạm B7.10) thay vì nhân `scale` thẳng như góp ý.

**Việc tester (lượt kế, một máy iPhone 16, sau build của pm)**
- Lệnh mục 1–3 của ios-dev (05/12) như cũ; thêm `-only-testing:ScienceKidsUITests/SK101ScientistUITests/testSampleLessonFromTheMap`.
- `testSK106Lesson6RowStrip`, `testSK105Lesson7StackLandscape` (đọc probe `.picture`, tiêu chí 3) phải qua bước đặt thẻ; ảnh không còn chữ đè trên thẻ.
- Quét cả gói: lấy attachment `SK116-cut-discoverer` / `-scientist` chuyển content-editor; số thẻ cắt theo `fit85` phải ít hơn 149 của validate.
- Chưa kiểm được trên máy: mọi thay đổi trên (chưa compile). Nếu `KeyPointPicturesTests` đỏ sau khi gói SK-107 build xong thì đó là 8 bài `da-dang-su-song` chưa có dòng (xem SK-107).

## ios-dev vòng 2 build (05/12)

Gói `44778bfee12d` (31 chủ đề / 218 bài, có SK-107 và SK-117 lô 1–2). Swap trống 1,25 GB, không có `xcodebuild`/`content-cli` khác. `xcodegen generate` + `xcodebuild build-for-testing` (iPhone 16 `3E0435D8-…`, derivedData `scratchpad/l8-dd`): **TEST BUILD SUCCEEDED** sau một lỗi compile; `ScienceKids.app` nhúng `content_version` `44778bfee12d`. Chưa chạy test, chưa boot simulator.

- Lỗi compile đã sửa: `ArrangeNameProbe.measured` (`ArrangeBoardView.swift:781`) dùng trailing closure `{ … } action: action` sai cú pháp → `.onGeometryChange(for: CGFloat.self, of: { $0.size.height }, action: action)`.
- Mới: `ScienceKidsUITests/SK117DiscovererPlayUITests.swift`: `testOceansLesson8RowToReward` (*dai-duong* bài 8, `row` 6 ô, 1 ô cố định, tới Thưởng), `testWaterLesson6StackToReward` (*nuoc-doi-dang* bài 6, `stack` 3 tầng có `background_image`; nền ẩn khỏi VoiceOver nên kiểm trong gói + ảnh `sk117-w6-00-board`), `testEveryLessonOfBothTopicsOpensItsPlay` (15 bài mở thẳng Chơi bằng `-SKOpenAtPlay`: bài giỏ thấy `lesson.sort.basket.*`, bài bảng thấy `lesson.arrange.board` + `lesson.arrange.check`; `play.type` trong gói là một trong hai; ảnh `sk117-play-o1…o8`, `-w1…w7`).
- `KeyPointPicturesTests.table`: thêm 7 dòng `da-dang-su-song` (bài 6 `xep-nhom-vi-sinh-vat` giữ 1-2-3). Đối chiếu bằng `keyPointPictures` của `reference-engine.mjs` trên mọi bài của gói: 154 bài lệch 1-2-3, khớp đúng 154 dòng bảng.
- `WordFitLayoutTests` giữ 198: gói mới vẫn 99 `fill_blank_bank` Discoverer (SK-117 chỉ đổi Chơi). `ContentPackTests` sàn ≥ 31 / ≥ 218 khớp gói (218 bài kể cả archived).

**Lệnh cho tester (một lượt, iPhone 16, tắt tiếng SK-113; UI test tự tắt qua `SKApp.make()`):**

```sh
cd apps/ios && DD=/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/l8-dd && \
TEST_RUNNER_SK_MUTE_AUDIO=1 xcodebuild test-without-building \
  -xctestrun "$DD"/Build/Products/ScienceKids_iphonesimulator18.4-arm64.xctestrun \
  -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
  -resultBundlePath "$DD"/t116-r2.xcresult \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests \
  -only-testing:LessonPlayerTests/ArrangeLongLabelsTests \
  -only-testing:LessonPlayerTests/ArrangeFitTests \
  -only-testing:LessonPlayerTests/WordFitLayoutTests \
  -only-testing:LessonPlayerTests/KeyPointPicturesTests \
  -only-testing:ScienceKidsUITests/SK080ArrangeUITests \
  -only-testing:ScienceKidsUITests/SK098NatureUITests/testLesson6ArrangeRowToReward \
  -only-testing:ScienceKidsUITests/SK101ScientistUITests \
  -only-testing:ScienceKidsUITests/SK107ScientistTopic6UITests \
  -only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests \
  -only-testing:ContentKitTests/ContentPackTests \
  -only-testing:ScienceKidsTests/InfoPlistTests \
  -only-testing:ScienceKidsTests/MaterialIconTests \
  2>&1 | tee "$DD"/t116-r2.log | grep -E "error:|failed|passed|\*\* TEST" ; \
xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA
```

Phiên có tool simulator thì sau khi máy boot bấm VOLUME_DOWN 20 lần. Không chạy `content-cli build`/`tts` trong lúc test.

**Quyết định đã ghi (ios-dev vòng 2 build)**
- "Không còn khay cũ" kiểm trên app bằng việc bài mở được bước Chơi (sau SK-078 khay cũ không còn trong app, bài còn khay thì bỏ qua Chơi) cộng `play.type` trong gói, thay vì tìm một phần tử khay.

## Tester (05/12, vòng 2)

Kết luận: **pha app của SK-116 đạt, đã commit** (ticket giữ `in_progress` tới khi rút xong nhãn). Bốn lỗi vòng 1 đều hết. Một máy iPhone 16 `3E0435D8…`, **một lượt**, không chạy lại; `xcrun simctl shutdown` sau khi xong. Phiên này không có tool điều khiển simulator nên không bấm VOLUME_DOWN; tắt tiếng bằng `TEST_RUNNER_SK_MUTE_AUDIO=1` + `SKApp.make()`. Swap trống trước lượt: 1,57 GB (sau: 0,87 GB); không có `xcodebuild`/`content-cli` nào khác. Hai lệnh dài hơn trần 10 phút của một lượt gọi (check-pack 36 phút, lượt test 75 phút) chạy nền **một job một lúc**, không có việc nặng nào song song.

### Bộ đã chạy (một lượt, đúng lệnh mục "ios-dev vòng 2 build (05/12)")

| Bộ | Kết quả |
| --- | --- |
| `check-pack content/.build/pack` | **exit 0 · OK** — 48859 file khớp manifest (31 pack.json, 48828 asset), tên asset = sha, 0 `brief`, audio thiếu 0, en 21880 / vi 22285, **ảnh 4663 kiểm · lỗi 0** (106 hình ghép, 2162 hình tự vẽ); 36 phút 46 |
| `LessonPlayerTests` (4 lớp chỉ định) | **26/26 đạt** — `ArrangeFitTests`, `ArrangeLongLabelsTests`, `KeyPointPicturesTests`, `WordFitLayoutTests` đều xanh (lỗi 2, 3 vòng 1 đã sửa; hai bảng ghim cũ 198 kho và 154 dòng key-point khớp gói mới) |
| `ContentKitTests/ContentPackTests` | **15/15 đạt** (sàn ≥ 31 chủ đề / ≥ 218 bài) |
| `ScienceKidsTests` (InfoPlist + MaterialIcon) | **15/15 đạt** |
| UI: SK080 (4), SK098 bài 6, SK101 (3), SK107 (3), SK117 (3), SK116 7 test lẻ | **20/20 đạt** |
| UI: SK116 quét cả gói | Explorer **đạt**; Discoverer **đỏ 1 thẻ**; Scientist **đỏ 42 thẻ** (chỉ do nhãn cũ, xem dưới) |

Log: `scratchpad/l8-dd/t116-r2.log`, xcresult `t116-r2.xcresult`, ảnh xuất ra `scratchpad/t116r2-shots/` (1019 attachment), danh sách cắt `scratchpad/l8-dd/sk116-cut.tsv`.

### Lỗi vòng 1 — đã hết

1. `PackPlay.showCard`: 4 test đỏ vòng 1 nay **đạt** (`SK101/testSampleLessonFromTheMap`, `SK098` bài 6, `testSK106Lesson6RowStrip`, `testSK105Lesson7StackLandscape`); không còn "Failed to determine hittability".
2. `ArrangeFitTests:160` (cycle 5 = 100 × 112) **xanh**. 3. `ArrangeLongLabelsTests:65` (`CGFloat(318)`) **xanh**.
4. Probe không còn in đè chữ lên mặt thẻ: ảnh `sk116-sk106-l6-00-strip`, `sk116-sk105-l7-01-placed` sạch.

### Tiêu chí nghiệm thu

- **1 (nhãn không cắt):** chưa đạt cả gói, **chỉ vì nhãn cũ**. Đo trên máy: Explorer 11 bảng · 0 nhãn; Discoverer 31 bảng · 248 nhãn · **1 cắt**; Scientist 46 bảng · 438 nhãn · **42 cắt**. Tổng **43 thẻ / 19 bài** (so 149 thẻ / 41 bài của validate — ít hơn đúng như dự đoán vì probe `fit85` đo sau khi chữ co 0,85). Mọi dòng đỏ đều là tên thẻ; **không có dòng nào về bong bóng**.
- **2 (bong bóng đủ câu EN + VI):** **đạt cả gói** — 88 bảng quét, không bảng nào `fit85=cut` ở `.first` hay `.second`; xem thêm ảnh SK-106 bài 6 (EN 3 + VI 2), SK-105 bài 7, SK-107 bài 7.
- **3 (`stack` ảnh ≥ 60 %):** **đạt** — `testSK105Lesson7StackLandscape` qua bước đặt thẻ và đọc probe `.picture`; ảnh `sk116-sk105-l7-01-placed.png` cho thấy mặt thẻ ngang, ảnh hiện 100 %.

### Danh sách thẻ `fit85=cut` — việc rút nhãn kế tiếp (content-editor)

43 thẻ, theo chủ đề: `scientist/vong-doi-va-sinh-san` 19 · `scientist/trai-dat-chuyen-dong` 10 · `scientist/khi-hau-tren-trai-dat` 8 · `scientist/cac-vi-sao-va-vu-tru` 5 · `discoverer/am-thanh-quanh-ta` 1. Bảng đầy đủ (file · thẻ · EN độ dài · VI độ dài) ở `scratchpad/l8-dd/sk116-cut.tsv` và attachment `SK116-cut-discoverer` / `SK116-cut-scientist` trong `t116-r2.xcresult`. Vài dòng tiêu biểu:

| File | Thẻ | EN | VI |
| --- | --- | --- | --- |
| `discoverer/am-thanh-quanh-ta/07-tieng-vong-trong-hang-va-trong-nui.md` | `arrange_out` | 32 "The howl travels through the air" | 26 |
| `scientist/vong-doi-va-sinh-san/08-loai-de-it.md` | `arrange_elephant` | 58 | 45 |
| `scientist/trai-dat-chuyen-dong/07-chu-trinh-da.md` | `arrange_metamorphic` | 45 | 37 |
| `scientist/khi-hau-tren-trai-dat/06-dong-hai-luu.md` | `arrange_warm` | 42 | 44 |
| `scientist/cac-vi-sao-va-vu-tru/06-nam-anh-sang.md` | `arrange_travel` | 37 | 38 |

Ghi chú cho pm khi đổi luật sang `error`: ngưỡng 22/21 của validate là ngưỡng **in đủ ở cỡ 1,0**; thực tế trẻ thấy cắt ở quanh **27 ký tự EN trên băng chữ rộng 69–87** (dòng cắt nhỏ nhất đo được: EN 27 `arrange_deep`, width 69). 106 thẻ trong danh sách 149 của validate vẫn in đủ nhờ co chữ.

### Nội dung mới của lượt này: không thêm nợ

Quét ba chủ đề mới (`da-dang-su-song`, `dai-duong`, `nuoc-doi-dang`): **0 nhãn cắt**, 0 cảnh báo `arrange_label_long` / `arrange_word_long` / `play_message_long`. Dài nhất: SK-107 EN 18 (`Bottlenose dolphin`, `Mould and bacteria`, `Grows in one spot?`), *Đại dương* EN 18 / VI 17, *Nước đổi dạng* EN 18 / VI 17 — đúng ngưỡng tạm EN ≤ 18 / VI ≤ 17.

### Review diff (không chặn)

- Ba góp ý vòng 1 đã nhận: probe tách từ như `labelWords`, `messageNeed` reset theo `messageKey` (`ArrangeStep.swift:283–289`), sàn ô `stack` ≥ 56.
- **Góp ý 5:** `labelWords` (`tools/content-cli/src/validate/age-rules.ts`) tách sau gạch nối **ASCII** `-` thôi (`split(/\s+|(?<=-)/u)`), còn probe tách thêm U+2010, U+2011. Nhãn có gạch nối Unicode sẽ lệch giữa hai bên (hiện chưa nhãn nào có).
- Không secret, không hard-code màu, không chữ cứng trong code; `content/rules.json` + schema khớp spec S2.

### Chưa kiểm

iPad (S8 vùng bảng cuộn), iPhone 16e / Pro Max, Dynamic Type lớn, VoiceOver của băng cuộn.

## Tester (05/12, vòng 3 — pha rút nhãn, lượt tự chạy 9)

Kết luận: **cả ba tiêu chí nghiệm thu đạt trên cả gói; SK-116 done.** Gói `cc7854f05ce4` (32 chủ đề / 225 bài, có nhãn đã rút + SK-107 + SK-108). Một máy iPhone 16 `3E0435D8…`, **một lượt chung với SK-107 và SK-108**, không chạy lại; `simctl shutdown` sau khi xong; iPhone 16 Pro của Duy để nguyên. Swap trống trước lượt 0,97 GB. Tắt tiếng `TEST_RUNNER_SK_MUTE_AUDIO=1` + `SKApp.make()`.

### Tiêu chí nghiệm thu

- [x] **1. Không nhãn nào bị cắt trên iPhone 16 (quét cả gói, `fit85`).** `SK116ArrangeLabelsUITests` **7/7 đạt**, gồm cả ba bài quét:
  - `testEveryExplorerBoard`: 11 bảng · 0 tên đo · **0 problem**
  - `testEveryDiscovererBoard`: 31 bảng · 248 tên · **0 problem · 0 nhãn cắt** (vòng 2: 1 cắt)
  - `testEveryScientistBoard`: 53 bảng · 507 tên · **0 problem · 0 nhãn cắt** (vòng 2: 46 bảng / 438 tên / 42 cắt)
  - Tổng **95 bảng · 755 tên · 0 cắt**, so vòng 2 là 43 cắt / 19 bài. Số bảng tăng vì gói có thêm `da-dang-su-song` và `lich-su-trai-dat-va-su-song`: **hai chủ đề mới không thêm nhãn cắt nào**.
- [x] **2. Bong bóng mascot đủ câu EN và VI.** Cùng lượt quét: mỗi bảng đọc `lesson.play.message.first` và `.second`, tiêu chí `fit85=whole`; **0 problem trên cả 95 bảng** (problem của bong bóng và của ảnh `stack` nằm chung bộ đếm `problems`).
- [x] **3. `stack` ảnh mỗi thẻ ≥ 60 %.** `testSK105Lesson7StackLandscape` đạt (probe `….picture` trả `ok`), và quét cả gói không bảng `stack` nào báo `picture` khác `ok`.
- [x] **Bốn test lẻ chứng thực**: `testSK098Lesson6ShortNamesWhole`, `testSK106Lesson6RowStrip`, `testSK106Lesson8AxisStaggered`, `testExplorerBubble` đều đạt.

### Đối chiếu chữ đã rút (máy)

- `git diff` 19 bài: **chỉ đổi `label.en` (44 dòng), `label.vi` (42 dòng), một `messages.start` của `vong-doi/08` và ba dòng ghi chú `>`** — không đụng `id:`, DOK, đáp án, khoá thẻ, thứ tự. 44/42 lớn hơn 43 thẻ vì `khi-hau/04` đồng bộ thêm lựa chọn Quiz `q3_sea_wind`.
- Độ dài sau khi rút: **dài nhất EN đúng 22, VI đúng 21**, từ EN dài nhất ≤ 10 — 0 vi phạm.
- `validate content/ --min-app-version 0.4.0`: `arrange_label_long` **106** (trước 149), `arrange_word_long` **1** (`cay-song-the-nao/06` "butterflies"), `play_message_long` **5** — đối chiếu máy với bảng 43 thẻ `fit85=cut`: **0/43 còn cảnh báo**, khớp số dev báo.
- 15 lỗi của `validate` cả kho đều **ngoài ba ticket này**: 10 của `scientist/di-truyen-va-thich-nghi` (SK-109 đang soạn) và 5 của `discoverer/he-mat-troi` (SK-117 lô 3 đang soạn) — đều là `md_id_missing` / `md_ref_unknown`, chưa chạy `ids`.

### Còn lại cho pm

- 106 cảnh báo `arrange_label_long` còn lại là thẻ vượt ngưỡng validate nhưng **máy đo không cắt** (chữ co 0,85). Khi chuyển ba mã sang `error` thì 106 thẻ này sẽ thành lỗi: cần chốt rút tiếp hay nâng ngưỡng (ghi chú ngưỡng 22/21 là ngưỡng "in đủ ở cỡ 1,0", trẻ thấy cắt quanh 27 ký tự EN).
- `play_message_long` 5 câu chưa rút (`cac-vi-sao/04`, `khi-hau/07`, `trai-dat-chuyen-dong/07`, `vong-doi/05`, `vong-doi/08` — câu `done.en` của bài 8 nay là `start` đã rút, `done` vẫn 97 ký tự); bong bóng **không cắt** trên máy nên không chặn.

### Chưa kiểm

iPad (S8 vùng bảng cuộn), iPhone 16e / Pro Max, Dynamic Type lớn, VoiceOver của băng cuộn — không có máy khác trong lượt này.
