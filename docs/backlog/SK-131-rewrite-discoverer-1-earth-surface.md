# SK-131 · Lô 1 Discoverer: viết lại #1 *Bề mặt Trái Đất* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done `100c039` (tester 07/12, vòng 2: vòng 1 chặn K8 ý chính 2 bài 04) · Ngày: 2026-12-07 · Phụ trách: content-editor → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1, phân loại 4 bậc, luật ghép cuối 6.2); `docs/audit/sk-125-mau-truoc-sau.md` bài 2 (bản mẫu bài trăng Discoverer, Duy gật 07/12); `docs/audit/sk-125-ra-mau-discoverer.md`; `content/discoverer/be-mat-trai-dat/_topic.md`; SK-128 (`content-cli terms`); ticket gốc SK-125.

## Mục tiêu
Bé Discoverer (lớp 2–4) đọc 5 bài chủ đề pilot đầu tiên là hiểu: mỗi bài có câu hỏi trục, ô Học mở bằng thứ quen, ý trước tên sau, mỗi ý ẩn (bên trong Trái Đất, núi lửa, động đất) có một so sánh đời thường đúng khoa học; gợi ý và giải thích Quiz nói vì sao.

## Phạm vi
- 5 bài `content/discoverer/be-mat-trai-dat/01…05` và `_topic.md` (misconception `correction`, Lộ trình nếu đổi Chơi hay câu 5).
- Chấm K1–K16 từng bài, xếp bậc theo 6 "Phân loại", sửa theo bậc. Số "trước" của máy (SK-128, HEAD): K14 bài 1 = 3, bài 2 = 2, **bài 3 = 7, bài 4 = 7** (vượt trần 3), bài 5 = 2.
- Ảnh: **chữ đổi, ảnh giữ** (như SK-130). Cần ảnh mới thì brief trong bài + liệt kê ở Thảo luận (→ designer). Chỉ CC0/PD/CC BY hoặc giấy cắt; không AI. Ảnh và thẻ từ của thuật ngữ bị bỏ thì gỡ.
- Pipeline như SK-130. Chủ đề này nằm trong **bundle đóng sẵn** (`tools/content-cli/bundle-topics.json`, SK-123), nên sau build app phải build lại và test `BundledContentTests` chạy lại.

## Ngoài phạm vi
- Chủ đề #2–#6 (lô D2: #2 + #3; D3: #4 + #5; D4: #6). Bài sau ở chủ đề khác dùng thuật ngữ bị bỏ: ghi Thảo luận.
- Đổi thứ tự, tên, số bài; đổi `format`/DOK (trừ khi dựng lại cần, ghi lý do).

## Luật soạn (bắt buộc)
- Giữ `id:`; khối mới `id:` trống. `version` theo quy ước SK-047 (ghi ở SK-125).
- **Trần (Discoverer):** K14 ≤ 3 thuật ngữ mới (đếm tay, đối chiếu `content-cli terms`; từ so sánh đời thường như eggshell, yolk không phải thuật ngữ nếu không in đậm, không ở từ vựng: ghi rõ ở dòng tự chấm); từ core 2–4 (13e); câu chính và ví dụ EN ≤ 10 từ (máy kiểm), ví dụ nên ≤ 8; K15 câu chính một sự kiện, nên ≤ 3 ví dụ mỗi ô (ví dụ Việt Nam theo G5 không tính); K16.
- **Câu hỏi trục:** dòng `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Học`; bản VI cũng là câu hỏi; ô cuối trả lời câu đó. ≥ 1 câu hỏi dẫn ở câu chính hoặc ví dụ, hoặc mạch kể.
- **Ghép ý chính:** Discoverer ghép ý chính với nhãn + câu chính của ô; `validate --key-points` 0 `key_point_picture`. Ý chính ≤ 2 câu, mỗi câu ≤ 10 từ (K9).
- So sánh mới: dòng `> [CẦN KIỂM]`. Tự chấm: dòng `> K1–K16 (SK-131, 07/12): …` dưới `## Ý chính`.
- Giữ G1–G5 (bài tự nhiên; ô "Cùng người lớn" theo G3 được phép), thứ tự Oak, luật `_topic.md`, song ngữ, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu
- [x] 5/5 bài có dòng tự chấm và `> Câu hỏi trục:`; tester chấm lại 2 bài (bài 3 hoặc 4, và một bài khác), không trượt tiêu chí nặng.
- [x] `content-cli terms content/discoverer/be-mat-trai-dat`: không bài nào K14 máy > 3, hoặc phần vượt chỉ là từ so sánh đời thường có ghi lý do ở dòng tự chấm (tester xác nhận); bảng trước → sau ở Thảo luận.
- [x] `validate` 0 lỗi; `validate --key-points` 0 `key_point_picture`; cảnh báo `rubric_*` của chủ đề trước → sau ở Thảo luận (`rubric_axis_question` = 0).
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do; câu đổi đáp án/lựa chọn tăng `version`.
- [x] Ảnh mới (nếu có) đúng giấy phép, credit, không AI.
- [x] `tts` EN + VI, `build` (phẳng + `--split`), `check-pack` exit 0; số clip mới ghi ở Thảo luận; cờ ASR VI vào `docs/cho-duy.md` mục 8.
- [x] Test iOS phụ thuộc chữ bài (`KeyPointPicturesTests`, `BundledContentTests`, `LessonUITests`/`SK047FlowUITests`/`SK117DiscovererPlayUITests` nếu dùng chủ đề này) xanh; iPhone 16 (tắt tiếng) chơi trọn bài 3 hoặc 4.
- [ ] `[CẦN KIỂM]` mới liệt kê ở Thảo luận → pm cộng vào `cho-duy.md` mục 9.

## Phụ thuộc
- SK-128 (dùng được, chưa commit). Không chạy `build`/`tts` cùng lúc với SK-130 hay lúc ios-dev build/test.

## Quyết định đã ghi
- (pm 07/12) **K14 bài 3: "Eggshell", "Egg yolk" (nhãn thẻ Chơi mô hình quả trứng) không tính** là thuật ngữ mới: là vật đời thường dùng để so sánh (luật đếm 1.1 "từ thường không phải tên khái niệm"). Dev thêm hai từ vào danh sách không phải khái niệm của `content-cli terms` (SK-128); K14 máy bài 3 về 3.
- (pm 07/12) **3 cảnh báo `rubric_lead_sentence` ô đầu** (02:135 "Very big areas of land are called continents.", 03:159, 04:153) được miễn: câu mở bằng điều bé quen, tên đứng cuối sau phần tả (K1, K3 đạt); đổi câu sẽ phá ghép ý chính. Có dòng `>` lý do; máy chưa đọc `>` cho mã này (nợ SK-128).
- (pm 07/12) Bậc "dựng lại theo số nặng, làm ở mức viết lại chữ" ở bài 1–4 được nhận (như SK-130).
- (pm 07/12) Lô D1 chỉ gồm #1 (SK-125 bảng chia lô tách (#1 + #2 + #3) thành D1 = #1, D2 = #2 + #3). Lý do ở SK-125.

## Câu hỏi còn mở

## Thảo luận

### content-editor 07/12 (nháp AI, chưa người duyệt): kết quả viết lại 5 bài

Chưa chạy `ids`, `validate`, `terms`, `tts`, `build` (không có shell). K14 "sau" là đếm tay; số máy cần dev đối chiếu.

| Bài | Bậc (theo số nặng trượt) | Mức làm | Trượt trước → sau | K14 tay (từ) | K14 máy trước |
| --- | --- | --- | --- | --- | --- |
| 01 | dựng lại (5 nặng: K1, K3, K5, K8, K10) | viết lại chữ + đổi 1 lựa chọn q2 | 10/16 → 0/16 | 3 (surface, globe, model) | 3 |
| 02 | dựng lại (5 nặng: K1, K3, K4, K5, K8) | viết lại chữ | 7/16 → 0/16 | 3 (continents, oceans, Antarctica; máy báo 2 trước đây) | 2 |
| 03 | dựng lại (5 nặng: K1, K3, K5, K8, K14) | viết lại chữ + bỏ 2 từ vựng | 11/16 → 0/16 | 3 (crust, mantle, core); máy còn thấy Eggshell, Egg yolk là nhãn thẻ Chơi: từ so sánh đời thường, lý do ở dòng tự chấm | 7 |
| 04 | dựng lại (5 nặng: K1, K4, K5, K8, K14) | viết lại chữ + bỏ 4 từ vựng + 2 lựa chọn đổi | 8/16 → 0/16 | 3 (volcano, magma, lava) | 7 |
| 05 | viết lại chữ (4 nặng: K1, K4, K5, K8) | viết lại chữ | 7/16 → 0/16 | 3 (earthquake, tsunami, plate; shake, wave, sea floor là từ đời thường) | 2 |

"Mức làm" thấp hơn "dựng lại" vì Chơi, đáp án quiz, ảnh giữ; chỉ đổi chữ, nhãn và 3 chỗ lựa chọn. Cả 5 bài có: dòng `> Câu hỏi trục:` dưới `## Học`, dòng tự chấm dưới `## Ý chính`, dòng `SK-131` ở ghi chú, `[CẦN KIỂM]` cho từng so sánh mới.

**Id bỏ (có lý do, K14):**
- Bài 3: `layer` `86cd7d09-c741-48cd-afae-f3c273ef0802` (ảnh bánh kue lapis, thẻ từ gỡ); `melt` `2da0d230-c040-4333-a838-561bf4c886cc` (ảnh cây nến gỡ).
- Bài 4: `erupt` `bb73d7a1-10c4-48f5-ab1c-2ec6b5ee5619`; `crater` `e2655023-570c-4d26-88c9-c6c8317f8c4d`; `ash` `d6c349e7-4eca-4e43-8680-36c726f00431`; `extinct` `c0bb6ee1-eb92-4fbc-8182-022879027b09`. Các ảnh gốc (`explore_erupt`, `q4_ash`, `tray_island_crater`) vẫn còn chỗ dùng nên không ảnh nào bị gỡ hẳn.
- Bài 4: thẻ lựa chọn `q2_ash` bỏ (thay `q2_water`, `id:` khối trống).

**Câu tăng `version`:** bài 1 q2 → 2 (lựa chọn `q2_cloud` đổi `q2_ball`); bài 4 q2 → 2 (`q2_ash` đổi `q2_water`); bài 4 q4 → 2 (nhãn `q4_ash` đổi thành "a grey cloud in the sky"). Các câu còn lại chỉ đổi gợi ý, giải thích, feedback: không tăng. Học `explore` không tăng version (theo luật SK-047 chỉ tăng khi đáp án hay lựa chọn đổi); nếu pipeline cần version tăng để sinh lại clip thì dev đổi, tôi không đổi.

**Từ vựng mới (id để trống chờ `ids`):** bài 4 `cool`, `island` (extra, đời thường, dùng lại ảnh `explore_new_rock`, `tray_island_crater`).

**Ảnh:** 0 ảnh mới. Ảnh dùng lại: bài 1 q2 `q2_ball` dùng `w1_ball`; bài 4 `q2_water` dùng `q5_water`. Giữ key `q2_cloud` ở bài 1 vì hai chủ đề khác còn dùng. Gỡ ảnh: bài 3 `layer`, `melt`. Bài 4 alt của `q4_ash` đổi. → designer: không có việc mới; kiểm bảng "Số chỗ dùng mỗi ảnh" bài 4 (bản cũ) khi chạy `images check`.

**Cần chạy lại `tts` (EN + VI):** gần như mọi ô Học (nhãn, câu chính, ví dụ), cả 5 bài; gợi ý, giải thích, feedback đã đổi; câu mục tiêu không đổi.

**[CẦN KIỂM] mới (pm cộng vào `cho-duy.md` mục 9):**
- Bài 1: quả địa cầu như "máy bay đồ chơi của Trái Đất".
- Bài 2: "mỗi châu lục có nhiều quốc gia"; tàu đi vượt một đại dương mất vài ngày.
- Bài 3: lòng trắng trứng như lớp manti; vỏ trứng như vỏ Trái Đất; khoan sâu hơn núi cao vẫn chưa xuyên qua vỏ Trái Đất (thẻ `deep_hole`, bỏ số).
- Bài 4: sáp nến nóng chảy như đá nóng chảy (ô Núi lửa, ô Đá mới); kem đánh răng trong tuýp như mác-ma đẩy lên.
- Bài 5: ngăn kéo bị kẹt bỗng trượt như mảng trượt; bàn tay đẩy nước trong bồn tắm như đáy biển đẩy khối nước.

**Ảnh hưởng ngoài chủ đề (không sửa, chờ pm):**
- `da-va-dat/13`, `da-va-dat/14`, `he-mat-troi/05` dùng lại ảnh bài 3 (`crust`, `deep_hole`); ảnh còn nguyên.
- `da-va-dat/01`, `02` dùng lại ảnh `rock`; còn nguyên.
- `da-va-dat/*` và `scientist/trai-dat-chuyen-dong/01` dùng chữ crust, mantle, core, layer: `layer` nay không còn là từ vựng ở bài 3; bài kia có thể coi "layer" mới hay đã biết; tester/dev xem `content-cli terms` ở các chủ đề đó.
- Bài sau dùng thuật ngữ đã bỏ: bài 5 chủ đề này còn thẻ `erupts` ở q4 và lựa chọn `q1_lava`; tôi giữ (chỉ là chữ phân biệt, bé đã gặp "erupts" như động từ ở bài 4). Nếu `terms` đếm `erupts` là thuật ngữ mới ở bài 5 thì thay thẻ bằng "floods".
- Bài 3 w2 (`surface`) còn phụ thuộc vào ví dụ "We live on Earth's surface." ở từ vựng bài 1.

**Chưa chắc / cần dev, tester xem:**
1. Ghép ý chính (`validate --key-points`): bài 1 ý hai chỉ hơn nhóm khác một từ; bài 2 ý ba hoà giữa nhóm "More continents" và "More oceans" như bản cũ (nếu máy báo thì ghép với "More oceans"). Bài 3, 4 đã để câu chính ô bằng đúng ý chính; bài 5 đổi câu ô Sóng thần theo ý ba.
2. K14 máy bài 2 có thể báo 2 (tôi đếm tay 3, thêm oceans); bài 3 máy vẫn thấy 5 vì nhãn thẻ Eggshell, Egg yolk (đã ghi lý do).
3. Bài 4: "erupt" còn trong Mục tiêu, prompt q1, q3, q4 (chữ thường, không in đậm, không từ vựng). Nếu máy vẫn tính là thuật ngữ (nhãn thẻ `q4_erupts` bài 5) thì cho tôi biết.
4. Diễn giải K1/K3 để xếp bậc: tôi coi "ô mở bằng thứ quen" (K1) và "mô tả trước, tên sau" (K3) như bản mẫu trăng; nếu rubric 1.1 đọc khác thì số "trước trượt" của các bài có thể lệch 1 điểm.
5. Bài 4 đảo thứ tự ý chính (dung nham trước mác-ma sau) so với bảng kế hoạch `_topic.md`; thứ tự bài và số bài không đổi. pm xem.
6. Bài 5 ý chính hai thêm câu "This is an earthquake." (hai câu mỗi ý, vẫn ≤ 10 từ mỗi câu); ý ba tách thành hai câu để mỗi ý chỉ một thuật ngữ mới.

### dev pha A (kiểm máy, 07/12; chưa TTS, chưa build)

**`validate`:** chủ đề 0 lỗi (toàn kho chỉ bị chặn bởi lỗi của Scientist #2, xem SK-130). **`ids`:** 2 id mới ở `04-nui-lua.md` dòng 676 (`835c9062-3e57-418d-bb3d-552c4f929de4`) và 688 (`46b0e39a-586a-4c5c-8634-262b39619c54`): từ `cool`, `island`. Lựa chọn `q2_water` không có `id`.
**Dòng `-id:`:** đúng 6 id content-editor báo bỏ (bài 3: `86cd7d09…` layer, `2da0d230…` melt; bài 4: `bb73d7a1…` erupt, `e2655023…` crater, `d6c349e7…` ash, `c0bb6ee1…` extinct). Không dòng `-id:` nào khác.

**`--key-points`: 0 `key_point_picture`.** Bảng ghép (ý 1, 2, 3 → ô Học):
| Bài | ô | ý 1 | ý 2 | ý 3 |
| --- | --- | --- | --- | --- |
| 01 | Land, Water, Globe | Land | Globe | Water |
| 02 | Continents, More continents, Oceans, More oceans, Vietnam | Continents | Oceans | More continents (điểm 2, chạm ngưỡng thấp) |
| 03 | Crust, Mantle, Core | Crust | Mantle | Core |
| 04 | Volcano, Magma, New rock, Old volcanoes | Volcano | Magma | New rock |
| 05 | Plates, Earthquake, Tsunami, With a grown-up | Plates | Earthquake | Tsunami |
Bài 01 ý 2 → Globe chỉ hơn Land/Water 1 điểm (2, 2, 3). ios-dev đối chiếu `KeyPointPicturesTests`.

**`terms` (K14 máy, trần 3), trước (SK-128) → sau:** 01: 3 → 3 (globe, surface, model) · 02: 2 → 2 · 03: **7 → 5** (crust, mantle, core, yolk, eggshell) · 04: 7 → 3 (volcano, lava, magma) · 05: 2 → 2. Bài 03 vượt 3: phần vượt (`yolk`, `eggshell`) là nhãn thẻ Chơi so sánh quả trứng, content-editor đã ghi lý do ở dòng tự chấm; báo riêng cho pm/tester xác nhận theo tiêu chí "phần vượt chỉ là từ so sánh đời thường".

**Cảnh báo, trước → sau:** `rubric_axis_question` 5 → 0 · `rubric_lead_sentence` 4 → 3 · `rubric_term_ceiling` 2 → 1 (bài 03). `rubric_lead_sentence` còn: 02:135 ("Very big areas of land are called continents." ô đầu), 03:159 ("…the crust."), 04:153 ("Hot melted rock, lava, flows out of a volcano."): K1 ô đầu có thuật ngữ mới dạng định nghĩa; content-editor cân nhắc.

**Ước lượng clip mới (so chuỗi Spoken với HEAD, cận trên):** EN ≈ 106, VI ≈ 105 (tổng 553 EN / 549 VI). Theo cache hiện có: 111 EN / 112 VI chưa có.

### designer 07/12 (lô 1, hình): file chọn ảnh Bề mặt Trái Đất sau viết lại, một ảnh thay

Chạy trên bản chép ở scratchpad (cache chép, md và file chọn ảnh chép, `ids`, `images fetch`, `images check`; không ghi vào `content/.images`, không build/tts). Đối chiếu khoá md với file chọn ảnh bằng `imageRefs`.

**File chọn ảnh đã sửa** (`content/images/discoverer/be-mat-trai-dat/`):
- `dat-va-nuoc-tren-trai-dat.json`: thêm `q2.q2_ball`. **Không dùng `same_as w1.w1_ball`** như brief: `w1_ball` là hình ghép 5:2 (1024×410, đệm hai bên cho ô lựa chọn ngang); đặt vào thẻ từ 1:1 thì `images check` báo **lệch ×2,5** (mất ~60% ảnh), và còn trùng ảnh với lựa chọn `w1_ball` ở câu khác (luật 7 `option_and_card`). Thay bằng ảnh **chép nguyên** `q2.q2_sphere` của Discoverer `he-mat-troi/trai-dat-tu-quay-ngay-va-dem` (quả bóng cao su đen trên cỏ, Commons "Slam ball with black rubber exterior", JaredMcKenzie, CC0, giữ crop và credit; không chữ, không logo): lệch khung 0, và là ảnh khác `w1_ball` nên hết dòng `option_and_card` giữa hai câu. Mục `q2.q2_cloud` giữ (vì `am-thanh-quanh-ta/02`, `anh-sang-bong-va-cau-vong/08` còn "Dùng lại hình `q2_cloud`").
- `ben-trong-trai-dat.json`: bỏ `vocab.layer`, `vocab.melt` (hai ảnh riêng, chỉ bài này dùng: bánh lapis, ngọn nến; grep không bài nào trỏ).
- `nui-lua.json`: bỏ `q2.q2_ash`, `vocab.erupt`, `vocab.ash`, `vocab.extinct`, `vocab.crater` (đều `same_as` trong bài; `q4_ash`, `explore_erupt`, `tray_island_crater` còn nguyên và còn chỗ dùng); thêm `q2.q2_water` (`same_as q5.q5_water`), `vocab.cool` (`same_as learn.explore.explore_new_rock`), `vocab.island` (`same_as tray.tray_island_crater`).

**Kết quả.** Đối chiếu khoá: 5 bài **thiếu 0 ở bài 1, 3, 4, 5** (bài 1 từng thiếu `q2_ball`, bài 4 thiếu `q2_water`, `cool`, `island`: đã thêm), **không còn con trỏ chết** (không `vocab.layer/melt/erupt/crater/ash/extinct`, `q2_ash` còn trong file chọn ảnh). `images fetch`: 5 file, 0 lỗi, 0 tải mới. **`images check`: lệch khung 0 · `image_small` 7 · `image_reused` 30** (places_in_lesson 8, option_and_card 10, twice_in_run 12). Các số này **đã có ở HEAD, không phải do lô viết lại** (tôi chạy cùng lệnh trước khi sửa: `image_small` 7, `image_reused` 29): cạnh dài < 600 px ở bài 3 (`w2`, `w2_shape`, `q1`), bài 4 (`w1`, `tray_not_volcano`, `tray_red_soil`), bài 1 `q3_pond` (cũ); twice_in_run bài 1 (`sea` 4 lần, `lake`, `land`), bài 2 (`islands`, `atlantic`, `asia`, `arctic`), bài 5 (`rain`, `waves`)…
- Một dòng thay một dòng: bài 4 `q2.q2_water` ↔ `q5.q5_water` (option_and_card) thay cho `q2_ash` ↔ `q4_ash`; cùng kiểu với `q2_lava` ↔ `q4_slope`, `q2_magma` ↔ `q4_underground` đã có ở bài này. Luật 7 chưa đạt ở ba thẻ q2 bài 4; muốn hết thì q2 cần ảnh nước khác với `q5_water` (đề xuất dưới).
- `cool` (`explore_new_rock`): ba chỗ (ô Học, `q5_land`, từ `cool`) = tối đa ba; `island` (`tray_island_crater`): hai chỗ (thẻ Chơi, từ). Không phá `places_in_lesson`.
- Bài 2 (`cac-chau-luc-va-dai-duong`) thiếu `learn.explore.explore_vietnam` và `tray.tray_countries` trong file chọn ảnh: **có từ HEAD** (bản đồ Việt Nam chờ duyệt pháp lý; ảnh cờ chờ người kiểm từng lá), không phải lô này.

**Đề xuất.**
- → content-editor: `q2_ball` ở bài 1 sửa `image.brief` thành "[ảnh] Chép nguyên ảnh `q2_sphere` của Discoverer bài `he-mat-troi/trai-dat-tu-quay-ngay-va-dem`, giữ crop và credit (quả bóng cao su đen trên cỏ)" và `alt` EN/VI giữ hoặc đổi sang "A black rubber ball on grass" / "Quả bóng cao su đen trên cỏ" (alt hiện "A round ball" vẫn đúng); sửa dòng "Đổi một chỗ ảnh" ở Ghi chú cho hoạ sĩ.
- → content-editor (tuỳ chọn, bài 4): nếu muốn hết dòng `option_and_card` của `q2_water`, đổi thẻ nước sang ảnh khác `q5_water` (cần ảnh CC0 nước khác, hoặc chép một ảnh nước ở bài 1 như `q1_lake`; khi đó `alt` và `brief` đổi). Không bắt buộc: cùng kiểu với `q2_lava`, `q2_magma`.
- → dev: `images fetch` cho `content/images/discoverer/be-mat-trai-dat` trước khi `build` (ảnh `q2_ball` mới chép từ mục có sẵn nên dùng lại cache, 0 tải mới; hình mới của Scientist xem SK-130).

### content-editor vòng 2 (07/12, nháp AI, chưa người duyệt)

- `01-dat-va-nuoc-tren-trai-dat.md` `q2_ball`: brief thành "Dùng lại hình `q2_sphere` ở bài `he-mat-troi/trai-dat-tu-quay-ngay-va-dem`"; alt đổi theo ("A round black rubber ball" / "Quả bóng cao su đen tròn"); sửa dòng "Đổi một chỗ ảnh" ở Ghi chú cho hoạ sĩ.
- `04-nui-lua.md` `q2_water`: đổi sang `explore_water` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (sông đổ ra biển nhìn từ trên cao; bài 4 không dùng ảnh này, khác `q5_water`). Alt đổi thành "A river flowing into the sea" / "Dòng sông chảy ra biển" (giống alt gốc). `explore_water` nay ba chỗ (ô Học, q1 bài 1, q2 bài 4), đúng trần. → designer: trỏ `q2.q2_water` bài 4 `same_as` mục `learn.explore.explore_water` của bài 1 (hoặc chép nếu `same_as` không bắc qua bài), bỏ `same_as q5.q5_water`; ghi dòng mới ở `01` mục "Dùng lại trong bài" cho `explore_water`.
- `rubric_lead_sentence` ô đầu bài 2, 3, 4: giữ chữ, thêm dòng `>` lý do (K1: câu mở bằng điều bé quen, tên mới đứng cuối sau phần tả; ở bài 3 và 4 câu chính cũng là ý chính một nên đổi sẽ phá ghép ý chính).
- Bài 3: dòng tự chấm K14 thêm "(pm 07/12 nhận)" cho "Eggshell", "Egg yolk".
- Không đổi `id`, `version`, không sửa file chọn ảnh. Câu đầu đoạn đọc: không đổi (Discoverer #1 không có đoạn đọc).
- Chưa chắc: ghi `>` ở ô đầu là lập luận, nếu máy vẫn báo `rubric_lead_sentence` thì cần pm cho phép miễn (cảnh báo, không phải lỗi).

### designer vòng 2 (07/12): `q2_water` bài 4

- `nui-lua.json`: `q2.q2_water` đổi từ `same_as q5.q5_water` sang `same_as learn.explore.explore_water`, `lesson be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (`same_as` bắc qua bài được, không phải chép). Không sửa file nào khác của chủ đề này ở vòng 2.
- `images fetch` Bề mặt Trái Đất: 5 file · 81 ảnh · 0 tải mới · 0 lỗi. `images check`: lệch khung 0 · `image_small` 7 · `image_reused` 29 (`places_in_lesson` 8, `option_and_card` 9, `twice_in_run` 12). So với cuối lô 1 (7 và 30; `option_and_card` 10): giảm một dòng `option_and_card` (q2_water hết trùng q5_water), `image_small` giữ 7 (đã có ở HEAD). `image_reused` 29 bằng HEAD. Không con trỏ chết; `validate` chủ đề 0 lỗi, không cảnh báo ảnh. Khoá md thiếu trong file chọn ảnh: không (không tính `explore_vietnam`, `tray_countries`, chờ Duy pháp lý).
- → content-editor: dòng mới ở `01` mục "Dùng lại trong bài" cho `explore_water` (q2 bài 4) là chữ trong md, vùng của bạn; tôi không sửa. `explore_water` nay ba chỗ, đúng trần.

### dev pha B (07/12; TTS, build, check-pack; swap lúc bắt đầu 14,25 / 15 GB, free 1,1 GB (cuối lượt 13,2 / 14 GB, free 1,1 GB); chạy tuần tự, không song song)

**Bước 2-3 (kiểm lại):** `ids` 0 id mới. `validate` toàn kho: **0 lỗi**. `validate content/discoverer/be-mat-trai-dat --min-app-version 0.4.0`: 0 lỗi, 15 cảnh báo; `--key-points`: **0 `key_point_picture`**. `terms`: bài 01..05 = 3, 2, 3, 3, 2 (trần 3, 0 bài vượt). Bài 03 từ 5 xuống 3 sau khi thêm `eggshell`, `yolk` vào `non-concept-words-en.txt` (SK-128; "egg white" là egg + white, từ thường, máy không đếm). Bài 02 nay đếm continents, antarctica.
Cảnh báo cuối (trước SK-128 → sau): `rubric_axis_question` 5 → 0 · `rubric_term_ceiling` 2 → 0 · `rubric_lead_sentence` 4 → 3 (02:135, 03:159, 04:153: ô đầu có từ mới dạng định nghĩa; content-editor đã ghi `>` lý do nhưng máy vẫn báo, cần pm cho phép miễn, là cảnh báo không phải lỗi). Còn lại: `md_needs_check` 6, `hint_too_long` 2, `age_words_en` 2, `topic_play_repeat` 1, `topic_format_unused` 1 (order_sequence).
Bảng ghép ý chính cuối cùng (ý 1, 2, 3 → ô Học; sát ngưỡng đánh dấu *):
| Bài | ý 1 | ý 2 | ý 3 |
| --- | --- | --- | --- |
| 01 | Land (5) | Globe (3; Land và Water 2)* | Water (4) |
| 02 | Continents (5) | Oceans (6) | More continents (2)* |
| 03 | Crust (5) | Mantle (4) | Core (4) |
| 04 | Volcano (6) | Magma (5) | New rock (6) |
| 05 | Plates (7) | Earthquake (6) | Tsunami (6) |

**Bước 4 (TTS, như SK-130):**
- EN: **104 clip mới** (553 khác nhau, dùng lại 449), 2 phút 6 s.
- VI: **105 clip mới** (549 khác nhau, dùng lại 444), 16 phút 29 s (tự kiểm 14 phút 52 s). Tự kiểm: bị đánh dấu lần đầu 32, đổi seed 10, **còn đánh dấu 19 trong cả chủ đề; trong 105 clip mới: 7 còn cờ (toàn `asr`)**; 12 cờ thuộc clip cũ. Báo cáo (ngoài git): `content/.audio/report-be-mat-trai-dat-01_02_03_04_05-vi.json` (EN: `…-01_02_03_04_05.json`).

**Bước 5-6 (build, check-pack, một lượt chung hai chủ đề):**
- Lệnh (từ gốc repo, bash): `build $(find content/.build/tts/{explorer,discoverer,scientist} -name '*.json' | sort) --min-app-version 0.4.0 --require-lang en,vi --out content/.build/pack` rồi cùng lệnh với `--split --out content/.build/pack-split`. Exit 0 cả hai. (Lỗi nhỏ lúc đầu: gọi trong zsh không tách chuỗi file nên exit 1, không ghi gì; chạy lại bằng bash.)
- `version` chủ đề: `be-mat-trai-dat` `811213abafcb` → **`e92d2aeb600e`**; `cac-vi-sao-va-vu-tru` `d54866425c7c` → **`03a59e1a943d`**. 34 chủ đề, `min_app_version` 0.4.0.
- `content_version`: gói phẳng `1aabbff1478e` → **`2e2a56aee253`**; gói tách (bundle và remote giống từng byte) `cd3486848d32` → **`87ba87c869d2`**. Asset trong manifest 55038 → **55077** (+39); 5659 ảnh WebP.
- Đường dẫn: gói phẳng `content/.build/pack` (manifest `catalog/v1/manifest.json`); `content/.build/pack-split/bundle` (6603 file, 4 chủ đề đóng sẵn gồm `be-mat-trai-dat`, 86 000 KB trên đĩa) và `content/.build/pack-split/remote`; cây R2 giả `content/.build/r2-dryrun` tạo lại bằng `publish --dry-run --out-dir content/.build/r2-dryrun --pack content/.build/pack-split` (không `.env`, không gọi mạng, 55146 file 480,2 MB, manifest giống remote).
- `check-pack.sh` gói phẳng (`CHECK_PACK_IMAGE_COUNT=5659`): **exit 0**; `check-pack.sh pack-split/remote`: **exit 0**; `check-bundle.sh pack-split`: **exit 0** (bundle/ đúng tập mong đợi, 6603 file, sha256 khớp, không chủ đề tải về lọt vào).
- Chưa chạy `npm test` toàn bộ (chỉ `test/terms.test.ts` 13 pass); không đụng `apps/ios`, không publish, không R2.

### ios-dev 07/12 (chi tiết và lệnh tester chung ở SK-130, mục "ios-dev 07/12")

- `KeyPointPicturesTests`: năm bài chủ đề này chạy lại trên gói `2e2a56aee253`, **không dòng nào đổi** (`dat-va-nuoc-tren-trai-dat`, `cac-chau-luc-va-dai-duong` giữ [1, 3, 2]; bài 3, 4, 5 giữ 1, 2, 3, không vào bảng); khớp bảng "dev pha B". Ô sát ngưỡng: bài 1 ý 2 → Globe {small, copy, earth} (Land, Water 2 từ); bài 2 ý 3 → More continents {seven, continent}.
- Không test nào ghi cứng chữ, key (`q2_cloud`, `q2_ash`, `layer`, `melt`, `erupt`, `crater`, `ash`, `extinct`…) hay version của chủ đề này; `LessonFixture`, `BundledContentTests`, `ContentPackTests`, `SK047FlowUITests`, `SK054ChoiceVoiceOverUITests`, `SK117DiscovererPlayUITests`, `SK124DownloadUITests` đọc từ gói. Bài 1 giữ cấu trúc (w1 single, w2 tf; q1 single, q2 bank, q3 multi, q4–q5 single, q6 tf), tên chủ đề và bài giữ, 5 bài.
- Test thêm: `SK117DiscovererPlayUITests.testEarthLesson3StackToReward` (bài 3 `stack`) và `testEarthLesson4BasketsToReward` (bài 4 hai giỏ, q2 `q2_water`, q4 `multi_choice`), Khởi động → Thưởng.
- Build lại app: `build-for-testing` xanh, app nhúng `pack-split/bundle` `87ba87c869d2` (`be-mat-trai-dat` `e92d2aeb600e`), nên `BundledContentTests` chạy trên bundle mới. Chưa chạy test (tester một lượt).

### tester 07/12 (KHÔNG ĐẠT một tiêu chí nặng; không commit; → content-editor / pm)
- **Lỗi chặn (K8, tiêu chí nặng), `content/discoverer/be-mat-trai-dat/04-nui-lua.md` dòng 24–25, ý chính 2:** `2.en: Under the ground, the same rock is called magma.` · `2.vi: Dưới lòng đất, loại đá ấy gọi là mác-ma.` Rubric K8 (learning-philosophy mục 6.2): ý không có dạng "X là / nhờ / gọi là <thuật ngữ>" làm phần chính; phép thử che thuật ngữ: "Under the ground, the same rock is called ___" chỉ còn một điều rất ít bé nhận được, phần chính là cái tên. Bước tái hiện: đọc `## Ý chính` bài 04, che "magma". Mong đợi: ý còn một điều bé hiểu. Thực tế: chỉ còn "đá ấy dưới đất". Cùng câu là câu chính ô `explore_magma` (04:~167) nên sửa một lần ở cả hai chỗ. Hướng (chưa phải chữ chốt): "Under the ground, hot melted rock waits to come out. We call it magma." · "Dưới lòng đất, đá nóng chảy chờ trào ra. Ta gọi nó là mác-ma." (ý chính 1 `Hot melted rock, lava, flows out` vẫn đạt vì che "lava" còn nguyên ý). Sửa xong thì: TTS lại hai câu EN/VI, build lại gói, chạy lại `validate --key-points` (ý 2 ghép ô Magma). Nếu pm cho rằng đây là biên giới chấp nhận được thì ghi miễn vào Quyết định đã ghi; tester không tự miễn tiêu chí nặng.
- **Chấm lại 04 (Discoverer):** K1 đạt (ô đầu được pm miễn; ô 2–4 mở bằng điều quen), K2, K3 đạt (nhãn Volcano; lava sau lời tả), K4 đạt (sáp nến, kem đánh răn, sáp nến cứng lại), K5 đạt (câu hỏi trục 04:135, ví dụ "so, where does it come from?" và "so, what happens outside?"), K6 đạt (câu chính ≤ 9 từ), **K8 TRƯỢT (trên)**, K9 đạt, K10 đạt (q5 ô New rock; q3 ô Magma; q6 ô Old volcanoes), K11 đạt, K12 đạt, K13 đạt, K14 = 3 (volcano, magma, lava), K15 đạt (góp ý: ô `explore_vietnam` có 4 ví dụ, nên ≤ 3, 04:~190; "red soil from lava rock" thêm một sự kiện), K16 đạt (không số). DOK q1–q6 = 1,1,2,2,2,3 (2·3·1 đúng), 1 câu misconception (q6).
- **Chấm lại 02:** 16/16 **đạt** (không trượt nặng): ý chính 1, 2 qua phép che ("Earth has very big areas of land"); câu hỏi trục 02:`Where is our home…`; ô đầu được pm miễn K1; so sánh "each holds many countries", "a ship needs days to cross one". Góp ý nhẹ: K13 q1 `explanation_correct` "Oceans are very big and salty. Whales swim in them." nhắc lại định nghĩa, chưa có "vì sao"; q3 `explanation_correct` chỉ nói Arctic dù ba đáp án đúng; K15 ô Vietnam 4 ví dụ (G5).
- **id/version:** chỉ 6 id báo bỏ bị xoá (bài 3 `86cd7d09…`, `2da0d230…`; bài 4 `bb73d7a1…`, `e2655023…`, `d6c349e7…`, `c0bb6ee1…`), thêm 2 id mới bài 4 (`835c9062…`, `46b0e39a…`); không id cũ nào đổi giá trị. `version` 1 → 2 đúng: bài 01 q2; bài 04 q2, q4 (và không câu nào khác).
- **Ảnh:** `q2_ball` (bài 01): Wikimedia Commons "Slam ball with black rubber exterior", tác giả JaredMcKenzie, CC0 1.0, có `crop` và credit trong `content/images/discoverer/be-mat-trai-dat/dat-va-nuoc-tren-trai-dat.json` (chưa mở lại trang Commons để xác nhận giấy phép, offline); `q2_water`, `vocab.cool`, `vocab.island` dùng `same_as` ảnh có sẵn. Không ảnh mới tự vẽ, không AI.
- **Máy:** `validate` chủ đề 0 lỗi (17 cảnh báo; `rubric_lead_sentence` 3 đã được pm miễn; `rubric_axis_question` 0); `terms` K14 3·2·3·3·2 (không bài nào > 3); 5/5 bài có tự chấm và câu hỏi trục.
- **Simulator** (iPhone 16, gói `2e2a56aee253`): `SK117DiscovererPlayUITests` `testEarthLesson3StackToReward`, `testEarthLesson4BasketsToReward` (kéo thẻ vào giỏ, qua cả 4 file sửa dở của Duy: xanh), `testEveryBatch4LessonOpensItsPlay` pass; `LessonUITests` `testGoldenPathAllRight`, `testCloseButtonKeepsTheAttempt` (thẻ sai `q2_ball`) pass; `SK054ChoiceVoiceOverUITests/testDiscovererQuestionPictureHidden` pass; `SK124DownloadUITests` 3 pass, `testDownloadThenOpen` bỏ qua (không bật server 8765). Mọi test liên quan chữ Discoverer #1 xanh.
- Không kiểm: nghe clip, chuyên môn `[CẦN KIỂM]`, `tts`/`build`/`check-pack` (dev chạy). Tiêu chí 1 (5/5 tự chấm + chấm lại 2 bài) và 6 (tts/build) **chưa tick**: tiêu chí 1 vì K8 bài 04; 6 vì tester không chạy lại, và sửa ý chính 2 phải TTS/build lại.
- Kết luận: **chưa đạt, không commit SK-131** (chờ content-editor sửa 04:24–25 và 04 `explore_magma`, dev chạy lại TTS + build + `check-pack`, tester kiểm lại bài 04 bằng grep + `validate --key-points`; không cần chạy lại simulator nếu chỉ đổi chữ hai câu này).

### content-editor vòng 3 (07/12, nháp AI; chữ đổi, không đụng `id`, không tăng `version`, không chạy lệnh)
- **04 ý chính 2 (04:24–25) và câu chính ô `explore_magma` (04:~167), cùng chữ:**
  - EN cũ "Under the ground, the same rock is called magma." → mới "Deep under the ground, hot melted rock waits. We call it magma." (hai câu, 8 và 4 từ).
  - VI cũ "Dưới lòng đất, loại đá ấy gọi là mác-ma." → mới "Sâu dưới đất, đá nóng chảy chờ trào ra. Ta gọi nó là mác-ma." (lời kể, 9 và 5 tiếng).
  - Che "magma": còn "Deep under the ground, hot melted rock waits" (điều bé hiểu); tên đứng sau, một thuật ngữ (K8, K3).
  - Vì sao ý 2 vẫn ghép về ô Magma (đếm tay, chưa chạy máy): ý và nhãn + câu chính của ô Magma cùng chữ, chung ít nhất bảy từ nội dung (deep, under, ground, hot, melted, rock, waits, call, magma). Ô Volcano chỉ chung hot, melted, rock (3); ô New rock chỉ chung rock (1); ô Old volcanoes không đáng kể. Ý 1 vẫn ghép Volcano (cả câu trùng) hơn Magma (hot melted rock, 3 từ); ý 3 vẫn ghép New rock. `validate --key-points` xác nhận giúp.
  - Dòng tự chấm 04 sửa ý hai; thêm ghi chú vòng 3 ở ô Magma. Số K1–K16 không đổi (K14 vẫn 3).
- **02 q1 `explanation_correct` (02:~401):** EN cũ "Oceans are very big and salty. Whales swim in them." → mới "Oceans are salty water, so whales can swim in them."; VI cũ "Đại dương rất rộng lớn và mặn. Cá voi bơi trong đó." → mới "Đại dương là nước mặn, nên cá voi bơi được trong đó."
- **02 q3 `explanation_correct` (02:~498):** EN cũ "The Arctic Ocean is water with floating ice." → mới "All three are big, salty water, so they are oceans."; VI cũ "Bắc Băng Dương là nước, có băng trôi bên trên." → mới "Cả ba đều là nước mặn rộng lớn, nên đều là đại dương." (nói cả ba đáp án đúng, có lý do; không chép câu chính ô). `explanation_wrong` giữ.
- **Cho dev, tester:** chạy lại `tts` EN + VI cho ý chính 2 và câu ô `explore_magma` (bài 04), `explanation_correct` q1, q3 (bài 02); build, `check-pack`; tester kiểm bài 04 bằng grep + `validate --key-points`. Dòng tự chấm 02 thêm ghi chú vòng 3 (vẫn 0/16 trượt).
- **Còn thấy:** K15 góp ý của tester (ô `explore_vietnam` bài 04 và bài 02 có 4 ví dụ) chưa sửa, vì ngoài danh sách vòng này; pm quyết.

### dev vòng 3 (07/12; TTS + build + check-pack sau khi đổi chữ 4 chỗ; swap đầu lượt 14,8 / 16 GB, free 1,5 GB; chạy tuần tự)

- **Bước 2 (kiểm):** `validate` toàn kho **0 lỗi** (273 md, 1401 cảnh báo). `validate content/discoverer/be-mat-trai-dat --min-app-version 0.4.0 --key-points`: 0 lỗi, 15 cảnh báo (không thêm so với pha B), **0 `key_point_picture`**. `terms`: bài 01..05 = 3, 2, 3, 3, 2, 0 bài vượt trần.
- **Bảng ghép bài 04 (ý → ô, điểm theo ô [Volcano, Magma, New rock, Old volcanoes]):** ý 1 → Volcano (6; [6, 3, 2, 1]) · **ý 2 → Magma (8; [3, 8, 1, 0])** · ý 3 → New rock (6; [2, 1, 6, 0]). Ý 2 vẫn về Magma, điểm 5 → 8 (chữ mới có deep, ground, hot, melt, rock, wait, call, magma). Bài 01, 02, 03, 05 không đổi so với pha B (01: Land 5 · Globe 3 · Water 4; 02: Continents 5 · Oceans 6 · More continents 2; 03: Crust 5 · Mantle 4 · Core 4; 05: Plates 7 · Earthquake 6 · Tsunami 6).
- **Bước 3 (TTS, `import` lại rồi `tts --no-review`):** EN **3 clip mới** (550 dùng lại): "Oceans are salty water, so whales can swim in them.", "All three are big, salty water, so they are oceans.", "Deep under the ground, hot melted rock waits. We call it magma." VI **3 clip mới** (546 dùng lại): "Đại dương là nước mặn, nên cá voi bơi được trong đó.", "Cả ba đều là nước mặn rộng lớn, nên đều là đại dương.", "Sâu dưới đất, đá nóng chảy chờ trào ra. Ta gọi nó là mác-ma." (ý chính 2 và câu ô `explore_magma` dùng chung một clip.) Tự kiểm VI: cờ lần đầu 19 (cả chủ đề), **trong 3 clip mới 1 còn cờ `asr`**: câu mác-ma, thử thêm 4 seed vẫn vậy, giữ biến thể 0; máy nghe "…chờ trời/chào ra ta gọi nó là mát ma" (đọc "mác-ma" thành "mát ma", "trào" thành "chào"). 18 cờ còn lại là clip đã có từ trước lượt này (gồm cờ của pha B, không đổi). Cần người nghe câu mác-ma (vào `docs/cho-duy.md` mục 8, pm).
- **Bước 4-5 (build, check-pack):** lệnh như pha B (bash, `--min-app-version 0.4.0 --require-lang en,vi`; phẳng `--out content/.build/pack`, tách `--split --out content/.build/pack-split`), `publish --dry-run --out-dir content/.build/r2-dryrun --pack content/.build/pack-split` (55146 file, 480,2 MB, không mạng). Exit: build phẳng 0, build tách 0, dry-run 0, **`check-pack.sh` phẳng (`CHECK_PACK_IMAGE_COUNT=5659`) 0**, **`check-pack.sh pack-split/remote` 0**, **`check-bundle.sh pack-split` 0** (bundle 86 008 KB trên đĩa, 0 chủ đề tải về lọt vào).
- **`content_version`:** gói phẳng `2e2a56aee253` → **`be8983b93a53`**; gói tách (bundle và remote giống nhau) `87ba87c869d2` → **`33818473a2de`**. `version` chủ đề `be-mat-trai-dat`: `e92d2aeb600e` → **`66d2c8c5b181`**. 34 chủ đề.
- **Cho ios-dev / tester:** bundle đổi nên cần build lại app trước `BundledContentTests`; không đổi cấu trúc, id, key hay chữ ký nào. Không chạy `npm test`, simulator, Xcode; không publish, không R2, không commit.

### tester vòng 3 (07/12; chỉ đọc + chạy `content-cli`, không simulator)
- **K8 bài 04 ý chính 2** (04:24-25) và câu ô `explore_magma` (04:171-172): "Deep under the ground, hot melted rock waits. We call it magma." (8 và 4 từ, 2 câu, mỗi câu <= 10 từ). Che "magma" vẫn còn ý bé hiểu; tên đứng sau, không phải phần chính. **Đạt.** Bài 02 q1, q3 `explanation_correct` (02:401, 02:498) nay có lý do ("so ..."). **Đạt K13.**
- `validate content`: 0 lỗi (273 md, 1401 cảnh báo). `validate be-mat-trai-dat --min-app-version 0.4.0 --key-points`: 0 `key_point_picture`; ý 2 -> Magma 8 điểm [3, 8, 1, 0]. `terms`: 3, 2, 3, 3, 2, 0 bài vượt trần.
- `git diff -U0 HEAD | grep '^[-+]id:'`: đúng 6 id bỏ + 2 id mới đã báo, không id nào khác.
- **Giới hạn:** không chạy lại simulator. Lượt simulator trước chạy trên gói `2e2a56aee253`; gói nay `be8983b93a53` (khác 3 câu chữ: bài 04 ý 2/ô Magma, bài 02 q1, q3). Bundle đổi chữ nên `BundledContentTests` và UI test sẽ chạy lại ở lượt build app kế (ios-dev).
- Không kiểm: nghe clip (cờ ASR "mác-ma" ở cho-duy mục 8), `[CẦN KIỂM]`, chạy lại tts/build/check-pack (tin báo cáo dev vòng 3).
- Kết luận: **đạt, commit.** Còn góp ý K15 (4 ví dụ ở `explore_vietnam` bài 04 và bài 02) -> pm quyết.
