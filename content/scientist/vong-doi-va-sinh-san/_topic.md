---
id: fb3d01bd-2bb7-4da9-92ca-f12e83885bf7
slug: vong-doi-va-sinh-san
age_group: scientist
order: 5
strand: plants_animals
level: 4
difficulty:
  abstraction: 2
  prior_knowledge: 2
  misconception: 2
  vocabulary: 3
  science_skill: 3
prerequisites: []
is_free: false
oak_unit_ref: reproduction-and-life-cycles-animals
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Life cycles and reproduction
vi: Vòng đời và sinh sản
> Tên theo `syllabus.md` mục 5, Scientist #7 (#7 là mã chủ đề; thứ tự học là 5, pm chốt 02/12 ở SK-100); khớp `syllabus.json` khoá `reproduction-and-life-cycles-animals`. Ghép hai unit Oak; `oak_unit_ref` ghi unit động vật (câu hỏi cho dev ở SK-100).

## Câu hỏi lớn
en: How do animals and plants make new living things?
vi: Con vật và cây sinh ra thế hệ mới thế nào?
> Giữ nguyên câu của SK-100. Bài 1 trả lời cho thú (con non lớn trong bụng mẹ, bú sữa; vài loài đẻ trứng); bài 2 cho chim (trứng được thụ tinh, được ấp); bài 3 cho ếch và côn trùng (con non đổi hình qua biến thái); bài 4 đọc số liệu thời gian mang thai; bài 5, 6 cho cây (hoa, hạt, cành; hạt ngủ chờ); bài 7 vì sao có loài đi rất xa để sinh sản; bài 8 (capstone) nối tốc độ vòng đời với chuyện một loài hồi lại nhanh hay chậm. Câu hỏi mở bài 8 nên trả lời lại câu này.

## Misconceptions

> Bốn key đầu thêm 04/12 khi soạn bài 1–4 (SK-106, người A, nháp AI, `id` trống cho dev chạy `ids`). Người soạn bài 5–8 (người B) thêm key của bài mình **sau** key `every_newborn_helpless`. Ứng viên còn lại cho người B (nháp): "cây chỉ sinh sản bằng hạt" (bài 5); "hạt khô là hạt đã chết" (bài 6); "con vật đi xa chỉ để tìm thức ăn" (bài 7); "loài nào đẻ ít cũng sắp tuyệt chủng" hay "chỉ cần bảo vệ một năm là loài hồi lại" (bài 8).
> Không có nội dung dậy thì hay giải phẫu sinh sản ở người; không cần cờ "nội dung nhạy cảm" (`sensitive: false`). Luật phù hợp tuổi ở mục Ghi chú › An toàn.

### all_mammals_give_birth
id: 12652805-9724-4184-ac63-7749bbac21ae
statement.en: Every mammal gives birth to live babies. No mammal lays eggs.
statement.vi: Con vật có vú nào cũng đẻ con. Không có con vật có vú nào đẻ trứng.
correction.en: Most mammals give birth, but platypuses and echidnas lay eggs. Their babies still drink milk.
correction.vi: Phần lớn con vật có vú đẻ con, nhưng thú mỏ vịt và thú lông nhím đẻ trứng. Con non của chúng vẫn bú sữa.
> [CẦN KIỂM] Thú đơn huyệt (monotreme) gồm thú mỏ vịt và bốn loài thú lông nhím (echidna), chỉ sống ở Úc và New Guinea; con cái đẻ trứng vỏ mềm, con non nở ra bú sữa tiết qua da (không có núm vú). Nguồn (chưa mở): Australian Museum, "Monotremes"; Animal Diversity Web, "Ornithorhynchus anatinus". Ý sai sinh ra vì bé học "thú đẻ con, bú sữa" như một luật không ngoại lệ (Explorer *Gọi tên và nhóm động vật* bài 2).
note: Bài 1 (đoạn bốn bác; câu q6 lời Na). Thêm 04/12 cho SK-106, nháp AI. SK-143 (08/12): viết lại chữ bài 1; `correction` giữ nguyên, đoạn bốn và câu q6 vẫn bắt ý này.

### every_egg_hatches
id: 96e25d4d-3ca8-41b2-8aa5-a2ff31c2e2d1
statement.en: Any bird egg will hatch into a chick if you wait long enough.
statement.vi: Quả trứng chim nào cũng nở thành chim non, chỉ cần chờ đủ lâu.
correction.en: Only a fertilised egg that is kept warm can grow into a chick.
correction.vi: Chỉ quả trứng đã được thụ tinh và được giữ ấm mới lớn thành chim non.
> [CẦN KIỂM] Gà mái đẻ trứng cả khi không có gà trống; trứng không được thụ tinh không bao giờ nở. Trứng đã thụ tinh cần được ấp ấm (gà khoảng ba mươi bảy độ rưỡi) khoảng hai mươi mốt ngày. Trứng gà bán ở chợ phần lớn không được thụ tinh. Nguồn (chưa mở): University of Illinois Extension, "Incubation and embryology"; Penn State Extension, "Incubating eggs". Ý sai sinh ra vì bé thấy "gà con nở từ trứng" (Explorer *Lớn lên* bài 3) và nghĩ trứng nào cũng vậy.
note: Bài 2 (đoạn hai, ba bác; câu q6 lời Na). Chữ cho trẻ chỉ nói "trứng được thụ tinh", không tả cách thụ tinh (ticket SK-106). Thêm 04/12 cho SK-106, nháp AI. SK-143 (08/12): viết lại chữ bài 2; `correction` giữ nguyên.

### every_insect_has_pupa
id: 7f3ff929-b5ce-423a-9433-44e271834229
statement.en: Every insect changes inside a pupa, just like a butterfly.
statement.vi: Côn trùng nào cũng đổi hình bên trong một cái nhộng, giống con bướm.
correction.en: Some insects, like dragonflies and grasshoppers, have no pupa. Their young are called nymphs.
correction.vi: Có côn trùng không có giai đoạn nhộng, như chuồn chuồn và châu chấu. Con non của chúng gọi là thiếu trùng.
> [CẦN KIỂM] Biến thái hoàn toàn (trứng, ấu trùng, nhộng, trưởng thành): bướm, bọ cánh cứng (bọ rùa), ruồi, ong, kiến. Biến thái không hoàn toàn (trứng, thiếu trùng, trưởng thành): chuồn chuồn, châu chấu, gián, bọ xít. Tên VI của "nymph" là "thiếu trùng" (côn trùng học Việt Nam); sách phổ thông có nơi gọi chung là "ấu trùng". PM chốt thuật ngữ; nghe thử TTS. Nguồn (chưa mở): Natural History Museum (London), "What is metamorphosis?"; Amateur Entomologists' Society, "Insect life cycles". Ý sai sinh ra vì vòng đời bướm là ví dụ bé gặp nhiều nhất (Explorer *Lớn lên* bài 4).
note: Bài 3 (đoạn bốn, năm bác; câu q4, câu q6 lời Na). Thêm 04/12 cho SK-106, nháp AI. SK-143 (08/12): viết lại chữ bài 3; `correction` giữ nguyên; đoạn năm thêm bọ xít để câu q4 nằm trong chữ đã đọc.

### every_newborn_helpless
id: fdce5ecd-912a-4382-a967-2f0499d3ff07
statement.en: Every newborn mammal is helpless and cannot walk for a long time.
statement.vi: Con vật có vú nào mới sinh cũng yếu ớt và rất lâu sau mới đi được.
correction.en: Some newborn mammals stand within an hour, like giraffe and wildebeest calves.
correction.vi: Có con vật có vú mới sinh đã đứng được trong vòng một giờ, như hươu cao cổ con và linh dương đầu bò con.
> [CẦN KIỂM] Hươu cao cổ con đứng được trong khoảng một giờ sau khi sinh; linh dương đầu bò con đứng trong vài phút và chạy theo đàn trong khoảng một ngày; ngựa con đứng trong khoảng một tới hai giờ. Nguồn (chưa mở): Smithsonian's National Zoo, "Giraffe"; National Geographic, "Wildebeest"; San Diego Zoo Wildlife Alliance, "Giraffe". Ý sai sinh ra vì bé quen mèo con, chó con mới sinh nhắm mắt, nằm một chỗ (Explorer *Lớn lên* bài 1, 2).
note: Bài 4 (đoạn bốn bác; câu q6 lời Na). Nối với bài 2 (chim non cũng có loài yếu ớt, có loài tự đi ngay). Thêm 04/12 cho SK-106, nháp AI. SK-143 (08/12): viết lại chữ bài 4; `correction` giữ nguyên.

### plants_only_from_seeds
id: 7d222f52-9736-4bd0-93fd-fdec32c5205b
statement.en: Every new plant has to grow from a seed. There is no other way.
statement.vi: Cây mới nào cũng phải mọc từ hạt. Không có cách nào khác.
correction.en: Many plants also grow from a piece of themselves, like a strawberry stem or a potato. These young plants are exact copies of one parent.
correction.vi: Nhiều cây còn mọc từ một mẩu của chính nó, như thân dâu tây hay củ khoai tây. Những cây con này giống hệt một cây mẹ.
> [CẦN KIỂM] Sinh sản sinh dưỡng: dâu tây (thân bò), tỏi, hành (củ, tép), khoai lang, khoai tây (củ), chuối (chồi gốc); cây con cùng bộ gen với cây mẹ. Pando (dương rung, Utah) là một quần thể nhân bản cùng bộ rễ. Nguồn (chưa mở): Royal Horticultural Society, "Propagation"; Encyclopaedia Britannica, "Vegetative reproduction". Ý sai sinh ra vì bé thấy "gieo hạt" là cách trồng cây quen nhất; Discoverer *Cây sống thế nào?* bài 8 đã cho thấy cành, củ ở mức biết.
note: Bài 5 (đoạn bốn bác; câu q3 tép tỏi, khoai lang; câu q6 lời Na). Thêm 04/12 cho SK-106 (người B), nháp AI. SK-143 (08/12, F): `correction` viết lại cho khớp đoạn bốn mới (không còn runner, bulb, tuber, cutting).

### dry_seeds_are_dead
id: 5ac05a36-992a-4423-ab60-f1b2eb5b55ca
statement.en: Dry seeds in a bag are dead. They are just hard little bits.
statement.vi: Hạt khô trong túi là hạt chết. Chúng chỉ là những mẩu nhỏ cứng.
correction.en: A dry seed is alive but dormant. It has a tiny embryo and food inside, and it waits for water and warmth.
correction.vi: Hạt khô vẫn sống, chỉ đang ngủ. Bên trong có một phôi nhỏ và thức ăn, hạt chờ có nước và hơi ấm.
> [CẦN KIỂM] Hạt khô ở trạng thái ngủ (dormancy), trao đổi chất rất chậm; gặp nước, nhiệt độ hợp thì nảy mầm. Hạt sen cổ khoảng một nghìn ba trăm năm tuổi ở Trung Quốc đã nảy mầm (đo tuổi bằng các-bon phóng xạ). Nguồn (chưa mở): Encyclopaedia Britannica, "Dormancy"; Shen-Miller và cộng sự, American Journal of Botany 2002, "Long-living lotus". Ý sai sinh ra vì hạt khô không cử động, không lớn, trông như sỏi nhỏ.
note: Bài 6 (đoạn hai bác; thí nghiệm "Wake up a bean" cho bé tự thấy; câu q6 lời Na). Thêm 04/12 cho SK-106 (người B), nháp AI.

### breeding_place_any
id: 1a88808b-a763-4bf2-a155-a32e7217d6bc
statement.en: Salmon could lay their eggs anywhere in the sea. The long swim home is pointless.
statement.vi: Cá hồi đẻ trứng ở đâu ngoài biển cũng được. Bơi về nhà xa xôi là vô ích.
correction.en: Salmon eggs need cool, clean stream water with gravel. The stream where they hatched has just that.
correction.vi: Trứng cá hồi cần nước ngọt mát, sạch, có sỏi. Con suối nơi cá nở ra có đúng những điều ấy.
> [CẦN KIỂM] Cá hồi Thái Bình Dương, Đại Tây Dương đẻ trứng trong tổ sỏi ở suối nước ngọt lạnh, giàu ô-xy; trứng không sống được trong nước biển; cá trưởng thành tìm về suối nơi sinh, phần lớn nhờ khứu giác. Nguồn (chưa mở): NOAA Fisheries, "Pacific salmon life cycle"; U.S. Fish and Wildlife Service, "Salmon life cycle". Ý sai sinh ra vì chuyến đi trông vất vả, bé nghĩ nơi đẻ nào cũng như nhau. Bài không nhắc chuyện cá hồi chết sau khi đẻ trứng (người B chọn bỏ hẳn, nhẹ hơn mục An toàn cho phép).
note: Bài 7 (đoạn bốn bác; câu q6 lời Na). Thêm 04/12 cho SK-106 (người B), nháp AI. SK-143 (08/12, F): "freshwater" thành "stream water" (không còn từ ngoài nhóm tuổi).

### quick_bounce_back
id: 660dba13-758d-4bff-a7f1-ec9b3565aada
statement.en: If elephants are left in peace, their numbers will be back in a year.
statement.vi: Nếu voi được yên ổn, chỉ một năm là số voi sẽ đông lại như cũ.
correction.en: Animals with slow life cycles recover slowly. An elephant has one calf about every four years, so a herd needs many years to grow back.
correction.vi: Loài có vòng đời chậm thì hồi lại chậm. Voi khoảng bốn năm mới có một con, nên đàn voi cần rất nhiều năm mới đông lại.
> [CẦN KIỂM] Voi châu Phi: mang thai khoảng hai mươi hai tháng, mỗi lứa thường một con, khoảng bốn tới năm năm một lứa, voi cái sinh lứa đầu khoảng mười tới mười hai tuổi; quần thể tăng tối đa khoảng năm phần trăm mỗi năm. Nguồn (chưa mở): IUCN Red List, "Loxodonta africana"; San Diego Zoo Wildlife Alliance, "African elephant". Ý sai sinh ra vì bé nghĩ chỉ cần thôi gây hại là loài hồi lại ngay (nối Discoverer *Bảo vệ thiên nhiên* bài 5, giữ góc sinh học, G3).
note: Bài 8 (đoạn ba, bốn bác; câu q3 xếp năm chặng voi hồi lại; câu q6 lời Na). Thêm 04/12 cho SK-106 (người B), nháp AI. SK-143 (08/12, F): `correction` giữ nguyên.

## Lộ trình

> Nháp content-editor 04/12 (SK-106, người A bài 1–4, người B bài 5–8). Cả tám khối khớp bài thật (`thinking_tool`, `play`, `tier`, dãy format, thí nghiệm, thẻ thưởng), giữ luật kề nhau: hai bài liền nhau không cùng dạng Chơi, dãy format sáu câu không lặp y hệt bài liền trước, bậc không giảm, bài 8 bậc 4 `capstone: true`.
> Mạch ý: thú: con non lớn trong bụng mẹ, ra đời, bú sữa, lớn lên, sinh sản; thú có túi, thú đẻ trứng (bài 1) → chim: trứng được thụ tinh, được ấp, nở; chim non yếu ớt hay tự đi ngay; so với thú (bài 2) → biến thái: ếch, côn trùng có nhộng và không có nhộng (bài 3) → đọc số liệu thời gian mang thai; con to mang thai lâu, con non ra đời "sẵn sàng" hơn (bài 4) → cây sinh sản bằng hoa và hạt, hay bằng một phần của cây (bài 5) → hạt ngủ chờ ngày nảy mầm (bài 6) → đi thật xa để sinh sản (bài 7) → vòng đời chậm khiến loài hồi lại chậm (bài 8, capstone, nối bài 1, 2, 4 với bài 7).
> Stage: bài 1 opener; bài 2 tới 6 core; bài 7 apply; bài 8 review, capstone.
> **Kỹ năng Scientist:** so sánh vòng đời (bài 2 so thú với chim; bài 3 so hai kiểu biến thái; bài 5 so hai cách cây sinh sản); đọc biểu đồ cột (bài 4 câu q4 `picture_bar_chart`, số tháng mang thai; Chơi bài 4 xếp trục ngắn → dài). Biểu đồ cột là của app (cột có tên dưới), không vẽ.
> **Dạng Chơi** (hai bài liền nhau không trùng; cả chủ đề ít nhất ba dạng): row · axis · cycle · axis · cycle · row · cycle · axis. Ba dạng.
> **Bậc** (cột Scientist bảng bậc SK-081): bài 1, 2 bậc 1 (`row`/`axis` có ô mốc, không nhãn mũi tên, không số đo); bài 3 tới 7 bậc 2 (bài 3 `cycle` có mốc; bài 4 `axis` **không** mốc); bài 8 bậc 4, `capstone: true`. Bậc không giảm.
> **Thí nghiệm** (một tới ba bài, tối đa 3/8): bài 1–4 **không** thí nghiệm (luật chủ đề: không nuôi, không bắt động vật sống; trứng thật không có trong `material_ids`). Cả chủ đề **một** thí nghiệm, ở bài 6 "Wake up a bean" · "Đánh thức hạt đậu" (`seeds`, `paper_towel`, `plate`, `water`: hạt đậu xanh trên giấy ẩm và giấy khô, quan sát vài ngày); bài 5 bỏ "Cành ra rễ" vì cần cắt cành. Không lửa, dao, nước nóng, hoá chất; không nếm, ngửi, ăn hạt hay cây.
> **Format bắt buộc của chủ đề** (`single_choice`, `true_false`, `fill_blank_bank`, `order_sequence`): đã đủ ở bài 1–4 (bài 1 câu q3, bài 3 câu q3 `order_sequence`; câu Từ mới `fill_blank_bank` ở mọi bài 1–4). Bài 5–8 không bắt buộc thêm.
> Câu q5 `single_choice` DOK 3, câu q6 `true_false` lời Na (bắt ý sai) ở mọi bài 1–4. Dãy format sáu câu: bài 1 tf·sc·os·fbb·sc·tf; bài 2 sc·mc·tf·fbb·sc·tf; bài 3 tf·fbb·os·mc·sc·tf; bài 4 sc·tf·fbb·bc·sc·tf (bc = `picture_bar_chart`, ở câu q4 để không lệch `thinking_tool: spectrum` của câu q5). Bài 5 không được trùng dãy bài 4.
> `multi_choice`: bài 2 hai đáp án đúng, bài 3 ba, bài 5 hai, bài 6 ba, bài 7 **một** (bài 1, 4 không có); không số nào quá một nửa số câu `multi_choice` của chủ đề (SK-047).

### 01-vong-doi-dong-vat-co-vu
thinking_tool: sequence
play: arrange_board/row
q5: single_choice
q6: true_false
tier: 1
> Bậc 1 (soạn 04/12): Chơi `row` năm ô "cuộc đời một con voi" (con non lớn trong bụng mẹ làm ô mốc → ra đời và bú sữa → học theo đàn → lớn thành voi trưởng thành → có con của mình), không nhãn mũi tên, không số đo; bé đặt bốn thẻ. Câu q3 `order_sequence` xếp năm chặng đời người (em bé → trẻ em → thiếu niên → người lớn → người già; hình người giấy cắt mặc quần áo, không nét mặt), khác chuỗi Chơi. Ví dụ thú có túi (chuột túi), thú đẻ trứng (thú mỏ vịt). Misconception `all_mammals_give_birth`. Không thí nghiệm. Thẻ thưởng `platypus` (`rare`). Khớp bài thật.
> SK-143 (08/12, content-editor E, nháp AI): viết lại chữ cả bài, giữ Chơi `row` voi và hình. Câu hỏi trục "Vòng đời của một con vật có vú cứ quay vòng như thế nào?". Từ core còn bốn: mammal, life cycle, offspring, marsupial; bỏ reproduce, pouch, teenager khỏi từ vựng. Đoạn bốn thêm koala; câu hỏi mở so chuột túi với voi bằng câu có trong chữ.
### 02-vong-doi-cua-chim
thinking_tool: spectrum
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 1
> Bậc 1 (soạn 04/12): Chơi `axis` năm ô "chim non mới nở cần bố mẹ giúp nhiều → ít" (chim sẻ non trụi lông, nhắm mắt làm ô mốc → cú non lông tơ nằm trong tổ → chim cánh cụt non đi lại nhưng vẫn được mớm → gà con tự đi, tự mổ thức ăn → gà tây bụi Úc non bay được trong khoảng một ngày, không có bố mẹ), hai nhãn đầu trục, không số đo. Khởi động w1 ôn Explorer *Lớn lên* bài 3, w2 ôn bài 1. Misconception `every_egg_hatches`; `multi_choice` hai đáp án đúng. Không thí nghiệm. Thẻ thưởng `kiwi` (common). Khớp bài thật.
> SK-143 (08/12, content-editor E, nháp AI): viết lại chữ, giữ Chơi `axis`, hình và mọi `id`. Câu hỏi trục "Chim bắt đầu cuộc sống khác thú thế nào?". Từ core ba: fertilise, incubate, fledgling (`yolk` không tính vào K14). So sánh "ấp trứng như đắp chăn".

### 03-vong-doi-ech-va-con-trung
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (soạn 04/12): Chơi `cycle` năm ô "vòng đời chuồn chuồn" (trứng dưới nước làm ô mốc → thiếu trùng sống dưới nước → thiếu trùng lớn dần, lột xác nhiều lần → bò lên thân cây, chuồn chuồn trưởng thành chui ra → chuồn chuồn đẻ trứng xuống nước → về ô đầu), không nhãn mũi tên, có hình nền. G4: Explorer *Lớn lên* bài 4 đã có vòng ếch và vòng bướm; bài này nhắc hai vòng đó một đoạn, đào sâu **hai kiểu biến thái**. Câu q3 `order_sequence` vòng bọ rùa (biến thái hoàn toàn), khác chuỗi Chơi. Misconception `every_insect_has_pupa`; `multi_choice` ba đáp án đúng. Không thí nghiệm, không nuôi sâu, nòng nọc. Thẻ thưởng `mayfly` (common). Khớp bài thật.
> SK-143 (08/12, content-editor E, nháp AI): viết lại chữ, giữ Chơi `cycle`, hình và `id`. Câu hỏi trục "Côn trùng non đổi thân thế nào khi lớn?". Từ core bốn: metamorphosis, larva, pupa, nymph; bỏ `gills`, `lungs` khỏi từ mới. Câu q2 tăng `version` 1 → 2 (đổi câu hỏi và nhãn đáp án, giữ khoá).

### 04-con-vat-mang-thai-bao-lau
thinking_tool: spectrum
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (soạn 04/12): Chơi `axis` năm ô **không ô mốc** "mang thai ngắn hơn → dài hơn" (chuột nhắt → mèo → bò → hươu cao cổ → voi), hai nhãn đầu trục, không số đo (số ở chữ đoạn đọc). Câu q4 `picture_bar_chart` bốn cột số tháng (chó, cừu, ngựa, tê giác), khác bộ con của Chơi. Không có cột người, không nói mang thai ở người (luật phù hợp tuổi). Misconception `every_newborn_helpless` (nối bài 2). Không thí nghiệm. Thẻ thưởng `opossum` (common). Khớp bài thật.
> SK-143 (08/12, content-editor E, nháp AI): viết lại chữ, giữ Chơi `axis`, câu q4 `picture_bar_chart` và `id`. Câu hỏi trục "Vì sao thời gian con non lớn trong bụng mẹ lại quan trọng?". Từ core bốn: gestation, pregnant, newborn, herd. So sánh "xây nhà lâu thì nhà chắc". Câu hỏi mở dựa vào đoạn bốn.

### 05-hat-hay-canh
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người B soạn 04/12): Chơi `cycle` **sáu ô** vòng đời cây có hoa (hạt trong đất làm ô mốc → cây con → cây ra hoa → phấn rơi lên đầu nhuỵ → thụ tinh, quả lớn có hạt → quả chín, hạt phát tán → về ô đầu), một ô mốc, bé đặt năm thẻ, có hình nền, không nhãn mũi tên. Đào sâu Discoverer *Cây sống thế nào?* bài 5, bài 8: so hai cách, cây con từ hạt khác nhau, cây con từ cành, thân bò giống hệt cây mẹ. Từ core stamen, stigma, ovary, ovule (`fertilise` của bài 2 dùng lại không in đậm). Dãy format sc·fbb·mc·tf·sc·tf (khác bài 4); `multi_choice` hai đáp án đúng (tép tỏi, khoai lang). Misconception `plants_only_from_seeds`. Không thí nghiệm (thí nghiệm "Cành ra rễ" bỏ: cần cắt cành, bài 6 đã có thí nghiệm gieo hạt). Thẻ thưởng `pando` (common). Khớp bài thật.
> SK-143 (08/12, content-editor F, nháp AI): viết lại chữ, giữ Chơi, thứ tự, đáp án, `id`. Câu hỏi trục "Một cây làm ra cây mới bằng cách nào?". Đoạn đọc không còn pollination, runner, tuber, cutting; bốn từ core stamen, stigma, ovary, ovule nêu sau mô tả. So sánh: chó con cùng lứa, bản sao photocopy.

### 06-hat-ngu-cho-nay-mam
thinking_tool: causal_chain
play: arrange_board/row
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người B soạn 04/12): Chơi `row` năm ô **không ô mốc** "hạt đậu thức dậy" (hạt khô nằm ngủ trong đất → mưa thấm, hạt trương lên → vỏ hạt nứt → rễ mọc xuống → chồi mọc lên), bé đặt năm thẻ, không nhãn mũi tên. (SK-143, 08/12: ngân hàng hạt giống bỏ khỏi đoạn đọc; nay chỉ còn phòng khô lạnh.) Từ core embryo, seed coat, dormant, germinate. **Thí nghiệm duy nhất của chủ đề:** "Wake up a bean" · "Đánh thức hạt đậu" (`seeds`, `paper_towel`, `plate`, `water`: hạt đậu xanh trên giấy ẩm và giấy khô, quan sát vài ngày; không nếm, ăn hạt). Dãy format tf·fbb·sc·mc·sc·tf; `multi_choice` ba đáp án đúng. Misconception `dry_seeds_are_dead`. Thẻ thưởng `namaqualand_daisies` (common). Khớp bài thật.
> SK-143 (08/12, content-editor F, nháp AI): viết lại chữ, giữ Chơi, thí nghiệm, đáp án. Câu hỏi trục "Hạt khô làm sao chờ được nhiều năm rồi mới mọc?". Đổi: `w2` thành câu Sai về gió mang hạt (version 2); `q2` thay ba thẻ nhiễu (version 2, ba hình giấy cắt mới). So sánh: đứa trẻ ngủ say.

### 07-di-xa-de-sinh-san
thinking_tool: feedback_loop
play: arrange_board/cycle
q5: single_choice
q6: true_false
tier: 2
> Bậc 2 (người B soạn 04/12): Chơi `cycle` **sáu ô** vòng đời cá hồi (trứng nằm trong sỏi ở suối mát làm ô mốc → cá con nở, lớn trong suối → bơi xuôi ra biển → kiếm ăn, lớn lên ngoài biển nhiều năm → lần theo mùi về đúng con sông → bơi ngược dòng, đẻ trứng trong sỏi → về ô đầu), một ô mốc, bé đặt năm thẻ, có hình nền, không nhãn mũi tên. G4: không dạy lại cá voi, rùa biển (Discoverer *Đại dương* bài 6); bài này hỏi **vì sao quay về nơi sinh**; ví dụ cá hồi, lươn châu Âu (ngược chiều: lớn ở sông, đẻ ở biển), nhạn biển Bắc Cực. Từ core spawn, instinct, upstream, breeding ground (`freshwater` đã là core Discoverer, không in đậm). Dãy format fbb·mc·tf·sc·sc·tf; `multi_choice` **một** đáp án đúng. Misconception `breeding_place_any`. Không gấu, không cảnh bắt cá; **không nhắc** cá hồi chết sau khi đẻ trứng. Không thí nghiệm. Thẻ thưởng `red_crab` (common). Khớp bài thật.
> SK-143 (08/12, content-editor F, nháp AI): viết lại chữ, giữ Chơi, thứ tự, đáp án. Câu hỏi trục "Vì sao có con vật đi thật xa để sinh sản?". Đoạn đọc không còn migrate, journey, freshwater, oxygen. `q1` thay hai thẻ nhiễu (version 2, hai hình giấy cắt mới). So sánh: chuyến về nhà của một gia đình, mùi như nhà mình.

### 08-loai-de-it
thinking_tool: spectrum
play: arrange_board/axis
q5: single_choice
q6: true_false
tier: 4
capstone: true
> Bậc 4, capstone (người B soạn 04/12): ráp hình lớn `axis` năm ô **không ô mốc** "vòng đời nhanh → chậm" (chuột nhắt → chim sẻ → hươu đỏ → hải âu lớn → voi), bé đặt năm thẻ, hai nhãn đầu trục, không số đo; chuột nhắt nối bài 4, chim sẻ bài 2, voi bài 1. Hai mạch: vòng đời (bài 1–4) nối sang chuyện loài hồi lại nhanh hay chậm; cây cũng có thể chậm (đoạn năm nhắc cây sồi; bài 5, 6). (SK-143, 08/12: chuyến đi xa của cá hồi bỏ khỏi đoạn đọc, chỉ còn ở Khởi động w2.) G4: `endangered`, `rare` của Discoverer *Bảo vệ thiên nhiên* dùng không in đậm; giữ góc sinh học, không kể việc người làm (G3); nguyên nhân giả định trong bài là hạn hán. Từ core population, recover, generation, vulnerable. Dãy format tf·fbb·os·sc·sc·tf (câu q3 `order_sequence` năm chặng đàn voi hồi lại). Misconception `quick_bounce_back`. Câu hỏi mở trả lời lại Câu hỏi lớn. Không thí nghiệm. Thẻ thưởng `kakapo` (`rare`, thẻ hiếm thứ hai và cuối của chủ đề). Khớp bài thật.
> SK-143 (08/12, content-editor F, nháp AI): viết lại chữ, giữ Chơi, thứ tự, đáp án, `id`; không ảnh mới. Câu hỏi trục "Vì sao vòng đời chậm làm con vật dễ gặp nguy?". So sánh: hũ nước đổ bằng xô và bằng thìa.

## Ghi chú

> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-100 (khung danh mục, 01/12/2026); SK-106 (soạn bài, 04/12/2026): người A soạn `_topic.md` và bài 1–4, người B bài 5–8.

### Danh sách bài (8)

| # | File | EN | VI | Nguồn | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| 1 | `01-vong-doi-dong-vat-co-vu` | Mammal life cycles | Vòng đời động vật có vú | Oak `mammal-life-cycles` | Bốn chặng của thú; thú có túi, thú đẻ trứng; năm chặng đời người (chỉ ở mức vòng đời). Đã soạn 04/12 |
| 2 | `02-vong-doi-cua-chim` | Bird life cycles | Vòng đời của chim | Oak `bird-life-cycles`, `comparing-the-life-cycles-of-mammals-and-birds` | Trứng được thụ tinh, được ấp; noãn hoàng nuôi chim non; chim non yếu ớt hay tự đi ngay; so với thú. Đã soạn 04/12 |
| 3 | `03-vong-doi-ech-va-con-trung` | Frog and insect life cycles | Vòng đời ếch và côn trùng | Oak `amphibian-life-cycles`, `insect-life-cycles`, `comparing-the-life-cycles-of-amphibians-and-insects` | G4: Explorer *Lớn lên* bài 4 đã cho thấy ếch, bướm đổi hình. Góc Scientist: so hai kiểu biến thái (có và không có giai đoạn nhộng). Đã soạn 04/12 |
| 4 | `04-con-vat-mang-thai-bao-lau` | How long are animals pregnant? | Con vật mang thai bao lâu? | Oak `animal-gestation-periods` | Đọc biểu đồ cột; con to mang thai lâu hơn; con non ra đời đứng được ngay. Không ví dụ người. [CẦN KIỂM] số liệu. Đã soạn 04/12 |
| 5 | `05-hat-hay-canh` | Seeds or cuttings: two ways plants reproduce | Hạt hay cành: hai cách cây sinh sản | Oak `parts-of-a-flowering-plant-and-what-they-do`, `asexual-reproduction-in-plants`, `plant-life-cycles` | G4: Discoverer *Cây sống thế nào?* bài 5 (thụ phấn), bài 8 (cây mới từ cành, từ củ) đã dạy mức biết. Góc Scientist: so hai cách, vì sao cây dùng cả hai (cây con khác nhau hay giống hệt). Bản rà 20/11 mục 8.1 giao vòng đời cây cho Scientist #7: dạy ở bài này |
| 6 | `06-hat-ngu-cho-nay-mam` | Seeds that wait to grow | Hạt ngủ chờ ngày nảy mầm | Oak `conservation-of-plants-using-seed-banks-non-statutory` (một phần) | Thay "Ngân hàng hạt giống" (G2, G3). Giữ ý của lesson: hạt sống được rất lâu và vì sao; ngân hàng hạt là một ví dụ trong đoạn đọc |
| 7 | `07-di-xa-de-sinh-san` | Long journeys to breed | Đi thật xa để sinh sản | Mới | Tránh lặp Discoverer *Đại dương* bài 6 (cá voi, rùa) và *Sông, hồ* bài 4 (chim dừng ở vùng ngập nước). Góc Scientist: vì sao quay về nơi sinh; ví dụ cá hồi, lươn, chim |
| 8 | `08-loai-de-it` | Slow life cycles and endangered animals | Vì sao loài đẻ ít dễ bị đe doạ? | Oak `endangered-animals-and-life-cycles-non-statutory`, `more-about-endangered-animals-non-statutory` | Đổi tên từ "Cứu loài quý hiếm" (G3, G4: trùng Discoverer *Bảo vệ thiên nhiên* bài 5, 6). Giữ ý sinh học: đẻ ít, lớn chậm thì hồi lại chậm. Capstone |

> Tên EN/VI tám bài khớp từng chữ `syllabus.json` (đã có các lần đổi tên của SK-100). Đề xuất đổi tên bài 6, 7, 8 trong khung SK-100 **đã vào** `syllabus.json`, nên không còn đề xuất treo về danh mục. Một điều cho pm xem (ghi ở SK-106 Thảo luận): bài 5 tên EN "Seeds or cuttings…" và VI "…hoa, hạt và cành" không nói cùng một ý (VI có "hoa"); danh mục giữ nguyên tới khi pm chốt.

### Ranh giới (G4: mỗi ý dạy một lần)

- **Explorer *Lớn lên*:** `life_cycle`, `born` (bài 1), `baby`, `adult` (bài 2), `egg`, `hatch` (bài 3), `tadpole`, `caterpillar`, `butterfly` (bài 4), `seedling`, `pod` (bài 5) là từ core; vòng đời chó bốn chặng (sinh ra, lớn lên, có con, già đi); vòng ếch trứng → nòng nọc → ếch con → ếch; vòng bướm cải trắng sâu → nhộng → bướm; ba chặng người em bé → trẻ em → người lớn. Chủ đề này dùng các từ đó **không in đậm**; mỗi bài nhắc ngắn ở đoạn một ("Em đã biết…"), rồi đào sâu: ba cách thú ra đời (bài 1), trứng được thụ tinh và được ấp (bài 2), hai kiểu biến thái (bài 3), số liệu mang thai (bài 4), so hai cách cây sinh sản (bài 5).
- **Explorer *Gọi tên và nhóm động vật*:** `mammal`, `milk`, `fur` (bài 2), `bird`, `feathers` (bài 3), `amphibian` (bài 4), `insect` (bài 7) là từ core; không in đậm lại. Phân loại sinh vật để Scientist #8 (học ngay sau chủ đề này): bài 1–4 chỉ nói tên nhóm, không dạy cách phân nhóm.
- **Discoverer *Khủng long* bài 4:** `nest`, `hatch` đã là từ core; bài 2 dùng không in đậm. **Discoverer *Đại dương* bài 6:** `migrate`, `journey`, `nest`; bài 7 không dạy lại cá voi, rùa biển.
- **Discoverer *Cây sống thế nào?*:** `pollen`, `petal`, `pollination` (bài 5), `nectar`, `pollinator` (bài 6), `spread`, `hook`, `float` (bài 7, hạt phát tán), `cutting`, `tuber` (bài 8) là từ core. Bài 5 ở đây dùng các từ đó không in đậm; từ mới nghiêng về thụ tinh ở hoa, sinh sản có hoa và không có hoa. Bài 6 không dạy lại hạt phát tán.
- **Discoverer *Bảo vệ thiên nhiên* bài 5:** `endangered`, `rare`, `wild` đã là từ core; bài 8 dùng không in đậm và không kể việc người làm để cứu loài (G3).
- **Scientist #6 *Di truyền và thích nghi* (thứ tự học 8):** con giống bố mẹ ở điểm nào, biến dị, chọn lọc. Chủ đề này **không** dạy di truyền; bài 5 chỉ nói "cây con từ hạt khác nhau, cây con từ cành giống hệt cây mẹ" như một quan sát.
- **Trong chủ đề:** (SK-143, 08/12) bài 1 dạy `mammal`, `life cycle`, `offspring`, `marsupial`; `reproduce`, `pouch` không còn là từ core bài 1. `offspring` là từ core bài 1; bài sau dùng không in đậm. `fertilise` của bài 2 (bài 5 dùng lại cho hoa, không in đậm). `metamorphosis` của bài 3. `gestation`, `pregnant`, `newborn`, `herd` của bài 4. Bài 2 chỉ nói chim non "cần giúp nhiều hay ít"; chuyện con non của thú ra đời đã đứng được và vì sao thì để bài 4.

### An toàn

- **Phù hợp tuổi (luật cứng ticket SK-106):**
  - Người: chỉ vòng đời (em bé → trẻ em → thiếu niên → người lớn → người già). Không giải phẫu, không mang thai ở người, không sinh nở, không dậy thì. Hình người là giấy cắt mặc quần áo đầy đủ, không nét mặt.
  - Động vật: nói "trứng được thụ tinh", "con non lớn trong bụng mẹ"; không tả giao phối, không nói cách thụ tinh. Không ảnh con vật giao phối, không cảnh sinh nở (máu, nhau thai, túi ối), không ảnh trứng có phôi, trứng vỡ.
  - Thực vật: được dạy thụ phấn, thụ tinh ở hoa.
- **Không cảnh săn mồi đẫm máu:** có thể nói "sư tử săn trên đồng cỏ" (bài 4), nhưng ảnh chỉ có con mồi đang chạy theo đàn, không thú săn đang cắn, không xác.
- **Không nuôi, không bắt động vật sống:** không câu nào rủ bé bắt nòng nọc, sâu, chuồn chuồn, ấp trứng ở nhà; không câu nào rủ bé chạm vào tổ chim hay trứng chim ngoài trời.
- **Thí nghiệm (người B):** đồ trong `material_ids`; không lửa, dao, nước nóng, hoá chất; kéo chỉ là "kéo trẻ em đầu tròn" và có `adult.*`; không nếm, ngửi, ăn hạt hay cây; rửa tay sau khi chạm đất.
- **Chữ:** giọng khoa học, ấm; chuyện con vật chết (cá hồi sau khi đẻ trứng, bài 7) nói nhẹ nhàng một câu, không ảnh.

### Quy ước hình

- **Ảnh thật trước:** Commons CC0, CC BY (không CC BY-SA), USFWS, NPS, NOAA (phạm vi công cộng khi trang gốc ghi do cơ quan đó tạo). Không ảnh AI, không rawpixel. Designer mở trang gốc từng ảnh; con vật đúng loài, đúng giai đoạn (luật khung 10).
- **Ảnh con vật:** con vật trong tự nhiên hay trang trại; không người làm chủ thể, không tay cầm con vật, không chuồng có biển chữ, không vòng đeo, thẻ tai có chữ. Con non với mẹ là cảnh ưu tiên; không ảnh mới sinh còn ướt, còn dây rốn.
- **Hình người (bài 1 câu q3 và chỗ dùng lại):** bộ năm hình **giấy cắt style E (SK-106)** em bé, trẻ em, thiếu niên, người lớn, người già; cùng nền kem, cùng hướng nhìn nghiêng, mặc quần áo đầy đủ, không nét mặt; chiều cao tăng dần rồi người già hơi còng, tóc bạc, cầm gậy. Không chữ, không số.
- **Sơ đồ vòng đời giấy cắt:** khi cần sơ đồ (con non trong bụng mẹ, trứng được ấp, các chặng biến thái), vẽ **chuỗi khung** hai tới bốn khung cùng cảnh hay các chặng xếp vòng **không mũi tên**, không chữ, không số. "Con non trong bụng mẹ" chỉ vẽ dáng mẹ với bụng tròn và một bóng con non mờ bên trong, không vẽ cơ quan.
- **Trứng:** ảnh trứng nguyên vỏ trong tổ hay trên cát; không trứng vỡ có lòng đỏ, không trứng soi phôi, không trứng lộn. "Noãn hoàng nuôi chim non" (bài 2) là sơ đồ giấy cắt mặt cắt quả trứng: lòng đỏ vàng tròn, một bóng chim non cuộn tròn màu kem, không mạch máu, không chi tiết cơ thể.
- **Biểu đồ cột (bài 4):** câu q4 là `picture_bar_chart` do app vẽ (tên dưới cột, giá trị), không cần hình biểu đồ. Không vẽ biểu đồ có số trong hình giấy cắt.
- **Bản đồ:** không bản đồ đường di cư thật (bài 7), không bản đồ khu vực có Việt Nam, Đông Nam Á, Biển Đông; đường đi là sơ đồ giấy cắt tượng trưng (sông, biển, không bờ biển thật).
- Một kệ Chơi, một câu quiz: một kiểu hình (cùng ảnh chụp hay cùng giấy cắt). Đáp án đúng không là kiểu hình duy nhất.

### Thẻ thưởng

- Bộ thẻ mới `new_life`, tên bộ "New life cards" · "Thẻ sự sống mới" (mẫu pm "… cards" · "Thẻ …"; khác bộ `life_cycles` "Life cycle cards" của Explorer *Lớn lên*); ios-dev thêm khoá `collectible.set.new_life` (đề xuất ở SK-106 Thảo luận). Tám thẻ, mỗi bài một thẻ; `rare` tối đa hai cho cả chủ đề.
- Bài 1 `platypus` (`rare`), bài 2 `kiwi` (common), bài 3 `mayfly` (common), bài 4 `opossum` (common). Người B chọn thẻ bài 5–8, tối đa một thẻ `rare` nữa (gợi ý bài 8 capstone); tránh trùng loài của bốn thẻ này và loài chính của Chơi bài 1–4 (voi, chuồn chuồn). `fact` thẻ không trùng `fact` đoạn đọc.
- (người B, 04/12) Bài 5 `pando` (common, rừng dương rung là một cây nhân bản), bài 6 `namaqualand_daisies` (common, hạt ngủ chờ mưa), bài 7 `red_crab` (common, cua đỏ đảo Giáng Sinh đi ra biển đẻ trứng), bài 8 `kakapo` (`rare`, vẹt đẻ ít, sinh sản vài năm một lần). Cả chủ đề: hai `rare` (platypus, kakapo), sáu common. Không trùng loài với bốn thẻ bài 1–4 và loài chính Chơi bài 1–4.

### Lệch Oak

- Ghép hai unit Y5: *Reproduction and life cycles: animals* (mười một lesson) và *… plants* (chín lesson). Bản 26/10 xếp động vật trước thực vật; giữ thứ tự ấy.
- Thứ tự: Oak để lesson 11 (thời gian mang thai) cuối unit; ở đây là bài 4, ngay sau ba bài vòng đời con vật, để bài 8 dùng lại số liệu.
- Unit động vật bỏ: lesson 1 *Animal groups* (để Scientist mã #8, học ngay sau chủ đề này), lesson 2 *Insects* (Explorer *Gọi tên và nhóm động vật* bài 7 đã có, Scientist mã #8 bài 3 đào sâu).
- Unit thực vật bỏ hoặc chuyển: lesson 2, 9 (cây từ cành) nằm trong bài 5 về ý, không ghi riêng; lesson 4, 5 (loài thụ phấn và mối nguy) ứng với Discoverer *Cây sống thế nào?* bài 6; lesson 6 (lai tạo chọn giống) bỏ, G3 việc người làm.
- Bài 1 thêm năm chặng đời người ở mức vòng đời (Oak lesson thú có ví dụ người); bài 4 bỏ ví dụ người của lesson thời gian mang thai (luật phù hợp tuổi SK-106).
- Bài 7 là bài mới.

### Chấm Mức (tạm)

A2 · B2 · C2 · D3 · E3 = mười hai điểm, Mức 4. D3: mammal, life cycle, offspring, marsupial (SK-143: bỏ reproduce), fertilise, incubate, metamorphosis, larva, pupa, nymph, gestation, pregnant, pollination (đã học), germinate. E3: so sánh vòng đời, đọc biểu đồ cột số liệu. Thứ tự học đã đổi (pm chốt 02/12, SK-100): chủ đề này học thứ năm, ngay sau bốn chủ đề Mức 4 của mạch Trái Đất và bầu trời, trước hai chủ đề Mức 5 (mã #5, #6), nên Mức không còn giảm.
