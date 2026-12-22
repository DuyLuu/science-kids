---
id: 2701ecdf-b49c-4118-825c-238647c98758
topic: lon-len
slug: con-vat-de-trung
order: 3
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Animals that lay eggs
vi: Con vật đẻ trứng
> Giữ đúng tên ở `content/syllabus.json` (key `new-life`, bài số ba, `extension: true`).

## Mục tiêu
en: I can order a hen's life cycle.
vi: Em xếp được vòng đời của con gà.
> Trạng thái: **nháp do AI soạn, chưa duyệt; soi Explorer lô E3 (SK-163, 11/12).** Ticket gốc SK-053.
> Ticket ghi "I can put the life cycle of a hen in order." (mười một từ); rút còn bảy từ. Câu VI giữ đúng ticket.
> Bài mở rộng (`extension: true`, SK-053 quyết định 3): ý lấy từ Oak Y2 *New life* L3 (vòng đời gà, trứng nở ra con non nhỏ), không gắn slug Oak. Không chép câu, hình, ví dụ của sườn.
> Ranh giới (SK-053): *Gọi tên và nhóm động vật* bài 3 đã dạy "chim đẻ trứng, phần lớn bò sát cũng vậy", rùa đẻ trứng trong cát; bài 4 cá, ếch đẻ trứng trong nước. Bài này nhắc lại ở Khởi động w1 và ô Lay eggs; phần mới là **nở ra, con non nhỏ, lớn lên rồi lại đẻ trứng**. Không dùng lại câu q4 "How does a hen grow? Tap in order." (trứng, gà con, gà mái) của bài 3 chủ đề đó: câu xếp thứ tự ở đây là con vịt.
> Cá chỉ nói "nhiều loài cá đẻ trứng" (SK-053). Không trứng ăn ở nhà, không trứng có phôi, không ấp máy.

## Ý chính
1.en: Many animals lay eggs, like hens.
1.vi: Nhiều con vật đẻ trứng, như gà mái.
> SK-163 vòng 2 (X2, 11/12, K3): ý một và câu chính ô Lay eggs bỏ tên vịt, rùa, cá (hình ô chỉ có trứng trong ổ rơm). Vịt, rùa con vẫn có ở ô Ducklings và thẻ Chơi; ý "nhiều loài cá đẻ trứng" (ticket SK-053) còn ở bài *Gọi tên và nhóm động vật* bài 4 và Khởi động w1, không dạy lại ở đây. Chung đủ từ với ô Lay eggs (câu giống nhau).
2.en: A chick hatches from an egg.
2.vi: Gà con nở ra từ quả trứng.
3.en: Some chicks grow into hens.
3.vi: Có gà con lớn lên thành gà mái.
> K1–K16 (SK-163, 11/12): K1 ô đầu ổ trứng, câu chính một ý; K2 mỗi ô một ý; K3 "hatch" nghe ở ô Hatch có ảnh gà con chui khỏi vỏ; K4 không có ý bé không thấy; K5 mạch kể đẻ trứng, nở, lớn lên, vịt và rùa; K6 câu ≤ 8 từ, ý chính 3 và câu chính ô Grow up còn một động từ; K8, K9 ý chính ghép câu chính ô; K10 mọi câu có dòng dựa trên; K11 không phủ định ở prompt (q3 là câu sai bé bác); K12 hint chỉ dấu hiệu (q5 hỏi mai rùa); K13 một lý do; K14 = 0 ("hatch" đã học ở bài 2; chick, duckling là tên thấy được); K15 `fact` một ý; K16 không số. Ý "gà con lớn rồi lại đẻ trứng" (vòng) ở `done` của Chơi và ô Lay eggs.
> Lệch chữ "Bảng soạn": ý một thêm "many" trước "fish" · "nhiều loài" trước "cá" (ticket buộc chỉ nói "nhiều loài cá đẻ trứng"), vừa tám từ. Ý ba "The chick grows into a hen." · "Gà con lớn thành gà mái, lại đẻ trứng." viết thành một câu tám từ có "Some" · "Có gà con": giữ ý vòng (lớn lên **rồi** lại đẻ trứng) mà không nói gà con nào cũng thành gà mái (có con thành gà trống). Sửa theo tester N3, 19/11 (bản trước tách hai câu làm mất ý vòng).

## Khởi động

> Hai câu. w1 ôn *Gọi tên và nhóm động vật* bài 3 (chim đẻ trứng), theo SK-053; câu mới, khác "Which one lays eggs?" (bài 4 w1 của chủ đề đó). w2 ôn bài 2 hôm trước (nghé lớn thành trâu).

### w1
id: e402a7cb-34af-4aec-8f68-c049cf834c57
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/chim-va-bo-sat
> ôn bài goi-ten-va-nhom-dong-vat/chim-va-bo-sat, ô Eggs (chim đẻ trứng trong tổ; hình chim sẻ là thẻ Chơi của bài Hô hấp)
prompt.en: A sparrow lays eggs.
prompt.vi: Chim sẻ đẻ trứng.
image.brief: Dùng lại hình `tray_sparrow` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): Eurasian tree sparrow perched branch
image.alt.en: A sparrow on a branch
image.alt.vi: Chim sẻ đậu trên cành
answer: true
hint.en: Think of what birds do in a nest.
hint.vi: Em nghĩ xem chim làm gì trong tổ nhé.
explanation_correct.en: Yes! Birds lay eggs in their nests.
explanation_correct.vi: Đúng rồi! Chim đẻ trứng trong tổ.
explanation_wrong.en: This is true. Every bird lays eggs.
explanation_wrong.vi: Câu này đúng. Loài chim nào cũng đẻ trứng.
feedback_false.en: A sparrow is a bird. Birds lay eggs.
feedback_false.vi: Chim sẻ là chim. Chim đẻ trứng.
> [CẦN KIỂM] Mọi loài chim đều đẻ trứng; chim sẻ làm tổ, đẻ trứng trong tổ.

### w2
id: 60517ec0-004f-4382-a6bb-9b97e683b94e
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lon-len/con-vat-de-con
> ôn bài lon-len/con-vat-de-con, ô Milk (nghé bú trâu mẹ, câu chính "Babies drink milk and grow up.")
prompt.en: Which baby grows into a buffalo?
prompt.vi: Con non nào lớn lên thành con trâu?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what a buffalo mum looks like.
hint.vi: Em nghĩ xem trâu mẹ trông thế nào nhé.
explanation_correct.en: Yes! A calf grows into a buffalo.
explanation_correct.vi: Đúng rồi! Nghé lớn lên thành con trâu.
explanation_wrong.en: The answer is the calf, a baby buffalo.
explanation_wrong.vi: Đáp án là con nghé, tức trâu con.

#### option w2_calf
correct: true
label.en: calf
label.vi: con nghé
image.brief: Dùng lại hình `q3` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): water buffalo calf standing field
image.alt.en: A calf in a field
image.alt.vi: Con nghé trên đồng cỏ
> `alt` riêng ở chỗ này (`alt` gốc "A baby buffalo in a field" có chữ "buffalo" của câu hỏi); ảnh, key giữ như hình gốc. Không dùng `explore_calf` của bài 2 vì ảnh đó có cả trâu mẹ.

#### option w2_piglets
correct: false
feedback.en: Piglets grow into big pigs.
feedback.vi: Lợn con lớn lên thành lợn to.
label.en: piglets
label.vi: lợn con
image.brief: Dùng lại hình `explore_piglets` ở bài `lon-len/con-vat-de-con`. Từ khoá tìm ảnh (EN): piglets nursing sow
image.alt.en: Piglets drinking milk
image.alt.vi: Đàn lợn con đang bú

## Học

> Câu hỏi trục: How do animals that lay eggs start life? · Con vật đẻ trứng bắt đầu cuộc đời thế nào?
> Bốn ô: ổ trứng (ô nhắc lại "nhiều con vật đẻ trứng"), gà con nở ra, gà con lớn lên rồi gà mái lại đẻ trứng, vịt con và rùa con cũng nở từ trứng. Ô Hatch sửa trước `egg_hatches_adult` (ví dụ "the chick is tiny").
> SK-070 lô 3 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Ví dụ "the chick is tiny, not a hen" (ô Hatch; câu q6 `egg_hatches_adult`) **không chuyển vào `fact`** (Quyết định 26): bằng chứng là câu chính ô Hatch và ảnh gà con nhỏ trong vỏ trứng. Ý câu q2 ("gà con mổ vỏ chui ra", ví dụ một ô Hatch) nay ở `fact` ô Hatch (răng mổ vỏ trên mỏ) và ảnh. Ý "rùa biển con bò ra biển" (ví dụ hai ô Ducklings; câu w2 *Núi, sông và biển* bài 5) chuyển vào `fact` ô Ducklings. Gợi ý câu q5 ("Remember the eggs in the sand.") trước dựa vào ví dụ hai ô Lay eggs; nay dựa vào câu chính ô Lay eggs (rùa đẻ trứng), ảnh rùa con trên cát ở kệ Chơi và *Gọi tên và nhóm động vật* bài 3. Bảng hệ quả ở SK-070 mục "Content-editor lô 3".

### explore
id: c0c6c0f5-bd55-4e85-b11c-7db087bf51c7
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_lay
label.en: Lay eggs
label.vi: Đẻ trứng
color: nau_dat
sentence.en: Many animals lay eggs, like hens.
sentence.vi: Nhiều con vật đẻ trứng, như gà mái.
fact.en: Eggs sit in a soft nest of straw.
fact.vi: Trứng nằm trong ổ rơm mềm.
> SK-163 vòng 2 (X2, 11/12, K3): câu chính cũ "Hens, ducks, turtles and many fish lay eggs." và `fact` cũ (vịt đẻ buổi sáng) nói con vật mà hình ô (trứng trong ổ rơm) không có. Câu mới nói điều chung, `fact` mới nói điều thấy; hết cờ nguồn giờ đẻ của vịt (các dòng nguồn ngay dưới giữ làm lịch sử). Quiz không dựa vào `fact` này. Cần clip mới.
> Đã kiểm SK-111 (Poultry Extension, UGA Extension) Vịt nhà thường đẻ trứng vào sáng sớm. Nguồn (đã mở 26/11): University of Kentucky (J. Jacob), Poultry Extension trên extension.org, "Feeding Ducks", https://poultry.extension.org/articles/poultry-management/nutrition/feeding-ducks/ ("Ducks lay more than 95-98% of their eggs in the morning by 9 AM."); University of Georgia Cooperative Extension, "Managing ducks for eggs" (PDF), https://poultry.caes.uga.edu/content/dam/caes-subsite/poultry/documents/archived-poultry-tips/managing-ducks-for-eggs-mar-06.pdf ("Most duck eggs are laid before 7 a.m.").
> Câu chính tám từ nên `fact` bảy từ (chữ in mười lăm). Khác ý `fact` lô 2 #5 bài 3 ("Hens lay fewer eggs on short days."): con vịt, giờ đẻ. Không trứng ăn ở nhà (`_topic.md` An toàn). Luật 7: ảnh trứng trong ổ rơm, không thấy vịt.
image.brief: Dùng lại hình `explore_eggs` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): hen eggs straw nest
image.alt.en: Eggs in a nest of straw
image.alt.vi: Trứng trong ổ rơm
examples.1.en: ducks lay eggs near the pond
examples.1.vi: vịt đẻ trứng gần bờ ao
examples.2.en: sea turtles lay eggs in sand
examples.2.vi: rùa biển đẻ trứng trong cát
examples.3.en: many fish lay eggs in water
examples.3.vi: nhiều loài cá đẻ trứng trong nước
> Ô nhắc lại ý đã dạy ở *Gọi tên và nhóm động vật* bài 3, 4 (một câu Học, SK-053). Ví dụ khác ví dụ ô Eggs của bài đó ("a hen lays eggs in straw", "a turtle lays eggs in sand").
> [CẦN KIỂM] Rùa biển lên bờ đẻ trứng trong cát; nhiều loài cá (cá chép, cá rô) đẻ trứng trong nước.

#### group explore_hatch
label.en: Hatch
label.vi: Nở
color: vang_hoe
sentence.en: A chick hatches from an egg.
sentence.vi: Gà con nở ra từ quả trứng.
fact.en: Chicks use a tiny beak tooth to hatch.
fact.vi: Gà con có một chiếc răng nhỏ trên mỏ để phá vỏ trứng.
> Đã kiểm SK-111 (Virginia Tech, Mississippi State Extension) Gà con có "răng mổ vỏ" (egg tooth) ở đầu mỏ để phá vỏ khi nở, vài ngày sau thì rụng. Nguồn (đã mở 26/11): Virginia Tech, Virtual Farm, "Poultry development", https://sites.ext.vt.edu/virtualfarm/poultry/poultry_development.html ("The egg tooth makes the initial break in the shell." · "the egg tooth will dry and fall off."); Mississippi State University Extension, "Stages of Chick Embryo Development", https://extension.msstate.edu/agriculture/livestock/poultry/stages-chick-embryo-development ("The sharp horny structure on the upper beak (egg tooth) and the muscle on the back of the neck help cut the shell.").
> Mang ý ví dụ một ("the chick pecks the shell"; câu q2, DOK 1) kèm chi tiết bất ngờ (răng mổ vỏ). Gần ý `fact` lô 1 #1 bài 3 ("Chicks peck their way out of eggs."): khác chủ đề, thêm chi tiết mới. Không nói ý sửa câu q6 ("A small chick hatches from an egg."; Quyết định 26): "tiny" nói cái răng, không nói gà con. Không máu, không phôi. Luật 7: ảnh gà con đang chui ra, không thấy rõ răng.
image.brief: [ảnh] Một chú gà con đang chui ra từ quả trứng đã nứt, thấy đầu và một phần thân, lông còn ướt, vỏ trứng vỡ quanh; chụp gần trên rơm hay nền trơn; không máu, không tay người, không máy ấp có chữ, không chữ. Ảnh ngang có khoảng trống (khung vuông ô Học, khung 4:3 câu q2, thẻ từ 2:1). Từ khoá tìm ảnh (EN): chick hatching from egg; chicken egg hatching; chick breaking shell
image.alt.en: A chick coming out of its shell
image.alt.vi: Gà con đang chui ra khỏi vỏ trứng
examples.1.en: the chick pecks the shell
examples.1.vi: gà con mổ vỡ vỏ trứng
examples.2.en: its feathers are wet at first
examples.2.vi: lúc đầu lông còn ướt
examples.3.en: the chick is tiny, not a hen
examples.3.vi: gà con bé xíu, chưa phải gà mái
> Ví dụ ba sửa trước `egg_hatches_adult` (câu q6). Từ SK-070 lô 3 không còn được đọc và cố ý không vào `fact` (Quyết định 26; dòng `>` đầu mục Học).
> [CẦN KIỂM] Gà con tự mổ vỏ chui ra; lúc mới nở lông ướt, vài giờ sau khô và xốp.
> Ảnh thật (designer 19/11, SK-053 mục 10): gà con ướt đang chui ra khỏi vỏ giữa nhiều trứng và gà con vừa nở, trong lò ấp; không máu, không lộ phôi. Đã rà: chữ bé nghe không nói "gà mẹ ấp", "ổ rơm" hay nơi nở, chỉ nói gà con tự mổ vỏ; giữ chữ, giữ `alt`. Ảnh lệch dòng "không ấp máy" ở đầu bài (designer đã kiểm: không chữ, không logo); PM xem có chấp nhận không.
> Lượt 2 (19/11): phiên chính nhận cảnh lò ấp (tester B4); designer cắt khung ô Học vào một gà con ướt đang chui khỏi vỏ nứt (thấy mỏ, lông ướt), câu q2 có khung 4:3 riêng cùng cảnh, nên `alt` số ít "A chick coming out of its shell" và gợi ý q2 "Look at the shell and the beak." khớp. Thẻ từ `hatch` (2:1) còn lộ đầu một gà con khác ở mép phải; `alt` số ít vẫn đúng với con chính giữa. Không sửa chữ.

#### group explore_grow
label.en: Grow up
label.vi: Lớn lên
color: gi_dong
sentence.en: Some chicks grow into hens.
sentence.vi: Có gà con lớn lên thành gà mái.
fact.en: Chicks warm up under their mum.
fact.vi: Gà con chui vào dưới gà mẹ cho ấm.
> Đã kiểm SK-111 (Edgar 2016 Animals, USDA) Gà con nằm dưới gà mẹ để được ủ ấm. Nguồn (đã mở 26/11): Edgar và cộng sự (2016), *Animals* (University of Bristol), PubMed Central, https://pmc.ncbi.nlm.nih.gov/articles/PMC4730119/ ("One study found that day-old brooded chicks spent 60% of their time resting under the hen." · "Mother hens provide an important source of warmth and darkness for their chicks"); USDA, Farmers' Bulletin 1376 (tài liệu lưu trữ, Internet Archive), https://archive.org/download/CAT87203522/farmbul1376.pdf ("the weaklings can always find shelter and heat under her"). Đổi 26/11 (chốt nguồn): bỏ "wings" · "cánh" (hai nguồn nói "under the hen").
> Câu chính tám từ, `fact` sáu từ (chữ in mười bốn). Hợp ảnh (gà mẹ và gà con). Khác `fact` lô 1 #1 bài 1 ("A hen clucks to call chicks to food."): khác ý. Không chữ "fluffy", "feathers" của ví dụ một, hai.
image.brief: Dùng lại hình `explore_animals` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): hen with chicks pecking yard
image.alt.en: A hen and chicks looking for food
image.alt.vi: Gà mẹ và gà con tìm thức ăn
examples.1.en: fluffy chicks follow the hen
examples.1.vi: gà con lông tơ theo gà mẹ
examples.2.en: they grow feathers
examples.2.vi: gà con mọc lông vũ
examples.3.en: some chicks grow into roosters
examples.3.vi: có gà con lớn lên thành gà trống
> Ý chính ba và ý "vòng" của bài 1: gà con lớn thành gà mái, rồi lại đẻ trứng. "Some" ở câu chính và ví dụ ba ("some chicks grow into roosters") giữ cho đúng: không phải gà con nào cũng thành gà mái.

#### group explore_ducklings
label.en: Ducklings
label.vi: Vịt con
color: cham
sentence.en: Ducklings and baby turtles hatch, too.
sentence.vi: Vịt con, rùa con cũng nở ra từ trứng.
fact.en: Ducklings have fluffy feathers and flat beaks.
fact.vi: Vịt con có lông tơ và cái mỏ dẹt.
> K3: nhận lại (SK-164, phiên chính chốt 11/12): câu chính nói "baby turtles" mà hình ô là đàn vịt con. Giữ vì q5 (DOK 2) và Khởi động w1 bài 4 dựa vào câu này; rùa con có hình ngay trong bài ở giỏ Chơi "Hatches" (`tray_turtles`) và ở lựa chọn q5, tester SK-163 đã nhận (K3 nhẹ). Không đổi chữ; không clip mới.
> SK-163 vòng 2 (X2, 11/12, K3): `fact` cũ nói rùa con mà hình ô là đàn vịt con. Đổi sang điều thấy (lông tơ, mỏ dẹt), cũng là dấu hiệu q3 (hint "beak and feathers"). Câu chính giữ "Ducklings and baby turtles hatch, too." vì q5 (DOK 2) và Khởi động w1 bài 4 dựa vào đó; rùa còn được thấy ở thẻ Chơi `tray_turtles` (nợ K3 nhẹ của câu chính, giữ có lý do). **Việc cho Y (nui/05 w2):** ý "rùa con bò ra biển" không còn ở `fact` ô Ducklings; ô nguồn nay là thẻ Chơi rùa con (hình, nhãn, "crawl on"); sửa dòng `> ôn bài` `nui/05:88`, `:103` cho khớp.
> Đã kiểm SK-111 (NOAA Ocean Service, National Park Service) Rùa biển con nở trong cát rồi tự bò ra biển, không có rùa mẹ dẫn. Nguồn (đã mở 26/11): NOAA National Ocean Service, "How do baby sea turtles find the ocean?", https://oceanservice.noaa.gov/facts/turtle-hatch.html ("the mother turtle slowly drags herself back to the ocean" · "the turtles find their way to the ocean via the downward slope of the beach"); National Park Service, Cape Hatteras National Seashore, "Sea Turtles", https://www.nps.gov/caha/learn/nature/seaturtles.htm ("this majestic reptile slowly makes her way back to the ocean" · "The hatchlings use a combination of cues to find the ocean"). Ý "tự mình" suy từ hai trang: rùa mẹ về biển từ trước, rùa con tự tìm ra biển (cả đàn cùng đi), không có mẹ dẫn.
> Đổi 26/11 (tester lô 3, Nên sửa 4): bản trước "Baby sea turtles find the sea by themselves." chung năm trên tám từ với ví dụ hai. Câu mới chung hai chữ ("turtles", "the"); "ocean" là chữ của hai nguồn ("find their way to the ocean", "find the ocean"); "Little turtles" bám "baby turtles" của câu chính. Quyết định 30: "ocean" có thể ngoài Starters/Movers (một từ). EN tám từ, chữ in mười bốn. Nguồn giữ nguyên.
> Mang ý ví dụ hai ("baby sea turtles crawl to the sea"), mà câu w2 *Núi, sông và biển* bài 5 ("Baby sea turtles crawl to the sea.", DOK 1) cần, kèm chi tiết bất ngờ (không có mẹ dẫn). Nói tích cực ("tự mình"), không nói bị săn, không nói số trứng. Khác `fact` lô 0 #4 bài 5 ("Sea turtles swim very far across the sea.", "Sea turtles sleep underwater on the reef.") và lô 1 #2 bài 4 ("Sea turtles swim up to breathe air."). Luật 7: ảnh đàn vịt con, không có rùa (rùa ở kệ Chơi, câu q5).
image.brief: [ảnh] Một đàn vịt con lông tơ vàng (vịt nhà) đứng hay bơi gần nhau, chụp ngang tầm thấp thấy rõ cả đàn; không có vịt mẹ trong khung (hoặc chỉ thấy mép), không người, không hộp hay lồng có chữ, không chữ. Khác rõ ảnh gà con `w1_chick` (đàn nhiều con, mỏ dẹt). Ảnh ngang có khoảng trống (khung vuông ô Học, món Chơi, thẻ `order_sequence`; thẻ ba lựa chọn 5:2; thẻ hai lựa chọn 17:10 câu w2 bài 4; khung 4:3 câu q3; thẻ từ 2:1). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): ducklings; domestic ducklings group; yellow ducklings water
image.alt.en: A group of fluffy ducklings
image.alt.vi: Đàn vịt con lông tơ
examples.1.en: ducklings swim soon after hatching
examples.1.vi: vịt con nở ra chẳng bao lâu đã biết bơi
examples.2.en: baby sea turtles crawl to the sea
examples.2.vi: rùa biển con bò ra biển
examples.3.en: baby fish are very small
examples.3.vi: cá con nở ra bé xíu
> [CẦN KIỂM] Vịt con nở ra vài ngày đã biết bơi, đi theo mẹ; rùa biển con tự bò ra biển, không có mẹ chăm; cá con mới nở rất nhỏ.
> Ảnh thật (designer 19/11, SK-053 mục 3): đàn vịt con (vịt xiêm) lông vàng đầu nâu, chụp gần trong hộp, không có cỏ, không có nước. `alt` gốc "A group of fluffy ducklings" đúng, giữ. Đã rà mọi chỗ dùng ảnh này ở bài 3: không `alt` nào nhắc cỏ hay nước; ví dụ "ducklings swim soon after hatching" và câu ví dụ từ `duckling` ("The ducklings swim after their mum.") là ý chung, không tả ảnh. `alt` riêng ở bài 4 w2 đã bỏ "on the grass".

### new_words
id: 048f6fc3-6188-4fef-900f-0f84a990845c
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: egg, hatch

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): hai giỏ theo cách con non bắt đầu cuộc đời, "Hatches" · "Nở từ trứng" (gà con, rùa biển con, cá con) và "Drinks milk" · "Bú sữa" (mèo con, chó con mới sinh). *(29/11 chiều: tên giỏ rút gọn từ "Hatches from an egg"; thẻ chó con thay lợn con đang bú, cùng cảnh với ảnh giỏ.)* Năm thẻ, ba và hai. Thẻ sai không vào giỏ; xếp hết năm thẻ là xong.
> **Lệch luật "mỗi nhóm `required` một giỏ" (PM chốt qua đêm, Duy xem lại):** ba nhóm cũ "Baby bird / Baby turtle / Baby fish" mỗi nhóm gần như một con, tên giỏ gọi đúng tên thẻ (trái quy ước tên giỏ số sáu), và không có ảnh giỏ khác loài cho rùa con, cá con. Ý chính một, hai (nhiều con vật đẻ trứng, con non nở ra từ trứng) nằm ở ranh giới với nhóm `limit` cũ "Born, not hatched", nên nhóm đó **thành giỏ thật**. Ba loài trong giỏ trứng (chim, rùa, cá) vẫn giữ ý "nhiều loài đẻ trứng". Giỏ giống hệt bài 2 nhưng đảo thứ tự, đúng ý cũ "bài 2 và bài 3 dùng bẫy ngược nhau để bé so hai cách bắt đầu cuộc đời" (`_topic.md`).
> Ảnh giỏ "Hatches from an egg" là trứng vịt trong ổ (`q4_egg` của câu q4): ba ảnh ô Học hợp (ổ trứng gà, gà con chui ra, gà mẹ và gà con) đều là gà, cùng loài thẻ gà con; hai ảnh đầu đã dùng ba chỗ. Vì giỏ là trứng vịt, thẻ vịt con bỏ (cùng loài); vịt con vẫn ở ô Học, câu q1, q3, q4. Câu q4 nói sẵn "Start with the duck eggs", nên ảnh trứng vịt ở giỏ không lộ thứ tự. Ảnh giỏ "Drinks milk" là nghé bú trâu mẹ (`explore_calf` của bài 2): ô Học bài này không có ảnh bú sữa; khác loài với mèo con, lợn con.
> Thứ tự giỏ: "Hatches" trước (ý của bài, ảnh trứng dễ thấy); "Drinks milk" là giỏ cuối. Hai thẻ bé có thể chạm sai khi giỏ trứng đang mở là mèo con, chó con mới sinh: `feedback` gợi bé nghĩ tới con mẹ (ý bài 2).

### tray
id: faba73e2-c513-44c0-b0bb-703998fad02a
type: sort_into_groups
version: 1
prompt.en: Put each baby in its basket.
prompt.vi: Em xếp mỗi con non vào đúng giỏ nhé.
messages.start.en: Which babies came out of a shell?
messages.start.vi: Con non nào chui ra khỏi vỏ trứng nhỉ?
messages.done.en: Great! Many animals start life in an egg.
messages.done.vi: Tuyệt! Nhiều con vật bắt đầu cuộc đời trong quả trứng.
> `prompt` sáu từ, `start` sáu từ, `done` tám từ EN. `start` không nêu tên giỏ; nói cách nghĩ (vỏ trứng, như ô Học "Hatch"). `done` nói lại ý chính một bằng chữ "start life" của câu q5 ("Which baby starts in an egg, too?"). Lời `balanced`, `has_limited` cũ bỏ (khay SK-072).

#### group tray_hatch
label.en: Hatches
label.vi: Nở từ trứng
color: vang_hoe
image.brief: Dùng lại hình `q4_egg`. Từ khoá tìm ảnh (EN): duck eggs nest
image.alt.en: Duck eggs in a nest
image.alt.vi: Trứng vịt trong ổ

#### group tray_milk
label.en: Drinks milk
label.vi: Bú sữa
color: nau_dat
image.brief: Dùng lại hình `explore_calf` ở bài `lon-len/con-vat-de-con`. Từ khoá tìm ảnh (EN): water buffalo calf suckling
image.alt.en: A buffalo calf drinking milk
image.alt.vi: Nghé đang bú sữa
> Tên giỏ đúng chữ bài 2 (bé so được hai bài). Sửa 29/11 chiều (tester mục c): "Hatches from an egg" · "Nở ra từ trứng" (bốn từ EN) rút thành "Hatches" · "Nở từ trứng", như bài 2. Cần sinh lại clip nhãn giỏ EN và VI.

#### item tray_chick
label.en: Chick
label.vi: Gà con
group: tray_hatch
image.brief: Dùng lại hình `w1_chick` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): yellow chick standing ground side view
image.alt.en: A yellow chick
image.alt.vi: Gà con lông vàng
feedback.en: Look! Does it have a beak?
feedback.vi: Em nhìn xem, nó có mỏ không?

#### item tray_kitten
label.en: Kitten
label.vi: Mèo con
group: tray_milk
image.brief: Dùng lại hình `q4` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): kitten sitting floor looking up
image.alt.en: A kitten looking up
image.alt.vi: Mèo con ngẩng đầu nhìn lên
feedback.en: Think of its mum. Who feeds it?
feedback.vi: Em nghĩ tới mèo mẹ. Ai nuôi mèo con?

#### item tray_turtles
label.en: Baby sea turtles
label.vi: Rùa biển con
group: tray_hatch
image.brief: [ảnh] Vài chú rùa biển con mới nở bò trên cát về phía biển, chụp thấp gần mặt cát, thấy rõ mai nhỏ và chân chèo; không người, không tay, không biển báo, không chữ. Ảnh ngang có khoảng trống (món Chơi vuông, thẻ ba lựa chọn 5:2 câu q5). Từ khoá tìm ảnh (EN): sea turtle hatchlings beach; Chelonia mydas hatchlings; baby sea turtles crawling sand
image.alt.en: Baby turtles on the sand
image.alt.vi: Rùa con bò trên cát
feedback.en: Look at the sand they crawl on.
feedback.vi: Em nhìn bãi cát chúng đang bò nhé.
> Gọi "sea turtle" · "rùa biển" như *Những nơi sống trên Trái Đất* bài 5 (khác "turtle" · "con rùa" nước ngọt của chủ đề số một).
> Hình gốc; *Núi, sông và biển* bài 5 và Discoverer *Đại dương* bài 6 dùng lại khoá `tray_turtles`, nên khoá giữ (vẫn là thẻ).

#### item tray_puppies
label.en: Newborn puppies
label.vi: Chó con mới sinh
group: tray_milk
image.brief: Dùng lại hình `explore_born` ở bài `lon-len/vat-song-nao-cung-co-vong-doi`. Từ khoá tìm ảnh (EN): newborn puppies
image.alt.en: Tiny puppies with closed eyes
image.alt.vi: Những chú chó con nhỏ xíu, mắt nhắm
feedback.en: Their eyes are shut. Who feeds them?
feedback.vi: Mắt chúng còn nhắm. Ai nuôi chúng nhỉ?
> Sửa 29/11 chiều (tester "Lô nội dung 2" mục a): thẻ cũ `tray_piglets` (đàn lợn con đang bú) cùng cảnh bú sữa với ảnh giỏ "Drinks milk" (nghé bú trâu mẹ). Thẻ mới là đàn chó con mới sinh, mắt còn nhắm (ô Học bài 1, cùng thẻ bài 2): con non của thú, ảnh không thấy cảnh bú. Một chỗ trong bài này. Grep: khoá `tray_piglets` của bài này không chỗ nào trỏ. `feedback` bảy từ EN, không chữ của tên giỏ.

#### item tray_fry
label.en: Baby fish
label.vi: Cá con
group: tray_hatch
image.brief: [ảnh] Một đàn cá con nhỏ xíu bơi trong nước trong (ưu tiên cá chép con), chụp gần thấy rõ mắt và thân nhỏ; loài đẻ trứng, không phải loài cá đẻ con; không bể có nhãn hiệu, không tay, không chữ. Ảnh vuông hoặc ngang (món Chơi vuông). Từ khoá tìm ảnh (EN): carp fry; fish fry swimming; baby fish shoal
image.alt.en: Tiny baby fish in water
image.alt.vi: Đàn cá con nhỏ xíu dưới nước
feedback.en: Look! They swim like big fish.
feedback.vi: Em nhìn xem, chúng bơi giống cá lớn.
> Ảnh khó: cá con phải trông khác ảnh cá lớn và khác nòng nọc. Người chọn ảnh ghi loài; không có ảnh hợp lệ thì báo content-editor (phương án thay: bỏ nhóm Cá con, đổi thành nhóm Rắn con hay Cá sấu con nếu có ảnh nở từ trứng).
> [CẦN KIỂM] Loài trong ảnh đẻ trứng.
> Ảnh thật (designer 19/11, SK-053 mục 11): cá hồi vân con (*Oncorhynchus mykiss*, loài đẻ trứng) trong bể ương, không phải cá chép. Đã rà: chữ bé nghe chỉ nói "baby fish" · "cá con", không nhắc cá chép; giữ chữ, giữ `alt`. "Cá chép, cá rô" chỉ còn ở dòng `[CẦN KIỂM]` ô Lay eggs (ví dụ loài đẻ trứng, không gắn ảnh).
> `feedback` năm tới tám từ EN, chỉ chỗ cần nhìn (mỏ, bãi cát, cách bơi, bụng con mẹ) hay gợi nhớ, không chứa chữ của tên giỏ đúng ở EN lẫn VI ("hatch", "egg", "nở", "trứng", "ra", "từ"; "drink", "milk", "bú", "sữa"). Ba thẻ giỏ đầu không bao giờ bị từ chối (giỏ đầu mở trước); câu của chúng vẫn viết vì `validate` đòi.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q5; ba lựa chọn), `true_false` (q2 Đúng, q3 Sai, q6 Sai), `order_sequence` (q4, ba thẻ).
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.

### q1
id: bcf408aa-1689-4a8c-87fe-d554c3988e32
format: single_choice
version: 1
dok: 1
> dựa trên ô Ducklings (câu chính "Ducklings and baby turtles hatch, too.", hình đàn vịt con) và ô Hatch
prompt.en: Which baby hatched from an egg?
prompt.vi: Con non nào nở ra từ trứng?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of babies with feathers.
hint.vi: Em nghĩ tới con non có lông vũ nhé.
explanation_correct.en: Yes! Ducklings hatch from duck eggs.
explanation_correct.vi: Đúng rồi! Vịt con nở ra từ trứng vịt.
explanation_wrong.en: The answer is the ducklings. They hatched.
explanation_wrong.vi: Đáp án là đàn vịt con. Vịt con nở ra từ trứng.
> DOK 1: nhớ lại ô Ducklings. Hai lựa chọn sai là con non của động vật có vú, bé đã gặp ở bài 2 và chủ đề số một.

#### option q1_kitten
correct: false
feedback.en: A kitten drinks its mum's milk.
feedback.vi: Mèo con bú sữa mèo mẹ.
label.en: kitten
label.vi: mèo con
image.brief: Dùng lại hình `q4` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): kitten sitting floor looking up
image.alt.en: A kitten looking up
image.alt.vi: Mèo con ngẩng đầu nhìn lên

#### option q1_ducklings
correct: true
label.en: ducklings
label.vi: vịt con
image.brief: Dùng lại hình `explore_ducklings`. Từ khoá tìm ảnh (EN): ducklings
image.alt.en: A group of fluffy ducklings
image.alt.vi: Đàn vịt con lông tơ

#### option q1_calf
correct: false
feedback.en: A buffalo mum gives birth to a calf.
feedback.vi: Nghé do trâu mẹ đẻ ra.
label.en: calf
label.vi: con nghé
image.brief: Dùng lại hình `q3` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): water buffalo calf standing field
image.alt.en: A baby buffalo in a field
image.alt.vi: Nghé con trên đồng

### q2
id: 66e54ced-f53c-4d6d-a8fc-59680b822aee
format: true_false
version: 2
dok: 1
> dựa trên ô Hatch (`fact` "Chicks use a tiny beak tooth to hatch.", hình gà con chui khỏi vỏ)
prompt.en: A mother hen breaks the egg open.
prompt.vi: Gà mẹ mổ vỡ trứng cho gà con ra.
image.brief: Dùng lại hình `explore_hatch`. Từ khoá tìm ảnh (EN): chick hatching from egg
image.alt.en: A chick coming out of its shell
image.alt.vi: Gà con đang chui ra khỏi vỏ trứng
answer: false
hint.en: Look at the shell and the beak.
hint.vi: Em nhìn vỏ trứng và cái mỏ nhé.
explanation_correct.en: The chick breaks the shell with its beak.
explanation_correct.vi: Gà con tự mổ vỡ vỏ bằng mỏ.
explanation_wrong.en: This is false. The chick pecks it open.
explanation_wrong.vi: Câu này sai. Gà con tự mổ vỏ ra.
feedback_true.en: See the tiny beak beside the shell.
feedback_true.vi: Em xem cái mỏ nhỏ cạnh vỏ trứng.
> DOK 1: nhớ lại `fact` ô Hatch ("Chicks use a tiny beak tooth to hatch."; từ SK-070 lô 3 ví dụ một không còn được đọc) và ảnh gà con chui khỏi vỏ.

### q3
id: 62777e02-a57c-479a-8e12-8b337d323b3a
format: single_choice
version: 2
dok: 1
> dựa trên ô Ducklings and turtles (`fact` "Ducklings have fluffy feathers and flat beaks.")
prompt.en: Which bird has a flat beak?
prompt.vi: Con nào có cái mỏ dẹt?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look closely at each beak.
hint.vi: Em nhìn kỹ từng cái mỏ nhé.
explanation_correct.en: Yes! A flat beak scoops up food.
explanation_correct.vi: Đúng rồi! Mỏ dẹt giúp vịt xúc thức ăn.
explanation_wrong.en: The answer is the duck. Its beak is flat.
explanation_wrong.vi: Đáp án là con vịt. Mỏ vịt dẹt.
> DOK 1: nhìn hình mỏ và nhớ lại ô vịt con. SK-193: thay câu "Hens and ducks lay eggs" (trùng ý câu chính).

#### option q3_chick
correct: false
feedback.en: A chick has a small, pointed beak.
feedback.vi: Gà con có mỏ nhỏ và nhọn.
label.en: chick
label.vi: gà con
image.brief: Dùng lại hình `w1_chick` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): yellow chick
image.alt.en: Two yellow fluffy birds
image.alt.vi: Hai con chim lông vàng mịn

#### option q3_duck
correct: true
label.en: duck
label.vi: con vịt
image.brief: Dùng lại hình `w1_duck` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): duck standing grass
image.alt.en: A brown bird on the grass
image.alt.vi: Con chim nâu trên cỏ

#### option q3_sparrow
correct: false
feedback.en: A sparrow has a short, sharp beak.
feedback.vi: Chim sẻ có mỏ ngắn và nhọn.
label.en: sparrow
label.vi: chim sẻ
image.brief: Dùng lại hình `q6_sparrow` ở bài `goi-ten-va-nhom-dong-vat/co-the-cac-con-vat`. Từ khoá tìm ảnh (EN): sparrow
image.alt.en: A bird standing on a ledge
image.alt.vi: Con chim đậu trên bờ tường

### q4
id: 5180ac35-4cc4-4697-89dd-e438f9020a9a
format: order_sequence
version: 1
dok: 2
> dựa trên ô Ducklings (hình vịt con) và ô Lay eggs, Grow up (trứng, con non nở, con lớn); thẻ vịt lớn là hình mới ở câu này
prompt.en: Start with the duck eggs. Put them in order.
prompt.vi: Bắt đầu từ những quả trứng vịt. Em xếp theo thứ tự nhé.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_egg, q4_ducklings, q4_duck
hint.en: A grown duck is the biggest.
hint.vi: Vịt lớn là to nhất.
explanation_correct.en: Yes! Ducklings grow into ducks.
explanation_correct.vi: Đúng rồi! Vịt con lớn lên thành vịt.
explanation_wrong.en: The order is egg, ducklings, then duck.
explanation_wrong.vi: Thứ tự là trứng vịt, vịt con, rồi vịt lớn.
> DOK 2: xếp ba chặng của vịt, bắt đầu từ trứng. Khác câu q4 của *Gọi tên và nhóm động vật* bài 3 (trứng gà, gà con, gà mái): đổi sang vịt theo SK-053. Gợi ý chỉ nhắc một đầu. Thẻ trong file không theo thứ tự đúng.
> Ba thẻ là ảnh chụp (cùng kiểu).

#### item q4_duck
label.en: duck
label.vi: vịt lớn
image.brief: [ảnh] Một con vịt mái lông nâu đốm, mỏ vàng cam, chân cam, đang bước trên bờ ao nền cát; vài con vịt bơi mờ phía sau; không chữ, không người. Ảnh mới chỉ dùng ở câu này (19/11, thay hình `w1_duck` của *Gọi tên và nhóm động vật* bài 1 theo tester c3: lông nâu nối liền với vịt con lông vàng đầu nâu hơn vịt xám). Thẻ `order_sequence` vuông. Từ khoá tìm ảnh (EN): brown duck pond bank; female mallard walking; Anas platyrhynchos female
image.alt.en: A brown duck by the pond
image.alt.vi: Con vịt lông nâu bên bờ ao
> Ảnh là vịt trời mái (*Anas platyrhynchos*, tổ tiên vịt nhà), không cùng giống với vịt con (vịt xiêm) và trứng vịt; chữ chỉ nói "duck" · "vịt lớn", không nói cùng một con. `alt` cũ "A duck standing on the grass" · "Con vịt đứng trên bãi cỏ" lệch ảnh (bờ ao, nền cát).

#### item q4_egg
label.en: duck eggs
label.vi: trứng vịt
image.brief: [ảnh] Ba, bốn quả trứng vịt màu trắng hay xanh nhạt nằm trong ổ rơm hay trên nền trơn, chụp gần; trứng còn nguyên, không trứng vỡ, không trứng luộc, không tay, không số hay chữ viết trên trứng, không khay có nhãn. Ảnh vuông (thẻ `order_sequence`). Từ khoá tìm ảnh (EN): duck eggs nest; duck eggs straw; domestic duck eggs
image.alt.en: Duck eggs in a nest
image.alt.vi: Trứng vịt trong ổ

#### item q4_ducklings
label.en: ducklings
label.vi: vịt con
image.brief: [ảnh] Ảnh thật khác `explore_ducklings`: đàn vịt con lông tơ đứng trên cỏ, không người, không chữ ("Ducklings in the grass", CC BY 2.0). Từ khoá tìm ảnh (EN): ducklings grass
image.alt.en: Fluffy ducklings in the grass
image.alt.vi: Đàn vịt con lông tơ trên cỏ

### q5
id: 575c7086-e629-4da4-81dd-9e7f778daf31
format: single_choice
version: 1
dok: 2
> dựa trên ô Ducklings (câu chính "Ducklings and baby turtles hatch, too.") và thẻ Chơi rùa biển con (hình rùa con trên cát)
> version giữ 1 (SK-163): chỉ đổi lời hint.
prompt.en: Which baby starts in an egg, too?
prompt.vi: Còn con non nào nở ra từ trứng nữa?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for the baby with a shell.
hint.vi: Em tìm con non có cái mai nhé.
explanation_correct.en: Yes! Baby turtles hatch from eggs in sand.
explanation_correct.vi: Đúng rồi! Rùa con nở ra từ trứng trong cát.
explanation_wrong.en: The answer is the baby turtles. They hatched.
explanation_wrong.vi: Đáp án là rùa con. Rùa con nở ra từ trứng.
> DOK 2: xếp một con vật không phải chim (rùa) vào nhóm "nở từ trứng", so với hai con non bú sữa. `prompt.vi` hỏi "Còn con non nào … nữa?" cho khớp "too" của câu EN; bản trước "Con non nào cũng …" nghe như lời khẳng định mọi con non nở từ trứng (tester C1, 19/11). Đáp án là ảnh bé gặp ở kệ Chơi hôm nay; hai lựa chọn sai là ảnh bài 2 và chủ đề số một.

#### option q5_piglets
correct: false
feedback.en: A pig mum gives birth to piglets.
feedback.vi: Lợn con do lợn mẹ đẻ ra.
label.en: piglets
label.vi: lợn con
image.brief: Dùng lại hình `explore_piglets` ở bài `lon-len/con-vat-de-con`. Từ khoá tìm ảnh (EN): piglets nursing sow
image.alt.en: Piglets drinking milk
image.alt.vi: Đàn lợn con đang bú

#### option q5_turtles
correct: true
label.en: baby sea turtles
label.vi: rùa biển con
image.brief: Dùng lại hình `tray_turtles`. Từ khoá tìm ảnh (EN): sea turtle hatchlings beach
image.alt.en: Little turtles on the sand
image.alt.vi: Rùa con bò trên cát
> `alt.en` riêng 19/11 (tester c7): `alt` gốc "Baby turtles on the sand" có chữ "baby" của câu hỏi; `alt.vi` không có chữ "con non" của câu hỏi nên giữ. Ảnh, key giữ như hình gốc.

#### option q5_kitten
correct: false
feedback.en: A cat mum gives birth to kittens.
feedback.vi: Mèo con do mèo mẹ đẻ ra.
label.en: kitten
label.vi: mèo con
image.brief: Dùng lại hình `q4` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): kitten sitting floor looking up
image.alt.en: A kitten looking up
image.alt.vi: Mèo con ngẩng đầu nhìn lên

### q6
id: 17db6d74-5170-47ba-a810-b9f219c25f46
format: true_false
version: 2
dok: 2
misconception: egg_hatches_adult
> dựa trên ô Hatch (câu chính "A chick hatches from an egg.") và ô Grow up (câu chính "Some chicks grow into hens.")
prompt.en: This big hen was once a chick.
prompt.vi: Con gà mái to này từng là gà con.
image.brief: Dùng lại hình `explore_animals` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): hen with chicks pecking yard
image.alt.en: A hen and chicks looking for food
image.alt.vi: Gà mẹ và gà con tìm thức ăn
answer: true
hint.en: Think of what hatches from an egg.
hint.vi: Em nghĩ xem trứng nở ra con gì nhé.
explanation_correct.en: Yes! A tiny chick hatches, then grows.
explanation_correct.vi: Đúng rồi! Trứng nở ra gà con, rồi gà lớn dần.
explanation_wrong.en: This is true. Chicks grow into hens.
explanation_wrong.vi: Câu này đúng. Gà con lớn lên thành gà mái.
feedback_false.en: A hen starts small and grows bigger.
feedback_false.vi: Gà mái lúc đầu bé xíu, rồi lớn dần.
> Câu misconception (`egg_hatches_adult`), DOK 2: bé nghĩ trứng nở ra ngay gà mái to sẽ chạm Sai. Bé áp ô Hatch và ô Grow up.
> SK-193: đổi sang đáp án Đúng.

## Từ vựng

### egg
id: b7ba7420-0a9c-45b5-bd5c-9e1544801397
tier: core
term.en: egg
term.vi: quả trứng
example.en: A turtle lays its eggs in the sand.
example.vi: Rùa đẻ trứng trong cát.
image.brief: Dùng lại hình `explore_eggs` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): hen eggs straw nest
image.alt.en: Eggs in a nest of straw
image.alt.vi: Trứng trong ổ rơm
> Trùng có chủ ý: `egg` là từ `extra` ở *Gọi tên và nhóm động vật* bài 3; nâng lên `core` ở bài này (chặng đầu của vòng đời).

### hatch
id: 022bf879-91db-4295-8cda-7eb40f6a1e35
tier: core
term.en: hatch
term.vi: nở
example.en: The chick hatches from its egg.
example.vi: Gà con nở ra từ quả trứng.
image.brief: Dùng lại hình `explore_hatch`. Từ khoá tìm ảnh (EN): chick hatching from egg
image.alt.en: A chick coming out of its shell
image.alt.vi: Gà con đang chui ra khỏi vỏ trứng

### chick
id: 65eb0dc7-39bc-4cf4-961f-532a3677a875
tier: extra
term.en: chick
term.vi: gà con
example.en: A chick has soft yellow feathers.
example.vi: Gà con có bộ lông tơ vàng mềm.
image.brief: Dùng lại hình `w1_chick` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): yellow chick standing ground side view
image.alt.en: A yellow chick
image.alt.vi: Gà con lông vàng

### duckling
id: 79ae5323-2f7d-4c8a-ae67-eaaaef2c5da7
tier: extra
term.en: duckling
term.vi: vịt con
example.en: The ducklings swim after their mum.
example.vi: Đàn vịt con bơi theo vịt mẹ.
image.brief: Dùng lại hình `explore_ducklings`. Từ khoá tìm ảnh (EN): ducklings
image.alt.en: A group of fluffy ducklings
image.alt.vi: Đàn vịt con lông tơ

## Thưởng

### duck_card
id: b8b9e713-8159-448d-92f6-c3e4bf535349
set: life_cycles
rarity: common
name.en: Duck
name.vi: Con vịt
tag.en: Hatches, then swims
tag.vi: Nở ra là tập bơi
fact.en: A duck's feathers keep the water out.
fact.vi: Lông vịt không thấm nước.
image.brief: Dùng lại hình `w1_duck` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): duck standing pond bank
image.alt.en: A duck standing on the grass
image.alt.vi: Con vịt đứng trên bãi cỏ
> Bộ `set: life_cycles`. Không trùng thẻ đã có (`sea_turtle_card` ở *Những nơi sống trên Trái Đất* bài 5, nên không làm thẻ rùa biển).
> [CẦN KIỂM] Lông vịt có lớp dầu nên không thấm nước.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q3, q6, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật. Không hình tự vẽ, không hình ghép. Không trứng vỡ có lòng đỏ, không trứng có phôi, không trứng luộc, không trứng lộn, không máy ấp có chữ.
- **Ảnh mới, hình gốc của cả chủ đề (giữ đúng key, `alt`, truy vấn đầu ở `_topic.md`):** đàn vịt con (`explore_ducklings`; bài 4 w2 dùng lại).
- **Ảnh mới chỉ dùng ở bài này:** gà con đang chui ra khỏi trứng (`explore_hatch`; ảnh đã chọn: trong lò ấp), rùa biển con trên cát (`tray_turtles`), cá con (`tray_fry`; ảnh đã chọn: cá hồi vân con, đẻ trứng), trứng vịt (`q4_egg`), vịt mái lông nâu bên bờ ao (`q4_duck`, thêm 19/11 theo tester c3).
- **Ảnh dùng lại:** *Gọi tên và nhóm động vật* bài 1 `w1` (hàng rào tre), `explore_animals` (ô Grow up), `q4` mèo con (món Chơi, q1, q5), `w1_duck` (thẻ thưởng; q4 đổi sang ảnh mới `q4_duck` 19/11), bài 2 `q3` nghé (w2 `alt` riêng, q1), bài 3 `explore_eggs` (ô Lay eggs, q6, từ `egg`), `w1_chick` (món Chơi, từ `chick`); bài 2 chủ đề này `explore_piglets` (w2, món Chơi, q5); Discoverer *Hô hấp* `tray_sparrow` (w1).
- **`alt` riêng:** w2 `w2_calf` dùng ảnh `q3` của *Gọi tên và nhóm động vật* bài 2 với `alt` "A calf in a field" · "Con nghé trên đồng cỏ"; q5 `q5_turtles` dùng `tray_turtles` với `alt.en` "Little turtles on the sand" (19/11, tester c7).
- **Ảnh khó:** cá con nhận ra được, đúng loài đẻ trứng; gà con nở không có máu, không lộ phôi; đàn vịt con không lẫn với gà con.
- **Màu:** Học: đẻ trứng `nau_dat`, nở `vang_hoe`, lớn lên `gi_dong`, vịt con `cham`. Giỏ: nở ra từ trứng `vang_hoe`, bú sữa `nau_dat`.
- **Màn giỏ (SK-071 bước 2):** giỏ "Hatches" là trứng vịt trong ổ (`q4_egg`; thẻ: gà con, rùa biển con, cá con); giỏ "Drinks milk" là nghé bú trâu mẹ `lon-len/con-vat-de-con` `explore_calf` (thẻ: mèo con, chó con mới sinh `lon-len/vat-song-nao-cung-co-vong-doi` `explore_born`; 29/11 chiều thay lợn con đang bú). Ảnh giỏ khung vuông `tray_item`; giỏ trứng thấy rõ trứng nguyên, không vịt, không gà; giỏ nghé thấy rõ nghé đang bú. Bỏ thẻ vịt con (cùng loài với trứng vịt; `explore_ducklings` còn ở ô Học, q1, q3, q4, từ `duckling`). Danh sách "Ảnh dùng lại" ở trên là trước SK-071 ("món Chơi" của `explore_ducklings` hết). Không ảnh mới.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `q4_egg` trứng vịt | giỏ "Hatches", q4 | 2 |
  | `con-vat-de-con/explore_calf` nghé bú | giỏ "Drinks milk" | 1 |
  | `chim-va-bo-sat/w1_chick` gà con | thẻ, từ `chick` | 2 |
  | `tray_turtles` rùa biển con | thẻ, q5 (`alt` riêng) | 2 |
  | `tray_fry` cá con | thẻ | 1 |
  | `con-vat-nuoi-trong-nha/q4` mèo con | thẻ, q1, q5 | 3 |
  | `con-vat-de-con/explore_piglets` lợn con | w2, q5 | 2 (29/11 chiều bỏ thẻ) |
  | `vat-song-nao-cung-co-vong-doi/explore_born` chó con mới sinh | thẻ | 1 |
  | `explore_ducklings` vịt con | ô Học, q1, q3, q4, từ `duckling` | 5 (trước là 6; quá luật 7 từ trước, không do giỏ; SK-077) |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (egg, hatch). Chơi `sort_into_groups` (SK-071 bước 2): hai giỏ (`tray_hatch`, `tray_milk`, theo thứ tự mở), năm thẻ, không món bẫy. Khởi động `true_false` (w1 Đúng), `single_choice` hai lựa chọn (w2). Quiz `single_choice` (q1, q5; ba lựa chọn), `true_false` (q2 Đúng, q3 Sai, q6 Sai), `order_sequence` (q4). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`egg_hatches_adult`). Không có `labels` ở câu `true_false`.
- **`order_sequence` q4:** thứ tự đúng `q4_egg`, `q4_ducklings`, `q4_duck`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Hatches" mở; chạm Mèo con → thẻ về kệ, đọc `feedback` ("Think of its mum. Who feeds it?"); chạm Gà con, Rùa biển con, Cá con → vào giỏ, giỏ đóng, giỏ "Drinks milk" mở; chạm Mèo con, Chó con mới sinh → `done` và mũi tên sang Quiz.
- **`same_as` trong bài:** ảnh giỏ `tray_hatch` trỏ `q4_egg`, khoá nằm ở câu q4 phía dưới trong file. Nếu `images check` đòi khoá gốc đứng trước chỗ dùng lại thì báo content-editor.
- **Khởi động trỏ:** w1 → `goi-ten-va-nhom-dong-vat/chim-va-bo-sat` (đã có id), w2 → `lon-len/con-vat-de-con` (chạy `ids` bài 2 trước).
- **Thưởng:** `set: life_cycles`.
- **Từ EN có thể ngoài Starters/Movers:** hatch, chick, duckling, sea turtle, rooster, sparrow, feathers, shell, pecks, calf, piglets.
