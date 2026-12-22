---
id: 6f0ca701-2a7c-4163-b992-09ad316cd424
topic: cay-quanh-em
slug: cay-co-hoa-re-than-la-hoa
order: 4
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Parts of a flowering plant
vi: Cây có hoa: rễ, thân, lá, hoa
> Giữ đúng tên ở `content/syllabus.json` (key `identifying-plants-and-their-basic-parts`, bài số bốn). Tên VI có dấu hai chấm: nghe thử giọng VI đọc tên bài.

## Mục tiêu
en: I can name parts of a flowering plant.
vi: Em gọi tên được bộ phận của cây có hoa.
> Trạng thái: **nháp do AI soạn, chưa duyệt.** Soi Explorer lô E3 (SK-163, content-editor W, 11/12): sửa tại chỗ (tự chấm, câu hỏi trục, dòng `>` cho mọi câu); `petal` nạp tên thấy được. Ticket gốc SK-051 (18/11/2026). Mọi dòng `id:` để trống; chạy `ids` sau bài 3 (câu w1 trỏ bài 3).
> Sườn: Oak Y1 L5 `structure-of-a-flowering-plant` (`docs/oak/identifying-plants-and-their-basic-parts.md`). "Nhổ cây xem rễ" của sườn thành ảnh cây còn nguyên rễ (ô Four parts); "nối bộ phận với số trên hình" thành chọn hình bộ phận. Ý "cây đổi theo thời gian" nói qua nụ, hoa, quả (không qua bốn mùa Anh).
> Ý chính một rút còn tám từ: "Bảng soạn" ghi "A flowering plant has roots, a stem, leaves and flowers." (mười từ). Ví dụ ô Four parts nhắc quả và hạt để nối bài 5 (SK-051).
> Sửa `plant_same_all_year` ở ý chính ba, ô Bud, flower, fruit, câu q4 và câu q6 (gắn key).

## Ý chính
1.en: Flowering plants have roots, stems, leaves and flowers.
1.vi: Cây có hoa có rễ, thân, lá và hoa.
2.en: Look closely to see each part.
2.vi: Nhìn kỹ để thấy từng bộ phận.
3.en: A plant changes: bud, flower, then fruit.
3.vi: Cây đổi dần: nụ, rồi hoa, rồi quả.
> K1–K16 (SK-163, 11/12): K1 Đạt (ô đầu hình vẽ cây hoa còn nguyên rễ; "flowering plants" đạt nhờ K3); K2 Đạt; K3 Đạt; K4 Đạt; K5 Đạt (từ cả cây, thân, nhìn kỹ, tới nụ hoa quả); K6 Đạt; K7 Đạt; K8–K9 Đạt; K10 thêm dòng `>`; K11 Đạt; K12 Đạt; K13 Đạt; K14 ≤ 2 (`flowering plant`; `petal` là tên thấy được); K15 Đạt; K16 Đạt ("ten o'clock" là tên hoa).
> version giữ 1 (SK-163): chỉ đổi lời (vòng 2: `fact` ô Look closely, giải thích q4); đáp án, lựa chọn, điều được hỏi không đổi.
> Từ cụ thể tới trừu tượng: bốn bộ phận nhìn thấy, cách nhìn kỹ, rồi cây đổi theo thời gian.
> Ý ba có dấu hai chấm trong EN và VI: nghe thử giọng đọc.

## Khởi động

> Hai câu. w1 ôn bài 3 (bài trước): thân cây đỡ cành. w2 ôn *Sinh vật sống ở đâu?* bài 2 (mốc dài): cây trinh nữ (một cây có hoa bé đã gặp), nói ngược chiều câu q2 của bài đó.

### w1
id: 4cfc737f-7aaf-464c-bc6f-583130349ea9
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-quanh-em/cay-to-re-than-canh-la
> ôn bài cay-quanh-em/cay-to-re-than-canh-la, ô Trunk (câu chính "The trunk holds up the branches and leaves.")
prompt.en: Which part holds up the branches?
prompt.vi: Bộ phận nào đỡ các cành cây?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a tree from the ground up.
hint.vi: Em nghĩ cây từ dưới đất lên nhé.
explanation_correct.en: Yes! The trunk is thick and strong.
explanation_correct.vi: Đúng rồi! Thân cây to và chắc.
explanation_wrong.en: The answer is the trunk. It holds branches.
explanation_wrong.vi: Đáp án là thân cây. Thân đỡ các cành.

#### option w1_leaves
correct: false
feedback.en: Leaves grow on the branches.
feedback.vi: Lá mọc trên cành cây.
label.en: leaves
label.vi: lá cây
image.brief: Dùng lại hình `explore_alive` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa green leaves branch
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây

#### option w1_trunk
correct: true
label.en: trunk
label.vi: thân cây
image.brief: Dùng lại hình `explore_tree_trunk` ở bài `cay-quanh-em/cay-to-re-than-canh-la`. Từ khoá tìm ảnh (EN): tree trunk bark
image.alt.en: A thick tree trunk
image.alt.vi: Thân cây to

### w2
id: 029aa35c-c22f-446c-8552-59b7eb8be0cc
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/vat-song-nao-cung-cu-dong
> ôn bài sinh-vat-song-o-dau/vat-song-nao-cung-cu-dong, ô Sensitive plant (lá cụp lại khi chạm; hình cây trinh nữ)
prompt.en: Sensitive plant leaves stay open when touched.
prompt.vi: Chạm vào, lá trinh nữ vẫn xoè ra.
image.brief: Dùng lại hình `explore_sensitive` ở bài `sinh-vat-song-o-dau/vat-song-nao-cung-cu-dong`. Từ khoá tìm ảnh (EN): Mimosa pudica leaves flowers
image.alt.en: A sensitive plant with pink flowers
image.alt.vi: Cây trinh nữ có hoa màu hồng
answer: false
hint.en: Think of a light touch on its leaves.
hint.vi: Em nghĩ tới lúc chạm nhẹ vào lá nhé.
explanation_correct.en: Sensitive plant leaves fold up when touched.
explanation_correct.vi: Chạm vào, lá trinh nữ cụp lại.
explanation_wrong.en: This is false. The leaves fold up.
explanation_wrong.vi: Câu này sai. Lá trinh nữ cụp lại.
feedback_true.en: Its leaves fold up fast, then open later.
feedback_true.vi: Lá cụp lại rất nhanh, một lúc sau mới xoè.
> Câu ngược chiều câu q2 của bài nguồn ("A sensitive plant folds up when touched.", Đúng), không chép. Câu nói về điều đã học, không rủ bé tự chạm (thân trinh nữ có gai nhỏ).

## Học

> Câu hỏi trục: Cây có hoa có những bộ phận nào và đổi ra sao theo thời gian? (ô cuối "Bud, flower, fruit" trả lời)
> Bốn ô: bốn bộ phận (cây còn nguyên rễ), thân, nhìn kỹ (hoa mười giờ), nụ, hoa, quả (cây ớt). Ô Four parts nhắc quả và hạt để nối bài 5.
> SK-070 lô 3 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Ý câu q3 ("nụ là hoa còn khép", ví dụ một ô Bud, flower, fruit) dựa vào câu chính ô đó (nụ đứng trước hoa) và cách loại trừ (hoa mười giờ đã nở, xoài là quả). Ý câu q5 ("hoa thành quả", ví dụ hai) dựa vào câu chính ô đó và `fact` ô đó (quả ớt bắt đầu từ bông hoa trắng); câu q5 vẫn là áp sang cây xoài. Câu w1 bài 5 ("What comes after the flower?") dựa vào câu chính ô đó. Câu w1 *Lớn lên* bài 5 ("A bud opens into a flower.") dựa vào câu chính ô đó (nụ rồi hoa) và ảnh nụ bí. Bảng hệ quả ở SK-070 mục "Content-editor lô 3".

### explore
id: 0eab084a-6b57-4904-b132-34d771129920
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_parts
label.en: Four parts
label.vi: Bốn bộ phận
color: gi_dong
sentence.en: Flowering plants have roots, stems, leaves and flowers.
sentence.vi: Cây có hoa có rễ, thân, lá và hoa.
fact.en: Rice plants have tiny flowers, too.
fact.vi: Cây lúa cũng có những bông hoa nhỏ xíu.
> Đã kiểm SK-111 (LSU AgCenter, UC Davis) Cây lúa là cây có hoa; hoa lúa nhỏ, nở trên bông lúa. Nguồn (đã mở 26/11): LSU AgCenter, bài về hoa lúa, https://www.lsuagcenter.com/articles/page1734550800235 ("Rice plants have perfect flowers on the panicle" · "Rice flowers, or florets, typically open for pollination during the early morning hours"); University of California, Davis, Plant Biology (Rost lab), "Rice flower", https://labs.plb.ucdavis.edu/rost/Rice/reproduction/flower/flower.html ("The rice "flower" is called a SPIKELET."). Chữ "tiny" là cách nói (hoa lúa là hoa con trong bông lúa); hai trang không có chữ này.
> Câu chính tám từ nên `fact` sáu từ (chữ in mười bốn). Đúng với `_topic.md` (cỏ, lúa, xoài có hoa nhỏ, khó thấy; không dùng làm ví dụ "không có hoa"). Không đẩy bé về phía misconception bài 7 (`all_plants_have_flowers`): câu nói một loài cụ thể có hoa, không nói "cây nào cũng có hoa". Luật 7: hình vẽ cây hoa hồng cánh sen, không phải lúa.
image.brief: [hình vẽ] Một cây hoa nhỏ đã nhổ lên, đứng thẳng giữa nền kem, thấy đủ từ dưới lên: chùm rễ nâu nhạt toả xuống, còn vài hạt đất nâu ở gốc; một thân xanh thẳng tách hai cành; năm, sáu cặp lá xanh hình bầu dục; ba bông hoa năm cánh màu hồng cánh sen, nhuỵ vàng ở trên cùng; bóng mờ dưới chân; vẽ gần thực tế, không tay người, không chữ, không nét viền. Khung vuông ô Học, khung 4:3 câu q6, thẻ từ 2:1 (bản cắt riêng). Hình gốc của cả chủ đề (đã vẽ, mục `own` `flowering-plant-roots.jpg`, SK-051).
image.alt.en: A flowering plant with its roots
image.alt.vi: Cây có hoa còn nguyên rễ
examples.1.en: roots under the soil
examples.1.vi: rễ ở dưới đất
examples.2.en: a stem with green leaves
examples.2.vi: thân có lá xanh
examples.3.en: flowers, then fruit and seeds
examples.3.vi: hoa, rồi quả và hạt
> K1, K3: `explore_parts` (hình vẽ) cho thấy một cây hoa nhổ lên còn nguyên rễ, thân, lá, hoa; câu chính nói "flowering plants" và bốn bộ phận khi bé đang nhìn đủ bốn bộ phận đó.
> Ví dụ ba nhắc quả và hạt (SK-051: để bài 5 không đột ngột).
> [CẦN KIỂM] Cây hoa nhỏ nhấc khỏi chậu thấy đủ rễ, thân, lá, hoa (hoa mười giờ, cúc).
> Sửa 18/11 lượt 2 (tester B4): brief đổi từ `[ảnh]` sang `[hình vẽ]`, tả đúng hình đã chọn; bỏ dòng từ khoá (hình vẽ không tìm ảnh, để `images search` không đi tìm ảnh chụp thay hình vẽ).

#### group explore_stem
label.en: Stem
label.vi: Thân
color: vang_hoe
sentence.en: A stem holds up leaves and flowers.
sentence.vi: Thân đỡ lá và hoa.
fact.en: Tree trunks are stems made of wood.
fact.vi: Thân cây to là một loại thân làm bằng gỗ.
> Đã kiểm SK-111 (NC State Extension, Science Learning Hub) Thân cây to là thân chính, hoá gỗ. Nguồn (đã mở 26/11): NC State Extension, "Extension Gardener Handbook, 3. Botany", https://content.ces.ncsu.edu/extension-gardener-handbook/3-botany ("A trunk is the main stem of a woody plant."); Science Learning Hub (University of Waikato), "What is a tree?", https://www.sciencelearn.org.nz/resources/2636-what-is-a-tree ("Trees typically have a permanently woody stem or trunk."). Đổi 26/11 (chốt nguồn): bản đầu "Every tree trunk was once a soft stem." chỉ đỡ một phần (không trang nào nói rõ ý "từng mềm"). Không dùng câu thay agent đề xuất "A tree trunk is a big, hard stem." vì gần nguyên văn ví dụ hai ("a tree trunk is a big stem"; bài học lô 2 mục 6).
> Mang ý ví dụ hai (thân cây to là một loại thân, nối bài 3) kèm chi tiết mới (làm bằng gỗ). Chung ba chữ với ví dụ hai (tree, trunk, stem), đúng nửa, không quá nửa. Câu chính bảy từ, `fact` bảy từ (chữ in mười bốn). Khác câu ví dụ từ `stem` ("The stem is green and thin."). Quyết định 30: "wood" có thể ngoài Starters/Movers (một từ). Không câu hỏi nào cần ví dụ hai, ba của ô này.
image.brief: [ảnh] Một cây hoa (cúc ngũ sắc hay cúc vạn thọ) mọc thẳng trong vườn, thấy rõ thân xanh dài, lá mọc hai bên thân và một bông hoa ở ngọn; chụp ngang tầm, nền mờ; không tay, không chữ. Ảnh vuông hoặc ngang (khung vuông ô Học, khung 4:3 câu q2, thẻ từ 2:1). Từ khoá tìm ảnh (EN): zinnia plant stem; flower stem leaves; marigold plant stem
image.alt.en: A green stem with a flower
image.alt.vi: Thân xanh mang bông hoa
examples.1.en: many stems are green and thin
examples.1.vi: nhiều thân cây xanh và mảnh
examples.2.en: a tree trunk is a big stem
examples.2.vi: thân cây to cũng là một loại thân
examples.3.en: water spinach has a hollow stem
examples.3.vi: rau muống có thân rỗng
> Ví dụ hai nối bài 3 (trunk là thân của cây to). Ví dụ ba nối bài 5 (rau muống, ăn cả thân và lá).
> [CẦN KIỂM] Thân cây to là một loại thân; thân rau muống rỗng.

#### group explore_look
label.en: Look closely
label.vi: Nhìn kỹ
color: cham
sentence.en: Look closely to see each part.
sentence.vi: Nhìn kỹ để thấy từng bộ phận.
fact.en: Ten o'clock flowers are bright, with thick leaves.
fact.vi: Hoa mười giờ tươi màu, lá mọng.
> SK-163 vòng 3 (R3): bỏ "Bright" (đọc như mọi hoa sáng màu đều có lá dày); dấu hiệu "bright" ở hint q1; cần clip.
> SK-163 vòng 3 (phiên chính): dấu hiệu q1 ("bright") phải ở câu chính hoặc `fact` (K10; hint không tính), nên `fact` thành "Ten o'clock flowers are bright, with thick leaves." (8 từ, ô 14 từ); "are bright" nói về hoa mười giờ, không còn đọc thành "hoa sáng màu nào cũng lá dày". Chỉ đổi lời, cần clip.
> SK-163 vòng 2 (K2, K10): câu chính ô là lời dặn "Look closely…" và trùng ý chính 2 (giữ để ý 2 ghép ô này). Dấu hiệu q1 ("bright") nay nằm ở `fact`, điều thấy trong hình; bỏ vế "trữ nước" (không câu nào dùng).
> Đã kiểm SK-111 (Wisconsin Extension, NC State Extension) Hoa mười giờ (*Portulaca grandiflora*) có lá mọng nước, chịu hạn. Nguồn (đã mở 26/11): University of Wisconsin–Madison Extension, "Moss rose, Portulaca grandiflora", https://hort.extension.wisc.edu/articles/moss-rose-portulaca-grandiflora/ ("Moss rose is a semi-succulent plant that stores water in its fleshy leaves and stems."); NC State Extension, Plant Toolbox, "Portulaca grandiflora", https://plants.ces.ncsu.edu/plants/portulaca-grandiflora/ ("The plant has succulent leaves that are fleshy and narrow"). Lá mảnh, mọng; "thick" chấp nhận được.
> Hợp ảnh (`alt` "Bright flowers with thick leaves"; designer ghi lá mọng hình kim) và ý chính hai (nhìn kỹ thì thấy lá mọng). Gọi tên hoa vì câu chính ô này không nhắc hoa nào (bài học lô 2 mục 5). Không trùng `fact` thẻ hoa mười giờ ("It opens wide when the Sun is bright.") và `explanation_correct` câu q1. Gần khuôn `fact` cây xương rồng lô 1 (#2 bài 5, "A cactus keeps water inside, like a bottle."): khác cây, khác chủ đề; câu thứ hai cùng ý trong cả bộ, không thêm câu thứ ba.
image.brief: [ảnh] Cây hoa mười giờ đang nở, chụp gần: thấy cánh hoa màu tươi (ảnh đã chọn: hoa kép màu hồng), lá nhỏ mọng, thân đỏ nhạt bò trên mặt chậu; không tay, không chậu có chữ, không chữ. Đúng loài *Portulaca grandiflora*. Ảnh vuông hoặc ngang (khung vuông ô Học, món Chơi, thẻ ba lựa chọn 5:2, thẻ từ 2:1, thẻ thưởng). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): Portulaca grandiflora; moss rose flowers; portulaca flowers pot
image.alt.en: Bright flowers with thick leaves
image.alt.vi: Hoa tươi màu có lá mọng
examples.1.en: find the roots, stem, leaves, flowers
examples.1.vi: tìm rễ, thân, lá và hoa
examples.2.en: a hand lens makes things big
examples.2.vi: kính lúp làm mọi thứ to ra
examples.3.en: ten o'clock flowers open in the sun
examples.3.vi: hoa mười giờ nở khi có nắng
> Ví dụ ba dạy trước `explanation_correct` câu q1 và thẻ thưởng (từ SK-070 lô 3 không còn được đọc; câu q1 không cần, thẻ thưởng tự nói ý này). Kính lúp chỉ là ví dụ, không hỏi.
> [CẦN KIỂM] Hoa mười giờ nở khi nắng lên; tên EN "ten o'clock flower" (tên phổ biến "moss rose" dễ lẫn rêu "moss" của bài 7, nên không dùng trong chữ bé nghe).

#### group explore_changes
label.en: Bud, flower, fruit
label.vi: Nụ, hoa, quả
color: nau_dat
sentence.en: A plant changes: bud, flower, then fruit.
sentence.vi: Cây đổi dần: nụ, rồi hoa, rồi quả.
fact.en: Most chillies start as small white flowers.
fact.vi: Phần lớn quả ớt bắt đầu từ những bông hoa trắng nhỏ.
> [CẦN KIỂM] Hoa ớt (*Capsicum annuum*) phần lớn màu trắng, nhỏ; quả ớt phát triển từ hoa. Nguồn (đã mở 26/11): National Parks Board Singapore, Flora & Fauna Web, "Capsicum annuum", https://www.nparks.gov.sg/florafaunaweb/flora/6/6/6629 ("White, 1 cm-wide flowers have purple anthers"); NC State Extension, Plant Toolbox, "Capsicum annuum", https://plants.ces.ncsu.edu/plants/capsicum-annuum/ ("Flowers are usually small white to purple in clusters during the summer."). SK-111 giữ cờ: nguồn đỡ một phần (NC State nói "trắng tới tím"), chữ "Most" của câu cần người xem.
> Mang ý ví dụ hai ("a flower turns into a fruit"; câu q5 DOK 2 cần ý hoa thành quả) bằng chi tiết nhìn thấy (hoa trắng nhỏ, đúng ảnh: designer ghi cây ớt có quả xanh và hoa trắng nhỏ). Không chép chữ câu q5 ("grows from which part"); câu q5 vẫn phải áp sang cây xoài. Không nói mệnh đề sửa của câu q6 (`plant_same_all_year`, "A plant has buds, then flowers, then fruit"; Quyết định 26): bằng chứng là câu chính. "Most" vì có giống ớt hoa tím.
image.brief: [ảnh] Một cây ớt trong vườn hay trong chậu, cùng lúc có nụ, hoa trắng nhỏ và quả ớt xanh, đỏ trên cành, chụp gần; không tay, không chữ. Ảnh vuông hoặc ngang (khung vuông ô Học). Từ khoá tìm ảnh (EN): chili plant flower fruit; chilli pepper plant flowers and fruit; Capsicum plant flowering fruiting
image.alt.en: A chilli plant with flowers and fruit
image.alt.vi: Cây ớt có hoa và quả
examples.1.en: a bud opens into a flower
examples.1.vi: nụ nở thành hoa
examples.2.en: a flower turns into a fruit
examples.2.vi: hoa dần thành quả
examples.3.en: fruits hold seeds inside
examples.3.vi: trong quả có hạt
> Ô sửa `plant_same_all_year`. Không nói vì sao hoa thành quả (thụ phấn để dành Discoverer; ranh giới SK-051).
> [CẦN KIỂM] Ở cây ớt, cây bí: nụ nở thành hoa, hoa thành quả, trong quả có hạt (nói gọn, không nói hoa đực, hoa cái).

### new_words
id: cb022fed-8a76-4562-a702-350bd607712b
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: stem, flower

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ "Fruit" · "Quả" (quả xoài xanh, quả bí non), "Bud" · "Nụ" (nụ hoa bí), "Flower" · "Hoa" (hoa bí, hoa mười giờ). Năm thẻ, hai, một, hai. Thẻ sai không vào giỏ; xếp hết năm thẻ là xong.
> **Lấy lại ý SK-072 làm mất:** khay cũ cho chọn hai bông hoa và một quả mà bỏ qua nụ; nay nụ, hoa, quả mỗi thứ một giỏ, bé phải phân biệt cả ba (mục tiêu "name parts of a flowering plant", ý chính ba). Theo luật: ba nhóm `required` thành ba giỏ.
> **Vì sao giỏ, không chờ `arrange_board/row`:** nụ, hoa, quả cũng là một chuỗi theo thời gian, nhưng chuỗi đó đã có ở câu q4 (`order_sequence`, cùng ba ảnh bí); mục tiêu bài là **gọi tên** bộ phận, tức xếp loại. PM đổi sang chờ SK-080 (`arrange_board/row`) nếu muốn bài 1 và bài 4 cùng dạng.
> **Bỏ nhóm `limit` "Not from a plant"** (trứng, bi thuỷ tinh), theo SK-071 Quyết định 2: không phải ý chính. Ý "trứng không phải bộ phận của cây" (starter quiz sườn Y2 L7) không câu Quiz nào hỏi; không là ý chính. Không đề xuất câu mới. Hai khoá bỏ đều là "Dùng lại hình" (`explore_eggs` gốc ở *Gọi tên và nhóm động vật* bài 2, `tray_marble` gốc ở *Sinh vật sống ở đâu?* bài 3); đã grep cả `content/`: không chỗ nào trỏ khoá của bài này.
> **Thứ tự giỏ:** "Fruit" trước (xoài, bí non: quả bé biết rõ nhất), rồi "Bud", "Flower" cuối. Nụ là hoa còn khép: nếu giỏ "Flower" mở trước thì nụ bị từ chối trong khi bé nghĩ có lý ("nụ cũng là hoa"), nên "Bud" mở trước "Flower". Thứ tự giỏ không đi theo chuỗi nụ, hoa, quả để không làm sẵn câu q4.
> **Ảnh giỏ:** "Fruit" là cây cà chua có quả của bài 5 (`explore_eat_fruits`; ô Học `explore_changes` cây ớt có cả nụ, hoa, quả nên không làm ảnh giỏ nào). "Bud" là **ảnh mới** nụ sen còn khép (brief ở dưới): ảnh nụ duy nhất của chủ đề là nụ bí, đang là thẻ (hình gốc, câu q3, q4 dùng lại). "Flower" là hoa sen nở (`w1_lotus`): hai giỏ nụ sen, hoa sen cạnh nhau cho bé thấy nụ khép, hoa xoè. Ảnh giỏ khác loài với mọi thẻ (bí, mười giờ, xoài).
> Nhãn thẻ "Ten o'clock flowers" · "Hoa mười giờ", "Green mango" · "Quả xoài xanh", "Young pumpkin" · "Quả bí non", "Pumpkin bud" · "Nụ hoa bí" có chữ của tên giỏ (tên gọi thường của vật; VI "quả", "hoa", "nụ" là chữ đứng đầu tên). Giữ; PM chọn nếu muốn bỏ.
> Khay cũ (lịch sử trước 29/11): ba nhóm Bud, Flower, Fruit và nhóm `limit` Not from a plant (trứng, bi thuỷ tinh), bảy món, `fill_no_limit`.

### tray
id: 88761314-fcbe-440b-a823-136f11060dc7
type: sort_into_groups
version: 1
prompt.en: Put each one in its basket.
prompt.vi: Em xếp mỗi thứ vào đúng giỏ nhé.
messages.start.en: Look closely at what grows on each plant.
messages.start.vi: Em nhìn kỹ thứ mọc trên mỗi cây nhé.
messages.done.en: Great! Fruit, buds and flowers grow on plants.
messages.done.vi: Tuyệt! Quả, nụ và hoa đều mọc trên cây.
> `prompt` sáu từ, `start` tám từ, `done` tám từ EN. `start` nói cách nghĩ, không nêu tên giỏ. `done` liệt kê theo thứ tự giỏ, **không** theo chuỗi nụ, hoa, quả: `balanced` cũ ("A bud becomes a flower, then fruit.") nói sẵn đáp án câu q4, câu đứng ngay sau Chơi. Lời `has_limited` cũ bỏ (khay SK-072).

#### group tray_fruits
label.en: Fruit
label.vi: Quả
color: gi_dong
image.brief: Dùng lại hình `explore_eat_fruits` ở bài `cay-quanh-em/rau-qua-ta-an-la-phan-nao-cua-cay`. Từ khoá tìm ảnh (EN): tomato plant fruit
image.alt.en: Tomatoes on the plant
image.alt.vi: Quả cà chua trên cây

#### group tray_buds
label.en: Bud
label.vi: Nụ
color: cham
image.brief: [ảnh] Một nụ sen hồng còn khép chặt, đầu nhọn, trên cuống dài vươn khỏi mặt ao, phía sau có lá sen xanh mờ; chụp gần, nụ chiếm phần lớn khung vuông; không có bông sen đã nở trong khung, không người, không chữ. Đúng loài *Nelumbo nucifera*. Ảnh vuông (ảnh giỏ). Ảnh mới (SK-071 bước 2): ảnh thật miễn phí cho phép thương mại (CC0, PD, CC BY có ghi công; không BY-SA, NC, ND), không ảnh AI. Từ khoá tìm ảnh (EN): lotus bud; Nelumbo nucifera bud; pink lotus bud pond
image.alt.en: A closed pink bud on a pond
image.alt.vi: Nụ sen hồng còn khép trên mặt ao
> [CẦN KIỂM] Nụ sen là hoa sen chưa nở (cánh còn khép chặt).

#### group tray_flowers
label.en: Flower
label.vi: Hoa
color: vang_hoe
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao

#### item tray_pumpkin_flower
label.en: Pumpkin flower
label.vi: Hoa bí
group: tray_flowers
image.brief: [ảnh] Một bông hoa bí vàng đã nở to, xoè cánh, trên dây bí có lá xanh, chụp gần; không tay, không chữ. Cùng kiểu chụp với `tray_bud`, `q4_pumpkin` (ba thẻ vuông câu q4). Ảnh vuông hoặc ngang (món Chơi, thẻ `order_sequence`, thẻ ba lựa chọn 5:2 câu q5). Hình gốc của cả chủ đề (bài 5 dùng lại). Từ khoá tìm ảnh (EN): pumpkin flower; squash blossom on vine
image.alt.en: An open yellow flower on a vine
image.alt.vi: Bông hoa vàng đã nở trên dây
feedback.en: Look! Are its petals wide open?
feedback.vi: Em nhìn xem, cánh đã xoè rộng chưa?
> Hình gốc của cả chủ đề (câu q4, q5; bài 5 thẻ; bài 7 ảnh giỏ "Yellow flowers" dùng lại): khoá giữ, vẫn là thẻ.

#### item tray_bud
label.en: Pumpkin bud
label.vi: Nụ hoa bí
group: tray_buds
image.brief: [ảnh] Một nụ hoa bí vàng còn khép chặt, nhọn đầu, trên dây bí có lá to xung quanh, chụp gần; không tay, không chữ. Cùng cây hoặc cùng kiểu chụp với `tray_pumpkin_flower`, `q4_pumpkin` (ba thẻ vuông câu q4). Hình gốc của cả chủ đề (bài 5 câu w1 dùng lại). Từ khoá tìm ảnh (EN): pumpkin flower bud; squash flower bud closed
image.alt.en: Closed yellow petals on a vine
image.alt.vi: Cánh vàng còn khép trên dây bí
feedback.en: Are its petals open or closed?
feedback.vi: Cánh của nó đang mở hay còn khép?
> `alt` cố ý không có chữ "bud" · "nụ" (ảnh là đáp án câu q3 "Which one is a bud?"). Hình gốc (bài 5 w1, *Lớn lên* bài 5 trỏ tới): khoá giữ, vẫn là thẻ.

#### item tray_mango
label.en: Green mango
label.vi: Quả xoài xanh
group: tray_fruits
image.brief: Dùng lại hình `tray_green_mango` ở bài `co-the-cua-em/nem-va-so`. Từ khoá tìm ảnh (EN): green mango whole unripe
image.alt.en: A green mango
image.alt.vi: Quả xoài xanh
feedback.en: Which part of the tree do we eat?
feedback.vi: Mình ăn phần nào của cây xoài nhỉ?
> **E2 29/11 tối:** `feedback.en` chín từ (cảnh báo `age_words_en`) rút còn tám ("mango tree" → "the tree"; thẻ là quả xoài nên vẫn rõ); VI giữ. Cần `tts` `feedback.en`.
> Sửa 29/11 chiều (tester SK-071 "Lô nội dung 2" mục f): câu cũ "What did the flower turn into?" · "Bông hoa đã dần biến thành gì nhỉ?" gọi tên giỏ "Flower" · "Hoa". Câu mới tám từ EN, gợi việc bé biết (mình ăn quả xoài), không chữ của tên giỏ nào ("fruit", "bud", "flower"; "quả", "nụ", "hoa"). Thẻ thuộc giỏ đầu nên ít khi bị từ chối; vẫn cần `feedback`. Cần sinh lại clip EN và VI.

#### item tray_portulaca
label.en: Ten o'clock flowers
label.vi: Hoa mười giờ
group: tray_flowers
image.brief: Dùng lại hình `explore_look`. Từ khoá tìm ảnh (EN): Portulaca grandiflora
image.alt.en: Bright flowers with thick leaves
image.alt.vi: Hoa tươi màu có lá mọng
feedback.en: Look at the bright, open petals.
feedback.vi: Em nhìn những cánh tươi đang xoè kia.

#### item tray_pumpkin
label.en: Young pumpkin
label.vi: Quả bí non
group: tray_fruits
image.brief: Dùng lại hình `q4_pumpkin`. Từ khoá tìm ảnh (EN): young pumpkin on vine
image.alt.en: A small pumpkin on the vine
image.alt.vi: Quả bí non trên dây
feedback.en: Look at its round shape. Seeds inside?
feedback.vi: Em nhìn hình tròn của nó. Bên trong có hạt không?
> `feedback` năm tới bảy từ EN, gợi chỗ cần nhìn (cánh mở hay khép, hình tròn) hay điều cần nhớ (hoa biến thành gì), không chứa chữ của tên giỏ đúng ở EN lẫn VI ("fruit", "quả"; "bud", "nụ"; "flower", "hoa"). Thẻ nụ bí có thể bị chạm sai khi giỏ "Fruit" mở; hai thẻ hoa khi giỏ "Fruit" hay "Bud" mở. Hai thẻ quả không bao giờ bị từ chối (giỏ đầu). Câu thẻ xoài nói "flower" (thẻ xoài thuộc giỏ "Fruit", chữ "flower" không phải tên giỏ đúng của nó).
> [CẦN KIỂM] Quả bí non bên trong đã có hạt non.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q3, q5; ba lựa chọn), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q4, ba thẻ).
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.

### q1
id: 017a25d0-2e8f-4410-a4bb-29778926d28f
format: single_choice
version: 1
dok: 1
> dựa trên ô Look closely (hình hoa mười giờ với cánh tươi; `fact` về hoa mười giờ) và ô Four parts (hoa là một bộ phận)
prompt.en: Which one is a flower?
prompt.vi: Cái nào là bông hoa?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for bright colours.
hint.vi: Em tìm màu sắc tươi nhé.
explanation_correct.en: Yes! Ten o'clock flowers open in the sun.
explanation_correct.vi: Đúng rồi! Hoa mười giờ nở khi có nắng.
explanation_wrong.en: The answer is the ten o'clock flower. It is bright.
explanation_wrong.vi: Đáp án là hoa mười giờ. Hoa có màu tươi.
> DOK 1: nhận ra hoa giữa ba bộ phận cây. Lựa chọn sai là lá và rễ bé đã gặp ở bài 3.

#### option q1_roots
correct: false
feedback.en: Roots grow at the bottom of a tree.
feedback.vi: Rễ mọc ở gốc cây.
label.en: roots
label.vi: rễ cây
image.brief: Dùng lại hình `explore_roots` ở bài `cay-quanh-em/cay-to-re-than-canh-la`. Từ khoá tìm ảnh (EN): tree roots exposed
image.alt.en: Big roots at the bottom of a tree
image.alt.vi: Rễ to ở gốc cây

#### option q1_flower
correct: true
label.en: ten o'clock flowers
label.vi: hoa mười giờ
image.brief: Dùng lại hình `explore_look`. Từ khoá tìm ảnh (EN): Portulaca grandiflora
image.alt.en: Bright pink petals
image.alt.vi: Những cánh màu hồng tươi
> `alt` riêng ở chỗ này (`alt` gốc có chữ "flowers" của câu hỏi). Ảnh, key, `brief` giữ như hình gốc.
> Sửa 18/11 (SK-051 quyết định 15): ảnh đã chọn là hoa kép màu hồng, không có màu cam; `alt` bỏ "orange"; `explanation_wrong.vi` bỏ "nhiều màu" cho khớp EN "It is bright." và ảnh.

#### option q1_leaves
correct: false
feedback.en: These are green leaves on a branch.
feedback.vi: Đây là lá xanh trên cành cây.
label.en: leaves
label.vi: lá cây
image.brief: Dùng lại hình `explore_alive` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa green leaves branch
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây

### q2
id: 3f113bdc-ca94-446c-bff8-c57052dcae81
format: true_false
version: 2
dok: 1
> dựa trên ô Four parts (cây có hoa gồm rễ, thân, lá, hoa). SK-193: câu cũ "A stem holds up the flowers." làm sẵn đáp án câu q5.
prompt.en: A flowering plant also has roots.
prompt.vi: Cây có hoa thì cũng có rễ.
image.brief: Dùng lại hình `explore_stem`. Từ khoá tìm ảnh (EN): zinnia plant stem
image.alt.en: A green stem with a flower
image.alt.vi: Thân xanh mang bông hoa
answer: true
hint.en: Think of what hides in soil.
hint.vi: Em nghĩ xem dưới đất có gì nhé.
explanation_correct.en: Yes! Its roots grow under the ground.
explanation_correct.vi: Đúng rồi! Rễ của cây mọc dưới đất.
explanation_wrong.en: This is true. It has roots, too.
explanation_wrong.vi: Câu này đúng. Cây cũng có rễ.
feedback_false.en: Its roots hide down in the soil.
feedback_false.vi: Rễ của cây nằm khuất dưới đất.
> DOK 1: bé nghĩ "cây hoa chỉ có hoa và lá" sẽ chạm Sai. Hình là thân mang hoa, không thấy rễ.

### q3
id: f117d247-0565-4474-ac92-c15d60d868d2
format: single_choice
version: 2
dok: 1
> dựa trên ô Bud, flower, fruit (câu chính "bud, flower, then fruit"; hình cây ớt có nụ, hoa, quả)
prompt.en: Which one will open into a flower?
prompt.vi: Cái nào sẽ nở thành bông hoa?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at the petals.
hint.vi: Em nhìn các cánh hoa nhé.
explanation_correct.en: Yes! Soon it will open into a flower.
explanation_correct.vi: Đúng rồi! Nụ sắp nở thành hoa.
explanation_wrong.en: The answer is the closed bud. It opens later.
explanation_wrong.vi: Đáp án là nụ hoa còn khép. Nụ sẽ nở sau.
> DOK 1: nhớ lại câu chính ô Bud, flower, fruit (nụ đứng trước hoa) và loại trừ (hoa đã nở, quả xoài); từ SK-070 lô 3 ví dụ một ("a bud opens into a flower") không còn được đọc. Ba lựa chọn khác nhau rõ: búp vàng còn khép, hoa đã nở nhiều màu, quả xoài xanh. Không dùng hoa bí đã nở làm lựa chọn sai (để câu q4 xếp ba ảnh bí là tình huống mới).

#### option q3_flower
correct: false
feedback.en: These flowers are already open.
feedback.vi: Những bông hoa này đã nở.
label.en: ten o'clock flowers
label.vi: hoa mười giờ
image.brief: Dùng lại hình `explore_look`. Từ khoá tìm ảnh (EN): Portulaca grandiflora
image.alt.en: Bright flowers with thick leaves
image.alt.vi: Hoa tươi màu có lá mọng

#### option q3_mango
correct: false
feedback.en: A green mango is a fruit.
feedback.vi: Xoài xanh là quả.
label.en: green mango
label.vi: quả xoài xanh
image.brief: Dùng lại hình `tray_green_mango` ở bài `co-the-cua-em/nem-va-so`. Từ khoá tìm ảnh (EN): green mango whole unripe
image.alt.en: A green mango
image.alt.vi: Quả xoài xanh

#### option q3_bud
correct: true
label.en: pumpkin bud
label.vi: nụ hoa bí
image.brief: Dùng lại hình `tray_bud`. Từ khoá tìm ảnh (EN): pumpkin flower bud
image.alt.en: Closed yellow petals on a vine
image.alt.vi: Cánh vàng còn khép trên dây bí

### q4
id: d162acad-d5ee-4a68-a3b5-98a293bcdbfd
format: order_sequence
version: 1
dok: 2
> dựa trên ô Bud, flower, fruit (câu chính nụ, rồi hoa, rồi quả; `fact` quả ớt bắt đầu từ hoa)
prompt.en: Start with the bud. Put them in order.
prompt.vi: Bắt đầu từ nụ. Em xếp theo thứ tự nhé.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_bud, q4_flower, q4_pumpkin
hint.en: Think of how a flower changes.
hint.vi: Em nghĩ xem bông hoa đổi thế nào nhé.
explanation_correct.en: Yes! A bud opens, then a pumpkin grows.
explanation_correct.vi: Đúng rồi! Nụ nở ra, rồi quả bí lớn lên.
explanation_wrong.en: The order is bud, flower, then pumpkin.
explanation_wrong.vi: Thứ tự là nụ, hoa, rồi quả bí.
> DOK 2: áp ý chính ba (học trên cây ớt) vào cây bí, xếp ba ảnh theo thời gian (SK-051 "nụ → hoa → quả"). Đúng một thứ tự. `prompt` nêu thẻ đầu; gợi ý là cách nghĩ, không gọi tên ba thẻ. Thẻ trong file không theo thứ tự đúng.
> Ba thẻ cùng cây bí, cùng kiểu chụp gần, khung vuông.

#### item q4_flower
label.en: pumpkin flower
label.vi: hoa bí
image.brief: Dùng lại hình `tray_pumpkin_flower`. Từ khoá tìm ảnh (EN): pumpkin flower
image.alt.en: An open yellow flower on a vine
image.alt.vi: Bông hoa vàng đã nở trên dây

#### item q4_pumpkin
label.en: young pumpkin
label.vi: quả bí non
image.brief: [ảnh] Một quả bí non xanh trên dây bí, đầu quả có thể còn dính cánh hoa héo, chụp gần, lá bí xung quanh; không tay, không chữ. Cùng kiểu chụp với `tray_bud`, `tray_pumpkin_flower` (ba thẻ vuông). Hình gốc của cả chủ đề (món Chơi, bài 5 câu w1). Từ khoá tìm ảnh (EN): young pumpkin on vine; baby pumpkin with flower
image.alt.en: A small pumpkin on the vine
image.alt.vi: Quả bí non trên dây

#### item q4_bud
label.en: pumpkin bud
label.vi: nụ hoa bí
image.brief: [ảnh] Ảnh thật khác `tray_bud`: một nụ hoa bí khác, cánh vàng còn khép trên dây, chụp gần, không tay, không chữ (CC0, RoRo). Từ khoá tìm ảnh (EN): pumpkin flower bud
image.alt.en: Closed yellow petals on a vine
image.alt.vi: Cánh vàng còn khép trên dây bí

### q5
id: 5dfc5ab0-e7ae-448f-956b-5540af1c8111
format: single_choice
version: 1
dok: 2
> dựa trên ô Stem (câu chính thân đỡ lá và hoa; hình thân xanh mảnh) và ô Four parts
prompt.en: It is thin and green. It holds a flower. Which part?
prompt.vi: Nó mảnh và xanh. Nó đỡ một bông hoa. Đó là bộ phận nào?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look closely between the roots and the flower.
hint.vi: Em nhìn kỹ phần giữa rễ và bông hoa nhé.
explanation_correct.en: Yes! A stem holds up leaves and flowers.
explanation_correct.vi: Đúng rồi! Thân đỡ lá và hoa.
explanation_wrong.en: The answer is the stem. It holds the flower.
explanation_wrong.vi: Đáp án là thân. Thân đỡ bông hoa.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #7 4·q5):** câu cũ "A mango grows from which part?" (ý 4.3, đã hỏi sáu lần) thay bằng câu hỏi ý chính hai (4.2 nhìn kỹ để thấy từng bộ phận, chưa hỏi) kèm ý một (bốn bộ phận). `## Lộ trình` ghi câu 5 là `single_choice`: câu mới **giữ SC**, không đổi khoá format; không chuyển sang q4 (`order_sequence` cũ nụ → hoa → quả, ý 4.3, không có ý nào khác ở ô đó). Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, nhãn và `feedback` lựa chọn đổi (`q5_stem`, `q5_leaf`).
> DOK 2: bé đối chiếu ba đặc điểm nhìn thấy (mảnh, xanh, đỡ hoa) với bộ phận, như ô Look closely ("Look closely to see each part.") và ô Stem. Ba câu ngắn, mỗi câu dưới tám từ EN. Lá cũng xanh nhưng không đỡ hoa; rễ ở dưới đất. Khác câu q3 (`true_false` DOK 1 nhớ lại "A stem holds up the flowers."): câu này không gọi tên bộ phận, bé phải tự nhận ra. Đáp án đúng vẫn ở chỗ hai trong file.
> 29/11 đêm: `feedback.en` của `q5_leaf` chín từ ("A leaf is green, but it holds no flower.") rút còn tám ("Leaves are green, but they hold no flowers."); VI giữ.

#### option q5_leaf
correct: false
feedback.en: Leaves are green, but they hold no flowers.
feedback.vi: Lá cũng xanh, nhưng lá không đỡ hoa.
label.en: leaf
label.vi: lá cây
image.brief: [ảnh] Một chiếc lá khoai môn to, xanh, chụp gần, không hoa, không chữ (ảnh có sẵn của Discoverer, PD). Từ khoá tìm ảnh (EN): taro leaf
image.alt.en: A green leaf
image.alt.vi: Một chiếc lá xanh

#### option q5_stem
correct: true
label.en: stem
label.vi: thân
image.brief: Dùng lại hình `explore_stem`. Từ khoá tìm ảnh (EN): zinnia plant stem
image.alt.en: A green stem
image.alt.vi: Thân cây xanh
> `alt` riêng ở chỗ này (ảnh gốc "A green stem with a flower" có chữ "flower" của câu hỏi).

#### option q5_root
correct: false
feedback.en: Roots stay under the ground.
feedback.vi: Rễ nằm dưới mặt đất.
label.en: roots
label.vi: rễ cây
image.brief: Dùng lại hình `explore_roots` ở bài `cay-quanh-em/cay-to-re-than-canh-la`. Từ khoá tìm ảnh (EN): tree roots exposed
image.alt.en: Big roots at the bottom of a tree
image.alt.vi: Rễ to ở gốc cây

### q6
id: 315bb483-22ac-4b19-a326-47dfaa200c69
format: true_false
version: 2
dok: 2
misconception: plant_same_all_year
> dựa trên ô Bud, flower, fruit (câu chính "A plant changes: bud, flower, then fruit.")
prompt.en: A flowering plant looks the same next month.
prompt.vi: Tháng sau, cây hoa trông vẫn y như cũ.
image.brief: Dùng lại hình `explore_parts`.
image.alt.en: A flowering plant with its roots
image.alt.vi: Cây có hoa còn nguyên rễ
answer: false
hint.en: Think of the pumpkin vine.
hint.vi: Em nghĩ tới dây bí nhé.
explanation_correct.en: A plant has buds, then flowers, then fruit.
explanation_correct.vi: Cây có nụ, rồi ra hoa, rồi kết quả.
explanation_wrong.en: This is false. A plant changes over time.
explanation_wrong.vi: Câu này sai. Cây đổi dần theo thời gian.
feedback_true.en: A bud opens and changes into a flower.
feedback_true.vi: Nụ nở ra và đổi thành hoa.
> Câu misconception (`plant_same_all_year`), DOK 2: bé chỉ thấy cây ở một lúc dễ nghĩ cây luôn như thế và chạm Đúng. Bé áp ý chính ba và câu q4 để bác câu nói. Câu chỉ kiểm một việc: cây có đổi theo thời gian không.
> Hình là một cây có hoa (vật được nói tới), không phải chuỗi nụ, hoa, quả. `explanation_correct` là đúng câu `correction` ở `_topic.md`.

## Từ vựng

### stem
id: 1ec1097c-c2b0-4f82-a491-711de84b5c3d
tier: core
term.en: stem
term.vi: thân
example.en: The stem is green and thin.
example.vi: Thân cây xanh và mảnh.
image.brief: Dùng lại hình `explore_stem`. Từ khoá tìm ảnh (EN): zinnia plant stem
image.alt.en: A green stem with a flower
image.alt.vi: Thân xanh mang bông hoa

### flower
id: 659719f2-42d5-41f3-ad4f-c434fafad659
tier: core
term.en: flower
term.vi: bông hoa
example.en: A flower grows at the top.
example.vi: Bông hoa mọc ở phía trên.
image.brief: Dùng lại hình `explore_look`. Từ khoá tìm ảnh (EN): Portulaca grandiflora
image.alt.en: Bright flowers with thick leaves
image.alt.vi: Hoa tươi màu có lá mọng
> Trùng có chủ ý với từ `extra` `flower` của *Thời tiết và các mùa* bài 2 (`thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`); ở bài này nâng lên `core` (bộ phận chính của cây có hoa).

### bud
id: 21e8d566-f9ad-42ef-babb-2b471d6ed4e4
tier: extra
term.en: bud
term.vi: nụ hoa
example.en: This bud will open soon.
example.vi: Nụ này sắp nở.
image.brief: Dùng lại hình `tray_bud`. Từ khoá tìm ảnh (EN): pumpkin flower bud
image.alt.en: Closed yellow petals on a vine
image.alt.vi: Cánh vàng còn khép trên dây bí

### flowering_plant
id: f856d974-decf-4517-a731-196f83ebfa29
tier: extra
term.en: flowering plant
term.vi: cây có hoa
example.en: A chilli is a flowering plant.
example.vi: Cây ớt là cây có hoa.
image.brief: Dùng lại hình `explore_parts`.
image.alt.en: A flowering plant with its roots
image.alt.vi: Cây có hoa còn nguyên rễ
> Thay từ `fruit` ticket gợi ý cho bài này: `fruit` là từ `core` của bài 5 (một từ một lần trong chủ đề). [CẦN KIỂM] tên EN "flowering plant" với trẻ.

## Thưởng

### portulaca_card
id: 617bd2e4-1036-41d7-965c-9450b4489f74
set: plants
rarity: common
name.en: Ten o'clock flower
name.vi: Hoa mười giờ
tag.en: Opens in the morning sun
tag.vi: Nở khi nắng lên
fact.en: It opens wide when the Sun is bright.
fact.vi: Trời nắng to, hoa mười giờ nở xoè.
image.brief: Dùng lại hình `explore_look`. Từ khoá tìm ảnh (EN): Portulaca grandiflora
image.alt.en: Bright flowers with thick leaves
image.alt.vi: Hoa tươi màu có lá mọng
> [CẦN KIỂM] Hoa mười giờ nở khi nắng lên (khoảng giữa buổi sáng), khép lại khi chiều; tên EN "ten o'clock flower".

## Ghi chú cho hoạ sĩ

- **Loại hình:** ảnh chụp thật, trừ `explore_parts` là hình vẽ (mục `own` `flowering-plant-roots.jpg`, `changes: ["drawn"]`, credit "Science Kids"; dùng ở ô Học, q6, từ `flowering_plant`, mỗi chỗ một hình đứng riêng). Kệ Chơi và mọi câu có lựa chọn là ảnh chụp. Không tay người, không chậu có chữ.
- **Hình vẽ, hình gốc của cả chủ đề:** cây có hoa còn nguyên rễ (`explore_parts`, đã vẽ).
- **Ảnh mới, hình gốc của cả chủ đề (giữ đúng key, `alt`, truy vấn đầu ở `_topic.md`):** hoa mười giờ (`explore_look`), nụ hoa bí (`tray_bud`), hoa bí đã nở (`tray_pumpkin_flower`), quả bí non (`q4_pumpkin`).
- **Ảnh mới chỉ dùng ở bài này:** cây hoa có thân xanh rõ (`explore_stem`), cây ớt có hoa và quả (`explore_changes`).
- **Ảnh dùng lại:** bài 3 `explore_tree_trunk` (w1), `explore_roots` (q1, q5); *Sinh vật sống ở đâu?* bài 2 `explore_sensitive` (w2), bài 3 `explore_alive` (w1, q1, q5), `tray_marble` (món Chơi); *Cơ thể của em* bài 6 `tray_green_mango` (món Chơi, q3); *Gọi tên và nhóm động vật* bài 3 `explore_eggs` (món Chơi), bài 1 `w1` (hàng rào tre).
- **`alt` riêng:** q1 `q1_flower` dùng `explore_look` với `alt` "Bright pink petals" · "Những cánh hoa hồng tươi".
- **Ảnh khó:** ba thẻ q4 cùng cây bí (nụ khép, hoa nở, quả non), cùng kiểu chụp, khung vuông; cây ớt cùng lúc có hoa và quả.
- **Màu:** Học: bốn bộ phận `gi_dong`, thân `vang_hoe`, nhìn kỹ `cham`, nụ hoa quả `nau_dat`. Giỏ: quả `gi_dong`, nụ `cham`, hoa `vang_hoe` (nhóm `limit` `do_son` cũ đã bỏ).
- **Màn giỏ (SK-071 bước 2, 29/11):** giỏ "Fruit" là cây cà chua có quả `cay-quanh-em/rau-qua-ta-an-la-phan-nao-cua-cay` `explore_eat_fruits` (thẻ: quả xoài xanh, quả bí non); giỏ "Bud" là nụ sen còn khép (**ảnh mới** `tray_buds`, brief ở khối giỏ; thẻ: nụ hoa bí); giỏ "Flower" là hoa sen nở `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha` `w1_lotus` (thẻ: hoa bí, hoa mười giờ). Ảnh giỏ khung vuông; nụ sen và hoa sen nên cùng kiểu chụp (cận, nền ao) để bé so khép, xoè. Bỏ thẻ trứng (`explore_eggs`, gốc ở *Gọi tên và nhóm động vật*), bi thuỷ tinh (`tray_marble`, gốc ở *Sinh vật sống ở đâu?*). Dòng "Ảnh dùng lại" ở trên là trước SK-071.
- **Ảnh mới (một):** nụ sen hồng còn khép (`tray_buds`; ảnh thật miễn phí cho phép thương mại, không AI; không có bông đã nở trong khung).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_look` hoa mười giờ | ô Học, thẻ, q1, q3, từ `flower`, thẻ thưởng | 6 (từ trước; SK-077) |
  | `tray_bud` nụ hoa bí | thẻ, q3, q4, từ `bud` | 4 (từ trước; SK-077) |
  | `tray_pumpkin_flower` hoa bí | thẻ, q4, q5 | 3 |
  | `q4_pumpkin` quả bí non | thẻ, q4 | 2 |
  | `nem-va-so/tray_green_mango` xoài xanh | thẻ, q3 | 2 |
  | `rau-qua-ta-an-la-phan-nao-cua-cay/explore_eat_fruits` cà chua | giỏ "Fruit" | 1 |
  | `tray_buds` nụ sen (mới) | giỏ "Bud" | 1 |
  | `con-vat-nuoi-trong-nha/w1_lotus` hoa sen | giỏ "Flower" | 1 |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (stem, flower). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_fruits`, `tray_buds`, `tray_flowers`, theo thứ tự mở), năm thẻ, không món bẫy. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Sai). Quiz `single_choice` (q1, q3, q5; ba lựa chọn), `true_false` (q2 Đúng, q6 Sai), `order_sequence` (q4). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`plant_same_all_year`). Không có `labels` ở câu `true_false`.
- **`order_sequence` q4:** thứ tự đúng `q4_bud`, `q4_flower`, `q4_pumpkin`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Fruit" mở; chạm Nụ hoa bí → thẻ về kệ, đọc `feedback` ("Are its petals open or closed?"); chạm Quả xoài xanh, Quả bí non → giỏ đóng, giỏ "Bud" mở; chạm Hoa bí → về kệ, đọc `feedback` ("Look! Are its petals wide open?"); chạm Nụ hoa bí → giỏ đóng, giỏ "Flower" mở; chạm Hoa bí, Hoa mười giờ → `done` và mũi tên sang Quiz.
- **Khay cũ (lịch sử, `fill_no_limit`, SK-072):** ba nhóm `required`, nhóm `limit` Not from a plant, bảy món; ví dụ kiểm cũ không còn dùng.
- **Khoá Chơi đổi 29/11 (SK-071 bước 2):** bỏ `tray_eggs`, `tray_marble`; khoá giỏ `tray_fruits`, `tray_buds`, `tray_flowers` là khoá nhóm cũ; `tray_buds` có ảnh mới (nụ sen).
- **Khởi động trỏ:** w1 → `cay-quanh-em/cay-to-re-than-canh-la` (bài 3 phải có id trước), w2 → `sinh-vat-song-o-dau/vat-song-nao-cung-cu-dong` (đã có id).
- **Từ EN có thể ngoài Starters/Movers:** stem, bud, flowering plant, hand lens, hollow, water spinach, chilli, pumpkin, vine, petals, sensitive plant, ten o'clock flower.
