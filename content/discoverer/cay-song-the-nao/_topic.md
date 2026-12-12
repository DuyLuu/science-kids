---
id: e3fa3f26-3275-4e0e-ba98-13502ee1e7af
slug: cay-song-the-nao
age_group: discoverer
order: 11
strand: plants_animals
level: 3
difficulty:
  abstraction: 2
  prior_knowledge: 2
  misconception: 3
  vocabulary: 2
  science_skill: 2
prerequisites: [da-va-dat, song-ho-va-vong-tuan-hoan-nuoc]
is_free: false
oak_unit_ref: what-plants-do-and-what-they-need
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: How plants live
vi: Cây sống thế nào?
> Giữ đúng tên ở `content/syllabus.json` (key `what-plants-do-and-what-they-need`, Discoverer số mười một). `id` để trống: phiên chính gắn `topic_id` của danh mục khi chạy `ids` (như SK-068 mục H). `oak_unit_ref` là trường nội bộ, không hiện cho bé.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-095, ngày 02/12/2026.

## Câu hỏi lớn
en: How does a plant drink, eat and make new plants?
vi: Cây uống nước, làm thức ăn và sinh ra cây mới thế nào?
> Mười từ EN. Ba vế ứng với ba chặng của chủ đề: "uống" (bài 1, 2: rễ hút nước, nước đi trong thân), "ăn" (bài 3, 4: lá làm thức ăn, cây cần gì), "sinh ra cây mới" (bài 5 tới 8: hoa, thụ phấn, hạt đi xa, cây từ cành, củ). Bài 9 ghép cả ba vào nơi khó sống.

## Misconceptions

### plants_drink_through_leaves
id: 3a6a25fe-389e-4b6c-9abf-4b812aa36c57
statement.en: Plants drink rain through their leaves.
statement.vi: Cây uống nước mưa qua lá.
correction.en: Plants take up most of their water through their roots.
correction.vi: Cây hút phần lớn nước qua rễ.
> [CẦN KIỂM] Quan niệm "cây uống nước bằng lá" và "rễ chỉ để giữ cây" hay gặp ở trẻ tiểu học (biên tập nhớ từ tài liệu dạy thực vật cho trẻ, ví dụ Barker 1995 về hiểu biết của trẻ về dinh dưỡng của cây; chưa tra lại). Chữ "most" vì một số cây hút được chút nước qua lá (cây biểu sinh, cây không khí). Nguồn khoa học: Royal Horticultural Society, "Roots"; University of California Agriculture and Natural Resources, "How plants take up water".
note: Bài một (*Rễ hút nước*): ý chính hai; câu q6 gắn key (Na chưa đúng: "Rain falls on the leaves. So plants drink through their leaves."), `explanation_correct` đúng chữ `correction`. Bài hai câu w1 hỏi lại (đáp án Sai, không gắn key). Nháp AI 02/12/2026.

### stem_only_holds_up
id: 36555129-1a10-4116-a5e8-f9ef0e86dbee
statement.en: A stem only holds the plant up.
statement.vi: Thân cây chỉ để giữ cho cây đứng.
correction.en: A stem also carries water up to the leaves.
correction.vi: Thân cây còn đưa nước lên tới lá.
> [CẦN KIỂM] Trẻ thấy thân như cái cột, khó tin có nước đi bên trong vì không nhìn thấy (biên tập suy từ ý "vô hình" của bài; chưa tra nghiên cứu cụ thể). Bằng chứng mức biết: cần tây, hoa trắng cắm vào nước màu đổi màu. Nguồn khoa học: Science Learning Hub (University of Waikato), "Plant transport"; Royal Society of Biology, thí nghiệm cần tây.
note: Bài hai (*Nước đi trong thân cây*): ý chính một, hai; ô `explore_tubes`; câu q6 gắn key, **Na nói đúng** ("This celery turned red. So water went up its stem.", đáp án Đúng): bé còn giữ ý sai sẽ chọn "Na chưa đúng". `explanation_correct` đúng chữ `correction`. Nháp AI 02/12/2026.

### plants_eat_soil
id: 7d68c4a0-4a8c-4240-a579-027918280772
statement.en: Plants get their food from the soil.
statement.vi: Cây lấy thức ăn từ đất.
correction.en: Plants make their own food in their leaves, using sunlight.
correction.vi: Cây tự làm thức ăn trong lá, nhờ ánh nắng.
> [CẦN KIỂM] Quan niệm rất bền ở trẻ và cả người lớn (nghiên cứu về hiểu biết quang hợp, ví dụ Driver và cộng sự 1994 *Making Sense of Secondary Science*; chưa tra lại). Bằng chứng mức biết: cây lớn lên rất nhiều mà đất trong chậu gần như không vơi. Nguồn khoa học: Royal Society of Biology; Khan Academy "Photosynthesis".
> Ranh giới với bài 4: đất cho cây **chất khoáng** (như vitamin), không phải thức ăn. Bài 4 nói "nutrients" bằng đúng chữ này, không gọi là "food".
note: Bài ba (*Lá làm thức ăn cho cây*): ý chính hai; câu q6 gắn key (Na chưa đúng: "Plants grow in soil. So soil is their food."), `explanation_correct` đúng chữ `correction`. Nháp AI 02/12/2026.

### test_two_changes
id: b58cd9be-fb6e-44c6-b767-ce8d0da603d8
statement.en: In a test, you can change two things at once.
statement.vi: Khi thử nghiệm, em đổi hai thứ cùng lúc cũng được.
correction.en: In a fair test, change only one thing.
correction.vi: Trong thử nghiệm công bằng, em chỉ đổi một thứ.
> Khác ý "đổi một thứ" đã dạy ở *Nước thấm qua đất nào nhanh hơn* (`da-va-dat`, ý chính hai, không gắn misconception): bài 4 áp vào cây, bắt đúng lỗi hay gặp là đổi cả ánh sáng lẫn nước rồi kết luận về ánh sáng.
> [CẦN KIỂM] Lỗi "đổi nhiều biến" là lỗi phổ biến khi trẻ thiết kế thí nghiệm (nghiên cứu về chiến lược kiểm soát biến, ví dụ Chen và Klahr 1999; chưa tra lại).
note: Bài bốn (*Thí nghiệm: cây thiếu một thứ thì sao?*): ý chính hai, ba; câu q6 gắn key (Na chưa đúng: "My plant got less light and less water. It drooped. So light did it."), `explanation_correct` đúng chữ `correction`. Nháp AI 02/12/2026.

### flowers_only_pretty
id: 2845a03a-05ee-49d1-b7c2-1a1d502018c1
statement.en: Flowers are only there to look pretty.
statement.vi: Hoa chỉ để làm đẹp.
correction.en: Flowers help a plant make seeds.
correction.vi: Hoa giúp cây tạo ra hạt.
> [CẦN KIỂM] Trẻ gặp hoa chủ yếu trong lọ, vườn, nên nghĩ hoa để ngắm (biên tập nhớ, chưa tra nghiên cứu cụ thể). Nguồn khoa học: Royal Botanic Gardens Kew, "Pollination"; U.S. Forest Service, "What is pollination?".
note: Bài năm (*Hoa và sự thụ phấn*): ý chính một; câu q6 gắn key (Na chưa đúng: "Flowers smell nice and look pretty. That is all they do."), `explanation_correct` đúng chữ `correction`. Nháp AI 02/12/2026.

### bees_only_make_honey
id: ca9adb13-fec3-47fe-8f96-dc2aa4e23cbb
statement.en: Bees only matter because they make honey.
statement.vi: Ong chỉ có ích vì làm ra mật.
correction.en: Bees carry pollen, so many plants can make fruit.
correction.vi: Ong mang phấn hoa đi, nhờ đó nhiều cây kết được quả.
> [CẦN KIỂM] Nguồn khoa học: U.S. Forest Service, "Bee pollination"; FAO, "Why bees matter" (phần lớn cây trồng lấy quả, hạt cần con vật thụ phấn ở mức nào đó). Không nói số phần trăm trong chữ cho bé.
note: Bài sáu (*Ong, bướm giúp hoa*): câu q6 gắn key, **Na nói đúng** ("Without bees, some fruit trees make much less fruit.", đáp án Đúng), `explanation_correct` đúng chữ `correction` (lượt 6 rút `correction` từ mười một xuống chín từ). Bài bảy câu w1 hỏi lại (đáp án Sai, không gắn key). Nháp AI 02/12/2026.

### seeds_fall_under_parent
id: 4fb89ab8-67d2-47de-b8a1-8e7676a35b98
statement.en: Seeds just drop under their parent plant.
statement.vi: Hạt chỉ rơi ngay dưới gốc cây mẹ.
correction.en: Many seeds travel far, by wind, water or animals.
correction.vi: Nhiều hạt đi rất xa, nhờ gió, nước hay con vật.
> [CẦN KIỂM] Nguồn khoa học: Royal Botanic Gardens Kew, "Seed dispersal"; Smithsonian Gardens. Không phủ nhận có hạt rơi gần (đậu nổ vỏ): chữ "many".
note: Bài bảy (*Hạt đi xa*): câu q6 gắn key (Na chưa đúng: "Apples fall right under the tree. So seeds never travel."), `explanation_correct` đúng chữ `correction`. Nháp AI 02/12/2026.

### plants_only_from_seeds
id: 55b86926-3eee-431a-8bd3-d59a0cf52441
statement.en: New plants can only grow from seeds.
statement.vi: Cây mới chỉ mọc lên từ hạt.
correction.en: Some plants grow from a stem piece or a tuber.
correction.vi: Có cây mọc lên từ một đoạn thân hay một củ.
> Khác `trees_not_from_seeds` (Explorer *Cây quanh em*: cây to cũng mọc từ hạt): key này là chiều ngược lại, cây mới không chỉ từ hạt.
> [CẦN KIỂM] Nguồn khoa học: Royal Horticultural Society, "Propagation: cuttings"; University of Minnesota Extension, "Potatoes".
note: Bài tám (*Cây mới từ cành, từ củ*): câu q6 gắn key (Na chưa đúng: "Every plant starts as a seed. There is no other way."), `explanation_correct` đúng chữ `correction` (lượt 6 rút `correction` xuống mười từ, bỏ "root"). Nháp AI 02/12/2026.

### desert_plants_need_no_water
id: 3443abe1-7f76-4098-9151-5e0d841a30ec
statement.en: Desert plants do not need water.
statement.vi: Cây ở sa mạc không cần nước.
correction.en: Desert plants need water, too. Many hold it in thick stems.
correction.vi: Cây sa mạc cũng cần nước. Nhiều cây giữ nước trong thân mập.
> Khác `plants_grow_anywhere` (Explorer *Nơi sống của cây*): key này nói nhu cầu của cây ở nơi khô, không nói cây sống ở đâu. Không đụng ý "cây cố gắng thay đổi để thích nghi" (Scientist *Di truyền và thích nghi* bài 4 đào sâu).
> [CẦN KIỂM] Nguồn khoa học: U.S. National Park Service, "Saguaro National Park: Saguaro cactus"; Desert Botanical Garden.
note: Bài chín (*Cây thích nghi với nơi khó*): câu q6 gắn key (Na chưa đúng: "Cactuses live where it hardly rains. So they need no water."), `explanation_correct` đúng chữ `correction`. Nháp AI 02/12/2026.

## Lộ trình

> SK-095 (content-editor 02/12, nháp AI). Bảng ghi **dạng đích**; mọi dạng Chơi đã có renderer (giỏ, `arrange_board` `row`/`axis`), theo Quyết định PM 02/12: không `table`, `tree`, `groups`, không `claim_check`. Câu 6 mọi bài là `true_false` lời Na. Bậc: 1 · 1 · 2 · 2 · 2 · 3 · 3 · 3 · 4 (không giảm). Hai bài liền nhau không cùng dạng Chơi; cả chủ đề bốn dạng (`sort_into_groups`, `arrange_board/row`, `arrange_board/axis`, `arrange_board/cycle`). Dãy Chơi: giỏ · row · giỏ · axis · giỏ · row · giỏ · cycle · axis (lượt 6, 02/12: bài 8 đổi `row` sang `cycle`, bài 9 đổi giỏ sang `axis` ráp hình lớn theo Quyết định PM "bài 9 `arrange_board` bậc 4").

### 01-re-hut-nuoc
thinking_tool: cluster
play: sort_into_groups
q5: true_false
q6: true_false
tier: 1
> Chơi: hai giỏ cùng lúc theo rễ ở đâu: Rễ trong đất · Rễ trong nước; bốn thẻ, hai mỗi giỏ. Bỏ giỏ "Không có rễ": ảnh giỏ sẽ giống thẻ rêu (luật ảnh giỏ); ý rêu để câu q3. Bậc 1: nhìn ảnh và nhớ ô Học là xếp được.

### 02-nuoc-di-trong-than-cay
thinking_tool: sequence
play: arrange_board/row
q5: single_choice
q6: true_false
tier: 1
> Chơi: hàng bốn ô đất ướt → rễ → thân → lá, không ô mốc, không nhãn mũi tên.

### 03-la-lam-thuc-an-cho-cay
thinking_tool: cluster
play: sort_into_groups
q5: fill_blank_bank
q6: true_false
tier: 2
> Chơi: hai giỏ "Lá dùng" · "Lá làm ra"; năm thẻ (ánh nắng, nước, không khí · đường, ô-xi). Bậc 2: thẻ "không khí" và "ô-xi" nằm gần ranh giới, bé phải nghĩ chiều đi vào hay đi ra.

### 04-thi-nghiem-cay-thieu-mot-thu-thi-sao
thinking_tool: spectrum
play: arrange_board/axis
q5: picture_bar_chart
q6: true_false
tier: 2
> Chơi: trục "Ít ánh sáng → Nhiều ánh sáng", bốn chậu đậu cùng tuổi, chỉ khác ánh sáng (giấy cắt cùng cảnh), không ô mốc, không số đo. Câu 5 đọc biểu đồ cột ba cây (thiếu sáng, thiếu nước, đủ cả) để chọn cây đủ mọi thứ.

### 05-hoa-va-su-thu-phan
thinking_tool: cluster
play: sort_into_groups
q5: order_sequence
q6: true_false
tier: 2
> Chơi: hai giỏ "Con vật mang phấn" · "Gió mang phấn"; sáu thẻ hoa (hướng dương, dâm bụt, sen · cờ ngô, lúa trổ bông, hoa bạch dương). Câu 5 xếp thứ tự trên cành táo giấy cắt: ong vào hoa → sang hoa thứ hai → quả non → quả chín có hạt.

### 06-ong-buom-giup-hoa
thinking_tool: causal_chain
play: arrange_board/row
q5: arrange_board/axis
q6: true_false
tier: 3
> Chơi: chuỗi nhân quả năm ô, hai ô mốc hai đầu, nhãn mũi tên "so" · "nên" (bậc 3): ít hoa dại → ít mật hoa → ít ong, bướm → ít phấn được mang → ít quả, hạt. Giấy cắt cùng khoảnh vườn. Câu 5 trục ba nơi "Ít ong → Nhiều ong" (bãi cỏ cắt, vườn ít hoa, đồng hoa dại). Ý "vì sao ít dần" nói nhẹ, không giọng doạ (mục An toàn).

### 07-hat-di-xa
thinking_tool: cluster
play: sort_into_groups
q5: true_false
q6: true_false
tier: 3
> Chơi: ba giỏ Gió · Nước · Con vật; sáu thẻ, hai mỗi giỏ (bồ công anh, bông gạo · trụ mầm đước, gương sen · quả mọng đỏ, hạt sồi). Ảnh thẻ không có con vật, không có nước: bậc 3, bé nhìn hình dạng hạt, quả để đoán cách đi; thẻ gần ranh giới là trụ mầm đước, gương sen. Câu 5 `true_false` (hạt dẻ to, nặng không bay theo gió).

### 08-cay-moi-tu-canh-tu-cu
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: order_sequence
q6: true_false
tier: 3
> Chơi (lượt 6 đổi `row` sang `cycle`, để không trùng `row` của bài 6 và có dạng thứ tư): vòng bốn ô, ô mốc củ khoai tây có mắt → mầm → cây lá xanh → củ mới → (đem trồng) về ô đầu; bốn nhãn mũi tên (bậc 3); nền giấy cắt luống đất, thẻ ảnh chụp. Câu 5 xếp cành giâm (giấy cắt): cắm nước → ra rễ → trồng xuống đất → cây rậm lá.

### 09-cay-thich-nghi-voi-noi-kho
thinking_tool: spectrum
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 4
capstone: true
> Chơi (lượt 6, theo Quyết định PM 02/12 "bài 9 `arrange_board` bậc 4"): ráp hình lớn trên trục "Dry ground → Under water", năm thẻ không ô mốc, đều mượn từ bài 1 và bài 3 (xương rồng, hướng dương, lúa, sen, rong) để bài ôn gom cả chủ đề. Câu 5 suy ngược từ rễ thở ra nơi sống (bùn mặn). Đích lâu dài vẫn có thể là bảng nơi sống × đặc điểm khi `table` có renderer.

## Ghi chú

> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-095, ngày 02/12/2026. File này là bản kế hoạch chung cho cả chín bài; bài đã soạn ghi ở bảng "Tiến độ".
> Dòng `id:` để trống. Thứ tự chạy `ids`: file này trước, rồi bài 1 tới bài 9 đúng thứ tự (Khởi động bài sau trỏ bài trước).
> Trong mục Ghi chú, số bài viết bằng chữ số cho dễ tra (máy không đọc mục này). Mọi chữ trẻ đọc hay nghe vẫn viết số bằng chữ.

### SK-157 (10/12): phần chung do content-editor K giữ

- Viết lại theo rubric K1–K16: bài 01–04 (K), bài 05–09 (L). Tự chấm ở mục `## Ý chính` từng bài.
- Đã đổi phần chung: bảng bài (từ `extra` bài 1 `taproot` → `float`; ý chính một của bài 4 bỏ "nutrients"), bảng Tên gọi (bỏ `taproot`), bảng Khởi động bài 1 w1, mục "Còn mở" 1 và 3.
- Bài 03: bỏ ô Học "Thức ăn để dành" (K15, K5); ghép ý chính vẫn [2,3,4].
- Bài 02 ô Cây rất cao: ví dụ cây dừa đổi sang bạch đàn Úc (G5: thêm châu Đại Dương).
- → L: bài 05–09 còn cần ví dụ ở châu Phi (cây bao-báp, keo) nếu muốn đủ năm châu; bài 01–04 đã có châu Á, Bắc Mỹ, Nam Mỹ, Âu, Úc.

### Tiến độ (02/12)

| Bài | File | Trạng thái |
| --- | --- | --- |
| 1 | `01-re-hut-nuoc.md` | soạn xong, chờ `validate` (Chơi giỏ, năm ô Học có `fact`) |
| 2 | `02-nuoc-di-trong-than-cay.md` | soạn xong, chờ `validate` (Chơi `row`) |
| 3 | `03-la-lam-thuc-an-cho-cay.md` | soạn xong, chờ `validate` (Chơi giỏ) |
| 4 | `04-thi-nghiem-cay-thieu-mot-thu-thi-sao.md` | soạn xong lượt 6, chờ `validate` (Chơi `axis`, câu 5 biểu đồ) |
| 5 | `05-hoa-va-su-thu-phan.md` | soạn xong lượt 6, chờ `validate` (Chơi giỏ) |
| 6 | `06-ong-buom-giup-hoa.md` | soạn xong lượt 6, chờ `validate` (Chơi `row` có nhãn mũi tên, câu 5 `axis`) |
| 7 | `07-hat-di-xa.md` | soạn xong lượt 6, chờ `validate` (Chơi ba giỏ) |
| 8 | `08-cay-moi-tu-canh-tu-cu.md` | soạn xong lượt 6, chờ `validate` (Chơi `cycle`) |
| 9 | `09-cay-thich-nghi-voi-noi-kho.md` | soạn xong lượt 6, chờ `validate` (Chơi `axis` ráp hình lớn, capstone) |

- Lượt 6 (02/12) còn sửa bài 1–3 theo danh sách lỗi của dev (spread `multi_choice`, số từ, `hint`, `alt`, `warmup_same_format`).

### Nguồn

- SK-095 (PM 02/12, chế độ tự chạy). Khuôn: `content/discoverer/song-ho-va-vong-tuan-hoan-nuoc/` và SK-068.
- Danh mục: `content/syllabus.json` key `what-plants-do-and-what-they-need` (#11, chín bài, `source.kind: oak`, Oak Y3 unit thứ năm). Tên EN, VI chín bài lấy đúng từng chữ ở đó.
- Bản rà Discoverer 20/11 (`docs/discoverer-review-2026-11-20.md`): mục 1 (G1–G5); mục "#11"; bảng mục 8.1 (bài 4 đổi thành thí nghiệm, bài 7 bỏ vòng đời, bài 9 đổi góc sang cây thích nghi thế nào); bảng nối Explorer → Discoverer (E7/3–4, E7/7 → #11/1–3, #11/5).
- `docs/oak/` chưa có ghi chép unit *What plants do and what they need*: mục tiêu từng bài lấy theo tên lesson Oak trong `syllabus.json` và kiến thức chung của chương trình Y3. Không chép câu chữ, hình, ví dụ, câu quiz của Oak.
- Luật Discoverer: `content/rules.json` (`discoverer.authoring`), `content/TEMPLATE.md` (G1–G5, Hình, mười hai luật khung ảnh, SK-044, SK-047, Chơi Discoverer, `arrange_board`), SK-076 (`fact` Discoverer: một câu, tối đa mười từ EN, một con số, hai nguồn).
- Mức **biết** (cái gì, thế nào), không mức hiểu: không "xylem", "phloem", "chlorophyll", "transpiration", "stomata", "carbon dioxide" trong chữ bé nghe (mục Chữ cấm).

### Bảng map bài → lesson Oak

| Bài app | Lesson Oak (`syllabus.json`) | Bắt buộc | Ghi chú |
| --- | --- | --- | --- |
| 1 Rễ hút nước | `the-function-of-roots`, `plants-without-roots` | có | Ý ba (rêu không có rễ) theo lesson thứ hai |
| 2 Nước đi trong thân cây | `how-water-is-transported-in-plants` | có | Thí nghiệm cần tây, hoa trắng ở ô Học và câu q4, q5 |
| 3 Lá làm thức ăn cho cây | `the-function-of-leaves` | có | Không dạy chữ "photosynthesis" làm từ `core` (từ `extra`, xem Tên gọi) |
| 4 Thí nghiệm: cây thiếu một thứ thì sao? | `what-plants-need-plan`, `-do`, `nutrients-and-fertilisers-for-plants-non-statutory`, `-review`, `-final-review` | có | Năm lesson gộp một bài: lập kế hoạch, làm, đọc kết quả; chất khoáng một ô |
| 5 Hoa và sự thụ phấn | `the-function-of-flowers`, `the-parts-of-a-flower`, `pollination` | có | Bộ phận hoa ở mức nhị (phấn), nhuỵ (giữa hoa), cánh hoa |
| 6 Ong, bướm giúp hoa | (không) | mở rộng | `scientist/vong-doi-va-sinh-san/_topic.md` ghi hai lesson Oak về loài thụ phấn và mối nguy ứng với bài này; Scientist không dạy lại |
| 7 Hạt đi xa | `seed-formation-and-seed-dispersal` | có | Bỏ phần vòng đời (Explorer *Lớn lên* bài 5 đã dạy; Scientist *Vòng đời và sinh sản* bài 5 đào sâu) |
| 8 Cây mới từ cành, từ củ | (không) | mở rộng | |
| 9 Cây thích nghi với nơi khó | `comparing-what-plants-need-in-different-habitats` | có | Góc "cây thích nghi thế nào" (bản rà 20/11) |

### Frontmatter và chấm Mức (`syllabus-progression.md` mục 3)

**A2 · B2 · C3 · D2 · E2 = mười một điểm, Mức 3.** Khớp `level: 3` của danh mục.

| Tiêu chí | Điểm | Lý do |
| --- | --- | --- |
| A. Mức trừu tượng | 2 | Rễ, thân, lá, hoa, hạt thấy được; nước đi trong thân và lá làm thức ăn không thấy được nhưng có bằng chứng nhìn thấy (cần tây đổi màu, bọt khí của rong). Không mô hình hạt, không tế bào. |
| B. Kiến thức nền | 2 | Explorer *Cây quanh em* (bộ phận cây, cây cần nước, ánh sáng) và *Lớn lên* (vòng đời cây); Discoverer *Đá và đất* (đất có nước, không khí; thử nghiệm công bằng), *Sông, hồ* (nước thấm vào đất). Mỗi chỗ nối một câu ở ô Học đầu. |
| C. Misconception | 3 | `plants_eat_soil` là quan niệm rất bền, sửa bằng một bằng chứng không đủ; `stem_only_holds_up`, `plants_drink_through_leaves` vô hình. |
| D. Tải từ vựng EN | 2 | Ba tới bốn từ `core` mỗi bài, phần lớn ngắn (root hair, tube, sunlight, pollen, nectar, tuber). Vài từ dài (pollination, nutrient) dễ phát âm. |
| E. Kỹ năng khoa học | 2 | Bài 4 là thử nghiệm công bằng ở mức nhận ra thứ được đổi, thứ giữ nguyên, đọc biểu đồ; không tự thiết kế đo đạc. Các bài khác phân loại, xếp thứ tự. |

- Sai số: nếu người duyệt tính E3 (bài 4 lập kế hoạch thử nghiệm) thì mười hai điểm, Mức 4; khi đó phiên chính đổi `level` cả danh mục và file này. Biên tập giữ E2 vì *Đá và đất* (Mức 3) đã có thử nghiệm công bằng cùng mức.
- `prerequisites: [da-va-dat, song-ho-va-vong-tuan-hoan-nuoc]`: đất có nước và không khí (bài 1, 4), nước thấm vào đất (bài 1).

### Kế hoạch chín bài

Tên EN · VI khớp từng chữ danh mục. `stage`: bài 1 `opener`, bài 2–8 `core`, bài 9 `review` (capstone).

| Bài · file | Tên EN · VI | Ý chính (rút gọn) | Key câu q6 · Na | Từ `core` · `extra` | Thẻ thưởng |
| --- | --- | --- | --- | --- | --- |
| 1 · `01-re-hut-nuoc.md` | Roots take up water · Rễ hút nước | Rễ giữ chặt cây trong đất · rễ hút nước từ đất nhờ lông hút nhỏ li ti · vài cây không có rễ: rêu thấm nước khắp mình | `plants_drink_through_leaves` · chưa đúng | root hair, anchor, moss · float (SK-157: bỏ taproot) | `banyan_card` |
| 2 · `02-nuoc-di-trong-than-cay.md` | Water moves up the stem · Nước đi trong thân cây | Nước đi từ rễ, lên thân, tới lá · trong thân có những ống nhỏ dẫn nước · cả cây cao nhất cũng đưa nước lên tới ngọn | `stem_only_holds_up` · **đúng** | stem (dùng lại), tube, travel · celery | `redwood_card` |
| 3 · `03-la-lam-thuc-an-cho-cay.md` | Leaves make food · Lá làm thức ăn cho cây | Lá xanh hứng ánh nắng · lá dùng ánh nắng, nước và không khí làm ra thức ăn (đường) · khi làm thức ăn, lá nhả ra khí ô-xi | `plants_eat_soil` · chưa đúng | sunlight, sugar, oxygen (dùng lại) · photosynthesis | `giant_water_lily_card` |
| 4 · `04-thi-nghiem-cay-thieu-mot-thu-thi-sao.md` | Testing what plants need · Thí nghiệm: cây thiếu một thứ thì sao? | Cây cần ánh sáng, nước, không khí và hơi ấm (chất khoáng có ô riêng, SK-157) · thử nghiệm công bằng: chỉ đổi một thứ, giữ nguyên mọi thứ khác · so kết quả: thứ được đổi gây ra khác biệt | `test_two_changes` · chưa đúng | fair test, nutrient, result · fertiliser | `sunflower_card` |
| 5 · `05-hoa-va-su-thu-phan.md` | Flowers and pollination · Hoa và sự thụ phấn | Hoa giúp cây tạo ra hạt · phấn hoa phải tới phần giữa của một hoa khác · gió hay con vật mang phấn đi | `flowers_only_pretty` · chưa đúng | pollen, petal (dùng lại), pollination · nectar | `corpse_flower_card` (Titan arum · hoa xác thối, mùi để gọi ruồi) |
| 6 · `06-ong-buom-giup-hoa.md` | Bees and butterflies help flowers · Ong, bướm giúp hoa; vì sao chúng ít dần? | Ong, bướm tới hoa uống mật, phấn dính vào mình · nhờ chúng, nhiều cây ra quả và hạt · ít hoa dại, ít chỗ làm tổ thì ong, bướm ít dần | `bees_only_make_honey` · **đúng** | nectar, pollinator, hive · wildflower | `hummingbird_card` (chim ruồi cũng thụ phấn) |
| 7 · `07-hat-di-xa.md` | How seeds travel · Hạt đi xa: nhờ gió, nước và con vật | Hạt đi xa để có chỗ mọc · gió mang hạt nhẹ có cánh, có lông · nước mang hạt nổi; con vật mang hạt có móc, hạt trong quả | `seeds_fall_under_parent` · chưa đúng | spread, hook, float · parachute | `squirting_cucumber_card` (lượt 6 đổi từ `coconut_card`: dừa đã là ô Học) |
| 8 · `08-cay-moi-tu-canh-tu-cu.md` | New plants from cuttings · Cây mới từ cành, từ củ | Có cây mọc lại từ một đoạn cành · củ (khoai tây, khoai lang) có mắt mọc thành cây mới · cây mới giống hệt cây mẹ | `plants_only_from_seeds` · chưa đúng | cutting, tuber, eye (mắt củ) · runner | `mother_of_thousands_card` (lượt 6 đổi từ `strawberry_card`: dâu tây đã là ô Học) |
| 9 · `09-cay-thich-nghi-voi-noi-kho.md` | Plants adapted to hard places · Cây thích nghi với nơi khó | Xương rồng trữ nước trong thân, lá thành gai · cây rừng ngập mặn (mắm, bần) có rễ thở nhô lên khỏi bùn mặn · súng có lá nổi đón nắng (sen ở ví dụ) | `desert_plants_need_no_water` · chưa đúng | adapt, spine, store · breathing root | `welwitschia_card` (**`rare`**) |

- **Na nói đúng:** bài 2 và bài 6 (như #9, #10: hai bài, không liền nhau).
- Thẻ `rare`: chỉ bài 9 (capstone), như #10. Bài 6 `common`.
- Bài 4–9 soạn lượt 6 (02/12); đổi so với kế hoạch đã ghi lý do ở từng bài (thẻ bài 7, 8; dạng Chơi bài 8, 9). Không đổi key misconception, slug, thứ tự.
- Từ `core` dùng lại (luật Discoverer cho phép, ghi lý do ở bài): `stem`, `petal` (Explorer core), `oxygen` (*Hô hấp* bài 1).

### Luật chung cho cả chín bài

- Quiz sáu câu, DOK một, một, hai, hai, hai, ba; câu 1 DOK 1; ít nhất ba format; đúng một câu có `misconception:` (câu q6, lời Na, `true_false`). `single_choice` ba tới bốn lựa chọn; `order_sequence` ba tới năm thẻ.
- Khởi động hai tới ba câu, DOK một, mỗi câu có `recall_from.kind: lesson`, trỏ bài Discoverer (không trỏ Explorer; ý Explorer chỉ nhắc ở ô Học đầu).
- Câu EN tối đa mười từ ở mọi chỗ (câu chính, ví dụ, gợi ý, giải thích, `feedback`, nhãn, lời nhắn, câu ví dụ từ vựng, `fact`). Tránh từ có gạch nối khi câu sát mười từ.
- Mọi câu đủ `hint`, `explanation_correct`, `explanation_wrong`; mọi lựa chọn sai có `feedback`; câu `true_false` có `feedback_true` hay `feedback_false`.
- Mọi ô `explore_groups` có `fact` (SK-076): một câu, tối đa mười từ EN, tối đa một con số, gắn với ảnh và tên ô, không nói lại ý sửa của câu q6, không trùng câu chính, ví dụ, `fact` thẻ thưởng; dòng `> [CẦN KIỂM]` có hai nguồn (chưa mở thì ghi "chưa mở", tester mở).
- Mọi câu, lựa chọn, thẻ từ, thẻ xếp thứ tự, giỏ, thẻ Chơi có `image.brief` + `alt.en` + `alt.vi`.
- Ý chính chung ít nhất hai từ EN với ô Học tương ứng: câu chính của ô dùng đúng nguyên câu ý chính (cách an toàn của #10).
- Cây, bộ phận cây, con vật thụ phấn là chủ thể; chậu, lọ, cốc chỉ ở thí nghiệm (bài 2, 4) và không có nhãn, chữ.
- G5: mỗi ý có ví dụ Việt Nam (rau muống, lúa, sen, đước, khoai lang) thì có ví dụ nơi khác đứng cạnh (hướng dương, cần tây, cây gỗ đỏ, súng nia A-ma-dôn, xương rồng sa-gu-a-rô). Cả chủ đề lấy ví dụ ở ít nhất bốn châu lục.

### Tên gọi thống nhất cả chủ đề

Đổi một tên thì đổi đồng bộ các bài và file này.

| Khái niệm | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| rễ | root | rễ | Từ core Explorer, không lấy làm từ mới |
| lông hút | root hair | lông hút; lông rễ nhỏ li ti | Từ `core` bài 1. Không "tế bào lông hút" |
| giữ chặt | anchor | giữ chặt (như mỏ neo) | Từ `core` bài 1 |
| rêu | moss | rêu | Từ `core` bài 1. Rêu có "sợi bám" (rhizoid) chứ không có rễ thật: chữ cho bé nói "no real roots" · "không có rễ thật" |
| hút (nước) | take up; soak up | hút | "take up" ở tên bài; "soak up" cho rêu. Không "absorb" làm từ core |
| thân | stem | thân; thân cây | Dùng lại core Explorer ở bài 2 (ghi lý do) |
| thân cây gỗ | trunk | thân cây (cây to) | Explorer core; chỉ dùng trong câu |
| ống nhỏ (mạch dẫn) | tiny tube | ống nhỏ li ti | Từ `core` `tube` bài 2. **Không** "xylem", "mạch gỗ" |
| đi (nước đi) | travel | đi; chạy | Từ `core` bài 2 |
| cần tây | celery | cần tây | `extra` bài 2 |
| nước màu | coloured water | nước pha màu | Chính tả "coloured" (Anh). Không "dye" trong chữ bé nghe ngoài từ vựng |
| ánh nắng | sunlight | ánh nắng; ánh sáng Mặt Trời | Từ `core` bài 3 |
| đường (thức ăn của cây) | sugar | đường | Từ `core` bài 3. "Food" và "sugar" cùng một thứ: "leaves make food, a kind of sugar" |
| khí ô-xi | oxygen | khí ô-xi | Như *Hô hấp* (viết "ô-xi"). Dùng lại core bài 3 |
| không khí | air | không khí | Không "carbon dioxide", "khí các-bô-níc" (mục Chữ cấm) |
| quang hợp | photosynthesis | quang hợp | `extra` bài 3, chỉ ở từ vựng và một câu ví dụ; không trong quiz |
| chất khoáng | nutrients | chất khoáng | Từ `core` bài 4 (`nutrient`). Không gọi là "thức ăn" của cây |
| phân bón | fertiliser | phân bón | `extra` bài 4 |
| thử nghiệm công bằng | fair test | thử nghiệm công bằng | Như *Nước thấm qua đất nào nhanh hơn* |
| phấn hoa | pollen | phấn hoa | Từ `core` bài 5 |
| thụ phấn | pollination; pollinate | sự thụ phấn; thụ phấn | Từ `core` bài 5 |
| mật hoa | nectar | mật hoa | `extra` bài 5, `core` bài 6 |
| con vật thụ phấn | pollinator | con vật thụ phấn | Từ `core` bài 6 |
| hạt đi xa | seeds travel; spread | hạt đi xa; hạt phát tán | Không "dispersal" làm từ core |
| cành giâm | cutting | cành giâm | Từ `core` bài 8 |
| củ | tuber | củ | Từ `core` bài 8. Khoai lang là rễ củ, khoai tây là thân củ: bài 8 chỉ nói "củ", không phân biệt (Explorer SK-051 dòng 100 cũng tránh) |
| thích nghi | adapt; adapted | thích nghi | Từ `core` bài 9; mức biết, không "chọn lọc" |
| gai (xương rồng) | spine | gai | Từ `core` bài 9 |
| rễ thở | breathing root | rễ thở | `extra` bài 9 |
| Việt Nam trong ví dụ | Vietnam | nước ta | Câu ví dụ VI: "ở nước ta" |

### Ranh giới với các nhóm khác

| Ý | Đã dạy ở đâu | #11 (biết) | Để chỗ khác |
| --- | --- | --- | --- |
| Bộ phận cây: rễ, thân, lá, hoa; rễ ở dưới đất | Explorer *Cây quanh em* bài 3, 4 | Bài 1 ô đầu nhắc một câu; bài 1–3 dạy **việc** của rễ, thân, lá | |
| Cây cần nước, ánh sáng, hơi ấm; thiếu nước thì héo | Explorer *Cây quanh em* bài 2 (`more_water_is_better`) | Bài 4 ô đầu nhắc; bài 4 dạy cách **thử** bằng thử nghiệm công bằng | |
| Hoa nhiều màu; cây có hoa, cây không hoa | Explorer *Cây quanh em* bài 4, 7 | Bài 5: hoa để làm gì, thụ phấn | Bộ phận hoa đủ tên (bao phấn, đầu nhuỵ, bầu nhuỵ): Scientist #7 |
| Vòng đời cây: hạt → cây → hoa → quả → hạt | Explorer *Lớn lên* bài 5 | Bài 7 chỉ hạt đi xa; không vẽ lại vòng | Scientist #7 bài 5 |
| Sen ở ao, xương rồng trên cát; rừng ngập mặn; sa mạc | Explorer *Nơi sống của cây*, *Rừng ngập mặn và đầm lầy*, *Sa mạc* | Bài 9: cây **thích nghi thế nào** (rễ thở, thân trữ nước, lá gai, lá nổi) | Vì sao cây có đặc điểm ấy qua nhiều thế hệ: Scientist #6 bài 4 |
| Đất có nước, không khí; rễ sống trong đất | *Đất gồm những gì*, *Thế nào là đất tốt* | Bài 1 câu w3; bài 4 chất khoáng | |
| Thử nghiệm công bằng | *Nước thấm qua đất nào nhanh hơn* | Bài 4 áp vào cây | |
| Phù du "như cây tí hon, dùng ánh nắng làm thức ăn" | *Sinh vật phù du* (không chữ quang hợp) | Bài 3 nối lại một câu (câu w2) | |
| Ô-xi trong không khí, ta cần ô-xi | *Vì sao ta phải thở?* | Bài 3 ý ba: lá nhả ô-xi | |
| Cây ăn được: rau, củ, quả | Explorer *Rau quả ta ăn là phần nào của cây* | Bài 8 khoai tây, khoai lang làm ví dụ củ | |
| Ong ít dần vì người phá nơi sống; thuốc trừ sâu | Không | Bài 6 một ô, nhẹ nhàng: ít hoa dại, ít chỗ làm tổ | #14 bài 4–5 (con người thay đổi nơi sống, loài gặp nguy hiểm) |

### Chữ cấm trong chữ bé nghe

EN và VI; không tính dòng `>`, `image.brief`, `note`, mục Ghi chú:
- mức hiểu, để Scientist: "xylem", "phloem", "mạch gỗ", "mạch rây", "chlorophyll", "diệp lục", "stomata", "khí khổng", "transpiration", "thoát hơi nước", "carbon dioxide", "các-bô-níc", "glucose", "cell", "tế bào", "osmosis", "anther", "stigma", "ovary", "bao phấn", "đầu nhuỵ", "bầu nhuỵ", "dispersal", "natural selection", "chọn lọc";
- để #14: "pesticide", "thuốc trừ sâu", "pollution", "ô nhiễm", "endangered", "nguy cấp", "extinct", "tuyệt chủng", "climate change", "biến đổi khí hậu";
- G3: không rủ bé ăn, nếm lá, hoa, quả, hạt lạ; không hái hoa; không "medicine", "thuốc".
- pháp lý (SK-058): "map", "bản đồ".
- "Photosynthesis", "quang hợp" chỉ ở từ vựng `extra` bài 3 (term, câu ví dụ), không ở Học, Chơi, Quiz.

### An toàn (G3)

- Không ô "Cùng người lớn" bắt buộc. Bài 2 và bài 4 có thí nghiệm chỉ ở mức **kể** (ảnh, giấy cắt), không phải `home_experiment`; chữ không bảo bé tự cắt cần tây, không dao, kéo.
- Bài 1: không bảo bé nhổ cây; bài 5, 6: không rủ chạm ong, bướm, không hái hoa ("chỉ ngắm"); bài 7: hạt ké, hạt có móc chỉ nhìn; bài 9: gai xương rồng chỉ nhìn.
- Không câu nào rủ ăn, nếm.

### Quy ước hình

1. **Ảnh thật trước.** CC0, PD, PDM, CC BY có ghi công; loại BY-SA, NC, ND, ảnh AI, Pinterest, rawpixel. Mở trang gốc từng ảnh; ảnh cơ quan Mỹ (USDA, USFWS, NPS, USGS) đọc dòng credit.
2. **Hình vẽ mới là giấy cắt style E** (SK-095): lớp giấy chồng, không nét viền, không gradient, màu từ design tokens, bóng giấy nướng sẵn; brief mở đầu `[hình vẽ]`, ghi "giấy cắt style E (SK-095)". **Không mũi tên, không chữ, không số.** Đường đi của nước thể hiện bằng chuỗi khung cùng cảnh (chấm nước gỉ đồng đổi chỗ), hay một dải giấy mảnh màu chàm chạy trong thân (không đầu mũi tên). Lát cắt đất: như lát cắt nước ngầm của #10 bài 5 (dùng lại bộ mảnh đất, cát, đá).
3. **Một câu, một kệ: một kiểu hình.** Không trộn ảnh chụp với giấy cắt, ảnh màu ngoài trời với ảnh mẫu vật nền trơn. Đáp án đúng không là hình vẽ duy nhất giữa ảnh chụp, và ngược lại.
4. **Luật ảnh 1–12** của `content/TEMPLATE.md`: cạnh dài từ sáu trăm điểm ảnh; một ảnh tối đa ba chỗ trong một bài; không vừa là lựa chọn câu này vừa là thẻ câu khác; hai đáp án đúng không trông giống nhau; cặp ảnh so sánh cùng cảnh hay chuỗi giấy cắt; **không bàn tay, không người làm chủ thể** (kể cả tay cầm cây, cầm cần tây); không vật có nhãn, chữ (chậu, lọ, cốc trơn); ảnh đúng khoa học (đúng loài, đúng bộ phận: lông hút là lông rễ thật, không phải rễ con); ảnh mượn xem lại như ảnh mới; một ảnh hiện một lần trong lượt Khởi động + Quiz; `alt` khớp ảnh thật.
5. **Không dùng:** cây trong chậu có nhãn hiệu, vườn ươm có biển; hoa cắm lọ có nơ, giấy gói; người làm vườn, nông dân làm chủ thể; ong trên tay người; tổ ong nuôi có chữ; ảnh hoa lan, xương rồng chỉnh màu; ảnh vệ tinh, bản đồ.

**Danh sách hình giấy cắt** (cả chín bài; chi tiết brief ở mục Ghi chú cho hoạ sĩ từng bài):

| Bài | Key | Nội dung | Dùng lại ở |
| --- | --- | --- | --- |
| 1 | `explore_hairs` | Ô Học, khung dọc, lát cắt đất: một rễ cây con đi xuống, quanh đầu rễ phủ lông hút mảnh như sợi bông, giữa các hạt đất có những chấm nước gỉ đồng sát lông hút | Từ `root_hair` (bản 4:3) |
| 1 | `q4` | Hình câu hỏi câu q4 (4:3): cùng lát cắt đất có một cây con, trời quang, chưa mưa, chưa chấm nước | — |
| 1 | `q4_rain`, `q4_soil`, `q4_hairs`, `q4_root` | Bốn thẻ dọc khoảng 0,72:1, cùng lát cắt, một nhóm chấm nước gỉ đồng đổi chỗ: mưa rơi trên mặt đất; nước thấm giữa hạt đất; nước sát lông hút; nước trong rễ chính | — |
| 2 | `explore_tubes` | Ô Học, lát cắt dọc một thân cây non: những dải ống mảnh màu chàm chạy từ rễ lên tới cuống lá, vài chấm nước gỉ đồng trong ống | Từ `tube` (bản 4:3) |
| 2 | `q4`, `q4_white`, `q4_stem`, `q4_edges`, `q4_blue` | Hình câu hỏi (cốc nước xanh, bông hoa trắng nằm cạnh) và bốn thẻ dọc khoảng 0,72:1, cùng một bông hoa trắng cắm trong cốc nước xanh chàm trên bàn gỗ trơn: hoa trắng, nước xanh; thân hơi ngả xanh; mép cánh hoa xanh nhạt; cả cánh hoa xanh | — |
| 2 | `q5`, `q5_dots`, `q5_plain`, `q5_all` | Câu q5: hình câu hỏi (cọng cần tây đứng trong cốc nước đỏ) và ba lát cắt ngang chữ U: hàng chấm đỏ gần mép cong ngoài; xanh trơn không chấm; đỏ đều khắp | — |
| 2 | `q6` (phương án thay) | Chỉ khi không có ảnh cần tây ngả đỏ hợp giấy phép: cần tây lá ngả đỏ trong cốc nước đỏ | Từ `celery` |
| 3 | `explore_food` | Ô Học, một chiếc lá to nhìn nghiêng: tia nắng (dải giấy vàng hoe), chấm nước gỉ đồng đi vào từ cuống, vài hạt không khí trong suốt quanh lá; trong lá vài hạt đường trắng nhỏ | Từ `sugar` (bản 4:3) |
| 4 | bộ "chậu đậu": `explore_fair`, `explore_result`, Chơi `arrange_dark`, `arrange_dim`, `arrange_window`, `arrange_sun`, câu q4 và bốn thẻ q4 | Chậu trơn, cùng đất, cùng tuổi cây; chỉ khác ánh sáng (hộp tối, cửa sổ, nắng) hay bước thử nghiệm | Xem bài 4 |
| 5 | bộ "cành táo": câu q5 và bốn thẻ `q5_visit`, `q5_next`, `q5_swell`, `q5_fruit` | Cùng một cành táo: ong vào hoa, sang hoa thứ hai, cánh rụng quả non, quả chín bổ đôi thấy hạt | — |
| 6 | bộ "khoảnh vườn": Chơi `arrange_flowers`, `arrange_nectar`, `arrange_bees`, `arrange_pollen`, `arrange_fruit` | Thẻ vuông, cùng khoảnh vườn, mỗi thẻ "ít" một thứ (hoa, mật, ong, phấn, quả) | Hình câu q4 (app ẩn) |
| 7 | bộ "bãi dừa": câu q4 và bốn thẻ `q4_fall`, `q4_float`, `q4_land`, `q4_sprout` | Cây dừa nghiêng ra biển; quả dừa ở mép nước, trôi giữa sóng, dạt bãi cát trống, nảy mầm | — |
| 8 | nền Chơi `arrange.background_image` (5:6) | Luống đất thấy trên và dưới mặt đất; bốn góc: đất trống, mầm, khóm lá, củ dưới đất | — |
| 8 | bộ "bậu cửa sổ": câu q5 và bốn thẻ `q5_glass`, `q5_roots`, `q5_soil`, `q5_plant` | Cốc nước trơn và chậu đất trơn; đoạn thân chưa rễ, có rễ, trồng vào chậu, thành cây rậm lá | — |
| 9 | bộ "xương rồng sau mưa": câu q4 và bốn thẻ `q4_thin`, `q4_rain`, `q4_roots`, `q4_fat` | Sa mạc cát vàng, một cây xương rồng cột; gầy dưới nắng, mưa rơi, chấm nước sát rễ nông (lát cắt), thân mập căng | — |

### Hình dùng chung (gốc ở bài 1–3, để bài sau dùng lại)

Dùng lại thì brief viết "Dùng lại hình `<key>` ở bài `cay-song-the-nao/<slug bài>`." và chép `alt` dưới đây. Không dùng lại ảnh ô Học của bài trước làm ô Học bài sau (luật ảnh 11).

| Key gốc · bài | Nội dung | `alt.en` · `alt.vi` |
| --- | --- | --- |
| `explore_anchor` · bài 1 | Rễ to của cây trơ ra trên bờ đất | Thick tree roots gripping a bank of soil · Rễ cây to bám chặt bờ đất |
| `explore_moss` · bài 1 | Đệm rêu xanh trên đá | A soft green cushion of moss on a rock · Đệm rêu xanh mềm trên hòn đá |
| `explore_water` · bài 1 | Bèo cái nổi, rễ thõng trong nước | Floating water lettuce with roots hanging in water · Bèo cái nổi, rễ thõng xuống nước |
| `q1_leaves`, `q1_flower`, `q6` · bài 1 | Cành lá xanh; hoa dâm bụt đỏ; giọt mưa trên lá to | Fresh green leaves on a branch · Cành lá xanh tươi; A red flower on a green plant · Bông hoa đỏ trên cây xanh; Raindrops sitting on big green leaves · Giọt mưa đọng trên những chiếc lá xanh to |
| `explore_tall` · bài 2 | Rừng cây gỗ đỏ nhìn từ gốc lên | Very tall redwood trees seen from below · Những cây gỗ đỏ rất cao nhìn từ dưới gốc |
| `arrange_soil` (SK-168: chỉ còn thẻ Chơi), `arrange_stem`, `q3_flower` · bài 2 (lựa chọn `q3_hairs` mượn `q2_hairs` bài 1, giấy cắt) | Đất ẩm sau mưa; thân tre; hoa trắng to | Dark, wet soil after rain · Đất sẫm màu, ẩm ướt sau mưa; A straight green bamboo stem · Thân tre xanh thẳng; A large white flower, wide open · Bông hoa trắng to đang nở |
| `explore_sun` · bài 3 | Lá cây đón nắng, nắng xuyên qua lá | Green leaves glowing in bright sunlight · Lá xanh sáng lên dưới nắng |
| `explore_oxygen` · bài 3 | Rong dưới nước có bọt khí nhỏ (đã ba chỗ trong bài 3) | Water plant with tiny bubbles under water · Rong dưới nước có những bọt khí nhỏ |

### Khởi động (giãn cách)

Mốc theo `rules.json` (`discoverer.warmup`): "hôm trước" là bài liền trước; "khoảng một tuần" năm tới mười bài trước; "rất xa" hai mươi mốt tới bốn mươi lăm bài trước. Discoverer #1 tới #10 có sáu mươi bảy bài đang chơi, nên bài 1 của chủ đề này là bài thứ sáu mươi tám (bài n là 67 + n). Vị trí: *Đá và đất* 24 tới 37 (*Đất gồm những gì* 31, *Thế nào là đất tốt* 33, *Nước thấm qua đất* 34); *Hệ Mặt Trời* 38 tới 45 (*Mặt Trời là ngôi sao gần ta nhất* 40); *Đại dương* 46 tới 53 (*Sinh vật phù du* 53); *Nước đổi dạng* 54 tới 60 (*Không khí ở quanh ta* 55, *Nước bay hơi* 58); *Sông, hồ* 61 tới 67.

| Bài | w1 | w2 | w3 |
| --- | --- | --- | --- |
| 1 | `song-ho-va-vong-tuan-hoan-nuoc/sinh-vat-o-song-va-ho` (hôm trước), TF "River, lake and pond water is not salty." · Đúng (SK-157: ôn ý chính một của bài đó; "cây sống ở sông" chỉ là ví dụ nhắc qua nên đổi, K10) | `song-ho-va-vong-tuan-hoan-nuoc/nuoc-ngam` (ba bài), TF "Rain stays on top of the ground. It never soaks in." · Sai | `da-va-dat/the-nao-la-dat-tot` (ba mươi lăm bài, rất xa), SC "Which one lives in soil?" · giun đất |
| 2 | bài 1 (hôm trước), TF "Leaves take up water from the soil." · Sai | `song-ho-va-vong-tuan-hoan-nuoc/song-bat-dau-tu-dau` (tám bài, khoảng một tuần), TF "River water always flows downhill." · Đúng | `da-va-dat/dat-gom-nhung-gi` (ba mươi tám bài, rất xa), TF "Soil has tiny bits of rock, air and water." · Đúng |
| 3 | bài 2 (hôm trước), TF "Tiny tubes in the stem carry water up." · Đúng | `dai-duong/sinh-vat-phu-du` (mười bảy bài), TF "Some plankton use sunlight to make food, like plants." · Đúng | `nuoc-doi-dang/khong-khi-o-quanh-ta` (mười lăm bài), TF "Air is invisible, so it is not really there." · Sai |

| 4 | bài 3 (hôm trước), TF "Leaves need light to make food." · Đúng | `da-va-dat/nuoc-tham-qua-dat-nao-nhanh-hon` (ba mươi bảy bài, rất xa), SC "Testing two soils, what must stay the same?" | — |
| 5 | bài 4 (hôm trước), TF "Nutrients from the soil are a plant's food." · Sai | bài 2 (ba bài), SC "Which part carries water up to the flowers?" · thân | — |
| 6 | bài 5 (hôm trước), TF "The wind carries pollen for some plants." · Đúng | bài 1 (năm bài, khoảng một tuần), SC "Which part holds a plant firmly in the ground?" · rễ | — |
| 7 | bài 6 (hôm trước), TF "Bees are only useful because they make honey." · Sai | bài 2 (năm bài, khoảng một tuần), SC "Where does water go after the roots take it in?" · lên theo thân | — |
| 8 | bài 7 (hôm trước), TF "Burrs travel by hooking onto animal fur." · Đúng | bài 3 (năm bài, khoảng một tuần), SC "Where can a plant store extra food?" · trong rễ | — |
| 9 | bài 8 (hôm trước), TF "A strawberry runner can grow a new baby plant." · Đúng | bài 4 (năm bài, khoảng một tuần), SC "What does soil give a plant, a bit like vitamins?" · chất khoáng | — |

- Bài 4–9 hai câu, hai dạng (TF hôm trước, SC giãn cách). Bài 5 w2 lệch mốc (ba bài) vì bài 2 là chỗ dạy thân dẫn nước lên hoa.
- Bài 3 lệch mốc: hai câu w2, w3 nằm giữa "khoảng một tuần" và "rất xa" (mười lăm, mười bảy bài), vì hai bài đúng ý cần ôn (phù du dùng ánh nắng; không khí có thật) nằm ở đó. Bài 1, 2 đủ ba mốc.
- Mọi câu trỏ bài Discoverer; không câu nào trỏ Explorer.

### Đáp án Đúng/Sai (bài đã soạn)

| Bài | Câu `true_false` | Đáp án |
| --- | --- | --- |
| 1 | w1 "River, lake and pond water is not salty." | Đúng |
| 1 | w2 "Rain stays on top of the ground. It does not soak in." | Sai |
| 1 | q5 "This plant grows in dry, cracked soil. Its roots find lots of water." | Sai |
| 1 | q6 `plants_drink_through_leaves` "Rain falls on the leaves. So plants drink through their leaves." | Sai |
| 2 | w1 "Leaves take up water from the soil." | Sai |
| 2 | w2 "River water always flows downhill." | Đúng |
| 2 | w3 "Soil has tiny bits of rock, air and water." | Đúng |
| 2 | q2 "Water travels up a plant's stem." | Đúng |
| 2 | q6 `stem_only_holds_up` "This celery turned red. So water went up its stem." | **Đúng** |
| 3 | w1 "Tiny tubes in the stem carry water up." | Đúng |
| 3 | w2 "Some plankton use sunlight to make food, like plants." | Đúng |
| 3 | w3 "Air is invisible, so it is not really there." | Sai |
| 3 | q2 "Plants make their own food." | Đúng |
| 3 | q6 `plants_eat_soil` "Plants grow in soil. So soil is their food." | Sai |
| 4 | w1 "Leaves need light to make food." | Đúng |
| 4 | q6 `test_two_changes` "My plant got less light and less water. It drooped. So light did it." | Sai |
| 5 | w1 "Nutrients from the soil are a plant's food." | Sai |
| 5 | q4 "Corn has big, bright flowers to call in bees." | Sai |
| 5 | q6 `flowers_only_pretty` "Flowers smell nice and look pretty. That is all they do." | Sai |
| 6 | w1 "The wind carries pollen for some plants." | Đúng |
| 6 | q2 "Pollen sticks to a bee's hairy body." | Đúng |
| 6 | q6 `bees_only_make_honey` "Without bees, some fruit trees make much less fruit." | **Đúng** |
| 7 | w1 "Bees are only useful because they make honey." | Sai |
| 7 | q5 "A big, heavy nut can blow far in the wind." | Sai |
| 7 | q6 `seeds_fall_under_parent` "Apples fall right under the tree. So seeds never travel." | Sai |
| 8 | w1 "Burrs travel by hooking onto animal fur." | Đúng |
| 8 | q3 "A cutting from a red rose will grow yellow roses." | Sai |
| 8 | q6 `plants_only_from_seeds` "Every plant starts as a seed. There is no other way." | Sai |
| 9 | w1 "A strawberry runner can grow a new baby plant." | Đúng |
| 9 | q6 `desert_plants_need_no_water` "Cactuses live where it hardly rains. So they need no water." | Sai |

- Cả chủ đề: ba mươi câu, mười bốn Đúng, mười sáu Sai (bài 1–3 tám Đúng, sáu Sai; bài 4–9 sáu Đúng, mười Sai). Mọi câu đáp án Sai có `explanation_correct` đứng một mình được (thẻ "Ý sai → Ý đúng", SK-047).

### `multi_choice`: số đáp án đúng (SK-047)

| Bài | Câu | Số đáp án đúng |
| --- | --- | --- |
| 1 | q3 "Which of these plants have roots?" (hướng dương, bèo cái, cây lúa; sai: rêu) | ba |
| 2 | q3 "Which parts get water from the stem?" (lá, hoa; sai: rễ, lông hút; SK-168 A3 `version` 2, đổi "đất" thành `q3_hairs`) | hai |
| 3 | q3 "What does a leaf use to make food?" (ánh nắng, nước, không khí; sai: đất, ánh trăng) | ba |
| 4 | q3 "You want to test light. What do you change?" | một |
| 5 | q3 "Which of these carry pollen between flowers?" (bướm, gió; sai: giun, cá) | hai |
| 6 | q3 "Which of these grew thanks to animal pollinators?" | một |
| 7 | q3 "Which seeds do animals help to travel?" (quả mọng, hạt sồi, cỏ may; sai: bồ công anh) | ba |
| 8 | q4 "Which one shows a new plant growing without seeds?" (lan chi; sai: ong, lá mục) | một |
| 9 | q3 "Which ones help a plant live in a very dry place?" (lá mọng, rễ nông toả rộng; sai: rễ thở, lá nổi) | hai |

- Phân bổ: một đáp án ba câu, hai đáp án ba câu, ba đáp án ba câu; không số nào quá một nửa (`multi_choice_correct_spread`). Lượt 6 đổi bài 3 từ hai lên ba đáp án (lỗi spread của dev).

### Thẻ thưởng (bộ mới `set: plant_life`)

Key `plant_life`, tên "Plant life" · "Đời sống của cây" (theo Quyết định PM 02/12 lượt 6 và chuỗi ios-dev đã thêm; lượt 6 bỏ tên cũ "Plant life cards" · "Thẻ sự sống của cây"). ios-dev thêm khoá `collectible.set.plant_life`. Không dùng lại bộ `plants` của Explorer *Cây quanh em* (nhóm tuổi khác). Key thẻ không trùng thẻ đã có (grep `^### \w+_card$`, 02/12).

| Bài | Key · tên EN · VI | `rarity` | `tag` EN · VI | Em có biết? EN · VI |
| --- | --- | --- | --- | --- |
| 1 | `banyan_card` Banyan tree · Cây đa | common | Roots from the branches · Rễ mọc từ cành | A banyan grows new roots down from its branches. · Cây đa thả rễ từ cành xuống đất. |
| 2 | `redwood_card` Coast redwood · Cây gỗ đỏ ven biển | common | The tallest tree · Cây cao nhất | Coast redwoods are the tallest trees on Earth. · Cây gỗ đỏ ven biển là cây cao nhất trên Trái Đất. |
| 3 | `giant_water_lily_card` Giant water lily · Súng nia khổng lồ | common | Leaves like big trays · Lá như cái nia lớn | Its huge flat leaves float, spread wide to the sun. · Lá to, phẳng của nó nổi trên mặt nước, xoè rộng đón nắng. |
| 4 | `sunflower_card` Sunflower · Hướng dương | common | xem bài 4 | xem bài 4 |
| 5 | `corpse_flower_card` Titan arum · Hoa xác thối | common | xem bài 5 | xem bài 5 |
| 6 | `hummingbird_card` Hummingbird · Chim ruồi | common | xem bài 6 | xem bài 6 |
| 7 | `squirting_cucumber_card` Squirting cucumber · Dưa phun hạt | common | Shoots out its own seeds · Tự bắn hạt ra xa | When ripe, it bursts and squirts its seeds out. · Khi chín, quả nổ tung và phun hạt ra ngoài. |
| 8 | `mother_of_thousands_card` Mother of thousands · Cây mẹ ngàn con | common | Babies on every leaf · Cây con trên mép lá | Tiny baby plants grow along the edges of its leaves. · Những cây con tí hon mọc dọc mép lá của nó. |
| 9 | `welwitschia_card` Welwitschia · Cây hai lá sa mạc | **rare** | Only two leaves, ever · Cả đời chỉ có hai lá | It grows just two leaves its whole long life. · Cả cuộc đời dài, nó chỉ mọc đúng hai chiếc lá. |

- Tên VI thẻ bài 7, 8, 9 là biên tập đặt theo nghĩa, [CẦN KIỂM] tên quen dùng.

### Còn mở

1. *(đã xong, SK-095 và SK-157)* `validate` chín bài đã chạy ở "dev số trước" SK-157.
2. *(đã xong lượt 6)* Bài 9 capstone dùng `arrange_board/axis` bậc 4 (ráp hình lớn năm thẻ), không còn giỏ.
3. *(đã quyết, content-editor K, SK-157 10/12)* "photosynthesis" `extra` bài 3: **giữ**, theo quyết định pm (K14 máy bài 3 = 1 ≤ 3; #8 *Đại dương* đã hẹn "quang hợp ở #11 bài 3"). Chỉ ở từ vựng `extra` bài 3; không ở Học, Chơi, Quiz. Chủ đề không còn câu hỏi mở về từ này.
4. *(chuyên môn, Duy)* `[CẦN KIỂM]` của cả chủ đề; nguồn `fact` chưa mở bằng máy (tester mở).
5. *(designer)* Ảnh khó tìm hợp giấy phép: lông hút rễ thật (bài 1), cần tây ngả đỏ (bài 2), rong có bọt khí (bài 3), lúa trổ bông thấy bao phấn (bài 5), giỏ phấn ong mật và tổ ong hoang (bài 6), trụ mầm đước đang trôi và cỏ may bám vải (bài 7), rễ xương rồng lộ trên cát (bài 9, nếu không có thì cả câu q3 đổi sang giấy cắt), rễ thở mắm, bần (không nhầm rễ chống đước). Phương án thay ghi trong brief.
6. *(chuyên môn)* Bài 9 ý hai nói "mangroves" chung; rễ thở dạng cọc là của mắm, bần, còn đước có rễ chống (ví dụ ba của ô đã nói). Xác nhận cách nói này đủ đúng ở mức biết.
