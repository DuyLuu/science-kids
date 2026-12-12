---
id: 34e5a4cd-bb21-403e-8de1-02d784cfc8c4
slug: nuoc-doi-dang
age_group: discoverer
order: 9
strand: materials
level: 4
difficulty:
  abstraction: 2
  prior_knowledge: 2
  misconception: 3
  vocabulary: 2
  science_skill: 3
prerequisites: [thoi-tiet-va-thien-tai, dai-duong]
is_free: false
oak_unit_ref: introduction-to-states-of-matter-and-changing-states
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Water changes: solid, liquid, gas
vi: Nước đổi dạng: rắn, lỏng, khí
> Giữ đúng tên ở `content/syllabus.json` (key `introduction-to-states-of-matter-and-changing-states`, Discoverer số chín). `id` để trống: phiên chính gắn `topic_id` của danh mục khi chạy `ids` (SK-067 mục H).

## Câu hỏi lớn
en: How can water be solid, liquid and gas?
vi: Vì sao nước có lúc là băng, lúc là nước, lúc lại bay vào không khí?
> Sửa chữ EN so với gợi ý SK-067 mục A ("How can water be ice, water and air?"): câu gợi ý nói nước "là không khí", dễ gieo ý sai "hơi nước là không khí". Câu mới bảy từ, giữ ý. Câu VI giữ gần nguyên gợi ý ("bay vào không khí" đúng: hơi nước lẫn trong không khí). Vế "băng": bài 1, 3, 4, 7. Vế "nước": bài 1, 3, 4. Vế "bay vào không khí": bài 5, 6.

## Misconceptions

### pours_so_liquid
id: abea1794-70e7-45ba-9003-f981d5bb4dda
statement.en: Sand can be poured, so sand is a liquid.
statement.vi: Cát đổ được, nên cát là chất lỏng.
correction.en: Sand pours, but each grain is a tiny solid.
correction.vi: Cát đổ được, nhưng mỗi hạt cát là một vật rắn nhỏ xíu.
> Oak lesson 2 nêu đúng quan niệm này (cát, đường rót được nên là chất lỏng). Bằng chứng ở mức biết: nhìn kỹ một hạt cát, hạt cát giữ nguyên hình dạng.
note: Bài một (*Thể rắn, lỏng và khí*): ô `explore_solid` ví dụ ba; câu q3 (cát là đáp án đúng); câu q6 gắn key (Na chưa đúng: "Sand pours, just like water. So sand is a liquid."), `explanation_correct` đúng chữ `correction`. Câu "Em nghĩ sao?" bài một hỏi đúng ý này; bài bảy hỏi lại ở Khởi động. Nháp AI 24/11/2026.

### empty_bottle_has_nothing
id: 6f51124d-c010-440a-a462-245366aba0c3
statement.en: An empty bottle has nothing inside it.
statement.vi: Cái chai rỗng thì bên trong không có gì.
correction.en: A bottle that looks empty is full of air.
correction.vi: Cái chai trông như rỗng thật ra đầy không khí.
> Oak lesson 1 nêu "khí không có gì"; quan niệm "chai rỗng không chứa gì" là ví dụ kinh điển trong tài liệu dạy khoa học về không khí.
note: Bài hai (*Không khí ở quanh ta*): ý chính ba (SK-152 09/12: trước là ý hai; hai ý đổi chỗ); ô `explore_space` (nay ô cuối, ví dụ một cái chai); câu q4 (vỏ ốc chìm dần, bọt khí thoát ra); câu q6 gắn key, **Na nói đúng** ("The bottle looks empty. But it is full of air.", đáp án Đúng): bé còn giữ ý sai sẽ chọn "Na chưa đúng". `explanation_correct` đúng chữ `correction`. Bài ba câu w1 ôn lại. Nháp AI 24/11/2026.

### ice_is_not_water
id: 602b8099-da9f-4d1d-97e2-e67f3e125002
statement.en: Ice and water are two different things.
statement.vi: Băng và nước là hai thứ khác nhau.
correction.en: Ice is frozen water. Melt it and you get water.
correction.vi: Băng là nước đã đóng băng. Băng tan lại thành nước.
> [CẦN KIỂM] Trẻ hay coi băng và nước là hai chất khác nhau vì trông, sờ khác hẳn; Oak lesson 1 ghi quan niệm gần nghĩa "một chất chỉ có một thể" (biên tập chưa tra nguồn nghiên cứu cụ thể).
note: Bài ba (*Băng tan, nước đóng băng*): ý chính ba; ô `explore_same` (SK-152 09/12: nay ô cuối, trả lời câu hỏi trục); câu q6 gắn key (Na chưa đúng: "Ice is hard, and water flows. So ice is not water."), `explanation_correct` đúng chữ `correction`. Bài bốn câu w1 ôn lại. Nháp AI 24/11/2026.

### big_ice_melts_hotter
id: 41c39826-e0f0-441e-a9b4-f549a5844609
statement.en: Big ice needs a hotter place to melt.
statement.vi: Khối băng to cần chỗ nóng hơn mới tan.
> Rút từ câu gợi ý của SK-067 ("A big block of ice needs a hotter place to melt.", mười một từ EN) cho vừa luật mười từ.
correction.en: Big or small, ice melts at zero. Big ice just takes longer.
correction.vi: Băng to hay nhỏ đều tan ở không độ C. Băng to chỉ tan lâu hơn.
> [CẦN KIỂM] Trẻ hay lẫn "tan lâu hơn" với "cần nóng hơn mới tan" (biên tập nhớ, chưa tra nguồn cụ thể). Băng nước tinh khiết tan ở không độ C bất kể cỡ; khối to cần nhận nhiều nhiệt hơn nên tan lâu hơn (chữ cho trẻ không nói "nhận nhiệt").
note: Bài bốn (*Nóng lên, lạnh đi*): ô `explore_zero` ví dụ hai, ba (SK-152 09/12: trước là ví dụ ba, bốn); câu q5 (thí nghiệm công bằng hai viên băng cùng cỡ); câu q6 gắn key (Na chưa đúng, thí nghiệm của Na đổi cả cỡ lẫn chỗ: "The small ice in the sun melted first. So big ice needs a hotter place to melt."), `explanation_correct` đúng chữ `correction`. Không dùng lại key `feel_tells_temperature` (SK-067 Quyết định 10). Nháp AI 24/11/2026.

### evaporated_water_is_gone
id: b2bfbf8b-1387-4708-bcdf-891d78288004
statement.en: When a puddle dries up, the water is gone forever.
statement.vi: Vũng nước khô đi là nước biến mất mãi mãi.
correction.en: The water became invisible water vapour in the air.
correction.vi: Nước đã thành hơi nước bay vào không khí, mắt không nhìn thấy được.
> Oak lesson 11, 15 (nước không "biến mất", nước vẫn còn ở dạng hơi). Biên tập bài 5–7 được sửa chữ `statement`, `correction` (giữ key, giữ ý; câu EN tối đa mười từ), ghi lý do ở dòng `>`.
> [CẦN KIỂM] Nguồn quan niệm: biên tập bài 5–7 nhớ dự án SPACE (Anh, khoảng 1990, báo cáo "Evaporation and condensation") ghi trẻ tiểu học hay nói nước "biến mất"; chưa tra lại.
note: Bài năm (*Nước bay hơi*): ý chính ba, ô `explore_still_there` (SK-152 09/12: nay là **ô cuối**, trả lời câu hỏi trục; ví dụ một so sánh với không khí); câu q6 gắn key (Na chưa đúng: "I cannot see the water. So it is gone forever."), `explanation_correct` đúng chữ `correction`. Bài sáu câu w1 hỏi lại (không gắn key). Nháp AI 24/11/2026.

### cold_glass_leaks
id: 33f377f4-40cb-4aaa-97ef-e71cfd1d6284
statement.en: Water on the outside of a cold glass leaked through.
statement.vi: Nước bám bên ngoài cốc lạnh là nước trong cốc rỉ ra.
correction.en: Invisible water vapour forms drops on the cold glass.
correction.vi: Hơi nước không nhìn thấy trong không khí gặp cốc lạnh thành giọt nước.
> Oak lesson 12 (giọt nước ngoài cốc lạnh; sương là nước từ lá thoát ra). Biên tập bài 5–7 được sửa chữ như trên.
note: Bài sáu (*Sương, mây và giọt nước*): ý chính ba (SK-152 09/12: ý chính đổi thứ tự, ngưng tụ nay là ý ba), ví dụ hai ô `explore_condense` (nay là **ô cuối**: "a cold glass gets wet outside, from the air"); câu q6 gắn key, **Na nói đúng** ("These drops came from the air, not through the glass.", đáp án Đúng): bé còn giữ ý sai sẽ chọn "Na chưa đúng". `explanation_correct` đúng chữ `correction`. Ví dụ hai ô `explore_dew` ("the drops come from the air, not from inside leaves") sửa quan niệm gần nghĩa "sương từ trong lá ra" (Oak lesson 12); bài bảy câu w1 hỏi lại. Nháp AI 24/11/2026.

### ice_sinks_in_water
id: 3e9254e8-8206-47d1-81e3-d2b51182d3b3
statement.en: Ice is a solid, so it must sink in water.
statement.vi: Băng là vật rắn, nên chắc chắn chìm trong nước.
correction.en: Like an ice cube, an iceberg floats, with most underwater.
correction.vi: Giống viên nước đá, tảng băng trôi nổi, phần lớn nằm dưới nước.
> SK-152 (09/12, content-editor H): `correction` đổi chữ (giữ ý: băng nổi, phần lớn tảng băng trôi ở dưới nước) để có so sánh viên nước đá trong cốc (K4, K13); `statement` giữ. Bản cũ: "Ice floats on water. Most of an iceberg is underwater." Câu EN mười từ.
> [CẦN KIỂM] Khoảng chín phần mười thể tích tảng băng trôi nằm dưới nước (chữ cho trẻ nói "phần lớn"). Nguồn cũ không còn: trang NOAA Ocean Service "How much of an iceberg is below the water?" và trang iceberg của NSIDC đã 404 (tester vòng 1, 24/11); người duyệt tra tay nguồn khác. Chưa tìm được nghiên cứu ghi đích danh quan niệm; giữ key của ticket vì lập luận "vật rắn thì chìm" hay gặp.
note: Bài bảy (*Băng ở hai cực và trên núi cao*): ý chính ba, ô `explore_iceberg` (SK-152 09/12: nay là **ô cuối**; ví dụ hai: viên nước đá nổi trong cốc, thay ví dụ băng mặt hồ, cá sống bên dưới); câu q6 gắn key (Na chưa đúng: "Ice is a solid. So it must sink in water."), `explanation_correct` đúng chữ `correction`. Nổi, chìm không thành bài (mục C). Nháp AI 24/11/2026.

## Lộ trình

> SK-081 (content-editor 02/12, nháp AI, chưa duyệt). Bảng ghi **trạng thái hiện có** của bài (đọc file 02/12), cùng cách đọc như *Bề mặt Trái Đất*: `play`, `q5`, `q6` đúng bài thật; khay cũ ghi `play: none`; bậc theo bài thật (bài `none` lấy bậc câu 5); dạng đích (SK-079 bảng rà) ở dòng `>`; việc cần đổi ở SK-081 mục "content-editor 02/12".
> **SK-117 lô 2 (content-editor 05/12, nháp AI):** cả bảy bài đã đổi khay cũ sang Chơi mới; bảy khối dưới đây ghi lại `play`, `thinking_tool`, `tier` theo bài thật. Dạng Chơi: giỏ · `row` · giỏ · `axis` · giỏ · `stack` · `row` (bốn dạng, không hai bài liền nhau cùng dạng). Đường bậc: 1 · 1 · 2 · 2 · 2 · 3 · 4 (không giảm; bài cuối capstone bậc 4). `q5`, `q6` giữ như cũ (không sửa Quiz). Cảnh báo Quiz và Khởi động ở dòng dưới chưa gỡ (ngoài phạm vi SK-117).
> Trước SK-117: cả bảy bài còn khay cũ, đường bậc 1 · 1 · 1 · 1 · 1 · 1 · 1. Cảnh báo còn dự kiến: `topic_quiz_same_sequence` 02–03, 03–04, 06–07, `warmup_same_format` bài 1, 4, 5, 6, 7 (ba câu TF).

### 01-the-ran-long-va-khi
thinking_tool: cluster
play: sort_into_groups
q5: true_false
q6: true_false
tier: 1
> SK-117: ba giỏ cùng lúc Solid · Liquid · Gas, sáu thẻ (bậc 1). Như Bảng rà.
> SK-152 (09/12): Chơi không đổi (dạng, thẻ, đáp án, `id`). Chữ ô Học đổi để thẻ Chơi có chỗ dựa (K10): thẻ Gió ↔ ô Quanh ta ví dụ hai "wind is air that moves"; thẻ Bọt khí ↔ ô Chất khí ví dụ hai.

### 02-khong-khi-o-quanh-ta
thinking_tool: causal_chain
play: arrange_board/row
q5: true_false
q6: true_false
tier: 1
> SK-117: `row` bốn ô, ô mốc "Dry sand", ba thẻ bé đặt: sóng tràn lên cát → bọt khí sủi lên → cát ướt đẫm (bậc 1). Lệch Bảng rà: cát bãi biển thay cái chai úp chậu nước (chai chỉ ở ô Học và câu q6; Chơi bằng chai làm lộ đáp án q6; chai úp thẳng không sủi bọt); vẫn dạy ý "không khí chiếm chỗ" (lý do đủ ở bài 2).
> SK-152 (09/12): Chơi không đổi. Ô "Chiếm chỗ" (chỗ dựa của Chơi, câu q4, q6) nay là ô cuối của bài (ví dụ hai "water fills a shell as the air bubbles out").

### 03-bang-tan-nuoc-dong-bang
thinking_tool: cluster
play: sort_into_groups
q5: single_choice
q6: true_false
tier: 2
> SK-169 (12/12): `q5` đổi `true_false` → `single_choice` (dung nham nguội đi thì thành gì; bỏ cặp R3 02/03 và 03/04); Chơi, `q6` không đổi. Khởi động bài này không đổi.
> SK-117: hai giỏ cùng lúc Melting · Freezing, sáu thẻ, cả sáu đều có băng (bậc 2). Như Bảng rà.
> SK-152 (09/12): Chơi không đổi. Hai câu chính ô Tan chảy, Đóng băng nay là "turns into water", "turns into ice" (ý trước, tên sau); thẻ Chơi vẫn dựa vào hai ô đó ("ấm lên" hay "rất lạnh").

### 04-nong-len-lanh-di
thinking_tool: spectrum
play: arrange_board/axis
q5: true_false
q6: true_false
tier: 2
> SK-117: `axis` Very cold → Very hot, **không mốc số đo**, không ô mốc, bốn thẻ: vũng đóng băng → băng sông đang tan → bãi biển nắng → suối nước nóng (bậc 2). Lệch Bảng rà: thẻ là nơi có nước, không phải "nước mát, nước ấm, nước sôi" (ảnh suối, biển nông đã là lựa chọn q1; nồi nước sôi không vào Chơi).
> SK-152 (09/12): Chơi không đổi (trục lạnh → nóng, thẻ, đáp án). Chữ "bubbles" ở lời nhắn mở màn và lời chúc (thẻ Suối nước nóng) vẫn khớp ô Nước sôi ("Very hot water bubbles hard.", ví dụ ba "some hot springs bubble like this").

### 05-nuoc-bay-hoi
thinking_tool: cluster
play: sort_into_groups
q5: single_choice
q6: true_false
tier: 2
> SK-117: ba giỏ cùng lúc Sunshine · Wind · Slow drying, sáu thẻ (bậc 2). Như Bảng rà; hết gãy R1 vì bài 4 ở bậc 2.

### 06-suong-may-va-giot-nuoc
thinking_tool: layer
play: arrange_board/stack
q5: true_false
q6: true_false
tier: 3
> SK-117: `stack` ba tầng **có nhãn** theo độ cao (High in the sky · Near the ground · On plants), nền giấy cắt, ba thẻ: mây · sương mù · giọt sương (bậc 3). Như Bảng rà.

### 07-bang-o-hai-cuc-va-tren-nui-cao
thinking_tool: causal_chain
play: arrange_board/row
q5: single_choice
q6: true_false
tier: 4
capstone: true
> SK-169 (12/12): `q5` đổi `true_false` → `single_choice` (tảng băng trôi vào biển ấm thì ra sao; bỏ cặp R3 06/07); Chơi `row`, `tier: 4`, `capstone: true`, `q6` không đổi. Chuỗi `row` của Chơi không trùng q4. Khởi động w1 đổi `single_choice`.
> SK-117: ráp hình lớn `row` sáu ô, ô mốc "Icy peak": suối băng tan → sông chảy ra biển → nắng sưởi ấm biển → mây trên đỉnh núi → tuyết mới rơi (bậc 4; ráp ý bài 1, 3, 5, 6, 7). Như Bảng rà. Không `cycle`, không chữ "vòng tuần hoàn" (bài của *Sông hồ* bài 6).

## Ghi chú

> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-067, ngày 24/11/2026. File này là bản kế hoạch chung cho hai người soạn song song: content-editor thứ nhất soạn file này, bài 1 tới 4 và mục G (`TEMPLATE.md`); biên tập viên thứ hai soạn bài 5 tới 7. Dòng bài 5–7 của mọi bảng đã gom 24/11 (sau tester vòng 1) từ ticket mục "Ghi chú content-editor (bài 5–7)" và từ ba file bài.
> Dòng `id:` đã được phiên chính điền bằng `ids`. Thứ tự chạy `ids`: file này trước, rồi bài 1 tới bài 7 đúng thứ tự (Khởi động bài sau trỏ bài trước).
> Trong mục Ghi chú, số bài viết bằng chữ số cho dễ tra (máy không đọc mục này). Mọi chữ trẻ đọc hay nghe vẫn viết số bằng chữ.

### Chốt sớm (24/11, cho biên tập viên bài 5–7)

Bốn thứ dưới đây đã chốt; đổi thì báo phiên chính trước, vì bài 1–4 và test đếm dựa vào.

| Bài | File (slug) | Key misconception (câu q6) | Na nói | Key thẻ thưởng |
| --- | --- | --- | --- | --- |
| 1 | `01-the-ran-long-va-khi.md` (`the-ran-long-va-khi`) | `pours_so_liquid` | chưa đúng | `snowflake_card` |
| 2 | `02-khong-khi-o-quanh-ta.md` (`khong-khi-o-quanh-ta`) | `empty_bottle_has_nothing` | **đúng** | `air_bubbles_card` |
| 3 | `03-bang-tan-nuoc-dong-bang.md` (`bang-tan-nuoc-dong-bang`) | `ice_is_not_water` | chưa đúng | `icicle_card` |
| 4 | `04-nong-len-lanh-di.md` (`nong-len-lanh-di`) | `big_ice_melts_hotter` | chưa đúng | `frozen_waterfall_card` |
| 5 | `05-nuoc-bay-hoi.md` (`nuoc-bay-hoi`) | `evaporated_water_is_gone` | chưa đúng | `salt_flat_card` |
| 6 | `06-suong-may-va-giot-nuoc.md` (`suong-may-va-giot-nuoc`) | `cold_glass_leaks` | **đúng** | `dewdrops_card` |
| 7 | `07-bang-o-hai-cuc-va-tren-nui-cao.md` (`bang-o-hai-cuc-va-tren-nui-cao`) | `ice_sinks_in_water` | chưa đúng | `iceberg_card` (`rare`) |

- Slug theo đúng SK-067 mục A; bài 4 rút gọn (bỏ phần sau dấu hai chấm). Không đổi slug nào.
- Bảy key misconception không trùng key Discoverer, Explorer đã có (grep `^misconception:` và `^### ` ở mọi `_topic.md`, 24/11). Gần nghĩa nhất là `rocks_never_soak_water` (*Đá và đất*), `clouds_are_smoke` (#5): khác ý.
- Bảy key thẻ không trùng (grep `^### \w+_card$` trong `content/`, 24/11). Bộ mới `set: water_states` (Quyết định 9).
- **Na nói đúng:** bài 2 và bài 6 (hai câu q6), nên tiêu chí "cả chủ đề có ít nhất một câu Na nói đúng" đạt, và bé không đoán được "Na đúng một lần rồi thôi".
- Tên gọi thống nhất: bảng "Tên gọi thống nhất" bên dưới; bài 5–7 dùng đúng bảng này.

### Nguồn

- SK-067 (PM chốt 24/11, chế độ auto). Đọc ticket mục A tới E và "Quyết định đã ghi" trước khi soạn; file này chỉ chép phần cần để hai người soạn khớp nhau.
- Ghi chép Oak: `docs/oak/introduction-to-states-of-matter-and-changing-states.md` (phiên chính lấy 24/11). Chỉ lấy ý (mục tiêu, từ khoá, quan niệm sai); không chép câu chữ, hình, ví dụ, câu quiz của Oak.
- Mức **biết** (thế nào, khi nào), không mức hiểu: không mô hình hạt, không "năng lượng", không "áp suất", không "điểm nóng chảy", "điểm sôi" (Quyết định 3).
- Luật Discoverer: `content/rules.json` (`discoverer.authoring`), `content/TEMPLATE.md` (SK-033, SK-044, SK-047; đoạn "Khung ảnh, ghép ý chính, nguồn ảnh", nay tám luật sau SK-067 mục G). Khuôn: `content/discoverer/dai-duong/` (SK-066).

### Bảng map bài app → lesson Oak (SK-067 mục A2)

Unit Oak Y4 số hai *Introduction to states of matter and changing states*: mười sáu lesson, mười ba bắt buộc. Danh mục có bảy bài. Cột "Oak" khớp `oak_lessons` trong `content/syllabus.json`.

| Bài app | Lesson Oak | Bắt buộc | Ghi chú |
| --- | --- | --- | --- |
| 1 *Thể rắn, lỏng và khí* | 1 Properties of solids, liquids and gases; 2 Comparing and grouping solids, liquids and gases | có, có | Gộp hai lesson. Mục tiêu "I can…" lấy theo lesson 2 (xếp nhóm), ba ý chính theo lesson 1 (tính chất) |
| 2 *Không khí ở quanh ta* | (không có) | — | Bài mở rộng (`extension: true`), lấy từ Scientist #1 cũ bài 3 *Không khí có gì?*; mục tiêu tự đặt |
| 3 *Băng tan, nước đóng băng* | 3 Changing state: solid to liquid; 4 Changing state: liquid to solid; 6 Everyday examples of changing state: solids and liquids | có, có, không | Gộp ba lesson. Lesson 6 thành ô "Đá cũng tan chảy" và ví dụ |
| 4 *Nóng lên, lạnh đi* | 7 Thermometers and data loggers; 8–10 Melting temperatures (plan, do and review, research) | có | Nhiệt kế đúng một ô Học; bỏ data logger (G2). Thí nghiệm lesson 8–9 thành câu q5, q6 (thí nghiệm công bằng, không đun nóng); lesson 10 thành ô "Mỗi thứ một khác" |
| 5 *Nước bay hơi* | 11 Changing state: liquid to gas; 15–16 Temperature and evaporation (plan, do and review) | có | Gộp lesson 11, 15, 16. Mục tiêu theo lesson 11; thí nghiệm lesson 15–16 thành ví dụ một ô Nhanh hơn và câu q5 (hai đĩa nắng và râm, không đun nóng, DOK 2) |
| 6 *Sương, mây và giọt nước* | 12 Changing state: gas to liquid; 13 Everyday examples of evaporation and condensation | có, không | Gộp lesson 12, 13. Mục tiêu theo lesson 12; ví dụ đời thường lesson 13 (cốc lạnh, gương, hơi thở) chỉ ở ví dụ ô Học, câu q2, q6 |
| 7 *Băng ở hai cực và trên núi cao* | 5 Melting ice caps and glaciers | không | `statutory: false`, không phải `extension`. Đổi góc: tả băng ở đâu, sông băng, tảng băng trôi, băng nổi; quan niệm Oak "chỉ hai cực có băng quanh năm" sửa ở ví dụ ba ô Băng quanh năm. Chỉ một câu cầu nối "băng đang tan nhanh hơn", không nêu nguyên nhân (Quyết định 6): câu chính ô cuối `explore_melting_faster` |
| (không ở #9) | 14 Evaporation and condensation in the water cycle | có | Chuyển sang #10 *Sông, hồ* bài 6 |

Chỗ lệch Oak, tất cả đã có trong lộ trình Duy chốt 20/11 (SK-067 mục A2): gộp mười lăm lesson vào sáu bài; thêm bài 2; dời lesson 5 xuống bài 7, lesson 15–16 lên trước lesson 12; chuyển lesson 14 sang #10; bỏ data logger. Biên tập không đề xuất lệch mới.

Chỗ lệch **nội dung** so với Oak ở bài 1–4 (ghi để người duyệt biết):
- Bài 1: Oak có ý "vài vật rắn đổi hình khi bị ép" (đất sét, bọt biển); bài không dạy, để tránh lẫn với "giữ nguyên hình dạng".
- Bài 3: Oak nêu quan niệm sai "chỉ dưới không độ C mới đông" (sô-cô-la, sáp đông ở nhiệt độ phòng); bài chỉ nói một câu "sáp ong, bơ cũng tan ra rồi đông lại", không dạy nhiệt độ đông của chất khác.
- Bài 4: Oak dạy đọc nhiệt kế, ghi số đo, so nhiệt độ tan của nhiều vật; bài chỉ có hai mốc không độ C và một trăm độ C (Quyết định 4), không đọc số trên nhiệt kế, không bảng số đo.

### Frontmatter và chấm Mức (`syllabus-progression.md` mục 3)

**A2 · B2 · C3 · D2 · E3 = mười hai điểm, Mức 4.** Khớp ước lượng của PM (SK-067 Quyết định 11) và `level: 4` của danh mục; phiên chính không phải đổi `level`.

| Tiêu chí | Điểm | Lý do |
| --- | --- | --- |
| A. Mức trừu tượng | 2 | Tan chảy, đóng băng, bọt khí, nước bay hơi thấy được qua quan sát, thí nghiệm (rubric ghi rõ "tan chảy" ở mức 2). Hơi nước không nhìn thấy được và ngưng tụ (bài 5, 6) kéo lên gần mức 3, nhưng bài dạy bằng dấu hiệu thấy được (vũng nước khô, giọt nước trên cốc lạnh), không bằng mô hình hạt. |
| B. Kiến thức nền | 2 | Bài 5 nối *Đại dương* bài 2, bài 6 nối *Thời tiết và thiên tai* bài 1, bài 3 nối *Bề mặt Trái Đất* bài 4. Mỗi chỗ nối chỉ một câu nhắc lại ở ô Học đầu; bé chưa học chủ đề trước vẫn hiểu (luật "không giả định bé đã học"). Bài 1 phải tự dựng từ đầu (Explorer đã bỏ hai chủ đề vật liệu, SK-057). |
| C. Misconception | 3 | Bay hơi nằm trong danh sách quan niệm sai "cứng đầu" của rubric (nước "biến mất"; hơi nước "nhìn thấy được"). Thêm cát là chất lỏng, chai rỗng không có gì, băng to cần nóng hơn. |
| D. Tải từ vựng EN | 2 | Mỗi bài ba từ `core`, đa số ngắn, dễ đọc (solid, liquid, gas, air, melt, freeze, ice, boil). Vài từ dài hơn (invisible, temperature, thermometer, evaporate, condense) nhưng dễ phát âm, không dồn quá hai từ khó trong một bài. |
| E. Kỹ năng khoa học | 3 | Có thí nghiệm công bằng kiểm soát biến (bài 4 câu q5, q6: chỉ đổi một thứ; bài 5 đĩa nước nắng và râm), dự đoán, xếp thứ tự theo nhiệt độ, dùng bằng chứng (bọt khí thoát ra là không khí đã ở trong vỏ ốc). |

- Sai số: nếu người duyệt tính A3 (hơi nước không nhìn thấy) thì mười ba điểm, vẫn Mức 4. Nếu tính E2 (thí nghiệm chỉ ở hai câu quiz) thì mười một điểm, Mức 3; biên tập giữ E3 vì câu q6 bài 4 bắt bé chỉ ra thí nghiệm đổi hai biến.
- `prerequisites: [thoi-tiet-va-thien-tai, dai-duong]` theo gợi ý SK-067 mục A.

### Kế hoạch bảy bài

Tên EN · VI khớp từng chữ danh mục. Ý chính là ý của SK-067 mục B, được sửa chữ, không đổi ý.

| Bài · file | Tên EN · VI | `stage` | Ý chính (rút gọn) | Key câu q6 · Na | Từ `core` · `extra` | Thẻ thưởng |
| --- | --- | --- | --- | --- | --- | --- |
| 1 · `01-the-ran-long-va-khi.md` | Solids, liquids and gases · Thể rắn, lỏng và khí | `opener` | Vật rắn giữ nguyên hình dạng (đá, gỗ, băng) · chất lỏng chảy được, có hình dạng của vật chứa (nước, mật ong) · chất khí lan ra đầy chỗ trống, không khí là chất khí không nhìn thấy | `pours_so_liquid` · chưa đúng | solid, liquid, gas · shape, pour | `snowflake_card` |
| 2 · `02-khong-khi-o-quanh-ta.md` | Air is all around us · Không khí ở quanh ta | `core` | Không khí không nhìn thấy nhưng ở khắp nơi, là chất khí không nhìn thấy được · thấy dấu vết không khí: bọt khí, gió · không khí chiếm chỗ, chỗ trông rỗng thật ra đầy không khí (SK-152: ý hai, ba đổi chỗ) | `empty_bottle_has_nothing` · **đúng** | air, bubble, invisible · breeze | `air_bubbles_card` |
| 3 · `03-bang-tan-nuoc-dong-bang.md` | Melting and freezing · Băng tan, nước đóng băng | `core` | Băng gặp ấm thì thành nước, ta gọi là sự tan chảy · nước gặp rất lạnh thì đông lại thành băng, ta gọi là sự đóng băng · băng và nước là cùng một thứ, khác dạng (SK-152: ý một, hai tả trước, tên sau) | `ice_is_not_water` · chưa đúng | melt, freeze, ice · icicle, snow | `icicle_card` |
| 4 · `04-nong-len-lanh-di.md` | Heating and cooling water · Nóng lên, lạnh đi: nước đổi dạng khi nào? | `core` | Nước đóng băng, băng tan ở không độ C · nước rất nóng thì sủi bọt mạnh, sôi ở một trăm độ C (SK-152: tả trước, tên sau) · mỗi thứ tan ở một mức nóng riêng: băng dễ tan, đá phải rất nóng | `big_ice_melts_hotter` · chưa đúng | temperature, thermometer, boil · heat (SK-152: bỏ `degree`) | `frozen_waterfall_card` |
| 5 · `05-nuoc-bay-hoi.md` | Water evaporates · Nước bay hơi | `core` | Nước trong vũng bay lên không khí, ta nói nước bay hơi · nắng, hơi ấm, gió làm bay hơi nhanh hơn · nước vẫn còn đó, là chất khí không nhìn thấy được, ta gọi là hơi nước (SK-152: tả trước, tên sau) | `evaporated_water_is_gone` · chưa đúng | evaporate, water vapour, dry · puddle, salt flat | `salt_flat_card` |
| 6 · `06-suong-may-va-giot-nuoc.md` | Dew, clouds and droplets · Sương, mây và giọt nước | `core` | Sáng sớm giọt nước đọng trên lá, mạng nhện, ta gọi là sương · mây và sương mù là giọt nước nhỏ li ti · hơi nước gặp lạnh thành giọt nước, ta nói nước ngưng tụ (SK-152: ý đổi thứ tự, ngưng tụ là ý ba, ô cuối) | `cold_glass_leaks` · **đúng** | condense, dew · fog, cloud (SK-152: bỏ `droplet`, `mist` khỏi chữ bé đọc, K14; `cloud` đã học ở *Thời tiết* bài 1; tên bài vẫn "droplets") | `dewdrops_card` |
| 7 · `07-bang-o-hai-cuc-va-tren-nui-cao.md` | Ice at the poles and on mountains · Băng ở hai cực và trên núi cao | `review` | Ở hai cực và núi cao băng còn quanh năm · lớp băng dày trượt chậm xuống núi, ta gọi là sông băng · những tảng băng lớn nổi trên biển, phần lớn ở dưới nước, ta gọi là tảng băng trôi (SK-152: tả trước, tên sau) | `ice_sinks_in_water` · chưa đúng | glacier, iceberg, float · pole, snow | `iceberg_card` (`rare`) |

- Bài 1 có đề xuất câu "Em nghĩ sao?" (`think_first`, chưa có trong schema; ghi ở Ghi chú cho dev của bài 1): "Is sand a solid or a liquid?" · "Cát là vật rắn hay chất lỏng?". **Bài 7 hỏi lại câu này ở Khởi động** (SK-067 mục B bài 7).
- **SK-152 (content-editor G, 09/12, nháp AI): câu hỏi trục bài 1–4** (`> Câu hỏi trục:` dưới `## Học`, ô cuối không tính "Cùng người lớn" trả lời): bài 1 "Is water a solid, a liquid or a gas?" (ô cuối Ba dạng của nước) · bài 2 "Is anything really empty?" (ô cuối **Chiếm chỗ**, **đổi thứ tự ô**) · bài 3 "Are ice and water the same stuff?" (ô cuối **Cùng là nước**, **đổi thứ tự ô**) · bài 4 "How warm is warm enough to melt something?" (ô cuối Mỗi thứ một khác). Từ `core` mỗi bài không đổi; bỏ khối từ vựng `degree` (bài 4, K14). Bài 5–7: H.
- Bài 4 ý chính ba: ticket gợi ý "sô-cô-la tan trong tay, đá cần rất nóng"; biên tập đổi vế đầu thành "băng dễ tan" để ý chính chỉ có vật tự nhiên (luật chung 3, G1). Sô-cô-la ở ví dụ ô Học và lựa chọn sai câu q3.
- Bài 2 ý chính hai: ticket gợi ý "cái chai rỗng thật ra đầy không khí"; biên tập viết chung "chỗ trông rỗng thật ra đầy không khí" (cái chai là đồ vật, chỉ ở ví dụ ô Học và câu q6; luật chung 3).
- Từ `core` trùng từ `core` Discoverer đã có: `solid`, `liquid` (*Xuống tới lõi Trái Đất*, nghĩa ở lõi Trái Đất), `gas` (*Mặt Trời là ngôi sao*). Giữ vì đây là ba từ trung tâm của chủ đề (ticket gợi ý). Bài 2 chọn `invisible` thay `space` vì `space` là từ `core` của *Trái Đất tự quay* với nghĩa "vũ trụ".

### Luật chung cho cả bảy bài (SK-067 mục B, tóm tắt)

- Quiz sáu câu, DOK một, một, hai, hai, hai, ba; câu 1 DOK 1; ít nhất ba format; đúng một câu có `misconception:` (câu q6, lời Na, `true_false`). `single_choice` ba tới bốn lựa chọn; `order_sequence` ba tới năm thẻ.
- Khởi động hai tới ba câu, không DOK 3, mỗi câu có `recall_from`; **không trỏ bài Explorer** bằng `recall_from.lesson`. Bài 1–4 trỏ toàn bài Discoverer.
- Câu EN tối đa mười từ, kể cả gợi ý, giải thích, lời nhắn, nhãn. Mọi câu đủ `hint`, `explanation_correct`, `explanation_wrong`; mọi lựa chọn sai có `feedback`.
- Ý chính chung ít nhất hai từ EN với câu chính và nhãn của ô Học tương ứng (bảng "Ghép ý chính với ô Học" dưới đây).
- Ví dụ tự nhiên trước, đồ vật sau: ý chính và hình chính là hiện tượng tự nhiên; viên nước đá, cốc nước, cái chai, sô-cô-la chỉ ở ví dụ ô Học hay lựa chọn quiz.
- Số liệu: chữ cho trẻ ưu tiên so sánh; mọi số, mọi khẳng định chưa chắc có dòng `> [CẦN KIỂM]`. Số độ C chỉ "không độ C", "một trăm độ C" (Quyết định 4).
- G5: băng, tuyết, sương, mây, hồ khô, sông băng lấy ví dụ khắp các châu lục; ví dụ Việt Nam đứng cạnh ví dụ nơi khác.

### Tên gọi thống nhất cả chủ đề

Đổi một tên thì đổi đồng bộ cả bảy bài và file này.

| Khái niệm | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| vật rắn · thể rắn | a solid; solid | vật rắn (danh từ); thể rắn (khi nói "nước ở thể rắn") | Từ `core` bài 1. **Một cặp cho cả bảy bài:** vật rắn · chất lỏng · chất khí (nói về một thứ), thể rắn · thể lỏng · thể khí (nói về dạng của nước). Không dùng "chất rắn" |
| chất lỏng · thể lỏng | a liquid; liquid | chất lỏng; thể lỏng | Từ `core` bài 1 |
| chất khí · thể khí | a gas; gas | chất khí; thể khí | Từ `core` bài 1 |
| hình dạng | shape; its own shape | hình dạng; giữ nguyên hình dạng | Từ `extra` bài 1 |
| vật chứa | container | vật chứa | Chỉ ở ý chính hai bài 1 |
| băng · nước đá | ice | **băng** khi nói tự nhiên (băng trên hồ, sông băng, tảng băng); **nước đá** khi nói viên đá tủ lạnh ("viên nước đá") | Không gọi "đá" trơn cho ice (trùng *Đá và đất*). Từ ghép có sẵn "mưa đá" (hail) giữ như *Thời tiết và thiên tai*. "ngăn đông" cho freezer, không "ngăn đá" |
| tảng băng | chunk of ice | tảng băng | Bài 1, 3 |
| tảng băng trôi | iceberg | tảng băng trôi | Từ `core` bài 7 (gợi ý ticket) |
| tan · tan chảy | melt; melting | tan; tan chảy; "sự tan chảy" khi gọi tên | Từ `core` bài 3. **Không** "đường tan", "muối tan", "hoà tan" (Quyết định 7) |
| đóng băng | freeze; freezing; frozen | đóng băng; đông lại thành băng; "sự đóng băng" khi gọi tên | Từ `core` bài 3. Chất khác nước (dung nham, sáp, bơ): "đông cứng lại", "cứng lại" |
| bay hơi | evaporate | bay hơi | Từ `core` bài 5. Gọi tên lần đầu ở bài 5 (Quyết định 8); *Đại dương* bài 2 nói "khô đi" |
| ngưng tụ | condense | ngưng tụ; chữ bé nghe chủ yếu nói "thành giọt nước" | Từ EN `condense` là từ `core` bài 6 (câu Từ mới cần từ core). Chữ VI "ngưng tụ" chỉ ở ý chính một, ô Ngưng tụ, câu q2, q6 bài 6; ticket ghi "từ `extra`" theo nghĩa chữ VI hiếm, không phải `tier` của từ EN |
| làn sương trắng | white mist (hơi thở) | làn sương trắng | Bài 6, làn trắng hơi thở buổi sáng lạnh (như *Hô hấp* bài 1); không "làn hơi", để khỏi lẫn "hơi nước" |
| giọt sương · sương mù | dew · fog | giọt sương; sương mù | Từ `core` `dew`, `extra` `fog` bài 6. Nhóm kệ bài 6 gọi "Giọt sương" để khỏi đứng sát "Sương mù" |
| cánh đồng muối · ruộng muối | salt flat · (salt farm, chỉ ví dụ) | cánh đồng muối (tự nhiên); ruộng muối (người làm) | `extra` `salt flat` bài 5; ruộng muối chỉ một ví dụ ô Học bài 5 (Quyết định 8) |
| sông băng · vùng cực | glacier · pole | sông băng; vùng cực, hai cực | Từ `core` `glacier`, `extra` `pole` bài 7 |
| nổi | float | nổi | Từ `core` bài 7 |
| băng giá | frost (trên núi cao Việt Nam) | băng giá | Bài 3, bài 7 ví dụ Việt Nam; không dạy sương giá (hơi nước thành băng ngay) |
| hơi nước | water vapour | hơi nước; **luôn kèm "không nhìn thấy được" lần đầu xuất hiện mỗi bài** (SK-152 09/12: bài 1 nói "nước trong không khí là chất khí mắt không nhìn thấy được" ở ô Chất khí ví dụ ba rồi **gọi tên** "water vapour" ở ô Ba dạng của nước ví dụ ba, sau lời tả; **bài 2, 3, 4 không nêu** hơi nước, để K14; bài 5 trở đi H quyết) | EN viết "vapour" (chính tả Anh, như "colour", "centre" đang dùng ở `content/`). Không "steam" (Quyết định 5). Làn trắng trên nồi, sương mù, mây là "giọt nước nhỏ", không phải hơi nước |
| làn hơi nóng | hot mist | làn hơi nóng | **Chỉ** ở ô "Cùng người lớn" (câu an toàn của ticket) |
| không khí | air | không khí | Từ `core` bài 2 |
| bọt khí | bubble; air bubble | bọt khí | Từ `core` bài 2 (`extra` ở *Đá nào thấm nước*) |
| không nhìn thấy được | invisible | không nhìn thấy được; "ta không nhìn thấy" | Từ `core` bài 2. Không "vô hình" (từ Hán Việt, khó nghe với trẻ) |
| gió nhẹ | breeze | làn gió nhẹ | Từ `extra` bài 2 |
| nhiệt độ | temperature | nhiệt độ; "mức nóng" (nói chung) | Từ `core` bài 4. Không "điểm nóng chảy", "điểm sôi" (nói "tan ở…", "sôi ở…") |
| nhiệt kế | thermometer | nhiệt kế | Từ `core` bài 4, đúng một ô Học (G2). SK-152: câu chính ô tả "ống có chất lỏng màu đỏ cho biết mọi thứ nóng bao nhiêu", tên gọi ở ví dụ một ("như thước đo nóng lạnh") |
| độ C | degrees Celsius | độ C | Chỉ "không độ C", "một trăm độ C" (Quyết định 4). Không kể chuyện ông Celsius. SK-152: bỏ khối từ vựng `degree` (K14); "degrees Celsius" nói ở ô Nhiệt kế ví dụ ba, ô Không độ C, ô Nước sôi |
| sôi | boil; boiling | sôi; sủi bọt | Từ `core` bài 4. Không câu Khởi động, Quiz nào hỏi về đun nước, nước sôi |
| sức nóng | heat | sức nóng; "rất rất nóng" | Từ `extra` bài 4. Không "năng lượng nhiệt", "nhiệt năng" |
| dung nham · đá nóng chảy | lava; melted rock | dung nham; đá nóng chảy | Như *Bề mặt Trái Đất*. Nhân ngoài Trái Đất: "nhân ngoài" như *Xuống tới lõi Trái Đất* |
| cột băng rủ | icicle | cột băng rủ; cột băng | Từ `extra` bài 3, thẻ bài 3 |
| tuyết | snow | tuyết | Từ `extra` bài 3 |
| người lớn | a grown-up | người lớn | Ô "Cùng người lớn" bài 4: nhãn "With grown-ups" · "Cùng người lớn" như #7, #8 |

- **Đọc bằng máy:** nghe thử VI "không độ C", "một trăm độ C", "nhân ngoài", "sô-cô-la", "An-pơ", "Ca-na-đa", "Bai-can", "băng giá", "cột băng rủ", "bồ công anh", "đông lại thành băng"; EN "Celsius", "thermometer", "temperature", "invisible", "vapour", "icicle".
- Chuỗi VI không chữ số, không ký hiệu, không viết tắt, không dấu "—".

### Ranh giới với các nhóm khác (SK-067 mục C, phần bài 1–4)

| Ý | Đã dạy ở đâu | Bài 1–4 của #9 (biết) | Để chỗ khác |
| --- | --- | --- | --- |
| Vật liệu, xếp nhóm vật liệu | Không có (Explorer đã bỏ hai chủ đề vật liệu, SK-057) | Bài 1 dựng từ đầu: giữ hình, chảy, lan đầy chỗ trống | Tính chất vật liệu, tách chất: Scientist (Oak Y5) |
| Lõi Trái Đất lỏng, rắn | *Xuống tới lõi Trái Đất* | Bài 1 câu w3 ôn (nhân ngoài lỏng) | |
| Không khí, hít thở | *Hô hấp* bài 1, 2; *Thời tiết và thiên tai* bài 1 (gió là không khí chuyển động) | Bài 2: không khí là chất khí, chiếm chỗ, dấu vết; ô đầu nhắc hít thở một câu | Thành phần không khí, ô-xy: #11, Scientist; ô nhiễm không khí: #14 |
| Đất có không khí | *Đá và đất* bài 8 (đất có không khí, nước), bài 10 (đường hầm giun) | Bài 2 ô "Không khí trong đất", câu q5 | |
| Bọt khí từ đá | *Đá và đất* bài 5 (đá thấm nước sủi bọt) | Bài 2 không nhắc lại thí nghiệm đá; chỉ bọt khí tự nhiên | |
| Băng, Bắc Cực, Nam Cực | Explorer #4 bài 1, 2; *Bề mặt Trái Đất* bài 2 | Bài 3 ô đầu nhắc một câu; bài 3: băng là nước đóng băng | Sông băng, tảng băng trôi, băng nổi: bài 7 |
| Mưa đá | *Thời tiết và thiên tai* bài 2 | Bài 3 câu w2 ôn (mưa đá là băng) | |
| Núi lửa, dung nham | *Bề mặt Trái Đất* bài 4; *Đá và đất* bài 4 | Bài 1 câu q5 (dung nham là chất lỏng); bài 3 ô "Đá cũng tan chảy", câu q5; bài 4 ô "Mỗi thứ một khác" | |
| Nhiệt kế | Bài lưu kho `do-thoi-tiet` (#5 cũ) | Bài 4: đúng một ô Học, không đọc số | Đọc số, bảng số đo, data logger: không dạy |
| Mặt Trời là khí nóng | *Mặt Trời là ngôi sao* | Bài 1 ví dụ ô Chất khí; bài 4 câu w2 ôn | |
| Thí nghiệm công bằng | *Nước thấm qua đất nào nhanh hơn* | Bài 4 câu q5, q6 (hai viên băng) | |
| Nước sôi | Không | Bài 4 ý chính hai, ô "Nước sôi" (một trăm độ C) | Vì sao sôi, sôi thấp hơn trên núi: không dạy (chỉ dòng `>`) |
| Bay hơi, ngưng tụ, sương | *Đại dương* bài 2 (cố ý chưa dùng "bay hơi"); *Thời tiết và thiên tai* bài 1 (mây là giọt nước) | Bài 1–4 **không** dạy; hơi nước chỉ được nhắc là chất khí không nhìn thấy (bài 1; SK-152: bài 4 ô Nước sôi không còn nhắc) | Bài 5, 6 |

Ranh giới phần bài 5–7 (từ ghi chú biên tập viên bài 5–7):
- Vòng tuần hoàn nước không có ở #9; bài 6 chỉ một câu "giọt nước trong mây lớn lên thì rơi thành mưa" (nhắc *Thời tiết và thiên tai* bài 1), để #10 bài 6.
- Ruộng muối chỉ là một ví dụ ô Học bài 5, đứng cạnh cánh đồng muối tự nhiên (Quyết định 8); hoà tan không dạy lại.
- Sông bắt nguồn từ băng tan chỉ một câu ở bài 7 (ô Sông băng, ví dụ ba), để #10 bài 1.
- Nguyên nhân băng tan, nước biển dâng: Scientist #9; bài 7 chỉ một câu cầu nối (Quyết định 6). Nổi, chìm không thành bài, chỉ "băng nổi trên nước".

**Chữ cấm trong chữ bé nghe** (EN và VI; không tính dòng `>`, `image.brief`, `note`, mục Ghi chú), SK-067 luật chung 4:
- mức hiểu: "particle", "molecule", "atom", "phân tử", "nguyên tử", "hạt nhỏ chuyển động"; "melting point", "boiling point", "điểm nóng chảy", "điểm sôi"; "energy", "năng lượng nhiệt"; "pressure", "áp suất";
- để #10: "water cycle", "vòng tuần hoàn", "precipitation";
- để Scientist #9, #14: "climate change", "biến đổi khí hậu", "global warming", "nóng lên toàn cầu", "sea level rise", "nước biển dâng", "pollution", "ô nhiễm", "endangered", "nguy cấp" (ngoại lệ duy nhất: một câu cầu nối ở bài 7, Quyết định 6);
- lẫn với tan chảy: "dissolve", "hoà tan", "đường tan", "muối tan";
- "steam" (Quyết định 5);
- đồ nguy hiểm: "dry ice", "đá khô", "liquid nitrogen", "nitơ lỏng";
- dụng cụ, người: "data logger", "máy ghi dữ liệu"; tên người (không kể chuyện ông Celsius);
- pháp lý (SK-058): "map", "bản đồ", "Biển Đông", "Hoàng Sa", "Trường Sa".

### An toàn (SK-067 mục D, G3)

- **Bài 4 (bắt buộc):** ô "Cùng người lớn" (`explore_grown_up`, nhóm cuối của khối `explore`, màu `nau_dat`). Câu chính đúng câu gợi ý của ticket: "Only grown-ups boil water. Hot mist can burn." · "Chỉ người lớn đun nước. Làn hơi nóng làm bỏng." Ba ví dụ: đứng xa nồi, ấm đang nóng; không chạm làn hơi nóng; cần nước nóng thì nhờ người lớn.
- Bài 1–3 không có ô an toàn (không có ví dụ nồi nước nóng, bếp, lửa). Bài 3 ví dụ "sáp ong" thay "sáp nến" để khỏi gợi ngọn lửa.
- **Bài 5, 6 cố ý không có ô "Cùng người lớn"** (mục D chỉ đòi ô này khi bài có ví dụ nồi nước nóng): bài 5 không nhắc nước sôi; bài 6 lấy làn trắng của hơi thở buổi sáng lạnh (tự nhiên, nối *Hô hấp* bài 1), không lấy nồi nước nóng. Bài 7 cũng không có ô an toàn.
- Không câu Khởi động, Quiz nào hỏi về an toàn, đun nước, bếp, lửa. Thí nghiệm trong quiz bài 1–4 chỉ dùng nắng, bóng râm, nước mưa, nước triều (bài 4 câu q5, q6: hai viên băng ở chỗ nắng và chỗ râm).
- Hình ô "Cùng người lớn": giấy cắt style E, người lớn đứng bếp, bạn nhỏ đứng xa ở cửa bếp, cả hai vẽ từ phía sau; không vẽ trẻ cầm nồi, ấm.

### Quy ước hình (SK-067 mục E)

1. **Ảnh thật trước.** Giấy phép CC0, PD, PDM, CC BY có ghi công; loại BY-SA, NC, ND, ảnh AI tạo sinh, Pinterest, rawpixel. Mở trang gốc từng ảnh. NOAA, USGS, NASA, NPS, U.S. Fish and Wildlife Service: đọc dòng credit, loại ảnh credit người hay tổ chức ngoài cơ quan trừ khi trang ghi PD hay CC BY.
2. **Hình vẽ mới là giấy cắt style E** (lớp giấy chồng, không nét viền, không gradient, màu từ design tokens, bóng giấy nướng sẵn). Brief mở đầu `[hình vẽ]`, ghi "giấy cắt style E (SK-067)". **Không mũi tên, không chữ, không số.** Đổi dạng thể hiện bằng chuỗi khung cùng cảnh. Hơi nước không nhìn thấy: không vẽ làn khói cho "hơi nước". Không mô hình hạt.
3. **Một câu, một kệ: một kiểu hình.** Đáp án đúng không là hình vẽ duy nhất giữa ảnh chụp, và ngược lại. Ở bài 1–4: câu w3 bài 1 (bốn sơ đồ lõi Trái Đất của *Xuống tới lõi*), câu q4 bài 2, câu q4 bài 3, câu q4 và q6 bài 4 là giấy cắt; mọi câu, mọi kệ khác toàn ảnh chụp. **Không dùng lại hình vẽ nét cũ** (hình vẽ gần thực tế của #1–#6, ví dụ `tray_puddle`, `tray_shadow`, `tray_wet_leaf`, `tray_bending` của *Nắng, mưa, gió, mây*, `tray_sand` của *Đất gồm những gì*) trong các câu, các kệ toàn ảnh chụp.
4. **Không dùng:** thang nhiệt độ có số, nhiệt kế có vạch hay số, màn hình số, đồng hồ đo, biểu đồ có trục số; ấm, nồi, tủ lạnh có nhãn hiệu; bếp lửa cạnh trẻ; trẻ cầm nồi, ấm, đá khô; ly nước có ga, chai có nhãn; gấu Bắc Cực gầy trên mảnh băng vụn; ảnh "băng tan vì khí hậu"; người leo băng, trượt tuyết làm chủ thể; bản đồ, quả địa cầu, ảnh vệ tinh thấy vùng Đông Nam Á; hình có chữ, số, nhãn, logo, watermark.
5. **Khung ảnh và luật ảnh:** tám luật "Khung ảnh, ghép ý chính, nguồn ảnh" của `content/TEMPLATE.md` (luật 6–8 thêm ở SK-067 mục G): ảnh nguồn và ảnh sau cắt cạnh dài từ sáu trăm điểm ảnh; một ảnh dùng tối đa ba chỗ trong một bài; một ảnh không vừa là lựa chọn câu này vừa là thẻ câu khác; hai đáp án đúng không trông giống nhau; cặp ảnh so sánh cùng cảnh, cùng mùa, cùng ánh sáng, không có thì chuỗi khung giấy cắt.

**Danh sách hình giấy cắt** (designer ghi lại ở "Ghi chú designer" của ticket; dòng bài 5–7 lấy từ ghi chú của biên tập viên bài 5–7):

| Bài | Key | Nội dung | Dùng lại ở |
| --- | --- | --- | --- |
| 2 | `explore_space` | Khung dọc khoảng 0,85:1, hai khung trên dưới cùng một bờ cát: trên, vỏ ốc rỗng nằm trên cát ướt, miệng vỏ hướng lên; dưới, nước triều phủ kín vỏ, chuỗi bọt khí tròn nổi lên từ miệng vỏ tới mặt nước. Không tay người, không con vật trong vỏ | Bộ mảnh cho bốn hình câu q4 |
| 2 | `q4` | Hình câu hỏi câu q4 (4:3): bờ cát ướt nhìn ngang, sóng nhỏ đang tới, chưa thấy vỏ ốc | — |
| 2 | `q4_dry`, `q4_bubbles`, `q4_full` | Ba thẻ dọc khoảng 0,72:1, cắt riêng (không `same_as`): vỏ ốc trên cát khô; vỏ ốc dưới nước nông, chuỗi bọt khí thoát ra; vỏ ốc nằm yên dưới nước, không còn bọt | — |
| 2 | `air_bubbles_card` | Thêm 24/11 (designer vòng 2, không có ảnh chụp đạt): thẻ vuông, chùm bọt khí tròn nhỏ ở đáy, to dần khi nổi lên trong nước gỉ đồng trong, vệt nắng mờ từ trên | — |
| 3 | `q4` | Hình câu hỏi câu q4 (4:3): tảng đá phẳng nâu xám dưới nắng, Mặt Trời giấy vàng hoe ở góc, trên đá chưa có gì | — |
| 3 | `q4_block`, `q4_smaller`, `q4_puddle` | Ba thẻ dọc khoảng 0,72:1, cùng tảng đá, cùng nắng (ticket: chuỗi khung viên băng tan): tảng băng vuông vức cạnh sắc; băng nhỏ lại, cạnh tròn, vũng nước nhỏ quanh chân; chỉ còn vũng nước loang | — |
| 4 | `explore_thermometer` | **Mẫu thứ nhất**, designer đã dựng `content/images/own/nuoc-doi-dang/mau.nhiet-ke.jpg` (chờ phiên chính duyệt). Khổ 1024 vuông, hai khung đứng cạnh nhau, cùng cảnh hai mùa (đồi, hồ, cây thông, hòn đá, nhiệt kế giấy cắm giữa): trái mùa đông, hồ đóng băng, khối băng cạnh nhiệt kế, cột đỏ thấp; phải mùa hè, hồ nước, Mặt Trời giấy, cột đỏ cao. Không vạch chia, không số. Bản 4:3 `mau.nhiet-ke-43.jpg` cho thẻ từ | Hình câu q4, từ `thermometer` |
| 4 | `explore_grown_up` | Ô "Cùng người lớn": góc bếp, người lớn (áo gỉ đồng) đứng trước bếp có ấm nước, bạn nhỏ (áo đỏ son) đứng xa ở cửa bếp, cả hai vẽ từ phía sau; không lửa to, không làn hơi dày, không nhãn hiệu | — |
| 4 | `explore_boil` | Thêm 24/11 (phiên chính): nồi thuỷ tinh trên mặt bếp trơn, không thấy lửa; bọt to trồi từ đáy, mặt nước gồ lên, làn trắng mỏng phía trên (giọt nước nhỏ); không thang số | Từ `boil` |
| 4 | `q4_icy`, `q4_sunny`, `q4_lava` | Ba thẻ dọc khoảng 0,72:1, cùng bộ mảnh với `explore_thermometer`, không nhiệt kế: hồ đóng băng dưới đồi tuyết; cánh đồng cỏ xanh dưới Mặt Trời giấy; dòng dung nham giấy đỏ son, cam chảy xuống sườn núi lửa nâu sẫm (không lửa, khói dày) | — |
| 4 | `q6` | Hình câu hỏi câu q6 (4:3, chia đôi trái phải): trái, viên băng nhỏ trên tảng đá dưới Mặt Trời giấy; phải, khối băng to trên tảng đá trong bóng râm một cái cây | — |
| 5 | `q4` | Hình câu hỏi q4, khung 4:3: dãy đồi khô nâu đất dưới Mặt Trời tròn vàng hoe, chân đồi đất phẳng màu cát, không hồ, không muối | — |
| 5 | `q4_lake`, `q4_shrink`, `q4_salt` | Ba thẻ dọc khoảng 0,72:1, cùng dãy đồi và Mặt Trời làm mốc: hồ nước mặn đầy (gỉ đồng); hồ co lại một nửa, vành muối trắng; mặt muối trắng phẳng có đường nứt nhạt. Vẽ vì không có loạt ảnh thật cùng một hồ (luật ảnh 8) | — |
| 5 | `q5` | Hình câu hỏi q5, khung 4:3: sân đất nửa nắng, nửa bóng râm của một cái cây; không đĩa, không người | — |
| 5 | `q5_same`, `q5_sizes`, `q5_amounts` | Ba lựa chọn 5:2, cùng nét, cùng nền kem: hai đĩa nông giống nhau, nước bằng nhau; một đĩa rộng và một cốc sâu; hai đĩa giống nhau, một đầy một vơi. Không vạch đo | — |
| 6 | `q4` | Hình câu hỏi q4, khung 4:3: mạng nhện giữa hai cành, không giọt, không Mặt Trời | — |
| 6 | `q4_dawn`, `q4_morning`, `q4_noon` | Ba thẻ dọc khoảng 0,72:1, cùng mạng nhện, cùng hai cành: đầy giọt sương, Mặt Trời vừa nhô, trời hồng nhạt; vài giọt, Mặt Trời giữa khung, trời vàng nhạt; khô, Mặt Trời cao, trời xanh sáng. Không vẽ làn trắng bốc lên (Quyết định 5) | — |
| 7 | `explore_iceberg` | **Mẫu thứ hai**, designer đã dựng `content/images/own/nuoc-doi-dang/mau.tang-bang-troi.jpg` (đổi tên thành `bang-o-hai-cuc-va-tren-nui-cao.explore_iceberg.jpg` khi duyệt): 1024 vuông, chủ thể trong khung dọc 0,8 tới 0,89, tảng băng trôi cắt ngang mặt nước; phần nổi nhỏ (trắng, đỉnh nhọn), phần chìm to hơn nhiều (xanh băng nhạt); nước gỉ đồng tới chàm sẫm; không thuyền, con vật | Bài 7 hình câu q5 |
| 7 | `q4` | Hình câu hỏi q4, khung 4:3: vịnh biển lạnh dưới dãy núi xám xanh, chưa có tuyết, băng | — |
| 7 | `q4_snow`, `q4_glacier`, `q4_iceberg` | Ba thẻ dọc khoảng 0,72:1, cùng vịnh, cùng dãy núi: đỉnh núi tuyết dày, tuyết rơi; dòng băng lấp thung lũng xuống tới mép biển; tảng băng trôi nổi trên biển chàm | — |

- Câu q4, q5 bài 5, câu q4 bài 6, câu q4 bài 7 toàn giấy cắt (một câu một kiểu hình); câu q5 bài 7 (SK-169: nay `single_choice`) có hình câu hỏi giấy cắt và ba lựa chọn ảnh chụp mới `q5_shrink`, `q5_same`, `q5_steam` (vòng 2, thay `q5_rock`); mọi câu, mọi kệ khác của bài 5–7 toàn ảnh chụp.

- File giấy cắt: `content/images/own/nuoc-doi-dang/<slug bài>.<khoá hình>.jpg`; script `design/illustrations/nuoc-doi-dang/` (bộ mảnh dùng lại `design/illustrations/dai-duong/`, `design/illustrations/he-mat-troi/`).
- Bài 1 không có hình vẽ mới (câu w3 dùng lại bốn hình giấy cắt của *Xuống tới lõi Trái Đất*).

### Hình dùng chung (gốc ở bài 1–4, để bài 5–7 dùng lại)

| Key gốc · bài | Nội dung | `alt.en` · `alt.vi` |
| --- | --- | --- |
| `explore_around` · bài 1 | Suối trên núi giữa tảng đá lớn, trời xanh | Big rocks by a mountain stream · Những tảng đá lớn bên dòng suối trên núi |
| `explore_solid` · bài 1 | Đá cuội nhẵn đủ cỡ trên bờ suối | Smooth pebbles of many sizes · Những hòn cuội nhẵn đủ cỡ |
| `explore_gas` · bài 1 | Bọt khí nổi lên trong nước trong | Bubbles rising through clear water · Bọt khí nổi lên trong làn nước trong |
| `explore_three` · bài 1 | Mảng băng trôi trên nước hồ đầu xuân | Ice floating on a cold lake · Băng nổi trên mặt hồ lạnh |
| `tray_sand` · bài 1 | Cát khô chảy xuống sườn đồi cát (ảnh chụp; khác hình vẽ `tray_sand` của *Đất gồm những gì*) | Dry sand trickling down a dune · Cát khô chảy xuống sườn đồi cát |
| `tray_honey` · bài 1 | Mật ong chảy từ que xuống lọ trơn | Golden honey dripping into a jar · Mật ong vàng óng chảy xuống lọ |
| `q3_ice` · bài 1 | Tảng băng trên bãi cát đen | A chunk of ice on a black beach · Tảng băng nằm trên bãi cát đen |
| `q3_waterfall` · bài 1 | Thác nước đổ xuống vách đá | A waterfall pouring over a cliff · Thác nước đổ xuống vách đá |
| `explore_sky` · bài 2 | Trời xanh trong trên cánh đồng cỏ phẳng | A clear sky over a flat, grassy field · Bầu trời trong trên cánh đồng cỏ phẳng |
| `explore_signs` · bài 2 | Suối chảy xiết sủi bọt trắng | White, bubbly water rushing over rocks · Nước suối sủi bọt trắng chảy qua đá |
| `q1_water` · bài 2 (trước SK-117 lô 2 khoá `tray_still_lake`) | Mặt hồ phẳng lặng như gương | A still lake like a mirror · Mặt hồ phẳng lặng như gương |
| `q3_kite`, `q3_seeds` · bài 2 (trước SK-117 lô 2 khoá `tray_kite`, `tray_seeds`) | Chuỗi diều trên trời nhiều mây; hạt bồ công anh sắp bay | xem bài 2 |
| `tray_peak_cloud` · bài 7 (trước SK-117 lô 2 ở kệ bài 6) | Mây quấn đỉnh núi đá Ergaki | White clouds wrapping a rocky mountain top · Mây trắng quấn quanh đỉnh núi đá |
| `q6` · bài 2 (hình câu q6) | Chai thuỷ tinh rỗng, không nhãn | An empty glass bottle · Cái chai thuỷ tinh rỗng |
| `explore_melt` · bài 3 | Tuyết tan thành suối đầu xuân | Melting snow running into a stream · Tuyết tan chảy thành dòng suối nhỏ |
| `explore_freeze` · bài 3 | Hồ đóng băng giữa mùa đông | A frozen lake in winter · Mặt hồ đóng băng giữa mùa đông |
| `tray_drip` · bài 3 | Cận cảnh đầu cột băng có giọt nước | An icicle with a drop of water · Cột băng có một giọt nước ở đầu |
| `tray_frozen_puddle` · bài 3 | Vũng nước đóng băng có hoa văn | A frozen puddle with icy patterns · Vũng nước đóng băng có hoa văn |
| `explore_poles` · bài 3 | Ba chú chim cánh cụt Adélie trên băng biển (`Three Adélie penguins.jpg`, designer vòng 2; bài 7 từ `pole` cùng ảnh, trước SK-117 lô 2 là món kệ `tray_penguins`) | Three penguins standing on snowy sea ice · Ba chú chim cánh cụt đứng trên băng biển phủ tuyết |
| `q3_snow` · bài 3 | Tuyết trên cành thông | Snow on green pine branches · Tuyết phủ trên cành thông xanh |
| `explore_zero` · bài 4 | Lớp băng mỏng ở mép nước lạnh | Thin ice at the edge of cold water · Lớp băng mỏng ở mép nước lạnh |
| `explore_boil` · bài 4 | Giấy cắt nồi nước sôi, bọt to (phiên chính 24/11) | Water boiling hard with big bubbles · Nước sôi sùng sục, bọt to |
| `tray_hot_spring` · bài 4 | Suối nước nóng Yellowstone đang sôi (ảnh chụp, phạm vi công cộng) | A hot spring bubbling hard · Suối nước nóng sủi bọt sùng sục |

### Ghép ý chính với ô Học (`KeyPointPictures.match`)

Đã tính tay theo bốn bước của `apps/ios/Packages/SKKit/Sources/LessonPlayer/LessonRecap.swift` (chữ thường; bỏ từ hai chữ cái trở xuống và từ dừng; cắt đuôi `ies`/`es`/`s`/`ed`/`ing`; cắt `e` cuối khi còn hơn ba chữ). Điểm tính trên nhãn cộng câu chính của ô. Cột "own" là điểm của ý chính với ô đứng cùng thứ tự (ô thứ i), ô của ý phải hơn điểm này.

| Bài | Ý 1 → ô (điểm; own) | Ý 2 → ô (điểm; own) | Ý 3 → ô (điểm; own) | Ô không ghép |
| --- | --- | --- | --- | --- |
| 1 | Solids (solid, keep, own, shap = 4; own 1: rock với ô All around us) | Liquids (liquid, flow, tak, shap, container = 5; own 1: shap) | Gases (gas, spread, fill, any, spac = 5; own 0) | All around us, Water's three forms |
| 2 (SK-152: ô đổi thứ tự, ý hai ↔ ba đổi chỗ; ghép [2,3,5]) | Air is a gas (air, gas, cannot, see, everywher = 5; own 1: air với ô Breathing) | Signs of air (see, sign, air, bubbl, wind = 5; own 2: see, air với ô Air is a gas) | Takes up space (air, tak, spac, thing, look, empty, full = 7; own 1: air với ô Signs of air) | Breathing, Air in soil |
| 3 (SK-152: ô đổi thứ tự, ghép [2,3,5]) | Melting (melt, ice, warm, turn, water = 5; own 1: ice với ô Icy poles) | Freezing (freez, very, cold, water, turn, ice = 6; own 3: water, turn, ice với ô Melting) | Same water (same, water, ice, stuff, different, form = 6; own 2: ice, water với ô Freezing) | Icy poles, Rock melts too |
| 4 (SK-152: ghép [3,4,5] giữ) | Zero degrees (water, freez, ice, melt, zero, degre, celsiu = 7; own 4 với ô Melt and freeze) | Boiling (very, hot, water, bubbl, hard, boil = 6; own 1: hot với ô Thermometer) | Not all the same (different, thing, melt, temperatur = 4; own 2: ice, melt với ô Zero degrees) | Melt and freeze, Thermometer, With grown-ups |
| 5 (SK-152: ô Muối còn lại · Bay hơi · Nhanh hơn · Cánh đồng muối · Vẫn còn đó; ghép [2,3,5]) | Evaporating (puddl, water, air, say, evaporat = 5; own 1: water với ô Salt left behind) | Faster (faster, sun, warmth, wind, mak, water, evaporat = 7; own 2: water, evaporat với ô Evaporating) | Still there (still, gas, cannot, see, call, water, vapour = 7; own 1: water với ô Faster) | Salt left behind, Salt flats |
| 6 (SK-152: ô Bay vào không khí · Sương · Mây và sương mù · Ngưng tụ; ý đổi thứ tự; ghép [2,3,4]) | Dew (early, morning, drop, form, leav, web, call, dew = 8; own 0 với ô Into the air) | Clouds and fog (cloud, fog, mad, tiny, drop, water = 6; own 1: drop với ô Dew) | Condensing (water, vapour, meet, something, cold, turn, drop, say, condens = 9; own 2: water, drop với ô Clouds and fog) | Into the air |
| 7 (SK-152: ô Nước đóng băng · Băng quanh năm · Sông băng · Tan nhanh hơn · Tảng băng trôi; ghép [2,3,5]) | Ice all year (ice, year, pol, high, mountain, stay = 6; own 1: ice với ô Frozen water) | Glaciers (glacier, thick, ice, slid, slowly, mountain, call = 7, tám nếu `down` đếm; own 2: ice, mountain với ô Ice all year) | Icebergs (big, piec, ice, float, most, underwater, call, iceberg = 8; own 2 hay thấp hơn: ice, call với ô Glaciers) | Frozen water, Melting faster |

- Bài 5–7: mỗi ý chính trùng nguyên câu chính ô của nó. Dòng gần "yếu" nhất (SK-152): bài 5 ý 1 (năm điểm; ô khác nhiều nhất hai điểm); bài 6 ý 3 chung hai từ với ô Into the air (water, vapour), ô Condensing chín điểm; bài 7 ý 3 chung hai từ với ô Glaciers (ice, call). Ô đúng của mỗi ý năm điểm trở lên. Máy (`--key-points`, pha A) xác nhận 05 [2,3,5] gap 4, 5, 6; 06 [2,3,4] gap 7, 4, 7; 07 [2,3,5] gap 4, 6, 5. Tester vòng 1 (`kp.py`, bản chép `KeyPointPictures.match`) xác nhận 21/21 ý chính ghép đúng ô.
- Bài 1: "water", "liquid", "solid", "gas" có ở ô Water's three forms, nên ý hai chung hai từ với ô đó; ô Liquids năm điểm, xếp trước.
- Bài 2: "air" có ở mọi ô; mỗi ý chính được viết để chung ít nhất bốn từ với ô của nó. Ô Air in soil chung hai từ với ý ba (air, full); ô Takes up space bảy điểm. SK-152: câu chính ô Air is a gas nay "We cannot see air, but it is everywhere." (ý một ghép ô này năm điểm, hơn ô Signs of air hai điểm); ý hai, ba đổi chỗ để ô cuối Takes up space trả lời câu hỏi trục.
- Bài 3: dòng gần "yếu" nhất là ý một, hai: hai ô cùng câu mẫu "When … gets …, it turns into …"; ý một ghép ô Melting năm điểm (melt, ice, warm, turn, water) so với ba điểm ở ô Freezing, ý hai ghép ô Freezing sáu điểm so với ba điểm ở ô Melting. SK-152: câu chính nay "turns into" (không "melts", "freezes"), tên "melting", "freezing" ở nhãn ô và ý chính; ô Same water là ô cuối.
- Bài 4: dòng gần "yếu" nhất là ý một (ô Melt and freeze bốn điểm vì nhắc lại bài 3); ô Zero degrees trùng nguyên câu ý một nên bảy điểm. SK-152: ý hai ghép ô Boiling sáu điểm (very, hot, water, bubbl, hard, boil); ô With grown-ups chung ba từ với ý hai (boil, water, hot), thấp hơn ô Boiling. Ý ba giữ chữ.
- **SK-152 → ios-dev:** bảng ghép của `QuizWaveOneTests.swift` ~723–729: bài 02 `[2, 3, 4]` → `[2, 3, 5]`; bài 03 `[2, 3, 4]` → `[2, 3, 5]`; bài 01, 04 giữ (đếm tay, chờ `validate --key-points`).

### Khởi động (giãn cách)

Mốc theo `rules.json` (`discoverer.warmup`): "hôm trước" là bài liền trước; "khoảng một tuần" là năm tới mười bài trước; "rất xa" là hai mươi mốt tới bốn mươi lăm bài trước. Discoverer #1 tới #8 có năm mươi ba bài đang chơi (5, 5, 4, 4, 5, 14, 8, 8), nên bài 1 của chủ đề này là bài thứ năm mươi tư. Vị trí hay dùng: *Hô hấp* bài 1 thứ 11, bài 2 thứ 12; *Nắng, mưa, gió, mây* thứ 19; *Giông, sấm và sét* thứ 20; *Đá và đất* bài 4 thứ 27, bài 14 thứ 37; *Mặt Trời là ngôi sao* thứ 40; *Sao chổi* thứ 44; *Đại dương* bài 1 tới 8 thứ 46 tới 53.

| Bài | w1 | w2 | w3 |
| --- | --- | --- | --- |
| 1 | `he-mat-troi/sao-choi-thien-thach-va-sao-bang` (mười bài, khoảng một tuần), SC "What is a comet made of?" · băng lẫn bụi ✓; khí nóng; nước lỏng (SK-169) | `thoi-tiet-va-thien-tai/nang-mua-gio-may` (ba mươi lăm bài, rất xa), TF "Clouds are made of smoke." · Sai | `da-va-dat/xuong-toi-loi-trai-dat` (mười bảy bài), TF "Earth's outer core is solid rock." · Sai |
| 2 | bài 1 (hôm trước), TF "A gas keeps its own shape, like a rock." · Sai | `dai-duong/song-va-thuy-trieu` (bảy bài, khoảng một tuần), TF "Wind blowing over the sea makes waves." · Đúng | `ho-hap/vi-sao-ta-phai-tho` (bốn mươi bốn bài, rất xa), SC "Which one breathes air?" · chim sẻ ✓; quả bóng bay; vỏ ốc rỗng |
| 3 | bài 2 (hôm trước), FBB "A bottle that looks empty is full of {1}." · air ✓; water; sand | `thoi-tiet-va-thien-tai/giong-sam-va-set` (ba mươi sáu bài, rất xa), TF "Hail is ice that falls from storm clouds." · Đúng | bài 1 (hai bài), SC "Which one is a solid?" · tảng băng ✓; mật ong; bọt khí |
| 4 | bài 3 (hôm trước), TF "Ice and water are the same stuff in two forms." · Đúng | `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat` (mười bảy bài), TF "The Sun is a huge ball of burning rock." · Sai | `thoi-tiet-va-thien-tai/nang-mua-gio-may` (ba mươi tám bài, rất xa), SC "What warms the ground and air on sunny days?" · Mặt Trời ✓; Mặt Trăng; đám mây (SK-169) |
| 5 | bài 4 (hôm trước), TF "Ice melts and water freezes at zero degrees Celsius." · Đúng | `dai-duong/bo-bien-va-vung-trieu` (sáu bài, khoảng một tuần), TF "At low tide, the sun dries the rocks." · Đúng | `thoi-tiet-va-thien-tai/lu-lut-va-han-han` (ba mươi sáu bài, rất xa), SC "What happens to ponds in a long drought?" · nước cạn dần ✓; vẫn đầy nước; nước tràn ra đất (SK-169) |
| 6 | bài 5 (hôm trước), TF "When ponds dry up, their water is gone forever." · Sai | bài 1 (năm bài, khoảng một tuần), SC "Which one is like water vapour?" · bọt khí ✓; nước suối; hòn cuội (SK-169) | `thoi-tiet-va-thien-tai/nang-mua-gio-may` (bốn mươi bài, rất xa), TF "Clouds are made of tiny drops of water." · Đúng |
| 7 | bài 6 (hôm trước), SC "Where do the drops of dew come from?" · không khí xung quanh ✓; bên trong chiếc lá; đất bên dưới (SK-169) | bài 1 (sáu bài, khoảng một tuần), TF "Sand pours, but each grain of sand is solid." · Đúng (hỏi lại câu "Em nghĩ sao?") | bài 3 (bốn bài), TF "Ice and water are two different things." · Sai |

- Bài 5, 6, 7 là bài thứ năm mươi tám, năm mươi chín, sáu mươi của Discoverer. Bài 5, 6 mỗi bài đủ ba mốc; bài 7 (bài ôn) chỉ ôn trong chủ đề và hỏi lại câu "Em nghĩ sao?" của bài 1, như *Đại dương* bài 8. *Đại dương* bài 2 cách bài 5 mười một bài (ngoài mốc khoảng một tuần), nên ý đó ở ô Học đầu bài 5, không làm câu Khởi động.
- Bài 1 w1 cách mười bài: đúng mép trên của mốc "khoảng một tuần" (năm tới mười bài).
- Bài 1 tới 4 đã đủ ba mốc cho cả chủ đề: "hôm trước" (bài 2, 3, 4), "khoảng một tuần" (bài 1 w1, bài 2 w2), "rất xa" (bài 1 w2, bài 2 w3, bài 3 w2, bài 4 w3).
- Bài 1 không có câu "hôm trước": bài liền trước là *Sinh vật phù du* (#8 bài 8), không nối được với ba thể.
- Mọi câu trỏ bài Discoverer (`recall_from.kind: lesson`), không câu nào trỏ Explorer hay dùng `prior_knowledge`.
- Bài được ôn dạy đúng ý câu ôn: *Sao chổi* ô `explore_comet` (đúng nguyên câu); *Nắng, mưa, gió, mây* ô `explore_cloudy` (đúng nguyên câu), ô `explore_sunny`; *Xuống tới lõi* ô `explore_outer`; *Sóng và thuỷ triều* ý chính một; *Vì sao ta phải thở* kệ Chơi (nhóm "Không biết thở" có bóng bay); *Giông, sấm và sét* ô `explore_ice`, từ `hail`; *Mặt Trời là ngôi sao* ô `explore_star`; bài 1, 2, 3 của chủ đề này.
- Bài 7 phải hỏi lại câu "Em nghĩ sao?" của bài 1 ("Is sand a solid or a liquid?") ở Khởi động (SK-067 mục B bài 7).

### Đáp án Đúng/Sai

| Bài | Câu `true_false` | Đáp án |
| --- | --- | --- |
| 1 | w2 "Clouds are made of smoke." | Sai |
| 1 | w3 "Earth's outer core is solid rock." | Sai |
| 1 | q4 "Rain fills a hole in a rock. The water takes the hole's shape." | Đúng |
| 1 | q5 "Red-hot lava flows down a volcano. Lava is a liquid." | Đúng |
| 1 | q6 `pours_so_liquid` "Sand pours, just like water. So sand is a liquid." | Sai |
| 2 | w1 "A gas keeps its own shape, like a rock." | Sai |
| 2 | w2 "Wind blowing over the sea makes waves." | Đúng |
| 2 | q5 "Pour water on dry soil. Bubbles come up from it." | Đúng |
| 2 | q6 `empty_bottle_has_nothing` "The bottle looks empty. But it is full of air." | **Đúng** |
| 3 | w2 "Hail is ice that falls from storm clouds." | Đúng |
| 3 | q6 `ice_is_not_water` "Ice is hard, and water flows. So ice is not water." | Sai |
| 4 | w1 "Ice and water are the same stuff in two forms." | Đúng |
| 4 | w2 "The Sun is a huge ball of burning rock." | Sai |
| 4 | q5 "Mai tests ice in sun and shade. Both cubes must be the same size." | Đúng |
| 4 | q6 `big_ice_melts_hotter` "The small ice in the sun melted first. So big ice needs a hotter place to melt." | Sai |
| 5 | w1 "Ice melts and water freezes at zero degrees Celsius." | Đúng |
| 5 | w2 "At low tide, the sun dries the rocks." | Đúng |
| 5 | q1 "We can see water vapour in the air." (SK-152: bỏ "like a white cloud") | Sai |
| 5 | q6 `evaporated_water_is_gone` "I cannot see the water. So it is gone forever." | Sai |
| 6 | w1 "When ponds dry up, their water is gone forever." | Sai |
| 6 | w3 "Clouds are made of tiny drops of water." | Đúng |
| 6 | q5 "Fog and clouds are made of the same thing." | Đúng |
| 6 | q6 `cold_glass_leaks` "These drops came from the air, not through the glass." | **Đúng** |
| 7 | w2 "Sand pours, but each grain of sand is solid." | Đúng |
| 7 | w3 "Ice and water are two different things." | Sai |
| 7 | q6 `ice_sinks_in_water` "Ice is a solid. So it must sink in water." | Sai |

- SK-169 (12/12): bảy câu `true_false` đổi sang `single_choice` (bài 1 w1, bài 3 q5, bài 4 w3, bài 5 w3, bài 6 w2, bài 7 w1 và q5), nên bị bỏ khỏi bảng. Bài 1 tới 4: mười lăm câu, tám Đúng, bảy Sai. Bài 5 tới 7: mười một câu, sáu Đúng, năm Sai. Cả chủ đề: hai mươi sáu câu, mười bốn Đúng, mười hai Sai (đếm tay, chờ `mc.py`). Trước SK-169 (tester vòng 1 `mc.py`): ba mươi ba câu, mười bảy Đúng, mười sáu Sai. Mọi câu đáp án Sai có `explanation_correct` đứng một mình được (thẻ "Ý sai → Ý đúng", SK-047).

### `multi_choice`: số đáp án đúng (SK-047, `multi_choice_correct_spread`)

| Bài | Câu | Số đáp án đúng |
| --- | --- | --- |
| 1 | q3 "Which ones are solids?" | ba |
| 2 | q3 "Which ones are pushed by moving air?" | hai |
| 3 | q3 "Which ones are frozen water?" | hai |
| 4 | q3 "Which ones need huge heat to melt?" | một |
| 5 | q3 "Which ones show water evaporating?" (SK-152: ao nước vào mùa nóng, cánh đồng muối, đá ướt ven biển; sai: mưa, thác nước) | ba |
| 6 | q3 "Which ones are tiny water drops floating in air?" (mây, hơi thở trắng; sai: tuyết, dòng sông) | hai |
| 7 | q3 "Which ones are solids?" (tảng băng trôi; sai: nước biển, sương mù, mưa) | một |

- Số lấy từ gói thật (tester vòng 1 `mc.py`): bảy câu, không câu `multi_choice` nào ở Khởi động. Một đáp án hai câu (bài 4, 7), hai đáp án ba câu (bài 2, 3, 6), ba đáp án hai câu (bài 1, 5); máy cho tối đa ba câu cùng số đáp án. Đạt.

### Thẻ thưởng (bộ mới `set: water_states`)

Key `water_states`, tên "Water and ice cards" · "Thẻ nước và băng" (SK-067 Quyết định 9). ios-dev thêm khoá `collectible.set.water_states`.

| Bài | Key · tên EN · VI | `rarity` | `tag` EN · VI | Em có biết? (`fact`) EN · VI | Hình |
| --- | --- | --- | --- | --- | --- |
| 1 | `snowflake_card` Snowflake · Bông tuyết | common | Tiny ice crystal · Tinh thể băng tí hon | Most snowflakes have six arms or six sides. · Phần lớn bông tuyết có sáu nhánh hoặc sáu cạnh. | ảnh mới, bông tuyết thật chụp phóng to |
| 2 | `air_bubbles_card` Air bubbles · Bọt khí | common | Air under water · Không khí dưới nước | A water spider lives under water in an air bubble. · Có loài nhện nước sống dưới nước, trong một bọt khí. | hình giấy cắt bọt khí tròn nổi lên trong nước (designer vòng 2, 24/11; không có ảnh chụp đạt) |
| 3 | `icicle_card` Icicles · Cột băng rủ | common | Frozen drips · Giọt nước đóng băng | Icicles grow as dripping water freezes, layer by layer. · Cột băng dài ra khi nước nhỏ giọt đóng băng, từng lớp một. | ảnh mới, cột băng rủ từ mỏm đá (khác `tray_drip`) |
| 4 | `frozen_waterfall_card` Frozen waterfall · Thác nước đóng băng | common | Water standing still · Dòng thác đứng yên | Behind the ice, some water may still trickle down. · Phía sau lớp băng, có khi nước vẫn chảy róc rách. | ảnh mới, thác đóng băng, không người leo băng |
| 5 | `salt_flat_card` Salt flat · Cánh đồng muối | common | Left by a lake · Hồ nước để lại | After rain, a salt flat can shine like a mirror. · Sau mưa, cánh đồng muối có thể sáng loáng như tấm gương. | ảnh mới Uy-u-ni (ưu tiên mùa mưa như gương; dự phòng ô lục giác), cánh đồng muối tự nhiên, khác `explore_salt_flat` |
| 6 | `dewdrops_card` Dewdrops · Giọt sương | common | Gift of a cool night · Quà của đêm mát | Most dew forms on clear, calm nights. · Sương đọng nhiều nhất vào những đêm trời quang, lặng gió. | ảnh mới, giọt sương cận cảnh trên lá hay tơ nhện, khác `explore_dew` |
| 7 | `iceberg_card` Iceberg · Tảng băng trôi | rare | Floating giant · Khổng lồ nổi trên biển | An iceberg is fresh water, not salty like the sea. · Tảng băng trôi là nước ngọt, không mặn như nước biển. | ảnh mới, tảng băng trôi lớn, khác `tray_iceberg`, `explore_more_oceans`; thẻ bài cuối là đích, như `glowing_sea_card` |

- `rarity`: bài 1 tới 6 `common`; thẻ bài cuối `rare` (SK-067 Quyết định 9).
- `[CẦN KIỂM]` từng thẻ ghi ở dòng `>` dưới thẻ trong bài.

### Còn mở

1. ~~*(biên tập viên bài 5–7)* Điền mọi ô "bài 5–7 điền" và `note` của ba key bài 5–7.~~ **Xong 24/11:** đã gom từ ticket mục "Ghi chú content-editor (bài 5–7)" và ba file bài (tester vòng 1, Nên sửa 1–2).
2. *(phiên chính)* Duyệt hai mẫu designer đã dựng 24/11: `mau.nhiet-ke.jpg` (bài 4 `explore_thermometer`) và `mau.tang-bang-troi.jpg` (bài 7). Mẫu nhiệt kế đặt hai khung **cạnh nhau** (đông, hè) để bé so ngay hai cột đỏ; TEMPLATE luật khung 1 nói hình ghép hai ảnh ở ô Học xếp trên dưới. Biên tập đã sửa brief bài 4 theo mẫu (luật đó viết cho ghép hai ảnh chụp; đây là một hình vẽ vuông, chủ thể nằm trong khung 0,8). Phiên chính xác nhận hoặc bảo designer xếp lại trên dưới.
3. **Đã chốt 24/11 (PM, phiên chính):** giữ "không độ C" ở kệ Chơi bài 4 (nhãn nhóm "Below zero" · "Dưới không độ C", lời hướng dẫn, lời chúc) và ở câu ví dụ từ `degree`, vì cùng một mốc, cùng bài. Quyết định 4 chỉ liệt kê ý chính, ô Học, quiz, Khởi động; chỗ này là phần mở rộng đã duyệt.
4. *(PM)* Số từ EN trên màn Học khoảng ba mươi lăm tới bốn mươi lăm (năm ô ở bài 1, 2, 3; sáu ô ở bài 4, có ô Cùng người lớn), hơi quá ba mươi như #7, #8 (SK-065 Quyết định PM 2). Ghi ở Ghi chú cho dev từng bài.
5. *(dev, PM)* Câu "Em nghĩ sao?" (`think_first`) của bài 1 vẫn là đề xuất schema v1.1; bài 7 hỏi lại bằng một câu Khởi động thường.
6. *(chuyên môn, Duy)* `[CẦN KIỂM]` của cả chủ đề; nghe clip VI "không độ C", "một trăm độ C", "nhân ngoài", "An-pơ", "Bai-can", "Ca-na-đa", "sô-cô-la", "bồ công anh".
