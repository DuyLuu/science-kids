---
id: 79585c90-8456-4217-929b-20cccc22f6df
slug: chuoi-thuc-an
age_group: explorer
order: 3
strand: living_environment
level: 3
difficulty:
  abstraction: 2
  prior_knowledge: 3
  misconception: 2
  vocabulary: 2
  science_skill: 2
prerequisites: [goi-ten-va-nhom-dong-vat]
is_free: false
oak_unit_ref: introduction-to-food-chains
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Introduction to food chains
vi: Chuỗi thức ăn
> Giữ đúng tên ở `content/syllabus.json` (key `introduction-to-food-chains`, chủ đề Explorer số ba).

## Câu hỏi lớn
en: What do animals eat? Who eats them?
vi: Con vật ăn gì? Con nào ăn chúng?
> Hai câu ngắn (bốn và ba từ). Vế một là bài 1 (kiếm ăn), vế hai là bài 2 đến 4 (chuỗi thức ăn, vai, so sánh).

## Misconceptions

### people_feed_all_animals
id: 30fdf256-325d-4309-a12f-a3614d601b6c
statement.en: People feed every animal.
statement.vi: Con vật nào cũng được người cho ăn.
correction.en: Wild animals find their own food.
correction.vi: Động vật hoang dã tự tìm thức ăn.
note: Theo sườn bài 1 (vế "con nào cũng ăn giống nhau" đã có key all_animals_eat_same ở chủ đề số một, không lặp). Dạy ở bài 1: ý chính 2 và 3, ô Học Graze, Hunt, Fed by people, phần Chơi, q5 (gà vừa tự bới giun vừa được cho thóc), q6 gắn key ("People feed the douc in the forest.", Sai). Nháp AI 14/11/2026.

### arrow_means_eats
id: 7e1dd8be-8f41-4d53-95a2-ee806e72d2d0
statement.en: Arrows point from an animal to its food.
statement.vi: Mũi tên chỉ từ con vật sang thứ nó ăn.
correction.en: Arrows point from the food to the eater.
correction.vi: Mũi tên đi từ thức ăn sang con vật ăn nó.
note: Theo sườn bài 2 (trẻ đọc mũi tên là "ăn" nên vẽ ngược chiều). Dạy ở bài 2: ý chính 3, ô Học Arrow (đọc to "cỏ là thức ăn của châu chấu"; ví dụ "the arrow starts at the food"), câu q6 gắn key (chuỗi đặt ngược châu chấu rồi cỏ, "The arrow starts at the food.", Sai). Bài 3 q2 hỏi lại bằng lời ("The owl is food for the mouse.", Sai), bài 4 w2 ôn. Nháp AI 14/11/2026. SK-070 lô 2 (26/11): app không đọc ví dụ nữa; quy tắc chiều mũi tên nay ở `fact` ô Arrow ("The arrow shows where the food goes.", đổi 26/11 theo tester lô 2), chữ khác câu q6.

### end_animal_matters_most
id: e677f5a4-e51c-464b-b5e2-192d7ac09eb1
statement.en: The animal at the end matters most.
statement.vi: Con vật ở cuối chuỗi là quan trọng nhất.
correction.en: Each one needs the one before it.
correction.vi: Mỗi con đều cần cây hay con vật đứng trước nó.
note: Theo sườn bài 3 (chuỗi xếp theo mức quan trọng; sửa bằng ý các sinh vật dựa vào nhau). Dạy ở bài 3: ý chính 3, ô Học The whole chain, câu q6 gắn key (chuỗi cỏ, châu chấu, ếch; "The frog needs the grass, too.", Đúng). Nháp AI 14/11/2026.

### chain_shows_all_food
id: caca699e-da4d-40a8-9da2-b1bfcbfa5611
statement.en: A food chain shows all an animal eats.
statement.vi: Một chuỗi thức ăn cho thấy mọi thứ con vật ăn.
correction.en: Animals eat many foods. A chain shows one.
correction.vi: Con vật ăn nhiều thứ. Mỗi chuỗi chỉ cho thấy một món.
note: Theo sườn bài 4. Dạy ở bài 4: ô Học Eats many foods (ếch ăn châu chấu, ruồi, giun), Food for many (lúa là thức ăn của nhiều con), câu q6 gắn key ("A frog eats only grasshoppers.", Sai). Nháp AI 14/11/2026. SK-070 lô 2 (26/11): app không đọc ví dụ nữa; ô Eats many foods dạy bằng câu chính "A frog eats many kinds of insects.", ô Food for many bằng câu chính và `fact` chim sẻ.

## Lộ trình

> SK-081 (content-editor 29/11 tối, nháp AI; kế hoạch `docs/explorer-device-plan.md` E1a). Bảng ghi **theo bài thật** (đọc file bài 29/11 tối). Bậc 1 · 2 · 3 · 4. Chơi giỏ · giỏ · `row` · giỏ: 2 dạng, dưới `topic.min_play_types` 3 (`topic_play_variety`, cảnh báo) và bài 1–2 liền nhau cùng giỏ (`topic_play_repeat`, cảnh báo); cả hai thuộc nhóm cảnh báo giỏ Duy đã chấp nhận (R2 phương án 1). Chủ đề chỉ bốn bài; không thêm dạng thứ ba khi SK-080 chưa có `groups`, `table`.
> Cách đọc bậc giỏ Explorer như Explorer #1 bài 1 (từng giỏ một: số giỏ không tự làm tăng bậc).

### 01-con-vat-kiem-an-the-nao
thinking_tool: cluster
play: sort_into_groups/one_group
q5: true_false
q6: true_false
tier: 1
> 3 giỏ Được người cho ăn · Gặm cỏ · Săn mồi, 5 thẻ (cá vàng, chó; ngựa vằn; cò, cá sấu); câu 5 TF. Theo bảng bậc, 3 giỏ 5 thẻ là bậc 3; ghi 1 vì bài mở đầu, ba cách kiếm ăn nhìn thấy được (ngoại lệ như Explorer #1 bài 1).

### 02-chuoi-thuc-an-la-gi
thinking_tool: cluster
play: sort_into_groups/one_group
q5: single_choice
q6: true_false
tier: 2
> 3 giỏ Thức ăn của ếch · của sâu · của trâu, 5 thẻ (châu chấu, giun; lá cải; cỏ, rơm); câu 5 SC. Bé phải nghĩ "ai ăn gì", không chỉ nhìn hình. Theo bảng là bậc 3; ghi 2 (từng giỏ một).

### 03-moi-loai-mot-vai
thinking_tool: sequence
play: arrange_board/row
q5: order_sequence
q6: true_false
tier: 3
> `row` 3 ô lúa → chuột → cú, 3 thẻ, không ô mốc (bậc 3 theo bảng); câu 5 `order_sequence` lúa → châu chấu → ếch (có sẵn).

### 04-so-sanh-cac-chuoi-thuc-an
thinking_tool: cluster
play: sort_into_groups/one_group
q5: order_sequence
q6: true_false
tier: 4
capstone: true
> Ráp hình lớn (29/11 tối, đã đổi Chơi): 3 giỏ Cây · Ăn cây cỏ · Ăn con vật khác, 6 thẻ lấy từ bài 1–3 (lá cải, cỏ; châu chấu, chuột; cú, cò). Ba vai của cả chủ đề. Câu q3 đổi SC → TF cùng lượt (bài 3 và bài 4 trước cùng dãy SC · TF · SC · SC · OS · TF). Đích sau mốc (khi SK-080 có `table` hay `groups`): có thể đổi bài 1 hoặc bài 2 sang dạng khác để chủ đề đủ ba dạng Chơi.

## Ghi chú

> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Chủ đề Explorer số ba (Duy chọn 14/11 đặt sau *Sinh vật sống ở đâu?*). Soi rubric Explorer lô E1 (SK-161, content-editor T, 10/12): bốn bài sửa tại chỗ; chưa có người duyệt.
> SK-161 (10/12), tóm tắt thay đổi của chủ đề: (1) ý chính hai bài 4 đổi để ghép ô Học (`key_point_picture`); ý chính bài 1 hai đổi chữ cho ghép được ô Graze và Hunt; (2) mọi câu Khởi động, Quiz có dòng `> ôn bài …` hay `> dựa trên ô …`; mỗi bài có câu hỏi trục; (3) hint không nhắc tên ô hay nhóm của đáp án (K12), giải thích ≤ 8 từ EN không chép đề (K13); (4) ảnh lặp trong lượt Khởi động + Quiz và ảnh vừa là lựa chọn vừa là thẻ xếp thứ tự đã sửa (bài 1: `q1_goldfish` → `q1_dog`, `q3_owl` → `q3_zebra`; bài 2: ảnh thẻ `q4_cabbage` mới; bài 3: `q1_owl`, `q1_mouse` → `q1_buffalo`, `q1_hen`, `q3_rice` → `q3_cabbage`, thẻ `q5_rice` mới, ảnh câu q2 đổi; bài 4: thẻ `q5_grasshopper` mới, thẻ `q5_rice` mượn ảnh bài 3); (5) bài 2 w2 bỏ chữ "mammal". Chơi giữ nguyên: nợ `topic_play_variety`, `topic_play_repeat` là nợ đã chấp nhận (mục Lộ trình).
> Trong mục Ghi chú, số bài viết bằng chữ số cho dễ tra (máy không đọc mục này). Mọi chữ trẻ đọc hay nghe vẫn viết số bằng chữ.

### Nguồn

- Sườn từng lesson: `docs/oak/introduction-to-food-chains.md` (14/11/2026). Chỉ lấy mục tiêu, ý chính, từ khoá, misconception. Không chép câu, hình, ví dụ, câu quiz của Oak; không nhắc tên Oak trong chữ cho trẻ.
- Không dùng các con vật và chuỗi trong quiz Oak: chim sáo đen, sâu và lá của chim sáo, rong biển, sao biển, rái cá, cá mập, cá ngừ, koala, cáo, lừa, hải cẩu, dê núi, lợn biển, thỏ ăn rau diếp, cáo ăn thỏ, quả sồi và sóc, cây tầm ma, hươu cao cổ, sư tử, hạt hướng dương, cú lợn ăn chuột sau hạt hướng dương, rệp và bọ rùa, nhện. Nhện chỉ cấm trong chuỗi thức ăn; câu ôn số chân của chủ đề số một (bài 1 w3) vẫn nhắc nhện. Chủ đề có cú và chuột, nhưng trong chuỗi lúa, chuột, cú của đồng ruộng Việt Nam, câu hỏi khác câu của Oak.
- Hai chỗ `[CẦN KIỂM]` của sườn: không dùng chuỗi rong biển, sao biển, rái cá, cá mập; không dùng chuỗi lá, bọ rùa, nhện (bọ rùa ăn rệp, không ăn lá). Chủ đề dùng các chuỗi ở mục "Các chuỗi dùng trong chủ đề" dưới đây.
- Danh mục bốn bài: `content/syllabus.json`. Luật Explorer: `content/rules.json` (`explorer.authoring`), `content/TEMPLATE.md` (bảy luật Explorer, mục "Phản hồi sau mỗi lần chọn (SK-044)"). Rút kinh nghiệm từ rà chữ SK-041: xem mục "Quy ước hình" và "Luật rút kinh nghiệm" dưới đây.

### Frontmatter

- **`order: 3`:** chủ đề Explorer số ba trong `content/syllabus.json` (Duy chọn 14/11). Ở Oak Year 2, unit này đứng **trước** *Living things and where they live*; sườn đã ghi chỗ đảo này, Duy đã chọn.
- **`strand: living_environment`, `level: 3`** theo `content/syllabus.json` và syllabus-progression mục 5.1.
- **`difficulty` 2-3-2-2-2 = mười một điểm**, đúng syllabus-progression mục 5.1 (hàng *Chuỗi thức ăn*).
- **`prerequisites: [goi-ten-va-nhom-dong-vat]`:** sườn ghi unit này xây trên *Naming and grouping animals* (thức ăn của con vật, nhóm con vật). Chưa thêm `sinh-vat-song-o-dau` vì chủ đề đó chưa có `_topic.md`; khi có, PM xem có thêm không (Còn mở 2).
- **`is_free: false`:** không đánh dấu Free ở syllabus-progression.
- **`sensitive: false`:** không có nội dung dậy thì. Chuyện "săn mồi" giữ nhẹ (mục An toàn).

### Tổng quan bốn bài

| Bài · file | Lesson Oak | `stage` | Chuỗi chính | Key câu q6 · format | Thẻ thưởng |
| --- | --- | --- | --- | --- | --- |
| 1 · `01-con-vat-kiem-an-the-nao.md` | 1 `how-animals-get-food` | `opener` | (chưa có chuỗi) gặm cỏ, săn mồi, được người cho ăn | `people_feed_all_animals` · `true_false` (Sai) | `owl_card` Con cú |
| 2 · `02-chuoi-thuc-an-la-gi.md` | 2 `introduction-to-food-chains` | `core` | cỏ, châu chấu, ếch | `arrow_means_eats` · `true_false` (Sai) | `caterpillar_card` Con sâu |
| 3 · `03-moi-loai-mot-vai.md` | 3 `roles-within-food-chains` | `core` | lúa, chuột, cú | `end_animal_matters_most` · `true_false` (Đúng) | `mouse_card` Chuột đồng |
| 4 · `04-so-sanh-cac-chuoi-thuc-an.md` | 4 `comparing-food-chains` | `review` | lúa, chuột, cú so với lúa, chuột, mèo | `chain_shows_all_food` · `true_false` (Sai) | `egret_card` Con cò |

- **Tên bài 3 đã đổi** (phiên chính sửa `content/syllabus.json` 14/11): **"Roles in a food chain" · "Mỗi loài một vai trong chuỗi thức ăn"**, slug `moi-loai-mot-vai`. Tên cũ "Ai ăn ai trong chuỗi thức ăn?" kéo bé về cách đọc mũi tên là "ăn" (misconception của bài 2) và không nói tới "vai", trọng tâm của lesson Oak.
- **`stage`:** bài 1 `opener`; bài 2, 3 `core` (ý mới: chuỗi và mũi tên; vai đầu, giữa, cuối); bài 4 `review` (so sánh, gom lại mọi chuỗi của chủ đề, Khởi động ôn bài 2, 3 và chủ đề số một).
- **`est_minutes: 6`** cho cả bốn bài.
- **Không có câu lời Na** (main session chốt 12/11 cho Explorer). Câu misconception là câu sáu, bằng hình, DOK 2. Cả bốn bài dùng `true_false` ở q6, vì misconception của chủ đề này là một câu nói (mũi tên, quan trọng nhất, chỉ ăn một món), và ba trong bốn câu cần một hình chuỗi để bé nhìn; Explorer ẩn hình câu hỏi ở câu có thẻ lựa chọn (SK-043), nên `single_choice` không mang được hình chuỗi.

### Khuôn chung mỗi bài

- **Khởi động:** hai hoặc ba câu, DOK 1, `single_choice` (hai lựa chọn) và `true_false`.
- **Học:** một `explore_groups` bốn ô (`prompt` "Tap each picture" · "Chạm từng hình") và một `word_list` (hai hoặc ba từ `core`).
- **Chơi:** *(SK-071 bước 2, 29/11, nháp AI)* bài 1, 2, 4: một `sort_into_groups` (xếp vào giỏ, chế độ từng giỏ một), hai hoặc ba giỏ có ảnh, năm thẻ, không món bẫy; bảng ở mục "Phần Chơi bốn bài (giỏ)". Bài 3 chờ SK-080 (`arrange_board/row`), không vào gói từ SK-078 (bài đi Học → Quiz); khối khay cũ để nguyên làm nguồn. *(Trước 29/11: một `build_tray` ba chỗ, `success_when: fill_no_limit` (SK-072), ba nhóm `required`, một nhóm `limit` màu `do_son`, kệ bảy món mỗi bài.)*
- **Quiz:** sáu câu, DOK 1·1·1·2·2·2. Bài 1 hai format (`single_choice`, `true_false`); bài 2, 3, 4 ba format (thêm `order_sequence` ba thẻ: xếp một chuỗi thức ăn).
- **Từ vựng:** bốn từ mỗi bài, hai hoặc ba từ `core`.
- **Thưởng:** một thẻ, bộ `set: animals` (bộ đã có từ chủ đề số một).

### Các chuỗi dùng trong chủ đề

Chuỗi nào cũng bắt đầu từ một cây, có ba món, mỗi mắt xích có thật ở Việt Nam. Không chuỗi nào có thú cưng bị ăn; mèo chỉ đứng cuối (mèo bắt chuột).

| Chuỗi | Dùng ở | [CẦN KIỂM] |
| --- | --- | --- |
| cỏ → châu chấu → ếch | bài 2 (ô Học, q6), bài 3 q6, bài 4 (ô Học, q6) | Ếch đồng ăn châu chấu (biên tập chắc) |
| lá cải → sâu → chim sẻ | bài 2 q4, bài 4 ô Học | Chim sẻ bắt sâu cho chim non ăn; sâu trên lá cải là sâu bướm cải trắng |
| lúa → chuột → cú | bài 2 q5, bài 3 (cả bài), bài 4 ô Học | Cú bắt chuột đồng, giúp nhà nông |
| lúa → châu chấu → ếch | bài 3 q5 | Châu chấu ăn lá lúa |
| lúa → châu chấu → gà | bài 4 q5 | Gà ăn châu chấu |
| lúa → chuột → mèo | bài 4 ô Học, q4 | Mèo bắt chuột |

- Chuỗi hai món cỏ → trâu chỉ dùng trong ví dụ, không thành câu hỏi.
- Phần Chơi bài 3 cho bé tự ghép ba món từ ba nhóm. Mọi cách ghép đều là chuỗi có thật: (lúa hoặc cỏ) → (chuột hoặc châu chấu) → cú. [CẦN KIỂM] chuột đồng ăn cả hạt cỏ, mầm cỏ; cú (nhất là cú mèo) ăn cả châu chấu, côn trùng lớn. *(29/11: bài 3 chờ SK-080 `arrange_board/row`; khi soạn lại, các cách ghép này dùng cho kho thẻ.)*

### Tên gọi thống nhất cả chủ đề

| Khái niệm | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| chuỗi thức ăn | food chain | chuỗi thức ăn | |
| mũi tên | arrow | mũi tên | Mũi tên luôn chỉ sang phải, từ thức ăn tới con vật ăn nó. |
| là thức ăn của | is food for | là thức ăn của | Cách đọc mũi tên. Không đọc mũi tên là "ăn". Câu nói về chuỗi ưu tiên dạng "cỏ là thức ăn của châu chấu". |
| con ăn | eater | con vật ăn nó | "eater" đi theo "plant-eater", "meat-eater" của chủ đề số một. |
| đầu chuỗi · giữa chuỗi · cuối chuỗi | start · middle · end | đầu chuỗi · giữa chuỗi · cuối chuỗi | Ba vai ở bài 3. Không dùng producer, consumer, predator, prey (Oak cũng chưa dùng ở unit này). |
| vai trò | role | vai trò; vai | Từ `core` bài 3. |
| săn mồi | hunt | săn mồi | Chỉ nói "bắt", "săn"; không nói "giết". |
| gặm cỏ | graze | gặm cỏ | |
| được người cho ăn | fed by people | được người cho ăn | |
| cây | plant | cây | Câu cho bé nói "cây" (cây lúa, cây cải); tên nhóm ở chủ đề số một vẫn là "ăn thực vật". |
| lúa · thóc | rice | cây lúa (cây, đầu chuỗi) · thóc (hạt gà, sẻ mổ) | EN gọi chung "rice". |
| con chuột | mouse | con chuột; chuột đồng (tên thẻ) | [CẦN KIỂM] ảnh là chuột đồng (một loài chuột cống nhỏ, tiếng Anh gọi rat); EN dùng "mouse" vì là từ Starters. |
| con cú | owl | con cú | Ảnh cú lợn hoặc cú mèo; ưu tiên cú mèo (ăn cả châu chấu, khớp kệ Chơi bài 3). |
| con cò | egret | con cò | Mọi chỗ cho bé gọi "egret" · "con cò", kể cả thẻ thưởng bài 4. Ảnh thẻ là cò ruồi (loài cò trắng hay theo trâu); "cò ruồi" chỉ ghi trong `brief`. |
| con sâu | caterpillar | con sâu | Không dùng "sâu bọ" cho con sâu. |
| châu chấu | grasshopper | con châu chấu | |
| lá cải | cabbage leaf | lá cải | |
| so sánh · giống nhau · khác nhau · cả hai | compare · same · different · both | so sánh · giống nhau · khác nhau · cả hai | Bài 4. |

- **Đọc bằng máy:** nghe thử giọng EN đọc "grasshopper", "caterpillar", "graze", "egret". Giọng VI đọc "là thức ăn của" nhiều lần liền nhau: nghe thử bài 2 ô Arrow.
- **Chuỗi `.en` không có dấu tiếng Việt.**

### Quy ước hình cả chủ đề (TEMPLATE mục A "Hình", SK-033)

1. **Ảnh chụp thật là chính.** Mọi con vật, cây, đồ vật là ảnh chụp thật (CC0, PD, CC BY). Không hình hoạt hình, không hình AI.
2. **Hình chuỗi là `[sơ đồ ghép ảnh]`** (sáu hình: bài 2 `explore_arrow`, `explore_chain`, `q6`; bài 3 `explore_whole`; bài 4 `explore_same`, `explore_compare`). Designer ghép từ ảnh đã có trong chủ đề:
   - mỗi món là một ảnh vuông cùng cỡ, xếp một hàng từ trái sang phải; giữa hai món là một mũi tên đậm chỉ sang phải, cùng một kiểu mũi tên ở cả sáu hình;
   - khung 4:3 (ô Học, hình câu `true_false`); bài 4 xếp hai hàng (hai chuỗi), hàng trên và hàng dưới thẳng cột;
   - không có chữ, không có số, không có dấu tích, dấu nhân hay màu đỏ báo đúng sai (bài 2 q6 là chuỗi đặt ngược chiều để bé kiểm, trông y như chuỗi đúng);
   - mũi tên vẽ theo màu design tokens, không nét viền.
3. **Mỗi hình một con vật hay một vật, nền đơn giản, không chữ.** Thẻ 3 lựa chọn của Explorer là khung 5:2 (SK-043, bảng tỉ lệ khung): con vật đứng cao (cú đậu, chim sẻ đậu) phải chọn ảnh ngang hoặc chụp xa cho con vật nằm gọn giữa khung. Thẻ `order_sequence`, món kệ, thẻ thưởng là khung vuông.
4. **Không cảnh săn mồi có máu.** Không con mồi trong mỏ, trong móng; không xác con vật; không bẫy chuột, không chuột chết. Cú đậu nhìn thẳng, mèo ngồi yên. Cảnh "săn" chỉ là con vật đang rình, đang nhìn.
5. **Không người nhận ra mặt; chỉ thấy bàn tay** (bài 1 `explore_fed`). Không logo, nhãn hiệu, giá tiền, chữ.
6. **Không lộ đáp án:**
   - hình câu hỏi là cảnh trung tính (vườn, ao làng, ruộng lúa, sân nhà) hoặc chính vật được hỏi;
   - lựa chọn không tả sẵn việc được hỏi: câu "con nào ăn lúa" không dùng ảnh chim sẻ đang mổ thóc (dùng ảnh chim sẻ đậu trên cành);
   - đáp án đúng không là ảnh mới duy nhất giữa các ảnh quen, và ngược lại;
   - `alt` lựa chọn tả đồng đều (tên con vật, chỗ đứng).
7. **`order_sequence`:** ba thẻ cùng cỡ vật trong khung vuông, để bé xếp bằng hiểu biết, không bằng cỡ hình.
8. **Bối cảnh Việt Nam:** ruộng lúa, sân gà, vườn rau cải, đống rơm.
9. **Nguồn và giấy phép:** SK-033.

### Luật rút kinh nghiệm từ rà chữ SK-041

- Cảnh trời chiều không dùng cho câu có con biết bay (chủ đề này không dùng cảnh trời chiều).
- Hình câu `true_false` không là bằng chứng cho phía sai: bài 2 q2 ("A food chain starts with a plant.") dùng ao làng, không dùng hình chuỗi.
- Không đặt đáp án ở cùng vị trí với thứ tự bé vừa nghe: bài 3 q4 đọc "Rice, mouse, owl" nên thẻ đúng (chuột) không đặt ở giữa.
  - **Hết hiệu lực 15/11 (SK-047, app xáo):** biên tập không còn chọn được chỗ thẻ. Khoảng một lần trong ba, thẻ chuột sẽ nằm giữa; câu vẫn dùng được vì bé phải hiểu vai "vừa ăn, vừa là thức ăn". Câu mới thì tránh kể lựa chọn theo một thứ tự trong lời hỏi.
- Nhóm `limit` luôn `do_son`; nhóm `required` không dùng `do_son`. *(Khay cũ. Giỏ từ 29/11 không có nhóm `limit`; mỗi giỏ một màu, cùng màu ô Học tương ứng.)*
- Phần Chơi (khay cũ, hết dùng ở bài 1, 2, 4 từ 29/11; giỏ không có món bẫy, SK-071 Quyết định 2): món bẫy giống một nhóm bắt buộc (bài 1 cánh diều giống con chim săn mồi; bài 2 châu chấu lá dừa giống châu chấu; bài 3 chuột đồ chơi giống chuột, tượng cú gỗ giống cú; bài 4 cú và cò là chim như nhóm "Chim"). Món bẫy phải nhìn ảnh là biết đồ vật (luật Explorer số 7): không dùng hoa nhựa, vì ảnh hoa nhựa khó phân biệt với hoa thật.

### Hình dùng chung

Hình gốc ở chủ đề khác (đã có ảnh) ghi "Dùng lại hình `key` ở bài `chủ-đề/slug`". Hình gốc trong chủ đề này tìm một lần ở bài phụ trách. Bảng chỉ liệt kê hình dùng từ hai chỗ trở lên.

| Hình gốc | Bài phụ trách | Dùng lại ở |
| --- | --- | --- |
| `con-vat-kiem-an-the-nao/explore_hunt`: cú đậu trên cành ngang | 1 | 1 (tray_owl, q1_owl, q2, q4, từ `hunt`, thẻ; SK-161 bỏ `q3_owl`); 2 (q5_owl); 3 (w3, `explore_end`, tray_owl, q4_owl, ghép `explore_whole`; SK-161 bỏ `q1_owl`); 4 (w1_owl, w3, tray_owl, từ `compare`, ghép `explore_compare`; `q3_owl` đã bỏ từ 29/11 tối) |
| `con-vat-kiem-an-the-nao/explore_need`: chim sẻ mổ thóc | 1 | 1 (từ `food`) |
| `con-vat-kiem-an-the-nao/explore_fed`: bàn tay rải thóc cho gà | 1 | 1 (từ `feed`) |
| `chuoi-thuc-an-la-gi/w2`: chuột đồng trên mặt đất | 2 | 3 (`explore_middle`, tray_mouse, q3_mouse, q4_mouse, từ `mouse`, thẻ, ghép `explore_whole`; SK-161 bỏ `q1_mouse` và ảnh câu q2); 4 (tray_mouse, từ `both`, ghép `explore_compare`) |
| `chuoi-thuc-an-la-gi/explore_plant_food`: sâu trên lá cải | 2 | 2 (q4_caterpillar, từ `caterpillar`, thẻ); 4 (ghép `explore_same`) |
| `chuoi-thuc-an-la-gi/tray_cabbage`: lá cải | 2 | 2 (q1_cabbage, q3_cabbage; SK-161: thẻ `q4_cabbage` có ảnh riêng); 3 (q3_cabbage, SK-161); 4 (q1_cabbage, ghép `explore_same`) |
| `chuoi-thuc-an-la-gi/explore_arrow`: ghép cỏ → châu chấu | 2 | 2 (từ `arrow`) |
| `chuoi-thuc-an-la-gi/explore_chain`: ghép cỏ → châu chấu → ếch | 2 | 2 (từ `food_chain`); 3 (q6); 4 (q6, ghép `explore_same`) |
| `moi-loai-mot-vai/explore_start`: bông lúa chín | 3 | 3 (tray_rice, q1_rice, q4_rice, từ `rice`, ghép `explore_whole`; SK-161 bỏ `q3_rice`; thẻ `q5_rice` có ảnh khóm lúa xanh mới); 4 (w1_rice, `explore_many`, từ `same`, ghép `explore_compare`; SK-161: thẻ `q5_rice` mượn ảnh khóm lúa xanh của bài 3) |
| `moi-loai-mot-vai/explore_whole`: ghép lúa → chuột → cú | 3 | 3 (từ `role`) |
| `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan` `explore_insects`: châu chấu trên lá | — | 1 (w3); 2 (`explore_arrow`, `explore_chain`, q6 ghép, tray_grasshopper, q3_grasshopper, q5_grasshopper, từ `grasshopper`); 3 (tray_grasshopper, q5_grasshopper); 4 (w2, tray_grasshopper, q4_grasshopper; SK-161: thẻ `q5_grasshopper` có ảnh dọc mới) |
| `khung-long/khung-long-la-gi` `q4_frog`: ếch đồng nhìn thẳng | — | 2 (`explore_animal_food`, ghép `explore_chain`); 3 (q5_frog); 4 (`explore_many_foods`, q1_frog) |
| `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `q4_grass`: cỏ tươi | — | 2 (ghép `explore_arrow`, `explore_chain`, q6; tray_grass, q3_grass); 3 (w1_grass, tray_grass, q3_grass) |
| `ho-hap/vi-sao-ta-phai-tho` `tray_egret`: cò bay trên bãi cỏ | — | 1 (tray_egret, q3_egret, q4_egret); 2 (w1_egret); 4 (tray_egret, q2, q3_egret) |
| `ho-hap/vi-sao-ta-phai-tho` `tray_sparrow`: chim sẻ đậu trên cành | — | 2 (q4_sparrow); 4 (tray_sparrow, q1_sparrow, q3_sparrow, ghép `explore_same`) |
| `khung-long/trai-dat-rat-lau-ve-truoc` `w1_buffalo`: trâu bên suối | — | 1 (tray_buffalo, q1_buffalo); 2 (q5_buffalo); 3 (w2, q1_buffalo SK-161); 4 (q4_buffalo). `alt` như chủ đề số một: "A water buffalo" · "Con trâu" |
| `goi-ten-va-nhom-dong-vat/con-vat-an-gi` `explore_plants`: trâu gặm cỏ | — | 1 (`explore_graze`, từ `graze`) |
| `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `tray_goldfish`: cá vàng trong bể | — | 1 (w2, tray_goldfish, q3_goldfish; SK-161 bỏ `q1_goldfish`) |
| `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `explore_pets`: chó nằm trên sàn | — | 1 (tray_dog, q1_dog SK-161, q4_dog) |
| `goi-ten-va-nhom-dong-vat/dong-vat-co-vu` `explore_fur`: thỏ trắng trên cỏ | — | 1 (w1_rabbit, q4_rabbit); 2 (w1_rabbit) |
| `khung-long/khung-long-la-gi` `w3_hen`: gà mái trong sân | — | 1 (q5); 3 (q1_hen, SK-161); 4 (tray_hen, q5_hen) |
| `khung-long/khung-long-la-gi` `w3_cat`: mèo trên bậc thềm | — | 4 (q4_cat, từ `different`, ghép `explore_compare`) |
| `goi-ten-va-nhom-dong-vat/con-vat-an-gi` `q1_worm`: giun trên đất | — | 2 (tray_worm, q1_worm) |
| `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `q4_fish`: đàn cá nhỏ | — | 2 (q1_fish); 3 (w1_fish) |
| `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `w1`: hàng rào tre trước khu vườn | — | 1 (w1); 2 (w1, q1, q4); 3 (w1); 4 (w1) |
| `goi-ten-va-nhom-dong-vat/ca-va-luong-cu` `q1`: ao làng có bèo | — | 2 (q2, q3); 3 (q1, q3) |
| `ho-hap/vi-sao-ta-phai-tho` `w1`: lúa nghiêng theo gió | — | 1 (q3); 2 (q5); 3 (từ `field`, ảnh câu q2 SK-161). Bài 4 w1 ("chuột ăn gì", đáp án lúa) không dùng ảnh ruộng lúa |
| `ho-hap/vi-sao-ta-phai-tho` `q3`: sân nhà làng quê (hình vẽ) | — | 1 (q1); 3 (q4, q5); 4 (q1, q3, q4, q5). Chỉ làm hình câu hỏi (Explorer ẩn ở câu có thẻ), không làm lựa chọn |

- *(29/11, SK-071 bước 2)* Bảng trên tả chỗ dùng trước khi đổi giỏ; chỗ dùng mới và số chỗ mỗi ảnh ở bảng "Số chỗ dùng mỗi ảnh" trong Ghi chú cho hoạ sĩ bài 1, 2, 4. Thay đổi chính: bài 1 thẻ cú, thẻ trâu bỏ, thêm thẻ ngựa vằn (`noi-song-tren-trai-dat/dong-co-xavan` `tray_zebra`; trước đó là thỏ `explore_fur`, đổi 29/11 theo tester), cá sấu (`q1_reptiles`), ba ảnh ô Học (trâu gặm cỏ, cú, bàn tay rải thóc) thành ảnh giỏ; bài 2 `q4_frog`, `w1_buffalo` thêm chỗ ảnh giỏ, một ảnh sâu mới cho giỏ; bài 4 thẻ gà, vịt bỏ, ruộng lúa `ho-hap/w1` và `q4_frog` thành ảnh giỏ. Mục ảnh `tray.tray_owl` (bài 1), `tray.tray_hat` (bài 2) giữ vì nơi khác trỏ tới.
- Hình chuỗi ghép dùng lại ảnh trong bảng; designer cắt mỗi món vuông, cùng cỡ.
- Hai hình ghép hai hàng của bài 4 (`explore_same`, `explore_compare`) chỉ dùng ở ô Học (khung 4:3); từ vựng `same`, `compare` dùng ảnh đơn (rà chữ tester 14/11, N4), vì thẻ Từ mới là khung 2:1 nhỏ.
- `q4_grass` (*Gọi tên và nhóm động vật*) theo designer 12/11 là "khay cỏ tươi trong hộp kính". Nếu trông lạ trong hình chuỗi, designer đổi sang ảnh khóm cỏ mọc ngoài bãi và báo lại để cả chủ đề dùng ảnh mới.

### Đáp án Đúng/Sai

| Bài | Câu `true_false` | Đáp án |
| --- | --- | --- |
| 1 | w2 "People feed a pet goldfish." | Đúng |
| 1 | w3 "A grasshopper has eight legs." | Sai |
| 1 | q2 "An owl hunts for its food." | Đúng |
| 1 | q5 "A hen finds worms. We give it rice, too." | Đúng |
| 1 | q6 `people_feed_all_animals` "People feed the douc in the forest." | Sai |
| 2 | w2 "A mouse has fur." (SK-161, 10/12; trước "A mouse is a mammal.") | Đúng |
| 2 | q2 "A food chain starts with a plant." | Đúng |
| 2 | q6 `arrow_means_eats` "This arrow starts at the food." (hình đặt ngược; E2 29/11 tối thêm "This") | Sai |
| 3 | w2 "A buffalo grazes on grass." | Đúng |
| 3 | w3 "An owl has fur, like a cat." | Sai |
| 3 | q2 "The owl is food for the mouse." | Sai |
| 3 | q6 `end_animal_matters_most` "The frog needs the grass, too." | Đúng |
| 4 | w2 "Grass is food for a grasshopper." | Đúng |
| 4 | w3 "An owl eats grass." | Sai |
| 4 | ~~q2 "A frog is food for an egret."~~ (E2 29/11 tối: q2 đổi sang `single_choice`; q3 "A sparrow eats rice, like a mouse." Đúng từ SK-081) | Đúng |
| 4 | q6 `chain_shows_all_food` "A frog eats only grasshoppers." | Sai |

Chín câu Đúng, bảy câu Sai; bài nào cũng có cả hai. Không câu nào phủ định ("only" là câu khẳng định). Câu đáp án Sai: giải thích khi đúng không mở đầu bằng "Yes!"; giải thích khi sai mở đầu "This is false." · "Câu này sai.". Câu đáp án Đúng: giải thích khi sai mở đầu "This is true." · "Câu này đúng.".

### Vị trí đáp án đúng

Hết hiệu lực 15/11 (SK-047, app xáo). App xáo lựa chọn, thẻ trong kho và thẻ `order_sequence` mỗi lần hiện câu, nên bảng cân vị trí đáp án cũ đã bỏ. Biên tập không cần cân chỗ đáp án đúng nữa. `hint`, `feedback` và giải thích không nhắc vị trí thẻ ("thẻ đầu", "bên trái"). Mỗi câu `order_sequence` vẫn chỉ có một thứ tự đúng.

Thứ tự đúng của các câu `order_sequence` (để tra, không liên quan vị trí):

| Bài | Câu | Thứ tự đúng |
| --- | --- | --- |
| 2 | q4 | lá cải, sâu, chim sẻ |
| 3 | q5 | lúa, châu chấu, ếch |
| 4 | q5 | lúa, châu chấu, gà mái |

> SK-047 (15/11, nháp AI): thay bảng vị trí đáp án bằng ghi chú hết hiệu lực; giữ thứ tự đúng của `order_sequence`.

### Khởi động (giãn cách)

| Bài | w1 | w2 | w3 |
| --- | --- | --- | --- |
| 1 | chủ đề 1 bài 6, `single_choice`: con nào chỉ ăn thực vật (cá sấu, thỏ) | chủ đề 1 bài 1, `true_false`: "People feed a pet goldfish." (Đúng) | chủ đề 1 bài 7, `true_false`: "A grasshopper has eight legs." (Sai) |
| 2 | bài 1, `single_choice`: con nào tự săn mồi (thỏ, cò) | chủ đề 1 bài 2, `true_false`: "A mouse has fur." (Đúng; SK-161, trước "A mouse is a mammal.") | — |
| 3 | bài 2, `single_choice`: đâu là thức ăn của châu chấu (cỏ, cá nhỏ) | bài 1, `true_false`: "A buffalo grazes on grass." (Đúng) | chủ đề 1 bài 3, `true_false`: "An owl has fur, like a cat." (Sai) |
| 4 | bài 3, `single_choice`: chuột ăn gì (cú, lúa) | bài 2, `true_false`: "Grass is food for a grasshopper." (Đúng) | chủ đề 1 bài 6, `true_false`: "An owl eats grass." (Sai) |

- Mỗi bài có ít nhất một câu ôn chủ đề số một (mốc dài, theo đề xuất rà chữ SK-041 n15).
- **Chủ đề số 2 *Sinh vật sống ở đâu?*** đang soạn song song, chưa có `_topic.md` khi viết chủ đề này, nên chưa câu nào trỏ sang. Khi chủ đề đó có `id`, đề xuất thêm vào bài 2 (đang có hai câu) một câu w3 ôn bài "Vật sống hay không sống?" của chủ đề số 2 (ví dụ "A grasshopper is alive." · "Con châu chấu là vật sống.", Đúng, hình `explore_insects`). Phần Chơi bài 1 và bài 3 đã dùng nhóm "Not alive" · "Không phải vật sống", nối sẵn với chủ đề số 2. *(29/11, SK-071 bước 2: hết đúng. Giỏ bài 1 bỏ nhóm này; bài 3 chờ SK-080 và sẽ bỏ món bẫy khi soạn lại.)*

### Phần Chơi bốn bài (giỏ, SK-071 bước 2)

*(29/11, nháp AI; chỗ lệch luật ticket: PM chốt qua đêm, Duy xem lại.)* Chế độ từng giỏ một: giỏ mở theo thứ tự trong bảng; giỏ đầu là giỏ dễ thấy nhất. Không món bẫy. Ảnh giỏ khác loài với mọi thẻ.

| Bài | Giỏ, theo thứ tự mở (thẻ) | Ảnh giỏ | Ghi chú |
| --- | --- | --- | --- |
| 1 | Fed by people · Được người cho ăn (cá vàng, chó) · Grazes · Gặm cỏ (ngựa vằn) · Hunts · Săn mồi (cò, cá sấu) | ba ảnh ô Học: bàn tay rải thóc, trâu gặm cỏ, cú | theo luật: ba nhóm `required`; bỏ hai bẫy; thẻ trâu, cú đổi thành ngựa vằn, cá sấu vì ảnh giỏ là trâu, cú. Sửa 29/11 theo tester: giỏ "Fed by people" mở đầu (con vật nuôi dễ thấy nhất); thẻ thỏ đổi thành ngựa vằn (thỏ nuôi cũng được người cho ăn, sẽ bị từ chối ở giỏ đầu dù bé nghĩ có lý) |
| 2 | Frog food · Thức ăn của ếch (châu chấu, giun) · Caterpillar food · Thức ăn của sâu (lá cải) · Buffalo food · Thức ăn của trâu (cỏ, rơm) *(tên EN đổi 29/11 chiều; trước là "Food for …", "Food for caterpillars" quá hai mươi ký tự)* | ếch (ô Học); sâu xanh (**ảnh mới**); trâu bên suối (q5) | theo luật: ba nhóm `required`; bỏ hai bẫy |
| 3 | (chờ SK-080 `arrange_board/row`) | | không vào gói từ SK-078 |
| 4 | Eats rice · Ăn lúa (châu chấu, chuột, chim sẻ) · Eats only meat · Chỉ ăn thịt (cú, cò) | ruộng lúa (`ho-hap` w1); ếch (ô Học) | lệch: nhóm `limit` thành giỏ, ba nhóm `required` gộp; bỏ thẻ gà, vịt |

- Lấy lại ý "đủ nhóm" SK-072 làm mất: bài 1 (ba cách kiếm ăn), bài 2 (thức ăn của từng con). Bài 4 giữ ý "lúa là thức ăn của nhiều con" ở ranh giới hai giỏ; phần ôn nhóm con vật của chủ đề số một không còn ở Chơi.
- **SK-081 (đề xuất cho PM):** bài 1, 2, 4 cùng `sort_into_groups`, bài 3 `arrange_board/row`: bài 1 và bài 2 liền nhau cùng dạng (luật R2), cả chủ đề hai dạng (dưới mức ba). Bài 2 có mục tiêu "xếp chuỗi theo thứ tự", cũng hợp `arrange_board/row`; PM chọn khi lập lộ trình.

### Phần Chơi bốn bài (`build_tray`, lịch sử trước 29/11)

| Bài | Lệnh | Nhóm bắt buộc (món) | Nhóm `limit` (món bẫy) |
| --- | --- | --- | --- |
| 1 | "Find animals that need food" · "Tìm con vật cần thức ăn" (SK-072; cũ "Pick three animals that get food differently") | Gặm cỏ (trâu); Săn mồi (cú, cò); Được người cho ăn (cá vàng, chó) | Không phải vật sống: cánh diều hình chim (giống chim săn mồi), vịt cao su (giống con vật nuôi) |
| 2 | "Find food for animals" · "Tìm thức ăn cho con vật" (SK-072; cũ "Find food for each animal") | Thức ăn của ếch (châu chấu, giun); Thức ăn của sâu (lá cải); Thức ăn của trâu (cỏ, rơm) | Không phải thức ăn: châu chấu lá dừa (giống châu chấu), nón lá (làm từ lá) |
| 3 | "Find what is in a food chain" · "Tìm cây, con vật trong chuỗi thức ăn" (SK-072; cũ "Make a food chain: start, middle, end") | Đầu chuỗi (lúa, cỏ); Giữa chuỗi (chuột, châu chấu); Cuối chuỗi (cú) | Không phải vật sống: chuột đồ chơi (giống chuột), tượng cú bằng gỗ (giống cú) |
| 4 | "Pick three animals that eat rice" · "Chọn ba con vật ăn lúa" | Côn trùng (châu chấu); Động vật có vú (chuột); Chim (chim sẻ, gà mái, vịt) | Chỉ ăn thịt: cú, cò (đều là chim, giống nhóm "Chim") |

- Nhãn `limit` bài 4 là "Eats only meat" · "Chỉ ăn thịt" (câu khẳng định, như "Has a backbone" của chủ đề số một), vì "Not a rice-eater" khó nghe. Màu `do_son` cả bốn bài.
- Bài 4 không dùng con mèo làm món bẫy: ở Việt Nam nhiều nhà cho mèo ăn cơm trộn cá, bé có thể cho là mèo ăn lúa.
- **SK-072 (25/11):** cả bốn khay `success_when: fill_no_limit`: đạt khi khay có đủ ba món đúng, không cần mỗi nhóm một món; món bẫy bị từ chối, không lên khay. Bỏ `messages.full` chung (trước là "No more room! Tap one to take it off." · "Hết chỗ rồi! Em chạm vào để bỏ ra nhé.") và mọi `messages.missing.*`. Lệnh bài 1, 2, 3 đã đổi (bảng trên); bài 4 giữ. Bảng trên vẫn ghi nhóm để hoạ sĩ, dev biết món nào đúng.
- **SK-072, Chơi mất ý chính:** bài 1 (ba cách kiếm ăn), bài 2 (thức ăn của từng con; tên con vật chỉ ở chip, Explorer bỏ chip), bài 3 (khay không còn là một chuỗi). Bài 4 giữ được ý (lúa là thức ăn của nhiều con). Chờ SK-071. *(29/11: bài 1, 2 lấy lại bằng giỏ; bài 3 chờ SK-080; xem bảng giỏ ngay trên.)*

### Thẻ thưởng (bộ `set: animals`)

| Bài | Thẻ | Em có biết? | [CẦN KIỂM] |
| --- | --- | --- | --- |
| 1 | Owl · Con cú | Quay đầu nhìn được ra phía sau | Cú xoay đầu khoảng hai trăm bảy mươi độ |
| 2 | Caterpillar · Con sâu | Con sâu này lớn lên hoá thành bướm | Ảnh là sâu bướm cải trắng, không phải sâu của bướm đêm |
| 3 | Field mouse · Chuột đồng | Răng cửa dài ra suốt đời | Răng cửa loài gặm nhấm mọc liên tục |
| 4 | Egret · Con cò (ảnh cò ruồi, loài cò trắng hay theo trâu) | Hay đi theo trâu để bắt côn trùng | Cò ruồi theo trâu, bò bắt côn trùng bị khua lên |

### An toàn và nhạy cảm

- **Săn mồi:** chữ cho bé nói "săn", "bắt", "ăn"; không nói "giết". Không ảnh nào có con mồi trong miệng, móng; không máu, không xác.
- **Chuột:** ảnh chuột sống, sạch, ngoài đồng; không bẫy, không thuốc chuột, không chuột chết. Không câu nào rủ bé bắt chuột hay chạm vào chuột.
- **Thú cưng:** không chuỗi nào có thú cưng bị ăn. Mèo, chó chỉ là con ăn hoặc con được cho ăn.
- **Động vật hoang dã:** bài 1 q6 dạy "voọc trong rừng tự tìm thức ăn", không khuyến khích cho thú hoang ăn.
- **Đồ chơi, đồ vật:** chuột đồ chơi, tượng cú gỗ, vịt cao su, châu chấu lá dừa không có nhãn hiệu, giá tiền. *(29/11: giỏ không có món bẫy; chỉ còn chuột đồ chơi, tượng cú gỗ trong khay cũ bài 3, chờ SK-080.)*

### Để dành cho chủ đề khác

- *Sinh vật sống ở đâu?* (Explorer số 2): vật sống, không sống; nơi sống. Chủ đề này chỉ dùng nhóm "Không phải vật sống" ở phần Chơi. *(29/11: giỏ bài 1 bỏ nhóm này.)*
- *Chuỗi thức ăn nâng cao* (Discoverer): sinh vật sản xuất, kẻ săn mồi, con mồi, lưới thức ăn, cây tự làm ra thức ăn. Chủ đề này không dùng các từ đó; chỉ nói "cây là thức ăn, cây đứng đầu chuỗi".
- Chuỗi bốn món trở lên (rong, tôm, cá, cò): Explorer `order_sequence` chỉ có ba thẻ.

### Lệch so với sườn

- **Tìm hiểu, tra cứu (research)** ở bài 1 và bài 3 của sườn: không thành câu hỏi, vì Explorer phải trả lời chỉ bằng hình mà ảnh sách, trang web không có chữ khó tìm và khó nhận ra. Đề xuất sau này làm một mục "Cùng bố mẹ tìm hiểu" ngoài bài học (Còn mở 4).
- **Giác quan để tìm mồi** (bài 1): đưa vào câu của ô Học "Hunt" (cú lắng nghe tiếng chuột) và ví dụ ba (mắt, tai, mũi); không có câu hỏi riêng.
- **Bài 3, vai:** Oak để trẻ tự tra và tự lập chuỗi. App Explorer cho bé ghép chuỗi ở phần Chơi (đầu, giữa, cuối) và xếp chuỗi ở q5. *(29/11: phần Chơi này chờ SK-080 `arrange_board/row`.)*
- **Hoạt động xếp thẻ chuỗi, cắt hình chuỗi** (bài 2, 4): thành `order_sequence` ở Quiz. Phần Chơi vẫn là `build_tray` (block duy nhất của schema v1). *(29/11: Chơi bài 1, 2, 4 là `sort_into_groups`; bài 3 chờ SK-080 `arrange_board/row`.)*
- **Thứ tự chủ đề:** Oak đặt unit này trước *Living things and where they live*; danh mục đảo lại theo Duy 14/11.

### Đề xuất cho người khác (biên tập không sửa vùng này)

- **PM:** `content/syllabus.json` đã có tên bài 3 mới; PM sửa `syllabus.md` nếu file đó có tên bài.
- **ios-dev (`order_sequence` Explorer):** ô đặt thẻ nên có mũi tên chỉ sang phải giữa các ô, để bé thấy mình đang xếp một chuỗi. Không có thì câu vẫn chơi được.
- **designer:** mười hai ảnh mới (bài 1 đến 4: ba, năm, ba, một), sáu hình ghép (bài 2 ba, bài 3 một, bài 4 hai); danh sách ở Ghi chú cho hoạ sĩ từng bài. Ảnh khó: cú dáng ngang cho thẻ 5:2; chuột đồng sống, sạch, không bẫy; châu chấu đan lá dừa không có giá tiền (có phương án thay); sâu đúng loài bướm cải trắng; tay rải thóc không thấy mặt; con cò trắng (cò ruồi) trên lưng trâu.

### Còn mở (chờ PM hoặc Duy)

1. ~~Tên bài 3~~: đã chốt, danh mục đã đổi (14/11).
2. **`prerequisites`:** có thêm `sinh-vat-song-o-dau` khi chủ đề đó có `_topic.md` không.
3. ~~Hình chuỗi đặt ngược ở bài 2 q6~~: main session chốt 14/11 giữ hình ngược (theo tester, SK-045 N2); câu hỏi đổi thành "The arrow starts at the food." · "Mũi tên này bắt đầu từ thức ăn." (Sai).
4. **Kỹ năng tìm hiểu (research)** của sườn chưa có chỗ trong bài Explorer (mục Lệch so với sườn).
