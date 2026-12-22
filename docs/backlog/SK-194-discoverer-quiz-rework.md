# SK-194 · Sửa quiz Discoverer để bé phải hiểu mới làm đúng

Trạng thái: done (23/12; Duy duyệt mẫu 22/12, "Sửa tiếp"; tester PASS vòng 2) · Ngày: 2026-12-22 · Phụ trách: content-editor (phiên chính chạy validate, ảnh, TTS, build) · Tester: tester
Nguồn: [`docs/quiz-lint-2026-12-22.md`](../quiz-lint-2026-12-22.md), [`docs/content-review-2026-12-20.md`](../content-review-2026-12-20.md) mục 2, 3, 5; cách làm theo [SK-192](SK-192-scientist-quiz-rework.md) và [SK-193](SK-193-explorer-quiz-rework.md). Duy chọn "Sửa Discoverer" 22/12.

## Mục tiêu
Bé 7–9 tuổi phải hiểu bài mới làm đúng quiz. Bản rà 20/12: khoảng một nửa số câu Discoverer đoán được khi chưa học.

## Cách chạy
- **Đợt mẫu:** `discoverer/cay-song-the-nao` (9 bài, nhiều cảnh báo quiz nhất). Đưa Duy bảng trước/sau rồi dừng chờ; chưa TTS, chưa build, chưa commit.
- **Đợt còn lại** (Duy duyệt mẫu xong): các chủ đề Discoverer còn lại trong gói, từng chủ đề một; rồi tester, TTS, build, commit một lần.

## Luật sửa
1. **Câu Na (q6):** mỗi chủ đề 1/3–1/2 câu Na nói đúng. Lời Na sai không dùng chữ tuyệt đối, nghe như trẻ thật nói. Lời Na đúng là điều bé mang ý sai sẽ cãi, không có "can / may / có thể". `explanation_correct` giữ đúng chữ `correction` ở câu trước đây đã giống; câu vốn viết khác (kiểu SK-044, thêm một ý) thì giữ kiểu đó, miễn cùng nghĩa.
2. **Không chép câu Học.** Câu Đúng/Sai và câu điền từ đặt ý vào một cảnh cụ thể.
3. **Lựa chọn sai gần đúng**, cùng loại với đáp án hoặc là ý sai thật của trẻ. Bỏ lựa chọn vô lý (cá mang phấn hoa, cánh hoa trên củ khoai).
4. **Câu hỏi và nhãn không nói sẵn đáp án**; đáp án đúng không hay là lựa chọn dài nhất (cả EN và VI).
5. **Mỗi bài có câu "vì sao" hoặc "chuyện gì xảy ra"** khi ý chính là cơ chế; mỗi ý chính có ít nhất một câu hỏi tới khi làm được trong sáu câu.
6. **Câu trước không nói sẵn câu sau**, kể cả trong giải thích và phản hồi.
7. `multi_choice` dùng lời dặn chung "Pick the right answer or answers." · "Chọn đáp án đúng, có thể hơn một.".
8. Phản hồi khi sai nêu lý lẽ hoặc dấu hiệu. Câu EN tối đa 10 từ, chữ như giải thích cho học sinh lớp 5.
9. Mọi lựa chọn có hình; dùng ảnh có sẵn trong kho; ảnh khớp điều câu hỏi nói. Ảnh gốc đang được bài khác dùng thì không gỡ.
10. Câu đang tốt thì giữ, không đổi cho đủ số.

## Ngoài phạm vi
Học, Chơi, Khởi động, từ mới, phần thưởng, cảnh động, ảnh mới, số câu và DOK mỗi bài.

## Tiêu chí nghiệm thu (tính cho từng đợt)
- [x] `validate`: 0 lỗi; hết `topic_na_balance`, `quiz_na_absolute`, `quiz_true_false_count`, `quiz_prompt_says_answer` ở q1–q6 của chủ đề đã sửa (Khởi động ngoài phạm vi); mã cũ không thêm dòng.
- [x] `images check`: 0 lệch khung, 0 ảnh nhỏ, 0 khoá chết; không thêm ảnh lặp trong một lượt so với trước (62 chỗ có từ trước để lượt ảnh sau).
- [x] Mỗi câu đổi: đúng một cách trả lời, đúng khoa học, EN và VI cùng nghĩa, hình khớp.
- [x] Ticket có bảng trước/sau; `_topic.md` khớp bài.
- [x] (Đợt còn lại) TTS, build, `check-pack` OK; tester PASS.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Phụ thuộc: SK-191 (`1ce8ee7`), SK-193 (`c4c9dee`).
- (22/12, phiên chính) `be-mat-trai-dat/nui-lua` q1 giữ nguyên: ảnh thật của câu này đang được khoảng 20 chỗ ở chủ đề khác dùng.
- (22/12, phiên chính) `thoi-tiet-va-thien-tai` còn hai cảnh báo `quiz_prompt_says_answer` ở Khởi động (bài 4 w2, bài 5 w3), ngoài phạm vi.
- (22/12, phiên chính) `da-va-dat/02`: `rubric_term_ceiling` vẫn 8 thuật ngữ như trước, chỉ đổi số dòng.
- (22/12, phiên chính) Sau khi Duy duyệt mẫu, *Cây sống thế nào* đổi thêm hình câu bài 7 q5, bài 8 q2 và q4 để không ảnh nào ở quá 3 chỗ trong một bài; chữ không đổi.
- (22/12, tester vòng 2 PASS) sửa thêm hai góp ý S3: `anh-sang-bong-va-cau-vong/04` q3 không còn lộ đáp án q4; hai dòng bảng `_topic.md`.
- (22/12, tester vòng 1 FAIL) 2 câu hai đáp án đúng, 9 lỗi luật: đã sửa hết. Hai câu của chủ đề mẫu đổi thêm sau khi Duy duyệt: bài 7 q6 ("the seeds stay there" → "the seeds can't get away", vì nhiều hạt đúng là nằm lại) và phản hồi ở bài 5 q2, bài 8 q1. Góp ý giữ nguyên: bài 4 q5 (đọc cột thấp nhất) và `da-va-dat/09` q6 (hình là đất vườn sẫm màu).
- (22/12, phiên chính) Bài 9 chỉ đổi lời dặn ở q3: câu q3, q4, q5 đã bắt bé suy luận.

- (23/12, phiên chính) TTS 14 chủ đề: thêm 426 clip en, 431 clip vi, 0 lỗi; máy nghe lại còn nghi 772 clip vi, tính cả clip cũ, chưa ai nghe bằng tai. Build `17f6051dd2d4`: 228 bài đang dạy và 11 bài đã cất, chỉ 14 chủ đề này đổi phiên bản; `check-pack` OK. Chưa xem trên app hay máy thật.

**[CẦN KIỂM] (chờ chuyên môn, không chặn ticket):**
- Cây con bứng đi trồng hay héo vì đứt lông hút (bài 1 q5).
- Một số loài dơi thụ phấn cho hoa (bài 6 q4); ảnh là dơi quả treo trên cây, không phải lúc đang thụ phấn.
- Hoa cắt cành vẫn hút nước qua ống trong thân (bài 2 q2).
- Âm thanh, ánh sáng: phi hành gia vỗ tay ngoài không gian không ai nghe thấy; nắng vẫn có màu đỏ dù không có cầu vồng.
- Nước, sông: tảng băng to tan ở cùng nhiệt độ với cục nhỏ; sông lớn dần vì suối đổ vào; nếu sông ngừng chảy, biển vẫn mặn.
- Hệ Mặt Trời: lúc hoàng hôn, chỗ mình đang quay ra xa Mặt Trời; trăng lưỡi liềm vẫn có một nửa được chiếu sáng.
- Đá và đất, bề mặt Trái Đất: lỗ trong đá bọt là do bọt khí trong dung nham; hố sâu nhất con người khoan vẫn nằm trong vỏ; lõi ngoài bọc lõi trong; cát thoát nước nhanh nhất so với đất mịn và đất đen.
- Sinh vật: ít thỏ tuyết thì ít linh miêu; ếch dưới nước lấy ô-xi qua da; thở chậm nhất khi ngủ.

## Thảo luận

## Đợt mẫu: trước và sau

Chủ đề `discoverer/cay-song-the-nao`, 22/12, nháp AI. Lựa chọn đúng in đậm. Câu chỉ đổi phản hồi, gợi ý hay lời dặn không nằm trong bảng.

| Bài · câu | Trước | Sau |
| --- | --- | --- |
| 1 · q2 | Tiny ___ soak up water from the soil. · Những ___ nhỏ li ti hút nước từ đất. (leaves · lá; **root hairs · lông hút**; seeds · hạt) | Underground, fuzzy ___ touch lots of wet soil. · Dưới lòng đất, những ___ mảnh như tơ chạm vào rất nhiều đất ẩm. (leaves · lá; **root hairs · lông hút**; seeds · hạt) |
| 1 · q5 | This plant grows in dry, cracked soil. Its roots find lots of water. · Cây này mọc trên đất khô nứt nẻ. Rễ của nó tìm được rất nhiều nước. **Sai** | You move a seedling. Its root hairs break off. What happens? · Em bứng một cây con đi trồng. Lông hút bị đứt. Chuyện gì xảy ra? (**it droops · cây rũ xuống**; it flowers · cây nở hoa; it grows faster · cây lớn nhanh hơn) |
| 2 · q2 | Water travels up a plant's stem. · Nước đi lên trong thân cây. **Đúng** | Cut flowers have no roots. Their stems still take up water. · Hoa cắt cành không còn rễ. Thân hoa vẫn hút được nước. **Đúng** |
| 2 · q6 | Na: This celery turned red. So water went up its stem. · Cọng cần tây này ngả đỏ. Vậy nước đã đi lên trong thân nó. **Đúng** | Na: A tree trunk carries water, just like a flower stem. · Thân cây gỗ to cũng đưa nước đi, y như thân bông hoa. **Đúng** |
| 3 · q2 | Plants make their own food. · Cây tự làm ra thức ăn cho mình. **Đúng** | On a sunny day, these leaves are making sugar. · Ngày nắng, những chiếc lá này đang làm ra đường. **Đúng** |
| 3 · q4 | Why are most leaves wide and flat? · Vì sao phần lớn lá cây rộng và dẹt? (**to catch lots of sunlight · để hứng thật nhiều nắng**; to collect rain · để hứng nước mưa; to feed caterpillars · để làm mồi cho sâu) | Why are most leaves wide and flat? · Vì sao phần lớn lá cây rộng và dẹt? (**to catch sunlight · để hứng nắng**; to collect rain · để hứng nước mưa; to feed caterpillars · để làm mồi cho sâu) |
| 4 · q2 | A ___ changes only one thing at a time. · Một ___ mỗi lần chỉ đổi một thứ. (result · kết quả; **fair test · thử nghiệm công bằng**; seedling · cây con) | Same seeds, same pots, one change. That is a ___. · Cùng hạt, cùng chậu, chỉ đổi một thứ. Đó là ___. (result · kết quả; **fair test · thử nghiệm công bằng**; seedling · cây con) |
| 4 · q5 | Which plant had everything it needed? · Cây nào có đủ mọi thứ nó cần? (in the dark · để trong tối; no water · không tưới nước; **light and water · có ánh sáng và nước**) | Which plant did worst in this test? · Trong thử nghiệm này, cây nào yếu nhất? (in the dark · để trong tối; **no water · không tưới nước**; light and water · có ánh sáng và nước) |
| 5 · q1 | Which part of a plant makes seeds? · Bộ phận nào của cây làm ra hạt? (**the flower · hoa**; the roots · rễ; the leaves · lá) | An apple has seeds inside. Which part did it grow from? · Trong quả táo có hạt. Quả táo lớn lên từ bộ phận nào? (**the flower · hoa**; the roots · rễ; the leaves · lá) |
| 5 · q2 | The wind and bees carry ___ between flowers. · Gió và ong mang ___ đi giữa các bông hoa. (seeds · hạt; **pollen · phấn hoa**; petals · cánh hoa) | The yellow dust on this bee is ___. · Lớp bụi vàng trên mình con ong là ___. (seeds · hạt; **pollen · phấn hoa**; petals · cánh hoa) |
| 5 · q3 | Which of these carry pollen between flowers? · Những gì mang phấn đi giữa các bông hoa? (**a butterfly · con bướm**; **the wind · gió**; an earthworm · con giun đất; fish · cá) | Which of these carry pollen between flowers? · Những gì mang phấn đi giữa các bông hoa? (**a butterfly · con bướm**; **the wind · gió**; an earthworm · con giun đất; sunlight · ánh nắng) |
| 5 · q4 | Corn has big, bright flowers to call in bees. · Cây ngô có hoa to, rực rỡ để gọi ong tới. **Sai** | Corn needs bees to carry its pollen. · Cây ngô cần ong mang phấn đi. **Sai** |
| 5 · q6 | Na: Flowers smell nice and look pretty. That is all they do. · Hoa thơm và đẹp. Hoa chỉ làm có vậy thôi. **Sai** | Na: Flowers have bright petals so people will enjoy them. · Hoa có cánh rực rỡ là để cho người ta ngắm. **Sai** |
| 6 · q1 | Why do bees and butterflies visit flowers? · Vì sao ong và bướm tới thăm hoa? (**to drink nectar · để uống mật hoa**; to eat the petals · để ăn cánh hoa; to hide from rain · để trú mưa) | Why do bees and butterflies visit flowers? · Vì sao ong và bướm tới thăm hoa? (**to drink nectar · để uống mật hoa**; to eat the petals · để ăn cánh hoa; to help the flower · để giúp bông hoa) |
| 6 · q4 | Bees and butterflies that help flowers are ___. · Ong và bướm giúp hoa đều là ___. (nests · tổ ong; **pollinators · con vật thụ phấn**; petals · cánh hoa) | Some bats carry pollen. They are ___, too. · Có loài dơi mang phấn hoa. Chúng cũng là ___. (nests · tổ ong; **pollinators · con vật thụ phấn**; petals · cánh hoa) |
| 7 · q1 | Which seed rides the wind? · Hạt nào bay theo gió? (**maple seeds · quả cây phong**; a coconut · quả dừa; burrs · quả ké) | Which one needs a windy day to travel far? · Thứ nào cần ngày có gió để đi xa? (**maple seeds · quả cây phong**; a coconut · quả dừa; burrs · quả ké) |
| 7 · q2 | Burrs have tiny ___ that catch on fur. · Quả ké có những ___ nhỏ xíu vướng vào lông thú. (wings · cánh; **hooks · móc**; petals · cánh hoa) | A burr held on to my sock with tiny ___. · Quả ké bám vào tất của tớ nhờ những ___ nhỏ xíu. (wings · cánh; **hooks · móc**; petals · cánh hoa) |
| 7 · q5 | A big, heavy nut can blow far in the wind. · Một hạt to, nặng có thể bị gió thổi bay xa. **Sai** | Many seedlings sprout under one big tree. What do they lack? · Nhiều cây con mọc ngay dưới một cây to. Chúng thiếu gì? (a strong wind · gió mạnh; **light and room · ánh sáng và chỗ**; animal visitors · con vật ghé thăm) |
| 7 · q6 | Na: Apples fall right under the tree. So seeds never travel. · Táo rụng ngay dưới gốc cây. Vậy hạt không bao giờ đi xa. **Sai** | Na: Apples fall under the tree. So the seeds can't get away. · Táo rụng ngay dưới gốc cây. Vậy hạt chẳng đi đâu được. **Sai** |
| 8 · q1 | Which part of a potato grows a new plant? · Phần nào của củ khoai tây mọc thành cây mới? (**its eyes · mắt củ**; petals · cánh hoa; leaves · lá) | Which part of a potato grows a new plant? · Phần nào của củ khoai tây mọc thành cây mới? (**its eyes · mắt củ**; its roots · rễ; its leaves · lá) |
| 8 · q2 | A piece of stem that grows roots is a ___. · Một đoạn thân mọc ra rễ gọi là ___. (seed · hạt; **cutting · cành giâm**; flower · bông hoa) | This basil stem grew roots in water. It is a ___. · Đoạn thân húng quế này mọc rễ trong nước. Đó là ___. (seed · hạt; **cutting · cành giâm**; flower · bông hoa) |
| 8 · q6 | Na: Every plant starts as a seed. There is no other way. · Cây nào cũng bắt đầu từ hạt. Không có cách nào khác. **Sai** | Na: This baby strawberry grew from its parent's long stem. · Cây dâu tây con này mọc ra từ thân dài của cây mẹ. **Đúng** |

Số đo của chủ đề mẫu:

| | Trước | Sau |
| --- | --- | --- |
| Na nói đúng | 2/9 | 3/9 |
| Câu đúng/sai: Đúng · Sai | 5 · 11 | 6 · 8 |
| `single_choice` có đáp án đúng là lựa chọn dài nhất (EN) | 6/12 | 4/14 |
| Cảnh báo quiz dễ đoán (các mã của SK-191) | 5 | 0 |

## Đợt còn lại: trước và sau

Duy duyệt mẫu 22/12 ("Sửa tiếp"). 13 chủ đề, 117 câu đổi chữ hỏi, lựa chọn hoặc đáp án, nháp AI. Câu chỉ đổi phản hồi, gợi ý hay lời dặn không nằm trong bảng.

Số đo quiz, chỉ bài đang mở (gồm cả chủ đề mẫu):

| Chủ đề | Na nói đúng | Đúng · Sai | Đáp án đúng dài nhất (EN) | Cảnh báo dễ đoán |
| --- | --- | --- | --- | --- |
| `cay-song-the-nao` | 2/9 → 3/9 | 5 · 11 → 6 · 8 | 6/12 → 4/14 | 5 → 0 |
| `am-thanh-quanh-ta` | 2/7 → 3/7 | 8 · 7 → 6 · 8 | 2/8 → 3/9 | 2 → 0 |
| `anh-sang-bong-va-cau-vong` | 2/8 → 3/8 | 7 · 10 → 7 · 9 | 4/8 → 2/9 | 3 → 0 |
| `nuoc-doi-dang` | 2/7 → 3/7 | 6 · 7 → 5 · 7 | 3/9 → 3/10 | 2 → 0 |
| `he-mat-troi` | 1/8 → 3/8 | 2 · 8 → 4 · 6 | 5/16 → 5/16 | 3 → 0 |
| `be-mat-trai-dat` | 2/5 → 2/5 | 2 · 3 → 2 · 3 | 3/13 → 3/13 | 1 → 0 |
| `song-ho-va-vong-tuan-hoan-nuoc` | 2/7 → 3/7 | 6 · 7 → 5 · 8 | 3/9 → 3/9 | 1 → 0 |
| `thoi-tiet-va-thien-tai` | 2/5 → 2/5 | 4 · 6 → 4 · 6 | 2/8 → 3/8 | 4 → 2 |
| `da-va-dat` | 6/14 → 5/14 | 7 · 8 → 6 · 9 | 11/34 → 13/34 | 4 → 0 |
| `dai-duong` | 4/8 → 3/8 | 5 · 6 → 4 · 7 | 7/16 → 7/16 | 1 → 0 |
| `khung-long` | 2/5 → 2/5 | 2 · 3 → 2 · 3 | 9/18 → 8/18 | 3 → 0 |
| `bao-ve-thien-nhien` | 2/6 → 2/6 | 8 · 5 → 7 · 5 | 1/7 → 2/8 | 4 → 0 |
| `ho-hap` | 2/4 → 2/4 | 4 · 4 → 4 · 4 | 0/7 → 0/7 | 0 → 0 |
| `nao-bo-va-giac-quan` | 2/4 → 2/4 | 2 · 2 → 2 · 2 | 2/11 → 2/11 | 1 → 0 |
| **Cả nhóm** | 33/97 → 38/97 | 68 · 87 → 64 · 85 | 58/176 → 58/182 | 34 → 2 |

### `am-thanh-quanh-ta`

| Bài · câu | Trước | Sau |
| --- | --- | --- |
| 1 · q1 | What starts every sound? · Mọi âm thanh bắt đầu từ đâu? (**something shaking · một vật đang rung**; something very big · một vật rất to; something keeping still · một vật đứng yên) | What starts every sound? · Mọi âm thanh bắt đầu từ đâu? (**something shaking · một vật đang rung**; something very big · một vật rất to; a strong wind · gió mạnh) |
| 1 · q2 | The fast shaking of a bee's wings is a ___. · Cánh ong đập thật nhanh, đó là một ___. (**vibration · rung động**; shadow · cái bóng; rainbow · cầu vồng) | A lion roars. Its call starts with a ___ in its throat. · Sư tử gầm. Tiếng gầm bắt đầu từ một ___ trong cổ họng. (**vibration · rung động**; shadow · cái bóng; buzz · tiếng vo ve) |
| 1 · q5 | Crashing waves make the air vibrate. · Sóng đập vào đá làm không khí rung lên. **Đúng** | The wind stops. These leaves will keep on rustling. · Gió ngừng thổi. Những chiếc lá này vẫn kêu xào xạc. **Sai** |
| 1 · q6 | Na: This cricket sits still. So nothing shakes when it chirps. · Con dế này ngồi yên. Vậy khi nó kêu, không có gì rung cả. **Sai** | Na: This cricket chirps while it sits still. So it chirps without shaking. · Con dế này ngồi yên mà vẫn kêu. Vậy nó kêu mà không cần rung. **Sai** |
| 2 · q1 | What carries the gibbon's song to your ears? · Cái gì mang tiếng hót của vượn tới tai em? (**the air · không khí**; sunlight · ánh nắng; the clouds · những đám mây) | What carries the gibbon's song to your ears? · Cái gì mang tiếng hót của vượn tới tai em? (**the air · không khí**; sunlight · ánh nắng; the wind · gió) |
| 2 · q2 | Sound can ___ through the ground. · Âm thanh có thể ___ qua mặt đất. (**travel · đi**; grow · mọc; sparkle · lấp lánh) | An elephant's rumble shakes the ground. The ground is a ___. · Tiếng voi rền làm rung mặt đất. Mặt đất là một ___. (**solid · vật rắn**; liquid · chất lỏng; gas · chất khí) |
| 2 · q5 | Space is silent because there is no air. · Ngoài vũ trụ im lặng vì không có không khí. **Đúng** | An astronaut claps in space. Her friend can hear it. · Một phi hành gia vỗ tay ngoài vũ trụ. Bạn của cô nghe được. **Sai** |
| 3 · q1 | Humpback whales make long ___ under the sea. · Cá voi lưng gù tạo ra những ___ dài dưới biển. (**songs · bài hát**; stones · hòn đá; shadows · cái bóng) | A humpback calls for ten minutes. That is its ___. · Cá voi lưng gù kêu suốt mười phút. Đó là ___ của nó. (**song · bài hát**; splash · cú quẫy nước; bubbles · bong bóng nước) |
| 4 · q2 | Far away, a wolf's howl sounds ___. · Ở thật xa, tiếng sói tru nghe ___. (**quiet · nhỏ**; bright · sáng chói; sticky · dính) | The wolf walks far away. Its howl now sounds ___. · Con sói đi ra thật xa. Giờ tiếng tru của nó nghe ___. (**quiet · nhỏ**; bright · sáng chói; louder · to hơn) |
| 4 · q3 | Which of these make loud sounds? · Những thứ nào tạo ra tiếng to? (**a huge waterfall · thác nước khổng lồ**; a butterfly · con bướm; **crashing waves · sóng đập vào đá**; falling snow · tuyết đang rơi) | Which of these shake the air hard? · Những thứ nào làm không khí rung thật mạnh? (**a huge waterfall · thác nước khổng lồ**; a butterfly · con bướm; **crashing waves · sóng đập vào đá**; falling snow · tuyết đang rơi) |
| 5 · q1 | A bullfrog's croak is very ___. · Tiếng kêu của ễnh ương rất ___. (**low · thấp**; high · cao; quiet · nhỏ) | This lion's throat shakes slowly. Its roar sounds ___. · Cổ họng con sư tử này rung chậm. Tiếng gầm của nó nghe ___. (**low · thấp**; high · cao; quiet · nhỏ) |
| 6 · q2 | Bats listen for the ___ of their clicks. · Dơi lắng nghe ___ của tiếng lách cách mình phát ra. (**echo · tiếng vọng**; colour · màu sắc; flash · ánh chớp) | The click hits a moth. Then the bat hears the ___. · Tiếng lách cách chạm con bướm đêm. Rồi dơi nghe thấy ___. (**echo · tiếng vọng**; buzz · tiếng vo ve; flash · ánh chớp) |
| 6 · q5 | In muddy river water, this dolphin can still find fish. · Trong nước sông đục ngầu, con cá heo này vẫn tìm được cá. **Đúng** | This river is muddy. The dolphin must wait for clear water. · Sông này đục ngầu. Cá heo phải đợi nước trong mới săn được. **Sai** |
| 7 · q1 | An echo is a sound that bounces back. · Tiếng vọng là âm thanh dội ngược lại. **Đúng** | In a snowy forest, echoes quickly ___. · Trong rừng tuyết, tiếng vọng nhanh chóng ___. (**fade · mất dần**; bounce · dội lại; grow · lớn lên) |
| 7 · q2 | In a snowy forest, echoes quickly ___. · Trong rừng tuyết, tiếng vọng nhanh chóng ___. (**fade · mất dần**; bounce · dội lại; grow · lớn lên) | What does a place need to make an echo? · Một nơi cần có gì thì mới có tiếng vọng? (**hard, flat walls · vách cứng và phẳng**; a strong wind · gió mạnh; a dark night · đêm tối) |
| 7 · q5 | A far wall sends the echo back quickly. · Vách ở xa gửi tiếng vọng về rất nhanh. **Sai** | The wolf walks closer to the cliff. Its echo comes sooner. · Sói đi lại gần vách núi. Tiếng vọng về sớm hơn. **Đúng** |
| 7 · q6 | Na: The cliff sent back a howl. So cliffs make sounds. · Vách núi gửi lại một tiếng tru. Vậy vách núi tự tạo ra âm thanh. **Sai** | Na: A second howl comes from the cliff. It is the wolf's own voice. · Có tiếng tru thứ hai từ vách núi. Đó là giọng của chính con sói. **Đúng** |

### `anh-sang-bong-va-cau-vong`

| Bài · câu | Trước | Sau |
| --- | --- | --- |
| 1 · q1 | What do we need to see things? · Ta cần gì để nhìn thấy mọi vật? (**light · ánh sáng**; wind · gió; soil · đất) | In total darkness, what would help you see? · Trong bóng tối hoàn toàn, cái gì giúp em nhìn thấy? (**a light · một chiếc đèn**; big bat eyes · mắt to như mắt dơi; a magnifying glass · kính lúp) |
| 1 · q6 | Na: Owls hunt at night. So owls see in total darkness. · Cú đi săn ban đêm. Vậy cú nhìn được trong bóng tối hoàn toàn. **Sai** | Na: Owls hunt at night. So owls do not need light. · Cú đi săn ban đêm. Vậy cú không cần ánh sáng. **Sai** |
| 3 · q1 | Light travels in ___ lines, like sunbeams. · Ánh sáng đi theo đường ___, như tia nắng. (**straight · thẳng**; curvy · uốn khúc; dotted · đứt quãng) | Mist shows us each sunbeam. Every beam is ___. · Sương cho ta thấy từng tia nắng. Tia nào cũng ___. (**straight · thẳng**; curvy · uốn khúc; dotted · đứt quãng) |
| 3 · q2 | Leaves ___ the sunlight, so the forest floor is dim. · Lá ___ ánh nắng, nên nền rừng tối mờ. (**block · chắn**; make · tạo ra; turn · làm rẽ) | Many leaves overlap here. They ___ the sunlight. · Nhiều lớp lá chồng lên nhau ở đây. Chúng ___ ánh nắng. (**block · chắn**; make · tạo ra; turn · làm rẽ) |
| 4 · q1 | Which one is transparent? · Vật nào trong suốt? (**clear stream water · nước suối trong**; a stone · hòn đá; a tree trunk · thân cây) | Which one is transparent? · Vật nào trong suốt? (**stream water · nước suối**; a leaf in the sun · chiếc lá trong nắng; a tree trunk · thân cây) |
| 4 · q2 | A rock is ___. No light gets through it. · Hòn đá là vật ___. Không chút ánh sáng nào qua được. (**opaque · chắn sáng**; wet · ướt; soft · mềm) | This tree trunk stops all the light. It is ___. · Thân cây này chặn hết ánh sáng. Nó là vật ___. (**opaque · chắn sáng**; transparent · trong suốt; translucent · trong mờ) |
| 5 · q2 | The edge of a shadow is its ___. · Mép của cái bóng là ___ của nó. (**outline · đường viền**; colour · màu sắc; size · kích thước) | You draw along the edge of a shadow. That is its ___. · Em vẽ men theo mép của cái bóng. Đó là ___ của nó. (**outline · đường viền**; colour · màu sắc; size · kích thước) |
| 5 · q3 | Opaque things block light. Which makes the darkest shadow? · Vật chắn sáng chặn ánh sáng. Thứ nào tạo ra bóng tối nhất? (**a tortoise shell · mai rùa**; a clear icicle · cột băng trong; a thin leaf · chiếc lá mỏng; thick fog · sương mù dày) | In the sun, which one makes the darkest shadow? · Ngoài nắng, thứ nào tạo ra bóng tối nhất? (**a tortoise shell · mai rùa**; a clear icicle · cột băng trong; a thin leaf · chiếc lá mỏng; thick fog · sương mù dày) |
| 6 · q6 | Na: At noon the Sun is high. So my shadow is short. · Giữa trưa Mặt Trời ở cao. Vậy bóng của Na ngắn. **Đúng** | Na: The Sun is going down. My shadow is getting longer. · Mặt Trời đang xuống thấp. Bóng của Na đang dài ra. **Đúng** |
| 7 · q6 | Na: Bark is rough, not shiny. So it reflects no light. · Vỏ cây sần sùi, không bóng. Vậy nó không hắt lại chút ánh sáng nào. **Sai** | Na: Bark is rough, not shiny. So light does not bounce off. · Vỏ cây sần sùi, không bóng. Vậy ánh sáng không hắt lại từ nó. **Sai** |
| 8 · q1 | To see a rainbow, we need sunshine and rain. · Muốn thấy cầu vồng, ta cần có nắng và mưa. **Đúng** | The prism added no paint. Light was already a ___. · Lăng kính không tô thêm màu. Ánh sáng vốn đã là một ___. (**mix · hỗn hợp**; shadow · cái bóng; cloud · đám mây) |
| 8 · q2 | Sunlight is a ___ of many colours. · Ánh nắng là một ___ của nhiều màu. (**mix · hỗn hợp**; shadow · cái bóng; cloud · đám mây) | What splits sunlight into rainbow colours? · Cái gì tách ánh nắng thành các màu cầu vồng? (white clouds · mây trắng; **raindrops · giọt mưa**; the wind · gió) |
| 8 · q6 | Na: Sunlight looks white. So it has just one colour. · Ánh nắng trông màu trắng. Vậy nó chỉ có một màu. **Sai** | Na: There is no rainbow today. Sunlight still has red in it. · Hôm nay không có cầu vồng. Trong ánh nắng vẫn có màu đỏ. **Đúng** |

### `nuoc-doi-dang`

| Bài · câu | Trước | Sau |
| --- | --- | --- |
| 1 · q2 | A ___ keeps its own shape. · Một ___ luôn giữ nguyên hình dạng của nó. (liquid · chất lỏng; **solid · vật rắn**; gas · chất khí) | Put this stone in a cup. It looks the same. It is a ___. · Thả hòn đá này vào cốc, nó trông vẫn thế. Nó là ___. (liquid · chất lỏng; **solid · vật rắn**; gas · chất khí) |
| 1 · q4 | Air spreads out to fill a whole bubble. So the air inside is a gas. · Không khí lan ra đầy cả cái bọt. Vậy không khí bên trong là chất khí. **Đúng** | You put each one in a big, empty jar. Which fills it all? · Cho từng thứ vào một cái lọ to rỗng. Thứ nào lan ra đầy cả lọ? (a few pebbles · vài hòn cuội; **a little air · một chút không khí**; a little water · một chút nước) |
| 1 · q5 | Red-hot lava moves down a volcano. It keeps its own shape. · Dung nham đỏ rực đi xuống sườn núi lửa. Nó giữ nguyên hình dạng của mình. **Sai** | Lava is melted rock. So lava is a solid, like rock. · Dung nham là đá nóng chảy. Vậy dung nham là vật rắn như đá. **Sai** |
| 2 · q5 | Pour water on dry soil. Bubbles come up from it. · Tưới nước lên đất khô. Bọt khí sủi lên từ đất. **Đúng** | You water this dry soil. The air stays down in the gaps. · Em tưới nước lên đất khô này. Không khí vẫn nằm trong các khe. **Sai** |
| 2 · q6 | Na: The bottle looks empty. But it is full of air. · Cái chai trông như rỗng. Nhưng bên trong đầy không khí. **Đúng** | Na: Pour water into this bottle. Some air must come out. · Rót nước vào chai này đi. Không khí sẽ phải đi ra. **Đúng** |
| 3 · q1 | Which one shows melting? · Cảnh nào cho thấy băng đang tan? (frozen lake · hồ đóng băng; **melting snow · tuyết đang tan**; pebbles · đá cuội) | Which one is turning into water? · Thứ nào đang biến thành nước? (frozen lake · hồ đóng băng; **snow in spring sun · tuyết dưới nắng xuân**; pebbles · đá cuội) |
| 4 · q6 | Na: The small ice in the sun melted first. So big ice needs a hotter place to melt. · Viên băng nhỏ ngoài nắng tan trước. Vậy băng to cần chỗ nóng hơn mới tan. **Sai** | Na: Big ice melts at zero degrees, just like small ice. · Băng to cũng tan ở không độ C, y như viên băng nhỏ. **Đúng** |
| 5 · q5 | Mai tests sun and shade. Which pair is fair? · Mai thử để nước ở chỗ nắng và chỗ râm. Cặp đĩa nào công bằng? (a wide dish and a deep cup · một đĩa rộng và một cốc sâu; **two same dishes, same water · hai đĩa giống nhau, nước bằng nhau**; one full dish, one half full · một đĩa đầy, một đĩa vơi) | Mai tests sun and shade. Which pair is fair? · Mai thử để nước ở chỗ nắng và chỗ râm. Cặp đĩa nào công bằng? (a wide dish and a deep cup · một đĩa rộng và một cốc sâu; **same dishes, same water · đĩa giống nhau, nước bằng nhau**; one full dish, one half full · một đĩa đầy, một đĩa vơi) |
| 5 · q6 | Na: I cannot see the water. So it is gone forever. · Không thấy nước đâu nữa. Vậy là nước mất hẳn rồi. **Sai** | Na: The puddle is dry. So its water has disappeared. · Vũng nước khô rồi. Vậy nước trong vũng đã biến mất. **Sai** |
| 6 · q1 | What forms on cool leaves early in the morning? · Sáng sớm, thứ gì đọng trên lá cây mát lạnh? (sand · cát; **dew · sương**; salt · muối) | What forms on cool leaves early in the morning? · Sáng sớm, thứ gì đọng trên lá cây mát lạnh? (rain · nước mưa; **dew · sương**; salt · muối) |

### `he-mat-troi`

| Bài · câu | Trước | Sau |
| --- | --- | --- |
| 1 · q6 | Na: The Sun crosses our sky, so it goes around Earth. · Mặt Trời đi ngang bầu trời, vậy là Mặt Trời đi quanh Trái Đất. **Sai** | Na: At sunset, the Sun is not dropping. We are turning away. · Lúc hoàng hôn, Mặt Trời không đi xuống. Chính ta đang quay đi. **Đúng** |
| 2 · q2 | One trip around the Sun takes one ___. · Đi một vòng quanh Mặt Trời mất một ___. (day · ngày; **year · năm**; month · tháng) | From one birthday to the next, Earth goes round once. That takes one ___. · Từ sinh nhật này tới sinh nhật sau, Trái Đất đi đúng một vòng. Vòng đó mất một ___. (day · ngày; **year · năm**; month · tháng) |
| 3 · q2 | The Sun is a huge ball of hot ___. · Mặt Trời là một quả cầu ___ rất nóng, khổng lồ. (rock · đá; water · nước; **gas · khí**) | You could not stand on the Sun. It is all hot ___. · Em không thể đứng trên Mặt Trời. Nó toàn là ___ rất nóng. (rock · đá; water · nước; **gas · khí**) |
| 3 · q3 | Which ones are stars? · Những thứ nào là ngôi sao? (**the Sun from space · Mặt Trời chụp từ vũ trụ**; the full Moon · trăng tròn; **the setting Sun · Mặt Trời lúc lặn**; street lamps · đèn đường; **stars over the desert · sao trên sa mạc**) | Which ones are stars? · Những thứ nào là ngôi sao? (**the Sun from space · Mặt Trời chụp từ vũ trụ**; the full Moon · trăng tròn; **the setting Sun · Mặt Trời lúc lặn**; street lamps · đèn đường; **dots over the desert · chấm sáng trên sa mạc**) |
| 3 · q6 | Na: Stars are tiny dots. The Sun is too big to be one. · Sao chỉ là những chấm nhỏ xíu. Mặt Trời to thế, không thể là sao được. **Sai** | Na: Stars look tiny. The Sun looks big. So it is no star. · Sao trông nhỏ xíu. Mặt Trời trông to. Vậy Mặt Trời không phải là sao. **Sai** |
| 4 · q2 | Each shape of the Moon is a ___. · Mỗi hình dạng của trăng là một ___. (star · ngôi sao; cloud · đám mây; **phase · pha**) | Tonight we see half a Moon. That is one ___ of the Moon. · Tối nay ta thấy nửa vầng trăng. Đó là một ___ của trăng. (star · ngôi sao; orbit · quỹ đạo; **phase · pha**) |
| 4 · q6 | Na: The Moon looks thin because Earth's shadow covers it. · Trăng trông mảnh vì bóng Trái Đất che mất. **Sai** | Na: The Moon is thin today. The Sun still lights half of it. · Hôm nay trăng mảnh. Mặt Trời vẫn chiếu sáng một nửa Mặt Trăng. **Đúng** |
| 7 · q1 | Which one is a comet? · Đâu là sao chổi? (shooting star · sao băng; **comet · sao chổi**; thin crescent Moon · trăng lưỡi liềm) | Which one is made of ice and dust? · Thứ nào làm từ băng và bụi? (shooting star · sao băng; **comet · sao chổi**; thin crescent Moon · trăng lưỡi liềm) |

### `be-mat-trai-dat`

| Bài · câu | Trước | Sau |
| --- | --- | --- |
| 2 · q1 | Very big areas of salty water are called ___. · Những vùng nước mặn rất rộng lớn gọi là ___. (**oceans · đại dương**; continents · châu lục; islands · hòn đảo) | The Pacific and the Atlantic are both ___. · Thái Bình Dương và Đại Tây Dương đều là ___. (**oceans · đại dương**; continents · châu lục; islands · hòn đảo) |
| 3 · q2 | The ___ is in the middle of Earth. · Ở chính giữa Trái Đất là ___. (crust · vỏ Trái Đất; **core · nhân Trái Đất**; mantle · lớp manti) | You dig past the mantle. Next you reach the ___. · Em đào qua hết lớp manti. Tiếp theo em gặp ___. (crust · vỏ Trái Đất; **core · nhân Trái Đất**; mantle · lớp manti) |
| 4 · q6 | Na: I only see volcanoes on TV, so Vietnam has none. · Chỉ thấy núi lửa trên ti vi, nên Việt Nam không có. **Sai** | Na: Our hills are quiet and green. So Vietnam has no volcanoes. · Đồi núi nước mình yên tĩnh, xanh mát. Vậy Việt Nam không có núi lửa. **Sai** |

### `song-ho-va-vong-tuan-hoan-nuoc`

| Bài · câu | Trước | Sau |
| --- | --- | --- |
| 1 · q2 | The place where a river begins is its ___. · Nơi một dòng sông bắt đầu gọi là ___ của sông. (mouth · cửa sông; **source · nguồn**; cloud · đám mây) | This creek starts in snowy peaks. The peaks are its ___. · Con suối này bắt đầu từ đỉnh núi tuyết. Đó là ___ của nó. (mouth · cửa sông; **source · nguồn**; cloud · đám mây) |
| 1 · q5 | Two streams meet. Now the river has more water. · Hai dòng suối gặp nhau. Lúc này dòng sông có nhiều nước hơn. **Đúng** | Near the sea, a river gets smaller and smaller. · Càng ra gần biển, dòng sông càng nhỏ lại. **Sai** |
| 2 · q1 | Which one is a waterfall? · Hình nào là thác nước? (rushing stream · suối chảy xiết; still lake · hồ phẳng lặng; **falls in a forest · những dòng thác giữa rừng**) | Where does the water drop over a cliff? · Ở đâu nước đổ xuống qua vách đá? (rushing stream · suối chảy xiết; still lake · hồ phẳng lặng; **a river in the forest · dòng sông giữa rừng**) |
| 3 · q2 | In slow water, sand and mud ___ to the bottom. · Ở chỗ nước chảy chậm, cát và bùn ___ xuống đáy. (float · nổi; freeze · đóng băng; **settle · lắng**) | The river slows at this bend. Its mud will ___. · Tới khúc quanh này, sông chảy chậm lại. Bùn sẽ ___. (float · nổi lên; freeze · đóng băng; **settle · lắng xuống**) |
| 4 · q1 | Where do migrating birds stop to rest and feed? · Chim di cư dừng chân ở đâu để nghỉ và kiếm ăn? (icy mountain peaks · đỉnh núi phủ băng; **wetland · vùng ngập nước**; dry sand dunes · đồi cát khô) | A tired crane flies by. Where will it stop to eat? · Một con sếu mỏi cánh bay qua. Nó sẽ dừng ở đâu để kiếm ăn? (icy mountain peaks · đỉnh núi phủ băng; **wetland · vùng ngập nước**; dry sand dunes · đồi cát khô) |
| 4 · q2 | A ___ soaks up rain like a sponge. · Như miếng bọt biển, ___ giữ lấy nước mưa. (waterfall · thác nước; **wetland · vùng ngập nước**; volcano · núi lửa) | Rain fell for weeks with no flood. This ___ held it. · Mưa mấy tuần liền mà không lụt. Nước mưa đã được ___ giữ lại. (waterfall · thác nước; **wetland · vùng ngập nước**; canyon · hẻm núi) |
| 5 · q2 | Water held deep in sand and rock is ___. · Nước nằm sâu trong cát và đá là ___. (sea water · nước biển; **groundwater · nước ngầm**; river water · nước sông) | People dig a well. The water that fills it is ___. · Người ta đào một cái giếng. Nước dâng lên trong giếng là ___. (sea water · nước biển; **groundwater · nước ngầm**; river water · nước sông) |
| 6 · q6 | Na: This rain is new water. The clouds made it from nothing. · Mưa này là nước mới. Mây tự làm ra nước từ chỗ không có gì. **Sai** | Na: This rain is new water. The clouds just made it. · Mưa này là nước mới. Mây vừa mới làm ra nó. **Sai** |
| 7 · q5 | Fish that cling to rocks often live in fast streams. · Cá biết bám chặt vào đá thường sống ở suối xiết. **Đúng** | A fish that clings to rocks needs a still pond. · Loài cá biết bám vào đá thì cần ao nước lặng. **Sai** |
| 7 · q6 | Na: Dragonflies fly in the sky. So they do not live in water. · Chuồn chuồn bay trên trời. Vậy chuồn chuồn không sống dưới nước. **Sai** | Na: This dragonfly did not always fly. It once lived underwater. · Con chuồn chuồn này đâu phải lúc nào cũng bay. Hồi nhỏ nó sống dưới nước. **Đúng** |

### `thoi-tiet-va-thien-tai`

| Bài · câu | Trước | Sau |
| --- | --- | --- |
| 1 · q2 | Dark ___ can bring rain. · Những đám ___ đen có thể mang mưa tới. (smoke · khói; cotton · bông; **clouds · mây**) | Fog on glass and ___ are both tiny water drops. · Sương mờ trên kính lạnh và ___ đều là những giọt nước li ti. (smoke · khói; cotton · bông; **clouds · mây**) |
| 2 · q2 | In a storm, ___ is a giant spark of electricity. · Trong cơn giông, ___ là tia lửa điện khổng lồ. (**lightning · tia sét**; hail · mưa đá; rain · mưa) | You see ___ first. The thunder comes after. · Em thấy ___ trước, rồi mới nghe tiếng sấm. (**lightning · tia sét**; hail · mưa đá; rain · mưa) |
| 3 · q2 | A ___ is a giant spinning storm. · Cơn gió xoáy khổng lồ gọi là ___. (**typhoon · bão**; thunderstorm · giông; breeze · gió nhẹ) | This storm spins over the warm sea for days. It is a ___. · Cơn gió xoáy này quay trên biển ấm suốt mấy ngày. Đó là ___. (**typhoon · bão**; thunderstorm · giông; breeze · gió nhẹ) |
| 4 · q1 | Which picture shows a flood? · Hình nào cho thấy có lũ lụt? (a cracked field · ruộng khô nứt nẻ; **a flooded field · ruộng ngập nước**; a green field · ruộng lúa xanh) | Which picture shows a flood? · Hình nào cho thấy có lũ lụt? (a cracked field · ruộng khô nứt nẻ; **a field under water · ruộng ngập nước**; a green field · ruộng lúa xanh) |
| 4 · q2 | A long time with too little rain is a ___. · Mưa quá ít trong thời gian dài gọi là ___. (**drought · hạn hán**; flood · lũ lụt; storm · bão) | It has hardly rained since spring. This is a ___. · Từ mùa xuân tới giờ hầu như không mưa. Đây là một đợt ___. (**drought · hạn hán**; flood · lũ lụt; storm · bão) |
| 5 · q2 | Rain water rushes down very fast. We call it a ___. · Nước mưa đổ xuống rất nhanh, rất mạnh. Ta gọi đó là ___. (landslide · sạt lở đất; **flash flood · lũ quét**; drought · hạn hán) | In minutes, this small stream became a roaring torrent. It is a ___. · Chỉ vài phút, con suối nhỏ đã thành dòng nước ầm ầm. Đó là ___. (landslide · sạt lở đất; **flash flood · lũ quét**; drought · hạn hán) |
| 5 · q4 | After heavy mountain rain, which floods fastest? · Mưa to trên núi, chỗ nào dâng nước nhanh nhất? (a wide river on the plain · sông rộng ở đồng bằng; **a small mountain stream · suối nhỏ trên núi**; a village pond · ao làng) | After heavy mountain rain, which floods fastest? · Mưa to trên núi, chỗ nào dâng nước nhanh nhất? (a wide river on the plain · sông rộng ở đồng bằng; **a small, steep stream · suối nhỏ và dốc**; a village pond · ao làng) |

### `da-va-dat`

| Bài · câu | Trước | Sau |
| --- | --- | --- |
| 1 · q1 | What are mountains made of? · Núi được tạo nên từ gì? (**rock · đá**; soil · đất; ice · nước đá) | Under the trees on a mountain, what is there most? · Dưới lớp cây trên núi, thứ gì có nhiều nhất? (**rock · đá**; soil · đất; ice · nước đá) |
| 2 · q2 | Granite has lots of shiny ___. · Đá hoa cương có nhiều ___ lấp lánh. (holes · lỗ; layers · lớp; **grains · hạt**) | The shiny dots in granite are its ___. · Những chấm lấp lánh trong đá hoa cương là các ___ của nó. (holes · lỗ; layers · lớp; **grains · hạt**) |
| 2 · q3 | Which rocks have tiny holes? · Những hòn đá nào có lỗ nhỏ li ti? (granite · đá hoa cương; **pumice · đá bọt**; **basalt · đá ba-dan**; sandstone · sa thạch) | Which rocks have tiny holes? · Những hòn đá nào có lỗ nhỏ li ti? (granite · đá hoa cương; **pumice · đá bọt**; **basalt · đá ba-dan**; chalk · đá phấn) |
| 2 · q4 | Which rock is made of thin, flat sheets? · Hòn đá nào gồm nhiều tấm mỏng xếp chồng? (**slate · đá phiến**; pink granite · đá hoa cương hồng; chalk · đá phấn) | What made the tiny holes in pumice? · Điều gì tạo ra những lỗ nhỏ trong đá bọt? (drops of rain · giọt mưa rơi xuống; **bubbles in hot lava · bọt khí trong dung nham**; worms digging · giun đào) |
| 5 · q1 | What do you use to drop water on a rock? · Em dùng gì để nhỏ nước lên hòn đá? (magnifying glass · kính lúp; torch · đèn pin; **dropper · ống nhỏ giọt**) | You need just a tiny bit of water. What works best? · Em chỉ cần một chút xíu nước. Dùng gì hợp nhất? (a cup of water · cốc nước; a metal spoon · thìa inox; **dropper · ống nhỏ giọt**) |
| 5 · q6 | Na: Rocks are solid, so water can never get in. · Đá rắn chắc, nên nước không bao giờ vào được. **Sai** | Na: Rocks are solid, so water stays on top. · Đá rắn chắc, nên nước đọng ở bên trên. **Sai** |
| 10 · q1 | What do dead leaves slowly rot into? · Lá rụng mục dần thành gì? (**dark humus · mùn sẫm màu**; sand · cát; red soil · đất đỏ) | Leaves fell here three years ago. What are they now? · Lá rụng ở đây từ ba năm trước. Giờ chúng thành gì? (**dark humus · mùn sẫm màu**; sand · cát; red soil · đất đỏ) |
| 10 · q2 | Earthworms dig ___ that let air into the soil. · Giun đất đào những ___ cho không khí vào đất. (leaves · lá cây; **tunnels · đường hầm**; roots · rễ cây) | Rain runs down the ___ that worms dug. · Nước mưa chảy xuống theo những ___ giun đã đào. (leaves · lá cây; **tunnels · đường hầm**; roots · rễ cây) |
| 11 · q1 | Which tool do you use to time the water? · Dụng cụ nào đo thời gian nước chảy? (a thermometer · nhiệt kế; a ruler · thước kẻ; **a timer · đồng hồ**) | How long did the water take? What tells you? · Nước chảy hết bao lâu? Thứ gì cho em biết? (a thermometer · nhiệt kế; a ruler · thước kẻ; **a timer · đồng hồ**) |
| 11 · q2 | In a ___, you change only one thing. · Trong ___, em chỉ thay đổi một thứ. (**fair test · thí nghiệm công bằng**; result · kết quả; bar chart · biểu đồ cột) | You changed the soil and the water. It is not a ___. · Em đổi cả đất lẫn lượng nước. Vậy chưa phải là ___. (**fair test · thí nghiệm công bằng**; result · kết quả; bar chart · biểu đồ cột) |
| 12 · q1 | Which one is topsoil? · Đâu là đất mặt? (**topsoil · đất mặt**; bedrock · đá gốc; broken rock · đá vụn) | You plant a bean seed. Which layer do you use? · Em gieo một hạt đậu. Em gieo vào lớp nào? (**topsoil · đất mặt**; bedrock · đá gốc; broken rock · đá vụn) |
| 12 · q6 | Na: Under our garden, there is soil all the way down. · Dưới vườn nhà mình, xuống sâu mãi vẫn toàn là đất. **Sai** | Na: If I keep digging here, I will keep finding soil. · Cứ đào mãi ở đây thì vẫn gặp đất thôi. **Sai** |
| 13 · q3 | Where is the crust thick? · Vỏ Trái Đất dày ở những nơi nào? (**high snowy mountains · dãy núi cao phủ tuyết**; deep open ocean · đại dương sâu, xa bờ; **wide flat grassland · đồng cỏ phẳng rộng**; whale in the open ocean · cá voi giữa đại dương) | Where does the deepest hole people drilled end? · Hố khoan sâu nhất của con người dừng ở đâu? (down in the mantle · trong lớp manti; **still in the crust · vẫn trong vỏ Trái Đất**; right in the core · ngay trong nhân) |
| 14 · q5 | The core layer of liquid metal is the ___. · Phần nhân làm bằng kim loại lỏng là ___. (**outer core · nhân ngoài**; inner core · nhân trong; mantle · lớp manti) | Go down past the mantle. First you reach the ___. · Đi sâu qua lớp manti. Em gặp ___ trước tiên. (**outer core · nhân ngoài**; inner core · nhân trong; mantle · lớp manti) |
| 14 · q6 | Na: Nobody has visited the core, so we know nothing. · Chưa ai xuống tới nhân, nên mình chẳng biết gì về nó. **Sai** | Na: Nobody has been to the core. So we are guessing. · Chưa ai xuống tới nhân. Vậy là mình đang đoán mò. **Sai** |

### `dai-duong`

| Bài · câu | Trước | Sau |
| --- | --- | --- |
| 2 · q2 | Salt can ___ in water, so you cannot see it. · Muối có thể ___ trong nước, nên em không nhìn thấy muối nữa. (freeze · đông đá; **dissolve · hoà tan**; burn · cháy) | Stir the salt and watch it ___. · Em khuấy đều và nhìn muối ___ dần. (freeze · đông đá; **dissolve · hoà tan**; float · nổi) |
| 2 · q5 | A river flows into the sea. The salt it carries stays there. · Một con sông chảy ra biển. Muối sông mang theo ở lại trong biển. **Đúng** | If every river stopped, the sea would still be salty. · Nếu mọi con sông ngừng chảy, biển vẫn mặn. **Đúng** |
| 3 · q2 | The sea rising and falling each day is the ___. · Nước biển dâng lên rồi rút xuống mỗi ngày gọi là ___. (wave · sóng; **tide · thuỷ triều**; wind · gió) | The beach was wide this morning. Now the ___ covers it. · Sáng nay bãi cát rộng lắm. Giờ ___ đã phủ kín. (wave · sóng; **tide · thuỷ triều**; wind · gió) |
| 4 · q2 | One tiny coral animal is called a ___. · Mỗi con vật tí hon của san hô gọi là một ___. (shell · vỏ ốc; **polyp · pô-líp**; pebble · viên sỏi) | At night, each ___ holds out tiny arms to eat. · Ban đêm, mỗi ___ chìa những cánh tay tí hon ra bắt mồi. (shell · vỏ ốc; **polyp · pô-líp**; pebble · viên sỏi) |
| 5 · q2 | The ___ is cold, dark and far below the waves. · ___ lạnh, tối và nằm tít bên dưới những con sóng. (coral reef · rạn san hô; **deep sea · biển sâu**; beach · bãi biển) | Down in the ___, the water squeezes you hard. · Xuống tới ___, nước ép người em rất mạnh. (coral reef · rạn san hô; **deep sea · biển sâu**; beach · bãi biển) |
| 6 · q3 | Which one comes onto the beach only to lay eggs? · Con nào chỉ lên bãi biển để đẻ trứng? (beach crab · cua cát; **sea turtle · rùa biển**; dolphin · cá heo) | Which one must leave the water to have babies? · Con nào phải rời khỏi nước mới sinh con được? (beach crab · cua cát; **sea turtle · rùa biển**; dolphin · cá heo) |
| 6 · q5 | A turtle hatched on this beach. Years later, where will she nest? · Một con rùa nở ra trên bãi biển này. Nhiều năm sau, nó sẽ làm tổ ở đâu? (far out at sea · ngoài biển khơi; **a beach near here · bãi biển gần nơi này**; by a river · bên bờ sông) | A turtle hatched on this beach. Years later, where will she nest? · Một con rùa nở ra trên bãi biển này. Nhiều năm sau, nó sẽ làm tổ ở đâu? (far out at sea · ngoài biển khơi; **somewhere near here · ở gần nơi này**; by a river · bên bờ sông) |
| 6 · q6 | Na: I saw a sea turtle on the beach. Mothers come ashore to lay eggs. · Mình thấy một con rùa biển trên bãi cát. Rùa mẹ lên bờ để đẻ trứng. **Đúng** | Na: I saw a sea turtle on the sand. That must be its home. · Mình thấy một con rùa biển trên cát. Chắc nhà nó ở đó. **Sai** |
| 7 · q2 | At low tide, a snail hides inside its ___. · Lúc triều xuống, con ốc trốn vào trong ___ của nó. (nest · tổ; **shell · vỏ**; fin · vây) | A hermit crab grew too big for its ___. · Con ốc mượn hồn lớn quá, ___ cũ chật mất rồi. (nest · tổ; **shell · vỏ**; fin · vây) |
| 8 · q2 | Plankton cannot swim far. They ___ with the water. · Phù du không bơi xa được. Chúng ___ theo dòng nước. (fly · bay; **drift · trôi**; dig · đào) | Wherever the water goes, plankton go. They ___. · Nước đi tới đâu, phù du theo tới đó. Chúng ___. (fly · bay; **drift · trôi**; dig · đào) |

### `khung-long`

| Bài · câu | Trước | Sau |
| --- | --- | --- |
| 2 · q5 | Which one was a dinosaur? · Con nào là khủng long? (swam like a dolphin · bơi giống cá heo; **walked on land, legs under its body · đi trên cạn, chân thẳng dưới thân**; thick fur and a big horn · lông dày và sừng to) | Which one was a dinosaur? · Con nào là khủng long? (swam like a dolphin · bơi giống cá heo; **scales, straight legs · có vảy, chân thẳng**; thick fur and a big horn · lông dày và sừng to) |
| 3 · q6 | Na: A fossil bone is just an old bone, not rock. · Xương hoá thạch chỉ là xương cũ, không phải đá. **Sai** | Na: This fossil is an old bone. It is not a rock. · Hoá thạch này là khúc xương cũ thôi, đâu phải đá. **Sai** |
| 4 · q6 | Na: T. rex ate meat, so all dinosaurs ate meat. · Khủng long bạo chúa ăn thịt, vậy loài nào cũng thế. **Sai** | Na: Dinosaurs were like T. rex. They hunted and ate meat. · Khủng long giống khủng long bạo chúa. Chúng đi săn và ăn thịt. **Sai** |
| 5 · q5 | How do scientists know the space rock hit? · Sao nhà khoa học biết khối đá đã đâm xuống? (old photos · ảnh chụp ngày xưa; old books · sách cổ; **clues in rocks · manh mối trong đá**) | How do scientists know the space rock hit? · Sao nhà khoa học biết khối đá đã đâm xuống? (old photos · ảnh chụp ngày xưa; old books · sách cổ; **old dust in the ground · lớp bụi cổ dưới đất**) |

### `bao-ve-thien-nhien`

| Bài · câu | Trước | Sau |
| --- | --- | --- |
| 1 · q2 | Grass makes its own food, so it is a ___. · Cỏ tự làm ra thức ăn, nên cỏ là một ___. (**producer · sinh vật sản xuất**; consumer · sinh vật tiêu thụ; food chain · chuỗi thức ăn) | Seaweed uses sunlight to make food. It is a ___. · Rong biển dùng ánh nắng làm ra thức ăn. Nó là một ___. (**producer · sinh vật sản xuất**; consumer · sinh vật tiêu thụ; food chain · chuỗi thức ăn) |
| 1 · q6 | Na: Foxes eat rabbits. So foxes eat nothing else. · Cáo ăn thỏ. Vậy cáo không ăn gì khác. **Sai** | Na: There are no rabbits today. So this fox stays hungry. · Hôm nay không có thỏ. Vậy con cáo này nhịn đói rồi. **Sai** |
| 2 · q5 | Without wolves, elk can eat too many young trees. · Không có sói, nai sừng tấm có thể ăn quá nhiều cây non. **Đúng** | When elk grow few, there will be more wolves. · Khi nai sừng tấm ít đi, sói sẽ nhiều lên. **Sai** |
| 2 · q6 | Na: Without lynx, hares could eat too much grass. · Không có linh miêu, thỏ có thể ăn quá nhiều cỏ. **Đúng** | Na: Lynx hunt hares, and that helps the grass. · Linh miêu săn thỏ, vậy mà lại có lợi cho cỏ. **Đúng** |
| 3 · q6 | Na: Sea otters are small. So losing them changes nothing. · Rái cá biển nhỏ bé. Vậy mất chúng cũng không sao. **Sai** | Na: Sea otters are small. The sea is fine without them. · Rái cá biển nhỏ bé. Không có chúng, biển vẫn ổn. **Sai** |
| 4 · q2 | When a forest is cut down, what happens to animals? · Khi rừng bị chặt, con vật sẽ ra sao? (**They lose their homes · Chúng mất nhà**; They get more food · Chúng có thêm thức ăn; More rain falls on them · Trời mưa nhiều hơn) | This forest became a farm. What about its orangutans? · Khu rừng này thành nông trại. Đười ươi trong rừng thì sao? (**They lose their homes · Chúng mất nhà**; They get more food · Chúng có thêm thức ăn; More rain falls on them · Trời mưa nhiều hơn) |
| 5 · q1 | When is a species in danger? · Khi nào một loài gặp nguy hiểm? (**When very few are left · Khi chỉ còn rất ít**; When there are lots of them · Khi có rất nhiều; When it can fly · Khi nó biết bay) | Which one is in danger? · Loài nào đang gặp nguy hiểm? (**only a few are left · chỉ còn vài con**; a big flock flies back each year · năm nào cũng bay về cả đàn; tiny, with many nests all around · bé xíu, tổ ở khắp nơi) |
| 5 · q4 | Gibbons swing in tall trees. Now this land is fields. Why are few left? · Vượn đu trên những cây cao. Giờ đất này là ruộng. Vì sao còn ít vượn? (**They lost their homes · Chúng mất nhà**; Too many were caught · Quá nhiều con bị bắt; Too many wild flowers were picked · Quá nhiều hoa dại bị hái) | Gibbons swing in tall trees. Now this land is fields. Why are few left? · Vượn đu trên những cây cao. Giờ đất này là ruộng. Vì sao còn ít vượn? (**They lost their homes · Chúng mất nhà**; Too many were caught · Quá nhiều con bị bắt; Eagles took them · Đại bàng bắt mất) |
| 6 · q1 | People cut down the forest in a nature reserve. · Trong khu bảo tồn thiên nhiên, người ta chặt rừng. **Sai** | What happens to old trees in a nature reserve? · Cây già trong khu bảo tồn thiên nhiên sẽ thế nào? (cut for wood · bị chặt lấy gỗ; **left to grow · cứ thế lớn lên**; turned into rice fields · biến thành ruộng lúa) |
| 6 · q2 | People ___ trees so a forest can grow back. · Người ta ___ cây để rừng có thể mọc lại. (**replant · trồng lại**; cut · chặt; pick · hái) | People ___ trees so a forest can grow back. · Người ta ___ cây để rừng có thể mọc lại. (**replant · trồng lại**; cut · chặt; climb · leo) |
| 6 · q6 | Na: This hill is bare now. So a forest can never grow here. · Ngọn đồi này giờ trơ trụi. Vậy rừng không bao giờ mọc ở đây được nữa. **Sai** | Na: This hill is bare now. So the forest is gone for good. · Ngọn đồi này trơ trụi rồi. Thế là mất hẳn rừng rồi. **Sai** |

### `ho-hap`

| Bài · câu | Trước | Sau |
| --- | --- | --- |
| 1 · q1 | We breathe even when we are asleep. · Mình vẫn thở cả khi đang ngủ. **Đúng** | Mai is fast asleep. Her chest still goes up and down. · Mai đang ngủ say. Ngực Mai vẫn phập phồng. **Đúng** |
| 3 · q1 | When do you breathe fastest? · Lúc nào em thở nhanh nhất? (**skipping · lúc nhảy dây**; sleeping · lúc ngủ; reading · lúc đọc truyện) | When do you breathe slowest? · Lúc nào em thở chậm nhất? (skipping · lúc nhảy dây; **sleeping · lúc ngủ**; reading · lúc đọc truyện) |
| 3 · q6 | Na: Running legs need more oxygen, so I breathe faster. · Khi chạy, chân cần thêm ô-xi, nên mình thở nhanh hơn. **Đúng** | Na: Oxygen stays in my lungs. My legs just do the running. · Ô-xi ở lại trong phổi. Chân thì lo chạy thôi. **Sai** |
| 4 · q1 | Frogs can breathe through their skin. · Ếch có thể thở qua da. **Đúng** | A frog under water still takes in oxygen. · Ếch ở dưới nước vẫn lấy được ô-xi. **Đúng** |
| 4 · q6 | Na: An ant breathes with tiny lungs, just like me. · Con kiến thở bằng phổi tí hon, giống như mình. **Sai** | Na: An ant has no lungs, but it still breathes. · Con kiến không có phổi mà vẫn thở đấy. **Đúng** |

### `nao-bo-va-giac-quan`

| Bài · câu | Trước | Sau |
| --- | --- | --- |
| 1 · q2 | Your skull keeps your ___ safe. · Hộp sọ che chở cho ___ của em. (**brain · bộ não**; heart · trái tim; stomach · dạ dày) | Your ___ is soft, so a hard skull covers it. · ___ rất mềm, nên có hộp sọ cứng che bên ngoài. (**brain · bộ não**; heart · trái tim; stomach · dạ dày) |
| 2 · q1 | Nerves carry ___ between your brain and your body. · Dây thần kinh mang ___ giữa não và cơ thể. (food · thức ăn; water · nước; **messages · tin**) | A mosquito lands. Your skin sends a ___ to your brain. · Con muỗi đậu xuống. Da em gửi ___ về não. (food · thức ăn; water · nước; **message · tin**) |
| 3 · q2 | Seeing and hearing are two of your ___. · Nhìn và nghe là hai trong các ___ của em. (veins · mạch máu; **senses · giác quan**; wires · dây điện) | Eyes closed, you still have four ___ to use. · Nhắm mắt lại, em vẫn còn bốn ___ để dùng. (veins · mạch máu; **senses · giác quan**; wires · dây điện) |
| 3 · q6 | Na: My nose is blocked, but my pho tastes the same. · Mũi mình bị nghẹt, nhưng phở vẫn ngon như mọi khi. **Sai** | Na: My nose is blocked, but my pho tastes the same. · Mũi mình bị nghẹt, nhưng phở vẫn ngon như hôm qua. **Sai** |
