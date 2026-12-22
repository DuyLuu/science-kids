# SK-192 · Trước và sau · Hệ Mặt Trời và trọng lực

Nháp AI, chờ người duyệt. Số ký tự đếm tay; chưa chạy `validate`.

## Câu Na

Na nói đúng: bài 2, 3, 6 (3 trên 8). Bài 1, 4, 5, 7, 8 Na nói sai.

| Bài · câu | Trước (EN / VI) | Sau (EN / VI) | Lý do |
| --- | --- | --- | --- |
| 2 · q6 (sai thành đúng, v2) | Astronauts float in the space station because there is no gravity in space. / Phi hành gia lơ lửng trong trạm vũ trụ vì ngoài vũ trụ không có trọng lực. | Earth's gravity still pulls on astronauts floating in the space station. / Phi hành gia đang lơ lửng trên trạm vũ trụ vẫn bị Trái Đất kéo. | Na đúng; sửa `explanation_wrong`, `feedback_false` |
| 3 · q6 (sai thành đúng, v2) | The Sun pulls on Earth, but Earth does not pull on the Sun. / Mặt Trời kéo Trái Đất, nhưng Trái Đất không kéo Mặt Trời. | The giant Sun feels a pull from little Earth. / Mặt Trời khổng lồ cũng bị Trái Đất bé nhỏ kéo. | Na đúng, không chép câu Đọc |
| 5 · q6 (sai) | The Moon pulls only our side, so there is one high tide a day. / Mặt Trăng chỉ kéo phía bên mình, nên mỗi ngày chỉ có một lần triều lên. | The Moon cannot pull the far side, so one high tide comes daily. / Mặt Trăng không kéo tới phía bên kia, nên mỗi ngày triều lên một lần. | Bỏ chữ tuyệt đối, sai rõ |
| 6 · q6 (sai thành đúng, v2) | The planets are close together, just like in my book. / Các hành tinh ở gần nhau, y như trong sách của tớ. | The gaps between planets are far bigger than the planets. / Khoảng trống giữa các hành tinh lớn hơn chính chúng rất nhiều. | Na đúng; sửa `explanation_wrong`, `feedback_false`; ảnh câu dùng lại `read_p4` (T7) |
| 8 · q6 (sai) | Mars is a dry desert, so there is no water on Mars at all. / Sao Hoả là sa mạc khô, nên trên Sao Hoả không có chút nước nào. | Mars is a dry desert, so it has no water. / Sao Hoả là sa mạc khô, nên nơi đó không có nước. | Bỏ chữ tuyệt đối |

## Nhãn, câu hỏi và chỉ dẫn

| Bài · câu | Trước (EN / VI) | Sau (EN / VI) | Lý do |
| --- | --- | --- | --- |
| 1 · q3; 4 · q3; 5 · q2; 8 · q2 (`instruction`) | Pick all the right answers. / Chọn tất cả đáp án đúng. | Pick the right answer or answers. / Chọn đáp án đúng, có thể hơn một. | Một chỉ dẫn chung |
| 3 · q3 (`instruction.vi`) | Em chọn đáp án đúng (có thể nhiều hơn một). | Chọn đáp án đúng, có thể hơn một. | Thống nhất |
| 1 · q4 | Stars they never saw at home; No stars at all | Stars new to them / Những vì sao lạ với họ; A sky with no stars / Bầu trời không có sao | Độ dài, bỏ chữ tuyệt đối |
| 1 · q5 | Earth's shadow is curved in every eclipse; The Moon itself is round | The shadow is curved every time / Lần nào mép bóng cũng cong; The Moon itself is round like a ball / Bản thân Mặt Trăng tròn như quả bóng | Độ dài |
| 2 · q3 | Towards the centre of Earth / Về phía tâm Trái Đất | To Earth's centre / Về tâm Trái Đất | Độ dài |
| 2 · q5 | They land at the same time | They land together / (VI giữ) | Độ dài |
| 3 · q2 | Its speed and the Sun's pull / Tốc độ của nó và lực kéo của Mặt Trời | Giữ nguyên | Đáp án cần đủ hai ý |
| 3 · q5 | It is closer, where the Sun pulls harder | Near the Sun, pulled harder / Gần Mặt Trời, bị kéo mạnh hơn | Độ dài |
| 4 · q4 | A rainy season and a dry season | Rainy and dry seasons / (VI giữ) | Độ dài |
| 4 · q5 | The southern half leans away from the Sun | The south leans away from the Sun / Nửa phía nam ngả ra xa Mặt Trời | Độ dài, G12 |
| 5 · q3 | In about half a day / six hours / one day / one month | Half a day later; About six hours later; One day later; One month later | Độ dài |
| 5 · q5 | The Sun and Moon line up, so their pulls add up; Only the Moon makes tides | The Sun and Moon line up / Mặt Trời, Mặt Trăng thẳng hàng; The Moon alone makes tides / Một mình Mặt Trăng làm ra thuỷ triều | Độ dài, bỏ chữ tuyệt đối |
| 6 · w3, lựa chọn sai | Bright moonlight / Ánh trăng sáng | The Moon's bright light / Ánh sáng rực của Mặt Trăng | Đáp án đúng hết dài nhất |
| 8 · q3 câu hỏi | Rovers found rocks on Mars that formed in water. What does this tell us? | Rovers found Mars rocks that formed in water. What does this show? / Xe tự hành thấy đá Sao Hoả hình thành trong nước. Điều này cho biết gì?; đáp án Mars was once much wetter / Sao Hoả từng ẩm ướt hơn nhiều | T11 |
| 8 · q4 | Too hot for liquid water / Quá nóng, không có nước lỏng | Too hot for seas / Quá nóng, không giữ được nước lỏng | G10 |
| 8 · q5 (v2) | What is the best reason most water on Mars is frozen?; It is far from the Sun and has thin air; It has no gravity at all | Why is it hard for water to stay liquid on Mars? / Vì sao nước trên Sao Hoả khó ở được thể lỏng?; Far from the Sun, thin air / Ở xa Mặt Trời, không khí loãng; It has no gravity / Nó không có trọng lực; VI "Màu đỏ của nó hắt hết hơi nóng đi"; hai lời giải thích bỏ ý đóng băng, nói thẳng nước khó ở thể lỏng (T12) | Không nói sẵn ý của Na; độ dài; bỏ chữ tuyệt đối |

## Đếm độ dài (câu `single_choice` ở Khởi động và Quiz, EN)

Số là ký tự của đáp án đúng / lựa chọn sai dài nhất. Câu không có trong bảng thì đáp án đúng không dài nhất, cả trước lẫn sau.

| Bài · câu | Trước | Sau |
| --- | --- | --- |
| 1 · q2 | 25 / 23 | 25 / 23 (giữ) |
| 1 · q4 | 28 / 22 | 17 / 22 |
| 1 · q5 | 41 / 24 | 31 / 36 |
| 2 · q3 | 27 / 22 | 17 / 22 |
| 2 · q5 | 26 / 23 | 18 / 23 |
| 3 · q2 | 28 / 20 | 28 / 20 (giữ) |
| 3 · q5 | 39 / 27 | 27 / 27 |
| 4 · q4 | 31 / 28 | 21 / 28 |
| 4 · q5 | 41 / 36 | 33 / 36 |
| 5 · q3 | 19 / 18 | 16 / 21 |
| 5 · q5 | 47 / 31 | 24 / 31 |
| 6 · w3 | 18 / 16 | 18 / 23 |
| 8 · q3 | 26 / 25 | 25 / 25 |
| 8 · q4 | 24 / 22 | 16 / 22 |
| 8 · q5 | 39 / 37 | 26 / 37 |

Tổng 28 câu: trước 15 (khoảng 54%), sau vòng 1 còn 2 (khoảng 7%).

## Chờ người duyệt

- Bài 6 q6: khoảng cách giữa các hành tinh so với cỡ của chúng [CẦN KIỂM] (hàng chục triệu ki-lô-mét trở lên so với đường kính lớn nhất khoảng một trăm bốn mươi nghìn ki-lô-mét).
- `_topic.md` vẫn ghi lời Na cũ ở phần misconception (ngoài phạm vi Khởi động và Quiz, chưa sửa).
