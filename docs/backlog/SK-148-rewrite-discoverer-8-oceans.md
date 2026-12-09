# SK-148 · Lô D6 Discoverer: viết lại #8 *Đại dương* theo rubric K1–K16 (SK-125 giai đoạn 2)

Trạng thái: done (09/12, commit `18555ff`) · Ngày: 2026-12-09 · Phụ trách: content-editor (G: bài 01–04 + phần chung `_topic.md`; H: bài 05–08) → designer (ảnh mới nếu cần) → dev (pipeline) → ios-dev (test) · Tester: tester
Nguồn: `docs/learning-philosophy.md` mục 6 (rubric K1–K16 bản 1.1); `content/TEMPLATE.md` (SK-126); `syllabus-progression.md` mục 7, 8; `docs/audit/sk-125-mau-truoc-sau.md` bài 2 (giọng mẫu Discoverer, bài trăng); SK-144 (lô D5: luật soạn, bài học, quyết định K14); SK-131, SK-134, SK-137, SK-139, SK-140 (lô D1–D4); `content/discoverer/dai-duong/_topic.md` (Tên gọi thống nhất, Ranh giới, **Chữ cấm**, An toàn, Quy ước hình, Ghép ý chính, Khởi động); SK-066 (soạn gốc chủ đề), SK-117 lô 1 (Chơi mới của chủ đề); SK-149 (máy đếm K14 bản mới).

## Mục tiêu
Bé Discoverer (lớp 2–4) đọc 8 bài *Đại dương* là hiểu: mỗi bài có câu hỏi trục, ô Học mở bằng thứ quen, ý trước tên sau; ý khó thấy (đáy biển có thềm nông, vực rất sâu và núi ngầm; muối từ đất đá theo sông ra biển và ở lại; gió làm sóng, Mặt Trăng kéo nước thành thuỷ triều; san hô là con vật tí hon xây bộ khung; biển sâu tối, lạnh, nước đè nặng, con vật tự phát sáng; di cư; vùng triều lúc ngập lúc khô; phù du tí hon nuôi cả biển) có so sánh đời thường đúng khoa học; gợi ý và giải thích Quiz nói vì sao.

## Phạm vi
- 8 bài `content/discoverer/dai-duong/01-day-bien-co-gi`, `02-vi-sao-nuoc-bien-man`, `03-song-va-thuy-trieu`, `04-ran-san-ho`, `05-bien-sau-toi-tam`, `06-ca-voi-va-rua-bien-di-xa`, `07-bo-bien-va-vung-trieu`, `08-sinh-vat-phu-du`.
- `_topic.md`: G sửa phần chung (Câu hỏi lớn nếu cần, bảng "Kế hoạch tám bài", "Tên gọi thống nhất", "Ghép ý chính với ô Học", "Khởi động", chấm Mức nếu đổi tải từ) và khối misconception, `## Lộ trình` bài 01–04; H sửa khối bài 05–08. **Đọc lại file ngay trước mỗi lần sửa, chỉ sửa khối của mình**; đổi phần chung thì ghi Thảo luận.
- Chấm K1–K16 từng bài, xếp bậc, sửa theo bậc. Bài 08 (`review`) giữ vai trò ôn và trả lời Câu hỏi lớn.
- Ảnh: **chữ đổi, ảnh giữ**. Ảnh mới chỉ khi lựa chọn bị thay, thẻ Chơi/`order_sequence` đổi hay ô đổi hẳn chủ thể. Chỉ CC0/PD/PDM/CC BY (NOAA, USFWS, NPS theo luật chủ đề) hoặc giấy cắt; không AI, không BY-SA, không bản đồ.
- Pipeline chung với SK-147 (một lần build). *Đại dương* **không** nằm trong bundle đóng sẵn; `check-bundle` vẫn chạy. ios-dev sửa test ghi cứng chữ (Phụ thuộc).

## Ngoài phạm vi
- Chủ đề khác (Discoverer #1 *Bề mặt Trái Đất*, #7 *Hệ Mặt Trời*, #9 *Nước đổi dạng*, #10 *Sông hồ*, #14 *Bảo vệ thiên nhiên*; Explorer #4, #9). Câu Khởi động trỏ `recall_from` sang chủ đề khác chỉ đổi phía bài này.
- Đổi thứ tự, tên, số bài; đổi dạng Chơi (SK-117); đổi `format`/DOK (trừ khi dựng lại cần, ghi lý do).

## Luật soạn (bắt buộc; đủ chi tiết ở SK-144, SK-139 mục "Luật soạn")
- Giữ `id:`; khối mới `id:` trống. `version` theo SK-047: đổi đáp án/lựa chọn/hỏi điều khác → tăng; chỉ đổi chữ cùng nghĩa → **giữ**.
- **Trần (Discoverer):** K14 ≤ 3 thuật ngữ mới mỗi bài. "Đã học" tính trong Discoverer theo `order` chủ đề rồi số bài: *Đại dương* đứng sau #1–#7 (đã viết lại hết; ví dụ `ocean`, `crust`, `volcano`, `erosion`, `orbit`, `phase`, `breathe`…: kiểm bằng `terms`). **Không tính Explorer** (rạn san hô, biển sâu Explorer đã nói vẫn là từ nhóm dưới; máy quyết, nếu máy đếm thì pm xét ở mức bài). Từ core 2–4; câu chính và ví dụ EN ≤ 10 từ, ví dụ nên ≤ 8; K15 câu chính một sự kiện, **≤ 3 ví dụ mỗi ô** (ví dụ Việt Nam theo G5 không tính); K16 ≤ 1 số mỗi ô, số có mốc quen.
- **Bài dễ vượt trần (đọc trước khi soạn):** bài 01 (shelf, trench, seamount + ocean floor, plain), bài 03 (wave, tide, high tide, low tide), bài 04 (coral, reef, polyp + skeleton, algae), bài 07 (shore, tide pool, shell, cling + hermit crab, barnacle), bài 08 (plankton, drift, food chain + krill, magnify). Cách giảm: từ `extra` không cần cho ý chính nói bằng lời thường, không khối từ vựng; tên con vật cụ thể có ảnh thì pm nhận ở mức bài.
- **Chữ cấm** ở `_topic.md` mục "Ranh giới" (mức hiểu: gravity, pressure, photosynthesis, bioluminescence; để chủ đề sau: evaporate, bay hơi, food web; con người: diver, submarine, aquarium, fishing; ô nhiễm: plastic, pollution, endangered, bleaching, climate change; pháp lý: Biển Đông, Hoàng Sa, Trường Sa, map, bản đồ; "twice a day"; mermaid…): giữ nguyên ở mọi chữ bé đọc hay nghe, kể cả so sánh mới.
- **So sánh mới phải đúng ở điểm được so (K4):** thuỷ triều không so với nam châm (bé suy ra Mặt Trăng là nam châm); "nước đè nặng" nói bằng cảm giác quen (không chữ "pressure"/"áp suất", không thợ lặn, tàu lặn); muối ở lại khi nước khô đi nói bằng cảnh bé thấy (không "bay hơi"); san hô không so với cây (đúng là ý sai `coral_is_a_plant`).
- **An toàn** chỉ ở ô "Cùng người lớn" bài 03, 07 (giữ chữ, nhãn, vị trí ô cuối khối `explore`); không câu Khởi động/Quiz nào hỏi an toàn. Con vật không nhân hoá, không cảnh ăn mồi có máu. G5: đảo Việt Nam chỉ đảo ven bờ (Lý Sơn, Côn Đảo), "biển" cho biển gần Việt Nam.
- **Giải thích, gợi ý, `feedback`:** mỗi câu EN ≤ 10 từ (`age_words_en` Discoverer); gợi ý trong trần `hint_too_long`; không gọi vật theo vị trí hình (`hint_names_position`). **Đếm từ** trước khi giao.
- **Câu hỏi trục:** `> Câu hỏi trục: <EN> · <VI>` ngay dưới `## Học`; bản VI cũng là câu hỏi; **ô cuối (không tính ô "Cùng người lớn") trả lời câu đó**; ≥ 1 câu hỏi dẫn ở câu chính hoặc ví dụ, hoặc mạch kể.
- **Ghép ý chính:** ghép với nhãn + câu chính của ô; `validate --key-points` 0 `key_point_picture`; ý chính ≤ 2 câu, mỗi câu ≤ 10 từ (K9). Bảng hiện tại ở `QuizWaveOneTests.swift` ~701–708 (cả 8 bài [2,3,4]); đổi ô ghép thì ghi → ios-dev.
- **`text.vi:` không có `**`** (lỗi `md_bad_value`).
- **Miễn cảnh báo máy (SK-135):** dòng `>` mở bằng `K<số>:` là lệnh miễn; ghi chú soát viết `> Soát K…`. Ưu tiên sửa chữ.
- **Bài học lô D1–D5:** K5 (ô cuối trả lời trục), K8 (ý chính tả trước, tên sau; không "X is called Y", không "X is/are <thuật ngữ>"; dạng "…. We call this path an orbit." được nhận ở mức biên), K10 (Quiz và thẻ Chơi chỉ hỏi điều ô Học nói; gợi ý/giải thích không thêm kiến thức), K13 (có "vì/nên" hoặc so sánh, không chép câu chính; câu nhiều đáp án nói đủ), K4 (gợi ý không lộ đáp án), K11 ("chọn tất cả" khớp số đáp án; hai lựa chọn không gần trùng). Từ vựng ≥ 4 khối (bỏ từ thì thêm từ đã học hay từ máy không đếm). Chữ VI ASR hay nghe sai (danh sách "Đọc bằng máy" ở `_topic.md`: "pô-líp", "phù du", "vùng triều"/"vũng triều", "hải quỳ"…) thì cân nhắc đồng nghĩa sớm.
- **Câu Khởi động trỏ bài đã viết lại:** soát mọi `recall_from` sang #1–#7 (ví dụ bài 01 ↔ *Đá và đất* bài 13 `ocean_floor`, SK-140; bài 03 ↔ *Hệ Mặt Trời* bài 04 trăng, SK-144) còn hỏi đúng điều bài kia nay dạy; không thì đổi (tăng `version`).
- So sánh mới: `> [CẦN KIỂM]`. Tự chấm: `> K1–K16 (SK-148, 09/12): …` dưới `## Ý chính`; tự soát K5, K8, K10, K13 từng bài.
- Giữ G1–G5 (bài tự nhiên; ví dụ chung thế giới, Việt Nam đứng cạnh), luật `_topic.md`, song ngữ, luật hình, SK-044, SK-047.

## Tiêu chí nghiệm thu
- [x] 8/8 bài có dòng tự chấm và `> Câu hỏi trục:`; **tester chấm lại ≥ 2 bài trước TTS** (một của G, một của H; gồm bài 03 thuỷ triều hoặc bài 05 biển sâu) đủ K1–K16 và soát K5, K8, K10, K13 các bài còn lại; không trượt tiêu chí nặng.
- [x] Chữ cấm của `_topic.md`: tester grep cả chủ đề (chữ bé đọc, nghe; trừ dòng `>`, `image.brief`, `note`, mục Ghi chú), đọc từng chỗ còn lại; so sánh mới không trái mục K4 ở trên.
- [x] `content-cli terms` chủ đề (bản sau SK-149): không bài K14 máy > 3, hoặc phần vượt chỉ là từ đời thường / tên con vật pm nhận có lý do; bảng trước → sau ở Thảo luận; `terms` cả nhóm Discoverer: không bài ngoài lô tăng K14 (hoặc pm nhận).
- [x] `validate` toàn kho 0 lỗi; `validate --key-points` 0 `key_point_picture` ở chủ đề; `rubric_*` trước → sau ở Thảo luận; `rubric_axis_question` = 0; `age_words_en`, `hint_too_long`, `hint_names_position` mới = 0 **trước TTS**.
- [x] Không `id:` cũ bị đổi/xoá ngoài khối bỏ có lý do; `version` đúng quy ước.
- [x] Ảnh mới (nếu có) đúng giấy phép, credit, không AI; ảnh bỏ đã grep `same_as` chéo chủ đề; không khoá mồ côi, không con trỏ chết.
- [x] `tts` EN + VI (VI trên đầu ra EN), `build` (phẳng + `--split`), `check-pack`, `check-bundle` exit 0; số clip mới ở Thảo luận; cờ ASR VI vào `docs/cho-duy.md` mục 8.
- [x] Test iOS xanh: `KeyPointPicturesTests` (dòng `dai-duong/*`), `SK117DiscovererPlayUITests` (bài *Đại dương*, gồm `testOceansLesson8RowToReward`), **`OnboardingTests`** (~525, slug; lượt lô 5 chưa chạy riêng, lượt này phải chạy), test khác grep được theo slug, khoá chủ đề `new-oceans` và chữ ghi cứng; `SK116` quét bảng Discoverer của chủ đề; iPhone 16 (tắt tiếng) chơi trọn **một bài** của lô. Swap < 0,5 GB thì ghi nợ "chưa chạy simulator".
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận → pm cộng vào `cho-duy.md` mục 9. (pm 09/12, dòng "Thêm 09/12 lô 6".)

## Phụ thuộc
- SK-149 (máy đếm) trước pha A. SK-147 song song; một lần build, một lượt simulator chung (kèm SK-146).
- Test ghi cứng chữ/khoá (grep 09/12; ios-dev grep lại theo slug và khoá chủ đề): `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift` ~701–708; `apps/ios/ScienceKidsTests/OnboardingTests.swift:525`; `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift` (lô 1 *Đại dương*).
- **Không sửa, không commit** 4 file đường bay thẻ đang chờ Duy (`PlayDragParts.swift`, `OneBasketSortStep.swift`, `SortStep.swift`, `BasketFlightTests.swift`).

## Quyết định đã ghi
- (pm 09/12) **Một ticket 8 bài, hai content-editor (G 01–04, H 05–08)** như SK-144. Lý do: Discoverer 8 bài, TTS VI ước khoảng 30–50 phút (lô 5: *Hệ Mặt Trời* 24 phút).
- (pm 09/12, chép SK-144) K14 máy vượt trần: từ đời thường không gọi tên khái niệm, máy đếm vì là nhãn ô/thẻ → không tính (dev thêm `non-concept-words-en.txt` sau khi pm nhận từng từ); tên con vật, nơi chốn cụ thể có ảnh, không core, không hỏi như khái niệm → nhận ở mức bài. pm quyết từng từ ngay sau dev pha A.
- (pm 09/12) **`age_words_en`/`hint_too_long`/`hint_names_position` mới phải sửa trước TTS**; không miễn.

- (pm 09/12, sau G, H) **Nhận bậc và cấu trúc:** bài 02 đổi thứ tự ô (ghép [2,4,5]), bài 08 đổi thứ tự ô (ghép [2,3,5]) để ô cuối trả lời trục; bỏ khối từ vựng `plain`, `crystal`, `algae`, `magnify` (K14). Máy xác nhận ở pha A; ios-dev sửa `QuizWaveOneTests` theo máy.
- (pm 09/12) **Bài 03 K4 lối thoát** "không có so sánh an toàn" cho lực kéo của Mặt Trăng: nhận (không nam châm, không trọng lực theo chữ cấm); tả bằng kết quả bé thấy (nước dâng lên, rút xuống), dòng `>` ghi lý do.
- (pm 09/12) Ô "Cùng người lớn" bài 03 giữ 4 ví dụ an toàn: nhận như SK-144 bài 03 (G3 cho phép ô này), tester xác nhận khi chấm.
- (pm 09/12) `warmup_same_format` bài 02, 03 là cảnh báo cũ: không chặn lô; G sửa nếu đổi được dạng một câu Khởi động mà không đổi ý (tăng `version` câu đó), không thì ghi nợ.

- (pm 09/12, sau dev pha A) **K14 nhận ở mức bài** (máy 3·1·2·3·4·4·5·4): tên con vật có ảnh, không core, Quiz không hỏi như khái niệm: `hatchetfish`, `cucumber` (sea cucumber) bài 05, `humpback whales` bài 06, `barnacle`, `hermit crab` bài 07, `krill` bài 08; nhãn ô đời thường `light fades` (05), `air breathers` (06). `migration` cạnh `migrate` (06) và `drifters` cạnh `drift` (08) là cùng gốc (luật 1.1 "cùng gốc tính một"), máy tách vì hậu tố: lỗi máy, ghi nợ dev. Thật: 05 = 1–2 (light fades nhãn, seaweed từ thường), 06 = 1 (migrate), 07 = 3 (tide pool, cling, tide zone), 08 = 3 (plankton, food chain, drift). Không thêm vào `non-concept-words-en.txt` (như SK-144 bài 01: nhãn riêng của bài, tên sinh vật không vào danh sách chung). G, H ghi lý do ở dòng tự chấm.
- (pm 09/12, sau dev pha A) Ngoài lô: `discoverer/song-ho-va-vong-tuan-hoan-nuoc/07` 2 → 3 (`current`, vì bài 08 bỏ "currents"): nhận, trong trần.
- (pm 09/12, sau dev pha A) **Vòng 2 (lỗi máy, song song tester chấm rubric), một content-editor cho cả G và H:** `rubric_lead_sentence` `04:164` (G), `08:162` (H) → sửa chữ; làm chắc ghép bài 01 ý 3 (thêm một từ chung giữa ý 3 và câu chính ô Núi ngầm, không đổi ô); dòng tự chấm ghi lý do K14 ở 05–08; ba `image.brief` ở Discoverer *Ánh sáng, bóng và cầu vồng* (`01` ~399, `04` ~108, `06` ~385) còn trỏ hình `crystal` đã gỡ → đổi sang khoá mới designer ghi ở `### designer (09/12)` (chỉ dòng brief, không đổi chữ bé đọc); `topic_quiz_same_sequence`, `warmup_same_format` cũ: không sửa ở lô này (nợ).
- (pm 09/12) Ảnh: `image_small` 2 (`05` `q3_jelly`, `q4_black`) có từ HEAD, `image_reused` 40 → 38: ghi nợ A5, không làm ở lô.

- (pm 09/12, sau tester chấm lại) **N1 `07:123-124` w3** (ý "sóng bào mòn đá bờ" không còn bài nào dạy): chọn hướng (b) — đổi câu Khởi động trỏ bài 03 của chủ đề, hỏi ý chính 1 bài 03 (gió thổi trên mặt biển làm ra sóng); tăng `version` w3; sửa `_topic.md:451`, `:481` theo. Lý do: bài 07 về bờ biển, ôn sóng hợp mạch hơn đá vôi.
- (pm 09/12) Dòng ghi chú "Ảnh mượn" còn chữ `crystal` (`anh-sang…` `01:636`, `04:630`, `06:609`): sửa trỏ khoá mới ở vòng 3 (chỉ ghi chú).
- (pm 09/12) **Vòng 3 trước TTS** (một content-editor, cả G và H):
  - nặng: N1 như trên;
  - nên sửa: `03:419-420` q3 `explanation_wrong` "Only low tide comes from the Moon." (bé suy ra triều lên không do Mặt Trăng) → nói đúng cả hai; `08:112-113` w2 "Islands are mountain tops…" → "Some islands…";
  - nhẹ chỉ đổi chữ, sửa hết: K13 `01:614`, `02:84`, `04:133`, `05:385`, `06:392`, `06:590`, q2 bài 03; `03:183` "some bays rise" → nước dâng; `06:532` "Like going home" bớt nhân hoá; `08:110` hint w2 lộ đáp án; `08:466`, `08:483` cỏ biển là cây thật (bỏ "like a plant"); `08:631` VI "to xác"; `02:140` "a lake is fresh" → "most lakes are fresh" (khớp ví dụ Biển Chết); biên K10 (lựa chọn đúng "mountain on land" bài 01, "wet sea floor" và thẻ cát ướt/khô bài 03, "branching/hard coral" bài 04, thẻ Mussels/Barnacles và "like suckers" bài 07): thêm vào ví dụ ô Học liên quan (≤ 3 ví dụ mỗi ô, ≤ 10 từ) hoặc đổi chữ lựa chọn/thẻ cho khớp điều ô Học nói;
  - sau vòng: dev chạy lại validate, `--key-points`, `terms` (pha A2); tester chỉ chấm lại N1 và hai chỗ "nên sửa".
- (pm 09/12, sau vòng 3) **`version` mỗi khối chỉ tăng một lần so HEAD trong một lô** (như SK-143/SK-147 `03` q4): khối `explore` bài 01, 03, 04, 07, 08 đang 3–4 → đặt lại **2** (HEAD 1 + 1); w3 bài 07 = 2 giữ. Lý do: `version` báo "khối đổi so bản đã phát", không đếm số vòng sửa trong lô. Content-editor vòng 4 làm.
- (pm 09/12) `correction` `ocean_floor_is_flat`, `sea_turtles_live_on_beach` đổi chữ cho khớp `explanation_correct` q6: nhận (cùng ý). `docs/audit/quiz-dai-duong.json` là bản rà cũ, không sửa.
- (pm 09/12) Bài 07 Khởi động hết mốc "rất xa" sau N1: nhận nếu `validate` không báo `warmup_spacing`; báo thì quyết ở pha A2.
- (pm 09/12, sau dev B2) **Nhận** sửa một dòng ngoài vùng của dev: `content/images/scientist/trai-dat-dang-nong-len/rung-va-bien-giu-carbon.json` mục `w2` chép nguyên hình ghép `explore_two_kinds` của *Đại dương* bài 08; SK-148 đổi `title` ("magnified" → "made many times bigger") nên build chặn vì hai bản chép lệch. Dev đổi đúng dòng `title` cho khớp, không đổi ảnh, crop, giấy phép; file đi cùng commit SK-148. Bài học cho designer: hình ghép chép nguyên sang chủ đề khác thì đổi `title` ở một nơi phải grep và đổi mọi nơi.
- (pm 09/12, sau tester vòng 2 ĐẠT + dev pha A2) **Nhận** bài 07 hết mốc "rất xa" (`content-cli` không có luật `warmup_spacing`; còn hôm trước, 4 và 5 bài trước). Hai câu Khởi động liền nhau cùng đáp án Đúng: góp ý, không sửa. Ghi chú lỗi thời không vào TTS (`03:25`, `03:122` "sóng bào mòn"; `_topic.md:310` *Đá và đất* bài 6 dạy sóng bào mòn) → content-editor sửa ở vòng 4 của SK-147 (chỉ ghi chú). Lô sẵn sàng TTS.

## Câu hỏi còn mở

## Thảo luận

### dev số trước (HEAD 1445b00)
(dev 09/12) Đo trên bản chép `git archive HEAD content tools/content-cli/data` ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/head/` (không đụng `content/` đang sửa; không chạy `ids`, `tts`, `build`), bằng `content-cli` **sau SK-149** (nhãn có dấu phẩy tách; nhãn cắt đuôi thành cả nhãn; "đã gặp" của luật cụm = đã dạy; chưa commit, chờ tester), `--content-root` vào bản chép. Lệnh chạy lại sau khi sửa, từ `tools/content-cli`: `node src/cli.ts validate ../../content/discoverer/dai-duong --min-app-version 0.4.0 --key-points` và `node src/cli.ts terms ../../content/discoverer/dai-duong`; cả nhóm: `node src/cli.ts terms ../../content/discoverer`. Bản lưu `terms` cả ba nhóm (bản máy mới, HEAD) để pha A so "bài ngoài lô đổi K14": `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/pre/terms-group-discoverer.txt`, `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/pre/terms-group-scientist.txt`, `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/pre/terms-group-explorer.txt` (và `terms-<nhóm>.json` cùng thư mục, số theo bài). `validate` chủ đề: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/pre/v-dai-duong.txt`; bảng ghép đã trích: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/pre/kp-dai-duong.txt`. Toàn kho (HEAD + SK-149): 0 lỗi · 823 cảnh báo; `rubric_term_ceiling` 50; số bài vượt trần K14 (máy mới): Explorer 20, Discoverer 18, Scientist 12.

#### Discoverer #8 `dai-duong` (8 bài, không có bài lưu kho)
`validate --min-app-version 0.4.0 --key-points`: 0 lỗi · 30 cảnh báo; theo mã: `rubric_axis_question` 8 · `rubric_key_point_name` 0 · `rubric_lead_sentence` 2 · `rubric_number_density` 0 · `rubric_sentence_length` 0 · `rubric_term_ceiling` 5 (tổng `rubric_*` = **15**) · `age_words_en` 0 · `hint_too_long` 0 · `hint_names_position` 0 · `key_point_picture` 0 · `read_paragraph_chars` 0 (Discoverer không có). Mã khác ≠ 0: `md_needs_check` 9 (8 bài + `_topic.md`) · `topic_quiz_same_sequence` 4 (cặp 01–02, 03–04, 04–05, 05–06) · `warmup_same_format` 2 (bài 02, 03: ba câu Khởi động cùng `true_false`). Chỗ miễn bằng dòng `>`: 0.
Theo bài (`rubric_*`): 01 axis 1 · 02 axis 1 · 03 axis 1 · 04 axis 1, lead 1, term_ceiling 1 · 05 axis 1, term_ceiling 1 · 06 axis 1, term_ceiling 1 · 07 axis 1, term_ceiling 1 · 08 axis 1, lead 1, term_ceiling 1. Bài vượt trần K14: **04, 05, 06, 07, 08**.
K14 máy (`terms`, trần 3):
- bài 01: 3: shelf, trench, seamount
- bài 02: 1: dissolved
- bài 03: 2: high tide, low tide
- bài 04: 4 (!): reef, polyp, stony skeleton, algae
- bài 05: 4 (!): light fades, seaweed, cucumber, hatchetfish (`light fades`, `cucumber` đều chỉ là nhãn ô; `cucumber` từ nhãn "Sea cucumber")
- bài 06: 4 (!): migrate, humpback whales, air breathers, migration (`migrate` và `migration` hai gốc khác của một ý → thật ra 3)
- bài 07: 5 (!): tide pools, cling, tide zone, barnacle, hermit crab
- bài 08: 4 (!): plankton, food chain, drifters, krill
Cụm nhiều từ bị SK-145/SK-149 bỏ: 0 ở chủ đề này. Chủ đề này không có bài đổi K14 giữa máy trước (HEAD `1445b00`) và máy SK-149.
<details><summary>--key-points (ghép ý chính với ô Học, bản HEAD)</summary>

```
Ghép ý chính với ô Học (KeyPointPictures.match, validate --key-points):
discoverer/dai-duong/01-day-bien-co-gi.md
  ô: 1 "Ocean" · 2 "Shelf" · 3 "Trench" · 4 "Seamount" · 5 "Volcano island"
  ý 1 → ô 2 "Shelf" · 6 từ chung (near, land, ocean, floor, shallow, shelf) · điểm theo ô [1, 6, 1, 0, 0]
  ý 2 → ô 3 "Trench" · 4 từ chung (far, floor, deep, trench) · điểm theo ô [0, 1, 4, 1, 0]
  ý 3 → ô 4 "Seamount" · 3 từ chung (mountain, seamount, sea) · điểm theo ô [1, 2, 1, 3, 2]
discoverer/dai-duong/02-vi-sao-nuoc-bien-man.md
  ô: 1 "Fresh or salty" · 2 "Dissolved" · 3 "From rocks" · 4 "Salt stays" · 5 "Dried up"
  ý 1 → ô 2 "Dissolved" · 6 từ chung (sea, water, salt, dissolv, tast, salty) · điểm theo ô [2, 6, 2, 2, 3]
  ý 2 → ô 3 "From rocks" · 6 từ chung (river, rock, carry, littl, salt, sea) · điểm theo ô [1, 2, 6, 2, 2]
  ý 3 → ô 4 "Salt stays" · 5 từ chung (salt, stay, sea, long, tim) · điểm theo ô [2, 3, 2, 5, 2]
discoverer/dai-duong/03-song-va-thuy-trieu.md
  ô: 1 "Moving sea" · 2 "Wind waves" · 3 "Tide" · 4 "The Moon's pull" · 5 "With grown-ups"
  ý 1 → ô 2 "Wind waves" · 5 từ chung (wind, blow, sea, mak, wav) · điểm theo ô [1, 5, 1, 2, 1]
  ý 2 → ô 3 "Tide" · 5 từ chung (day, sea, ris, fall, tid) · điểm theo ô [1, 1, 5, 2, 1]
  ý 3 → ô 4 "The Moon's pull" · 5 từ chung (moon, pull, sea, mak, tid) · điểm theo ô [1, 2, 2, 5, 1]
discoverer/dai-duong/04-ran-san-ho.md
  ô: 1 "Warm seas" · 2 "Tiny animals" · 3 "Stony skeleton" · 4 "Busy home"
  ý 1 → ô 2 "Tiny animals" · 5 từ chung (coral, tiny, animal, call, polyp) · điểm theo ô [1, 5, 1, 2]
  ý 2 → ô 3 "Stony skeleton" · 6 từ chung (polyp, build, stony, skeleton, around, itself) · điểm theo ô [1, 1, 6, 1]
  ý 3 → ô 4 "Busy home" · 4 từ chung (coral, reef, hom, animal) · điểm theo ô [2, 2, 0, 4]
discoverer/dai-duong/05-bien-sau-toi-tam.md
  ô: 1 "Far below" · 2 "Light fades" · 3 "Cold, heavy" · 4 "Glowing animals" · 5 "No plants"
  ý 1 → ô 2 "Light fades" · 7 từ chung (sunlight, reach, top, sea, deeper, water, darker) · điểm theo ô [1, 7, 1, 1, 1]
  ý 2 → ô 3 "Cold, heavy" · 6 từ chung (deep, down, water, cold, press, hard) · điểm theo ô [1, 1, 6, 1, 0]
  ý 3 → ô 4 "Glowing animals" · 6 từ chung (deep, sea, animal, glow, find, food) · điểm theo ô [2, 1, 1, 6, 0]
discoverer/dai-duong/06-ca-voi-va-rua-bien-di-xa.md
  ô: 1 "Air breathers" · 2 "Migration" · 3 "Humpback whales" · 4 "Sea turtles" · 5 "Baby turtles"
  ý 1 → ô 2 "Migration" · 7 từ chung (sea, animal, swim, far, year, return, migrat) · điểm theo ô [1, 7, 2, 1, 1]
  ý 2 → ô 3 "Humpback whales" · 8 từ chung (humpback, whal, feed, cold, sea, swim, warm, baby) · điểm theo ô [2, 2, 8, 1, 2]
  ý 3 → ô 4 "Sea turtles" · 8 từ chung (sea, turtl, liv, mother, com, beach, lay, egg) · điểm theo ô [3, 1, 1, 8, 2]
discoverer/dai-duong/07-bo-bien-va-vung-trieu.md
  ô: 1 "Tides" · 2 "Tide zone" · 3 "A tough home" · 4 "Holding on" · 5 "Tide pools" · 6 "With grown-ups"
  ý 1 → ô 2 "Tide zone" · 6 từ chung (tid, cover, rocky, shor, leav, dry) · điểm theo ô [1, 6, 2, 0, 1, 2]
  ý 2 → ô 3 "A tough home" · 7 từ chung (shor, animal, must, surviv, big, wav, dry) · điểm theo ô [0, 2, 7, 0, 0, 1]
  ý 3 → ô 4 "Holding on" · 8 từ chung (snail, shut, tight, starfish, cling, crab, hid, crack) · điểm theo ô [0, 0, 0, 8, 0, 0]
discoverer/dai-duong/08-sinh-vat-phu-du.md
  ô: 1 "Food chains" · 2 "Tiny drifters" · 3 "Two kinds" · 4 "Food for many" · 5 "Glowing waves"
  ý 1 → ô 2 "Tiny drifters" · 6 từ chung (plankton, tiny, liv, thing, drift, sea) · điểm theo ô [0, 6, 1, 2, 1]
  ý 2 → ô 3 "Two kinds" · 7 từ chung (tiny, plant, using, sunlight, food, other, animal) · điểm theo ô [2, 1, 7, 2, 0]
  ý 3 → ô 4 "Food for many" · 7 từ chung (sea, animal, eat, plankton, even, biggest, whal) · điểm theo ô [0, 2, 1, 7, 1]
```
</details>
Ghép máy (ý 1, 2, 3 → ô): cả 8 bài [2,3,4].

### content-editor G (bài 01–04, 09/12, nháp AI)
Đã sửa trên file: `content/discoverer/dai-duong/01-…`, `02-…`, `03-…`, `04-…` và `_topic.md` (bảng Kế hoạch hàng 1–4 + một hàng ghi chú SK-148; bảng Tên gọi hàng `plain`, `wave`, `algae`, `dissolve`; bảng Ghép ý chính hàng 1, 2, 4 và một dòng ghi chú; bảng Khởi động và Đúng/Sai hàng bài 2 w1; hàng thẻ thưởng bài 1; `## Lộ trình` bài 01–04 (mỗi bài một dòng `> SK-148`)). Không đụng khối bài 05–08, không đụng khối misconception (chữ `correction` giữ). Chưa chạy lệnh nào; mọi số đếm là đếm tay.

| Bài | Bậc | Mức sửa | Trượt trước → sau (tay) | K14 tay |
| --- | --- | --- | --- | --- |
| 01 `day-bien-co-gi` | viết lại chữ | Ý chính 1–3 (tả trước, tên sau; ý 2, 3 không còn "trenches", "seamounts"); trục mới; ô Đại dương ví dụ 1, 3; ô Thềm, Vực, Núi ngầm, Đảo núi lửa ≤ 3 ví dụ (câu chính Vực, Núi ngầm, Đảo núi lửa đổi); bỏ từ `plain` (nhãn thẻ q4, khối từ vựng); bỏ chữ "corals" (nhãn Chơi `tray_seamount`, lựa chọn `q1_seamount`, `fact` thẻ); `explanation_*` q2–q5, w3; hint q4 | 6 → 0 (K3, K5, K8, K13, K14 nguy cơ, K15) | 3 (shelf, trench, seamount; máy trước đã 3) |
| 02 `vi-sao-nuoc-bien-man` | viết lại chữ + đổi thứ tự ô | Ý chính 1 ("dissolved" → "mixed"); trục mới; **ô Khô đi lên trước Từ đất đá**; ô Hoà tan (câu chính "mixes", ví dụ khuấy muối vào cốc nước); ô Muối ở lại (ví dụ so sánh giọt nước đầy xô, ≤ 3); bỏ từ `crystal`; w1 mới; `explanation_*` q1–q5 | 6 → 0 (K3, K4, K5, K13, K14 nguy cơ, K15) | 1 (dissolved, máy trước đã 1; tay: salt, salty, dissolve = 3) |
| 03 `song-va-thuy-trieu` | sửa tại chỗ + K15, K8 | Ý chính 2 ("We call this the tide"); trục mới; bỏ ví dụ sóng thần, bào mòn, nơi triều lớn nhỏ (≤ 3); ví dụ ô Thuỷ triều tả trước tên sau; dòng K4 "không có so sánh an toàn" ở ô Mặt Trăng kéo; `wave` hạ `extra`, `term_keys` còn tide, high tide, low tide; `explanation_*` q1–q5, w1, w2 | 5 → 0 (K4 theo lối thoát, K5, K8, K13, K15) | 2 (high tide, low tide, máy trước đã 2; tay: tide + 2 = 3) |
| 04 `ran-san-ho` | viết lại chữ | Ý chính 1, 2, 3 (tả trước tên sau; câu đầu ô không mở bằng thuật ngữ mới); nhãn ô "Stony skeleton" → "Skeleton"; trục mới; ô Biển ấm, Con vật tí hon, Bộ khung cứng ≤ 3 ví dụ (so sánh gạch xếp thành tường); bỏ `algae` (khối từ vựng, ví dụ, hint q5); bỏ "thousands" (K16); `explanation_*` q1–q5, w1, feedback `q1_plant` | 7 → 0 (K3, K4, K5, K8, K13, K14, K15, K16) | 2 (reef, polyp; máy trước đã 4: reef, polyp, stony skeleton, algae) |

**Câu hỏi trục.**
- 01: "What is under an island?" · "Dưới một hòn đảo có gì?" Ô Đại dương hỏi (ví dụ 3); ô cuối Đảo núi lửa trả lời (đảo là đỉnh một ngọn núi, phần lớn chìm dưới nước).
- 02: "How did the sea become salty?" · "Biển đã trở nên mặn như thế nào?" Ô Ngọt hay mặn hỏi; ô cuối Muối ở lại trả lời (sông cứ mang thêm muối, dồn lại qua rất lâu).
- 03: "What moves the sea every day?" · "Điều gì làm biển chuyển động mỗi ngày?" Ô Biển chuyển động hỏi; ô Mặt Trăng kéo (ô cuối trước "Cùng người lớn") trả lời.
- 04: "Who lives on a coral reef?" · "Ai sống ở rạn san hô?" Ô Biển ấm hỏi (ví dụ 3); ô cuối Nhà của nhiều loài trả lời.

**Ghép ý chính dự kiến (tay, so với `QuizWaveOneTests.swift` 701–704; chưa chạy `validate --key-points`).** 01 [2,3,4] giữ. **02 đổi thành [2,4,5]** (ô Học đổi thứ tự: 1 Ngọt hay mặn, 2 Hoà tan, 3 Khô đi, 4 Từ đất đá, 5 Muối ở lại). 03 [2,3,4] giữ. 04 [2,3,4] giữ. Chỗ yếu nhất: bài 01 ý 3 chỉ 2 từ chung với ô Núi ngầm (mountain, sea; "under" có thể tính thêm), ô Đảo núi lửa 1, các ô khác 0; nếu máy đòi hơn hai thì thêm một từ chung vào ý 3 hay câu chính ô. Bài 01 ý 2 → ô Vực: far, floor, deep, valley (4; ô Vực câu chính nay "…deep valleys, called trenches", nhãn "Trench"). Bài 02 ý 1 → ô Hoà tan: salt, water, sea, mix, taste, salty (6). Bài 04: ý 1 → ô Con vật tí hon (7), ý 2 → ô Bộ khung (7), ý 3 → ô Nhà của nhiều loài (7).

**`id:` bỏ.** Bài 01: khối từ vựng `plain` (`156073bd-2155-4a22-a453-7787da7c6d50`). Bài 02: khối từ vựng `crystal` (`a0099b63-0c36-4c5f-bef2-8820cd52b0b5`). Bài 04: khối từ vựng `algae` (`1df7e3d9-fbb6-4e1f-b59e-55f80e02a237`). Lý do: K14, từ `extra` không cần cho ý chính (đã nói trong brief). Từ vựng sau khi bỏ: 01 shelf, trench, seamount, ocean floor (4); 02 salt, salty, dissolve, fresh water (4); 03 wave, tide, high tide, low tide, wind (5); 04 coral, reef, polyp, skeleton (4). Không `id:` cũ nào khác bị đổi hay xoá. **Khối mới `id:` trống:** 0. Lựa chọn, thẻ: không thêm, không bỏ (chỉ đổi nhãn: `q4_plain` bài 01 "wide, flat floor"; `tray_seamount`, `q1_seamount` "sea life").

**`version` tăng.** Bài 01: `explore` 1 → 2. Bài 02: `explore` 1 → 2 (đổi thứ tự ô), w1 1 → 2 (câu khác). Bài 03: `explore` 1 → 2, `new_words` 1 → 2 (đổi `term_keys`). Bài 04: `explore` 1 → 2 (nhãn ô, ví dụ). Còn lại chỉ đổi chữ cùng nghĩa (giải thích, gợi ý, ý chính, nhãn thẻ q4 bài 01) nên giữ `version`.

**Ảnh → designer (không ảnh mới nào).**
- Bỏ khoá ảnh khối từ vựng (designer grep `same_as` trước khi gỡ): bài 01 `vocab.plain` (cùng ảnh `tray_deep_mud`, ảnh gốc vẫn dùng); bài 02 `vocab.crystal` (**ảnh tinh thể muối "cần tìm" bỏ, giảm một ảnh mới**); bài 04 `vocab.algae` (`same_as` `tray_green` bài 08, ảnh gốc bài 08 giữ).
- Ảnh giữ, `alt` giữ. Bài 02 ô Học đổi thứ tự nên thứ tự ảnh trong ô Học đổi theo (khoá giữ). Bài 04 nhãn ô đổi ("Skeleton"), ảnh giữ.
- Ảnh nhãn thẻ Chơi/lựa chọn đổi chữ nhưng không đổi chủ thể: bài 01 `tray_seamount`, `q1_seamount` ảnh `explore_seamount` (san hô, bọt biển) vẫn dùng.

**Tác động test → ios-dev.**
- `QuizWaveOneTests` 701–704: bài 02 đổi `[2, 3, 4]` thành `[2, 4, 5]` theo đếm tay (chờ `--key-points`); 701, 703, 704 giữ.
- Chữ ghi cứng có thể đổi: nhãn thẻ Chơi bài 01 "Peak with corals" → "Peak with sea life" (`SK117DiscovererPlayUITests` bài *Đại dương* lô 1: grep nhãn thẻ, hàng "Peak with corals" nếu có); nhãn thẻ q4 bài 01 "deep, flat plain" → "wide, flat floor"; lựa chọn q1 bài 01 "corals on a seamount" → "sea life on a seamount"; nhãn ô Học bài 04 "Stony skeleton" → "Skeleton" (VI "Bộ khung cứng" → "Bộ khung"); bài 01 ý chính 1–3, bài 02 ý chính 1, bài 03 ý chính 2, bài 04 ý chính 1–3 đổi chữ; bài 02 w1 là câu mới; thứ tự ô bài 02. `OnboardingTests` ~525 chỉ ghi slug (H và pm kiểm). Chơi (dạng, thẻ, đáp án) không đổi, nên `testOceansLesson8RowToReward` (bài 08) không ảnh hưởng từ phần G.

**`[CẦN KIỂM]` mới (→ pm cộng vào `cho-duy.md` mục 9).**
1. Bài 02 ô Muối ở lại: so sánh "như từng giọt nước đầy dần một cái xô" (chỉ so việc dồn từng chút qua thời gian; thật ra độ mặn nay gần như không đổi; chữ cho trẻ không nói biển "đầy muối").
2. Bài 04 ô Bộ khung: so sánh "bộ khung chồng lên nhau như gạch xếp thành bức tường" (chỉ so việc chồng lên; không có "người xếp").
3. Bài 02 ý chính 1 và ô Hoà tan nói "muối trộn trong nước" thay "hoà tan" (đúng ở mức bé hiểu; "hoà tan" chỉ ở ví dụ sau lời tả khuấy muối vào cốc nước).
4. Bài 04 ý chính 1: "mỗi khối san hô gồm rất nhiều con vật tí hon" (thay "san hô là những con vật tí hon", chính xác hơn: một khối san hô là một tập đoàn nhiều pô-líp).
5. Bài 01 `seamount_card` `fact` nay "có con vật biển sâu trên núi ngầm sống hàng nghìn năm" (bỏ "san hô"; vẫn dòng [CẦN KIỂM] cũ "san hô đen sống hơn bốn nghìn năm").
6. Bài 03 K4 "không có so sánh an toàn" cho lực kéo của Mặt Trăng (ghi ở ô Mặt Trăng kéo): người duyệt xem có chấp nhận hay muốn một so sánh khác không nam châm.

**Chưa chắc.**
- Bài 01 ý 3 → ô Núi ngầm chỉ 2 từ chung (xem trên); máy `--key-points` quyết.
- K14 máy: bài 01 `ocean floor` (từ `extra`, đã học ở *Vỏ Trái Đất*, giữ làm khối thứ tư); bài 04 máy có thể vẫn đếm `skeleton` hay cụm "hard coral", "branching coral" (nhãn thẻ Chơi), "parrotfish", "shrimp" (tên con vật có ảnh); xin pm nhận ở mức bài nếu vượt. Bài 03 máy trước đã 2, `tide` không đếm; nếu `tide` bị đếm thì 3, vẫn trong trần.
- Bài 02, 03: `warmup_same_format` (ba câu Khởi động cùng `true_false`) vẫn còn (cảnh báo cũ, ngoài rubric; tôi không đổi dạng câu Khởi động vì kéo theo ảnh và test). pm xét nếu muốn gỡ.
- Bài 02 `topic_quiz_same_sequence`/q4 trùng Chơi `row` (ghi cũ ở Chơi): giữ.
- Bài 01 q6, bài 02 q6, bài 03 q6, bài 04 q6 `explanation_correct` giữ đúng chữ `correction` (không thêm "because"); K13 coi là đạt vì đứng một mình được, tester xét.
- Bài 03 ô "Cùng người lớn" giữ bốn ví dụ an toàn (mỗi ví dụ một lời dặn riêng; K15 "nên ≤ 3", tester xét, như SK-144).
- Bài 02 `explanation_*` q1: bỏ "Yes!" mở đầu; K13 dùng "so", không thêm tiếng khen.
- Chữ VI ASR hay nghe sai: "trộn" (ví dụ "muối trộn vào nước"), "thung lũng", "pô-líp", "gạch", "giọt nước đầy dần một cái xô". Dev nghe lại sau TTS.
- Bài 01 w3 `explanation_correct` ("It stands on the ocean floor, so it cannot float.") nói trước câu trả lời của trục ("What is under an island?") ở Khởi động; chấp nhận vì w3 là ý Explorer (đảo đứng trên đáy biển), trục hỏi phần mới (đỉnh một ngọn núi, phần lớn chìm).

**Cho H.**
- Từ bài 01–04 dạy mà bài 05–08 dùng: `shelf`, `trench`, `seamount`, `ocean floor` (bài 01); `salt`, `salty`, `dissolve`, `fresh water` (bài 02); `tide`, `high tide`, `low tide`, `wave` (extra), `wind` (extra) (bài 03); `coral`, `reef`, `polyp`, `skeleton` (bài 04). **`plain` (bài 01), `crystal` (bài 02), `algae` (bài 04) không còn từ vựng**; bài 05 `correction` của `plants_grow_in_deep_sea` ("plants and algae") và bài 08 (phù du giống cây tí hon) dùng "algae": H quyết giữ, thì `algae` tính K14 ở bài đó (không còn "đã dạy ở bài 04").
- Bài 05 w3 ôn bài 04 hôm trước (`prior`), bài 05 w1 ôn bài 04 ô Biển ấm ("Where do coral reefs grow best?"): vẫn đúng (ô Biển ấm câu chính "warm, shallow, sunny seas" + ví dụ "corals need clear water and sunshine"). Bài 07 w2 ôn bài 02 ô Khô đi ("When sea water dries on a rock, salt is left"): vẫn đúng, nhưng **ô Khô đi nay là ô 3** của bài 02 (không ảnh hưởng chữ). Bài 08 w2 ôn bài 01 ("The ocean floor has deep trenches and tall mountains"): vẫn đúng (ô Vực "deep valleys, called trenches", ô Núi ngầm "mountains under the sea"); bài 08 w3 ôn bài 04 `coral_is_a_plant` (giữ). Bài 06 w3 ôn bài 01 ("The deepest sea is deeper than the tallest mountain"): vẫn đúng (ô Vực ví dụ 2 "the tallest mountain could fit inside it").
- Bài 02 w1 (ôn bài 01) đã đổi thành "Some mountains under the sea rise up as islands." (câu cũ "Some seamounts rise above the sea as islands" mâu thuẫn ô Núi ngầm bài 01: đỉnh núi ngầm nằm dưới nước). Bảng Khởi động và Đúng/Sai ở `_topic.md` đã sửa; không có chỗ nào khác trong khối của H dùng câu cũ (đã grep tay các w1–w3 bài 05–08 ở bảng Khởi động).
- Bài 03 `explore_tide`, `arrange_*` không đổi; bài 07 `explore_zone`, `q3_low_rocks` dùng lại không bị ảnh hưởng.
- Bảng Kế hoạch ở `_topic.md`: tôi chèn một hàng ghi chú "(SK-148, 09/12)" giữa hàng bài 4 và bài 5 (bảy ô); H giữ hàng đó hay chuyển xuống cuối bảng tuỳ ý, không đổi các hàng bài 5–8.

### content-editor H (bài 05–08, 09/12, nháp AI)
Đã sửa trên file: `content/discoverer/dai-duong/05-bien-sau-toi-tam.md`, `06-ca-voi-va-rua-bien-di-xa.md`, `07-bo-bien-va-vung-trieu.md`, `08-sinh-vat-phu-du.md`; `_topic.md` (khối misconception `plants_grow_in_deep_sea`, `tide_pool_animals_are_stuck` (`correction` + ghi chú) và `big_animals_eat_big_food` (chỉ `note`); dòng `> SK-148` ở `## Lộ trình` bài 05–08; hàng 8 bảng "Kế hoạch tám bài" (ý chính 1, từ `extra`); hàng `phóng to` ở bảng Tên gọi; dòng cuối mục từ vựng bài 5–8; hàng 7, 8 của bảng "Ghép ý chính"). Đọc lại `_topic.md` ngay trước mỗi lần sửa; không đụng khối của G. Chưa chạy lệnh nào (không có Bash); mọi số đếm là đếm tay.

| Bài | Bậc | Mức sửa | Trượt trước → sau (tay) | K14 tay |
| --- | --- | --- | --- | --- |
| 05 `bien-sau-toi-tam` | viết lại chữ | Trục mới; ô cuối "Không có cây" đổi câu chính + ví dụ (trả lời trục); ô Phát sáng và Lạnh và đè nặng 3 ví dụ (K15), so sánh "đèn pin", "bể bơi sâu" (K4); `correction` mới; giải thích q1, q3, q4, q5, q6, w2 | 6 → 0 (K4, K5, K10, K12 không, K13, K15; nặng: K5, K10) | 3: deep sea, sunlight, glow (rong biển, cá rìu: tên vật có ảnh) |
| 06 `ca-voi-va-rua-bien-di-xa` | viết lại chữ | Trục mới; ô Thở, Di cư, Cá voi lưng gù, Rùa biển, Rùa con ≤ 3 ví dụ; so sánh "về quê ăn Tết" (K4); ô cuối trả lời trục; giải thích q1–q5, w1 | 6 → 0 (K4, K5, K10, K13, K15; nặng: K5, K10) | 3: migrate, nest, hatch (humpback whale: tên vật có ảnh) |
| 07 `bo-bien-va-vung-trieu` | viết lại chữ | Trục mới; ý chính 3 (hai câu); câu chính ô Giữ mình, ô Vũng triều (tả trước, tên sau); ví dụ ô Thuỷ triều, khắc nghiệt, Giữ mình, Vũng triều ≤ 3; `correction` mới; gợi ý/giải thích q1, q3, q4, q5, q6, feedback q4_sand; w1, w2 | 6 → 0 (K5, K10, K13, K15, K4 nhẹ; nặng: K5, K10) | 3: tide pool, shell, cling (shore từ đời thường; tên vật có ảnh pm xét) |
| 08 `sinh-vat-phu-du` | viết lại chữ + đổi thứ tự ô | Ý chính 1 (tả trước, "We call them plankton"); trục mới; **ô Sóng phát sáng lên số 4, Thức ăn của nhiều loài số 5**; ví dụ cả năm ô ≤ 3; so sánh "chiếc lá trên dòng suối", "hạt gạo"; bỏ từ vựng `magnify`; `alt` "magnified" → "made many times bigger"; giải thích q1–q6, w2, w3 | 9 → 0 (K1, K3, K5, K8, K10, K13, K15, K4, K16; nặng: K1, K3, K5, K8, K10) | 3: plankton, drift, food chain (+ krill, tên vật có ảnh) |

**Câu hỏi trục.**
- 05: "What do deep sea animals eat, with no plants?" · "Dưới biển sâu không có cây, con vật ăn gì?" Ô cuối Không có cây trả lời (thức ăn chìm xuống như tuyết, hải sâm ăn). Câu hỏi dẫn: ô Không có cây ví dụ một ("so what do the animals eat?").
- 06: "Do sea animals come back after a long trip?" · "Con vật biển đi xa rồi có quay về không?" Ô cuối Rùa con trả lời ("Years later, mother turtles come back to nest."). Câu hỏi dẫn: ô Thở bằng không khí ví dụ ba ("how far can they swim?").
- 07: "Where do shore animals go when the tide goes out?" · "Lúc triều xuống, con vật ở bờ biển đi đâu?" Ô cuối (trước ô Cùng người lớn) Vũng triều trả lời ("a small home, until the sea returns"). Câu hỏi dẫn: ô Thuỷ triều ví dụ hai ("who lives on a rocky shore?"), ô Nơi ở khắc nghiệt ví dụ ba ("so how do the animals cope?").
- 08: "Why do tiny plankton feed the whole ocean?" · "Vì sao sinh vật phù du tí hon nuôi được cả đại dương?" Ô cuối Thức ăn của nhiều loài trả lời. Câu hỏi dẫn: ô Chuỗi thức ăn ví dụ ba ("so where does food in the sea begin?").

**Ghép ý chính dự kiến (tay, so với `QuizWaveOneTests.swift` 705–708 và bảng `--key-points` của dev).** 05 [2,3,4] giữ (ô nào cũng giữ nguyên nhãn và câu chính; ô Không có cây đổi câu chính nhưng chung ≤ 1 từ với mọi ý). 06 [2,3,4] giữ (ô Rùa con đổi câu chính, chung 4 từ với ý 3 — sea, turtl, mother, com — vẫn kém ô Sea turtles 8). 07 [2,3,4] giữ: ý 3 mới "Each animal stays safe in its own way. Snails shut tight, starfish cling, crabs hide." ↔ ô Giữ mình 5 từ chung (animal, stay, safe, own, way; thêm "each" nếu không phải từ dừng), ô khác ≤ 1 (A tough home: animal). Chỗ yếu nhất: ý 3 bài 07 chỉ 5 điểm (cũ 8) vì câu hai (ba con vật) nằm ở ví dụ chứ không ở câu chính; máy `--key-points` quyết, nếu hoà thì thêm "starfish" hay "hide" vào câu chính ô. **08 đổi [2,3,4] → [2,3,5]** (ô Học đổi thứ tự: 1 Chuỗi thức ăn, 2 Trôi theo nước, 3 Hai loại, 4 Sóng phát sáng, 5 Thức ăn của nhiều loài); ý 1 mới ↔ ô 2 chung 7 từ (tiny, liv, thing, drift, sea, call, plankton). Chạy `validate --key-points` để máy xác nhận.

**Quyết định đặc biệt (H).**
- **Bài 08 đổi thứ tự ô** để ô cuối trả lời trục (K5). Ô "Sóng phát sáng" (nối bài 5) trước đây ở cuối, không trả lời được câu hỏi tổng kết "phù du nuôi đại dương thế nào". Hệ quả test: bảng ghép ý 3 → ô 5 (ios-dev). Phương án khác (giữ thứ tự, trục hỏi về sóng phát sáng) làm trục lệch ý bài; tôi không chọn.
- **Bài 05 `correction` đổi** "With no sunlight, plants and algae cannot grow there." → "Plants need sunlight, so none grow in the deep sea." (K13 có "so"; bỏ "algae" theo "Cho H" của G). Bài 07 `correction` đổi "A tide pool is their home. The sea comes back." → "The sea returns, so a tide pool is their home." (K13). Cả hai trong khối misconception của H; `explanation_correct` q6 hai bài khớp theo. Bài 06 `correction` giữ; bài 08 `correction` giữ, `explanation_correct` q6 là `correction` cộng một câu so sánh "như hạt gạo".
- **Bài 05 bỏ "cá lồng đèn" và "tảo/algae" khỏi chữ trẻ đọc**; ô Phát sáng nói "cá và sứa phát sáng" (để q3 cá rìu + sứa hỏi đúng điều ô nói, K10).
- **Bài 06 bỏ ví dụ "nhà khoa học vẫn đang tìm hiểu chúng tìm đường"** (K15, không từ trường); bài 06 w1 là ôn bài 05: `explanation_correct` đổi "Plants need sunlight, so none grow where it is dark." (khớp ô Không có cây mới).
- **Bài 07 ô "Cùng người lớn"**: chữ, nhãn, vị trí cuối, `explore_safe` giữ nguyên (bốn ví dụ an toàn, như bài 03). q6 Na vẫn nói đúng về nơi sống.
- **Bài 07 câu chính ô Giữ mình** đổi từ danh sách ba con vật/ba hành động sang "Each animal stays safe in its own way." (K15 một sự kiện); ba con vật nằm ở ba ví dụ (dùng đúng chữ "shut", "cling", "hide", "shell", "stay wet"). Nhãn giỏ Chơi ("Shuts tight", "Clings on", "Hides away") khớp.
- **Bài 07 ô Vũng triều**: câu chính "At low tide, rock holes keep water. We call them tide pools." (K3: tả trước, tên sau); bỏ ví dụ bốn "biển sẽ lên lại" (gộp vào ví dụ một).
- **Bài 07 q4**: bỏ "tránh chim" (ô Học không nói, K10); thẻ sai `q4_sand` feedback "so the crab would dry out".
- Không đổi lựa chọn, thẻ Chơi, ảnh, format, DOK nào.

**`id:` bỏ.** Bài 08: khối từ vựng `magnify` (`f6ea210d-0a87-4a09-a0e6-55ad48338c77`). Lý do: K14, từ `extra` không cần cho ý chính ("phóng to" nay là "made many times bigger"). Từ vựng bài 08 sau khi bỏ: plankton, drift, food chain, krill (4). Không `id:` cũ nào khác bị đổi hay xoá (bài 05: deep sea, sunlight, glow, hatchetfish, seaweed giữ; bài 06 năm khối giữ; bài 07 sáu khối giữ).

**Khối mới `id:` trống: 0.**

**`version` tăng.** `explore` 1 → 2 ở cả bốn bài (đổi câu chính hay ví dụ khác nghĩa; bài 08 đổi cả thứ tự ô). Còn lại chỉ đổi chữ cùng nghĩa (ý chính, gợi ý, giải thích, feedback, `correction`) nên giữ `version` (kể cả q6 bài 05, 07: cùng ý, thêm "so"; w1 bài 06, 07 cùng câu hỏi, đáp án).

**Ảnh → designer (không ảnh mới nào).**
- Bài 08: bỏ mục chọn ảnh khối từ vựng `vocab.magnify` (cùng ảnh `explore_drift`, ảnh gốc giữ). `alt.en` đổi "magnified many times" → "made many times bigger" ở tám chỗ (`explore_drift`, `explore_two_kinds`, `q1_plankton`, hình câu q2, q3, `q4_plankton`, hình câu q5, `tray_green`; `alt.vi` giữ "phóng to rất nhiều lần").
- Bài 05: ảnh ô Phát sáng (`explore_glow`: cá và sứa) và ô Không có cây (`tray_deep_mud`: hải sâm) vẫn khớp chữ mới (ví dụ hai "fish and jellyfish glow", ví dụ ba "sea cucumbers on the floor eat it").
- Bài 06, 07: ảnh giữ; bài 07 ô Nơi ở khắc nghiệt không còn nhắc hà, hàu ở chữ (ảnh `explore_tough` giữ, vẫn có vẹm, hà).

**Tác động test → ios-dev.**
- `QuizWaveOneTests` ~708: bài 08 `[2, 3, 4]` → `[2, 3, 5]`. 705–707 giữ theo đếm tay (chờ `--key-points`).
- Nhãn thẻ Chơi bài 08 (`row`), nhãn thẻ bài 05, 06, 07, nhãn ô Học: **không đổi chữ**, nên `testOceansLesson8RowToReward` và `SK117DiscovererPlayUITests` bài *Đại dương* không ảnh hưởng từ phần H; lựa chọn Quiz, Khởi động: không đổi. Grep `apps/ios` 09/12 cho các chữ cũ ("Plankton are tiny living things", "Snails shut tight", "A tide pool keeps water", "With no sunlight", "magnify"): không có chỗ ghi cứng (chỉ một dòng chú thích ở `QuizWaveOneTests.swift:699` nhắc tên ô bài 05–08).
- Chữ đổi có thể có test đọc theo thứ tự ô bài 08 (ô 4, 5 đổi chỗ): `KeyPointPicturesTests` dòng `dai-duong/*` (ý 3 bài 08 → ô 5).

**`[CẦN KIỂM]` mới (→ pm cộng vào `cho-duy.md` mục 9).**
1. Bài 05 ô Lạnh và đè nặng ví dụ ba: "ở bể bơi sâu, nước cũng ép vào tai em" (so sánh cho "nước đè nặng"; đúng ở điểm càng xuống sâu nước càng ép; khác ở chỗ bể bơi chỉ sâu vài mét; không "áp suất", không thợ lặn).
2. Bài 05 ô Phát sáng ví dụ một: "như đèn pin, chúng tự tạo ra ánh sáng" (đúng ở điểm tự tạo ánh sáng; đèn pin dùng pin, con vật dùng chất trong cơ thể; chữ cho trẻ không nói).
3. Bài 06 ô Di cư ví dụ một: "như chuyến về quê ăn Tết rồi quay lại" (đúng ở điểm đi xa rồi quay lại, năm nào cũng lặp; khác ở chỗ cá voi không "về nhà").
4. Bài 06 q5 `explanation_correct`: "Giống như về nhà, rùa mẹ làm tổ gần nơi nó nở ra" (không nhân hoá; đã ghi dòng `>`).
5. Bài 08 ô Trôi theo nước ví dụ ba: "chúng không bơi xa được, như chiếc lá trên dòng suối" (đúng ở điểm đi theo dòng nước; một số phù du con vật vẫn bơi lên xuống một quãng ngắn).
6. Bài 08 q6 `explanation_correct`: "nhiều tôm nhỏ làm nó no, như những hạt gạo" (so sánh mâm cơm; chỉ so việc nhiều thứ nhỏ cũng làm no).
7. Bài 08 ô Thức ăn của nhiều loài: "con hà ăn phù du", "cá voi lưng gù ăn phù du" (nay là chữ trong ô, trước chỉ ở giải thích q3), "cá ngừ lớn ăn cá nhỏ"; ô Hai loại: "tôm tí hon (krill) là phù du con vật". Cần chuyên môn xác nhận.
8. Bài 05 q1 `explanation_correct`: "Ánh nắng ấm ở gần mặt biển. Nên nước sâu vừa lạnh vừa tối." (nối ánh nắng ấm ↔ lạnh ở sâu, giản lược).

**Chưa chắc.**
- **K14 máy:** nhãn ô và nhãn thẻ máy sẽ vẫn đếm: bài 05 `light fades`, `sea cucumber`, `hatchetfish`, `seaweed`; bài 06 `migrate`/`migration`, `humpback whales`, `air breathers`; bài 07 `tide pools`, `tide zone`, `cling`, `barnacle`, `hermit crab`; bài 08 `plankton`, `food chain`, `drifters`, `krill`. Tôi bỏ những chữ ở trong ví dụ, giải thích, `correction` mà ô Học không cần (cá lồng đèn, algae, magnify, oysters ở ô khắc nghiệt, nghêu, cua con), nhưng **không đổi nhãn ô, nhãn thẻ Chơi, khối từ vựng còn lại** (kéo theo test và clip). Nếu pm không nhận ở mức bài: đề xuất đổi nhãn EN ô (ví dụ "Light fades" → "Less light", "Air breathers" → "Up for air", "Migration" → "Long trips", "Tiny drifters" → "Tiny things") và nhãn VI theo; ghép ý chính không đổi vì ý chính ghép nhờ câu chính. Bài 07 vẫn nhiều tên con vật nhất (sao biển, ốc, cua, hà, vẹm, ốc mượn hồn, hải quỳ): cần pm nhận ở mức bài.
- **K1 bài 06 ô Cá voi lưng gù** vẫn mở bằng tên "Humpback whales feed in cold seas." (tên con vật có ảnh, ý chính 2 trùng câu chính); nếu tester coi là K1 thì đổi thành "Big whales feed in cold seas…" kèm ví dụ gọi tên.
- **Câu chính hai câu:** bài 06 ô Rùa con ("Baby turtles hatch and crawl to the sea. Years later, mother turtles come back to nest.") và bài 07 ô Vũng triều ("At low tide, rock holes keep water. We call them tide pools.") là hai câu cùng một mạch; tester xét K15.
- **Bài 07 q1** `explanation_correct` "like suckers" giữ (so sánh cũ, đã có [CẦN KIỂM]); chữ "suckers" ô Học không nói (K10 biên).
- **Bài 06 q6 `explanation_correct`** giữ đúng `correction` ("Sea turtles live at sea. Mothers come ashore to lay eggs."): có "to lay eggs" chứ không có "because/so" (K13 biên, như G ghi).
- **Bài 08 w2 `explanation_correct`** "Islands are mountain tops, so the floor is not flat." dựa ý bài 01 mới của G (ý 3 "Some rise up as islands"); nếu G đổi lại thì kiểm.
- **Bài 05, 06, 07, 08 ví dụ ≤ 8 từ:** có vài ví dụ 9–10 từ (06 "they cannot swim far, like a leaf in a stream" ở bài 08 là 10; 07 "rocky shores in North America, Europe, South Africa and Vietnam" 10; 08 "the blue whale eats huge amounts of tiny krill" 9) vì cần giữ chữ `correction` hay tên nơi (G5); không vượt trần 10.
- **Đếm từ giải thích/gợi ý/feedback EN** đếm tay theo nghĩa mỗi câu ≤ 10 từ (hai câu mỗi trường được; câu dài nhất 10 từ ở 05 q1 `explanation_wrong` không, 06 q5 `explanation_wrong`, 08 q6); dev chạy `validate` xác nhận `age_words_en`, `hint_too_long`, `hint_names_position` = 0.
- Chữ VI ASR dễ nghe sai: "hõm đá" (bài 07 ô Vũng triều), "vũng triều" gần "vùng triều" (còn nguyên), "bể bơi sâu", "dòng suối", "chiếc lá", "hạt gạo", "cá rìu", "sinh vật phù du" (câu đặt tên mới "Ta gọi chúng là sinh vật phù du"). Dev nghe lại sau TTS.
- Chưa chạy `terms`, `validate`; các số trước → sau ở bảng là đếm tay theo K1–K16.

### dev pha A (09/12; swap đầu lượt 12,66 GB used, free 1,34 GB; cuối lượt 12,64 GB used, free 1,36 GB; chưa TTS, chưa build, chưa images fetch)
(dev 09/12; `content-cli` sau SK-149 + dòng `shooting star`. Cây làm việc chỉ chạm `ids`. "Trước" = mục `dev số trước`. Kết quả máy ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/post/`.)

**LỖI CHẶN `validate`: 0** cho `dai-duong` (0 lỗi, 21 cảnh báo, `--min-app-version 0.4.0`). (Toàn kho có 1 lỗi chặn, của SK-147: Scientist `08-tim-loai-moi.md:646` thiếu từ vựng, không phải chủ đề này.)

**`ids`:** 0 id mới, không có id trống (G, H báo không có khối mới). **`git diff -U0 | grep '^[-+]id:'`:** 4 dòng `-id:`, 0 dòng `+id:`, đúng 4 id G, H ghi: `plain` (01, `156073bd`), `crystal` (02, `a0099b63`), `algae` (04, `1df7e3d9`), `magnify` (08, `f6ea210d`). Không dòng nào ngoài danh sách.

**Cảnh báo theo mã, trước → sau (chủ đề):**
| mã | trước → sau |
| --- | --- |
| `rubric_axis_question` | 8 → 0 |
| `rubric_lead_sentence` | 2 → **2** (đổi chỗ, xem dưới) |
| `rubric_term_ceiling` | 5 → **4** (bài 05, 06, 07, 08) |
| `rubric_sentence_length`, `rubric_number_density`, `rubric_key_point_name` | 0 → 0 |
| tổng `rubric_*` | 15 → **6** |
| `age_words_en`, `hint_too_long`, `hint_names_position`, `key_point_picture`, `alt_words_en`, `read_*`, `play_message_long`, `md_ref_unknown` | 0 → 0 |
| `md_needs_check` | 9 → 9 |
| `topic_quiz_same_sequence` | 4 → 4 (không phải do lô này; `_topic.md:123, 141, 150, 159`) |
| `warmup_same_format` | 2 → 2 (`02:39`, `03:39`, ba câu Khởi động cùng `true_false`) |
Toàn kho (app 0.4.0, 0 lỗi nếu SK-147 vá): 791 cảnh báo (823 ở HEAD + SK-149).

**Dòng còn lại, người sửa:**
- **G (bài 01–04):** `rubric_lead_sentence` **04:164** (câu chính ô đầu `explore_warm` "Coral reefs grow in warm, shallow, sunny seas." có `coral`, `reef`: K1, K3 ô đầu nên nhắc điều bé đã biết). `warmup_same_format` **02:39**, **03:39** và `topic_quiz_same_sequence` **`_topic.md:123`** (01 ↔ 02), **141** (03 ↔ 04): có sẵn từ trước (R3, R5), không phải do lô này; chỉ sửa nếu G đổi format luôn (ticket không yêu cầu; pm quyết).
- **H (bài 05–08):** `rubric_lead_sentence` **08:162** (ô đầu `explore_chain`, "A food chain starts with a plant.", có `food chain`). `rubric_term_ceiling` **05:432** (4), **06:173** (4), **07:238** (5), **08:205** (4): xem K14 dưới. `topic_quiz_same_sequence` `_topic.md:150` (04 ↔ 05), **159** (05 ↔ 06): có sẵn, như trên.
- `md_needs_check` 9: giữ, chuyển `cho-duy.md` mục 9 cuối lô.
- Không còn `age_words_en`, `hint_too_long`, `hint_names_position`, `rubric_axis_question`, `key_point_picture` (đạt tiêu chí này trước TTS).

**Ghép ý chính (`--key-points`) so `QuizWaveOneTests.swift` 701–708 (cả 8 dòng `[2,3,4]`): 2 dòng lệch** → ios-dev đổi theo máy: **`dai-duong/vi-sao-nuoc-bien-man` [2,3,4] → [2,4,5]** · **`dai-duong/sinh-vat-phu-du` [2,3,4] → [2,3,5]** (đúng cấu trúc pm đã nhận ở "Quyết định đã ghi"). Sáu dòng khác khớp: 01 [2,3,4] · 03 [2,3,4] · 04 [2,3,4] · 05 [2,3,4] · 06 [2,3,4] · 07 [2,3,4]. 0 hoà điểm. Sát ngưỡng (hơn ô kế **1 điểm**): **01 ý 3** (ô 4 "Seamount": 2 từ chung (mountain, sea), ô 5: 1; đúng chỗ G lo). Hơn 2 điểm: 02 ý 3 (ô 5: 5, ô 2 và 4: 3 và 2), 03 ý 2 (5 so 2), 06 ý 1 (7 so 2), 07 ý 3 (5 so 1). Còn lại cách xa. 01 ý 3 là chỗ mong manh duy nhất: thêm một từ chung ("mountain", "under", "sea") vào ý chính 3 hay câu chính ô Núi ngầm thì chắc hơn (→ G).

**K14 máy (`terms`, trần 3), trước → sau:**
| Bài | trước → sau | Từ mới (sau) |
| --- | --- | --- |
| 01 | 3 → 3 | shelf, trench, seamount |
| 02 | 1 → 1 | dissolved |
| 03 | 2 → 2 | high tide, low tide |
| 04 | 4 → **3** | coral, reef, polyp |
| 05 | 4 → 4 (vượt) | `light fades` (nhãn ô), `cucumber` (nhãn thẻ "sea cucumber", tên con vật), `seaweed` (nhãn ô + từ vựng, đời thường), `hatchetfish` (từ vựng, tên con vật) |
| 06 | 4 → 4 (vượt) | `migrate` (từ vựng), `humpback whales` (nhãn ô + từ vựng, tên con vật), `air breathers` (nhãn ô), `migration` (nhãn ô, cùng gốc khái niệm với `migrate` nhưng khác gốc từ nên máy đếm hai) |
| 07 | 5 → 5 (vượt) | `tide pools` (nhãn ô + từ vựng), `cling` (từ vựng), `tide zone` (nhãn ô), `hermit crab` (từ vựng, tên con vật), `barnacle` (từ vựng, tên con vật) |
| 08 | 4 → 4 (vượt) | `plankton`, `food chain`, `drifters` (nhãn ô), `krill` (từ vựng, tên con vật) |
**Bài vượt trần: 4 (05, 06, 07, 08), trước 5.** Từ pm quyết:
- Tên con vật (không phải khái niệm): `cucumber` (05), `hatchetfish` (05), `humpback whales` (06), `hermit crab`, `barnacle` (07), `krill` (08). Nếu pm coi là tên đời thường thì **05 còn 2, 06 còn 3, 07 còn 3, 08 còn 3**: cả bốn đạt trần.
- Nhãn ô/thẻ: `light fades` (05), `air breathers`, `migration` (06), `tide zone` (07), `drifters` (08). Nếu H đổi nhãn (mà ô và ý chính vẫn ghép được) thì bớt thêm; nhớ ghép ý chính 05 [2,3,4], 06 [2,3,4], 07 [2,3,4], 08 [2,3,5] phụ thuộc nhãn ô.
- Từ đời thường: `seaweed` (05), `cling` (07). `migrate`/`migration` (06) là một khái niệm hai cách viết: pm có thể nhận 06 là 3. Không dòng nào cần ghi vào `non-concept-words-en.txt` (tôi không đề xuất; chờ pm).

**`terms` ba nhóm so `pre/`:** Explorer không đổi (64 bài, 20 vượt). Discoverer 97 bài: **18 → 16** vượt trần: −1 do dòng `shooting star` (`he-mat-troi/07` 4 → 3, pm đã nhận), −1 do bài 04 (4 → 3). **Bài ngoài lô đổi K14: 1** ngoài `he-mat-troi/07`: **`song-ho-va-vong-tuan-hoan-nuoc/07` 2 → 3** (thêm `current`, dưới trần 3): H bỏ "currents" khỏi `explanation_correct` bài 08 nên `current` thành từ mới ở bài hồ-sông 07. Không vượt trần, không cần làm gì. Scientist: xem SK-147.

**Ước lượng clip mới** (chuỗi Spoken khác HEAD `import`; không TTS): **≈ 147 chuỗi EN mới, ≈ 145 chuỗi VI mới** (duy nhất trong chủ đề 939 EN / 934 VI; chưa có trong `content/.audio/index.json`, so chữ nguyên: 155 EN, 153 VI). Theo bài (EN mới/tổng · VI mới/tổng): 01 24/128 · 25/128; 02 21/119 · 19/119; 03 13/124 · 13/123; 04 16/130 · 16/130; 05 19/123 · 19/123; 06 16/125 · 15/124; 07 21/140 · 21/140; 08 17/125 · 17/125; topic 0/2 · 0/2. Cận trên: tăng nếu G, H sửa chữ để vá các cảnh báo trên; VI còn phụ thuộc `tts-vi/variants.json`.

**Ảnh (`images check`, 03:04 theo đồng hồ máy; cache `content/.images`; designer đang sửa `content/images/**` song song nên đây là số của thời điểm đó, số chuẩn):** 8 file chọn ảnh · lệch khung **0** · `image_small` **2** (`05:460` hình `q3.q3_jelly` 227×267; `05:498` hình `q4.q4_black` 227×267; → designer, H nếu đổi ảnh) · `image_reused` **38** (`places_in_lesson` 10, `option_and_card` 16, `twice_in_run` 12), dồn ở bài 01, 02, 03, 04, 08 (trước lô này chưa đo riêng nên chưa có số so).

**Việc còn:** G: 04:164; 01 ý 3 (chắc hơn ghép); tuỳ pm 02:39, 03:39 (R5). H: 08:162; K14 bài 05, 06, 07, 08 (pm nhận hay đổi nhãn). designer: `image_small` 05:460, 05:498; `image_reused`. ios-dev: sửa `QuizWaveOneTests` 2 dòng (02 → [2,4,5], 08 → [2,3,5]). Không lỗi chặn; TTS khi pm nhận K14 và các cảnh báo trên.

### designer (09/12)
(designer 09/12) Không ảnh mới, không vẽ lại. Không chạy `images fetch`, `build`, `tts`; không đụng chữ trẻ đọc trong `.md`.

**Khoá gỡ (cả mục JSON):** `day-bien-co-gi` `vocab.plain`; `vi-sao-nuoc-bien-man` `vocab.crystal`; `ran-san-ho` `vocab.algae`; `sinh-vat-phu-du` `vocab.magnify`. Ảnh gốc mà mấy khoá `same_as` (`tray_deep_mud`, `tray_green`, `explore_drift`) vẫn dùng ở chỗ khác trong bài, giữ.

**Con trỏ chéo bài gặp khi grep (đã xử lý, không để chết):** `vocab.crystal` là **ảnh thật** (muối, Openverse/Flickr CC BY 2.0, "Do These Look Like Ice Cubes?"), không phải `same_as`, và **ba bài *Ánh sáng* của Discoverer trỏ vào nó**: `anh-sang-bong-va-cau-vong/can-anh-sang-de-nhin-thay` `q2.q2_salty`, `vat-nao-cho-anh-sang-di-qua` `w2.w2_salt`, `bong-doi-theo-gio` `q2.q2_taste`. Cách xử: chuyển nguyên mục ảnh (nguồn, tác giả, giấy phép, `file_url`, `note` kèm dòng "chuyển từ …") vào `can-anh-sang-de-nhin-thay.json` khoá `q2.q2_salty` (bài đầu trong ba bài), hai bài kia `same_as` `q2.q2_salty` + `lesson` `anh-sang-bong-va-cau-vong/can-anh-sang-de-nhin-thay`. Ảnh, credit không đổi. **→ content-editor (khối `image.brief` của ba bài *Ánh sáng*, ngoài vùng tôi):** `01-can-anh-sang-de-nhin-thay.md` (bank `q2_salty`, ~dòng 399), `04-vat-nao-cho-anh-sang-di-qua.md` (option `w2_salt`, ~108), `06-bong-doi-theo-gio.md` (bank `q2_taste`, ~385) còn ghi "Dùng lại hình `crystal` ở bài `dai-duong/vi-sao-nuoc-bien-man`": bài 04, 06 đổi thành "Dùng lại hình `q2_salty` ở bài `anh-sang-bong-va-cau-vong/can-anh-sang-de-nhin-thay`"; bài 01 là chủ của ảnh, đổi brief thành brief ảnh thật (muối ăn hình khối vuông, chụp rất gần). Tới lúc đó `validate` báo `image_reuse_target_missing` ở ba chỗ này (cảnh báo, không chặn).

**`title`:** `alt.en` bài 08 "magnified" → "made many times bigger": file chọn ảnh chỉ có hai `title` mang chữ "magnified": `learn.explore.explore_two_kinds` (hình ghép) và `q4.q4_plankton` (ảnh Commons PD "Back to the basics", `title` ở đây vốn là chữ alt chứ không phải tên Commons); đã đổi cả hai cho khớp bài. Sáu chỗ alt khác ghi "magnified" ở `.md` (`explore_drift`, `q1_plankton`, hình câu q2, q3, q5, `tray_green`) có `title` là tên gốc của ảnh nguồn nên giữ. **→ dev:** `title` hai mục này đổi sau lần fetch trước, nên `images fetch` (hoặc `build`) sẽ báo "ghi tên khác lúc fetch" tới khi fetch lại hai mục đó. Các alt khác G, H đổi không kéo theo `title` (đều ảnh nguồn hay không đổi nghĩa).

**Kiểm:** `import` 16 bài (cả Scientist #8, xem SK-147) rồi so khoá hình của từng bài với khoá trong file chọn ảnh: Discoverer #8 **0 khoá mồ côi, 0 khoá thiếu, 0 con trỏ chết, 0 file `own` mất**; script quét `same_as` + `lesson` toàn `content/images` (4411 con trỏ): 0 chết (kể cả ba bài *Ánh sáng* ở trên). `images check ../../content/images/discoverer/dai-duong` (cache `content/.images`): 8 file · lệch khung **0** · `image_small` **2** · `image_reused` **38** (`places_in_lesson` 10, `option_and_card` 16, `twice_in_run` 12); đối chiếu bản chép HEAD cùng lệnh: 2 / **40** (12, 16, 12), nên lô này **bớt 2** `places_in_lesson` (do gỡ hai khoá `same_as`), không thêm dòng mới. `image_small` 2 là `05:460` `q3.q3_jelly` và `05:498` `q4.q4_black` (227×267): có từ HEAD, ảnh nguồn nhỏ; "chữ đổi, ảnh giữ" nên tôi **không đổi** (nếu pm muốn thì tôi tìm ảnh lớn hơn cho hai chỗ này ở lượt sau, ghi vào Thảo luận). `image_reused` còn lại dồn ở bài 01, 02, 03, 04, 08 là tồn từ trước lô, không phải do lô này.

### content-editor vòng 2 (09/12, nháp AI)
(Chỉ vá lỗi máy và quyết định pm; chưa chạy `validate`, `ids`, `terms` (không có Bash). Không `id:` mới, không đổi `version` ngoài các khối ghi dưới.)

**`rubric_lead_sentence`:**
- `04-ran-san-ho.md` ô `explore_warm` (`explore` version 2 → **3**): "Coral reefs grow in warm, shallow, sunny seas." → "Some seas are warm, shallow and sunny." (VI "Có những vùng biển ấm, nông và nhiều nắng."). Ví dụ một đổi để nói thay phần san hô: "corals need clear water and sunshine" → "corals grow best in clear water and sunshine" (VI "san hô mọc tốt nhất ở nơi nước trong và nhiều nắng"). Ô vẫn không ghép ý chính; ba ý vẫn ghép [2,3,4] (ô này không chứa polyp, skeleton, reef, home).
- `08-sinh-vat-phu-du.md` ô `explore_chain` (`explore` version 2 → **3**): "A food chain starts with a plant." → "Food starts with a plant. Then something eats it." (VI "Thức ăn bắt đầu từ cây. Sau đó có con vật khác ăn cây."). Cố ý không dùng "animals", "sea", "tiny" để ô 1 không kéo điểm của ý 2, 3 (giữ [2,3,5]). Nhãn ô "Food chains" giữ (nhãn, không phải câu chính).

**Bài 01 ý 3 (ghép chắc hơn):** thêm từ chung "tall" (cao) ở ý chính ba và câu chính ô Núi ngầm, không đổi ô. Ý ba: "Tall mountains stand under the sea, too. Some rise up as islands." (VI "Dưới biển cũng có những ngọn núi cao. Có ngọn nhô lên thành hòn đảo."); ô `explore_seamount` (`explore` version 2 → **3**): "Tall mountains under the sea are called seamounts." (VI "Những ngọn núi cao nằm dưới biển gọi là núi ngầm."). Ý ≤ 10 từ mỗi câu (8 · 6). Ô Núi ngầm giờ có 3 từ chung (tall, mountain, sea) so với ô 5 là 1: hơn 2 điểm. Chữ "tall" không có trong câu chính ô Vực (ví dụ hai ô Vực có "tallest" nhưng ví dụ không tính vào ghép theo bảng của dev). [CẦN KIỂM] đã có dòng núi ngầm cao từ khoảng một nghìn mét, nên "cao" đúng. Dev chạy lại `--key-points` để xác nhận [2,3,4].

**Dòng tự chấm K14 bài 05–08** (đổi "chưa chạy máy" thành máy → thật + lý do nhận, theo Quyết định pm 09/12): 05 máy 4 → thật 1–2; 06 máy 4 → thật 1; 07 máy 5 → thật 3; 08 máy 4 → thật 3. Lý do: tên con vật có ảnh (`hatchetfish`, `cucumber`, `humpback whales`, `barnacle`, `hermit crab`, `krill`), nhãn ô đời thường (`light fades`, `air breathers`), `migration`/`drifters` cùng gốc `migrate`/`drift`. Không đổi chữ bé đọc.

**Ba `image.brief` bài Discoverer *Ánh sáng, bóng và cầu vồng* (chỉ dòng brief, không đổi `version`):**
- `01-can-anh-sang-de-nhin-thay.md:399` (bank `q2_salty`, chủ ảnh): "Dùng lại hình `crystal` ở bài `dai-duong/vi-sao-nuoc-bien-man`" → brief ảnh thật (muối ăn chụp rất gần, hạt khối vuông, nền trơn, không tay, thìa, chữ; ghi ảnh đã có ở `q2.q2_salty`, CC BY 2.0).
- `04-vat-nao-cho-anh-sang-di-qua.md:108` (option `w2_salt`) và `06-bong-doi-theo-gio.md:385` (bank `q2_taste`): → "Dùng lại hình `q2_salty` ở bài `anh-sang-bong-va-cau-vong/can-anh-sang-de-nhin-thay`".
- Còn chữ `crystal` ở dòng ghi chú "Ảnh mượn" (`04:630`, `06:609`, `01:636`) vì ngoài phạm vi dặn; → pm quyết có sửa ở lượt sau (không ảnh hưởng validate).

**Không sửa (nợ):** `topic_quiz_same_sequence`, `warmup_same_format`.

**→ designer:** câu chính ô `explore_warm` (04) không còn "coral" nhưng ảnh (rạn nông nắng) vẫn đúng; không cần đổi ảnh. **→ dev:** (1) chạy lại `validate` và `terms --key-points` cho `dai-duong` (04:164, 08:162 phải hết cảnh báo; ghép 01 ý 3); (2) chuỗi Spoken mới cho TTS: 04 ô warm (câu chính, ví dụ một), 08 ô chain (câu chính), 01 ý ba và ô Núi ngầm (EN + VI); (3) ghi nợ máy tách `migration`/`migrate`, `drifters`/`drift`.

### tester chấm rubric trước TTS (09/12)
(tester 09/12; chỉ đọc, không sửa `content/`, không TTS/build/simulator. Chạy một lần, từ `tools/content-cli`: `validate ../../content/discoverer/dai-duong --min-app-version 0.4.0 --key-points` → **exit 0 · 0 lỗi** · cảnh báo: `md_needs_check` 9, `topic_quiz_same_sequence` 4, `warmup_same_format` 2, `rubric_term_ceiling` 4 (bài 05, 06, 07, 08; pm đã nhận); `rubric_axis_question`, `rubric_lead_sentence`, `rubric_key_point_name`, `age_words_en`, `hint_too_long`, `hint_names_position`, `key_point_picture` = 0. Bảng ghép máy: 01 [2,3,4] · **02 [2,4,5]** · 03 [2,3,4] · 04 [2,3,4] · 05 [2,3,4] · 06 [2,3,4] · 07 [2,3,4] · **08 [2,3,5]**; 0 hoà điểm; sát nhất 01 ý 3 (ô Núi ngầm 3, ô kế 1: đã chắc hơn). `terms`: K14 máy 01 = 3 · 02 = 1 · 03 = 2 · 04 = 3 · 05 = 4 · 06 = 4 · 07 = 5 · 08 = 4 (05–08 đúng như pm đã nhận ở mức bài). Số dòng có thể lệch vì content-editor vòng 2 đang sửa song song.)

**Kết luận: PHẢI SỬA TRƯỚC TTS, 1 lỗi nặng (K10, bài 07, người sửa H) + 1 chỗ nên sửa cùng lượt (sai khoa học nhỏ, 03 → G).** Hai bài chấm đủ K1–K16 (03 G, 08 H): **không trượt tiêu chí nặng**, 03 có 3 nhẹ, 08 có 4 nhẹ. Soát K5, K8, K13 cả 8 bài: **K5, K8 đạt 8/8**; K13 nhẹ 6 chỗ; K10 trượt nặng 1 (07 w3) và 5 chỗ biên/nhẹ. Chữ cấm: **sạch** (0 vi phạm thật).

#### Lỗi nặng
| # | Chỗ | Mã | Người sửa |
| --- | --- | --- | --- |
| N1 | `07-bo-bien-va-vung-trieu.md:123-124` (w3) `recall_from.lesson: da-va-dat/da-bi-bao-mon-theo-thoi-gian`, prompt "Waves slowly wear away rocks on the shore." | **K10** (Khởi động hỏi điều bài được trỏ không còn dạy) | H (có thể cần G nếu chọn đường khôi phục ở bài 03) |

N1 chi tiết. Bước tái hiện: mở `content/discoverer/da-va-dat/06-da-bi-bao-mon-theo-thoi-gian.md`, grep `wave` ở chữ bé đọc: 0 chỗ (chỉ `washing the soil away`, `wears limestone away`). SK-139 đã bỏ ví dụ "waves wash the shore" (ghi ở dòng `>` `06:241`). Bài 03 của chủ đề này cũng vừa bỏ ví dụ "over many years, waves wear away rocky shores" (`03:167`, SK-148 K15). Kết quả: **không bài nào trong app dạy "sóng làm mòn đá bờ biển"** mà w3 bài 07 hỏi, ở mốc "rất xa" (hai mươi ba bài). Mong đợi: câu ôn phải hỏi đúng điều bài được trỏ dạy. Thực tế: câu đúng sự thật nhưng bé chưa được dạy. `_topic.md:451` ("*Đá và đất* bài 6 ví dụ 'waves wash the shore'") và `_topic.md:481` còn ghi ý cũ. Hướng sửa (chọn một; đổi câu thì tăng `version` w3): (a) đổi `recall_from` + câu sang ý bài đó còn dạy, ví dụ "Rain slowly wears limestone away." (ô Xói mòn `da-va-dat/06:214`; cầu sang ô Nơi ở khắc nghiệt hơi yếu nhưng đúng K10); hoặc (b) trỏ sang bài khác trong chủ đề dạy "waves crash on shore" (bài 03 ô Sóng do gió ví dụ 3 "waves roll in and break on the shore") và đổi câu thành "Waves roll in and break on the shore." (ôn bài 03, không còn mốc "rất xa" nhưng bài 07 đã có w1 hôm trước, w2 bài 02: đủ ba mốc nếu giữ w3 xa thì chọn (a)). Sửa `_topic.md:451`, `481` theo.

#### Nên sửa cùng lượt (đúng khoa học, nhẹ nhưng bé nghe được)
- `03-song-va-thuy-trieu.md:419-420` q3 `explanation_wrong.en` "Wind makes waves. Only low tide comes from the Moon." → bé suy triều lên **không** do Mặt Trăng, trái ô và ý chính 3 ("makes tides"). Q3 chỉ có một lựa chọn triều nên "only" sai nghĩa. Hướng: "Wind makes waves. The Moon's pull makes tides, like this low tide." (10 từ) · VI theo (G).
- `08-sinh-vat-phu-du.md:112-113` w2 `explanation_correct` "Islands are mountain tops, so the floor is not flat." → tuyệt đối hoá (mọi đảo là đỉnh núi); bài 01 chỉ nói "Some rise up as islands", đảo san hô, đảo lục địa không phải. K4 biên. Hướng: "Some islands are mountain tops, so it is not flat." (10 từ) (H; giữ `version`).

#### Bài 03 `song-va-thuy-trieu.md` (G): K1–K16
| Mã | Kết | Trích, file:dòng |
| --- | --- | --- |
| K1 | Đạt | Ô 1 nhắc lại (`03:139` "The sea is never still."); ô 2 mở bằng "Wind blowing over the sea makes waves." (`03:156`, `wave` đã học); ô 3 tả "rises up the beach, then falls" (`03:173`); ô 4 `tides` đã dạy ở ô 3 |
| K2 | Đạt | Mỗi ô một ý; ví dụ đúng ý ô |
| K3 | Đạt | "We call this the tide" sau lời tả (`03:30`); ví dụ ô 3 tả trước tên sau ("the water comes far up: high tide", `03:179`) |
| K4 | Đạt | Lối thoát K4 cho lực kéo Mặt Trăng **nhận**: câu chính "The Moon pulls on the sea and makes tides." (`03:194`), tả bằng kết quả bé thấy ("tides come even on calm days", `03:203`), dòng `>` ghi lý do (`03:205`). grep `magnet|nam châm` cả bài: 0 chỗ ở chữ bé đọc. Cặp ảnh triều lên/xuống cho ý "lên xuống mỗi ngày" |
| K5 | Đạt | Trục `03:117`; hỏi dẫn EN `03:148` VI `03:149` (đều là câu hỏi); ô cuối trước "Cùng người lớn" = Mặt Trăng kéo (`03:194`) trả lời |
| K6 | Đạt | Câu chính ≤ 10 từ; ví dụ dài nhất 8 từ |
| K7 | Đạt | VI đọc xuôi; "Nhờ vậy mới có thuỷ triều" (`03:33`) |
| K8 | Đạt | Ý 1, 3 không thuật ngữ mới; ý 2 "We call this the tide" đúng dạng nhận (tả trước, tên sau) |
| K9 | Đạt | Mỗi ý ≤ 2 câu ≤ 10 từ; ghép máy [2,3,4] |
| K10 | Đạt (2 biên, nhẹ) | q1 ↔ ô 2; q2 ↔ ô 3; q3 ↔ ô 3 ví dụ 2 + ô 4; q4 ↔ ô 2 ví dụ 1, 2; q5 ↔ ô 3; q6 ↔ ô 4 ví dụ 3. Biên 1: lựa chọn đúng q5 "wet sea floor" (`03:532`) ô Học nói "wide sand and rocks appear" (`03:181`), không nói "wet sea floor". Biên 2: Chơi `arrange` (`03:244`) phân biệt "Water coming in" với "Water going out" bằng cát ướt/khô, ô Học không dạy dấu hiệu này (có ở `messages.start` và `feedback` thẻ, nên bé được dẫn tại chỗ; Chơi không đổi ở SK-148) |
| K11 | Đạt | q3 một đáp án đúng giữ "Pick all the right answers" theo TEMPLATE; không phủ định; lựa chọn sai hợp lý |
| K12 | Đạt | q1 hint "What pushes on the water?", q2 "sand that is covered, then uncovered", q4 "how tall each wave is", q6 "calm days with no wind" |
| K13 | Đạt (1 biên) | q1, q3, q4, q5 có "so"/"because"; q6 `explanation_correct` = `correction` có "even on calm days" (chấp nhận như G ghi). Biên: q2 `explanation_correct` "Wind makes waves, but the Moon's pull makes tides." (`03:372`) chỉ phân biệt, không lý do; q2 là câu Từ mới nên chấp nhận |
| K14 | Đạt | Máy 2 (high tide, low tide); `tide` core, `wave`, `wind` extra |
| K15 | Đạt | Ô 3 có 4 ví dụ, trừ ví dụ Việt Nam còn 3 (`03:179-186`); ô "Cùng người lớn" **4 ví dụ an toàn: nhận** (cả bốn là lời dặn ngắn, không thêm sự kiện khoa học, `03:216-223`, G3; như SK-144 bài 03) |
| K16 | Đạt | Không con số ở ô Học |

Nhẹ bài 03 (3): (1) `03:183` ví dụ 3 ô 3 "in Canada, some bays rise very, very high": chủ ngữ là vịnh (bé hiểu đất dâng), nên là nước; hướng "in some Canadian bays, the water rises very high" (9 từ) · VI `03:184` đã nói "vịnh nước dâng" đúng, chỉ EN lệch (K7). (2) hai biên K10 ở bảng. (3) q2 biên K13 ở bảng. Cộng thêm chỗ "nên sửa" `03:419`.
Ôn Khởi động bài 03: w1 → bài 02 ô Từ đất đá ✓; w2 → *Hệ Mặt Trời* 04 `04:30` ý 2 "The Moon goes around Earth in about a month." ✓ và `04:210` "like a runner going round a field" khớp giải thích w2 ✓; w3 → *Mùa mưa bão* `03-mua-mua-bao.md` ô Typhoon "strong wind, heavy rain and big waves" ✓.

#### Bài 08 `sinh-vat-phu-du.md` (H): K1–K16
| Mã | Kết | Trích, file:dòng |
| --- | --- | --- |
| K1 | Đạt | Ô 1 nhắc lại "A food chain starts with a plant." (`08:162`, Explorer #3; `rubric_lead_sentence` 0 sau vòng 2); ô 3 "Some are like tiny plants…" (`08:196`); ô 5 "Many sea animals eat plankton…" (`08:232`, `plankton` đã đặt tên ở ô 2). Góp ý: ô 2 câu chính "Tiny living things drift with the sea." (`08:179`) mở bằng `drift` chưa tả; ví dụ 3 (`08:188`) và hình giải, máy tính `drift` core nên bé được dạy; không trượt |
| K2 | Đạt | Mỗi ô một ý; ô Sóng phát sáng (ô 4) là ý riêng nối bài 05 |
| K3 | Đạt | "We call them plankton" sau lời tả (`08:179`, `08:28`); "krill" ở ví dụ `08:205` kèm "tiny" |
| K4 | Đạt (1 biên) | "like a leaf in a stream" (`08:188`), hình phóng to (`08:186`), "like tiny plants" (`08:196`), "like rice grains" (`08:626`); `[CẦN KIỂM]` đủ. Biên: q3 `explanation_correct`/feedback "Seagrass is like a plant" (`08:466`, `08:483`): cỏ biển **là** cây thật, nói "giống cây" làm bé hiểu cỏ biển không phải cây; hướng "Seagrass is a plant. It uses sunlight for food." |
| K5 | Đạt | Trục `08:144` (EN, VI đều hỏi); câu hỏi dẫn `08:171-172` "so where does food in the sea begin?"; ô cuối Thức ăn của nhiều loài (ô 5) trả lời; đổi thứ tự ô đúng như pm nhận (ô Sóng phát sáng lên ô 4) |
| K6 | Đạt (1 nhẹ) | Câu chính ≤ 10. Ví dụ `08:188` 10 từ và `08:237` 9 từ vượt "nên ≤ 8" (H đã ghi, không vượt trần máy) |
| K7 | Đạt (góp ý) | VI xuôi. Góp ý `08:631` "To xác không có nghĩa là ăn mồi to." ("to xác" suồng sã), hướng "To con không có nghĩa là ăn mồi to." |
| K8 | Đạt | Ý 1 tả rồi "We call them plankton" (`08:28`); ý 2, 3 không thuật ngữ |
| K9 | Đạt | Ý ≤ 2 câu ≤ 10 từ; ghép máy [2,3,5] khớp pm đã nhận |
| K10 | Đạt (1 biên) | Khởi động: w1 ↔ bài 07 ô Vũng triều ví dụ 3 ✓; w2 ↔ bài 01 ô Vực + Núi ngầm ✓; w3 ↔ bài 04 ô Tiny animals ví dụ 3 + ô Skeleton ví dụ 2 ✓. Quiz: q1 ↔ ô 2; q2 ↔ `08:188`; q3 ↔ ô 5 ví dụ 2 (`08:239` cá voi lưng gù, cá nhỏ, con hà) ✓; q4 ↔ ô 3 ví dụ 2, 3 + ô 5 ví dụ 1, 3 ✓; q5 ↔ ô 3 ví dụ 1 ✓; q6 ↔ ô 5 ví dụ 1 ✓. Biên: Chơi capstone `row` dùng "Sea cucumber", "Sinking bits" (bài 05), chỉ ô Học 08 `08:170` nói "food that sinks down"; chấp nhận vì bài `review` ôn bài 05 (pm nhận ở SK-117) |
| K11 | Đạt | q3 ba đáp án đúng khớp "Pick all"; hai lựa chọn không gần trùng; w1, q2 là hai câu "định nghĩa → tên" vừa trần |
| K12 | Đạt | q2 hint "a leaf on a moving stream", q4 "who eats whom", q5 trỏ bài 05, q6 "big bowl full of tiny rice grains" |
| K13 | Đạt | w1–w3, q1, q2, q4, q5, q6 có "so"/"like"/lý do; q3 `08:466` "Seagrass is like a plant instead." là đối chiếu (xem K4 biên) |
| K14 | Đạt (pm đã nhận) | Máy 4: plankton, food chain, drifters, krill; thật 3 (+ krill tên con vật có ảnh); `magnify` đã bỏ, grep `magnif` ở chữ bé đọc: chỉ còn `alt.vi` "phóng to" (lời thường) |
| K15 | Đạt (1 nhẹ) | Ba ví dụ mỗi ô. Nhẹ: ô 5 ví dụ 3 "big tuna eat the small fish" (`08:241`) là sự kiện mới (cá ngừ) cho q4, bé chưa hỏi nơi khác; chấp nhận vì q4 hỏi; ô 4 ví dụ 1 gọi ba địa danh một câu (G5) |
| K16 | Đạt | Không con số ("huge amounts") |

Nhẹ bài 08 (4): K6 ví dụ `08:188`, `08:237` (9–10 từ); K7 `08:631`; K4 biên q3 cỏ biển; K13/K4 w2 `08:112` "Islands are mountain tops" (đã ở mục nên sửa). Ngoài ra hint w2 `08:110` "Remember the island that is a mountain top." gần như nói đáp án Đúng (câu hỏi "ocean floor has … tall mountains"); K12/SK-047 nhẹ, hướng "Think of an island far out at sea." (như bài 01 w3 `01:132`).

#### Soát K5, K8, K10, K13 cả 8 bài
| Bài | K5 | K8 | K10 | K13 | Lỗi nhẹ |
| --- | --- | --- | --- | --- | --- |
| 01 (G) | Đạt: trục `01:144`, hỏi `01:175-176` (EN, VI), ô cuối Đảo núi lửa trả lời | Đạt: ý 1 "We call this part the shelf" (`01:27`), ý 2, 3 không thuật ngữ | Đạt: q1 ↔ ô Shelf ví dụ 3; q4 ↔ ô Trench ví dụ 1 "wide and flat"; q5 ↔ ví dụ 2; biên q3 lựa chọn đúng "mountain on land" (`01:523`) ô Học không nói (quen, chấp nhận) | Nhẹ: q6 `explanation_correct` (`01:614`) = `correction`, không lý do | 1 (+1 biên) |
| 02 (G) | Đạt: trục `02:118`, hỏi `02:149-150`, ô cuối Salt stays trả lời (đảo thứ tự ô đúng) | Đạt | Đạt: q3 ↔ ô From rocks; q5 ↔ ô Dried up ví dụ 3; q2 ↔ ô Dissolved | Nhẹ: w2 `explanation_correct` "Ocean water is salty. Today, we find out why." (`02:84`) không lý do | 1 |
| 03 (G) | Đạt | Đạt | Đạt (2 biên) | Đạt (1 biên) | 3 (+1 nên sửa) |
| 04 (G) | Đạt: trục `04:143`, hỏi `04:171-174`, ô cuối Busy home trả lời | Đạt: ý 1 "We call each one a polyp" (`04:27`) | Đạt: biên q3 lựa chọn đúng "branching coral", "hard coral" (`04:467`, `04:485`) là nhãn Chơi, ô Học chỉ nói "corals build a stony skeleton" | Nhẹ: w3 `explanation_correct` "Coral reefs are warm and full of fish." (`04:133`) đảo lại câu hỏi, không lý do | 1 (+1 biên) |
| 05 (H) | Đạt: trục `05:142`, hỏi `05:237-238` (ví dụ 1), ô cuối No plants trả lời | Đạt: ý 2 "presses hard" không "pressure" | Đạt | Nhẹ: q2 `explanation_correct` "Every ocean has a deep sea." (`05:385`) chép ví dụ 3 ô Far below (`05:169`), không lý do | 1 |
| 06 (H) | Đạt: trục `06:141`, hỏi dẫn "how far can they swim?" (`06:168-169`), ô cuối Baby turtles ("Years later, mother turtles come back to nest.") trả lời | Đạt: ý 1 "They migrate." sau lời tả | Đạt | Nhẹ: q2 `explanation_correct` "She digs a nest in the sand for her eggs." (`06:392`) chép ví dụ ô Sea turtles (`06:217`); q6 `explanation_correct` (`06:590`) = `correction`, gần nguyên câu chính ô Sea turtles (`06:212`). Góp ý K4/nhân hoá nhẹ q5 `06:532` "Like going home, she nests near where she hatched." ([CẦN KIỂM] H4) | 2 |
| 07 (H) | Đạt: trục `07:142`, hỏi `07:167-168`, `07:203-204`, ô cuối Tide pools (ô 5, trước "Cùng người lớn") trả lời | Đạt: ý 3 hai câu tả rồi ba con vật | **Trượt nặng N1** `07:124`. Nhẹ: Chơi (`07:283`) có thẻ Mussels, Barnacles, Shore crab, Hermit crab, chữ ô Học chỉ nêu snail, starfish, crab, hermit crab (vẹm, hà chỉ ở ảnh/từ vựng) (Chơi không đổi ở SK-148, nợ SK-117); q1 `07:397` "like suckers" ô Học không nói (so sánh cũ) | Đạt: q1–q6, w1, w2 có "so"/"to stay wet"; w3 `07:132` mô tả hiệu quả, không lý do (cùng N1) | 2 + N1 |
| 08 (H) | Đạt | Đạt | Đạt (1 biên) | Đạt | 4 (xem bảng 08) |

Tổng nhẹ theo bài (gồm biên): 01 = 2 · 02 = 1 (+ góp ý Biển Chết, dưới) · 03 = 3 (+1 nên sửa) · 04 = 2 · 05 = 1 · 06 = 3 · 07 = 2 (+ N1) · 08 = 4 (+1 nên sửa). Không bài nào trượt K5 hay K8.

Góp ý (không chặn): bài 02 ô 1 câu chính "The sea is salty, but a lake is fresh." (`02:140`) và ví dụ 3 ô cuối "the Dead Sea is so salty, salt piles up" (`02:221`): Biển Chết là hồ nước mặn; bé nghe "hồ thì ngọt" rồi "Biển Chết mặn" sẽ hỏi. Đã có `[CẦN KIỂM]` (`02:225`); chữ này có từ HEAD nên không tính lỗi lô. Bài 02 so sánh "giọt nước đầy dần cái xô" (`02:219`): bé có thể suy biển sẽ mặn mãi; chữ không nói "đầy" nên chấp nhận, như `[CẦN KIỂM]` ghi.

#### Soát `recall_from` Khởi động sang bài đã viết lại (mục 4)
- 01 w1 → *Đá và đất* 13 (SK-140): `13-vo-trai-dat.md` ô Thick and thin + q2 "Ocean crust is thin, while land crust is thick." ✓ (hỏi đúng).
- 01 w2, 02 w2 → *Bề mặt Trái Đất* `cac-chau-luc-va-dai-duong` ý 2 "Earth has very big areas of salty water, called oceans." ✓.
- 03 w2, 05 w2 → *Hệ Mặt Trời* 04 (SK-144): "goes around Earth in about a month" ✓ (`04:30`); "The Moon is not a lamp. Sunlight makes it shine." ✓ (`04:28`).
- 04 w2 → *Hệ Mặt Trời* 03: "The Sun gives us light and warmth." ✓ (`03:168`).
- 06 w2 → *Hô hấp* `moi-loai-tho-mot-kieu` ô: "people, whales and sea turtles use lungs" ✓ (biên, đủ).
- 03 w3 → *Mùa mưa bão* (thư mục `thoi-tiet-va-thien-tai`): "big waves" ✓. 05 w3 → *Não bộ và giác quan* "Owls see well when it is nearly dark" ✓.
- **07 w3 → *Đá và đất* 06: ✗ (N1).**
- Trong chủ đề: 02 w1 → bài 01 ý 3 "Some rise up as islands" ✓; 04 w1 → bài 03 ✓; 05 w1 → bài 04 ô Warm seas ✓; 06 w1 → bài 05 ô No plants ✓; 06 w3 → bài 01 ô Trench ví dụ 2 ✓; 07 w1 → bài 06 ✓; 07 w2 → bài 02 ô Dried up ✓; 08 w1 → bài 07 ô Tide pools ví dụ 3 ✓; 08 w2 → bài 01 ✓; 08 w3 → bài 04 ✓.

#### Chữ cấm (mục 3)
Đã lọc chữ bé đọc, nghe (EN, VI, nhãn, ví dụ, Quiz, Chơi, Khởi động, từ vựng, `alt`; bỏ dòng `>`, `image.brief`, `note`, mục `## Ghi chú…`; `_topic.md` tới trước `## Ghi chú`) cả 8 bài + `_topic.md`, grep toàn bộ danh sách `_topic.md` mục "Ranh giới" (gravity, trọng lực, lực hấp dẫn, tectonic, mảng kiến tạo, pressure, áp suất, photosynthesis, quang hợp, bioluminescence, phát quang, adaptation, evaporate, bay hơi, ruộng muối, salt farm, echolocation, sonar, whale song, tiếng hát, food web, lưới thức ăn, diver, thợ lặn, submarine, tàu ngầm, submersible, tàu lặn, NOAA, NASA, USGS, aquarium, thuỷ cung, tide table, lịch thuỷ triều, fishing, đánh bắt, lưới cá, plastic, nhựa, rác, trash, pollution, ô nhiễm, oil, dầu loang, endangered, nguy cấp, bleaching, tẩy trắng, climate change, biến đổi khí hậu, sea level rise, nước biển dâng, Biển Đông, East Sea, South China Sea, Hoàng Sa, Trường Sa, Paracel, Spratly, map, bản đồ, twice a day, hai lần, two high tides, mermaid, nàng tiên cá, sea monster, thuỷ quái, Long Vương, Kraken). **Kết quả: 0 vi phạm thật.** Chỉ 9 dòng khớp chuỗi "nước biển dâng" (`03:31`, `03:174`, `03:293`, `03:368`, `03:528`, `03:568`, `03:615`, `04:57`), đọc từng chỗ: đều nghĩa "nước lên bãi" của thuỷ triều (nước dâng lên rồi rút xuống), **không** phải "sea level rise"; chấp nhận. Góp ý: bộ lọc chữ cấm máy sau này sẽ báo trùng chuỗi, đừng đổi chữ; nếu muốn tránh nhầm ASR/audit thì dùng "nước lên" thay "nước biển dâng" (không bắt buộc, đổi chữ làm mất clip đã có).
Đọc thêm: `magnet|nam châm` 0; `fire|lửa|cháy` chỉ ở `núi lửa` (01, đúng) và bank `burn` ở `02:395-402` ("Salt does not burn, and water puts out fire", thẻ sai hợp lệ); `boat|thuyền|ship|tàu|diver|lặn` chỉ ở `01:126` "like a boat" (so sánh nổi, không phải chữ cấm) và `alt` "A river with a small boat" (`02:103, 275, 335, 493, 518`, `04:584`; ảnh có thuyền nhỏ, không chữ cấm, góp ý: bài 02 dùng ảnh này 5 chỗ); `microscope|magnif|kính hiển vi` 0 ở chữ bé đọc; `plastic|nhựa|rác|oil|pollution` 0.
**So sánh mới (K4):** thuỷ triều: không nam châm, không "trọng lực" ✓. "Nước đè nặng": nói "all the water above presses down" + "in a deep pool, water presses your ears" (`05:201-203`), không "pressure/áp suất", không thợ lặn, tàu lặn ✓. Muối ở lại: dùng cảnh bé thấy ("a puddle of sea water dries on a rock", `02:179`), không "bay hơi" ✓. San hô không so với cây: `04:191` "corals look like plants, but they are animals" là bác ý sai, không là so sánh ✓. Không điểm nào mới bé suy ra điều sai, trừ hai chỗ ở mục "Nên sửa" (03:419, 08:112) và biên q3 bài 08 cỏ biển.

#### Việc phải sửa trước TTS (tóm)
| Ưu tiên | Chỗ | Người sửa |
| --- | --- | --- |
| Nặng | N1 `07:123-124` w3 + `_topic.md:451`, `481` | H |
| Nên sửa cùng lượt | `03:419-420` "Only low tide comes from the Moon."; `08:112-113` "Islands are mountain tops" | G; H |
| Nhẹ (lên kịp clip thì sửa, không chặn) | `03:183` (EN bays), `02:84`, `04:133`, `05:385`, `06:392`, `06:590`, `01:614` (K13); `08:110` (hint w2 lộ), `08:466`/`08:483` (cỏ biển), `08:631` (VI "to xác"), `08:188`, `08:237` (ví dụ 9–10 từ) | G: 01–04; H: 05–08 |
Sau khi sửa, tester chỉ chấm lại N1 và hai chỗ "nên sửa" (vòng 2), không chấm lại bài khác; sửa chữ cùng nghĩa giữ `version`, đổi câu w3 bài 07 thì tăng `version`.

### content-editor vòng 3 (09/12, nháp AI)
(Chỉ sửa chữ theo Quyết định pm 09/12; chưa chạy `validate`, `terms`, `--key-points` (không có Bash). Đếm từ EN tay.)

**Nặng**
- N1 `07` w3: đổi `recall_from` sang `dai-duong/song-va-thuy-trieu`, câu `true_false` Đúng "Wind blowing over the sea makes waves." (VI "Gió thổi trên mặt biển tạo ra sóng."), giữ dạng câu (không thêm `warmup_same_format`). Hint "Think of a windy day at the sea.", giải thích "Wind blows over the water, so it makes waves.", `feedback_false` "Wind makes waves. A stronger wind makes bigger waves." **`version` w3 1 → 2.** Hình giữ `explore_rocky` (không đụng `content/images`; hình sóng, đá ở bờ vẫn hợp). `_topic.md`: bảng Khởi động (dòng w3 bài 7), dòng "Bài được ôn dạy đúng ý câu ôn", bảng Đáp án Đúng/Sai, dòng mốc bài 5–8. **Hệ quả:** bài 7 hết mốc "rất xa" (còn hôm trước, một tuần, bốn bài trước); đã ghi ở `_topic.md`, nếu `rules.json` bắt đủ ba mốc thì pm xét.

**Nên sửa**
- `03` q3 `explanation_wrong`: "Wind makes waves. The Moon's pull makes tides, like this low tide." (VI theo), hết ý "chỉ triều xuống do Mặt Trăng".
- `08` w2: `explanation_correct` "Some islands are mountain tops, so it is not flat." (10 từ, VI "Có đảo là đỉnh núi…"); hint "Think of an island far out at sea." (hết lộ đáp án).

**Nhẹ (đã sửa hết)**
- K13: `01` q6 `explanation_correct` "Because of trenches and mountains, the floor is not flat." (10 từ); `04` w3 "Reefs are warm, so many fish live there."; `02` w2 "Oceans cover most of Earth, so most water is salty. Today, we find out why."; `03` q2 "The Moon pulls the sea, so it rises and falls."; `05` q2 "Little sunlight comes down, so it is cold and dark."; `06` q2 "She lays eggs on land, so she digs a nest.", q6 "Sea turtles live at sea. So mothers come ashore only to lay eggs." Hai câu q6 (bài 01, bài 06) là `explanation_correct` = `correction` của key, nên **sửa cả `correction` ở `_topic.md`** (`ocean_floor_is_flat`, `sea_turtles_live_on_beach`) để hai chữ vẫn bằng nhau.
- `03` ví dụ 3 ô Thuỷ triều: "in some Canadian bays, the water rises very high" (9 từ; chủ ngữ là nước).
- `06` q5: bỏ "Like going home"; "She returns near where she hatched, so she nests there." và bỏ dòng [CẦN KIỂM] của so sánh đó.
- `08`: cỏ biển là cây thật ("Seagrass is a plant instead." ở q3 `explanation_correct`, "Seagrass is a plant. It uses sunlight for food." ở `feedback` lựa chọn); VI "To xác" → "To con" (feedback_true q6).
- `02` câu chính ô Ngọt hay mặn: "The sea is salty, but most lakes are fresh." (9 từ, VI "phần lớn các hồ thì ngọt"), khớp ví dụ Biển Chết.
- Biên K10, chọn hướng thêm vào ví dụ ô Học (mỗi ô vẫn ≤ 3 ví dụ, ≤ 10 từ, không đổi nhãn thẻ): `01` ô Núi ngầm ví dụ một "it rises from the floor, like a mountain on land" (10 từ; q3 lựa chọn "mountain on land"); `03` ô Thuỷ triều ví dụ hai "wet sand, rocks and sea floor appear: low tide" (8 từ; q5 "wet sea floor", thẻ cát ướt); `04` ô Bộ khung cứng ví dụ một "branching and hard corals have skeletons like stone" (8 từ; q3); `07` ô Giữ mình ví dụ một "a snail or mussel shuts its shell to stay wet" (10 từ) và ví dụ hai "starfish cling with tiny feet; barnacles stay glued" (8 từ) cho thẻ Mussels, Barnacles; `07` q1 bỏ "like suckers" ("Its tiny feet grip the rock tightly.").
- Ba dòng "Ảnh mượn" `anh-sang-bong-va-cau-vong` `01` ~636, `04` ~630, `06` ~609: trỏ `q2_salty` (chỉ ghi chú).

**`version` đổi:** `07` w3 1 → 2; `explore` đổi ví dụ nên tăng: `01` 3 → 4, `03` 2 → 3, `04` 3 → 4, `07` 2 → 3. Các chữ khác giữ `version` (chỉ đổi chữ cùng nghĩa). Nếu pm cho là đổi ví dụ ô Học không cần tăng `version` thì hạ lại, không ảnh hưởng nội dung.

**Nhãn thẻ Chơi đổi `→ ios-dev`:** không có (không đổi nhãn thẻ, chỉ đổi ví dụ ô Học). Cần clip mới: mọi chuỗi đổi ở trên (EN + VI) trước TTS; `_topic.md` `correction` đổi không có clip riêng.

**Ghép ý chính (`QuizWaveOneTests` ~701–708):** không đổi câu chính hay nhãn ô nào (ví dụ không tính), vẫn 02 [2,4,5], 08 [2,3,5], còn lại [2,3,4]; dev chạy lại `--key-points` ở pha A2 để xác nhận.

**`[CẦN KIỂM]` mới:** `01` một dòng ở ô Núi ngầm ("núi ngầm giống núi trên đất liền, chỉ khác nằm dưới nước"). Bỏ: `07` w3 (sóng bào mòn bờ đá, không còn câu), `06` q5 (so sánh "về nhà"). pm cộng/bỏ ở `cho-duy.md` mục 9.

**Cho dev pha A2:** (1) `terms`: thêm chữ "mussel", "barnacles" (`07` ví dụ ô Giữ mình, là tên con vật có ảnh, đã có ở thẻ Chơi), "branching" (`04`), "Canadian" (`03`) chưa là thuật ngữ; K14 tay không đổi, máy có thể đếm thêm thì pm nhận mức bài; (2) `docs/audit/quiz-dai-duong.json` còn chữ cũ (dòng `explanation_en` của hai câu q6) nếu cần sinh lại.

**Chưa sửa:** (a) `warmup_same_format`, `topic_quiz_same_sequence` (nợ cũ); (b) thẻ Chơi bài 3 "Water coming in" phân biệt bằng cát khô (ô Học chỉ nói cát ướt lúc triều xuống): chấp nhận, bé được dẫn bằng `start` và `feedback`; (c) K6 `08:188`, `08:237` (ví dụ 9–10 từ, "nên ≤ 8", không vượt trần máy); (d) Chơi capstone bài 8 dùng thẻ bài 5 (pm đã nhận ở SK-117); (e) các câu khác dùng "lake is fresh" (`02` q1 `feedback` hồ, từ vựng "Rivers, lakes and rain are fresh water") giữ vì là câu nói chung, không mâu thuẫn "most lakes".

### content-editor vòng 4 (09/12, version)
(Theo Quyết định pm 09/12 "sau vòng 3": `version` mỗi khối chỉ tăng một lần so HEAD trong một lô. Chỉ sửa số `version`, không đổi chữ, `id:` hay gì khác. HEAD lấy từ ghi chép "1 → 2" của G/H/vòng 2/vòng 3 ở trên; đủ để biết cho mọi khối.)

| Bài | Khối | HEAD | Trước vòng 4 | Sau vòng 4 |
| --- | --- | --- | --- | --- |
| 01 | `explore` | 1 | 4 | **2** |
| 02 | `explore` | 1 | 2 | 2 (giữ) |
| 02 | w1 | 1 | 2 | 2 (giữ) |
| 03 | `explore` | 1 | 3 | **2** |
| 03 | `new_words` | 1 | 2 | 2 (giữ) |
| 04 | `explore` | 1 | 4 | **2** |
| 05 | `explore` | 1 | 2 | 2 (giữ) |
| 06 | `explore` | 1 | 2 | 2 (giữ) |
| 07 | `explore` | 1 | 3 | **2** |
| 07 | w3 | 1 | 2 | 2 (giữ) |
| 08 | `explore` | 1 | 3 | **2** |

Các khối còn lại ở 8 bài vẫn `version: 1` (HEAD), không đổi. Năm khối đã hạ: bài 01, 03, 04, 07, 08 `explore`. Dev: gói nội dung cần build lại sau khi tester xác nhận; không có thay đổi chữ nên không cần clip TTS mới.

### dev pha A2 (09/12; swap đầu lượt 12,38 GB used, free 1,62 GB; cuối lượt 12,36 GB used, free 1,64 GB; chưa TTS, chưa build, chưa images fetch)
(dev 09/12; sau content-editor vòng 2, 3, 4 và designer vòng 2, 3; `content-cli` ở `e3537cd` (SK-149). `pgrep xcodebuild` rỗng. Cây làm việc chỉ chạm `ids`. Kết quả máy: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/post2/`.)

**LỖI CHẶN: 0.** `validate` toàn kho `--min-app-version 0.4.0`: **0 lỗi · 773 cảnh báo** (SK-147 đã vá `08:646`). Chủ đề (`--min-app-version 0.4.0 --key-points`): **0 lỗi · 19 cảnh báo** = `md_needs_check` 9 + `rubric_term_ceiling` 4 + `topic_quiz_same_sequence` 4 + `warmup_same_format` 2 (pha A: 21).

**`ids`:** 0 id mới, không id trống. `git diff -U0 content | grep '^[-+]id:'`: 4 dòng `-id:` của chủ đề (`plain` 156073bd, `crystal` a0099b63, `algae` 1df7e3d9, `magnify` f6ea210d), 0 dòng `+id:` ở chủ đề này (dòng `+id:` duy nhất của toàn cây là `relative` 2dc663ea của SK-147). Khớp danh sách.

**Cảnh báo theo mã, HEAD → pha A → nay (chủ đề):**
| mã | HEAD | pha A | nay |
| --- | --- | --- | --- |
| `rubric_lead_sentence` | 2 | 2 | **0** (`04:164`, `08:162` hết) |
| `rubric_term_ceiling` | 5 | 4 | **4** (05, 06, 07, 08) |
| `rubric_axis_question`, `rubric_sentence_length`, `rubric_number_density`, `rubric_key_point_name` | 8 · 0 · 0 · 0 | 0 | 0 |
| `age_words_en`, `hint_too_long`, `hint_names_position`, `alt_words_en`, `read_*`, `play_message_long`, `key_point_picture`, `md_ref_unknown` | 0 | 0 | **0** |
| `topic_quiz_same_sequence` | 4 | 4 | 4 (`_topic.md:123, 141, 150, 159`, nợ cũ) |
| `warmup_same_format` | 2 | 2 | 2 (`02:40`, `03:40`, nợ cũ, ba câu cùng `true_false`) |
| `md_needs_check` | 9 | 9 | 9 (`_topic.md` 10 dòng, 01: 11, 02: 8, 03: 5, 04: 10, 05: 12, 06: 12, 07: 12, 08: 12) |
Không có mã `warmup_spacing` trong `content-cli` (0 lần trong toàn kho, không có luật nào tên này); kiểm tay bài 07: Khởi động trỏ bài 06 (hôm trước), bài 03 (w3, 4 bài trước) và bài 02 (5 bài trước) → hết mốc "rất xa" nhưng cũng không cảnh báo nào cho nó; pm quyết nhận.

**Dòng còn lại, người sửa:**
- **H** `rubric_term_ceiling` **05:433** (light fades 175, cucumber 242, seaweed 289, hatchetfish 433) · **06:174** (migrate 19, humpback whales 28, air breathers 157, migration 174) · **07:219** (tide pools 14, cling 30, tide zone 174, barnacle 219, hermit crab 238; **5**) · **08:206** (plankton 15, food chain 160, drifters 177, krill 206). Số y như pha A: pm đã nhận ở mức bài (tên con vật, nhãn ô); không việc gì nếu giữ. Số thật theo pm: 05 = 1–2, 06 = 1–3, 07 = 3, 08 = 3.
- **G** `warmup_same_format` **02:40**, **03:40**; `topic_quiz_same_sequence` **`_topic.md:123`** (01 ↔ 02), **141** (03 ↔ 04); **H** **`_topic.md:150`** (04 ↔ 05), **159** (05 ↔ 06): nợ cũ, pm đã quyết không sửa ở lô này.
- `md_needs_check`: giữ, chuyển `cho-duy.md` mục 9.

**Ghép ý chính so `QuizWaveOneTests.swift` 701–708 (cả 8 dòng `[2,3,4]`): 2 dòng lệch (→ ios-dev)** – **`dai-duong/vi-sao-nuoc-bien-man` [2,3,4] → [2,4,5]**, **`dai-duong/sinh-vat-phu-du` [2,3,4] → [2,3,5]**. Sáu dòng khác khớp: 01 [2,3,4] · 03 [2,3,4] · 04 [2,3,4] · 05 [2,3,4] · 06 [2,3,4] · 07 [2,3,4]. 0 hoà điểm. Hết sát ngưỡng: **01 ý 3 nay ô 4 "Seamount" 3 so 1** (hơn 2 điểm; pha A hơn 1) nhờ vòng 2. Điểm nhỏ nhất hơn ô kế: 2 (01 ý 3; 02 ý 3 ô 5 5 so 3 cũng 2; 03 ý 2 5 so 2; 07 ý 3 5 so 1). Các ý còn lại hơn ≥ 3.

**K14 máy (`terms`, trần 3), từng bài:** 01 **3** (shelf, trench, seamount) · 02 **1** (dissolved) · 03 **2** (high tide, low tide) · 04 **3** (coral, reef, polyp) · 05 **4** (light fades nhãn ô, cucumber nhãn thẻ, seaweed, hatchetfish) · 06 **4** (migrate, humpback whales, air breathers, migration) · 07 **5** (tide pools, cling, tide zone, barnacle, hermit crab) · 08 **4** (plankton, food chain, drifters, krill). **Vượt trần: 4 (05, 06, 07, 08), như pha A**, không bài nào đổi số. Chưa sửa tiếp, ghi nợ dev: `migration` cạnh `migrate` (06) và `drifters` cạnh `drift` (08) cùng gốc nhưng máy tách theo hậu tố. Từ vòng 3 (`mussel`, `barnacles`, `branching`, `Canadian`) không thành thuật ngữ máy.
**`terms` ba nhóm so `pre/`:** Explorer 64 bài, vượt trần 20 → 20, 0 bài đổi. Discoverer 97 bài: vượt **18 → 16**; ngoài lô chỉ **2 bài đổi**, cả hai trong trần: `he-mat-troi/07-sao-choi-thien-thach-va-sao-bang` 4 → 3 (−`shooting star`, SK-149) và `song-ho-va-vong-tuan-hoan-nuoc/07-sinh-vat-o-song-va-ho` 2 → 3 (+`current`, vì bài 08 bỏ "currents"; pm đã nhận). Scientist: 12 → 11, 0 bài ngoài lô đổi (xem SK-147).

**Ký tự đoạn đọc (Discoverer, tuỳ chọn):** không đoạn > 245 (EN, VI); Scientist có số riêng ở SK-147.

**`images check` Discoverer #8 (trên `content/images/discoverer/dai-duong`):** 8 file chọn ảnh · lệch khung **0** · `image_small` **2** (`05:461` `q3.q3_jelly` 227×267, `05:499` `q4.q4_black` 227×267; có từ HEAD) · `image_reused` **38** (`places_in_lesson` 10, `option_and_card` 16, `twice_in_run` 12): y như pha A, dồn ở 01, 02, 03, 07; ghi nợ A5 theo pm.

**`image_reuse_target_missing` (hậu quả của việc gỡ khoá `crystal`):** `discoverer/anh-sang-bong-va-cau-vong` **không còn** cảnh báo nào do `crystal` (ba chỗ `01:399`, `04:108`, `06:385` của pha A đã hết); còn một dòng **không liên quan lô này**, có từ HEAD: `anh-sang-bong-va-cau-vong/08:376` (hình `q2.q2_cloud` dùng lại `q2_cloud` ở `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`, bài đó không còn khoá). **Mới, còn lại một chỗ do `crystal`:** **`discoverer/nuoc-doi-dang/06-suong-may-va-giot-nuoc.md:336`** (`q1.q1_salt`, "Dùng lại hình `crystal` ở bài `dai-duong/vi-sao-nuoc-bien-man`") – bài ngoài lô, brief dùng lại khoá đã gỡ. → **content-editor** (đổi dòng brief trỏ ảnh còn khoá, hoặc nhờ designer giữ lại một ảnh tinh thể muối); ở HEAD chưa có cảnh báo này (pha A cũng đã có, chưa ai nêu).

**Ước lượng clip mới** (chuỗi Spoken, import `content-cli` hiện hành; không TTS): so HEAD **≈ 164 EN mới, ≈ 163 VI mới** (duy nhất trong chủ đề 936 EN / 932 VI); **chưa có trong `content/.audio/index.json`: ≈ 172 EN, ≈ 171 VI** (cận trên). Theo bài (EN mới/tổng · VI mới/tổng, so HEAD): 01 26/128 · 27/128; 02 23/119 · 21/119; 03 14/124 · 13/123; 04 20/130 · 20/130; 05 20/123 · 20/123; 06 17/125 · 16/124; 07 25/139 · 25/139; 08 19/125 · 21/125; topic 0/2. (Pha A: ≈ 147/145; tăng do vòng 2, 3. Vòng 4 chỉ đổi `version`, không thêm clip. VI còn phụ thuộc `tts-vi/variants.json`.)

**Việc còn:** ios-dev: `QuizWaveOneTests` 2 dòng (02 → [2,4,5], 08 → [2,3,5]). content-editor: `nuoc-doi-dang/06:336`. designer: `image_small` `05:461`, `05:499`. pm: nhận K14 05–08 ở mức bài (đã ghi), `warmup_same_format` / `topic_quiz_same_sequence` nợ cũ. Không còn lỗi chặn TTS.


### tester vòng 2 (09/12)
**ĐẠT** (cho phép TTS). N1 và hai chỗ "nên sửa" đã sửa đúng, không sinh lỗi mới; 0 lỗi chặn, 0 lỗi nặng, còn 3 nhẹ chỉ là ghi chú lỗi thời (không vào TTS). Chỉ đọc + `validate --key-points`; không ghi `content/`, không TTS/build/simulator/commit.

**Số máy:** `validate ../../content/discoverer/dai-duong --min-app-version 0.4.0 --key-points` **0 lỗi · 19 cảnh báo** (9 `md_needs_check`, 4 `topic_quiz_same_sequence`, 2 `warmup_same_format` cũ, 4 `rubric_term_ceiling` 05–08 đã nhận); không `warmup_spacing`, `rubric_lead_sentence`, `age_words_en`, `hint_too_long`, `key_point_picture`. Ghép ý chính: 01 [2,3,4] (ý 3 ô Núi ngầm 3 so 1), **02 [2,4,5]**, 03 [2,3,4], 04 [2,3,4], 05 [2,3,4], 06 [2,3,4], 07 [2,3,4], **08 [2,3,5]**; 0 hoà điểm, khớp `QuizWaveOneTests` phải đổi (02, 08).

**N1 `07` w3 (đạt)**
- `recall_from.lesson: dai-duong/song-va-thuy-trieu` (bài 03); prompt "Wind blowing over the sea makes waves." / VI "Gió thổi trên mặt biển tạo ra sóng." **trùng nguyên** câu chính ô Sóng do gió `03:156`–`157`; `version` **2** (HEAD 1 + 1). Hint "Think of a windy day at the sea."; giải thích "Wind blows over the water, so it makes waves." có lý do; `feedback_false` đúng.
- `_topic.md`: bảng Khởi động dòng 444 (bài 03, bốn bài trước), dòng 449 (bài 7 hết mốc "rất xa", ghi rõ pm chọn), dòng 451 ("bài 3 ô Sóng do gió… w3 bài 7"), bảng Đáp án dòng 481 (Đúng) đều đã theo; không còn ý "sóng làm mòn đá bờ biển" ở chữ bé đọc (grep `waves wear`, `wear away`, `bào mòn` chỉ còn ví dụ mưa bào mòn đá `02:199` và ghi chú dev).
- Ba mốc bài 7: hôm trước (w1 bài 6), một tuần (w2 bài 2), bốn bài trước (w3 bài 3); `validate` không báo `warmup_spacing`, pm nhận. Dạng Khởi động w1 `single_choice`, w2, w3 `true_false`: không `warmup_same_format`.

**`03` q3 `explanation_wrong` (đạt):** "Wind makes waves. The Moon's pull makes tides, like this low tide." / VI "Gió làm ra sóng. Mặt Trăng kéo nước biển làm ra thuỷ triều, như triều xuống này." Hết ý "chỉ triều xuống do Mặt Trăng"; "like this low tide" trỏ đúng lựa chọn đáp án (bãi đá lộ ra). Câu 10 từ.

**`08` w2 (đạt):** `explanation_correct` "Some islands are mountain tops, so it is not flat." (10 từ) / VI "Có đảo là đỉnh núi, nên đáy biển không phẳng."; hint "Think of an island far out at sea." / VI "Em nghĩ tới một hòn đảo xa giữa biển nhé." (không còn "the island that is a mountain top"; cùng khuôn với `01:132`), hình câu hỏi vẫn mặt đại dương không thấy đáy; `feedback_false` "Some islands are tops of mountains…" đúng. `version` 1 giữ (cùng ý).

**Soát nhẹ vòng 3:**
- Chữ cấm: grep toàn bộ danh sách `_topic.md` mục Ranh giới + `like a plant|Only low tide|Islands are mountain|Like going home|to xác|some bays rise` trên chữ bé đọc 8 bài: 0 vi phạm (chỉ còn "looks like a plant, but…" của san hô, là câu bác ý sai `coral_is_a_plant`, đúng chỗ).
- Ví dụ mới: `01` ô Núi ngầm 10 từ, `03` ô Thuỷ triều ví dụ 2 (8) và 3 (9), `04` ô Bộ khung cứng (8), `07` ô Giữ mình ví dụ 1 (10) và 2 (8): đều ≤ 10 từ, có VI. Ví dụ mỗi ô: tôi đếm mọi nhóm `explore_*` 8 bài, không ô nào hơn ba ví dụ **trừ** ô có ví dụ Việt Nam là ví dụ bốn (01 Đảo núi lửa, 02 Sông, 03 Thuỷ triều, 04 Nhà rạn san hô, như SK-144 đã nhận) và hai ô "Cùng người lớn" 03, 07 (bốn lời dặn, đã nhận).
- K13 vòng 3: 01 q6, 02 w2, 03 q2, 04 w3, 05 q2, 06 q2 và q6 đều có "so/because"; `_topic.md:37` và `:83` `correction` của `ocean_floor_is_flat`, `sea_turtles_live_on_beach` bằng đúng `explanation_correct` q6 của bài 01, 06.
- Cỏ biển (`08:467`, `:484`): "Seagrass is a plant instead." / "Seagrass is a plant. It uses sunlight for food." đúng khoa học; `08:632` VI "To con"; `06:533` "She returns near where she hatched, so she nests there."; `02:141` "most lakes are fresh" (VI "phần lớn các hồ thì ngọt"); `03:184` "in some Canadian bays, the water rises very high": đạt.
- **`version` khối `explore` = HEAD + 1** (so với `git show HEAD:`, đối chiếu từng `id:`): 01, 02, 03, 04, 05, 06, 07, 08 `explore` đều **1 → 2**; ngoài ra chỉ `02` w1 (1 → 2), `03` `new_words` (1 → 2), `07` w3 (1 → 2). Không khối nào lệch HEAD + 1, không `id:` mới.

**Nhẹ còn lại (không chặn, không vào TTS; content-editor G xoá khi tiện)**
1. `03-song-va-thuy-trieu.md:25` ("Không dạy… sóng bào mòn bờ đá… nhắc một ví dụ") và `:122` ("ví dụ bốn nhắc sóng bào mòn bờ đá") còn ghi chú cũ; ví dụ đó đã bỏ ở vòng K15, ví dụ bốn nay là bãi Việt Nam.
2. `_topic.md:310` bảng Liên quan Sóng: "*Đá và đất* bài 6 (sóng bào mòn)" còn nói bài đó dạy sóng bào mòn; bài đó không còn (SK-139). Nên đổi "(sóng bào mòn, một ví dụ ở bài 3)" hoặc bỏ.
3. Hai câu Khởi động liên tiếp đáp án Đúng ở bài 07 (w2, w3): chỉ góp ý, không có luật cấm.

**Chưa kiểm:** iOS/simulator, `QuizWaveOneTests` 2 dòng (02 → [2,4,5], 08 → [2,3,5]; ios-dev), clip TTS, ảnh `images check`.

### ios-dev lô 6 (09/12)
(ios-dev 09/12; chung SK-147, kèm SK-146.) Chỉ sửa code test trong `apps/ios`. Không simulator, không `xcodebuild test`, không `simctl`. Không đụng 4 file chờ Duy, `content/`, `tools/`; chưa commit.

**`KeyPointPicturesTests`** (`apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`), theo dev pha A2 và tôi chạy lại `validate ../../content/discoverer/dai-duong --min-app-version 0.4.0 --key-points` (chỉ đọc, md sau vòng 4: 0 lỗi, 19 cảnh báo, 0 `key_point_picture`, 0 hoà):
- `:709` `"dai-duong/vi-sao-nuoc-bien-man": [2, 3, 4]` → **`[2, 4, 5]`** (Học: Fresh or salty, Dissolved, Dried up, From rocks, Salt stays).
- `:715` `"dai-duong/sinh-vat-phu-du": [2, 3, 4]` → **`[2, 3, 5]`** (Học: Food chains, Tiny drifters, Two kinds, Glowing waves, Food for many).
- Sáu dòng khác giữ `[2, 3, 4]`; thêm chú thích `:701–707`.

**Grep `apps/ios`** theo slug `dai-duong` và 8 slug bài, khoá `new-oceans`, bộ thẻ `ocean`, khoá/chữ bỏ (`plain`, `crystal`, `algae`, `magnify`, `q2_salty`): ngoài bảng trên, không test nào ghi cứng chữ hay khoá đổi. Chỗ chạm chủ đề chỉ ghi thứ không đổi: `OnboardingTests.swift:523–526` (`BundledContentTests.packLessonsTakeTheirSlots`: khoá, số 8, slug, 8 bài), `SyllabusTests.swift:190–197` (khoá, id chủ đề, id bài 1), `InfoPlistTests` (`ocean`). Không sửa các file đó.

**File UI đổi:** `apps/ios/ScienceKidsUITests/SK117DiscovererPlayUITests.swift`:
- `:140` `testOceansLesson8RowToReward`: `playToReward(lesson, shotPrefix: "sk117-o8")` → `playToRewardCheckingRecap(lesson, shotPrefix: "sk148-o8")`, thêm kiểm Học và `words` không rỗng. Bài 8 vẫn `row` 6 ô (md không đổi Chơi), chơi trọn tới Thưởng; Tổng kết so với gói: thẻ ý chính theo thứ tự Học mới, đúng tập `word_list` (không còn `magnify`), mục tiêu. Ảnh `sk148-o8-*`.
- `testEveryLessonOfBothTopicsOpensItsPlay` đọc gói, giữ nguyên (8 bài *Đại dương*: 02, 03, 05, 06, 08 bảng; 01, 04, 07 giỏ).
- Chú thích đầu file thêm mục SK-148.

**Compile:** một lần `build-for-testing` generic iOS Simulator, **`** TEST BUILD SUCCEEDED **`** (chi tiết ở SK-147 › `ios-dev lô 6`).

**Test tester cần chạy cho phần Discoverer** (cùng một lệnh chung ở SK-147 › `### ios-dev lô 6 (09/12)`, `TEST_RUNNER_SK116_TOPICS=why-we-group-and-classify-living-things,new-oceans`):
- `-only-testing:LessonPlayerTests/KeyPointPicturesTests` (hai dòng mới + `designerTableOnThePack` trên gói)
- `-only-testing:ScienceKidsTests/BundledContentTests` và các suite còn lại của `OnboardingTests.swift` (`OnboardingModelTests`, `AppModelTests`, `ContentTextTests`, `ArtTests`), lượt này chạy riêng như tiêu chí ghi
- `-only-testing:ContentModelTests/SyllabusTests`, `-only-testing:ContentKitTests/LessonCoversTests` (bìa theo luật script, bài 02, 08 đổi thứ tự Học)
- `-only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testOceansLesson8RowToReward`
- `-only-testing:ScienceKidsUITests/SK117DiscovererPlayUITests/testEveryLessonOfBothTopicsOpensItsPlay`
- `-only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryDiscovererBoard` (mong `discoverer: 5 boards … 0 problems`)

**Chưa chắc:** chưa chạy lần nào; *Đại dương* không đóng sẵn trong bundle nên test chơi đọc `content/.build/pack` (dev phải build gói trước lượt máy).

### dev pha A3 + B1 + B2 (09/12; chung SK-147, chi tiết đầy đủ ở Thảo luận SK-147)
- **TTS:** EN 936 clip khác nhau, **163 clip mới**, dùng lại 773 (3 phút 0 s, exit 0; `content/.audio/report-dai-duong-01_02_03_04_05_06_07_08.json`). VI 932 clip khác nhau, **162 clip mới**, dùng lại 770 (36 phút 2 s, exit 0): đánh dấu lần đầu 104, đổi seed 30, **còn cờ 72 cả chủ đề**; **11 cờ `asr` ở clip mới**, 0 `long_pause` (báo cáo `content/.audio/report-dai-duong-01_02_03_04_05_06_07_08-vi.json`). Clip mới còn cờ: 01 quiz/3 wrong ("thềm" -> "thìm"); 02 quiz/1 correct ("trông" -> "trong"); 03 quiz/3 wrong ("ngày" -> "ngay"); 04 key_points/0, quiz/0 option 0, quiz/1 wrong (pô-líp nghe "polyp/bộ líp", "san hô" -> "sang hô"); 05 ví dụ "ở bể bơi sâu, nước cũng ép vào tai em" ("tai" -> "tay"); 06 "rùa ngoi đầu lên để thở" ("ngoi" -> "ngôi"); 07 warmup/2 correct và feedback_false ("sóng" -> "sống"); 08 "cá ngừ lớn ăn những con cá nhỏ" ("ngừ" -> "ngự"). Nên nghe tay: 04 pô-líp (từ trọng tâm của bài), 06 "ngoi", 07 "sóng", 08 "ngừ". Cờ cũ (clip dùng lại, 61): rong biển/rồng, "vảy bạc", "sóng" nghe "sống", "Dumbo", "tí hon", "ngoi"... Cảnh báo chuẩn hoá 5 (loanword: "Dumbo" x3, "xca", "xta" trong A-lát-xca, Cô-xta Ri-ca; đã viết phiên âm).
- **B2:** build, dry-run, check-pack (phẳng + remote), check-bundle đều exit 0 (số liệu, `content_version` phẳng `1fdd0c5611d2` / tách `8ec494e7dedd`, `version` chủ đề `dai-duong` `d0c4f56253f8` ở mục SK-147). `images fetch` lô: Discoverer #8 là một phần 269 ảnh, 1 tải mới. **Sửa chéo 1 dòng:** do SK-148 đổi title hình ghép `explore_two_kinds`, phải đổi theo title mục `w2` ở `content/images/scientist/trai-dat-dang-nong-len/rung-va-bien-giu-carbon.json` thì build mới qua.
- **Cho tester/ios-dev:** `dai-duong` không đóng sẵn trong bundle; test chơi (SK116 `testEveryDiscovererBoard`) đọc `content/.build/pack`, đã build xong. Không commit, không R2.


### tester nghiệm thu (09/12)
Một lượt iPhone 16 `3E0435D8` (không đụng iPhone 16 Pro, không `shutdown all`; đã `simctl shutdown` máy). Swap lúc boot used 13581 MB / free 755 MB; xong used 14085 MB / free 1275 MB. `pgrep xcodebuild|cli.ts` rỗng trước khi chạy. `build-for-testing` exit 0, "Content pack embedded from …/pack-split/bundle (6562 files)". Test: `TEST_RUNNER_SK_MUTE_AUDIO=1 TEST_RUNNER_SK116_TOPICS=why-we-group-and-classify-living-things,new-oceans`, đúng danh sách `-only-testing` của ios-dev; log `apps/ios/build/sk147-148.log`. Không có tool simulator trong phiên này nên không bấm VOLUME_DOWN; im lặng nhờ cờ SK-113.

**Soát chữ vòng 4 (đọc file, trước máy):** `dai-duong/03`, `_topic.md:310`, `nuoc-doi-dang/06` (brief `q1_salt` trỏ `q2_salty`, dòng ghi chú) đúng; không lỗi nặng. `grep` chữ cấm `_topic.md` mục "Chữ cấm" trên chữ bé đọc (bỏ `>`, `image.brief`, mục Ghi chú): chỉ 8 dòng "nước biển dâng" nói thuỷ triều lên (không phải "sea level rise"), không vi phạm.

**Kết quả đo:**
- `validate ../../content --min-app-version 0.4.0 --key-points`: exit 0, **0 lỗi · 771 cảnh báo** (khớp dev). `key_point_picture` ở `dai-duong`: 0 (33 dòng còn lại đều Explorer có sẵn). `rubric_term_ceiling` còn 4 bài (05, 06, 07, 08), đúng các bài pm đã nhận ở mức bài; `rubric_axis_question`, `rubric_lead_sentence`, `age_words_en`, `hint_too_long`, `hint_names_position` = 0 ở chủ đề.
- `git diff -U0 | grep '^[-+]id:'` toàn lô: chỉ 4 khối từ vựng `extra` bỏ có lý do (`plain`, `crystal`, `algae`, `magnify`, pm ghi dòng 58), cộng cặp `-/+` của Scientist (SK-147); `version` 1 → 2 ở 18 chỗ.
- Gói: `content/.build/pack` `content_version` `1fdd0c5611d2`, `pack-split/bundle` `8ec494e7dedd` (khớp dev). TTS/build/check-pack/check-bundle dựa log dev (exit 0), tester không chạy lại.
- iOS (iPhone 16): 19/19 suite swift-testing ✔ (gồm `KeyPointPicturesTests`, `OnboardingModelTests`, `AppModelTests`, `BundledContentTests`, `ContentTextTests`, `ArtTests`, `InfoPlistTests`, `ContentPackTests`, `SyllabusTests` 6/6, `WordFitLayoutTests`…); `SK117DiscovererPlayUITests` 2/2 (`testOceansLesson8RowToReward` 105 s ✔, `testEveryLessonOfBothTopicsOpensItsPlay` 76 s ✔); `SK116ArrangeLabelsUITests` 2/2, `SK116 sweep discoverer: 5 boards, 38 names measured, 0 problems, 0 names cut`.
Kết luận: **đạt** 8/9 mục đánh [x] (mục thứ chín `[CẦN KIỂM]` do pm); mục `[CẦN KIỂM]` (pm cộng `cho-duy.md` mục 9) chưa đánh. Nợ: đo fit 40 đoạn chỉ chạy cho Scientist; Discoverer *Đại dương* không có test fit riêng trong lượt này (không thuộc tiêu chí).
