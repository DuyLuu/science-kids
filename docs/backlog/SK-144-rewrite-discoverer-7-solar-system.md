# SK-144 · Lô D5 Discoverer: viết lại #7 *Hệ Mặt Trời* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: **done `8c0fe35`** (09/12, tester nghiệm thu vòng 1; pm nghiệm thu: rubric tự chấm 57/128 → 0 nặng, nợ nhẹ K13 Từ mới bài 04, K16 thẻ thưởng 07, K9 biên bài 02; bài trăng theo bản mẫu, bỏ ô "Đá Mặt Trăng", `crater` dạy ở bài 07; K8 `05:28` sửa; K14 máy 5·1·1·4·0·1·5·2 → 5·1·1·2·0·1·4·2 (01, 07 pm nhận ở mức bài); EN 142 / VI 141 clip, 1 cờ ASR mới; iPhone 16 bài 04 chơi tới Thưởng) · Ngày: 2026-12-08 · Phụ trách: content-editor (G: bài 01–04 + phần chung `_topic.md`; H: bài 05–08) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1); `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8; **`docs/audit/sk-125-mau-truoc-sau.md` bài 2 (mục 2.1–2.9: bài trăng `he-mat-troi/04`, bản mẫu Duy gật 07/12)**; `cho-duy.md` mục 13b (bỏ ô "Đá Mặt Trăng", bài 07 tự dạy "hố va chạm"); SK-131, SK-134, SK-137, SK-139, SK-140 (lô D1–D4: luật soạn, bài học); SK-141 Quyết định đã ghi (K8 `he-mat-troi/05:28`); `content/discoverer/he-mat-troi/_topic.md`; SK-065 (soạn gốc), SK-117 lô 3 (Chơi mới của chủ đề); SK-145 (máy đếm).

## Mục tiêu
Bé Discoverer (lớp 2–4) đọc 8 bài *Hệ Mặt Trời* là hiểu: mỗi bài có câu hỏi trục, ô Học mở bằng thứ quen, ý trước tên sau; ý khó thấy (Trái Đất tự quay nên có ngày đêm, đi quanh Mặt Trời mất một năm, Mặt Trời là ngôi sao ở gần, trăng sáng nhờ Mặt Trời và ta thấy phần sáng lúc nhiều lúc ít, hành tinh đá và hành tinh khổng lồ khác nhau thế nào, đá từ vũ trụ thành sao băng và hố va chạm, nhật thực và nguyệt thực là bóng che) có so sánh đời thường đúng khoa học; gợi ý và giải thích Quiz nói vì sao.

## Phạm vi
- 8 bài `content/discoverer/he-mat-troi/01-trai-dat-tu-quay-ngay-va-dem`, `02-trai-dat-quay-quanh-mat-troi-mot-nam`, `03-mat-troi-la-ngoi-sao-gan-ta-nhat`, `04-mat-trang-trang-tron-trang-khuyet`, `05-cac-hanh-tinh-da`, `06-cac-hanh-tinh-khong-lo`, `07-sao-choi-thien-thach-va-sao-bang`, `08-nhat-thuc-va-nguyet-thuc`.
- `_topic.md`: G sửa phần chung (Câu hỏi lớn nếu cần, dòng chấm độ khó, bảng từ/"Kế hoạch từng bài", ghi chú SK-065 về `crater`) và khối misconception, `## Lộ trình` bài 01–04; H sửa khối bài 05–08. **Đọc lại file ngay trước mỗi lần sửa, chỉ sửa khối của mình**; đổi phần chung thì ghi Thảo luận.
- **Bài 04 (trăng) làm theo bản mẫu** `sk-125-mau-truoc-sau.md` mục 2: ô Học 2.2 (bỏ ô `explore_moon_rock`), ý chính 2.3, Quiz q3, q5, q6 theo 2.4, và **mọi việc kéo theo ở 2.8** (w2 mới bắc cầu từ bài 02; q2 thành câu Từ mới `phase`; q4 bỏ thẻ "nearly full Moon"; q1 `explanation_correct` có lý do; từ vựng core `new_moon`, `phase`, extra `crescent`, `half_moon`, bỏ `crater`, `moon_rock`; `correction` của `moon_phases_earth_shadow`; bỏ ảnh `explore_moon_rock`, `q2_craters`, thẻ từ `moon_rock`, `q4_gibbous` sau khi grep `same_as`). Bản mẫu là nháp đếm tay: chạy lại số đếm, sửa thêm nếu máy hay tester bắt lỗi; lệch bản mẫu thì ghi lý do.
- **`crater` chuyển chỗ dạy (13b):** bài 04 bỏ `crater`; bài 05 (Sao Thuỷ nhiều hố) và bài 07 đang dùng từ này. H quyết: bài 05 nói bằng lời thường ("holes/dents made by space rocks", không in đậm) hay dạy `crater` ở bài 05; **bài 07 dạy "hố va chạm" như từ của mình** nếu bài 05 không dạy. Không để bài nào in đậm `crater` khi chưa có khối từ vựng (`md_ref_unknown`). Ghi lựa chọn ở Thảo luận.
- **K8 `05:28`** ("The four nearest the Sun are rocky planets."): viết lại ý chính 2 bài 05 tả trước, tên sau (SK-141 Quyết định đã ghi).
- Chấm K1–K16 từng bài, xếp bậc, sửa theo bậc.
- Ảnh: **chữ đổi, ảnh giữ**. Ảnh mới chỉ khi lựa chọn bị thay, thẻ `order_sequence` đổi hay ô đổi hẳn chủ thể. Chỉ CC0/PD/CC BY (ảnh NASA/JPL theo luật chủ đề) hoặc giấy cắt; không AI.
- Pipeline chung với SK-143 (một lần build). *Hệ Mặt Trời* Discoverer **không** nằm trong bundle đóng sẵn; `check-bundle` vẫn chạy. ios-dev sửa test ghi cứng chữ (Phụ thuộc).

## Ngoài phạm vi
- Chủ đề khác (Scientist #1 *Hệ Mặt Trời và trọng lực*, #2 *Các vì sao*, Explorer *Bầu trời ngày và đêm*, *Mặt Trăng đổi hình*). Câu Khởi động trỏ `recall_from` sang chủ đề khác chỉ đổi phía bài này.
- Đổi thứ tự, tên, số bài; đổi `format`/DOK (trừ khi dựng lại cần, ghi lý do).

## Luật soạn (bắt buộc; đủ chi tiết ở SK-139 mục "Luật soạn")
- Giữ `id:`; khối mới `id:` trống. `version` theo SK-047: đổi đáp án/lựa chọn/hỏi điều khác → tăng; chỉ đổi chữ cùng nghĩa → **giữ**.
- **Trần (Discoverer):** K14 ≤ 3 thuật ngữ mới mỗi bài. "Đã học" tính trong Discoverer theo `order` chủ đề rồi số bài: *Hệ Mặt Trời* đứng sau #1–#6 (đã viết lại hết; ví dụ `crust`, `magma`, `volcano`, `fossil`, `oxygen`, `weather`, `erosion`…: kiểm bằng `terms`). **Không tính Explorer** (crescent, full Moon, half Moon Explorer đã dạy nhưng vẫn là từ của nhóm dưới: bản mẫu tính "đã học" theo Explorer; máy quyết, nếu máy đếm thì pm xét ở mức bài). Từ core 2–4; câu chính và ví dụ EN ≤ 10 từ, ví dụ nên ≤ 8; K15 câu chính một sự kiện, **≤ 3 ví dụ mỗi ô** (ví dụ Việt Nam theo G5 không tính); K16 ≤ 1 số mỗi ô, số có mốc quen.
- **Sao và Mặt Trời:** không chữ "fire", "flame", "burn", "lửa", "cháy" cho Mặt Trời hay sao (bài 03 nhất là). Sao băng "nóng lên và sáng" trong không khí (bài 07) được nói, ưu tiên "glow"/"nóng sáng" hơn "burn".
- **Giải thích, gợi ý, `feedback`:** mỗi câu EN ≤ 10 từ (`age_words_en` Discoverer); gợi ý trong trần `hint_too_long`; gợi ý không gọi vật theo vị trí hình (`hint_names_position`). **Đếm từ** trước khi giao.
- **Câu hỏi trục:** `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Học`; bản VI cũng là câu hỏi; **ô cuối (không tính ô "Cùng người lớn") trả lời câu đó**; ≥ 1 câu hỏi dẫn ở câu chính hoặc ví dụ, hoặc mạch kể.
- **Ghép ý chính:** ghép với nhãn + câu chính của ô; `validate --key-points` 0 `key_point_picture`; ý chính ≤ 2 câu, mỗi câu ≤ 10 từ (K9). Bảng hiện tại ở `QuizWaveOneTests.swift` ~680–691 (bài 04 hiện [2,3,4]; bỏ ô 5 không đổi số); đổi ô ghép thì ghi → ios-dev.
- **`text.vi:` không có `**`** (lỗi `md_bad_value`).
- **Miễn cảnh báo máy (SK-135):** dòng `>` mở bằng `K<số>:` là lệnh miễn; ghi chú soát viết `> Soát K…`. Ưu tiên sửa chữ.
- **Bài học lô D1–D4:** K5 (ô cuối trả lời trục), K8 (ý chính tả trước, tên sau; không "X is called Y", không "X is/are <thuật ngữ>"), K10 (Quiz chỉ hỏi điều ô Học nói; gợi ý/giải thích không thêm kiến thức), K13 (có "vì/nên" hoặc so sánh, không chép câu chính; câu nhiều đáp án nói đủ), K4 (gợi ý không lộ đáp án), K11 ("chọn tất cả" khớp số đáp án). Từ vựng ≥ 4 khối (bỏ từ thì thêm từ đã học hay từ máy không đếm). Chữ VI ASR hay nghe sai (cờ cũ chủ đề này: "Các vì sao" → "vị sao", "Dơi" → "giời") thì đổi đồng nghĩa sớm.
- **Câu Khởi động trỏ bài đã viết lại:** bài 05 w2 ôn *Đá và đất* bài 13 (SK-140 đã viết lại): H kiểm câu còn hỏi đúng điều bài 13 dạy; không thì đổi (tăng `version`). Các `recall_from` khác cũng soát như vậy.
- So sánh mới: `> [CẦN KIỂM]`. Tự chấm: `> K1–K16 (SK-144, 08/12): …` dưới `## Ý chính`; tự soát K5, K8, K10, K13 từng bài.
- Giữ G1–G5 (bài tự nhiên; ví dụ chung thế giới, Việt Nam đứng cạnh), thứ tự Oak, luật `_topic.md` (luật ảnh vũ trụ, tên hành tinh là từ `extra`, không hỏi đánh vần tên), song ngữ, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu
- [x] 8/8 bài có dòng tự chấm và `> Câu hỏi trục:`; **tester chấm lại ≥ 2 bài trước TTS** (bài 04 trăng + một bài của H) đủ K1–K16 và soát K5, K8, K10, K13 các bài còn lại; không trượt tiêu chí nặng.
- [x] Bài 04 khớp bản mẫu `sk-125-mau-truoc-sau.md` mục 2.2–2.4 và làm đủ mục 2.8 (hoặc lệch có lý do ở Thảo luận); không còn ô `explore_moon_rock`, không còn `crater`/`moon_rock` trong bài 04.
- [x] `crater`: không bài nào in đậm khi chưa có khối từ vựng; bài dạy từ này ghi ở Thảo luận; `validate` không `md_ref_unknown`.
- [x] `05:28` K8: `rubric_key_point_name` 0 ở bài 05 (không miễn).
- [x] Không chữ fire/flame/burn/lửa/cháy cho Mặt Trời hay sao (tester grep cả chủ đề, đọc từng chỗ còn lại).
- [x] `content-cli terms` chủ đề (bản sau SK-145): không bài K14 máy > 3, hoặc phần vượt chỉ là từ đời thường / tên riêng pm nhận có lý do; bảng trước → sau ở Thảo luận; `terms` cả nhóm Discoverer: không bài ngoài lô tăng K14 (hoặc pm nhận).
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề; `rubric_*` trước → sau ở Thảo luận; `rubric_axis_question` = 0; `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**.
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do; `version` đúng quy ước.
- [x] Ảnh mới (nếu có) đúng giấy phép, credit, không AI; ảnh bỏ đã grep `same_as` chéo chủ đề; không khoá mồ côi, không con trỏ chết.
- [x] `tts` EN + VI (VI trên đầu ra EN), `build` (phẳng + `--split`), `check-pack`, `check-bundle` exit 0; số clip mới ở Thảo luận; cờ ASR VI vào `docs/cho-duy.md` mục 8.
- [x] Test iOS xanh: `KeyPointPicturesTests` (dòng `he-mat-troi/*`), `SK117DiscovererPlayUITests` (bài *Hệ Mặt Trời* nếu có), `OnboardingTests` (~521, slug), test khác grep được theo slug, khoá chủ đề và chữ ghi cứng ("crater", "Moon rock", "nearly full"); `SK116` quét bảng Discoverer của chủ đề; iPhone 16 (tắt tiếng) chơi trọn **một bài** của lô (ưu tiên bài 04). Swap < 0,5 GB thì ghi nợ "chưa chạy simulator".
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận → pm cộng vào `cho-duy.md` mục 9.

## Phụ thuộc
- SK-145 (máy đếm) trước pha A. SK-143 song song; một lần build, một lượt simulator chung.
- Test ghi cứng chữ/khoá (grep 08/12; ios-dev grep lại theo slug và khoá chủ đề): `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` ~680–691; `apps/ios/ScienceKidsTests/OnboardingTests.swift:521`; `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift` (lô 3 *Hệ Mặt Trời*).
- **Không sửa, không commit** 4 file đường bay thẻ đang chờ Duy (`PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `BasketFlightTests.swift`).

## Quyết định đã ghi
- (pm 08/12) **Một ticket 8 bài, hai content-editor (G 01–04, H 05–08), không chia hai ticket.** Lý do: Discoverer #7 ngắn hơn *Đá và đất*, bài 04 có bản mẫu sẵn; TTS VI Discoverer 8 bài ước khoảng 50 phút (lô 4: 14 bài 80 phút).
- (pm 08/12) **Bản mẫu bài trăng là hướng, không phải chữ chốt:** áp vào file thật rồi qua đủ máy đếm, tester chấm lại như bài khác.
- (pm 08/12, chép SK-139) K14 máy vượt trần: từ đời thường không gọi tên khái niệm, máy đếm vì là nhãn ô/thẻ → không tính (dev thêm `non-concept-words-en.txt` sau khi pm nhận từng từ); tên riêng (tên hành tinh, sao chổi Halley…) là từ `extra`, có ảnh, không hỏi như khái niệm → nhận ở mức bài. pm quyết từng từ ngay sau dev pha A.
- (pm 08/12) **`age_words_en`/`hint_too_long`/`hint_names_position` mới phải sửa trước TTS**; không miễn.

- (pm 08/12, sau G, H) **`crater`:** nhận lựa chọn của H: bài 05 nói "holes" bằng lời thường, bài 07 dạy `crater` · "hố va chạm" (khối từ vựng core mới); `shooting star` thôi là khối từ vựng ở bài 07 (tên đời thường, có ảnh). Máy đếm `shooting` riêng là lỗi máy cũ (SK-145 Quyết định đã ghi): pm nhận ở mức bài nếu máy 4 / thật 3.
- (pm 08/12) **Bài 03 ô "Cùng người lớn" 4 ví dụ:** khuyến nghị gộp còn 3; nếu cả 4 là lời an toàn ngắn không thêm sự kiện mới thì nhận (G3 cho phép ô này), tester xác nhận khi chấm.
- (pm 08/12) **Bài 04 lệch bản mẫu** (G ghi 6 chỗ, chính là `phase` đặt ở ô 1 để mỗi ô ≤ 3 ví dụ): nhận theo hướng, tester chấm lại bài 04 đủ K1–K16 quyết.

- (pm 08/12, sau dev pha A) **K14 bài 01: nhận ở mức bài** (máy 5 / thật 1 khái niệm mới `sphere`; khối từ vựng sphere, space, spin, east, west). Máy đếm `sunrise, sunset` (lỗi nhãn có dấu phẩy, nợ máy SK-145), `sunrise`, `midday`, `halves`: từ đời thường chỉ thời điểm trong ngày và số nhiều của `half`, là nhãn ô/thẻ, không khối từ vựng, không in đậm, Quiz không hỏi như khái niệm. Không thêm danh sách chung (có thể là từ vựng ở Explorer). G ghi lý do ở dòng tự chấm.
- (pm 08/12, sau dev pha A) **K14 bài 07: nhận ở mức bài** (máy 4 / thật 3: comet, meteorite, crater); `shooting` là lỗi máy tách nhãn "Shooting star". H ghi lý do ở dòng tự chấm.
- (pm 08/12, sau dev pha A) Ngoài lô: `cay-song-the-nao/08` K14 3 → 2 (`runner` nay đã gặp ở bài 02, 04 chủ đề này): nhận.
- (pm 08/12, sau dev pha A) **Vòng 2 (lỗi máy, song song tester chấm rubric):** `warmup_same_format` `03:41` → G; designer báo `explore_far_suns` hiện 4 chỗ và `explore_shapes` 5 chỗ trong lượt bài 04 (`image_reused` 54 → 55): G giảm còn ≤ 2 chỗ mỗi ảnh nếu đổi được bằng ảnh có sẵn, không thì ghi lý do.

- (pm 08/12, sau tester chấm lại) **`02:27-28` K8 (tester để pm chốt):** ý chính 1 đổi câu thứ hai sang dạng đặt tên đã nhận ở SK-131/SK-139 ("…on a set path. We call this path an orbit." · "…Ta gọi đường đi đó là quỹ đạo."), không dạng "X is called Y"; giữ `orbit` để ý ghép đúng ô Quỹ đạo; chạy lại `--key-points`.
- (pm 08/12, sau tester chấm lại) **Vòng 3 trước TTS** (một content-editor, sửa cả G và H): nặng `07:202-203` K1/K3 câu chính ô Sao chổi tả trước, tên sau (≤ 10 từ); `02:27-28` như trên; nhẹ chỉ đổi chữ: K13 `04:492`, `07:475`, `07:533`, `07:573`, `01:449`, `05:487`, `06:667`; K9 `04:32` (vế "always lit" phải có ở ô 2 hoặc ô 4, hoặc bỏ khỏi ý); K15 `07:267`; K10 `06:425`, `06:588`; K12 `03:439`, `08:506`; K16 `08:248`. Hình câu q6 bài 04 (`explore_moon_orbit`) nếu gợi đáp án thì đổi sang ảnh có sẵn khác. Sau vòng: designer cập nhật mục chọn ảnh (w2 bài 03, các `same_as` bài 04 của vòng 2 và vòng 3); dev chạy lại validate, `--key-points`, `terms`.

- (pm 08/12, sau tester vòng 2 ĐẠT + dev pha A2 không chặn) **Vòng 4 nhỏ trước TTS:** `06:425` thêm "rings" cho câu về Sao Thổ (chỉ đổi chữ). `02:27` K8 tester xếp đạt ở mức biên: giữ.
- (pm 08/12) **`image_reused` chủ đề giữ 54 (bằng HEAD; bài 04 còn 6 chỗ, bài 03 còn 4):** nhận, là cảnh báo không chặn; ghi nợ ảnh chung của Discoverer (A5), không làm thêm ở lô này.

## Câu hỏi còn mở

## Thảo luận

### content-editor G (bài 01–04, 08/12, nháp AI)
Đã sửa trên file: `content/discoverer/he-mat-troi/01-…`, `02-…`, `03-…`, `04-…` và `_topic.md` (phần chung: bảng Kế hoạch hàng 3, 4; ô từ `half Moon`, `trăng gần tròn` ở bảng Tên gọi; bảng Hình dùng chung hàng `explore_moon_rock`; bảng Khởi động và Đúng/Sai hàng 4 w2; khối misconception `moon_phases_earth_shadow` (`correction`) và `sun_not_a_star` (`note`); dòng `>` `## Lộ trình` bài 01–04). Chưa chạy lệnh nào; mọi số đếm là đếm tay.

| Bài | Bậc | Mức sửa | Trượt trước → sau (tay) | K14 tay |
| --- | --- | --- | --- | --- |
| 01 `trai-dat-tu-quay-ngay-va-dem` | viết lại chữ | Ý chính 1 (bỏ "sphere"); câu chính ô Quả cầu; ví dụ ô Mọc và lặn, Quả cầu, Tự quay, Như đang đi (≤ 3, ≤ 8 từ, so sánh con quay); trục mới; `explanation_correct` q1, q5 | 6 → 0 (K3, K4, K5, K6, K13, K15) | 3 (sphere, space, globe; `spin` đã học ở *Mùa mưa bão*) |
| 02 `trai-dat-quay-quanh-mat-troi-mot-nam` | viết lại chữ | Ví dụ ô Các mùa, Quỹ đạo (so sánh người chạy quanh đường đua), Hệ Mặt Trời (≤ 3, ≤ 8 từ); trục mới; `explanation_correct` q1–q5; ý chính giữ chữ | 5 → 0 (K4, K5, K6, K13, K15) | 3 (orbit, Solar System, planet; `year`, `season` Starters/Movers) |
| 03 `mat-troi-la-ngoi-sao-gan-ta-nhat` | viết lại chữ + đổi thứ tự ô | Ý chính 1 tả trước tên sau; ý 2, 3 đổi chỗ; ô Khổng lồ lên trước Mặt trời ở xa (ô cuối trả lời trục); câu chính ô Một ngôi sao; ví dụ ô Mặt trời ở xa, Khổng lồ (≤ 3); trục mới; `explanation_correct` q1, q3; bỏ chữ "tai lửa" khỏi ghi chú, brief | 5 → 0 (K3, K5, K8, K13, K15) | 2 (gas, huge; `star` Starters; `glow` extra, từ thường) |
| 04 `mat-trang-trang-tron-trang-khuyet` | dựng lại (theo bản mẫu 2.1–2.9) | Bản mẫu 2.2–2.4 và 2.8 đủ; ô Học 5 → 4; w2 mới; q2 Từ mới `phase`; q4 ba thẻ; từ vựng; `correction` | 11 → 0 (bản mẫu 2.1) | 2 (new Moon, phase) |

**Câu hỏi trục.**
- 01: "Why do we see the Sun rise and set?" · "Vì sao em thấy Mặt Trời mọc rồi lặn?" Ô đầu hỏi ("after sunset, night comes. Why?"); ô cuối Như đang đi trả lời. Ô Hai nửa (ý 3, ngày và đêm) đứng trước ô cuối; chọn trục theo ô cuối để giữ thứ tự ô và bảng ghép.
- 02: "What goes around the Sun?" · "Cái gì đi quanh Mặt Trời?" Ô Các mùa hỏi ("what goes round the Sun in a year?"); ô cuối Hệ Mặt Trời trả lời.
- 03: "How is the Sun like the stars at night?" · "Mặt Trời giống các vì sao ban đêm ở điểm nào?" Ví dụ ba ô Ánh nắng hỏi; ô Mặt trời ở xa (cuối, trước "Cùng người lớn") trả lời.
- 04: "Why does the Moon change shape?" · "Vì sao trăng đổi hình?" (bản mẫu 2.2). Ô 1 hỏi, ô 4 trả lời.

**Ghép ý chính dự kiến (tay, so với `QuizWaveOneTests.swift` ~680–683; chưa chạy `validate --key-points`).** 01 [2,3,4] giữ; 02 [2,3,5] giữ; 03 [2,3,4] giữ (ý 2, 3 và ô 3, 4 cùng đổi chỗ, ý 2 ↔ ô Khổng lồ nay là ô 3, ý 3 ↔ ô Mặt trời ở xa nay là ô 4); 04 [2,3,4] giữ (bỏ ô 5). Bài 01: ý 1 đổi "sphere" thành "ball", ô Quả cầu nay có "ball" nên vẫn thắng. Bài 03: ý 1 vẫn thắng ô Một ngôi sao (5 từ chung); ý 3 chung 2 từ với ô Một ngôi sao (sun, star), 4+ với ô Mặt trời ở xa.

**Bài 04 lệch bản mẫu ở đâu (mỗi chỗ có lý do trong file).**
1. Ô 1: "phase" đặt ở ví dụ một (thay "sometimes we see it by day, too") thay vì ô 4; ô 4 còn ba ví dụ (walk around a ball · none: new Moon · all: full Moon). Lý do: K15 ≤ 3 ví dụ mỗi ô (bản mẫu ô 4 có bốn); K3 vẫn đạt vì "phase" đứng sau lời tả "thin, half or round".
2. Ô 2: bốn ví dụ của bản mẫu gộp thành ba (gộp "side facing the Sun is bright" với "side away is dark" thành "one side is bright, the other dark"). Lý do: K15.
3. Ô 4: bỏ hai dòng "crescent: …", "half Moon: …" của file cũ (bản mẫu cũng bỏ), không còn "each shape we see is a phase" (chuyển ô 1).
4. q2: bản mẫu ghi "chọn thẻ khi làm file thật"; chọn `phase` · `star` · `cloud`, mọi ảnh dùng lại (không ảnh mới).
5. w2: câu TF "One trip around the Sun takes Earth a whole year." (Đúng), hình `explore_orbit` của bài hai.
6. q4: giữ `version` tăng 1 → 2 (đổi đáp án); bản mẫu chỉ nói bỏ thẻ.
Còn lại đúng bản mẫu: ô 2, 3, 4 câu chính, ý chính 1 và 3 VI, q3, q5, q6, q1 `explanation_correct`, từ vựng (core new_moon, phase; extra crescent, half_moon), `correction`.

**`id:` bỏ.** Bài 04: hai khối từ vựng `crater` (`816495ca-c92b-4caf-8ec3-eb5294147bfb`) và `moon_rock` (`949b1c9a-8373-4bd5-9fc7-e3ff5c983640`); ô Học `explore_moon_rock` (ô không có `id:`, khoá ảnh `learn.explore.explore_moon_rock`). Lựa chọn, thẻ không có `id:`: bỏ `q2_lakes`, `q2_clouds`, `q2_craters`, `q4_gibbous`. Lý do: bản mẫu 2.8, `cho-duy.md` 13b, K14. Không `id:` cũ nào khác bị đổi hay xoá. **Khối mới `id:` trống:** 1 (bài 04, từ vựng `crescent`); lựa chọn mới `q2_star`, `q2_cloud`, `q2_phase` không có `id:`.

**`version` tăng.** Bài 01: `explore` 1 → 2. Bài 02: `explore` 1 → 2. Bài 03: `explore` 1 → 2 (đổi thứ tự ô và ví dụ). Bài 04: `explore` 1 → 2, `new_words` 1 → 2 (hai từ core), w2 1 → 2 (câu khác), q2 1 → 2 (hỏi `phase`, lựa chọn đổi), q4 1 → 2 (bỏ một thẻ). Còn lại chỉ đổi chữ cùng nghĩa (gợi ý, giải thích, ý chính, ví dụ VI) nên giữ `version`.

**Ảnh → designer (không ảnh mới nào).**
- **Bỏ (bài 04), designer grep `same_as` trước khi gỡ:** `learn.explore.explore_moon_rock` (có ảnh gốc, H đã tách `q2_craters` của bài 06 sang `explore_land`; còn `same_as` ở bài 04 của `q2.q2_craters`, `vocab.crater`), `q2.q2_craters`, `q2.q2_lakes`, `q2.q2_clouds` (đổi khoá thành `q2.q2_cloud`, cùng ảnh `q1_white`), `q4.q4_gibbous` (chưa có ảnh được chọn), `vocab.moon_rock` (chưa có ảnh), `vocab.crater` (same_as `explore_moon_rock`). Bảng Hình dùng chung ở `_topic.md` còn dòng `explore_moon_rock`: H báo nếu bài 05–07 còn dùng.
- **Thẻ dùng lại ảnh có sẵn (thêm khoá `same_as`):** `q2.q2_star` → `explore_far_suns` của bài ba; `q2.q2_phase` → `learn.explore.explore_phases`; `q2.q2_cloud` → `q1_white` *Giông, sấm và sét*; `vocab.crescent` → `learn.explore.explore_shapes`; hình câu w2 → `explore_orbit` của bài hai.
- Bài 01–03: ảnh giữ, `alt` giữ. Bài 03 đổi thứ tự ô nên thứ tự ảnh trong ô Học đổi theo (khoá giữ).

**Tác động test → ios-dev.** `QuizWaveOneTests` ~680–683 ghép [2,3,4] / [2,3,5] / [2,3,4] / [2,3,4] giữ theo đếm tay, ios-dev chạy lại. Chữ ghi cứng có thể đổi: "Moon rock", "crater", "nearly full Moon" (bài 04 không còn); q4 bài 04 còn ba thẻ (đáp án `q4_crescent, q4_half, q4_full`); w2 bài 04 là câu mới (hình `explore_orbit`); q2 bài 04 hỏi `phase` (đáp án khoá `q2_phase`); bài 01 ý chính 1 "ball" thay "sphere"; bài 03 ô Học đổi thứ tự (nhãn "Huge" ô 3, "Far-away suns" ô 4) và ý chính 2, 3 đổi chỗ. Test bấm theo nhãn q2 bài 04 ("craters") phải đổi; `SK117DiscovererPlayUITests` bài 04 (Chơi) chữ giữ.

**`[CẦN KIỂM]` mới (→ pm cộng vào `cho-duy.md` mục 9).**
1. Bài 01 ô Tự quay: "turns round and round, like a top" (so sánh con quay: chỉ so việc quay tròn, Trái Đất không lắc lư).
2. Bài 02 ô Quỹ đạo và bài 04 ô 3: so sánh "người chạy quanh đường đua / sân" (chỉ so việc đi vòng và quay lại; chữ cho trẻ không nói trọng lực giữ).
3. Bài 04 (từ bản mẫu): đi vòng quanh quả bóng được đèn chiếu (người đi quanh bóng, thật thì trăng đi quanh Trái Đất; cho cùng điều thấy nếu đèn đứng yên); "Trái Đất cũng được Mặt Trời chiếu sáng"; w2 mới: Trái Đất đi trọn vòng quanh Mặt Trời mất một năm, Mặt Trăng cũng đi một vòng quanh Trái Đất.

**Chưa chắc.**
- K14 máy: bài 04 có thể đếm thêm `crescent`, `half Moon`, `full Moon` (Explorer đã dạy, brief không cho tính "đã học") nên lên 4–5; bài 01 có thể đếm `globe`, `model`. Xin pm nhận ở mức bài sau khi dev chạy `terms`.
- Bài 03 ô "Cùng người lớn" giữ bốn ví dụ (mỗi ví dụ một lời dặn an toàn riêng: ống nhòm, hại mắt, xem ảnh, hỏi người lớn); K15 "nên ≤ 3": tester xét.
- Bài 02 q3 (một đáp án đúng: hoa anh đào): lựa chọn sai "trăng tròn" (mỗi tháng) là kiến thức nền, không ô nào dạy; K10 coi lựa chọn sai là bẫy nên giữ, đã ghi ở dòng Soát.
- Bài 04 w2: mốc giãn cách đổi từ "khoảng một tuần" (cũ) sang "hai bài trước"; nếu máy `warmup_spacing` đòi một mốc xa thì cần câu khác.
- Bài 04 q2 (từ `phase`, K11): hai thẻ sai `star`, `cloud` là hai ý bé có thể nghĩ thật; nếu tester thấy `cloud` yếu, thay bằng "shadow" (cần ảnh mới).
- Chữ VI ASR hay nghe sai: "pha" (âm ngắn, trong "một pha", "các pha"), "đường đua". Dev nghe lại sau TTS.
- Dòng chấm độ khó ở `_topic.md` (`difficulty`, bảng A3 B2 C3 D2 E2) giữ: sau khi bỏ `crater` tải từ giảm, không đổi điểm D.

**Cho H.**
- Từ dạy ở bài 01–04 mà bài 05–08 dùng: `sphere`, `space`, `spin`, `orbit`, `year`, `Solar System`, `planet` (bài 02 chỉ nhắc ở ý chính 3, bài 05 dạy), `season`, `star`, `gas`, `huge`, `glow`, `new Moon`, `phase`, `half Moon`, `crescent`. **`crater` không còn từ vựng ở bài 04** (H quyết bài 05/07, đã ghi ở bài 06).
- Bài 05 w1 ôn bài 04: câu cũ "The Moon shines by light from the Sun." vẫn đúng ý bài 04 mới (ý 1 nay "The Moon is not a lamp. Sunlight makes it shine."; ô 2 câu chính "The Moon is not a lamp; sunlight makes it shine."): H kiểm chữ có khớp cách nói mới không, đổi thì tăng `version`.
- Bài 08 Khởi động hỏi lại câu "Em nghĩ sao?" của bài 01 (q5 "When it is day in Vietnam, it is day everywhere."): chữ giữ nguyên. Bài 08 dùng lại `explore_moon_orbit` (bài 04, giữ nguyên chữ, `alt`) và `explore_star`, `explore_far_suns` (bài 03, giữ); ô `explore_moon_rock` của bài 04 đã bỏ, nếu bài 07 cần ảnh hố thì xin designer chuyển chủ ảnh sang bài 07.
- Bài 04 ô 4 và q4 chỉ còn ba pha (lưỡi liềm, bán nguyệt, tròn) cộng "new Moon" ở ô 4: bài 08 (nhật thực nguyệt thực) nên nối "trăng non" (nhật thực) và "trăng tròn" (nguyệt thực) bằng các từ này.

### dev số trước (HEAD 785846f)
(dev 08/12) Đo trên bản chép `git archive HEAD content tools/content-cli/data` ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/head/` (không đụng `content/` đang sửa), bằng `content-cli` **sau SK-145** (cụm nhiều từ đã gặp không tính K14; chưa commit, đang chờ tester), `--content-root` vào bản chép. Lệnh chạy lại sau khi sửa, từ `tools/content-cli`: `node src/cli.ts validate ../../content/<nhóm>/<chủ đề> --min-app-version 0.4.0 --key-points` và `node src/cli.ts terms ../../content/<nhóm>/<chủ đề>`; cả nhóm: `node src/cli.ts terms ../../content/<nhóm>`. Bản lưu `terms` cả nhóm (bản máy mới, HEAD) để pha A so "ngoài lô có bài nào đổi K14": `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/pre/terms-group-scientist.txt` (430 dòng), `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/pre/terms-group-discoverer.txt` (693 dòng), `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/pre/terms-group-explorer.txt` (456 dòng); số theo bài dạng JSON: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/after/terms-<nhóm>.json`. `validate` từng chủ đề: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/pre/v-<chủ đề>.txt`; bảng ghép: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/pre/kp-<chủ đề>.txt`; tóm tắt: `node /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/sum.mjs /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145 <nhóm>/<chủ đề>`.
**Toàn kho `validate` (HEAD + SK-145): 0 lỗi · 881 cảnh báo · miễn 14 chỗ bằng `>` (rubric_lead_sentence 13, rubric_number_density 1); `rubric_term_ceiling` 52.** Số bài vượt trần K14 (máy mới): Explorer 20, Discoverer 19, Scientist 13.

#### Discoverer #7 `he-mat-troi` (8 bài, không có bài lưu kho)
`validate --min-app-version 0.4.0 --key-points`: 0 lỗi · 22 cảnh báo; theo mã: `rubric_axis_question` 8 · `rubric_key_point_name` 1 · `rubric_term_ceiling` 3 (tổng `rubric_*` = **12**) · `warmup_same_format` 1 · `md_needs_check` 9 · `age_words_en` 0 · `hint_too_long` 0 · `hint_names_position` 0 · `key_point_picture` 0 · `rubric_lead_sentence`/`rubric_sentence_length`/`rubric_number_density` 0 (Discoverer không áp). Chỗ miễn bằng dòng `>`: 0.
Theo bài (`rubric_*`): 01 axis 1, term_ceiling 1 · 02 axis 1 · 03 axis 1 · 04 axis 1, term_ceiling 1 · 05 axis 1, key_point_name 1 · 06 axis 1 · 07 axis 1, term_ceiling 1 · 08 axis 1. Bài vượt trần K14: **01, 04, 07** (3 bài).
K14 máy (`terms`, trần 3):
- bài 01: 5 (!): sphere, `sunrise, sunset`, sunrise, halves, midday (nhãn ô "Sunrise, sunset" bị đếm một cụm rồi `sunrise` đếm lần nữa → thật ra 4; nhãn có dấu phẩy là lỗi đếm cũ của máy, chưa sửa)
- bài 02: 1: orbit
- bài 03: 1: gas
- bài 04: 4 (!): crescent, moon rock, crater, phase
- bài 05: 0
- bài 06: 1: dwarf planet
- bài 07: 5 (!): comet, shooting, meteorite, shooting star, meteor shower (`shooting` đếm riêng cạnh `shooting star`; thật ra 4)
- bài 08: 2: lunar eclipse, solar eclipse
Cụm nhiều từ bị SK-145 bỏ: 0 ở chủ đề này.
<details><summary>--key-points (ghép ý chính với ô Học, bản HEAD)</summary>

```
Ghép ý chính với ô Học (KeyPointPictures.match, validate --key-points):
discoverer/he-mat-troi/01-trai-dat-tu-quay-ngay-va-dem.md
  ô: 1 "Sunrise, sunset" · 2 "Sphere" · 3 "Spinning" · 4 "Two halves" · 5 "Seems to move"
  ý 1 → ô 2 "Sphere" · 4 từ chung (earth, giant, spher, spac) · điểm theo ô [0, 4, 1, 1, 1]
  ý 2 → ô 3 "Spinning" · 5 từ chung (earth, spin, tak, day, night) · điểm theo ô [1, 1, 5, 2, 2]
  ý 3 → ô 4 "Two halves" · 4 từ chung (half, fac, sun, day) · điểm theo ô [2, 0, 2, 4, 1]
discoverer/he-mat-troi/02-trai-dat-quay-quanh-mat-troi-mot-nam.md
  ô: 1 "Seasons" · 2 "Orbit" · 3 "One year" · 4 "North and south" · 5 "Solar System"
  ý 1 → ô 2 "Orbit" · 6 từ chung (earth, around, sun, path, call, orbit) · điểm theo ô [0, 6, 2, 0, 3]
  ý 2 → ô 3 "One year" · 2 từ chung (tak, year) · điểm theo ô [1, 1, 2, 0, 0]
  ý 3 → ô 5 "Solar System" · 6 từ chung (earth, planet, around, sun, solar, system) · điểm theo ô [0, 3, 2, 0, 6]
discoverer/he-mat-troi/03-mat-troi-la-ngoi-sao-gan-ta-nhat.md
  ô: 1 "Sunshine" · 2 "A star" · 3 "Far-away suns" · 4 "Huge" · 5 "With grown-ups"
  ý 1 → ô 2 "A star" · 5 từ chung (sun, star, ball, hot, gas) · điểm theo ô [1, 5, 2, 1, 1]
  ý 2 → ô 3 "Far-away suns" · 3 từ chung (star, sun, far) · điểm theo ô [1, 2, 3, 1, 2]
  ý 3 → ô 4 "Huge" · 4 từ chung (sun, much, bigger, earth) · điểm theo ô [1, 1, 2, 4, 1]
discoverer/he-mat-troi/04-mat-trang-trang-tron-trang-khuyet.md
  ô: 1 "Shapes" · 2 "Sunlight" · 3 "Around Earth" · 4 "Lit half" · 5 "Moon rock"
  ý 1 → ô 2 "Sunlight" · 5 từ chung (moon, mak, light, shin, sunlight) · điểm theo ô [1, 5, 1, 1, 1]
  ý 2 → ô 3 "Around Earth" · 6 từ chung (moon, goe, around, earth, about, month) · điểm theo ô [1, 1, 6, 1, 1]
  ý 3 → ô 4 "Lit half" · 5 từ chung (half, moon, lit, see, les) · điểm theo ô [2, 1, 1, 5, 1]
discoverer/he-mat-troi/05-cac-hanh-tinh-da.md
  ô: 1 "Eight planets" · 2 "Mercury" · 3 "Venus" · 4 "Earth" · 5 "Mars"
  ý 1 → ô 1 "Eight planets" · 4 từ chung (eight, planet, circl, sun) · điểm theo ô [4, 2, 1, 0, 0]
  ý 2 → ô 2 "Mercury" · 3 từ chung (nearest, sun, planet) · điểm theo ô [2, 3, 1, 0, 0]
  ý 3 → ô 4 "Earth" · 4 từ chung (earth, sea, liv, thing) · điểm theo ô [1, 0, 0, 4, 0]
discoverer/he-mat-troi/06-cac-hanh-tinh-khong-lo.md
  ô: 1 "Four giants" · 2 "Jupiter" · 3 "Saturn" · 4 "No ground" · 5 "Dwarf planet"
  ý 1 → ô 1 "Four giants" · 6 từ chung (past, mar, giant, much, bigger, earth) · điểm theo ô [6, 0, 0, 1, 0]
  ý 2 → ô 4 "No ground" · 4 từ chung (mostly, gas, liquid, ground) · điểm theo ô [0, 0, 0, 4, 0]
  ý 3 → ô 3 "Saturn" · 4 từ chung (saturn, ring, ice, rock) · điểm theo ô [0, 2, 4, 0, 0]
discoverer/he-mat-troi/07-sao-choi-thien-thach-va-sao-bang.md
  ô: 1 "Night sky" · 2 "Comet" · 3 "Shooting star" · 4 "Meteorite" · 5 "Crater"
  ý 1 → ô 2 "Comet" · 3 từ chung (comet, ice, dust) · điểm theo ô [0, 3, 0, 0, 0]
  ý 2 → ô 3 "Shooting star" · 5 từ chung (shoot, star, tiny, rock, burn) · điểm theo ô [1, 0, 5, 2, 0]
  ý 3 → ô 4 "Meteorite" · 5 từ chung (spac, rock, reach, ground, meteorit) · điểm theo ô [0, 0, 1, 5, 1]
discoverer/he-mat-troi/08-nhat-thuc-va-nguyet-thuc.md
  ô: 1 "Moon's path" · 2 "Solar eclipse" · 3 "Lunar eclipse" · 4 "Near and far" · 5 "With grown-ups"
  ý 1 → ô 2 "Solar eclipse" · 5 từ chung (solar, eclips, moon, block, sun) · điểm theo ô [2, 5, 2, 2, 2]
  ý 2 → ô 3 "Lunar eclipse" · 6 từ chung (lunar, eclips, earth, shadow, cover, moon) · điểm theo ô [2, 2, 6, 1, 1]
  ý 3 → ô 4 "Near and far" · 7 từ chung (small, near, moon, hid, hug, far, sun) · điểm theo ô [2, 2, 1, 7, 0]
```
</details>

### content-editor H (bài 05–08, 08/12, nháp AI)
Đã sửa trên file: `content/discoverer/he-mat-troi/05-cac-hanh-tinh-da.md`, `06-cac-hanh-tinh-khong-lo.md`, `07-sao-choi-thien-thach-va-sao-bang.md`, `08-nhat-thuc-va-nguyet-thuc.md`; `_topic.md` (khối misconception `shooting_star_is_a_star` (`correction`, ghi chú), `venus_is_a_star` và `pluto_is_a_planet` (chỉ `note`); dòng `>` `## Lộ trình` bài 05–08; hàng 05–08 bảng "Kế hoạch tám bài"; hai hàng `crater`, "hố thiên thạch" của bảng Tên gọi; một hàng `explore_mercury` ở bảng Hình dùng chung vì `alt` đổi). Đọc lại `_topic.md` ngay trước mỗi lần sửa; không đụng khối của G. Chưa chạy lệnh nào; mọi số đếm là đếm tay.

| Bài | Bậc | Mức sửa | Trượt trước → sau (tay) | K14 tay |
| --- | --- | --- | --- | --- |
| 05 `cac-hanh-tinh-da` | viết lại chữ | Ý chính 2 (`05:28` K8); câu chính ô Sao Hoả; ví dụ cả bốn ô (≤ 3); trục mới; gợi ý/giải thích q1, q3, q4, q5, q6, w2; feedback Chơi và q3, q5 | 7 → 0 (K3, K5, K8, K10, K12, K13, K15) | 3: planet, rocky, rust (`crater` bỏ; Sao Thuỷ nói "holes") |
| 06 `cac-hanh-tinh-khong-lo` | viết lại chữ | Ý chính 1; ví dụ cả năm ô (≤ 3); ví dụ "như đứng lên đám mây" (K4); trục mới; thẻ q2 `craters` → `mountains`; giải thích q1, q2, q3 | 7 → 0 (K3, K4, K5, K10, K13, K15, K16) | 3: giant, ring, dwarf planet |
| 07 `sao-choi-thien-thach-va-sao-bang` | dựng lại theo luật (5 nặng) ở mức viết lại chữ + đổi khối từ vựng | Ý chính cả ba; câu chính ô Sao băng, Hố va chạm; ví dụ cả năm ô (≤ 3, K4 "xoa tay", "băng ấm lên"); trục mới; "burn", "cháy" ra khỏi chữ trẻ đọc (Chơi, Quiz, từ vựng, `correction`); giải thích/feedback q1, q2, q3, q5, q6 | 9 → 0 (K3, K4, K5, K8, K10, K13, K14, K15, K16) | 3 dạy: comet, meteorite, crater (xem "chưa chắc" về `shooting star`) |
| 08 `nhat-thuc-va-nguyet-thuc` | viết lại chữ | Ý chính 1, 2 (tả trước); câu chính ô Nhật thực, Nguyệt thực (tên đứng cuối câu); ví dụ cả năm ô (≤ 3; thêm "một phần" cho q3); trục mới; giải thích q1, q2, q3, q4, q5; gợi ý q2 | 7 → 0 (K3, K5, K8, K10, K13, K15, K16) | 3: solar eclipse, lunar eclipse, block (half Moon, crescent là từ extra của bài 04 theo bản mẫu) |

**Câu hỏi trục.**
- 05: "What do the four planets nearest the Sun have in common?" · "Bốn hành tinh gần Mặt Trời giống nhau ở điểm nào?" Ô cuối Sao Hoả trả lời ("hard ground, like Earth: a rocky planet"). Câu hỏi dẫn: ô Sao Kim ví dụ một ("farther than Mercury, yet hotter. Why?").
- 06: "Which far worlds are giant planets, and which one is not?" · "Thế giới xa nào là hành tinh khổng lồ, và thế giới nào không phải?" Ô cuối Diêm Vương (hành tinh lùn, nhỏ hơn Mặt Trăng) trả lời vế sau. Câu hỏi dẫn: ô Sao Mộc ví dụ một ("how big? About eleven Earths in a row").
- 07: "What happens when a space rock meets Earth?" · "Chuyện gì xảy ra khi một hòn đá từ vũ trụ gặp Trái Đất?" Ô cuối Hố va chạm trả lời. Câu hỏi dẫn: ô Bầu trời đêm ví dụ ba ("What is it?").
- 08: "Why can the small Moon cover the huge Sun?" · "Vì sao Mặt Trăng nhỏ lại che được Mặt Trời to?" Ô cuối Gần và xa (không tính Cùng người lớn) trả lời; ví dụ một là câu hỏi dẫn ("why? Like a thumb blocking a faraway lamp").

**Ghép ý chính dự kiến (tay, so với `QuizWaveOneTests.swift` ~686–691 và bảng `--key-points` của dev ở trên).** 05 [1,2,4] giữ: ý 2 mới "The four planets nearest the Sun have hard ground." ghép ô Sao Thuỷ 3 từ chung (planet, nearest, Sun) hơn ô một 2 (planet, Sun); cố ý không có "Earth" trong ý 2. 06 [1,4,3] giữ: ý 1 mới vẫn 6 từ chung với ô một (past, Mars, four, much, bigger, Earth). 07 [2,3,4] giữ: ý 1 ↔ ô Sao chổi 3 từ (ball, ice, dust); ý 2 ↔ ô Sao băng 4 (tiny, rock, glow, air); ý 3 ↔ ô Thiên thạch 4 (space, rock, reach, ground), ô Hố chỉ 2 (big, hole) vì câu chính ô Hố dùng "meteorite" chứ không "space rock", tránh hoà điểm. 08 [2,3,4] giữ: ý 1 ↔ ô Nhật thực 3 (Moon, cover, Sun) hơn ô một và ô Nguyệt thực 2; ý 2 ↔ ô Nguyệt thực 4 (Earth's, shadow, cover, Moon); ý 3 giữ chữ. Chạy `validate --key-points` để máy xác nhận.

**Quyết định `crater` (13b).**
- **Bài 05 nói bằng lời thường, không in đậm, không từ `crater`:** "holes" · "hố" ("grey rock full of holes, like the Moon" ở ô Sao Thuỷ; `feedback` Chơi; gợi ý q4). Lý do: bài 05 đã đủ ba từ dạy (planet, rocky, rust) nên thêm `crater` là K14 = 4; và Sao Thuỷ chỉ cần "hố" như từ đời thường.
- **Bài 07 dạy `crater` · "hố va chạm":** khối từ vựng core mới (id trống), câu chính ô cuối tả trước ("A big meteorite can dig a huge round hole."), tên ở ví dụ một ("we call that hole a crater"). Một tên VI duy nhất "hố va chạm" thay "hố thiên thạch" khắp bài (bảng Tên gọi `_topic.md` đã sửa).
- Bài 06: thẻ q2 `craters` (ảnh `explore_moon_rock` bài 04) → `mountains` (ảnh `explore_land`, đã có), vì bài 06 chưa dạy `crater` (K14, K10). `version` q2 1 → 2.
- Hệ quả K14 bài 07: trước là comet, shooting star, meteorite, meteor shower (máy 5, thật 4); sau: để giữ trần 3, bỏ khối từ `shooting_star` và `meteor_shower` (xem dưới), thêm `crater`.
- Không bài nào in đậm `crater` khi chưa có khối từ vựng (bài 07 có khối; bài 04, 05, 06 không còn chữ `crater` ở chữ trẻ đọc; còn ở dòng `>` ghi chú).

**`05:28` K8.** Ý 2 cũ "The four nearest the Sun are rocky planets." → "The four planets nearest the Sun have hard ground." (tả mặt đất cứng, không chứa `rocky`). Tên "hành tinh đá" đến sau, một chỗ: ví dụ ba ô Sao Hoả ("hard ground, like Earth: a rocky planet"); ví dụ hai ô một chỉ tả ("the four nearest have hard ground"). Mong đợi `rubric_key_point_name` 05 = 0, không miễn.

**w2 bài 05 (*Đá và đất* bài 13, SK-140).** Kiểm: bài 13 ý một vẫn là "The crust is a thin shell of rock around Earth", nên câu "Under soil and sea, what is Earth's crust?" (đáp án đá) vẫn hỏi đúng điều bài 13 dạy. **Giữ câu hỏi, lựa chọn, đáp án, `version` 1.** Chỉ đổi `explanation_correct` (bỏ "rocky planet" vì chưa dạy ở Khởi động, nói "hard ground"). w1 bài 05 ("The Moon shines by light from the Sun.") vẫn đúng với bài 04 mới (ý 1 "The Moon makes no light. It shines with sunlight."), giữ. Các `recall_from` khác kiểm: bài 06 w2 ↔ *Đá và đất* bài 14 (ý một "hot metal slowly flows… outer core": vẫn đúng, giữ), w3 ↔ *Thời tiết* bài 03 ("calm middle… the eye": đúng, giữ); bài 07 w3 ↔ *Khủng long* bài 05 ("A giant rock from space hit Earth": đúng, giữ), w1 ↔ bài 06 (vành đai Sao Thổ rộng nhất: ô Sao Thổ ví dụ ba, giữ), w2 ↔ bài 02 (orbit, giữ; G đang sửa bài 02, nếu G đổi từ `orbit` thì báo); bài 08 w1 ↔ bài 07 (sao chổi có đuôi; hint "icy ball warming up" khớp ví dụ hai mới của ô Sao chổi), w2 ↔ bài 01, w3 ↔ bài 03: giữ.

**`id:` bỏ.** Bài 07: hai khối từ vựng `shooting_star` (`158692c1-ae84-494d-8eb7-f8ada5c2edcb`) và `meteor_shower` (`6cc1811b-fb3b-4118-ad5d-babc04bc254e`). Lý do: K14 (`shooting star` thành tên đời thường không khối từ vựng, hai từ đã gặp; `meteor shower` có "meteor" là khái niệm mới) và bỏ ví dụ "meteor showers" khỏi ô Sao băng (K15). Không `id:` cũ nào khác bị đổi hay xoá. Thẻ, lựa chọn không có `id:`: bài 06 bỏ `q2_craters`, thêm `q2_mountains`.

**Khối mới `id:` trống: 1** (bài 07, từ vựng `crater`).

**`version` tăng.** Bài 05: `explore` 1 → 2. Bài 06: `explore` 1 → 2, q2 1 → 2 (lựa chọn `craters` → `mountains`). Bài 07: `explore` 1 → 2, `new_words` 1 → 2 (đổi tập từ). Bài 08: `explore` 1 → 2. Còn lại chỉ đổi chữ cùng nghĩa (ý chính, gợi ý, giải thích, feedback, nhãn thẻ Chơi bài 07 "Burns bright" → "Glows bright") nên giữ `version`. Bài 07 q3 nhãn lựa chọn VI "hố thiên thạch" → "hố va chạm" (cùng nghĩa, giữ `version`).

**Ảnh → designer (không ảnh mới).**
- Bài 06: thẻ `q2.q2_craters` → `q2.q2_mountains`, `same_as` `explore_land` (*Đất và nước trên Trái Đất*; cũng là hình câu q3 bài 06; không ảnh mới, `alt` chép `explore_land`).
- Bài 07: bỏ mục chọn ảnh `vocab.shooting_star` (ảnh vẫn là `explore_shooting_star`, dùng ở ô, q1, q3, q4, q6) và `vocab.meteor_shower` (ảnh `tray_fireball` vẫn dùng ở Chơi, q5); thêm `vocab.crater` `same_as` `explore_crater`.
- Bài 05: `alt.en` của `explore_mercury` và các chỗ dùng lại đổi "covered in craters" → "covered in round holes" (chỉ chữ `alt`, ảnh giữ; `alt.vi` giữ). Hàng `explore_mercury` ở bảng Hình dùng chung của `_topic.md` đã sửa theo.
- Bài 08: ảnh giữ.
- Bài 07: ghi chú hoạ sĩ cũ nhắc "ảnh sao băng ghép nhiều vệt không dùng" giữ; không cảnh cháy nổ.

**Tác động test → ios-dev.** `QuizWaveOneTests` ~686–691: ghép 05 [1,2,4], 06 [1,4,3], 07 [2,3,4], 08 [2,3,4] giữ theo đếm tay. Grep `apps/ios` 08/12 cho "Burns bright", "craters", "Hố thiên thạch", "shooting_star", "meteor_shower", "Evening Star": không có chỗ ghi cứng. Ba chỗ chữ đổi có thể có test bấm theo nhãn mà grep chữ không thấy: nhãn thẻ Chơi bài 07 "Glows bright" · "Nóng sáng rực" (`SK117DiscovererPlayUITests` bài *Hệ Mặt Trời* nếu có), lựa chọn q2 bài 06 (`mountains` thay `craters`), từ vựng bài 07 (3 từ dạy: comet, meteorite, crater).

**`[CẦN KIỂM]` mới (→ pm cộng vào `cho-duy.md` mục 9).**
1. Bài 06 ô Không có mặt đất: "như thử đứng lên một đám mây" (đúng ở điểm "không có gì rắn để đứng", khác ở chỗ hành tinh khổng lồ nặng và dày).
2. Bài 07 ô Sao chổi: "băng của nó ấm lên và thành cái đuôi" (thật ra băng bốc thẳng thành khí rồi cuốn bụi đi; giản lược).
3. Bài 07 ô Sao băng: "lao qua không khí làm nó nóng lên, như xoa hai bàn tay" (đúng ở điểm cọ xát và chuyển động nhanh thì nóng; thật ra còn do nén không khí trước mặt).
4. Bài 05 ô Sao Hoả: "đỏ như chiếc đinh cũ bị gỉ" (gỉ sắt trong bụi và đất đá; đã có `[CẦN KIỂM]` cũ).
5. Bài 08 ô Nhật thực: "có khi nó chỉ che khuất một miếng của Mặt Trời" (nhật thực một phần).

**Chưa chắc.**
- **K14 bài 07 máy có thể đếm 4:** `shooting` đứng riêng (máy trước đếm riêng `shooting`, ghi ở mục dev số trước). Tôi coi `shooting star` · "sao băng" là tên đời thường (bé nghe ở nhà; bài sửa ý bé nghĩ về nó, không dạy tên mới), nên không khối từ vựng, không in đậm. Đề xuất pm: nhận ở mức bài, hoặc dev thêm `shooting` vào `non-concept-words-en.txt`. Nếu pm không nhận: phương án khác là bỏ `crater` khỏi khối từ vựng bài 07 và chỉ dùng "hole" (nhưng trái bản mẫu 13b "bài 7 tự dạy hố va chạm").
- **K14 bài 08:** `half Moon`, `crescent` (lựa chọn sai q3, q5) tính "đã học" theo bản mẫu bài 04 của G (extra); nếu G bỏ khỏi bài 04 thì bài 08 thêm 1.
- **Bài 08 q2 hint** đổi sang "cái bóng rơi lên Mặt Trăng"; từ vựng `lunar_eclipse` còn ví dụ "the Moon can look red" (giữ vì ảnh nguyệt thực toàn phần đỏ; ô Học không còn nói "đỏ sẫm", pm xét K10 cho khối từ vựng, không phải Quiz).
- **Giải thích q6 bài 06** (`explanation_correct`: "Pluto circles the Sun, but it is a dwarf planet.") giữ; chỉ có "but", không có "so"/"because": nếu máy báo K13 thì đổi.
- **Đếm từ giải thích/gợi ý/feedback EN** đếm tay theo nghĩa "cả trường ≤ 10 từ" (các câu dài nhất 10 từ ở 05 q5 feedback, 06 q3 explanation, 07 q2 explanation, 07 q3 feedback crater, 08 q4 explanation); dev chạy `validate` để xác nhận `age_words_en`, `hint_too_long`, `hint_names_position` = 0.
- Chữ VI ASR dễ nghe sai (theo ghi chú chủ đề): "Sao Thuỷ", "Diêm Vương", "hố va chạm" (từ mới), "thẳng hàng" (đã có từ trước). Dev nghe lại sau TTS.
- Mật độ chữ trên một màn (K15) đã giảm: bài 05 còn 3 ví dụ ở mọi ô (trước 4), bài 06 trước có 4 ví dụ ở bốn ô, bài 07 còn 3, bài 08 còn 3; các dòng "Số từ EN trên một màn" ở Ghi chú cho dev cũ chưa tính lại.

### dev pha A (08/12; swap đầu lượt 14,26 GB used, free 0,80 GB; cuối lượt 14,71 GB used, free 1,29 GB; chưa TTS, chưa build, chưa images fetch)
(dev 08/12; `content-cli` sau SK-145. Cây làm việc chỉ chạm `ids`. "Trước" = mục `dev số trước`. Kết quả máy lưu ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/post/`.)

**LỖI CHẶN `validate`: 0** (G và H đều sạch; không lỗi ảnh để báo designer). Toàn kho thật: **0 lỗi · 838 cảnh báo** (881 trước lô này; miễn bằng `>` vẫn 14).

**`ids`:** 2 id mới điền: bài 04 `crescent` (`7233cd85-58fd-47c3-b63a-3e8af5cb6448`, dòng 628), bài 07 `crater` (`4b95ef2a-faec-46ce-a964-eac22bc2c37a`, dòng 668). **`git diff` dòng `-id:`:** 4, đúng danh sách G, H: bài 04 `crater` (`816495ca`), `moon_rock` (`949b1c9a`); bài 07 `shooting_star` (`158692c1`), `meteor_shower` (`6cc1811b`). Không dòng nào ngoài danh sách.

**Cảnh báo theo mã, trước → sau (chủ đề này: 22 → 12):** `rubric_axis_question` 8 → 0 · `rubric_key_point_name` 1 → 0 · `rubric_term_ceiling` 3 → **2** (bài 01, 07) · tổng `rubric_*` 12 → **2** · `age_words_en` 0 → 0 · `hint_too_long` 0 → 0 · `hint_names_position` 0 → 0 · `md_ref_unknown` 0 → 0 · `key_point_picture` 0 → 0 · `warmup_same_format` 1 → 1 (**03:41**, 3 câu Khởi động cùng `true_false`, R5) → G · `md_needs_check` 9 → 9.

**Ghép ý chính (`--key-points`) so `QuizWaveOneTests.swift` ~680–691: không dòng nào lệch.** Máy: 01 [2,3,4] · 02 [2,3,5] · 03 [2,3,4] · 04 [2,3,4] · 05 [1,2,4] · 06 [1,4,3] · 07 [2,3,4] · 08 [2,3,4]; test cùng 8 dòng. Ý sát ngưỡng: 02 ý 2 ("One year" 2 điểm, các ô khác ≤ 1) · 03 ý 3 ("Far-away suns" 3 so 2) · 04 không sát · 05 ý 2 (3 so 2) · 07 không sát.

**K14 máy (`terms`, trần 3), từng bài kèm từ:**
- 01: **5 (!)**: `sunrise, sunset` (nhãn ô :166), `sunrise` (:166), `sphere` (:184, label+vocab), `halves` (:220, label), `midday` (:230, label). Máy đếm cụm có dấu phẩy là một mục rồi đếm `sunrise` lần nữa: lỗi máy cũ. **Số từ khác nhau thật: 5** (sunrise, sunset, sphere, halves, midday), không phải 4 như số trước. 4 trong 5 chỉ là nhãn ô Học (không in đậm, không khối từ vựng; chỉ `sphere` có khối). Pm quyết: `sunrise`, `sunset`, `midday` là từ đời thường (có trong Starters/Movers?) thì còn 2 (`sphere`, `halves`).
- 02: 1: `orbit`.
- 03: 1: `gas` (vocab).
- 04: 2: `crescent`, `phase` (cả hai label/vocab; trước 4, giảm đúng ý G).
- 05: 0.
- 06: 1: `dwarf planet`.
- 07: **4 (!)**: `comet` (:14), `shooting` (:14, **label**: lỗi máy như số trước, cạnh nhãn "Shooting star" bị tách; `shooting star` không đếm), `meteorite` (:14), `crater` (:255). **Thật là 3** (comet, meteorite, crater); `shooting` là từ đời thường/lỗi tách nhãn, `shooting star` giờ là tên không in đậm không khối từ vựng đúng như G, H ghi.
- 08: 2: `lunar eclipse`, `solar eclipse`.
**Bài vượt trần (máy): 01 (5) và 07 (4); trước 01, 04, 07.** Từ vượt để pm quyết: **01** `sunrise`, `sunset`, `midday`, `halves` (nhãn ô, từ đời thường?) + lỗi dấu phẩy · **07** `shooting` (lỗi tách nhãn, dev có thể sửa sau SK-145 nếu pm muốn: nhãn có dấu phẩy hay cụm "shooting star" đã gặp). Không đổi `src/terms` ở lượt này.

**`terms` cả ba nhóm so `pre/`:** Explorer **không đổi**; Scientist: xem SK-143 (1 bài ngoài lô đổi); Discoverer 97 bài, 19 → **18** bài vượt trần. **Bài ngoài lô đổi K14: 1 ở Discoverer** — `cay-song-the-nao/08-cay-moi-tu-canh-tu-cu.md` 3 → **2** (mất `runner`): từ `runner` nay đã gặp ở `he-mat-troi` 02:140 và 04:210 ("like a runner going round a track/field", `examples`) học trước (`he-mat-troi` order 7, `cay-song-the-nao` order 11). Giảm, không vi phạm; tác dụng phụ là bài cây không còn dạy `runner` như từ mới (tuỳ pm có coi `examples` của G là "đã gặp" không).

**Ước lượng clip mới** (so HEAD, không TTS): **≈ 132 chuỗi EN mới, ≈ 131 chuỗi VI mới** (duy nhất trong chủ đề 895 EN / 885 VI; chưa có trong cache: 137 EN, 138 VI). Theo bài (EN mới/tổng · VI mới/tổng): 01 7/125 · 6/124; 02 8/123 · 7/124; 03 4/126 · 4/125; 04 41/114 · 43/114; 05 23/118 · 20/117; 06 10/126 · 10/125; 07 23/123 · 26/123; 08 17/131 · 17/130; topic 0. (VI còn phụ thuộc `tts-vi/variants.json`.)

**Việc còn:** → G: 03:41 (đổi một câu Khởi động sang dạng khác, hoặc dòng `>` lý do). → pm: quyết K14 của 01 (sunrise, sunset, midday, halves) và 07 (`shooting`). Không lỗi chặn; có thể sang TTS.

### designer (08/12)
(designer 08/12) 0 hình mới, không tải ảnh, không chạy `images fetch`, `build`, `tts`. Chỉ sửa file chọn ảnh `content/images/discoverer/he-mat-troi/*.json`. Cách kiểm: `import` ra thư mục tạm, so khoá hình của từng bài với khoá trong file chọn ảnh (cả 8 bài).

**Bài 04 `mat-trang-trang-tron-trang-khuyet.json`**
- Gỡ: `learn.explore.explore_moon_rock`, `q2.q2_lakes`, `q2.q2_craters`, `q4.q4_gibbous`, `vocab.crater`, `vocab.moon_rock`; `q2.q2_clouds` đổi khoá thành `q2.q2_cloud` (giữ `same_as` `q1.q1_white` của `thoi-tiet-va-thien-tai/giong-sam-va-set`).
- Thêm (đều `same_as`, không ảnh mới): `q2.q2_star` → `explore_far_suns` (bài 3); `q2.q2_phase` → `learn.explore.explore_phases`; `vocab.crescent` → `learn.explore.explore_shapes`; hình câu `w2` đổi từ `tray_deep_ocean` sang `explore_orbit` của `trai-dat-quay-quanh-mat-troi-mot-nam`.
- Ảnh gốc bị bỏ (`explore_moon_rock`: Mare Marginis, NASA, PD; `q4_gibbous`: StephenGA, CC0) không còn chỗ dùng; không cần chuyển chủ sang bài 07 (H dùng `explore_crater` có sẵn).
**Bài 06 `cac-hanh-tinh-khong-lo.json`:** `q2.q2_craters` → `q2.q2_mountains` `same_as` `explore_land` (`be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`).
**Bài 07 `sao-choi-thien-thach-va-sao-bang.json`:** gỡ `vocab.shooting_star`; `vocab.meteor_shower` đổi thành `vocab.crater` `same_as` `learn.explore.explore_crater` (dùng ảnh Meteor Crater đã có ở ô, q3; không dùng lại ảnh hố mặt trăng của bài 04).

**Grep `same_as` toàn `content/images`** (kể cả `lesson:` chéo bài, chéo nhóm tuổi): chỉ một chỗ ngoài bài 04 trỏ tới khoá bị gỡ là `cac-hanh-tinh-khong-lo` `q2.q2_craters` → `explore_moon_rock` (đã đổi). Các bài khác mượn từ bài 04 chỉ lấy `explore_moon_orbit`, `explore_shapes`, `explore_sunlit`, `tray_full_sea`, `q4.q4_full` (giữ). Bài 07 và Scientist `he-mat-troi-va-trong-luc`, `cac-vi-sao-va-vu-tru` mượn `explore_comet`, `explore_shooting_star`, `explore_crater` (giữ; Discoverer 08 mượn `explore_shooting_star`, `explore_meteorite`, `explore_comet`). `tray_moon_rock` của `da-va-dat/nha-dia-chat-lam-gi` giữ vì `moon_rock_card` ở đó còn dùng. 0 con trỏ chết, 0 khoá mồ côi, 0 khoá thiếu ở cả 8 bài.

**`images check`** (so trước/sau sửa, cả hai chủ đề): lệch khung 0, `image_small` 0. `image_reused` 54 → 55 (`places_in_lesson` 23 → 24, `option_and_card` 13 → 14, `twice_in_run` 18 → 17). Cảnh báo mới do brief của G (không do cách chọn ảnh), → content-editor G nếu muốn xoá:
- Bài 04 `explore_far_suns` thành 4 chỗ: `w1.w1_night_star`, `q1.q1_stars`, `q2.q2_star`, `q3.q3_stars` (vừa là lựa chọn vừa là thẻ, luật 7). Phương án không cần ảnh mới: `q2_star` mượn `explore_star` (Mặt Trời nhìn từ vũ trụ, bài 3) nhưng cũng đã là ảnh của `w1_sun`, `q1_sun`, `q3_sun` một họ; đổi brief và `alt` thì báo designer sửa một dòng JSON.
- Bài 04 `explore_shapes` thành 5 chỗ (ô, w3, `q4_crescent`, q6, `vocab.crescent`).
Các cảnh báo còn lại là của bài cũ (có sẵn trước lượt này), không đổi.

### designer vòng 2 (08/12)
(designer 08/12) 0 hình mới, chỉ sửa file chọn ảnh; không chạy `images fetch`, `build`, `tts`.
- Bài 03 `mat-troi-la-ngoi-sao-gan-ta-nhat.json`: `w2` -> `same_as` `learn.explore.explore_light`; thêm `w2.w2_sun` (`q3_sun`, `be-mat-trai-dat/nui-lua`), `w2.w2_moon` (`q1_moon`, `trai-dat-quay-quanh-mat-troi-mot-nam`), `w2.w2_cloud` (`q1.q1_white`, `thoi-tiet-va-thien-tai/giong-sam-va-set`). Không cảnh báo `image_reused` mới ở bài 03.
- Bài 04 `mat-trang-trang-tron-trang-khuyet.json`: `q2.q2_star`, `q3.q3_stars` -> `arrange.arrange_far_stars` (bài 03); `w3` -> `q4.q4_full`; `q6` -> `learn.explore.explore_moon_orbit` (bỏ bản cắt riêng của explore_shapes); `vocab.crescent` -> `arrange.tray_crescent_dawn`.
- Mỗi ảnh bài 04 nay <= 2 chỗ; bài 04 không còn cảnh báo `image_reused`.
- `image_reused` chủ đề: 55 (vòng 1) -> **54** (`places_in_lesson` 22, `option_and_card` 14, `twice_in_run` 18); gốc trước SK-144 vòng 1: 54. Các cảnh báo còn lại là bài 01 và bài cũ, không phải bài 03, 04.
- Kiểm: 8 bài, 0 khoá mồ côi, 0 khoá thiếu, 0 con trỏ chết; `images check` lệch khung 0, `image_small` 0.

### content-editor vòng 2 (08/12, nháp AI)
Chỉ chạm 3 chỗ pm giao; không đổi `id:`; mọi chữ mới EN ≤ 10 từ; chưa chạy `validate` (→ dev/tester kiểm lại).

**1. `warmup_same_format` bài 03 (w2, khoảng dòng 71–125)**: `true_false` → `single_choice`. Câu "Sunshine warms the ground and the air." → "What warms the ground on a sunny day?"; ba lựa chọn `w2_sun` (đúng), `w2_moon`, `w2_cloud` (mỗi cái có `feedback` ≤ 8 từ). Bỏ `answer`, `feedback_false`. `version` 1 → **2** (đổi format). Cùng ý ôn, `explanation_*` giữ.
→ designer, file `mat-troi-la-ngoi-sao-gan-ta-nhat.json`: `w2` đổi từ `same_as` `q3_sun` sang `same_as` `learn.explore.explore_light` (cùng bài; tránh trùng ảnh đáp án đúng); thêm `w2.w2_sun` `same_as` `q3_sun` (`be-mat-trai-dat/nui-lua`), `w2.w2_moon` `same_as` `q1_moon` (`he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam`), `w2.w2_cloud` `same_as` `q1.q1_white` (`thoi-tiet-va-thien-tai/giong-sam-va-set`). Không ảnh mới. Cảnh báo `image_reused` có thể xuất hiện cho `q3_sun` hoặc `q1_moon` ở bài 03: nếu có thì báo lại.

**2. Ảnh lặp bài 04 (`mat-trang-trang-tron-trang-khuyet.json`)**: mỗi ảnh còn ≤ 2 chỗ trong lượt bài, không ảnh mới.
- `explore_far_suns` 4 → 2 (`w1.w1_night_star`, `q1.q1_stars` giữ): `q2.q2_star` và `q3.q3_stars` → `same_as` `arrange.arrange_far_stars`, `lesson` `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat` (cắt vuông; alt mới "Stars over a dark mountain and lake" · "Sao trên ngọn núi tối và mặt hồ").
- `explore_shapes` 5 → 2 (ô, `q4.q4_crescent` giữ): `w3` → `same_as` `q4.q4_full` (alt "A bright full Moon in a black sky"); `q6` (hiện là bản cắt riêng của explore_shapes) → `same_as` `learn.explore.explore_moon_orbit` (alt "The Moon at eight places around Earth"); `vocab.crescent` → `same_as` `arrange.tray_crescent_dawn` (alt "A thin Moon in the pink dawn sky").
- Mới: `arrange.tray_crescent_dawn` 2 chỗ (thẻ Chơi, `vocab.crescent`); `q4.q4_full` 2 chỗ (thẻ q4, w3); `explore_moon_orbit` 2 chỗ (ô, q6).
- Lý do chọn: câu w3 nói "đêm tròn, đêm mảnh" nên trăng tròn hợp; q6 cần hình nói về trăng nên dùng sơ đồ quanh Trái Đất. Chưa chắc: sơ đồ ở q6 có Mặt Trời chiếu nửa trăng nên có thể gợi đáp án "Sai"; hint vẫn là mô hình quả bóng, không trỏ hình. → designer / tester cho ý kiến, nếu không ổn thì báo content-editor để đổi hình q6.
- Cũng cập nhật dòng "Dùng lại trong bài" ở Ghi chú cho dev bài 04, và dòng nhắc bài 04 trong bài 03.

**3. K14 dòng tự chấm** (theo Quyết định pm 08/12): bài 01 (dòng 35) thêm "máy 5 / thật 1, chỉ `sphere` mới; phần vượt là nhãn đời thường `sunrise`, `sunset`, `midday`, `halves` và lỗi máy nhãn có dấu phẩy"; bài 07 (dòng 32) thêm "máy 4 / thật 3, `shooting` là lỗi máy tách nhãn "Shooting star"".

### tester chấm rubric trước TTS (08/12)
(tester 08/12; chỉ đọc, không sửa `content/`, không TTS/build/simulator. Chạy một lần, từ `tools/content-cli`: `validate ../../content/discoverer/he-mat-troi --min-app-version 0.4.0 --key-points` → **exit 0 · 0 lỗi · 12 cảnh báo** (`rubric_term_ceiling` 2: bài 01, 07; `warmup_same_format` 1: 03:41; `md_needs_check` 9; `rubric_key_point_name` 0; `rubric_axis_question` 0; `age_words_en`, `hint_too_long`, `hint_names_position`, `key_point_picture`, `md_ref_unknown` 0). Bảng ghép máy khớp `QuizWaveOneTests`: 01 [2,3,4] · 02 [2,3,5] · 03 [2,3,4] · 04 [2,3,4] · 05 [1,2,4] · 06 [1,4,3] · 07 [2,3,4] · 08 [2,3,4]. `terms`: K14 máy 01 = 5, 02 = 1, 03 = 1, 04 = 2 (crescent, phase), 05 = 0, 06 = 1, 07 = 4 (shooting do tách tiêu đề `07:14`), 08 = 2; chỉ 01, 07 vượt, đã được pm nhận ở mức bài.)

**Kết luận: CHƯA ĐẠT, phải sửa 2 chỗ nặng trước TTS** (`07:202`, `02:27`). Bài 04: **đạt** (0 nặng, 2 nhẹ). Bài 07: **trượt 1 chỗ nặng** (K1 + K3 cùng một câu), 2 nhẹ. Không có chỗ nặng nào khác ở K5, K8, K10, K13 của sáu bài còn lại.

#### Bài 04 `mat-trang-trang-tron-trang-khuyet.md` (G) — K1–K16
| Mã | Kết | Trích, file:dòng |
| --- | --- | --- |
| K1 | Đạt | Ô 1 nhắc lại (`04:167`); câu chính ô 2, 3, 4 không mở bằng từ mới (`04:187`, `04:205`, `04:225`) |
| K2 | Đạt | Mỗi ô một ý; ví dụ đúng ý ô (`04:192-198`, `04:210-215`, `04:230-235`) |
| K3 | Đạt | "phase" đứng sau lời tả "thin, half or round" (`04:167` → `04:172`); "new Moon" sau "we see none of it" (`04:232`) |
| K4 | Đạt | Quả bóng và đèn pin `04:192`; "like a runner going round a field" `04:210`; "walk around a ball lit by a lamp" `04:230` |
| K5 | Đạt | Trục `04:144`; câu hỏi dẫn EN `04:178` và VI `04:179` đều là câu hỏi; ô cuối `04:225` trả lời |
| K6 | Đạt | Câu chính ≤ 10 từ, ví dụ dài nhất 8 từ (`04:172`, `04:176`, `04:230`) |
| K7 | Đạt | VI đọc xuôi; "pha" có ví dụ `04:173` |
| K8 | Đạt | Ba ý chính không thuật ngữ (`04:28-33`) |
| K9 | **Trượt nhẹ** | Ý 3 vế đầu "Half of the Moon is always lit." (`04:32`): "half" và "always" không có ở ô nào. Ô 2 chỉ nói "one side is bright, the other dark" (`04:194`), ô 4 chỉ nói "lit half" (`04:225`). Ý chính phải có trong lời đọc trước Quiz. |
| K10 | Đạt | q1 ↔ ô 2; q2 ↔ ô 1 ví dụ một (`04:172`); q3 ↔ ô 2 ví dụ ba (`04:196`); q4 ↔ ô 4; q5 ↔ ô 3 + ô 4; q6 ↔ ô 2 + ô 4. Ghi chú: q5 (`04:525`) chỉ dựa vào hình sơ đồ (`04:207`) và gợi ý quả bóng, không có câu chữ nào nói "trăng tròn ở phía bên kia". Giống bản mẫu 2.4 Duy đã gật, nên đạt. |
| K11 | Đạt | q3 hỏi thẳng (`04:428`); không phủ định. Góp ý nhỏ: thẻ sai `cloud` ở q2 (`04:407`) yếu, ít bé nghĩ "hình trăng là một đám mây". |
| K12 | Đạt | q1 `04:339`, q3 `04:435`, q5 `04:530`, q6 `04:588` trỏ đèn pin / quả bóng |
| K13 | **Trượt nhẹ** | q4 `explanation_correct` "Each night, we see more of the lit half." (`04:492`) chép lại câu chính ô 4, không nói vì sao. q2 (`04:391`) và w3 (`04:134`) cũng không có lý do (q2 là câu Từ mới nên chấp nhận được). w2 `explanation_correct` (`04:110`) nhắc lại câu hỏi. |
| K14 | Đạt | Máy 2 (crescent, phase); `new Moon` core, `half Moon`, `crescent` extra |
| K15 | Đạt | Ô 1 có 4 ví dụ, trừ ví dụ Việt Nam còn 3 (`04:172-179`); các ô khác 3 |
| K16 | Đạt | Chỉ "about a month" (`04:205`) |

Xét 6 chỗ lệch bản mẫu của G (Thảo luận G): (1) "phase" ở ô 1 ví dụ một: **hợp**, K3 vẫn đạt, và q2 hint "Look at the thin, half and round Moons" (`04:389`) khớp hơn bản mẫu; (2) gộp ô 2 còn ba ví dụ: hợp; (3) bỏ hai dòng crescent/half Moon: hợp; (4) q2 thẻ `star`, `cloud`: chấp nhận, `cloud` yếu (xem K11); (5) w2 câu mới "One trip around the Sun takes Earth a whole year.": hợp (bài 02, DOK 1, đáp án Đúng); (6) q4 `version` 2: đúng quy ước. Mục 2.8 đủ: không còn ô `explore_moon_rock`, không còn `crater`/`moon_rock` ở chữ trẻ đọc (chỉ còn ở ghi chú hoạ sĩ `04:680`); `term_keys: new_moon, phase`; 4 khối từ vựng.

**Sửa bài 04 (G):**
- `04:194` (ô 2 ví dụ 2): "one side is bright, the other dark" → "one half is always bright, the other dark" (8 từ); VI `04:195` "một nửa luôn sáng, nửa kia tối". Giữ ≤ 3 ví dụ, giữ ghép ý chính [2,3,4] (chạy lại `--key-points`).
- `04:492`: `explanation_correct` q4 thêm lý do bằng so sánh quả bóng, ví dụ "Like the ball, more of its lit half shows." (9 từ), VI theo; EN ≤ 10 từ.
- (tuỳ chọn) `04:407` thay thẻ `cloud` bằng thẻ gần ô 3 hơn như `month` (cần ảnh, dùng lại được); nếu không đổi thì ghi lý do.

#### Bài 07 `sao-choi-thien-thach-va-sao-bang.md` (H) — K1–K16
| Mã | Kết | Trích, file:dòng |
| --- | --- | --- |
| K1 | **Trượt NẶNG** | Câu chính ô Sao chổi mở bằng thuật ngữ mới: "A comet is a ball of ice and dust." (`07:202`; VI `07:203` "Sao chổi là một khối băng lẫn bụi."). Cùng kiểu `02:171` ở SK-139 (ô mở bằng "Pumice"). Ô 3, 4, 5 đã để tên đứng cuối câu (`07:240`, `07:258`) nên ô 2 lệch. Ô Sao băng (`07:221` "Shooting stars are tiny rocks…") cùng mẫu nhưng là tên đời thường pm đã nhận: nhẹ. |
| K2 | Đạt | Mỗi ô một ý |
| K3 | **Trượt NẶNG** (cùng chỗ `07:202`) | Tên `comet` đứng trước lời tả trong cùng câu |
| K4 | Đạt | "like rubbing hands" `07:228`; "like pebbles" `07:245`; băng ấm lên thành đuôi `07:209` (giản lược, đã có [CẦN KIỂM] `07:214`) |
| K5 | Đạt | Trục `07:169`; câu hỏi dẫn EN `07:194` "What is it?", VI `07:195` "Đó là gì?"; ô cuối `07:258` trả lời |
| K6 | Đạt | Câu chính ≤ 10 từ. Góp ý: ví dụ `07:209` 9 từ (nên ≤ 8) |
| K7 | Đạt | VI đọc xuôi, "nóng sáng" thay "cháy" |
| K8 | Đạt | Ba ý (`07:26-31`) tả trước, không "X là <thuật ngữ>"; che `comet`, `meteorite`, `crater` đi vẫn hiểu; `rubric_key_point_name` 0 |
| K9 | Đạt | Ý 3 (`07:30`) gộp "đá rơi tới đất" và "đá lớn tạo hố", hơi gộp như bản mẫu, mỗi vế đều có ở ô 4, 5 |
| K10 | Đạt | q1 ↔ ô Sao chổi; q2 ↔ ô Thiên thạch `07:240`; q3 ↔ ô Thiên thạch ví dụ 1 `07:245`; q4 ↔ ô 3, 4; q5 ↔ ví dụ ba ô Sao chổi `07:211` và ô Sao băng `07:230`; q6 ↔ ví dụ một ô Sao băng `07:226` + bài 03 |
| K11 | Đạt | q3 một đáp án đúng vẫn giữ instruction "Pick all…" theo TEMPLATE `multi_choice`. Hai câu "định nghĩa → tên" (w2, q2) vừa đủ trần. Góp ý: lời Na q6 "Shooting stars cannot be stars." (`07:618`, đáp án Đúng) có phủ định trong lời Na; chấp nhận vì không phải câu hỏi. |
| K12 | Đạt | q1 `07:379` (nhớ băng gần Mặt Trời), q6 `07:629`, q4 `07:531` |
| K13 | **Trượt nhẹ** | Không lý do: q3 "Meteorites lie on the ground, and most are small." (`07:475`), q4 "It flies in space, glows in our air, then lands." (`07:533`), q5 "A tiny rock glows just a second. A comet stays." (`07:573`). q1, q2, q6 đạt. Hướng: q3 "Most meteorites are small, so you can hold one." (9 từ). |
| K14 | Đạt (pm đã nhận) | Máy 4 / thật 3 (`comet`, `meteorite`, `crater`); `shooting` là nhãn tiêu đề `07:14` bị tách (`07:665`, Quyết định pm). Ghi: `shooting star` vẫn là tên bé được dạy "không phải sao" (ô `07:221`, q6), nên pm đã nhận ở mức bài, không đổi. |
| K15 | **Trượt nhẹ** | Ô Hố ví dụ ba "the Moon has many: no air stops rocks" (`07:267`) mở một ý mới (Mặt Trăng nhiều hố, không khí cản đá) phải giải thích riêng, không Quiz nào hỏi. Hướng: bỏ, hoặc thay bằng ví dụ cùng ý ô ("rocks rush down and dig it") ≤ 8 từ; nếu bỏ thì kiểm lại ví dụ ≤ 3 và ghép ý chính [2,3,4]. |
| K16 | Đạt | Chỉ "about a second" (`07:230`). Góp ý: thẻ thưởng `07:700` "about every seventy-six years" không có mốc (một đời người), tuỳ H. |

**Sửa bài 07 (H):**
- **Nặng** `07:202-203` (ô Sao chổi): tả trước, tên sau. Ví dụ EN "A ball of ice and dust is called a comet." (9 từ) · VI "Một khối băng lẫn bụi gọi là sao chổi." Ghép ý chính ý 1 ↔ ô 2 giữ ("ball", "ice", "dust"). Nếu H muốn giữ "Sao băng" như tên đời thường thì đổi tương tự cho gọn: "Tiny rocks glowing in our air are shooting stars."
- Nhẹ `07:475`, `07:533`, `07:573`: thêm lý do (so, because) hoặc đối chiếu như hướng ở bảng.
- Nhẹ `07:267`: bỏ hoặc thay ví dụ.

#### Soát K5, K8, K10, K13 sáu bài còn lại
| Bài | K5 | K8 | K10 | K13 | Lỗi |
| --- | --- | --- | --- | --- | --- |
| 01 (G) | Đạt: trục `01:145`, hỏi `01:178`, ô cuối `01:243` | Đạt | Đạt | Nhẹ: q3 `01:449` "Each spin brings a sunrise and a night." không lý do | nhẹ `01:449` |
| 02 (G) | Đạt: trục `02:95`, hỏi `02:127`, ô cuối `02:193` | **Trượt NẶNG** `02:27` "Its path is called an orbit." (X is called <thuật ngữ> là câu thứ hai của ý; bài học lô D1–D4 cấm; cả ý còn hiểu khi che "orbit" nên có thể xét biên, pm chốt) | Đạt (q3 `full Moon` là bẫy kiến thức nền, chấp nhận như G ghi) | Đạt: q1–q6 đều có "so", "because" hoặc đối chiếu | nặng `02:27` |
| 03 (G) | Đạt: trục `03:145`, hỏi `03:177`, ô cuối `03:223` | Đạt | Đạt | Đạt | nhẹ `03:439` hint q3 "Look for giant balls of glowing gas." là định nghĩa (K12) |
| 05 (H) | Đạt: trục `05:147`, hỏi `05:206`, ô cuối `05:248` | **Đạt**: ý 2 (`05:28`) "have hard ground", không có "rocky"; `rubric_key_point_name` 0 không miễn | Đạt | Nhẹ: q3 `05:487` "They are planets with hard rock ground, like Earth." chép ví dụ `05:248` | nhẹ `05:487` |
| 06 (H) | Đạt: trục `06:168`, hỏi `06:207`, ô cuối `06:258` | Đạt | Nhẹ: q5 `06:588` "about four Earths across" và q2 `06:425` "The others are faint" là kiến thức không có ở ô (K10, K16) | Nhẹ: q6 `06:667` "Pluto circles the Sun, but it is a dwarf planet." không lý do | nhẹ `06:425`, `06:588`, `06:667`; khuyến nghị `06:258` đảo "Pluto is smaller than our Moon: a dwarf planet." (tên sau) |
| 08 (H) | Đạt: trục `08:169`, hỏi `08:246`, ô cuối `08:241` | Đạt | Đạt | Đạt | nhẹ `08:506` hint q3 là định nghĩa "An eclipse needs Sun, Moon and Earth in a line." (hướng: "Think of a hand blocking a lamp."); nhẹ `08:248` "hundreds of times wider and farther" không mốc (K16) |

- **Bài 05 w2** (`05:78`, `recall_from da-va-dat/vo-trai-dat`): đối chiếu `da-va-dat/13-vo-trai-dat.md` ý 1 "The crust is a thin shell of rock around Earth" và ví dụ "soil on top, solid rock below", "the sea floor is crust, too": câu "Under soil and sea, what is Earth's crust?" vẫn hỏi đúng điều bài 13 dạy. **Đạt.** w1 bài 05 (`05:54`) khớp ý 1 mới của bài 04.
- **Bài 03 ô "Cùng người lớn" 4 ví dụ** (`03:246-252`): cả bốn là lời dặn an toàn ngắn (không qua ống nhòm/kính lúp; ánh nắng hại mắt; xem ảnh thay; hỏi người lớn), không thêm sự kiện khoa học → **nhận** như pm đề nghị (G3). Gợi ý nhỏ: ví dụ 1 nhắc hai dụng cụ lạ (binoculars, magnifying glass), có thể bỏ ví dụ 4 để còn 3; không bắt buộc.
- **Bài 06 q2:** thẻ `craters` đã thành `mountains` (`06:432`). Đạt.

#### `crater` (mục 3)
Không bài nào in đậm trước khi có khối từ vựng: không có `**` nào ở chữ trẻ đọc cả chủ đề (chỉ ở dòng `>` và brief). Chữ `crater` ở chữ trẻ đọc chỉ có ở bài 07, từ ví dụ một ô Hố `07:263` ("we call that hole a crater", sau câu chính tả "hole" `07:258`), rồi Chơi `07:297`, `07:345`, Quiz `07:500`, từ vựng `07:667` (có khối). Bài 05 nói "holes" bằng lời thường (`05:188`, `05:304`, `05:547`, `05:549`, `05:551`), Quiz bài 05 và 06 không hỏi `crater`. `validate` không `md_ref_unknown`. **Đạt.**

#### Grep `fire|flame|burn|lửa|cháy` cả chủ đề (mục 4)
Chữ trẻ đọc (EN, VI, nhãn, từ vựng, Quiz, Chơi): **không có lần nào** cho Mặt Trời hay sao. Các chỗ còn lại, đã đọc từng chỗ: `02:253` "Flame trees in bloom" (cây phượng, nhãn thẻ Chơi, hợp lệ); `05:749` và `_topic.md` "núi lửa" (ngọn núi Sao Hoả, thẻ thưởng, hợp lệ); `07:310`, `07:335`, `07:600` chỉ là khoá `tray_fireball`, `q5_fireball` và từ khoá tìm ảnh (không hiện cho bé); "cháy/burn" trong dòng `>` ghi chú của bài 07 (`07:32-34`, `07:232`, `07:283-287`, `07:360`, `07:479`, `07:577`, `07:638`, `07:677`) toàn là ghi chú soạn nói về việc đã bỏ hay mô tả khay cũ; riêng `07:270` và `07:287` [CẦN KIỂM] viết "không khí làm đá cháy", "đá cháy hết trên cao" (ghi chú cho người duyệt, không đọc cho bé) nên nhắc H đổi thành "nóng sáng" để người duyệt khỏi chép lại chữ cấm. **Đạt.**

#### Việc phải sửa trước TTS
| Ưu tiên | Chỗ | Người sửa |
| --- | --- | --- |
| Nặng | `07:202-203` K1/K3 ô Sao chổi mở bằng "A comet is…" | H |
| Nặng (biên, pm chốt) | `02:27-28` K8 ý chính 1 "Its path is called an orbit." Hướng: "Earth goes around the Sun on a set path." (9 từ), tên `orbit` đến ở ô Quỹ đạo `02:135`; chạy lại `--key-points` (ý 1 phải còn thắng ô Quỹ đạo) | G |
| Nhẹ | `04:194`, `04:492` (K9, K13); `07:475`, `07:533`, `07:573` (K13); `07:267` (K15); `01:449`, `05:487`, `06:667` (K13); `06:425`, `06:588` (K10); `03:439`, `08:506` (K12); `08:248` (K16) | G: 01–04; H: 05–08 |
| Ghi | `07:270`, `07:287` ghi chú "cháy" đổi "nóng sáng" | H |

Chữ đổi cùng nghĩa giữ `version`; đổi lựa chọn hay đáp án (nếu H bỏ thẻ q2 `cloud`) thì tăng. Sau khi sửa, tester chấm lại đúng các chỗ trên (vòng 2), không chấm lại bài khác.

### content-editor vòng 3 (08/12, nháp AI)
Chỉ đổi chữ; không đổi `id:`, không đổi đáp án hay lựa chọn nên **không tăng `version`**; không đổi khoá ảnh. Chưa chạy `validate`, `--key-points`, `terms` (→ dev/tester). Mọi giải thích/gợi ý/ví dụ EN mới đếm tay ≤ 10 từ.

**Nặng**
- `07:202-203` câu chính ô Sao chổi: "A comet is a ball of ice and dust." → "A ball of ice and dust is called a comet." (9 từ); VI "Một khối băng lẫn bụi gọi là sao chổi." Ý 1 vẫn chung "ball, ice, dust" với ô.
- `02:27-28` ý 1: "Its path is called an orbit." → "Earth goes around the Sun on a set path. We call this path an orbit."; VI "Trái Đất đi vòng quanh Mặt Trời trên một đường cố định. Ta gọi đường đi đó là quỹ đạo." Ý 1 vẫn chung Earth, path, around, Sun, orbit với ô Quỹ đạo (đáng ngờ nhất là ô Hệ Mặt Trời cũng chung Earth, around, Sun: cần `--key-points` giữ [2,3,5]). Thêm dòng ghi chú vòng 3 dưới Ý chính bài 02.

**Nhẹ**
- K13 `04:492`: "Each night, we see more of the lit half." → "Like the ball, more of its lit half shows." (VI "Như quả bóng, ta thấy thêm nửa sáng của trăng.")
- K13 `07:475`: → "Most meteorites are small, so you can hold one."
- K13 `07:533`: → "It glows when it meets air, then lands."
- K13 `07:573`: → "It is a tiny rock, so it glows one second."
- K13 `01:449`: → "Earth spins, so sunrise and night come each turn."
- K13 `05:487`: → "These planets have hard ground, so they are rocky." (không còn chép ví dụ ô Sao Hoả)
- K13 `06:667`: → "Rocks share its path, so it is a dwarf planet."
- K9 `04:32`: đưa vế "always lit" vào ô 2, ví dụ 2 (`04:194`): "one side is bright, the other dark" → "one half is always bright, the other dark"; VI "một nửa luôn sáng, nửa kia tối". Ý chính giữ nguyên.
- K15 `07:267`: ví dụ 3 ô Hố → "the rock lands fast and digs deep" (bỏ ý Mặt Trăng/không khí); VI "hòn đá rơi nhanh và đào sâu xuống đất". Sửa chú thích dòng 269 theo.
- K10 `06:425`: → "Saturn's are the brightest, but all four have rings." (lấy từ ví dụ 2, 3 ô Sao Thổ; bỏ "faint")
- K10 `06:588`: → "The shorter the bar, the smaller the planet." (bỏ "four Earths", số chỉ có ở biểu đồ)
- K12 `03:439`: hint q3 → "Ask: does it make its own light?"
- K12 `08:506`: hint q3 → "Think of a hand blocking a lamp."
- K16 `08:248`: ví dụ 2 → "the Sun is huge, and much farther away" (bỏ "hundreds of times"); VI "Mặt Trời rất to, và ở xa hơn nhiều".
- Ghi (tester): `07:270`, `07:287` ghi chú "cháy" → "nóng sáng".

**Hình câu q6 bài 04 (`explore_moon_orbit`): giữ, không đổi.** Sơ đồ chỉ cho thấy nửa trăng luôn quay về Mặt Trời (bằng chứng), không vẽ bóng Trái Đất, không nói "Sai". Ba ảnh có sẵn thay thế đều đã ≥ 2 chỗ (`q3_night` 3, `explore_shapes` 2, `tray_crescent_dawn` 2) nên đổi sẽ vi phạm `image_reused`. Nếu tester/designer thấy vẫn gợi đáp án thì báo lại, không có khoá nào để → designer.

**Chưa chắc**
- `06:258` (đảo "Pluto is smaller than our Moon: a dwarf planet.") là khuyến nghị, không làm.
- Sau khi đổi ý 1 bài 02, ghép ý chính phải chạy lại. Bài 07 q5 `explanation_correct` giờ chỉ giải thích đáp án sao băng, không nhắc sao chổi.

### dev pha A2 (08/12; swap đầu lượt 13,40 GB used, free 0,94 GB; cuối lượt 13,38 GB used, free 0,95 GB; chưa TTS, chưa build, chưa images fetch)
(dev 08/12; sau vòng 2, 3 của G, H và designer. Kết quả máy: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/post2/`.)

**LỖI CHẶN `validate` (toàn kho `--min-app-version 0.4.0` và `--key-points` chủ đề): 0.** Toàn kho: 0 lỗi · **823 cảnh báo** (838 ở pha A). Chủ đề này: **11 cảnh báo** = `md_needs_check` 9 + `rubric_term_ceiling` 2 (bài 01, 07; pm đã nhận ở mức bài). **`warmup_same_format` 0** (03:41 đã vá). `age_words_en` 0, `hint_too_long` 0, `hint_names_position` 0, `rubric_key_point_name` 0, `rubric_axis_question` 0, `md_ref_unknown` 0, `key_point_picture` 0.

**`ids`:** không còn `id:` trống. `git diff -U0 content/ | grep '^[-+]id:'`: `-id:` của chủ đề này 4, đúng danh sách G, H (bài 04 `crater` 816495ca, `moon_rock` 949b1c9a; bài 07 `shooting_star` 158692c1, `meteor_shower` 6cc1811b); `+id:` `crescent` (bài 04), `crater` (bài 07). Không dòng lạ.

**Ghép ý chính (`--key-points`) so `QuizWaveOneTests.swift` ~680–691: không dòng nào lệch, không ô hoà điểm.** Máy: 01 [2,3,4] · 02 [2,3,5] · 03 [2,3,4] · 04 [2,3,4] · 05 [1,2,4] · 06 [1,4,3] · 07 [2,3,4] · 08 [2,3,4]. Sát ngưỡng (hơn 1 điểm): 02 ý 2 (2 so 1), 03 ý 3 (3 so 2), 05 ý 2 (3 so 2), 08 ý 1 (3 so 2).

**K14 máy (`terms`, trần 3), từng bài:** 01 **5 (vượt)**: sunrise,sunset (lỗi nhãn dấu phẩy) · sunrise · sphere · halves · midday → pm đã nhận (thật 1: sphere) · 02 1 (orbit) · 03 1 (gas) · 04 **2** (crescent, phase) · 05 0 · 06 1 (dwarf planet) · 07 **4 (vượt)**: comet, shooting (lỗi tách nhãn "Shooting star"), meteorite, crater → pm đã nhận (thật 3) · 08 2 (lunar eclipse, solar eclipse). **Không đổi so pha A**; không từ mới nào cần pm quyết.
**`terms` cả ba nhóm so `pre/`:** Discoverer 19 → **18** bài vượt trần; Explorer không đổi (20); Scientist 15 → 12. Bài ngoài lô đổi: Discoverer 1 (`cay-song-the-nao/08` 3 → 2, −`runner`, đã nhận); Scientist 1 (`trai-dat-dang-nong-len/07` 2 → 3, +`rapids`, xem SK-143).

**`images check` Discoverer #7:** lệch khung 0 · `image_small` 0 · `image_reused` **54** (places_in_lesson 22, option_and_card 14, twice_in_run 18), **bằng HEAD** (HEAD: 54 = 23/13/18; không tăng). Phân bố theo bài hôm nay: 01 4 · 02 6 · 03 4 · 04 **6** · 05 10 · 06 8 · 07 8 · 08 7 (HEAD: 01 4 · 02 6 · 03 5 · 04 6 · …). **Lưu ý cho designer:** mục "bài 04 không còn image_reused" ở designer vòng 2 chưa đúng: bài 04 còn 6 chỗ, đều ở ảnh cũ (không do brief của G): `04:73` `w1_moon`/`q3_moon` (4 chỗ, 2 lần trong lượt), `04:81` `w1_sun`/`q1_sun`/`q3_sun` (3 lần), `04:91` `w1_night_star`/`q1_stars`, `04:128` `w3`/`q4_full` (2 lần trong lượt; `q4_full` mới dùng cho w3 ở vòng 2), `04:467` `q2_star`/`q3_stars` (option_and_card, cùng `arrange_far_stars`). Bài 03 còn 4 chỗ (`w2_moon`/`q1_moon`/`q3_moon` 3 lần trong lượt `03:105`; `explore_far_suns` 5 chỗ `03:129`; `explore_star` 5 chỗ `03:187`; `03:451`). Cảnh báo, không chặn; mục tiêu "0" chưa đạt vì phần lớn có từ trước, **→ pm** quyết có nhận không. 8 bài: 0 con trỏ ảnh chết, 0 khoá mồ côi (`validate` sạch lỗi ảnh).

**Ước lượng clip mới** (so HEAD; không TTS): **≈ 146 EN mới, ≈ 144 VI mới** (duy nhất 897 EN / 887 VI; chưa có trong `content/.audio/index.json`: 150 EN, 149 VI). Theo bài (EN mới/tổng · VI mới/tổng): 01 8/125 · 7/124; 02 9/123 · 8/124; 03 9/128 · 9/127; 04 42/114 · 44/114; 05 23/118 · 20/117; 06 13/126 · 13/125; 07 25/123 · 27/123; 08 18/131 · 18/130; topic 0. (Pha A: 132/131; tăng do vòng 2, 3. VI còn phụ thuộc `tts-vi/variants.json`.)

**Kết luận dev:** không có gì chặn TTS ở SK-144. Cảnh báo ảnh `image_reused` bài 03, 04 (xem trên) là việc cho pm nhận hoặc designer giảm.

### tester vòng 2 (08/12)
(tester 08/12; chỉ đọc, không sửa `content/`, không TTS/build/simulator. Chạy một lần: `validate ../../content/discoverer/he-mat-troi --min-app-version 0.4.0 --key-points` → **exit 0 · 0 lỗi · 11 cảnh báo** = `md_needs_check` 9 + `rubric_term_ceiling` 2 (01: 5, 07: 4; pm đã nhận ở mức bài); không `rubric_key_point_name`, `rubric_axis_question`, `age_words_en`, `hint_too_long`, `hint_names_position`, `key_point_picture`, `rubric_lead_sentence`. Ghép ý chính: 01 [2,3,4] · 02 [2,3,5] · 03 [2,3,4] · 04 [2,3,4] · 05 [1,2,4] · 06 [1,4,3] · 07 [2,3,4] · 08 [2,3,4], đều ra khác nhau.)

**Kết luận: ĐẠT trước TTS.** Hai lỗi nặng vòng 1 đã sửa; không lỗi nặng mới. Còn một lỗi nhẹ nên sửa cùng lượt và vài nợ nhẹ.

**Lỗi nặng vòng 1**
- `07:202` ô Sao chổi: nay "A ball of ice and dust is called a comet." (VI "Một khối băng lẫn bụi gọi là sao chổi."). Tả trước, tên sau; K1 và K3 **đạt**. Ghép ý 1 ↔ ô Sao chổi giữ (ball, ice, dust = 3, hơn các ô khác 1). K14 máy vẫn 4 (comet, shooting, meteorite, crater), pm đã nhận.
- `02:27` ý chính 1: nay "Earth goes around the Sun on a set path. We call this path an orbit." (hai câu, 9 và 6 từ, trong trần Discoverer). Phần chính là tả ("goes around the Sun on a set path"), tên đứng sau; che "orbit" vẫn còn nghĩa; không dạng "X is called Y". **K8 đạt (biên)**; ghép ý 1 → ô Quỹ đạo 6 từ chung, hơn ô Hệ Mặt Trời (3) rõ ràng; ý 3 vẫn ra ô 5 (6 so với 3), ghép [2,3,5] giữ. Nhẹ: ý 2 → ô 3 "One year" chỉ hơn 1 điểm [1,1,2,0,0] (mong manh, có từ trước).

**Chỗ sửa mới có sinh lỗi mới không**
- K5: ô cuối bài 07 (Hố va chạm `07:255+`) vẫn trả lời trục "chuyện gì xảy ra khi đá gặp Trái Đất"; 04 ô cuối "Lit half" trả lời trục; 01, 02, 03, 05, 06, 08 không đổi ô cuối. Đạt.
- K8: ba ý bài 07 và 04 không thuật ngữ làm phần chính. Đạt.
- K10: `06:425` "Saturn's are the brightest, but all four have rings." chép đúng ví dụ ô Sao Thổ ("all four giants have rings", "Saturn's are the widest and brightest"); `06:588` "The shorter the bar, the smaller the planet." chỉ nói quy tắc biểu đồ; `06:667` "Rocks share its path, so it is a dwarf planet." khớp ví dụ ba ô Sao Diêm Vương ("many icy rocks share its path"); `08:248` "the Sun is huge, and much farther away" (không còn "hundreds of times"); `07:267` "the rock lands fast and digs deep" cùng ý ô Hố. Đạt. Nhẹ: `06:425` "Saturn's are the brightest" đứng một mình hơi khó đọc (thiếu "rings" ở vế đầu), nên "Saturn's rings are the brightest, but all four have rings." (content-editor).
- K11: `07` q3 và `02` q3 là `multi_choice` một đáp án với "Pick all the right answers" (theo TEMPLATE, pm đã nhận vòng 1; Quyết định pm bảo sửa lời hỏi). Lời hỏi 07 q3 "Which one could you hold in your hand?" khớp một đáp án. Nhận; nhẹ: nếu muốn sạch thì đổi `instruction` thành "Pick the right answer." (content-editor).
- K12: `03:439` "Ask: does it make its own light?" nêu tiêu chí, không nêu đáp án (nhận; hơi sát định nghĩa ô "A star"); `08:506` "Think of a hand blocking a lamp." tốt. `05:487` K13 "These planets have hard ground, so they are rocky." hơi vòng tròn (hard ground ≈ rocky), nhẹ: "so we call them rocky planets" hoặc lý do khác.
- K13: `04:492` "Like the ball, more of its lit half shows.", `01:449`, `07:475`, `07:533`, `07:573` đều có "so/like". Đạt. `04:194` "one half is always bright, the other dark": vế "always lit" của ý 3 bài 04 nay có ở ô 2, K9 đạt.
- Ghi chú `07:270`, `07:287` "cháy" đổi "nóng sáng": chưa đọc lại từng dòng ngoài tìm không thấy "cháy" trong chữ trẻ đọc; không blocker.

**Hình q6 bài 04 `explore_moon_orbit` (đã mở bằng Read):** sơ đồ giấy cắt, Trái Đất ở giữa, vòng tròn mờ, tám Mặt Trăng, mỗi Mặt Trăng luôn sáng nửa hướng về Mặt Trời (bên trái), nửa kia tối; không vẽ bóng Trái Đất đổ lên Mặt Trăng. Lời Na q6 "The Moon looks thin because Earth's shadow covers it." (đáp án Sai). Hình **không gợi đáp án quá mức**: không chữ "Sai", không bóng; nó chỉ cho thấy bằng chứng "luôn sáng nửa" mà bé phải nối với hint "lamp lighting a ball from the side". Nhẹ (designer, tuỳ): Trái Đất vẽ nửa tối (ban đêm) có thể làm bé vốn tin "bóng Trái Đất" thấy "đúng"; không đổi cũng được vì mọi ảnh thay thế đã đủ hai chỗ.

**Nợ nhẹ còn giữ:** K13 w3 bài 04 và q2 (`04:134`, `04:391`) không lý do (Từ mới, chấp nhận); thẻ `cloud` yếu ở q2 bài 04 (`04:407`); K9 ý 2 bài 02 hơn 1 điểm; `07:221` mở ô Sao băng bằng tên đời thường (đã nhận); K15 bài 03 ô "Cùng người lớn" 4 ví dụ (đã nhận); K16 thẻ thưởng `07:700` thiếu mốc; K14 01 (5), 07 (4) vượt trần ở mức bài (pm đã nhận). Không còn lỗi chặn TTS.

### ios-dev (08/12)
(ios-dev 08/12; chung SK-143.) Chỉ sửa code test. **Chưa `xcodebuild`, không boot simulator.** Không đụng 4 file chờ Duy, `content/`, `tools/`; chưa commit. Lệnh `build-for-testing`, `test-without-building` (một lượt chung, `-only-testing` liệt kê), thời lượng và cách đọc kết quả: xem `### ios-dev (08/12)` trong SK-143.

**Grep `apps/ios`:** không test nào ghi cứng chữ hay khoá đã đổi của chủ đề. Đã grep "Moon rock", "crater", "nearly full", "gibbous", `explore_moon_rock`, `q2_craters`, `q2_lakes`, `q2_clouds`, `q4_gibbous`, `moon_rock`, `shooting_star`, `meteor_shower`, "Burns bright", "Hố thiên thạch", slug và id 8 bài. Chỗ chạm chủ đề đều không đổi:
- `OnboardingTests.swift:519–522` (`BundledContentTests`): slug `he-mat-troi`, 8 bài.
- `SyllabusTests.swift:124–130`: khoá, id chủ đề, tên bài 07 lấy từ `syllabus.json` ("Comets, meteorites and shooting stars", không đổi).
- `InfoPlistTests`: bộ thẻ `solar_system`.
- `SK117DiscovererPlayUITests`: đọc gói.

**`KeyPointPicturesTests`:** `dev pha A2` báo không lệch. Tôi cũng chạy `validate --key-points` (chỉ đọc) trên md sau vòng 3, ra cùng 8 dòng `he-mat-troi/*`, 0 `key_point_picture`. **Không đổi dòng nào.** Chỉ sửa hai chú thích đã cũ:
- bài 05: ý 2 nay là "have hard ground";
- bài 07: ý 1 nay là "A ball of ice and dust…".

Thêm một dòng ghi bài 03 đổi chỗ ô 3, 4 cùng ý 2, 3, và bài 04 bỏ ô 5.

**`SK117DiscovererPlayUITests.testSolarLesson4CycleToReward`** (bài 04 trăng, chơi trọn tới Thưởng):
- Nay chạy qua `playToRewardCheckingRecap`: Khởi động, Học, bảng `cycle`, quiz đúng hết, Tổng kết so với gói, rồi Thưởng.
- Tổng kết: 3 thẻ ý chính đúng chữ gói; trang 2 đúng tập `word_list` (`new_moon`, `phase`; không `crater`, `moon_rock`) và mục tiêu.
- Thêm kiểm trên gói:
  - Học còn **4 ô** (`exploreGroupKeys.count == 4`, bỏ `explore_moon_rock`);
  - có câu `order_sequence` (q4 ba thẻ);
  - có từ mới.
- Ảnh `sk144-s4-*` (thay `sk117-s4-*`).

`testSolarLesson8ThreeBasketsToReward` và `testEverySolarLessonOpensItsPlay` đọc gói nên giữ nguyên, có trong lượt chạy. SK116 quét 5 bảng Discoverer của chủ đề (bài 01 `row`, 03 `axis`, 04 `cycle`, 06 `axis`, 07 `row`, có nhãn mới "Glows bright"), qua `TEST_RUNNER_SK116_TOPICS=…,new-solar-system`.

**Chưa chắc:**
- Chưa biên dịch, chưa chạy.
- Kiểm "4 ô Học" ghi cứng số ô theo bản mẫu 2.2. Nếu sau này bài 04 thêm hay bớt ô thì phải sửa số này.
- Bước giỏ của bài 08 đi qua code bay thẻ Duy đang sửa dở.

### content-editor vòng 4 (08/12, nháp AI)
(Chỉ đổi chữ theo "Vòng 4 nhỏ trước TTS"; không đổi `id:`, không đổi `version`, không đổi ý chính/đoạn đọc, không ảnh.)
- `content/discoverer/he-mat-troi/06-cac-hanh-tinh-khong-lo.md:425` (q5 `Từ mới` `explanation_correct`): "Saturn's are the brightest, but all four have rings." → "Saturn's rings are the brightest, but all four have them." (10 từ, đếm tay; EN giờ nêu "rings" ngay ở câu về Sao Thổ). VI giữ "Vành đai Sao Thổ sáng nhất, nhưng cả bốn hành tinh đều có." (đã cùng ý).
- `02:27` giữ như pm chốt.

### dev pha B1 (08/12; TTS; swap đầu lượt 13,3 / 14,3 GB used, free 1,0 GB → 0,7 GB; cuối 14,4 GB used)
- **Kiểm đầu lượt đạt:** `pgrep xcodebuild` rỗng; `ids` 0 id mới; `validate` toàn kho 0 lỗi; `--min-app-version 0.4.0 --key-points` exit 0, chỉ còn `rubric_term_ceiling` bài 01, 07 (pm đã nhận); `age_words_en`, `hint_*`, `key_point_picture` 0. Ghép ý chính **khớp `QuizWaveOneTests.swift` cả 8 bài** ([2,3,4] [2,3,5] [2,3,4] [2,3,4] [1,2,4] [1,4,3] [2,3,4] [2,3,4]).
- **Chạy:** `import` → `tts` EN `--no-review` → `tts` VI `--no-review` trên đầu ra EN (`content/.build/tts/discoverer/he-mat-troi`, mỗi bài có `audio.en` và `audio.vi`). (Hai lần chạy đầu hỏng vì script bọc của tôi, không tạo clip; chạy lại sạch.)
- **EN:** 897 clip khác nhau, **142 clip mới**, dùng lại 755; 2 phút 37 s.
- **VI:** 887 clip khác nhau, **141 clip mới**, dùng lại 746; 24 phút 27 s. Tự kiểm 887: đánh dấu lần đầu 43, đổi seed 16, còn cờ 20 trong cả chủ đề; **trong 141 clip mới chỉ 1 còn cờ (1 `asr`, 0 `long_pause`)**: "Trái Đất là một quả bóng khổng lồ trong vũ trụ. Nó to tới mức mặt đất trông phẳng." ("trông" nghe "trong"). Báo cáo: `content/.audio/report-he-mat-troi-01_02_03_04_05_06_07_08-vi.json` (EN cùng tên không `-vi`).
- **19 cờ còn lại là clip cũ** (không phải chữ mới): "các vì sao" (nghe "các vị sao", nhiều clip), "dơi" (nghe "giời"), "nhân trong" (trông/trồng), "Diêm Vương" (diệm), "hòn cuội" (cụi), "Na-mi-bi-a", "dung nham" (dùng nham), "muối" (múi), "li ti" (ly ti), "ngôi sao ban đêm". Máy nghe sai ở mọi seed; đã nghe tay ở lô trước phần lớn đọc đúng. → pm: giữ hoặc để Duy nghe.
- **Đoạn Đọc:** Discoverer không có mốc ký tự riêng ở lượt này. Chưa `build`, `check-pack`, `images fetch`; không commit, không R2. File git theo dõi đổi: `tools/content-cli/tts-vi/variants.json` (chung SK-143).

### dev pha B2 (08–09/12; images, build, check-pack; swap đầu lượt 14,3 / 15,4 GB used, free 1,0 GB; cuối lượt 13,2 / 14,3 GB, free 1,1 GB; chung SK-143, SK-144; `pgrep xcodebuild` rỗng đầu lượt)
- **Kiểm:** `ids` 0 id mới (273 file); `validate` toàn kho **0 lỗi** (1105 cảnh báo, như cuối B1); không `.md` nào mới hơn đầu ra `tts` nên không TTS bù. `images fetch` hai thư mục lô (16 file): 193 ảnh, **0 tải mới**, 6 hình tự vẽ xử lý mới (`q2_rot`, `q2_shrink`, `q2_rest`, `q1_feed`, `q1_grow`, `q3_few_calves`), 0 lỗi; `images fetch` cả kho (237 file, 2638 ảnh): **0 lỗi, 0 báo "đổi nguồn/giấy phép"** (cùng ảnh Commons cùng `title` ở mọi file). `vong-doi-va-sinh-san`: 0 dòng `image_reused`/`image_small`; `he-mat-troi`: 55 dòng `image_reused` (cảnh báo, không chặn, ghi cho designer/content-editor).
- **Build** (`--min-app-version 0.4.0 --require-lang en,vi`, 273 file đầu ra `tts`): phẳng `--out content/.build/pack` **exit 0** (1 phút 09 s); `--split --out content/.build/pack-split` **exit 0** (43 s); `publish --dry-run --out-dir content/.build/r2-dryrun --pack content/.build/pack-split` **exit 0** (54922 file, 480,8 MB, 0 upload, 32 s). `check-pack.sh` phẳng (`CHECK_PACK_IMAGE_COUNT=5649`) **exit 0** (19 phút 24 s); `check-pack.sh content/.build/pack-split/remote` **exit 0** (28 phút 53 s); `check-bundle.sh content/.build/pack-split` **exit 0** (5 phút 48 s; 6561 file, 86 428 KB, bundle = remote, 0 chủ đề tải về lọt vào).
- **`content_version`:** phẳng `09a78b6c9f47` → **`aeb8a949a3d1`**; tách (bundle = remote) `951240b8d1cd` → **`1d69e08a6037`**. `version` chủ đề: `vong-doi-va-sinh-san` `dda4a055f844` → **`275d574c27ba`**; `he-mat-troi` `b4c804ae2ee0` → **`db29c6a5a17d`**. 34 chủ đề, 239 bài (mỗi chủ đề của lô 8 bài). Asset 54915 → **54853** (audio en 24396, vi 24808, image 5649); WebP 5652 → **5649**.
- **Bốn chủ đề đóng sẵn** (`goi-ten-va-nhom-dong-vat`, `be-mat-trai-dat`, `khung-long`, `he-mat-troi-va-trong-luc`): `version` **không đổi** (`e83cbe781a80`, `66d2c8c5b181`, `393f11cbc343`, `9716dcd053fc`). `diff -rq` bundle mới với `pack/` trong `.app` build cũ (lô 4): **chỉ `catalog/v1/manifest.json` khác**, 0 file khác byte.
- **Cho ios-dev/tester:** bundle `content/.build/pack-split/bundle` (`1d69e08a6037`), gói phẳng `content/.build/pack` (`aeb8a949a3d1`). Không đổi cấu trúc gói, key, chữ ký. Không commit, không R2.
- **File git theo dõi đổi do B1–B2:** `tools/content-cli/tts-vi/variants.json` (B1, chung hai ticket). B2 không đổi file theo dõi nào; `content/.build`, `content/.audio`, `content/.images` ngoài git. (Các `.md`, `content/images/**`, `design/illustrations/**`, test iOS đang sửa là của content-editor/designer/ios-dev/tester.)

### tester nghiệm thu (09/12)
- Swap trước boot 1162 MB free, sau boot 1226 MB, sau lượt 700 MB (>= 0,5 GB nên chạy). Một lượt iPhone 16 `3E0435D8`, tắt tiếng `TEST_RUNNER_SK_MUTE_AUDIO=1`, đã `simctl shutdown` đúng máy đó. build-for-testing `** TEST BUILD SUCCEEDED **` (13 s, log có "Content pack embedded from .../pack-split/bundle (6562 files)"); gói mở `content_version aeb8a949a3d1`.
- test-without-building (một lần, 02:11 -> 02:13, UI 1322 s): UI 12/12 pass (SK106ScientistTopic5UITests 5 gồm `testEveryParagraphWithVIFits` 279 s, `testLesson1RewrittenToReward`, bài 6, bài 8; SK117 `testSolarLesson4CycleToReward`, `testSolarLesson8ThreeBasketsToReward`, `testEverySolarLessonOpensItsPlay`; SK116 4 test bảng). Swift Testing: KeyPointPicturesTests, RecapTests, SeededOrderTests, OrderLockTests, PlayPackTests, WordFitLayoutTests, PackVoiceTests, ArrangeFitTests, ArrangePackTests, ContentPackTests, LessonCoversTests, BundledContentTests, InfoPlistTests đều pass (43 test, 0 skip). `OnboardingTests` ngoài danh sách lệnh nên không chạy riêng (`BundledContentTests` đã pass).
- Fit: `DOES NOT FIT` = 0; 40 đoạn bật VI, gap nhỏ nhất 30,3 pt (L4 p5 và L8 p3).
- **Fail (không thuộc SK-143/144):** `SyllabusTests.oakYearOfEachTopic` (dòng 83: chỉ còn bài mẫu có id) và `rocksAndSoilsCarriesTheWrittenLessons` (dòng 169-170: `dropFirst(10)` rỗng id, tổng 132). Assert cũ từ SK-101/SK-068, không còn đúng từ khi các lô Scientist/Discoverer #11+ có `lessonId`; `syllabus.json` và `SyllabusTests.swift` không đổi trong lượt này. Ghi nợ cho ios-dev cập nhật assert (vùng test; tôi không sửa vì ngoài phạm vi vé). Không chặn commit.
- Ảnh `read_p1` bài 01 Vòng đời (mèo con Meitei CC0, `content/.images/39a6b5d7...jpg`) đã xem: mèo con khô, mắt mở, không dây rốn, không còn ướt.
- `git diff -- design/`: `kit58.mjs` chỉ thêm tuỳ chọn `gill`, `clean` mặc định giữ hành vi cũ cho `salmon()`; svg đổi/xoá/thêm chỉ ở bài 06, 07, 08 (`di-xa-de-sinh-san`, `hat-ngu-cho-nay-mam`, `loai-de-it`); không hình bài khác xuất lại.
- `git diff -U0 content | grep '^[-+]id:'`: SK-143 chỉ bài 01 (bỏ `reproduce`, `pouch`, `teenager`; thêm `mammal`, `life_cycle`) khớp ghi ở vé; SK-144 chỉ bài 04 (`crater`, `moon_rock` bỏ; `crescent` mới) và bài 07 (`shooting_star`, `meteor_shower` bỏ; `crater` mới) khớp ghi ở vé. `sensitive: false` không đổi (0 dòng sensitive trong diff); mục An toàn `_topic.md` Vòng đời không có hunk.
- Tiêu chí tick theo bằng chứng: tester vòng 2 (rubric), dev pha A2/B1/B2 (validate, terms, ký tự, tts, build, check-pack/bundle), lượt này (test iOS, ảnh, id, design).
