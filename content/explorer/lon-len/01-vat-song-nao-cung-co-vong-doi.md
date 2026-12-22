---
id: 05405f8e-e760-4aee-a1c5-c3bc8685acbd
topic: lon-len
slug: vat-song-nao-cung-co-vong-doi
order: 1
stage: opener
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: Living things have life cycles
vi: Vật sống nào cũng có vòng đời
> Giữ đúng tên ở `content/syllabus.json` (key `new-life`, bài số một).

## Mục tiêu
en: I can name the life cycle stages.
vi: Em kể được các chặng của vòng đời.
> Trạng thái: **nháp do AI soạn, chưa duyệt; soi Explorer lô E3 (SK-163, 11/12).** Ticket gốc SK-053.
> Ticket ghi "I can name the stages of a life cycle." (chín từ); rút còn bảy từ cho đúng luật Explorer tối đa tám từ, giữ ý. Câu VI giữ đúng ticket.
> Sườn: Oak Y2 *New life* L3 `animal-life-cycles` (`docs/oak/new-life.md`): con vật lớn lên và thay đổi từ lúc sinh tới lúc trưởng thành; chặng đường đó là vòng đời; misconception "chỉ có hai chặng". Không chép câu, hình, ví dụ của sườn.
> Bốn chặng trong chữ bé nghe: sinh ra, lớn lên, có con, già đi. Chữ "die" · "chết" chỉ ở ô Plants, too, gắn với cây, nối liền với "hạt lại mọc thành cây mới" (SK-053 "Bốn chặng và cách nói").

## Ý chính
1.en: Living things start small, like puppies.
1.vi: Vật sống bắt đầu từ nhỏ xíu, như chó con.
2.en: Puppies grow, then grow old.
2.vi: Chó con lớn lên, rồi già đi.
> SK-163 vòng 3 (R3, 11/12): ý 2 đổi từ "They have young, then grow old." để hết trùng ý "có con" với ý 3 và chung "grow", "old" với ô Grow (ô Grow có ý chính); chữ bé nghe đổi, cần clip. Bảng `KeyPointPicturesTests` của bài này cần dev chạy lại `--key-points` để xác nhận máy ghép.
3.en: Grown dogs have puppies. Life starts again.
3.vi: Chó lớn có chó con. Sự sống lại bắt đầu.
> SK-163 vòng 2 (X2, 11/12): ý 1 bỏ "born" (thuật ngữ trong Từ vựng, dạng "are born" không mạo từ) và chung hai từ với ô Born ("small", "puppies"); ý 3 chung ba từ với ô Have young ("grown", "dogs", "puppies"), vẫn mang ý vòng bắt đầu lại ("Life starts again"). Từ "life cycle" chỉ ở `done` Chơi và màn Từ vựng.
> K1–K16 (SK-163, 11/12): K1 ô đầu ảnh chó con mới sinh, câu chính nói điều thấy; K2 mỗi ô một ý; K3 "life cycle" nghe sau khi bé ráp vòng chó, ở câu `done` và màn Từ vựng (hình vòng); K4 không có ý bé không thấy; K5 mạch kể sinh ra, lớn lên, có con, già đi, cây cũng vậy; K6 mọi câu ≤ 8 từ (`fact` ô Have young rút còn 8); K8, K9 ý chính một và ba không còn thuật ngữ ("born", "life cycle"), ý một ghép ô Born, ý ba ghép ô Have young (vòng 2); K10 mọi câu có dòng dựa trên; K11 không phủ định ở prompt; K12 hint chỉ dấu hiệu thấy; K13 một lý do (w1 còn một câu); K14 = 1 (life cycle); K15 `fact` một ý; K16 không số.
> Đúng chữ ở "Bảng soạn" SK-053. Từ cụ thể tới trừu tượng: một chú chó sinh ra và lớn lên, có con rồi già đi, rồi ý "vòng" (con non bắt đầu lại).
> [CẦN KIỂM] Ý chính hai nói chung cho vật sống ("They"); chữ bé nghe ở ô Have young nói "can have puppies", không nói con vật nào cũng có con.

## Khởi động

> Hai câu. w1 ôn *Sinh vật sống ở đâu?* bài một (vật sống lớn lên, đồ vật không lớn), theo SK-053. w2 ôn *Cây quanh em* bài một (chủ đề ngay trước trong lộ trình đã soạn; cây xoài to mọc từ hạt), nối sang ô Plants, too hôm nay.

### w1
id: 29b4558d-e7ad-4a05-ae69-2673d20615e2
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/vat-song-hay-khong-song
> ôn bài sinh-vat-song-o-dau/vat-song-hay-khong-song, ô Alive (vật sống lớn lên, đồ vật không lớn; hình ô tô đồ chơi là thẻ Chơi của bài đó)
> version giữ 1 (SK-163): chỉ đổi lời `explanation_correct` (một câu lý do).
prompt.en: A toy car grows bigger and bigger.
prompt.vi: Chiếc ô tô đồ chơi lớn dần, lớn dần.
image.brief: Dùng lại hình `tray_car` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): red plastic toy car side view
image.alt.en: A red toy car
image.alt.vi: Chiếc ô tô đồ chơi màu đỏ
answer: false
hint.en: Think of what living things can do.
hint.vi: Em nghĩ xem vật sống làm được gì nhé.
explanation_correct.en: Only living things grow.
explanation_correct.vi: Chỉ vật sống mới lớn lên.
explanation_wrong.en: This is false. A toy car stays the same.
explanation_wrong.vi: Câu này sai. Ô tô đồ chơi lúc nào cũng vậy.
feedback_true.en: A toy car is not alive.
feedback_true.vi: Ô tô đồ chơi không phải vật sống.
> Câu khẳng định, đáp án Sai. Câu mới, không chép câu q5 "Which one will grow bigger?" của bài nguồn. Gợi ý là cách nghĩ, không hỏi thẳng "có sống không".

### w2
id: dd3ce281-341d-4808-9b5d-b6e81e3f1492
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-quanh-em/cay-moc-len-tu-hat
> ôn bài cay-quanh-em/cay-moc-len-tu-hat, ô đầu (cây to mọc từ hạt; hình cây xoài to `explore_big_tree`). Nếu W đổi khoá ảnh hay câu chính ô đó thì báo X.
prompt.en: A big mango tree grew from a seed.
prompt.vi: Cây xoài to đã mọc lên từ một hạt.
image.brief: Dùng lại hình `explore_big_tree` ở bài `cay-quanh-em/cay-moc-len-tu-hat`. Từ khoá tìm ảnh (EN): mango tree
image.alt.en: A big mango tree
image.alt.vi: Cây xoài to
answer: true
hint.en: Think of how a big tree starts.
hint.vi: Em nghĩ xem cây lớn bắt đầu từ đâu nhé.
> version giữ 1 (SK-163 vòng 3): hint không lặp chữ câu hỏi; cần clip.
explanation_correct.en: Yes! A tree starts its life as a seed.
explanation_correct.vi: Đúng rồi! Cây bắt đầu cuộc đời từ một hạt.
explanation_wrong.en: This is true. Big trees grow from seeds.
explanation_wrong.vi: Câu này đúng. Cây to cũng mọc lên từ hạt.
feedback_false.en: A mango seed grows into a mango tree.
feedback_false.vi: Hạt xoài mọc thành cây xoài.
> Ôn lại ý sửa `trees_not_from_seeds` của bài nguồn bằng một câu mới (bài nguồn hỏi "Only small plants grow from seeds.", Sai). Không gắn key (key thuộc chủ đề khác). Gợi ý khác gợi ý câu q6 bài nguồn.

## Học

> Câu hỏi trục: How does a dog's life go round? · Cuộc đời một chú chó đi qua những chặng nào?
> Năm ô: bốn chặng của một chú chó (sinh ra, lớn lên, có con, già đi), rồi một ô cây để thấy cây cũng có vòng đời (bài 5 dạy kỹ). Năm ô thay vì bốn như *Cây quanh em*, vì bốn chặng cần bốn ô và ý "cây cũng vậy" cần một ô riêng để chữ "chết" chỉ gắn với cây (SK-053).
> Bốn ảnh chó nên cùng màu lông (vàng hay nâu, kiểu chó ta) để bé thấy một con vật qua các chặng; không bắt buộc cùng một con.
> SK-070 lô 3 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Ý chính ba ("The young start a new life cycle.", ví dụ hai ô Have young) chuyển vào `fact` ô Have young bằng chú chó cụ thể (ngoại lệ hai luật 4). Ý câu q3 (chó con mới sinh mắt nhắm, ví dụ một ô Born) dựa vào ảnh ô Born và ảnh câu q3 (cùng ảnh, thấy rõ mắt nhắm). Gợi ý câu q4 ("Old dogs have grey fur.") dựa vào ảnh ô Grow old và `fact` ô đó. Chữ "die" · "chết" ở ví dụ ba ô Plants, too không còn được đọc: trong chủ đề chữ này nay chỉ ở bài 5 (ý chính ba, câu chính ô Grow old). Câu w2 bài 2 ("Which dog is old?") dựa vào ảnh mõm bạc và `fact` ô Grow old. Bảng hệ quả ở SK-070 mục "Content-editor lô 3".

### explore
id: 894b7162-affa-49d9-a15b-fb081df24da9
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_born
label.en: Born
label.vi: Sinh ra
color: nau_dat
sentence.en: Puppies are born small.
sentence.vi: Chó con sinh ra bé xíu.
fact.en: Puppies start life with no teeth.
fact.vi: Lúc mới sinh, chó con chưa có cái răng nào.
> [CẦN KIỂM] Chó con mới sinh chưa có răng; răng sữa mọc khoảng ba, bốn tuần tuổi. Nguồn (đã mở 26/11): VCA Animal Hospitals, "Retained Deciduous Teeth (Baby Teeth) in Dogs", https://vcahospitals.com/know-your-pet/retained-deciduous-teeth-baby-teeth-in-dogs ("Puppies are born without any visible teeth."); American Kennel Club, "Dog Loose Tooth", https://www.akc.org/expert-advice/health/dog-loose-tooth/ ("Puppies are born without teeth." · "Their baby teeth begin erupting at about 3 weeks of age."). SK-111 giữ cờ: dòng số liệu (tuần tuổi mọc răng); nguồn đỡ, chờ người kiểm.
> Không trùng `fact` thẻ chó ("Newborn puppies cannot see or hear yet."), khác ý (răng). Gần khuôn "chưa … " với thẻ; khác chữ. Không chữ "eyes" của câu q3. Luật 7: ảnh chó con nằm, không thấy miệng.
image.brief: [ảnh] Ba, bốn chú chó con mới sinh nằm sát nhau trên chăn hay ổ rơm, mắt còn nhắm, lông ngắn màu vàng hay nâu, chụp gần; thấy rõ mắt nhắm; không máu, không nhau thai, không cảnh đang sinh, không tay người, không chữ. Ảnh ngang có khoảng trống (khung vuông ô Học, món Chơi, thẻ `order_sequence`; thẻ ba lựa chọn 5:2; khung 4:3 câu q3; thẻ từ 2:1). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): newborn puppies; newborn puppies eyes closed; litter of newborn puppies
image.alt.en: Tiny puppies with closed eyes
image.alt.vi: Những chú chó con nhỏ xíu, mắt nhắm
> K1, K3: `explore_born` cho thấy chó con nhỏ xíu, mắt nhắm; câu chính "Puppies are born small." nói đúng điều thấy, "born" (từ thường) đi cùng nhãn ô và hình.
examples.1.en: their eyes are still closed
examples.1.vi: mắt chó con còn nhắm
examples.2.en: they drink their mum's milk
examples.2.vi: chó con bú sữa mẹ
examples.3.en: a plant starts as a seed
examples.3.vi: cây bắt đầu từ một hạt
> `alt` cố ý không có chữ "born" · "sinh" (ảnh là đáp án câu q1 "Which one was just born?").
> [CẦN KIỂM] Chó con mới sinh mắt còn nhắm (khoảng mười tới mười bốn ngày mới mở mắt; bài không nói số ngày).

#### group explore_grow
label.en: Grow
label.vi: Lớn lên
color: vang_hoe
sentence.en: Puppies grow bigger and stronger.
sentence.vi: Chó con lớn dần và khoẻ dần.
fact.en: Puppies learn by playing with each other.
fact.vi: Chó con học được nhiều điều khi chơi với nhau.
> Đã kiểm SK-111 (ASPCA, VCA Animal Hospitals) Chó con học cách cư xử (cắn nhẹ, chơi đúng mực) qua lúc chơi với anh chị em và chó khác. Nguồn (đã mở 26/11): ASPCA, "Mouthing, Nipping and Biting in Puppies", https://www.aspca.org/pet-care/dog-care/common-dog-behavior-issues/mouthing-nipping-and-biting-puppies ("Puppies usually learn bite inhibition during play with other puppies."); VCA Animal Hospitals, "Play Biting in Puppies", https://vcahospitals.com/know-your-pet/play-biting-in-puppies ("This is something they start to learn while with their littermates.").
> Hợp ảnh (chó con chơi trên bãi cỏ). Không trùng câu ví dụ từ `grow` ("Puppies grow fast."): không dùng chữ "grow". Không chữ của câu q2 ("A puppy grows into a big dog.").
image.brief: [ảnh] Một chú chó con vài tháng tuổi đang chạy hay chơi trên sân cỏ, cùng màu lông với `explore_born` nếu được, thấy cả con; không vòng cổ có chữ, không người nhìn rõ mặt, không đồ chơi có nhãn hiệu, không chữ. Ảnh ngang có khoảng trống (khung vuông ô Học và thẻ `order_sequence`, khung 4:3 câu q2, thẻ từ 2:1). Từ khoá tìm ảnh (EN): puppy playing grass; puppy running yard; young dog playing
image.alt.en: A puppy playing on the grass
image.alt.vi: Chú chó con chơi trên bãi cỏ
examples.1.en: they run and play
examples.1.vi: chó con chạy nhảy, nô đùa
examples.2.en: they eat food, not just milk
examples.2.vi: chó con ăn thêm thức ăn, không chỉ bú sữa
examples.3.en: you are growing, too
examples.3.vi: em cũng đang lớn lên

#### group explore_young
label.en: Have young
label.vi: Có con
color: gi_dong
sentence.en: A grown dog can have puppies.
sentence.vi: Chó lớn lên có thể có chó con.
fact.en: These puppies can have puppies one day.
fact.vi: Mai này, những chú chó con này cũng có thể có con.
> [CẦN KIỂM] Chó con lớn lên (khoảng sáu tháng tới hai tuổi tuỳ giống) có thể có con, bắt đầu một vòng đời mới. Nguồn (đã mở 26/11; trang cho người lớn đọc): VCA Animal Hospitals, "Estrus Cycles in Dogs", https://vcahospitals.com/know-your-pet/estrus-cycles-in-dogs ("On average, puberty occurs in dogs at about six months of age, but this can vary by breed."); Cornell University College of Veterinary Medicine, Riney Canine Health Center, "Dog estrous cycles", https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/dog-estrous-cycles ("A dog's first heat can start between the age of 6-24 months"). SK-111 giữ cờ: dòng số liệu (tuổi sinh sản); nguồn đỡ, chờ người kiểm.
> **Ngoại lệ ghi ở TEMPLATE** (ngoại lệ hai luật 4): mang ý chính ba ("The young start a new life cycle."), trước chỉ ở ví dụ hai; câu chính ô này phải giữ chặng "có con" (ghép ý chính hai, câu q6). Nói cụ thể bằng chú chó, không chép chữ ý chính. "These puppies" bám chữ "puppies" của câu chính bé vừa nghe. Nói "can", không nói con vật nào cũng có con (SK-053). Không giao phối, không sinh nở. Lệch Quyết định 21 (chi tiết bất ngờ yếu): PM chấp nhận 26/11, Quyết định 36.
image.brief: [ảnh] Một chó mẹ nằm cạnh đàn chó con đã mở mắt (vài tuần tuổi), chó con đang chơi hay rúc vào mẹ, chụp ngang tầm thấp, thấy rõ chó mẹ và các con; không cảnh đang sinh, không máu, không người, không chữ. Ảnh ngang có khoảng trống (khung vuông ô Học, khung 4:3 câu q6, phần ghép thẻ từ `life_cycle`). Từ khoá tìm ảnh (EN): mother dog with puppies; dog mother puppies lying; mother dog litter
image.alt.en: A mother dog with her puppies
image.alt.vi: Chó mẹ và đàn chó con
examples.1.en: mum keeps the puppies warm
examples.1.vi: chó mẹ ủ ấm cho đàn con
examples.2.en: the puppies start a new life cycle
examples.2.vi: chó con lại bắt đầu một vòng mới
examples.3.en: a grown hen can have chicks
examples.3.vi: gà mái lớn có thể có gà con
> Câu chính nói "can have", không nói con vật nào cũng có con (SK-053). Ví dụ hai là ý chính ba (từ SK-070 lô 3 ý này ở `fact` ô này).
> Ảnh thật (designer 19/11, SK-053 mục 6): chó mẹ lông trắng nâu cho bốn chó con bú trên đồng cỏ; ba ảnh chó kia màu vàng. Đã rà: không câu nào nói chó con cùng màu mẹ hay bốn ảnh là một con chó; giữ chữ.
> Ảnh chó mẹ với đàn con đã mở mắt, không phải cảnh vừa sinh (ngoài phạm vi SK-053).

#### group explore_old
label.en: Grow old
label.vi: Già đi
color: cham
sentence.en: Old dogs move slowly and rest.
sentence.vi: Chó già đi chậm, nằm nghỉ nhiều.
fact.en: Old dogs often get grey faces.
fact.vi: Chó già thường bạc lông ở mặt.
> Đã kiểm SK-111 (Texas A&M Vet Med, Hill's) Chó già bạc lông quanh mõm. Nguồn (đã mở 26/11): Texas A&M College of Veterinary Medicine, Pet Talk, "The signs of an aging dog", https://vetmed.tamu.edu/news/pet-talk/the-signs-of-an-aging-dog/ ("As a dog ages, several changes may occur besides a greying muzzle."); Hill's Pet Nutrition, "Why is my dog's muzzle hair graying?", https://www.hillspet.com/dog-care/behavior-appearance/dogs-muzzle-hair-graying ("Gray hair on a dog's face and around his muzzle is a natural occurrence as he ages"). Tester lô 3 (Nên sửa 5) không mở được hai trang này; agent web mở lại được cả hai bằng máy ngày 26/11, đúng câu trích trên. Đổi 26/11 (chốt nguồn): bản đầu "Old dogs go grey, just like people do." có vế "giống người" chỉ một nguồn (Hill's, công ty thức ăn thú cưng) đỡ.
> Mang ý ví dụ một (lông quanh mõm bạc dần; gợi ý câu q4 "Old dogs have grey fur.", `feedback_true` câu q6, câu w2 bài 2). Hợp ảnh (chó mõm bạc). Ý ví dụ ba (người cũng già đi) không còn được đọc; không câu hỏi nào cần. Không nói chết, ốm. Không trùng câu ví dụ từ `old` ("The old dog sleeps in the sun."). Chung một chữ với ví dụ một ("grey"); không dùng "around the mouth" để khỏi gần nguyên văn ví dụ một ("the fur around the mouth turns grey"). EN sáu từ, chữ in mười hai.
image.brief: [ảnh] Một chú chó già nằm nghỉ hay đứng yên, lông quanh mõm và mắt đã bạc trắng, chụp gần thấy rõ mõm bạc, cùng màu lông với `explore_born` nếu được; chó trông khoẻ, sạch, không ốm, không vết thương, không người, không vòng cổ có chữ, không chữ. Ảnh ngang có khoảng trống (khung vuông ô Học, món Chơi, thẻ `order_sequence`; thẻ ba lựa chọn 5:2; thẻ hai lựa chọn 17:10; khung 4:3 câu w2 bài 6; thẻ từ 2:1). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): old dog grey muzzle; senior dog white muzzle; elderly dog resting
image.alt.en: A dog with a grey face
image.alt.vi: Chú chó có mõm bạc
examples.1.en: the fur around the mouth turns grey
examples.1.vi: lông quanh mõm bạc dần
examples.2.en: they sleep a lot
examples.2.vi: chó già ngủ nhiều
examples.3.en: people grow old, too
examples.3.vi: con người rồi cũng già đi
> `alt` không có chữ "old" (ảnh là đáp án câu w2 bài 2 "Which dog is old?").
> Ô này không nói chết; chó già chỉ đi chậm, ngủ nhiều (SK-053: không nói thú cưng chết).
> [CẦN KIỂM] Chó già lông quanh mõm bạc dần, ngủ nhiều hơn, đi chậm hơn.

#### group explore_plants_too
label.en: Plants, too
label.vi: Cây cũng vậy
color: vang_hoe
sentence.en: Big trees get old, too.
sentence.vi: Cây to cũng già đi.
fact.en: Old trees have thick, rough trunks.
fact.vi: Cây già có thân to, sần sùi.
> SK-163 vòng 2 (X2, 11/12): `fact` đổi từ "Big old trees keep growing every year." sang điều thấy trong hình cây đa (thân to, sần), để dấu hiệu của q5 nằm ở ô Học (K10). Bỏ ý "lớn thêm mỗi năm" nên hết cờ `[CẦN KIỂM]` nguồn Nature (Stephenson 2014); fact mới là điều quan sát được, không cần nguồn số liệu. Ý đã bỏ vẫn đúng nhưng không còn ở chữ bé nghe.
> Nói chặng "già đi" của cây bằng một chi tiết tích cực, không nói chết (luật 5; SK-053: chữ "chết" chỉ ở bài 5). Không còn nói hạt, vòng đời cây (ví dụ hai, bốn không còn được đọc; bài 5 dạy). Không lộ đáp án câu q5 ("Which plant is old?"): câu chính "Big trees get old, too." đã nối "to" với "già" từ trước; bé vẫn phải nhìn thân to, sần. Khác `fact` lô 1 #2/1 ("Some bamboo grows a lot in one day."). Luật 7: ảnh cây đa to.
image.brief: [ảnh] Một cây rất to và già (cây đa, cây bàng, cây sấu hay cây to quen ở Việt Nam), thân to, gốc sần sùi nhiều u mấu, có vài cành khô trơ trụi, vẫn còn lá (dưới gốc có ít lá rụng cũng được, theo ý Duy 18/11 "hình cây già, lá rụng", nhưng không phải dấu hiệu chính); chụp từ xa vừa thấy cả cây và thấy rõ gốc, thân sần; dấu hiệu "già" phải là thân, gốc, cành khô, **không** dựa vào lá vàng hay lá rụng (lá vàng là dấu hiệu mùa, bé học ở *Thời tiết và các mùa* bài 3); không người nhìn rõ mặt, không cây bị chặt, không cây đổ, không cây chết khô cả cây, không chữ. Ảnh ngang có khoảng trống (khung vuông ô Học và món Chơi, thẻ ba lựa chọn 5:2 câu q5). Từ khoá tìm ảnh (EN): old tree thick gnarled trunk; ancient banyan tree trunk; old tree rough bark dead branches
image.alt.en: A big tree with a thick, rough trunk
image.alt.vi: Cây to, thân to và sần sùi
examples.1.en: a seed grows into a plant
examples.1.vi: hạt mọc thành cây
examples.2.en: the plant makes new seeds
examples.2.vi: cây ra hạt mới
examples.3.en: old plants die, seeds grow again
examples.3.vi: cây già rồi chết, hạt lại mọc thành cây mới
examples.4.en: plants have a life cycle, too
examples.4.vi: cây cũng có vòng đời
> Chỗ duy nhất của bài có chữ "die" · "chết": gắn với cây, nối liền "hạt lại mọc thành cây mới" (SK-053). Từ SK-070 lô 3 ví dụ ba không còn được đọc (ô có `fact`), nên bài 1 không còn chữ "chết" nào bé nghe.
> Lượt 3 (19/11, tester B7): câu chính đổi từ "Plants have a life cycle, too." · "Cây cũng có vòng đời." thành "Big trees get old, too." · "Cây to cũng già đi.". Câu cũ có "life cycle" trùng ý chính ba ("The young start a new life cycle."), nên trang một Tổng kết (`KeyPointPictures.match`) ghép ý chính ba với ảnh cây đa và bỏ trống ô Have young. Tính theo luật ghép với câu mới: ý chính một → ô Born, ý chính hai → ô Grow old (trùng "grow", "old", hai chữ), ý chính ba → ô Have young (không còn ô nào trùng từ hai chữ, nên lấy ô cùng thứ tự). Câu mới chỉ trùng một chữ "old" với ý chính hai, không giành ô. Ý "cây cũng có vòng đời" chuyển xuống ví dụ bốn (luật ghép không đọc ví dụ). Câu chính khớp ảnh cây đa già và dọn đường cho câu q5 "Which plant is old?"; `alt` vẫn không có chữ "old". Cần chạy `tts` cho câu chính và ví dụ bốn.
> `alt` không có chữ "old" (ảnh là đáp án câu q5 "Which plant is old?").
> Dấu hiệu "già" của cây trong cả bài là thân to, gốc sần, cành khô; không lấy lá vàng, lá rụng làm dấu hiệu (dấu hiệu mùa, *Thời tiết và các mùa* bài 3). Sửa theo rà chữ tester C2, 19/11.
> Sửa theo ảnh thật (designer 19/11, SK-053 mục 8): ảnh là cây đa rất to ở Việt Nam, thân sần, nhiều rễ phụ bện, tán còn lá; cành khô không rõ. Chữ bé nghe chỉ dựa vào thân to, sần (`alt.vi` bỏ "có cành khô"; gợi ý q5 bỏ "cành cây"). `alt` vẫn không có chữ "old" (ảnh là đáp án q5), nên không dùng "A big old tree".

### new_words
id: fc560f29-106d-47a5-9f06-275ca730dfeb
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: life_cycle, born

## Chơi

> SK-080 đợt 1 (content-editor 29/11 chiều, nháp AI): ráp hình `arrange_board` `cycle` "Vòng đời của chó", đúng layout ghi chờ ở SK-071 bước 2 (mẫu Explorer #8 của SK-080). Bốn ô theo chiều mũi tên: Chó con mới sinh (ô mốc, đặt sẵn) → Chó con lớn dần → Chó đã lớn → Chó mẹ và đàn con → về Chó con mới sinh. Ba thẻ bé đặt (bậc 1 của Explorer: ba thẻ có ô mốc). App tự vẽ bốn mũi tên, không nhãn mũi tên.
> **Lệch đề xuất SK-071 (ghi lý do):** đề xuất đặt chó già vào vòng (sinh ra → lớn lên → có con → già đi). Vòng có ô mốc thì mũi tên cuối nối ô cuối về ô đầu: chó già → chó con mới sinh sẽ nói sai (chó già đẻ con). Vòng đúng khoa học là sinh ra → lớn lên → trưởng thành → có con → con non lại sinh ra (ý chính ba "The young start a new life cycle."). Ô "Chó đã lớn" dùng ảnh con chó lớn của *Gọi tên và nhóm động vật* bài 1 (bé đã gặp nhiều lần). Chặng "già đi" (ý chính hai) vẫn ở ô Học Grow old, câu q2, q4, q6 và câu w2 bài 2; không vào vòng.
> Chế độ từng ô một: ô sáng theo chiều mũi tên, bắt đầu từ ô ngay sau ô mốc. Sai thì thẻ nảy về, app tự đọc `feedback`; sai hai lần thì thẻ đúng sáng. Không nút Xong.
> Bỏ khay cũ (SK-078): mọi món là "Dùng lại hình"; grep 29/11 không bài nào trỏ khoá khay bài này. Hết vướng khoá `tray_rubber_duck` trỏ khối đã bỏ (món bỏ cùng khay). Ý "đồ chơi không lớn lên" còn ở câu w1.

### arrange
id: c9b421d4-2b7b-4e05-8db3-84bc55029931
type: arrange_board
version: 1
layout: cycle
prompt.en: How does a dog grow?
prompt.vi: Chú chó lớn lên thế nào?
fixed: arrange_s1
messages.start.en: Tap the picture that comes next.
messages.start.vi: Em chạm vào hình tiếp theo nhé.
messages.done.en: The puppies start a new life cycle!
messages.done.vi: Đàn chó con lại bắt đầu một vòng mới!

#### slot arrange_s1
answer: arrange_born

#### slot arrange_s2
answer: arrange_grow

#### slot arrange_s3
answer: arrange_grown

#### slot arrange_s4
answer: arrange_young

#### card arrange_born
label.en: Newborn puppies
label.vi: Chó con mới sinh
image.brief: Dùng lại hình `explore_born`. Từ khoá tìm ảnh (EN): newborn puppies
image.alt.en: Tiny puppies with closed eyes
image.alt.vi: Những chú chó con nhỏ xíu, mắt nhắm

#### card arrange_grow
label.en: Growing puppy
label.vi: Chó con lớn dần
image.brief: Dùng lại hình `explore_grow`. Từ khoá tìm ảnh (EN): puppy playing grass
image.alt.en: A puppy playing on the grass
image.alt.vi: Chú chó con chơi trên bãi cỏ
feedback.en: Look! This puppy is still small.
feedback.vi: Em nhìn kìa, chú chó con này còn nhỏ.

#### card arrange_grown
label.en: Grown dog
label.vi: Chó đã lớn
image.brief: Dùng lại hình `explore_pets` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): yellow dog lying porch Vietnam
image.alt.en: A dog lying on the floor
image.alt.vi: Chú chó nằm trên sàn nhà
feedback.en: This dog is big. Is it a puppy?
feedback.vi: Chú chó này to rồi. Có phải chó con không?

#### card arrange_young
label.en: Mother dog and puppies
label.vi: Chó mẹ và đàn con
image.brief: Dùng lại hình `explore_young`. Từ khoá tìm ảnh (EN): mother dog with puppies
image.alt.en: A mother dog with her puppies
image.alt.vi: Chó mẹ và đàn chó con
feedback.en: Look! She has puppies of her own.
feedback.vi: Em nhìn kìa, chó mẹ có đàn con rồi.
> Explorer không đọc chữ: thẻ chỉ có ảnh, `label` là tên app đọc sau khi chạm. `feedback` tả điều nhìn thấy trong ảnh (sáu tới bảy từ EN), không nói ô nào. `prompt` năm từ, `start` sáu từ, `done` bảy từ. Chữ mới **cần clip** EN và VI: `prompt`, `start`, `done`, nhãn "Growing puppy", "Grown dog", "Mother dog and puppies", ba `feedback` (nhãn "Newborn puppies" đã có clip ở khay cũ, khoá khác thì sinh lại).
> Ảnh chó lớn (`explore_pets`) lông trắng đốm nâu, khác màu ba ảnh chó con, chó mẹ (đã ghi ở ô Have young: không câu nào nói các ảnh là một con chó).

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q5; ba lựa chọn), `true_false` (q2 Đúng, q3 Sai, q6 Sai), `order_sequence` (q4, ba thẻ).
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.

### q1
id: c7fb9e75-91d3-4f75-b02b-57ac2c347eeb
format: single_choice
version: 1
dok: 1
> dựa trên ô Born (câu chính "Puppies are born small.", hình chó con mắt nhắm); chó già ở ô Grow old, mèo là hình đã gặp
prompt.en: Which one was just born?
prompt.vi: Con nào vừa mới sinh ra?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for the tiniest ones.
hint.vi: Em tìm những con nhỏ xíu nhất nhé.
explanation_correct.en: Yes! Newborn puppies are tiny.
explanation_correct.vi: Đúng rồi! Chó con mới sinh bé xíu.
explanation_wrong.en: The answer is the puppies. They are newborn.
explanation_wrong.vi: Đáp án là đàn chó con. Chúng vừa mới sinh.
> DOK 1: nhớ lại ô Born. Hai ảnh của hôm nay (chó con mới sinh, chó già) đứng cạnh một ảnh quen (mèo), nên đáp án không phải ảnh mới duy nhất.

#### option q1_cat
correct: false
feedback.en: This cat is already grown up.
feedback.vi: Con mèo này đã lớn rồi.
label.en: cat
label.vi: con mèo
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

#### option q1_puppies
correct: true
label.en: newborn puppies
label.vi: chó con mới sinh
image.brief: Dùng lại hình `explore_born`. Từ khoá tìm ảnh (EN): newborn puppies
image.alt.en: Tiny puppies with closed eyes
image.alt.vi: Những chú chó con nhỏ xíu, mắt nhắm

#### option q1_old_dog
correct: false
feedback.en: This dog is old. Its face is grey.
feedback.vi: Chú chó này đã già, mõm bạc trắng.
label.en: old dog
label.vi: chó già
image.brief: Dùng lại hình `explore_old`. Từ khoá tìm ảnh (EN): old dog grey muzzle
image.alt.en: A dog with a grey face
image.alt.vi: Chú chó có mõm bạc

### q2
id: 104c686a-11c3-4b3b-abcc-e1184d306077
format: true_false
version: 1
dok: 1
> dựa trên ô Have young (`fact` "These puppies can have puppies one day.", hình chó mẹ và đàn con) và bảng ráp vòng chó vừa chơi (`done` "The puppies start a new life cycle!")
prompt.en: Newborn puppies start a new life cycle.
prompt.vi: Chó con mới sinh bắt đầu một vòng đời mới.
image.brief: Dùng lại hình `explore_born`. Từ khoá tìm ảnh (EN): newborn puppies
image.alt.en: Tiny puppies with closed eyes
image.alt.vi: Những chú chó con nhỏ xíu, mắt nhắm
answer: true
hint.en: Think of the dog life cycle you made.
hint.vi: Em nhớ lại vòng đời chú chó em vừa ráp nhé.
explanation_correct.en: Yes! They will grow, have young, and grow old.
explanation_correct.vi: Đúng rồi! Chó con sẽ lớn lên, có con, rồi già đi.
explanation_wrong.en: This is true. The young start a new life cycle.
explanation_wrong.vi: Câu này đúng. Con non lại bắt đầu một vòng đời mới.
feedback_false.en: The life cycle goes round and starts again.
feedback_false.vi: Vòng đời quay một vòng rồi lại bắt đầu.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #8 1·q3):** câu cũ "Puppies are born with their eyes open." (ý 1.1, Sai) thay bằng câu hỏi ý chính ba (1.3, chưa hỏi), có từ `core` "life cycle". Danh sách đề xuất đổi sang SC để hết dãy chung bài 1–2; E1a đã đổi bài 2 câu q2 sang SC nên dãy bài 1 (SC·TF·TF·OS·SC·TF) và bài 2 (SC·SC·TF·OS·SC·TF) đã khác; **giữ TF** (cùng ô, DOK 1). Đáp án đổi Sai → Đúng (bài nay q2, q3 Đúng, q6 Sai). Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, `feedback_false`.
> DOK 1: nhớ lại ý chính ba qua bảng ráp ngay trước (ô mốc chó con mới sinh, `done` "The puppies start a new life cycle!") và `fact` ô Have young. Hình là chó con mới sinh (vật được nói tới). Ý 1.1 (chó con mới sinh mắt nhắm) vẫn có ở câu q1 và ô Born.

### q3
id: 3c14892f-c40a-4a8b-bb1d-d637e3300992
format: single_choice
version: 2
dok: 1
> dựa trên ô Grow (câu chính "Puppies grow bigger and stronger.")
prompt.en: Which one stays the same every year?
prompt.vi: Cái nào năm nào cũng y như cũ?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of which one is not alive.
hint.vi: Em nghĩ xem cái nào không phải vật sống nhé.
explanation_correct.en: Yes! A stone is not alive.
explanation_correct.vi: Đúng rồi! Hòn đá không phải vật sống.
explanation_wrong.en: The answer is the stone. It is not alive.
explanation_wrong.vi: Đáp án là hòn đá. Hòn đá không phải vật sống.
> DOK 1: áp ý "lớn lên" của ô Grow sang con vật khác.

#### option q3_kitten
correct: false
feedback.en: A kitten becomes an old cat one day.
feedback.vi: Một ngày nào đó, mèo con thành mèo già.
label.en: kitten
label.vi: mèo con
image.brief: Dùng lại hình `q3_kitten` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): kitten
image.alt.en: A kitten looking up
image.alt.vi: Mèo con đang ngước nhìn

#### option q3_stone
correct: true
label.en: stone
label.vi: hòn đá
image.brief: Dùng lại hình `q5_stone` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): smooth stone
image.alt.en: A smooth yellow lump
image.alt.vi: Vật màu vàng, nhẵn

#### option q3_tree
correct: false
feedback.en: Old trees get thick, rough trunks.
feedback.vi: Cây già có thân to và sần sùi.
label.en: big tree
label.vi: cây to
image.brief: Dùng lại hình `q3_tree` ở bài `lon-len/vong-doi-cua-cay`. Từ khoá tìm ảnh (EN): tree field
image.alt.en: A tree in a green field
image.alt.vi: Cái cây giữa đồng xanh

### q4
id: b6b90f6e-cfd6-4879-8322-ec40311778d9
format: order_sequence
version: 1
dok: 2
> dựa trên ô Born, Grow, Grow old (ba hình chó con mới sinh, chó con chơi, chó mõm bạc; `fact` ô Grow old "Old dogs often get grey faces.")
> version giữ 1 (SK-163): chỉ đổi lời hint.
prompt.en: Start with the newborn puppies. Put them in order.
prompt.vi: Bắt đầu từ chó con mới sinh. Em xếp theo thứ tự nhé.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_born, q4_grow, q4_old
hint.en: Look at the fur around the mouth.
hint.vi: Em nhìn lông quanh mõm nhé.
explanation_correct.en: Yes! Puppies grow up, then grow old.
explanation_correct.vi: Đúng rồi! Chó con lớn lên, rồi già đi.
explanation_wrong.en: The order is newborn, puppy, then old dog.
explanation_wrong.vi: Thứ tự là chó mới sinh, chó con, rồi chó già.
> DOK 2: xếp ba chặng của chó theo thời gian, bắt đầu từ chặng sinh ra (SK-053). Đúng một thứ tự. `prompt` nêu thẻ đầu; gợi ý chỉ nhắc một đầu. Thẻ trong file không theo thứ tự đúng.
> Ba thẻ là ảnh chụp (cùng kiểu). Không xếp chặng "có con" vào câu này, để thứ tự không nước đôi.

#### item q4_old
label.en: old dog
label.vi: chó già
image.brief: [ảnh] Ảnh thật khác `explore_old`: một chú chó labrador già, mõm lông bạc, nhìn gần, không người, không chữ ("Old dog - senior labrador", CC BY 3.0). Từ khoá tìm ảnh (EN): old dog grey muzzle
image.alt.en: A dog with a grey face
image.alt.vi: Chú chó có mõm bạc

#### item q4_born
label.en: newborn puppies
label.vi: chó con mới sinh
image.brief: [ảnh] Ảnh thật khác `explore_born`: đàn chó con mới sinh nằm sát nhau, mắt nhắm, không người, không chữ ("Indian pariah dog puppy litter", CC BY 4.0). Từ khoá tìm ảnh (EN): newborn puppies
image.alt.en: Tiny puppies with closed eyes
image.alt.vi: Những chú chó con nhỏ xíu, mắt nhắm

#### item q4_grow
label.en: puppy
label.vi: chó con
image.brief: Dùng lại hình `explore_grow`. Từ khoá tìm ảnh (EN): puppy playing grass
image.alt.en: A puppy playing on the grass
image.alt.vi: Chú chó con chơi trên bãi cỏ

### q5
id: f6e63905-06e0-460b-a42b-48dd149a3abb
format: single_choice
version: 1
dok: 2
> dựa trên ô Plants, too (câu chính "Big trees get old, too.", `fact` "Old trees have thick, rough trunks.", hình cây đa thân to, sần)
> version giữ 1 (SK-163): chỉ đổi lời `fact` ô nguồn; prompt, lựa chọn, đáp án không đổi.
prompt.en: Which plant is old?
prompt.vi: Cây nào đã già?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look closely at the trunks.
hint.vi: Em nhìn kỹ thân cây nhé.
explanation_correct.en: Yes! Old trees have a thick, rough trunk.
explanation_correct.vi: Đúng rồi! Cây già có thân to, gốc sần.
explanation_wrong.en: The answer is the old tree.
explanation_wrong.vi: Đáp án là cây già, thân to và sần.
> DOK 2: áp chặng "già đi" (học bằng chú chó) sang cây. Dấu hiệu là thân to, sần (ảnh thật không thấy rõ cành khô; designer 19/11), không phải lá vàng (lá vàng là dấu hiệu mùa; tester C2). Hai lựa chọn sai là hàng cây non (bé đã gặp ở *Sinh vật sống ở đâu?* bài 1) và cây non thân mảnh (ảnh 19/11 là cây có cọc chống; từ 11/12 vòng 2 là bạch đàn non không cọc, thay cây xoài cổ thụ có quả vốn cũng là cây già; tester B2, designer lượt 3). Đáp án là ảnh của ô Plants, too và kệ Chơi hôm nay. Gợi ý "nhìn thân cây" giờ so được: thân to, sần ↔ thân mảnh.
> `alt` ba lựa chọn (19/11, tester B2): không có chữ "young", "old", "non", "già", và `alt` đáp án không lặp lời giải "thân to, gốc sần". Hai `alt` là `alt` riêng ở chỗ này (`q5_young`, `q5_old_tree`; ảnh, key giữ như hình gốc). Lưu ý: trên thẻ lựa chọn Explorer, VoiceOver đọc `label` chứ không đọc `alt` (`ExplorerQuestionStep.swift`, hình trong thẻ có `accessibilityLabel: nil`), nên `label` "old tree" · "young plants" · "young tree" vẫn lộ đáp án với người dùng VoiceOver; mắt bé không thấy `label` trước khi chọn (app đọc `label` sau khi chạm). Đã báo phiên chính.

#### option q5_young
correct: false
feedback.en: These young plants are still growing.
feedback.vi: Những cây non này còn đang lớn.
label.en: young plants
label.vi: cây non
image.brief: Dùng lại hình `explore_plants` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): young vegetable seedlings soil row
image.alt.en: Small green plants in the soil
image.alt.vi: Những cây nhỏ mọc trên đất
> `alt` riêng (`alt` gốc "Young plants in the soil" · "Cây non mọc trên đất" có chữ "young" · "non"; tester B2).

#### option q5_old_tree
correct: true
label.en: old tree
label.vi: cây già
image.brief: Dùng lại hình `explore_plants_too`. Từ khoá tìm ảnh (EN): old tree thick gnarled trunk
image.alt.en: A big tree with many roots
image.alt.vi: Cây to, nhiều rễ
> `alt` riêng (`alt` gốc "A big tree with a thick, rough trunk" · "Cây to, thân to và sần sùi" gần trùng lời giải; tester B2). Khung 5:2 cắt vào thân bện rễ phụ của cây đa, nên "many roots" tả đúng phần bé thấy.

#### option q5_mango
correct: false
feedback.en: This young tree has a thin trunk.
feedback.vi: Cây non này thân còn mảnh.
label.en: young tree
label.vi: cây non mới trồng
image.brief: [ảnh] Một cây non thân mảnh, thẳng, dưới trời xanh (bạch đàn, "Eucalyptus parvula", CC BY 4.0, designer vòng 2 11/12), không cọc chống, không chữ, không người. Khung 5:2 thấy rõ thân mảnh. Ảnh mới chỉ dùng ở câu này. Từ khoá tìm ảnh (EN): young eucalyptus tree thin trunk; sapling blue sky
image.alt.en: A tree with a thin trunk
image.alt.vi: Cây thân mảnh
> Key `q5_mango` giữ từ bản đầu (không đổi key); ảnh từ 19/11 lượt 3 không còn là cây xoài, chữ không nhắc xoài. `feedback`, `label`, `alt` đổi theo ảnh. `alt` không có chữ "young" · "non" (luật ba lựa chọn q5, tester B2). `label` "young tree" · "cây non mới trồng" khác nhãn `q5_young` "young plants" · "cây non"; Explorer không hiện `label` trên thẻ, app chỉ đọc sau khi bé chạm (VoiceOver vẫn đọc `label` trước, xem dòng `>` của câu q5).

### q6
id: d3b5f36b-e7db-4567-98ff-9d3d379e7573
format: true_false
version: 2
dok: 2
misconception: life_cycle_two_stages
> dựa trên ô Grow old (câu chính "Old dogs move slowly and rest.", `fact` "Old dogs often get grey faces.") và ô Have young
prompt.en: A grown-up dog stops changing.
prompt.vi: Chó đã lớn thì thôi thay đổi.
image.brief: Dùng lại hình `explore_young`. Từ khoá tìm ảnh (EN): mother dog with puppies
image.alt.en: A mother dog with her puppies
image.alt.vi: Chó mẹ và đàn chó con
answer: false
hint.en: Think of a dog, newborn to very old.
hint.vi: Em nghĩ về một chú chó, từ lúc mới sinh tới lúc rất già.
explanation_correct.en: Yes! Dogs grow old and get grey faces.
explanation_correct.vi: Đúng rồi! Chó già đi và bạc lông ở mặt.
> version giữ 1 (SK-163, X2 vòng 2): `explanation_correct` rút từ liệt kê bốn chặng sang một lý do thấy được (chó già mặt bạc, đúng `fact` ô Grow old và hình chó mõm bạc); prompt, đáp án không đổi. Câu `correction` ở `_topic.md` (bốn chặng) không đổi.
explanation_wrong.en: This is false. Animals grow old, too.
explanation_wrong.vi: Câu này sai. Con vật còn già đi nữa.
feedback_true.en: Old dogs have grey fur on their face.
feedback_true.vi: Chó già có lông quanh mõm bạc trắng.
> Câu misconception (`life_cycle_two_stages`), DOK 2: bé nghĩ "chỉ có con nhỏ và con lớn" sẽ chạm Đúng. Hình là chó mẹ với đàn con, tức đúng hai lúc mà quan niệm sai nhìn thấy; hình không có chó già nên không tự làm bằng chứng. Bé phải nhớ ô Grow old để bác.
> SK-193: bỏ chữ "only" · "chỉ" (chữ lộ đáp án Sai); câu mới "A grown-up dog stops changing." vẫn khẳng định, đáp án Sai.
> [CẦN KIỂM] Câu `correction` (ticket) "Animals are born, grow, have young, grow old." nói chung cho con vật; có con vật không có con. Bé năm tới bảy tuổi hiểu là "các chặng", không hiểu là "con nào cũng có con"; người chuyên môn xem có cần "can have young".

## Từ vựng

### life_cycle
id: 35c6f98d-d6f0-4d5e-8df4-d5d8f5059ca9
tier: core
term.en: life cycle
term.vi: vòng đời
example.en: Born, grow, have young, grow old.
example.vi: Sinh ra, lớn lên, có con, già đi.
image.brief: [sơ đồ ghép ảnh] Khung 2:1, bốn ảnh vuông cùng cỡ xếp một hàng từ trái sang phải: chó con mới sinh (`explore_born`), chó con chơi (`explore_grow`), chó mẹ với đàn con (`explore_young`), chó già (`explore_old`); giữa hai ảnh liền nhau là một mũi tên đậm chỉ sang phải; thêm một mũi tên cong phía trên, từ ảnh chó mẹ với đàn con vòng về ảnh chó con mới sinh (con non bắt đầu vòng mới); nền giấy trơn; không chữ, không số, không nét viền.
image.alt.en: Four dog pictures with arrows going round
image.alt.vi: Bốn hình chú chó, mũi tên nối thành vòng
> Hình ghép từ bốn ảnh của bài (SK-053 quyết định 8: hình vòng đời là hình ghép từ ảnh chụp và mũi tên, không chữ).
> [CẦN KIỂM] Tên EN "life cycle" với trẻ năm tới bảy tuổi (ticket, Câu hỏi còn mở).

### born
id: 616ededb-8798-4534-bb23-cbb498737507
tier: core
term.en: born
term.vi: sinh ra
example.en: The puppies were born last week.
example.vi: Đàn chó con mới sinh tuần trước.
image.brief: Dùng lại hình `explore_born`. Từ khoá tìm ảnh (EN): newborn puppies
image.alt.en: Tiny puppies with closed eyes
image.alt.vi: Những chú chó con nhỏ xíu, mắt nhắm

### grow
id: a22a8b14-dd01-40b7-9508-a94f5de2fc72
tier: extra
term.en: grow
term.vi: lớn lên
example.en: Puppies grow fast.
example.vi: Chó con lớn rất nhanh.
image.brief: Dùng lại hình `explore_grow`. Từ khoá tìm ảnh (EN): puppy playing grass
image.alt.en: A puppy playing on the grass
image.alt.vi: Chú chó con chơi trên bãi cỏ
> Trùng có chủ ý: `grow` đã là từ `extra` ở *Sinh vật sống ở đâu?* bài 1 (cây non lớn lên). Ở đây là chặng thứ hai của vòng đời, với hình chó con.

### old
id: a32e6ee4-1642-4a34-8ba6-f2a08a0b6d7a
tier: extra
term.en: old
term.vi: già
example.en: The old dog sleeps in the sun.
example.vi: Chú chó già nằm ngủ dưới nắng.
image.brief: Dùng lại hình `explore_old`. Từ khoá tìm ảnh (EN): old dog grey muzzle
image.alt.en: A dog with a grey face
image.alt.vi: Chú chó có mõm bạc

## Thưởng

### dog_card
id: f0912d38-6700-451a-94b1-5d11b3807fab
set: life_cycles
rarity: common
name.en: Dog
name.vi: Con chó
tag.en: Born with eyes closed
tag.vi: Sinh ra mắt còn nhắm
fact.en: Newborn puppies cannot see or hear yet.
fact.vi: Chó con mới sinh chưa nhìn thấy, chưa nghe thấy.
image.brief: Dùng lại hình `explore_young`. Từ khoá tìm ảnh (EN): mother dog with puppies
image.alt.en: A mother dog with her puppies
image.alt.vi: Chó mẹ và đàn chó con
> Bộ mới `set: life_cycles` (SK-053 quyết định 9; ios-dev thêm khoá `collectible.set.life_cycles` "Life cycle cards" · "Thẻ vòng đời"). Không trùng thẻ đã có (chưa có thẻ con chó).
> [CẦN KIỂM] Chó con mới sinh mắt nhắm, tai còn đóng, khoảng hai tuần sau mới nhìn và nghe được.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, q3, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật, cộng một hình ghép (thẻ từ `life_cycle`). Không hình tự vẽ. Không cảnh chó đang sinh, không máu, không nhau thai, không chó ốm hay bị thương; chó già trông khoẻ, sạch.
- **Ảnh mới, hình gốc của cả chủ đề (giữ đúng key, `alt`, truy vấn đầu ở `_topic.md`):** chó con mới sinh mắt nhắm (`explore_born`), chó già mõm bạc (`explore_old`; bài 2 w2, bài 6 w2 dùng lại).
- **Ảnh mới chỉ dùng ở bài này:** cây non thân mảnh dưới trời xanh (`q5_mango`, thêm 19/11 theo tester B2; từ 11/12 vòng 2 là cây bạch đàn non, không cọc chống, không còn là cây anh đào hay xoài), chó con chơi trên cỏ (`explore_grow`), chó mẹ với đàn con đã mở mắt (`explore_young`), cây to già thân sần, gốc u mấu, có cành khô (`explore_plants_too`; brief đổi 19/11 theo tester C2, key giữ nguyên; ảnh đã chọn là cây đa to, thân sần nhiều rễ phụ, cành khô không rõ, nên chữ chỉ nói thân to, sần).
- **Bốn ảnh chó:** nên cùng màu lông (vàng hay nâu) để bé thấy một con vật qua các chặng; không cần cùng một con. Ảnh đã chọn: `explore_young` chó mẹ trắng nâu, ba ảnh kia màu vàng; chữ không nói cùng màu, không nói cùng một con. Không vòng cổ, thẻ tên có chữ.
- **Hình ghép (một):** thẻ từ `life_cycle`, khung 2:1, bốn ảnh chó và mũi tên, một mũi tên cong vòng về (brief ở mục Từ vựng). Không chữ.
- **Ảnh dùng lại:** *Sinh vật sống ở đâu?* bài 1 `tray_car` (w1), `explore_plants` (q5); *Cây quanh em* bài 1 `explore_big_tree` (w2; q5 đổi sang ảnh mới `q5_mango` 19/11); *Gọi tên và nhóm động vật* bài 1 `w1` (hàng rào tre, hình câu q1, q4, q5), bài 1 `explore_pets` (thẻ Chơi "Chó đã lớn", từ 29/11); Discoverer *Khủng long* `w3_cat` (q1). Từ 29/11 (SK-080) không còn dùng ở bài này: `w1_chick`, `tray_rubber_duck`, `w3_hen`, `q6` khủng long đồ chơi (món khay cũ).
- **`alt` không lộ đáp án:** `explore_born` "Tiny puppies with closed eyes" (không chữ "born"); `explore_old` "A dog with a grey face" (không chữ "old"); `explore_plants_too` "A big tree with a thick, rough trunk" · "Cây to, thân to và sần sùi" (không chữ "old", "già"). Ba lựa chọn q5 có `alt` riêng không chữ "young", "old", "non", "già": `q5_young` "Small green plants in the soil", `q5_old_tree` "A big tree with many roots", `q5_mango` "A tree with a thin trunk" · "Cây thân mảnh".
- **Ảnh khó:** cây trông già mà không chết, không đổ; dấu hiệu già là thân to, gốc sần, cành khô, không phải lá vàng hay lá rụng (dấu hiệu mùa). Ảnh đã chọn không thấy rõ cành khô; chữ chỉ dựa vào thân to, sần. Chó con mới sinh thấy rõ mắt nhắm.
- **Màu:** Học: sinh ra `nau_dat`, lớn lên `vang_hoe`, có con `gi_dong`, già đi `cham`, cây cũng vậy `vang_hoe`. Chơi: bảng `arrange_board` không dùng màu nhóm.
- **Chơi `arrange_board` (SK-080, 29/11):** bốn thẻ ảnh chụp crop vuông 1:1 (khung `arrange_card`), con vật giữa khung: `explore_born` (ô mốc), `explore_grow`, `explore_pets` (*Gọi tên và nhóm động vật* bài 1, chó lớn nằm), `explore_young`. Không ảnh mới, không nền. Ảnh `w1_chick`, `tray_rubber_duck`, `w3_cat`, `w3_hen`, `q6` khủng long đồ chơi không còn dùng ở Chơi bài này (`w3_cat` vẫn ở câu q1).

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` năm nhóm + `word_list` (life_cycle, born). Chơi (SK-080, 29/11) `arrange_board` (`arrange`), `layout: cycle`, bốn ô, `fixed: arrange_s1` (chó con mới sinh), ba thẻ bé đặt, không nhãn mũi tên; Explorer `one_slot_at_a_time`; `thinking_tool: feedback_loop` ở frontmatter. Khởi động `true_false` (w1 Sai, w2 Đúng). Quiz `single_choice` (q1, q5; ba lựa chọn), `true_false` (q2 Đúng, q3 Sai, q6 Sai), `order_sequence` (q4). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`life_cycle_two_stages`). Không có `labels` ở câu `true_false`.
- **`order_sequence` q4:** thứ tự đúng `q4_born`, `q4_grow`, `q4_old`.
- **Màn Chơi, ví dụ để kiểm (SK-080, từng ô một; bài thử Explorer `cycle` của tiêu chí đợt 1):** ô Chó con mới sinh hiện sẵn có ghim; ô hai sáng (theo chiều mũi tên); chạm Chó mẹ và đàn con → nảy về, không dấu sai, đọc "Look! She has puppies of her own."; chạm Chó đã lớn → nảy về (lần hai) → thẻ Chó con lớn dần sáng; chạm thẻ đó → vào ô hai, ô ba sáng; chạm Chó đã lớn, rồi Chó mẹ và đàn con → đọc `done`, mũi tên sang Quiz, `xp_game_complete`. Không nút Xong. Reduce Motion: không nảy.
- **Câu q4** (`order_sequence` chó con mới sinh → chó con → chó già) khác bảng Chơi (bảng không có chó già, có chó lớn và chó mẹ), nên bảng không làm sẵn đáp án q4.
- **Khởi động trỏ:** w1 → `sinh-vat-song-o-dau/vat-song-hay-khong-song`, w2 → `cay-quanh-em/cay-moc-len-tu-hat` (đều đã có id).
- **Thưởng:** bộ mới `set: life_cycles`; cần khoá `collectible.set.life_cycles` (ios-dev, SK-053).
- **Từ EN có thể ngoài Starters/Movers:** life cycle, born, newborn, grown-up, puppies, grey, mango, seed, dinosaur, rubber duck, trunk, rough, branches.
