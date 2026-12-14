---
id: 275ec848-b466-4731-b084-49a035146626
topic: sinh-vat-song-o-dau
slug: noi-song-cua-cay
order: 5
stage: apply
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Plant habitats
vi: Nơi sống của cây
> Giữ đúng tên ở `content/syllabus.json` (bài số năm).

## Mục tiêu
en: I can match plants to where they grow.
vi: Em ghép được cây với nơi cây mọc.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi rubric Explorer lô E1 (SK-161, content-editor T, 10/12): bậc sửa tại chỗ; chưa có người duyệt.
> Bài vận dụng (`apply`): dùng ý "nơi sống" của bài bốn cho cây. Bốn nơi sống khác nhau theo nước và ánh sáng (ao, đồi cát, bùn nước mặn, chỗ râm), để sửa quan niệm "nơi sống chỉ có nóng và lạnh" mà không cần một câu riêng.
> Sửa `plants_grow_anywhere` ở bốn ô Học, phần Chơi và câu q6 (gắn key).
> Không dùng các cây trong quiz của nguồn tham khảo (thường xuân, thuỷ tiên vàng, tảo bẹ, anh túc, xương rồng saguaro, cây vân sam, cây thông) và không ghép cây với "Bắc Cực" (sườn `[CẦN KIỂM]`: thông, vân sam không mọc ở Bắc Cực thật). Xương rồng ở đây là xương rồng trên đồi cát miền Trung, không nói tên loài.

## Ý chính
1.en: A lotus grows in a pond.
1.vi: Hoa sen mọc ở ao.
2.en: A cactus keeps water inside. It grows in dry sand.
2.vi: Xương rồng giữ nước trong thân. Nó mọc trên cát khô.
3.en: Mangrove trees grow in salty mud. Each plant needs its own habitat.
3.vi: Cây đước mọc trong bùn nước mặn. Mỗi loài cây cần một nơi sống riêng.
> Ý hai không nói "cây cần đất" (sen, bèo, lục bình sống trong nước) và không nói "cây lấy thức ăn từ đất".
> K1–K16 (SK-161, 10/12): bậc sửa tại chỗ. K14 dự kiến 0 (cactus, mangrove, fern theo danh sách tên thấy được; dry, wet, habitat chữ thường hoặc đã học ở bài bốn; dev đo lại). K8 ba ý ≤ 2 câu, mỗi câu ≤ 8 từ. K16 0 số. Ý chính đổi cả ba (SK-161): bản cũ chung ≤ 1 từ với mọi ô (ý 2 "need water, light and air" không có ở ô Học nào; ý 3 chung chung) và ý 1 hoà 3-3; nay mỗi ý bám một ô bằng từ của ô, ý "mỗi cây một nơi sống riêng" giữ ở ý 3. Ý "cây cần nước, ánh sáng, không khí" đã học ở bài `vat-song-hay-khong-song` (ô Plants), q3 dựa vào đó. Ý chính → ô dự kiến: ý 1 → ô 1 In a pond (lotus, grow, pond = 3), ý 2 → ô 2 On sand hills (cactus, grow, dry, sand = 4), ý 3 → ô 3 In salty mud (mangrove, tree, grow, salty, mud = 5) = [1,2,3], khớp mặc định, không đổi bảng ios-dev.

## Khởi động

> Hai câu: w1 ôn bài bốn (bài trước), w2 ôn bài ba.

### w1
id: 0659a150-1044-48e8-ad34-dd43faa6499c
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/noi-song-cua-con-vat
prompt.en: Which animal lives in the forest?
prompt.vi: Con nào sống trong rừng?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of tall trees.
hint.vi: Em nghĩ tới những cây cao nhé.
explanation_correct.en: Yes! A douc climbs tall forest trees.
explanation_correct.vi: Đúng rồi! Voọc leo trên cây rừng cao.
explanation_wrong.en: The answer is the douc. It climbs tall trees.
explanation_wrong.vi: Đáp án là con voọc. Voọc leo lên cây cao.
> ôn bài noi-song-cua-con-vat, ô Forest

#### option w1_douc
correct: true
label.en: douc
label.vi: con voọc
image.brief: Dùng lại hình `explore_wild` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): red-shanked douc langur tree
image.alt.en: A douc in a tree
image.alt.vi: Con voọc trên cây

#### option w1_perch
correct: false
feedback.en: A climbing perch lives in water.
feedback.vi: Cá rô đồng sống dưới nước.
label.en: climbing perch
label.vi: cá rô đồng
image.brief: Dùng lại hình `q1_perch` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): climbing perch Anabas testudineus live
image.alt.en: A climbing perch in water
image.alt.vi: Cá rô đồng dưới nước

### w2
id: b94a7fa2-c660-4d2b-9c93-21c2136d5a59
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song
prompt.en: A dry stick was once alive.
prompt.vi: Cành cây khô đã từng sống.
image.brief: Dùng lại hình `tray_stick` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): dry fallen branch stick ground
image.alt.en: A dry stick on the ground
image.alt.vi: Cành cây khô trên mặt đất
answer: true
hint.en: Look for the tree it came from.
hint.vi: Em tìm cái cây mà cành này đã rơi xuống từ đó nhé.
explanation_correct.en: Yes! It grew on a tree, then dried.
explanation_correct.vi: Đúng rồi! Cành mọc trên cây, rồi khô đi.
explanation_wrong.en: This is true. The stick grew on a tree.
explanation_wrong.vi: Câu này đúng. Cành cây đã mọc trên cây.
feedback_false.en: This stick grew on a tree before.
feedback_false.vi: Cành này từng mọc trên cây.
> ôn bài dang-song-da-chet-chua-tung-song, ô Dead
> Câu khẳng định, không dùng "never" · "chưa từng" trong câu hỏi (luật Explorer số năm).

## Học

> Câu hỏi trục: Where does each plant grow? · Mỗi loài cây mọc ở đâu?
> Trật tự ô (K5): khuôn song song "X grows in Y" qua bốn nơi (ao, cát khô, bùn mặn, chỗ râm); các ô cùng trả lời trục.
> Bốn ô, mỗi ô một nơi sống của cây và điều nơi đó có (nhiều nước, ít nước, nước mặn, ít nắng). Từ gần nhà (ao) tới xa hơn.
> SK-070 lô 1 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Ý "nước biển lên rồi rút" (ví dụ một ô "In salty mud") mà câu w2 bài 4 *Những nơi sống trên Trái Đất* cần, nay ở `fact` ô đó. Ý "xương rồng giữ nước bên trong" (câu q2, giải thích) ở `fact` ô "On sand hills". Bảng hệ quả ở SK-070 mục "Content-editor lô 1".

### explore
id: ece46bfd-8565-4607-8f4d-dbbf32e4be38
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_pond_plants
label.en: In a pond
label.vi: Ở ao
color: cham
sentence.en: A lotus grows in a muddy pond.
sentence.vi: Hoa sen mọc trong ao bùn.
fact.en: A lotus needs sun to grow and bloom.
fact.vi: Hoa sen cần nắng để lớn và nở hoa.
> [CẦN KIỂM] T vòng 2 (SK-161, L4 tester, q3): `fact` cũ "A lotus flower opens in the morning sun." đổi để ô Pond có dấu hiệu "cây cần nắng để lớn" mà q3 hỏi. Sen mọc tốt nhất ở chỗ nhiều nắng (kiến thức phổ thông; người kiểm xác nhận nguồn). Chữ in 6 + 8 = 14 từ; dòng NParks ở trên (sen nở buổi sáng) hết chỗ dùng.
> [CẦN KIỂM] Hoa sen (Nelumbo nucifera) khép lại ban đêm, nở lại vào buổi sáng, trong khoảng ba ngày hoa còn tươi. Nguồn (đã mở 25/11): National Parks Board Singapore, Flora and Fauna Web, "Nelumbo nucifera", https://www.nparks.gov.sg/florafaunaweb/flora/8/4/8471 (hoa "last for about 3 days, closing at night and re-opening the following morning"). SK-111 giữ cờ: dòng số liệu (số ngày); nguồn đỡ, chờ người kiểm.
> Không trùng `fact` thẻ hoa sen ("Water rolls off a lotus leaf in drops."). Ảnh bông sen nở trên mặt ao: khớp. Câu q1 (gợi ý "leaves that float") nhìn được trong ảnh, không cần ví dụ hai.
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao
examples.1.en: roots in the mud
examples.1.vi: rễ cắm dưới bùn
examples.2.en: leaves float on the water
examples.2.vi: lá nổi trên mặt nước
examples.3.en: water lilies, too
examples.3.vi: cả hoa súng nữa

#### group explore_dry_plants
label.en: On sand hills
label.vi: Trên đồi cát
color: vang_hoe
sentence.en: A cactus grows in dry, sunny sand.
sentence.vi: Xương rồng mọc trên cát khô, nhiều nắng.
fact.en: A cactus keeps water inside, like a bottle.
fact.vi: Xương rồng giữ nước bên trong, như một cái chai.
> [CẦN KIỂM] Xương rồng trữ nước trong thân. Nguồn (đã mở 25/11): National Park Service, Organ Pipe Cactus, "Saguaro cactus", https://www.nps.gov/orpi/learn/nature/saguaro-cactus.htm ("The interior of the cactus is filled with a sponge-like tissue which is used to hold the water."); phụ: National Park Service, Saguaro, https://www.nps.gov/sagu/learn/nature/saguaro.htm ("the saguaro uses its stored water…"). Nguồn nói loài xương rồng ở Mỹ; câu nói chung cho xương rồng (người duyệt chuyên môn xem có cần "some" không). SK-111 giữ cờ: nguồn đỡ một phần (loài ở Mỹ, câu nói chung; SK-082 đã liệt kê).
> `fact` mang ý của ví dụ một ("it keeps water inside"), thêm cách so với vật quen (cái chai): câu q2 ("A cactus needs lots of water.", giải thích "keeps water inside") và câu w1 bài sáu cần (ngoại lệ luật 4). Chữ in mười lăm từ.
image.brief: [ảnh] Một bụi xương rồng có gai mọc trên cát vàng dưới nắng, ảnh ngang thấy cả bụi cây và nền cát; ưu tiên đồi cát Ninh Thuận hoặc Bình Thuận; không có người, không có chữ. Từ khoá tìm ảnh (EN): cactus on sand dunes Vietnam
image.alt.en: A cactus on the sand
image.alt.vi: Cây xương rồng trên cát
examples.1.en: it keeps water inside
examples.1.vi: thân cây giữ nước bên trong
examples.2.en: it has spines, not big leaves
examples.2.vi: cây có gai, không có lá to
examples.3.en: lots of sun, little rain
examples.3.vi: nhiều nắng, ít mưa
> [CẦN KIỂM] Xương rồng trữ nước trong thân; gai là lá biến đổi; xương rồng mọc hoang trên đồi cát Ninh Thuận, Bình Thuận. Hình gốc, dùng lại ở món Chơi, câu q1, câu q5, từ `cactus`, và bài sáu.

#### group explore_salty_plants
label.en: In salty mud
label.vi: Trong bùn nước mặn
color: nau_dat
sentence.en: Mangrove trees grow in salty mud.
sentence.vi: Cây đước mọc trong bùn nước mặn.
fact.en: The sea flows in and out every day.
fact.vi: Mỗi ngày, nước biển tràn vào rồi lại rút ra.
> Đã kiểm SK-111 (NOAA Ocean Service) Rừng ngập mặn ngập theo thuỷ triều; triều lên xuống mỗi ngày. Nguồn (đã mở 25/11): NOAA Ocean Service, "What is a mangrove forest?", https://oceanservice.noaa.gov/facts/mangroves.html ("…the daily rise and fall of tides, which means that most mangroves get flooded at least twice per day."); NOAA Ocean Service, "What are tides?", https://oceanservice.noaa.gov/facts/tides.html ("…the ocean waters will regularly rise and fall along our shores.").
> `fact` mang ý của ví dụ một ("the sea comes in and goes out"): câu w2 bài 4 *Những nơi sống trên Trái Đất* ("The sea comes into the mangrove forest.") và `fact` ô Fiddler crab bài đó ("At high tide, …") cần (ngoại lệ luật 4). Không nói "hai lần mỗi ngày": có nơi ở Việt Nam triều lên xuống một lần mỗi ngày. Luật 7: ảnh rừng đước lúc nước ròng, không thấy nước tràn vào.
image.brief: Dùng lại hình `explore_mangrove` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`. Từ khoá tìm ảnh (EN): mangrove forest roots mud Vietnam
image.alt.en: Mangrove trees in the mud
image.alt.vi: Rừng cây đước trên bùn
examples.1.en: the sea comes in and goes out
examples.1.vi: nước biển lên rồi lại rút
examples.2.en: strong roots hold the mud
examples.2.vi: rễ chắc giữ chặt bùn
examples.3.en: fish hide between the roots
examples.3.vi: cá trốn giữa đám rễ
> [CẦN KIỂM] Cây đước sống được trong nước mặn, rễ chống giữ bùn; nước triều lên xuống mỗi ngày.

#### group explore_shade_plants
label.en: In the shade
label.vi: Chỗ râm mát
color: gi_dong
sentence.en: Ferns like shady, damp places.
sentence.vi: Dương xỉ thích chỗ râm và ẩm.
fact.en: Ferns are older than the dinosaurs.
fact.vi: Dương xỉ còn có từ trước cả khủng long.
> [CẦN KIỂM] Dương xỉ xuất hiện khoảng ba trăm năm mươi triệu năm trước, trước khủng long (khoảng hai trăm ba mươi triệu năm trước). Nguồn (đã mở 25/11): Geoscience Australia, "Ferns" (PDF), https://www.ga.gov.au/__data/assets/pdf_file/0006/189663/Algae-to-Zooxanthellae-Life-in-the-rock-record-Ferns_26.pdf ("Ferns first appeared in the fossil record during the early Carboniferous about 350 million years ago…"); University of Melbourne, "Tree ferns are older than dinosaurs", https://findanexpert.unimelb.edu.au/news/12942-tree-ferns-are-older-than-dinosaurs.-and-that's-not-even-the-most-interesting-thing-about-them ("…pre-dating dinosaurs."). Mốc năm chỉ ở dòng ghi chú này, không ở chữ bé nghe. SK-111 giữ cờ: dòng số liệu (mốc triệu năm); nguồn đỡ, chờ người kiểm.
> Ảnh rừng dương xỉ là ảnh của chủ đề *Khủng long* (`q2_ferns`), nên câu hợp ảnh. Câu không có con số.
image.brief: Dùng lại hình `q2_ferns` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): tree fern forest wide view Vietnam national park
image.alt.en: A forest full of ferns
image.alt.vi: Khu rừng nhiều dương xỉ
examples.1.en: under tall trees
examples.1.vi: dưới tán cây cao
examples.2.en: near a cool stream
examples.2.vi: gần bờ suối mát
examples.3.en: moss grows here, too
examples.3.vi: rêu cũng mọc ở đây

### new_words
id: c7f01d84-324e-4745-9ed4-53a673b307ba
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: dry, wet

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 28–29/11, nháp AI; chế độ từng giỏ một): hai giỏ "In water" · "Mọc trong nước" (bèo tây, cây lúa) và "On land" · "Mọc trên cạn" (xương rồng, dương xỉ). Bốn thẻ. Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> **Nhóm `limit` cũ "Not in water" thành giỏ thật**, như bài bốn: ý chính ba ("mỗi loài cây cần một nơi sống khác nhau") và `plants_grow_anywhere` nằm ở ranh giới trong nước / trên cạn. Ba nhóm `required` cũ (ao, ruộng lúa, bùn nước mặn) đều là chỗ ngập nước: gộp thành một giỏ, vì mỗi nhóm chỉ có một hai cây và ảnh ô Học của ao, bùn mặn trùng hẳn ảnh thẻ (hoa sen, cây đước). **Không còn món bẫy** (SK-071 Quyết định 2). Lệch luật "mỗi nhóm `required` một giỏ" (PM chốt qua đêm, Duy xem lại).
> Bỏ thẻ hoa sen (ảnh sen thành ảnh giỏ), cây đước (bùn nước mặn ngập theo triều, không hợp hẳn "trong nước" hay "trên cạn" cho bé năm tuổi) và cây tre (ảnh tre thành ảnh giỏ "trên cạn"). Dương xỉ vẫn là thẻ khó nhất: thích chỗ ẩm nhưng không mọc trong nước; bé chạm nhầm ở giỏ một thì nghe `feedback` gợi nhớ ô Học "In the shade". Ý ba nơi ngập nước (ao, ruộng, bùn mặn) còn ở ô Học và câu q3 (cây đước mọc ở bùn nước mặn).
> Thứ tự giỏ: "Mọc trong nước" trước (thấy mặt nước quanh cây trong ảnh), "Mọc trên cạn" là giỏ cuối.
> Ảnh giỏ: "Mọc trong nước" là ảnh hoa sen của ô Học "In a pond" (thẻ hoa sen bỏ, nên không thêm chỗ dùng). "Mọc trên cạn" không lấy được ảnh ô Học (xương rồng, dương xỉ đều là thẻ cùng loài): dùng ảnh bụi tre, trước là thẻ của bài này (thẻ thành giỏ, không thêm chỗ dùng). Tre khác loài và khác dáng với xương rồng, dương xỉ.

### tray
id: 44ebcf85-5abb-4a8f-943a-a0e7049eac12
type: sort_into_groups
version: 1
prompt.en: Put each plant in its basket.
prompt.vi: Em xếp mỗi cây vào đúng giỏ nhé.
messages.start.en: Does this plant grow in water?
messages.start.vi: Cây này có mọc trong nước không nhỉ?
messages.done.en: Great! Each plant needs its own habitat.
messages.done.vi: Tuyệt! Mỗi loài cây cần một nơi sống riêng.
> `prompt` sáu từ, `start` sáu từ, `done` bảy từ (ý chính ba). Lời `balanced`, `has_limited` cũ bỏ (khay SK-072).

#### group tray_water
label.en: In water
label.vi: Mọc trong nước
color: cham
image.brief: Dùng lại hình `explore_pond_plants`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao

#### group tray_land
label.en: On land
label.vi: Mọc trên cạn
color: vang_hoe
image.brief: Dùng lại hình `bamboo_card` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): bamboo clump shoots Vietnam village
image.alt.en: A clump of green bamboo
image.alt.vi: Bụi tre xanh

#### item tray_cactus
label.en: Cactus
label.vi: Xương rồng
group: tray_land
image.brief: Dùng lại hình `explore_dry_plants`. Từ khoá tìm ảnh (EN): cactus on sand dunes Vietnam
image.alt.en: A cactus on the sand
image.alt.vi: Cây xương rồng trên cát
feedback.en: Look! Is there water around it?
feedback.vi: Em nhìn xem, quanh nó có nước không?

#### item tray_rice
label.en: Rice plants
label.vi: Cây lúa
group: tray_water
image.brief: [ảnh] Những khóm lúa non xanh mọc thẳng hàng trong ruộng còn ngập nước, chụp gần, thấy mặt nước giữa các khóm; không có người, không có máy, không có chữ. Từ khoá tìm ảnh (EN): young rice plants flooded paddy
image.alt.en: Young rice in a wet field
image.alt.vi: Lúa non trên ruộng nước
feedback.en: Look at the ground around it.
feedback.vi: Em nhìn mặt ruộng quanh nó nhé.
> Hình gốc, dùng lại ở câu q5 và từ `wet`. [CẦN KIỂM] Lúa nước mọc trên ruộng ngập; cũng có lúa nương trồng trên đất khô ở vùng núi. Thẻ ghi "Cây lúa", ảnh là lúa trên ruộng nước, nên giỏ "Mọc trong nước" đúng với ảnh; không câu nào nói "lúa nào cũng cần ngập nước".

#### item tray_fern
label.en: Fern
label.vi: Cây dương xỉ
group: tray_land
image.brief: Dùng lại hình `fern` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): fern plant close up forest floor
image.alt.en: A fern
image.alt.vi: Cây dương xỉ
feedback.en: Where did you see ferns today?
feedback.vi: Em nhớ lại xem, hôm nay em thấy dương xỉ ở đâu?

#### item tray_hyacinth
label.en: Water hyacinth
label.vi: Bèo tây
group: tray_water
image.brief: [ảnh] Một đám bèo tây (lục bình) xanh có hoa tím nổi trên mặt ao hoặc kênh, chụp gần, ảnh ngang; không có người, không có thuyền, không có chữ. Từ khoá tìm ảnh (EN): water hyacinth floating purple flowers
image.alt.en: Water hyacinth on the water
image.alt.vi: Bèo tây nổi trên mặt nước
feedback.en: Look! What is under its leaves?
feedback.vi: Em nhìn xem, dưới lá của nó là gì?
> `feedback` sáu từ EN, chỉ chỗ cần nhìn (mặt nước, mặt ruộng quanh cây) hoặc gợi nhớ ô Học (dương xỉ ở chỗ râm), không gọi tên giỏ.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q5 ba lựa chọn; q3 hai lựa chọn), `true_false` (q2, q6), `order_sequence` (q4).

### q1
id: 93e86a41-d741-4a66-a174-9a08d27cb894
format: single_choice
version: 1
dok: 1
prompt.en: Which plant grows in a pond?
prompt.vi: Cây nào mọc ở ao?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for leaves that float.
hint.vi: Em tìm cây có lá nổi trên mặt nước nhé.
explanation_correct.en: Yes! Lotus roots grow in the pond mud.
explanation_correct.vi: Đúng rồi! Rễ sen cắm sâu trong bùn ao.
explanation_wrong.en: The answer is the lotus. Its leaves float.
explanation_wrong.vi: Đáp án là hoa sen. Lá sen nổi trên mặt nước.
> dựa trên ô In a pond

#### option q1_cactus
correct: false
feedback.en: A cactus grows in dry sand.
feedback.vi: Xương rồng mọc trên cát khô.
label.en: cactus
label.vi: xương rồng
image.brief: Dùng lại hình `explore_dry_plants`. Từ khoá tìm ảnh (EN): cactus on sand dunes Vietnam
image.alt.en: A cactus on the sand
image.alt.vi: Cây xương rồng trên cát

#### option q1_lotus
correct: true
label.en: lotus
label.vi: hoa sen
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A pink lotus flower in bloom
image.alt.vi: Bông sen hồng đang nở

#### option q1_fern
correct: false
feedback.en: A fern grows in damp shade.
feedback.vi: Dương xỉ mọc ở chỗ râm, ẩm.
label.en: fern
label.vi: dương xỉ
image.brief: Dùng lại hình `fern` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): fern plant close up forest floor
image.alt.en: A fern
image.alt.vi: Cây dương xỉ
> Hoa sen bé đã gặp nhiều lần; xương rồng, dương xỉ bé vừa gặp ở Học và kệ Chơi hôm nay, nên đáp án không là "hình quen duy nhất" theo cách gây lối tắt: cả ba bé đều đã thấy hôm nay.

### q2
id: f94b7d91-e5c2-4a9f-9960-5f98dc60fd1e
format: true_false
version: 1
dok: 1
prompt.en: A cactus needs lots of water.
prompt.vi: Cây xương rồng cần thật nhiều nước.
image.brief: [ảnh] Cận cảnh một cây xương rồng nhỏ trồng trong chậu đất nung, nền trơn; không có cát, không có bình tưới, không có chữ, không có người. Từ khoá tìm ảnh (EN): small cactus clay pot close up
image.alt.en: A small cactus in a pot
image.alt.vi: Cây xương rồng nhỏ trong chậu
answer: false
hint.en: Remember the cactus on the sand.
hint.vi: Em nhớ lại cây xương rồng trên cát nhé.
explanation_correct.en: A cactus keeps water inside. It needs little.
explanation_correct.vi: Xương rồng giữ nước trong thân. Xương rồng cần ít nước.
explanation_wrong.en: This is false. A cactus keeps water inside.
explanation_wrong.vi: Câu này sai. Xương rồng giữ nước trong thân.
feedback_true.en: A cactus grows where it rarely rains.
feedback_true.vi: Xương rồng mọc ở nơi rất ít mưa.
> dựa trên ô On sand hills
> Hình câu hỏi là xương rồng trong chậu, không phải ảnh xương rồng trên đồi cát của ô Học (cát khô là bằng chứng của đáp án).

### q3
id: c2cbc405-a9fb-458f-9a2b-70a71abe271b
format: single_choice
version: 1
dok: 1
prompt.en: What does a plant need to grow?
prompt.vi: Cây cần gì để lớn?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Remember what young plants need.
hint.vi: Em nhớ lại cây non cần gì nhé.
explanation_correct.en: Yes! Plants need sunlight to grow.
explanation_correct.vi: Đúng rồi! Cây cần ánh nắng để lớn.
explanation_wrong.en: The answer is sunlight. Plants use it to grow.
explanation_wrong.vi: Đáp án là ánh nắng. Cây dùng ánh sáng để lớn lên.
> dựa trên ô In a pond (`fact`: hoa sen cần nắng để lớn) và ô On sand hills ("sunny sand"); ý "cây cần nước, ánh sáng, không khí" đã học ở bài vat-song-hay-khong-song, ô Plants
> Gợi ý đổi (SK-161): bản cũ liệt kê cả ba thứ cây cần, gần như nói đáp án.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #2 bài 5 · q3): câu cũ "Which plant grows in salty mud?" (cây đước; ý một, đã hỏi năm lần) đổi sang ý hai (cây cần nước, ánh sáng, không khí), ý duy nhất của chủ đề chưa có câu nào hỏi. Giữ ô q3, `single_choice`, DOK 1 (nhớ lại ý chính hai), hai lựa chọn. Gợi ý nhắc ba thứ cây cần, không nói thứ nào trong hình; bé vẫn phải nối "ánh sáng" với ảnh Mặt Trời. Lựa chọn sai là chai nhựa (vật không sống, bé đã gặp ở bài ba). Ý "đước mọc trong bùn mặn" còn ở ô Học "Salty mud" và ở câu q4 *Những nơi sống trên Trái Đất* bài bốn. Đổi cả câu; khoá mới `q3_sun`, `q3_bottle`; bỏ `q3_mangrove`, `q3_bamboo`, `q3_lotus` (dùng lại ảnh, không chỗ nào trỏ khoá của bài này).

#### option q3_sun
correct: true
label.en: sunlight
label.vi: ánh nắng
image.brief: Dùng lại hình `q1` ở bài `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat`. Từ khoá tìm ảnh (EN): bright sun blue sky
image.alt.en: The bright sun in the sky
image.alt.vi: Mặt Trời chói sáng trên trời

#### option q3_bottle
correct: false
feedback.en: A bottle is not alive. Plants grow without it.
feedback.vi: Cái chai không phải vật sống. Cây lớn mà không cần chai.
label.en: plastic bottle
label.vi: chai nhựa
image.brief: Dùng lại hình `q4_bottle` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): plastic water bottle no label
image.alt.en: A bottle of water
image.alt.vi: Chai nước

### q4
id: 5daadf75-3058-4c09-b186-2fb807af5284
format: order_sequence
version: 1
dok: 2
prompt.en: Tap from dry to wet.
prompt.vi: Em chạm từ nơi khô tới nơi ướt.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_dunes, q4_ferns, q4_pond
hint.en: Start with the dry sand.
hint.vi: Em bắt đầu từ đồi cát khô nhé.
explanation_correct.en: Yes! Plants grow in dry and wet places.
explanation_correct.vi: Đúng rồi! Cây mọc được ở cả nơi khô lẫn nơi ướt.
explanation_wrong.en: The order is sand, shady forest, then pond.
explanation_wrong.vi: Thứ tự là đồi cát, rừng râm mát, rồi cái ao.
> dựa trên ô On sand hills, ô In the shade và ô In a pond
> DOK 2: so sánh ba nơi sống theo lượng nước, không theo nóng lạnh. Thẻ trong file không theo thứ tự đúng. Ba cảnh cùng cắt vuông, cùng cỡ.

#### item q4_pond
label.en: pond
label.vi: cái ao
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê

#### item q4_dunes
label.en: sand hills
label.vi: đồi cát
image.brief: Dùng lại hình `q4_dunes` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`. Từ khoá tìm ảnh (EN): sand dunes Mui Ne Vietnam
image.alt.en: Sand hills on a sunny day
image.alt.vi: Đồi cát dưới nắng

#### item q4_ferns
label.en: shady forest
label.vi: rừng râm mát
image.brief: Dùng lại hình `q2_ferns` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): tree fern forest wide view Vietnam national park
image.alt.en: A forest full of ferns
image.alt.vi: Khu rừng nhiều dương xỉ

### q5
id: c261c7f8-c964-45b0-9ae2-5eece5af7084
format: single_choice
version: 1
dok: 2
prompt.en: Which plant likes shade?
prompt.vi: Cây nào thích chỗ râm?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of the cool forest floor.
hint.vi: Em nghĩ tới nền rừng mát rượi nhé.
explanation_correct.en: Yes! Ferns grow well in cool, damp shade.
explanation_correct.vi: Đúng rồi! Dương xỉ mọc tốt ở chỗ râm, mát và ẩm.
explanation_wrong.en: The answer is the fern. It grows under tall trees.
explanation_wrong.vi: Đáp án là cây dương xỉ. Dương xỉ mọc dưới tán cây cao.
> dựa trên ô In the shade
> DOK 2: phân loại ba cây theo nhu cầu ánh sáng. Lúa và xương rồng đều cần nắng; bé phải nhớ cây nào thích bóng râm.

#### option q5_rice
correct: false
feedback.en: Rice likes sunny, wet fields.
feedback.vi: Lúa thích ruộng nước nhiều nắng.
label.en: rice plants
label.vi: cây lúa
image.brief: Dùng lại hình `tray_rice`. Từ khoá tìm ảnh (EN): young rice plants flooded paddy
image.alt.en: Young rice in a wet field
image.alt.vi: Lúa non trên ruộng nước

#### option q5_cactus
correct: false
feedback.en: A cactus likes hot, bright sun.
feedback.vi: Xương rồng thích nắng gắt.
label.en: cactus
label.vi: xương rồng
image.brief: Dùng lại hình `explore_dry_plants`. Từ khoá tìm ảnh (EN): cactus on sand dunes Vietnam
image.alt.en: A cactus on the sand
image.alt.vi: Cây xương rồng trên cát

#### option q5_fern
correct: true
label.en: fern
label.vi: dương xỉ
image.brief: Dùng lại hình `fern` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): fern plant close up forest floor
image.alt.en: A fern
image.alt.vi: Cây dương xỉ

### q6
id: c72cc717-3557-4799-aaa9-e85517289819
format: true_false
version: 1
dok: 2
misconception: plants_grow_anywhere
prompt.en: A lotus can grow in dry sand.
prompt.vi: Hoa sen mọc được trên cát khô.
image.brief: Dùng lại hình `q4_dunes` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`. Từ khoá tìm ảnh (EN): sand dunes Mui Ne Vietnam
image.alt.en: Sand hills on a sunny day
image.alt.vi: Đồi cát dưới nắng
answer: false
hint.en: Remember the lotus on the pond.
hint.vi: Em nhớ lại hoa sen ở trên ao nhé.
explanation_correct.en: A lotus needs a pond. Sand is too dry.
explanation_correct.vi: Sen cần ao nước. Cát thì quá khô.
explanation_wrong.en: This is false. A lotus roots in pond mud.
explanation_wrong.vi: Câu này sai. Rễ sen cắm trong bùn ao.
feedback_true.en: A lotus needs water and mud to grow.
feedback_true.vi: Sen cần nước và bùn để lớn lên.
> dựa trên ô In a pond và ô On sand hills (cát khô)
> Câu misconception (`plants_grow_anywhere`): bé nghĩ "cây nào cũng mọc được ở mọi nơi" sẽ chạm ngón cái lên. DOK 2: áp nhu cầu của sen vào một nơi sống khác hẳn. Hình là đồi cát (nơi được nói tới), không phải ảnh sen trên ao (bằng chứng của đáp án). Đáp án Sai, giải thích khi đúng không mở đầu bằng "Yes!".

## Từ vựng

### dry
id: 68a5c3b4-cff0-4056-931f-0f1c3cfb8a31
tier: core
term.en: dry
term.vi: khô
example.en: Sand hills are dry and sunny.
example.vi: Đồi cát khô và nhiều nắng.
image.brief: Dùng lại hình `q4_dunes` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`. Từ khoá tìm ảnh (EN): sand dunes Mui Ne Vietnam
image.alt.en: Sand hills on a sunny day
image.alt.vi: Đồi cát dưới nắng

### wet
id: ac45435e-251a-4b44-ab8a-7224d5315e36
tier: core
term.en: wet
term.vi: ướt
example.en: Rice grows in wet fields.
example.vi: Lúa mọc trên ruộng ướt.
image.brief: Dùng lại hình `tray_rice`. Từ khoá tìm ảnh (EN): young rice plants flooded paddy
image.alt.en: Young rice in a wet field
image.alt.vi: Lúa non trên ruộng nước

### shade
id: 6eb668ab-9c98-49c8-b840-05627f779c28
tier: extra
term.en: shade
term.vi: bóng râm
example.en: Ferns grow in the shade.
example.vi: Dương xỉ mọc trong bóng râm.
image.brief: Dùng lại hình `q2_ferns` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): tree fern forest wide view Vietnam national park
image.alt.en: A forest full of ferns
image.alt.vi: Khu rừng nhiều dương xỉ

### cactus
id: 4afb1af1-65c0-4dd7-9fba-44bba6af7d3f
tier: extra
term.en: cactus
term.vi: cây xương rồng
example.en: A cactus has sharp spines.
example.vi: Cây xương rồng có gai nhọn.
image.brief: Dùng lại hình `explore_dry_plants`. Từ khoá tìm ảnh (EN): cactus on sand dunes Vietnam
image.alt.en: A cactus on the sand
image.alt.vi: Cây xương rồng trên cát

## Thưởng

### lotus_card
id: ca0474d6-1962-4fc1-8e3e-52313f576db6
set: living_things
rarity: common
name.en: Lotus
name.vi: Hoa sen
tag.en: A flower of the pond
tag.vi: Loài hoa của đầm ao
fact.en: Water rolls off a lotus leaf in drops.
fact.vi: Nước lăn trên lá sen thành từng giọt tròn.
image.brief: [ảnh] Một lá sen xanh to có vài giọt nước tròn lấp lánh đọng trên mặt lá, chụp gần, ảnh vuông được; không có người, không có chữ. Từ khoá tìm ảnh (EN): water drops on lotus leaf
image.alt.en: Water drops on a lotus leaf
image.alt.vi: Giọt nước trên lá sen
> [CẦN KIỂM] Mặt lá sen không thấm nước, nước đọng thành giọt tròn rồi lăn đi.

## Ghi chú cho hoạ sĩ

- **Loại hình:** toàn ảnh chụp thật. Ảnh mới chọn ảnh ngang (thẻ ba lựa chọn 5:2), trừ ảnh câu q2 và thẻ thưởng.
- **Ảnh cần tìm (năm):** xương rồng trên đồi cát (Học); khóm lúa non trên ruộng ngập; bèo tây có hoa; xương rồng nhỏ trong chậu (q2); lá sen có giọt nước (thẻ).
- **Ảnh khó:** xương rồng mọc hoang trên đồi cát Việt Nam có giấy phép (nếu không có, ảnh xương rồng trên cát nơi khác, không thấy chữ, biển, người; báo lại để biên tập bỏ chữ "Ninh Thuận" ở ghi chú).
- **q4 (`order_sequence`):** đồi cát, rừng dương xỉ, ao cùng cắt vuông.
- **Dùng lại:** bài một (`bamboo_card`), bài ba (`tray_stick`), bài bốn (`explore_mangrove`, `q4_dunes`); chủ đề *Gọi tên và nhóm động vật* (`w1`, `w1_lotus`, `explore_wild`, `tray_perch`, `q1` ao làng); *Khủng long* (`tray_fern`, `q2_ferns`).
- **Màu:** Học: ở ao `cham`, đồi cát `vang_hoe`, bùn nước mặn `nau_dat`, chỗ râm `gi_dong`. Giỏ: mọc trong nước `cham`, mọc trên cạn `vang_hoe`.
- **Màn giỏ (SK-071 bước 2):** giỏ "In water" là hoa sen trên mặt ao của ô Học (thẻ: bèo tây, cây lúa); giỏ "On land" là bụi tre có măng (thẻ: xương rồng, dương xỉ). Ảnh giỏ khung vuông `tray_item`: sen phải thấy mặt nước; tre phải thấy gốc tre trên đất. Không ảnh mới.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `w1_lotus` hoa sen | ô Học, giỏ "In water", q1_lotus, q3_lotus | 4 (trước khi đổi cũng 4: thẻ thành giỏ; SK-077) |
  | `bamboo_card` bụi tre (bài một) | giỏ "On land", q3_bamboo | 2 |
  | `tray_hyacinth` bèo tây | thẻ | 1 |
  | `tray_rice` lúa non | thẻ, q5_rice, từ `wet` | 3 |
  | `explore_dry_plants` xương rồng | ô Học, thẻ, q1_cactus, q5_cactus, từ `cactus` | 5 (quá luật 7 từ trước; SK-077) |
  | `tray_fern` dương xỉ | thẻ, q1_fern, q5_fern | 3 |
  | `explore_mangrove` rừng đước (bài bốn) | ô Học, w2 hoặc chỗ dùng lại khác (q3 nay chỉ còn `q3_sun`, `q3_bottle`; SK-180 bỏ khoá `q3_mangrove`) | 2 |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (dry, wet). Chơi `sort_into_groups` (SK-071 bước 2): hai giỏ (`tray_water`, `tray_land`), bốn thẻ, không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Đúng). Quiz `single_choice` (q1, q3, q5), `true_false` (q2 Sai, q6 Sai), `order_sequence` (q4). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`plants_grow_anywhere`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn và thẻ xếp thứ tự). q4 thứ tự đúng: đồi cát, rừng râm mát, ao.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "In water" mở; chạm Cây dương xỉ → thẻ về kệ, đọc `feedback` ("Where did you see ferns today?"); chạm Bèo tây, Cây lúa → giỏ đóng, giỏ "On land" mở; chạm Xương rồng, Cây dương xỉ → `done` và mũi tên sang Quiz.
- **Từ EN có thể ngoài Starters/Movers:** habitat, cactus, fern, mangrove, water hyacinth, lotus, shade, damp, salty, spines, moss.
