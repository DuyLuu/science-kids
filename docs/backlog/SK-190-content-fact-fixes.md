# SK-190 · Sửa lỗi dữ kiện và câu lộ đáp án theo bản rà 20/12

Trạng thái: done (21/12, tester PASS có điều kiện vòng 1, đã sửa T1) · Ngày: 2026-12-21 · Phụ trách: content-editor (dev chạy validate/TTS/build) · Tester: tester
Nguồn: [`docs/content-review-2026-12-20.md`](../content-review-2026-12-20.md) mục 4 (lỗi cụ thể), mục 3.3 và 3.6 (câu lộ đáp án, câu hỏi điều app không đọc), mục 7 bước 1. Duy chọn "Sửa nội dung" 21/12.

## Mục tiêu
Bé không học sai từ chính app: mọi dữ kiện trong bài đúng, hai bài không mâu thuẫn nhau, câu quiz không nói sẵn đáp án và chỉ hỏi điều app có đọc cho bé.

## Phạm vi
A. Lỗi dữ kiện và lệch (mục 4 của bản rà):
1. `scientist/khi-hau-tren-trai-dat/04-gio-mua.md:198` "monsoon brings rain in summer, not winter": sai với nhiều vùng (có bờ biển mưa nhiều nhất thu đông). Viết lại không tuyệt đối, ví dụ chung thế giới (luật G1–G5), không xoay quanh Việt Nam.
2. ~~`discoverer/he-mat-troi/04:532` và `/08`~~: đã sửa trong SK-188 (`1ba6674`). Chỉ kiểm lại bài 08 còn khớp.
3. `discoverer/cay-song-the-nao/09:369` "sharp {1}, not wide, flat leaves" ngầm nói gai không phải lá, trái với thẻ "Its leaves are spines".
4. `discoverer/cay-song-the-nao/01:440` "Seeds are not the part that soaks up water": hạt có hút nước khi nảy mầm.
5. `discoverer/thoi-tiet-va-thien-tai/02:551` phản hồi lựa chọn tuyết ("so it rains") mâu thuẫn với đáp án đúng "balls of ice".
6. `scientist/trai-dat-dang-nong-len/08:169` dùng "carbon" mà chưa nói khác carbon dioxide thế nào.
7. `explorer/bau-troi-ngay-va-dem/04:110` "A full Moon is big and round" dễ khiến bé nghĩ trăng tròn thì to hơn.
8. `discoverer/nuoc-doi-dang/01`: mục tiêu có thể khí nhưng không câu quiz nào hỏi thể khí.
9. `discoverer/am-thanh-quanh-ta/07`: ý chính 2 (vách xa thì tiếng vọng về chậm) không được hỏi; ý tuyết bị hỏi 3 lần.

B. Câu lộ đáp án hoặc hỏi điều không dạy (mục 3.3, 3.6):
10. `discoverer/nuoc-doi-dang/01:555` "Lava flows… Lava is a liquid".
11. `discoverer/am-thanh-quanh-ta/07:75` "Which picture shows a deep canyon?" với nhãn đúng "a deep canyon".
12. `explorer/bau-troi-ngay-va-dem/04:499` ảnh trăng giữa trời xanh cho câu "We can only see the Moon at night".
13. `scientist/khi-hau-tren-trai-dat/04:583` "the monsoon {1} and blows the other way".
14. `explorer/cay-quanh-em/05:343` "Eggs come from plants" (bài không dạy).
15. `discoverer/he-mat-troi/04:525` vị trí Mặt Trăng lúc trăng tròn (kiểm lại sau SK-188; còn hỏi điều bài không dạy thì sửa).

Số dòng là của bản 20/12; tìm theo chữ nếu đã xê dịch.

## Ngoài phạm vi
Luật validate mới A1 (bước 2 của bản rà, ticket sau), Predict–Observe–Explain, câu hai tầng, playtest, sửa hàng loạt khuôn quiz.

## Tiêu chí nghiệm thu
- [ ] 14 mục (trừ mục 2 đã xong) có cách sửa ghi trong "Quyết định đã ghi", kèm trước/sau EN và VI; chữ mới theo luật nhóm tuổi và "giải thích như cho lớp 5".
- [ ] `content-cli validate` trên mọi chủ đề bị đụng: 0 lỗi, không thêm cảnh báo mới so với trước khi sửa.
- [ ] Câu quiz đổi vẫn đúng khuôn (đúng một đáp án đúng ở câu chọn một, có hình cho mọi lựa chọn, có phản hồi khi sai chỉ ra lý lẽ).
- [ ] Ảnh mới (nếu cần) theo luật CC0/PD/CC BY, không AI.
- [ ] TTS cho mọi câu đổi (EN + VI), `build` gói phẳng thành công, `check-pack` exit 0.
- [ ] Tester đọc lại từng mục, xác nhận dữ kiện đúng và không lộ đáp án.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Phụ thuộc: SK-188 (`1ba6674`).

### Quyết định đã ghi (content-editor, 21/12; bản nháp AI, chưa duyệt; mọi file dưới `content/`)

1. `scientist/khi-hau-tren-trai-dat/04-gio-mua.md`, đoạn `read_p5` và câu mở `open`. Trước: "That is why a monsoon brings rain in summer, not winter." / "Vì vậy gió mùa mang mưa vào mùa hè, không phải mùa đông." Sau: "So many monsoon places are wet in summer and dry in winter." / "Vì vậy nhiều nơi có gió mùa mưa nhiều vào mùa hè và khô vào mùa đông." (11 từ). Câu mở: "Why do many monsoon places get rain in summer but not in winter?" (VI tương ứng). Lý do: bỏ tuyệt đối, có nơi mưa thu đông. Dòng `Câu hỏi trục` (ghi chú) giữ.
2. `discoverer/he-mat-troi/04` và `/08`: kiểm lại, khớp. Bài 04 q5 đã có "lệch nên thường không vào bóng"; bài 08 ý chính hai "có thể phủ", ví dụ hai ô Nguyệt thực "chỉ xảy ra vào đêm trăng tròn". Không sửa.
3. `discoverer/cay-song-the-nao/09-cay-thich-nghi-voi-noi-kho.md` q2. Trước: "A cactus has sharp {1}, not wide, flat leaves." Sau: "A cactus's leaves are thin, sharp {1}." / "Lá của cây xương rồng là những {1} mảnh và nhọn." `explanation_wrong` đổi từ nhắc lại đáp án sang "Look at the sharp points on a cactus. Those spines are its leaves." Lý do: khớp thẻ "Its leaves are spines", bỏ ý gai không phải lá.
4. `discoverer/cay-song-the-nao/01-re-hut-nuoc.md` q2 `q2_seeds`. Trước: "Seeds are not the part that soaks up water." Sau: "A seed holds a baby plant. Tiny root hairs soak up water from the soil." / "Hạt chứa một cây con. Lông hút nhỏ li ti mới hút nước từ đất." Lý do: không phủ nhận việc hạt hút nước; chỉ ra phần làm việc đó.
5. `discoverer/thoi-tiet-va-thien-tai/02-giong-sam-va-set.md` q4 `q4_snow`. Trước: "Storms grow in warm, wet air, so it rains." Sau: "Snow falls in freezing air. Storms grow in warm, wet air, so they drop rain or hail." / "Tuyết rơi khi không khí lạnh buốt. Giông hình thành trong không khí ấm và ẩm, nên rơi mưa hoặc mưa đá." Lý do: hết mâu thuẫn với đáp án "balls of ice". [CẦN KIỂM] nhẹ: "freezing" cho tuyết (chung).
6. `scientist/trai-dat-dang-nong-len/08-rung-va-bien-giu-carbon.md` `read_p1`. Trước: "Leaves take in carbon dioxide." Sau: "Leaves take in carbon dioxide, a gas that contains carbon." / "Lá hút khí các-bô-níc, một loại khí có chứa các-bon." Lý do: nối carbon với carbon dioxide ngay chỗ đầu. Chữ đoạn dài thêm ~35 ký tự: dev xem `read_passage` có vượt ngưỡng ký tự đoạn không, nếu vượt thì cắt "With sunlight," hoặc báo lại.
7. `explorer/bau-troi-ngay-va-dem/04-mat-trang-doi-hinh.md` ô Full Moon và q3 `feedback_false`. Trước: "A full Moon is big and round." / "Trăng tròn to và tròn vành vạnh." Sau: "A full Moon is round and bright." / "Trăng tròn thì tròn vành vạnh và sáng." q3 `feedback_false`: "This Moon is round and bright." Lý do: bỏ "big" (dễ hiểu trăng tròn thì to hơn). Còn "This Moon is big and round." ở `explorer/bau-troi-ngay-va-dem/05-cac-vi-sao.md:65`, chưa sửa (ngoài 14 mục; xin tạo mục nhỏ hoặc cho phép sửa).
8. `discoverer/nuoc-doi-dang/01-the-ran-long-va-khi.md` q4 (`version` 2, giữ id). Trước: "Rain fills a hole in a rock. The water takes the hole's shape." Sau: "Air spreads out to fill a whole bubble. So the air inside is a gas." / "Không khí lan ra đầy cả cái bọt. Vậy không khí bên trong là chất khí." Đáp án đúng, DOK 2, hình dùng lại `explore_gas`. Phản hồi sai: "Look at the bubble. The air fills all of it." Lý do: mục tiêu có thể khí nhưng quiz chưa hỏi khí; chất lỏng vẫn còn q1, q5. `explanation_wrong` có "Only a gas does that" (hơi tuyệt đối, đã ghi [CẦN KIỂM] trong file).
9. `discoverer/am-thanh-quanh-ta/07-tieng-vong-trong-hang-va-trong-nui.md` q5 (`version` 2). Trước: "Fresh snow makes echoes stronger." Sau: "In a big cave, the far wall sends the echo back quickly." / "Trong một hang lớn, vách ở xa gửi tiếng vọng về rất nhanh." Đáp án Sai, hình dùng lại `explore_cave`, giải thích "far wall is a long way off, so the echo takes longer to return". Lý do: ý chính 2 chưa được hỏi; ý tuyết còn q2, q4 (hai lần).
10. `discoverer/nuoc-doi-dang/01-the-ran-long-va-khi.md` q5 (`version` 2). Trước: "Red-hot lava flows down a volcano. Lava is a liquid." (đáp án Đúng). Sau: "Red-hot lava moves down a volcano. It keeps its own shape." / "Dung nham đỏ rực đi xuống sườn núi lửa. Nó giữ nguyên hình dạng của mình." Đáp án Sai (bé phải dùng định nghĩa vật rắn). Hint, giải thích, `feedback_true` viết lại (vết dung nham chảy, loang ra). Hệ quả: q4 Đúng, q5 Sai, q6 Sai (q5 và q6 cùng Sai); nếu validate báo dãy đáp án thì báo lại.
11. `discoverer/am-thanh-quanh-ta/07` w2. Trước: "Which picture shows a deep canyon?" Sau: "A river cut into rock for a very long time. Which picture shows what it made?" / "Một dòng sông cắt vào đá rất lâu. Hình nào cho thấy thứ nó tạo ra?" Nhãn "a deep canyon" giữ. `version` giữ 2 (đáp án không đổi); dev tăng nếu cần để TTS làm lại.
12. `explorer/bau-troi-ngay-va-dem/04` q6. Trước: ảnh `explore_day_moon` (trăng trên trời xanh) cho câu "We can only see the Moon at night." Sau: dùng lại `explore_light` (bài `mat-troi-cho-anh-sang-va-hoi-am`, tia sáng qua lá, cảnh ban ngày không có trăng); `alt` đổi theo. Hint: "Think of a sunny morning. Look up at the sky." Phản hồi sai viết lại, không dựa vào hình trăng. Lý do: hình không còn tự trả lời. Lưu ý: ảnh này đã là hình w2 của cùng bài, nên hiện hai lần trong lượt; xem Thảo luận → designer.
13. `scientist/khi-hau-tren-trai-dat/04` q4. Trước: "In winter, the monsoon {1} and blows the other way." Sau: "In winter, the land cools faster, so the monsoon {1}." / "Mùa đông, đất liền nguội nhanh hơn, nên gió mùa {1}." Đáp án vẫn `q4_reverses`, ba thẻ sai không đổi (stops, freezes, spins vẫn khớp chỗ trống; `freezes` và `spins` vẫn là nợ K11 cũ).
14. `explorer/cay-quanh-em/05-rau-qua-ta-an-la-phan-nao-cua-cay.md` q1 (`version` 2, giữ id). Trước: "Eggs come from plants." / "Trứng lấy từ cây." (ảnh ổ trứng bài khác). Sau: "A tomato is a root." / "Quả cà chua là rễ của cây." Đáp án Sai, hình `explore_eat_fruits` của ô Fruits and seeds, giải thích "A tomato is a fruit with seeds inside, not a root." Lý do: bài dạy "A tomato is a fruit with seeds inside" và "A carrot is the root"; câu giữ ranh giới rễ, quả. Bảng ảnh cuối file đã đổi dòng ổ trứng.
15. `discoverer/he-mat-troi/04` ô Around Earth, `examples.2`. Trước: "the same trip, again and again". Sau: "at full Moon, Earth is between the Sun and the Moon" / "lúc trăng tròn, Trái Đất ở giữa Mặt Trời và Mặt Trăng". Ô này không có `fact`, nên app đọc `examples`. Lý do: q5 hỏi vị trí trăng lúc trăng tròn nhưng chữ chưa dạy (chỉ có trên hình). `explanation_correct` q5 (SK-188) giữ.

**Chữ cuối sau vòng rút câu (21/12, theo cảnh báo độ dài; ghi đè các chữ trước nếu khác):**
- Mục 9 (`am-thanh-quanh-ta/07` q5): prompt "A far wall sends the echo back quickly." / "Vách ở xa gửi tiếng vọng về rất nhanh."; explanation_correct "A far wall is far away. The echo takes longer." / "Vách xa ở rất xa. Tiếng vọng mất nhiều thời gian hơn."; explanation_wrong "This is false. Sound travels farther. The echo comes later." / "Câu này sai. Âm thanh đi xa hơn. Tiếng vọng về muộn hơn."
- Mục 15 (`he-mat-troi/04` examples.2): "at full Moon, Earth is between Sun and Moon" (9 từ); VI giữ.
- Mục 8 (`nuoc-doi-dang/01` q4): explanation_correct "Air fills the whole bubble, so it is a gas." / "Không khí lấp đầy cả bọt, nên nó là chất khí."; explanation_wrong do phiên chính đổi thành "That is how a gas acts."
- Mục 10 (`nuoc-doi-dang/01` q5): hint "Does the lava keep one shape?" / "Dung nham có giữ một hình dạng không?"; explanation_correct "Lava runs downhill, so it is a liquid." / "Dung nham chảy xuống dốc, nên nó là chất lỏng."
- Mục 5 (`thoi-tiet-va-thien-tai/02` q4_snow): "Snow falls in freezing air. Storms grow in warm, wet air. They drop rain or hail." / "Tuyết rơi khi không khí lạnh buốt. Giông hình thành trong không khí ấm và ẩm. Giông rơi mưa hoặc mưa đá."
- Mục 12 (`bau-troi-ngay-va-dem/04` q6): hint "Look up on a sunny morning." / "Em nhìn lên trời vào một buổi sáng nắng nhé."; explanation_wrong "This is false. The Moon can show in the day sky." / "Câu này sai. Trăng có thể hiện ra trên trời ban ngày."; feedback_true "The Moon can be in the day sky." / "Trăng cũng có thể ở trên trời ban ngày."
- Mục 14 (`cay-quanh-em/05` q1): explanation_correct "A tomato is a fruit, not a root." / "Cà chua là quả, không phải rễ."
- Mục 7: `05-cac-vi-sao.md:65` do phiên chính sửa thành "This Moon is round and bright."

File cần chạy `ids` (không thêm id mới nếu không đổi số khối, nhưng chạy để chắc): `content/discoverer/nuoc-doi-dang/01-the-ran-long-va-khi.md`, `content/discoverer/am-thanh-quanh-ta/07-tieng-vong-trong-hang-va-trong-nui.md`, `content/explorer/cay-quanh-em/05-rau-qua-ta-an-la-phan-nao-cua-cay.md`, `content/explorer/bau-troi-ngay-va-dem/04-mat-trang-doi-hinh.md`. Khối mới: không có (mọi chỗ thay trong khối cũ, giữ id); không đổi số lựa chọn hay key. Cần TTS lại mọi câu EN và VI đã đổi ở trên (kể cả `explanation`, `hint`, `feedback`).

## Thảo luận

- → designer (không chặn): `explorer/bau-troi-ngay-va-dem/04` q6 tạm dùng `explore_light` (cũng là hình w2). Nếu muốn khỏi lặp, cần một ảnh bầu trời xanh ban ngày, có ít mây, không Mặt Trời, không trăng, không người, không chữ, khung 4:3, CC0/PD/CC BY, không AI. Từ khoá tìm ảnh (EN): clear blue daytime sky few clouds. Nếu có thì content-editor đổi `image.brief` q6 sang ảnh mới.

## Tester (21/12)

**Kết luận: PASS có điều kiện** (1 vòng). Không có lỗi chặn. 1 lỗi nhẹ về chữ (T1) nên sửa trước khi phát hành; các mục còn lại là góp ý.

Bằng chứng đã chạy: `content-cli validate` lại 9 chủ đề bị đụng, 0 lỗi mỗi chủ đề (cảnh báo là loại cũ: `md_needs_check`, `scene_image_missing`, rubric miễn). Quét `content/.build/pack/topics/*/*/pack.json`: 24 chuỗi EN mới đều có mặt trong gói, 50 clip audio (EN + VI) đều có file `assets/<hash>.caf` (0 thiếu). 12 chuỗi cũ (trứng, tuyết mạnh hơn, hẻm núi, "not wide, flat leaves", v.v.) không còn trong gói. check-pack: OK (log sk190-check-pack.log). Không chạy simulator (ticket chỉ đổi chữ).

| # | Mục | Kết quả | Ghi chú |
| --- | --- | --- | --- |
| 1 | gió mùa `scientist/khi-hau-tren-trai-dat/04` read_p5, open | PASS có điều kiện | Dữ kiện đúng (bỏ tuyệt đối "không phải mùa đông"). Xem T1: "So many" đọc nhầm. Prompt open đổi "many monsoon places", rubric mẫu :737 vẫn khớp. |
| 2 | `he-mat-troi/04` vs `/08` | PASS | 08:29,:230 "chỉ ... vào đêm trăng tròn", 04 q5 "usually misses Earth's shadow": không mâu thuẫn. |
| 3 | xương rồng `cay-song-the-nao/09` q2 | PASS (góp ý T2) | "leaves are thin, sharp spines" khớp thẻ "Its leaves are spines"; explanation_wrong chỉ ra lý lẽ. |
| 4 | hạt `cay-song-the-nao/01` q2_seeds | PASS | Không phủ nhận hạt hút nước; chỉ ra lông hút. EN/VI cùng nghĩa. |
| 5 | tuyết `thoi-tiet-va-thien-tai/02` q4_snow | PASS | Hết mâu thuẫn với đáp án "balls of ice" (mưa đá). Khoa học ổn mức tiểu học. |
| 6 | carbon `trai-dat-dang-nong-len/08` read_p1 | PASS | "a gas that contains carbon" đúng; validate 0 lỗi độ dài đoạn. |
| 7 | trăng tròn `explorer/bau-troi-ngay-va-dem/04` + `05:65` | PASS | Bỏ "big"; 3 chỗ (04 ô Full Moon, 04 q3, 05 w1_full) đồng bộ; gói có "round and bright". |
| 8 | thể khí `nuoc-doi-dang/01` q4 | PASS có điều kiện | Đáp án Đúng, hình `explore_gas`, EN/VI khớp. Xem T3 (DOK). |
| 9 | vách xa `am-thanh-quanh-ta/07` q5 | PASS | "far wall ... quickly" = Sai, đúng khoa học (tiếng vọng về chậm hơn), ý chính 2 nay được hỏi; ý tuyết còn q2, q4. |
| 10 | dung nham `nuoc-doi-dang/01` q5 | PASS | "keeps its own shape" = Sai, hết lộ "Lava is a liquid"; hint "Does the lava keep one shape?" hơi gợi nhưng không nói đáp án. Dãy q4 Đ, q5 S, q6 S: validate không báo. |
| 11 | canyon `am-thanh-quanh-ta/07` w2 | PASS | Prompt không còn chứa nhãn đáp án; hint, giải thích khớp. |
| 12 | trăng ban ngày `explorer/.../04` q6 | PASS có điều kiện | Hết ảnh tự trả lời; bài có dạy ý 3 "Moon by day". Xem T4. |
| 13 | gió mùa chỗ trống `scientist/.../04` q4 | PASS | "land cools faster, so the monsoon {1}" khớp đoạn đọc; ba thẻ sai vẫn đúng loại từ. |
| 14 | cà chua `explorer/cay-quanh-em/05` q1 | PASS | "A tomato is a root" = Sai, bài dạy cả "tomato is a fruit" và "carrot is the root"; hình `explore_eat_fruits` có trong gói, alt EN/VI đủ. |
| 15 | trăng tròn `he-mat-troi/04` examples.2 | PASS | "at full Moon, Earth is between Sun and Moon" đúng khoa học, nay có trong chữ ô Học (app đọc `examples` vì không có `fact`), khớp q5. |

### Lỗi và góp ý (→ content-editor)

- **T1 (lỗi nhẹ, EN) `content/scientist/khi-hau-tren-trai-dat/04-gio-mua.md:198`**: "So many monsoon places are wet in summer..." đọc thành "so many" (rất nhiều), không còn là từ nối kết luận; VI "Vì vậy nhiều nơi..." thì đúng. Trẻ đọc/nghe EN sẽ hiểu lệch. Đề xuất: "That is why many monsoon places are wet in summer and dry in winter." (hoặc bỏ "So"). Cần TTS lại câu này.
- **T2 (góp ý) `content/discoverer/cay-song-the-nao/09-cay-thich-nghi-voi-noi-kho.md:397`**: câu mới "thin, sharp {1}" mà thẻ sai "hooks" (móc) cũng nhọn và có ở một số loài xương rồng; trẻ giỏi có thể cãi. Đề xuất đổi "hooks" sang từ không nhọn (ví dụ "stems" hoặc "buds"), cần hình thẻ tương ứng, nên chỉ làm nếu designer rảnh; không chặn.
- **T3 (góp ý) `content/discoverer/nuoc-doi-dang/01-the-ran-long-va-khi.md:533`**: q4 chép gần nguyên ví dụ hai ô Gases ("a bubble holds air, and air is a gas") và còn nói sẵn kết luận "So the air inside is a gas" trong prompt, nên thực chất DOK 1, không phải DOK 2 như ghi. Hạ `dok` xuống 1 nếu muốn khớp (kiểm lại phân bổ DOK quiz) hoặc đổi tình huống mới (ví dụ hơi thở trong quả bóng bay). Ghi chú cũ còn sót: dòng 548 (hốc đá), 570 ("báo trước bài 3") không còn đúng với câu mới; `cần dọn`.
- **T4 (góp ý) `content/explorer/bau-troi-ngay-va-dem/04-mat-trang-doi-hinh.md:~496-513`**: q6 dùng `explore_light` (tia nắng qua lá) trùng hình w2 trong cùng lượt, và cảnh nắng hơi gợi "ban ngày thì không có trăng" (kéo về Đúng, sai). Hint "Look up on a sunny morning" đỡ được phần nào. Đã có đề xuất ảnh trời xanh trong Thảo luận → designer; dòng ghi chú :513 còn "Hình trăng trên trời xanh là đúng vật được nói tới" đã lỗi thời, cần sửa.
- **T5 (góp ý, ngoài phạm vi) `content/scientist/khi-hau-tren-trai-dat/04-gio-mua.md:762`**: ví dụ "The monsoon brings rain to India every summer." vẫn tuyệt đối và nêu một nước; cân nhắc "Many places in Asia get monsoon rain every summer" ở ticket sau.

## Nghiệm thu (pm, 21/12)
- T1 đã sửa: `khi-hau-tren-trai-dat/04` `read_p5` câu cuối EN → "That is why many monsoon places have wet summers and dry winters." (11 từ, dưới trần K6; VI giữ); TTS lại chủ đề, build lại gói, check-pack OK.
- T3: dọn hai ghi chú cũ ở `nuoc-doi-dang/01` (hốc đá, "báo trước bài 3"). Hạ `dok` q4 xuống 1 làm hỏng phân bổ DOK 2·3·1 (`age_dok_mix`), nên giữ nhãn 2, ghi lý do; đổi q4 sang tình huống mới ở lượt sửa quiz theo lô.
- T4 phần ghi chú đã sửa (`bau-troi-ngay-va-dem/04` q6). Ảnh trời xanh ban ngày còn chờ designer (Thảo luận), không chặn.
- Để sau, không chặn: T2 thẻ sai "hooks" ở `cay-song-the-nao/09` q2 (đổi thẻ cần ảnh mới); T5 ví dụ "The monsoon brings rain to India every summer" (`khi-hau-tren-trai-dat/04`, ngoài 15 mục). Gom vào bước 2 của bản rà (luật validate A1 và lượt sửa quiz theo lô).
- Mọi chữ mới là nháp AI; các dòng [CẦN KIỂM] chờ người duyệt chuyên môn như các bài khác.
