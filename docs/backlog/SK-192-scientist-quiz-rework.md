# SK-192 · Sửa quiz Scientist để bé không đoán theo quy luật

Trạng thái: done (22/12, tester PASS vòng 3) · Ngày: 2026-12-22 · Phụ trách: content-editor (phiên chính chạy validate, TTS, build) · Tester: tester
Nguồn: [`docs/quiz-lint-2026-12-22.md`](../quiz-lint-2026-12-22.md), [`docs/content-review-2026-12-20.md`](../content-review-2026-12-20.md) mục 3, 5.A. Duy chọn "Sửa Scientist" 22/12.

## Mục tiêu
Bé 9–11 tuổi phải hiểu bài mới làm đúng quiz: Na không còn sai ở mọi bài, và đáp án đúng không nhận ra được nhờ độ dài hay chữ trùng.

## Cách chạy
- **Đợt mẫu:** `scientist/trai-dat-chuyen-dong` (7 bài). Đưa Duy bản trước/sau rồi dừng chờ, chưa TTS, chưa build, chưa commit. Lý do: Duy dặn 07/12 là phải xem mẫu trước khi sửa hàng loạt.
- **Đợt còn lại** (Duy duyệt mẫu xong): 8 chủ đề, 60 bài; rồi TTS, build, tester, commit.

## Luật sửa
1. **Câu Na (q6):** mỗi chủ đề có 1/3–1/2 câu Na nói đúng. Khi Na đúng, lời Na là một điều đúng mà bé mang quan niệm sai sẽ cãi lại (quan niệm "lục địa đứng yên" → Na nói các châu lục đang trôi, chậm tới mức ta không thấy). Không phải câu đúng hiển nhiên. Giữ `misconception`.
2. **Lời Na sai** không dùng chữ tuyệt đối (danh sách ở `rules.json › quiz_lint`), nghe hợp lý như trẻ thật nói.
3. **Độ dài lựa chọn:** đáp án đúng không thường xuyên là lựa chọn dài nhất. Ưu tiên rút đáp án đúng, hoặc viết lựa chọn sai cụ thể hơn; không độn chữ. Kiểm cả EN lẫn VI.
4. **Lựa chọn sai** là ý sai thật của trẻ hoặc gần đúng; bỏ lựa chọn vô lý khi gặp, nếu hình đang có vẫn khớp.
5. **Câu hỏi** không chứa chữ riêng của đáp án đúng.
6. **`multi_choice`:** mọi câu dùng một lời dặn, "Pick the right answer or answers." · "Chọn đáp án đúng, có thể hơn một.".
7. Phản hồi khi sai chỉ ra lý lẽ. Mỗi điều được hỏi phải có trong phần Đọc hoặc Thí nghiệm của bài. Sửa `hint`, `explanation_*`, `feedback_*` cho khớp khi đổi đáp án. Tăng `version` khi câu hỏi điều khác hoặc đổi đáp án đúng.

8. **(Thêm sau mẫu, 22/12)** Lời Na đúng không dùng "can / may / có thể / some / một số": bé đoán được chiều. Viết thành khẳng định chắc mà vẫn đúng khoa học.
9. **(Thêm sau mẫu)** Câu đứng trước trong cùng quiz không nêu sẵn ý của lời Na, kể cả trong lời giải thích. **Cách hiểu (pm chốt 22/12):** chỉ cấm khi câu trước nói gần như nguyên văn điều làm lời Na đúng hay sai. Câu trước hỏi cùng ý chính của bài thì được; không thay câu tốt hay thêm hình chỉ vì luật này.
10. **(Thêm sau mẫu)** Rút gọn không được làm mất ý đang được hỏi, và lời Na đúng không chép gần nguyên câu trong phần Đọc.

## Ngoài phạm vi
Phần Đọc, Chơi, Câu hỏi mở, ảnh mới, Explorer và Discoverer, đổi khuôn sáu câu.

## Tiêu chí nghiệm thu (tính cho từng đợt)
- [x] `validate`: 0 lỗi; không còn `topic_na_balance`, `quiz_na_absolute`, `topic_longest_answer`, `quiz_prompt_says_answer` ở chủ đề đã sửa; mã cũ không thêm dòng.
- [x] Mọi `multi_choice` dùng lời dặn chung.
- [x] Mỗi câu đổi vẫn khớp hình đang có, đúng khoa học, EN và VI cùng nghĩa.
- [x] Ticket có bảng trước/sau.
- [x] (Đợt còn lại) TTS, build, `check-pack` OK; tester PASS.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Phụ thuộc: SK-191 (`1ce8ee7`).
- **Đóng ticket (22/12):** `validate` 0 lỗi, 89 cảnh báo cũ (trước ticket 148), bốn mã quiz-lint hết; 53/53 câu `multi_choice` dùng lời dặn chung; Na đúng 27/67 bài (trước: 0). TTS thêm 297 clip en, 303 clip vi, 0 lỗi. Build 228 bài, `check-pack` OK.
- **Chưa làm:** chạy thử trên simulator hay máy thật; nghe lại các clip vi bị tự kiểm đánh dấu "máy nghe ra sai chữ"; chuyên môn duyệt các dữ kiện mới (ghi `[CẦN KIỂM]` trong bài).

## Thảo luận

**tester, vòng 3 (22/12, kiểm hẹp): PASS.** V1-V4 và các góp ý đã sửa đúng; EN và VI khớp; q3 vũ trụ chỉ còn một đáp án đúng; lời Na mới ở vũ trụ 3·q6 đúng khoa học và q5 trước nó không nói sẵn. So với bản vòng 2, ngoài các dòng trong danh sách không có chữ EN/VI nào khác trong Khởi động/Quiz đổi. `validate --min-app-version 0.5.0`: 0 lỗi, 89 cảnh báo cũ, không có mã quiz-lint. `images check`: lệch khung, ảnh nhỏ, ảnh lặp, `same_as` chết, thiếu khoá đều 0. Đã mở ảnh `read_p5` và `q1_polar_desert`: khớp alt và câu hỏi. → content-editor (không chặn): "Ghi chú cho hoạ sĩ" của `khi-hau-tren-trai-dat/05` dòng 673, 676, 680 còn ghi q6 dùng `read_p1` và từ `polar_desert` dùng `read_p5`; q6 và câu hỏi mở nay hiện `read_p5` liền nhau (chấp nhận theo lý do ở "Sửa sau vòng 2"). Chưa kiểm: simulator, TTS, build, `check-pack`.

## Đợt mẫu: trước và sau

Chủ đề `scientist/trai-dat-chuyen-dong`, 22/12, content-editor. Bản nháp do AI viết, chờ duyệt. Đã chạy `validate` (xem cuối ticket); chưa TTS, chưa build.

### Câu Na (q6)

Na đúng ở ba bài: 2, 6, 7. Na chưa đúng ở bốn bài: 1, 3, 4, 5.

| Bài | Trước (EN / VI) | Sau (EN / VI) | Đáp án | Lý do |
| --- | --- | --- | --- | --- |
| 1 | Under the crust there is a huge sea of liquid lava. / Dưới lớp vỏ là cả một biển dung nham lỏng khổng lồ. | Giữ nguyên | Chưa đúng | Lời đã không có chữ tuyệt đối, sai rõ |
| 2 | The continents have always been where they are now. They never move. / Các châu lục xưa nay vẫn nằm đúng chỗ bây giờ. Chúng không bao giờ di chuyển. | The ground under our school moves a little every year. / Mặt đất dưới trường mình năm nào cũng dịch đi một chút. | Đúng (đổi) | Bé phải áp ý mảng trôi vào chỗ mình đứng; không chép phần Đọc. `version` 2 |
| 3 | Mountains have always looked the same. They never grow or shrink. / Núi xưa nay vẫn trông như vậy. Núi không bao giờ cao lên hay thấp đi. | The Himalayas stopped growing a long time ago. / Dãy Hi-ma-lay-a đã thôi cao lên từ lâu lắm rồi. | Chưa đúng | Chuyển sang vế "cao thêm", vì q5 nói sẵn vế "thấp đi". `version` 2 |
| 4 | Volcanoes and earthquakes can pop up anywhere on Earth, just by chance. / ... xuất hiện ở bất cứ đâu trên Trái Đất, hoàn toàn ngẫu nhiên. | EN giữ / ... xuất hiện ở bất cứ đâu trên Trái Đất, do tình cờ thôi. | Chưa đúng | Chỉ bỏ "hoàn toàn" ở VI |
| 5 | Earthquakes come out of nowhere. Nothing builds up before one. / Động đất tự dưng xảy ra. Trước đó chẳng có gì tích lại cả. | The energy for an earthquake builds up in just a few seconds. / Năng lượng cho một trận động đất tích lại trong vài giây thôi. | Chưa đúng | Bỏ "Nothing"; bé phải tách vài giây trượt khỏi nhiều năm tích. `version` 2 |
| 6 | Crystals are rare gems. Ordinary rocks don't have any crystals. / Tinh thể là đá quý hiếm. Đá bình thường chẳng có tinh thể nào. | The pink, white and black specks in granite are crystals. / Những đốm hồng, trắng và đen trong đá hoa cương là tinh thể. | Đúng (đổi) | Khẳng định chắc về đá trong hình; bé nghĩ tinh thể là đá quý sẽ cãi. `version` 2 |
| 7 | Every rock goes round the cycle in the same order. / Hòn đá nào cũng đi quanh chu trình theo đúng một thứ tự. | The rock cycle has shortcuts, not just one loop. / Chu trình đá có đường tắt, không chỉ có một vòng. | Đúng (đổi) | Bé vừa ráp một vòng một chiều ở Chơi sẽ cãi. `version` 2 |

Gợi ý, giải thích và phản hồi của các câu đổi đã viết lại theo (câu Na đúng dùng `feedback_false`, câu Na chưa đúng dùng `feedback_true`).

### Câu khác

| Bài · câu | Trước (EN / VI) | Sau (EN / VI) | Lý do |
| --- | --- | --- | --- |
| 2 · q1 | (đúng) Earth's plates are still moving today. / Ngày nay các mảng của Trái Đất vẫn đang chuyển động. | (sai) The small animal in the fossils could swim across a wide ocean. / Con vật nhỏ trong hoá thạch có thể bơi qua đại dương rộng. | Câu cũ trùng ý, lộ lời Na mới ở q6. `version` 2 |
| 1 · q5 đáp án | They would slowly stop moving / Chúng sẽ dần dần ngừng chuyển động | They would slowly stop / Chúng sẽ dần dừng lại | Độ dài |
| 2 · w1 đáp án | Mantle rock that creeps slowly / Đá manti bò chậm | Hot mantle rock / Đá manti nóng | Độ dài |
| 2 · q5 đáp án | New sea floor forms at the ridge and spreads out / Đáy biển mới sinh ra ở sống núi rồi trải ra | Sea floor is spreading outwards / Đáy biển đang lan rộng ra | Độ dài |
| 2 · q5 lựa chọn sai | The sea floor never changes / Đáy biển không bao giờ thay đổi | The sea floor has stayed the same / Đáy biển từ trước tới nay vẫn vậy | Bỏ chữ tuyệt đối |
| 3 · w2 đáp án | They are pressed together over a long time / Chúng bị ép chặt vào nhau trong thời gian dài | They are squeezed for a long time / Chúng bị ép chặt suốt thời gian dài | Gọn hơn, giữ ý "thời gian dài" (luật 10); được để dài nhất |
| 3 · q2 đáp án | Sea floor rock was pushed up into mountains / Đá đáy biển bị đẩy lên thành núi | Plates pushed the sea floor up / Các mảng đẩy đáy biển lên cao | Độ dài |
| 3 · q5 đáp án | B is much older, so it has worn down longer / B già hơn nhiều, nên đã bị mòn lâu hơn | B is older, so it has worn down more / B già hơn, nên đã bị mòn nhiều hơn | Gọn hơn; vẫn để dài nhất |
| 3 · q5 lựa chọn sai | They were made that way and never change / Chúng sinh ra đã vậy và không đổi | Both formed with these shapes / Hai núi sinh ra đã vậy | Bỏ chữ tuyệt đối |
| 4 · w1 lựa chọn sai | ash / tro núi lửa | volcanic ash / tro núi lửa | Độ dài (đáp án "magma") |
| 4 · q1 lựa chọn sai | Only near the North and South Poles / Chỉ ở gần Bắc Cực và Nam Cực | Near the North and South Poles / Gần Bắc Cực và Nam Cực | Bỏ chữ tuyệt đối |
| 4 · q5 đáp án | An ocean plate is sinking under the land / Một mảng đại dương đang chìm xuống dưới đất liền | An ocean plate is sinking / Mảng đại dương đang chìm | Độ dài |
| 6 · q1 lựa chọn sai | Plastic / Nhựa | Plastic beads / Những hạt nhựa | Độ dài (khớp `image.alt`) |
| 7 · q4 đáp án | Layers settled one on top of another / Các lớp lắng chồng lên nhau | Layers settled one by one / Các lớp lần lượt lắng xuống | Độ dài |
| 7 · q5 đáp án | Lifted by plates, then uncovered by weather / Được mảng nâng lên, rồi thời tiết làm lộ ra | Lifted by plates, then uncovered / Được các mảng nâng lên, rồi lộ ra | Độ dài |
| 1 · q4, 2 · q3, 5 · q4, 7 · q3 | Pick all the right answers. / Chọn tất cả đáp án đúng. | Pick the right answer or answers. / Chọn đáp án đúng, có thể hơn một. | Luật 6 |
| 4 · q2, 6 · q3 | (VI) Em chọn đáp án đúng (có thể nhiều hơn một). | Chọn đáp án đúng, có thể hơn một. | Luật 6 |
| 1 · q4 | Which of these are solid? | Giữ câu cũ, chỉ đổi lời dặn (pm, 22/12) | Đã thử "Which of these are made of rock?" rồi trả lại: bài chưa dạy dung nham là đá (luật 7); câu cũ hỏi cùng ý chính nên luật 9 cho phép |
| 1 · q1 phản hồi manti | The mantle is rock, and it is almost all solid. / Lớp manti là đá, và gần như toàn ở thể rắn. | The mantle is made of rock, not metal. / Lớp manti làm từ đá, không phải kim loại. | Luật 9 |
| 3 · q3 | (đúng) The Himalayas are still rising today. / Ngày nay dãy Hi-ma-lay-a vẫn đang cao thêm. | (sai) Flat rock layers fold when two plates pull apart. / Các lớp đá phẳng uốn nếp khi hai mảng tách xa nhau. | Luật 9: câu cũ nói sẵn đáp án q6. Đổi ảnh q3 và q6 cho nhau. `version` 2 |
| 3 · q5 phản hồi "Both formed" | Mountains change. They grow, then rain, ice and wind wear them down. / Núi có thay đổi. Núi cao lên, rồi mưa, băng và gió bào mòn núi. | Mountain shapes change. Rain, ice and wind keep wearing them down. / Hình dáng núi có thay đổi. Mưa, băng và gió cứ bào mòn núi. | Luật 9 |
| 7 · q3 gợi ý | Think about the paths in the rock cycle, and how long they take. / Em nghĩ tới các con đường trong chu trình đá, và chúng mất bao lâu. | Think about what changes rock, and how long it takes. / Em nghĩ xem điều gì làm đá thay đổi, và việc đó mất bao lâu. | Luật 9: "paths" gợi ý lời Na |
| `TEMPLATE.md` · `multi_choice` | "Pick all the right answers." | "Pick the right answer or answers." | SK-192: lời cũ lộ số đáp án |

### Độ dài đáp án (`single_choice`, Khởi động và Quiz, 18 câu)

"Dài nhất" là đáp án đúng nhiều ký tự hơn hẳn mọi lựa chọn khác. Số trong ô: đáp án đúng / lựa chọn sai dài nhất, tính bằng ký tự EN (đếm tay).

| Câu | Trước EN | Sau EN | Trước VI dài nhất | Sau VI dài nhất |
| --- | --- | --- | --- | --- |
| 1 q1 | 26/22, dài nhất | 26/22, dài nhất | có | có |
| 1 q5 | 29/22, dài nhất | 22/22 | có | không |
| 2 w1 | 30/22, dài nhất | 15/22 | không | không |
| 2 q4 | 33/31, dài nhất | 33/31, dài nhất | có | có |
| 2 q5 | 48/34, dài nhất | 31/34 | có | không |
| 3 w2 | 42/30, dài nhất | 33/30, dài nhất | có | có |
| 3 q2 | 43/37, dài nhất | 30/37 | có | không |
| 3 q5 | 43/40, dài nhất | 36/35, dài nhất | có | có |
| 4 w1 | 5/4, dài nhất | 5/12 | không | không |
| 4 q1 | 17/35 | 17/30 | không | không |
| 4 q5 | 40/32, dài nhất | 25/32 | có | không |
| 5 q5 | 37/30, dài nhất | 37/30, dài nhất | không | không |
| 6 w2 | 6/9 | 6/9 | không | không |
| 6 q1 | 8/7, dài nhất | 8/13 | có | không |
| 6 q5 | 32/34 | 32/34 | không | không |
| 7 w3 | 24/27 | 24/27 | có | có |
| 7 q4 | 36/26, dài nhất | 25/26 | không | không |
| 7 q5 | 43/31, dài nhất | 32/31, dài nhất | có | không |
| **Tổng** | **14/18 (78%)** | **6/18 (33%)** | **11/18 (61%)** | **5/18 (28%)** |

Sau khi sửa, đáp án đúng ngắn nhất hẳn ở hai câu (4 q1, 4 q5), nên không tạo quy luật ngược "chọn câu ngắn nhất".

### Còn chưa chắc (sau vòng chốt)
- Luật 9 chưa đạt trọn ở bài 4 và 5: q1 bài 4 ("nơi các mảng gặp nhau") và q5 bài 5 ("năng lượng cứ tích thêm") chính là ý chính, nên nói sẵn điều ngược với lời Na. Muốn hết phải thay câu đó, cần hình lựa chọn mới.
- Bài 2: q4, q5 vẫn nói các mảng trôi; lời Na mới chỉ thêm một bước áp dụng. Bài 6: q5 cho biết trong đá có tinh thể to.
- Bài 1 q4 mới hỏi chất liệu (đá hay kim loại), không còn hỏi thể rắn.
- `_topic.md` › Misconceptions vẫn ghi câu ý sai như cũ (vẫn đúng là ý sai, không sửa).
- [CẦN KIỂM] bài 6: các hạt trong đá hoa cương đều là tinh thể.
- Kết quả `validate` ghi ở dưới là của bản trước vòng chốt; cần chạy lại.

### Kiểm đợt mẫu (phiên chính, 22/12)
- `validate` chủ đề mẫu: 0 lỗi; 15 → 8 cảnh báo. Hết `topic_na_balance`, `quiz_na_absolute`, `topic_longest_answer`; 8 dòng còn lại đều là `md_needs_check`.
- Đọc lại các câu Na và câu 2 · q1: khớp phần Đọc và hình đang dùng.
- Chưa qua tester, chưa có người chuyên môn duyệt.
- Đề xuất thêm cho đợt sau: lời Na đúng không dùng "can / có thể" (bé đoán được chiều); câu trước đó trong cùng quiz không được nêu sẵn ý của lời Na. Áp ngược cho bài 6, 7 (chữ "can") và bài 3 (q5 gợi q6).
- Duy duyệt mẫu 22/12 ("Sửa tiếp"), kèm việc sửa hai chỗ chưa ưng ở bài 3, 6, 7 trước.

## Đợt còn lại: trước và sau
Bảng từng chủ đề ở [`docs/backlog/SK-192-truoc-sau/`](SK-192-truoc-sau/), mỗi chủ đề một file.

## Tester vòng 1 (22/12)

**Kết luận: FAIL.** 6 lỗi chặn (T1–T6). Chưa TTS, chưa build cho tới khi sửa. Đường dẫn trong bảng tính từ `content/scientist/`.

### Đã chạy
- `node tools/content-cli/src/cli.ts validate content/scientist`: 0 lỗi, 310 cảnh báo, gồm 221 `format_not_rendered` (do app mặc định 0.1.0) và 89 cảnh báo khác (76 `md_needs_check`, 5 `rubric_lead_sentence`, 5 `rubric_term_ceiling`, 1 `age_words_en`, 1 `experiment_material_count`, 1 `play_message_long`). Không còn bốn mã quiz-lint.
- Script so HEAD với bản làm việc: `id`, `dok`, `misconception`, `format`, `speaker`, thứ tự câu, khoá lựa chọn, `correct` không đổi; Đọc, Chơi, Thí nghiệm, Câu hỏi mở không đổi (chỉ có `## Ghi chú cho hoạ sĩ` của `trai-dat-chuyen-dong/03` đổi theo việc đổi ảnh). Mọi câu đổi đáp án đúng/sai đều tăng `version`. Không câu `true_false` nào còn `feedback_*` ngược chiều.
- `multi_choice` ở Scientist: 53/53 dùng lời dặn chung. Tỉ lệ Na đúng mỗi chủ đề từ 1/3 đến 1/2. Lời Na đúng không có "can/may/some/có thể/một số".
- `TEMPLATE.md`: mục `multi_choice` (dòng 206) không tự mâu thuẫn.

### Lỗi chặn (sai khoa học, hoặc bé hiểu đúng vẫn chọn sai)

| Mã | File:dòng | Lỗi | Đề xuất thay (EN / VI) |
| --- | --- | --- | --- |
| T1 | `he-mat-troi-va-trong-luc/05-mat-trang-va-thuy-trieu.md:482` (q5) | "Sun and Moon pull together" · "cùng kéo" bỏ mất ý thẳng hàng. Hai bên lúc nào cũng cùng kéo, kể cả nửa tuần trăng; lúc trăng tròn hai bên kéo từ hai phía, nên "together" gây hiểu sai. Vi phạm luật 10. | "The Sun and Moon line up" / "Mặt Trời, Mặt Trăng thẳng hàng" |
| T2 | `lich-su-trai-dat-va-su-song/06-con-nguoi-xuat-hien.md:578` (q5) | "An evenly shaped stone" bỏ "cả hai mặt"; hòn cuội sông (lựa chọn sai) cũng có thể có hình đều. | "A neatly chipped stone" / "Hòn đá được đẽo gọn gàng" |
| T3 | `cac-vi-sao-va-vu-tru/02-sao-co-nhieu-mau.md:514` (q5) | "It is cooler than the Sun" bỏ "bề mặt". Màu chỉ cho biết nhiệt độ bề mặt; lõi sao đỏ khổng lồ nóng hơn lõi Mặt Trời. | "Its surface is cooler" / "Bề mặt nó nguội hơn" |
| T4 | `cac-vi-sao-va-vu-tru/03-chom-sao.md:554` (q3) | "Orion is high one evening in January. When will that happen again?": tối hôm sau Lạp Hộ vẫn ở cao, không lựa chọn nào đúng. | "One January evening, Orion is high. Then it slides west and hides. How long until it is back there at that hour?" / "Một tối tháng Một, chòm Lạp Hộ ở cao. Sau đó nó trượt về tây rồi khuất. Bao lâu nữa nó trở lại đúng chỗ ấy vào giờ ấy?" (tăng `version`) |
| T5 | `da-dang-su-song/02-dong-vat-co-xuong-song.md:585` (q6 `explanation_wrong`) | "A whale breathes air with lungs, so it is a mammal": thở bằng phổi không làm nên thú (chim, bò sát, ếch cũng có phổi). | "It is true. A whale feeds its calf milk, so it is a mammal, like a cow." / "Câu này đúng. Cá voi nuôi con bằng sữa, nên là thú như con bò." |
| T6 | `da-dang-su-song/02-dong-vat-co-xuong-song.md:570` (q6 lời Na) | "Closer family to a cow" hỏi quan hệ họ hàng, phần Đọc không dạy (luật 7); EN cũng không tự nhiên. | "A whale belongs in a group with cows, not with sharks." / "Cá voi được xếp chung nhóm với bò, không phải với cá mập." (sửa `explanation_correct` cho khớp nếu cần) |

### Lỗi (phải sửa trước khi đóng ticket)

| Mã | File:dòng | Lỗi | Đề xuất thay (EN / VI) |
| --- | --- | --- | --- |
| T7 | `he-mat-troi-va-trong-luc/06-to-va-xa-co-nao.md:754` (ảnh q6) | Na nói khoảng trống lớn hơn hành tinh rất nhiều (đúng), hình câu hỏi vẽ các hành tinh xếp sát nhau. Hình `true_false` app có hiện. | Đổi sang hình mô hình tỉ lệ (quả bóng và hạt ở hai đầu bể bơi, `read_p4`); `alt` "Ball and dot at opposite ends of a long pool" / lấy `alt` VI của hình đó |
| T8 | `trai-dat-dang-nong-len/06-nang-luong-tu-gio.md:547` (ảnh q6) | Lời Na nói biển khơi không có cây, hình là hàng cây nghiêng trong gió mạnh. | Đổi sang hình biển hoặc bãi trống đang có (`q5`); `alt` "An empty beach under the Sun" / lấy `alt` VI của hình đó |
| T9 | `vong-doi-va-sinh-san/05-hat-hay-canh.md:561` (ảnh q6) | Lời Na nói khoai tây mọc cây mới không cần hạt, hình là cây con mọc từ hạt. | Đổi sang ảnh củ khoai tây mọc mầm: "A potato with new shoots from its eyes" / "Củ khoai tây mọc mầm từ các mắt" |
| T10 | `khi-hau-tren-trai-dat/03-cac-doi-khi-hau.md:576` và `:567` (q6) | Hình núi lửa phủ tuyết còn lại từ câu cũ, không liên quan thị trấn ven biển. "on one latitude" không tự nhiên. | Hình một thị trấn ven biển. "A seaside town and an inland town just as far north have different winters." / giữ câu VI |
| T11 | `he-mat-troi-va-trong-luc/08-sao-hoa-co-su-song-khong.md:464` (q3) | VI "đá Sao Hoả hình thành khi bị ngập ướt" không thành câu tự nhiên; EN "formed when wet" cũng tối nghĩa. | Prompt: "Rovers found Mars rocks that formed in water. What does this show?" / "Xe tự hành thấy đá Sao Hoả hình thành trong nước. Điều này cho biết gì?"; đáp án: "Mars was once much wetter" / "Sao Hoả từng ướt hơn nhiều" |
| T12 | `he-mat-troi-va-trong-luc/08-sao-hoa-co-su-song-khong.md:582` (q5) | Câu hỏi "vì sao nước khó ở thể lỏng" nhưng cả `explanation_correct` lẫn `explanation_wrong` dừng ở "rất lạnh", không trả lời về nước. | "... So it is very cold, and water cannot stay liquid." / "... Nên nơi đó rất lạnh, nước khó ở thể lỏng." |
| T13 | `cac-vi-sao-va-vu-tru/07-hanh-tinh-quanh-sao-khac.md:581` (q4) | "Bright stars hide them" mất ý hành tinh mờ so với sao chủ; bé hiểu là sao che khuất hành tinh. | "Their star outshines them" / "Ánh sao chủ lấn át chúng" |
| T14 | `cac-vi-sao-va-vu-tru/07-hanh-tinh-quanh-sao-khac.md:638` (q5) | "Rocky, at a mild distance": bỏ "from its star" thì câu EN vô nghĩa. | "Rocky, not too close or far" / "Hành tinh đá, không gần cũng không xa" |
| T15 | `khi-hau-tren-trai-dat/05-sa-mac-hinh-thanh.md:430` (q4 Gobi) | "Little water reaches it" mất ý ở xa biển, gió mất nước dọc đường; gần như nói lại "khô". | "It is very far from the sea" / "Nơi đó ở rất xa biển" (sửa feedback cho khớp) |
| T16 | `vong-doi-va-sinh-san/07-di-xa-de-sinh-san.md:449` (q4) | "It finds much more food there" cho câu hỏi số nhiều "young salmon"; chỉ đáp án đúng dùng "It". | "They find more food there" / giữ VI |
| T17 | `di-truyen-va-thich-nghi/01-con-giong-bo-me.md:663` (q5) | EN "from one parent", VI "từ riêng cây mẹ": khác nghĩa. | "Each seed got features from its mother alone" / giữ VI |
| T18 | `lich-su-trai-dat-va-su-song/03-doc-lich-su-trong-lop-da.md:729` (q6) | EN "lived together" khác VI "sống cùng một thời" (sống chung và cùng thời là hai ý). | "The fossils in one cliff are animals from the same time." / giữ VI |
| T19 | `da-dang-su-song/07-khoa-phan-loai.md:733` (q6) | "Two keys... both work" / "Hai khoá..." không rõ hai khoá nào; bé không kiểm được. | "For these four leaves, there is more than one good key." / "Với bốn chiếc lá này, không chỉ có một khoá đúng." |
| T20 | `di-truyen-va-thich-nghi/03-dong-vat-thich-nghi.md:527` (q5 `q5_grow_thin`) | "has thick fur, so heat gets trapped at once" không giải thích vì sao gấu không mọc nhanh lông mỏng (luật 7). | "A bear does not get a new kind of coat just because it is hot." / "Gấu không đổi sang kiểu lông mới chỉ vì trời nóng." |
| T21 | `di-truyen-va-thich-nghi/05-mo-chim-tren-dao.md:515` (q5 `q5_shrink`) | Câu hỏi về sau trận mưa, phản hồi lại nói về hạn hán và không chỉ ra lý lẽ. | "Change happens over many generations, from parents to young." / "Thay đổi diễn ra qua nhiều đời, từ bố mẹ sang con." |
| T22 | `vong-doi-va-sinh-san/03-vong-doi-ech-va-con-trung.md:524` (q5, cả phản hồi chuồn chuồn và châu chấu) | Luật 9: "Dragonflies skip the pupa" nói gần nguyên văn điều làm lời Na q6 sai. | Cả hai phản hồi: "Only insects with four life stages make a pupa case." / "Chỉ côn trùng có bốn chặng mới để lại vỏ nhộng." |
| T23 | `khi-hau-tren-trai-dat/05-sa-mac-hinh-thanh.md:458` (q4) | Luật 9: "Hot or cold, a desert gets very little rain" là đúng điều làm lời Na q6 đúng. | "Heat does not explain it. Think about the wind's long trip." / "Nóng không phải là lý do. Em nghĩ tới chặng đường dài của gió." |
| T24 | `da-dang-su-song/08-tim-loai-moi.md:345` (q1) | Luật 9: q1 "Scientists still find new species every year" trùng nguyên văn `explanation_wrong` của q6. Ca sát ranh giữa "nguyên văn" và "cùng ý chính", pm chốt nếu không đồng ý. | q1: "New species are found only in the deep sea." / "Loài mới chỉ được tìm thấy ở biển sâu."; đáp án sai, tăng `version`, giải thích: "Rainforests and mountains hide new species too." / "Rừng mưa và núi cao cũng có loài mới." |

### Góp ý (không chặn)

| Mã | File:dòng | Góp ý (EN / VI) |
| --- | --- | --- |
| G1 | `cac-vi-sao-va-vu-tru/06-nam-anh-sang.md:381` | "from us" vẫn gợi "How far away": "A star's label says ten light-years. What does that number tell you?" / "Thẻ của một ngôi sao ghi 10 năm ánh sáng. Con số ấy cho em biết điều gì?" |
| G2 | `cac-vi-sao-va-vu-tru/03-chom-sao.md:658` | "Cups in one straight row" không trả lời được "What must stay the same": "Cups all the same distance" / "Mọi cốc cách em như nhau" |
| G3 | `cac-vi-sao-va-vu-tru/03-chom-sao.md:694` | Lời Na đúng gần chép phần Đọc (luật 10): "From Earth, Orion hides how far apart its stars are." / "Nhìn từ Trái Đất, chòm Lạp Hộ giấu mất chuyện sao nào xa, sao nào gần." |
| G4 | `khi-hau-tren-trai-dat/05-sa-mac-hinh-thanh.md:533`, `:542` | Gần chép phần Đọc; hình cồn cát cho câu về Nam Cực: "A land covered in thick ice is still very dry." / "Vùng đất phủ băng dày vẫn là nơi rất khô." |
| G5 | `lich-su-trai-dat-va-su-song/06-con-nguoi-xuat-hien.md:624` | Gần chép "Some lived at the same time as people like us": "Our kind had neighbours: other kinds of people." / "Loài người chúng ta từng có hàng xóm là loại người khác." |
| G6 | `vong-doi-va-sinh-san/07-di-xa-de-sinh-san.md:552` | "would have a poor chance" cụt: "would have little chance to survive" / giữ VI; `explanation_wrong`: "Na is right. The sea is too salty for the eggs and full of egg-eaters." |
| G7 | `vong-doi-va-sinh-san/03-vong-doi-ech-va-con-trung.md:563`, `:527` | VI "nằm trong một cái nhộng" gượng: "Chuồn chuồn non phải qua chặng nhộng rồi mới có cánh."; EN "young dragonfly/grasshopper" còn VI thiếu chữ "non" |
| G8 | `vong-doi-va-sinh-san/08-loai-de-it.md:503` | VI "Trứng lớn an toàn thành ếch" dễ đọc thành "trứng to": "Trứng đều an toàn lớn thành ếch" |
| G9 | `di-truyen-va-thich-nghi/02-di-truyen-hay-moi-truong.md:553` | "Hạt ... sẽ mọc thẳng": "Hạt của cây bị gió uốn cong, gieo nơi lặng gió, sẽ mọc thành cây thẳng." |
| G10 | `he-mat-troi-va-trong-luc/08-sao-hoa-co-su-song-khong.md:534` | Mất chữ "liquid": "Too hot for seas" / "Quá nóng, không giữ được nước lỏng" |
| G11 | `he-mat-troi-va-trong-luc/01-lam-sao-biet-trai-dat-tron.md:566` | "The shadow is curved every time" / giữ VI |
| G12 | `he-mat-troi-va-trong-luc/04-vi-sao-co-mua.md:714` | "Nửa phía nam ngả ra xa" |
| G13 | `da-dang-su-song/05-vi-sinh-vat.md:490` | VI bỏ "mỗi ngày" mà EN còn "each day" |
| G14 | `da-dang-su-song/06-xep-nhom-vi-sinh-vat.md:524` | "đất bạc màu dần" thay "đất nghèo dần" |
| G15 | `da-dang-su-song/08-tim-loai-moi.md:604` | Hình bướm trắng quen thuộc (có tên) cho câu "sinh vật chưa có tên": cân nhắc ảnh rừng rậm |
| G16 | `cac-vi-sao-va-vu-tru/05-thien-ha-va-vu-tru.md:433` | q3 "The Milky Way is just one" nói gần đúng điều làm lời Na q6 sai; lựa chọn Ngân Hà khiến khó tránh hẳn |
| G17 | `vong-doi-va-sinh-san/05-hat-hay-canh.md:410` | q3 khoai lang mọc mầm gần với lời Na q6 (khoai tây); cùng ý chính nên giữ được |
| G18 | `trai-dat-chuyen-dong/02-cac-mang-troi-cham.md:414` (mẫu đã duyệt) | "The small fossil animal" hơi lạ: "The small animal in the fossils" |
| G19 | `content/discoverer`, `content/explorer` | `TEMPLATE.md:206` nói "mọi câu" dùng lời dặn mới, nhưng 83 file ở hai nhóm này còn "Pick all the right answers." Ngoài phạm vi SK-192; ghi rõ phạm vi hoặc mở ticket |

### Chưa kiểm
- Chưa chạy trên simulator, chưa TTS, build, `check-pack`.
- Đọc phần Đọc bản EN; phần Đọc VI không đọc lại (không đổi trong diff).
- Chưa xem file ảnh, chỉ đối chiếu `image.alt` và `image.brief`. Chưa đối chiếu từng dòng bảng trước/sau trong `SK-192-truoc-sau/`.
- Câu đề xuất chưa chạy `validate`; sửa xong cần chạy lại (nhất là `topic_longest_answer`, `quiz_prompt_says_answer`).
- Các dòng `[CẦN KIỂM]` vẫn cần người chuyên môn.

## pm chốt sau vòng 1 (22/12)
- Sửa hết T1–T23. **T24:** giữ q1 (cùng ý chính, bé vẫn phải suy một bước), chỉ viết lại `explanation_wrong` của q6 để không trùng nguyên văn q1.
- Góp ý: làm G1–G14, G18. Không làm G16, G17 (cùng ý chính). G15 chỉ đổi khi có hình đang dùng trong bài hợp hơn.
- G19: `TEMPLATE.md` ghi rõ lời dặn chung áp cho bài mới và bài Scientist; Discoverer, Explorer đổi ở lượt sửa quiz của nhóm đó.
- Hình thay cho câu Na chỉ dùng lại hình đang có trong cùng bài, không lộ đáp án; không có hình nào hợp thì chọn hình trung tính trong bài.
- Câu tester đề xuất là gợi ý, content-editor được viết hay hơn, miễn giữ ý và chạy qua bốn luật quiz-lint.
- (phiên chính, vòng 2) Bảy câu Na hoặc câu quiz đổi hình: đã sửa `content/images/scientist/**.json` cho trỏ đúng hình mới (`same_as`); chỉ đổi `image.brief` trong bài thì app vẫn hiện hình cũ. Từ `arid` (khí hậu bài 5) giữ ảnh đồi cát.
- (phiên chính, vòng 2) Sửa thêm khi đọc lại: vũ trụ 3·q3 (EN nói rõ tính từ tối tháng Một), đa dạng 4·q5 lời giải thích (luật 9), vòng đời 5·q6 trả về khoai tây (câu dâu tây bị q5 nói sẵn).

## Tester vòng 2 (22/12)

**Kết luận: FAIL (hẹp).** Còn 1 lỗi chặn, 3 lỗi, mỗi lỗi sửa một đến hai dòng. Các mã còn lại đạt.

**Đã chạy**
- `validate content/scientist`: 0 lỗi, 310 cảnh báo (221 `format_not_rendered`, 89 cảnh báo cũ như vòng 1), không còn bốn mã quiz-lint.
- `images check content/images/scientist` (không tải, không ghi): 67 file, lệch khung 0, image_small 0, image_reused 0, same_as chết 0, thiếu khoá 0.
- So cấu trúc với HEAD: id, khoá lựa chọn, `dok`, `misconception`, Đọc, Chơi, Câu hỏi mở không đổi; câu đổi đáp án đã tăng `version`. Ngoài Khởi động/Quiz chỉ đổi "Ghi chú cho hoạ sĩ" và `image.brief` của từ `arid` (khí hậu 5).
- `multi_choice` 53/53 dùng lời dặn chung. Tỉ lệ Na đúng của 9 chủ đề trong khoảng 1/3 đến 1/2.
- Mở file ảnh thật của 7 câu đổi hình (8 ảnh) và hình `q5_distance`. `da-dang/08 q6` kiểm theo `arrange_living`: đạt (trung tính, alt khớp).
- Đạt: T1-T3, T5-T19, T21-T24; G1-G2, G5-G15, G18, G19 (T7 và T10 còn góp ý dưới).

**Lỗi chặn**
- **V1 (T4 chưa hết). `cac-vi-sao-va-vu-tru/03` q3, bản EN.** VI có "vào giờ ấy", EN không có. Tái hiện: đọc câu EN "... How long after that January evening is it high again?". Mong đợi: chỉ "After one year" đúng. Thực tế: không nói giờ nào thì ngay đêm sau, hoặc khoảng chín tháng sau (lúc khuya), Lạp Hộ lại ở cao. Thay:
  - EN: "On a January evening, Orion is high. At that hour, week by week, it sits farther west, then hides. When is it high at that hour again?"
  - VI: "Một tối tháng Một, chòm Lạp Hộ ở cao. Tuần này qua tuần khác, vào giờ ấy nó lệch dần về tây, rồi khuất. Bao lâu nữa thì vào giờ ấy nó lại ở cao?"

**Lỗi**
- **V2 (sinh ra khi sửa T20). `di-truyen-va-thich-nghi/03` q5, `q5_grow_thin` feedback.** "A bear is born with thick fur" sai: gấu Bắc Cực mới sinh chỉ có lớp lông rất mỏng (tester dựa trên hiểu biết chung, chưa mở nguồn). Thay: "A bear's coat comes from its parents. Hot days do not swap it." / "Bộ lông của gấu là do bố mẹ truyền cho. Trời nóng không đổi được nó."
- **V3. `khi-hau-tren-trai-dat/05` q6, hình `read_p1`.** Lời Na nói "lớp băng dày" nhưng ảnh dưới là thung lũng đá trơ trụi (McMurdo), không có băng dày; ảnh ghép đồi cát với châu Nam Cực cũng chính là hình của câu "sa mạc lớn nhất" trong Đọc, gợi ý đáp án. Mong đợi: hình có băng dày, không ghép cạnh sa mạc cát. Đề xuất: q6 `same_as learn.read.read_p5`, `open_response.open` `same_as learn.read.read_p1` (đổi chỗ, để `read_p5` không quá ba chỗ), sửa `image.brief` và alt theo; chạy lại `images check`.
- **V4. `trai-dat-dang-nong-len/06` q5, `q5_afternoon`.** "Wind starts where sunshine heats land": câu hỏi có "the Sun", chỉ đáp án đúng có "sunshine" (luật 5; lint không bắt). HEAD cũng có "Sun", bản vòng 1 đã bỏ, vòng này đưa lại. Thay: "Wind starts over warmed ground" / "Gió nổi lên từ đất nóng".

**Góp ý (không chặn)**
- `vong-doi/04` q5: `hint` "Two of these are true facts" sai số (ăn cỏ, ở hang, cơ thể to cần lâu hơn: ba ý đúng; lỗi đã có từ HEAD). Thay: "Some choices are true facts. Which one explains the time?" / "Có lựa chọn là điều có thật. Điều nào giải thích được thời gian?"
- `he-mat/03` q5: "Near the Sun, pulled harder" mất ý so sánh. Thay: "Nearer the Sun, pulled harder" / "Gần Mặt Trời hơn, bị kéo mạnh hơn".
- `he-mat/08` q4: EN "Too hot for seas" lệch VI "không giữ được nước lỏng". Có thể để VI "Quá nóng nên không có biển".
- `he-mat/06` q6: ảnh bể bơi (do tester đề xuất ở vòng 1) minh hoạ luôn ý "cách rất xa", gợi ý đáp án nhẹ. Chấp nhận được vì `hint` cũng dẫn tới đó.
- `khi-hau/03` q6: ba biểu đồ khí hậu không nói gì về ven biển hay xa biển, bé có thể cố đọc biểu đồ để trả lời. `explanation_correct` còn "one latitude can differ"; nên "so towns just as far north can differ".
- `khi-hau/02` w2: lựa chọn sai "just one single day" / "đúng một ngày duy nhất" cường điệu, dễ loại. Nên "The weather on one day" / "Thời tiết của một ngày".
- `cac/03` q6: không phải cặp sao trông sát nhau nào trong Lạp Hộ cũng cách xa (cụm Trapezium ở gần nhau). Có thể viết "The stars of Orion are not all equally far from us." / "Các sao của Lạp Hộ không cách ta xa bằng nhau."
- `SK-192-truoc-sau/da-dang-su-song.md` còn ghi ảnh rừng mưa `read_p1` cho 8 q6; nay là `arrange_living`.

**Chưa kiểm:** simulator, VoiceOver, TTS (chữ đã đổi nên giọng đọc cần làm lại), build, `check-pack`, mục `[CẦN KIỂM]`, từng dòng của 8 bảng trước/sau.

## Sửa sau vòng 2 (phiên chính, 22/12)
- V1, V2, V4 và góp ý: thay theo câu tester đề xuất. Vũ trụ 3·q6 viết khác đề xuất để tránh "all" và câu phủ định: "Orion looks flat, but its stars are spread deep into space." / "Chòm Lạp Hộ trông phẳng, nhưng các sao của nó rải sâu vào vũ trụ."
- V3: khí hậu 5·q6 dùng ảnh mặt băng `read_p5`. Không đổi câu hỏi mở sang `read_p1` như đề xuất, vì ảnh ghép 3:2 lệch khung 5:2; câu hỏi mở giữ `read_p5`. Thẻ từ `polar_desert` chuyển sang hình `q1_polar_desert` để ảnh không quá ba chỗ.
