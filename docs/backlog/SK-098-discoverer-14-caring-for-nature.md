# SK-098 · Discoverer #14 *Bảo vệ thiên nhiên* (Caring for nature, 6 bài)

Trạng thái: done · Ngày: 2026-12-03 · Phụ trách: content-editor → designer → dev → ios-dev → tester · Tester: tester
Nguồn: `content/syllabus.json` khoá `living-things-and-the-environment` (Discoverer #14, 6 bài, `oak_lessons`); `syllabus.md` mục 4 dòng #14 (20/11 sáu bài việc con người làm gộp còn ba; 22/11 bài 1, 2 thành *Lưới thức ăn*, *Săn mồi và cân bằng tự nhiên*); [bản rà Discoverer 20/11](../discoverer-review-2026-11-20.md) (G1–G5); khuôn [SK-096](SK-096-discoverer-12-light-shadows-rainbows.md) (done), [SK-097](SK-097-discoverer-13-sounds-in-nature.md); `content/TEMPLATE.md`; chính sách hình.

## Mục tiêu
Bé Discoverer 7–9 tuổi hiểu lưới thức ăn, săn mồi và cân bằng, chuyện gì xảy ra khi một loài biến mất, con người thay đổi nơi sống, loài đang gặp nguy hiểm, và cách giữ thiên nhiên (khu bảo tồn, trồng rừng); 6 bài chơi trọn, có hình, có tiếng EN và VI. Xong bài này Discoverer đủ 14/14 chủ đề.

## Phạm vi
- content-editor: thư mục `content/discoverer/bao-ve-thien-nhien/`, `_topic.md` đủ mục như #12, #13, 6 bài (tên EN/VI đúng từng chữ `syllabus.json`), mỗi bài Chơi mới (giỏ hoặc `arrange_board` row/axis/stack/cycle), `fact`, `thinking_tool`; bài 6 capstone bậc 4 bằng `arrange_board`.
- Giọng: hy vọng, có việc làm được; không doạ, không cảnh thảm (xác động vật, cháy rừng có lửa, rác đầy biển gây sợ), không đổ lỗi cho bé hay gia đình; không kêu gọi mua bán, quyên góp. Ranh giới: nóng lên toàn cầu để Scientist #9; chuỗi thức ăn cơ bản đã ở Explorer #3 (Discoverer đào sâu thành lưới).
- G1–G5: ví dụ khắp thế giới (sói Yellowstone, rái cá biển và rừng tảo bẹ, rạn san hô, rừng mưa); không bài về nghề, không "an toàn"; việc con người làm chỉ 3 bài (4, 5, 6) như Duy chốt 20/11.
- designer, dev, ios-dev (`SK098NatureUITests`), tester: như SK-097.

## Ngoài phạm vi
Chơi mới của 35 bài cũ; biến đổi khí hậu.

## Tiêu chí nghiệm thu
- [ ] 6/6 bài, tên EN/VI khớp danh mục; `_topic.md` đủ mục.
- [ ] `validate --min-app-version 0.3.0` 0 lỗi; route 0; 6/6 Chơi mới; `multi_choice_correct_spread`, `topic_quiz_same_sequence` đạt.
- [ ] Mọi câu và lựa chọn có hình hợp giấy phép (CC0/PD/CC BY, không AI); một câu một kiểu hình; `image_small` 0, `image_reused` 0; không ảnh xác động vật, không cảnh gây sợ.
- [ ] Clip EN + VI đủ; `check-pack` exit 0, ảnh lỗi 0; cờ VI ghi `cho-duy.md` mục 8.
- [ ] iPhone 16: #14 mở, 2 bài chơi trọn (một giỏ, một `arrange_board`); mọi bài decode.

## Phụ thuộc
Soạn và hình không chặn; pipeline sau SK-104, SK-097.

## Quyết định đã ghi
- (pm 03/12) Dùng lại quyết định SK-095–SK-097; slug `bao-ve-thien-nhien`; mọi `id:` trống cho dev.
- (content-editor 03/12) Soạn xong `_topic.md` và 6/6 bài (nháp AI, `ai_draft: true`, mọi `id:` trống). Tên EN/VI khớp từng chữ `syllabus.json`. Chơi: giỏ · `cycle` · `row` · `axis` · giỏ · `row` (bậc 1·1·2·2·3·4); bài 6 capstone `row` sáu ô (đồi trọc → rừng đầy đủ), `capstone: true` ở Lộ trình. Lý do: bốn dạng, hai bài liền nhau không cùng dạng, chuỗi bài 6 là chiều ngược của chuỗi bài 3 (mất dần → quay về).
- (content-editor 03/12) Dãy quiz q1–q4: SC·FB·MC·OS · FB·SC·MC·OS · SC·FB·MC·SC · FB·SC·MC·OS · SC·FB·MC·SC · TF·FB·MC·OS; `multi_choice` số đáp án đúng 2·1·3·2·3·1; Na đúng ở bài 2 và 5. Đúng/Sai cả chủ đề mười bốn và sáu (đổi bài 4 w1, bài 6 w2 thành câu Sai để không nghiêng về Đúng).
- (content-editor 03/12) Bộ thẻ mới `nature_keepers` "Nature keepers cards" · "Thẻ loài giữ thiên nhiên": krill, sói xám, rái cá biển, hải ly, tê tê (common), đà điểu đầu mào (`rare`, bài 6). Lý do: mỗi thẻ là một loài giữ lưới thức ăn quanh nó khoẻ.
- (content-editor 03/12) Bỏ phần biến đổi khí hậu (bài 5) và tái chế (bài 6) của lesson Oak: ranh giới ticket (Scientist #9) và rác đã ở bài 4. Ví dụ Việt Nam (rừng ngập mặn trồng lại, sao la, voọc Cát Bà, sếu đầu đỏ, ruộng lúa) đứng cạnh ví dụ thế giới, không ở tên bài (G5). "extinct", "tuyệt chủng", "nguy cấp", "Sách Đỏ" không có trong chữ bé nghe.
- (content-editor 03/12, lượt 7) sửa theo validate: bài 1 ô Học nhóm 2 `fact.en` → "Giant kelp is a seaweed as tall as trees." (9 từ; VI bỏ dấu phẩy cho khớp); `objective.en` → "I can show how food chains make a food web." (10 từ; VI giữ, nghĩa không đổi); ghi chú `>` và mục "Ảnh mới cần tìm"/"Ảnh mượn" ở bài 1 và bài 2 đổi `q6_fox` → `q6` (khớp key dev đã sửa). Không đổi khoá hình, không đụng dòng `id:`.

- (content-editor 04/12, sau designer) Sửa brief, alt, ghi chú hoạ sĩ theo ảnh thật; không đổi khoá hình, không đụng dòng `id:`, giữ độ dài, DOK, `multi_choice`. Alt đổi ở mọi chỗ mượn cùng ảnh. Bài 3 `explore_gone` + `q2_disappear` + từ `disappear` → "Many sea urchins on bare rock, no kelp left" (bỏ "purple/tím"). Bài 2 `q2_eagle` + từ `predator` brief → "[ảnh] Đại bàng vàng lượn…" (không mượn `q3_eagle` #13/1 nữa; alt giữ), Ghi chú hoạ sĩ chuyển sang ảnh mới. Bài 4 `explore_water` + `q1_litter` + từ `litter` → "A plastic bottle caught in grass at the river's edge" (10 từ; gợi ý designer 11 từ nên bỏ "the" trước grass); `explore_better` + q3 + q5 + bài 5 w1 → "A kingfisher sitting beside a clear river"; `q3_muddy` + từ `pollution` → "Muddy water running off bare ground"; `q3_litter` + bài 5 `q3_litter` → "A little rubbish caught at a stream's edge"; `beaver_card` → "A beaver swimming in its pond" (`fact` về đập giữ: kể việc loài làm). Bài 6 `explore_seeds` + q3 → "A fruit bat holding a fruit in a tree". Bài 5 `explore_taken` brief ghi tê tê Trung Hoa (alt giữ, chữ nói chung "pangolin"). **Chữ Spoken đã đổi:** bài 4 q3 `q3_muddy` `label` "Mud washed off bare hills" → "Mud washed off bare land" · "Bùn đất trôi từ đồi trọc" → "Bùn đất trôi từ đất trống"; q3 `explanation_wrong` "…mud from bare hills…" → "…mud from bare land…" · "…bùn từ đồi trọc…" → "…bùn từ đất trống…" (ảnh không thấy đồi). Cần chạy lại TTS hai câu này.
- (content-editor 04/12, rút nhãn thẻ) Theo tester (thẻ bài 6 bị cắt trên iPhone 16). Thẻ "Insects and birds come" dài đúng hai mươi hai ký tự vẫn bị cắt (hiện mười chín ký tự), nên lấy ngưỡng EN **≤ 18 ký tự** cho thẻ hàng sáu ô, không phải 22. Không đổi khoá, không đụng `id:`, `feedback` giữ (không nhắc nhãn). Bài 6 `arrange_*`: `arrange_saplings` "Young native trees planted" · "Cây non bản địa được trồng" → "New native trees" · "Trồng cây bản địa"; `arrange_tall` "The trees grow tall" → "Trees grow tall" (VI giữ "Cây lớn lên cao"); `arrange_insects` "Insects and birds come" · "Sâu bọ và chim kéo về" → "Insects and birds" · "Sâu bọ và chim"; `arrange_seeds` "Birds drop seeds, new trees grow" · "Chim thả hạt, cây mới mọc" → "Birds drop seeds" · "Chim thả hạt"; `arrange_hunters` "Owls and foxes return" → "Owls and foxes" (VI giữ "Cú và cáo quay về"); `arrange_hill` giữ. Thứ tự đúng duy nhất không đổi: đồi trọc → trồng cây → cây cao → sâu bọ và chim → chim thả hạt → cú và cáo (mỗi `feedback` vẫn chỉ ra bước trước). Bài 4 `arrange_park` "Park with trees and a pond" · "Công viên có cây và ao" → "Park with a pond" · "Công viên có ao" (giữ "ao" vì câu q1 hỏi ao; cây vẫn có ở hình và `feedback`). Bài 1–3, 5 thẻ và giỏ đều ≤ 18 ký tự EN, giữ. Sửa đồng bộ ghi chú `>` chuỗi và "Ghi chú cho dev" bài 4, bài 6. **Việc kéo theo:** cần TTS lại các nhãn đổi (dev); `apps/ios/ScienceKidsUITests/SK098NatureUITests.swift` dòng 74–76 còn chuỗi nhãn cũ (ios-dev). Ngoài phạm vi, chỉ ghi nhận: thẻ `order_sequence` bài 4 `q4_float` "Floating down the river" (hai mươi ba ký tự) và bài 2 `q4_aphids` "Many aphids on a rose" (hai mươi mốt) nếu màn xếp thứ tự cũng cắt chữ thì báo, content-editor rút tiếp.

## Câu hỏi còn mở
—

## Thảo luận

- (content-editor 03/12) → dev: chạy `ids` theo thứ tự `_topic.md` rồi bài 1 tới 6 (Khởi động bài sau trỏ bài trước), gắn `topic_id` và sáu `lesson_id` vào `syllabus.json` key `living-things-and-the-environment`, rồi `validate --min-app-version 0.3.0 --topic-summary --key-points`. Sáu bài chưa qua máy. Key từ có gạch dưới, `term.en` có dấu cách: `food_web`, `sea_urchin`, `nature_reserve`. Key `habitat`, `mangrove` trùng từ ở Explorer: xem có cần đổi key không. Bài 4 có hai ảnh mượn cùng key `explore_recall` từ hai bài khác nhau (w2, q6).
- (content-editor 03/12) → designer: hình giấy cắt ở `_topic.md` mục Quy ước hình (bài 1 `explore_web`; bài 2 nền 5:6 và bốn thẻ vòng, ba thẻ q4; bài 3 năm thẻ chuỗi; bài 4 ba thẻ q4; bài 6 sáu thẻ chuỗi cùng ngọn đồi, ba thẻ q4). Ảnh khó tìm hợp giấy phép: linh miêu Canada, thỏ tuyết, sói Yellowstone, rái cá biển mẹ con, "urchin barren", đười ươi mẹ con hoang dã, tê tê (không tay người) và tê tê cuộn tròn, hai lan hài khác màu, cá ngừ vây xanh đang bơi, cây ngập mặn non mới trồng, dơi quả ăn quả, đà điểu đầu mào. Nhãn dài cần xem trên iPhone: giỏ bài 5 "Bị bắt, hái quá nhiều", thẻ bài 6 "Birds drop seeds, new trees grow", "Cây non bản địa được trồng".
- (content-editor 03/12) → ios-dev: thêm khoá `collectible.set.nature_keepers`, EN "Nature keepers cards", VI "Thẻ loài giữ thiên nhiên".
- (content-editor 03/12) → pm: các `[CẦN KIỂM]` gom ở `_topic.md` mục Còn mở 3; cần xem kỹ nhất: rừng ngập mặn Cần Giờ trồng lại (bài 6 `fact`), sói Yellowstone giúp liễu mọc lại (bài 2 `fact`, giới khoa học còn bàn mức độ), mối đe doạ chính từng loài ở giỏ bài 5, tên VI "đà điểu đầu mào", "tôm krill".
- dev (03/12, lượt 7, bước máy đầu): `ids` theo thứ tự `_topic.md` → bài 1 → 6: **110 id mới** trong 7 file, không còn `id:` trống. `content/syllabus.json` key `living-things-and-the-environment`: gắn `topic_id` `e5a6919d-5e8a-4112-9b36-b0dad82943f0` và sáu `lesson_id` theo frontmatter; tên EN/VI chủ đề và sáu bài khớp từng chữ với mục Tiêu đề. `validate --min-app-version 0.3.0 --topic-summary --key-points` 7 file: **1 lỗi, 9 cảnh báo** (sau khi sửa cơ học bên dưới; lần chạy đầu 1 lỗi, 10 cảnh báo): lỗi `fact_words_en` 1; cảnh báo `md_needs_check` 7 (`_topic.md` 9 dòng, bài 1 8, bài 2 7, bài 3 8, bài 4 9, bài 5 10, bài 6 7), `age_words_en` 1; không `material_unknown`. `--key-points`: 18/18 ý chính ghép được ô Học, mỗi ý ≥ 4 từ chung. `--topic-summary`: Chơi giỏ · cycle · row · axis · giỏ · row (4 dạng), bậc 1·1·2·2·3·4, dãy Quiz trùng 0, 0 cảnh báo cấp chủ đề. Key từ `food_web`, `sea_urchin`, `nature_reserve` qua máy không lỗi. Key `habitat`, `mangrove` trùng Explorer: không cần đổi, key từ chỉ duy nhất trong một bài (Explorer đã có `habitat` ở hai bài khác nhau). Hai ảnh mượn cùng key `explore_recall` ở bài 4 (w2, q6): máy không báo, mỗi chỗ trỏ đúng bài gốc.
- dev (03/12, lượt 7) sửa cơ học: `02-san-moi-va-can-bang-tu-nhien.md:507` q6 `image.brief` trỏ `q6_fox` ở bài 1 → `q6` (hình đơn của câu q6 bài 1 có key là tên khối `q6`; máy báo `image_reuse_target_missing`). → content-editor: các ghi chú `>` và mục "Ảnh mượn"/"Ảnh mới cần tìm" ở bài 1 dòng 335, 646 và bài 2 dòng 284, 592 vẫn gọi `q6_fox`; chỉ là ghi chú, đổi thành `q6` nếu muốn cho thống nhất.
- dev (03/12, lượt 7) → content-editor:
  - **Lỗi (chặn build)** `fact_words_en` · `01-luoi-thuc-an.md:178` (ô Học nhóm 2 `fact.en` 11 từ, nhóm discoverer tối đa 10: "Giant kelp is a seaweed that grows as tall as trees.") · gợi ý "Giant kelp is a seaweed as tall as trees." (9); VI sửa theo cho khớp.
  - Cảnh báo `age_words_en` · `01-luoi-thuc-an.md:20` (`objective.en` 11 từ: "I can show how food chains join into a food web.") · gợi ý "I can show how food chains join into a web." (10) hoặc "I can show how food chains make a food web." (10).
- ios-dev (03/12, lượt 7): khoá trước bộ thẻ `collectible.set.nature_keepers` EN "Nature keepers cards" · VI "Thẻ loài giữ thiên nhiên" trong `apps/ios/ScienceKids/Resources/Localizable.xcstrings` (khớp `set: nature_keepers` ở 7 bài), `InfoPlistTests.collectibleSetNames` đã mở rộng; build-for-testing đạt, test chạy chung lệnh SK-104/SK-097 → tester. Gói chủ đề này chưa build nên chưa có UI test.
- designer 1 (03/12, lượt 7) → designer 2: kit xong `design/illustrations/bao-ve-thien-nhien/kit14.mjs` (`doc`, `run` ghi vào `svg/` và `content/images/own/bao-ve-thien-nhien/`, khung `SQ`/`CARD`/`BG56`, màu `K`). Bài 6: `hillScene(HILL_STAGES.hill | saplings | tall | insects | seeds | hunters)` cùng đồi, cùng trời (ô cây cố định `HILL_SLOTS`, `hillY(x)`); mảnh lẻ `sapling` (bốn kiểu lá), `bigTree` (round/cone/oval, quả, hoa), `songbird` (perch/fly), `butterfly`, `ladybird`, `fox`, `owl`, `bee`, `grassTuft` (cỏ khô `dry`), `berryBush`. Bài 3 dùng `kelpScene({ kelp: 1 → 0 })`, cùng thang độ dày với đồi.
- designer 1 (04/12) → content-editor (không sửa `.md`, chỉ đề xuất):
  - Bài 3 `explore_gone` (và chỗ dùng lại `q2_disappear`, từ `disappear` nếu chung alt): ảnh "urchin barren" thật duy nhất hợp giấy phép là vùng nhím kina ở New Zealand, nhím màu sẫm, không tím. Đề xuất alt.en "Many sea urchins on bare rock, no kelp left", alt.vi "Rất nhiều nhím biển trên đá trơ, không còn tảo bẹ"; brief bỏ chữ "tím".
  - Bài 2 `q2_eagle` và từ `predator`: ảnh `q3_eagle` (#13/1) là ảnh dọc 0,73:1, cánh đại bàng dựng đứng nên không crop được 5:2 (thẻ ba lựa chọn) hay 4:3 (thẻ từ). Tôi thay bằng ảnh mới: đại bàng vàng lượn (USFWS, phạm vi công cộng), mỗi chỗ một crop. Alt giữ nguyên vẫn đúng; brief nên đổi từ "Dùng lại hình `q3_eagle`…" thành "[ảnh] Đại bàng vàng lượn, cánh dang rộng trên trời xanh".
- dev (04/12, pipeline): `validate --min-app-version 0.3.0 --topic-summary --key-points` 7 file (sau sửa của content-editor): **0 lỗi** (lỗi `fact_words_en` lượt trước đã hết), 7 cảnh báo, chỉ `md_needs_check`; lộ trình 0 cảnh báo cấp chủ đề (Chơi giỏ · cycle · row · axis · giỏ · row, bậc 1·1·2·2·3·4, dãy Quiz trùng 0); `--key-points` 18/18. `import` 0 lỗi; hai câu Spoken mới bài 4 (`q3_muddy` label và `explanation_wrong`, "bare land" · "đất trống") đã có audio. TTS từng bài, `--no-review`: EN sinh mới **618** clip, VI sinh mới **615** clip (655 clip VI khác nhau). Cờ VI: thử biến thể 12 câu chỉ có ở chủ đề này (không câu nào dùng chung với chủ đề cũ): sạch "con bọ rùa", "hoa lan", "Linh miêu ít đi", "Năm sau ít hoa hơn", "nai sừng tấm thôi ăn hết cây non"; vẫn còn cờ "nhím biển" (máy nghe "nhiếm biển" ở hầu hết câu), "ong mật"/"Ong hút mật hoa." ("ông"), "Chim trảu ít mồi hơn" ("chẩu"). Còn 62 clip cờ (60 mới), nhiều câu là "hươu" → "hưu" (đồng âm), "rệp" → "rẹp": `content/.build/tts/vi-asr-flags-sk098.md` → content-editor nghe "nhím biển", "ong", "chim trảu". `images fetch` 6 file: 113 ảnh, 26 hình tự vẽ, 1 hình ghép, **0 lỗi**; `images check`: lệch khung 0 · image_small 0 · image_reused 0. Sửa cơ học `credit.title`: ảnh hoa súng Commons (`w1.w1_lily` bài 2, `tray.tray_lily` bài 1) "Water lilies in a pond" → "Pink and white water lilies on a pond" cho khớp bản cũ ở `cay-song-the-nao/cay-thich-nghi-voi-noi-kho`; fetch/check lại vẫn 0/0/0. Build chung với SK-105 (231 file, `--min-app-version 0.4.0` cho cả gói): **`content_version` `330c8d3d4f14`**, **29 chủ đề / 202 bài**; chủ đề này version `fedcda14ba38` (`min_app_version` 0.4.0 như mọi chủ đề trong gói). `check-pack.sh` **exit 0**: audio thiếu 0, 4.018 ảnh lỗi 0. Chủ đề cũ đổi version: `dai-duong`, `song-ho-va-vong-tuan-hoan-nuoc`, `am-thanh-quanh-ta`, chỉ vì 3 ảnh mượn được tải lại bản lớn hơn (`--larger`) trên cache dùng chung (chi tiết ở SK-105); chữ và audio không đổi. Log: scratchpad `l7c/`. Không commit.
- ios-dev (04/12, lượt 7 tiếp) → tester: thêm `apps/ios/ScienceKidsUITests/SK098NatureUITests.swift`: `testTopicOpensSixLessons` (Trang chủ → Discoverer → `living-things-and-the-environment` không "Sắp có", 6 dòng bài đúng tên syllabus), `testLesson5BasketsToReward` (bài 5 Loài đang gặp nguy hiểm: hai giỏ `tray_home`/`tray_taken` cùng mở, mọi thẻ vào giỏ, quiz đúng, Tổng kết, Thưởng), `testLesson6ArrangeRowToReward` (bài 6 capstone `row`, ô đúng ngay lần đầu, q1 `true_false`, Thưởng). Nhãn dài (designer): `expectWhole` kiểm giỏ `tray_taken` ("Taken too much" · "Bị bắt, hái quá nhiều") và thẻ `arrange_seeds`, `arrange_saplings`: nhãn trợ năng đủ chữ, không "…", khung nằm trong cửa sổ, ≥ 56 pt mỗi chiều, đính kèm ảnh riêng từng phần tử `sk098-label-*`. Giới hạn: SwiftUI `Text` bị cắt vẫn giữ nhãn trợ năng đủ chữ nên test không đọc được dấu "…" vẽ ra; chữ trên thẻ có `lineLimit` + `minimumScaleFactor` (co trước khi cắt), tester/designer xem ảnh `sk098-label-*` để chốt. `ContentPackTests`: `bao-ve-thien-nhien` = 6 bài. `xcodegen generate` + `sysctl vm.swapusage` (6,0/7 GB, chỉ còn ~1 GB trống) + `xcodebuild build-for-testing -scheme ScienceKids -destination 'platform=iOS Simulator,id=3E0435D8-…' -derivedDataPath …/scratchpad/l7c-dd`: **TEST BUILD SUCCEEDED** (exit 0); app nhúng gói `330c8d3d4f14` (29 pack.json, `content_version` trong manifest), khoá `collectible.set.new_life` có trong `vi.lproj`; icon vật liệu `cup`, `soil`, `water`, `timer`, `ice`, `food_colouring` đã có sẵn. Chưa chạy test, chưa boot simulator (máy vẫn Shutdown); không còn xcodebuild nền. Không đổi code app. Lệnh test: chung với SK-105 (xem Thảo luận SK-105):
  ```sh
  cd apps/ios
  xcodebuild test-without-building \
    -xctestrun /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/l7c-dd/Build/Products/ScienceKids_iphonesimulator18.4-arm64.xctestrun \
    -destination 'id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
    -only-testing:ScienceKidsUITests/SK105ScientistTopic4UITests \
    -only-testing:ScienceKidsUITests/SK098NatureUITests \
    -only-testing:ContentKitTests/ContentPackTests \
    -only-testing:ScienceKidsTests/InfoPlistTests \
    -only-testing:ScienceKidsTests/MaterialIconTests
  xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA
  ```
  iPhone 16 `3E0435D8-…`, KHÔNG iPhone 16 Pro; một lượt cho cả SK-105, SK-098 (và khoá SK-106). Tắt tiếng tự bật (`SKApp.make()`, SK-113); boot máy xong bấm VOLUME_DOWN 20 lần nếu có tool simulator. Ảnh ra file: thêm `TEST_RUNNER_SK_SHOT_DIR=<thư mục>` trước lệnh. Dev build gói lại thì chạy lại `build-for-testing` cùng derivedData trước.
- designer (04/12, sửa ảnh chai): theo tester, thay `learn.explore.explore_water` bài 4 (`con-nguoi-thay-doi-noi-song.json`; `q1.q1_litter` và `vocab.litter` vẫn `same_as` nên đổi theo cả ba chỗ). Ảnh cũ Flickr 49867094488 có nhãn "PROTEIN" + tên hãng đọc được → ảnh mới cùng tác giả Ivan Radic, Flickr 52102838838 "Plastic bottle on the river bank", CC BY 2.0 (đã mở trang gốc xác nhận): một chai nhựa trong, nắp đỏ, **không nhãn, không chữ**, mắc trong cỏ khô sát mép nước; không người, không con vật. Giữ ảnh chụp (không đổi sang giấy cắt) vì ô Học và thẻ q1 cùng bộ đều là ảnh. `crop` bỏ 20% bên phải (cỏ trống) → 818×681, chai gần giữa ở ô Học 1:1, thẻ `q1` và thẻ từ 4:3. `images fetch` bài 4: 1 tải mới, 0 lỗi; `images check` bài 4: lệch khung 0 · image_small 0 · image_reused 0. Không `--larger`. Alt hiện tại "A plastic bottle caught in grass at the river's edge" vẫn đúng (cỏ khô, ảnh một chai), không cần content-editor sửa; brief dòng 173 "chai mắc trong cỏ… ít rác… không nhãn" vẫn khớp. → dev: build lại gói để ảnh mới vào gói (`learn.explore.explore_water` đổi sha). Chưa build, không commit.
- dev (04/12, pipeline 2): `validate --min-app-version 0.3.0 --key-points` 7 file: **0 lỗi**, 7 cảnh báo `md_needs_check`; route 0. `import` lại cả chủ đề; so với JSON trong gói cũ chỉ đổi nhãn thẻ Chơi bài 4 (`arrange_park`) và bài 6 (năm thẻ), bài 1–3, 5 không đổi chữ nên không chạy tts lại. TTS bài 4, 6 `--no-review` (cache giữ phần cũ): EN sinh mới 1 + 5 clip, VI 1 + 3 clip (nhãn VI "Cây lớn lên cao", "Cú và cáo quay về" giữ nguyên); không clip mới nào bị cờ VI, 7 cờ còn lại là clip cũ (đã ghi ở `vi-asr-flags-sk098.md`). `images fetch` bài 4: 22 ảnh, 0 lỗi, `explore_water` `43ac4e693273…` 818×681; `images check`: 0/0/0. Build chung với SK-106: **`content_version` `c0db1e5d1c43`**, 30 chủ đề / 210 bài, `check-pack.sh` exit 0; chủ đề này version `fedcda14ba38` → **`596f6550a2eb`** (ảnh chai mới, nhãn thẻ bài 4, 6); 11 asset rời gói (ảnh chai cũ, 6 clip EN và 4 clip VI của nhãn cũ). Tester: chỉ cần `build-for-testing` với gói mới và xem thẻ bài 4, 6 không bị cắt trên iPhone 16. Không commit.
- ios-dev (04/12, lượt 7 tiếp, gói `c0db1e5d1c43`) → tester: `apps/ios/ScienceKidsUITests/SK098NatureUITests.swift` cập nhật nhãn theo `content/discoverer/bao-ve-thien-nhien/06-giu-thien-nhien.md` hiện tại: `arrange_seeds` "Birds drop seeds" (cũ "Birds drop seeds, new trees grow"), `arrange_saplings` "New native trees" (cũ "Young native trees planted"); vẫn kiểm `expectWhole` + ảnh `sk098-label-l6-*`; `tray_taken` "Taken too much" bài 5 không đổi. Nhãn bài 4 (`arrange_park`) test không kiểm chữ, chơi theo khoá đọc từ gói nên không cần sửa. `xcodegen generate` + `sysctl vm.swapusage` (trước build 6,3/8 GB dùng, 1,7 GB trống; sau build 6,3/7 GB, 0,8 GB trống) + `xcodebuild build-for-testing -scheme ScienceKids -destination 'platform=iOS Simulator,id=3E0435D8-…' -derivedDataPath …/scratchpad/l7d-dd` (foreground): **TEST BUILD SUCCEEDED** (exit 0, 0 lỗi); app nhúng gói **`c0db1e5d1c43`** (`content_version` trong `catalog/v1/manifest.json`, 30 chủ đề, có `vong-doi-va-sinh-san`). Chưa chạy test, chưa boot simulator; không còn xcodebuild nền. Không đổi code app. Lệnh test (chung với SK-106):
  ```sh
  cd apps/ios
  xcodebuild test-without-building \
    -xctestrun /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/l7d-dd/Build/Products/ScienceKids_iphonesimulator18.4-arm64.xctestrun \
    -destination 'id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
    -only-testing:ScienceKidsUITests/SK106ScientistTopic5UITests \
    -only-testing:ScienceKidsUITests/SK098NatureUITests \
    -only-testing:ContentKitTests/ContentPackTests \
    -only-testing:ScienceKidsTests/InfoPlistTests \
    -only-testing:ScienceKidsTests/MaterialIconTests
  xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA
  ```
  iPhone 16 `3E0435D8-…`, KHÔNG iPhone 16 Pro; một lượt chung cho SK-106 và SK-098. Tắt tiếng tự bật (`SKApp.make()`, SK-113); boot máy xong bấm VOLUME_DOWN 20 lần nếu có tool simulator. Ảnh ra file: thêm `TEST_RUNNER_SK_SHOT_DIR=<thư mục>` trước lệnh. Dev build gói lại thì chạy lại `build-for-testing` cùng derivedData `l7d-dd` trước.

## Kết quả designer bài 1–3 (04/12)

Designer 1 làm tiếp phần của designer trước bị ngắt (03/12). Kit và 14 hình vẽ đã có sẵn từ 03/12. Hôm nay tôi chạy lại để kiểm, rồi làm nốt file chọn ảnh bài 2, 3 và sửa ảnh lệch khung ở bài 1.

**Kit chung** `design/illustrations/bao-ve-thien-nhien/kit14.mjs`: không đổi chữ ký hàm nào (designer 2 đang import). Mô tả kit ở dòng Thảo luận 03/12.

**Hình giấy cắt** (14 JPEG trong `content/images/own/bao-ve-thien-nhien/`, SVG trong `design/illustrations/bao-ve-thien-nhien/svg/`):
- Chạy lại `bai1.mjs`, `bai2.mjs`, `bai3.mjs`: SVG ra trùng từng byte với bản trong repo (script tất định).
- Cả 14 SVG không có stroke, gradient, chữ hay marker.
- Bài 1 `explore_web`: lưới đồng cỏ, dải giấy hai đầu tròn, không mũi tên.
- Bài 2: nền Chơi 5:6 là rừng thông tuyết, giữa để trống. Bốn thẻ vòng dùng chung cảnh, chỉ khác số linh miêu và thỏ, không cảnh vồ mồi. Ba thẻ q4 dọc 768×1024 là cùng một cành hồng.
- Bài 3: năm thẻ `kelpScene` cùng một cảnh. Thẻ `gone` có 4 nhím, thẻ `urchins` có 24 nhím, hai thẻ phân biệt được.

**File chọn ảnh** `content/images/discoverer/bao-ve-thien-nhien/`: đủ khoá cho cả ba bài (42 · 37 · 38), mọi khoá đều có mục.
- Bài 1: 17 ảnh, 1 hình vẽ.
- Bài 2: 13 ảnh, 8 hình vẽ.
- Bài 3: 13 ảnh, 5 hình vẽ.
- Giấy phép: CC0, Public domain, PDM, CC BY 2.0/3.0/4.0. Không BY-SA, không ảnh AI.
- Ảnh Commons: kiểm giấy phép ở imageinfo gốc. Hai ảnh Openverse/Flickr: đã mở trang gốc 04/12, trang ghi PDM 1.0 và CC BY 2.0.
- Không người, không tay, không thú nuôi nhốt, không xác, không cảnh vồ mồi.

Ảnh mới bài 2:
- `explore_hunt`: linh miêu Canada ở Yukon, CC BY 2.0.
- `explore_numbers`: thỏ tuyết lông trắng, Denali NPS, PDM. Commons chỉ có ảnh thỏ trắng bị cành che.
- `explore_balance`: sói xám bầy Druid đi trong tuyết ở Yellowstone, PD.
- `explore_small`: bọ rùa trên ngọn cây, đám rệp xanh ngay phía trên, CC0.
- `q3_bare`: bãi cỏ thỏ gặm trụi, có lỗ hang, Mary Gillham Archive, CC BY 2.0.
- `wolf_card`: bầy Junction Butte trên tuyết, chụp từ máy bay nghiên cứu NPS, PD.
- `q2_eagle` và `predator`: đại bàng vàng lượn, PD (xem Thảo luận).

Ảnh mới bài 3:
- `explore_species`: rái cá biển nằm ngửa, CC BY 2.0.
- `explore_kelp`: nhím biển tím trên đá dưới thân tảo bẹ, NOAA Sanctuaries, PD.
- `explore_gone`: barren nhím kina ở New Zealand, CC BY 4.0 (xem Thảo luận).
- `explore_return`: rái cá mẹ ôm con giữa tảo bẹ ở Morro Bay, CC BY 2.0; đã cắt bỏ chữ ký ở góc.
- `q3_beeeater`: trảu châu Âu đậu cành khô, CC BY 2.0.
- `q4_rat`: chuột đồng lúa Rattus argentiventer giữa thân lúa, IRRI, CC BY 2.0. Ảnh gốc dọc, cắt dải đầu chuột.
- `q4_eagle`: diều hoa Spilornis cheela, CC0.
- `q4_rice`: ruộng lúa xanh ở Punjab, CC BY 3.0.
- `sea_otter_card`: bè rái cá biển, USFWS, PD.

**Ảnh mượn lệch khung:** 12 chỗ được tách khỏi `same_as` thành mục riêng có crop riêng, giữ nguyên credit.
- 5:2 cho thẻ ba lựa chọn:
  - Bài 1: `w2_food`, `w2_rain`.
  - Bài 2: `w1_lily`, `w1_caterpillar`, `w1_heron`, `q2_giraffe`, `q3_grass`.
  - Bài 3: `w1_hare`, `w1_wolf`, `w1_ladybird`, `q1_kind`.
- 4:3 cho thẻ từ: bài 2 `predator`.
- Các mục `same_as` còn lại chỉ đi một bước. Cùng một ảnh nguồn thì cùng `title`.

**Kiểm tra** trên cache repo `content/.images`, cho cả ba file:
- `images fetch`: 0 lỗi.
- `images check`: lệch khung 0, image_small 0, image_reused 0.
- Mỗi câu chỉ dùng một kiểu hình: bài 2 q4 toàn hình vẽ, các câu khác toàn ảnh.

**Còn lại:**
- Fetch báo 2 ảnh sau crop có cạnh dưới 1000 px. Có thể chạy `--larger`, không bắt buộc.
- `q4_rat` hơi sát mặt, vì Commons và Openverse không có ảnh chuột đồng lúa chụp ngang nào hợp giấy phép, trừ ảnh chuột chết hay ảnh chợ thịt.
- Hai đề xuất alt và brief cho content-editor ở mục Thảo luận.

## Kết quả designer bài 4–6 (04/12)

(designer 2, lượt 7, làm tiếp phần bị ngắt; designer 1 giữ `kit14.mjs`, file này chỉ import.)

**Hình giấy cắt:** 12 JPEG trong `content/images/own/bao-ve-thien-nhien/`, SVG trong `design/illustrations/bao-ve-thien-nhien/svg/`. Mảnh riêng ở `kit46.mjs` (chai nhựa, sông, mép sóng, cua; chim hồng hoàng, cây sung, cây sung con; `overlay` chồng tiền cảnh lên cảnh kit14).
- Bài 4 (`bai4.mjs`): câu q4 `q4_bank`, `q4_float`, `q4_sea`, khung 768×1024. Cùng một chai xanh nhạt nắp chàm: nằm trên bờ cỏ, nổi giữa sông có dải biển ở xa, nằm ở mép sóng. Có một con cua ở xa, không chạm chai. Không người, không chữ, không mũi tên.
- Bài 5: chỉ có ảnh chụp, không có hình vẽ, nên không có `bai5.mjs`.
- Bài 6 (`bai6.mjs`):
  - Sáu thẻ capstone 1:1 dùng `hillScene(HILL_STAGES.*)` của kit14: cùng đồi, cùng trời, ô cây cố định, nên thứ đã có ở thẻ trước đứng nguyên chỗ ở thẻ sau. Thứ tự: đồi trọc cỏ khô → cây non → cây cao có hoa → thêm bướm, ong, sâu trên lá, chim nhỏ → thêm quả, chim bay và cây con mới chen dưới tán → thêm cú và cáo.
  - Câu q4 `q4_eat`, `q4_fly`, `q4_sprout` dùng cùng một con hồng hoàng: ngậm quả sung → bay qua đất trống → cây sung con nhú lên, chim chỉ còn bóng nhỏ trên trời.

**File chọn ảnh:** `con-nguoi-thay-doi-noi-song.json` (37 khoá), `loai-dang-gap-nguy-hiem.json` (41), `giu-thien-nhien.json` (36), trong `content/images/discoverer/bao-ve-thien-nhien/`. Mọi khoá ảnh đều có mục.
- 31 ảnh mới đều là CC BY 2.0–4.0, CC0 hoặc PD, kiểm ở nguồn qua `fetch`. Ảnh Flickr: đã mở trang gốc, cả 12 ghi đúng CC BY 2.0.
- Ảnh mượn trỏ `same_as` thẳng tới chỗ gốc, đúng một bước. Đã sửa hai chỗ đi hai bước: bài 5 `w2` → `ho-hap/moi-loai-tho-mot-kieu` `tray.tray_turtle`; bài 6 `vocab.native`.
- Sáu ảnh mượn lệch khung nên có mục riêng: chép nguyên credit của chỗ gốc (cùng `title`), cắt riêng. Gồm bài 4 `w2_wetland`, `w2_glacier`, `q2_food`, `q2_rain` (để nguyên khung 3:2 hoặc 4:3 cho thẻ 5:2), bài 5 `q1_fly` (đại bàng gốc dọc, cắt 1,15:1), bài 6 `vocab.native` (cắt vuông phần dưới cho thẻ từ 4:3).
- Mỗi ảnh dùng chung được cắt để vừa mọi khung nó xuất hiện, kể cả khung ở bài khác. Ví dụ `explore_few`, `explore_taken`, `explore_forest`, `arrange_wild`, `arrange_bare`, `tray_koala`, `tray_tuna`, `tray_orchid` vừa nằm ở ô 1:1 vừa là lựa chọn 5:2, nên đều ở khoảng 1,15–1,5:1. `arrange_field` vừa là lựa chọn 5:2 ở bài 5 vừa là lựa chọn 4:5 ở bài 6, nên giữ 4:3.

**Ảnh khó (ticket mục Thảo luận):**

| Ảnh | Đã chọn |
| --- | --- |
| Đười ươi mẹ con | Mẹ ôm con trên thân cây trong rừng (Ellen Munro) |
| Tê tê bò | Tê tê Trung Hoa (*Manis pentadactyla*, có ở Việt Nam) bò trên lá khô ngoài tự nhiên, không tay người. Brief gợi ý tê tê Java nhưng không có ảnh hoang dã nào đủ rõ; `fact` nói chung về tê tê nên vẫn đúng loài |
| Tê tê cuộn tròn | Cùng loài, cuộn tròn trên lá rừng (Licheng Shih) |
| Hai lan hài | *Paphiopedilum lowii* vàng tím trên đá rêu (ô Học); lan hài trắng sọc xanh tía (thẻ) |
| Cá ngừ vây xanh | Đàn cá đang bơi, ảnh NOAA Greater Farallones (PD), đã cắt bỏ biểu tượng ở góc |
| Cây ngập mặn non | Hàng cây đước non đã bén rễ trên bãi bùn (JIRCAS), đã cắt bỏ viền phim và cọc đỏ |
| Dơi quả | Dơi quả Seychelles (*Pteropus*) treo trên cành, cầm quả chín |
| Đà điểu đầu mào | Loài phương nam trong rừng mưa, thấy rõ mào, cổ xanh, yếm đỏ |

Giọng hình: không xác, không lửa, không máy, không người làm chủ thể, không lồng. Rác chỉ vài món.

**Kiểm (chạy trên repo):** `images fetch` ba file: 0 lỗi. `images check` ba file: lệch khung 0, `image_small` 0, `image_reused` 0. Đã chạy `--larger` theo gợi ý của fetch: ba ảnh mượn (`q6` bài 4; `q3_beach`, `q5` bài 5) được tải bản Commons lớn hơn. Cache dùng chung nên ảnh ở bài gốc của chúng cũng đổi bytes ở lần build sau.

**Còn lại:**
- Hai ảnh iNaturalist (`explore_plants`, `tray_orchid`, CC BY 4.0 theo Openverse) chưa mở được trang gốc vì iNat chặn lệnh tải tự động. → tester mở tay `https://www.inaturalist.org/photos/287083730` và `.../206968022`.
- Ảnh `tray_orchid` vẫn còn lưới vườn mờ ở nền sau. Không phải lồng, nhưng là ảnh chụp trong vườn.
- Chưa xem trên iPhone các nhãn dài "Bị bắt, hái quá nhiều", "Birds drop seeds, new trees grow", "Cây non bản địa được trồng". Để ios-dev xem khi có gói.

- (designer 2, 04/12) → content-editor: ảnh hợp giấy phép không khớp từng chữ `alt`. Đề xuất sửa alt, không đổi khoá hình:
  - Bài 4 `explore_water`: ảnh có một chai → "A plastic bottle caught in the grass at the river's edge" · "Một chai nhựa mắc trong cỏ ở mép sông".
  - Bài 4 `explore_better`: chim đậu trên bờ dốc sát sông, không phải trên cành → "A kingfisher sitting beside a clear river" · "Chim bói cá đậu bên dòng sông trong".
  - Bài 4 `q3_muddy` (cả từ `pollution`): nước bùn tràn qua đất trống giữa ruộng → "Muddy water running off bare ground" · "Nước bùn chảy tràn từ đất trống".
  - Bài 4 `beaver_card`: ảnh không thấy đập → "A beaver swimming in its pond" · "Con hải ly bơi trong ao của nó". `fact` về đập vẫn giữ được.
  - Bài 4 `q3_litter`: ảnh là mẩu nhựa mắc trong lá ở mép suối, không phải vỏ lon → "A little rubbish caught at a stream's edge" · "Ít rác mắc ở mép suối".
  - Bài 6 `explore_seeds` (cả hình câu q3): dơi đang cầm quả, chưa cắn → "A fruit bat holding a fruit in a tree" · "Con dơi quả cầm một quả chín trên cây".
  - Bài 5 `explore_taken` (cả giỏ `tray_taken`, lựa chọn `q4_caught`): brief ghi tê tê Java, ảnh là tê tê Trung Hoa. Alt hiện tại vẫn đúng; ghi ở đây để biết.

## Tester (04/12, lượt 7 tiếp)

**Kết luận: CHƯA đạt — một lỗi ảnh phải sửa trước khi commit (giữ `in_progress`).** Mọi kiểm khác đều đạt; nội dung, pipeline và test máy không phải làm lại, chỉ đổi một ảnh rồi chạy lại `images fetch`/`build` cho bài 4.

**Lỗi 1 (chặn) · ảnh có nhãn hiệu đọc được · `content/images/discoverer/bao-ve-thien-nhien/con-nguoi-thay-doi-noi-song.json` khoá `learn.explore.explore_water`** (dùng lại ở `q1.q1_litter` và `vocab.litter`, tức 3 chỗ trong bài 4).
- Tái hiện: mở ảnh cache `content/.images/a187929016a2…jpg` (Flickr 49867094488, Ivan Radic, CC BY 2.0), phóng vùng chai.
- Mong đợi: ảnh không có logo hay nhãn hiệu, không chữ (luật ảnh Duy 9–10/11, ghi ở `docs/backlog/SK-033-real-images.md`; `note` của chính mục này ghi "không nhãn đọc được").
- Thực tế: chai nhựa còn nguyên nhãn sản phẩm cam–đen, đọc được chữ "PROTEIN" và một phần tên hãng, kèm hình quả trên nhãn. Ảnh phóng to: `scratchpad/tcheck/bottle-big.jpg`.
- Gợi ý sửa (designer): dùng hình giấy cắt chai đã có sẵn trong chính bài này (`q4_bank`, `q4_float`, `q4_sea` — chai xanh nhạt nắp chàm, không chữ), hoặc tìm ảnh chai trơn không nhãn; tiền lệ `discoverer/da-va-dat` `tray_bottle` cũng là hình vẽ vì lý do này. Alt "A plastic bottle caught in grass at the river's edge" giữ nguyên được.

**Lỗi 2 (UI chung của app, không riêng SK-098, không bắt sửa trong ticket này):** nhãn thẻ Chơi dài bị cắt trên iPhone 16.
- Ba nhãn designer nhờ xem: giỏ bài 5 `tray_taken` "TAKEN TOO MUCH" · "Bị bắt, hái quá nhiều" **đạt, đủ chữ hai dòng** (`t-shots/sk098-label-l5-tray_taken.png`); thẻ bài 6 `arrange_seeds` hiện "Birds drop seeds,…" và `arrange_saplings` hiện "Young native trees pl…" — **bị cắt** (`sk098-label-l6-arrange_seeds.png`, `sk098-label-l6-arrange_saplings.png`); trên băng thẻ còn thẻ thứ ba "Insects and birds c…" (`sk098-l6-00-bank.png`).
- Test không bắt được vì nhãn trợ năng vẫn đủ chữ (đúng như ios-dev đã lường).
- Nguồn: `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/ArrangeBoardView.swift:467` (`nameLines = 3`) với băng 5 thẻ trên màn 6,1". Cùng lỗi ở SK-105 bài 4 và ở chủ đề đã commit (`trai-dat-chuyen-dong` nhãn 45 ký tự). → pm mở ticket cho ios-dev/designer; content-editor có thể rút ba nhãn bài 6 còn ≤ ~22 ký tự để khỏi chờ.

**Tĩnh (chạy lại):**
- `validate --min-app-version 0.3.0 --topic-summary` 7 file: **0 lỗi**, 7 cảnh báo chỉ `md_needs_check` (58 dòng `[CẦN KIỂM]`); route 0; Chơi giỏ · cycle · row · axis · giỏ · row (4 dạng, 6/6 Chơi mới), bậc 1·1·2·2·3·4, dãy Quiz trùng 0, 0 cảnh báo cấp chủ đề (`multi_choice_correct_spread`, `topic_quiz_same_sequence` đạt). Log `scratchpad/t-val098.txt`.
- `images check content/images/discoverer/bao-ve-thien-nhien`: 6 file · **lệch khung 0 · image_small 0 · image_reused 0**.
- Giấy phép 80 mục ảnh: CC BY 2.0 (32), CC BY 3.0 (6), CC BY 2.5 (1), CC BY 4.0 (7), CC0 1.0 (12), PDM 1.0 (2), Public domain (20). **Không BY-SA, NC, ND**, không dấu hiệu AI; nguồn commons (63), flickr (15), iNaturalist (2).
- **Hai ảnh iNaturalist:** trang gốc `photos/287083730` và `photos/206968022` trả **HTTP 403** với mọi lệnh tải (iNat chặn máy), nên chưa mở được bằng trình duyệt. Đã đối chiếu bằng Openverse API: cả hai `license: by`, `license_version: 4.0`, tác giả khớp ("Lexi Amico", "Elaine Fieth"), `foreign_landing_url` đúng trang iNat. Đủ để tạm nhận; vẫn nên có người mở trang trước khi phát hành → ứng viên cho `docs/cho-duy.md` nếu pm muốn chắc.
- Giọng ảnh: không xác động vật, không lửa, không bẫy, không lồng, không người làm chủ thể trong mọi mục (kiểm `note` 80 mục + mở tay `explore_water`, `q3_litter`, `tray_orchid`, giỏ bài 5). `q3_litter` chỉ là mẩu rác trong lá khô, chữ trên vỏ không đọc được — đạt.
- Giọng chữ: không "tuyệt chủng/extinct", không câu doạ, không đổ lỗi cho bé; ô cuối và q5 bài 5 là chuyện loài quay về. Việt Nam chỉ ở `fact` bài 6 và `examples`, không ở tên bài (G5).
- Tên EN/VI 6 bài và `lesson_id` khớp từng chữ `content/syllabus.json` key `living-things-and-the-environment`.

**Máy (chung một lượt với SK-105, iPhone 16 `3E0435D8-…`):**
```
✔ SK098NatureUITests  3/3 passed (16:38:29 → 16:42:02)
✔ SK105ScientistTopic4UITests 3/3 · InfoPlist+MaterialIcon 14 · ContentPackTests passed
** TEST EXECUTE SUCCEEDED **  EXIT=0
```
- Chủ đề #14 mở trên bản đồ Discoverer, 6 dòng bài đúng tên syllabus, "Topic words · 24 words"; bài 5 chơi trọn hai giỏ cùng mở → Thưởng; bài 6 capstone `row` → Thưởng. Mọi bài decode (ContentPackTests, sàn 29 chủ đề / 202 bài). `xcrun simctl shutdown all` xong.

**Góp ý (không chặn):**
- `tray_orchid` thấy rõ lưới vườn và cọc sắt phía sau (`sk098-l5-01-baskets.png`) — không phải lồng, nhưng là ảnh trong vườn, hơi lệch với giọng "ngoài tự nhiên" của các thẻ còn lại.
- 58 dòng `[CẦN KIỂM]` và 62 clip VI còn cờ: tester đã ghi hộ vào `docs/cho-duy.md` mục 8 và 9.
- Lần sau: sau khi sửa ảnh `explore_water`, chỉ cần `images fetch` bài 4 + `build` lại rồi `build-for-testing`; ba test UI đã chạy đạt, không cần soạn lại.

## Tester (04/12, lượt 2)

**Kết luận: ĐẠT — nghiệm thu, `done`.** Lỗi chặn lượt trước (ảnh chai có nhãn hiệu) đã hết; nhãn thẻ bài 6 không còn bị cắt trên iPhone 16. Chạy một lượt test chung với SK-106 trên gói `c0db1e5d1c43`.

**Lỗi 1 lượt trước (ảnh chai) · đã sửa, đạt.**
- `content/images/discoverer/bao-ve-thien-nhien/con-nguoi-thay-doi-noi-song.json` khoá `learn.explore.explore_water` (dùng lại ở `q1.q1_litter`, `vocab.litter`): ảnh mới Flickr `52102838838` "Plastic bottle on the river bank", Ivan Radic, `crop` 0,8 bên trái → 818×681, hash `43ac4e693273`.
- Mở trang gốc Flickr 04/12 (HTTP 200): `"license":4` → **CC BY 2.0**, `ownerNsid` 26344495@N05 khớp tác giả.
- Xem ảnh cache: chai nhựa trong, nắp đỏ, **không nhãn, không chữ, không logo**, mắc trong cỏ khô sát mép nước; không người, không con vật. Alt "A plastic bottle caught in grass at the river's edge" vẫn đúng.
- Gói: ảnh mới có trong `pack.json` của chủ đề (3 chỗ dùng), ảnh cũ không còn.

**Lỗi 2 lượt trước (nhãn thẻ bị cắt) · đã sửa trong phạm vi chủ đề, đạt.**
- Ảnh `t2-shots/sk098-l6-00-bank.png` (iPhone 16, băng 5 thẻ bài 6): **cả năm nhãn hiện đủ ba dòng, không "…"** — "Insects and birds", "Birds drop seeds", "Owls and foxes", "Trees grow tall", "New native trees".
- Đo lại độ dài nhãn trong md: bài 6 EN 11–17 ký tự, VI 12–17; bài 4 `arrange_park` "Park with a pond" (16) · "Công viên có ao" (14). Đều dưới ngưỡng EN ≤ 18 của SK-116.
- `SK098NatureUITests.swift` đã đổi theo nhãn mới (dòng 75–78), `expectWhole` qua.

**Tĩnh (chạy lại trên repo hiện tại):**
- `validate content/discoverer/bao-ve-thien-nhien --min-app-version 0.3.0 --topic-summary`: **0 lỗi · 7 cảnh báo** chỉ `md_needs_check`; Chơi giỏ · cycle · row · axis · giỏ · row (4 dạng, 6/6 Chơi mới), bậc 1·1·2·2·3·4, dãy Quiz trùng 0, **0 cảnh báo cấp chủ đề** (`multi_choice_correct_spread`, `topic_quiz_same_sequence` đạt). Log scratchpad `t2-val098.txt`.
- `images check content/images/discoverer/bao-ve-thien-nhien`: 6 file · **lệch khung 0 · image_small 0 · image_reused 0**. Log `t2-imgchk098.txt`.
- Tên EN/VI 6 bài và 6 `lesson_id` khớp từng chữ `content/syllabus.json` khoá `living-things-and-the-environment` (so bằng script, 0 lệch).
- Mọi `image.brief` có đủ `image.alt.en` + `image.alt.vi`: 230/230.
- Xem lại 80 mục ảnh thật bằng bảng ảnh (`t2img/sk098_s_a*.jpg`): không nhãn hiệu, không chữ cháy trên ảnh, không xác, không lửa, không bẫy, không người làm chủ thể.
- Gói `c0db1e5d1c43` trong app: 30 chủ đề / 210 bài; chủ đề này version `596f6550a2eb`, 6 bài.

**Máy (một lượt duy nhất, iPhone 16 `3E0435D8-…`, gói `c0db1e5d1c43`):**
```
Test Case 'SK098NatureUITests testLesson5BasketsToReward'   passed (102.592 s)
Test Case 'SK098NatureUITests testLesson6ArrangeRowToReward' passed (85.597 s)
Test Case 'SK098NatureUITests testTopicOpensSixLessons'      passed (27.754 s)
InfoPlistTests 10 · MaterialIconTests 1 · ContentPackTests 15 ✔
** TEST EXECUTE SUCCEEDED **  EXIT=0
```
Chạy một lần, không chạy lại. `xcrun simctl shutdown all` xong, không máy nào còn bật. Log `t2-uitest.log`, ảnh `t2-shots/`.

**Góp ý (không chặn, không sửa lượt này):**
- `tray_orchid` và ảnh gấu trúc đỏ còn thấy lưới vườn/khung chuồng phía sau — vẫn lệch nhẹ giọng "ngoài tự nhiên"; để designer cân nhắc khi có ảnh thay.
- 58 dòng `[CẦN KIỂM]` và 62 clip VI còn cờ: đã ghi `docs/cho-duy.md` mục 8, 9 từ lượt trước.
