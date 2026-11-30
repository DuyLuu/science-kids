# Rà quiz · Healthy eating (`an-uong-lanh-manh`)

Máy sinh bằng `quiz audit --all` lúc 2026-11-29 02:07 (giờ VN), SK-082. Nhóm `discoverer` · **chủ đề lưu kho** (`archived: true`) · 2 bài · 6 ý chính · 7 từ core · 18 ô · **14 ô `[?]`**.
Nguồn: `content/discoverer/an-uong-lanh-manh/_topic.md` và các bài cùng thư mục. Định nghĩa "được hỏi", "được kiểm", "được ôn", bậc: `tools/content-cli/README.md` mục `quiz audit`.

Bài:
- 1 · `01-thuc-an-cho-ta-nhung-gi.md` · What does food give us?
- 2 · `02-mam-com-can-bang.md` · A balanced meal

## (a) Ý chính × số lần hỏi

Đếm câu Khởi động và Quiz ghép **chắc** với ý (ô `[?]` không đếm; cột cuối ghi mọi ô `[?]` có ý này là đoán chính, ứng viên khác hoặc gợi ý lời giải). Chơi ghi riêng, không đếm. Cảnh báo: không câu nào hỏi; chỉ DOK 1; hỏi quá 4 lần.

| Ý | Ý chính (EN) | Số lần hỏi | DOK cao nhất | Câu nào | Chơi | [?] có thể |
| --- | --- | --- | --- | --- | --- | --- |
| 1.1 | Food has nutrients that our body needs. | 0 | — | — | — | 1·q1, 1·q2, 1·q3, 1·q4, 1·q5, 2·w2 |
| 1.2 | Different foods give us different nutrients. | 0 | — | — | — | 1·q1, 1·q2, 1·q3, 1·q4, 1·q5, 1·q6 |
| 1.3 | Each nutrient does a different job in our body. | 0 | — | — | — | 1·q2, 1·q4, 2·w2 |
| 2.1 | A balanced meal has foods from different groups. | 1 | 1 | 2·q1 | — | 2·play, 2·q2, 2·q3, 2·q4 |
| 2.2 | Rice, vegetables and fruit are the biggest part. | 1 | 2 | 2·q5 | — | 2·play, 2·q3, 2·q4 |
| 2.3 | No single food gives us every nutrient. | 0 | — | — | — | 2·q6 |

## (b) Ghép từng ô → ý chính

Câu hỏi (EN, bỏ dòng khuôn mẫu khi có `statement`/`sentence`) + nhãn đáp án đúng, so từ với ý chính của các bài trước và (Quiz, Chơi) của bài này; Khởi động đứng trước ô Học nên không so với ý của bài mình. Điểm = số từ chung, cộng 1 nếu ý thuộc bài này hoặc bài `recall_from` trỏ tới. Cột "Chắc?": `chắc` khi có ít nhất 2 từ chung **và** hơn ý kế ít nhất 2 điểm; còn lại `[?]` (content-editor thay `[?]` bằng id ý đúng, hoặc `—` kèm lý do); `—` khi câu ôn chủ đề khác hoặc kiến thức nền (không đếm).

| Ô | Format | DOK | Câu (EN, rút gọn) | → Ý (máy) | Điểm | Chắc? | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1·w1 | FB | 1 | Pick the missing word Animals, including humans, need food, water and… | — | — | — | recall_from: prior_knowledge · kiến thức nền (recall_from.kind: prior_knowledge) |
| 1·w2 | TF | 1 | Humans can make their own food, like plants. | — | — | — | recall_from: prior_knowledge · kiến thức nền (recall_from.kind: prior_knowledge) |
| 1·play | Chơi | — | [khay cũ, chờ SK-079 (build_tray, 8 món)] Build a balanced meal | — | 0 | [?] | không chung từ nào với ý chính |
| 1·q1 | SC | 1 | Which food has lots of vitamins? | 1.1 | 2 | [?] | dưới 2 từ chung · từ chung: food · ứng viên: 1.1 (2), 1.2 (2) · gợi ý thêm lời giải: 1.1 (2, vẫn chưa chắc) |
| 1·q2 | FB | 1 | Pick the missing word Food gives us {1}, like protein and fat. | 1.2 | 4 | [?] | cách ý kế dưới 2 điểm: 1.2, 1.1 · từ chung: food, giv, nutrient · ứng viên: 1.2 (4), 1.1 (3), 1.3 (2) · gợi ý thêm lời giải: 1.1 (4, vẫn chưa chắc) |
| 1·q3 | SC | 2 | Which food is in the same group as these noodles? | 1.1 | 2 | [?] | dưới 2 từ chung · từ chung: food · ứng viên: 1.1 (2), 1.2 (2) · gợi ý thêm lời giải: 1.1 (2, vẫn chưa chắc) |
| 1·q4 | SC | 2 | Nam hurt his knee. Which nutrient helps his body repair? | 1.1 | 3 | [?] | hoà điểm: 1.1, 1.3 · từ chung: nutrient, body · ứng viên: 1.1 (3), 1.3 (3), 1.2 (2) · gợi ý thêm lời giải: 1.1 (3, vẫn chưa chắc) |
| 1·q5 | MC | 2 | Tap all the foods with lots of protein. | 1.1 | 2 | [?] | dưới 2 từ chung · từ chung: food · ứng viên: 1.1 (2), 1.2 (2) · gợi ý thêm lời giải: 1.1 (2, vẫn chưa chắc) |
| 1·q6 | TF | 3 | Is Na right? All fat is bad for you. | — | 0 | [?] | misconception: all_fat_bad · không chung từ nào với ý chính · gợi ý thêm lời giải: 1.2 (2, vẫn chưa chắc) |
| 2·w1 | SC | 1 | Which group are rice, bread and sweet potato in? | — | 0 | [?] | recall_from: an-uong-lanh-manh/thuc-an-cho-ta-nhung-gi (bài 1) · không chung từ nào với ý chính · gợi ý thêm lời giải: — (0, vẫn chưa chắc) |
| 2·w2 | TF | 1 | Our body needs a little fat. | 1.1 | 3 | [?] | recall_from: an-uong-lanh-manh/thuc-an-cho-ta-nhung-gi (bài 1) · cách ý kế dưới 2 điểm: 1.1, 1.3 · từ chung: body, need · ứng viên: 1.1 (3), 1.3 (2) · gợi ý thêm lời giải: 1.1 (3, vẫn chưa chắc) |
| 2·play | Chơi | — | [khay cũ, chờ SK-079 (build_tray, 8 món)] Build a balanced family meal | 2.2 | 4 | [?] | cách ý kế dưới 2 điểm: 2.2, 2.1 · từ chung: ric, vegetabl, fruit · ứng viên: 2.2 (4), 2.1 (3) |
| 2·q1 | SC | 1 | What does a balanced meal have? | 2.1 | 6 | chắc | từ chung: balanc, meal, food, different, group |
| 2·q2 | FB | 1 | Pick the missing word Breakfast, lunch and dinner are each a {1}. | 2.1 | 2 | [?] | dưới 2 từ chung · từ chung: meal · gợi ý thêm lời giải: 2.1 (5) |
| 2·q3 | SC | 2 | Which tray is balanced? | 2.1 | 2 | [?] | dưới 2 từ chung · từ chung: balanc · ứng viên: 2.1 (2), 2.2 (2) · gợi ý thêm lời giải: 2.1 (2, vẫn chưa chắc) |
| 2·q4 | MC | 2 | Lan eats sticky rice. What adds a new group? | 2.1 | 2 | [?] | dưới 2 từ chung · từ chung: group · ứng viên: 2.1 (2), 2.2 (2) · gợi ý thêm lời giải: 2.2 (3, vẫn chưa chắc) |
| 2·q5 | SC | 2 | Nam wants a more balanced bowl. Which part should be bigger? | 2.2 | 4 | chắc | từ chung: ric, vegetabl, part |
| 2·q6 | TF | 3 | Is Na right? Water spinach is healthy. Eating only water spinach is e… | — | 0 | [?] | misconception: one_food_enough · không chung từ nào với ý chính · gợi ý thêm lời giải: 2.3 (4, vẫn chưa chắc) |

## (c) Từ core: kiểm, ôn

Kiểm (ở bài giới thiệu): là nhãn đáp án đúng của một câu Quiz (lựa chọn đúng, thẻ đúng `fill_blank_bank`, thẻ `order_sequence`, cột của lựa chọn đúng), hoặc nằm trong câu hỏi của q2. Ôn: có trong câu hỏi hoặc nhãn bất kỳ của Khởi động, Quiz một bài sau trong chủ đề. So `term.en` sau cắt đuôi. Cột "Chỉ trong câu hỏi": câu Quiz khác của bài có từ trong câu hỏi nhưng không tính là kiểm (để người đọc cân nhắc).

| Bài | Từ (key) | term.en | Kiểm ở | Chỉ trong câu hỏi | Ôn ở |
| --- | --- | --- | --- | --- | --- |
| 1 | nutrient | nutrient | q2 | q4 | **chưa ôn** |
| 1 | carbohydrate | carbohydrate | **chưa kiểm** | — | 2·w1 |
| 1 | protein | protein | q2 (câu hỏi), q4 | q5 | 2·w1 |
| 1 | fat | fat | q2 (câu hỏi) | q6 | 2·w1, 2·w2 |
| 2 | balanced | balanced | **chưa kiểm** | q1, q3, q5 | — (bài cuối) |
| 2 | meal | meal | q2 | q1 | — (bài cuối) |
| 2 | mix | mix | **chưa kiểm** | — | — (bài cuối) |

Từ `extra` (không chấm): 1·vitamin, 1·fibre, 1·energy, 1·healthy, 2·part, 2·dessert.

## (d) Dãy format, Chơi, bậc

Viết tắt: SC = `single_choice`, TF = `true_false`, MC = `multi_choice`, FB = `fill_blank_bank`, OS = `order_sequence`, BC = `picture_bar_chart`. Bậc: chưa có bảng lộ trình ở `_topic.md` (SK-081), **ước** theo bảng bậc mục 11.2 `docs/quiz-thinking-tools-proposal.md` từ Chơi và câu 5 (lấy số lớn hơn).

| Bài | Dãy format q1–q6 | Khởi động | Chơi | Câu 5 | Bậc |
| --- | --- | --- | --- | --- | --- |
| 1 | SC · FB · SC · SC · MC · TF | FB · TF (2 dạng) | khay cũ, chờ SK-079 (build_tray, 8 món) | MC 6 lựa chọn | 1 (ước) |
| 2 | SC · FB · SC · MC · SC · TF | SC · TF (2 dạng) | khay cũ, chờ SK-079 (build_tray, 8 món) | SC 3 lựa chọn | 1 (ước) |

- Cặp bài liền nhau cùng dãy format (R3): **0**.
- Format cho phép (`discoverer.authoring.quiz_formats`) chưa dùng ở Quiz: `order_sequence`, `picture_bar_chart`.
- Dạng Chơi: `build_tray` (2 bài khay cũ, chờ SK-079); cặp bài liền nhau cùng dạng Chơi (R2): **1**.
- Bài có Khởi động chỉ một dạng (R5): **0**.
- Bậc: phẳng.

## (e) Cảnh báo

- [lp_unasked] ý 1.1 không được câu nào hỏi (có thể: 1·q1, 1·q2, 1·q3, 1·q4, 1·q5, 2·w2 [?]): "Food has nutrients that our body needs."
- [lp_unasked] ý 1.2 không được câu nào hỏi (có thể: 1·q1, 1·q2, 1·q3, 1·q4, 1·q5, 1·q6 [?]): "Different foods give us different nutrients."
- [lp_unasked] ý 1.3 không được câu nào hỏi (có thể: 1·q2, 1·q4, 2·w2 [?]): "Each nutrient does a different job in our body."
- [lp_dok1_only] ý 2.1 chỉ được hỏi ở DOK 1 (2·q1) (có thể thêm: 2·play, 2·q2, 2·q3, 2·q4 [?])
- [lp_unasked] ý 2.3 không được câu nào hỏi (có thể: 2·q6 [?]): "No single food gives us every nutrient."
- [word_not_reviewed] từ core "nutrient" (bài 1) không được ôn ở bài sau
- [word_untested] từ core "carbohydrate" (bài 1) không được kiểm ở bài 1
- [word_untested] từ core "balanced" (bài 2) không được kiểm ở bài 2 (chỉ có trong câu hỏi q1, q3, q5)
- [word_untested] từ core "mix" (bài 2) không được kiểm ở bài 2
- [topic_format_unused] format cho phép chưa dùng ở Quiz cả chủ đề: order_sequence, picture_bar_chart (R3)
- [topic_play_repeat] bài 1 và bài 2 cùng dạng Chơi build_tray (R2)
- [play_legacy_tray] 2 bài Chơi còn là khay cũ (build_tray, chờ SK-079): bài 1, 2
- [match_unsure] 1·play: không chắc ý chính nào (không chung từ nào với ý chính) [?]
- [match_unsure] 1·q1: không chắc ý chính nào (dưới 2 từ chung) [?]
- [match_unsure] 1·q2: không chắc ý chính nào (cách ý kế dưới 2 điểm: 1.2, 1.1) [?]
- [match_unsure] 1·q3: không chắc ý chính nào (dưới 2 từ chung) [?]
- [match_unsure] 1·q4: không chắc ý chính nào (hoà điểm: 1.1, 1.3) [?]
- [match_unsure] 1·q5: không chắc ý chính nào (dưới 2 từ chung) [?]
- [match_unsure] 1·q6: không chắc ý chính nào (không chung từ nào với ý chính) [?]
- [match_unsure] 2·w1: không chắc ý chính nào (không chung từ nào với ý chính) [?]
- [match_unsure] 2·w2: không chắc ý chính nào (cách ý kế dưới 2 điểm: 1.1, 1.3) [?]
- [match_unsure] 2·play: không chắc ý chính nào (cách ý kế dưới 2 điểm: 2.2, 2.1) [?]
- [match_unsure] 2·q2: không chắc ý chính nào (dưới 2 từ chung) [?]
- [match_unsure] 2·q3: không chắc ý chính nào (dưới 2 từ chung) [?]
- [match_unsure] 2·q4: không chắc ý chính nào (dưới 2 từ chung) [?]
- [match_unsure] 2·q6: không chắc ý chính nào (không chung từ nào với ý chính) [?]

## Kết luận (content-editor)

<!-- content-editor: một đoạn: thiếu gì, lặp gì, sửa ở đâu (bài, ô, việc), ước số bài phải mở. Máy không ghi đè file khi mục này có chữ (trừ --force). -->
