---
id: a97a94ad-607f-4c22-a238-8ab0d37f34f5
topic: co-the-cua-em
slug: con-nguoi-cung-la-dong-vat
order: 1
stage: opener
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Humans are animals
vi: Con người cũng là động vật
> Giữ đúng tên ở `content/syllabus.json` (key `human-body-parts`, bài số một).

## Mục tiêu
en: I can say why people are animals.
vi: Em nói được vì sao con người cũng là động vật.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi lại lô E2 Explorer, ticket SK-162, ngày 10/12/2026 (content-editor V2; bậc ở dòng K1–K16 dưới Ý chính). Ticket gốc SK-049, ngày 17/11/2026.
> Sườn: lesson 1 `humans-are-animals` (`docs/oak/human-body-parts.md`). Chỉ lấy mục tiêu, ý chính, từ khoá, misconception; câu, hình, ví dụ, câu quiz là bản viết mới. Không dùng "máu nóng", "đẻ con" làm dấu hiệu của động vật có vú.
> Bài mở chủ đề. Sửa `humans_not_animals` ở ý chính ba, ô Mammals và ô People, phần Chơi (thẻ con người vào giỏ "Hair or fur" cùng mèo, trâu; SK-071 bước 2), câu q4 và câu q6 (gắn key).

## Ý chính
1.en: Animals need food, water and air.
1.vi: Con vật cần thức ăn, nước và không khí.
2.en: Animals with the same features form groups.
2.vi: Con vật có đặc điểm giống nhau thì xếp chung một nhóm.
3.en: People are animals. We are mammals.
3.vi: Con người cũng là động vật. Chúng mình là động vật có vú.
> Từ cụ thể tới trừu tượng: điều con vật cần (thấy được), xếp nhóm theo đặc điểm, rồi bé tự xếp mình vào nhóm động vật có vú.
> K1–K16 (SK-162, 10/12): bậc **sửa tại chỗ** (trước: K3 "feature" chưa tả; K10 q4, q5 hỏi bú sữa mà không có `> ôn bài`; K12 hint q2 có "?"; K13 giải thích q5 nhắc lại kết luận; K5 chưa có câu trục) → nay 0/16 (tự soát, chưa chạy máy). K1: câu chính ô Needs "Animals need food, water and air." không có từ mới. K3: "feature" được tả bằng ô Groups (gà mẹ gà con thấy lông vũ, ví dụ "birds have feathers") và thẻ Từ vựng; `fact` ô Groups bỏ chữ "feature" (máy tính là thuật ngữ): "Only birds have feathers today." K14: `feature`, `mammal` (thuật ngữ khái niệm bài mở chủ đề, đúng ≤ 2); `human` là chữ thường. K4 không có bộ phận bên trong. K10: q4, q5 ôn bài `dong-vat-co-vu`, ô Milk (bú sữa học ở chủ đề *Gọi tên và nhóm động vật*, không dạy lại ở bài này, có `> ôn bài`). K16: không số. Không bump `version` (chỉ sửa `fact`, hint, giải thích).
> [CẦN KIỂM] Con vật nào cũng cần thức ăn, nước và không khí (cách nói lớp một).
> [CẦN KIỂM] Mọi động vật có vú cho con bú sữa và có lông hoặc tóc ở một lúc nào đó trong đời (cá voi, cá heo lông rất ít); "đẻ con" có ngoại lệ (thú mỏ vịt, thú lông nhím), bài không dùng.

## Khởi động

> Hai câu, cả hai ôn *Gọi tên và nhóm động vật* (mốc dài) vì đây là bài đầu của chủ đề: w1 ôn động vật có vú (bài hai: bú sữa, không đẻ trứng), w2 ôn bộ phận cơ thể con vật (bài năm: vòi voi). Hai ý này là nền của bài 1 và bài 2. Câu mới, không chép câu cũ của chủ đề đó.

### w1
id: 417c3445-1e9f-4ced-84fa-92d24b0ee737
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/dong-vat-co-vu
> ôn bài dong-vat-co-vu, ô Milk
prompt.en: A mother dog lays eggs.
prompt.vi: Chó mẹ đẻ trứng.
image.brief: Dùng lại hình `explore_pets` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): yellow dog lying porch Vietnam
image.alt.en: A dog lying on the floor
image.alt.vi: Chú chó nằm trên sàn nhà
answer: false
hint.en: Think about which group a dog is in.
hint.vi: Em nghĩ xem con chó thuộc nhóm nào nhé.
explanation_correct.en: A mother dog has puppies, not eggs.
explanation_correct.vi: Chó mẹ đẻ ra chó con, không đẻ trứng.
explanation_wrong.en: This is false. A mother dog has puppies.
explanation_wrong.vi: Câu này sai. Chó mẹ đẻ ra chó con.
feedback_true.en: Puppies drink milk from their mother.
feedback_true.vi: Chó con bú sữa của chó mẹ.
> Câu khẳng định, đáp án Sai. `explanation_correct` đứng một mình được (thẻ "Ý sai → Ý đúng"). Gợi ý trỏ tới nhóm của con chó (cách nghĩ), phản hồi nói chuyện bú sữa (bằng chứng); hai câu không lặp ý.
> [CẦN KIỂM] Chó đẻ ra chó con, chó con bú sữa mẹ.

### w2
id: baca2ace-0bc4-4e44-b206-33474a008e3f
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/co-the-cac-con-vat
> ôn bài co-the-cac-con-vat, ô Special parts
prompt.en: Which animal uses its trunk to eat?
prompt.vi: Con nào dùng vòi để lấy thức ăn?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look closely at each animal's face.
hint.vi: Em nhìn kỹ phần mặt của từng con vật nhé.
explanation_correct.en: Yes! Its trunk picks up grass and fruit.
explanation_correct.vi: Đúng rồi! Vòi voi nhặt cỏ và hoa quả.
explanation_wrong.en: The answer is the elephant. It has a trunk.
explanation_wrong.vi: Đáp án là con voi. Voi có cái vòi dài.
> Hình câu hỏi là hàng rào tre trung tính (app Explorer ẩn hình câu hỏi khi mọi lựa chọn có hình). Câu tự đủ nghĩa khi chỉ nghe.

#### option w2_elephant
correct: true
label.en: elephant
label.vi: con voi
image.brief: Dùng lại hình `explore_big_small` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): Asian elephant standing in water
image.alt.en: An elephant in the water
image.alt.vi: Con voi dưới nước

#### option w2_buffalo
correct: false
feedback.en: A buffalo eats grass with its mouth.
feedback.vi: Con trâu ăn cỏ bằng miệng.
label.en: buffalo
label.vi: con trâu
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A water buffalo
image.alt.vi: Con trâu
> `alt` riêng (bảng "`alt` riêng" ở `_topic.md`): `alt` gốc "An animal with two curved horns" tả lựa chọn của câu bài khủng long; các chủ đề Explorer đều dùng "A water buffalo" · "Con trâu".

## Học

> Câu hỏi trục: Why are people animals? · Vì sao con người cũng là động vật?
> Bốn ô, từ cụ thể tới trừu tượng: điều con vật cần (con trâu uống nước), xếp nhóm theo đặc điểm (gà có lông vũ, cá có vây), nhóm động vật có vú (mèo, trâu, con người), rồi con người là động vật.
> Ô Mammals và ô People mang ý sửa `humans_not_animals`: câu chính ô Mammals đặt con người cạnh mèo và trâu; câu chính ô People nói thẳng "chúng mình cũng là động vật".
> SK-070 lô 2 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Không câu nào chỉ dựa vào ví dụ: q1 dựa vào câu chính ô Needs; q2 vào câu chính ô Needs và ô People (ví dụ "we eat and drink every day" không còn được đọc; gợi ý "do you eat and drink?" là việc bé tự biết); q3 vào ảnh bàn tay vuốt lông mèo và chữ "hair or fur" trong câu hỏi; q4, q5 (bú sữa) vào dấu hiệu "bú sữa" bé đã học ở *Gọi tên và nhóm động vật* bài hai, gợi ý q4 và câu w1; q6 vào câu chính ô People. `fact` không nói chuyện bú sữa, để câu q5 (DOK 2) không thành nhớ lại. Bảng hệ quả ở SK-070 mục "Content-editor lô 2".

### explore
id: 4a9f8826-7499-4a21-8b2f-8b9d908a8479
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_needs
label.en: Needs
label.vi: Cần để sống
color: nau_dat
sentence.en: Animals need food, water and air.
sentence.vi: Con vật cần thức ăn, nước và không khí.
fact.en: Frogs can drink water through their skin.
fact.vi: Loài ếch uống nước được qua lớp da của mình.
> Đã kiểm SK-111 (PBS Nature, Smithsonian National Zoo) Ếch không uống nước bằng miệng như mình, mà thấm nước qua da (nhất là vùng da bụng). Nguồn (đã mở 26/11): PBS Nature, "Frog Fact Sheet", https://www.pbs.org/wnet/nature/blog/frog-fact-sheet ("Their skin absorbs water so they don't need to drink water."); Smithsonian's National Zoo, "How to Care for Frogs", https://nationalzoo.si.edu/animals/news/how-care-frogs ("an area on their belly that allows them to absorb water … through their semi-permeable skin"). Nguồn nói "absorb"; "drink" là cách nói cho trẻ.
> Ví dụ chung của thế giới (G5). Luật 7: ảnh con trâu uống nước bên suối, không thấy ếch. Ếch là thẻ giỏ "No hair or fur" ở Chơi (SK-071): `fact` không trái (nói về da trơn thấm nước), và khớp câu gợi ý thẻ ếch "Smooth and wet!".
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A water buffalo
image.alt.vi: Con trâu
examples.1.en: a buffalo drinks from a stream
examples.1.vi: con trâu uống nước bên suối
examples.2.en: a hen eats rice grains
examples.2.vi: con gà ăn thóc
examples.3.en: animals breathe air all the time
examples.3.vi: con vật lúc nào cũng thở không khí
> `alt` riêng như câu w2. Brief gốc tả "con trâu đen cúi uống nước bên bờ suối", nên ví dụ bắt buộc "a buffalo drinks from a stream" giữ nguyên (designer vẫn kiểm lại ảnh, mục Đề xuất designer số bốn ở `_topic.md`).

#### group explore_sort
label.en: Groups
label.vi: Xếp nhóm
color: cham
sentence.en: Animals with the same features form groups.
sentence.vi: Con vật có dấu hiệu giống nhau thì xếp chung một nhóm.
fact.en: Only birds have feathers today.
fact.vi: Ngày nay, chỉ loài chim có lông vũ.
> Đã kiểm SK-111 (Missouri Department of Conservation, Will County Forest Preserve) Lông vũ chỉ có ở chim (trong các con vật còn sống ngày nay; một số khủng long xưa cũng có). Nguồn (đã mở 26/11): Missouri Department of Conservation, "Bird Feathers", https://mdc.mo.gov/blogs/discover-nature-notes/bird-feathers ("Only birds have feathers, and every bird has them."); Forest Preserve District of Will County, "Nature curiosity: Why do birds have feathers and not fur or scales?", https://www.reconnectwithnature.org/headlines/news/nature-curiosity-why-birds-have-feathers ("All birds have them, but only birds have them.").
> SK-162 (10/12): `fact` "Feathers are a feature of birds." bỏ (có chữ "feature", máy tính là thuật ngữ trong chữ bé nghe). `fact` "Only birds have feathers today." (bản trước SK-111) lấy lại: năm từ, một đặc điểm cho một nhóm. "Today" để không trái với khủng long có lông (Discoverer). Hợp ảnh gà mẹ và gà con (thấy lông vũ). Kiến thức phổ thông (nguồn SK-111 ở dòng trên giữ nguyên).
image.brief: Dùng lại hình `explore_animals` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): hen with chicks pecking yard
image.alt.en: A hen and chicks looking for food
image.alt.vi: Gà mẹ và gà con tìm thức ăn
examples.1.en: birds have feathers
examples.1.vi: chim có lông vũ
examples.2.en: fish have fins
examples.2.vi: cá có vây
examples.3.en: mammals have hair or fur
examples.3.vi: động vật có vú có lông hoặc có tóc
> Chỉ ba nhóm bé đã học ở chủ đề số một (chim, cá, động vật có vú); không kể đủ sáu nhóm, không hỏi tên kỹ năng "xếp nhóm" (lệch sườn, `_topic.md` mục Lệch so với sườn).

#### group explore_mammals
label.en: Mammals
label.vi: Động vật có vú
color: vang_hoe
sentence.en: Cats, buffaloes and people are mammals.
sentence.vi: Mèo, trâu và con người đều là động vật có vú.
fact.en: Buffaloes have hair, but only a little.
fact.vi: Con trâu có lông, nhưng chỉ lưa thưa thôi.
> Đã kiểm SK-111 (Animal Diversity Web, National Geographic) Trâu nước có lông rất thưa (nên hay đầm bùn cho khỏi nắng, côn trùng). Nguồn (đã mở 26/11): Animal Diversity Web, "Bubalus bubalis", https://animaldiversity.org/accounts/Bubalus_bubalis/ ("Water buffalo have sparse hair that is long and ashy gray to black."); National Geographic, "Water buffalo", https://www.nationalgeographic.com/animals/mammals/w/water-buffalo/ ("…formidable mammals with sparse gray-black coats."; trang nói trâu rừng).
> Ý bất ngờ: con trâu trông như không có lông vẫn là động vật có lông (dấu hiệu động vật có vú). Khớp Chơi (thẻ trâu vào giỏ "Hair or fur"; câu gợi ý thẻ trâu "Look closely at its back and tail.", SK-071). Không nói bú sữa (câu q5, DOK 2). Không trùng `fact` thẻ tóc (tóc dài ra mỗi ngày). Luật 7: ảnh bàn tay vuốt mèo, không thấy trâu.
image.brief: [ảnh] Bàn tay người xoa nhẹ đầu một con mèo, chụp gần, chỉ thấy bàn tay, cẳng tay và con mèo, rõ bộ lông; không thấy mặt người, không vòng cổ có chữ, không có chữ. Ảnh ngang có khoảng trống quanh con mèo (dùng ở ô Học và thẻ từ 2:1). Ảnh designer chọn: Cat_petted (CC0). Từ khoá tìm ảnh (EN): hand petting cat head
image.alt.en: A hand petting a cat's head
image.alt.vi: Bàn tay xoa đầu con mèo
examples.1.en: a cat has soft fur
examples.1.vi: con mèo có bộ lông mềm
examples.2.en: you have hair on your head
examples.2.vi: em có tóc trên đầu
examples.3.en: kittens and babies drink milk
examples.3.vi: mèo con và em bé đều bú sữa mẹ
> Hình gốc của chủ đề (từ `mammal` dùng lại). Ảnh có cả người và con mèo: một hình cho ý "người và mèo cùng nhóm".
> [CẦN KIỂM] Mèo, trâu, con người đều là động vật có vú: có lông hoặc tóc, lúc bé bú sữa mẹ.

#### group explore_humans
label.en: People
label.vi: Con người
color: gi_dong
sentence.en: We are animals, just like cats.
sentence.vi: Chúng mình cũng là động vật, như con mèo.
fact.en: Your hair is like a cat's fur.
fact.vi: Tóc em giống bộ lông của con mèo.
> SK-164 (11/12, version giữ 1): `fact` cũ "Bats and whales are mammals, like you!" · "Con dơi và cá voi cũng là động vật có vú, giống em!" bỏ (K3: nói hai tên không có hình; ảnh ô là bạn nhỏ nhìn từ sau). `fact` mới nói điều thấy được trong hình (đầu, tóc bạn nhỏ), nối với ô Hair or fur (mèo có lông, em có tóc); không câu Quiz nào dựa vào dơi, cá voi (đã grep). Khác `fact` thẻ tóc Chơi ("tóc dài ra mỗi ngày").
> [CẦN KIỂM] Tóc người và lông mèo cùng là lông của động vật có vú (so sánh cho trẻ: tóc giống lông ở chỗ cùng mọc từ da). Nguồn dự kiến: Britannica Kids hay NIH; chưa mở trang trong phiên này.
> [Đã bỏ, SK-164; nguồn để lưu] Đã kiểm SK-111 (National Park Service, NOAA) Dơi và cá voi đều là động vật có vú. Nguồn (đã mở 26/11): National Park Service, "How Bats Fly", https://www.nps.gov/subjects/bats/how-bats-fly.htm ("Bats are the only mammals capable of true flight."); NOAA, "Marine Mammals", https://www.noaa.gov/resource-collections/marine-mammals ("cetaceans (whales, dolphins, and porpoises)" là một nhóm thú biển).
> Ý bất ngờ (SK-164): tóc của em giống lông con mèo. Không chép chữ câu q6 ("different groups"); câu chính đã nói "We are animals". Luật 7: ảnh bạn nhỏ nhìn từ sau, thấy tóc, không thấy mèo; ô Hair or fur ngay trước có ảnh mèo.
image.brief: [ảnh] Một bạn nhỏ nhìn từ phía sau, thấy rõ đầu, tóc, vai và áo; không thấy mặt; nền thiên nhiên đơn giản; không chữ, không logo. Ảnh ngang, người ở giữa (dùng ở ô Học 1:1, món Chơi vuông và ô tròn, hình câu q2 khung 4:3, thẻ từ 2:1). Từ khoá tìm ảnh (EN): child seen from behind; boy back view hair
image.alt.en: A child seen from behind
image.alt.vi: Một bạn nhỏ nhìn từ phía sau
examples.1.en: we eat and drink every day
examples.1.vi: mỗi ngày mình ăn và uống
examples.2.en: we breathe air, like cats
examples.2.vi: mình thở không khí, như con mèo
examples.3.en: we are in the mammal group
examples.3.vi: mình ở trong nhóm động vật có vú
> Hình gốc của chủ đề (câu q2, món Chơi `tray_person`, từ `human` dùng lại). Câu chính viết "We are animals" (không "Humans are animals"): câu cho bé dùng "we", "people" (bảng Tên gọi).

### new_words
id: ae8a575f-66c6-44bf-8ac0-83e2dabefe7e
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: human, feature

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): hai giỏ theo thứ phủ bên ngoài cơ thể, "Hair or fur" · "Có lông hay tóc" (con người, con mèo, con trâu) và "No hair" · "Không có lông" (con ếch, thằn lằn; tên rút gọn 29/11 chiều). Năm thẻ, ba và hai. Thẻ sai không vào giỏ; xếp hết năm thẻ là xong.
> **Lấy lại ý `humans_not_animals` (ý chính ba; SK-072 làm mất):** giỏ đầu chỉ đóng khi thẻ con người đã vào cùng giỏ với mèo và trâu; `done` nói "We are mammals, too!".
> **Lệch luật "mỗi nhóm `required` một giỏ" (PM chốt qua đêm, Duy xem lại):** ba nhóm cũ "Pet / Farm animal / People" chia theo nơi nuôi, không phải ý của bài. Ý chính hai, ba (con vật giống nhau thì chung nhóm; con người là động vật có vú) nằm ở ranh giới với nhóm `limit` cũ "No hair or fur", nên nhóm đó **thành giỏ thật**, ba nhóm cũ gộp thành giỏ "Hair or fur". Mọi thẻ có giỏ, không có món bẫy. Vẫn không có con chim (tiếng Việt gọi lông vũ cũng là "lông").
> Ảnh giỏ "Hair or fur" là con chó (`explore_pets`; thẻ chó cũ thành ảnh giỏ), khác loài với mèo, trâu, con người. Ảnh giỏ "No hair or fur" là cá vàng (`tray_goldfish`, lựa chọn sai của câu q3), khác loài với ếch, thằn lằn; vì vậy thẻ cá chép bỏ (cá chép và cá vàng trông giống nhau). Ô Học không có ảnh giỏ hợp lệ: mèo (ô Mammals) cùng loài thẻ mèo; trâu (ô Needs) và bạn nhỏ (ô People) là thẻ; gà (ô Groups) có lông vũ.
> Thứ tự giỏ: "Hair or fur" trước (lông, tóc dễ thấy; đúng ý của bài); "No hair or fur" là giỏ cuối.

### tray
id: e77c4a9b-d479-40b8-a642-5dfee179287e
type: sort_into_groups
version: 1
prompt.en: Put each animal in its basket.
prompt.vi: Em xếp mỗi loài động vật vào đúng giỏ nhé.
messages.start.en: Look closely. Does it have hair or fur?
messages.start.vi: Em nhìn kỹ nhé. Nó có lông hay có tóc không?
messages.done.en: Great! People have hair. We are mammals, too!
messages.done.vi: Tuyệt! Con người có tóc. Chúng mình cũng là động vật có vú!
> `prompt` sáu từ, `start` tám từ, `done` tám từ EN. `prompt` gọi cả con người là "animal" (ý chính ba). `done` nói lại ý chính ba, đúng với cả bộ thẻ. Lời `balanced`, `has_limited` cũ bỏ (khay SK-072).

#### group tray_hair
label.en: Hair or fur
label.vi: Có lông hay tóc
color: vang_hoe
image.brief: Dùng lại hình `explore_pets` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): yellow dog lying porch Vietnam
image.alt.en: A dog lying on the floor
image.alt.vi: Chú chó nằm trên sàn nhà

#### group tray_no_hair
label.en: No hair
label.vi: Không có lông
color: cham
image.brief: Dùng lại hình `tray_goldfish` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể
> **Sửa 29/11 chiều** (tester SK-071 "Lô nội dung 2" mục c): tên cũ "No hair or fur" (bốn từ EN) · "Không lông, không tóc" (hai mươi mốt ký tự) quá quy ước. Tên mới "No hair" · "Không có lông": hai từ EN, VI mười ba ký tự, vẫn là mặt phủ định của giỏ đầu "Hair or fur" · "Có lông hay tóc" (giỏ đầu đã nói "tóc", nên bé hiểu "lông" ở giỏ hai gồm cả tóc). Giỏ phủ định vẫn là giỏ cuối. Cần sinh lại clip nhãn giỏ EN và VI.
> (Lượt trước: tên VI "Không lông, không tóc" thay nhãn nhóm cũ "Không có lông hay tóc".) Màu `cham` thay `do_son` của nhóm `limit` cũ: giỏ thật, không phải món sai.

#### item tray_cat
label.en: Cat
label.vi: Con mèo
group: tray_hair
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm
feedback.en: Look at its body. Soft and fluffy?
feedback.vi: Em nhìn thân con mèo. Mềm và xù chứ?

#### item tray_frog
label.en: Frog
label.vi: Con ếch
group: tray_no_hair
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước
feedback.en: Look at its skin. Smooth and wet!
feedback.vi: Em nhìn da của nó nhé. Da trơn và ướt!

#### item tray_buffalo
label.en: Buffalo
label.vi: Con trâu
group: tray_hair
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A water buffalo
image.alt.vi: Con trâu
feedback.en: Look closely at its back and tail.
feedback.vi: Em nhìn kỹ lưng và đuôi con trâu nhé.
> `alt` riêng như câu w2. Câu gợi ý dựa vào `fact` ô Mammals (trâu có lông thưa).

#### item tray_person
label.en: Person
label.vi: Con người
group: tray_hair
image.brief: Dùng lại hình `explore_humans`. Từ khoá tìm ảnh (EN): child seen from behind
image.alt.en: A child seen from behind
image.alt.vi: Một bạn nhỏ nhìn từ phía sau
feedback.en: Touch your own head. What grows there?
feedback.vi: Em sờ lên đầu mình xem. Trên đó mọc gì nhỉ?

#### item tray_lizard
label.en: Lizard
label.vi: Thằn lằn
group: tray_no_hair
image.brief: Dùng lại hình `w3_lizard` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): common sun skink Eutropis multifasciata on rock
image.alt.en: A lizard on a rock
image.alt.vi: Con thằn lằn trên hòn đá
feedback.en: Look closely. Do you see tiny scales?
feedback.vi: Em nhìn kỹ nhé. Em thấy vảy nhỏ chứ?
> `feedback` sáu tới bảy từ EN, chỉ chỗ cần nhìn (thân, da, lưng và đuôi, đầu mình), không chứa chữ của tên giỏ đúng ở EN lẫn VI ("hair", "fur", "no"; "có", "lông", "tóc", "không"). Hai thẻ giỏ cuối (ếch, thằn lằn) là hai thẻ bé có thể chạm sai khi giỏ "Hair or fur" đang mở: câu gợi ý trỏ vào da trơn, vảy. Ba thẻ giỏ đầu không bao giờ sai ở chế độ từng giỏ một; câu của chúng dùng khi Discoverer hay chế độ khác cần.
> Bỏ thẻ `tray_carp` (dùng lại `explore_fish`, không bài nào trỏ khoá này của bài này) và `tray_dog` (ảnh thành ảnh giỏ `tray_hair`). Đã grep cả `content/`.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q2, q3, q4; ba lựa chọn), `true_false` (q5 Sai, q6 Sai). Không `order_sequence`: ý của bài không có thứ tự tự nhiên.
> SK-193 (content-editor, nháp AI): q1 đổi hai lựa chọn vô lý (vịt cao su, ghế đẩu); q2 đổi sang chọn hình (bớt Đúng/Sai); q5 đổi mèo con thành gà con, đáp án Sai.
> Hình câu `single_choice` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe. Thứ tự `#### option` theo bảng Vị trí đáp án ở `_topic.md` (app xáo lựa chọn, SK-047).

### q1
id: 299d975c-04dd-4ee9-b8dd-97539e6875bb
format: single_choice
version: 2
dok: 1
> dựa trên ô Needs
prompt.en: A dog runs and gets thirsty. What helps?
prompt.vi: Chó chạy một hồi rồi khát. Cái gì giúp được?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think about a hot day after playing.
hint.vi: Em nghĩ tới một ngày nắng nóng, chơi xong mệt nhé.
explanation_correct.en: Yes! Animals also need food and air.
explanation_correct.vi: Đúng rồi! Con vật còn cần thức ăn và không khí.
explanation_wrong.en: The answer is the water. Animals drink it.
explanation_wrong.vi: Đáp án là cốc nước. Con vật cần uống nước.
> DOK 1: áp câu chính ô Needs (con vật cần thức ăn, nước, không khí) vào một cảnh cụ thể. Bánh mì là lựa chọn sai gần (cũng là thứ con vật cần, nhưng không hết khát).

#### option q1_bread
correct: false
feedback.en: Bread is food. It stops hunger.
feedback.vi: Bánh mì là thức ăn, giúp đỡ đói.
label.en: fresh bread
label.vi: bánh mì
image.brief: Dùng lại hình `explore_bread` ở bài `co-the-cua-em/nhin-ngui-va-nghe`. Từ khoá tìm ảnh (EN): Vietnamese baguette
image.alt.en: Fresh bread
image.alt.vi: Ổ bánh mì mới nướng

#### option q1_water
correct: true
label.en: glass of water
label.vi: cốc nước
image.brief: Dùng lại hình `w1_water` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): glass of water wooden table
image.alt.en: A clear glass on a table
image.alt.vi: Chiếc cốc trong suốt trên bàn

#### option q1_hat
correct: false
feedback.en: A hat gives shade, not a drink.
feedback.vi: Nón che nắng, không làm hết khát.
label.en: hat
label.vi: cái nón
image.brief: Dùng lại hình `w1_hat` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): Vietnamese conical hat
image.alt.en: Conical hats hanging in rows
image.alt.vi: Những chiếc nón lá treo thành hàng

### q2
id: c8f3daa2-3f9e-4849-89da-c65c0b656e43
format: single_choice
version: 2
dok: 1
> ôn bài ca-va-luong-cu, ô Fish (cá có vây); dựa trên ô Groups
prompt.en: Which animal has fins to swim?
prompt.vi: Con nào có vây để bơi?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for the one living in water.
hint.vi: Em tìm con sống dưới nước nhé.
explanation_correct.en: Yes! Fish use fins to swim.
explanation_correct.vi: Đúng rồi! Cá dùng vây để bơi.
explanation_wrong.en: The answer is the fish. It has fins.
explanation_wrong.vi: Đáp án là con cá. Cá có vây.
> DOK 1: nhận ra một đặc điểm của một nhóm (ô Groups), trên con cá rô chưa xuất hiện ở bài này.

#### option q2_turtle
correct: false
feedback.en: A turtle has a shell and legs.
feedback.vi: Con rùa có mai và có chân.
label.en: turtle
label.vi: con rùa
image.brief: Dùng lại hình `q5_turtle` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): turtle walking
image.alt.en: A turtle walking
image.alt.vi: Con rùa đang bò

#### option q2_perch
correct: true
label.en: fish
label.vi: con cá
image.brief: Dùng lại hình `q1_perch` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): climbing perch underwater
image.alt.en: A climbing perch in water
image.alt.vi: Con cá rô trong nước

#### option q2_sparrow
correct: false
feedback.en: A sparrow has wings and feathers.
feedback.vi: Chim sẻ có cánh và lông vũ.
label.en: sparrow
label.vi: chim sẻ
image.brief: Dùng lại hình `q1_sparrow` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): sparrow on branch
image.alt.en: A sparrow on a branch
image.alt.vi: Chim sẻ đậu trên cành

### q3
id: 3997e9f8-2369-476b-a19c-784de1ab8f20
format: single_choice
version: 1
dok: 1
> dựa trên ô Groups (câu chính, `fact` "Only birds have feathers today.", ảnh gà mẹ gà con)
prompt.en: Which feature do all birds have?
prompt.vi: Loài chim nào cũng có đặc điểm gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of the hen and her chicks.
hint.vi: Em nhớ lại gà mẹ và gà con nhé.
explanation_correct.en: Yes! All birds have feathers.
explanation_correct.vi: Đúng rồi! Loài chim nào cũng có lông vũ.
explanation_wrong.en: The answer is feathers. Only birds have them.
explanation_wrong.vi: Đáp án là lông vũ. Chỉ loài chim có lông vũ.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #6 1·q3):** câu cũ "Which animal has hair or fur, like you?" (ý 1.3, đã hỏi năm lần) thay bằng câu hỏi ý chính hai (1.2, chưa hỏi), có từ `core` "feature". Cùng ô, cùng format SC, cùng DOK 1; `## Lộ trình` không khoá ô này. Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, nhãn và `feedback` ba lựa chọn.
> DOK 1: nhớ lại ô Groups (câu chính "Animals with the same features form groups.", `fact` "Only birds have feathers today.", ảnh gà mẹ gà con). Ba lựa chọn là ba đặc điểm của ba nhóm ở ô Groups và ở Chơi; không đặt "fur" · "lông" cạnh "feathers" · "lông vũ" (tiếng Việt dễ lẫn). Ba hình dùng lại, đều ảnh chụp; mỗi hình là một con vật có đặc điểm đó, nhãn là tên đặc điểm. Đáp án đúng vẫn ở chỗ ba trong file.

#### option q3_fins
correct: false
feedback.en: Fins help a fish swim.
feedback.vi: Vây giúp con cá bơi.
label.en: fins
label.vi: vây
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi

#### option q3_scales
correct: false
feedback.en: A lizard has dry, tiny scales.
feedback.vi: Thằn lằn có vảy nhỏ và khô.
label.en: scales
label.vi: vảy
image.brief: Dùng lại hình `w3_lizard` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): common sun skink Eutropis multifasciata on rock
image.alt.en: A lizard on a rock
image.alt.vi: Con thằn lằn trên hòn đá

#### option q3_feathers
correct: true
label.en: feathers
label.vi: lông vũ
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân
> Ảnh gà mái (không dùng ảnh gà mẹ gà con của ô Groups để câu không thành "chạm lại đúng hình vừa xem"). Gà mái cũng là lựa chọn sai ở câu q4 (bẫy "hai chân giống em"); hai câu hỏi hai việc khác nhau (q3 đặc điểm của chim, q4 nhóm động vật có vú).

### q4
id: dad386fa-b341-4db2-b150-b0c8fd4f56ff
format: single_choice
version: 1
dok: 2
> ôn bài dong-vat-co-vu, ô Milk (bú sữa); ô Mammals (câu chính "Cats, buffaloes and people are mammals.")
prompt.en: Which animal is a mammal, like you?
prompt.vi: Con nào là động vật có vú, giống em?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think about what a baby drinks.
hint.vi: Em nghĩ xem em bé uống gì nhé.
explanation_correct.en: Yes! Puppies drink milk, like human babies.
explanation_correct.vi: Đúng rồi! Chó con bú sữa mẹ, giống em bé.
explanation_wrong.en: The answer is the dog. It has fur.
explanation_wrong.vi: Đáp án là con chó. Chó có bộ lông.
> DOK 2: bé tự xếp mình vào nhóm động vật có vú ("like you") rồi tìm con cùng nhóm, theo hai dấu hiệu (lông, bú sữa). Con gà mái là bẫy "hai chân giống em" nhưng là chim. Câu này cũng chạm `humans_not_animals` (không gắn key; key ở q6).

#### option q4_dog
correct: true
label.en: dog
label.vi: con chó
image.brief: Dùng lại hình `explore_pets` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): yellow dog lying porch Vietnam
image.alt.en: A dog lying on the floor
image.alt.vi: Chú chó nằm trên sàn nhà

#### option q4_hen
correct: false
feedback.en: A hen has feathers and lays eggs.
feedback.vi: Gà mái có lông vũ và đẻ trứng.
label.en: hen
label.vi: con gà mái
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân

#### option q4_carp
correct: false
feedback.en: A carp has scales and lives in water.
feedback.vi: Cá chép có vảy và sống dưới nước.
label.en: carp
label.vi: cá chép
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi

### q5
id: 64990499-8f09-4ae8-a7e4-dfcb84f62bda
format: true_false
version: 2
dok: 2
> ôn bài dong-vat-co-vu, ô Milk (bú sữa); ô Mammals
prompt.en: Human babies and chicks both drink milk.
prompt.vi: Em bé và gà con đều bú sữa mẹ.
image.brief: Dùng lại hình `q3_chick` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): yellow chick close up
image.alt.en: A yellow chick
image.alt.vi: Chú gà con màu vàng
answer: false
hint.en: Think what group a chick is in.
hint.vi: Em nghĩ xem gà con thuộc nhóm nào nhé.
explanation_correct.en: Chicks are birds. They drink no milk.
explanation_correct.vi: Gà con là chim, không bú sữa.
explanation_wrong.en: This is false. A hen makes no milk.
explanation_wrong.vi: Câu này sai. Gà mẹ không có sữa.
feedback_true.en: A chick pecks at seeds to eat.
feedback_true.vi: Gà con tự mổ hạt để ăn.
> DOK 2: tách đặc điểm bú sữa của động vật có vú khỏi chim. Bé nghĩ "con non nào cũng bú sữa" sẽ chạm Đúng.

### q6
id: fc883501-16bc-4916-aba6-c3318415431b
format: true_false
version: 1
dok: 2
misconception: humans_not_animals
> dựa trên ô People (câu chính "We are animals, just like cats."), ô Mammals
prompt.en: People and animals are different groups.
prompt.vi: Con người và động vật là hai nhóm khác nhau.
image.brief: Dùng lại hình `explore_people` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): baby hand holding adult finger
image.alt.en: A baby's hand holding a finger
image.alt.vi: Bàn tay em bé nắm ngón tay người lớn
answer: false
hint.en: Think about the group you are in.
hint.vi: Em nghĩ xem em thuộc nhóm nào nhé.
explanation_correct.en: People are animals, too. We are mammals.
explanation_correct.vi: Con người cũng là động vật. Chúng mình là động vật có vú.
explanation_wrong.en: This is false. People are mammals, a group of animals.
explanation_wrong.vi: Câu này sai. Con người là động vật có vú, một nhóm động vật.
feedback_true.en: Babies have hair and drink milk, like kittens.
feedback_true.vi: Em bé có tóc và bú sữa mẹ, giống mèo con.
> Câu misconception (`humans_not_animals`), bằng hình, DOK 2: bé còn nghĩ "con người là một nhóm riêng" sẽ chạm ngón cái lên. Câu chỉ kiểm một việc: con người có ở trong các nhóm động vật không. Khác câu q6 của chủ đề số một.
> Hình là bàn tay em bé, không có con vật cạnh bên, không đẩy bé về phía nào. `explanation_correct` đứng một mình được: "People and animals are different groups." → "People are animals, too. We are mammals.".

## Từ vựng

### human
id: 5eee91f9-5fe6-4516-b917-f7a1b846528e
tier: core
term.en: human
term.vi: con người
example.en: A human is a kind of animal.
example.vi: Con người là một loài động vật.
image.brief: Dùng lại hình `explore_humans`. Từ khoá tìm ảnh (EN): child seen from behind
image.alt.en: A child seen from behind
image.alt.vi: Một bạn nhỏ nhìn từ phía sau

### feature
id: cf3ac468-525e-4b3e-84f6-ef873da2882f
tier: core
term.en: feature
term.vi: đặc điểm
example.en: Soft fur is a feature of a rabbit.
example.vi: Bộ lông mềm là một đặc điểm của con thỏ.
image.brief: Dùng lại hình `explore_fur` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): white rabbit sitting grass
image.alt.en: A white rabbit on the grass
image.alt.vi: Con thỏ trắng trên cỏ

### mammal
id: 35e76802-c41f-4c0f-b75c-1b1e7625162c
tier: extra
term.en: mammal
term.vi: động vật có vú
example.en: A cat is a mammal with soft fur.
example.vi: Con mèo là động vật có vú, có bộ lông mềm.
image.brief: Dùng lại hình `explore_mammals`. Từ khoá tìm ảnh (EN): hand petting cat head
image.alt.en: A hand petting a cat's head
image.alt.vi: Bàn tay xoa đầu con mèo
> Cố ý trùng từ `core` của *Gọi tên và nhóm động vật* bài hai, để ôn (Đề xuất PM số ba ở `_topic.md`).

### hair
id: 78b31015-1b09-4168-8dec-ba9444aedd97
tier: extra
term.en: hair
term.vi: tóc
example.en: I brush my hair every morning.
example.vi: Mỗi sáng em chải tóc.
image.brief: [hình vẽ] Đầu và vai một bạn nhỏ nhìn từ phía sau, mái tóc đen ngắn thấy rõ từng lọn; cùng nét, nền kem trơn với `w1_eye`, `w1_ear` ở bài `nao-bo-va-giac-quan/nao-dieu-khien-co-the`; không thấy mặt; áo trơn không chữ; không có chữ. Dùng ở thẻ từ 2:1 và thẻ thưởng vuông: vẽ có khoảng trống nền kem hai bên.
image.alt.en: A child's hair, seen from behind
image.alt.vi: Mái tóc của bạn nhỏ, nhìn từ phía sau
> Hình gốc (thẻ `hair_card` dùng lại). Hình vẽ vì chủ đề số một đã tìm ảnh mái tóc bạn nhỏ từ sau mà không có ảnh hợp lệ.

## Thưởng

### hair_card
id: c186262f-4386-4afc-85e0-df654d6d42f2
set: body
rarity: common
name.en: Hair
name.vi: Tóc
tag.en: A mammal feature
tag.vi: Đặc điểm của động vật có vú
fact.en: Your hair grows a little every day.
fact.vi: Tóc của em dài ra một chút mỗi ngày.
image.brief: Dùng lại hình `hair`.
image.alt.en: A child's hair, seen from behind
image.alt.vi: Mái tóc của bạn nhỏ, nhìn từ phía sau
> [CẦN KIỂM] Tóc mọc khoảng một xăng-ti-mét mỗi tháng (số chỉ trong ghi chú; chữ cho bé không có số).
> Bộ `set: body` đã có (Discoverer *Não bộ và giác quan*); thẻ Tóc chưa có.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q1, q2, q5, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** Học, kệ Chơi, quiz và từ là ảnh chụp thật; riêng từ `hair` và thẻ `hair_card` là hình vẽ (không có ảnh hợp lệ). Cả kệ Chơi là ảnh chụp. Người trong ảnh chỉ thấy bàn tay, cổ tay; không thấy mặt (SK-033).
- **Ảnh mới (hai):** `explore_humans` (một bạn nhỏ nhìn từ phía sau, không thấy mặt; dùng ở ô Học, món Chơi vuông, hình câu q2 khung 4:3, thẻ từ 2:1), `explore_mammals` (bàn tay vuốt lưng con mèo; ô Học và thẻ từ 2:1). Hai ảnh là hình gốc của chủ đề: giữ đúng key.
- **Hình vẽ mới (một):** `hair` (đầu và vai bạn nhỏ từ phía sau, mái tóc đen ngắn; cùng nét, nền kem với `w1_eye`, `w1_ear` của *Não bộ và giác quan* bài một). Dùng ở thẻ từ 2:1 và thẻ thưởng vuông.
- **Hình dùng lại:** *Gọi tên và nhóm động vật*: `w1` hàng rào tre (hình câu w2, q1, q3, q4), `explore_pets` chó (w1, q4, món Chơi), `explore_animals` gà mẹ gà con (ô Groups), `q4` mèo con (q5), `tray_goldfish` (q3), `explore_big_small` voi (w2), `explore_fur` thỏ (q3, từ `feature`), `explore_people` tay em bé (q6), `explore_fish` cá chép (q4, món Chơi). *Khoá đã bỏ ở bài năm* (29/11, sửa `image_reuse_target_missing`): vịt cao su, ghế đẩu nay là **hình gốc ở bài này** (`q1_duck`, `q1_stool`, brief đầy đủ); designer chuyển hai mục chọn ảnh `tray.tray_rubber_duck`, `tray.tray_stool` của `goi-ten-va-nhom-dong-vat/co-the-cac-con-vat` sang `q1.q1_duck`, `q1.q1_stool` của bài này. *Khủng long*: `w1_buffalo` trâu (`alt` riêng; ô Needs, w2, món Chơi), `w3_cat` (món Chơi), `w3_hen` (q4), `w3_lizard` (món Chơi), `q4_frog` (q3, món Chơi). *Hô hấp*: `w1_water` cốc nước (q1).
- **Một ảnh, nhiều khung:** `explore_humans` ở khung ô Học, vuông, 4:3, 2:1; `explore_mammals` ở ô Học và 2:1; `explore_fur` ở thẻ ba lựa chọn 5:2 và thẻ từ 2:1; `explore_pets`, `explore_fish` ở 5:2 và vuông. Làm mục `crop` riêng cho từng khung khi cần.
- **Ảnh khó:** đôi bàn tay bạn nhỏ bưng bát cơm không lộ mặt (tìm ảnh chụp từ trên xuống mâm cơm); bàn tay vuốt mèo không lộ mặt, mèo không đeo vòng có chữ.
- **Kiểm thêm:** ảnh `w1_buffalo` có cảnh trâu cúi uống nước bên suối không (ví dụ bắt buộc ô Needs). Nếu không, báo phiên chính để đổi ví dụ thành "a buffalo needs water".
- **Màu:** Học: Needs `nau_dat`, Groups `cham`, Mammals `vang_hoe`, People `gi_dong`. Chơi (giỏ, SK-071): Có lông hay tóc `vang_hoe`, Không có lông `cham`.
- **Chơi từ SK-071 bước 2 (29/11, nháp AI):** hai giỏ. Giỏ "Hair or fur" là ảnh chó `explore_pets` (thấy rõ bộ lông); thẻ con người, mèo, trâu. Giỏ "No hair or fur" là ảnh cá vàng `tray_goldfish` (thấy vảy, vây); thẻ ếch, thằn lằn. Thẻ cá chép bỏ (giống cá vàng), thẻ chó thành ảnh giỏ. Không cần ảnh mới. Mục chọn ảnh (designer): `tray.tray_dog` → `tray.tray_hair` (cùng ảnh, cùng crop vuông); thêm `tray.tray_no_hair` (`same_as` `tray_goldfish` của `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`, crop vuông); bỏ `tray.tray_carp` nếu không còn chỗ trỏ.
- **Số chỗ dùng mỗi ảnh (luật 7, sau SK-071; chốt sau `images check`):**

  | Ảnh | Chỗ dùng | Số chỗ |
  | --- | --- | --- |
  | `explore_pets` chó | w1, q4_dog, giỏ "Hair or fur" | 3 |
  | `tray_goldfish` cá vàng | q3_goldfish, giỏ "No hair" | 2 |
  | `w1_buffalo` trâu | ô Needs, w2_buffalo, thẻ | 3 |
  | `q4_frog` ếch | q3_frog, thẻ | 2 |
  | `explore_fish` cá chép | q4_carp | 1 (trước 2) |
  | `explore_humans` bạn nhỏ | ô People, q2, thẻ, từ `human` | 4 (có từ trước, không do giỏ; SK-077) |

- **SK-193 (thay các dòng trên khi mâu thuẫn):** q1 dùng `explore_bread`, `w1_water`, `w1_hat`; q2 dùng `w1_perch`, rùa (`q5_turtle`), chim sẻ (`q1_sparrow`); q5 dùng gà con (`q3_chick`). Vịt cao su, ghế đẩu, mèo con không còn ở Quiz bài này (ghế đẩu còn ở Khởi động bài 2 với mục ảnh riêng). `explore_humans` còn ba chỗ.

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (human, feature). Chơi `sort_into_groups` (SK-071 bước 2, từng giỏ một): hai giỏ (`tray_hair`, `tray_no_hair`, theo thứ tự mở), năm thẻ (ba, hai), không món bẫy. Khởi động `true_false` (w1 Sai), `single_choice` (w2, hai lựa chọn). Quiz `single_choice` (q1, q2, q3, q4; ba lựa chọn), `true_false` (q5 Sai, q6 Sai; SK-193). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`humans_not_animals`). Không có `labels` ở câu `true_false`.
- **Vị trí đáp án:** app xáo lựa chọn (SK-047). Thứ tự trong file theo bảng ở `_topic.md`: w2 chỗ một (trên hai), q1 chỗ hai, q3 chỗ ba, q4 chỗ một.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn đọc `prompt`, `messages.start`; giỏ "Hair or fur" mở trước. Chạm Con ếch → thẻ lắc, về kệ, đọc "Look at its skin. Smooth and wet!". Chạm Con người → vào giỏ. Xếp đủ Con người, Con mèo, Con trâu → giỏ đóng, khen giỏ, giỏ "No hair" mở. Chạm Con ếch, Thằn lằn → vào giỏ (giỏ cuối, không thể sai) → `messages.done` "Great! People have hair. We are mammals, too!", mũi tên sang Quiz.
- **Khởi động trỏ sang chủ đề khác:** w1 → `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`, w2 → `goi-ten-va-nhom-dong-vat/co-the-cac-con-vat` (hai bài đã có id).
- **Từ EN có thể ngoài Starters/Movers:** human, feature, mammal, mammals, features, form groups, trunk, fins, feathers, scales, puppies, kittens, buffalo, buffaloes, carp, lizard, goldfish, stream, rice grains. Nghe thử giọng EN đọc "buffaloes", "mammals", "features".
