# SK-192 · Trước và sau: `scientist/vong-doi-va-sinh-san`

22/12, content-editor. Bản nháp do AI viết, chờ duyệt. Chưa chạy `validate`, chưa TTS, chưa build. Chỉ sửa Khởi động và Quiz.

## Câu Na (q6)

Na đúng ở bốn bài: 1, 2, 5, 7. Na chưa đúng ở bốn bài: 3, 4, 6, 8.

| Bài | Trước (EN / VI) | Sau (EN / VI) | Đáp án | Lý do |
| --- | --- | --- | --- | --- |
| 1 | A platypus lays eggs, so it cannot be a mammal. / Thú mỏ vịt đẻ trứng, nên nó không thể là con vật có vú. | A platypus lays eggs, and it is still a mammal. / Thú mỏ vịt đẻ trứng, mà nó vẫn là con vật có vú. | Đúng (đổi) | Bé nghĩ thú nào cũng đẻ con sẽ cãi. `version` 2 |
| 2 | Any egg from a hen will hatch if you keep it warm. / Quả trứng gà nào cũng sẽ nở nếu mình giữ ấm cho nó. | A hen's egg needs more than warmth to become a chick. / Muốn thành gà con, quả trứng gà cần nhiều hơn là hơi ấm. | Đúng (đổi) | Bé nghĩ cứ ấm là nở sẽ cãi. `version` 2 |
| 3 | Every insect changes inside a pupa, just like a butterfly. / Côn trùng nào cũng đổi hình bên trong một cái nhộng, giống con bướm. | A young dragonfly rests inside a pupa before it gets wings. / Chuồn chuồn non phải qua chặng nhộng rồi mới có cánh. | Chưa đúng | Bỏ chữ tuyệt đối. `version` 2 |
| 4 | Every newborn mammal is helpless and cannot walk for a long time. / Con thú nào mới sinh cũng yếu ớt và rất lâu sau mới đi được. | A newborn wildebeest is as helpless as a newborn mouse. / Linh dương đầu bò mới sinh cũng yếu ớt như chuột mới sinh. | Chưa đúng | Bỏ chữ tuyệt đối; gợi ý đổi theo. `version` 2 |
| 5 | Every new plant has to grow from a seed. There is no other way. / Cây mới nào cũng phải mọc từ hạt. Không có cách nào khác. | A potato in the soil makes a new plant without seeds. / Củ khoai tây trong đất mọc ra cây mới mà không cần hạt. | Đúng (đổi) | Bé nghĩ cây chỉ mọc từ hạt sẽ cãi. Ảnh dùng lại `read_p5` (cả bản sao lẫn hạt), alt đổi theo. `version` 2 |
| 6 | (EN giữ) / Hạt khô trong túi là hạt chết. Chúng chỉ là những mẩu nhỏ cứng. | (EN giữ) / Hạt khô trong túi là hạt chết, như những mẩu nhỏ cứng. | Chưa đúng | Bỏ chữ "chỉ" |
| 7 | Salmon could lay their eggs anywhere in the sea. The long swim home is pointless. / Cá hồi đẻ trứng ở đâu ngoài biển cũng được. Bơi về nhà xa xôi là vô ích. | Salmon eggs laid out in the sea would have little chance to survive. / Trứng cá hồi mà đẻ ngoài biển thì rất khó sống sót. | Đúng (đổi) | Bé nghĩ đẻ ở đâu cũng được sẽ cãi. `version` 2 |
| 8 | (EN giữ) / Nếu voi được yên ổn, chỉ một năm là số voi sẽ đông lại như cũ. | (EN giữ) / Nếu voi được yên ổn, một năm sau số voi đã đông lại như cũ. | Chưa đúng | Bỏ chữ "chỉ" |

## Câu khác

| Bài · câu | Trước (EN / VI) | Sau (EN / VI) | Lý do |
| --- | --- | --- | --- |
| 1 · q1 phản hồi | Kittens, calves and baby platypuses all drink milk... / Mèo con, bê con và cả thú mỏ vịt con đều bú sữa... | Kittens and calves drink milk, because their mothers make it. / Mèo con và bê con đều bú sữa, vì mẹ chúng có sữa. | Câu cũ nêu sẵn lý do lời Na mới |
| 2 · q5 đáp án | (EN giữ) / Chúng theo mẹ rời đi được ngay | (EN giữ) / Chúng theo mẹ đi được ngay | Gọn VI |
| 2 · q5 lựa chọn sai | They will never need any food / Chúng không bao giờ cần ăn | They do not need any food / Chúng chẳng cần ăn gì | Bỏ chữ tuyệt đối |
| 3 · q5 phản hồi chuồn chuồn, châu chấu | Dragonflies (Grasshoppers) skip the pupa... / ...bỏ qua chặng nhộng... | Only insects with four life stages make a pupa case. / Chỉ côn trùng có bốn chặng mới để lại vỏ nhộng. | Luật 9 (T22). Nhãn q5 giữ như cũ |
| 4 · q1 đáp án | The time a baby grows inside its mother / Thời gian con non lớn trong bụng mẹ | The time a baby is inside its mother / Thời gian con non ở trong bụng mẹ | Gọn hơn, giữ mẫu "The time..." như ba lựa chọn kia |
| 4 · q5 đáp án | A zebra has a much bigger body to build / Ngựa vằn có cơ thể to hơn nhiều để lớn lên | A bigger body takes longer to grow / Cơ thể to hơn cần lâu hơn để lớn | Gọn mà còn đủ lý do |
| 5 · q5 lựa chọn sai | Neither patch: strawberries never get sick / ...dâu tây không bao giờ bị bệnh | Neither patch: strawberries stay healthy / ...dâu tây không bị bệnh | Bỏ chữ tuyệt đối |
| 6 · q3 câu hỏi | Why can a dry seed stay alive for years? / Vì sao hạt khô sống được nhiều năm? | Why can a dry seed wait for years and still sprout? / Vì sao hạt khô chờ nhiều năm mà vẫn nảy mầm được? | Câu cũ nói thẳng hạt khô còn sống, trái lời Na q6 |
| 6 · q3 đáp án | It has little water, so it uses hardly any food / Hạt có rất ít nước, nên hầu như không tiêu thức ăn | It barely uses its stored food / Hạt hầu như không tiêu thức ăn dự trữ | Độ dài (ý "ít nước" còn ở giải thích) |
| 6 · q5 lựa chọn sai | Both the same: seeds never change / Như nhau: hạt không bao giờ thay đổi | Both the same: the box does not matter / Như nhau: hộp nào cũng thế | Bỏ chữ tuyệt đối |
| 7 · q2 phản hồi | Salmon eggs need cool stream water. The sea is too salty. / Trứng cá hồi cần nước suối mát. Nước biển quá mặn. | Salmon swim home and lay their eggs in streams. / Cá hồi bơi về nhà và đẻ trứng ở suối. | Câu cũ nêu sẵn lời Na mới |
| 7 · q4 đáp án | The sea has plenty of food to grow big / Biển có nhiều thức ăn để lớn | They find more food there / Ở đó có nhiều thức ăn hơn | Độ dài; chủ ngữ số nhiều như câu hỏi |
| 8 · q4 lựa chọn sai | Every egg grows into an adult frog / Trứng nào cũng lớn thành ếch | Eggs grow safely into adult frogs / Trứng đều an toàn lớn thành ếch | Bỏ chữ tuyệt đối |
| 8 · q5 đáp án | The white bird: it replaces losses very slowly / Chim trắng: nó bù lại số mất rất chậm | The white bird: it breeds late and slowly / Chim trắng: nó đẻ muộn và đẻ thưa | Nêu lý do, song song với lựa chọn sai |
| 2, 3, 5, 6 · `multi_choice` | Pick all the right answers. / Chọn tất cả đáp án đúng. | Pick the right answer or answers. / Chọn đáp án đúng, có thể hơn một. | Luật 6 |
| 7 · q2 | Pick the answer that is true. / Chọn đáp án đúng. | Như trên | Luật 6 |

## Độ dài đáp án (`single_choice`, Khởi động và Quiz, 20 câu)

"Dài nhất" là đáp án đúng nhiều ký tự hơn hẳn mọi lựa chọn khác; "ngắn nhất" tương tự. Số trong ô: đáp án đúng / lựa chọn sai dài nhất, tính bằng ký tự EN (đếm tay, phiên chính chạy máy lại).

| Câu | Trước EN | Sau EN |
| --- | --- | --- |
| 1 w2 | 3/9 | 3/9 |
| 1 q2 | 5/11, ngắn nhất | 5/11, ngắn nhất |
| 1 q5 | 34/36 | 34/36 |
| 2 w2 | 17/28, ngắn nhất | 17/28, ngắn nhất |
| 2 q1 | 8/22, ngắn nhất | 8/22, ngắn nhất |
| 2 q5 | 41/38, dài nhất | 41/38, dài nhất |
| 3 w2 | 17/25 | 17/25 |
| 3 q5 | 41/26, dài nhất | 41/26, dài nhất |
| 4 w2 | 22/27 | 22/27 |
| 4 q1 | 39/32, dài nhất | 36/33, dài nhất |
| 4 q5 | 39/32, dài nhất | 34/32, dài nhất |
| 5 q1 | 10/11 | 10/11 |
| 5 q5 | 26/41, ngắn nhất | 26/39, ngắn nhất |
| 6 q3 | 47/35, dài nhất | 30/35 |
| 6 q5 | 40/42 | 40/42 |
| 7 q4 | 38/33, dài nhất | 25/33, ngắn nhất |
| 7 q5 | 40/38, dài nhất | 40/38, dài nhất |
| 8 w3 | 22/26 | 22/26 |
| 8 q4 | 36/34, dài nhất | 36/33, dài nhất |
| 8 q5 | 47/45, dài nhất | 41/45, ngắn nhất |
| **Dài nhất** | **9/20 (45%)** | **6/20 (30%)** |
| **Ngắn nhất** | **4/20 (20%)** | **6/20 (30%)** |

Số trên là sau tester vòng 1: vài nhãn được viết dài lại để không mất ý.

## Chỗ chưa chắc

- `_topic.md` › Misconceptions vẫn ghi câu ý sai cũ (vẫn đúng là ý sai, không sửa).
- Bài 4: q3 nói thẳng hươu cao cổ con một giờ tuổi đã đứng được; q6 dùng linh dương đầu bò nên vẫn còn gợi một phần.
- Bài 5 và 7: lời Na đúng dễ nhận ra nếu bé nhớ phần Đọc (khoai tây mọc từ mắt; trứng cá hồi cần suối).
- Bài 6: lời Na EN còn chữ "just" (không nằm trong danh sách chữ tuyệt đối).
- Bài 5 q6: trong hình `read_p5` không có khoai tây (cây dâu và hạt bay), người duyệt xem có hợp không. Ảnh cây con nhú từ hạt của q6 cũ không còn dùng; phiên chính xem khi build.
