# SK-097 · Discoverer #13 *Âm thanh quanh ta* (Sounds in nature, 7 bài)

Trạng thái: done · Ngày: 2026-12-03 · Phụ trách: content-editor (`_topic.md`, 7 bài) → designer (ảnh, hình giấy cắt) → dev (ids, validate, images, tts, build) → ios-dev (test nghiệm thu) → tester · Tester: tester
Nguồn: `content/syllabus.json` khoá `introduction-to-sound` (Discoverer #13, tên 7 bài, `oak_lessons`); `syllabus.md` mục 4; [bản rà Discoverer 20/11](../discoverer-review-2026-11-20.md) mục 1 (G1–G5); khuôn đã xong [SK-095](SK-095-discoverer-11-how-plants-live.md) và [SK-096](SK-096-discoverer-12-light-shadows-rainbows.md); `content/TEMPLATE.md` hiện hành (Chơi theo giỏ hoặc `arrange_board`, `fact`, `## Lộ trình`, `thinking_tool`); `content/rules.json › discoverer`; chính sách hình.

## Mục tiêu
Bé Discoverer 7–9 tuổi hiểu âm thanh sinh ra từ rung động, đi qua không khí, nước, vật rắn tới tai, to/nhỏ theo độ mạnh và khoảng cách, cao/thấp, tiếng vọng và cách dơi, cá heo dùng tiếng vọng; 7 bài chơi trọn trong app, có hình, có tiếng EN và VI; #13 trên bản đồ hết "Sắp có".

## Phạm vi
- content-editor: thư mục `content/discoverer/am-thanh-quanh-ta/`, `_topic.md` đủ mục như #12, 7 bài theo TEMPLATE (tên EN/VI đúng từng chữ `syllabus.json`), mỗi bài Chơi mới (giỏ hoặc `arrange_board` row/axis/stack/cycle; không `table`, `tree`, `groups`), `fact`, `thinking_tool`; bài 7 capstone bậc 4 bằng `arrange_board` (đánh dấu ở `## Lộ trình`). Khởi động bài 1 có thể ôn #12 (ánh sáng đi thẳng, so với âm thanh).
- An toàn: không bảo hét to, không đập vật vào tai, không tai nghe âm lượng lớn, không chọc vật vào tai; tiếng sấm: dạy đếm giây, không ra ngoài khi có giông (nhắc ngắn, không thành bài an toàn theo G3).
- G1–G5: âm thanh trong tự nhiên (động vật, sấm, thác, gió, sóng, hang, núi); nhạc cụ, máy móc chỉ làm ví dụ phụ; ví dụ khắp thế giới.
- designer, dev, ios-dev, tester: như SK-096.

## Ngoài phạm vi
#14; Chơi mới của 35 bài cũ; tiếng động thật (ghi âm, hiệu ứng âm thanh) trong bài: app chỉ phát clip lời đọc ở GĐ này, bài dạy bằng hình và lời.

## Tiêu chí nghiệm thu
- [ ] 7/7 bài, tên EN/VI khớp từng chữ danh mục; `_topic.md` đủ mục.
- [ ] `validate --min-app-version 0.3.0` 0 lỗi; `topic_route_missing` 0, `topic_route_mismatch` 0; 7/7 Chơi mới; `multi_choice_correct_spread` đạt; `topic_quiz_same_sequence` 0.
- [ ] Mọi câu và lựa chọn có hình hợp giấy phép; một câu một kiểu hình (toàn ảnh hoặc toàn hình vẽ); `image_small` 0; `image_reused` 0; không ảnh AI; sóng âm vẽ giấy cắt không mũi tên, không chữ.
- [ ] Clip EN + VI đủ; `check-pack` exit 0, ảnh lỗi 0; clip VI máy đánh dấu ghi `cho-duy.md` mục 8.
- [ ] iPhone 16: #13 mở được, 2 bài chơi trọn tới Thưởng (một giỏ, một `arrange_board`); mọi bài decode được.

## Phụ thuộc
Không chặn bởi SK-096; pipeline chạy lần lượt sau SK-103, SK-096.

## Quyết định đã ghi
- (pm 03/12) Dùng lại quyết định của SK-095, SK-096: chỉ dạng Chơi có renderer; capstone ở `_topic.md`; `color` theo giá trị hợp lệ của TEMPLATE; sửa `topic_quiz_same_sequence` bằng đổi dạng câu, không đảo khối; bộ thẻ mới cần ios-dev thêm khoá `collectible.set.<id>` theo mẫu "… cards" · "Thẻ …".
- (pm 03/12) Slug `am-thanh-quanh-ta`. Mọi `id:` để trống cho dev chạy `ids`.
- (pm 03/12) Không thêm clip tiếng động: Discoverer học âm thanh bằng hình + lời (ví dụ "tiếng ếch trầm", "tiếng chim cao"). Lý do: thêm âm thanh thật cần nguồn ghi âm có giấy phép và renderer mới; để sau v1 nếu Duy muốn.
- (content-editor 03/12) Soạn `_topic.md` và 7 bài (nháp AI, mọi `id:` trống). **Chơi và bậc:** 1 giỏ (cánh rung · cổ họng rung) bậc 1 · 2 `row` 4 ô (ếch → tai thỏ) bậc 1 · 3 giỏ (qua nước · qua không khí) bậc 2 · 4 `axis` "Very loud → Very quiet" (hươu xa dần thác) bậc 2 · 5 giỏ (tiếng cao · tiếng thấp) bậc 3 · 6 `cycle` vòng săn mồi của dơi, 4 nhãn mũi tên, nền 5:6, bậc 3 · 7 `row` 6 ô (sói tru → vách → tiếng vọng về tai sói) **capstone bậc 4**, đánh dấu `capstone: true` ở `## Lộ trình`. Không hai bài liền nhau cùng dạng; không `table`, `tree`, `groups`. Lý do: giỏ cho bài phân loại, `row` cho chuỗi nhân quả, `axis` cho to/nhỏ theo khoảng cách, `cycle` cho vòng phát tiếng → nghe tiếng vọng → phát tiếp. **Bộ thẻ** `nature_sounds` "Nature sounds cards" · "Thẻ âm thanh thiên nhiên": ve sầu, chuột chũi vàng, tôm gõ mõ, khỉ rú, ếch coquí, chim dầu (common), cồn cát biết hát (**rare** duy nhất, bài 7). **`multi_choice`** số đáp án đúng 1·2·3·2·1·3·2 (một: hai câu, hai: ba câu, ba: hai câu). Dãy quiz q1–q4 không trùng giữa hai bài liền nhau. Na đúng ở bài 2 và 5. Đúng/Sai cả chủ đề 14 Đúng · 9 Sai. **An toàn:** không câu nào rủ hét, chọc vào tai, tai nghe, vào hang; bài 4 đúng một câu "hear thunder? Go inside with a grown-up." trong ví dụ ô Đếm giây, không quiz hỏi an toàn; nhạc cụ không làm ví dụ (chỉ "drum" làm động từ gõ kiến và so sánh ở hai thẻ). Từ vựng bài 7 đổi sang wall · soak up · fade (không lặp bounce, cave, cliff, canyon đã có ở chủ đề khác).
- (content-editor 03/12, lượt 7) sửa theo validate: **lỗi** `fact_words_en` bài 4 → "On still nights, wolf howls carry very far." (tám từ); `fact_numbers` bài 1 → "Bee wings beat many times in just one blink." (bỏ số, ghi chú `[CẦN KIỂM]` thêm cách quy đổi), bài 6 → "A bat can catch hundreds of insects each night." (VI đổi "Mỗi đêm, con dơi…" để không có "một"); `hint_reveals_answer` bài 2 q2 VI "chuyển … sang" thay "đi", bài 3 q3 → "Think of who you heard in the game." · "Em nhớ lại những tiếng em nghe trong trò chơi."; `age_words_en` bài 2 q3 đại bàng "This eagle flies high, far from the ground.", bài 6 q4 bỏ "one" ("then the middle"), bài 7 Mục tiêu "I can explain where echoes are loud or fade away." (mười từ); `alt_words_en` bài 4 `arrange_rock` "A deer on a rock near the falls", `arrange_forest` "A small deer at the forest edge, farther away"; alt muỗi/ếch đổi đồng loạt bốn chỗ (bài 5 `explore_speed`, q4, `vocab.pitch`; bài 6 w1) thành "Close rings by a mosquito, wide rings by a frog"; `vocab_item_uses_lesson_word` bỏ ngoặc term: bài 5 `high`, `low` (VI "cao", "thấp, trầm"), bài 7 `wall` (VI "vách đá", bảng từ `_topic.md` theo), bài 4 VI `loud` "to", `quiet` "nhỏ; yên lặng" cho TTS đọc gọn. Không đổi khoá hình, không đổi dòng `id:`. Chưa chạy validate (không có Bash): nhờ dev chạy lại.

- (content-editor 03/12, lượt 7, sau designer) Đồng ý mọi mục "→ content-editor" của designer 1 (bài 1–4) và designer 2 (bài 5–7); sửa brief, alt, ghi chú hình ở 7 bài (và các chỗ mượn ảnh ở bài khác trong chủ đề) cho khớp ảnh đã chọn. Không đổi khoá hình, không đổi dòng `id:`. **Đồng ý đề xuất hình câu q4** bài 1, 3, 4 dùng lại thẻ đầu (`q4_fly`, `q4_call`, `q4_flash`), đã sửa brief và alt; designer chỉ đổi `same_as`. Khung: bài 5 q4 ba ô 5:2, bài 6 q4 thẻ dọc 3:4; bài 7 `q4_snow` là ảnh riêng (bỏ "Dùng lại explore_soft"). **Alt EN đổi (≤ 10 từ, đổi đồng loạt ở mọi chỗ mượn):** muỗi "A mosquito resting on a smooth green surface" (bài 1 ba chỗ, bài 5 q3); ruồi "A fly on a green leaf"; cú "A barn owl flying low over bushes" (bài 1, 5, 6); ve sầu "A cicada with brown-veined wings on pine bark"; vượn "A gibbon swinging high in the rainforest" (bài 2 ba chỗ, bài 5 q2); đàn voi "A herd of elephants walking beside a river" (bài 2, 3 w1, 5 q1); gõ kiến "A woodpecker clinging to a branch with lichen" (bài 2, bài 7 hình q4); cá voi lưng gù "Two humpback whales swimming in blue water" (bài 3, bài 6 q3); chim cánh cụt "King penguins standing together on a snowy shore"; cá mú "A huge grouper fish beside an old shipwreck"; hải âu "A gull standing on a log in the water"; tôm gõ mõ "A shrimp with one huge claw beside a small fish"; `explore_far` bài 3 "A whale swimming in wide blue water" (bài 3, bài 4 w1); sói bài 4 "A tiny wolf howling in a wide, snowy valley" (bài 4, 5 w1, 7 q3); khỉ rú "Two howler monkeys sitting on a branch"; voi con "A baby elephant drinking milk from its mother"; chim non "Two baby birds sitting in a nest"; cá sấu "An alligator floating low in the water"; coquí "A small brown frog on a green leaf"; cá heo "Dolphins swimming under the sea" (bài 6, bài 7 w1); dơi `q1_bat` "Bats flying out of a cave at dusk"; yến "A swiftlet resting by its nest in a dark cave"; chim dầu "A reddish-brown oilbird resting on a rock ledge"; hang bài 7 "A big rock cave with a beam of sunlight"; rừng tuyết "Spruce trees covered in fresh snow", `q4_snow` "A forest of snowy trees in winter". `explore_count` bài 4 giữ alt (không nói tia chớp), brief ghi rõ ảnh không thấy chớp. **Chữ Spoken đã đổi (dev sinh lại clip):** bài 1 `01-am-thanh-sinh-ra-tu-rung-dong` Chơi `tray_fly` `label.en` "Housefly" → "Fly", `label.vi` "Con ruồi nhà" → "Con ruồi" (ảnh không ghi loài); bài 3 `03-am-thanh-duoi-nuoc` Chơi `tray_gull` `label.en` "Gull on the shore" → "Gull on a log", `label.vi` "Hải âu trên bờ" → "Hải âu trên khúc gỗ". `_topic.md` dòng Lộ trình bài 1 "ruồi nhà" → "ruồi". **Giữ chữ, có lý do:** câu chữ nói về tiếng kêu (vượn hót ở `examples`, q1 bài 2; `fact` sói tru đêm, khỉ rú, coquí "co-kee"; tag Ma-ri-a-na ở SK-104) là kiến thức về âm thanh mà ảnh tĩnh nào cũng không "thấy" được; hình câu q1 bài 2 app ẩn. Không ảnh nào sai ý khoa học; designer không cần tìm ảnh vượn khác.

## Câu hỏi còn mở
—

## Thảo luận

- (content-editor 03/12 → dev) Chạy `ids` theo thứ tự `_topic.md` rồi bài 1 tới 7; gắn `topic_id` và 7 `lesson_id` vào `content/syllabus.json` key `introduction-to-sound`; rồi `validate --min-app-version 0.3.0 --topic-summary` và `--key-points`. Chưa bài nào qua máy. Chỗ dễ lỗi: tên bài 6 có dấu ngoặc kép (`"nhìn"`), kiểm parser `## Tiêu đề` và TTS; key từ `soak_up` (term "soak up"); key từ `travel`, `solid` (bài 2), `high` (bài 5), `distance` (bài 4) đã có ở chủ đề khác (*Nước đi trong thân cây*, *Thể rắn, lỏng và khí*, Explorer *Đất liền và biển*, Scientist *To và xa cỡ nào*), báo nếu key từ vựng phải duy nhất toàn cục thì tôi đổi. TTS nghe thử tên khó: VI "ễnh ương", "chiêm chiếp", "píp píp", "cô-kí", "khỉ rú", "tôm gõ mõ", "chim dầu", "lách cách", "vọng đi vọng lại", "ù ù"; EN "coquí", "beluga", "swiftlet", "oilbird", "murky", "howler", "bullfrog", "co-kee".
- (content-editor 03/12 → designer) Hình giấy cắt mới (không mũi tên, không chữ, không số; vòng cung giấy mảnh là rung động; tiếng ra `vang_hoe`, tiếng vọng `cham`): bài 1 q4 (ong bốn khung), bài 2 Chơi (ếch → thỏ), bài 3 q4 (cá voi con → mẹ), bài 4 Chơi (hươu bốn khoảng cách, **không vòng cung**) và q4 (chớp → thỏ nghe sấm), bài 5 ô `explore_speed` (vòng sát/thưa) và q4 (ba cỡ ếch), bài 6 hai ô Học, nền Chơi 5:6, bốn thẻ vòng dơi, q4 (bướm đêm ba khoảng cách), bài 7 ô `explore_own` và sáu thẻ capstone (phân biệt bằng vị trí, màu, độ nhạt vòng cung). Danh sách đủ ở `_topic.md › Quy ước hình`. Ảnh khó tìm hợp giấy phép: thác Victoria (`fact` nói tên thác), ếch peeper đang kêu, voi mẹ và con, dơi bay đêm, dơi ăn quả mắt to, cá heo sông Amazon trong nước đục, chim yến bay trong hang, chim dầu, khỉ rú đang rú, ếch coquí, cồn cát đang chảy, rừng thông phủ tuyết, hang đá lớn không người không đèn. Ảnh có `fact` gắn loài thì phải đúng loài; không được thì báo tôi đổi `fact`.
- (content-editor 03/12 → ios-dev) Bộ thẻ mới `nature_sounds`: thêm khoá `collectible.set.nature_sounds`, EN "Nature sounds cards", VI "Thẻ âm thanh thiên nhiên". Thẻ `rare` duy nhất `singing_dunes_card` (bài 7).
- (content-editor 03/12 → pm) `[CẦN KIỂM]` cần người chuyên môn xác nhận, ghi giúp vào `cho-duy.md` nếu cần: thứ tự tiếng vọng vách đá > rừng lá > rừng tuyết (bài 7 q4; nếu chưa chắc tôi đổi mục giữa thành bãi cỏ thưa); "con vật nhỏ thường kêu cao" và voi con kêu cao hơn voi mẹ (bài 5); số lần đập cánh ong, muỗi (bài 1, 5); tên thác Victoria "khói biết gầm" (bài 4); cá heo tìm cá vùi dưới cát, bướm đêm nghe tiếng dơi và né (bài 6); tên VI "khỉ rú", "tôm gõ mõ", "chim dầu", "cồn cát biết hát". Mọi nguồn `fact` ghi "chưa mở", tester mở.
- (dev 03/12, lượt 7) Đã làm: `ids` theo thứ tự `_topic.md` → bài 1 → 7 (128 id mới); `content/syllabus.json` khoá `introduction-to-sound` gắn `topic_id` 9b368b10-b100-4266-abbc-9bb66f960084 và 7 `lesson_id`; tên EN/VI khớp từng chữ, kể cả bài 6 `Dơi và cá heo "nhìn" bằng âm thanh` (parser `## Tiêu đề` đọc nguyên dấu ngoặc kép, JSON escape đúng). `validate content/discoverer/am-thanh-quanh-ta --min-app-version 0.3.0 --topic-summary --key-points`: **1 lỗi · 23 cảnh báo**, 0 cảnh báo cấp chủ đề (Chơi 4 dạng, bậc 1·1·2·2·3·3·4, 0 cặp Quiz trùng); `--key-points` mọi ý chính ghép đúng ô (điểm ≥ 3). `validate content`: không dòng nào ở `syllabus.json`. Chưa chạy `images`, `tts`, `build`, `check-pack`.
  Trả lời content-editor: **key từ vựng không phải duy nhất toàn cục**, chỉ duy nhất trong một bài. Danh tính toàn cục là `id` (UUID); content-schema, app (vocab, `term_keys`, `{key}` in đậm) và đường dẫn audio đều tra key trong phạm vi bài. Đã có tiền lệ `travel`, `solid`, `high`, `distance`, `wall` trùng giữa các chủ đề đã phát hành. Giữ `travel`, `solid`, `high`, `distance`, `soak_up`. TTS câu có ngoặc kép: lượt này không chạy tts (dev khác đang chạy); câu VI có ngoặc kép đã qua tts ở SK-102 (`he-mat-troi-va-trong-luc/07-mat-troi-o-giua`), sẽ nghe lại khi chạy tts SK-097.
- (dev 03/12, lượt 7) → content-editor: lỗi và cảnh báo thuộc chữ (dev không sửa bài). Mã · file:dòng · gợi ý.
  - **LỖI** `fact_words_en` · `04-to-va-nho-gan-va-xa.md:151` (`fact.en` 11 từ, discoverer tối đa 10: "On still nights, wolf howls can be heard very far away.") · bỏ "very" (10 từ) hoặc "On still nights, wolf howls carry very far." Chặn `build`.
  - `fact_numbers` · `01-am-thanh-sinh-ra-tu-rung-dong.md:178` ("over two hundred times each second", số > 100 bài chưa dạy) · so với vật quen thay số, vd "Bee wings beat so fast that we only see a blur." hoặc "…faster than you can blink".
  - `fact_numbers` · `06-doi-va-ca-heo-nhin-bang-am-thanh.md:151` ("One bat … hundreds of insects", 2 số, tối đa 1) · "A bat can catch hundreds of insects each night."
  - `hint_reveals_answer` · `02-am-thanh-di-toi-tai.md:343` (q2 `hint.vi` có "đi", trùng đáp án) · gợi ý không dùng động từ "đi", vd "Âm thanh từ con ếch tới tai thỏ. Từ nào nói điều đó?" (kiểm đáp án VI của q2 rồi chọn chữ tránh trùng).
  - `hint_reveals_answer` · `03-am-thanh-duoi-nuoc.md:414` (EN) và `:415` (VI) (q3 gợi ý nhắc "reef fish" · "cá rạn san hô" là đáp án đúng) · trỏ tới cách nghĩ, vd "Think of who you heard in the game." · "Em nhớ lại những tiếng em nghe trong trò chơi."
  - `age_words_en` · `02-am-thanh-di-toi-tai.md:414` (q3 feedback lựa chọn 3, 11 từ) · "This eagle is high in the air, far from land." hoặc bỏ "in the air".
  - `age_words_en` · `06-doi-va-ca-heo-nhin-bang-am-thanh.md:457` (q4 `explanation_wrong.en` 11 từ) · "Near moth first, then the middle, then the far one."
  - `age_words_en` · `07-tieng-vong-trong-hang-va-trong-nui.md:20` (`objective.en` 11 từ) · "I can tell where echoes are strong and where they fade." vẫn 11; gợi ý "I can explain where echoes are loud or fade away." (10).
  - `alt_words_en` · `04-to-va-nho-gan-va-xa.md:269` (`arrange_rock`, 11 từ) và `:278` (`arrange_forest`, 11 từ) · vd "A deer on a rock away from the falls" (9) và "A deer at the forest edge, away from the falls" (10); hai alt nên khác nhau đủ để phân biệt thẻ.
  - `alt_words_en` · cùng một alt "Close sound rings by a mosquito, wide rings by a frog" (11 từ) ở `05-am-cao-va-am-thap.md:173` (`explore_speed`), `:467` (q4), `:590` (`vocab.pitch`), `06-doi-va-ca-heo-nhin-bang-am-thanh.md:52` (w1) · sửa một lần cho cả bốn, vd "Close rings by a mosquito, wide rings by a frog" (10).
  - `vocab_item_uses_lesson_word` · `05-am-cao-va-am-thap.md:321` (q1 chỗ trống "low"; từ core ghi `term.en: low (sound)`, `high (sound)` nên máy so cả "(sound)" và không khớp) · bỏ ngoặc trong `term.en` (`low`, `high`; nghĩa "âm" đã nằm trong `term.vi` và `example`), cũng đỡ cho TTS và thẻ Từ mới đọc "low sound". Tương tự xem lại `07-…:531` `term.en: wall (of rock)` (chưa gây cảnh báo). Nếu content-editor muốn giữ ngoặc, ghi lại → dev cho validator bỏ phần trong ngoặc khi so.
  - `md_needs_check` · 8 file, 63 dòng `[CẦN KIỂM]` (`_topic.md` 10, bài 1 7, bài 2 7, bài 3 9, bài 4 6, bài 5 8, bài 6 9, bài 7 7) · chờ người duyệt chuyên môn; chặn phát hành, không chặn build thử.
- (designer 1 03/12 → designer 2) Kit chung đã sẵn: `design/illustrations/am-thanh-quanh-ta/kit14.mjs` (import từ `./kit14.mjs`). Có: khung `SQ`/`CARD`/`Q43`/`R52`/`R45`/`BG56`; màu `K` (đêm, giông, ao, biển, thác, thỏ, hươu, ong); `doc()` (thêm bộ lọc `paperDeep` cho nền đêm); **`soundRings({cx, cy, dir|toward, span, r0, n, gap, w, tone: "out"|"echo", fade: [đầu, cuối], both})`** (vòng cung giấy mảnh bo đầu, không mũi tên; `out` = vàng hoè, `echo` = chàm lót giấy sáng), **`VIBE.fast/normal/slow`** (rung nhanh: vòng mảnh sát; chậm: dày thưa; trải `...VIBE.fast` vào soundRings), `ringsAlong(A, B, {from, to, n})` (vòng đang đi giữa đường), `wingBlur`, `nightSky`, `crescent`, `stormCloud`, `bolt`, `lilyPad`, `callingFrog` (ếch + túi kêu, trả `sac`), `rabbit` (trả `ear`), `deer`, `waterfall`, `pine`, tái xuất `frog`/`owl`/`rock`/`branch`/`whaleSide`/`cloud`/`taperRibbon`; `run(jobs, label)` xuất SVG vào `svg/`, JPEG vào `content/images/own/am-thanh-quanh-ta/` với `--repo`, tự chặn `stroke=`/`Gradient`/`<text`/`marker`. Thêm hàm thì thêm ở cuối file, không đổi chữ ký hàm có sẵn; dơi, bướm đêm, sói, vách đá vẽ trong `bai5–7.mjs` của bạn (hoặc `kit57.mjs`).
- ios-dev (03/12, lượt 7): đã thêm khoá bộ thẻ `collectible.set.nature_sounds` (EN "Nature sounds cards" · VI "Thẻ âm thanh thiên nhiên") vào `Localizable.xcstrings` và `InfoPlistTests.collectibleSetNames`. Content-editor dùng đúng `collectible_set: nature_sounds`. Test chạy trong lệnh ở SK-103 (`ScienceKidsTests/InfoPlistTests`).
- (designer 1 03/12 → content-editor) Có vài brief/alt bài 1–4 lệch ảnh đã chọn. Tôi không sửa `.md`; xin sửa câu chữ, khoá giữ nguyên:
  - Bài 1:
    - `tray_mosquito` (cũng dùng cho q2 và `vocab.buzz`): muỗi Culex đực đậu trên mặt nhẵn màu xanh, không phải trên lá.
    - `tray_fly`: ảnh không ghi loài, nên alt chỉ nên nói "a fly".
    - `q3_owl`: cú bay trên bụi cây chứ không phải đồng cỏ lúc chạng vạng.
    - `cicada_card`: ve sầu Cicada orni đậu trên vỏ thông, cánh có gân nâu.
    - `w2_beam`: ảnh cắt từ q3_cave_beam là ảnh đen trắng.
  - Bài 2:
    - `explore_air` (cũng dùng cho `vocab.travel` và q1): vượn đang đu trên cây, ngậm miệng, không hót.
    - `explore_ground`: đàn voi đi bên sông.
    - `explore_wood`: gõ kiến bám cành có địa y, mỏ không chạm vỏ cây.
    - `explore_ears`: cáo fennec đứng trên đất đá, không phải trên cát.
    - `q4_tortoise`: rùa trên nền đất, không phải trên cỏ.
  - Bài 3:
    - `explore_whale`: cá voi bơi chếch, có thêm một con thứ hai, không chúc đầu xuống.
    - `explore_above` (cũng dùng cho `tray_air` và `vocab.call`): đàn chim cánh cụt vua trên bờ tuyết, không đang kêu.
    - `tray_grouper`: cá mú đứng cạnh xác tàu và cành.
    - `tray_gull`: mòng biển đậu trên khúc gỗ giữa nước.
    - `snapping_shrimp_card`: tôm gõ nằm cạnh một con cá bống.
    - `explore_far`: cá voi trong ảnh cỡ vừa, không bé xíu.
  - Bài 4:
    - `explore_far`: con sói bé xíu trong thung lũng tuyết, chụp ban ngày, không phải chạng vạng.
    - `explore_count`: ảnh không thấy tia chớp.
    - `howler_monkey_card`: hai con khỉ rú đang ngồi, ngậm miệng.
  - Hình câu q4 ở bài 1, 3 và 4 là ảnh (app ẩn đi vì các lựa chọn đều có hình), còn các thẻ là giấy cắt. Đề xuất đổi brief câu để dùng lại thẻ đầu (`q4_fly`, `q4_call`, `q4_flash`); nếu đổi, designer chỉ cần đổi `same_as`.
  - Fact gắn loài (chuột chũi vàng, thác Victoria, ve sầu, tôm gõ, khỉ rú): ảnh đều đúng loài, không cần đổi `fact`.

- (designer 2 03/12 → content-editor) Một số brief hoặc alt ở bài 5–7 không khớp ảnh đã chọn. Tôi không sửa `.md`; nhờ content-editor sửa câu chữ, khoá giữ nguyên.
  - Bài 5:
    - `coqui_card`: ếch coquí đúng loài nhưng không đang kêu. Gợi ý alt "A small brown frog on a green leaf".
    - `explore_rumble`: voi con đang bú mẹ.
    - `tray_nestlings`: hai chim con sáo đất (fieldfare) trong tổ.
    - `tray_alligator` và `q2_alligator`: cá sấu nổi thấp, đầu áp sát mặt nước, không há miệng.
    - Lựa chọn q4 (`q4_big`, `q4_middle`, `q4_tiny`): brief ghi thẻ vuông 1:1, nhưng câu có ba lựa chọn nên app dùng ô 5:2. Tôi vẽ khổ 1024×410; xin sửa brief thành "khung 5:2".
  - Bài 6:
    - `explore_dolphin`: ảnh có ba con cá heo. Gợi ý "Dolphins swimming under the sea".
    - `q1_bat`: đàn dơi bay ra trên vách đá ở cửa hang lúc chạng vạng.
    - `q3_swiftlet`: chim yến đậu cạnh tổ trong hang tối, không đang bay.
    - `oilbird_card`: chim dầu đậu trên gờ đá.
    - Lựa chọn q4 xếp dọc: brief ghi 0.72:1, tôi vẽ 768×1024 (3:4) theo khung CARD.
  - Bài 7:
    - `explore_cave`: hang ống dung nham có tia nắng chiếu vào (Sentinel Cave), không phải hang đá vôi có nhũ.
    - `explore_cliffs`: cảnh thung lũng Yosemite, có cây.
    - `explore_soft`: rừng vân sam trong tuyết rơi (Denali).
    - `q4_snow`: nay là một ảnh riêng (rừng gần lối vào Denali), không dùng lại `explore_soft` nữa, để tránh một ảnh xuất hiện hai lần trong cùng lượt quiz cùng `q2_fade`. Xin bỏ câu "Dùng lại explore_soft" trong brief.
    - `q4_rock`: vách đá dựng trơ trụi ở hẻm Santa Elena.
- (designer 2 03/12 → designer 1) `q3_eagle` ở bài 1 là ảnh dọc, còn ô `q1` bài 6 khổ 5:2. Vì vậy tôi tạo mục crop riêng `q1_eagle` (giữ nguyên credit) chứ không dùng `same_as`. Bạn không cần sửa gì.
- designer (03/12, lượt 7, sửa nhỏ): hình câu q4 bài 1, 3, 4 trong file chọn ảnh đổi thành `same_as` một bước tới thẻ đầu (`q4.q4_fly`, `q4.q4_call`, `q4.q4_flash`, đều là mục `own` 768×1024, cùng khung với bốn thẻ), bỏ ảnh mượn cũ (`tray_sunflower`, `explore_migrate`, `explore_lightning`). Bài 5 q4 (ba ô 1024×410 ≈ 5:2), bài 6 q4 (thẻ 768×1024 = 3:4) và bài 7 `q4_snow` (ảnh riêng Denali, crop 1:1) đã khớp brief mới, không phải sửa. `images fetch` chủ đề: 0 lỗi; `images check`: lệch khung 0 · image_small 0 · image_reused 0.
- dev (03/12, lượt 7, pipeline): `ids` không còn id trống. `validate --min-app-version 0.3.0 --topic-summary --key-points` 8 file: **0 lỗi**, 8 cảnh báo, chỉ `md_needs_check` (`_topic.md` 10, bài 1 7, bài 2 7, bài 3 9, bài 4 6, bài 5 8, bài 6 9, bài 7 7 dòng [CẦN KIỂM]); route 0 (`topic_route_missing` 0, `topic_route_mismatch` 0), Chơi giỏ · row · giỏ · axis · giỏ · cycle · row (4 dạng, 7/7 có Chơi), bậc 1·1·2·2·3·3·4, dãy Quiz trùng 0 (`topic_quiz_same_sequence` 0), 0 cảnh báo cấp chủ đề; `--key-points` mọi ý chính ghép được ô Học ≥ 3 từ chung, không `key_point_picture`. `import` 0 lỗi. TTS EN 7/7 bài (774 clip khác nhau, 720 mới so với gói `f454106ff4ce`), VI 7/7 bài (776 khác nhau, 715 mới). Tự kiểm VI còn cờ **90** (84 mới), danh sách `content/.build/tts/vi-asr-flags-sk097.md`; đã `--recheck --max-variants 8` 17 chuỗi ngắn: sạch sau thử: "cá sấu Mỹ", "hang lớn", "Thỏ nghe tiếng sấm", "Thỏ thấy tia chớp", "Dính là cảm giác khi chạm, như mật ong."; vẫn cờ: nhãn "to" (máy nghe "trâu" cả 9 seed), "Ễnh ương"→"ảnh ương", "Con muỗi"→"con mũi", "Chim ruồi"/"Con ruồi"→"rùi", "Ong …"→"ông …" (1/2 lượt đúng), "Ếch coquí"→"co quý", "Chuột chũi vàng"→"chuỗi", "Cổ họng rung" (1/2 đúng). → content-editor (không chặn): nhãn một âm tiết "to" dễ nghe nhầm, cân nhắc "tiếng to"; "Ong bay tới" → "Con ong bay tới". → pm: ghi `cho-duy.md` nhóm cần người nghe: "to", "ễnh ương", "muỗi", "ruồi", "coquí". `images fetch` + `images check` (7 file, cache repo, sau khi designer đổi `same_as` q4 bài 1, 3, 4): 0 lỗi · lệch khung 0 · image_small 0 · image_reused 0. Chủ đề `am-thanh-quanh-ta` version **`c53b1b5b92e7`**. Gói chung `content/.build/pack` **`content_version` `4bf4fcdeb163`** (216 file tts = 200 file gói `f454106ff4ce` + 16 file hai chủ đề SK-104, SK-097; `--min-app-version 0.4.0`): build exit 0 · **27 chủ đề, 189 bài** · asset 41137 (audio vi 18922, en 18551, ảnh 3664: 104 hình ghép, 1491 hình tự vẽ) · 58 Image chưa có ảnh (như cũ) · 1.331 MB · cảnh báo build image_reused 379, image_small 48, key_point_picture 42, alt_words_en 22 (như gói trước); hai chủ đề mới chỉ thêm 1 (`image_brief_keywords` bài 7 SK-104). **check-pack: exit 0 · OK** · 41164 file khớp manifest (27 pack.json), 27/27 `brief` 0, **audio thiếu 0**, en 18551 / vi 18922 khớp, **3664 ảnh, lỗi 0**. **Chủ đề cũ đổi version (không đổi chữ):** (a) clip VI "mác-ma" dùng chung với `be-mat-trai-dat` bài 4, 5 và `da-va-dat` bài 4: `--recheck` chọn biến thể 2, cache thay clip nên ba bài cũ chạy lại `tts --lang vi` từ cache (0 clip mới, chỉ đổi `audio.vi` của "mác-ma"); (b) mục ảnh dùng chung nguồn và crop (Blue Marble, rặng quạt biển NOAA, hồ Superior đóng băng, thác Kleanza, cúc áo gỗ, bờ sông sạt, hố Barringer) được fetch lại sáng 03/12 trên cache repo nên file JPEG mới (cùng ảnh, cùng tỉ lệ khung; quạt biển 1024 → 960 px): `be-mat-trai-dat` → `72e80c793c3e`, `da-va-dat` → `6f8cb265e99c`, `he-mat-troi` → `d5aaa9ec35fc`, `khung-long` → `4ffc2833915c`, `ho-hap` → `d150cc4c8432`, `dai-duong` → `a88a0b649724`, `nuoc-doi-dang` → `5f9241dde352`, `song-ho-va-vong-tuan-hoan-nuoc` → `29718c0339ce`, `sinh-vat-song-o-dau` → `1d82dae23731`, `he-mat-troi-va-trong-luc` → `a2f874c387af`. **Sửa cơ học (→ designer, biết để giữ):** build báo 11 lỗi "đổi nguồn hoặc giấy phép sau lần fetch trước" vì cùng một ảnh nguồn + crop có hai `credit.title` khác nhau giữa các file chọn ảnh (cache giữ một bản). Đã đổi title cho khớp file cũ: `content/images/discoverer/am-thanh-quanh-ta/am-thanh-duoi-nuoc.json` "Sea fans coral reef Pagan 2022" → "Sea fans on a coral reef"; `content/images/scientist/trai-dat-chuyen-dong/cac-mang-troi-cham.json` "The Earth seen from Apollo 17" → "The Blue Marble" (tác giả, giấy phép, URL giữ nguyên), rồi `images fetch` lại 10 thư mục liên quan, 0 lỗi. Lần sau mượn ảnh đã có thì chép nguyên `title` của mục cũ. Không xcodebuild, không simulator, không commit, không production; không còn tiến trình tts/build nền.
- ios-dev (03/12, lượt 7) → tester: thêm `apps/ios/ScienceKidsUITests/SK097SoundsUITests.swift`: `testTopicOpensSevenLessons` (Trang chủ → Discoverer → `introduction-to-sound` không "Sắp có", 7 dòng bài đúng tên syllabus), `testLesson1BasketsToReward` (bài 1 Âm thanh sinh ra từ rung động: hai giỏ `tray_throat`/`tray_wings` cùng mở, mọi thẻ vào giỏ, quiz đúng (q4 `order_sequence`), Tổng kết, Thưởng), `testLesson7ArrangeRowToReward` (bài 7 capstone `row`, kiểm ô đúng ngay lần đầu, q1 `true_false`, Thưởng). `ContentPackTests`: `am-thanh-quanh-ta` = 7 bài. Khoá `collectible.set.nature_sounds` đã có từ lượt trước. `xcodegen generate` + `sysctl vm.swapusage` (5,7/7 GB) + `xcodebuild build-for-testing -scheme ScienceKids -destination 'platform=iOS Simulator,id=3E0435D8-…' -derivedDataPath …/scratchpad/l7b-dd`: **TEST BUILD SUCCEEDED** (exit 0); app nhúng gói `4bf4fcdeb163` (27 pack.json), có `Material-rubber_band` trong Assets.car, khoá `collectible.set.climates`/`nature_keepers` trong `vi.lproj`. Chưa chạy test, chưa boot simulator (máy vẫn Shutdown); không còn xcodebuild nền. Không đổi code app. Lệnh test cho tester (chung SK-104 + SK-097):
  ```sh
  cd apps/ios
  xcodebuild test-without-building \
    -xctestrun /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/l7b-dd/Build/Products/ScienceKids_iphonesimulator18.4-arm64.xctestrun \
    -destination 'id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' \
    -only-testing:ScienceKidsUITests/SK104ScientistTopic3UITests \
    -only-testing:ScienceKidsUITests/SK097SoundsUITests \
    -only-testing:ContentKitTests/ContentPackTests \
    -only-testing:ScienceKidsTests/InfoPlistTests \
    -only-testing:ScienceKidsTests/MaterialIconTests
  xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA
  ```
  iPhone 16 `3E0435D8-…`, KHÔNG iPhone 16 Pro; một lượt cho cả SK-104 và SK-097. Tắt tiếng tự bật (`SKApp.make()`, SK-113). Ảnh ra file: thêm `TEST_RUNNER_SK_SHOT_DIR=<thư mục>` trước lệnh. Dev build gói lại thì chạy lại `build-for-testing` cùng derivedData trước.

## Kết quả designer bài 1–4 (03/12)

**Kit chung** `design/illustrations/am-thanh-quanh-ta/kit14.mjs`
- Vòng cung giấy mảnh: tiếng phát ra màu vàng hoè, tiếng vọng màu chàm có lớp giấy lót.
- Độ thưa của vòng theo `VIBE` (fast, normal, slow); vòng nhạt dần khi xa nguồn.
- Có sẵn các nhân vật và cảnh: ếch kêu, thỏ (tai và hướng nhìn), hươu, thác nước, mây giông, tia chớp, trời đêm, lá súng, thông.
- Script `run` dùng chung với `--repo`.

**Hình giấy cắt:** 20 JPEG trong `content/images/own/am-thanh-quanh-ta/`, SVG trong `design/illustrations/am-thanh-quanh-ta/svg/`.
- Bài 1 (`bai1.mjs`): câu q4 `fly`, `hover`, `land`, `still`. Ong và hoa vàng; cánh nhòe đi cùng vòng cung; khi ong đậu thì không còn vòng.
- Bài 2 (`bai2.mjs`): Chơi `arrange_throat`, `arrange_air`, `arrange_spread`, `arrange_ear`. Ao đêm, ếch, thỏ.
- Bài 3 (`bai3.mjs`): câu q4 `call`, `travel`, `hear`, `swim`. Cá voi mẹ và con dưới nước.
- Bài 4 (`bai4.mjs`):
  - Chơi `arrange_beside`, `arrange_rock`, `arrange_forest`, `arrange_hill`: con hươu ở bốn khoảng cách tới thác, cố ý không vẽ vòng cung để bé tự suy độ to từ khoảng cách.
  - Câu q4 `flash`, `see`, `travel`, `hear`: giông và thỏ. Tia chớp và vòng cung không bao giờ ở cùng một khung.

**File chọn ảnh:** `content/images/discoverer/am-thanh-quanh-ta/` có 4 file (bài 1–4). Mọi khoá ảnh đều có mục.
- Tổng cộng 83 ảnh khác nhau và 21 hình tự vẽ.
- Ảnh đều lấy từ Wikimedia Commons, giấy phép CC0, PD hoặc CC BY 2.0/3.0/4.0. Tôi đã mở trang gốc kiểm giấy phép và ghi credit kèm URL.
- Không có người làm chủ thể, không tay, không ảnh động vật nuôi nhốt (đã loại beluga ở thuỷ cung, chim cánh cụt ở Birdland, ảnh có thợ lặn, ảnh có watermark).

**Ảnh mượn từ bài khác:** mượn cùng khung thì dùng `same_as` một bước; khác khung thì có mục crop riêng và giữ nguyên credit.
- `w2_beam`: crop riêng để bỏ người trong hang.
- Các ảnh mượn khác: `q1_lake`, `q2_rainbow`, `w2_bubbles`, `w2_pebbles`, `q1_air`/`q2_air`, `w2_nest`, `w2_ice`, `q2_space`, `w2_desert` (trỏ sang ho-hap Discoverer, không trỏ sang file Explorer), `w2_firefly`.

**Kiểm tra:** chạy trên cache tạm.
- `images fetch`: 0 lỗi.
- `images check`: lệch khung 0, image_small 0, image_reused 0.
- Script vẽ chặn stroke, gradient, chữ và marker; 20 SVG đều sạch.

**Còn lại:**
- dev cần chạy lại `images fetch` và `images check` trên cache của repo.
- CLI báo 6 ảnh đã crop có cạnh dưới 1000 px; có thể chạy `--larger`, không bắt buộc.
- Hai ảnh còn yếu:
  - Bài 4 `explore_count`: không thấy tia chớp.
  - Bài 2 `explore_air`: vượn không hót.
  
  Nếu content-editor giữ alt như hiện tại thì tôi sẽ tìm ảnh khác.

## Kết quả designer bài 5–7 (03/12)

**Hình giấy cắt:** 21 JPEG trong `content/images/own/am-thanh-quanh-ta/`, SVG trong `design/illustrations/am-thanh-quanh-ta/svg/`. Hình vẽ import `kit14.mjs` (không sửa). Các mẫu riêng ở `kit57.mjs`:
- Con vật: dơi (miệng mở hoặc ngậm, cánh xoè, có trả vị trí tai), sói (tư thế tru hoặc nghe), muỗi.
- Cảnh: đêm tím, hàng cây, cửa hang, vách đá xám, vách núi nâu đất, trời chạng vạng, mỏm đá.
- Tái xuất `moth` lấy từ `anh-sang-bong-va-cau-vong/kit58.mjs`.

**Từng bài:**
- Bài 5 (`bai5.mjs`):
  - `explore_speed`: ao ban ngày. Muỗi có nhiều vòng cung mảnh xếp sát, ễnh ương có ba vòng dày cách xa.
  - Câu q4 `big`, `middle`, `tiny`: khổ 5:2, cùng lá súng và cùng màu ếch, chỉ khác cỡ ếch; túi kêu phồng, không vẽ vòng cung.
- Bài 6 (`bai6.mjs`):
  - `explore_echo`: dơi và vách đá xám. Vòng đi ra nằm ở nửa phía dơi, vòng vọng về nằm sát vách, không chồng nhau.
  - `explore_distance`: tiếng vọng từ con bướm gần đi một đoạn ngắn (hai vòng), từ con bướm xa đi một đoạn dài (năm vòng).
  - Nền Chơi khổ 5:6: trăng khuyết, cửa hang, hàng cây, giữa để trống.
  - Bốn thẻ vòng săn mồi `click`, `hit`, `bounce`, `hear` dùng chung cảnh, dơi và bướm. Bướm đặt cao và dơi để cánh ngang, nên vòng chàm tới tai không cắt qua cánh.
  - Câu q4 `near`, `middle`, `far`: khung 768×1024, dơi ở đáy, không vẽ vòng cung.
- Bài 7 (`bai7.mjs`):
  - `explore_own` và sáu thẻ capstone dùng chung một cảnh: sói trên mỏm đá, vách núi nâu đất có vân lớp.
  - Sáu thẻ phân biệt bằng vị trí, màu và độ nhạt của vòng:

    | Thẻ | Vòng cung |
    | --- | --- |
    | `throat` | Hai vòng mảnh sát cổ họng |
    | `out` | Vàng hoè, ở khoảng giữa sói và vách |
    | `hit` | Vàng hoè, vòng lớn nhất chạm vách |
    | `bounce` | Chàm đậm, sát vách |
    | `back` | Chàm mảnh và nhạt, ở khoảng giữa |
    | `hear` | Sói ngậm miệng, tai dựng; một vòng chàm nhạt nhất vừa chạm tai |

**File chọn ảnh:** 3 file trong `content/images/discoverer/am-thanh-quanh-ta/`, mọi khoá ảnh đều có mục.

| Bài | File | Số khoá |
| --- | --- | --- |
| 5 | `am-cao-va-am-thap.json` | 41 |
| 6 | `doi-va-ca-heo-nhin-bang-am-thanh.json` | 38 |
| 7 | `tieng-vong-trong-hang-va-trong-nui.json` | 36 |

- Ảnh lấy từ Commons, iNaturalist và Openverse/Flickr; chỉ giấy phép CC0, PD, CC BY 2.0 và CC BY 4.0, không có CC BY-SA.
- Không có người làm chủ thể. `explore_cave` đã crop bỏ người cầm điện thoại; `q4_rock` đã crop bỏ xuồng và người.
- Hai ảnh Flickr (`q3_swiftlet` "Edible-nest Swiftlet" của Mike Prince; `explore_cave` "Sun beam into the Sentinel Cave" của daveynin): fetch in dòng "Kiểm tay". Tôi đã mở cả hai trang Flickr và xác nhận CC BY 2.0.
- Ảnh có `fact` gắn loài đều đúng loài: coquí, chim dầu, cá heo sông Amazon (boto), yến hàng, cồn cát Kelso.

**Ảnh mượn từ bài khác:**
- Mượn cùng khung thì dùng `same_as` một bước. `w2_falls` trỏ thẳng về ảnh gốc ở `nuoc-doi-dang`, không qua bước trung gian.
- Mượn khác khung thì có mục crop riêng và giữ nguyên credit: `w2_nymph`, `w2_heron`, `w2_windy`, `w2_bark`, `q1_eagle`, `w2_gorge`, `w2_falls`, `q3_canyon`, `vocab.soak_up`.
- `w2` bài 5 và `q2_smell` bài 6 trỏ sang `tray_lotus` (bản Discoverer), không trỏ sang file Explorer.

**Kiểm tra trên cache của repo, 03/12:**
- `images fetch` cho 3 file: 61 ảnh khác nhau, 21 hình tự vẽ, 0 lỗi.
- Tôi đã chạy thêm `--larger` để tải bản lớn cho 2 ảnh mượn (`w2_rapids`, `q2_freeze`).
- `images check`: lệch khung 0, image_small 0, image_reused 0 (places_in_lesson 0, option_and_card 0, twice_in_run 0).
- 21 SVG đều sạch: không stroke, gradient, chữ hay marker.

**Còn lại:**
- content-editor sửa các alt và brief ghi trong mục Thảo luận.
- Hình câu `q1` bài 6 dùng lại `q1_moon` theo brief. Hình này bị app ẩn vì mọi lựa chọn đều có hình, nên không ảnh hưởng.

## Tester (03/12, lượt 7)

**Kết luận: đạt.** 0 lỗi chặn, 0 lỗi. Commit B `SK-097` trên nhánh `design/play-ui-discoverer` (không push).

**Tĩnh (chạy lại).**
- `validate content/discoverer/am-thanh-quanh-ta --min-app-version 0.3.0 --topic-summary --key-points` → **0 lỗi · 8 cảnh báo**, cả 8 là `md_needs_check`; `topic_route_missing` 0, `topic_route_mismatch` 0; Chơi giỏ · row · giỏ · axis · giỏ · cycle · row (4 dạng, 7/7 bài có Chơi mới), bậc 1·1·2·2·3·3·4 (bài 7 capstone), dãy Quiz trùng 0, 0 cảnh báo cấp chủ đề; `--key-points` mọi ý chính ghép đúng ô (6–8 từ chung). Log: `…/scratchpad/t7-v097.txt`.
- Quiz 7/7 bài (đọc thẳng gói): 6 câu, q1 DOK 1, **phân bổ DOK 2·3·1 đúng nhóm Discoverer**, DOK không giảm, **đúng 1 misconception mỗi bài** (q6 lời Na), mọi `single_choice`/`multi_choice` có **3–4 lựa chọn**, dãy format không trùng bài liền nhau, `multi_choice` số đáp án đúng 1·2·3·2·1·3·2 (khớp quyết định).
- Hình: 275/275 node ảnh của gói có `alt` **en + vi**; `images check` (log dev `l7b/check-am-thanh-quanh-ta.txt`) lệch khung 0 · image_small 0 · image_reused 0 (places_in_lesson 0, option_and_card 0, twice_in_run 0); 41 SVG `design/illustrations/am-thanh-quanh-ta/svg` **0 stroke · 0 `<text>` · 0 Gradient · 0 marker** (vòng cung giấy, không mũi tên, không chữ); 41 JPEG tự vẽ.
- Giấy phép: quét 7 file chọn ảnh → chỉ PD, CC0, CC BY 2.0/2.5/3.0/4.0; **0 CC BY-SA, 0 NC, 0 ND**, không ảnh AI. Ảnh quạt biển dùng chung (đổi `credit.title` thành "Sea fans on a coral reef") xem tay: đúng ảnh rạn san hô, 960×631, không watermark, không thợ lặn.
- An toàn: quét từ khoá trên toàn gói (shout/scream/yell/headphone/poke/hét/la to/tai nghe/chọc tai…) → **0 chỗ rủ bé hét, chọc tai, đeo tai nghe to, vào hang**. Câu an toàn giông **đúng một chỗ**: bài 4 ô "Count the seconds" `examples.3` "hear thunder? Go inside with a grown-up." · "nghe tiếng sấm thì em vào nhà cùng người lớn.", không câu quiz nào hỏi an toàn (G3 đạt).
- Danh mục: tên EN/VI 7 bài khớp **từng chữ** `content/syllabus.json › introduction-to-sound` (kể cả bài 6 có dấu ngoặc kép), `lesson_id` trong md = `lesson_id` trong syllabus, `topic_id` 9b368b10-….
- Bộ thẻ `nature_sounds` đủ 7 thẻ, **đúng một `rare`** (`singing_dunes_card`, bài 7).
- Gói: `content_version` **`4bf4fcdeb163`**, 27 chủ đề / 189 bài; chủ đề version `c53b1b5b92e7`; `check-pack` exit 0, audio thiếu 0, 3664 ảnh lỗi 0.

**Máy (một lượt chung với SK-104, iPhone 16 `3E0435D8-…`, KHÔNG 16 Pro).**
```
** TEST EXECUTE SUCCEEDED **
Test Case 'SK097SoundsUITests testTopicOpensSevenLessons'      passed (26.524 s)
Test Case 'SK097SoundsUITests testLesson1BasketsToReward'      passed (104.714 s)
Test Case 'SK097SoundsUITests testLesson7ArrangeRowToReward'   passed (83.192 s)
✔ Suite ContentPackTests passed (am-thanh-quanh-ta = 7 bài) · ✔ 15 tests passed
✔ Suite InfoPlistTests (có `collectible.set.nature_sounds`) · ✔ Suite MaterialIconTests · ✔ 14 tests passed
```
Log: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/t7-uitest.txt`. Chạy một lần. `xcrun simctl shutdown all` xong.

**Góp ý (không chặn).**
1. 63 dòng `[CẦN KIỂM]` ở 8 file: chặn phát hành, đã ghi `cho-duy.md` mục 9.
2. 90 cờ ASR clip VI (nhãn "to" nghe thành "trâu" cả 9 seed, "ễnh ương", "muỗi", "ruồi", "coquí") — cần người nghe, đã ở `cho-duy.md` mục 8. Đề xuất của dev ("tiếng to", "Con ong bay tới") chưa áp; nếu content-editor đổi thì phải sinh lại clip và build lại gói.
3. **Chưa kiểm**: nghe clip bằng tai người, iPad, VoiceOver, giảm chuyển động, vùng chạm — cần lượt riêng.
