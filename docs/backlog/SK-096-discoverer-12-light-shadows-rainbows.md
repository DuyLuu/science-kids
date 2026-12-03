# SK-096 · Discoverer #12 *Ánh sáng, bóng và cầu vồng* (8 bài)

Trạng thái: done (tester nghiệm thu 03/12, lượt 7; còn nợ: dòng clip VI ở `cho-duy.md` mục 8, `[CẦN KIỂM]`) · Ngày: 2026-12-03 · Phụ trách: content-editor (`_topic.md`, 8 bài) → designer (ảnh, hình giấy cắt) → dev (ids, validate, images, tts, build) → ios-dev (test nghiệm thu) → tester · Tester: tester
Nguồn: `content/syllabus.json` ô Discoverer #12 (tên 8 bài theo danh mục); `syllabus.md` mục 4; [bản rà Discoverer 20/11](../discoverer-review-2026-11-20.md) mục 1 (G1–G5) và mục #12 nếu có; khuôn đã xong [SK-095](SK-095-discoverer-11-how-plants-live.md) (#11, chơi trọn, `cc3b191`) và `song-ho-va-vong-tuan-hoan-nuoc`; `content/TEMPLATE.md` hiện hành (Chơi theo giỏ hoặc `arrange_board`, `fact`, `## Lộ trình`, `thinking_tool`); `content/rules.json › discoverer`; chính sách hình.

## Mục tiêu
Bé Discoverer 7–9 tuổi hiểu nguồn sáng, ánh sáng đi thẳng, bóng hình thành và đổi theo nguồn sáng, phản chiếu, vật trong suốt/mờ/chắn sáng, cầu vồng và màu của ánh sáng; 8 bài chơi trọn trong app, có hình, có tiếng EN và VI; #12 trên bản đồ hết "Sắp có".

## Phạm vi
- content-editor: thư mục `content/discoverer/<slug>/` (đề xuất `anh-sang-bong-va-cau-vong`), `_topic.md` đủ mục như #11, 8 bài theo TEMPLATE, mỗi bài Chơi mới (giỏ hoặc `arrange_board` row/axis/stack/cycle; không `table`, `tree`, `groups`), `fact`, `thinking_tool`; bài cuối capstone bậc 4 bằng `arrange_board` (như #11 bài 9, đánh dấu capstone ở `## Lộ trình` của `_topic.md`, không ở frontmatter).
- An toàn: không bảo nhìn thẳng Mặt Trời, không laser, không gương vỡ/thuỷ tinh, không nến/lửa; đèn pin được.
- designer, dev, ios-dev, tester: như SK-095.

## Ngoài phạm vi
#13, #14; Chơi mới của 35 bài cũ.

## Tiêu chí nghiệm thu
- [x] 8/8 bài, tên EN/VI khớp từng chữ danh mục; `_topic.md` đủ mục.
- [x] `validate --min-app-version 0.3.0` 0 lỗi; `topic_route_missing` 0, `topic_route_mismatch` 0; 8/8 Chơi mới; `multi_choice_correct_spread` đạt.
- [x] Mọi câu và lựa chọn có hình hợp giấy phép; một câu một kiểu hình (toàn ảnh hoặc toàn hình vẽ); `image_small` 0; không ảnh AI.
- [ ] Clip EN + VI đủ; `check-pack` exit 0, ảnh lỗi 0; clip VI máy đánh dấu ghi `cho-duy.md` mục 8.
- [x] iPhone 16: #12 mở được, 2 bài chơi trọn tới Thưởng (một giỏ, một `arrange_board`); mọi bài decode được.

## Phụ thuộc
Không chặn bởi SK-103; pipeline chạy lần lượt với SK-103.

## Quyết định đã ghi
- (pm 03/12) Dùng lại quyết định của SK-095: chỉ dạng Chơi có renderer; capstone ở `_topic.md`; `color` theo giá trị hợp lệ của TEMPLATE; bộ thẻ mới (nếu có) cần ios-dev thêm khoá `collectible.set.<id>` theo mẫu "… cards" · "Thẻ …".
- (content-editor 03/12, nháp AI) Slug `anh-sang-bong-va-cau-vong`; `_topic.md` + 8 bài ở `content/discoverer/anh-sang-bong-va-cau-vong/`. Mọi `id:` để trống cho dev chạy `ids` (thứ tự: `_topic.md`, rồi bài 1 tới 8, vì Khởi động bài sau trỏ bài trước).
- (content-editor) Dạng Chơi và bậc: 1 `arrange_board/axis` (tối → sáng, bậc 1) · 2 giỏ hai (tự phát sáng / hắt ánh sáng, bậc 1) · 3 `stack` bốn tầng rừng mưa (bậc 2) · 4 giỏ ba (trong suốt / trong mờ / chắn sáng, bậc 2) · 5 `axis` cỡ bóng bướm đêm theo khoảng cách tới đèn pin, thẻ không vẽ bóng (bậc 2) · 6 `cycle` một ngày của cái cây, bốn nhãn mũi tên (bậc 3) · 7 giỏ hai (phản chiếu rõ / không rõ, bậc 3) · 8 `row` sáu ô, capstone bậc 4, không nhãn mũi tên. Hai bài liền nhau không trùng dạng; năm dạng trong chủ đề.
- (content-editor) Bộ thẻ mới `light_colour` "Light and colour cards" · "Thẻ ánh sáng và màu sắc"; tám thẻ, `moonbow_card` (bài 8) là `rare` duy nhất.
- (content-editor) Na nói đúng ở bài 3 và bài 6 (không liền nhau). `multi_choice` số đáp án đúng 1·2·3·2·1·3·2·1 (một: ba câu, hai: ba câu, ba: hai câu).
- (content-editor) An toàn: đèn pin chỉ ở bài 5, luôn nằm trên tảng đá chiếu vào vách hang, không tay cầm, không chiếu vào mắt. Bài 4 câu q4 đổi từ đèn pin sang nắng (giữ luật "đèn pin chỉ bài 5"). Không nhìn Mặt Trời (bài 2 ví dụ "never look straight at the Sun"; bài 8 dạy quay lưng về Mặt Trời); lăng kính chỉ là ảnh, không tay cầm. Không laser, lửa, nến, gương vỡ.
- (content-editor) G1–G5: chỉ nguồn sáng tự nhiên (không đèn điện, nến); ví dụ khắp thế giới (thảo nguyên, rừng mưa, sa mạc, Uyuni, thác lớn, vùng cực); gương chỉ một ô bài 7 (tên bài có "gương"), mèo con soi gương nguyên.
- (content-editor 03/12, lượt 6) Sửa brief/alt (alt EN ≤ 10 từ) theo ảnh designer đã chọn ở bài 1–8, kể cả mọi chỗ mượn cùng ảnh (bài 3 q5 mượn hang bài 1; bài 5/6/8 mượn `explore_block`, `explore_cloud`, `explore_opaque`, `q4_rainbow`; bài 7 `w2_firefly`). Chữ Spoken đổi để khớp ảnh: bài 3 `explore_corner` examples.1 (cáo sau khúc gỗ đổ) và q5 `feedback_true`; bài 5 q1 `hint`; bài 6 `q3_rock` label và q3 `explanation_wrong` (mấy hòn đá). Giữ `fact` thẻ ngày không bóng "near the equator" (Lahaina khoảng hai mươi mốt độ Bắc), thêm vào `[CẦN KIỂM]`; số La Mã trên đồng hồ mặt trời chấp nhận, chữ không nhắc.
- (content-editor 03/12, sau validate) Sửa `topic_quiz_same_sequence` bằng đổi dạng câu q1 (không đảo thứ tự, vì đảo khối phải đổi khoá `qN` mà file ảnh đang trỏ): bài 3 q1 và bài 6 q1 `single_choice` → `fill_blank_bank` (ô trống `straight`, `noon`; giữ khoá và ảnh ba thẻ), bài 8 q1 → `true_false` đáp án Đúng (bỏ ba lựa chọn, hình câu hỏi `explore_drops`). Dãy mới: SC·FB·MC·OS · SC·FB·MC·SC · FB·FB·MC·SC · SC·FB·MC·SC · SC·FB·MC·OS · FB·FB·MC·OS · SC·FB·MC·OS · TF·FB·MC·OS (đuôi TF·TF), không hai bài liền nhau trùng; DOK giữ 1·1·2·2·2·3; `multi_choice` không đổi. Kèm `alt_words_en` bài 5 `q4_gone`, `age_words_en` bài 6 `explore_sides` examples.1. → dev: file ảnh bài 8 bỏ `q1.q1_rain_sun/q1_sand/q1_clouds`, hình câu q1 nay là `explore_drops` (khung câu hỏi, không phải 5:2 lựa chọn); bài 3, 6 khoá `q1.*` giữ nguyên, kiểm khung ảnh thẻ từ nếu khác khung lựa chọn.
- (content-editor) Bài 8 Chơi: chuỗi đơn giản hoá "vào giọt → tách màu → dội ngược ra → tới mắt" (mức biết, không chữ "khúc xạ"); thứ tự màu dạy sáu màu đời thường, bỏ chàm; không nhắc cầu vồng phụ.

## Câu hỏi còn mở
—

## Thảo luận

- (content-editor 03/12 → dev) Chạy `ids` cho `_topic.md` rồi bài 1 tới 8; gắn syllabus #12; `validate --min-app-version 0.3.0` và `--key-points`. Chỗ có thể vướng luật: (a) bài 4 giỏ dùng ảnh mượn (`explore_fog`, `w1_stone`) thay ảnh ô Học để mỗi ảnh tối đa ba chỗ; (b) nhiều hình câu hỏi mượn ảnh bài khác và app ẩn (mọi lựa chọn có hình); nếu luật ảnh 11 tính cả hình ẩn thì báo, content-editor đổi; (c) key misconception `id` trống trong `_topic.md`.
- (content-editor 03/12 → ios-dev) Thêm khoá `collectible.set.light_colour`: EN "Light and colour cards", VI "Thẻ ánh sáng và màu sắc".
- (content-editor 03/12 → designer) Ảnh khó tìm hợp giấy phép (CC0/PD/CC BY, không AI, không người làm chủ thể, không tay):
  - Bài 1: cá hang mù không mắt (tránh ảnh bể có nhãn); cú bay đêm; khỉ lùn tarsier không bị người cầm.
  - Bài 2: đom đóm phơi sáng thật (không ghép); nấm phát sáng; sóng biển phát sáng; hang ấu trùng phát sáng.
  - Bài 3: cáo ló sau thân cây (thay chồn, nai được, sửa label/alt); cột nắng rọi vào hang; đốm nắng lưỡi liềm khi nhật thực không lộ bóng người (không có thì thay đốm tròn, báo content-editor sửa `fact`).
  - Bài 4: ếch thuỷ tinh chụp từ dưới; chuồn chuồn cánh trong; vách đá phấn.
  - Bài 5: bóng lạc đà chụp từ trên cao (nhiều ảnh có người cưỡi; thay hươu cao cổ được); diệc đen xoè cánh ô.
  - Bài 6: ngày không bóng không lộ người; đồng hồ mặt trời không chữ số đọc được.
  - Bài 7: mèo soi gương (không nhà tắm, không gương vỡ); mặt băng phản chiếu; Uyuni không người.
  - Bài 8: lăng kính không tay, không nhãn; cầu vồng đêm trăng; cầu vồng thật đỏ ngoài tím trong.
  - Giấy cắt mới: bài 1 (Mặt Trời–hoa–mắt ếch, năm hình), bài 3 (nền rừng bốn tầng 5:6; cú–chuột–tảng đá, bốn hình), bài 4 (dải nắng qua băng/lá/vỏ ốc, bốn hình), bài 5 (bướm đêm–đèn pin, năm hình; mây trôi, năm hình; ếch sát đèn pin), bài 6 (vòng cung Mặt Trời, hai phía bóng, nền ngày 5:6, bốn thẻ cây, năm hình q4), bài 7 (vịt đáp xuống hồ, năm hình), bài 8 (chuỗi thỏ–cầu vồng, sáu thẻ). Chi tiết ở "Ghi chú cho hoạ sĩ" từng bài và bảng giấy cắt của `_topic.md`.
- (content-editor 03/12 → pm, chuyên môn) `[CẦN KIỂM]` cần người có chuyên môn xem kỹ: chuỗi cầu vồng đơn giản hoá (bài 8); "sương mù là vật trong mờ" (bài 4); fact "âm thanh vòng qua góc dễ hơn ánh sáng" (bài 3, đơn giản hoá nhiễu xạ); fact mép bóng nét hơn khi vật sát vách (bài 5); tên VI "khỉ lùn", "ấu trùng phát sáng", "ếch thuỷ tinh", tên SGK "trong mờ", "chắn sáng". Nguồn `fact` đều "chưa mở", tester mở.
- ios-dev (03/12, lượt 6): thêm khoá `collectible.set.light_colour` EN "Light and colour cards" · VI "Thẻ ánh sáng và màu sắc" vào `Localizable.xcstrings`, mở rộng `InfoPlistTests.collectibleSetNames`; build-for-testing đạt, chưa chạy test → tester.
- designer (03/12, sau đổi dạng q1): bài 8 bỏ `q1.q1_rain_sun/q1_sand/q1_clouds`; hình câu `q1` là ảnh `explore_drops` (cùng credit) không crop, nguyên khung 4:3 của ảnh gốc 2592×1944 cho khung câu hỏi. Bài 3 `q1.*` đã vừa thẻ từ 1:1. Bài 6 `q1.q1_noon` (crop 5:2, lệch ×2,5) → `same_as learn.explore.explore_short` (crop vuông cùng ảnh). `images fetch` 0 lỗi; `images check` hai chủ đề trên repo: lệch khung 0 · image_small 0 · image_reused 0.
- dev (03/12, lượt 7): validate 9 file 0 lỗi (9 cảnh báo, chỉ `md_needs_check`); `images fetch` 0 lỗi. TTS EN 8/8 bài (866 clip khác nhau, 807 mới so với gói cũ), VI 8/8 bài (878 khác nhau, 822 mới; bài 3 chạy lại `--check-all` vì lượt trước ngắt giữa tự kiểm). Tự kiểm VI còn cờ **65** (64 mới), danh sách `content/.build/tts/vi-asr-flags-sk096.md`; đã `--recheck --max-variants 8` sáu chuỗi nổi nhất (tên chủ đề, câu hỏi lớn, tiêu đề bài 8, "cầu vồng", hai câu "óng ánh"): bốn chuỗi cầu vồng giờ máy nghe đúng 1/2 lượt, "óng ánh" vẫn "ống ánh". Nhóm cờ: "cầu vồng"→"cầu vòng" 23 (Whisper hay viết sai chính tả, cùng thanh huyền), "trong"→"trông/trồng" 16, "óng ánh"→"ống ánh" 4, "li ti"→"ly ti" 3, "sét loé"→"xét lué" 2, lẻ: "dung nham"→"dùng nhằm", "Ong"→"ông", "khứu"→"khứ", "sóng"→"sống", "muối"→"múi", "cúi"→"cuối", "tối om"→"tối ôm". Cảnh báo `loanword`: "Uyuni" (bài 7 `reward/collectible/name`, máy nghe "ioni") → content-editor cân nhắc viết "U-y-u-ni". → pm: ghi `cho-duy.md` mục 8 nhóm cờ cần người nghe (ưu tiên tên chủ đề "Ánh sáng, bóng và cầu vồng", "óng ánh", "dung nham"). Chủ đề `anh-sang-bong-va-cau-vong` version **`926c1f9238b1`**. Gói chung `content/.build/pack` **`content_version` `f454106ff4ce`** (200 file tts = 182 gói `3d5e5f925b61` + 18 file hai chủ đề, `--min-app-version 0.4.0`): exit 0 · **25 chủ đề, 175 bài** · asset 37736 (audio vi 17401, en 17030, ảnh 3305: 102 hình ghép, 1246 hình tự vẽ) · 58 Image chưa có ảnh (như cũ) · 1.209,6 MB · 941 cảnh báo (image_reused 379, image_small 48, key_point_picture 42, alt_words_en 22… như cũ). **check-pack: exit 0 · OK** · 37761 file khớp manifest (25 pack.json), 25/25 `brief` 0, **audio thiếu 0**, en 17030 / vi 17401 khớp, **3305 ảnh, lỗi 0**. Chủ đề khác đổi version: `he-mat-troi-va-trong-luc` `ba0803d731a3` → `ad36295ead02` (ảnh `reward.galactic_year` designer sửa theo SK-103); `co-the-cua-em` → `c7d56c2a3315`, `bau-troi-ngay-va-dem` → `961e90dd375b`, `song-ho-va-vong-tuan-hoan-nuoc` → `c7a89bf1daa0`: chỉ clip VI "cầu vồng" (dùng chung; tìm lại seed ra biến thể 6, máy nghe đúng 1/2 lượt thay vì 0/2, cache thay clip nên ba bài cũ chạy lại `tts --lang vi` từ cache, 0 clip mới). Build không đọc `syllabus.json` (md5 không đổi trong lúc build). `tts-vi/variants.json` +7721/−4 dòng so với HEAD (commit cùng ticket). Không còn tiến trình tts/build/check-pack chạy nền. → ios-dev: chạy lại build + test khi có slot simulator (gói tự nhúng).
- ios-dev (03/12, lượt 7) → tester: thêm `apps/ios/ScienceKidsUITests/SK096LightUITests.swift`: `testTopicOpensEightLessons` (Discoverer → `introduction-to-light-and-shadows` không "Sắp có", 8 dòng bài đúng thứ tự), `testLesson4BasketsToReward` (bài 4 *Vật nào cho ánh sáng đi qua?* `sort_into_groups`: mọi thẻ vào giỏ, quiz đúng, Tổng kết, Thưởng), `testLesson8ArrangeBoardToReward` (bài 8 capstone `arrange_board` `row`, kiểm q1 là `true_false`, tới Thưởng). `ContentPackTests` kiểm Discoverer #12 = 8 bài theo slug `anh-sang-bong-va-cau-vong`. Khoá `collectible.set.light_colour` đã có. Không đổi code app. `xcodegen generate` + `xcodebuild build-for-testing -scheme ScienceKids -destination 'generic/platform=iOS Simulator' -derivedDataPath …/scratchpad/l7-content-dd`: **TEST BUILD SUCCEEDED** (xctestrun 03/12 11:09; app nhúng gói `f454106ff4ce`). Chưa chạy test, chưa boot simulator; không còn xcodebuild nền. Lệnh test (chung với SK-103):
  ```sh
  cd apps/ios
  xcodebuild test-without-building \
    -xctestrun /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/l7-content-dd/Build/Products/ScienceKids_iphonesimulator18.4-arm64-x86_64.xctestrun \
    -destination 'id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
    -only-testing:ScienceKidsUITests/SK103ScientistTopic2UITests \
    -only-testing:ScienceKidsUITests/SK096LightUITests \
    -only-testing:ScienceKidsUITests/SK102ScientistTopic1UITests \
    -only-testing:ContentKitTests/ContentPackTests \
    -only-testing:ScienceKidsTests/InfoPlistTests
  xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA
  ```
  iPhone 16 `3E0435D8-…`, KHÔNG iPhone 16 Pro; một lượt. Tắt tiếng tự bật (`SKApp.make()`, SK-113). Ảnh ra file: thêm `TEST_RUNNER_SK_SHOT_DIR=<thư mục>` trước lệnh. `SK102ScientistTopic1UITests` có trong lệnh vì `play` của nó nay gọi `PackPlay.scientistToReward` (cùng thân, chỉ dời ra để SK-103 dùng chung); `SK101ScientistUITests` không đụng, không cần chạy. Dev build gói lại thì chạy lại `build-for-testing` cùng derivedData trước.

## Tester (03/12, lượt 7)

Gói nhúng `f454106ff4ce`, chủ đề này `926c1f9238b1`. Không chạy `build`/`tts`, không sửa code sản phẩm, không sửa test. Một lượt simulator duy nhất, iPhone 16 `3E0435D8-…` (không iPhone 16 Pro), chung lượt với SK-103; xong `xcrun simctl shutdown all` (0 máy booted, 0 xcodebuild).

**Pipeline chạy lại từ repo**
- `validate ../../content/discoverer/anh-sang-bong-va-cau-vong --min-app-version 0.3.0`: exit 0 · 9 file · **0 lỗi · 9 cảnh báo**, chỉ `md_needs_check` (65 chỗ `[CẦN KIỂM]`). **`topic_route_missing` 0, `topic_route_mismatch` 0**, không cảnh báo `multi_choice_correct_spread`. Log: `…/scratchpad/l7/validate-sk096.txt`.
- `images check ../../content/images/discoverer/anh-sang-bong-va-cau-vong …`: **lệch khung 0 · `image_small` 0 · `image_reused` 0**.
- `check-pack` (log dev): exit 0 · OK · **audio thiếu 0** · 3305 ảnh lỗi 0.

**Rà nội dung (script riêng trên gói)**
- 8/8 bài; tên EN/VI chủ đề và từng bài **khớp từng chữ** `content/syllabus.json` (`introduction-to-light-and-shadows`).
- Quiz: 6 câu/bài, DOK `1·1·2·2·2·3` (câu 1 DOK 1, không giảm), **đúng 1 câu misconception mỗi bài**, 3–4 lựa chọn (đúng Discoverer). `multi_choice` số đáp án đúng 1·2·3·2·1·3·2·1 — đúng quyết định, không số nào quá một nửa.
- Chơi: **8/8 bài có Chơi mới**, axis · giỏ · stack · giỏ · axis · cycle · giỏ · row (5 dạng, không hai bài liền nhau trùng), bậc 1·1·2·2·2·3·3·4, bài 8 capstone `row`.
- Song ngữ: 0 chuỗi thiếu `en`/`vi`; **318 hình đều có `alt.en` + `alt.vi`**, 0 alt EN quá 10 từ; 0 chỗ thiếu hình.
- Giấy phép (8 file chọn ảnh + 191 ảnh trong gói): `Science Kids` 57, `CC BY 2.0` 40, `CC0 1.0` 38, `Public domain` 23, `CC BY 4.0` 18, `CC BY 3.0` 13, `CC BY 2.5` 1, `CC BY 3.0 us` 1 — **không CC BY-SA, không NC/ND**, 0 mục thiếu tác giả/nguồn, 0 dấu hiệu ảnh AI (nguồn chỉ Wikimedia Commons, Openverse/Flickr, Openverse/iNaturalist).
- Một câu một kiểu hình: 0 câu lẫn ảnh với hình vẽ.
- An toàn: 0 chỗ "nhìn thẳng Mặt Trời" (bài 2 dạy ngược lại, bài 8 quay lưng về Mặt Trời); 0 laser, nến, lửa, gương vỡ; 0 câu bảo bé cầm hay chiếu đèn pin; không có bài an toàn/nghề/dụng cụ, 0 nhắc Việt Nam (G1–G5).

**Test trên máy (một lượt, iPhone 16, tắt tiếng)** — exit 0, `SK096LightUITests` **3/3 pass**: bản đồ Discoverer #12 không "Sắp có" + 8 dòng bài (26,8 s); bài 4 giỏ `sort_into_groups` chơi trọn tới Thưởng (98,7 s); bài 8 capstone `arrange_board` `row`, q1 `true_false`, tới Thưởng (83,5 s). Cùng lượt: `SK102` 5/5, `SK103` 3/3, `ContentPackTests` 15/15 (Discoverer #12 = 8 bài), `InfoPlistTests` 13/13 (có `collectible.set.light_colour`). Tổng **39 pass · 0 fail · 0 skip**. Log: `…/scratchpad/l7/testrun.log`.

**Góp ý (không chặn)**
1. `cho-duy.md` mục 8 **chưa có** dòng lượt 7: 65 clip VI còn cờ (`content/.build/tts/vi-asr-flags-sk096.md`), tiêu chí có yêu cầu → pm thêm (vùng của pm).
2. Quyết định "đèn pin chỉ ở bài 5" trên chữ: bài 6 Khởi động (`06-bong-doi-theo-gio.md:53–89`) dùng lại cảnh bướm đêm – đèn pin của bài 5 để ôn bài. Không ai cầm đèn, không chiếu vào mắt, nên tester coi là đạt; nếu content-editor muốn giữ luật theo đúng chữ thì nên ghi ngoại lệ "Khởi động ôn bài 5" vào `_topic.md`.
3. `docs/autopilot.md` dòng Discoverer #12 và Scientist #2 vẫn ghi "đang làm (lượt 6)" → pm cập nhật sau commit.

## Kết quả designer bài 1–4 (03/12)

**Đã làm** (designer, lượt 6; chưa commit):
- File chọn ảnh `content/images/discoverer/anh-sang-bong-va-cau-vong/{can-anh-sang-de-nhin-thay,nguon-sang-trong-tu-nhien,anh-sang-di-theo-duong-thang,vat-nao-cho-anh-sang-di-qua}.json` (39 · 42 · 38 · 42 mục; mọi câu và lựa chọn có hình; mỗi câu/bộ thẻ một kiểu hình).
- 19 hình giấy cắt style E (không nét, không gradient, không chữ; script tự chặn `stroke=`/`Gradient`/`<text`): kit `design/illustrations/anh-sang-bong-va-cau-vong/kit14.mjs`, `bai1.mjs` (explore_bounce, vocab.bounce, q4 + 4 thẻ chấm sáng), `bai2.mjs` (w2_window/dark/sun vẽ lại khung 5:2 từ thẻ một chậu của cay-song-the-nao bài 4, bản vuông lệch ×2,5), `bai3.mjs` (nền Chơi rừng mưa 4 tầng 5:6, q4 cú/đá/gỗ + 3 thẻ chuột 5:2), `bai4.mjs` (q4 dải nắng + 3 thẻ băng/lá/vỏ ốc 5:2). SVG ở `svg/`, JPEG ở `content/images/own/anh-sang-bong-va-cau-vong/` (cạnh dài ≤ 1024).
- Ảnh: chỉ CC0/PD/CC BY, credit + URL theo Commons extmetadata (`images fetch` kiểm lại giấy phép ở nguồn 03/12, 0 lỗi). Ảnh Commons gốc Flickr đã qua bước kiểm giấy phép Commons; một ảnh ngoài Commons: đom đóm iNaturalist 118530077 (CC0, đã mở trang gốc 03/12).
- Ảnh dùng chung khác crop thì chép nguyên credit, thêm crop riêng: q1_lake, q2_leaf, q4_firefly (bài 2), w2_earth, q1_drops (bài 3), w2_rain (bài 1), w2_drops, w2_sand, q3_tortoise (bài 4). Sửa chuỗi same_as hai bước: mưa → `nuoc-doi-dang/nong-len-lanh-di q2.q2_rain`; bài 4 q3_ice → thẳng bài 2 q3.q3_ice.

**Kiểm** (trên bản chép có `ids`, vì `id:` bài còn trống): `images check` 4 file: lệch khung 0, image_small 0, image_reused 0; xem bằng mắt mọi ảnh sau crop (q3_cave_beam không có người; tarsier, mèo, cáo, đom đóm đúng chỗ).

**Ảnh còn yếu:** đom đóm (tray_firefly, q4_firefly) hơi nhoè, chỉ rõ bụng sáng vàng; explore_bounced là bờ đá Bồ Đào Nha với mặt biển lấp lánh (Commons ít ảnh "nắng lấp lánh trên biển" sạch); q3 bài 2 rừng đêm rất tối (đúng ý nhưng mờ); tray_tortoise có góc hàng rào gỗ nhỏ ở mép phải.

**Brief/alt content-editor cần sửa cho khớp ảnh (→ content-editor):**
- Bài 1: explore_dim cú đậu trong bụi cỏ khô (không phải cành); q6 cú lợn bay lúc chạng vạng (không phải đêm); q1_soil đất đỏ nâu có một mầm nhỏ; q2_sticky mật ong nhỏ từ que múc xuống hũ (không phải tổ ong); q3_cave nhìn từ trong hang tối ra cửa hang xanh.
- Bài 2: tray_firefly / q4_firefly đom đóm đậu trên đá (không phải lá); q4_rainbow cầu vồng trên đồi khô, trời xám (không phải đồi cỏ xanh); explore_bounced bờ biển đá, nắng lấp lánh trên mặt biển.
- Bài 3: explore_corner cáo ló mặt dưới khúc gỗ đổ; q3_underwater cá nhám voi trong tia nắng (không phải đàn cá nhỏ); q3_cave_beam ảnh đen trắng; arrange_middle khỉ mũ trên cành tầng giữa.
- Bài 4: explore_opaque tảng đá tròn phủ địa y vàng giữa cỏ khô.

**Còn lại cho dev:** các bài 1–4 còn trống `id:`; chạy `ids` rồi `images fetch`/`check` trên repo (cache repo chưa có ảnh mới, tôi fetch vào cache scratchpad).

## Kết quả designer bài 5–8 (03/12)

**File:** `content/images/discoverer/anh-sang-bong-va-cau-vong/{bong-tu-dau-ra, bong-doi-theo-gio, mat-ho-guong-va-anh-sang-phan-chieu, cau-vong-anh-sang-co-nhieu-mau}.json` (38 + 39 + 42 + 41 mục); hình giấy cắt `design/illustrations/anh-sang-bong-va-cau-vong/{kit58, bai5–bai8, render58}.mjs` + `svg/`, JPEG ở `content/images/own/anh-sang-bong-va-cau-vong/` (37 hình: bài 5 11, bài 6 15, bài 7 5, bài 8 6). Xuất lại: `node design/illustrations/anh-sang-bong-va-cau-vong/render58.mjs --repo` từ gốc repo.

**Kiểm:** chạy trên bản chép có `id` trong scratchpad (repo còn trống `id`), cùng tám file của chủ đề: `images fetch` 0 lỗi; `images check` lệch khung 0 · image_small 0 · image_reused 0. Đã xem bằng mắt mọi ảnh sau crop. Flickr *Cattle at Dusk* và *Balos* kiểm trang gốc hôm nay: CC BY 2.0. Kiểm tay trước phát hành (CLI nhắc): iNaturalist 118530077 (đom đóm, của bài 2).

**Quyết định đã ghi (designer):**
- Ảnh mượn mà tỉ lệ không vừa chỗ dùng thì làm mục cắt riêng tại chỗ, giữ nguyên credit và `file_url` của chỗ gốc. Áp dụng cho: tray_trunk, tray_tortoise, q1_flower (vuông, cạnh 1080), q2_rain, tray_sand, q1_leaves, q4_rainbow, tray_firefly, tray_still_lake, explore_moss.
- Hai `same_as` đi hai bước được trỏ thẳng về chỗ gốc: `nuoc-doi-dang/nong-len-lanh-di q2_rain` và `nuoc-doi-dang/the-ran-long-va-khi tray_sand`.
- Bài 6 w1 (ba thẻ hang, khung 5:2): vẽ lại cảnh hang của bài 5 ở khổ 1024×410 thành ba file `bong-doi-theo-gio.w1.*`, không dùng lại thẻ 1:1. `alt` giữ nguyên.
- Ba ảnh câu hỏi dùng cắt 5:2 riêng của cùng file: explore_block → q1_block, explore_short → q1_noon, explore_drops → q1_rain_sun.

**Brief/alt cần content-editor sửa theo ảnh đã chọn** (→ content-editor):
- Bài 5:
  - explore_block: cây keo một mình giữa đồng khô, bóng vừa phải dưới tán.
  - explore_cloud: đồi nâu khô có mảng bóng mây, không phải đồi cỏ xanh.
- Bài 6:
  - explore_long, q2_length, từ length: cây một mình trên tuyết, bóng rất dài. Không có hươu cao cổ: ảnh hươu duy nhất ở Flickr là "Untitled", không qua được luật title CC BY.
  - q5: hai cây trên bãi cỏ công viên, bóng dài, không có sương giá.
  - zero_shadow_day_card: ki-ốt ở Lahaina giữa trưa, gần như không có bóng, không phải cột.
  - sundial: đồng hồ mặt trời có chữ số La Mã khắc trên mặt. Không tìm được ảnh hợp giấy phép mà không có số.
  - q3_rock: mấy hòn đá nhỏ trên bãi phẳng ở Balos.
  - q6: ngựa vằn trong vườn thú.
- Bài 7:
  - explore_everything: vách biển đá cát nhiều lớp.
  - w2_firefly ở khung 5:2: đom đóm hơi mờ trên đá. Ảnh gốc bài 2 vốn mờ; nếu muốn, bài 2 có thể thay ảnh.
- Bài 8:
  - explore_drops: cầu vồng trên đầm lầy.
  - q6: ngọn cây phủ tuyết trong sương nắng trắng.
