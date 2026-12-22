# SK-192 · Trước và sau: Khí hậu trên Trái Đất

Chỉ sửa Khởi động và Quiz. Bản nháp AI, chờ duyệt. Chưa chạy validate.

## Câu Na

Na nói đúng: bài 2, 3, 5 (3/7). Na nói sai: bài 1, 4, 6, 7.

| Bài · câu | Trước | Sau | Lý do |
| --- | --- | --- | --- |
| 2 · q6 | EN: The equator is hot because it is closer to the Sun. VI: Xích đạo nóng vì nó ở gần Mặt Trời hơn. (Sai) | EN: The equator and the poles are about the same distance from the Sun. VI: Xích đạo và hai cực cách Mặt Trời gần như bằng nhau. (Đúng, v2) | Bé mang ý "xích đạo gần Mặt Trời hơn" sẽ cãi. Đổi cả gợi ý, hai giải thích, `feedback_false`. |
| 3 · q6 | EN: Places at the same distance from the equator always have the same climate. VI: Những nơi cách xích đạo bằng nhau thì luôn có khí hậu giống nhau. (Sai) | EN: A seaside town and an inland town just as far north have different winters. VI: Một thị trấn ven biển và một thị trấn xa biển cùng vĩ độ có mùa đông khác nhau. (Đúng, v2) | Bỏ "always"; bé nghĩ "cùng vĩ độ thì giống nhau" sẽ cãi. Đổi cả gợi ý, giải thích, feedback. Ảnh đổi sang `read_p4` (ba biểu đồ khí hậu) kèm alt (T10). |
| 4 · q6 | EN: A monsoon is just one big storm that passes by in a day. VI: Gió mùa chỉ là một cơn bão lớn đi qua trong một ngày. | EN: A monsoon is one big storm that passes by in a day. VI: Gió mùa là một cơn bão lớn đi qua trong một ngày. | Bỏ "just", "chỉ". |
| 5 · q6 | EN: Deserts are always hot and sandy. A cold place cannot be a desert. VI: Sa mạc lúc nào cũng nóng và đầy cát. Nơi lạnh không thể là sa mạc. (Sai) | EN: The thick ice of Antarctica sits in a desert. VI: Lớp băng dày ở châu Nam Cực nằm trong một sa mạc. (Đúng, v2) | Bỏ "always"; bé nghĩ sa mạc phải nóng sẽ cãi; không chép phần Đọc (G4). Đổi cả gợi ý, giải thích, feedback. Ảnh đổi sang `read_p1` kèm alt; ảnh đồi cát chuyển sang từ `arid`. |
| 6 · q6 | EN: The water in the sea stays in one place. Only the waves move. VI: Nước biển cứ ở yên một chỗ. Chỉ có sóng là chuyển động. | EN: Sea water stays in the same place, while waves travel across it. VI: Nước biển đứng yên một chỗ, còn sóng chạy lướt qua trên mặt. | Bỏ "Only", "Chỉ". Bỏ "Na is wrong." / "Na chưa đúng." ở `explanation_correct`. |
| 7 · q6 | EN: Hot places always have lots of plants and animals. Heat is all they need. VI: Nơi nóng thì lúc nào cũng nhiều cây cối và con vật. Chỉ cần nóng là đủ. | EN: Plants grow thick in a hot place, even a place without rain. VI: Nơi nóng thì cây mọc um tùm, kể cả khi nơi đó không có mưa. (vẫn Sai, v giữ 1) | Bỏ chữ tuyệt đối; lời sai rõ ràng. Giải thích cũ vẫn khớp. |

Bài 7 q6: ticket yêu cầu tăng `version` khi hỏi điều khác hoặc đổi đáp án; ở đây ý và đáp án giữ nguyên nên tôi không tăng.

## Lựa chọn và lệnh làm

| Bài · câu | Trước (EN / VI) | Sau (EN / VI) | Lý do |
| --- | --- | --- | --- |
| 1 · w2 đúng | Air that is moving / Không khí đang chuyển động | Air that is moving / Không khí di chuyển | VI đáp án đúng dài nhất. |
| 1 · w2 sai | Ánh sáng Mặt Trời | Ánh sáng từ Mặt Trời | Cân độ dài VI. |
| 2 · w2 đúng | The usual weather over many years / Kiểu thời tiết quen thuộc qua nhiều năm | The usual weather over many years (EN giữ) / Thời tiết quen thuộc qua nhiều năm | Giữ đủ ý "nhiều năm". |
| 2 · w2 sai | The weather right now / Thời tiết ngay lúc này | The weather on just one single day / Thời tiết của đúng một ngày duy nhất | Để đáp án đúng không dài nhất; feedback đổi theo. |
| 2 · q5 sai | Nothing would change / Không có gì thay đổi | The poles would stay the same / Hai cực vẫn lạnh như cũ | Bỏ chữ tuyệt đối. |
| 3 · q2 sai | Ice that never melts / Băng không bao giờ tan | Thick ice in summer / Mùa hè băng vẫn dày | Chữ tuyệt đối làm lộ sai; feedback đổi theo. |
| 3 · q2 sai | Hot days in every month / Tháng nào cũng có ngày nóng | Hot days in winter / Mùa đông vẫn nóng | Như trên; feedback đổi theo. |
| 4 · w2 đúng | It turns into cloud drops / Biến thành giọt nước trong mây | It forms clouds / Tạo thành mây | Dài nhất; `explanation_wrong` đổi theo. |
| 4 · w2 sai | It disappears forever / Biến mất mãi mãi | It disappears / Biến mất | Bỏ chữ tuyệt đối. |
| 4 · q5 sai | Nothing would change / Không có gì thay đổi | It would stay the same / Gió mùa vẫn như cũ | Bỏ chữ tuyệt đối. |
| 5 · q4 đúng | Winds lose their water before they get there / Gió mất hết hơi nước trước khi tới nơi | It is very far from the sea / Nơi đó ở rất xa biển | Giữ ý xa biển (T15). Phản hồi "nóng quanh năm": Heat does not explain it. Think about the wind's long trip. / Nóng không phải là lý do. Em nghĩ tới chặng đường dài của gió (T23). |
| 5 · q5 sai | It is just as wet everywhere / Chỗ nào cũng ẩm như nhau | The whole island is equally wet / Cả đảo ẩm như nhau | Bỏ chữ tuyệt đối. |
| 6 · q4 sai | Stay in the same place all year / Đứng yên một chỗ quanh năm | Stay in one place / Đứng yên một chỗ | Bỏ chữ tuyệt đối. |
| 7 · q4 sai | The same plants grow all the way up / Cùng một loại cây mọc suốt từ chân tới đỉnh | The plants stay the same as you climb / Lên cao, cây cối vẫn y như cũ | Bỏ chữ tuyệt đối. |
| Bài 2, 3, 4, 5, 6, 7 · `multi_choice` | Pick all the right answers. / Chọn tất cả đáp án đúng. (bài 4, 7: Pick the answer that is true. / Chọn đáp án đúng.) | Pick the right answer or answers. / Chọn đáp án đúng, có thể hơn một. | Luật chung. |

## Đáp án đúng dài nhất (`single_choice`, 18 câu)

Số ký tự: đáp án đúng / lựa chọn sai dài nhất. "Dài nhất" là đáp án đúng dài hơn mọi lựa chọn khác. Số đếm bằng tay, máy kiểm lại khi chạy validate.

| Câu | Trước EN | Sau EN | Trước VI | Sau VI |
| --- | --- | --- | --- | --- |
| 1 · w2 | 18/30 | 18/30 | 26/17 | 19/20 |
| 1 · q4 | 9/6 | 9/6 | 9/10 | 9/10 |
| 1 · q5 | 30/36 | 30/36 | 24/34 | 24/34 |
| 2 · w2 | 33/21 | 33/34 | 39/22 | 34/36 |
| 2 · q1 | 16/28 | 16/28 | 12/17 | 12/17 |
| 2 · q5 | 32/31 | 32/31 | 27/28 | 27/28 |
| 3 · w2 | 30/29 | 30/29 | 19/27 | 19/27 |
| 3 · q3 | 13/18 | 13/18 | 8/13 | 8/13 |
| 3 · q5 | 14/18 | 14/18 | 7/13 | 7/13 |
| 4 · w2 | 25/21 | 15/18 | 30/16 | 13/14 |
| 4 · q2 | 6/9 | 6/9 | 7/10 | 7/10 |
| 4 · q5 | 23/39 | 23/39 | 23/31 | 23/31 |
| 5 · q4 | 43/28 | 27/28 | 39/23 | 20/23 |
| 5 · q5 | 38/34 | 38/34 | 23/31 | 23/31 |
| 6 · q1 | 12/17 | 12/17 | 12/15 | 12/15 |
| 6 · q5 | 29/34 | 29/34 | 23/36 | 23/36 |
| 7 · w2 | 26/36 | 26/36 | 25/34 | 25/34 |
| 7 · q5 | 31/37 | 31/37 | 24/34 | 24/34 |
| Dài nhất | EN 7/18 (39%) | EN 4/18 (22%) | VI 4/18 | VI 0/18 |

## Còn chưa chắc

- Bài 3 q6: bài không có hình thị trấn ven biển nên dùng ba biểu đồ khí hậu làm hình trung tính. Có [CẦN KIỂM] trong bài về việc câu khẳng định không kèm "thường".
- Bài 5 q6: ảnh `read_p1` cho thấy thung lũng băng cạnh đồi cát, có thể gợi nhẹ đáp án. Không dùng `read_p5` vì câu hỏi mở đã hiện hình đó trong cùng lượt.
- Bài 1 q6 giữ nguyên.
- Chưa chạy validate.
