---
id: 05fe9c40-ca25-4d1d-b1a1-de42f07d7853
topic: trai-dat-dang-nong-len
slug: nhien-lieu-hoa-thach
order: 1
stage: opener
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: Fossil fuels: coal, oil and gas
vi: Nhiên liệu hoá thạch: than, dầu, khí
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`climate-change-and-sustainability-non-statutory` bài 1).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-110, ngày 05/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` sau `_topic.md`.

## Mục tiêu
en: I can explain how coal, oil and gas formed from ancient living things.
vi: Em giải thích được than, dầu và khí đốt đã hình thành từ sinh vật xưa thế nào.
> Mười ba từ EN. G1: nhiên liệu hoá thạch là một phần vật chất của Trái Đất, hình thành theo một quá trình tự nhiên (pm 05/12 giữ phương án A theo Oak). G2: không tên mỏ, công ty, nước nào. G3: bài không dạy cách dùng nhiên liệu, chỉ dạy chúng là gì, từ đâu ra, đốt thì sinh ra gì.
> Điều tích cực của bài (luật riêng SK-110): năng lượng trong than vốn là ánh nắng mà cây xưa hứng lấy; ánh nắng, gió và dòng nước thì ngày nào cũng quay lại (cầu sang bài 5 tới 7).

## Ý chính
1.en: Coal formed from plants that grew in swamps millions of years ago.
1.vi: Than đá hình thành từ cây mọc trong đầm lầy cách đây hàng triệu năm.
2.en: Oil and gas formed from tiny sea living things buried under mud.
2.vi: Dầu và khí đốt hình thành từ sinh vật biển tí hon bị bùn vùi lấp.
3.en: Burning fossil fuels releases energy, smoke and carbon dioxide.
3.vi: Đốt nhiên liệu hoá thạch giải phóng năng lượng, khói và khí các-bô-níc.
> Từ cụ thể tới trừu tượng: than từ cây → dầu, khí từ sinh vật phù du (bác ý sai `fossil_fuels_from_dinosaurs`) → đốt thì trả các-bon xưa về không khí (nền cho bài 2). Câu EN mười hai, mười hai, tám từ.
> Ghép ý chính với đoạn đọc (đếm tay; máy chạy `--key-points` lại): ý một ↔ đoạn hai (trùng nguyên câu đầu; chung với đoạn một chỉ "coal", "form", "ago"); ý hai ↔ đoạn ba (trùng nguyên câu đầu; chung với đoạn một năm từ, đoạn ba chín từ); ý ba ↔ đoạn bốn (trùng nguyên câu đầu; chung với đoạn một bốn từ).

## Khởi động

> Hai câu, DOK một: w1 ôn Scientist *Lịch sử Trái Đất và sự sống* bài 3 (lớp dưới thường cổ hơn; nền cho đoạn hai: cây bị vùi lớp này trên lớp kia); w2 ôn Discoverer *Cây sống thế nào?* bài 3 (lá dùng ánh nắng làm thức ăn; nền cho đoạn bốn: năng lượng trong than vốn là ánh nắng).

### w1
id: feef3282-2f23-4492-8d8a-8c68ee0e1419
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lich-su-trai-dat-va-su-song/doc-lich-su-trong-lop-da
prompt.en: Mud buries swamp plants, layer after layer. Which layer is the oldest?
prompt.vi: Bùn vùi lấp cây đầm lầy, lớp này chồng lên lớp kia. Lớp nào cổ nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `swampLayers`, khung ngang 4:3: mặt cắt một đầm lầy xưa, trên mặt là dương xỉ khổng lồ mọc trong nước nông, bên dưới có bốn lớp bùn màu khác nhau xếp chồng, lớp nào cũng có vài mẩu lá cây nằm ngang. Không lớp nào sáng hơn. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): ancient swamp cutaway mud layers with plant bits illustration
image.alt.en: A swamp with four mud layers below it
image.alt.vi: Đầm lầy với bốn lớp bùn bên dưới
hint.en: Think about which layer had to be there before the others landed on it.
hint.vi: Em nghĩ xem lớp nào phải có trước thì các lớp khác mới chồng lên được.
explanation_correct.en: Yes. The bottom layer was buried first, so its plants are the oldest.
explanation_correct.vi: Đúng rồi. Lớp dưới cùng bị vùi trước tiên, nên cây trong đó cổ nhất.
explanation_wrong.en: The answer is the bottom layer. New layers always settle on top.
explanation_wrong.vi: Đáp án là lớp dưới cùng. Lớp mới luôn lắng lên phía trên.
> Bốn lựa chọn giấy cắt cùng mẫu `swampLayers` khung dọc 4:5, khác nhau ở lớp sáng lên (tô màu ấm hơn, các lớp khác nhạt). Hình câu hỏi giấy cắt (app ẩn), `alt` không gọi tên đáp án. Câu hỏi hai câu, bảy và sáu từ.

#### option w1_bottom
correct: true
label.en: The bottom layer
label.vi: Lớp dưới cùng
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `swampLayers`, khung dọc 4:5: cùng mặt cắt đầm lầy bốn lớp bùn; lớp dưới cùng sáng lên màu ấm, ba lớp kia nhạt. Bốn lựa chọn cùng cảnh, cùng vị trí mẩu lá. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): swamp mud layers bottom highlighted illustration
image.alt.en: Swamp mud layers with the bottom one lit up
image.alt.vi: Các lớp bùn đầm lầy, lớp dưới cùng sáng lên

#### option w1_top
correct: false
feedback.en: The top layer landed last, on top of all the others.
feedback.vi: Lớp trên cùng lắng xuống sau cùng, nằm trên mọi lớp khác.
label.en: The top layer
label.vi: Lớp trên cùng
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cảnh: lớp bùn trên cùng sáng lên, ba lớp kia nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): swamp mud layers top highlighted illustration
image.alt.en: Swamp mud layers with the top one lit up
image.alt.vi: Các lớp bùn đầm lầy, lớp trên cùng sáng lên

#### option w1_middle
correct: false
feedback.en: A middle layer has layers under it. Those came first.
feedback.vi: Lớp ở giữa còn có lớp nằm dưới. Những lớp đó có trước.
label.en: A layer in the middle
label.vi: Một lớp ở giữa
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cảnh: lớp thứ hai từ trên xuống sáng lên, các lớp khác nhạt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): swamp mud layers middle highlighted illustration
image.alt.en: Swamp mud layers with a middle one lit up
image.alt.vi: Các lớp bùn đầm lầy, một lớp giữa sáng lên

#### option w1_same
correct: false
feedback.en: Each layer settled at a different time, so they differ in age.
feedback.vi: Mỗi lớp lắng xuống vào một thời khác nhau, nên tuổi khác nhau.
label.en: All the same age
label.vi: Cùng một tuổi
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cảnh: cả bốn lớp cùng sáng như nhau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): swamp mud layers all highlighted illustration
image.alt.en: Swamp mud layers, all lit up the same
image.alt.vi: Các lớp bùn đầm lầy, lớp nào cũng sáng như nhau

### w2
id: 7b8878b4-c68f-4b56-95f2-cc0975be538f
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/la-lam-thuc-an-cho-cay
prompt.en: Green leaves use sunlight to make food.
prompt.vi: Lá xanh dùng ánh nắng để làm ra thức ăn.
image.brief: [ảnh] Những chiếc lá xanh rộng được nắng chiếu xuyên qua, nhìn từ dưới lên, thấy gân lá (Commons CC0, CC BY). Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): green leaves sunlight shining through
image.alt.en: Green leaves with sunlight shining through them
image.alt.vi: Lá xanh có ánh nắng chiếu xuyên qua
answer: true
hint.en: Think about why plants grow towards a sunny window.
hint.vi: Em nghĩ xem vì sao cây hay vươn về phía cửa sổ có nắng.
explanation_correct.en: Yes. Leaves catch the Sun's energy and store it in the food they make.
explanation_correct.vi: Đúng rồi. Lá hứng năng lượng của Mặt Trời và cất nó trong thức ăn lá làm ra.
explanation_wrong.en: It is true. Leaves use sunlight, water and air to make sugar.
explanation_wrong.vi: Câu này đúng. Lá dùng ánh nắng, nước và không khí để làm ra đường.
feedback_false.en: Leaves need sunlight to make food. That is why they spread out wide.
feedback_false.vi: Lá cần ánh nắng để làm thức ăn. Vì vậy lá xoè rộng ra.

## Đọc

> Năm đoạn, hai trăm mười từ EN (đếm tay 05/12: ba mươi sáu, bốn mươi ba, bốn mươi lăm, bốn mươi bốn, bốn mươi hai), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 192 · 246 · 242 · 267 · 233. VI khoảng 200 · 249 · 237 · 253 · 254. Dưới mức 290 / 270; sát nhất là đoạn bốn EN, nhờ máy đếm lại.
> Mạch: tên gọi "nhiên liệu hoá thạch" và vì sao → than từ cây đầm lầy, qua than bùn → dầu, khí từ sinh vật phù du → đốt thì ra năng lượng (vốn là ánh nắng xưa), khói, khí các-bô-níc → hàng triệu năm mới thành nên không tái tạo; nắng, gió, nước thì quay lại mỗi ngày.
> Dừng lại nghĩ sau đoạn hai: dầu, khí đến từ sinh vật nào; đoạn ba trả lời.
> Từ in đậm: fossil fuels (đoạn một), peat (đoạn hai), carbon dioxide (đoạn bốn), non-renewable (đoạn năm). Không in đậm `pressure`, `decay` (Discoverer *Đá và đất*), `plankton` (Discoverer *Đại dương* bài 8), `energy` (Discoverer), `swamp` (Explorer), `bury`, `ancient` (Scientist *Lịch sử Trái Đất*).

### read
id: 5243cd16-6e4d-4632-ad51-df70283fb95b
type: read_passage
version: 1
stop.after: 2
stop.question.en: Oil and gas formed from ancient living things too. Which ones, do you think?
stop.question.vi: Dầu và khí đốt cũng hình thành từ sinh vật xưa. Em đoán là sinh vật nào?

#### paragraph read_p1
text.en: Coal, oil and gas are called **fossil fuels**{fossil_fuel}. A fuel is something we burn to get energy. These fuels formed from living things that died long, long ago. That is why they are named after fossils.
text.vi: Than, dầu và khí đốt được gọi là nhiên liệu hoá thạch. Nhiên liệu là thứ ta đốt để lấy năng lượng. Những nhiên liệu này hình thành từ sinh vật đã chết từ rất, rất lâu. Vì vậy chúng mang tên hoá thạch.
image.brief: [ảnh] Một cục than đá đen bóng nằm trên nền trơn, chụp cận cảnh ban ngày (Commons CC0, CC BY, hoặc USGS phạm vi công cộng). Không người, không tay, không xẻng, không bao bì, không chữ. Từ khoá tìm ảnh (EN): lump of black coal close up
image.alt.en: A shiny black lump of coal
image.alt.vi: Một cục than đá đen bóng
> Ba mươi sáu từ; câu dài nhất mười một từ (câu ba). Đoạn nhắc lại: bé đã biết hoá thạch (Discoverer *Khủng long*, *Đá và đất*), đã biết năng lượng (Discoverer). Không ảnh nhà máy, ống khói, cây xăng (luật riêng: không nhãn hiệu, không đổ lỗi).

#### paragraph read_p2
text.en: Coal formed from plants that grew in swamps millions of years ago. Giant ferns and trees fell into the wet mud, which kept them from rotting. First they became spongy, brown **peat**. Buried deeper, heat and pressure slowly turned the peat into coal.
text.vi: Than đá hình thành từ cây mọc trong đầm lầy cách đây hàng triệu năm. Dương xỉ và cây khổng lồ đổ xuống bùn ướt, bùn giữ cho chúng không bị mục. Trước tiên, chúng thành than bùn nâu, xốp. Bị vùi sâu hơn, nhiệt và sức ép dần biến than bùn thành than đá.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `coalSwamp`, khung ngang 3:2: một khu rừng đầm lầy xưa, dương xỉ khổng lồ và cây vảy (thân thẳng có vân vảy, ngọn xoè lá dài) mọc trong nước nông; dưới mặt nước có hai dải: một dải nâu xốp có mẩu cây (than bùn), sâu hơn là một dải đen mỏng (than) kẹp giữa các lớp đá xám. Không con vật, không người, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): coal swamp forest giant ferns cutaway peat coal layer illustration
image.alt.en: An ancient swamp forest, with peat and coal below
image.alt.vi: Rừng đầm lầy xưa, bên dưới có than bùn và than đá
> Bốn mươi ba từ; câu dài nhất mười bốn từ (câu hai). Ý "bùn giữ cho cây không mục" là đơn giản hoá: nước đầm lầy ít ô-xi nên vi sinh vật phân huỷ chậm.
> [CẦN KIỂM] Phần lớn than đá hình thành từ rừng đầm lầy, nhiều nhất ở kỷ Than đá (khoảng ba trăm năm mươi chín tới hai trăm chín mươi chín triệu năm trước); xác cây trong nước ít ô-xi thành than bùn, bị vùi sâu, nhiệt và sức ép biến thành than non rồi than đá. Nguồn (chưa mở): USGS, "What is coal?"; British Geological Survey, "Coal". Thuật ngữ VI "than bùn", "than non" chờ người chuyên môn chốt.

#### think read_think_dinosaurs
label.en: Dinosaurs
label.vi: Khủng long
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung tròn: một con khủng long cổ dài đang đi trên bãi đất ven rừng. Ba lựa chọn cùng khung tròn, cùng nền kem. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): long-necked dinosaur walking illustration
image.alt.en: A long-necked dinosaur walking on land
image.alt.vi: Một con khủng long cổ dài đi trên đất

#### think read_think_plankton
label.en: Tiny sea life
label.vi: Sinh vật biển tí hon
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: làn nước biển xanh lam, nhiều chấm nhỏ hình tròn, hình que, hình sao màu xanh lục và vàng nhạt trôi lơ lửng (sinh vật phù du phóng to). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tiny plankton drifting in sea water illustration
image.alt.en: Tiny living specks drifting in the sea
image.alt.vi: Những sinh vật tí hon trôi trong biển

#### think read_think_trees
label.en: Giant forest trees
label.vi: Cây rừng khổng lồ
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng khung tròn: ba cây rừng cao to tán rộng đứng cạnh nhau trên đất khô. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): three giant forest trees illustration
image.alt.en: Three giant trees in a forest
image.alt.vi: Ba cây rừng khổng lồ
> Câu hỏi mười ba từ (hai câu, chín và bốn); lựa chọn dài nhất ba từ. Không chấm; đoạn ba trả lời. Lựa chọn "Dinosaurs" để bé tự gặp ý sai trước khi đọc đoạn ba; câu q6 bắt lại ý này.

#### paragraph read_p3
text.en: Oil and gas formed from tiny sea living things buried under mud. Most were plankton, drifting life smaller than a grain of sand. They sank to the seabed in huge numbers. Over millions of years, heat and pressure changed them into oil and gas.
text.vi: Dầu và khí đốt hình thành từ sinh vật biển tí hon bị bùn vùi lấp. Phần lớn là sinh vật phù du, trôi nổi, nhỏ hơn hạt cát. Chúng chìm xuống đáy biển với số lượng khổng lồ. Qua hàng triệu năm, nhiệt và sức ép biến chúng thành dầu và khí đốt.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `oilSea`, khung ngang 3:2: mặt cắt biển xưa; gần mặt nước có nhiều chấm phù du xanh lục, vàng; những chấm nhỏ rơi dần xuống đáy; dưới đáy là các lớp bùn và đá xám, sâu nhất có một túi đen nâu nằm trong đá (dầu). Không giàn khoan, không ống, không con vật lớn, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): ancient sea cutaway plankton sinking oil pocket in rock illustration
image.alt.en: Tiny sea life sinking, with oil deep in rock
image.alt.vi: Sinh vật tí hon chìm xuống, dầu nằm sâu trong đá
> Bốn mươi lăm từ; câu dài nhất mười bốn từ (câu bốn). Đoạn bác ý sai `fossil_fuels_from_dinosaurs`; không nói thẳng "không phải khủng long" để câu q6 còn là thử thách.
> [CẦN KIỂM] Dầu mỏ và khí tự nhiên hình thành chủ yếu từ xác sinh vật phù du (tảo, động vật phù du) lắng dưới đáy biển, bị vùi và nung nóng qua hàng triệu năm; không phải từ khủng long. Nguồn (chưa mở): USGS, "How are oil and gas formed?"; Smithsonian Ocean, "Where does oil come from?". "Smaller than a grain of sand" đúng với phần lớn sinh vật phù du làm ra dầu.

#### paragraph read_p4
text.en: Burning fossil fuels releases energy, smoke and **carbon dioxide**. The energy first came from sunlight caught by ancient living things. Carbon dioxide is an invisible gas. Those living things took it from the air long ago. Burning sends that old carbon back into the air.
text.vi: Đốt nhiên liệu hoá thạch giải phóng năng lượng, khói và khí các-bô-níc. Năng lượng ấy vốn là ánh nắng mà sinh vật xưa đã hứng lấy. Khí các-bô-níc là chất khí không nhìn thấy. Sinh vật xưa ấy đã lấy nó từ không khí. Khi đốt, các-bon xưa lại trở về không khí.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang 3:2: một đống than đá đang cháy đỏ trong một lò sưởi bằng đá thô ngoài trời, phía trên có dải khói xám cuộn lên và vài dải mờ trong suốt bay lên (tượng trưng khí không màu); trên trời có Mặt Trời nhỏ. Không người, không nhà máy, không ống khói có chữ, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): coal glowing in stone hearth smoke rising illustration
image.alt.en: Glowing coal giving off grey smoke
image.alt.vi: Than cháy đỏ toả khói xám
> Bốn mươi bốn từ; câu dài nhất mười một từ (câu hai). Hình than cháy là giấy cắt (không ảnh lửa thật), không nhà máy, không thương hiệu.
> [CẦN KIỂM] Đốt than, dầu, khí sinh ra khí các-bô-níc (cùng hơi nước, và khói bụi tuỳ loại nhiên liệu); các-bon trong nhiên liệu vốn do cây và sinh vật phù du lấy từ khí các-bô-níc trong không khí xưa. Nguồn (chưa mở): NASA Climate Kids, "What is the greenhouse effect?"; U.S. EIA Energy Kids, "Fossil fuels". Thuật ngữ VI "khí các-bô-níc" (carbon dioxide) và "các-bon" (carbon) dùng thống nhất cả chủ đề; chờ người chuyên môn chốt.

#### paragraph read_p5
text.en: Fossil fuels took millions of years to form. We use them far faster than new ones can form. So they are **non-renewable**{non_renewable}: one day they will run low. Sunlight, wind and moving water are different. They keep coming back, every single day.
text.vi: Nhiên liệu hoá thạch cần hàng triệu năm để hình thành. Ta dùng chúng nhanh hơn rất nhiều so với lúc cái mới kịp hình thành. Vì vậy chúng là nguồn không tái tạo: một ngày nào đó sẽ cạn dần. Ánh nắng, gió và dòng nước thì khác. Ngày nào chúng cũng quay lại.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang 3:2, hai nửa cùng một vùng đồi: nửa trái là mặt cắt đồi có một vỉa than đen mỏng nằm sâu giữa nhiều lớp đá; nửa phải là cảnh trên mặt đất: Mặt Trời toả nắng, cỏ nghiêng theo gió, một dòng suối chảy xuống đồi. Không người, không máy, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): thin coal seam deep in hill beside sun wind stream landscape illustration
image.alt.en: A thin coal layer deep underground, and sun, wind, stream
image.alt.vi: Vỉa than mỏng sâu dưới đất, cạnh nắng, gió và suối
> Bốn mươi hai từ; câu dài nhất mười một từ (câu ba). Điều tích cực: nắng, gió, dòng nước quay lại mỗi ngày (cầu sang bài 5 tới 7, không dạy máy móc ở đây). Không viết "em phải tiết kiệm" (G3).

### new_words
id: fd362041-f16b-477f-a0cf-e4651ce6f235
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: fossil_fuel, peat, carbon_dioxide, non_renewable

## Chơi

> Thang `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): "cây đầm lầy thành than đá", ý chính một. Năm ô, ô một đặt sẵn (cây đầm lầy tươi), bé đặt bốn thẻ theo mức nhiệt và sức ép tăng dần: than bùn nâu xốp → than non màu nâu → than đá đen → than đá cứng bóng. Chế độ `check_all`. Bậc 1: `axis` có ô mốc, hai nhãn đầu trục, không số đo.
> Năm thẻ giấy cắt style E mẫu `coalRank`, cùng nền kem, cùng cỡ cục, crop vuông một trên một; mỗi thẻ một cục vật chất, thấy rõ khác nhau: mẩu cây xanh, khối nâu xốp có sợi cây, khối nâu dễ vỡ, khối đen xỉn, khối đen bóng như thuỷ tinh. `axis` không có `background_image`.
> Nhãn thẻ dài nhất: EN "Fresh swamp plants" mười tám ký tự, từ dài nhất "plants", "spongy" sáu ký tự; VI dài nhất "Than đá cứng, bóng" mười tám ký tự (luật SK-116: EN hai mươi hai, VI hai mươi mốt, từ EN mười). Nhãn trục EN hai mươi hai ký tự, VI hai mươi mốt.
> Khác Chơi bài 2 (`row`). Câu q3 `order_sequence` là chuỗi khác (dầu hình thành dưới biển), không lặp thang này.

### arrange
id: 95f9eabb-f179-4587-9b44-c3ff6e612909
type: arrange_board
version: 1
layout: axis
prompt.en: How do swamp plants become coal? Put each stage along the line.
prompt.vi: Cây đầm lầy thành than đá thế nào? Em đặt mỗi chặng lên đường kẻ.
fixed: arrange_s1
axis.low.en: Less heat and pressure
axis.low.vi: Ít nhiệt và sức ép
axis.high.en: More heat and pressure
axis.high.vi: Nhiều nhiệt và sức ép
messages.start.en: The fresh plants are set. Which stage has changed the least?
messages.start.vi: Cây tươi đã đặt sẵn. Chặng nào thay đổi ít nhất?
messages.done.en: Yes! More time, heat and pressure make harder, blacker coal.
messages.done.vi: Đúng rồi! Càng lâu, càng nóng, càng bị ép thì than càng cứng, càng đen.

#### slot arrange_s1
answer: arrange_plants

#### slot arrange_s2
answer: arrange_peat

#### slot arrange_s3
answer: arrange_brown

#### slot arrange_s4
answer: arrange_black

#### slot arrange_s5
answer: arrange_shiny

#### card arrange_plants
label.en: Fresh swamp plants
label.vi: Cây đầm lầy tươi
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `coalRank`, vuông 1:1, nền kem: một bó lá dương xỉ và một mẩu thân cây vảy còn xanh, nằm trên lớp bùn mỏng. Năm thẻ cùng nền, cùng cỡ vật. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): fresh fern fronds and plant stem on mud illustration
image.alt.en: Fresh green fern leaves on mud
image.alt.vi: Lá dương xỉ xanh tươi trên bùn

#### card arrange_peat
label.en: Spongy brown peat
label.vi: Than bùn nâu xốp
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một khối nâu xốp, ẩm, thấy rõ nhiều sợi rễ, mẩu lá lẫn bên trong. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): block of spongy brown peat with plant fibres illustration
image.alt.en: A spongy brown block full of plant bits
image.alt.vi: Khối nâu xốp đầy mẩu cây
feedback.en: You can still see plant bits in it. Has it changed much yet?
feedback.vi: Trong khối này vẫn thấy mẩu cây. Nó đã thay đổi nhiều chưa?

#### card arrange_brown
label.en: Soft brown coal
label.vi: Than non màu nâu
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một cục nâu sẫm, mặt xỉn, có vết nứt và vụn bở ở cạnh, còn thấy vân gỗ mờ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): crumbly dark brown lignite lump illustration
image.alt.en: A crumbly dark brown lump with faint wood lines
image.alt.vi: Cục nâu sẫm bở, còn vân gỗ mờ
feedback.en: It is crumbly, not hard, and still a bit woody. Near the start or the end?
feedback.vi: Cục này bở, chưa cứng, còn hơi giống gỗ. Nó gần đầu hay gần cuối?

#### card arrange_black
label.en: Black coal
label.vi: Than đá đen
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một cục đen, mặt hơi xỉn, có vài lớp mỏng xếp ngang, cạnh gãy thẳng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dull black bituminous coal lump illustration
image.alt.en: A dull black lump with thin layers
image.alt.vi: Cục đen hơi xỉn có lớp mỏng
feedback.en: It is black and fairly hard, but dull. Could more heat change it again?
feedback.vi: Cục này đen và khá cứng, nhưng xỉn. Thêm nhiệt có làm nó đổi tiếp không?

#### card arrange_shiny
label.en: Hard shiny coal
label.vi: Than đá cứng, bóng
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một cục đen bóng như thuỷ tinh, có ánh sáng loé trên mặt, cạnh vỡ cong sắc nét. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): shiny glassy black anthracite lump illustration
image.alt.en: A glassy, shiny black lump
image.alt.vi: Cục đen bóng như thuỷ tinh
feedback.en: It shines like glass. How much heat and pressure might that take?
feedback.vi: Cục này bóng như thuỷ tinh. Cần bao nhiêu nhiệt và sức ép mới được vậy?
> `feedback` hỏi về chính thẻ, không nói ô số mấy; EN dài nhất bảy mươi lăm ký tự (`arrange_brown`), VI dài nhất bảy mươi tư ký tự (`arrange_shiny`). `start` năm mươi chín ký tự EN, `done` sáu mươi ký tự EN, bảy mươi mốt VI (luật: bảy mươi tám EN, một trăm VI). Nhờ máy đếm lại.
> [CẦN KIỂM] Thứ tự "cấp than": than bùn → than non (lignit) → than á bitum → than bitum → than antraxit; càng về sau càng nhiều các-bon, cứng và bóng hơn, cần nhiệt và sức ép lớn hơn. Bảng gộp than á bitum vào "than đá đen". Nguồn (chưa mở): USGS, "Coal rank"; Kentucky Geological Survey, "Coal rank". Nhãn VI "than đá cứng, bóng" thay tên "an-tra-xít" cho dễ nghe.

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Năm format: `true_false` (q1; q6 lời Na), `fill_blank_bank` (q2, câu Từ mới), `order_sequence` (q3, format bắt buộc của chủ đề), `multi_choice` (q4, **hai** đáp án đúng), `single_choice` bốn lựa chọn (q5). Một câu misconception: q6 `fossil_fuels_from_dinosaurs`.
> Dãy format tf, fbb, os, mc, sc, tf (`_topic.md`); bài 2 là sc, fbb, tf, mc, sc, tf.
> Kiểu hình mỗi câu (kể cả hình câu hỏi bị ẩn): w1 giấy cắt; w2 ảnh; q1 ảnh; q2 giấy cắt; q3 giấy cắt; q4 giấy cắt; q5 giấy cắt; q6 giấy cắt.

### q1
id: c8bc2817-1baf-4724-b2c0-efda731668a8
format: true_false
version: 1
dok: 1
prompt.en: Coal formed from plants that grew in swamps long ago.
prompt.vi: Than đá hình thành từ cây mọc trong đầm lầy từ rất lâu.
image.brief: [ảnh] Một vách đá ngoài trời có một vỉa than đen nằm ngang kẹp giữa các lớp đá xám, be (Commons CC0, CC BY, hoặc USGS phạm vi công cộng). Không người, không máy, không đường ray, không biển chữ. Từ khoá tìm ảnh (EN): coal seam in rock cliff outcrop
image.alt.en: A black coal layer between grey rock layers
image.alt.vi: Vỉa than đen nằm giữa các lớp đá xám
answer: true
hint.en: Remember what fell into the wet mud of the old swamps.
hint.vi: Em nhớ lại thứ gì đã đổ xuống bùn ướt của đầm lầy xưa.
explanation_correct.en: Yes. Giant ferns and trees were buried, then pressed into coal.
explanation_correct.vi: Đúng rồi. Dương xỉ và cây khổng lồ bị vùi, rồi bị ép thành than đá.
explanation_wrong.en: It is true. Coal began as swamp plants buried under mud.
explanation_wrong.vi: Câu này đúng. Than đá bắt đầu từ cây đầm lầy bị bùn vùi lấp.
feedback_false.en: Coal began as plants. Mud buried them before they could rot.
feedback_false.vi: Than đá bắt đầu từ cây. Bùn vùi lấp cây trước khi cây kịp mục.
> Ảnh vỉa than tả vật được nói tới, không lộ đáp án (không thấy cây). Khác ảnh `read_p1` (cục than) và khác hình giấy cắt `read_p2`.

### q2
id: 88adbe07-14ed-4053-86c0-9b7e95917b9e
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang 4:3: một bãi lầy lạnh phủ rêu xanh vàng, vài vũng nước sẫm, mặt cắt bên dưới thấy một lớp dày màu nâu. Không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cold moss bog cutaway thick brown layer illustration
image.alt.en: A cold, mossy bog with a thick brown layer
image.alt.vi: Bãi lầy lạnh phủ rêu, bên dưới có lớp nâu dày
sentence.en: In a cold bog, dead moss piles up for thousands of years. It becomes soft, brown {1}.
sentence.vi: Ở một bãi lầy lạnh, rêu chết chồng lên nhau suốt hàng nghìn năm. Nó thành {1} mềm, màu nâu.
answers: q2_peat
hint.en: Think about the first stage plants reach on their way to becoming coal.
hint.vi: Em nghĩ tới chặng đầu tiên của cây trên đường thành than đá.
explanation_correct.en: Yes. Peat forms where wet ground stops dead plants from rotting.
explanation_correct.vi: Đúng rồi. Than bùn hình thành ở nơi đất ướt giữ cho cây chết không bị mục.
explanation_wrong.en: The word is peat. It is the first stage on the way to coal.
explanation_wrong.vi: Từ cần điền là than bùn. Đó là chặng đầu trên đường thành than đá.
> Câu Từ mới (SK-047), DOK 2: dùng từ core `peat` trong một cảnh mới (bãi lầy rêu lạnh, không phải rừng đầm lầy xưa). Câu không chứa gốc từ. Bốn thẻ danh từ không đếm được, giấy cắt vuông 1:1, cùng nền kem. Hình câu hỏi giấy cắt (app ẩn), `alt` không gọi tên đáp án.
> [CẦN KIỂM] Than bùn hình thành ở bãi lầy (bog) từ rêu than bùn và cây chết, tích khoảng một mi-li-mét mỗi năm, qua hàng nghìn năm. Nguồn (chưa mở): British Geological Survey, "Peat"; IUCN, "Peatlands and climate change".

#### bank q2_peat
label.en: peat
label.vi: than bùn
image.brief: [hình vẽ] Giấy cắt style E (SK-110), vuông 1:1, nền kem: một khối nâu xốp, ẩm, đầy sợi rêu và rễ nhỏ. Khác thẻ Chơi `arrange_peat` (góc nghiêng, có mặt cắt rêu xanh ở đỉnh). Bốn thẻ cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cut block of brown peat with moss on top illustration
image.alt.en: A brown block with moss on top
image.alt.vi: Khối nâu có rêu ở trên

#### bank q2_sand
label.en: sand
label.vi: cát
feedback.en: Sand comes from broken rock, not from dead moss.
feedback.vi: Cát đến từ đá vỡ vụn, không phải từ rêu chết.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một đống cát vàng nhạt hạt nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small pile of yellow sand illustration
image.alt.en: A small pile of yellow sand
image.alt.vi: Một đống cát vàng nhỏ

#### bank q2_clay
label.en: clay
label.vi: đất sét
feedback.en: Clay is made of tiny bits of rock. It is smooth and sticky.
feedback.vi: Đất sét gồm những mẩu đá tí hon. Nó mịn và dính.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một tảng đất sét xám nâu mịn, mặt trơn láng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): smooth lump of grey clay illustration
image.alt.en: A smooth lump of grey clay
image.alt.vi: Một tảng đất sét xám mịn

#### bank q2_ash
label.en: ash
label.vi: tro
feedback.en: Ash is what is left after burning. Nothing burned in this bog.
feedback.vi: Tro là thứ còn lại sau khi đốt. Ở bãi lầy này không có gì bị đốt.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một đống tro xám nhạt mịn, đã nguội, không có lửa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small pile of cold grey ash illustration
image.alt.en: A small pile of cold grey ash
image.alt.vi: Một đống tro xám đã nguội

### q3
id: 120f86c2-e27f-4ca1-8bdb-f1653ce195c3
format: order_sequence
version: 1
dok: 2
prompt.en: How did oil form under the sea? Put the steps in order.
prompt.vi: Dầu đã hình thành dưới biển thế nào? Em xếp các bước theo thứ tự.
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `oilSea`, khung ngang 4:3: mặt biển xưa yên lặng dưới nắng, nước xanh lam, chưa thấy đáy. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): calm ancient sea surface sunlight illustration
image.alt.en: A calm, sunny sea long ago
image.alt.vi: Mặt biển xưa yên lặng có nắng
answer: q3_live, q3_sink, q3_bury, q3_squeeze, q3_oil
hint.en: Start with the plankton alive, then follow them down to the seabed.
hint.vi: Em bắt đầu từ lúc sinh vật phù du còn sống, rồi theo chúng xuống đáy biển.
explanation_correct.en: Yes. Plankton sank, mud buried them, and heat slowly made oil.
explanation_correct.vi: Đúng rồi. Sinh vật phù du chìm xuống, bùn vùi lấp, rồi nhiệt dần biến chúng thành dầu.
explanation_wrong.en: The order is: live, sink, get buried, get squeezed and heated, become oil.
explanation_wrong.vi: Thứ tự là: sống, chìm xuống, bị vùi, bị ép và nung nóng, thành dầu.
> DOK 2: áp đoạn ba vào một chuỗi năm bước (format bắt buộc của chủ đề). Năm thẻ giấy cắt cùng mẫu `oilSea` (chuỗi khung cùng cảnh), thẻ dọc khoảng 0,72 trên 1. Khác thang Chơi (than từ cây).

#### item q3_live
label.en: Plankton live near the surface
label.vi: Sinh vật phù du sống gần mặt nước
image.brief: [hình vẽ] Giấy cắt style E (SK-110), mẫu `oilSea`, thẻ dọc khoảng 0,72:1: mặt cắt biển, nhiều chấm phù du xanh lục, vàng tụ gần mặt nước có nắng, đáy biển trống. Năm thẻ cùng cảnh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): plankton near sunny sea surface cutaway illustration
image.alt.en: Tiny plankton near the sunny sea surface
image.alt.vi: Sinh vật phù du gần mặt biển có nắng

#### item q3_sink
label.en: They sink to the seabed
label.vi: Chúng chìm xuống đáy biển
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cảnh: các chấm phù du đang rơi dần xuống, một lớp chấm mỏng phủ đáy biển. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): plankton specks falling onto seabed illustration
image.alt.en: Specks falling onto the seabed
image.alt.vi: Những chấm nhỏ rơi xuống đáy biển

#### item q3_bury
label.en: Mud buries them
label.vi: Bùn vùi lấp chúng
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cảnh: lớp chấm ở đáy đã bị một lớp bùn nâu phủ kín, phía trên lại có lớp bùn mới. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mud layers covering seabed specks illustration
image.alt.en: Mud layers covering the seabed specks
image.alt.vi: Các lớp bùn phủ lên lớp chấm ở đáy

#### item q3_squeeze
label.en: Heat and pressure work for ages
label.vi: Nhiệt và sức ép tác động rất lâu
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cảnh nhưng lớp chấm đã nằm rất sâu dưới nhiều lớp đá xám, quanh lớp ấy tô ánh cam ấm (nóng). Không mũi tên, không chữ, không đồng hồ. Từ khoá tìm ảnh (EN): deep buried layer glowing warm under rock illustration
image.alt.en: A deep layer glowing warm under thick rock
image.alt.vi: Lớp sâu ửng màu cam ấm dưới lớp đá dày

#### item q3_oil
label.en: Oil and gas form
label.vi: Dầu và khí đốt hình thành
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng cảnh: chỗ lớp chấm cũ giờ là một túi đen nâu (dầu) và một túi nhạt phía trên (khí) nằm trong đá. Không giàn khoan, không ống, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): oil and gas pockets in deep rock illustration
image.alt.en: Dark oil and pale gas pockets in rock
image.alt.vi: Túi dầu đen và túi khí nhạt trong đá

### q4
id: dba5bba5-c048-419c-8b9b-34d3a930143e
format: multi_choice
version: 1
dok: 2
prompt.en: What does burning fossil fuels give out?
prompt.vi: Đốt nhiên liệu hoá thạch sinh ra những gì?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Glowing coal giving off grey smoke
image.alt.vi: Than cháy đỏ toả khói xám
hint.en: Think about what you feel near a fire, and what goes into the air.
hint.vi: Em nghĩ xem đứng gần đống than cháy thì cảm thấy gì, và thứ gì bay vào không khí.
explanation_correct.en: Yes. Burning gives out heat energy and carbon dioxide gas.
explanation_correct.vi: Đúng rồi. Đốt cháy sinh ra năng lượng nhiệt và khí các-bô-níc.
explanation_wrong.en: Two are right: heat energy and carbon dioxide gas.
explanation_wrong.vi: Hai đáp án đúng: năng lượng nhiệt và khí các-bô-níc.
> DOK 2: áp ý chính ba. `multi_choice` **hai** đáp án đúng (`_topic.md`). Hai đáp án đúng khác hẳn nhau về hình (than hồng toả hơi ấm; các bọt khí trong suốt bay lên). Bốn lựa chọn giấy cắt khung dọc 4:5, nền kem. Hình câu hỏi là hình đoạn bốn (app ẩn), `alt` không gọi tên đáp án.

#### option q4_heat
correct: true
label.en: Heat energy
label.vi: Năng lượng nhiệt
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung dọc 4:5, nền kem: một cục than cháy hồng, quanh nó toả ra nhiều vòng sóng mảnh màu cam (hơi ấm). Bốn lựa chọn cùng nền. Không khói, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): glowing coal radiating warm waves illustration
image.alt.en: A glowing coal giving off warm waves
image.alt.vi: Cục than hồng toả ra hơi ấm

#### option q4_co2
correct: true
label.en: Carbon dioxide gas
label.vi: Khí các-bô-níc
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: trên nền trời xanh nhạt, nhiều bọt tròn trong suốt viền mờ bay lên từ dưới khung (tượng trưng một chất khí không màu), không thấy lửa. Không mũi tên, không chữ, không công thức. Từ khoá tìm ảnh (EN): clear gas bubbles rising into sky illustration
image.alt.en: Clear bubbles of gas rising into the sky
image.alt.vi: Những bọt khí trong suốt bay lên trời

#### option q4_oxygen
correct: false
feedback.en: Burning uses up oxygen from the air. It does not make fresh oxygen.
feedback.vi: Đốt cháy lấy bớt khí ô-xi trong không khí. Nó không tạo ra ô-xi mới.
label.en: Fresh oxygen
label.vi: Khí ô-xi mới
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một chiếc lá xanh dưới nước, từ lá nổi lên vài bọt nhỏ (lá nhả ô-xi). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): green leaf underwater giving off bubbles illustration
image.alt.en: A green leaf giving off tiny bubbles
image.alt.vi: Chiếc lá xanh nhả ra bọt nhỏ

#### option q4_newfuel
correct: false
feedback.en: Burning uses fuel up. New coal takes millions of years to form.
feedback.vi: Đốt cháy làm nhiên liệu hết đi. Than mới cần hàng triệu năm để hình thành.
label.en: New fossil fuel
label.vi: Nhiên liệu hoá thạch mới
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một đống cục than đen mới, còn nguyên, chất cao gọn gàng. Không lửa, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): neat pile of fresh coal lumps illustration
image.alt.en: A neat pile of fresh coal lumps
image.alt.vi: Một đống than đá mới gọn gàng
> [CẦN KIỂM] Đốt cháy cần ô-xi và sinh ra khí các-bô-níc, hơi nước, nhiệt; câu không nhắc hơi nước để khỏi rối (không có lựa chọn "nước"). Nguồn như đoạn bốn.

### q5
id: 37657483-623f-43da-9dd7-c228ff18d651
format: single_choice
version: 1
dok: 3
prompt.en: A lump of coal has prints of fern leaves inside. What does this tell us?
prompt.vi: Một cục than đá có dấu in lá dương xỉ bên trong. Điều này cho ta biết gì?
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang 4:3: một cục than đen tách đôi, trên mặt tách có dấu in lá dương xỉ màu xám bạc, thấy rõ từng chiếc lá chét. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): split coal lump with fern leaf print illustration
image.alt.en: A split lump of coal with a fern print
image.alt.vi: Cục than tách đôi có dấu in lá dương xỉ
hint.en: Ask how a leaf shape could get inside rock that formed underground.
hint.vi: Em tự hỏi: làm sao hình chiếc lá lại nằm trong đá hình thành dưới đất?
explanation_correct.en: Yes. The print is evidence that coal formed from ancient swamp plants.
explanation_correct.vi: Đúng rồi. Dấu in là bằng chứng than đá hình thành từ cây đầm lầy xưa.
explanation_wrong.en: The answer is that coal formed from ancient plants. The print is their trace.
explanation_wrong.vi: Đáp án là than đá hình thành từ cây xưa. Dấu in là dấu vết của chúng.
> DOK 3 "chọn lý do đúng nhất" từ một bằng chứng (dấu in hoá thạch trong than), nối ý chính một với điều bé đã biết về hoá thạch (*Lịch sử Trái Đất* bài 3). Câu hỏi hai câu, mười bốn và sáu từ. Hình câu hỏi giấy cắt riêng; các lựa chọn có hình nên app ẩn. Bốn lựa chọn giấy cắt khung dọc 4:5, nền kem.
> [CẦN KIỂM] Hoá thạch dương xỉ, cây vảy thường gặp trong than đá và đá phiến kèm vỉa than. Nguồn (chưa mở): Natural History Museum (London), "Carboniferous coal forests"; Smithsonian, "Fossil plants of the Carboniferous".

#### option q5_plants
correct: true
label.en: Coal formed from ancient plants
label.vi: Than đá hình thành từ cây xưa
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung dọc 4:5, nền kem: một góc rừng đầm lầy xưa, dương xỉ khổng lồ và cây vảy mọc trong nước nông. Bốn lựa chọn cùng nền. Không con vật, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): ancient swamp giant ferns scale trees illustration
image.alt.en: Giant ferns growing in an ancient swamp
image.alt.vi: Dương xỉ khổng lồ mọc trong đầm lầy xưa

#### option q5_growing
correct: false
feedback.en: Coal is rock, with no soil or light. Ferns cannot grow inside it.
feedback.vi: Than đá là đá, không có đất, không có ánh sáng. Dương xỉ không mọc được trong đó.
label.en: Ferns grow inside coal today
label.vi: Ngày nay dương xỉ mọc trong than
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một cây dương xỉ nhỏ xanh tươi mọc lên từ một cục than đen. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small fern sprouting from coal lump illustration
image.alt.en: A small fern sprouting from a lump of coal
image.alt.vi: Cây dương xỉ nhỏ mọc từ cục than

#### option q5_drawn
correct: false
feedback.en: The print is inside the rock, where nobody could draw it.
feedback.vi: Dấu in nằm bên trong đá, nơi không ai vẽ vào được.
label.en: Someone drew leaves on it
label.vi: Có người vẽ lá lên đó
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một cục than nằm cạnh một cây bút chì, trên mặt than có hình chiếc lá vẽ nét trắng đơn giản. Không người, không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): coal lump with drawn leaf and pencil illustration
image.alt.en: A coal lump with a drawn leaf, beside a pencil
image.alt.vi: Cục than có hình lá vẽ, cạnh cây bút chì

#### option q5_bones
correct: false
feedback.en: The print shows leaves, not bones. Coal comes from plant parts.
feedback.vi: Dấu in là hình lá, không phải xương. Than đá đến từ các phần của cây.
label.en: Coal is made from dinosaur bones
label.vi: Than đá làm từ xương khủng long
image.brief: [hình vẽ] Giấy cắt style E (SK-110), cùng nền: một chiếc xương khủng long hoá thạch to nằm trong đá. Không xác, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): dinosaur bone fossil in rock illustration
image.alt.en: A big fossil dinosaur bone in rock
image.alt.vi: Một chiếc xương khủng long hoá thạch trong đá

### q6
id: 326927a3-a517-48dc-bf56-f89ff81be21c
format: true_false
version: 1
dok: 3
misconception: fossil_fuels_from_dinosaurs
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Oil is made from dead dinosaurs.
statement.vi: Dầu được làm ra từ xác khủng long.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung ngang 4:3: một giọt dầu đen bóng lớn nằm trên một phiến đá xám phẳng, nền kem. Không khủng long, không sinh vật, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): big shiny drop of black oil on flat rock illustration
image.alt.en: A big shiny drop of black oil on rock
image.alt.vi: Một giọt dầu đen bóng lớn trên đá
hint.en: Think about where most oil formed: on land, or under the sea?
hint.vi: Em nghĩ xem phần lớn dầu đã hình thành ở đâu: trên cạn hay dưới biển?
explanation_correct.en: Most oil formed from tiny sea life called plankton, not from dinosaurs.
explanation_correct.vi: Phần lớn dầu hình thành từ sinh vật biển tí hon gọi là phù du, không phải từ khủng long.
explanation_wrong.en: It is false. Oil came mostly from plankton buried on the seabed.
explanation_wrong.vi: Câu này sai. Dầu chủ yếu đến từ sinh vật phù du bị vùi dưới đáy biển.
feedback_true.en: Most oil formed under the sea, from life smaller than a grain of sand.
feedback_true.vi: Phần lớn dầu hình thành dưới biển, từ sinh vật nhỏ hơn hạt cát.
> DOK 3: bắt lỗi lời Na (ý sai `fossil_fuels_from_dinosaurs`). Câu `statement` sáu từ. `explanation_correct` đứng một mình (thẻ ôn): một câu mười hai từ. Hình chỉ là giọt dầu, không lộ đáp án.

## Câu hỏi mở

> Câu "vì sao" (DOK 3), nối ý chính một, hai (hàng triệu năm mới thành) với đoạn năm (dùng nhanh hơn; nắng quay lại mỗi ngày). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 67d461ff-eea0-4a94-9f42-d4c1fa6ab146
type: open_response
version: 1
dok: 3
prompt.en: Why are fossil fuels non-renewable, while sunlight is not?
prompt.vi: Vì sao nhiên liệu hoá thạch là nguồn không tái tạo, còn ánh nắng thì không?
image.brief: [hình vẽ] Giấy cắt style E (SK-110), khung 5:2 riêng, vẽ lại cùng cảnh `read_p5` (không dùng lại hình 3:2 vì lệch khung): vỉa than mỏng sâu dưới đất, bên trên có nắng, gió và suối. Không mũi tên, không chữ, không số.
image.alt.en: A thin coal layer deep underground, and sun, wind, stream
image.alt.vi: Vỉa than mỏng sâu dưới đất, cạnh nắng, gió và suối
hints.1.en: Think about how long a fossil fuel takes to form.
hints.1.vi: Em nghĩ xem nhiên liệu hoá thạch cần bao lâu để hình thành.
hints.2.en: Does the Sun stop shining when we use its light?
hints.2.vi: Mặt Trời có thôi chiếu sáng khi ta dùng ánh nắng không?
sample.en: Fossil fuels take millions of years to form, and we burn them much faster. Sunlight arrives again every day, however much we use.
sample.vi: Nhiên liệu hoá thạch cần hàng triệu năm để hình thành, mà ta đốt nhanh hơn rất nhiều. Ánh nắng ngày nào cũng tới, dù ta dùng bao nhiêu.
> Câu hỏi chín từ; câu mẫu hai mươi bốn từ, câu dài nhất mười lăm từ (giới hạn câu mẫu bốn mươi). Ý chấm năm, bốn, bốn từ.

#### point open_slow
text.en: Millions of years to form
text.vi: Hàng triệu năm mới hình thành

#### point open_fast
text.en: We burn them faster
text.vi: Ta đốt nhanh hơn

#### point open_sun
text.en: Sunlight returns every day
text.vi: Ánh nắng tới mỗi ngày

## Từ vựng

> Bốn từ core (fossil fuel, peat, carbon dioxide, non-renewable), cả bốn in đậm một lần ở phần Đọc. Không lặp từ core đã học (`energy`, `pressure`, `decay`, `plankton`, `swamp`, `fossil`, `bury`, `ancient`, `oxygen`, `sunlight`).

### fossil_fuel
id: fb19d723-21ad-4625-8610-00f7b39fca4e
tier: core
term.en: fossil fuel
term.vi: nhiên liệu hoá thạch
example.en: Coal is a fossil fuel made from ancient plants.
example.vi: Than đá là một loại nhiên liệu hoá thạch làm từ cây xưa.
image.brief: Dùng lại hình `read_p1`. Từ khoá tìm ảnh (EN): lump of black coal close up
image.alt.en: A shiny black lump of coal
image.alt.vi: Một cục than đá đen bóng

### peat
id: a6f6e749-7f70-4b41-afef-53857ae957e9
tier: core
term.en: peat
term.vi: than bùn
example.en: Peat is soft and brown, and full of old plant bits.
example.vi: Than bùn mềm, màu nâu, đầy mẩu cây cũ.
image.brief: [ảnh] Một vách than bùn đã cắt ngoài trời, màu nâu sẫm, thấy rõ các lớp và sợi cây, trên đỉnh có cỏ, rêu (Commons CC0, CC BY, **không** CC BY-SA); khung thẻ từ 4:3. Không người, không tay, không xẻng, không chữ. Từ khoá tìm ảnh (EN): cut peat bank brown layers moss
image.alt.en: A cut bank of dark brown peat under moss
image.alt.vi: Vách than bùn nâu sẫm dưới lớp rêu

### carbon_dioxide
id: eb5c5879-6aff-4258-8673-058f411dc2cd
tier: core
term.en: carbon dioxide
term.vi: khí các-bô-níc
example.en: Plants take in carbon dioxide from the air.
example.vi: Cây lấy khí các-bô-níc từ không khí.
image.brief: [ảnh] Cận cảnh những bọt khí nhỏ li ti nổi lên trong một cốc nước có ga trong suốt, nền tối trơn (bọt là khí các-bô-níc); cốc trơn, không nhãn, không chữ, không tay (Commons CC0, CC BY); khung thẻ từ 4:3. Từ khoá tìm ảnh (EN): bubbles rising in sparkling water close up
image.alt.en: Tiny gas bubbles rising in fizzy water
image.alt.vi: Bọt khí li ti nổi lên trong nước có ga
> [CẦN KIỂM] Bọt trong nước có ga là khí các-bô-níc. Ảnh chỉ để bé thấy "một chất khí không màu"; câu ví dụ nói về cây (nối bài 8). Nguồn (chưa mở): Royal Society of Chemistry, "Carbon dioxide".

### non_renewable
id: 435e1d02-8403-4b3f-bac6-b701de20e1dc
tier: core
term.en: non-renewable
term.vi: không tái tạo
example.en: Oil is non-renewable, because new oil forms far too slowly.
example.vi: Dầu là nguồn không tái tạo, vì dầu mới hình thành quá chậm.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A thin coal layer deep underground, and sun, wind, stream
image.alt.vi: Vỉa than mỏng sâu dưới đất, cạnh nắng, gió và suối

## Thưởng

### scale_tree
id: a43e93a1-4a14-4d17-a8e7-6469e6e51d7a
set: green_planet
rarity: common
name.en: Scale tree
name.vi: Cây lân mộc
tag.en: A giant tree of the coal swamps
tag.vi: Cây khổng lồ của rừng đầm lầy than đá
fact.en: Scale trees grew as tall as a ten-storey building. Their tiny cousins still live today!
fact.vi: Cây lân mộc cao bằng toà nhà mười tầng. Họ hàng bé xíu của nó vẫn sống tới ngày nay!
image.brief: [ảnh] Hoá thạch vỏ thân cây lân mộc (*Lepidodendron*) trên đá, thấy rõ vân hình thoi xếp như vảy rắn (Commons CC0, CC BY, **không** CC BY-SA; hoặc Smithsonian Open Access CC0). Không nhãn bảo tàng, không thước, không chữ, không tay. Cắt vuông. Không có ảnh hợp lệ thì `[hình vẽ]` giấy cắt style E theo tranh phục dựng có nguồn. Từ khoá tìm ảnh (EN): Lepidodendron fossil bark scale pattern
image.alt.en: Fossil bark with a diamond pattern like snake scales
image.alt.vi: Hoá thạch vỏ cây có vân hình thoi như vảy rắn
> [CẦN KIỂM] *Lepidodendron* (cây vảy, lân mộc) là họ thạch tùng thân gỗ, cao tới khoảng ba mươi tới bốn mươi mét, góp phần lớn vào than đá kỷ Than đá; họ hàng ngày nay là thạch tùng, quyển bá nhỏ. Nguồn (chưa mở): Natural History Museum (London), "Lepidodendron"; UCMP Berkeley, "Lycophyta". Tên VI "lân mộc" chờ chuyên môn chốt. `fact` không trùng câu đoạn đọc. Thẻ common.

## Ghi chú cho hoạ sĩ

- **Ảnh thật (bốn):** w2 lá xanh có nắng chiếu xuyên; `read_p1` cục than đá (cũng là từ `fossil_fuel`); q1 vỉa than trong vách đá; từ `peat` vách than bùn; từ `carbon_dioxide` bọt khí trong nước có ga; thẻ `scale_tree` hoá thạch vỏ cây lân mộc (vẽ giấy cắt nếu không có ảnh hợp lệ).
- **Giấy cắt style E (SK-110), khoảng bốn mươi bốn hình mới:** hình câu hỏi và bốn lựa chọn w1 (mẫu `swampLayers`); `read_p2` (mẫu `coalSwamp`), `read_p3` (mẫu `oilSea`), `read_p4`, `read_p5`; ba `think`; năm thẻ Chơi (mẫu `coalRank`); hình câu hỏi và bốn thẻ q2; hình câu hỏi và năm thẻ q3 (mẫu `oilSea`, chuỗi khung); bốn lựa chọn q4; hình câu hỏi và bốn lựa chọn q5; hình q6. Không mũi tên, không chữ, không số.
- **Chuỗi cùng cảnh:** `swampLayers` (w1) giữ cùng đầm lầy, cùng vị trí mẩu lá qua năm hình; `oilSea` giữ cùng mặt cắt biển qua `read_p3`, hình câu q3 và năm thẻ q3; `coalRank` cùng nền kem, cùng cỡ cục.
- **Đúng khoa học:** cây vảy thân thẳng, vân hình thoi, ngọn xoè lá dài (không vẽ thành cọ); than bùn nâu xốp có sợi cây; than đá cứng nhất bóng như thuỷ tinh; dầu và khí nằm trong đá xốp sâu, không phải "hồ dầu" lộ thiên; sinh vật phù du là chấm nhỏ nhiều dáng, không vẽ cá.
- **Không:** nhà máy, ống khói, cây xăng, giàn khoan, xe, thùng dầu có chữ hay logo; không người, không tay; không lửa thật dạng ảnh (than cháy chỉ là giấy cắt ở `read_p4`, `q4_heat`).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, từ `fossil_fuel` | 2 |
| `read_p4` | đoạn bốn, hình câu q4 (ẩn) | 2 |
| `read_p5` | đoạn năm, từ `non_renewable` (câu hỏi mở là hình vẽ 5:2 riêng cùng cảnh) | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: bốn lựa chọn w1, ảnh lá w2, ảnh vỉa than q1, bốn thẻ q2, năm thẻ q3, bốn lựa chọn q4, bốn lựa chọn q5, hình giọt dầu q6. Không ảnh nào hiện hai lần; không ảnh nào vừa là lựa chọn vừa là thẻ. `q2_peat` khác thẻ Chơi `arrange_peat` (bố cục khác); `q5_plants` khác `read_p2` (không mặt cắt).
- **Kiểu hình mỗi câu** (kể cả hình câu hỏi ẩn): w1 giấy cắt; w2 ảnh; q1 ảnh; q2 giấy cắt; q3 giấy cắt; q4 giấy cắt (`read_p4`); q5 giấy cắt; q6 giấy cắt.
- **Khó tìm:** vỉa than lộ trong vách đá không có máy, đường ray; vách than bùn không người, không xẻng; hoá thạch vỏ lân mộc không nhãn bảo tàng, không CC BY-SA; cốc nước có ga không nhãn.

## Ghi chú cho dev

- **Block và format:** Khởi động `single_choice` (w1 ôn `lich-su-trai-dat-va-su-song/doc-lich-su-trong-lop-da`), `true_false` (w2 ôn `cay-song-the-nao/la-lam-thuc-an-cho-cay`); cả hai đích đã có `id`. Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `axis` (năm ô, `fixed: arrange_s1`, hai nhãn trục, không `tick`). Không thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `order_sequence` (năm thẻ), `multi_choice` (bốn lựa chọn, **hai** đúng), `single_choice` (q5). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `scale_tree` (common, bộ mới `green_planet`).
- **Tham chiếu:** `misconception: fossil_fuels_from_dinosaurs` (q6) → `_topic.md`. Chạy `ids` sau `_topic.md`; bài 2 w2 ôn bài này.
- **Bold khác dạng từ:** `**fossil fuels**{fossil_fuel}` (cụm số nhiều), `**non-renewable**{non_renewable}` (gạch nối), `**carbon dioxide**` (cụm, key `carbon_dioxide`), `**peat**` đúng dạng.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 36 · 43 · 45 · 44 · 42 = 210; câu Dừng lại nghĩ mười ba; câu hỏi mở chín; câu mẫu hai mươi bốn; ý dài nhất năm. Câu EN dài nhất mười lăm từ (câu mẫu câu một; câu q2 `sentence` câu một mười một). Mục tiêu mười ba từ.
- **Nhãn Chơi (SK-116):** EN dài nhất mười tám ký tự ("Fresh swamp plants"), từ EN dài nhất sáu; VI dài nhất mười tám ("Than đá cứng, bóng"). Nhãn trục "Less heat and pressure", "More heat and pressure" hai mươi hai ký tự EN; "Nhiều nhiệt và sức ép" hai mươi mốt VI (nếu luật SK-116 áp cho nhãn trục). Lời Chơi dài nhất: EN bảy mươi lăm ký tự, VI bảy mươi tư. Nhờ máy đếm lại và quét `fit85`.
- **Giọng đọc:** VI nghe thử "khí các-bô-níc", "các-bon", "than bùn", "than non", "lân mộc", "sinh vật phù du". EN nghe thử "plankton", "non-renewable", "Lepidodendron" (không đọc; tên thẻ là "Scale tree").
- **Từ EN có thể ngoài Starters/Movers/Flyers:** fossil fuel, peat, carbon dioxide, non-renewable, swamp, fern, rotting, spongy, pressure, plankton, seabed, invisible, bog, moss, clay, ash, oxygen, storey.
