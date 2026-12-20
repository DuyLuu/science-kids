# Rà nội dung bài học: quiz có hợp học sinh cấp 1, chơi xong có học được gì (20/12/2026)

Duy hỏi 20/12: bài dạng quiz có hợp học sinh cấp 1 không, chơi xong có học được gì không, có cách nào tốt hơn không.

Cách làm:
- Ba người rà độc lập, không phải người soạn. Mỗi người đọc 6 bài của một nhóm tuổi (tổng 18 bài), đi trọn đường của bé: Khởi động → Học → Chơi → Quiz. Dòng ghi chú `>` bé không thấy nên bỏ qua.
- Phiên chính đọc thêm bài `thoi-tiet-va-thien-tai/02-giong-sam-va-set`.
- Phiên chính đếm bằng script trên toàn bộ 228 bài đang dùng.

Đây là chấm của người lớn, **chưa thử với trẻ thật**. Kết luận "bé học được bao nhiêu" cần kiểm bằng playtest (mục 6).

## 1. Trả lời ngắn

1. **Có hợp tuổi không?** Phần hình thức hợp:
   - câu ngắn (Explorer ≤ 8 từ, Discoverer ≤ 10 từ);
   - ảnh thật, mỗi ô một ý;
   - so sánh đời thường tốt (áo len nổ lách tách, cái chăn, cốc đất với cốc nước);
   - có phụ đề và tiếng đọc tiếng Việt.

   Phần quiz thì không hợp, vì **quá dễ đoán** nên không bắt bé nghĩ.
2. **Chơi xong quiz có học được gì?** Hiện là **ít**. Quiz chủ yếu đo xem bé có vừa nghe một câu cách đó vài phút hay không:
   - bé bỏ qua phần Học vẫn làm đúng khoảng 50–75% số câu;
   - khoảng 70% câu chỉ nhắc lại một câu trong Học;
   - phản hồi khi sai thường chỉ nói lại đáp án.

   Những chỗ bé học thật là màn **Chơi**, câu **vận dụng** (thường là q5), câu **Dừng lại nghĩ** của Scientist và phần **Khởi động giãn cách**.
3. **Cách tốt hơn:** không cần bỏ khuôn bài, chỉ cần đổi vai của quiz, từ "kiểm tra vừa đọc" sang "bắt bé đoán, áp dụng và giải thích". Thứ tự làm ở mục 5.

## 2. Số liệu trên toàn bộ 228 bài (script, 20/12)

| | Explorer (64 bài) | Discoverer (97) | Scientist (67) |
| --- | --- | --- | --- |
| Câu Khởi động + Quiz | 532 | 832 | 552 |
| Đúng/sai, đoán bừa trúng 50% | 258 (48%) | 289 (34%) | 223 (40%) |
| Câu "Na nói đúng không?": đáp án Sai / Đúng | không dùng | 64 / 33 | **67 / 0** |
| Chọn một: đáp án đúng là lựa chọn dài nhất duy nhất | 38% (ngẫu nhiên ≈ 37%) | 32% (≈ 33%) | **51% (≈ 25%)** |

Số câu đoán được khi bỏ qua Học, đếm trên 18 bài mẫu:

| Nhóm | Số câu đoán được | Tỉ lệ |
| --- | --- | --- |
| Explorer | 40/49 | khoảng 3/4 |
| Discoverer | 27/54 | khoảng 1/2 |
| Scientist | 36–37/50 | khoảng 2/3 |

Bé đoán được vì một trong mấy lý do:
- hiểu biết thường ngày;
- lựa chọn sai vô lý (đồ chơi, quả cam đặt cạnh mặt trăng, "ice" phun ra từ núi lửa);
- chữ trong câu hỏi trùng chữ trong đáp án;
- tên bài lộ đáp án;
- quy luật đáp án, như Na luôn sai hay đáp án đúng thường dài nhất.

## 3. Mẫu lỗi lặp lại

1. **Khuôn quiz giống nhau ở mọi bài:** q1 chọn một, q2 điền chính câu của thẻ Học, q3 chọn nhiều, q4 xếp thứ tự, q5 đúng/sai, q6 Na. Bé quen khuôn thì đoán theo khuôn.
2. **Lựa chọn sai không phải là ý sai thật của trẻ.** Phần lớn là đồ khác loại hẳn. Thiếu lựa chọn "gần đúng" như rễ với thân, nòng nọc với cá con, mỏ chim tự lớn ra.
3. **Câu hỏi hoặc hình nói sẵn đáp án:**
   - "Lava flows… Lava is a liquid" (`nuoc-doi-dang/01:555`);
   - "Which picture shows a deep canyon?" với nhãn đúng "a deep canyon" (`am-thanh-quanh-ta/07:75`);
   - ảnh trăng giữa trời xanh cho câu "We can only see the Moon at night" (`explorer/bau-troi-ngay-va-dem/04:499`);
   - "the monsoon {1} and blows the other way" (`scientist/khi-hau-tren-trai-dat/04:583`).
4. **Nhãn DOK bị thổi lên.** Câu gắn DOK 2–3 thường vẫn là nhớ lại hay khớp chữ, ví dụ `am-thanh/07:519`, `scientist/trai-dat-dang-nong-len/08:574`.
5. **Mục tiêu "I can explain…" nhưng quiz hỏi "cái gì, ở đâu"**, hiếm khi hỏi "vì sao". Ý cơ chế có trong Học nhưng không được hỏi: băng va nhau sinh điện; vách xa thì tiếng vọng về chậm.
6. **Hỏi điều app không đọc cho bé nghe.** Ô có `fact` thì app không đọc `examples` (luật `content/TEMPLATE.md:260`), nhưng quiz vẫn hỏi ý chỉ nằm trong `examples`: nhộng, trăng đổi theo từng đêm, mèo ăn chuột. Có cả câu hỏi điều bài không dạy:
   - "Eggs come from plants" (`explorer/cay-quanh-em/05:343`);
   - vị trí Mặt Trăng lúc trăng tròn (`discoverer/he-mat-troi/04:525`).
7. **Phản hồi khi sai không dạy thêm.** Kiểu "The answer is the mango. It is a fruit." hay "A tail cannot crack seeds" không chỉ cho bé dấu hiệu để tự nhận ra.
8. **Câu quan niệm sai bị lộ:**
   - lời Na có chữ tuyệt đối (always, only, never, every);
   - có câu không phải điều trẻ thật sự tin sai ("Carrots are made in a factory");
   - bé vẫn tin sai mà vẫn chọn đúng được nhờ loại trừ, như câu cây có sống không (`explorer/sinh-vat-song-o-dau/01:536`).
9. **Phần Học của Discoverer dày.** Mỗi bài 4–5 thẻ, mỗi thẻ có câu chính, fact và 3–4 ví dụ, cộng lại khoảng 20–25 dòng tiếng Anh, nhiều câu cụt.

## 4. Lỗi nội dung cụ thể cần sửa (content-editor)

| File | Lỗi |
| --- | --- |
| `scientist/khi-hau-tren-trai-dat/04-gio-mua.md:198` | "monsoon brings rain in summer, not winter". Bé ở Huế, Đà Nẵng mưa nhiều nhất vào thu đông. |
| `discoverer/he-mat-troi/04:532` và `/08:29` | Bài 04 nói lúc trăng tròn Trái Đất ở giữa Mặt Trời và Mặt Trăng, bài 08 nói lúc trăng tròn bóng Trái Đất có thể che Mặt Trăng. Bài 04 cần thêm ý "hơi lệch nên thường không vào bóng". |
| `discoverer/cay-song-the-nao/09:369` | "sharp {1}, not wide, flat leaves" ngầm nói gai không phải lá, trái với thẻ "Its leaves are spines". |
| `discoverer/cay-song-the-nao/01:440` | "Seeds are not the part that soaks up water": hạt có hút nước khi nảy mầm. |
| `discoverer/thoi-tiet-va-thien-tai/02:551` | Phản hồi cho lựa chọn tuyết ("so it rains") mâu thuẫn với đáp án đúng "balls of ice". |
| `scientist/trai-dat-dang-nong-len/08:169` | Bài dùng "carbon" mà chưa nói carbon khác carbon dioxide thế nào. |
| `explorer/bau-troi-ngay-va-dem/04:110` | "A full Moon is big and round" dễ khiến bé nghĩ trăng tròn thì to hơn. |
| `discoverer/nuoc-doi-dang/01` | Mục tiêu có thể khí, nhưng không câu quiz nào hỏi thể khí. |
| `discoverer/am-thanh-quanh-ta/07` | Ý chính 2 (vách xa thì tiếng vọng về chậm) không được hỏi; ý tuyết bị hỏi 3 lần. |

## 5. Hướng tốt hơn, xếp theo tác dụng so với công sức

### A. Sửa quiz trong khuôn hiện tại (rẻ, làm hàng loạt được)

1. **Thêm luật vào `content-cli validate`** để cả 228 bài được kiểm tự động:
   - đáp án câu Na cân bằng trong chủ đề, Na đúng khoảng 1/3–1/2, và lời Na không có chữ tuyệt đối;
   - Scientist: đáp án đúng không được thường xuyên là lựa chọn dài nhất;
   - cảnh báo khi chữ trong câu hỏi trùng nhãn đáp án;
   - tối đa 2 câu đúng/sai trong 6 câu quiz;
   - câu chọn nhiều phải có lúc 1, lúc nhiều đáp án, với một lời dặn chung không lộ số đáp án;
   - câu quiz chỉ được hỏi ý mà app có đọc cho bé (không hỏi ý chỉ nằm trong `examples` khi ô có `fact`).
2. **Lựa chọn sai phải là ý sai thật của trẻ**, lấy từ danh sách misconception của chủ đề, không dùng đồ vô lý.
3. **Sao chỉ tính lần trả lời đầu.** Lần thử lại vẫn có để bé học, nhưng không tính điểm.
4. **Phản hồi khi sai phải chỉ ra dấu hiệu hoặc lý lẽ**, rồi hiện lại hình của ô Học tương ứng. Không chỉ nói lại đáp án.

### B. Đoán trước, học, rồi kiểm lại điều đã đoán (Predict–Observe–Explain)

- Mở bài bằng một câu bé phải đoán về chính bài sắp học, ví dụ "Sét có đánh hai lần vào một cây không?". Học xong hỏi lại đúng câu đó, và Tổng kết nói "Lúc nãy em đoán…".
- Nghiên cứu về câu hỏi trước bài (pretesting) cho thấy đoán trước, kể cả đoán sai, giúp nhớ bài tốt hơn đọc trước. App đã có nửa đường: câu Dừng lại nghĩ của Scientist, và "Em nghĩ sao?" ở bài 1.
- Đổi được trong khuôn hiện tại: thêm một loại câu ở Khởi động và một dòng ở Tổng kết.

### C. Câu hai tầng: chọn đáp án rồi chọn lý do

- Dùng cho q5, q6 của Discoverer và Scientist. Mẫu tốt có sẵn: "Which dies first, and why?" (`scientist/cac-vi-sao-va-vu-tru/01:501`).
- Đoán bừa trúng còn khoảng 1/6, và lựa chọn lý do cho biết bé đang nghĩ sai ở đâu. Báo cáo phụ huynh (SK-185) dùng được chỗ này cho mục "Nên ôn".
- Đổi câu Na thành "Bằng chứng nào cho thấy Na chưa đúng?", hoặc hai bạn tranh luận "Ai đúng?".

### D. Câu vận dụng vào ca mới và đọc dữ liệu thật

- Mỗi bài ít nhất 2 câu bắt bé dùng ý vào tình huống chưa gặp. Mẫu tốt có sẵn:
  - "Plant a seed upside down…" (`explorer/cay-quanh-em/01:366`);
  - "heavy rain brought small, soft seeds… beaks over generations?" (`scientist/di-truyen-va-thich-nghi/05:480`);
  - "Roots need air. Where is air hard to find?" (`discoverer/cay-song-the-nao/09:516`).
- Thay q2 (điền chính câu của thẻ) bằng câu dự đoán có bối cảnh, ví dụ "Mùi bánh lan khắp nhà: rắn, lỏng hay khí?".
- Scientist: mỗi bài một câu đọc dữ liệu thật, ví dụ biểu đồ mỏ chim sẻ trước và sau năm hạn.

### E. "Thử ở nhà" một phút, có bố mẹ

- Việc nhỏ làm được ngay:
  - vỗ tay trong phòng tắm, rồi trong phòng treo chăn;
  - soi đèn pin vào quả bóng;
  - ủ đậu xanh trong bông ẩm;
  - tối nay ngắm trăng.
- Hôm sau Khởi động hỏi lại: "Em thấy trăng hình gì?".
- Theo cả ba người rà, đây là thứ bé dễ nhớ nhất sau một tuần.
- Hợp với cách CT GDPT 2018 nhấn quan sát và thí nghiệm, và nối được với Góc phụ huynh. Thí nghiệm tại nhà hiện đang để GĐ 3.

### F. Chơi tương tác cho ý không gian và chuyển động (tốn công nhất)

- Dùng cho Mặt Trăng, mùa, tiếng vọng, gió mùa: bé kéo một biến rồi xem kết quả đổi, ví dụ kéo Mặt Trăng quanh Trái Đất và thấy hình trăng đổi.
- Chữ tĩnh và xếp ảnh không đủ cho bé 8 tuổi hình dung không gian ba chiều.
- Mỗi mô phỏng là một màn Chơi mới, cần ios-dev và designer.

### G. Theo từng nhóm tuổi

- **Explorer:** giảm đúng/sai, tăng chạm nhiều hình và "tìm hình khác loại" (dạng không làm được bằng loại trừ). Màn Chơi đang dạy tốt nhất, nên cho Chơi gánh nhiều hơn và quiz ngắn lại.
- **Discoverer:** cắt Học còn 3 thẻ theo đúng 3 ý chính, chuyển fact sang thẻ thưởng.
- **Scientist:** chấm điểm câu Dừng lại nghĩ, và Tổng kết quay lại câu đó.

## 6. Đo xem bé có học thật không

Hiện chưa có số nào cho biết bé học được gì, vì quiz làm ngay sau Học chỉ đo trí nhớ vài phút. Đề xuất:

1. **Playtest nhỏ:** 4–6 bé mỗi nhóm tuổi, mỗi bé 2 bài.
   - Trước bài, hỏi một câu vận dụng (không lấy từ quiz).
   - Ngay sau bài, hỏi lại câu đó.
   - Một tuần sau, hỏi một câu vận dụng khác về cùng ý.
   - Quay màn hình và ghi lời bé nói khi chọn.
2. **Trong app (GĐ 2):** tính "thành thạo" ở lần ôn sau một ngày trở lên, đúng như mục 10 của `syllabus-progression.md` đã viết. Mỗi câu lưu `p_correct` để tìm câu quá dễ: tỉ lệ đúng cao cả khi bé bỏ qua Học.

## 7. Đề xuất thứ tự

1. Sửa các lỗi ở mục 4 (content-editor, nhỏ).
2. Thêm luật A1 vào `content-cli validate` (dev) và chạy trên 228 bài để có danh sách câu phải sửa.
3. Làm thử B + C + D (+ E nếu kịp) trên **một chủ đề mỗi nhóm tuổi**, rồi playtest theo mục 6 so với bài cũ.
4. Nếu bản mới tốt hơn thì sửa hàng loạt theo lô, như đợt K1–K16. Hướng F để sau, khi có số liệu playtest.

## Motion (20/12)

Duy hỏi có làm dạng chuyển động cho dễ hiểu hơn không, rồi bấm "Mở ticket làm thử". Hướng F được kéo lên làm thử trước khi có số liệu playtest, ở [SK-188](backlog/SK-188-motion-scene-pilot.md).

- Làm 3 cảnh Discoverer: tuần trăng (`he-mat-troi/04`), tiếng vọng (`am-thanh-quanh-ta/07`), sét (`thoi-tiet-va-thien-tai/02`).
- Cảnh là dữ liệu trong gói nội dung, không dùng Lottie hay Rive.
- Bé kéo thanh hoặc bấm từng bước. Có câu đoán trước (hướng B, không tính sao).
- Ticket gộp lỗi `he-mat-troi/04:532` ở mục 4, vì cảnh trăng chạm đúng chỗ mâu thuẫn đó. Các mục khác của bản rà vẫn chờ Duy duyệt.
