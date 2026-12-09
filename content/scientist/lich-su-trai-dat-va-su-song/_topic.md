---
id: 7981e712-4a5a-4a52-a376-5096099a4261
slug: lich-su-trai-dat-va-su-song
age_group: scientist
order: 7
strand: plants_animals
level: 5
difficulty:
  abstraction: 3
  prior_knowledge: 3
  misconception: 2
  vocabulary: 3
  science_skill: 3
prerequisites: [trai-dat-chuyen-dong, da-dang-su-song]
is_free: false
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Earth's history and life
vi: Lịch sử Trái Đất và sự sống
> Tên theo `syllabus.md` mục 5, Scientist #5 (#5 là mã chủ đề; thứ tự học là 7, pm chốt 02/12 ở SK-100). Chủ đề mới, nhận bốn lesson đầu của unit Oak *Evolution and inheritance*; không có dòng `oak_unit_ref` (câu hỏi cho dev ở SK-100).

## Câu hỏi lớn
en: How did Earth and life on it change over billions of years?
vi: Trái Đất và sự sống trên đó đã thay đổi thế nào qua hàng tỉ năm?
> Giữ nguyên câu của SK-100. Bài 1 trả lời "Trái Đất ra đời thế nào, vì sao lúc đầu chưa có sự sống"; bài 2 sự sống bắt đầu nhỏ, đơn bào, trong biển; bài 3 đọc thứ tự thời gian trong lớp đá; bài 4 sự sống bị cắt ngang nhiều lần rồi trở lại; bài 5 khí hậu đổi, băng hà đến rồi đi; bài 6 con người đến rất muộn; bài 7 (capstone) sinh vật thay đổi qua một thời gian rất dài (SK-151: bỏ "hàng triệu năm" cho khớp chữ bài 7 của F). Câu hỏi mở bài 7 trả lời lại câu này.

## Misconceptions

> Bảy key, nháp AI, `id` trống cho dev chạy `ids` (SK-108). Bốn key bài 1–4 (người A, 05/12); ba key bài 5–7 (người B, 05/12). Mỗi bài có đúng một câu q6 lời Na bắt ý sai.
> Không nội dung dậy thì; `sensitive: false`. Luật riêng bài 6 ở mục Ghi chú › An toàn.

### earth_born_ready
id: f284c9fa-310c-47ba-89f0-4e2c4de3b70c
statement.en: When Earth formed, it already had oceans and living things.
statement.vi: Khi Trái Đất mới ra đời, đã có sẵn biển và sinh vật.
correction.en: Young Earth was a hot ball of melted rock. Oceans came later, and life came after that.
correction.vi: Trái Đất lúc mới ra đời là một quả cầu đá nóng chảy. Biển có sau, rồi sự sống mới xuất hiện.
> [CẦN KIỂM] Trái Đất hình thành khoảng bốn tỉ rưỡi năm trước; bề mặt nóng chảy; đại dương có từ khoảng bốn tỉ bốn trăm triệu tới bốn tỉ năm trước (bằng chứng tinh thể zircon); dấu vết sự sống chắc chắn cổ nhất khoảng ba tỉ rưỡi năm trước. Nguồn (chưa mở): NASA, "How did Earth form?"; Natural History Museum (London), "How old is the Earth?". Ý sai sinh ra vì trẻ hình dung Trái Đất "được làm ra" giống như hôm nay.
note: Bài 1 (đoạn hai, ba, năm bác; Chơi `row`; câu q6 lời Na). Thêm 05/12 cho SK-108 (người A), nháp AI.

### first_life_animals
id: f0acdaf2-581c-4fc7-bc38-d9c566c79f2b
statement.en: The first living things on Earth were small animals, like little fish.
statement.vi: Những sinh vật đầu tiên trên Trái Đất là con vật nhỏ, như cá con.
correction.en: The first living things were single cells, far too small to see. Animals came much later.
correction.vi: Những sinh vật đầu tiên là tế bào đơn lẻ, nhỏ tới mức không nhìn thấy. Động vật xuất hiện muộn hơn rất nhiều.
> [CẦN KIỂM] Sự sống đơn bào (vi khuẩn, vi khuẩn lam tạo đá xtrô-ma-tô-lít) có từ ít nhất ba tỉ rưỡi năm trước; động vật nhiều tế bào rõ ràng xuất hiện khoảng sáu trăm triệu năm trước; cá có khoảng năm trăm triệu năm trước. Nguồn (chưa mở): Natural History Museum (London), "The origins of life"; Smithsonian, "Early life on Earth". Ý sai sinh ra vì trẻ gọi "sinh vật" gần như chỉ là con vật.
note: Bài 2 (đoạn hai, ba bác; Chơi `axis`; câu q6 lời Na). Thêm 05/12 cho SK-108 (người A), nháp AI. SK-151 (09/12): bỏ "billions of years later" khỏi `correction` (bài 2 không còn chuỗi số tỉ năm, K16).

### all_fossils_same_age
id: dde7bec7-01cf-428a-a04b-39731b177149
statement.en: All the fossils in one cliff lived at the same time.
statement.vi: Mọi hoá thạch trong cùng một vách đá đều sống cùng một thời.
correction.en: Each layer settled at a different time. Fossils in lower layers are usually older than fossils above them.
correction.vi: Mỗi lớp đá lắng xuống vào một thời khác nhau. Hoá thạch ở lớp dưới thường cổ hơn hoá thạch ở lớp trên.
> [CẦN KIỂM] Nguyên lý chồng lớp: trong lớp đá trầm tích chưa bị đảo lộn, lớp dưới cổ hơn lớp trên; một vách đá có thể chứa lớp cách nhau hàng triệu năm. Nguồn (chưa mở): USGS, "Relative dating"; British Geological Survey, "Sedimentary rocks". Ý sai sinh ra vì trẻ thấy hoá thạch nằm cạnh nhau trong một vách và nghĩ chúng sống cạnh nhau.
note: Bài 3 (đoạn hai, ba bác; Chơi `stack`; thí nghiệm "Layers in a jar"; câu q6 lời Na). Thêm 05/12 cho SK-108 (người A), nháp AI.

### extinction_only_once
id: 6affea3d-fa85-44fd-8fa0-f2696667dea3
statement.en: Many kinds vanished only once, when the dinosaurs vanished.
statement.vi: Nhiều loài biến mất chỉ một lần, khi khủng long biến mất.
correction.en: Rock layers show five great disasters, with different causes. The dinosaurs vanished in the last one.
correction.vi: Các lớp đá cho thấy năm thảm hoạ lớn, với nguyên nhân khác nhau. Khủng long biến mất trong lần gần nhất.
> [CẦN KIỂM] Năm lần tuyệt chủng hàng loạt lớn: cuối kỷ Ordovic, Devon, Permi, Trias, Phấn trắng; lần cuối kỷ Permi mất nhiều loài nhất. Nguồn (chưa mở): Natural History Museum (London), "What is a mass extinction?"; Smithsonian, "Mass extinctions". Ý sai sinh ra vì trẻ chỉ nghe chuyện tuyệt chủng của khủng long (Discoverer *Khủng long* bài 5).
note: Bài 4 (đoạn một, ba, bốn bác; câu q2; câu q6 lời Na). Thêm 05/12 cho SK-108 (người A), nháp AI. SK-151 (09/12): đổi `statement` và `correction` cho khớp câu q6 mới (die out → vanished, "at least five" → "five great disasters"; cùng nghĩa).

### ice_age_whole_earth_frozen
id: dc71fbc2-7436-406a-b8ae-d38b23162f26
statement.en: In an ice age, the whole Earth is covered in ice.
statement.vi: Trong thời kỳ băng hà, cả Trái Đất bị băng phủ kín.
correction.en: In an ice age, thick ice covers the cold lands. Warm lands stay free of ice.
correction.vi: Thời băng hà, băng dày phủ những vùng đất lạnh. Những vùng đất ấm vẫn không có băng.
> [CẦN KIỂM] Thời lạnh nhất gần đây, băng phủ khoảng một phần tư đất liền; vùng nhiệt đới không có băng phủ, chỉ lạnh và khô hơn. Nguồn (chưa mở): NSIDC, "Quick facts on ice sheets"; NOAA NCEI, "Glacial-Interglacial Cycles". Ý sai sinh ra từ tên gọi "băng hà" và phim hoạt hình về thời băng hà.
note: Bài 5 (đoạn một, bốn bác: "Warm lands stayed free of it"; voi ma mút gặm cỏ trên đồng bằng lạnh xa chỗ có băng; câu q6 lời Na). Thêm 05/12 cho SK-108 (người B), nháp AI.

### only_one_kind_of_human
id: 3afa2a7d-e275-44ff-a01c-ad96bcb1a5a4
statement.en: There has only ever been one kind of human: our kind.
statement.vi: Từ trước tới nay chỉ từng có một loại người: loài người chúng ta.
correction.en: Several kinds of humans once lived, some at the same time. Only our kind is left.
correction.vi: Từng có nhiều loại người, có loại sống cùng thời. Nay chỉ còn loại người của chúng ta.
> [CẦN KIỂM] Người Nê-an-đéc-tan, *Homo floresiensis* và các loài người khác từng sống cùng thời với *Homo sapiens*. Nguồn (chưa mở): Smithsonian Human Origins, "Homo neanderthalensis", "Homo floresiensis"; Natural History Museum (London), "Human evolution". Giọng trung tính, theo bằng chứng hộp sọ (pm 02/12). SK-151 vòng 3: bài 6 đoạn ba nay ví các loại người cổ cùng thời như anh chị em họ trong một đại gia đình (thay chó và mèo cùng làng) và nói thêm "các loại khác đã biến mất"; `statement`, `correction` giữ.
note: Bài 6 (đoạn ba bác; câu q6 lời Na; bài 7 w2 ôn). Thêm 05/12 cho SK-108 (người B), nháp AI.

### species_never_change
id: d6a74af9-d3b3-4b50-96d8-9d316aebc982
statement.en: Every kind of living thing has always looked the way it does today.
statement.vi: Loài sinh vật nào cũng luôn trông giống như bây giờ.
correction.en: Fossils show that living things have changed slowly over a very long time.
correction.vi: Hoá thạch cho thấy sinh vật đã thay đổi chậm qua một thời gian rất dài.
> [CẦN KIỂM] Hoá thạch ngựa, cá voi cho thấy thay đổi qua hàng chục triệu năm. Nguồn (chưa mở): UCMP, "Understanding Evolution"; Florida Museum of Natural History, "Fossil Horses". Ý sai nối sang chủ đề sau (*Di truyền và thích nghi*).
note: Bài 7 (đoạn một tới ba bác; câu q6 lời Na). Thêm 05/12 cho SK-108 (người B), nháp AI.

## Lộ trình

> Nháp content-editor 05/12 (SK-108; người A soạn `_topic.md` và bài 1–4, người B bài 5–7). Cả bảy khối khớp bài thật (khối 05–07 ghi theo file của B ngày 05/12). Luật giữ: hai bài liền nhau không cùng dạng Chơi, dãy format sáu câu không lặp y hệt bài liền trước, bậc không giảm, bài 7 bậc 4 `capstone: true`.
> Mạch ý theo dòng thời gian: Trái Đất ra đời nóng chảy, chưa có biển, chưa có sự sống (bài 1) → sự sống đầu tiên đơn bào trong biển, rất lâu sau mới có con vật (bài 2) → các lớp đá và hoá thạch là cuốn sử của Trái Đất, lớp dưới cổ hơn (bài 3) → những lần tuyệt chủng lớn và sự sống trở lại (bài 4) → thời kỳ băng hà, voi ma mút (bài 5) → con người xuất hiện rất muộn, bằng chứng hộp sọ và công cụ đá (bài 6) → tổng kết: sinh vật thay đổi qua thời gian, cầu sang *Di truyền và thích nghi* (bài 7, capstone).
> Stage: bài 1 opener; bài 2 tới 6 core; bài 7 review, capstone.
> **Kỹ năng Scientist:** đọc thứ tự từ bằng chứng (bài 1 Chơi; bài 3 Chơi, thí nghiệm, câu q5; bài 6 Chơi hố đào); đọc dòng thời gian rất dài (bài 2 Chơi, bài 7 ráp hình lớn); lập chuỗi nhân quả (bài 4 câu q3, bài 5 Chơi); dự đoán từ bằng chứng (bài 4 câu q5); làm mô hình (bài 3, bài 5 thí nghiệm).
> **Dạng Chơi** (hai bài liền nhau không trùng; cả chủ đề ít nhất ba dạng): row · axis · stack · cycle · row · stack · axis. Bốn dạng.
> **Bậc** (cột Scientist bảng bậc SK-081): bài 1, 2 bậc 1 (`row`/`axis` có ô mốc); bài 3 tới 6 bậc 2 (bài 3 `stack` không mốc; bài 4 `cycle` có mốc; bài 5 `row` **không** mốc sáu thẻ; bài 6 `stack` không mốc); bài 7 bậc 4, `capstone: true` (`axis` sáu ô không mốc, sáu mốc lấy từ sáu bài). Bậc không giảm.
> **Thí nghiệm** (hai trên bảy bài): bài 3 "Layers in a jar" · "Các lớp trong lọ" (`glass_jar` ghi "a clear plastic jar", `soil`, `rice`, `seeds`: người lớn đổ từng lớp khi bé nhắm mắt, ấn một hạt đậu khô sát thành lọ; bé mở mắt, đọc lớp nào vào trước, hạt đậu vào lúc nào); bài 5 "Melting land ice" · "Băng trên đất tan" (`glass_jar` nhựa, `cup`, `water`, `ice`, `sticky_tape`). Không làm dấu in hoá thạch bằng đất nặn: trùng Discoverer *Đá và đất* bài 7 (G4), và đất nặn không có trong `material_ids`. Không lắc lọ cho lắng lớp: ý lắng đọng đã dạy ở *Trái Đất chuyển động* bài 7. Không lửa, dao, điện, nước nóng, hoá chất; không ăn, không nếm; lọ bằng nhựa, không thuỷ tinh.
> **Format bắt buộc của chủ đề** (`single_choice`, `true_false`, `fill_blank_bank`, `order_sequence`): `order_sequence` ở bài 4 câu q3, bài 6 câu q3, bài 7 câu q2; `fill_blank_bank` ở mọi bài. Đủ.
> Câu q5 `single_choice` DOK 3, câu q6 `true_false` lời Na (bắt ý sai) ở cả bảy bài. Dãy format sáu câu: bài 1 tf·sc·fbb·mc·sc·tf; bài 2 sc·fbb·tf·mc·sc·tf; bài 3 tf·fbb·sc·mc·sc·tf; bài 4 sc·tf·os·fbb·sc·tf; bài 5 tf·sc·fbb·mc·sc·tf; bài 6 sc·fbb·os·mc·sc·tf; bài 7 tf·os·fbb·mc·sc·tf. Không bài nào trùng dãy bài liền trước.
> `multi_choice`: bài 1 **hai** đáp án đúng, bài 2 **một**, bài 3 **ba**, bài 5 **hai**, bài 6 **ba**, bài 7 **một** (bài 4 không có). Cả chủ đề: hai câu một đáp án, hai câu hai đáp án, hai câu ba đáp án; không số nào quá một nửa (SK-047).

### 01-trai-dat-ra-doi
thinking_tool: sequence
play: arrange_board/row
q5: single_choice
q6: true_false
tier: 1
> Bậc 1 (người A soạn 05/12): Chơi `row` năm ô "Trái Đất ra đời" (đám khí bụi làm ô mốc → đá kết khối → quả cầu nóng chảy → núi lửa bốc hơi → mưa tạo đại dương), bé đặt bốn thẻ, không nhãn mũi tên. Trái Đất hình thành từ khí bụi quanh Mặt Trời non, lúc đầu nóng chảy, sắt chìm vào lõi; nguội đi, có biển; chưa có sự sống. Khởi động w1 ôn Scientist *Các vì sao và vũ trụ* (sao sinh ra và chết đi), w2 ôn *Trái Đất chuyển động* bài 1 (các lớp của Trái Đất). Từ core billion, clump, impact, iron. Misconception `earth_born_ready`; `multi_choice` hai đáp án đúng. Không thí nghiệm. Thẻ thưởng `zircon` (common). Khớp bài thật.

### 02-su-song-dau-tien
thinking_tool: timeline
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 1
> Bậc 1 (người A soạn 05/12): Chơi `axis` năm ô "xa xưa → gần đây" (biển trống làm ô mốc → sinh vật đơn bào → gò đá nhiều lớp → bọt biển → con vật có vỏ), bé đặt bốn thẻ, hai nhãn đầu trục, không số đo. Sự sống đầu tiên đơn bào trong biển; đá xtrô-ma-tô-lít; tế bào làm ra ô-xi; rất lâu sau mới có sinh vật nhiều tế bào. Khởi động w1 ôn bài 1, w2 ôn *Đa dạng sự sống* bài 5 (vi sinh vật). Từ core single-celled, stromatolite, many-celled (SK-151: bỏ ancient; K14). Misconception `first_life_animals`; `multi_choice` một đáp án đúng. Không thí nghiệm. Thẻ thưởng `living_stromatolites` (`rare`). Khớp bài thật.

### 03-doc-lich-su-trong-lop-da
thinking_tool: layer
play: arrange_board/stack
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người A soạn 05/12): Chơi `stack` bốn tầng **không ô mốc**, có hình nền vách đá, bé đặt bốn hoá thạch vào lớp (trên xuống: xương thú → xương khủng long → bọ ba thuỳ → gò đá nhiều lớp). Lớp dưới cổ hơn; hoá thạch xếp theo thời gian; hồ sơ hoá thạch có chỗ trống. Khởi động w1 ôn Discoverer *Khủng long* bài 3, w2 ôn *Trái Đất chuyển động* bài 7 (chu trình đá). Từ core bury, trilobite, fossil record (SK-151: bỏ ammonite; K14). Misconception `all_fossils_same_age`; `multi_choice` ba đáp án đúng. **Thí nghiệm** "Layers in a jar". Thẻ thưởng `hallucigenia` (common). Khớp bài thật.

### 04-nhung-lan-tuyet-chung-lon
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người A soạn 05/12): Chơi `cycle` năm ô "sự sống trở lại" (rất nhiều loài làm ô mốc → thảm hoạ → phần lớn biến mất → loài sống sót lan rộng → loài mới → về ô đầu), bé đặt bốn thẻ, có hình nền, không nhãn mũi tên. Năm lần tuyệt chủng lớn, nguyên nhân khác nhau (núi lửa, băng giá, đá vũ trụ); dấu vết trong lớp đá; loài sống sót lan rộng. Câu q3 `order_sequence` xếp chuỗi núi lửa tuôn khí → nóng lên → mất ô-xi → sinh vật biển biến mất (khác vòng Chơi). Khởi động w1 ôn Discoverer *Khủng long* bài 5, w2 ôn bài 3. Từ core mass extinction, eruption, survivor, spread. Misconception `extinction_only_once`; không `multi_choice`. Không thí nghiệm. Thẻ thưởng `nautilus` (common). Khớp bài thật.

### 05-thoi-ky-bang-ha
thinking_tool: causal_chain
play: arrange_board/row
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người B soạn 05/12): Chơi `row` sáu ô **không ô mốc**, bé đặt cả sáu thẻ (Trái Đất lạnh đi → tuyết đóng băng → băng phủ lan rộng → nước biển hạ → lộ cầu đất → con vật đi sang). Băng phủ, mực nước biển, cầu đất, voi ma mút hợp giá lạnh, băng hà đến rồi đi. Từ core ice age, sea level, land bridge (SK-151: bỏ ice sheet, tusk; K14). Misconception `ice_age_whole_earth_frozen`; `multi_choice` hai đáp án đúng. **Thí nghiệm** "Melting land ice". Thẻ thưởng `glyptodon` (common). Khớp bài thật.

### 06-con-nguoi-xuat-hien
thinking_tool: layer
play: arrange_board/stack
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người B soạn 05/12): Chơi `stack` năm tầng hố đào **không ô mốc**, không nhãn tầng (trên xuống: nồi đất nung → kim xương → mũi nhọn đá → rìu tay → hòn cuội ghè), có hình nền. Đổi so với khung SK-100 (`timeline`/`axis`) để không trùng `axis` của bài 7; vẫn không kề `stack` bài 3. Viết theo bằng chứng, giọng trung tính, `sensitive: false`. Từ core early human, skull, stone tool (SK-151: bỏ braincase, brow ridge, hand axe; K14). Misconception `only_one_kind_of_human`; `multi_choice` ba đáp án đúng. Không thí nghiệm. Thẻ thưởng `laetoli_footprints` (common). Khớp bài thật.

### 07-sinh-vat-thay-doi-qua-thoi-gian
thinking_tool: timeline
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 4
capstone: true
> Bậc 4, capstone (người B soạn 05/12): ráp hình lớn `axis` sáu ô **không ô mốc**, mỗi mốc lấy từ một bài (sự sống đầu tiên → động vật biển cổ → khủng long → ngựa tí hon cổ → công cụ đá cổ → băng hà gần nhất). Nối hai mạch: Trái Đất (bài 1, 3, 5) và sự sống (bài 2, 4, 6, 7). Cầu sang *Di truyền và thích nghi* (con non hơi khác bố mẹ); không dạy chọn lọc tự nhiên, ADN. Từ core ancestor, generation, evolve (SK-151: bỏ descendant, hoof; K14). Misconception `species_never_change`; `multi_choice` một đáp án đúng. Không thí nghiệm. Câu hỏi mở trả lời lại Câu hỏi lớn. Thẻ thưởng `ambulocetus` (`rare`, thẻ rare thứ hai). Khớp bài thật.

## Ghi chú

> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-100 (khung danh mục, 01/12/2026); SK-108 (soạn bài, 05/12/2026): người A soạn `_topic.md` và bài 1–4, người B bài 5–7.

### Danh sách bài (7)

| # | File | EN | VI | Nguồn | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| 1 | `01-trai-dat-ra-doi` | How Earth began | Trái Đất ra đời | Mới | Tuổi Trái Đất [CẦN KIỂM]. Người A soạn 05/12 |
| 2 | `02-su-song-dau-tien` | The first life in the sea | Sự sống đầu tiên trong biển | Mới | Người A soạn 05/12 |
| 3 | `03-doc-lich-su-trong-lop-da` | Reading the past in rock layers | Đọc lịch sử trong các lớp đá | Oak `where-fossils-are-found-non-statutory`, `what-fossils-can-tell-us-about-the-past` | Đổi tên từ SK-100 (tránh trùng Discoverer *Khủng long* bài 3, G4). Thí nghiệm lọ nhiều lớp. Người A soạn 05/12 |
| 4 | `04-nhung-lan-tuyet-chung-lon` | The great extinctions | Những lần tuyệt chủng lớn | Mới | Discoverer đã dạy một lần (khủng long); bài này so năm lần, nguyên nhân khác nhau. Người A soạn 05/12 |
| 5 | `05-thoi-ky-bang-ha` | Ice ages and woolly mammoths | Thời kỳ băng hà và voi ma mút | Mới | Thí nghiệm băng trên đất tan. Người B soạn 05/12 |
| 6 | `06-con-nguoi-xuat-hien` | When humans appeared | Con người xuất hiện | Oak `human-skulls-using-evidence-from-the-past-non-statutory` | pm chốt 02/12 (SK-100): theo bằng chứng, giọng trung tính, **không gắn cờ** nhạy cảm. Người B soạn 05/12 |
| 7 | `07-sinh-vat-thay-doi-qua-thoi-gian` | Living things change over time | Sinh vật thay đổi qua thời gian | Oak `how-living-things-have-changed-over-time` | Capstone, cầu sang *Di truyền và thích nghi* (thứ tự 8). Người B soạn 05/12 |

> Tên EN/VI bảy bài khớp từng chữ `syllabus.json` (đã kiểm 05/12). Người A giữ nguyên danh mục, thứ tự, tên; không có đề xuất đổi.

### Ranh giới (G4: mỗi ý dạy một lần)

- **Discoverer *Khủng long*:** "Trái Đất rất lâu về trước", con người đến sau khủng long (bài 1), `mammoth` (bài 2), `fossil` (bài 3), `extinct`, `asteroid`, `dust` (bài 5) là từ core. Chủ đề này dùng không in đậm; đào sâu: thang hàng tỉ năm, nhiều lần tuyệt chủng, bằng chứng về người cổ.
- **Discoverer *Đá và đất* bài 7:** hoá thạch hình thành thế nào (có hoạt động in dấu). Bài 3 không dạy lại cách hoá thạch thành, không làm dấu in đất nặn; góc mới là **thứ tự** trong lớp đá.
- **Discoverer *Bảo vệ thiên nhiên*:** `species` (bài 3), lưới thức ăn (bài 1). **Discoverer *Nước đổi dạng* bài 7:** `glacier`. Dùng không in đậm.
- **Scientist *Trái Đất chuyển động*:** `core`, `mantle`, `crust` (bài 1), lắng đọng, đá trầm tích (bài 7). **Scientist *Khí hậu trên Trái Đất* bài 1:** `climate`. **Scientist *Các vì sao và vũ trụ*:** `nebula`, `gravity`. **Scientist *Đa dạng sự sống*:** `microorganism`, `bacteria`, `cell` (bài 5), `vertebrate`, `invertebrate`, `mollusc`. Dùng không in đậm.
- **Scientist *Di truyền và thích nghi* (học sau):** chủ đề này **không** dạy chọn lọc tự nhiên, di truyền, ADN; bài 4 chỉ nói "loài sống sót lan rộng, loài mới dần xuất hiện"; bài 7 chỉ nói sinh vật thay đổi qua một thời gian rất dài (SK-151).
- **Trong chủ đề:** `billion`, `clump`, `impact`, `iron` bài 1; `single-celled`, `stromatolite`, `many-celled` bài 2; `bury`, `trilobite`, `fossil record` bài 3; `mass extinction`, `eruption`, `survivor`, `spread` bài 4; `ice age`, `sea level`, `land bridge` bài 5; `early human`, `skull`, `stone tool` bài 6; `ancestor`, `generation`, `evolve` bài 7 (SK-151: theo bảng từ của F ở Thảo luận; bỏ `ice sheet`, `tusk`, `braincase`, `brow ridge`, `hand axe`, `descendant`, `hoof`). Bài sau dùng không in đậm.

### An toàn

- **Không cảnh chết chóc (ticket SK-108 Luật riêng):** tuyệt chủng nói ở mức loài ("chết hết", "biến mất"); hình là đáy biển **vắng**, không xác, không con vật nằm, không cảnh săn, cắn, đánh nhau. Xương chỉ là hoá thạch trong đá hay trong bảo tàng.
- **Bài 6:** theo bằng chứng (hộp sọ, răng, dấu chân, công cụ đá), giọng trung tính, `sensitive: false`; không đụng niềm tin tôn giáo, không so "ai giỏi hơn"; không ảnh hay hình người phục dựng có mặt.
- **Không nói tuyệt chủng ngày nay, biến đổi khí hậu ngày nay** (thuộc chủ đề *Trái Đất đang nóng lên*); bài 4, 5 chỉ kể quá khứ.
- **Dòng thời gian:** chỉ dùng mốc lớn, mọi số năm ghi [CẦN KIỂM] ở bài; VI viết số bằng chữ.
- **Thí nghiệm:** lọ nhựa trong (không thuỷ tinh); không lửa, dao, điện, nước nóng, hoá chất; không ăn, nếm gạo, đậu, đất; rửa tay sau khi chạm đất; lau ngay nước đổ (bài 5). Người lớn làm bước đổ lớp ở bài 3.

### Quy ước hình

- **Giấy cắt style E (SK-108)** cho mọi cảnh xưa không chụp được (Trái Đất non, biển cổ, tuyệt chủng, băng hà phủ lục địa, mặt cắt lớp đá). Không mũi tên, không chữ, không số, không vạch đo; dòng thời gian thể hiện bằng vị trí, không vẽ trục có số.
- **Mẫu dùng chung** (designer dựng một lần): `spaceBg` (nền vũ trụ bài 1, 4), `youngEarth` (quả cầu đỏ cam nóng chảy bài 1, 2), `cliffHighlight` (vách đá bốn lớp sáng một lớp, bài 3, 4), `layerJar` (lọ nhựa nhiều lớp, thí nghiệm bài 3), `shoreScene` (bờ biển nông qua các chặng, Chơi bài 4), `permianShore` (câu q3 bài 4), `coastLevel` (bài 5).
- **Dáng thống nhất:** bọ ba thuỳ, gò đá xtrô-ma-tô-lít vẽ cùng một dáng ở bài 2, 3, 4, 7 (SK-151 vòng 2: bỏ cúc đá, bài 3 không còn dạy `ammonite`).
- **Ảnh thật:** Commons CC0, CC BY (không CC BY-SA), NASA, NOAA, USGS, NPS, Smithsonian Open Access CC0. Không ảnh AI, không rawpixel. Hoá thạch thật, tinh thể zircon, đá xtrô-ma-tô-lít sống, bảo tàng: không biển tên, không người, không chữ trên ảnh.
- **Không bản đồ:** không bản đồ ở cả bảy bài; không vẽ châu lục thật trên quả cầu (Trái Đất cổ vẽ mảng đất tự do); cầu đất bài 5 vẽ hai mỏm đất chung chung.
- **Không sơ đồ tiến hoá, không "thang" từ cá lên người.** Bài 7 xếp mốc trên trục thời gian, không vẽ cành nối các loài.
- Một kệ Chơi, một câu quiz: một kiểu hình (cùng ảnh chụp hay cùng giấy cắt), kể cả hình câu hỏi bị ẩn. Mỗi ảnh tối đa ba chỗ trong bài; trong một lượt mỗi ảnh hiện một lần.

### Thẻ thưởng

- Bộ thẻ mới `earth_history`, tên bộ "Earth history cards" · "Thẻ lịch sử Trái Đất"; ios-dev thêm khoá `collectible.set.earth_history`. Bảy thẻ, mỗi bài một thẻ; `rare` tối đa hai cho cả chủ đề.
- Bài 1 `zircon` (common, tinh thể cổ nhất), bài 2 `living_stromatolites` (`rare`, gò đá xtrô-ma-tô-lít còn sống), bài 3 `hallucigenia` (common, con vật cổ kỳ lạ), bài 4 `nautilus` (common, con vật biển có vỏ sống sót; SK-151: bỏ ý họ hàng cúc đá), bài 5 `glyptodon` (common), bài 6 `laetoli_footprints` (common), bài 7 `ambulocetus` (`rare`). Hai thẻ `rare`: `living_stromatolites`, `ambulocetus`. `fact` thẻ không trùng câu đoạn đọc.

### Lệch Oak

- Unit Oak *Evolution and inheritance* (Y6, mười ba lesson) chia hai chủ đề: lesson 1 tới 4 ở đây, lesson 5 tới 13 ở *Di truyền và thích nghi*.
- Thứ tự: Oak dạy lesson 3 (sinh vật thay đổi) trước lesson 4 (hộp sọ người). Ở đây lesson 4 là bài 6, lesson 3 là bài 7: theo dòng thời gian, và để bài 7 làm cầu sang chủ đề sau (bản rà 18/11 mục 4.3).
- Bài 1, 2, 4, 5 là bài mới, không có lesson Oak. Bài 3 thêm thí nghiệm lọ nhiều lớp (không có trong lesson Oak).

### Prerequisites (đổi 02/12, theo thứ tự học mới)

- Thêm `da-dang-su-song` (mã #8, thứ tự 6): bài 2, 4, 7 kể sinh vật xuất hiện và biến mất theo nhóm (đơn bào, bọt biển, cá, bò sát, thú; có và không xương sống); bé cần gọi tên được các nhóm ấy trước. Giữ `trai-dat-chuyen-dong` (lớp Trái Đất, đá trầm tích).

### Chấm Mức (tạm)

A3 · B3 · C2 · D3 · E3 = mười bốn điểm, Mức 5. A3: thang hàng tỉ năm. B3: cần *Khủng long*, *Đá và đất*, *Trái Đất chuyển động*, *Đa dạng sự sống*. C2: bảy ý sai, đều bác được bằng bằng chứng lớp đá, hoá thạch. D3: billion, stromatolite, trilobite, fossil record, mass extinction, ice age, ancestor (SK-151: ice sheet đã bỏ). E3: lập luận bằng bằng chứng, đọc dòng thời gian.
