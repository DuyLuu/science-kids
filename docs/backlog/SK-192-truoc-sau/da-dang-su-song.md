# SK-192 · Đa dạng sự sống: trước và sau

Người soạn: content-editor, 22/12 (đã sửa sau tester vòng 1). Bản nháp do AI viết, chờ người duyệt. Chỉ sửa Khởi động và Quiz. Chưa chạy `validate`. Cột "Sau" là chữ hiện tại, so với bản trước SK-192.

## Câu Na (q6)

Na nói đúng ở 3/8 bài: 2, 7, 8.

| Bài | Trước (EN / VI) | Sau (EN / VI) | Đáp án | Lý do |
| --- | --- | --- | --- | --- |
| 1 | Bats, birds and bees can all fly, so they belong in one group. / Dơi, chim và ong đều biết bay, nên chúng thuộc cùng một nhóm. | Bats, birds and bees fly, so they belong in one group. / Dơi, chim và ong biết bay, nên chúng thuộc cùng một nhóm. | Sai (giữ) | Bỏ "all", "đều" |
| 2 | A whale lives in the sea and swims with fins, so it is a fish. / Cá voi sống ở biển và bơi bằng vây, nên cá voi là cá. | A whale belongs in the same group as a cow, not a shark. / Cá voi cùng nhóm với con bò, không cùng nhóm với cá mập. | Sai → Đúng, `version` 2 | Bé nghĩ cá voi là cá sẽ cãi (T6); `explanation_wrong` nêu lý do là sữa (T5) |
| 3 | Không đổi | | Sai | Không có chữ tuyệt đối, sai rõ |
| 4 | Every plant grows flowers. This fern just has not bloomed yet. / Cây nào cũng ra hoa. Cây dương xỉ này chỉ là chưa nở hoa thôi. | This fern will grow flowers when it is older. / Cây dương xỉ này lớn thêm sẽ ra hoa. | Sai (giữ) | Bỏ "Every", "nào cũng"; phản hồi nêu lý do bào tử |
| 5 | Không đổi | | Sai | q4, q5 đã coi vi khuẩn, màu xanh trong ao là sinh vật sống |
| 6 | Every microorganism harms the living things around it. / Vi sinh vật nào cũng làm hại những sinh vật quanh nó. | Most microorganisms harm the living things around them. / Phần lớn vi sinh vật làm hại các sinh vật quanh chúng. | Sai (giữ) | Bỏ "Every", "nào cũng"; `explanation_correct` đổi theo |
| 7 | There is only one correct key for any group of living things. / Mỗi nhóm sinh vật chỉ có đúng một khoá phân loại đúng. | For these four leaves, there is more than one good key. / Với bốn chiếc lá này, có hơn một khoá đúng. | Sai → Đúng, `version` 2 | Bé kiểm được trên bốn chiếc lá (T19); gợi ý, giải thích, phản hồi khớp |
| 8 | Scientists have already found and named every kind of living thing. / Các nhà khoa học đã tìm ra và đặt tên mọi loài sinh vật rồi. | Right now, there are living things on Earth with no name. / Ngay lúc này, trên Trái Đất có sinh vật chưa được đặt tên. | Sai → Đúng, `version` 2 | Bé nghĩ loài nào cũng có tên rồi sẽ cãi. `explanation_wrong` không còn trùng q1 (T24). Ảnh bướm trắng đổi sang ảnh rừng mưa `read_p1` (G15) |

## Câu khác

| Bài · câu | Trước (EN / VI) | Sau (EN / VI) | Lý do |
| --- | --- | --- | --- |
| 1 · q4, 2 · q3, 5 · q4, 6 · q4 | Pick all the right answers. / Chọn tất cả đáp án đúng. | Pick the right answer or answers. / Chọn đáp án đúng, có thể hơn một. | Câu chung cho `multi_choice` |
| 4 · q4 | Em chọn đáp án đúng (có thể nhiều hơn một). | Chọn đáp án đúng, có thể hơn một. | Như trên (EN đã đúng) |
| 7 · q4 | Pick the question that works. / Chọn câu hỏi tách được. | Pick the right answer or answers. / Chọn đáp án đúng, có thể hơn một. | Như trên |
| 1 · q5 `q5_cold` | It lives in a cold place / Nó sống ở nơi lạnh | It must live somewhere very cold / Nó hẳn sống ở nơi rất lạnh | Đáp án đúng không còn dài nhất |
| 2 · w2 `w2_animals` | Animal kingdom / Giới động vật | Animals / Động vật | Đáp án đúng không còn dài nhất; `explanation_wrong` nối "animals, the animal kingdom" |
| 2 · q5 `q5_milk` | It feeds its babies milk / Nó nuôi con bằng sữa | Its babies drink mother's milk / Con nó bú sữa mẹ | Đủ ý "sữa mẹ" |
| 4 · w1 đề | Which part of a flowering plant makes seeds? / Bộ phận nào của cây có hoa tạo ra hạt? | Which part of a mango tree makes its seeds? / Bộ phận nào của cây xoài tạo ra hạt? | Đề không còn chứa chữ của đáp án |
| 4 · q5 `q5_spores` | Brown spore dots under its leaves / Có chấm bào tử nâu dưới lá | Spores under its leaves / Có bào tử dưới lá | Đáp án đúng không còn dài nhất |
| 4 · q5 giải thích | ...so it never needs flowers. / ...nên nó không cần hoa. | Yes. Spore dots show how this plant makes new plants: with spores. / Đúng rồi. Chấm bào tử cho thấy cây này tạo cây mới bằng bào tử. | Không nói gần nguyên văn điều làm lời Na q6 sai, vẫn nêu lý lẽ |
| 5 · q2 `q2_microbes` | Microorganisms living in its stomach / Vi sinh vật sống trong dạ dày bò | Tiny living things in its stomach / Sinh vật tí hon trong dạ dày | Đủ ý "trong dạ dày" |
| 5 · q2 `q2_teeth` | Its teeth, all on their own / Chỉ một mình bộ răng | Its teeth, on their own / Riêng bộ răng của nó | Bỏ chữ tuyệt đối |
| 5 · q5 `q5_split` | Its green cells grow and split each day / Tế bào xanh lớn lên và tách đôi mỗi ngày | Its green cells grow and split / Tế bào xanh lớn lên và tách đôi | Bỏ "each day" ở cả hai ngôn ngữ (G13) |
| 6 · q5 `q5_pile` | Dead leaves pile up, and the soil loses nutrients / Lá rụng chất đống, và đất mất chất dinh dưỡng | Dead leaves pile up, so soil gets poorer / Lá rụng chất đống, đất bạc màu dần | Đáp án đúng không còn dài nhất (G14) |
| 6 · q5 `q5_faster` | ...with no one to share food / ...vì không ai tranh thức ăn | Trees grow faster as fewer share the food / Cây lớn nhanh hơn vì bớt được kẻ tranh ăn | Bỏ "no one", "không ai" |
| 6 · q5 `q5_oxygen` | All the oxygen in the air is gone at once / Toàn bộ ô-xi trong không khí mất ngay | Oxygen in the air runs out at once / Ô-xi trong không khí mất ngay | Bỏ "All", "Toàn bộ" |
| 6 · q5 `q5_nothing` | Nothing, because they are too tiny to matter / Không có gì, vì chúng nhỏ quá nên không quan trọng | The forest stays the same, as they are tiny / Rừng vẫn vậy, vì chúng quá nhỏ | Bỏ "Nothing" |
| 8 · q5 `q5_insects` | Insects, like beetles / Côn trùng, như bọ cánh cứng | Insects, like bees or beetles / Côn trùng, như ong, bọ cánh cứng | Đáp án đúng không còn dài nhất; hình vốn có ong và bọ |

## Độ dài đáp án (`single_choice`, 23 câu)

Số là ký tự EN: đáp án đúng / lựa chọn sai dài nhất. Đếm tay.

| Câu | Trước EN | Sau EN |
| --- | --- | --- |
| 1 · w2 | 11/10, dài nhất | giữ |
| 1 · q5 | 30/24, dài nhất | 30/32 |
| 2 · w2 | 14/10, dài nhất | 7/10 |
| 2 · q5 | 25/21, dài nhất | 30/21, dài nhất |
| 3 · w1 | 9/7, dài nhất | giữ |
| 4 · w1 | 6/4, dài nhất | giữ (chỉ đổi đề) |
| 4 · q5 | 34/23, dài nhất | 23/23 |
| 5 · q2 | 36/31, dài nhất | 33/31, dài nhất |
| 6 · q5 | 50/44, dài nhất | 40/43 |
| 8 · q5 | 23/21, dài nhất | 23/29 |

13 câu còn lại không dài nhất trước và sau.

Tổng EN: trước 10/23 (43%), sau 5/23 (22%): 1 · w2, 2 · q5, 3 · w1, 4 · w1, 5 · q2.

## Còn chưa chắc

- 2 · q6: cá voi, bò là thú, cá mập là cá ([CẦN KIỂM]).
- 2 · q5: "mother's milk" làm đáp án đúng dài hơn hẳn; đổi lấy đủ ý.
- 8 · q6 dùng lại hình thẻ `arrange_living` (nhiều loại sinh vật), không trùng hình nào trong lượt quiz. Ảnh bướm trắng không dùng nữa.
- 5 · q6: q4, q5 và giải thích q1 vẫn nói vi khuẩn là sinh vật sống; giữ vì không nguyên văn.
