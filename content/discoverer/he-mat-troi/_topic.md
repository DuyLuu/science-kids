---
id: 6fb68f11-315e-4426-b9cf-036e813d3ae3
slug: he-mat-troi
age_group: discoverer
order: 7
strand: earth_sky
level: 4
difficulty:
  abstraction: 3
  prior_knowledge: 2
  misconception: 3
  vocabulary: 2
  science_skill: 2
prerequisites: [be-mat-trai-dat]
is_free: false
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: The Solar System
vi: Hệ Mặt Trời
> Giữ đúng tên ở `content/syllabus.json` (key `new-solar-system`, Discoverer số bảy). `id` để trống: phiên chính gắn `topic_id` của danh mục khi chạy `ids` (SK-065 mục H).

## Câu hỏi lớn
en: Where is Earth in space? What moves around what?
vi: Trái Đất ở đâu trong vũ trụ? Cái gì quay quanh cái gì?
> Đúng câu gợi ý của SK-065 mục A. Năm và bốn từ EN. Vế một: bài 1 (quả cầu trong vũ trụ), bài 2 (hệ Mặt Trời), bài 3 (Mặt Trời là một ngôi sao), bài 5, 6 (các hành tinh). Vế hai: bài 1 (Trái Đất tự quay), bài 2 (Trái Đất quay quanh Mặt Trời), bài 4 (Mặt Trăng quay quanh Trái Đất), bài 7 (sao chổi đi quanh Mặt Trời), bài 8 (ba vật thẳng hàng).

## Misconceptions

### sun_moves_around_earth
id: d6b6e4f9-9b0d-4dba-91ba-3f5a5d34b0f1
statement.en: The Sun goes around Earth every day.
statement.vi: Mỗi ngày, Mặt Trời đi một vòng quanh Trái Đất.
correction.en: Earth spins, so the Sun only seems to move.
correction.vi: Trái Đất tự quay nên Mặt Trời chỉ như đang di chuyển.
> [CẦN KIỂM] Quan niệm "Mặt Trời đi quanh Trái Đất làm ra ngày và đêm" có trong các nghiên cứu về mô hình Trái Đất của trẻ tiểu học (biên tập nhớ Vosniadou và Brewer, năm một nghìn chín trăm chín mươi tư; chưa tra lại). Một vòng tự quay tính theo Mặt Trời khoảng hai mươi bốn giờ; chữ cho trẻ chỉ nói "một ngày và một đêm".
note: Bài một (*Trái Đất tự quay: ngày và đêm*): ý chính hai, ba; ô Học `explore_seems` (ngồi tàu thấy hàng cây như chạy); câu q6 gắn key (Na chưa đúng: "The Sun crosses our sky, so it goes around Earth."). `explanation_correct` câu q6 đúng chữ `correction`. Bài tám hỏi lại câu "Em nghĩ sao?" của bài một ở Khởi động. Khác key Explorer `sun_stays_still` (mức thấy: Mặt Trời mọc, lên cao, lặn). Nháp AI 23/11/2026.

### seasons_from_distance
id: d39c37f7-18b3-4d76-9755-5f972f34ce72
statement.en: Summer is hot because Earth is closer to the Sun.
statement.vi: Mùa hè nóng là vì Trái Đất ở gần Mặt Trời hơn.
correction.en: Distance does not make summer. North and south have opposite seasons at once.
correction.vi: Mùa hè không do Trái Đất ở gần Mặt Trời. Cùng một lúc, nửa bắc và nửa nam Trái Đất có hai mùa ngược nhau.
> [CẦN KIỂM] Khoảng cách Trái Đất tới Mặt Trời chỉ đổi khoảng ba phần trăm trong năm; Trái Đất gần Mặt Trời nhất vào đầu tháng Một, lúc nửa phía bắc đang mùa đông. Chữ cho trẻ không đưa ý này, chỉ bác bằng bằng chứng hai nửa trái mùa cùng lúc (SK-065 bài 2). Rubric `syllabus-progression.md` mục 3 ghi đích danh quan niệm này là "cứng đầu".
note: Bài hai (*Trái Đất quay quanh Mặt Trời: một năm*): ô Học `explore_opposite` (châu Âu, Nhật Bản, miền Bắc Việt Nam mùa hè thì nước Úc mùa đông), câu q4 (áp dụng), câu q6 gắn key (Na chưa đúng: "Summer is hot because Earth is closer to the Sun."). Không nói trục, nghiêng, vì sao có mùa (Scientist "Hệ Mặt Trời và trọng lực" bài 4). Câu `correction` hai câu, mỗi câu tối đa mười từ (năm và tám từ). Nháp AI 23/11/2026.

### sun_not_a_star
id: ce72a7b3-575e-496a-8c34-c35a3ba27847
statement.en: The Sun is not a star. Stars are tiny.
statement.vi: Mặt Trời không phải là ngôi sao. Sao thì bé tí.
correction.en: The Sun is a star. Other stars only look tiny from far away.
correction.vi: Mặt Trời là một ngôi sao. Các sao khác chỉ trông nhỏ vì ở rất xa.
> [CẦN KIỂM] Mặt Trời là một ngôi sao cỡ trung bình; nhiều ngôi sao to hơn Mặt Trời rất nhiều. Quan niệm "Mặt Trời không phải sao" có trong danh sách quan niệm sai về thiên văn của trẻ (biên tập nhớ, chưa tra nguồn cụ thể).
note: Bài ba (*Mặt Trời là ngôi sao gần ta nhất*): ý chính một, ba (SK-144 đổi thứ tự ý chính 2, 3); ô `explore_star`, `explore_far_suns`; kệ Chơi (ngôi sao của ta, các ngôi sao ở xa); câu q1, q3; câu q6 gắn key (Na chưa đúng: "Stars are tiny dots. The Sun is too big to be one."). Explorer #10 có key `stars_are_tiny` (mức thấy: sao to nhưng ở xa); bài này đi tiếp: các ngôi sao là những mặt trời ở xa. Nháp AI 23/11/2026.

### moon_phases_earth_shadow
id: 9018defe-757c-49d1-b98f-d80799187d0f
statement.en: The Moon looks thin because Earth's shadow covers it.
statement.vi: Trăng trông mảnh vì bóng Trái Đất che mất.
correction.en: A thin Moon is still half lit. We see only a small part of it.
correction.vi: Trăng mảnh vẫn được chiếu sáng một nửa. Ta chỉ thấy một phần nhỏ của nửa đó.
> SK-144 (content-editor G, 08/12): `correction` đổi theo bản mẫu 2.8 (bản cũ trùng chữ `explanation_correct` q6 và không có lý do, K13); hai câu, bảy và tám từ; q6 bài 04 `explanation_correct` đúng chữ này.
> [CẦN KIỂM] "Pha trăng do bóng Trái Đất" là quan niệm sai về pha trăng hay gặp nhất ở trẻ và cả người lớn (nhiều nghiên cứu giáo dục thiên văn, biên tập nhớ, chưa tra nguồn cụ thể).
note: Bài bốn (*Mặt Trăng: trăng tròn, trăng khuyết*): ý chính một, ba; ô `explore_sunlit`, `explore_moon_orbit` (sơ đồ tám vị trí), `explore_phases` (ba ảnh trăng thật); kệ Chơi; câu q5 (trăng tròn thì trăng ở đâu); câu q6 gắn key (Na chưa đúng). "Bóng" là từ đời thường (SK-065 luật chung bốn), không dạy bóng hình thành thế nào. Bài tám nối lại: nguyệt thực mới là bóng Trái Đất phủ lên trăng, và hiếm. Nháp AI 23/11/2026.

### venus_is_a_star
id: 3087c893-136b-4099-b92e-7302ca2fe1cf
statement.en: The bright Morning Star is a real star.
statement.vi: Sao Mai sáng rực là một ngôi sao thật.
correction.en: The Morning Star is Venus, a planet lit by sunlight.
correction.vi: Sao Mai là Sao Kim, một hành tinh sáng nhờ Mặt Trời.
> [CẦN KIỂM] Sao Kim là vật sáng nhất trên trời đêm sau Mặt Trăng; thấy được lúc gần sáng (Sao Mai) hoặc lúc chập tối (Sao Hôm), không bao giờ thấy lúc nửa đêm.
> `correction.en` sửa 23/11 theo góp ý của biên tập viên bài 5–8 (bản cũ mười một từ); nay mười từ, đúng chữ `explanation_correct` câu q6 bài năm.
note: Bài năm (*Các hành tinh đá*): ô Học có Sao Mai (ví dụ Việt Nam) đứng cạnh "Morning Star" của tiếng Anh (G5; SK-144 bỏ ví dụ Sao Hôm, K15); câu q6 gắn key, lời Na là tình huống "That bright light at dawn must be a star." (Sai), `explanation_correct` theo `correction`. Nháp AI 23/11/2026.

### pluto_is_a_planet
id: 87e754eb-f320-4ada-a06c-c77fd19473bd
statement.en: There are nine planets. Pluto is the ninth.
statement.vi: Có chín hành tinh. Diêm Vương là hành tinh thứ chín.
correction.en: There are eight planets. Pluto is a dwarf planet.
correction.vi: Có tám hành tinh. Diêm Vương là một hành tinh lùn.
> [CẦN KIỂM] Diêm Vương được xếp lại thành hành tinh lùn năm hai nghìn không trăm linh sáu; Diêm Vương nhỏ hơn Mặt Trăng; Diêm Vương không phải hành tinh vì chưa "dọn sạch" vùng quỹ đạo (đi chung vùng với nhiều thiên thể băng đá của vành đai Kui-pơ), không phải chỉ vì nhỏ. Chữ cho trẻ không cần năm, không dạy định nghĩa hành tinh.
note: Bài sáu (*Các hành tinh khổng lồ*): ô Học "Diêm Vương nay là hành tinh lùn, nhỏ hơn cả Mặt Trăng"; câu q6 gắn key, lời Na là lập luận "Pluto circles the Sun, so it is a planet." (Sai); bằng chứng ở mức biết: nhiều khối đá băng đi chung đường với Diêm Vương (ví dụ ba ô Hành tinh lùn sau SK-144; tester lượt 1 mục 3 bỏ tiêu chí "cỡ"). Không dạy chữ "dọn sạch quỹ đạo". Sách, đồ chơi cũ còn ghi chín hành tinh nên trẻ dễ gặp ý này. Nháp AI 23/11/2026.

### shooting_star_is_a_star
id: b81cd974-e885-4e33-a20f-9f635984ab81
statement.en: A shooting star is a star falling down.
statement.vi: Sao băng là một ngôi sao rơi xuống.
correction.en: A shooting star is a tiny rock glowing hot.
correction.vi: Sao băng là một hòn đá nhỏ từ vũ trụ, nóng sáng trong không khí.
> SK-144 (H, 08/12): `correction` bỏ "burning up" · "cháy sáng" (luật chủ đề: không "burn", "cháy" cho sao; sao băng "nóng sáng", ưu tiên "glow"); EN chín từ. Câu q6 bài bảy không còn lặp đúng chữ `correction` (đổi sang đối chiếu "tiny rock glows" với "real stars are huge").
> [CẦN KIỂM] Phần lớn sao băng là hạt bụi, sỏi nhỏ, nóng lên và sáng rực khi lao vào lớp không khí ở trên rất cao.
note: Bài bảy (*Sao chổi, thiên thạch và sao băng*): ý chính hai; câu q6 gắn key, **Na nói đúng** ("Shooting stars cannot be stars. Real stars are huge suns.", đáp án Đúng): bé còn giữ ý sai sẽ chọn "Na chưa đúng", nên câu vẫn bắt quan niệm này (như #6 bài 13 q6). Không nói chuyện ước khi thấy sao băng (luật chung năm). Nháp AI 23/11/2026.

### moon_too_small_to_block_sun
id: 4dbcf620-1cea-4187-94ea-6e3fc1b5a699
statement.en: The Moon is too small to hide the Sun.
statement.vi: Mặt Trăng nhỏ quá, không che được Mặt Trời.
correction.en: The Moon is much closer. So it can cover the Sun.
correction.vi: Mặt Trăng ở gần ta hơn rất nhiều nên che được Mặt Trời.
> `correction.en` sửa 23/11: bản cũ một câu mười một từ, nay hai câu năm và sáu từ, cùng ý. Bài tám câu q6 `explanation_correct.en` đã sửa theo, đúng chữ.
> [CẦN KIỂM] Mặt Trời to hơn Mặt Trăng khoảng bốn trăm lần và cũng ở xa hơn khoảng bốn trăm lần, nên nhìn từ Trái Đất hai vật trông gần bằng nhau.
note: Bài tám (*Nhật thực và nguyệt thực*): ý chính ba; bằng chứng quen: ngón tay giơ gần mắt che được cả ngọn đèn ở xa; câu q6 gắn key, lời Na "The small Moon cannot cover the huge Sun." (Sai; rút từ mười một xuống tám từ EN 23/11), `explanation_correct` đúng chữ `correction`. Nháp AI 23/11/2026.

## Lộ trình

> SK-081 (content-editor 02/12, nháp AI, chưa duyệt). Bảng ghi **trạng thái hiện có** của bài (đọc file 02/12), cùng cách đọc như *Bề mặt Trái Đất*: `play`, `q5`, `q6` đúng bài thật; khay cũ ghi `play: none`; bậc theo bài thật (bài `none` lấy bậc câu 5); dạng đích (SK-079 bảng rà) ở dòng `>`; việc cần đổi ở SK-081 mục "content-editor 02/12".
> **SK-117 lô 3 (content-editor 05/12, nháp AI):** cả tám bài đã đổi khay cũ sang Chơi mới; tám khối dưới đây ghi lại `play`, `thinking_tool`, `tier` theo bài thật. Dạng Chơi: `row` · giỏ · `axis` · `cycle` · giỏ · `axis` · `row` · giỏ (bốn dạng, không hai bài liền nhau cùng dạng). Đường bậc: 1 · 1 · 2 · 2 · 2 · 2 · 2 · 4 (không giảm; bài cuối capstone bậc 4). `q5`, `q6` giữ như cũ (không sửa Quiz). Cảnh báo Khởi động ở dòng dưới chưa gỡ (ngoài phạm vi SK-117).
> Trước SK-117: cả tám bài còn khay cũ, đường bậc 1 · 1 · 2 · 1 · 1 · 2 · 1 · 1. Cảnh báo còn dự kiến: `warmup_same_format` bài 3 (ba câu TF).

### 01-trai-dat-tu-quay-ngay-va-dem
thinking_tool: sequence
play: arrange_board/row
q5: true_false
q6: true_false
tier: 1
> SK-117: `row` bốn ô, ô mốc "Sunrise", ba thẻ bé đặt: giữa trưa chói nắng → Mặt Trời lặn → đêm tối (bậc 1). Lệch Bảng rà: bốn ảnh bầu trời thật thay bốn thẻ "nhà em quay về phía Mặt Trời…" (trùng sơ đồ câu q4), nên chuỗi theo thời gian và `thinking_tool` là `sequence` thay `causal_chain` (lý do đủ ở bài 1).
> SK-144 (G, 08/12): chữ bài viết lại theo K1–K16; `play`, `thinking_tool`, `q5`, `q6`, `tier` giữ. Chơi không đổi chữ.

### 02-trai-dat-quay-quanh-mat-troi-mot-nam
thinking_tool: cluster
play: sort_into_groups
q5: true_false
q6: true_false
tier: 1
> SK-117: hai giỏ cùng lúc Once a year · Once a day, sáu thẻ (bậc 1). Như Bảng rà.
> SK-144 (G, 08/12): chữ bài viết lại theo K1–K16; `play`, `thinking_tool`, `q5`, `q6`, `tier` giữ. Chơi không đổi chữ.

### 03-mat-troi-la-ngoi-sao-gan-ta-nhat
thinking_tool: spectrum
play: arrange_board/axis
q5: order_sequence
q6: true_false
tier: 2
> SK-117: `axis` Near us → Very far, không mốc số đo, ba thẻ: mây → Mặt Trời → sao ban đêm (bậc 2). Lệch Bảng rà: mây thay Mặt Trăng (lý do ở bài 3). Câu q5 (OS) cũng xếp theo khoảng cách nhưng khác trục (ghi ở ticket).
> SK-144 (G, 08/12): chữ bài viết lại theo K1–K16; ô Học Khổng lồ lên trước Mặt trời ở xa, ý chính 2, 3 đổi chỗ theo (ghép [2,3,4] giữ). `play`, `thinking_tool`, `q5`, `q6`, `tier` giữ; Chơi không đổi chữ.

### 04-mat-trang-trang-tron-trang-khuyet
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 2
> SK-117: `cycle` bốn ô, ô mốc "Full Moon", ba thẻ: trăng đang khuyết → trăng lưỡi liềm → trăng đang tròn dần (bậc 2). Lệch Bảng rà: ô mốc là trăng tròn thay trăng non (trăng non không chụp được); nhãn hai thẻ bán nguyệt ghi "đang khuyết", "đang tròn dần" để chỉ một thứ tự đúng.
> SK-144 (G, 08/12): bài dựng lại theo bản mẫu `docs/audit/sk-125-mau-truoc-sau.md` mục 2 (bỏ ô Học "Đá Mặt Trăng", bỏ `crater`, `moon_rock`, thẻ `q4_gibbous`; w2 mới ôn bài hai; q2 là câu Từ mới `phase`). `play` (cycle), `thinking_tool`, `q5`, `q6`, `tier` giữ; Chơi không đổi chữ.

### 05-cac-hanh-tinh-da
thinking_tool: cluster
play: sort_into_groups
q5: single_choice
q6: true_false
tier: 2
> SK-117: hai giỏ cùng lúc Rocky planet · Not a rocky planet, bảy thẻ, ba thẻ sát ranh giới (Mặt Trăng, Sao Mộc, các vì sao) (bậc 2). Như Bảng rà.
> SK-144 (H, 08/12): bài viết lại chữ (K3, K5, K8, K10); `play`, `thinking_tool`, `q5`, `q6`, `tier` giữ. Chơi chỉ đổi chữ một `feedback` ("craters" → "holes"); w2 giữ (kiểm với *Đá và đất* bài 13).

### 06-cac-hanh-tinh-khong-lo
thinking_tool: spectrum
play: arrange_board/axis
q5: picture_bar_chart
q6: true_false
tier: 2
> SK-117: `axis` Near the Sun → Far from the Sun, không mốc số đo, bốn thẻ: Sao Mộc → Sao Thổ → Sao Thiên Vương → Sao Hải Vương (bậc 2). Như Bảng rà (chỉ bốn hành tinh khổng lồ của bài).
> SK-144 (H, 08/12): bài viết lại chữ (K3, K5, K10); `play`, `thinking_tool`, `q5`, `q6`, `tier` giữ, Chơi không đổi chữ. Q2 đổi lựa chọn "craters" → "mountains" (`version` 2).

### 07-sao-choi-thien-thach-va-sao-bang
thinking_tool: causal_chain
play: arrange_board/row
q5: single_choice
q6: true_false
tier: 2
> SK-117: `row` năm ô, ô mốc đầu "Rock in space" và ô mốc cuối "Big ones make craters", ba thẻ: lao vào không khí → nóng sáng → rơi xuống đất (bậc 2). Gần như Bảng rà (đã kiểm ý chính hai, ba là một chuỗi); ô mốc cuối là hố thiên thạch (ô Học thứ năm) thay "thiên thạch trên mặt đất", vì thẻ "Rơi tới mặt đất" đã mang ảnh thiên thạch.
> SK-144 (H, 08/12): bài dựng lại theo luật (5 tiêu chí nặng) ở mức viết lại chữ; `play` (row), `thinking_tool`, `q5`, `q6`, `tier` giữ. Nhãn thẻ Chơi "Burns bright" · "Cháy sáng rực" → "Glows bright" · "Nóng sáng rực" (luật chủ đề: không "burn", "cháy" cho sao). Bài 07 **dạy `crater` · "hố va chạm"**; bỏ khối từ `shooting_star`, `meteor_shower`.

### 08-nhat-thuc-va-nguyet-thuc
thinking_tool: comparison
play: sort_into_groups
q5: single_choice
q6: true_false
tier: 4
capstone: true
> SK-117: ráp hình lớn bằng giỏ, ba giỏ cùng lúc Solar eclipse · Lunar eclipse · Both, sáu thẻ giấy cắt lấy ý bài 1, 3, 4 (bậc 4). Như Bảng rà, trừ thẻ "ba vật thẳng hàng" đổi thành "Not every month" (ý thẳng hàng chuyển vào lời `done`).
> SK-144 (H, 08/12): bài viết lại chữ (K3, K5, K8, K10); `play`, `thinking_tool`, `q5`, `q6`, `tier`, `capstone` giữ; Chơi không đổi chữ (sáu thẻ, ba giỏ).

## Ghi chú

> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-065, ngày 23/11/2026. File này là bản kế hoạch chung cho hai người soạn song song: content-editor thứ nhất soạn `_topic.md` và bài 1 tới 4; biên tập viên thứ hai soạn bài 5 tới 8. Các dòng ghi "biên tập viên bài 5–8 điền" để trống có chủ ý; phiên chính gom sau.
> Mọi dòng `id:` để trống. Thứ tự chạy `ids`: file này trước, rồi bài 1 tới bài 8 đúng thứ tự (Khởi động bài sau trỏ bài trước).
> Trong mục Ghi chú, số bài viết bằng chữ số cho dễ tra (máy không đọc mục này). Mọi chữ trẻ đọc hay nghe vẫn viết số bằng chữ.

### Nguồn

- SK-065 (PM chốt 23/11, chế độ auto; Duy 22/11 "làm đi, ko cần confirm thêm", 23/11 "ok làm tiếp đi"). Đọc ticket mục A tới G trước khi soạn; file này chỉ chép phần cần để hai người soạn khớp nhau.
- Chủ đề mới, không bám Oak (`source.kind: new`, mỗi bài `oak_lessons: []`, `statutory: false`, không dòng `oak_unit_ref`).
- Mức **biết** (thế nào, ở đâu), không mức hiểu (trọng lực, trục, nghiêng). Kế thừa Explorer #10 *Bầu trời ngày và đêm* (mức thấy) nhưng không giả định bé đã học (bản rà 20/11 mục 8): ô Học đầu nhắc lại một câu ý Explorer, phần còn lại đào sâu.
- Luật Discoverer: `content/rules.json` (`discoverer.authoring`), `content/TEMPLATE.md` (SK-033, SK-044, SK-047). Khuôn: `content/discoverer/da-va-dat/12-…`, `13-…`, `14-…`; `content/discoverer/thoi-tiet-va-thien-tai/02-giong-sam-va-set.md` (ô "Cùng người lớn").

### Frontmatter và chấm Mức (`syllabus-progression.md` mục 3)

**A3 · B2 · C3 · D2 · E2 = mười hai điểm, Mức 4.** Khớp ước lượng của PM (SK-065 Quyết định 12). Danh mục hiện ghi `level: 3`; phiên chính đổi thành 4 ở bước H2.

| Tiêu chí | Điểm | Lý do |
| --- | --- | --- |
| A. Mức trừu tượng | 3 | Trái Đất tự quay, quỹ đạo, pha trăng, nhật thực đều không thấy trực tiếp; bé phải hiểu qua mô hình và thang không gian rất lớn. Rubric ghi đích danh "Trái Đất quay" ở ô 3. |
| B. Kiến thức nền | 2 | Cần một chủ đề trước trong app: *Bề mặt Trái Đất* (Trái Đất tròn, quả địa cầu là mô hình). Explorer #10 có ích nhưng bài không dựa vào; *Đá và đất* chỉ được nối một câu (đá Mặt Trăng). |
| C. Misconception | 3 | Có ít nhất hai quan niệm "cứng đầu" đã được nghiên cứu ghi nhận: mùa do khoảng cách tới Mặt Trời (rubric ghi đích danh), pha trăng do bóng Trái Đất; cộng Mặt Trời đi quanh Trái Đất. |
| D. Tải từ vựng EN | 2 | Phần lớn từ `core` ngắn, dễ đọc (space, spin, star, gas, ring, giant, comet). Vài từ khó hơn (orbit, meteorite, eclipse, solar, lunar). Tên hành tinh khó đọc (Uranus, Neptune, Mercury) chỉ là từ `extra`, quiz không hỏi tên. |
| E. Kỹ năng khoa học | 2 | Quan sát theo thời gian (trăng đổi hình qua một tháng), so sánh kích thước, xếp thứ tự, dùng bằng chứng đơn giản (hai nửa Trái Đất trái mùa). Mô hình chỉ để xem, bé không tự dựng hay dự đoán bằng mô hình. |

- Sai số: nếu người duyệt tính D3 (nhiều thuật ngữ gốc La-tinh) hoặc E3 (giải thích bằng mô hình ngày đêm, pha trăng, nhật thực) thì mười ba điểm, **vẫn Mức 4**. Không có cách chấm hợp lý nào ra Mức 3.
- Thứ tự chủ đề không đổi dù #7 Mức 4 đứng sau #5 (Mức 2), #6 (Mức 3) và trước các chủ đề Mức thấp hơn: lộ trình Discoverer 20/11 đi theo mạch kiến thức (SK-065 Quyết định 12; danh mục đã có #2 Mức 4 đứng trước #5 Mức 2).
- `prerequisites: [be-mat-trai-dat]` theo gợi ý SK-065 mục A.

### Kế hoạch tám bài

Tên EN · VI khớp từng chữ danh mục (bài 7 theo tên EN mới, SK-065 Quyết định 5). Ý chính là ý của SK-065 mục B, được sửa chữ, không đổi ý.

| Bài · file | Tên EN · VI | `stage` | Ý chính (rút gọn) | Key câu q6 · Na | Từ `core` · `extra` | Thẻ thưởng |
| --- | --- | --- | --- | --- | --- | --- |
| 1 · `01-trai-dat-tu-quay-ngay-va-dem.md` | Earth spins: day and night · Trái Đất tự quay: ngày và đêm | `opener` | Quả cầu khổng lồ trong vũ trụ, to tới mức mặt đất trông phẳng · luôn tự quay, mỗi vòng một ngày một đêm · nửa quay về Mặt Trời là ngày, nửa kia là đêm | `sun_moves_around_earth` · chưa đúng | sphere, space, spin · east, west | `earth_from_space_card` |
| 2 · `02-trai-dat-quay-quanh-mat-troi-mot-nam.md` | Earth orbits the Sun: a year · Trái Đất quay quanh Mặt Trời: một năm | `core` | Đường đi quanh Mặt Trời là quỹ đạo · một vòng là một năm, khoảng ba trăm sáu mươi lăm ngày · Trái Đất và các hành tinh khác đi quanh Mặt Trời, cùng Mặt Trời tạo thành hệ Mặt Trời | `seasons_from_distance` · chưa đúng | orbit, year, Solar System · season | `earth_and_moon_card` |
| 3 · `03-mat-troi-la-ngoi-sao-gan-ta-nhat.md` | The Sun is our nearest star · Mặt Trời là ngôi sao gần ta nhất | `core` | Mặt Trời là quả cầu khí rất nóng tự phát sáng, một ngôi sao · khoảng một trăm Trái Đất xếp hàng mới bằng bề ngang Mặt Trời · các sao khác cũng là mặt trời, ở xa hơn rất nhiều nên trông nhỏ (SK-144 đổi thứ tự ý 2, 3) | `sun_not_a_star` · chưa đúng | star, gas, huge · glow | `our_star_card` |
| 4 · `04-mat-trang-trang-tron-trang-khuyet.md` | The Moon: full and crescent · Mặt Trăng: trăng tròn, trăng khuyết | `core` | Trăng không tự phát sáng, sáng nhờ Mặt Trời · đi một vòng quanh Trái Đất khoảng một tháng · luôn có một nửa được chiếu sáng, ta thấy phần đó lúc nhiều lúc ít | `moon_phases_earth_shadow` · chưa đúng | new Moon, phase · half Moon, crescent (SK-144: `crater`, `Moon rock` bỏ) | `full_moon_card` |
| 5 · `05-cac-hanh-tinh-da.md` | The rocky planets · Các hành tinh đá | `core` | Tám hành tinh, hành tinh không tự phát sáng · bốn hành tinh gần Mặt Trời có mặt đất cứng, giống Trái Đất (tên "hành tinh đá" đến ở ô Học, SK-144) · chỉ Trái Đất có nước lỏng trên mặt và sự sống ta biết | `venus_is_a_star` · chưa đúng | planet, rocky, rust · Mercury, Venus, Mars | `mars_card` |
| 6 · `06-cac-hanh-tinh-khong-lo.md` | The giant planets · Các hành tinh khổng lồ | `core` | Xa hơn Sao Hoả có bốn hành tinh to hơn Trái Đất rất nhiều (tên "khổng lồ" ở ô Học) · chủ yếu là khí và chất lỏng, không có mặt đất · Sao Mộc to nhất, có cơn bão to hơn Trái Đất; Sao Thổ có vành đai băng và đá | `pluto_is_a_planet` · chưa đúng | giant, ring, dwarf planet · Jupiter, Saturn, Uranus, Neptune | `saturn_card` |
| 7 · `07-sao-choi-thien-thach-va-sao-bang.md` | Comets, meteorites and shooting stars · Sao chổi, thiên thạch và sao băng | `core` | Khối băng và bụi mọc đuôi sáng (sao chổi) · hòn đá nhỏ nóng sáng khi lao qua không khí (sao băng) · có hòn đá rơi tới mặt đất (thiên thạch), hòn lớn tạo hố va chạm | `shooting_star_is_a_star` · **đúng** | comet, meteorite, crater (SK-144: `crater` dạy ở bài này; `shooting star` là tên đời thường, không khối từ vựng; bỏ `meteor shower`) · tail | `comet_card` |
| 8 · `08-nhat-thuc-va-nguyet-thuc.md` | Solar and lunar eclipses · Nhật thực và nguyệt thực | `review` | Mặt Trăng che Mặt Trời, ngày tối lại (nhật thực) · lúc trăng tròn bóng Trái Đất phủ Mặt Trăng (nguyệt thực) · trăng nhỏ hơn nhiều nhưng ở gần hơn nhiều nên che vừa Mặt Trời | `moon_too_small_to_block_sun` · chưa đúng | solar eclipse, lunar eclipse, block · shadow, line up | `total_eclipse_card` |

- Dòng bài 5 tới 8 đã theo bản thực (từ `core` bài 5 có `rust`, bài 8 bỏ `eclipse`; câu q6 bài 7 Na nói đúng; bốn thẻ `mars_card`, `saturn_card`, `comet_card`, `total_eclipse_card`), gom từ mục "Ghi chú content-editor (bài 5–8)" của SK-065, cùng các bảng Khởi động, Đúng/Sai, `multi_choice`, Thẻ thưởng, Danh sách hình giấy cắt.
- Slug giữ đúng phần sau `nn-` của tên file ở bảng (không rút slug nào).
- Bài 1 có đề xuất câu "Em nghĩ sao?" (`think_first`, chưa có trong schema; ghi ở Ghi chú cho dev của bài 1): "When it is day here, is it day everywhere?" · "Khi ở đây là ban ngày, mọi nơi trên Trái Đất có đều là ban ngày không?". **Bài 8 hỏi lại câu này ở Khởi động** (SK-065 bài 8).
- Thứ tự các bài giữ như danh mục (Quyết định 14).

### Luật chung cho cả tám bài (SK-065 mục B, tóm tắt)

- Quiz sáu câu, DOK một, một, hai, hai, hai, ba (Discoverer hai, ba, một); câu 1 DOK 1; ít nhất ba format; đúng một câu có `misconception:` (câu q6, lời Na, `true_false`). `single_choice` ba tới bốn lựa chọn; `order_sequence` ba tới năm thẻ.
- Khởi động hai tới ba câu, không DOK 3, mỗi câu có `recall_from`; **không trỏ bài Explorer** bằng `recall_from.lesson`, ý Explorer dùng `recall_from.kind: prior_knowledge`.
- Câu EN tối đa mười từ, kể cả gợi ý, giải thích, lời nhắn. Mọi câu đủ `hint`, `explanation_correct`, `explanation_wrong`; mọi lựa chọn sai có `feedback`.
- Hình không đúng tỉ lệ: bài 2, 3, 5 và 8 có ít nhất một câu ở ô Học nói thật ra các vật to hơn và xa nhau hơn rất nhiều.
- Số liệu: chữ cho trẻ ưu tiên so sánh; mọi số, mọi khẳng định chưa chắc có dòng `> [CẦN KIỂM]`.
- G5: ví dụ Việt Nam đứng cạnh ví dụ nơi khác.

### Tên gọi thống nhất cả chủ đề

Đổi một tên thì đổi đồng bộ cả tám bài và file này.

| Khái niệm | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| Trái Đất | Earth | Trái Đất | Không "the Earth" |
| Mặt Trời | the Sun | Mặt Trời | Viết hoa. "sunlight" · "ánh Mặt Trời", "ánh nắng" |
| Mặt Trăng · trăng | the Moon | Mặt Trăng; trăng | Viết hoa "Moon" mọi chỗ, kể cả "new Moon", "half Moon", "full Moon" (như Explorer #10) |
| trăng non | new Moon | trăng non | Từ `core` bài 4 |
| trăng lưỡi liềm | crescent; thin crescent | trăng lưỡi liềm | Explorer đã dạy; bài 4 dùng lại, không làm từ vựng |
| trăng bán nguyệt | half Moon | trăng bán nguyệt | Từ `extra` bài 4 từ SK-144, ôn từ Explorer (Explorer dùng "nửa vầng trăng"; chủ đề này dùng tên SK-065 cho phép) |
| trăng gần tròn | nearly full Moon | trăng gần tròn | SK-144: không còn dùng (thẻ `q4_gibbous` bỏ); không dạy tên pha khác (SK-065) |
| trăng tròn | full Moon | trăng tròn | Không "trăng rằm" trong chữ bé nghe (không lịch âm) |
| vũ trụ | space | vũ trụ | Từ `core` bài 1 |
| tự quay | spin | tự quay; quay | Từ `core` bài 1. Không "rotate", không "trục" |
| quỹ đạo · đi quanh | orbit · go around; travel around | quỹ đạo · đi quanh; quay quanh | Tên bài 2 dùng "quay quanh"; trong bài dùng cả "đi quanh" |
| hệ Mặt Trời | the Solar System | hệ Mặt Trời | Viết hoa EN như tên danh mục |
| ngôi sao | star | ngôi sao; các vì sao | "vì sao" chỉ trong "các vì sao", "những vì sao" |
| hành tinh | planet | hành tinh | Bài 2 nhắc chữ này một lần ở ý chính ba; bài 5 dạy |
| hố va chạm · hố | crater | hố va chạm; hố | SK-144 (H, 08/12): `crater` **dạy ở bài 7** (Từ `core`, "hố va chạm"); bài 4 bỏ `crater` (bản mẫu 13b), bài 5 nói "holes" · "hố" bằng lời thường, không in đậm; bài 6 không dùng. *Núi lửa* không còn từ này (SK-131) |
| khí | gas | khí; chất khí | Từ `core` bài 3 |
| bóng | shadow | bóng | Từ đời thường ở bài 4, 8; không làm từ `core` |
| người lớn | a grown-up | người lớn | Ô "Cùng người lớn" bài 3, 8: nhãn "With grown-ups" · "Cùng người lớn" như #5 |
| Sao Mai · Sao Hôm | Morning Star · Evening Star | Sao Mai · Sao Hôm | Bài 5 |
| tên hành tinh | Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune; Pluto | Sao Thuỷ, Sao Kim, Trái Đất, Sao Hoả, Sao Mộc, Sao Thổ, Sao Thiên Vương, Sao Hải Vương; Diêm Vương | Luật chung mười: từ `extra`, quiz nhận ra bằng hình |
| nước Úc | Australia | nước Úc | Nói quốc gia, không nói châu lục (*Các châu lục và đại dương* dùng "Oceania") |
| hành tinh đá · bằng đá | rocky planet · rocky | hành tinh đá · bằng đá | Từ `core` bài 5 |
| gỉ sắt | rust | gỉ sắt | Từ `core` bài 5 |
| hành tinh khổng lồ | giant planet; giant | hành tinh khổng lồ; khổng lồ | Từ `core` bài 6 |
| vành đai | ring; rings | vành đai | Từ `core` bài 6 |
| hành tinh lùn | dwarf planet | hành tinh lùn | Từ `core` bài 6 |
| sao chổi · đuôi | comet · tail | sao chổi · đuôi | Bài 7 |
| sao băng · mưa sao băng | shooting star · meteor shower | sao băng · mưa sao băng | Không dùng "meteor" đứng một mình |
| thiên thạch | meteorite | thiên thạch | Chỉ đá đã rơi tới mặt đất; đá còn bay ngoài vũ trụ gọi "hòn đá từ vũ trụ", "đá vũ trụ". `[CẦN KIỂM]` cách dùng phổ thông rộng hơn |
| hố va chạm (thay "hố thiên thạch") | crater (bài 7) | hố va chạm | SK-144: một tên VI cho cả bài 7 ("hố va chạm"); "hố thiên thạch" bỏ khỏi chữ trẻ đọc |
| nhật thực · nguyệt thực | solar eclipse · lunar eclipse | nhật thực · nguyệt thực | Không có từ VI chung cho "eclipse"; câu VI nói "nhật thực hay nguyệt thực" |
| che khuất | block | che khuất; che | Từ `core` bài 8 |
| thẳng hàng | line up | thẳng hàng | Từ `extra` bài 8 |
| kính chuyên dụng | eclipse glasses | kính chuyên dụng | Chỉ ở ô Cùng người lớn bài 8 |

- **Đọc bằng máy:** nghe thử EN "sphere", "Solar System", "crater", "pomelo", "torch"; VI "bán nguyệt", "nước Úc", "Niu Di-lân" (nếu dùng), "hướng dương".
- Chuỗi VI không chữ số, không ký hiệu, không viết tắt, không dấu "—".

### Ranh giới với các nhóm khác (SK-065 mục C)

| Ý | Explorer #10 (thấy) | Discoverer #7 (biết) | Để chỗ khác |
| --- | --- | --- | --- |
| Trái Đất tròn | Không dạy | Bài 1: quả cầu khổng lồ; nhắc *Bề mặt Trái Đất* bài 1 (quả địa cầu là mô hình) một câu, không dạy lại, không dùng key `earth_mostly_land` | Người xưa biết Trái Đất tròn thế nào: Scientist |
| Ngày và đêm | Bài 2, 3: gọi tên, mọc, lặn | Bài 1: Trái Đất tự quay, nơi khác đang đêm | Bóng đổi theo giờ: Discoverer #12 bài 6 |
| Năm, mùa | Explorer #5: mùa, mười hai tháng | Bài 2: một vòng là một năm; bác "mùa do gần xa" bằng bằng chứng | Vì sao có mùa: Scientist |
| Mặt Trời, các sao | Bài 1, 5: ánh sáng, hơi ấm; sao rất xa | Bài 3: Mặt Trời là ngôi sao, to hơn Trái Đất rất nhiều | Sao sinh ra, chòm sao, Ngân Hà, năm ánh sáng, kính thiên văn, số đo: Scientist. "Nguồn sáng", đom đóm, tia sét: Discoverer #12 bài 2 |
| Mặt Trăng | Bài 4: tròn, khuyết, thấy ban ngày | Bài 4: sáng nhờ Mặt Trời, đi quanh Trái Đất, vì sao đổi hình; quả cầu đá có hố | Thuỷ triều: Discoverer #8, Scientist. "Phản chiếu": Discoverer #12 bài 7 |
| Hành tinh | Không | Bài 5, 6 | Trọng lực, sự sống trên Sao Hoả: Scientist |
| Sao chổi, sao băng, thiên thạch | Không | Bài 7 | Khủng long biến mất: Discoverer #2 bài 5 (chỉ gọi lại một câu) |
| Nhật thực, nguyệt thực | Không | Bài 8: vị trí ba vật | Vì sao hiếm: không dạy |
| Bóng | Không | Từ đời thường ở bài 4, 8 | Dạy bóng: Discoverer #12 bài 5, 6 |
| Con người bay vào vũ trụ | Không | Một câu "người ta mang đá Mặt Trăng về" ở bài 4 | Scientist |

**Chữ cấm trong chữ bé nghe** (EN và VI; không tính dòng `>`, `image.brief`, `note`, mục Ghi chú), SK-065 luật chung năm:
- mức hiểu: "gravity", "trọng lực"; "axis", "trục"; "tilt", "nghiêng" (nói về mùa); "galaxy", "thiên hà", "Ngân Hà"; "constellation", "chòm sao"; "light-year", "năm ánh sáng"; "telescope", "kính thiên văn";
- người, việc con người làm: "astronaut", "phi hành gia", "nhà du hành"; "rocket", "tên lửa"; "space station", "trạm vũ trụ"; tên người, tên chương trình bay, tên cơ quan (NASA, ESA); "calendar", "lịch âm", "âm lịch"; "time zone", "múi giờ";
- thuỷ triều: "tide", "thuỷ triều";
- mê tín, truyện kể: tử vi, chiêm tinh, ước khi thấy sao băng, chú Cuội, Hằng Nga, "Thiên Cẩu ăn trăng", nhật thực là điềm báo.
- Bài 1 thêm: không "giờ", "đồng hồ", "clock", "hour" (SK-065 bài 1 "Không dạy: giờ, đồng hồ, múi giờ"); chỉ một câu "Mặt Trời mọc ở phía đông, lặn ở phía tây", không la bàn.

### An toàn (SK-065 mục D, G3)

- Chỉ ở ô "Cùng người lớn" của bài 3 và bài 8: nhóm cuối của khối `explore` (app 0.1.0 chỉ hiện `explore_groups` đầu tiên), nhãn "With grown-ups" · "Cùng người lớn", như #5 bài 2. Không câu Khởi động, Quiz nào hỏi về an toàn.
- **Bài 3:** không bao giờ nhìn thẳng vào Mặt Trời, kể cả khi đeo kính râm; không nhìn qua ống nhòm, kính lúp. Câu chính ô: "Never look straight at the Sun, even with sunglasses." · "Không bao giờ nhìn thẳng vào Mặt Trời, kể cả khi đeo kính râm."
- **Bài 8** (biên tập viên bài 5–8): chỉ xem nhật thực bằng kính xem nhật thực chuyên dụng và có người lớn đi cùng; kính râm không đủ; có thể xem qua hộp lỗ kim. Nguyệt thực xem bằng mắt thường được, đi cùng người lớn vì là ban đêm. `[CẦN KIỂM]` chuẩn kính chỉ ghi ở dòng `>`.
- Hình ô "Cùng người lớn": giấy cắt, bạn nhỏ và người lớn vẽ từ phía sau; không ai nhìn thẳng lên Mặt Trời.
- Ảnh Mặt Trời chụp từ vũ trụ (NASA SDO) được dùng ở bài 3 và bài 8 (Quyết định 7): ô Học hoặc `alt` nói đây là ảnh chụp từ vũ trụ bằng máy đặc biệt; bài có ô "Cùng người lớn".

### Quy ước hình (SK-065 mục E)

1. **Ảnh thật trước.** Giấy phép CC0, PD, PDM, CC BY có ghi công; loại BY-SA (kể cả ảnh ESA CC BY-SA 3.0 IGO), NC, ND, ảnh AI tạo sinh, Pinterest. Ảnh NASA: đọc dòng credit ở trang gốc, loại ảnh bên thứ ba đăng lại. Tranh "artist's concept" của NASA nhận như `[tranh]` khi PD; tranh xếp hành tinh sát nhau chỉ ở ô có câu "không đúng tỉ lệ".
2. **Hình vẽ mới là giấy cắt style E** (Quyết định 1): lớp giấy chồng, không nét viền, không gradient, màu từ design tokens. Brief mở đầu `[hình vẽ]`, ghi "giấy cắt style E (SK-065)". Không dùng hình nét cũ của chủ đề khác trong #7.
3. **Không mũi tên, không chữ, không số** (Quyết định 2). Chuyển động thể hiện bằng: dải quỹ đạo (dải giấy mảnh màu kem nhạt, khép kín); nhiều vị trí trên một hình (bản trước mờ hơn); chuỗi khung (hai tới bốn khung cùng cảnh); dấu "chỗ em đứng" (ngôi nhà nhỏ vàng hoè của bộ mảnh, phiên chính chốt 23/11 giữ nhà, không dùng chấm; không vẽ người). Không câu nào hỏi chiều quay, chiều đi.
4. **Trái Đất trong sơ đồ** (Quyết định 3): quả cầu biển xanh, vài mảng đất xanh lá tròn méo không giống châu lục thật nào, vài dải mây trắng. Không châu lục thật, bản đồ, bờ biển.
5. **Quy ước sáng tối** cho sơ đồ bài 1, 4, 8: nửa được Mặt Trời chiếu tô giấy sáng, nửa kia chàm sẫm; Mặt Trời là cung lớn vàng hoè ở **mép trái** khung (cả chủ đề đặt Mặt Trời bên trái để các sơ đồ đọc cùng một cách); không vẽ mặt người lên Mặt Trời, Mặt Trăng. Sơ đồ nhìn từ trên xuống (Trái Đất là hình tròn), vị trí theo chiều quay thật (ngược chiều kim đồng hồ khi nhìn từ trên cực Bắc), nhưng hình không cho thấy chiều bằng dấu hiệu nào.
6. **Sơ đồ quỹ đạo** (bài 2): Mặt Trời là đĩa tròn ở giữa (không phải cung ở mép), dải quỹ đạo gần như hình tròn, không vẽ bầu dục dẹt (để không gợi ý "lúc gần lúc xa").
7. **Một câu, một kệ: một kiểu hình.** Đáp án đúng không là hình vẽ duy nhất giữa ảnh chụp, và ngược lại; đáp án không là hình duy nhất bé đã thấy. Lựa chọn sai của câu chọn sơ đồ được **cố ý sai quy ước** (ví dụ sáng ở phía xa Mặt Trời): designer vẽ đúng như brief.
8. **Không dùng:** ảnh Trái Đất, quả địa cầu thấy vùng Đông Nam Á kể cả ở mép; ảnh người nhìn thẳng Mặt Trời; phi hành gia, cờ trên Mặt Trăng, tên lửa, trạm vũ trụ; chòm sao nối nét hay có chữ; dải Ngân Hà rõ nét; hình có chữ, số, nhãn tên hành tinh, logo, watermark, khung ngày giờ của ảnh vệ tinh.
9. **Ảnh trăng:** các ảnh xếp thứ tự trăng lớn dần là trăng nhìn từ nửa phía bắc (phần sáng bên phải), cùng nền đen, cùng cỡ trăng trong khung.
10. **Bộ mảnh dùng chung** (designer đã dựng 23/11, script ở `design/illustrations/he-mat-troi/`): cung Mặt Trời, Trái Đất, Mặt Trăng, dải quỹ đạo, nửa sáng và nửa tối, ngôi nhà vàng hoè, nền vũ trụ chàm sẫm có vài chấm sao. **Hai sơ đồ mẫu** phiên chính đã duyệt 23/11 (ticket mục "Phiên chính xem mẫu"):
    - bài 1: chuỗi ba khung ngày, chiều tối, đêm. Ba khung chỉ dùng cùng nhau (ô Học hoặc thẻ `order_sequence`); bài 1 thêm khung "vừa quay vào vùng sáng" đặt trước (`explore_spin`, bốn khung), và dùng riêng khung ngày ở ô Hai nửa (`explore_halves`, ô một hình nói về hai nửa, không làm hình "Trái Đất quay");
    - bài 4: bản tám vị trí cho ô Học (`explore_moon_orbit`), bản bốn vị trí cho ô nhỏ (thẻ 5:2, ba lựa chọn câu q5). **Không vẽ hình pha trăng ở vòng ngoài sơ đồ** (dễ làm bé nghĩ Mặt Trăng ngoài vũ trụ có hình khuyết); ý "ta thấy phần sáng nhiều hay ít" dùng ảnh trăng thật đặt ngay sau sơ đồ (`explore_phases`, hình ghép ba ảnh).
11. **Thẻ kệ và thẻ `order_sequence`** dùng sơ đồ: xuất bản vuông riêng, Trái Đất to hơn, chỉ còn mép cung Mặt Trời; không cắt vuông từ hình 4:3.

**Danh sách hình giấy cắt** (designer ghi lại ở "Ghi chú designer" của ticket):

| Bài | Key | Nội dung | Dùng lại ở |
| --- | --- | --- | --- |
| 1 | `explore_halves` | Khung ngày của sơ đồ mẫu đã duyệt, bản vuông (Trái Đất to, chỉ còn mép cung Mặt Trời bên trái): Trái Đất nhìn từ trên, nửa trái sáng, nửa phải chàm; ngôi nhà vàng hoè ở giữa mép trái | thẻ `q4_facing` (`same_as`, cùng một file) |
| 1 | `explore_spin` | Bốn khung vuông xếp hai hàng (khung ô Học hẹp), ngăn bằng khoảng điệp: nhà ở mép trên (vừa vào vùng sáng), mép trái (quay về Mặt Trời), mép dưới (vừa vào vùng tối), mép phải (nửa tối, nhà phủ giấy chàm mờ); đất, mây xoay cùng nhà, nửa sáng tối đứng yên | câu w1 bài 2, câu w2 bài 7 (hình câu hỏi); bốn thẻ câu q4 là bốn khung đó, file riêng |
| 1 | `q1` | Khung 4:3: nền vũ trụ, cung Mặt Trời mép trái, chưa có Trái Đất | hình câu hỏi q1, q4 |
| 1 | `q1_right`, `q1_far`, `q1_all` | Thẻ 5:2, cung Mặt Trời mép trái, Trái Đất không nhà: sáng ở phía Mặt Trời (đúng); sáng ở phía xa (cố ý sai); sáng khắp (cố ý sai) | — |
| 1 | `q4_into_light`, `q4_facing`, `q4_into_dark`, `q4_away` | Bốn khung vuông của `explore_spin`, mỗi khung một file (`q4_facing` dùng chung file với `explore_halves`) | — |
| 2 | `explore_orbit` | Khung vuông: đĩa Mặt Trời có vòng tia giữa khung, dải quỹ đạo tròn, Trái Đất bốn chỗ cách nhau một phần tư vòng, mờ dần theo chiều đi, mỗi bản nửa quay về Mặt Trời sáng | câu q5, từ `orbit`; câu w1 bài 3 |
| 2 | `explore_system` | Khung vuông, không đúng tỉ lệ: đĩa Mặt Trời, tám dải quỹ đạo đồng tâm, tám chấm hành tinh rải ở các góc khác nhau, không tên; Sao Mộc (cam có sọc) to nhất, Sao Thổ (có vành) thứ hai, Trái Đất vẽ như bộ mảnh | từ `solar_system`; bài 5, 6 dùng lại |
| 3 | `explore_size` | Khung vuông, kiểu cung (sau tester lượt 1, bỏ hàng một trăm chấm vì ở cỡ ô Học chỉ còn là một đường kẻ): cung Mặt Trời rất lớn chiếm cả mép trái, cao hơn khung; một chấm Trái Đất nhỏ (vẽ như bộ mảnh) trên nền vũ trụ bên phải | từ `huge` |
| 3 | `explore_grown_up` | Khung vuông, cảnh ngày trên cỏ: bạn nhỏ (áo đỏ son) và người lớn (áo gỉ đồng) ngồi dưới tán cây, nhìn từ phía sau, cùng xem quyển sách mở (trang chỉ có mảng màu); không ai nhìn lên trời, Mặt Trời không có trong khung | — |
| 3 | `q4` | Khung 4:3, nền vũ trụ có vài sao, không có vật nào | — |
| 3 | `q4_huge_sun`, `q4_same`, `q4_big_earth` | Thẻ 5:2, ba cách so cỡ: cung Mặt Trời khổng lồ nhô lên từ mép dưới, chiếm cả bề ngang, Trái Đất là chấm nhỏ ở khoảng trời phía trên (đúng; sau tester lượt 2, khác bố cục `explore_size`); hai vật to bằng nhau (cố ý sai); Trái Đất to, Mặt Trời nhỏ hơn nhiều (cố ý sai) | — |
| 4 | `explore_moon_orbit` | **Sơ đồ mẫu trăng đổi hình, bản tám vị trí** đã duyệt: cung Mặt Trời mép trái, Trái Đất giữa, dải quỹ đạo, Mặt Trăng tám chỗ mờ dần, bản cuối rõ nhất là trăng tròn ở phía bên kia; mỗi bản nửa quay về Mặt Trời sáng; không hình pha ở vòng ngoài | bài 8: ô `explore_moon_path`, câu q4 (hình câu hỏi) |
| 4 | `q5` | Khung 4:3, cùng bố cục, chưa có trăng | — |
| 4 | `q5_far_side`, `q5_between`, `q5_side` | Thẻ 5:2, mỗi hình một trăng trên dải quỹ đạo: phía bên kia Trái Đất (đúng); giữa Trái Đất và Mặt Trời; phía dưới Trái Đất | — |
| 4 | `new_moon` (từ vựng) | Bản 4:3 của `q5_between`: cung Mặt Trời mép trái, Trái Đất, dải quỹ đạo, một trăng giữa Trái Đất và Mặt Trời | — |
| 5, 6 | — | Không có hình vẽ mới (designer đợt 2, 23/11: đúng như vậy). Bài 5 ô `explore_family`, từ `planet`; bài 6 ô `explore_giants` dùng lại `explore_system` bài 2 (đề xuất designer: chấm Sao Mộc to nhất, Sao Thổ thứ hai). Bài 6 ô `explore_no_ground` là hình ghép hai ảnh chụp (không phải giấy cắt) | — |
| 7 | — | Không có hình mới. Câu w2 dùng lại `q1`, `explore_spin` (bài 1), `explore_orbit`, `explore_system` (bài 2) | — |
| 8 | `explore_solar` | Nhìn từ trên: cung Mặt Trời mép trái, Mặt Trăng giữa, Trái Đất phải, thẳng hàng; dải bóng chàm hẹp thuôn từ Mặt Trăng chạm một đốm tối trên nửa sáng Trái Đất; nhà nhỏ trong đốm tối (nhà hơi chếch lên trên để nhà và dải bóng không thành hình mũi tên). Đã vẽ 23/11, 1024×768 | từ `line_up` |
| 8 | `explore_lunar` | Cùng bộ mảnh: cung Mặt Trời mép trái, Trái Đất giữa, dải bóng chàm thuôn sang phải tới mép khung, Mặt Trăng nằm trọn trong bóng tô đỏ nâu sẫm; nhà nhỏ ở nửa tối. Đã vẽ 23/11, 1024×768 | — |
| 8 | `explore_near_far` | Qua vai một bạn nhỏ (từ phía sau, chỉ thấy tóc, vai áo) lúc chiều tối: ngón cái che cột đèn ở cuối đường làng, quầng đèn hé quanh mép ngón tay; không có Mặt Trời. Đã vẽ 23/11, 1024×768 | từ `block` |
| 8 | `explore_safe` | Ô Cùng người lớn: người lớn và bạn nhỏ (từ phía sau) quay lưng về Mặt Trời (bóng hai người đổ về phía trước), người lớn cầm hộp giấy có lỗ kim quay về phía Mặt Trời; bóng hộp rơi lên tờ giấy trắng bạn nhỏ cầm, trong đó có hình lưỡi liềm sáng; không ai ngẩng lên; Mặt Trời không có trong khung. Đã vẽ 23/11, 1024×768 | — |
| 8 | `q4_solar`, `q4_lunar`, `q4_side` | Ba lựa chọn khung **5:2** (1000×400, khung thẻ ba lựa chọn Discoverer; brief ghi "khung vuông", designer đổi để không lệch khung), cùng bộ mảnh, cùng cỡ vật, Mặt Trời mép trái, không nhà: Mặt Trăng ở giữa (cố ý sai); Trái Đất ở giữa, trăng đỏ trong bóng (đúng); Trái Đất ở giữa, trăng ở phía trên ngoài bóng, bán nguyệt (cố ý sai). Đã vẽ 23/11 | — |

Dải bóng ở bài 8 là dải giấy thuôn dần, không có đầu nhọn như mũi tên: đầu hẹp chạm Trái Đất (nhật thực) hoặc chạy ra mép khung (nguyệt thực). Màu dải bóng `#0A0F18` (chàm sẫm pha than tre, tối hơn nền vũ trụ để thấy là bóng). Bảy hình bài 8: file `content/images/own/he-mat-troi/nhat-thuc-va-nguyet-thuc.<khoá>.jpg`, script `design/illustrations/he-mat-troi/bai5-8.mjs` (dùng `kit.mjs`, không đổi API).

Hai mươi ba hình giấy cắt ở bài 1 tới 4 (`explore_spin` và bốn thẻ câu q4 bài 1 dựng từ cùng một chuỗi), cộng thẻ Từ mới `new_moon` bài 4 vẽ riêng bản 4:3 (designer 23/11; ảnh 5:2 của `q5_between` lệch khung thẻ Từ mới), tổng hai mươi bốn khoá, hai mươi ba file (`q4_facing` dùng chung file với `explore_halves`). File ở `content/images/own/he-mat-troi/<bài>.<khoá>.jpg`, SVG và script ở `design/illustrations/he-mat-troi/` (`render.mjs` vẽ lại cả bộ từ `kit.mjs`). Khung: ô Học, thẻ xếp 1:1 (1024×1024); thẻ lựa chọn 5:2 (1024×410); hình câu hỏi 4:3 (1024×768). Các ô còn lại của bài 1 tới 4 là ảnh chụp hoặc hình ghép từ ảnh (`explore_opposite` bài 2, `explore_phases` bài 4). Cộng bảy hình của bài 8, cả chủ đề ba mươi hình giấy cắt.

### Hình dùng chung (gốc ở bài 1 tới 4, để bài 5 tới 8 dùng lại)

| Key gốc · bài | Nội dung | `alt.en` · `alt.vi` |
| --- | --- | --- |
| `surface` · `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` | Trái Đất từ vũ trụ, thấy châu Phi (NASA) | Earth seen from space · Trái Đất nhìn từ vũ trụ |
| `q3_sun` · `be-mat-trai-dat/nui-lua` | Mặt Trời chói trên trời xanh, chụp từ mặt đất | The bright sun in the sky · Mặt Trời chói sáng trên trời |
| `explore_rise` · bài 1 | Mặt Trời mọc trên chân trời | The Sun coming up over the horizon · Mặt Trời nhô lên ở chân trời |
| `q6` · bài 1 | Mặt Trời lặn, thấy đĩa cam | The Sun going down, orange and low · Mặt Trời lặn, đỏ cam, sát chân trời |
| `q3_night` · bài 1 | Đồi lúc trời vừa tối, vài ngôi sao | Hills under a dark blue sky · Đồi dưới bầu trời xanh thẫm |
| `q3_autumn` · bài 1 | Hàng cây lá vàng đỏ | Trees with yellow and red leaves · Hàng cây lá vàng, lá đỏ |
| `explore_orbit`, `explore_system` · bài 2 | Giấy cắt quỹ đạo, hệ Mặt Trời | xem bài 2 |
| `q1_moon` · bài 2 | Hình ghép: ảnh trăng tròn rõ nét đặt giữa, hai bên đệm nền đen, khung 1,6:1 | A bright full Moon in a black sky · Trăng tròn sáng trên nền trời đen |
| `explore_star` · bài 3 | Mặt Trời chụp từ vũ trụ (SDO) | The Sun, photographed from space · Mặt Trời chụp từ vũ trụ |
| `explore_far_suns` · bài 3 | Trời đầy sao trên đồi | Countless stars above dark hills · Vô số ngôi sao trên dãy đồi tối |
| `explore_shapes` · bài 4 | Trăng lưỡi liềm lúc chạng vạng | A thin curve of Moon at dusk · Vầng trăng mảnh lúc chạng vạng |
| `explore_sunlit` · bài 4 | Trăng bán nguyệt, nửa phải sáng | Half of the Moon, bright on one side · Nửa vầng trăng sáng một bên |
| `explore_moon_rock` · bài 4 | Cận cảnh mặt trăng: hố và vùng tối | Close-up of the Moon's ground · Cận cảnh mặt đất Mặt Trăng (SK-144: ô bài 4 bỏ; bài 05–07 nào còn dùng thì H báo designer chuyển chủ ảnh) |
| `explore_moon_orbit` · bài 4 | Giấy cắt, Mặt Trăng tám chỗ quanh Trái Đất | The Moon at eight places around Earth · Mặt Trăng ở tám chỗ quanh Trái Đất (đổi 23/11 từ bản bốn chỗ) |
| `explore_phases` · bài 4 | Hình ghép ba ảnh trăng thật: lưỡi liềm, bán nguyệt, tròn | Thin, half and full Moons side by side · Trăng mảnh, trăng bán nguyệt, trăng tròn đặt cạnh nhau |
| `q5` · bài 1 | Cánh đồng lúa Việt Nam giữa trưa | Green rice fields on a sunny day · Cánh đồng lúa xanh ngày nắng |
| `explore_mercury` · bài 5 | Sao Thuỷ (MESSENGER) | A small grey planet covered in round holes · Hành tinh nhỏ màu xám, đầy hố |
| `explore_venus` · bài 5 | Sao Kim phủ mây | A planet wrapped in thick, pale clouds · Hành tinh phủ kín mây dày, màu nhạt |
| `explore_mars` · bài 5 | Sao Hoả (Viking) | A red-orange planet · Hành tinh màu đỏ cam |
| `tray_jupiter` · bài 5 | Sao Mộc có Vết Đỏ Lớn | A huge striped planet with a red spot · Hành tinh rất lớn có sọc và một vết đỏ |
| `rocky` · bài 5 | Mặt đất đầy đá trên Sao Hoả | Red, rocky ground on Mars · Mặt đất đỏ đầy đá trên Sao Hoả |
| `q6` · bài 5 | Sao Kim lúc rạng sáng | A very bright dot in the dawn sky · Chấm sáng rực trên bầu trời rạng sáng |
| `explore_saturn` · bài 6 | Sao Thổ (Cassini) | A pale yellow planet with wide rings · Hành tinh vàng nhạt có vành đai rộng |
| `tray_uranus`, `tray_neptune` · bài 6 | Sao Thiên Vương, Sao Hải Vương (Voyager 2) | A smooth, pale blue planet · Hành tinh màu xanh lơ nhạt, mặt nhẵn; A deep blue planet with white clouds · Hành tinh xanh thẫm có mây trắng |
| `explore_pluto` · bài 6 | Diêm Vương (New Horizons) | A pale, icy world with a heart shape · Một thế giới băng giá có vùng hình trái tim |
| `explore_comet`, `explore_shooting_star`, `explore_meteorite` · bài 7 | Sao chổi, sao băng, thiên thạch trên băng | xem bài 7 |

### Khởi động (giãn cách)

Mốc theo `rules.json` (`discoverer.warmup`): "hôm trước" là bài liền trước; "khoảng một tuần" là năm tới mười bài trước; "rất xa" là hai mươi mốt tới bốn mươi lăm bài trước. Discoverer #1 tới #6 có ba mươi bảy bài đang chơi, nên bài 1 của chủ đề này là bài thứ ba mươi tám; #6 bài 14 là bài thứ ba mươi bảy, #6 bài 13 thứ ba mươi sáu, #5 bài 1 thứ mười chín, #1 bài 1 thứ nhất.

| Bài | w1 | w2 | w3 |
| --- | --- | --- | --- |
| 1 | `da-va-dat/xuong-toi-loi-trai-dat` (hôm trước), TF "The inner core is at the very centre of Earth." · Đúng | `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (ba mươi bảy bài, rất xa), SC "Which one is a small model of Earth?" · quả địa cầu ✓; mô hình máy bay; cái hộp | `prior_knowledge` (Explorer #10 bài 3), TF "The Sun sets in the morning." · Sai |
| 2 | bài 1 (hôm trước), TF "One spin of Earth takes a whole year." · Sai | `prior_knowledge` (Explorer #5 bài 5), TF "Each year, the same seasons come back." · Đúng | không có |
| 3 | bài 2 (hôm trước), TF "Earth goes around the Sun once a day." · Sai | `thoi-tiet-va-thien-tai/nang-mua-gio-may` (hai mươi mốt bài, rất xa), TF "Sunshine warms the ground and the air." · Đúng | `prior_knowledge` (Explorer #10 bài 5), TF "Stars look tiny because they are very small." · Sai |
| 4 | bài 3 (hôm trước), SC "Which star is nearest to Earth?" · Mặt Trời ✓; Mặt Trăng; ngôi sao ban đêm | bài 2 (hai bài trước; SK-144 thay câu *Vỏ Trái Đất*), TF "One trip around the Sun takes Earth a whole year." · Đúng | `prior_knowledge` (Explorer #10 bài 4), TF "Some nights the Moon looks round, some nights thin." · Đúng |
| 5 | bài 4 (hôm trước), TF "The Moon shines by light from the Sun." · Đúng | `da-va-dat/vo-trai-dat` (sáu bài, khoảng một tuần), SC "Under soil and sea, what is Earth's crust?" · đá ✓; băng; nước | `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` (bốn mươi mốt bài, rất xa), TF "Land covers most of Earth's surface." · Sai |
| 6 | bài 5 (hôm trước), TF "Venus is the hottest planet." · Đúng | `da-va-dat/xuong-toi-loi-trai-dat` (sáu bài, khoảng một tuần), SC "What is Earth's outer core most like?" · sắt nóng chảy đang rót ✓; quả cầu sắt đặc; đá hoa cương | `thoi-tiet-va-thien-tai/mua-mua-bao` (hai mươi hai bài, rất xa), SC "Which one has winds spinning around a calm eye?" · cơn bão nhìn từ vũ trụ ✓; mây vươn cao trên biển; đám mây mưa |
| 7 | bài 6 (hôm trước), SC "Which planet has the widest rings?" · Sao Thổ ✓; Sao Mộc; Sao Hoả | bài 2 (năm bài, khoảng một tuần), FBB "Earth's path around the Sun is its {1}." · orbit ✓; spin; Solar System | `khung-long/vi-sao-khung-long-bien-mat` (ba mươi tư bài, rất xa), TF "Long ago, a giant rock from space hit Earth." · Đúng |
| 8 | bài 7 (hôm trước), SC "Which one has a long, glowing tail?" · sao chổi ✓; sao băng; thiên thạch | bài 1 (bảy bài, khoảng một tuần), TF "When it is day here, it is night somewhere else." · Đúng (hỏi lại câu "Em nghĩ sao?") | bài 3 (năm bài, khoảng một tuần), SC "Which one is the biggest?" · Mặt Trời ✓; Trái Đất; Mặt Trăng |

- Bài 1 tới 4 đã đủ ba mốc: "hôm trước" (bài 1 tới 4), "khoảng một tuần" (bài 4 w2), "rất xa" (bài 1 w2, bài 3 w2).
- Bài 5, 6, 7 đủ ba mốc. Bài 8 (bài ôn) chỉ ôn trong chủ đề (bài 7, 1, 3), theo "ôn trộn bài 1 tới 7" của SK-065, nên không có mốc "rất xa".
- Gợi ý mốc cho bài 5 tới 8 (bài thứ bốn mươi hai tới bốn mươi lăm): "khoảng một tuần" của bài 6 rơi vào #6 bài 10 tới 14 và bài 1 chủ đề này; của bài 7 là #6 bài 11 tới 14 và bài 1, 2; của bài 8 là #6 bài 12 tới 14 và bài 1 tới 3. "Rất xa" của bài 7 gồm *Khủng long* bài 5 (bài thứ mười, đá từ vũ trụ).
- Ý Explorer chỉ hỏi bằng `prior_knowledge`, không trỏ bài Explorer.

### Đáp án Đúng/Sai

| Bài | Câu `true_false` | Đáp án |
| --- | --- | --- |
| 1 | w1 "The inner core is at the very centre of Earth." | Đúng |
| 1 | w3 "The Sun sets in the morning." | Sai |
| 1 | q5 "When it is day in Vietnam, it is day everywhere." | Sai |
| 1 | q6 `sun_moves_around_earth` "The Sun crosses our sky, so it goes around Earth." | Sai |
| 2 | w1 "One spin of Earth takes a whole year." | Sai |
| 2 | w2 "Each year, the same seasons come back." | Đúng |
| 2 | q5 "Earth spins about three hundred and sixty-five times a year." | Đúng |
| 2 | q6 `seasons_from_distance` "Summer is hot because Earth is closer to the Sun." | Sai |
| 3 | w1 "Earth goes around the Sun once a day." | Sai |
| 3 | w2 "Sunshine warms the ground and the air." | Đúng |
| 3 | w3 "Stars look tiny because they are very small." | Sai |
| 3 | q6 `sun_not_a_star` "Stars are tiny dots. The Sun is too big to be one." | Sai |
| 4 | w2 "One trip around the Sun takes Earth a whole year." | Đúng |
| 4 | w3 "Some nights the Moon looks round, some nights thin." | Đúng |
| 4 | q6 `moon_phases_earth_shadow` "The Moon looks thin because Earth's shadow covers it." | Sai |
| 5 | w1 "The Moon shines by light from the Sun." | Đúng |
| 5 | w3 "Land covers most of Earth's surface." | Sai |
| 5 | q6 `venus_is_a_star` "That bright light at dawn must be a star." | Sai |
| 6 | w1 "Venus is the hottest planet." | Đúng |
| 6 | q6 `pluto_is_a_planet` "Pluto circles the Sun, so it is a planet." | Sai |
| 7 | w3 "Long ago, a giant rock from space hit Earth." | Đúng |
| 7 | q6 `shooting_star_is_a_star` "Shooting stars cannot be stars. Real stars are huge suns." | Đúng |
| 8 | w2 "When it is day here, it is night somewhere else." | Đúng |
| 8 | q6 `moon_too_small_to_block_sun` "The small Moon cannot cover the huge Sun." | Sai |

- Bài 5 tới 8: chín câu, năm Đúng, bốn Sai. Cả chủ đề: hai mươi tư câu, mười một Đúng, mười ba Sai.
- Bài 1 tới 4: mười lăm câu, sáu Đúng, chín Sai. Mọi câu đáp án Sai có `explanation_correct` đứng một mình được (thẻ "Ý sai → Ý đúng", SK-047). Bài 5 tới 8 nên có thêm vài câu Đúng.

### `multi_choice`: số đáp án đúng (SK-047, `multi_choice_correct_spread`)

| Bài | Câu | Số đáp án đúng |
| --- | --- | --- |
| 1 | q3 "Which ones happen because Earth spins?" | hai |
| 2 | q3 "Which ones come back only once a year?" | một |
| 3 | q3 "Which ones are stars?" | ba |
| 4 | q3 "Which ones are lit by the Sun, not by themselves?" | hai |
| 5 | q3 "Which ones are rocky planets?" | ba |
| 6 | q3 "Which ones have solid ground?" | hai |
| 7 | q3 "Which one could you hold in your hand?" | một |
| 8 | q3 "Which pictures show an eclipse?" | hai |

- Cả chủ đề tám câu: một đáp án hai câu (bài 2, 7), hai đáp án bốn câu (bài 1, 4, 6, 8), ba đáp án hai câu (bài 3, 5). Không số nào quá một nửa.
- Format khác ở bài 5 tới 8: `order_sequence` bài 6 q4 (bốn thẻ), bài 7 q4 (ba thẻ); `picture_bar_chart` bài 6 q5. Câu Từ mới (`fill_blank_bank` q2): `rust`, `ring`, `meteorite`, `lunar_eclipse`.
- Bài 1 tới 4: một đáp án một câu, hai đáp án hai câu, ba đáp án một câu. Luật cả chủ đề: không số nào quá một nửa số câu `multi_choice`. Nếu bài 5 tới 8 có bốn câu `multi_choice` thì nên là một câu một đáp án, một câu ba đáp án, tối đa hai câu hai đáp án.

### Thẻ thưởng (bộ mới `set: solar_system`)

Key `solar_system`, tên "Solar System cards" · "Thẻ hệ Mặt Trời" (SK-065 Quyết định 6). ios-dev thêm khoá `collectible.set.solar_system`.

| Bài | Key · tên EN · VI | `rarity` | `tag` EN · VI | Em có biết? (`fact`) EN · VI | Hình |
| --- | --- | --- | --- | --- | --- |
| 1 | `earth_from_space_card` Earth from space · Trái Đất nhìn từ vũ trụ | common | Half day, half night · Nửa ngày, nửa đêm | From space, you can see where day meets night. · Từ vũ trụ, có thể thấy rõ chỗ ngày gặp đêm. | ảnh mới, Trái Đất một nửa sáng, một nửa tối (NOAA GOES) |
| 2 | `earth_and_moon_card` Earth and Moon · Trái Đất và Mặt Trăng | common | Travelling together · Luôn đi cùng nhau | Earth zooms around the Sun, much faster than a plane. The Moon comes along. · Trái Đất lao quanh Mặt Trời, nhanh hơn máy bay rất nhiều. Mặt Trăng cũng đi theo. | ảnh mới, Trái Đất và Mặt Trăng trong một khung (NASA) |
| 3 | `our_star_card` Our star · Ngôi sao của ta | common | Seen from space · Nhìn từ vũ trụ | Sunlight takes about eight minutes to reach Earth. · Ánh sáng Mặt Trời đi khoảng tám phút mới tới Trái Đất. | ảnh mới, Mặt Trời chụp từ vũ trụ có tai lửa (NASA SDO) |
| 4 | `full_moon_card` Full Moon · Trăng tròn | common | All of the lit half · Trọn nửa sáng | The full Moon rises in the east at sunset. · Trăng tròn mọc ở phía đông đúng lúc Mặt Trời lặn. | ảnh mới, trăng tròn vừa mọc lúc chạng vạng |
| 5 | `mars_card` Mars · Sao Hoả | common | The red planet · Hành tinh đỏ | Mars has the tallest volcano we know. It is far taller than Earth's highest mountain. · Sao Hoả có ngọn núi lửa cao nhất mà ta biết. Nó cao hơn núi cao nhất Trái Đất rất nhiều. | ảnh mới, núi lửa Olympus Mons nhìn từ trên cao (NASA Viking) |
| 6 | `saturn_card` Saturn · Sao Thổ | common | The ringed giant · Hành tinh có vành đai | Saturn is mostly light gas. In a giant bath, it would float! · Sao Thổ chủ yếu là khí nhẹ. Nếu có một bồn nước khổng lồ, nó sẽ nổi! | ảnh mới, Sao Thổ nhìn từ trên cao (NASA Cassini) |
| 7 | `comet_card` Comet · Sao chổi | common | Icy visitor · Vị khách băng giá | Some comets come back again and again. One returns about every seventy-six years. · Có những sao chổi quay lại nhiều lần. Có một sao chổi cứ khoảng bảy mươi sáu năm lại ghé qua. | ảnh mới, sao chổi sáng trên cảnh đất |
| 8 | `total_eclipse_card` Total solar eclipse · Nhật thực toàn phần | rare | Day turns dark · Ngày bỗng tối | When the Sun is fully hidden, a white glow appears. It is the Sun's thin outer air. · Khi Mặt Trời bị che kín, một quầng sáng trắng hiện ra. Đó là lớp khí mỏng bên ngoài Mặt Trời. | ảnh mới, quầng sáng nhật thực toàn phần (NASA) |

- Danh sách gợi ý của SK-065 (Trái Đất từ vũ trụ, Mặt Trời, Trăng tròn, Sao Hoả, Sao Thổ, Sao chổi, Hố thiên thạch, Nhật thực toàn phần) có tám thẻ nhưng không có thẻ cho bài 2, và có hai thẻ cho bài 7. Chốt: bài 2 nhận thẻ **Trái Đất và Mặt Trăng** (cả hai cùng đi quanh Mặt Trời, nối ý bài 2 với bài 4); bài 7 chọn **một** trong hai; biên tập viên bài 5–8 đã chọn sao chổi (`comet_card`), vì hố thiên thạch dễ thành thẻ về một địa danh (G2).
- Key không trùng thẻ đã có (grep `^### \w+_card` trong `content/`, 23/11): tránh `sun_card`, `starry_sky_card`, `mid_autumn_moon_card`, `day_moon_card` (Explorer), `moon_rock_card` (#6 bài lưu kho). Thẻ bài 3 vì vậy là `our_star_card`.
- `rarity`: bài 1 tới 7 `common`; thẻ bài cuối `total_eclipse_card` `rare` (PM đổi về `common` nếu muốn cả bộ như nhau).
- `[CẦN KIỂM]` từng thẻ ghi ở dòng `>` dưới thẻ trong bài.

### Còn mở

1. *(xong 23/11)* `level` chấm ra 4; phiên chính đã đổi `content/syllabus.json` khối `new-solar-system` thành `level: 4` ở bước H2.
2. *(phiên chính hoặc biên tập viên bài 5–8)* `alt` của `explore_moon_orbit` đổi 23/11 thành "The Moon at eight places around Earth" · "Mặt Trăng ở tám chỗ quanh Trái Đất" (theo mẫu tám vị trí phiên chính duyệt). Bài 8 dùng lại hình này ở hai chỗ (câu q4 hình câu hỏi và một chỗ nữa), đã sửa theo `alt` mới (23/11, biên tập viên bài 5–8).
3. *(xong 23/11)* `explore_size` bài 3: hàng một trăm chấm thu nhỏ thành một đường kẻ ở cỡ ô Học, nên designer vẽ lại kiểu cung (cung Mặt Trời rất lớn ở mép trái, một chấm Trái Đất), như phiên chính quyết sau tester lượt 1; ý "khoảng một trăm Trái Đất xếp hàng" chỉ nói bằng lời. Lựa chọn đúng câu q4 (`q4_huge_sun`) vẽ bố cục khác (cung nhô từ mép dưới) sau tester lượt 2.
4. *(xong 23/11)* Các dòng bài 5 tới 8 (bảng Kế hoạch, Khởi động, Đúng/Sai, `multi_choice`, Thẻ thưởng, Danh sách hình giấy cắt, Hình dùng chung) đã gom từ mục "Ghi chú content-editor (bài 5–8)" của SK-065 vào file này. Biên tập viên bài 1 tới 4 đã áp bốn góp ý của mục 3 ở đó (sửa `correction.en` của `venus_is_a_star`, `note` của bốn key bài 5 tới 8, số hình giấy cắt).
5. *(PM)* Số từ EN trên màn Học của bài 1 tới 4 khoảng ba mươi hai tới ba mươi sáu (năm ô, nhãn ngắn), hơi quá mức ba mươi như #5 bài 2; ghi ở Ghi chú cho dev từng bài. Bài 6 tới 8 cũng quá (ghi ở ticket).
6. *(dev, PM)* Câu "Em nghĩ sao?" (`think_first`) của bài 1 vẫn là đề xuất schema v1.1; bài 8 hỏi lại bằng một câu Khởi động thường (w2, Đúng).
7. *(chuyên môn)* `[CẦN KIỂM]` của cả chủ đề; nghe clip VI tên hành tinh, "Diêm Vương", "bán nguyệt".
8. *(designer)* `explore_orbit` bài 2 vẽ nhìn thẳng từ trên, dải quỹ đạo gần tròn; không dùng bản elip nhìn nghiêng của bộ mảnh (bộ mảnh ghi "elip khi nhìn nghiêng, cho bài 2"), vì elip dễ gợi ý sai "mùa do gần xa" của câu q6.
