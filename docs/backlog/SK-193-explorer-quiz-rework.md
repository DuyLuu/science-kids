# SK-193 · Sửa quiz Explorer để bé phải nhìn và nghĩ, không đoán

Trạng thái: done (22/12) · Ngày: 2026-12-22 · Phụ trách: content-editor (phiên chính chạy validate, ảnh, TTS, build) · Tester: tester
Nguồn: [`docs/quiz-lint-2026-12-22.md`](../quiz-lint-2026-12-22.md), [`docs/content-review-2026-12-20.md`](../content-review-2026-12-20.md) mục 2, 3, 5.G; cách làm theo [SK-192](SK-192-scientist-quiz-rework.md). Duy: "Sửa quiz Explorer" 22/12.

## Mục tiêu
Bé 5–7 tuổi, chưa đọc được chữ, phải dựa vào điều vừa học và nhìn kỹ hình mới chọn đúng. Bản rà 20/12: khoảng 3/4 số câu Explorer đoán được khi chưa học.

## Số đo trước khi sửa (64 bài)
- 36 bài có hơn 2 câu đúng/sai trong Quiz.
- Trong 169 câu đúng/sai của Quiz, 95 câu đáp án "sai", 74 câu "đúng".
- 23 câu hỏi chứa chữ của đáp án, 18 câu trong đó là dạng "Which one is a cave?".

## Cách chạy
- **Đợt mẫu:** `explorer/cay-quanh-em` (7 bài). Lý do chọn: 21/42 câu Quiz là đúng/sai, 14 câu "sai"; có lựa chọn vô lý (xe đồ chơi, bi) và câu "Carrots are made in a factory". Đưa Duy bảng trước/sau rồi dừng chờ; chưa TTS, chưa build, chưa commit.
- **Đợt còn lại** (Duy duyệt mẫu xong): 9 chủ đề, 57 bài; từng chủ đề một, mỗi lúc một agent.

## Luật sửa
1. **Nhiều nhất 2 câu `true_false`** trong sáu câu Quiz. Câu thừa đổi sang `single_choice` ba hình (hoặc `order_sequence` khi bài có một trình tự thật và chưa có câu xếp). Khởi động giữ dạng, chỉ sửa câu lộ đáp án.
2. **Đáp án đúng/sai cân bằng:** trong mỗi chủ đề, tính riêng các câu `true_false` của Quiz, "đúng" chiếm 40–60%. Câu "đúng" là điều bé mang ý sai sẽ cãi, không phải điều hiển nhiên.
3. **Câu 6 (quan niệm sai):** không bài nào cũng là đúng/sai với đáp án "sai". Ưu tiên câu ba hình mà bé mang quan niệm sai sẽ chọn nhầm hình. Ví dụ quan niệm "cây to không mọc từ hạt": "Which one grew from a seed?" không dùng được nếu cả ba đều đúng; phải có đúng một đáp án. Giữ `misconception`.
4. **Bỏ chữ lộ đáp án** ở câu "sai": only, every, always, never, forever, all, best · chỉ, mọi, luôn, mãi, tất cả, lúc nào cũng.
5. **Lựa chọn sai gần đúng:** cùng loại với đáp án hoặc là ý sai thật của trẻ (củ với quả, thân với rễ, nụ với quả non). Bỏ đồ khác loại hẳn (xe đồ chơi, bi). Vẫn phải phân biệt được bằng mắt (luật 7 của "Luật soạn câu Explorer").
6. **Dạng "Which one is a X?"** được giữ khi X là từ mới của bài và hai lựa chọn sai gần đúng. Mỗi bài nhiều nhất một câu dạng này. Ngoài ra câu hỏi không chứa chữ của đáp án.
7. **Mỗi bài ít nhất hai câu bắt bé dùng ý vừa học vào vật chưa gặp trong bài**, ví dụ hình một cây khác, một loại rau khác. Vật mới phải nhìn hình là thấy dấu hiệu bài đã dạy.
8. **Chỉ hỏi điều app có đọc cho bé nghe:** câu chính (`sentence`), `fact`, từ mới, màn Chơi. Không hỏi điều chỉ nằm trong `examples`.
9. **Phản hồi chỉ ra dấu hiệu nhìn thấy được**, để bé tự nhận ra lần sau. "The answer is the mango. It has a seed inside." tốt hơn "It is a fruit.".
10. **Câu trước không nói sẵn câu sau** (cách hiểu như luật 9 của SK-192), và không hai câu nào trong bài hỏi cùng một điều.
11. Giữ mọi luật Explorer trong `content/TEMPLATE.md`: câu EN ≤ 8 từ, không phủ định trong câu hỏi, mọi lựa chọn có hình, một ảnh hiện nhiều nhất hai lần, ảnh không vừa là lựa chọn vừa là thẻ, DOK 1-1-1-2-2-2, câu đầu DOK 1.

**Thêm sau mẫu (Duy duyệt mẫu 22/12, "Sửa tiếp 57 bài"):**

12. **Ảnh phải cho thấy điều câu hỏi nói.** Hỏi "thân to" thì ảnh phải thấy thân; hỏi lá thì ảnh phải thấy lá. Bé không nhận ra vật trong ảnh thì bỏ ảnh đó.
13. **Đáp án phải là một điều cãi không được.** Thử từng lựa chọn sai: có bé nào nói "cái này cũng đúng" mà có lý không? Ví dụ băng cũng là nước; lá bàng cũng khá dài và rộng.
14. **Câu đúng/sai đáp án "đúng"** phải khiến bé mang ý sai muốn cãi ("Cái cây to này ngày xưa là một hạt nhỏ."). Không chép nguyên câu Học, không viết điều hiển nhiên có "can / có thể".
15. **Phản hồi và giải thích của câu trước cũng không hé câu sau.** "Look closely." không phải lời giải thích; nêu dấu hiệu nhìn thấy.
16. **EN và VI của phản hồi nói cùng một điều**, không bên nào thêm ý.
17. **`image.alt` của đáp án đúng** không lặp chữ của câu hỏi mà alt lựa chọn sai không có (mã `choice_alt_reveals_prompt`).

## Ảnh
- Dùng lại ảnh đã có trong kho, không tìm ảnh mới trong đợt mẫu. Đổi `image.*` trong bài thì đổi luôn `content/images/explorer/<chủ đề>/<bài>.json` (`same_as`), hai nơi phải khớp.
- Thiếu ảnh thì đổi câu cho vừa ảnh có sẵn; không được nữa thì ghi vào Thảo luận.

## Ngoài phạm vi
Học, Chơi, từ mới, phần thưởng, ảnh mới, Discoverer, số câu mỗi bài.

## Tiêu chí nghiệm thu (tính cho từng đợt)
- [x] `validate`: 0 lỗi; hết `quiz_true_false_count` ở chủ đề đã sửa; mã cũ không thêm dòng; `quiz_prompt_says_answer` chỉ còn ở câu dạng luật 6.
- [x] `images check` các file hình đã đổi: 0 lệch khung, 0 ảnh nhỏ, 0 ảnh lặp, 0 khoá chết.
- [x] Câu đúng/sai của Quiz: "đúng" 40–60% trong mỗi chủ đề; không câu "sai" nào có chữ ở luật 4.
- [x] Mở ảnh từng lựa chọn: đúng một đáp án đúng, EN và VI cùng nghĩa, đúng khoa học.
- [x] Ticket có bảng trước/sau; `_topic.md` (`q5`, `q6`, ghi chú misconception) khớp bài.
- [x] (Đợt còn lại) TTS, build, `check-pack` OK; tester PASS.
- Ghi chú khi nghiệm thu: một câu "sai" giữ chữ "only" (`chuoi-thuc-an` bài 4 q6, có lý do ở dưới); ảnh dùng lại giữa Học, Chơi và Quiz tăng từ 145 lên 157 chỗ báo, trong Khởi động cộng Quiz vẫn không quá hai lần. TTS thêm 735 clip en, 744 clip vi; build 228 bài, `check-pack` OK. Chưa mở trên app, chưa nghe bằng tai.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Phụ thuộc: SK-191 (`1ce8ee7`), SK-192 (`9240768`).
- (22/12, phiên chính) Làm mẫu trước vì cách sửa khác Scientist: ở đây đổi cả dạng câu, không chỉ đổi chữ.

## Thảo luận

content-editor (22/12, đợt mẫu; chưa chạy validate, chưa mở ảnh vì không có Bash):

- → phiên chính: cần chạy `validate` và máy kiểm ảnh. Rủi ro cao nhất là khung ảnh: nhiều lựa chọn mới `same_as` ảnh vuông hoặc 4:3 sang thẻ ba hình (bài 1 q1, q3, q5, q6; bài 2 q1, w2; bài 6 q2, q3; bài 7 q4, q5, q6). Một số chỗ trỏ sang ảnh đã cắt khung hai lựa chọn.
- → phiên chính: mở ảnh kiểm ba điều. `arrange_young` (bài 1 q5) phải thấy hạt còn dính ở gốc cây. `rau-qua .../q6.q6_carrots` chuyển từ `q6` cũ, khung cắt 5:2 do tôi đặt, chưa xem. `tray_rice`, `w1_lotus`, hoa bí (bài 6 q2) phải thấy rõ dáng lá.
- Sửa thêm một lỗi ảnh có sẵn: bài 5 q1 hỏi cà chua nhưng JSON còn trỏ ổ trứng của câu cũ.
- → pm: quy tắc "q6 nên là câu ba hình" chỉ làm được ở bài 1, 5, 7. Bài 2, 3, 4 giữ đúng/sai vì không có ảnh úng nước, ảnh "cây không phải cây" hay chuỗi đổi theo thời gian mà không lộ q4. Bài 6 q6 đổi sang câu Đúng "Leaves can have very different shapes."
- → pm: luật 7 (hai câu áp sang vật chưa gặp) làm chưa trọn ở bài 2 (chỉ q1 dùng tảng băng, sỏi) và bài 4 (q3, q5 vẫn dùng ảnh đã gặp), do kho ảnh thiếu cây héo, cây trong tối khác.
- → pm: bài 1 q5 (cây xoài non mọc từ hạt) hé một phần đáp án q6 (cây xoài bắt đầu từ hạt). Bài 6 q3 lấy ý từ câu học "A banana leaf has a long, wide shape." nên khá dễ.
- Ghi nhận khi đọc file: ở bài 3 chỉ q6 gắn `misconception`, q5 không gắn. Không có gì phải sửa về `misconception_items`.
- Bài 7 q5 bỏ ý "hoa nhiều màu" (chỉ cần khớp màu), hỏi "quả giữ hạt" theo lời kết phần Chơi. Ý màu còn ở q1, q3. Nếu PM muốn giữ ý chính hai ở Quiz bằng câu DOK hai thì cần ảnh mới.
- Chưa cập nhật: ghi chú hoạ sĩ, ghi chú dev ở cuối từng bài và các đoạn kể ảnh dùng lại trong `_topic.md` (máy không đọc). Đề xuất dọn một lượt sau khi chốt mẫu.
- Câu mới hoặc đổi chữ cần sinh lại `tts`.
- [CẦN KIỂM] Dương xỉ không có hoa; lúa và cải có hoa (bài 7 q6).

content-editor (22/12, lượt sửa 2; chưa chạy validate, chưa mở ảnh). Các dòng trên là của lượt 1, chỗ khác nhau thì theo lượt 2 và bảng dưới.

- Bài 1 q2: lựa chọn thứ ba là đồi cát (kho không có ảnh đất khung ngang). Tia nắng chuyển mục ảnh từ bài 2 sang bài 1 `q2.q2_light`.
- → phiên chính: mở ảnh các thẻ mới: cây bàng cắt 5:2 (bài 3 `q2.q2_tree`, bài 1 q5), đồi cát, cây mầm (lá mầm có ngắn thật không, bài 6 q2), lá đỏ khung 4:3 đặt vào thẻ 5:2 (bài 7 q4).
- → pm: bài 6 q3, lá bàng và lá phượng cũng khá dài và rộng; lá chuối đúng nhất nhờ cỡ trong ảnh, cần xem bé có cãi được không.
- → pm: bài 6 `feedback_true` của q4 ("A coconut leaf splits into long strips.") hé đáp án q6 mới. Đề xuất đổi câu đó ở lượt sau.
- [CẦN KIỂM] Hạt hút nước trước khi nảy mầm (bài 1 q2); hoa hướng dương non xoay theo Mặt Trời, hoa già thì thôi (bài 7 q2).

**phiên chính (22/12, sau lượt 2):** đã mở ảnh các thẻ mới. Thẻ cây bàng (bài 1 q5, bài 3 q2) dùng chung ảnh câu q6 bài 3 thay cho bản cắt 5:2 chưa có trong kho; trứng (bài 5 q6) đổi sang ảnh khung ngang. Bài 6 q3 hỏi "dài nhất" vì lá bàng cũng khá dài và rộng; phản hồi bài 6 q4 không còn hé câu q6; giải thích bài 2 q1 nêu đủ ấm, nước, nắng. `validate` 0 lỗi, không có dòng cảnh báo mới; `images check` 0 lệch khung.

## Đợt còn lại (9 chủ đề, 57 bài)

Bảng trước/sau từng câu: thư mục [`SK-193-truoc-sau/`](SK-193-truoc-sau/). Câu chỉ đổi chỗ (q2 với q3, q1 với q2) cũng nằm trong bảng.

| Chủ đề | Câu đổi | Đúng / Sai trong Quiz |
| --- | --- | --- |
| nui-song-va-bien | 20 | 7 / 5 |
| bau-troi-ngay-va-dem | 20 | 6 / 6 |
| lon-len | 19 | 7 / 5 |
| noi-song-tren-trai-dat | 19 | 7 / 9 |
| goi-ten-va-nhom-dong-vat | 10 | 8 / 6 |
| sinh-vat-song-o-dau | 8 | 6 / 7 |
| chuoi-thuc-an | 1 | 4 / 4 |
| thoi-tiet-va-cac-mua | 26 | 7 / 5 |
| co-the-cua-em | 15 | 7 / 5 |

**Quyết định đã ghi (phiên chính, 22/12):**
- Phần lớn q6 vẫn là đúng/sai: kho ảnh thiếu bộ ba hình kiểm đúng quan niệm sai mà chỉ có một đáp án. Bù lại đáp án "đúng" và "sai" xen nhau.
- Khoá ảnh gốc bị bỏ mà bài khác còn trỏ tới thì chuyển mục ảnh sang bài đang dùng, không mất giấy phép và nguồn.
- Vài bài đảo hai câu liền nhau để hai bài kề nhau không cùng dãy dạng câu.
- Câu chỉ còn hai lựa chọn được giữ khi kho không có hình thứ ba hợp.

- **Tester vòng 1 (22/12): FAIL, 17 mục phải sửa.** Đã sửa cả 17, trừ hai ngoại lệ giữ có lý do:
  - `cay-quanh-em` bài 7 q6 "Which plant makes no flowers?" còn chữ "no": thuộc đợt mẫu Duy đã duyệt, đổi thì mất ý sai cần kiểm.
  - `chuoi-thuc-an` bài 4 q6 "A frog eats only grasshoppers." còn chữ "only": câu cũ, "chỉ ăn một món" chính là ý sai cần kiểm.
- **Tester vòng 2 (22/12): FAIL, 3 câu** (lon-len bài 6 q6, nui-song bài 4 q5, noi-song bài 5 q6); đã sửa cả ba và năm góp ý nhỏ.
- **Tester vòng 3 (22/12): PASS.** Ba góp ý một dòng đã sửa.
- Ảnh mưa ở các câu Quiz đổi từ căn nhà gỗ (hạt trắng, trông như tuyết) sang đường phố mưa to và mái nhà. Ô Học của bài 1 vẫn dùng ảnh căn nhà gỗ (ngoài phạm vi ticket).
- `image_reused` loại `places_in_lesson` tăng từ 145 lên 157: ảnh dùng lại giữa Học, Chơi và Quiz. Không ảnh nào hiện quá hai lần trong Khởi động cộng Quiz, không ảnh nào vừa là lựa chọn vừa là thẻ.
- Bảng Đúng/Sai và Khung Quiz trong `_topic.md` sinh lại từ file bài.

**[CẦN KIỂM] (chờ chuyên môn, không chặn ticket):**
- Trên mình dơi có lông mao; kiến cần nước và không khí như mèo (goi-ten bài 2 q5, lon-len bài 6 q6).
- Gà mẹ không mổ vỏ giúp con (lon-len, bài 3); một số gà mẹ đôi khi có mổ.
- Lông dưới bàn chân cáo Bắc Cực; lạc đà đi xa không cần nước (noi-song-tren-trai-dat).
- Trăng lưỡi liềm "trông thấp, rồi cao" (bau-troi-ngay-va-dem, bài 3 q6).
- Đá viên gần như không có mùi (co-the-cua-em, bài 6 q1).
- Trời mưa giúp ốc sên không bị khô; cây đào hỏng rễ khi quá nhiều nước (thoi-tiet-va-cac-mua, bài 6 q1, bài 4 q1).
- Vịt rỉa dầu lên lông để lông khô (goi-ten-va-nhom-dong-vat, bài 3 q3; lấy từ `fact` có sẵn).

## Đợt mẫu: trước và sau

Ký hiệu: Đ là Đúng, S là Sai. Lựa chọn đúng in đậm. Chỉ liệt kê câu có đổi.

### Bài 1 · cay-moc-len-tu-hat

| Câu | Trước | Sau | Vì sao đổi |
| --- | --- | --- | --- |
| w1 | A young plant stays small forever. · Cây non cứ bé mãi, không lớn lên. (S) | A young plant grows bigger. · Cây non sẽ lớn dần lên. (Đ) | "forever" lộ đáp án |
| q1 | Which one is a seed? (lá, **đậu xanh**, hoa sen) | Cùng câu (lá, **đậu xanh**, viên sỏi) | Lựa chọn sai gần đúng hơn |
| q2 | Seeds come in many sizes. · Hạt có nhiều cỡ khác nhau. (Đ) | What does a seed soak up first? · Hạt hút gì vào trước rồi mới nảy mầm? (ánh nắng, **nước**, cát) | Câu Đúng cũ không ai cãi |
| q3 | The shoot grows down into the soil. · Mầm đâm xuống đất. (S) | Which part grows down into the soil? · Phần nào của cây đâm xuống đất? (thân cây, **rễ**, hoa) | Câu cũ làm sẵn đáp án q4 |
| q5 | A mango seed grows into what? (lúa, **cây xoài**, sen) | Which one just came out of a seed? · Hình nào là cây vừa mọc ra từ hạt? (nụ hoa, **cây mầm**, cây to) | Áp sang vật mới; câu cũ làm sẵn đáp án q6 |
| q6 | Only small plants grow from seeds. (S) | This big tree was once a small seed. · Cái cây to này ngày xưa là một hạt nhỏ. (Đ) | Bỏ "Only" |

### Bài 2 · cay-can-gi-de-lon

| Câu | Trước | Sau | Vì sao đổi |
| --- | --- | --- | --- |
| w2 | Which one can grow into a plant? (bi thuỷ tinh, **đậu xanh**) | Cùng câu (viên sỏi, **đậu xanh**) | Bi thuỷ tinh vô lý |
| q1 | Which one do plants need to grow? (ô tô đồ chơi, **ánh sáng**, bóng cao su) | Where will a bean plant grow best? · Trồng cây đậu ở đâu thì cây lớn tốt nhất? (băng, **cánh đồng**, sa mạc) | Bỏ đồ chơi; băng cũng là nước nên cãi được |
| q2 | Plants grow best in the dark. (S) | A plant with light still needs water. · Cây có nắng rồi vẫn cần nước. (Đ) | "best"; cân đúng, sai |

### Bài 3 · cay-to-re-than-canh-la

| Câu | Trước | Sau | Vì sao đổi |
| --- | --- | --- | --- |
| q2 | Bark covers a tree trunk. · Vỏ cây bọc quanh thân cây. (Đ) | Which one has a thick trunk? · Cái nào có thân to và chắc? (cây lúa, **cây bàng**, hoa sen) | Câu cũ quá dễ; áp sang cây mới |
| q3 | Branches grow out of the roots. (S) | Branches grow out of the trunk. · Cành cây mọc ra từ thân cây. (Đ) | Cân đúng, sai; tránh trùng dãy với bài 2 |

### Bài 4 · cay-co-hoa-re-than-la-hoa

| Câu | Trước | Sau | Vì sao đổi |
| --- | --- | --- | --- |
| q2 | A stem holds up the flowers. (Đ) | A flowering plant also has roots. · Cây có hoa thì cũng có rễ. (Đ) | Câu cũ làm sẵn đáp án q5 |
| q3 | Which one is a bud? · Cái nào là nụ hoa? (hoa mười giờ, xoài xanh, **nụ bí**) | Which one will open into a flower? · Cái nào sẽ nở thành bông hoa? (lựa chọn giữ nguyên) | Bỏ khớp chữ; một bài chỉ một câu "Which one is a..." |
| q6 | A plant looks the same all year. (S) | A flowering plant looks the same next month. · Tháng sau, cây hoa trông vẫn y như cũ. (S) | Bỏ "all" |

### Bài 5 · rau-qua-ta-an

| Câu | Trước | Sau | Vì sao đổi |
| --- | --- | --- | --- |
| q5 | Which one is a fruit from a flower? (cà rốt, **xoài xanh**, rau cải) | Which food was a flower first? · Món nào lúc đầu là một bông hoa? (lựa chọn giữ nguyên) | Câu cũ lộ vì chỉ xoài là quả |
| q6 | Carrots are made in a factory. (S) | Which food comes from a plant? · Món ăn nào có từ cây? (trứng, **súp lơ**, con cá) | Ý sai cũ vô lý |

### Bài 6 · la-cay-nhieu-hinh-nhieu-co

| Câu | Trước | Sau | Vì sao đổi |
| --- | --- | --- | --- |
| q2 | Flame tree leaves are made of tiny leaves. (Đ) | Which plant has long, thin leaves? · Cây nào có lá dài và hẹp? (cải bẹ, **lúa**, cây mầm) | Câu cũ chép câu học; áp sang cây mới |
| q3 | A banana leaf is small and round. (S) | Which leaf is the longest? · Chiếc lá nào dài nhất? (lá bàng, **lá chuối**, lá phượng) | Bớt câu đúng/sai |
| q6 | Every leaf has the same shape. (S) | These long strips are part of a leaf. · Những dải dài này là một phần của chiếc lá. (Đ) | Bỏ "Every"; người hiểu sai sẽ chọn Sai |

### Bài 7 · hoa-nhieu-mau-nhieu-hinh

| Câu | Trước | Sau | Vì sao đổi |
| --- | --- | --- | --- |
| w1 | Which leaf has lots of tiny leaves? (lá chuối, **lá phượng**) | Which leaves look like flame tree leaves? · Lá nào trông giống lá phượng? (lá chuối, **lá trinh nữ**) | Bỏ khớp chữ |
| q2 | A sunflower is round, like the Sun. (Đ) | Young sunflowers turn to follow the Sun. · Hoa hướng dương non xoay theo Mặt Trời. (Đ) | Câu cũ chép nguyên câu học |
| q4 | Which flower is pink, like peach blossoms? (hoa phượng, **sen**, hướng dương) | Which one has petals? · Cái nào có cánh hoa? (lá đỏ, **hoa dâm bụt**, lá dừa) | Chỉ cần khớp màu |
| q5 | Which picture shows flowers of many colours? (hoa bí, dâm bụt, **luống hoa**) | Which one holds seeds inside? · Cái nào có hạt ở bên trong? (lá chuối, **xoài xanh**, rễ cây) | Chỉ cần khớp màu |
| q6 | Every plant has flowers. (S) | Which plant makes no flowers? · Cây nào không ra hoa? (lúa, **dương xỉ**, súp lơ) | Bỏ "Every", đổi sang ba hình |

### Số đếm cuối (Quiz)

| Bài | Số câu `true_false` | Đúng | Sai |
| --- | --- | --- | --- |
| 1 | 2 | q4, q6 | (không) |
| 2 | 2 | q2 | q6 |
| 3 | 2 | q3 | q6 |
| 4 | 2 | q2 | q6 |
| 5 | 2 | q2 | q1 |
| 6 | 2 | q6 | q4 |
| 7 | 2 | q2 | q3 |
| Cả chủ đề | 14 (trước 21) | 8 (57%) | 6 |
