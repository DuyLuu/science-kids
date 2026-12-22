---
id: b56ad288-e43f-4644-944d-0b4078968791
topic: cay-quanh-em
slug: cay-moc-len-tu-hat
order: 1
stage: opener
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: sequence
---

## Tiêu đề
en: Plants from seeds
vi: Cây mọc lên từ hạt
> Giữ đúng tên ở `content/syllabus.json` (key `identifying-plants-and-their-basic-parts`, bài số một).

## Mục tiêu
en: I know many plants grow from seeds.
vi: Em biết nhiều cây mọc lên từ hạt.
> Trạng thái: **nháp do AI soạn, chưa duyệt.** Soi Explorer lô E3 (SK-163, content-editor W, 11/12): sửa tại chỗ; `mung bean`, `shoot`, `sprouting bean`, `seedling` nạp tên thấy được (có hình lúc nói), `sprout` giữ là thuật ngữ khái niệm duy nhất. Ticket gốc SK-051 (18/11/2026). Mọi dòng `id:` để trống; chạy `ids` sau `_topic.md`, trước bài 2.
> Sườn: Oak Y2 *Growing plants* L1 `plants-from-seeds` (`docs/oak/growing-plants.md`). Ý mở đầu "cây quanh nhà, quanh trường" của Y1 L1 thành ví dụ một ô Seeds. Phần gieo hạt, theo dõi nhiều ngày của sườn thành chuỗi ba hình (câu q4); kính lúp không dùng.
> Sửa `trees_not_from_seeds` ở ô Big trees, câu q5 và câu q6 (gắn key).
> Chữ bé nghe chỉ nói "many plants" · "nhiều cây", không "mọi cây", "cây nào cũng", "every plant", "all plants grow from seeds" (SK-051).

## Ý chính
1.en: Many plants grow from seeds.
1.vi: Nhiều cây mọc lên từ hạt.
2.en: Seeds have many shapes and sizes.
2.vi: Hạt có nhiều hình, nhiều cỡ.
3.en: The root grows down. The shoot grows up.
3.vi: Rễ mọc xuống, mầm vươn lên.
> Từ cụ thể tới trừu tượng: hạt bé cầm được, so hình và cỡ các hạt, rồi điều xảy ra khi hạt nảy mầm.
> K1–K16 (SK-163, 11/12): K1 Đạt (ô đầu hạt đậu xanh, câu chính không là định nghĩa); K2 Đạt; K3 Đạt (`shoot` lần nói đầu `explore_sprout` thấy mầm; `sprout` đứng sau tả "hút nước"); K4 Đạt (`fact` ô đầu so với "cây con tí hon", có `[CẦN KIỂM]`); K5 Đạt (mạch kể hạt, cỡ hạt, nảy mầm, cây to); K6 Đạt (ô nhiều nhất 14 từ); K7 sửa hai câu VI (w1, q3); K8–K9 Đạt; K10 thêm dòng `>` cho mọi câu; K11 Đạt ("Only" chỉ giới hạn, không phủ định); K12 Đạt; K13 sửa q5; K14 = 1 (`sprout`; `shoot`, `mung bean`, `sprouting bean`, `seedling` là tên thấy được); K15 Đạt; K16 Đạt.
> version giữ 1 (SK-163): chỉ đổi lời (VI w1, q3; giải thích q5); không đổi đáp án, lựa chọn, điều được hỏi.
> [CẦN KIỂM] "Nhiều cây mọc lên từ hạt": dương xỉ, rêu không có hạt; mía, sắn trồng bằng khúc thân. Bài không nói "mọi cây".

## Khởi động

> Hai câu. w1 ôn *Sinh vật sống ở đâu?* bài một (cây là vật sống, cây lớn lên), theo SK-051. w2 ôn *Cơ thể của em* bài sáu (chủ đề ngay trước; ô Touch: mít có gai), nối sang hạt mít ở ô Shapes and sizes hôm nay (vỏ có gai, hạt nhẵn).

### w1
id: 22f34bc6-ae06-4a6e-a4c8-e01269a8430c
format: true_false
version: 2
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/vat-song-hay-khong-song
> ôn bài sinh-vat-song-o-dau/vat-song-hay-khong-song, ô Plants (câu chính "They grow.", hình cây non)
prompt.en: A young plant grows bigger.
prompt.vi: Cây non sẽ lớn dần lên.
image.brief: Dùng lại hình `explore_plants` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): young vegetable seedlings soil row
image.alt.en: Young plants in the soil
image.alt.vi: Cây non mọc trên đất
answer: true
hint.en: Think of rice growing in the field.
hint.vi: Em nghĩ tới cây lúa ngoài đồng nhé.
explanation_correct.en: Yes! Plants grow, because they are alive.
explanation_correct.vi: Đúng rồi! Cây lớn lên, vì cây là vật sống.
explanation_wrong.en: This is true. Young plants grow bigger.
explanation_wrong.vi: Câu này đúng. Cây non sẽ lớn dần.
feedback_false.en: A rice plant grows tall, day by day.
feedback_false.vi: Cây lúa lớn cao lên từng ngày.
> SK-193: câu cũ "A young plant stays small forever." (Sai) lộ đáp án vì chữ "forever"; đổi thành câu khẳng định, đáp án Đúng. Gợi ý nhắc ví dụ "a rice plant grows tall" của ô Plants bài nguồn (từ SK-070 lô 1, 25/11, app không đọc ví dụ đó; gợi ý vẫn đúng vì cây lúa ngoài đồng là cảnh bé quen, và câu chính ô Plants "They grow." đủ cho câu này).

### w2
id: 3167f110-42d1-4617-b912-3f0e61edcb48
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: co-the-cua-em/nem-va-so
> ôn bài co-the-cua-em/nem-va-so, ô Touch (câu chính "prickly", hình quả mít gai; E2 đổi `fact` thành "biggest fruit", ô còn đúng)
prompt.en: A jackfruit has a smooth skin.
prompt.vi: Vỏ quả mít nhẵn nhụi.
image.brief: Dùng lại hình `explore_feel` ở bài `co-the-cua-em/nem-va-so`. Từ khoá tìm ảnh (EN): jackfruit whole close up
image.alt.en: A jackfruit
image.alt.vi: Quả mít
answer: false
hint.en: Look closely at its skin.
hint.vi: Em nhìn kỹ vỏ quả mít nhé.
explanation_correct.en: A jackfruit skin is prickly.
explanation_correct.vi: Vỏ quả mít sần sùi, có gai.
explanation_wrong.en: This is false. Its skin is prickly.
explanation_wrong.vi: Câu này sai. Vỏ mít có gai.
feedback_true.en: Tiny spikes cover a jackfruit.
feedback_true.vi: Vỏ mít phủ đầy gai nhỏ.
> Câu mới, khác câu q3 "Which one feels prickly?" của bài nguồn. Không rủ bé sờ (chỉ nhìn ảnh).

## Học

> Câu hỏi trục: Cây bắt đầu từ đâu và lớn lên thế nào? (ô cuối "Big trees, too" trả lời: cả cây to cũng mọc từ một hạt)
> Bốn ô: hạt (hạt đậu xanh), hạt nhiều hình nhiều cỡ (hạt mít), hạt nảy mầm (rễ xuống, mầm lên), cây to cũng từ hạt (cây xoài). Ô cuối sửa `trees_not_from_seeds`.
> Ví dụ một ô Seeds đưa ý "cây quanh em" (cây to, cây hoa, rau quanh nhà); ví dụ ba là lời dặn an toàn về hạt (SK-051 mục An toàn).
> SK-070 lô 3 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Ý câu q5 ("hạt nào ra cây nấy", ví dụ hai ô Seeds) nay dựa vào câu chính ô "Big trees, too" ("A big mango tree grows from a seed.") và gợi ý q5. Ý câu q2 (hạt đậu nhỏ, hạt mít to; ví dụ một, hai ô "Shapes and sizes") dựa vào câu chính ô đó và ảnh hai ô đầu (đậu xanh, hạt mít). Lời dặn "đừng nhét hạt vào mũi, vào tai" (ví dụ ba ô Seeds) **không chuyển vào `fact`**: SK-051 chỉ buộc "không câu nào rủ bé cho hạt vào miệng, mũi, tai", không buộc có lời dặn; luật Quyết định 29 (lời dặn an toàn trong `fact` chỉ khi `_topic.md` buộc). PM chốt bỏ 26/11, Quyết định 34. Bảng hệ quả ở SK-070 mục "Content-editor lô 3".

### explore
id: 82334c66-65c2-42ef-a1fa-1f9566d7bb55
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_seeds
label.en: Seeds
label.vi: Hạt
color: nau_dat
sentence.en: Many plants grow from seeds.
sentence.vi: Nhiều cây mọc lên từ hạt.
fact.en: Each seed has a tiny baby plant inside.
fact.vi: Trong mỗi hạt có một cây con tí hon.
> [CẦN KIỂM] K4 (SK-164 vòng 2): "cây con tí hon trong hạt" là so sánh về điều bé không thấy (phôi trong hạt; ảnh là hạt đậu khô). Nguồn đã mở 26/11 ở dòng "Đã kiểm SK-111" ngay dưới (Kew, NYBG); chờ người có chuyên môn kiểm cách nói "cây con".
> Đã kiểm SK-111 (Kew, NYBG) Trong hạt có phôi (một cây con rất nhỏ, có rễ mầm, thân mầm, lá mầm). Nguồn (đã mở 26/11): Royal Botanic Gardens, Kew, "What is a seed?", https://www.kew.org/read-and-watch/what-is-a-seed ("The embryo is essentially a very small version of the young plant."); New York Botanical Garden, "What Is a Seed?", https://www.nybg.org/planttalk/what-is-a-seed/ ("The embryo is a tiny plant that has a root, a stem, and one or more leaves."). Hạt lan có phôi chưa phát triển, vẫn là phôi.
> Luật 7: ảnh hạt đậu xanh khô nguyên vỏ, không thấy phôi. "Each seed" nói về hạt, không nói "mọi cây mọc từ hạt" (luật chủ đề số mười lăm). Không trùng câu ví dụ từ `seed` ("A seed can grow into a plant."). Không lời dặn an toàn (dòng `>` đầu mục Học).
image.brief: [ảnh] Một nắm hạt đậu xanh khô đựng trong bát gốm nhỏ hoặc rải trên nền trơn, chụp gần từ trên xuống, thấy rõ từng hạt nhỏ, tròn, xanh; không tay người, không bao bì, không chữ. Ảnh vuông hoặc ngang có khoảng trống (khung vuông ô Học, món Chơi; thẻ ba lựa chọn 5:2; thẻ từ 2:1; câu q4 và bảng ráp dùng hình vẽ `arrange_seeds`, không dùng ảnh này). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): mung bean seeds; Vigna radiata seeds; green gram bowl
image.alt.en: Small mung beans
image.alt.vi: Đậu xanh nhỏ
examples.1.en: trees, flowers and vegetables around us
examples.1.vi: cây to, cây hoa và rau quanh em
examples.2.en: each seed makes its own plant
examples.2.vi: hạt của cây nào mọc ra cây ấy
examples.3.en: keep seeds out of noses and ears
examples.3.vi: đừng nhét hạt vào mũi, vào tai
> K1, K3: `explore_seeds` cho thấy nhiều hạt đậu xanh khô nhỏ, tròn; câu chính nói "seeds" khi bé đang nhìn đúng những hạt đó (tên thấy được `seed`, `mung bean`).
> `alt` cố ý không có chữ "seed" · "hạt" (ảnh là đáp án câu q1 "Which one is a seed?"; Quy ước hình số sáu).
> Ví dụ hai dạy trước câu q5 (hạt xoài mọc ra cây xoài). Ví dụ ba là lời dặn an toàn duy nhất về hạt trong chủ đề. Từ SK-070 lô 3 hai ví dụ này không còn được đọc (dòng `>` đầu mục Học).
> [CẦN KIỂM] Một số hạt có độc (đậu sống, hạt táo); bài không nêu tên, chỉ dặn không nhét hạt vào mũi, tai.

#### group explore_jackfruit_seeds
label.en: Shapes and sizes
label.vi: Nhiều hình, nhiều cỡ
color: vang_hoe
sentence.en: Seeds have many shapes and sizes.
sentence.vi: Hạt có nhiều hình, nhiều cỡ.
fact.en: A jackfruit holds lots of big seeds.
fact.vi: Một quả mít có rất nhiều hạt to.
> version giữ 1 (SK-164): K3, `fact` cũ nói hạt cọ mà hình ô là hạt mít. Câu mới nói đúng điều thấy trong ảnh đống hạt mít; không số, không so sánh; không trùng `fact` thẻ mít ("Its fruit grows right on the trunk."). Quiz không dựa vào `fact` này (q2 dựa câu chính "many shapes and sizes"). Cờ cũ đã bỏ cùng câu cũ; dòng dưới giữ làm lịch sử (SK-111), không còn là cờ. Lịch sử, `fact` cũ nói hạt dừa biển: Hạt dừa biển (*Lodoicea maldivica*, coco de mer) là hạt to nhất thế giới thực vật, dài khoảng ba mươi tới năm mươi xăng-ti-mét, to hơn đầu một em bé năm tới bảy tuổi. Nguồn (đã mở 26/11): Guinness World Records, "Largest seed", https://www.guinnessworldrecords.com/world-records/66399-largest-seed ("The largest seeds of any plant belongs to the coco-de-mer, Lodoicea maldivica." · "each measuring up to 50 cm (19.6 in) long"); Science News Explores (Society for Science), "Picture this: World's biggest seed", https://www.snexplores.org/article/picture-world%E2%80%99s-biggest-seed ("Coco-de-mer palms (Lodoicea maldivica) produce these monster nuts, which are a type of seed."). Phụ: University of Coimbra, "Coco de mer", https://www.uc.pt/en/our-uc/knowledge-centre/coco-de-mer/ ("The coco de mer is the world's largest seed, weighing between 15 and 20 kg."). Ý "to hơn đầu em" suy từ chiều dài tới năm mươi xăng-ti-mét. SK-111 giữ cờ: dòng số liệu (cỡ hạt); nguồn đỡ con số, phép so với đầu em là suy luận, chờ người kiểm.
> Luật 7: ảnh hạt mít (đống hạt, thấy "nhiều" và "to"). Không con số, không đơn vị. Không trùng câu ví dụ từ vựng.
image.brief: [ảnh] Một đống hạt mít to, nhẵn, màu nâu nhạt hoặc trắng ngà đặt trên đĩa hay nền trơn, chụp gần; không có múi mít, không dao, không tay người, không chữ. Ảnh ngang có khoảng trống (khung vuông ô Học và món Chơi; khung 4:3 câu q2). Từ khoá tìm ảnh (EN): jackfruit seeds; Artocarpus heterophyllus seeds
image.alt.en: Big jackfruit seeds
image.alt.vi: Những hạt mít to
examples.1.en: tiny, round mung beans
examples.1.vi: hạt đậu xanh nhỏ, tròn
examples.2.en: big, smooth jackfruit seeds
examples.2.vi: hạt mít to, nhẵn
examples.3.en: a big, flat mango seed
examples.3.vi: hạt xoài to, dẹt
> Ví dụ một và hai dạy trước câu q2 và gợi ý của nó. Hạt xoài chỉ nói, không ảnh. Từ SK-070 lô 3 ví dụ không còn được đọc: câu q2 dựa vào câu chính ô này ("many shapes and sizes") và ảnh hai ô đầu (đậu xanh nhỏ, hạt mít to).
> [CẦN KIỂM] Hạt mít to, vỏ nhẵn; hạt xoài to, dẹt (nói phần hạt có vỏ cứng bọc ngoài).

#### group explore_sprout
label.en: Root and shoot
label.vi: Rễ và mầm
color: cham
sentence.en: The root grows down. The shoot grows up.
sentence.vi: Rễ mọc xuống, mầm vươn lên.
fact.en: Seeds soak up water, then sprout.
fact.vi: Những hạt giống hút nước, rồi mới nảy mầm.
> Đã kiểm SK-111 (RHS, UF IFAS) Hạt hút nước, trương lên, rồi mới nảy mầm (bước đầu của nảy mầm). Nguồn (đã mở 26/11): Royal Horticultural Society (RHS School Gardening), "Seed sowing glossary", https://www.rhs.org.uk/education-learning/school-gardening/resources/getting-started/seed-sowing-glossary ("It starts with the seed coat absorbing water, expanding and splitting"); University of Florida IFAS, Plant Propagation, "Seed germination: imbibition", https://propg.ifas.ufl.edu/04-seeds/03-germination/08-seedsgermination-imbibition.html ("for germination to begin the seed must become hydrated.").
> Câu chính đã tám từ nên `fact` sáu từ (chữ in mười bốn). Không nói rễ hút nước (ranh giới SK-051), chỉ nói hạt hút nước. Gần ý câu ví dụ từ `soil` ("Seeds sprout in wet soil."), khác chữ, khác ý (hạt hút nước trước); app không đọc câu ví dụ từ vựng. Không chữ khoá câu q4 ("The root comes out before the leaves" là gợi ý, không vào `fact`).
image.brief: [hình vẽ] Một hạt đậu xanh đang nảy mầm nằm ở mặt đất, nhìn ngang như mặt cắt: phía dưới là đất nâu, một rễ trắng dài có vài rễ con đâm xuống; phía trên là nền kem, một mầm xanh có hai lá non vươn lên; vẽ gần thực tế, không tay người, không chữ, không mũi tên, không nét viền. Khung vuông ô Học, thẻ ráp hình; khung 4:3 câu q3; thẻ từ 2:1. Cùng nét, cùng nền với `arrange_seeds`, `arrange_seedling` (ba thẻ bảng ráp; trước E2 29/11 tối là ba thẻ câu q4). Hình gốc của cả chủ đề (SK-051 quyết định 10, đã vẽ).
image.alt.en: A bean seed with a root and shoot
image.alt.vi: Hạt đậu có rễ và mầm
examples.1.en: the seed cracks open
examples.1.vi: vỏ hạt nứt ra
examples.2.en: the root goes into the soil
examples.2.vi: rễ đâm xuống đất
examples.3.en: the shoot reaches for the light
examples.3.vi: mầm vươn lên đón ánh sáng
> Ví dụ ba nối sang bài 2 (cây cần ánh sáng). Không nói "rễ hút nước", "rễ tìm nước" (ranh giới SK-051).
> [CẦN KIỂM] Khi hạt nảy mầm, rễ nhú ra trước, đâm xuống; mầm vươn lên trên mặt đất.

#### group explore_big_tree
label.en: Big trees, too
label.vi: Cả cây to
color: gi_dong
sentence.en: A big mango tree grows from a seed.
sentence.vi: Cây xoài to cũng mọc lên từ một hạt.
fact.en: Some mango trees grow taller than houses.
fact.vi: Có cây xoài còn cao hơn cả ngôi nhà.
> [CẦN KIỂM] Cây xoài trưởng thành có thể cao mười tới ba mươi mét, cao hơn nhà một, hai tầng. Nguồn (đã mở 26/11): University of Florida IFAS (EDIS), "Mango Growing in the Florida Home Landscape", https://ask.ifas.ufl.edu/publication/MG216 ("Left unpruned many mango varieties become medium to large (30 to 100 ft; 9.1 to 30.5 m) trees."); Purdue University NewCROP, J. Morton, "Mango", https://hort.purdue.edu/newcrop/morton/mango_ars.html ("The mango tree is erect, 30 to 100 ft (roughly 10-30 m) high"). "Cao hơn ngôi nhà" suy từ chín tới ba mươi mét. SK-111 giữ cờ: dòng số liệu (chiều cao cây); nguồn đỡ con số, chờ người kiểm.
> Câu chính tám từ nên `fact` bảy từ (chữ in mười lăm). `fact` không nói mệnh đề sửa của câu q6 (`trees_not_from_seeds`; Quyết định 26): bằng chứng là câu chính ô này. Hợp ảnh cây xoài to. Cùng khuôn so sánh với ô "Shapes and sizes" (hai ô không liền nhau).
image.brief: [ảnh] Cả một cây xoài to ngoài vườn hay ven đường, thấy gốc, thân, tán lá rộng, có thể thấy vài chùm quả; chụp từ xa vừa, trời sáng; không người nhìn rõ mặt, không nhà che mất cây, không biển, không chữ. Ảnh ngang (khung vuông ô Học, thẻ ba lựa chọn 5:2 câu q5, khung 4:3 câu q6). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): mango tree; Mangifera indica tree; mango tree orchard
image.alt.en: A big mango tree
image.alt.vi: Cây xoài to
examples.1.en: it starts as a young plant
examples.1.vi: lúc đầu chỉ là một cây non
examples.2.en: it grows for many years
examples.2.vi: cây lớn lên trong nhiều năm
examples.3.en: jackfruit trees grow from seeds, too
examples.3.vi: cây mít cũng mọc lên từ hạt
> Ô sửa `trees_not_from_seeds`: câu chính là đúng câu `correction` ở `_topic.md`.
> [CẦN KIỂM] Cây xoài, cây mít mọc được từ hạt (người trồng thường ghép, chiết cành; bài không nói cách trồng); cây xoài lớn trong nhiều năm.

### new_words
id: 8dcbed32-b412-404e-adbe-92ebcfa3a318
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: seed, shoot

## Chơi

> SK-080 đợt 1 (content-editor 29/11 chiều, nháp AI): ráp hình `arrange_board` `row` "Từ hạt tới cây non", đúng layout ghi chờ ở SK-071 bước 2. Ba ô: Hạt đậu xanh → Giá đỗ (hạt nảy mầm) → Cây đậu con. Ba thẻ bé đặt, không ô mốc (bậc 1–2 của Explorer: ba thẻ; bài mở chủ đề). App tự vẽ hai mũi tên, không nhãn mũi tên. Ba thẻ là ba hình vẽ có sẵn cùng nét (từ E2 29/11 tối; trước là ba ảnh chụp, xem dòng `>` cuối khối `### arrange`), không hình mới.
> **Lệch đề xuất cũ (hàng cây xoài: hạt xoài → cây xoài non → cây xoài to), ghi lý do:** (1) câu q5 hỏi đúng "A mango seed grows into what?" (DOK 2) và câu q6 là `trees_not_from_seeds` (cây to không mọc từ hạt, Sai): hàng xoài đặt ngay trước Quiz làm sẵn đáp án cả hai câu, trong đó có câu misconception; (2) cần hai ảnh mới (hạt xoài, cây xoài non). Hàng đậu lấy lại đúng ý của khay cũ (hạt → nảy mầm → cây non, ý chính một và ba) và dùng ảnh chụp có sẵn. Hàng đậu gần câu q4 (`order_sequence` ba hình vẽ hạt, hạt nảy mầm, cây đậu con): **cần PM xem** có đổi câu q4 khi mở lại Quiz không *(đã xử lý E2 29/11 tối: PM chốt mục 8, câu q4 nay `true_false`)*. *Lớn lên* bài 5 (vòng đời đậu năm ô, `cycle`) là chủ đề sau, ở mức cao hơn (cả vòng), nên lặp ở đây là xoắn ốc, không trùng dạng.
> Chế độ từng ô một: ô đầu sáng; sai thì thẻ nảy về, app tự đọc `feedback`; sai hai lần thì thẻ đúng sáng. Không nút Xong.
> Bỏ khay cũ (SK-078): ảnh gốc `tray_seedling` chuyển sang từ `soil` (chỗ dùng lại trong bài), *Lớn lên* bài 5 đổi năm chỗ "Dùng lại hình" sang `soil` cùng lượt. Hạt mít, hàng rau non không làm thẻ thừa (Explorer không thẻ nhiễu); bi thuỷ tinh, bóng cao su bỏ (grep 29/11: `tray_ball`, `tray_marble` của bài này chỉ là "Dùng lại hình", không bài nào trỏ khoá khay bài này).

### arrange
id: 3a69a2c8-663b-4f72-9181-075f42651d59
type: arrange_board
version: 1
layout: row
prompt.en: How does a seed grow?
prompt.vi: Hạt lớn lên thế nào?
messages.start.en: Tap what comes first.
messages.start.vi: Em chạm vào hình đầu tiên nhé.
messages.done.en: Seed, sprout, then a young plant!
messages.done.vi: Hạt, nảy mầm, rồi thành cây non!

#### slot arrange_s1
answer: arrange_seeds

#### slot arrange_s2
answer: arrange_sprouts

#### slot arrange_s3
answer: arrange_seedling

#### card arrange_seeds
label.en: Mung beans
label.vi: Hạt đậu xanh
image.brief: [hình vẽ] Một nhúm hạt đậu xanh nhỏ, tròn nằm trên mặt đất, nhìn gần; cùng nét, cùng nền với `explore_sprout` (đất nâu nhìn ngang như mặt cắt, nền kem phía trên); vẽ gần thực tế, không tay người, không chữ, không nét viền. Thẻ ráp hình vuông; khung 4:3 câu q4. Hình gốc từ E2 29/11 tối (trước là thẻ `q4_seed` của câu q4 `order_sequence`, đã vẽ; designer đổi khoá mục ảnh `q4.q4_seed` thành `arrange.arrange_seeds`).
image.alt.en: Mung beans on the soil
image.alt.vi: Đậu xanh trên mặt đất
feedback.en: Look! These seeds have not sprouted yet.
feedback.vi: Em nhìn kìa, hạt này chưa nảy mầm.

#### card arrange_sprouts
label.en: Sprouting bean
label.vi: Hạt đậu nảy mầm
image.brief: Dùng lại hình `explore_sprout`.
image.alt.en: A bean seed with a root and shoot
image.alt.vi: Hạt đậu có rễ và mầm
feedback.en: Look! A little root and shoot came out.
feedback.vi: Em nhìn kìa, rễ và mầm nhỏ đã nhú ra.

#### card arrange_seedling
label.en: Young bean plant
label.vi: Cây đậu con
image.brief: [hình vẽ] Cây đậu con trên đất: cùng cây đậu xanh với hình hạt nảy mầm `explore_sprout` nhưng lớn hơn, thân xanh cao hơn, có hai, ba lá non; cùng nét, cùng nền (đất nâu nhìn ngang như mặt cắt, nền kem phía trên); vẽ gần thực tế, không tay người, không chữ, không nét viền. Thẻ ráp hình vuông. Hình gốc từ E2 29/11 tối (trước là thẻ `q4_seedling` của câu q4 `order_sequence`, đã vẽ; designer đổi khoá mục ảnh `q4.q4_seedling` thành `arrange.arrange_seedling`).
image.alt.en: A young bean plant in the soil
image.alt.vi: Cây đậu con trên đất
feedback.en: Look! It has green leaves now.
feedback.vi: Em nhìn kìa, cây đã có lá xanh.
> **E2 29/11 tối (PM chốt sau E1 mục 4; tester SK-071 E1e mục 3):** thẻ `arrange_sprouts` không còn dùng ảnh giá đỗ `explore_dark` (giá đỗ mọc trong tối, là ảnh giỏ "No light" và đáp án câu q5 bài 2). Ảnh nảy mầm có ánh sáng **có sẵn** duy nhất là hình vẽ `explore_sprout` (mầm xanh, hai lá non, mọc trên mặt đất). Để cả bảng một kiểu hình (TEMPLATE "trên một kệ Chơi chỉ dùng một kiểu hình"), hai thẻ kia cũng đổi sang hai hình vẽ cùng nét, cùng cây đậu: `q4_seed` (nhúm đậu xanh trên đất), `q4_seedling` (cây đậu con). Ba hình vẽ này trước là ba thẻ câu q4 `order_sequence`; câu q4 nay đổi sang `true_false` (lặp đúng bảng ráp, PM chốt mục 8), nên ba hình chuyển sang bảng, số chỗ dùng mỗi hình không tăng. Nhãn thẻ giữa đổi "Bean sprouts" · "Giá đỗ" → "Sprouting bean" · "Hạt đậu nảy mầm" (giá đỗ là món ăn mọc trong tối; nhãn mới khớp hình). `alt` theo hình mới. Cần `tts` nhãn `arrange_sprouts` (EN, VI); ảnh ba thẻ: designer đổi mục chọn ảnh `arrange.arrange_seeds` ← mục `q4.q4_seed` (chuyển khoá), `arrange.arrange_sprouts` → `same_as` `learn.explore.explore_sprout`, `arrange.arrange_seedling` ← mục `q4.q4_seedling` (chuyển khoá); cả ba khung vuông (hình vẽ đã có bản vuông của thẻ `order_sequence`). Câu q4 mới dùng lại `arrange_seeds` ở khung 4:3 (cần crop 4:3). *Lớn lên* bài 5 có `arrange_seeds`, `arrange_seedling` riêng (ảnh chụp), không đổi.
> Explorer không đọc chữ: thẻ chỉ có ảnh, `label` là tên app đọc sau khi chạm (nhãn hai thẻ đầu, cuối đã có clip; nhãn thẻ giữa đổi E2, sinh lại). `feedback` tả điều nhìn thấy trong ảnh, sáu tới tám từ EN, không nói ô nào. `prompt` năm từ, `start` bốn từ, `done` sáu từ. Chữ mới **cần clip** EN và VI: `prompt`, `start`, `done`, ba `feedback`.
> [CẦN KIỂM] Giá đỗ là hạt đậu xanh nảy mầm (đã ghi ở bài 2). "Seeds have not sprouted yet" không phủ định hai lần: một chữ "not", nói điều nhìn thấy.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format (SK-193): `single_choice` (q1, q2, q3, q5; ba lựa chọn), `true_false` (q4 Đúng, q6 Đúng). Câu q4 `order_sequence` cũ (hạt → hạt nảy mầm → cây con) bỏ vì lặp đúng bảng ráp.
> Hình câu `single_choice` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.

### q1
id: ec99f275-5100-4200-b413-60be84158fbb
format: single_choice
version: 2
dok: 1
> dựa trên ô Seeds (câu chính "Many plants grow from seeds.", hình hạt đậu xanh là đáp án)
prompt.en: Which one is a seed?
prompt.vi: Cái nào là hạt?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for something small and hard.
hint.vi: Em tìm vật nhỏ và cứng nhé.
explanation_correct.en: Yes! A bean seed can grow into a plant.
explanation_correct.vi: Đúng rồi! Hạt đậu có thể mọc thành cây.
explanation_wrong.en: The answer is the beans. They are seeds.
explanation_wrong.vi: Đáp án là đậu xanh. Đó là những hạt đậu.
> DOK 1: nhớ lại ô Seeds. Lựa chọn sai: chiếc lá (bộ phận khác của cây) và viên sỏi (cũng nhỏ và cứng như hạt, nhưng không mọc thành cây).
> `explanation_correct` câu đầu "Yes!" một từ, câu sau tám từ.

#### option q1_leaf
correct: false
feedback.en: A leaf grows on a branch.
feedback.vi: Chiếc lá mọc trên cành cây.
label.en: leaf
label.vi: chiếc lá
image.brief: Dùng lại hình `explore_alive` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa green leaves branch
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây

#### option q1_beans
correct: true
label.en: mung beans
label.vi: hạt đậu xanh
image.brief: Dùng lại hình `explore_seeds`. Từ khoá tìm ảnh (EN): mung bean seeds
image.alt.en: Small mung beans
image.alt.vi: Đậu xanh nhỏ

#### option q1_stone
correct: false
feedback.en: A pebble cannot grow into a plant.
feedback.vi: Viên sỏi không mọc thành cây được.
label.en: pebble
label.vi: viên sỏi
image.brief: Dùng lại hình `explore_never` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): pebble on sand
image.alt.en: A pebble on the sand
image.alt.vi: Viên sỏi trên cát

### q2
id: 6af57b03-ea82-449d-8e32-bad4f17af466
format: single_choice
version: 2
dok: 1
> dựa trên ô Root and shoot (`fact` "Seeds soak up water, then sprout.")
prompt.en: What does a seed soak up first?
prompt.vi: Hạt hút gì vào trước rồi mới nảy mầm?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what rain brings.
hint.vi: Em nghĩ xem mưa mang gì tới nhé.
explanation_correct.en: Yes! Seeds soak up water, then sprout.
explanation_correct.vi: Đúng rồi! Hạt hút nước rồi mới nảy mầm.
explanation_wrong.en: The answer is water. Seeds drink it in.
explanation_wrong.vi: Đáp án là nước. Hạt hút nước vào.
> DOK 1: nhớ lại `fact` ô Root and shoot. SK-193: thay câu đúng/sai về cỡ hạt mít.

#### option q2_light
correct: false
feedback.en: Light helps later, when leaves come.
feedback.vi: Ánh sáng giúp cây khi đã có lá.
label.en: sunlight
label.vi: ánh nắng
image.brief: Dùng lại hình `explore_cloudy` ở bài `thoi-tiet-va-cac-mua/thoi-tiet-hom-nay`. Từ khoá tìm ảnh (EN): sun behind clouds
image.alt.en: Sunbeams through the clouds
image.alt.vi: Tia nắng xuyên qua mây

#### option q2_water
correct: true
label.en: water
label.vi: nước
image.brief: Dùng lại hình `q1_water` ở bài `co-the-cua-em/con-nguoi-cung-la-dong-vat`.
image.alt.en: A glass of water
image.alt.vi: Một cốc nước

#### option q2_sand
correct: false
feedback.en: A seed cannot soak up sand.
feedback.vi: Hạt không hút được cát.
label.en: sand
label.vi: cát
image.brief: Dùng lại hình `q4_dunes` ở bài `sinh-vat-song-o-dau/noi-song-cua-con-vat`.
image.alt.en: A sand hill
image.alt.vi: Đồi cát

### q3
id: 5af6e64c-8576-4361-bd4c-83d4a328569e
format: single_choice
version: 2
dok: 1
> dựa trên ô Root and shoot (câu chính "The root grows down. The shoot grows up.")
prompt.en: Which part grows down into the soil?
prompt.vi: Phần nào của cây đâm xuống đất?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what hides under ground.
hint.vi: Em nghĩ xem phần nào nằm dưới đất nhé.
explanation_correct.en: Yes! Roots grow down into the soil.
explanation_correct.vi: Đúng rồi! Rễ mọc đâm xuống đất.
explanation_wrong.en: The answer is the roots. They grow down.
explanation_wrong.vi: Đáp án là rễ. Rễ mọc đâm xuống.
> DOK 1: ý chính ba, gặp ở rễ cây to (vật chưa có trong bài). Câu cũ `true_false` "The shoot grows down into the soil." làm sẵn đáp án câu q4.

#### option q3_trunk
correct: false
feedback.en: A tree trunk stands up in the air.
feedback.vi: Thân cây mọc thẳng lên cao.
label.en: tree trunk
label.vi: thân cây
image.brief: Dùng lại hình `q1_trunk` ở bài `cay-quanh-em/cay-to-re-than-canh-la`.
image.alt.en: A thick tree trunk
image.alt.vi: Thân cây to

#### option q3_roots
correct: true
label.en: roots
label.vi: rễ cây
image.brief: Dùng lại hình `q1_roots` ở bài `cay-quanh-em/cay-to-re-than-canh-la`.
image.alt.en: Big roots at the foot of a tree
image.alt.vi: Rễ to ở gốc cây

#### option q3_flower
correct: false
feedback.en: A flower opens up in the air.
feedback.vi: Bông hoa nở ở phía trên cao.
label.en: flower
label.vi: bông hoa
image.brief: Dùng lại hình `q1_flower` ở bài `cay-quanh-em/cay-co-hoa-re-than-la-hoa`.
image.alt.en: A flower
image.alt.vi: Một bông hoa

### q4
id: fad64be5-98b4-43eb-ab4d-0b45bbcd6735
format: true_false
version: 1
dok: 2
> dựa trên ô Root and shoot (câu chính: rễ luôn xuống, mầm luôn lên; hình `explore_sprout`)
prompt.en: Plant a seed upside down. The shoot still grows up.
prompt.vi: Gieo hạt lộn ngược. Mầm vẫn vươn lên trên.
image.brief: Dùng lại hình `arrange_seeds`.
image.alt.en: Mung beans on the soil
image.alt.vi: Đậu xanh trên mặt đất
answer: true
hint.en: Think where the shoot always goes.
hint.vi: Em nghĩ xem mầm lúc nào cũng vươn về đâu nhé.
explanation_correct.en: Yes! The shoot turns and grows up.
explanation_correct.vi: Đúng rồi! Mầm tự quay lại và vươn lên.
explanation_wrong.en: This is true. The shoot still grows up.
explanation_wrong.vi: Câu này đúng. Mầm vẫn vươn lên trên.
feedback_false.en: The root turns down. The shoot turns up.
feedback_false.vi: Rễ quay xuống dưới, mầm quay lên trên.
> **E2 29/11 tối (PM chốt sau E1 mục 8; SK-082 danh sách Quiz Explorer, #7 1·q5):** câu cũ `order_sequence` "Start with the seed. Put them in order." (hạt → hạt nảy mầm → cây đậu con) lặp đúng bảng ráp ngay trước Quiz, nên đổi sang `true_false` cùng vai (ô q4, DOK 2). Danh sách SK-082 đề xuất đổi câu q5 sang ý 1.3 có từ "shoot"; `## Lộ trình` khoá câu 5 (SC), nên ý 1.3 và từ "shoot" chuyển vào ô q4 này (cùng DOK 2), câu q5 giữ. Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, `feedback_false` (EN, VI). Ba thẻ hình vẽ của câu cũ chuyển sang bảng ráp (`arrange_seeds`, `arrange_seedling` là hình gốc, `arrange_sprouts` dùng lại `explore_sprout`).
> DOK 2: áp ý chính ba ("The root grows down. The shoot grows up.") vào một tình huống mới (hạt nằm lộn ngược). Câu khẳng định, đáp án Đúng, không phủ định. Khác câu q3 (DOK 1, nhớ lại chiều mầm mọc trên hình). Hình là nhúm hạt trên đất, không cho thấy chiều mọc (không làm bằng chứng).
> Đúng khoa học (kiến thức phổ thông về hướng trọng lực của cây): hạt nằm theo chiều nào thì rễ vẫn quay xuống, mầm vẫn quay lên. Ví dụ dễ kiểm: thí nghiệm gieo đậu lộn ngược trong cốc ở sách khoa học tiểu học.

### q5
id: cb1f32f4-0e41-4f7e-b8e8-3565f83384cc
format: single_choice
version: 2
dok: 2
> dựa trên ô Root and shoot (hình hạt nảy mầm, mầm mọc ra từ hạt)
prompt.en: Which one just came out of a seed?
prompt.vi: Hình nào là cây vừa mọc ra từ hạt?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for the very first leaves.
hint.vi: Em tìm cây mới có lá đầu tiên nhé.
explanation_correct.en: Yes! It just pushed out of the soil.
explanation_correct.vi: Đúng rồi! Cây vừa nhú lên khỏi đất.
explanation_wrong.en: The answer is the seedling. It is tiny.
explanation_wrong.vi: Đáp án là cây mầm. Cây mới có lá đầu tiên.
> DOK 2: áp dấu hiệu đã học (mầm mọc lên từ hạt) sang đám cây mầm chưa có trong bài.

#### option q5_bud
correct: false
feedback.en: This is a flower bud on a vine.
feedback.vi: Đây là nụ hoa trên dây.
label.en: flower bud
label.vi: nụ hoa
image.brief: Dùng lại hình `q3_bud` ở bài `cay-quanh-em/cay-co-hoa-re-than-la-hoa`.
image.alt.en: Closed yellow petals on a vine
image.alt.vi: Nụ hoa vàng trên dây

#### option q5_sprout
correct: true
label.en: seedling
label.vi: cây mầm
image.brief: Dùng lại hình `q5_seedlings` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`.
image.alt.en: Tiny first leaves in the soil
image.alt.vi: Lá non bé xíu trên đất

#### option q5_tree
correct: false
feedback.en: This tree grew up long ago.
feedback.vi: Cây này đã lớn từ lâu rồi.
label.en: big tree
label.vi: cây to
image.brief: Dùng lại hình `q2_tree` ở bài `cay-quanh-em/cay-to-re-than-canh-la`.
image.alt.en: A big tree
image.alt.vi: Cây to

### q6
id: 5c8868ba-04c5-410a-99ac-ff8c7a4eb2ca
format: true_false
version: 2
dok: 2
misconception: trees_not_from_seeds
> dựa trên ô Big trees, too (câu chính "A big mango tree grows from a seed.")
prompt.en: This big tree was once a small seed.
prompt.vi: Cái cây to này ngày xưa là một hạt nhỏ.
image.brief: Dùng lại hình `explore_big_tree`. Từ khoá tìm ảnh (EN): mango tree
image.alt.en: A big mango tree
image.alt.vi: Cây xoài to
answer: true
hint.en: Think of how trees start.
hint.vi: Em nghĩ xem cây bắt đầu từ gì nhé.
explanation_correct.en: Yes! Even tall trees start from seeds.
explanation_correct.vi: Đúng rồi! Cây cao lớn cũng từ hạt mà ra.
explanation_wrong.en: This is true. Big trees grow from seeds.
explanation_wrong.vi: Câu này đúng. Cây to mọc lên từ hạt.
feedback_false.en: A mango seed can become this tree.
feedback_false.vi: Hạt xoài có thể lớn thành cây này.
> Câu misconception (`trees_not_from_seeds`), DOK 2: bé nghĩ cây to không bắt đầu từ hạt nhỏ sẽ chạm Sai. Hình là cây xoài to (vật được nói tới).

## Từ vựng

### seed
id: ef905bfe-7f25-4df3-85f6-3847d5d3ce45
tier: core
term.en: seed
term.vi: hạt
example.en: A seed can grow into a plant.
example.vi: Hạt có thể mọc thành cây.
image.brief: Dùng lại hình `explore_seeds`. Từ khoá tìm ảnh (EN): mung bean seeds
image.alt.en: Small mung beans
image.alt.vi: Đậu xanh nhỏ

### shoot
id: 640919d9-8e69-4ca8-8c70-3a7933094ae6
tier: core
term.en: shoot
term.vi: mầm
example.en: The green shoot grows up.
example.vi: Mầm xanh vươn lên.
image.brief: Dùng lại hình `explore_sprout`. Từ khoá tìm ảnh (EN): bean germination root shoot
image.alt.en: A bean seed with a root and shoot
image.alt.vi: Hạt đậu có rễ và mầm
> [CẦN KIỂM] "Shoot" (từ khoá của sườn) hay "sprout" dễ hơn với trẻ năm tới bảy tuổi; "shoot" cũng là "bắn", nghe thử giọng đọc.

### root
id: c7b68348-35e3-4913-a7ff-21b92a555ebb
tier: extra
term.en: root
term.vi: rễ
example.en: The root grows down into the soil.
example.vi: Rễ mọc đâm xuống đất.
image.brief: Dùng lại hình `explore_sprout`. Từ khoá tìm ảnh (EN): bean germination root shoot
image.alt.en: A bean seed with a root and shoot
image.alt.vi: Hạt đậu có rễ và mầm
> Từ `root` dùng lại ở bài 3, 4 (rễ cây to, rễ cây có hoa) không vào từ vựng lần nữa.

### soil
id: b25fc3a6-c112-4fdf-9d64-91b7d4200fac
tier: extra
term.en: soil
term.vi: đất
example.en: Seeds sprout in wet soil.
example.vi: Hạt nảy mầm trong đất ẩm.
image.brief: [ảnh] Một cây đậu con mới mọc trên đất, thấy thân non và hai, ba lá xanh đầu tiên, thấy mặt đất quanh gốc; chụp gần, nền đất; không tay người, không chậu có chữ, không chữ. Ảnh vuông hoặc ngang có khoảng trống (thẻ Chơi vuông, thẻ từ 2:1). Hình gốc của cả chủ đề từ 29/11 (trước là món kệ `tray_seedling`, khay bỏ ở SK-080; thẻ Chơi `arrange_seedling` và *Lớn lên* bài 5 trỏ khoá này). Từ khoá tìm ảnh (EN): bean seedling soil; young bean plant; mung bean seedling
image.alt.en: A young bean plant in the soil
image.alt.vi: Cây đậu con trên đất
> Câu ví dụ không nói "cây cần đất" (sen, bèo sống trong nước; ranh giới SK-051).

## Thưởng

### jackfruit_card
id: 9df7fc1b-92dc-4e2e-b2fa-d22d6af4e7c8
set: plants
rarity: common
name.en: Jackfruit tree
name.vi: Cây mít
tag.en: Big fruit, many seeds
tag.vi: Quả to, nhiều hạt
fact.en: Its fruit grows right on the trunk.
fact.vi: Quả mít mọc ngay trên thân cây.
image.brief: [ảnh] Vài quả mít xanh treo sát trên thân một cây mít to, chụp từ dưới gốc lên, thấy rõ quả mọc ngay trên thân; không người, không túi bọc quả, không chữ. Ảnh vuông được. Từ khoá tìm ảnh (EN): jackfruit on tree trunk; Artocarpus heterophyllus trunk fruit
image.alt.en: Jackfruits on a tree trunk
image.alt.vi: Quả mít trên thân cây
> Bộ mới `set: plants` (SK-051). Thẻ nối ô Shapes and sizes (hạt mít) và câu q6 (cây mít mọc từ hạt).
> [CẦN KIỂM] Quả mít mọc trên thân và cành to của cây.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q1, q2, q3, q5, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** ảnh chụp thật, trừ ba hình vẽ cây đậu (SK-051 quyết định 10, 13). Không người nhìn rõ mặt; không bàn tay trẻ cầm hạt; không bao bì, gói hạt giống có chữ.
- **Hình vẽ (mục `own`, `changes: ["drawn"]`, credit "Science Kids"; cùng nét, cùng nền với `bean-sprout.jpg`):** hạt đậu nảy mầm thấy rễ và mầm (`explore_sprout`, đã vẽ; hình gốc cả chủ đề: ô Học, q3, q4, từ `shoot`, từ `root`), một nhúm hạt đậu xanh trên đất (`q4_seed`, vẽ mới), cây đậu con trên đất (`q4_seedling`, vẽ mới). Ba thẻ q4 đều là hình vẽ. Kệ Chơi không có hình vẽ nào. *(E2 29/11 tối: ba hình vẽ này nay là ba thẻ bảng ráp; `q4_seed` → `arrange_seeds`, `q4_seedling` → `arrange_seedling` (đổi khoá mục ảnh), thẻ giữa dùng lại `explore_sprout`; câu q4 mới dùng lại `arrange_seeds` khung 4:3. Bảng ráp toàn hình vẽ; ảnh chụp `explore_seeds`, `soil` còn ở ô Học, q1, từ vựng.)*
- **Ảnh mới, hình gốc của cả chủ đề (giữ đúng key, `alt`, truy vấn đầu ở `_topic.md`):** hạt đậu xanh (`explore_seeds`), hạt mít (`explore_jackfruit_seeds`), cây đậu con trên đất (`soil`, từ 29/11; trước là `tray_seedling`, trước 18/11 là `q4_seedling`: thẻ Chơi, từ `soil`; designer đổi khoá mục ảnh `tray.tray_seedling` thành `vocab.soil`), cây xoài to (`explore_big_tree`).
- *(Trước E2 29/11 tối; nay ba hình vẽ, xem mục trên.)* **Chơi `arrange_board` (SK-080, 29/11):** ba thẻ ảnh chụp crop vuông 1:1 (khung `arrange_card`), chủ thể giữa khung, cùng cỡ: hạt đậu xanh (`explore_seeds`), giá đỗ (`explore_dark` bài 2), cây đậu con (`soil`). Không ảnh mới, không nền. Ảnh `explore_jackfruit_seeds`, `explore_plants`, `tray_marble`, `q1_ball` không còn dùng ở Chơi bài này.
- **Ảnh mới chỉ dùng ở bài này:** quả mít trên thân cây (`jackfruit_card`).
- **Ảnh dùng lại:** bài 2 `explore_dark` (giá đỗ, món `tray_sprout`); *Sinh vật sống ở đâu?* bài 1 `explore_plants` (w1, món Chơi), bài 3 `explore_alive` (q1), `tray_marble` (món Chơi), bài 5 `tray_rice` (q5); *Cơ thể của em* bài 6 `explore_feel` (w2); *Thời tiết và các mùa* bài 1 `tray_ball` (món Chơi; từ 29/11 trỏ `q1_ball` ở bài `cay-quanh-em/cay-can-gi-de-lon`, nơi giữ brief gốc, cùng ảnh); *Gọi tên và nhóm động vật* bài 1 `w1` (hàng rào tre, hình câu q1, q4, q5), `w1_lotus` (q1, q5).
- **Ảnh Quiz (SK-193, thay các ảnh q nêu ở dòng trên):** q2 dùng lại tia nắng (mục ảnh chuyển từ bài 2), cốc nước (*Cơ thể của em*, con người cũng là động vật `q1_water`), đồi cát (*Sinh vật sống ở đâu?* `q4_dunes`). q5 dùng lại cây mầm `q5_seedlings` (*Sinh vật sống ở đâu?* bài một), cây bàng `q2_tree` (bài 3), nụ bí `q3_bud` (bài 4). q6 dùng `explore_big_tree`.
- **Ảnh khó:** cây xoài thấy cả cây, không bị nhà, dây điện che.
- **Màu:** Học: hạt `nau_dat`, nhiều hình nhiều cỡ `vang_hoe`, rễ và mầm `cham`, cả cây to `gi_dong`. Chơi: bảng `arrange_board` không dùng màu nhóm.

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (seed, shoot). Chơi (SK-080, 29/11) `arrange_board` (`arrange`), `layout: row`, ba ô, ba thẻ bé đặt, không `fixed`; Explorer `one_slot_at_a_time`; `thinking_tool: sequence` ở frontmatter. Khởi động `true_false` (w1 Sai, w2 Sai). Quiz (SK-193) `single_choice` (q1, q2, q3, q5; ba lựa chọn), `true_false` (q4 Đúng, q6 Đúng). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`trees_not_from_seeds`). Không có `labels` ở câu `true_false`.
- **`order_sequence` q4:** *(bỏ E2 29/11 tối; q4 nay `true_false` Đúng "Plant a seed upside down. The shoot still grows up.", giữ `id` cũ. Bảng ráp `row`: `arrange_seeds` → `arrange_sprouts` → `arrange_seedling`, ba hình vẽ.)* Thứ tự cũ `q4_seed`, `q4_sprout`, `q4_seedling`.
- **Màn Chơi, ví dụ để kiểm (SK-080, từng ô một):** ô một sáng; chạm Hạt đậu nảy mầm → nảy về, đọc "Look! A little root and shoot came out."; chạm Hạt đậu xanh → vào ô một, ô hai sáng; chạm Hạt đậu nảy mầm → vào ô hai; chạm Cây đậu con → vào ô ba → đọc `done`, mũi tên sang Quiz. Không nút Xong.
- **Hình đổi 18/11:** món `tray_sprout` (key giữ) nay dùng lại `explore_dark` bài 2; `tray_seedling` thành ảnh gốc (thay `q4_seedling`); `q4_seed`, `q4_seedling` là hình vẽ.
- **Khởi động trỏ:** w1 → `sinh-vat-song-o-dau/vat-song-hay-khong-song`, w2 → `co-the-cua-em/nem-va-so` (đều đã có id).
- **Thưởng:** bộ mới `set: plants`; cần khoá `collectible.set.plants` (ios-dev, SK-051).
- **Từ EN có thể ngoài Starters/Movers:** seed, shoot, root, soil, sprout, jackfruit, mango, lotus, rice, crack, forever, marbles, bean sprouts.
