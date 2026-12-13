---
id: 00724845-f14f-4b50-b099-a7d205759f65
slug: dai-duong
age_group: discoverer
order: 8
strand: earth_sky
level: 3
difficulty:
  abstraction: 3
  prior_knowledge: 2
  misconception: 2
  vocabulary: 2
  science_skill: 2
prerequisites: [be-mat-trai-dat, he-mat-troi]
is_free: false
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Oceans
vi: Đại dương
> Giữ đúng tên ở `content/syllabus.json` (key `new-oceans`, Discoverer số tám). `id` để trống: phiên chính gắn `topic_id` của danh mục khi chạy `ids` (SK-066 mục H).

## Câu hỏi lớn
en: What is under the waves, and who lives there?
vi: Dưới những con sóng có gì, và ai sống ở đó?
> Đúng câu gợi ý của SK-066 mục A. Chín từ EN. Vế một: bài 1 (đáy biển), bài 2 (muối trong nước), bài 3 (sóng, thuỷ triều), bài 5 (biển sâu tối). Vế hai: bài 4 (rạn san hô), bài 5 (con vật biển sâu), bài 6 (cá voi, rùa biển), bài 7 (vùng triều), bài 8 (phù du).

## Misconceptions

### ocean_floor_is_flat
id: b1ec0719-5ef2-4ab8-a162-afd56d17d5e2
statement.en: The ocean floor is flat and sandy everywhere.
statement.vi: Đáy biển ở đâu cũng phẳng và toàn cát.
correction.en: Because of trenches and mountains, the floor is not flat.
correction.vi: Vì có vực sâu và núi cao, đáy biển không phẳng.
> [CẦN KIỂM] Trẻ hay hình dung đáy biển như đáy bể bơi: phẳng, có cát, sâu đều (biên tập nhớ từ tài liệu dạy khoa học Trái Đất cho trẻ, chưa tra nguồn cụ thể). Bằng chứng ở mức biết: đảo là đỉnh núi mọc từ đáy biển.
note: Bài một (*Đáy biển có gì*): ý chính một tới ba; câu q6 gắn key (SK-170: Na nói đúng, "Near the beach, the floor is flat sand. Far out, it has mountains."; trước là Na chưa đúng "The beach is flat sand. So the whole sea floor is flat, too."). Câu "Em nghĩ sao?" của bài một hỏi đúng ý này; bài tám hỏi lại ở Khởi động. Khác key Explorer `islands_float` (mức thấy: đảo không nổi). Nháp AI 23/11/2026.

### sea_animals_make_salt
id: fef88753-a422-46d7-b330-241d88c8ab7d
statement.en: Sea animals make the sea salty.
statement.vi: Con vật biển làm cho nước biển mặn.
correction.en: Sea salt comes from rocks on land, carried by rivers.
correction.vi: Muối biển đến từ đất đá trên cạn, do sông mang ra.
> [CẦN KIỂM] Chưa tìm được nghiên cứu ghi nhận đích danh quan niệm này. Biên tập giữ key của ticket vì đây là câu trẻ hay đoán (và câu đùa phổ biến "cá làm biển mặn"), và vì đây là câu q3, q6 bài hai (khay cũ dùng con vật biển làm món bẫy; SK-117 đã bỏ khay). Nguồn muối chính là đất đá bị mưa bào mòn, sông mang ra biển; một phần nhỏ từ miệng phun dưới đáy biển (chỉ ở dòng `>`). Chuyên môn có nguồn tốt hơn thì đổi key trước khi chạy `ids`.
note: Bài hai (*Vì sao nước biển mặn?*): ý chính hai, ba; Chơi `row` (muối đi từ đất đá qua sông ra biển rồi ở lại, SK-117); câu q3 (cá voi, đàn cá là lựa chọn sai); câu q6 gắn key (Na chưa đúng: "Sea animals live in salty water. They must make the salt."). `explanation_correct` câu q6 đúng chữ `correction`. Nháp AI 23/11/2026.

### tide_made_by_wind
id: e3bfefda-b8a1-47a3-9ce1-de161fbabd48
statement.en: Wind pushes the sea up the beach at high tide.
statement.vi: Lúc triều lên, gió đẩy nước biển lên bãi.
correction.en: The Moon's pull makes tides, even on calm days.
correction.vi: Thuỷ triều do Mặt Trăng kéo nước biển, kể cả ngày lặng gió.
> [CẦN KIỂM] Trẻ thấy gió làm ra sóng nên dễ nghĩ gió cũng làm nước dâng (biên tập nhớ, chưa tra nguồn cụ thể). Gió bão có thể làm nước dâng thêm (nước dâng do bão), nhưng thuỷ triều hằng ngày do Mặt Trăng (và một phần Mặt Trời). Chữ cho trẻ không nói nước dâng do bão, không nói vai trò Mặt Trời (Quyết định 3).
note: Bài ba (*Sóng và thuỷ triều*): ý chính hai, ba; ô Học `explore_moon` (ví dụ "the wind does not make the tides", "tides come even on calm days"); câu q3 (chỉ triều xuống do Mặt Trăng); câu q6 gắn key (Na chưa đúng: "The wind pushes the sea up the beach. That makes high tide."). Khác key `tsunami_from_wind` của *Động đất và sóng thần*. Nháp AI 23/11/2026.

### coral_is_a_plant
id: 9f46edc1-bafc-43ab-9340-baebb446bf7b
statement.en: Coral is a plant that grows on rocks.
statement.vi: San hô là một loài cây mọc trên đá.
correction.en: Coral is made of tiny animals that catch food.
correction.vi: San hô gồm những con vật tí hon biết bắt thức ăn.
> [CẦN KIỂM] "San hô là cây" hoặc "san hô là đá" là quan niệm hay gặp ở trẻ và cả người lớn (biên tập nhớ, chưa tra nguồn cụ thể). San hô tạo rạn là động vật ngành Thích ty bào (chữ cho trẻ không nói ngành).
note: Bài bốn (*Rạn san hô*): ý chính một; ô `explore_polyp` (ví dụ "a coral looks like a plant, but it is an animal"); câu q1 (san hô là con vật); câu q6 gắn key (SK-170: Na nói đúng, "Coral stays in one place and has branches. But it is made of tiny animals."; trước là Na chưa đúng "… So it is a plant."). Nháp AI 23/11/2026.

### plants_grow_in_deep_sea
id: 87b10bf3-b188-4777-9797-53e638ed3b3b
statement.en: Plants grow on the dark deep-sea floor.
statement.vi: Dưới đáy biển sâu tối tăm vẫn có cây mọc.
correction.en: Plants need sunlight, so none grow in the deep sea.
correction.vi: Cây cần ánh nắng, nên ở biển sâu không cây nào mọc.
> [CẦN KIỂM] Ánh sáng đủ cho tảo chỉ xuống tới khoảng hai trăm mét.
> SK-148 (H, 09/12): `correction` đổi từ "With no sunlight, plants and algae cannot grow there." (không có lý do, có "algae", K13/K14) sang bản có "so"; ô `explore_no_plants` câu chính "Plants need sunlight, so none grow here." (đúng ý, "here" thay "in the deep sea").
note: Bài năm (*Biển sâu tối tăm*): ô `explore_no_plants` (câu chính đúng ý `correction`, ô cuối trả lời câu hỏi trục); Chơi `stack` (thẻ rong biển cao thuộc tầng nắng trên cùng, SK-117); câu q1 (lựa chọn sai "đầy rong"); câu q6 gắn key (Na chưa đúng: "Plants love water. So the deep sea must be full of plants."), `explanation_correct` đúng chữ `correction`. Bài sáu w1 ôn lại. Nháp AI 23/11/2026.

### sea_turtles_live_on_beach
id: 61935d35-d3a0-47e1-bc67-20d18ce860f2
statement.en: Sea turtles live on the beach.
statement.vi: Rùa biển sống trên bãi biển.
correction.en: Sea turtles live at sea. So mothers come ashore only to lay eggs.
correction.vi: Rùa biển sống ngoài biển. Nên chỉ rùa mẹ lên bờ để đẻ trứng.
> [CẦN KIỂM] Rùa biển đực gần như không bao giờ lên bờ sau khi nở; rùa cái lên bờ để đẻ trứng.
note: Bài sáu (*Cá voi và rùa biển đi xa*): ý chính ba; ô `explore_turtle`; câu q3 (con nào chỉ lên bãi để đẻ trứng); câu q6 gắn key (SK-170: Na nói đúng, "I saw a sea turtle on the beach. Mothers come ashore to lay eggs."; trước là Na chưa đúng "… They must live there."). Bài bảy w1 ôn lại. Không trùng key Explorer (Explorer có thẻ `sea_turtle_card`, không có key này). Nháp AI 23/11/2026.

### tide_pool_animals_are_stuck
id: 19ba8f5a-fcfb-4597-9181-d990cfddb0dc
statement.en: Animals in a tide pool are lost and need rescuing.
statement.vi: Con vật trong vũng triều bị lạc, cần được cứu.
correction.en: The sea returns, so a tide pool is their home.
correction.vi: Biển sẽ lên lại, nên vũng triều là nhà của chúng.
> Câu Na nói về nơi sống của con vật, không rủ bé bắt hay thả con vật (SK-066 mục B bài 7, mục D).
> SK-148 (H, 09/12): `correction` đổi từ "A tide pool is their home. The sea comes back." sang bản có "so" (K13), mười từ EN.
note: Bài bảy (*Bờ biển và vùng triều*): ô `explore_pool` (ví dụ một: "a small home, until the sea returns"); câu q6 gắn key, **Na nói đúng** ("These animals are not lost. The pool is their home.", đáp án Đúng): bé còn giữ ý sai sẽ chọn "Na chưa đúng". `explanation_correct` đúng chữ `correction`. Nối bài ba (nước lên xuống mỗi ngày). Nháp AI 23/11/2026.

### big_animals_eat_big_food
id: 29cfd1b9-66f6-4849-8d72-b81f3828b159
statement.en: The biggest whale must eat big fish.
statement.vi: Con cá voi to nhất chắc phải ăn cá to.
correction.en: The biggest whale eats huge amounts of tiny krill.
correction.vi: Cá voi to nhất ăn rất rất nhiều tôm tí hon.
> [CẦN KIỂM] Cá voi xanh ăn chủ yếu krill (chữ cho trẻ gọi "tôm tí hon"), mỗi ngày nhiều tấn.
> `correction` sửa 23/11 (biên tập viên bài 5–8): bản cũ "The biggest whale eats tiny animals, lots and lots of them." mười một từ EN, quá luật; nay chín từ, đúng chữ `explanation_correct` câu q6 bài tám.
note: Bài tám (*Sinh vật phù du*): ý chính ba; ô `explore_eaters` (nay là ô cuối, ví dụ một đúng chữ `correction`); câu q3 (cá voi lưng gù, cá nhỏ, hà ăn phù du); câu q6 gắn key (Na chưa đúng: "The blue whale is the biggest animal. It must eat big fish."), `explanation_correct` câu một đúng chữ `correction`, câu hai thêm so sánh "như hạt gạo" (SK-148, K13). Nháp AI 23/11/2026.

## Lộ trình

> SK-081 (content-editor 02/12, nháp AI, chưa duyệt). Bảng ghi **trạng thái hiện có** của bài (đọc file 02/12), cùng cách đọc như *Bề mặt Trái Đất*: `play`, `q5`, `q6` đúng bài thật; khay cũ ghi `play: none`; bậc theo bài thật (bài `none` lấy bậc câu 5); dạng đích (SK-079 bảng rà) ở dòng `>`; việc cần đổi ở SK-081 mục "content-editor 02/12".
> Cả tám bài còn khay cũ (chủ đề ngoài pilot). Đường bậc hiện có: 1 · 1 · 1 · 1 · 1 · 1 · 1 · 1 (phẳng). Cảnh báo dự kiến: `topic_play_variety` (không bài nào có Chơi), `topic_quiz_same_sequence` 01–02, 03–04, 04–05, 05–06, `topic_last_not_capstone`, `warmup_same_format` bài 2, 3 (ba câu TF).
> **SK-117 lô 1 (content-editor 05/12, nháp AI):** cả tám bài đã đổi khay cũ sang Chơi mới; tám khối dưới đây ghi lại `play`, `thinking_tool`, `tier` theo bài thật. Dạng Chơi: giỏ · `row` · `cycle` · giỏ · `stack` · `cycle` · giỏ · `row` (bốn dạng, không hai bài liền nhau cùng dạng). Đường bậc: 1 · 1 · 2 · 2 · 2 · 2 · 2 · 4 (không giảm; bài cuối capstone bậc 4). `q5`, `q6` giữ như cũ (không sửa Quiz). Cảnh báo Quiz và Khởi động ở trên chưa gỡ (ngoài phạm vi SK-117).

### 01-day-bien-co-gi
thinking_tool: cluster
play: sort_into_groups
q5: true_false
q6: true_false
tier: 1
> SK-117: ba giỏ cùng lúc Shallow shelf · Deep floor · Sea mountain, sáu thẻ (bậc 1). Như Bảng rà.
> SK-148 (09/12): Chơi giữ dạng và giỏ; chỉ đổi chữ nhãn thẻ `tray_seamount` "Peak with corals" thành "Peak with sea life" (K14, bỏ "corals"); ảnh giữ. `q5`, `q6` giữ.

### 02-vi-sao-nuoc-bien-man
thinking_tool: sequence
play: arrange_board/row
q5: true_false
q6: true_false
tier: 1
> SK-117: `row` bốn ô, ô mốc "Rain on rocks", ba thẻ bé đặt: suối nhỏ → sông rộng → muối ở lại biển; không nhãn mũi tên (bậc 1). Lệch Bảng rà: thêm ô "muối ở lại biển" để chuỗi tới ý chính ba.
> SK-148 (09/12): Chơi giữ nguyên chữ và dạng. Ô Học đổi thứ tự (Khô đi lên trước Từ đất đá); `q5`, `q6` giữ.
> SK-169 (12/12): Chơi, `q5`, `q6` giữ. Khởi động w1 đổi `true_false` → `single_choice` (R5); Quiz `q4` đổi `order_sequence` → `single_choice` (R3; gỡ luôn chỗ `q4` cũ trùng chuỗi Chơi `row`).

### 03-song-va-thuy-trieu
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 2
> SK-117: `cycle` bốn ô, ô mốc "High tide · Triều lên", không nhãn mũi tên: nước rút dần → triều xuống → nước dâng dần (bậc 2). Bốn thẻ giấy cắt cùng cảnh `explore_tide`.
> SK-148 (09/12): Chơi giữ nguyên chữ và dạng. `q5`, `q6` giữ.
> SK-169 (12/12): Chơi, `q5`, `q6` giữ. Khởi động w1 đổi `true_false` → `single_choice` (R5, `warmup_same_format`).

### 04-ran-san-ho
thinking_tool: cluster
play: sort_into_groups
q5: true_false
q6: true_false
tier: 2
> SK-117: ba giỏ cùng lúc Coral · Fish · Other animals, sáu thẻ (bậc 2: giỏ "Other animals" ngầm nói san hô là con vật). Tên giỏ ngắn hơn Bảng rà ("Fish" thay "Cá rạn").
> SK-148 (09/12): Chơi giữ nguyên chữ và dạng. `q5`, `q6` giữ.
> SK-169 (12/12): `q5` đổi `single_choice` → `true_false` (vòng 2, 12/12: câu Sai "A reef can grow in cold, dark water.", trước là câu Đúng nhắc lại ô Biển ấm) để bài 4 không cùng dãy format với bài 3 và 5 (R3). Chơi, `tier` giữ.

### 05-bien-sau-toi-tam
thinking_tool: layer
play: arrange_board/stack
q5: single_choice
q6: true_false
tier: 2
> SK-117: `stack` ba tầng **không nhãn** trên nền giấy cắt (sáng có nắng · xanh thẫm mờ · tối, đáy bùn); ba thẻ sinh vật: rong biển cao → cá rìu phát sáng → hải sâm (bậc 2).
> SK-148 (09/12, H): Chơi giữ nguyên chữ và dạng. `q5`, `q6` giữ.

### 06-ca-voi-va-rua-bien-di-xa
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 2
> SK-117: `cycle` bốn ô, ô mốc "Food in cold sea", **không nhãn mũi tên**: bơi đi rất xa → cá voi con ra đời → mẹ con bơi về (bậc 2). Liền bài 5 khác dạng; cách bài 3 một bài.
> SK-148 (09/12, H): Chơi giữ nguyên chữ và dạng. `q5`, `q6` giữ.
> SK-169 (12/12): Chơi, `q5`, `q6` giữ. Quiz `q3` đổi `multi_choice` → `single_choice` (R3).

### 07-bo-bien-va-vung-trieu
thinking_tool: cluster
play: sort_into_groups
q5: single_choice
q6: true_false
tier: 2
> SK-117: ba giỏ cùng lúc Shuts tight · Clings on · Hides away, sáu thẻ chỉ gọi tên con vật (bậc 2). Như Bảng rà.
> SK-148 (09/12, H): Chơi giữ nguyên chữ, dạng và ba giỏ (nhãn giỏ "Shuts tight · Clings on · Hides away" khớp ba ví dụ ô Giữ mình). `q5`, `q6` giữ.

### 08-sinh-vat-phu-du
thinking_tool: sequence
play: arrange_board/row
q5: single_choice
q6: true_false
tier: 4
capstone: true
> SK-117: capstone `row` sáu ô, ô mốc "Sunlight on top", năm thẻ: phù du xanh → phù du con vật → cá nhỏ → mẩu vụn chìm → hải sâm (bậc 4; ráp ý bài 1, 5, 8). Lệch Bảng rà: bỏ "cá lớn → cá voi" (cá voi không ăn cá lớn, ngược `big_animals_eat_big_food`, và trùng câu q4), thay bằng nhánh xuống đáy sâu.
> SK-148 (09/12, H): Chơi giữ nguyên chữ, dạng và sáu ô (bảng `row` 6 chỗ, một chỗ cố định). Ô Học đổi thứ tự (Sóng phát sáng lên số 4, Thức ăn của nhiều loài xuống số 5). `q5`, `q6` giữ.

## Ghi chú

> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-066, ngày 23/11/2026. File này là bản kế hoạch chung cho hai người soạn song song: content-editor thứ nhất soạn `_topic.md` và bài 1 tới 4; biên tập viên thứ hai soạn bài 5 tới 8 và đã gom các dòng bài 5 tới 8 vào mọi bảng (23/11).
> Mọi dòng `id:` để trống. Thứ tự chạy `ids`: file này trước, rồi bài 1 tới bài 8 đúng thứ tự (Khởi động bài sau trỏ bài trước).
> Trong mục Ghi chú, số bài viết bằng chữ số cho dễ tra (máy không đọc mục này). Mọi chữ trẻ đọc hay nghe vẫn viết số bằng chữ.

### Nguồn

- SK-066 (PM chốt 23/11, chế độ auto; Duy 22/11 "làm đi, ko cần confirm thêm", 23/11 "Commit, làm #8"). Đọc ticket mục A tới G trước khi soạn; file này chỉ chép phần cần để hai người soạn khớp nhau.
- Chủ đề mới, không bám Oak (`source.kind: new`, mỗi bài `oak_lessons: []`, `statutory: false`, không dòng `oak_unit_ref`).
- Mức **biết** (thế nào, ở đâu), không mức hiểu (trọng lực, mảng kiến tạo, áp suất, quang hợp). Kế thừa Explorer và Discoverer #1, #3, #5, #6, #7 nhưng không giả định bé đã học (bản rà 20/11 mục 8): ô Học đầu nhắc lại một câu, phần còn lại đào sâu.
- Luật Discoverer: `content/rules.json` (`discoverer.authoring`), `content/TEMPLATE.md` (SK-033, SK-044, SK-047; đoạn "Khung ảnh, ghép ý chính, nguồn ảnh" mới ở SK-066 mục G). Khuôn: `content/discoverer/he-mat-troi/` (SK-065).

### Frontmatter và chấm Mức (`syllabus-progression.md` mục 3)

**A3 · B2 · C2 · D2 · E2 = mười một điểm, Mức 3.** Khớp ước lượng của PM (SK-066 Quyết định 11). Danh mục đang ghi `level: 2` tạm; phiên chính đổi thành 3 ở bước H2.

| Tiêu chí | Điểm | Lý do |
| --- | --- | --- |
| A. Mức trừu tượng | 3 | Ý chính của nhiều bài không thấy trực tiếp: hình dạng đáy biển (sâu hơn núi cao nhất, chỉ thấy qua sơ đồ), muối tích lại qua thời gian rất dài, Mặt Trăng kéo nước biển, biển sâu tối, phù du phải phóng to mới thấy, đường di cư hàng nghìn ki-lô-mét. Sóng, vị mặn, san hô thì thấy được qua ảnh, nên không phải mọi bài đều mức 3. |
| B. Kiến thức nền | 2 | Dựa chủ yếu vào *Bề mặt Trái Đất* (đại dương là vùng nước mặn rất rộng, núi lửa). Bài 3 nhắc *Hệ Mặt Trời* bài 4 đúng một câu (Mặt Trăng đi quanh Trái Đất); bé chưa học #7 vẫn hiểu "Mặt Trăng kéo nước biển". Explorer #3, #4, #9 có ích nhưng bài không dựa vào. |
| C. Misconception | 2 | Có quan niệm sai (đáy biển phẳng, san hô là cây, gió làm thuỷ triều, cá voi lớn ăn cá lớn) nhưng sửa được bằng ảnh và bằng chứng đơn giản (ảnh cận cảnh pô-líp, triều vẫn lên ngày lặng gió). Không có quan niệm nào trong danh sách "cứng đầu" của rubric. |
| D. Tải từ vựng EN | 2 | Mỗi bài ba tới bốn từ `core`, phần lớn ngắn, dễ đọc (shelf, salt, wave, tide, reef, glow, drift). Vài từ gốc La-tinh, Hy Lạp (polyp, plankton, migrate) nhưng dễ phát âm. |
| E. Kỹ năng khoa học | 2 | So sánh (nông và sâu, mặn và ngọt), xếp thứ tự (đường đi của muối, sóng theo sức gió, cỡ pô-líp tới rạn), dùng bằng chứng đơn giản (nước khô đi để lại muối; triều vẫn lên khi lặng gió). Không kiểm soát biến, không đọc đồ thị, không giải thích bằng mô hình. |

- Sai số: nếu người duyệt tính B3 (bài 3 cần *Hệ Mặt Trời*, bài 1 cần *Bề mặt Trái Đất*: hai chủ đề trước) thì mười hai điểm, Mức 4. Biên tập giữ B2 vì bài 3 chỉ nhắc #7 một câu, bé không cần đã học #7 mới hiểu (SK-066 luật chung 2: không giả định bé đã học). Nếu tính A2 (nhiều bài có ảnh thật) thì mười điểm, vẫn Mức 3.
- Thứ tự chủ đề không đổi: #8 Mức 3 đứng sau #7 Mức 4 (lộ trình Discoverer 20/11 đi theo mạch kiến thức; SK-065 Quyết định 12).
- `prerequisites: [be-mat-trai-dat, he-mat-troi]` theo gợi ý SK-066 mục A.

### Kế hoạch tám bài

Tên EN · VI khớp từng chữ danh mục. Ý chính là ý của SK-066 mục B, được sửa chữ, không đổi ý. Dòng bài 5 tới 8 là bản thực (biên tập viên bài 5–8 gom 23/11 từ ticket, mục "Ghi chú content-editor (bài 5–8)").

| Bài · file | Tên EN · VI | `stage` | Ý chính (rút gọn) | Key câu q6 · Na | Từ `core` · `extra` | Thẻ thưởng |
| --- | --- | --- | --- | --- | --- | --- |
| 1 · `01-day-bien-co-gi.md` | The ocean floor · Đáy biển có gì: thềm, vực sâu, núi ngầm | `opener` | Gần đất liền đáy biển nông, đó là thềm lục địa · xa bờ có vực rất sâu, vực sâu nhất chứa trọn được núi cao nhất · đáy biển có núi ngầm, có ngọn nhô lên thành đảo | `ocean_floor_is_flat` · chưa đúng | shelf, trench, seamount · ocean floor | `seamount_card` |
| 2 · `02-vi-sao-nuoc-bien-man.md` | Why is the sea salty? · Vì sao nước biển mặn? | `core` | Nước biển có muối trộn trong đó nên mặn · mưa và sông chảy qua đất đá, mang một chút muối ra biển · muối ở lại, qua rất lâu biển mặn dần | `sea_animals_make_salt` · chưa đúng | salt, salty, dissolve · fresh water | `sea_salt_card` |
| 3 · `03-song-va-thuy-trieu.md` | Waves and tides · Sóng và thuỷ triều | `core` | Gió thổi trên mặt biển tạo ra sóng, gió càng mạnh sóng càng to · mỗi ngày nước biển dâng lên rồi rút xuống, ta gọi là thuỷ triều · Mặt Trăng kéo nước biển nên có thuỷ triều | `tide_made_by_wind` · chưa đúng | tide, high tide, low tide · wave, wind | `big_wave_card` |
| 4 · `04-ran-san-ho.md` | Coral reefs · Rạn san hô | `core` | Mỗi khối san hô gồm rất nhiều con vật tí hon, gọi là pô-líp · mỗi con vật tí hon xây bộ khung cứng như đá, khung chồng lên thành rạn · nhiều con vật biển làm nhà trong rạn: cá, rùa, tôm, ốc | `coral_is_a_plant` · chưa đúng | coral, reef, polyp · skeleton | `brain_coral_card` |
| (SK-148, 09/12) | Bài 1 bỏ từ `plain`; bài 2 bỏ `crystal`; bài 3 hạ `wave` xuống `extra` (đã học); bài 4 bỏ `algae`: giảm K14. Bài 2 đổi thứ tự ô Học (Khô đi lên trước Từ đất đá). Bài 1 ý hai, ba tả bằng lời thường (thung lũng, núi dưới biển), không còn "trenches", "seamounts" ở ý chính. | | | | | |
| 5 · `05-bien-sau-toi-tam.md` | The dark deep sea · Biển sâu tối tăm và những con vật lạ | `core` | Ánh nắng chỉ xuống lớp nước gần mặt, nước càng sâu càng tối · dưới sâu rất lạnh, nước đè rất nặng · nhiều con vật biển sâu tự phát sáng để tìm mồi | `plants_grow_in_deep_sea` · chưa đúng | deep sea, sunlight, glow · hatchetfish, seaweed | `dumbo_octopus_card` |
| 6 · `06-ca-voi-va-rua-bien-di-xa.md` | Whales and turtles travel far · Cá voi và rùa biển đi xa | `core` | Có con vật mỗi năm đi rất xa rồi quay lại, đó là di cư · cá voi lưng gù đi từ biển lạnh tới biển ấm để sinh con · rùa sống ngoài biển, rùa mẹ về bãi để đẻ trứng | `sea_turtles_live_on_beach` · chưa đúng | migrate, journey, nest · humpback whale, hatch | `humpback_whale_card` |
| 7 · `07-bo-bien-va-vung-trieu.md` | Seashores and tide pools · Bờ biển và vùng triều: cua, ốc, sao biển | `core` | Vùng triều lúc ngập lúc khô · con vật chịu được sóng và lúc khô · ốc đóng vỏ, sao biển bám đá, cua trốn vào khe | `tide_pool_animals_are_stuck` · **đúng** | shore, tide pool, shell, cling · hermit crab, barnacle | `hermit_crab_card` |
| 8 · `08-sinh-vat-phu-du.md` | Plankton: tiny ocean life · Sinh vật phù du: những sinh vật tí hon nuôi cả đại dương | `review` | Sinh vật tí hon trôi theo nước biển, ta gọi là phù du · có loại giống cây tí hon dùng nắng, có loại là con vật tí hon · nhiều con vật ăn phù du, kể cả cá voi to nhất | `big_animals_eat_big_food` · chưa đúng | plankton, drift, food chain · krill | `glowing_sea_card` |

- Slug giữ đúng phần sau `nn-` của tên file ở bảng (bài 1 tới 4 không đổi slug).
- Bài 1 có đề xuất câu "Em nghĩ sao?" (`think_first`, chưa có trong schema; ghi ở Ghi chú cho dev của bài 1): "Is the ocean floor flat, like a floor?" · "Đáy biển có phẳng như sàn nhà không?". **Bài 8 hỏi lại câu này ở Khởi động** (SK-066 bài 8).
- Thứ tự các bài giữ như danh mục (Quyết định 12).
- Từ vựng bài 5 tới 8 lệch gợi ý ticket (lý do ở ticket): bài 5 bỏ "dark" (từ Starters), "sunlight" lên `core`, thêm `extra` "seaweed"; bài 6 `extra` "hatch" thay "sea turtle"; bài 8 bỏ "tiny" (ba `core` đủ ngân sách), thêm `extra` "magnify" (SK-148, 09/12: bỏ "magnify", "phóng to" nói bằng lời thường).
- Từ `core` của bài 1 tới 4 không trùng từ `core` Discoverer đã có: "salty" (*Các châu lục và đại dương*) và "wave" (*Động đất và sóng thần*) ở đó là từ `extra`; "ocean floor" (*Vỏ Trái Đất*) ở bài 1 là từ `extra`.

### Luật chung cho cả tám bài (SK-066 mục B, tóm tắt)

- Quiz sáu câu, DOK một, một, hai, hai, hai, ba (Discoverer hai, ba, một); câu 1 DOK 1; ít nhất ba format; đúng một câu có `misconception:` (câu q6, lời Na, `true_false`). `single_choice` ba tới bốn lựa chọn; `order_sequence` ba tới năm thẻ.
- Khởi động hai tới ba câu, không DOK 3, mỗi câu có `recall_from`; **không trỏ bài Explorer** bằng `recall_from.lesson`, ý Explorer dùng `recall_from.kind: prior_knowledge`.
- Câu EN tối đa mười từ, kể cả gợi ý, giải thích, lời nhắn, nhãn. Mọi câu đủ `hint`, `explanation_correct`, `explanation_wrong`; mọi lựa chọn sai có `feedback`.
- Ý chính chung ít nhất hai từ EN với câu chính và nhãn của ô Học tương ứng (bảng "Ghép ý chính với ô Học" dưới đây).
- Số liệu: chữ cho trẻ ưu tiên so sánh; mọi số, mọi khẳng định chưa chắc có dòng `> [CẦN KIỂM]`.
- G5: ví dụ Việt Nam đứng cạnh ví dụ nơi khác; đảo Việt Nam chỉ lấy đảo ven bờ (Lý Sơn, Côn Đảo; luật SK-058).
- Con vật là con vật thật: không nhân hoá, không cảnh ăn mồi có máu.

### Tên gọi thống nhất cả chủ đề

Đổi một tên thì đổi đồng bộ cả tám bài và file này.

| Khái niệm | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| đại dương · biển | ocean · sea | đại dương · biển | Câu chung dùng "biển", "the sea"; "đại dương", "ocean" khi nói vùng nước rất rộng hoặc tên đại dương. Biển gần Việt Nam chỉ gọi "biển", "the sea" (luật SK-058) |
| đáy biển | ocean floor; floor; sea floor (chỉ ở `alt`) | đáy biển | Từ `extra` bài 1. *Vỏ Trái Đất* dịch "đáy đại dương"; chủ đề này dùng "đáy biển" cho tự nhiên |
| thềm lục địa | shelf | thềm lục địa; thềm nông (nhãn kệ bài 1) | Từ `core` bài 1. EN không dùng "continental shelf" (dài, khó đọc) |
| vực sâu | trench | vực sâu; vực | Từ `core` bài 1 |
| đồng bằng (đáy biển sâu) | plain | đồng bằng | SK-148: bỏ khỏi bài 1 (không còn khối từ vựng, không còn chữ "plain" ở nhãn thẻ q4; thẻ nay "wide, flat floor" · "đáy rộng, phẳng") để giảm K14 |
| núi ngầm | seamount; undersea mountain | núi ngầm; núi dưới biển | Từ `core` bài 1. Nhóm kệ bài 1 "Sea mountain" · "Núi ở biển" gộp núi ngầm và đảo núi lửa |
| đảo núi lửa | volcano island | đảo núi lửa | Bài 1 |
| muối · mặn | salt · salty | muối · mặn | Từ `core` bài 2 |
| hoà tan | dissolve; dissolved | hoà tan; tan hết | Từ `core` bài 2. SK-148: ý chính một nói "muối trộn trong nước" (mixed), "dissolves" chỉ ở ví dụ ô Hoà tan sau lời tả "khuấy muối vào cốc nước" |
| nước ngọt | fresh water; fresh | nước ngọt | Từ `extra` bài 2 |
| khô đi | dry up; dries | khô đi | Quyết định 4: không "bay hơi", "evaporate" |
| sóng | wave | sóng; con sóng | Từ `extra` bài 3 (SK-148: hạ từ `core`, đã học ở *Động đất và sóng thần*) |
| thuỷ triều | tide | thuỷ triều | Từ `core` bài 3 |
| triều lên · triều xuống | high tide · low tide | triều lên · triều xuống | Từ `core` bài 3. Không "triều cường", "triều kém" |
| Mặt Trăng kéo | the Moon pulls; the Moon's pull | Mặt Trăng kéo nước biển | Quyết định 3. Không "gravity", "trọng lực", "lực hấp dẫn" |
| san hô · rạn san hô | coral · coral reef; reef | san hô · rạn san hô; rạn | Từ `core` bài 4 |
| pô-líp | polyp | pô-líp | Từ `core` bài 4. VI viết "pô-líp" để máy đọc đúng; nghe thử |
| bộ khung | skeleton; stony skeleton | bộ khung; bộ khung cứng | Từ `extra` bài 4. Không "bộ xương" (*Khủng long* dùng `skeleton` nghĩa bộ xương) |
| tảo | algae | tảo; tảo tí hon | SK-148: bỏ khỏi bài 4 (không khối từ vựng, không còn ví dụ về tảo trong san hô; K14). Bài 5 `correction` `plants_grow_in_deep_sea` vẫn dùng chữ "algae" (phần của H). Không "quang hợp" (Quyết định 13) |
| người lớn | a grown-up | người lớn | Ô "Cùng người lớn" bài 3, 7: nhãn "With grown-ups" · "Cùng người lớn" như #5, #7 |
| nước Úc | Australia | nước Úc | Nói quốc gia, không nói châu lục |
| biển sâu | deep sea | biển sâu | Từ `core` bài 5; viết không gạch nối trong chữ bé nghe |
| ánh nắng | sunlight | ánh nắng | Từ `core` bài 5 |
| tự phát sáng | glow; make their own light | tự phát sáng; phát sáng | Từ `core` bài 5. Không "bioluminescence", "phát quang sinh học" |
| nước đè nặng | presses hard | đè rất nặng | Không "pressure", "áp suất" |
| cá rìu | hatchetfish | cá rìu; cá rìu phát sáng | Từ `extra` bài 5 (thay `anglerfish` 23/11: không có ảnh hợp lệ). Luôn đi cùng "phát sáng" hay "biển sâu" (cá rìu cá cảnh là loài nước ngọt khác) |
| cá lồng đèn | anglerfish | cá lồng đèn | Chỉ ở ví dụ một ô Phát sáng bài 5, không có hình |
| bạch tuộc Dumbo | Dumbo octopus | bạch tuộc Dumbo | Bài 5 (thẻ thưởng, ảnh ô Lạnh và đè nặng), bài 7 (lựa chọn sai q3) |
| rong biển | seaweed | rong biển | Từ `extra` bài 5 (rong là một loại tảo lớn; "tảo" xem dòng trên) |
| hải sâm | sea cucumber | hải sâm | Bài 5 |
| di cư · hành trình | migrate; migration · journey | di cư · hành trình | Từ `core` bài 6 ("di cư" dạy lần đầu; #10 bài 4 dùng lại) |
| tổ · nở | nest · hatch | tổ · nở | `nest` `core`, `hatch` `extra` bài 6 |
| cá voi lưng gù · cá voi con | humpback whale · calf | cá voi lưng gù · cá voi con | "calf" chỉ ở ví dụ ô Học |
| rùa mẹ · rùa con | mother turtle · baby turtle | rùa mẹ · rùa con | Không nhân hoá |
| bờ biển · vùng triều · vũng triều | shore · tide zone · tide pool | bờ biển · vùng triều · vũng triều | `shore`, `tide_pool` là từ `core` bài 7; "tide zone" chỉ là nhãn ô |
| vỏ · bám chặt | shell · cling | vỏ · bám chặt | Từ `core` bài 7 |
| ốc mượn hồn · con hà · vẹm · hải quỳ | hermit crab · barnacle · mussels · sea anemone | ốc mượn hồn · con hà · vẹm · hải quỳ | Bài 7 |
| sinh vật phù du | plankton | sinh vật phù du; phù du | Từ `core` bài 8 |
| trôi | drift | trôi; trôi theo nước | Từ `core` bài 8 |
| chuỗi thức ăn | food chain | chuỗi thức ăn | Từ `core` bài 8. Không "food web", "lưới thức ăn" |
| tôm tí hon | krill | tôm tí hon | Từ `extra` bài 8; không "nhuyễn thể" (tiếng Việt thường ngày dùng cho ốc, trai, mực) |
| phóng to | made many times bigger (không còn từ `extra` `magnify`, SK-148) | phóng to | Bài 8, nói bằng lời thường; không "kính hiển vi" trong chữ bé nghe |

- **Đọc bằng máy:** nghe thử EN "seamount", "trench", "polyp", "Surtsey" (chỉ ở brief), "Fundy" (chỉ ở `>`), "anglerfish", "hatchetfish", "Dumbo octopus", "algae", "humpback", "anemone", "plankton", "krill"; VI "pô-líp", "Ha-oai", "Ai-xơ-len", "Ca-na-đa", "Biển Chết", "Côn Đảo", "thềm lục địa", "cá lồng đèn", "cá rìu", "bạch tuộc Dumbo" (nếu máy đọc sai thì viết "Đăm-bô"), "hải sâm", "lưng gù", "A-lát-xca", "Cô-xta Ri-ca", "ốc mượn hồn", "hải quỳ", "vùng triều" và "vũng triều" (đứng gần nhau), "phù du", "tôm tí hon", "Man-đi-vơ", "Pu-éc-tô Ri-cô".
- Chuỗi VI không chữ số, không ký hiệu, không viết tắt, không dấu "—".

### Ranh giới với các nhóm khác (SK-066 mục C)

| Ý | Đã dạy ở đâu | Discoverer #8 (biết) | Để chỗ khác |
| --- | --- | --- | --- |
| Đất và nước, đại dương | *Bề mặt Trái Đất* bài 1, 2 (nước phủ phần lớn; năm đại dương, nước mặn) | Bài 1 ô Học đầu nhắc một câu, rồi nói đáy biển | Tên đại dương không dạy lại; chỉ dùng trong ví dụ |
| Bãi biển, đảo, vịnh | Explorer #9 bài 5 (đảo có nước bao quanh, không nổi) | Bài 1: núi ngầm nhô lên thành đảo (câu w3 hỏi bằng `prior_knowledge`); bài 7: sinh vật vùng triều | |
| Núi lửa, sóng thần | *Bề mặt Trái Đất* bài 4, 5 | Bài 1: nhiều núi ngầm là núi lửa, đảo Lý Sơn (một câu); bài 3: ô đầu nhắc sóng thần bắt đầu từ đáy biển (một ví dụ) | Mảng kiến tạo, sống núi giữa đại dương: Scientist "Trái Đất chuyển động" |
| Vỏ dưới đáy biển | *Đá và đất* bài 13 (`ocean_floor`) | Bài 1 câu w1 và một ví dụ ô Học | |
| Biển mặn | Explorer #4 bài 5, *Bề mặt Trái Đất* bài 2 | Bài 2: vì sao mặn (nước khô đi, muối ở lại) | Bay hơi, ruộng muối: #9 bài 5; vòng tuần hoàn nước: #10 bài 6; nổi, chìm trong nước mặn: không dạy |
| Thuỷ triều | *Hệ Mặt Trời* bài 4 để dành | Bài 3: nước lên xuống mỗi ngày, Mặt Trăng kéo nước biển | Trọng lực, số lần triều mỗi ngày, vai trò Mặt Trời: Scientist |
| Sóng | #5 bài 3 (sóng to khi bão); *Đá và đất* bài 6 (sóng bào mòn) | Bài 3: gió làm ra sóng, gió càng mạnh sóng càng to | |
| Rạn san hô | Explorer #4 bài 5 (ấm, nhiều cá) | Bài 4: san hô là con vật xây rạn | San hô bị hại, tẩy trắng: #14 bài 4, Scientist #9; phân loại: Scientist #8; san hô sinh sản: không dạy |
| Biển sâu | Explorer #4 bài 5 (tối, lạnh) | Bài 5: ánh sáng nhạt dần theo độ sâu, lạnh và đè nặng, con vật tự phát sáng, không có cây (thức ăn rơi từ trên xuống) | Nguồn sáng: #12 bài 2; áp suất, vì sao ánh sáng không xuống được: Scientist |
| Cá voi, rùa biển | *Hô hấp* bài 1, 4; Explorer #1, #4, #9 | Bài 6: di cư (cá voi lưng gù giữa biển lạnh và biển ấm; rùa sống ngoài biển, rùa mẹ lên bãi đẻ trứng); ô đầu chỉ nhắc thở; bài 2 dùng ảnh cá voi làm món bẫy | Tiếng cá voi: #13 bài 3; cách tìm đường, từ trường: không dạy; loài nguy cấp: #14 bài 5; vòng đời: Scientist #7 |
| Cua, ốc, sao biển | Explorer #1 bài 8 | Bài 7: vùng triều, ba cách giữ mình (ốc đóng nắp, sao biển bám, cua trốn), vũng triều là nhà | Rừng ngập mặn: Explorer #4 bài 4, #11 bài 9; cấu tạo sao biển: Explorer #1 bài 8 |
| Chuỗi thức ăn | Explorer #3 | Bài 8: hai loại phù du, chuỗi thức ăn biển bắt đầu từ phù du, cá voi to nhất ăn tôm tí hon | Lưới thức ăn: #14 bài 1; quang hợp, ô-xy: #11 bài 3; tảo nở hoa: #14 |
| Ô nhiễm biển, rác nhựa, đánh bắt | Không | **Không có ở #8, kể cả ô Học** (Quyết định 7) | #14 bài 4 |

**Chữ cấm trong chữ bé nghe** (EN và VI; không tính dòng `>`, `image.brief`, `note`, mục Ghi chú), SK-066 luật chung 4:
- mức hiểu: "gravity", "trọng lực", "lực hấp dẫn"; "tectonic", "mảng kiến tạo"; "pressure", "áp suất" (nói "nước đè rất nặng"); "photosynthesis", "quang hợp"; "bioluminescence", "phát quang sinh học" (nói "tự phát sáng", "glow"); "adaptation" làm từ `core`;
- để chủ đề sau: "evaporate", "evaporation", "bay hơi"; "ruộng muối", "salt farm"; "echolocation", "định vị bằng tiếng vang", "sonar", "whale song", "tiếng hát cá voi"; "food web", "lưới thức ăn";
- con người, việc con người làm: "diver", "thợ lặn"; "submarine", "tàu ngầm", "submersible", "tàu lặn"; tên tàu, tên người, tên cơ quan (NOAA, NASA, USGS); "aquarium", "thuỷ cung"; "tide table", "lịch thuỷ triều"; "fishing", "đánh bắt", "lưới cá";
- ô nhiễm, nguy cơ: "plastic", "nhựa", "rác", "trash", "pollution", "ô nhiễm", "oil", "dầu loang", "endangered", "nguy cấp", "bleaching", "tẩy trắng", "climate change", "biến đổi khí hậu", "sea level rise", "nước biển dâng";
- pháp lý: "Biển Đông", "East Sea", "South China Sea", "Hoàng Sa", "Trường Sa", "Paracel", "Spratly", "map", "bản đồ";
- thuỷ triều: "twice a day", "hai lần mỗi ngày", "two high tides";
- truyện kể: "mermaid", "nàng tiên cá", "sea monster", "thuỷ quái", "Long Vương", "Kraken".

### An toàn (SK-066 mục D, G3)

- Chỉ ở ô "Cùng người lớn" của bài 3 và bài 7: nhóm cuối của khối `explore` (app 0.1.0 chỉ hiện `explore_groups` đầu tiên), nhãn "With grown-ups" · "Cùng người lớn", màu `nau_dat`. Không câu Khởi động, Quiz nào hỏi về an toàn.
- **Bài 3:** chỉ xuống biển khi có người lớn; sóng có thể kéo người ra xa; nước triều lên rất nhanh, đi ra bãi lúc triều xuống phải để ý đường về. Câu chính ô: "Go into the sea only with a grown-up." · "Chỉ xuống biển khi có người lớn đi cùng."
- **Bài 7** (ô `explore_safe`): đi trên bờ đá cùng người lớn, đá trơn; không chạm sứa, kể cả sứa nằm trên cát; để ý nước triều lên lại; nhìn con vật rồi để nguyên chỗ cũ. Câu chính ô: "Look at tide pool animals, but leave them there." · "Ngắm con vật ở vũng triều, rồi để chúng ở lại." Câu q6 bài 7 (Na nói đúng, vũng triều là nhà) nói về nơi sống, không phải lời dặn.
- Hình ô "Cùng người lớn": giấy cắt style E, bạn nhỏ và người lớn vẽ từ phía sau; không vẽ trẻ một mình dưới nước.
- Bài 2 không có câu nào bảo bé uống nước biển; "nếm thấy mặn" là trải nghiệm khi tắm biển, không là lời rủ.

### Quy ước hình (SK-066 mục E)

1. **Ảnh thật trước.** Giấy phép CC0, PD, PDM, CC BY có ghi công; loại BY-SA, NC, ND, ảnh AI tạo sinh, Pinterest, rawpixel. Mở trang gốc từng ảnh.
2. **NOAA, USGS, NASA, NPS, U.S. Fish and Wildlife Service:** đọc dòng credit ở trang gốc; loại ảnh credit người hay tổ chức ngoài cơ quan ("Courtesy of…", tên cá nhân, trường, viện) trừ khi trang ghi PD hay CC BY; loại ảnh đối tác (Schmidt Ocean Institute, MBARI) trừ khi trang gốc ghi giấy phép nhận được.
3. **Khung ảnh từ video tàu lặn tự hành (ROV):** cắt bỏ dải chữ, giờ, toạ độ và hai chấm laser đỏ; cánh tay máy, đèn tàu không ở giữa hình. Áp cho các ảnh biển sâu của bài 1 (`explore_seamount`, `tray_deep_mud`, thẻ `seamount_card`).
4. **Hình vẽ mới là giấy cắt style E** (Quyết định 5): lớp giấy chồng, không nét viền, không gradient, màu từ design tokens, bóng giấy nướng sẵn. Brief mở đầu `[hình vẽ]`, ghi "giấy cắt style E (SK-066)". Không mũi tên, không chữ, không số. Nước càng sâu càng sẫm: các lớp giấy từ gỉ đồng nhạt tới chàm.
5. **Một câu, một kệ: một kiểu hình.** Đáp án đúng không là hình vẽ duy nhất giữa ảnh chụp, và ngược lại. Ở bài 1 tới 4, câu q4 bài 1 và câu q2 bài 2 toàn giấy cắt (designer 23/11: không có ảnh chụp muối đang tan với giấy phép nhận được, nên cả ba thẻ của q2 bài 2 thành giấy cắt); mọi câu, mọi kệ khác toàn ảnh chụp.
6. **Không dùng:** người lặn, tàu lặn, tàu thuyền làm chủ thể; người cầm, chạm con vật; con vật nuôi nhốt, chết, mắc lưới, dạt bờ; cảnh ăn mồi có máu; rác, nhựa, dầu, san hô trắng bệch; ruộng muối; bản đồ, quả địa cầu, ảnh vệ tinh thấy vùng Đông Nam Á kể cả ở mép; ảnh có tên "Biển Đông", "South China Sea", "Hoàng Sa", "Trường Sa", "Paracel", "Spratly" trong tiêu đề hay mô tả; hình có chữ, số, nhãn, logo, watermark, thang đo.
7. **Khung ảnh (luật SK-065, nay ở `TEMPLATE.md`):** hình ghép ở ô Học vừa khung dọc 0,8 tới 0,89 trên 1; thẻ `order_sequence` không trỏ `same_as` tới hình ghép ngang; `alt` của hình câu hỏi không lộ đáp án; chủ thể không chạm mép ở mọi khung mà ảnh được dùng.

**Danh sách hình giấy cắt** (designer ghi lại ở "Ghi chú designer" của ticket):

| Bài | Key | Nội dung | Dùng lại ở |
| --- | --- | --- | --- |
| 1 | `explore_trench` | **Sơ đồ mặt cắt đáy biển** (mẫu đã qua phiên chính 23/11; xuất 1024×1024, chủ thể trong khung dọc 0,8): nhìn ngang, không đúng tỉ lệ (kéo cao). Từ trái qua: đất liền (bãi cát, đồi xanh), thềm nông thoai thoải, mép thềm dốc xuống, đồng bằng sâu phẳng rộng, một núi ngầm đỉnh còn dưới mặt nước, một núi nhô lên khỏi mặt nước thành đảo có cây, một vực hẹp rất sâu, đáy vực sâu hơn chiều cao đồi trên đất liền nhiều lần; nước càng sâu càng sẫm (gỉ đồng tới chàm) | Bài 6 w3 trỏ hình này bằng gợi ý (chữ), không dùng lại hình; bài 5, 8 không dùng lại |
| 1 | `q4` | Hình câu hỏi câu q4: cùng bộ mảnh, nhìn ngang từ bờ ra biển, chỉ thấy bờ cát mép trái và mặt nước; phần dưới nước là một lớp chàm trơn, không thấy đáy | — |
| 1 | `q4_shelf`, `q4_plain`, `q4_trench` | Ba thẻ dọc 768×1024 (thẻ khoảng 0,72:1) cắt riêng (không `same_as`) từ bộ mảnh của `explore_trench`: thềm nông sát bờ (nước sáng); đồng bằng sâu phẳng (nước chàm); vực hẹp rất sâu (nước chàm sẫm nhất) | — |
| 1 | từ `trench` | Bản 4:3 cắt riêng (file chọn ảnh ghi `own`, không `same_as` tới `q4_trench`): vực ở giữa, đáy vực không chạm mép | — |
| 3 | `explore_grown_up` | Ô Cùng người lớn: bạn nhỏ và người lớn nắm tay, đứng trên bãi cát khô nhìn ra biển có sóng nhỏ, vẽ từ phía sau; không ai ở dưới nước | — |
| 3 | `explore_tide` | **Đã vẽ (designer 23/11):** không có cặp ảnh thật cùng chỗ, cùng góc với giấy phép nhận được. Hai khung xếp trên dưới cùng một bãi cát nhìn ngang, mốc chung là một tảng đá có cây nhỏ trên đỉnh và hàng cây trên bờ: trên triều lên (nước dâng sát chân tảng đá, gần như không còn bãi), dưới triều xuống (lộ bãi cát ướt rộng, vài vũng nước). Không Mặt Trăng, không Mặt Trời. `q5_high`, `q2_tide` (trước SK-117 khoá `tray_high_tide`, `tray_low_tide`) vẫn là ảnh chụp (Hopewell Rocks, cùng nơi; từ 23/11 cùng mùa hè, chỉ khác mực nước) | Bốn thẻ Chơi bài 3 (SK-117) dựng lại từ cùng bộ mảnh |
| 2 | `q2_freeze`, `q2_dissolve`, `q2_burn` | Ba thẻ từ câu q2 (1:1): cốc nước có đá; thìa đổ muối vào cốc, hạt muối chìm xuống nhỏ dần, mờ dần; một cây nến cháy. Vẽ vì không có ảnh chụp muối đang tan hợp lệ (một câu một kiểu hình) | từ `dissolve` (theo `q2_dissolve`) |
| 2 | `q2` | Hình câu hỏi câu q2 (content-editor thêm 23/11 theo luật một câu một kiểu hình; trước là ảnh `tray_shallows`): cùng bộ mảnh, một cốc thuỷ tinh đầy nước trong, không muối, thìa, đá, lửa; khung 4:3. **Designer cần vẽ thêm** | — |
| 4 | — | Không có hình vẽ | — |
| 5 | `explore_light` | **Sơ đồ mẫu thứ hai** (đã qua phiên chính 23/11; đầu mực bo tròn, lớp trên tươi hơn): 1024×1024, chủ thể trong khung dọc 0,8, cột nước từ mặt biển xuống sâu; tia nắng giấy vàng hoè ngắn dần rồi tắt; các lớp nước gỉ đồng sáng, xanh lam, chàm, chàm sẫm gần đen; lớp trên có rong và đàn cá nhỏ, lớp giữa một con mực nhạt, lớp đáy chỉ một chấm sáng của cá lồng đèn | Phương án thay câu q4 bài 5 nếu không có ảnh `q4_dim` (ba thẻ cắt dọc từ bộ mảnh này, cả câu thành giấy cắt) |
| 5 | `explore_glow` | **Thêm 23/11 (tester vòng 1 lỗi 3, ảnh sứa thật quá nhỏ cho ô Học):** đã vẽ, 1024×1024, chủ thể trong x 150 tới 880; nền nước chàm gần đen (hai lớp); một con cá nhỏ thân dẹt có hàng tám đốm sáng xanh nhạt dọc bụng (giống cá rìu); một con sứa dù trong mờ, vành có đốm sáng vàng hoè, xúc tu mảnh; hai đốm sáng xa, chấm sáng li ti. `alt` "Deep sea animals with glowing spots in the dark". Ánh sáng là đốm giấy trên chính con vật, không tia chiếu vào. Ảnh sứa thật chuyển sang món kệ `tray_glow_jelly`, nay là lựa chọn `q3_jelly` (SK-117) | từ `glow` dùng bản 4:3 cắt riêng |
| 6 | `explore_migrate` | Khung dọc, nhìn nghiêng từ trên xuống mặt biển: nửa trên biển lạnh (chàm nhạt, băng trôi, chấm hồng là thức ăn), nửa dưới biển ấm (gỉ đồng sáng, đảo tròn không giống nơi thật); dải đường đi kem nhạt cong nối hai vùng; ba cá voi lưng gù (vẽ nhìn ngang cho dễ nhận) mờ dần theo chiều lạnh tới ấm, bản rõ nhất có cá voi con; biển ấm chỉ thể hiện bằng màu nước (bỏ Mặt Trời giấy 23/11, tester vòng 1 lỗi 9). Không bản đồ, đất liền thật, mũi tên | từ `migrate` dùng bản 4:3 cắt riêng `vocab.migrate` (file `ca-voi-va-rua-bien-di-xa.vocab.migrate.jpg`), không `same_as` |
| 7 | `explore_zone` | Khung dọc, chuỗi hai khung xếp trên dưới, cùng một mặt cắt bờ đá có một tảng đá nhọn làm mốc: trên là triều lên (nước gỉ đồng phủ kín); dưới là triều xuống (đá lộ ra phủ rong, hõm đá còn vũng nước có sao biển, ốc). Không vẽ Mặt Trăng | — |
| 7 | `explore_safe` | Ô Cùng người lớn (vẽ lại 23/11, nền bờ đá): dải đá ướt sẫm có rong sát mép nước, phiến đá khô sáng gần người xem, vũng triều trong hõm đá có sao biển, ốc; người lớn (áo gỉ đồng) và bạn nhỏ (áo đỏ son) ngồi xổm quay lưng, chỉ nhìn, không chạm nước hay con vật; biển lặng ở xa. `alt` "A grown-up and child by a rocky tide pool" | — |
| 8 | — | Không có hình vẽ mới. Ô `explore_two_kinds` là hình ghép hai ảnh phóng to (`tray_green` trên, `tray_copepod` dưới), khung dọc | — |
| 3 | `arrange_high`, `arrange_going_out`, `arrange_low`, `arrange_coming_in` | **SK-117 (05/12), đã vẽ:** bốn thẻ Chơi `cycle` vuông 1024, cùng cảnh `explore_tide`, cả bốn dựng lại từ cùng bộ mảnh (khung cũ quá dẹt, không cắt được): triều lên (nước tới chân tảng đá), nước rút (lớp cát ướt sẫm, hai vũng), triều xuống (lớp cát ướt sẫm, ba vũng), nước dâng (cát khô xuống tận mép nước, hai lưỡi sóng bọt trắng). Mã vẽ `sk117.mjs`. Brief ở bài 3 | — |
| 5 | `arrange.background_image` | **SK-117 (05/12), đã vẽ:** nền Chơi `stack` 5:6 (854×1024), cùng màu `explore_light`, ba tầng cao bằng nhau: gỉ đồng sáng có bốn tia nắng; xanh lam thẫm có một tia ngắn tắt dần; chàm gần đen có tuyết biển li ti rơi trên đáy bùn nâu. Không con vật, không rong, không chấm sáng của con vật | — |

- File giấy cắt: `content/images/own/dai-duong/<slug bài>.<khoá hình>.jpg`, script `design/illustrations/dai-duong/render.mjs` (bộ mảnh `sea.mjs`).
- Bài 5 tới 8 thêm năm hình giấy cắt ở ô Học (thêm `explore_glow` bài 5 ngày 23/11) và hai bản 4:3 cho từ `migrate`, `glow`. Mọi câu Khởi động, Quiz và mọi thẻ Chơi của bài 5 tới 8 là ảnh chụp (ảnh phóng to tính là ảnh chụp); riêng nền `stack` bài 5 là giấy cắt (SK-117).

### Hình dùng chung (gốc ở bài 1 tới 7 và các chủ đề trước, để bài sau dùng lại)

| Key gốc · bài | Nội dung | `alt.en` · `alt.vi` |
| --- | --- | --- |
| `tray_deep_ocean` · `da-va-dat/vo-trai-dat` | Mặt đại dương xanh thẫm tới chân trời | Deep blue ocean with no land · Đại dương xanh thẫm, không thấy đất liền |
| `q2_ocean_floor` · `da-va-dat/vo-trai-dat` | Đáy biển sâu tối (NOAA) | The dark sea floor deep underwater · Đáy biển sâu tối dưới nước |
| `tray_pacific` · `be-mat-trai-dat/cac-chau-luc-va-dai-duong` | Cá voi lưng gù nhảy giữa đại dương | A whale in a wide blue ocean · Cá voi giữa đại dương xanh |
| `tray_full_sea` · `he-mat-troi/mat-trang-trang-tron-trang-khuyet` | Trăng tròn trên mặt biển đêm | A full Moon above the night sea · Trăng tròn trên mặt biển đêm |
| `explore_shelf` · bài 1 | Nước nông xanh nhạt chuyển dần sang xanh thẫm, nhìn từ trên cao | Light blue shallow water turning deep blue · Nước nông xanh nhạt chuyển dần sang xanh thẫm |
| `explore_trench` · bài 1 | Giấy cắt mặt cắt đáy biển | The ocean floor, from shore to deep trench · Đáy biển từ bờ ra tới vực sâu |
| `explore_seamount` · bài 1 | San hô, bọt biển trên núi ngầm (NOAA) | Corals and sponges on an undersea mountain · San hô và bọt biển trên một ngọn núi dưới biển |
| `explore_volcano_island` · bài 1 | Đảo núi lửa nhô lên giữa biển | A volcano island rising out of the sea · Đảo núi lửa nhô lên giữa biển |
| `tray_shallows` · bài 1 | Nắng trên đáy cát nông | Sunlight on a shallow sandy sea floor · Nắng chiếu trên đáy cát nông |
| `tray_seagrass` · bài 1 | Cỏ biển vùng nước nông | Green seagrass in bright, shallow water · Cỏ biển xanh trong làn nước nông, sáng |
| `tray_deep_mud` · bài 1 | Hải sâm trên đáy bùn biển sâu (NOAA) | A sea cucumber on flat, dark mud · Hải sâm trên đáy bùn phẳng, tối |
| `explore_dried` · bài 2 | Muối trắng đọng trên đá khi vũng nước biển khô | White salt left on a dry rock · Muối trắng đọng lại trên tảng đá khô |
| `q3_fish` · bài 2 (trước SK-117: `tray_fish_school`) | Đàn cá biển (bài 4 ảnh giỏ "Fish" dùng lại) | A school of fish in the blue sea · Đàn cá bơi giữa biển xanh |
| `explore_wind` · bài 3 | Sóng bạc đầu ngày gió | Windy sea with white-topped waves · Biển ngày gió, sóng bạc đầu |
| `q5_high`, `q2_tide` · bài 3 (trước SK-117: `tray_high_tide`, `tray_low_tide`) | Hopewell Rocks mùa hè lúc triều lên, triều xuống (cùng nơi, cùng mùa; đổi 23/11) | Sea water all around tall rocks at high tide · Nước biển dâng quanh các cột đá lúc triều lên; Wet sea floor around tall rocks at low tide · Đáy biển ướt lộ ra quanh các cột đá lúc triều xuống. Ở câu mà chữ câu hỏi có "high tide", "low tide" thì bỏ vế "at high tide", "at low tide" (bài 3 q5) |
| `q3_low_rocks` · bài 3 (trước SK-117: `tray_low_rocks`) | Bãi đá phủ rong lộ ra lúc triều xuống, có vũng nước | Seaweedy rocks out of the water · Bãi đá phủ rong lộ khỏi mặt nước |
| `explore_polyp` · bài 4 | Cận cảnh pô-líp san hô | Close-up of tiny coral polyps · Cận cảnh những pô-líp san hô tí hon |
| `explore_reef_home` · bài 4 | Rạn san hô đông cá, có rùa | A busy reef with fish and a turtle · Rạn san hô đông vui với cá và rùa |
| `tray_turtle` · bài 4 | Rùa biển bơi trên rạn | A sea turtle swimming over a reef · Rùa biển bơi trên rạn san hô |
| `tray_reef_fish` · bài 4 | Đàn cá rạn nhiều màu quanh san hô (NOAA); bài 5 `q1_warm`, `q2_reef`, bài 7 `w1_reef` dùng lại | Colourful fish around coral · Những con cá nhiều màu quanh san hô |
| `explore_far_below` · bài 5 | Nắng ở trên, nước xanh thẳm sẫm dần xuống dưới (ảnh chụp ngước lên mặt nước) | Sunlight fading into deep blue water · Nắng nhạt dần trong làn nước xanh thẳm |
| `explore_cold` · bài 5 | Bạch tuộc Dumbo sát đáy bùn (NOAA) | A soft, pale octopus with fins like ears · Con bạch tuộc mềm, màu nhạt, có vây như đôi tai |
| `q4_bright` · bài 5 | Tia nắng dưới mặt biển | Sunbeams shining down into blue water · Tia nắng chiếu xuống làn nước xanh |
| `q3_silver_fish` · bài 5 | Đàn cá vảy bạc lấp lánh | Silver fish flashing in the sunlight · Đàn cá vảy bạc lấp lánh dưới nắng |
| `tray_hatchetfish` · bài 5 | Cá rìu biển sâu phát sáng xanh ở bụng | A small fish glowing blue in the dark · Con cá nhỏ phát sáng xanh trong bóng tối |
| `explore_humpback` · bài 6 | Cá voi lưng gù mẹ và con | A big whale and a baby whale swimming · Cá voi mẹ và cá voi con bơi cạnh nhau |
| `q1_food` · bài 6 | Đàn tôm tí hon (krill), bản cắt 5:2. Cùng ảnh, bản cắt vuông giữ ở mục gốc `q4_krill` bài 8 (SK-117) | A swarm of tiny pink shrimp · Một đàn tôm tí hon màu hồng |
| `q1_eggs` · bài 6 (trước SK-117: `tray_nest`) | Tổ trứng rùa (bản cắt 5:2). Cùng ảnh, bản cắt vuông cũ giữ ở mục gốc `q2_nest` bài 6 (thẻ `q4_eggs` bài 6, `q2_nest` bài 7 trỏ `q2_nest`). Từ `nest` bài 6 là ảnh khác từ SK-117 | Round white eggs in a hole in the sand · Những quả trứng tròn trắng trong hố cát |
| `q2` · bài 6 (hình câu q2; trước SK-117: `tray_tracks`) | Vệt rùa bò | Turtle tracks across a sandy beach · Vết rùa bò ngang bãi cát |
| `w1_sand` · bài 6 | Cát chụp gần | Grains of sand up close · Những hạt cát chụp gần |
| `explore_pool` · bài 7 | Vũng triều (không có ốc mượn hồn) | A rocky pool full of sea life · Vũng nước giữa đá đầy sinh vật biển |
| `tray_starfish` · bài 7 | Một con sao biển màu cam trên đá (thẻ Chơi, q3, từ `cling`; bài 4 ảnh giỏ "Other animals") | An orange starfish holding on to a wet rock · Con sao biển màu cam bám trên tảng đá ướt |
| `q1_cling` · bài 7 | Một con sao biển màu tím trên đá, ảnh khác, cắt 5:2 (q1, q5 bài 7; w1 bài 8) | A purple starfish holding on to a wet rock · Con sao biển màu tím bám trên tảng đá ướt |
| `tray_hermit` · bài 7 | Ốc mượn hồn trong vỏ | A hermit crab tucked inside a shell · Ốc mượn hồn thu mình trong vỏ ốc |
| `tray_barnacles` · bài 7 | Hà trên đá | Many small white barnacles on a rock · Rất nhiều con hà trắng nhỏ bám trên đá |

### Ghép ý chính với ô Học (`KeyPointPictures.match`)

Đã tính tay theo bốn bước của `apps/ios/Packages/SKKit/Sources/LessonPlayer/LessonRecap.swift` (chữ thường; bỏ từ hai chữ cái trở xuống và từ dừng; cắt đuôi `ies`/`es`/`s`/`ed`/`ing`; cắt `e` cuối khi còn hơn ba chữ). Điểm tính trên nhãn cộng câu chính của ô. Người sửa câu ý chính, nhãn hay câu chính ô Học tính lại bảng này. Ở bài 5 tới 8, mỗi ý chính trùng nguyên câu chính ô của nó.

| Bài | Ý 1 → ô (điểm) | Ý 2 → ô (điểm) | Ý 3 → ô (điểm) | Ô không ghép |
| --- | --- | --- | --- | --- |
| 1 | Shelf (near, land, ocean, floor, shallow, shelf = 6) | Trench (far, floor, deep, valley = 4; chữ "trench" không còn ở ý chính, SK-148) | Seamount (mountain, sea = 2, tính tay; có thể 3 nếu "under" không là từ dừng; ô Volcano island chỉ 1: island; ô Shelf, Trench 0) | Ocean, Volcano island |
| 2 | Dissolved (salt, water, sea, mix, tast, salty = 6; "dissolv" không còn ở ý chính, SK-148) | From rocks (river, carry, littl, salt, rock, sea = 6) | Salt stays (salt, stay, sea, long, tim = 5) | Fresh or salty, Dried up |
| 3 | Wind waves (wind, blow, sea, mak, wav = 5) | Tide (day, sea, ris, fall, tid = 5) | The Moon's pull (moon, pull, sea, mak, tid = 5) | Moving sea, With grown-ups |
| 4 | Tiny animals (coral, made, many, tiny, animal, call, polyp = 7; SK-148) | Skeleton (tiny, animal, build, stony, skeleton, around, itself = 7; SK-148: nhãn ô "Stony skeleton" đổi thành "Skeleton", câu chính "Each tiny animal builds…") | Busy home (many, sea, animal, make, home, coral, reef = 7; SK-148: câu chính "Many sea animals make their home in a coral reef.") | Warm seas |

- SK-148 (09/12): thứ tự ô bài 2 đổi (Ngọt hay mặn · Hoà tan · Khô đi · Từ đất đá · Muối ở lại), nên ghép bài 2 theo vị trí là [2,4,5] (trước [2,3,4]); ba bài còn lại [2,3,4] giữ. Bảng này tính tay, chờ `validate --key-points`.
| 5 | Light fades (sunlight, reach, top, sea, deeper, water, darker = 7) | Cold, heavy (deep, down, water, cold, press, hard = 6) | Glowing animals (deep, sea, animal, glow, find, food = 6) | Far below, No plants |
| 6 | Migration (sea, animal, swim, far, year, return, migrat = 7) | Humpback whales (humpback, whale, feed, cold, sea, swim, warm, baby = 8) | Sea turtles (sea, turtl, liv, mother, com, beach, lay, egg = 8) | Air breathers, Baby turtles |
| 7 | Tide zone (tid, cover, rocky, shor, leav, dry = 6) | A tough home (shor, animal, must, surviv, big, wav, dry = 7) | Holding on (animal, stay, safe, own, way = 5, cộng "each" nếu không phải từ dừng; ô A tough home chỉ 1: animal) | Tides, Tide pools, With grown-ups |
| 8 | Tiny drifters (tiny, liv, thing, drift, sea, call, plankton = 7) | Two kinds (tiny, plant, using, sunlight, food, other, animal = 7) | Food for many (sea, animal, eat, plankton, even, biggest, whale = 7); **ô số 5** (SK-148: ô Sóng phát sáng lên số 4) | Food chains, Glowing waves |

- Bài 1 ý 1 cũng chung một từ (ocean) với ô Ocean; ý 3 chung hai từ với ô Shelf (ocean, floor) nhưng ô Seamount ba điểm, xếp trước.
- Bài 2: "sea" và "salt" có ở cả ba ý chính và gần hết các ô, nên mỗi ý chính được viết để chung ít nhất năm từ với ô của nó. Ô Dried up chung ba từ với ý 1 (sea, water, salt) nhưng ô Dissolved sáu điểm.
- Bài 4: ý 3 chung hai từ với ô Warm seas (coral, reef) và ô Tiny animals (coral, animal); ô Busy home bốn điểm, xếp trước.
- Bài 5 tới 8, dòng gần "yếu" nhất: bài 5 ý 3 chung hai từ với ô Far below (deep, sea); bài 6 ý 3 chung ba từ với ô Air breathers (sea, turtl, com); bài 7 ý 1 chung hai từ với ô With grown-ups (tid, leav); bài 8 ý 2 chung hai từ với ô Food chains (food, plant). Ô đúng của mỗi ý đều sáu điểm trở lên, xếp trước.

### Khởi động (giãn cách)

Mốc theo `rules.json` (`discoverer.warmup`): "hôm trước" là bài liền trước; "khoảng một tuần" là năm tới mười bài trước; "rất xa" là hai mươi mốt tới bốn mươi lăm bài trước. Discoverer #1 tới #7 có bốn mươi lăm bài đang chơi (5, 5, 4, 4, 5, 14, 8), nên bài 1 của chủ đề này là bài thứ bốn mươi sáu. Vị trí hay dùng: *Bề mặt Trái Đất* bài 1 thứ 1, bài 2 thứ 2, bài 4 thứ 4, bài 5 thứ 5; *Hô hấp* bài 1 thứ 11, bài 4 thứ 14; *Nắng, mưa, gió, mây* thứ 19; *Mùa mưa bão* thứ 21; *Đá và đất* bài 6 thứ 29, bài 13 thứ 36, bài 14 thứ 37; *Hệ Mặt Trời* bài 1 tới 8 thứ 38 tới 45.

| Bài | w1 | w2 | w3 |
| --- | --- | --- | --- |
| 1 | `da-va-dat/vo-trai-dat` (mười bài, khoảng một tuần), TF "The crust under the ocean is thinner than under land." · Đúng | `be-mat-trai-dat/cac-chau-luc-va-dai-duong` (bốn mươi bốn bài, rất xa), SC "What is an ocean?" · vùng nước mặn rất rộng ✓; vùng đất rất rộng; hồ nước ngọt | `prior_knowledge` (Explorer #9 bài 5), TF "An island floats on the sea, like a boat." · Sai |
| 2 | bài 1 (hôm trước), SC "Which one is the top of a sea mountain?" · đảo núi lửa ✓; đáy cát nông; đáy bùn biển sâu (SK-169, `version` 3: trước TF "Some mountains under the sea rise up as islands." · Đúng; SK-148: bản đầu "Some seamounts rise above the sea as islands" mâu thuẫn với ô Núi ngầm bài 1 "đỉnh nằm dưới nước") | `be-mat-trai-dat/cac-chau-luc-va-dai-duong` (bốn mươi lăm bài, rất xa), TF "Oceans are huge areas of salty water." · Đúng | `prior_knowledge` (Explorer #4 bài 5), TF "River water is as salty as sea water." · Sai |
| 3 | bài 2 (hôm trước), SC "What brings salt to the sea?" · dòng sông ✓; cá voi; ánh nắng (SK-169, `version` 2: trước TF "Sea salt comes from rocks on land." · Đúng) | `he-mat-troi/mat-trang-trang-tron-trang-khuyet` (bảy bài, khoảng một tuần), TF "The Moon goes around Earth." · Đúng | `thoi-tiet-va-thien-tai/mua-mua-bao` (hai mươi bảy bài, rất xa), TF "A typhoon brings calm, flat seas." · Sai |
| 4 | bài 3 (hôm trước), SC "What makes the tide come in each day?" · Mặt Trăng kéo ✓; gió; mưa | `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat` (chín bài, khoảng một tuần), TF "The Sun gives us light and warmth." · Đúng | `prior_knowledge` (Explorer #4 bài 5), TF "Coral reefs are cold and have few fish." · Sai |
| 5 | bài 4 (hôm trước), SC "Where do coral reefs grow best?" · biển ấm và nông ✓; biển có băng; dòng sông | `he-mat-troi/mat-trang-trang-tron-trang-khuyet` (chín bài, khoảng một tuần), TF "The Moon makes its own light." · Sai | `nao-bo-va-giac-quan/giac-quan-cua-con-vat` (ba mươi hai bài, rất xa), TF "Owls see well when there is very little light." · Đúng |
| 6 | bài 5 (hôm trước), FBB "No plants grow in the deep sea. There is no {1}." · sunlight ✓; sand; salt | `ho-hap/moi-loai-tho-mot-kieu` (ba mươi bảy bài, rất xa), TF "A whale comes up to breathe air." · Đúng | bài 1 (năm bài, khoảng một tuần), TF "The deepest sea is deeper than the tallest mountain." · Đúng |
| 7 | bài 6 (hôm trước), SC "Where do mother sea turtles lay their eggs?" · bãi cát ✓; biển sâu; rạn san hô | bài 2 (năm bài, khoảng một tuần), TF "When sea water dries on a rock, salt is left." · Đúng | bài 3 (bốn bài trước), TF "Wind blowing over the sea makes waves." · Đúng (SK-148 vòng 3: trước `da-va-dat/da-bi-bao-mon-theo-thoi-gian`, "Waves slowly wear away rocks on the shore.", ý đó không còn bài nào dạy; `version` 2) |
| 8 | bài 7 (hôm trước), SC "Which animal moves into empty shells as it grows?" · ốc mượn hồn ✓; sao biển; con hà | bài 1 (bảy bài, khoảng một tuần), TF "The ocean floor has deep trenches and tall mountains." · Đúng (hỏi lại câu "Em nghĩ sao?") | bài 4 (bốn bài), TF "Coral is a plant that grows on rocks." · Sai |

- Bài 1 tới 4 đã đủ ba mốc cho cả chủ đề (SK-065 Quyết định PM 1): "hôm trước" (bài 2, 3, 4), "khoảng một tuần" (bài 1 w1, bài 3 w2, bài 4 w2), "rất xa" (bài 1 w2, bài 2 w2, bài 3 w3).
- Bài 1 không có câu "hôm trước": bài liền trước là *Nhật thực và nguyệt thực* (#7 bài 8), không nối được với đáy biển.
- Bài 5 tới 8 là bài thứ năm mươi tới năm mươi ba. Bài 5, 6 mỗi bài đủ ba mốc; bài 7 có "hôm trước" (bài 6), "khoảng một tuần" (bài 2) và một câu bốn bài trước (bài 3, SK-148 vòng 3, pm chọn hướng này), không còn mốc "rất xa". Bài 8 (bài ôn) chỉ ôn trong chủ đề (bài 7, 1, 4) và hỏi lại câu "Em nghĩ sao?" của bài 1, như #7 bài 8; câu w3 cách bài 4 bốn bài, chọn vì nối ô Học đầu (tảo trong san hô).
- Bài 7 không hỏi lại "Mặt Trăng kéo nước biển" vì bài 4 w1 đã hỏi; ý bài 3 nằm ở ô Học đầu bài 7.
- Bài được ôn dạy đúng ý câu ôn: bài 4 ô Warm seas; *Hệ Mặt Trời* bài 4 ý một; *Não bộ và giác quan* bài 4 ô `explore_night` (đúng nguyên câu); bài 5 ô Không có cây; *Hô hấp* bài 4 ô `explore_all`; bài 1 ý chính hai; bài 6 ý chính ba; bài 2 ô Dried up; bài 3 ô Sóng do gió (câu chính, w3 bài 7); bài 7 ô Vũng triều; bài 1 ý chính ba và câu "Em nghĩ sao?"; bài 4 `coral_is_a_plant` (đúng chữ `statement`).
- Ý Explorer chỉ hỏi bằng `prior_knowledge`, không trỏ bài Explorer.

### Đáp án Đúng/Sai

| Bài | Câu `true_false` | Đáp án |
| --- | --- | --- |
| 1 | w1 "The crust under the ocean is thinner than under land." | Đúng |
| 1 | w3 "An island floats on the sea, like a boat." | Sai |
| 1 | q5 "Put the tallest mountain in the deepest trench. Its top would stick out." | Sai |
| 1 | q6 `ocean_floor_is_flat` "Near the beach, the floor is flat sand. Far out, it has mountains." (SK-170, Na nói đúng) | **Đúng** |
| 2 | w2 "Oceans are huge areas of salty water." | Đúng |
| 2 | w3 "River water is as salty as sea water." | Sai |
| 2 | q5 "A river flows into the sea. The salt it carries stays there." (SK-170, đổi ý khỏi q4) | Đúng |
| 2 | q6 `sea_animals_make_salt` "Sea animals live in salty water. They must make the salt." | Sai |
| 3 | w2 "The Moon goes around Earth." | Đúng |
| 3 | w3 "A typhoon brings calm, flat seas." | Sai |
| 3 | q6 `tide_made_by_wind` "The wind pushes the sea up the beach. That makes high tide." | Sai |
| 4 | w2 "The Sun gives us light and warmth." | Đúng |
| 4 | w3 "Coral reefs are cold and have few fish." | Sai |
| 4 | q5 "Reefs near the shore grow best in cold, dark water." (SK-169 vòng 2) | Sai |
| 4 | q6 `coral_is_a_plant` "Coral stays in one place and has branches. But it is made of tiny animals." (SK-170, Na nói đúng) | **Đúng** |
| 5 | w2 "The Moon makes its own light." | Sai |
| 5 | w3 "Owls see well when there is very little light." | Đúng |
| 5 | q6 `plants_grow_in_deep_sea` "Plants love water. So the deep sea must be full of plants." | Sai |
| 6 | w2 "A whale comes up to breathe air." | Đúng |
| 6 | w3 "The deepest sea is deeper than the tallest mountain." | Đúng |
| 6 | q6 `sea_turtles_live_on_beach` "I saw a sea turtle on the beach. Mothers come ashore to lay eggs." (SK-170, Na nói đúng) | **Đúng** |
| 7 | w2 "When sea water dries on a rock, salt is left." | Đúng |
| 7 | w3 "Wind blowing over the sea makes waves." (SK-148 vòng 3) | Đúng |
| 7 | q6 `tide_pool_animals_are_stuck` "These animals are not lost. The pool is their home." | **Đúng** |
| 8 | w2 "The ocean floor has deep trenches and tall mountains." | Đúng |
| 8 | w3 "Coral is a plant that grows on rocks." | Sai |
| 8 | q6 `big_animals_eat_big_food` "The blue whale is the biggest animal. It must eat big fish." | Sai |

- **SK-170 (13/12), chỉ Quiz** (không Khởi động; bảng trên còn thiếu q ở vài bài, đếm theo file): trước Đúng 2 · Sai 9 (Đúng: 02 q5, 07 q6); sau Đúng 5 · Sai 6 (thêm 01 q6, 04 q6, 06 q6 Na nói đúng). Mô tả dưới đây là số cũ của cả Khởi động và Quiz.
- Bài 1 tới 4: mười lăm câu, sáu Đúng, chín Sai (SK-169: bài 2 w1, bài 3 w1 đổi `single_choice`, bài 4 thêm q5 Đúng). Bài 5 tới 8: mười hai câu, bảy Đúng, năm Sai; câu q6 bài 7 Na nói đúng (như #7 bài 7). Cả chủ đề: hai mươi bảy câu, mười ba Đúng, mười bốn Sai. Mọi câu đáp án Sai có `explanation_correct` đứng một mình được (thẻ "Ý sai → Ý đúng", SK-047).

### `multi_choice`: số đáp án đúng (SK-047, `multi_choice_correct_spread`)

| Bài | Câu | Số đáp án đúng |
| --- | --- | --- |
| 1 | q3 "Which ones are mountains?" | ba |
| 2 | q3 "Which ones bring salt to the sea?" | hai |
| 3 | q3 "Which ones happen because the Moon pulls on the sea?" | một |
| 4 | q3 "Which ones build the reef?" | hai |
| 5 | q3 "Which ones make their own light?" | hai |
| 6 | (SK-169: q3 "Which one comes onto the beach only to lay eggs?" đổi `single_choice`, không còn là `multi_choice`) | — |
| 7 | q3 "Which ones could you find in a tide pool?" | ba |
| 8 | q3 "Which ones eat plankton?" | ba |

- Cả chủ đề bảy câu `multi_choice` (SK-169: bài 6 q3 đổi `single_choice`): một đáp án một câu (bài 3), hai đáp án ba câu (bài 2, 4, 5), ba đáp án ba câu (bài 1, 7, 8). Không số nào quá một nửa số câu `multi_choice`.
- Format khác ở bài 5 tới 8: `order_sequence` bài 5 q4 (ba thẻ, nước từ sáng tới tối), bài 6 q4 (bốn thẻ, hành trình rùa), bài 8 q4 (bốn thẻ, chuỗi thức ăn biển, không mũi tên). Câu Từ mới (`fill_blank_bank` q2): `deep_sea`, `nest`, `shell`, `drift`.

### Thẻ thưởng (bộ mới `set: ocean`)

Key `ocean`, tên "Ocean cards" · "Thẻ đại dương" (SK-066 Quyết định 6). ios-dev thêm khoá `collectible.set.ocean`.

| Bài | Key · tên EN · VI | `rarity` | `tag` EN · VI | Em có biết? (`fact`) EN · VI | Hình |
| --- | --- | --- | --- | --- | --- |
| 1 | `seamount_card` Seamount · Núi ngầm | common | Mountain under the sea · Ngọn núi dưới biển | Some deep-sea animals on seamounts live for thousands of years. · Có con vật biển sâu trên núi ngầm sống hàng nghìn năm. (SK-148: bỏ chữ "corals", K14; ảnh giữ) | ảnh mới NOAA Okeanos Explorer "Coral garden Sibelius Seamount" (đổi 23/11): vườn san hô trên sườn đá núi ngầm, khác `explore_seamount` |
| 2 | `sea_salt_card` Sea salt · Muối biển | common | Left by the sea · Biển để lại | Spread all the sea's salt over the land. It would be taller than a tall building. · Thử trải hết muối trong biển lên đất liền. Lớp muối sẽ cao hơn cả một toà nhà cao tầng. | ảnh mới, tinh thể muối đọng tự nhiên trên đá ven biển, không ruộng muối |
| 3 | `big_wave_card` Big wave · Sóng lớn | common | Made by wind · Do gió tạo ra | A wave can cross a whole ocean to reach a beach. · Một con sóng có thể đi qua cả đại dương mới tới một bãi biển. | ảnh mới, sóng lớn cuộn tròn, không người lướt sóng |
| 4 | `brain_coral_card` Brain coral · San hô não | common | Looks like a brain · Trông như bộ não | A big brain coral can be hundreds of years old. · Một khối san hô não lớn có thể đã sống mấy trăm năm. | ảnh mới, khối san hô não dưới nước (NOAA) |
| 5 | `dumbo_octopus_card` Dumbo octopus · Bạch tuộc Dumbo | common | Flapping in the deep · Vẫy vây dưới biển sâu | It swims by flapping two fins, like ears. · Nó bơi bằng cách vẫy hai chiếc vây trông như đôi tai. | ảnh mới NOAA Okeanos Explorer (Commons `Grimpoteuthis_bathynectes.jpg`), bạch tuộc Dumbo bơi trong nước tối, khác góc `explore_cold` |
| 6 | `humpback_whale_card` Humpback whale · Cá voi lưng gù | common | Long flippers · Vây ngực dài | Its front flippers can be a third of its body. · Đôi vây ngực của nó dài tới một phần ba thân mình. | ảnh mới, cá voi dang vây ngực dài (NOAA), khác `explore_humpback` |
| 7 | `hermit_crab_card` Hermit crab · Ốc mượn hồn | common | Borrowed home · Nhà đi mượn | Sometimes hermit crabs line up by size to swap shells. · Có khi ốc mượn hồn xếp hàng theo cỡ để đổi vỏ cho nhau. | ảnh mới, ốc mượn hồn bò trên cát ướt, khác `tray_hermit` |
| 8 | `glowing_sea_card` Glowing sea · Biển phát sáng | rare | Night sparkles · Ánh sáng đêm | Each spark is one tiny living thing, flashing when touched. · Mỗi đốm sáng là một sinh vật tí hon, loé lên khi bị chạm vào. | ảnh mới, bờ biển đêm sóng sáng xanh, khác `explore_glow_sea` |

- Key không trùng thẻ đã có (grep `^### \w+_card` trong `content/`, 23/11: không có key nào ở bảng). Không làm thẻ rùa, bạch tuộc thường (`sea_turtle_card`, `octopus_card` đã có ở Explorer), không dùng key `whale` (bộ `breathing`). Bài 5 đổi từ `anglerfish_card` sang `dumbo_octopus_card` (23/11, không có ảnh hợp lệ cá lồng đèn sống): bạch tuộc Dumbo là loài biển sâu khác hẳn `octopus_card` (bạch tuộc thường, "đổi màu để ẩn nấp"); key và "Em có biết?" không trùng.
- `rarity`: bài 1 tới 7 `common`; thẻ bài cuối `rare` (như `total_eclipse_card`, SK-065 Quyết định PM 3).
- `[CẦN KIỂM]` từng thẻ ghi ở dòng `>` dưới thẻ trong bài.

### Còn mở

1. *(phiên chính, bước H2)* `level` chấm ra 3, danh mục đang ghi 2: đổi `content/syllabus.json` khối `new-oceans` thành `level: 3`.
2. *(chuyên môn)* Key `sea_animals_make_salt` chưa có nguồn nghiên cứu (SK-066 câu hỏi mở 4). Biên tập giữ key vì khớp câu q3, q6 bài 2; có nguồn tốt hơn thì đổi trước khi chạy `ids`.
3. *(designer)* Sơ đồ mẫu mặt cắt đáy biển (`explore_trench` bài 1) là một trong hai mẫu gửi phiên chính xem trước (SK-066 mục E). Ba thẻ q4 và hình câu hỏi `q4` dựng từ cùng bộ mảnh sau khi mẫu được duyệt.
4. *(xong 23/11)* Bài 3 `explore_tide`: designer dùng phương án giấy cắt (không có cặp ảnh thật cùng chỗ hợp lệ); brief đã sửa theo hình. Bài 2 câu q2 cũng chuyển sang giấy cắt; hình câu hỏi `q2` (cốc nước trong) là hình mới designer cần vẽ thêm.
5. *(PM)* Số từ EN trên màn Học của bài 1 tới 4 khoảng ba mươi tư tới ba mươi tám (năm ô ở bài 1, 2, 3; bốn ô ở bài 4), hơi quá ba mươi như #7 (SK-065 Quyết định PM 2). Ghi ở Ghi chú cho dev từng bài.
6. *(dev, PM)* Câu "Em nghĩ sao?" (`think_first`) của bài 1 vẫn là đề xuất schema v1.1; bài 8 hỏi lại bằng một câu Khởi động thường.
7. *(chuyên môn, Duy)* `[CẦN KIỂM]` của cả chủ đề; nghe clip VI "pô-líp", "thềm lục địa", "Ha-oai", "Ai-xơ-len", "Ca-na-đa", "Biển Chết", "Côn Đảo".
8. ~~*(biên tập viên bài 5–8)* Điền các dòng bài 5 tới 8 của các bảng; sửa `note` bốn key bài 5 tới 8.~~ **Xong 23/11:** đã gom từ ticket mục "Ghi chú content-editor (bài 5–8)"; `correction` của `big_animals_eat_big_food` đổi sang bản chín từ, khớp câu q6 bài 8.
9. *(PM)* Số từ EN trên màn Học bài 5 tới 8 khoảng ba mươi tư tới bốn mươi (bài 7 có ô Cùng người lớn), như mục 5.
