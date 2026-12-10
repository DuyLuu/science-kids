---
id: eff0c010-fc40-475e-b036-34744e57b9ea
topic: lon-len
slug: con-vat-de-con
order: 2
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Animals that give birth
vi: Con vật đẻ con
> Giữ đúng tên ở `content/syllabus.json` (key `new-life`, bài số hai).

## Mục tiêu
en: I can tell how babies grow up.
vi: Em kể được con non và em bé lớn lên thế nào.
> Trạng thái: **nháp do AI soạn, chưa duyệt; soi Explorer lô E3 (SK-163, 11/12).** Ticket gốc SK-053.
> Ticket ghi "I can tell how baby animals and people grow up." (mười từ); rút còn bảy từ. "Babies" trong tiếng Anh gọi cả con non lẫn em bé; câu VI giữ đúng ticket.
> Sườn: Oak Y2 *New life* L1 `young-animals` (con giống mẹ; có con không giống hệt mẹ) và L2 `growing-up` (con non lớn dần thành con trưởng thành); ví dụ người (em bé, trẻ em, người lớn, người già) lấy từ L3. Không chép câu, hình, ví dụ của sườn.
> Ranh giới (SK-053): *Gọi tên và nhóm động vật* bài 2 đã dạy "con non của động vật có vú bú sữa mẹ" và "trâu đẻ con, không đẻ trứng". Bài này nhắc lại ở Khởi động w1 và một câu Học (ô Milk); phần mới là **mẹ đẻ ra, rồi lớn dần qua các chặng**, cả ở người. Không dùng lại câu hỏi của bài đó.
> Cách nói về người: em bé "uống sữa" (không nói bú mẹ hay bú bình); không giả định bé có đủ bố mẹ (chỉ nói "người lớn", "ông bà" chung, "mẹ" của con vật). Không cảnh sinh nở, mang thai.

## Ý chính
1.en: Cat and pig mums give birth to babies.
1.vi: Mèo mẹ, lợn mẹ đẻ ra con.
2.en: Babies drink milk and grow up.
2.vi: Con non bú sữa rồi lớn lên.
3.en: People grow up, too.
3.vi: Người cũng lớn lên như vậy.
> K1–K16 (SK-163, 11/12): K1 ô đầu ảnh lợn mẹ và đàn con, câu chính nói đúng điều thấy; K2 mỗi ô một ý; K3 "hatch" nay nghe lần đầu ở giỏ "Hatches" có hình gà con chui khỏi vỏ (`explore_hatch`), "adult" ở q2 và màn Từ vựng; K4 không có ý bé không thấy (`fact` xương có `[CẦN KIỂM]`); K5 mạch kể mẹ đẻ, bú sữa, mèo lớn, người lớn lên; K6 câu ≤ 8 từ; K8, K9 ý chính ghép câu chính ô; K10 mọi câu có dòng dựa trên; K11 q1 bỏ phủ định, q2 ảnh nghé đứng riêng; K12 hint chỉ dấu hiệu; K13 một lý do; K14 = 2 (hatch, adult; `piglet` vào danh sách tên); K15 `fact` một ý; K16 thẻ thưởng bỏ "ten".
> Đúng chữ ở "Bảng soạn" SK-053, trừ ý một: "born from mum" không tự nhiên trong tiếng Anh nên viết lại thành "give birth to" (tester N6, 19/11). Từ cụ thể tới trừu tượng: lợn mẹ và đàn con, nghé bú sữa, mèo con lớn thành mèo, rồi người lớn lên qua các chặng.

## Khởi động

> Hai câu. w1 ôn *Gọi tên và nhóm động vật* bài 2 (con non bú sữa mẹ), theo SK-053; câu mới, khác "Which baby drinks milk?" (bài 3 w1 của chủ đề đó) và "A baby buffalo drinks milk." (bài 4 w3). w2 ôn bài 1 hôm trước (chặng già đi).

### w1
id: d3bc123f-0e43-4332-a659-89887c9f3209
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/dong-vat-co-vu
> ôn bài goi-ten-va-nhom-dong-vat/dong-vat-co-vu, ô Milk (con non của thú bú sữa mẹ; ảnh mèo mẹ, gà mẹ); thêm câu chính ô Milk hôm nay "Babies drink milk and grow up."
prompt.en: Which mum feeds her babies milk?
prompt.vi: Con mẹ nào cho con bú sữa?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of mums with soft fur.
hint.vi: Em nghĩ tới con mẹ có bộ lông mềm nhé.
explanation_correct.en: Yes! Kittens drink their mum's milk.
explanation_correct.vi: Đúng rồi! Mèo con bú sữa mèo mẹ.
explanation_wrong.en: The answer is the cat. Kittens drink milk.
explanation_wrong.vi: Đáp án là con mèo. Mèo con bú sữa mẹ.

#### option w1_cat
correct: true
label.en: cat
label.vi: con mèo
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

#### option w1_hen
correct: false
feedback.en: A hen finds seeds and bugs for chicks.
feedback.vi: Gà mẹ tìm thóc, tìm sâu cho gà con.
label.en: hen
label.vi: gà mái
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân
> [CẦN KIỂM] Gà mẹ bới tìm thóc, sâu bọ cho gà con; gà không có sữa.

### w2
id: 7d83f46c-e7af-48a2-97c8-dad9542dde6d
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lon-len/vat-song-nao-cung-co-vong-doi
> ôn bài lon-len/vat-song-nao-cung-co-vong-doi, ô Grow old (`fact` "Old dogs often get grey faces.", hình mõm bạc)
prompt.en: Which dog is old?
prompt.vi: Chú chó nào đã già?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at the fur around the mouth.
hint.vi: Em nhìn lông quanh mõm nhé.
explanation_correct.en: Yes! Its face turned grey with age.
explanation_correct.vi: Đúng rồi! Lông quanh mõm bạc dần khi chó già đi.
explanation_wrong.en: The answer is the grey-faced dog.
explanation_wrong.vi: Đáp án là chú chó mõm bạc.

#### option w2_old
correct: true
label.en: old dog
label.vi: chó già
image.brief: Dùng lại hình `explore_old` ở bài `lon-len/vat-song-nao-cung-co-vong-doi`. Từ khoá tìm ảnh (EN): old dog grey muzzle
image.alt.en: A pet with a grey face
image.alt.vi: Con vật có mõm bạc
> `alt` riêng 19/11 (tester c7): `alt` gốc "A dog with a grey face" · "Chú chó có mõm bạc" có chữ "dog" · "chó" của câu hỏi; ảnh, key giữ như hình gốc.

#### option w2_puppies
correct: false
feedback.en: These puppies were just born.
feedback.vi: Mấy chú chó con này vừa mới sinh.
label.en: newborn puppies
label.vi: chó con mới sinh
image.brief: Dùng lại hình `explore_born` ở bài `lon-len/vat-song-nao-cung-co-vong-doi`. Từ khoá tìm ảnh (EN): newborn puppies
image.alt.en: Tiny puppies with closed eyes
image.alt.vi: Những chú chó con nhỏ xíu, mắt nhắm

## Học

> Câu hỏi trục: How do baby animals and people grow up? · Con non và em bé lớn lên thế nào?
> Bốn ô: lợn mẹ và đàn lợn con (mẹ đẻ ra), nghé bú sữa (ô nhắc lại ý của *Gọi tên và nhóm động vật* bài 2), mèo con lớn thành mèo (có con khác màu mẹ, ý Oak L1), người lớn lên qua bốn chặng.
> Ô People là hình tự vẽ (SK-053 quyết định 8), cùng nét với ba thẻ câu q4.
> SK-070 lô 3 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Lời dặn rửa tay sau khi chạm con vật (SK-053 tiêu chí An toàn bắt buộc, ví dụ ba ô Kittens) chuyển vào `fact` ô Kittens, nói kèm lý do (Quyết định 29; câu an toàn duy nhất của bài). Ý câu q2 và câu w2 bài 3 ("nghé lớn lên thành con trâu", ví dụ ba ô Milk) dựa vào ảnh ô Milk (nghé bú trâu mẹ, cả hai trong khung), câu chính ô đó ("Babies drink milk and grow up.") và chủ đề số một (bé đã gặp nghé, trâu); không đưa vào `fact` để câu q5 (DOK 2, cùng ý) không thành nhớ lại. Ý câu q4 (em bé → trẻ em → người lớn, ví dụ hai, ba ô People) dựa vào hình vẽ bốn người ô People và gợi ý. `fact` ô People không nói ý sửa câu q6 (`grown_ups_never_babies`, Quyết định 26). Bảng hệ quả ở SK-070 mục "Content-editor lô 3".

### explore
id: c937bca7-ced9-4ccc-9901-c6e11cf8587c
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_piglets
label.en: Mum gives birth
label.vi: Mẹ đẻ ra
color: nau_dat
sentence.en: A pig mum gives birth to piglets.
sentence.vi: Lợn mẹ đẻ ra đàn lợn con.
fact.en: Each piglet drinks from its own favourite spot.
fact.vi: Mỗi chú lợn con có một chỗ bú quen của riêng mình.
> Đã kiểm SK-111 (Skok 2014, Arnold 2019) Lợn con chọn một vú quen và thường bú đúng vú đó trong suốt thời gian bú ("teat order"). Nguồn (đã mở 26/11): Skok và Škorjanc (2014), *Archives Animal Breeding* (University of Maribor), https://aab.copernicus.org/articles/57/11/2014/ ("each piglet chooses a preferred teat or teat pair where they tend to suckle permanently."); Arnold và cộng sự (2019), *Ethology* (University of Veterinary Medicine Vienna; PDF tại Liverpool John Moores University), https://researchonline.ljmu.ac.uk/id/eprint/12571/1/Rapid%20establishment%20of%20teat%20order%20and%20allonursing%20in%20wild%20boar%20%28Sus%20scrofa%29.pdf ("Once established, the teat order remains relatively stable, meaning that piglets mostly suckle at the same one or two teats"). Hai nguồn là bài nghiên cứu.
> Hợp ảnh (đàn lợn con đang bú). Không trùng `fact` thẻ lợn ("A pig mum can have ten piglets."): khác ý. Không cảnh sinh nở. Không chữ của câu q1, q3 ("born", "hatches").
image.brief: [ảnh] Một con lợn mẹ nằm nghiêng trên rơm, một đàn lợn con hồng hay đen nằm sát bụng mẹ đang bú, chụp ngang trong chuồng sạch; không cảnh đang sinh, không máu, không người, không thẻ tai có chữ, không chữ. Ảnh ngang có khoảng trống (khung vuông ô Học và món Chơi, thẻ ba lựa chọn 5:2, thẻ hai lựa chọn 17:10, khung 4:3 câu q3, thẻ từ 2:1, thẻ thưởng vuông). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): piglets nursing sow; sow with piglets straw; piglets suckling
image.alt.en: Piglets drinking milk
image.alt.vi: Đàn lợn con đang bú
> K1, K3: `explore_piglets` cho thấy lợn mẹ nằm cạnh đàn lợn con; câu chính nói đúng điều thấy (lợn mẹ có đàn con), tên `piglets` đi cùng hình của chính nó.
examples.1.en: kittens and puppies, too
examples.1.vi: mèo con, chó con cũng vậy
examples.2.en: a pig mum has many piglets
examples.2.vi: lợn mẹ đẻ được nhiều lợn con
examples.3.en: a buffalo mum has one calf
examples.3.vi: trâu mẹ thường đẻ một con nghé
> `alt` không có chữ "born", "mum", "baby" (ảnh là đáp án câu q1 "Which baby was born, not hatched?").
> [CẦN KIỂM] Lợn nái một lứa đẻ nhiều con; trâu thường đẻ một nghé mỗi lứa.

#### group explore_calf
label.en: Milk
label.vi: Bú sữa
color: vang_hoe
sentence.en: Babies drink milk and grow up.
sentence.vi: Con non bú sữa mẹ rồi lớn lên.
fact.en: A calf's first milk helps keep it healthy.
fact.vi: Những ngụm sữa đầu tiên giúp nghé con khoẻ mạnh.
> Đã kiểm SK-111 (Penn State Extension, Utah State Extension) Sữa đầu (sữa non) giúp con non mới sinh khoẻ, chống bệnh. Nguồn (đã mở 26/11): Penn State Extension, "Colostrum: Your Calf's Health Depends on It", https://extension.psu.edu/colostrum-your-calfs-health-depends-on-it ("It is really the key factor in preventing ANY infection in calves."); Utah State University Extension, "Colostrum Management for Dairy Calves", https://extension.usu.edu/dairy/research/colostrum-management-for-dairy-calves-key-practices-for-calf-health-and-performance ("The IgG is an antibody that helps protect calves from common diseases during their first weeks of life"). Hai trang nói "colostrum" (sữa đầu) của bê; câu nói nghé, cùng là con non nhai lại.
> Không chữ của câu q2 và câu q5 ("grows into a buffalo"): hai câu vẫn dựa vào ảnh nghé bên trâu mẹ (dòng `>` đầu mục Học). Không chữ "colostrum" · "sữa non" (khái niệm mới); nói "sữa đầu tiên". Không trùng `fact` lô 1 #1 bài 2 ("Baby dolphins drink milk under the water.").
image.brief: [ảnh] Một con nghé đang bú trâu mẹ ngoài đồng hay bãi cỏ, chụp ngang thấy rõ nghé và trâu mẹ; không người, không dây thừng nổi bật, không chữ. Ảnh ngang có khoảng trống (khung vuông ô Học và món Chơi, khung 4:3 câu q2; bài 4 ô Like mum dùng lại). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): water buffalo calf suckling; water buffalo calf with mother; buffalo calf nursing
image.alt.en: A buffalo calf drinking milk
image.alt.vi: Nghé đang bú sữa
examples.1.en: a calf drinks its mum's milk
examples.1.vi: nghé bú sữa trâu mẹ
examples.2.en: then it eats grass, too
examples.2.vi: lớn hơn, nghé ăn thêm cỏ
examples.3.en: it grows into a big buffalo
examples.3.vi: nghé lớn lên thành con trâu
> Ô nhắc lại ý "con non bú sữa mẹ" của *Gọi tên và nhóm động vật* bài 2 (một câu Học, SK-053); phần mới là ví dụ hai, ba (lớn dần). Từ SK-070 lô 3 ví dụ không còn được đọc; ý "lớn dần" ở câu chính, ý "nghé lớn thành trâu" ở ảnh (dòng `>` đầu mục Học).
> Ảnh nên là trâu nước (*Bubalus bubalis*), không phải bò.

#### group explore_kittens
label.en: Kittens
label.vi: Mèo con
color: gi_dong
sentence.en: A kitten grows into a cat.
sentence.vi: Mèo con lớn lên thành mèo.
fact.en: Washing hands after touching kittens keeps germs away.
fact.vi: Rửa tay sau khi chạm vào mèo con giúp tránh vi trùng.
> [CẦN KIỂM] Mèo có thể mang vi trùng; rửa tay sau khi chạm, vuốt ve mèo. Nguồn (đã mở 26/11): Centers for Disease Control and Prevention, "Cats", https://www.cdc.gov/healthy-pets/about/cats.html ("Wash your hands after handling, cleaning up after, or feeding cats." · "Cats can sometimes carry harmful germs that can make people sick."); KidsHealth (Nemours), "Infections That Pets Carry", https://kidshealth.org/en/parents/pet-infections.html ("Teach your children to wash their hands after touching pets"). SK-111 giữ cờ: dòng an toàn (vệ sinh); nguồn CDC, KidsHealth đỡ đúng câu, chờ người kiểm.
> Lời dặn an toàn bắt buộc của chủ đề (SK-053 tiêu chí "có lời rửa tay sau khi chạm con vật, một lần trong chủ đề"), trước ở ví dụ ba; nói kèm lý do (Quyết định 22, 29). Câu an toàn duy nhất của bài. Khác khuôn `fact` *Cây quanh em* bài 3 ô Roots ("Soil can have germs, so wash your hands."). Không làm bé sợ mèo: câu nói việc em làm, không nói bệnh.
image.brief: [ảnh] Một mèo mẹ nằm hay ngồi cạnh ba, bốn mèo con đã mở mắt, mèo con khác màu lông nhau (vằn, trắng, đen, vàng), có con khác màu mẹ; chụp ngang trên chăn hay sàn nhà; không người, không vòng cổ có chữ, không chữ. Khác ảnh `explore_milk` của *Gọi tên và nhóm động vật* bài 2 (không cần cảnh đang bú). Ảnh ngang có khoảng trống (khung vuông ô Học và món Chơi, thẻ từ 2:1). Từ khoá tìm ảnh (EN): cat with kittens different colors; mother cat litter of kittens; kittens various colours
image.alt.en: A cat with her kittens on the grass
image.alt.vi: Mèo mẹ và đàn mèo con trên cỏ
examples.1.en: kittens look like small cats
examples.1.vi: mèo con trông như những chú mèo nhỏ
examples.2.en: some have a different colour from mum
examples.2.vi: có con khác màu lông mèo mẹ
examples.3.en: wash your hands after petting them
examples.3.vi: vuốt ve mèo xong, em rửa tay nhé
> Ví dụ hai là ý Oak L1 "có con không giống hệt mẹ" ở mức màu lông; bài 4 dạy ý "con non trông khác hẳn bố mẹ".
> Ví dụ ba là lời dặn rửa tay sau khi chạm con vật, một lần trong chủ đề (SK-053; từ SK-070 lô 3 ở `fact` ô này).
> [CẦN KIỂM] Một lứa mèo con có thể khác màu lông nhau và khác màu mèo mẹ.
> Ảnh thật (designer 19/11, SK-053 mục 2): mèo mẹ vằn xám nằm trên cỏ, ba mèo con lông đen đang bú; các con cùng màu nhau, khác màu mẹ. `alt` đổi từ "A cat with kittens of many colours" · "Mèo mẹ và đàn mèo con nhiều màu lông" (ở ô này, món `tray_litter`, từ `kitten`). Không câu bé nghe nào nói "nhiều màu".
> (Lịch sử, không còn hiệu lực) 19/11 lượt 2 (tester c6): ví dụ hai từng đổi thành "some kittens have mum's colour, some do not" · "có mèo con giống màu mẹ, có con thì khác". **Lượt 3 quay lại câu cũ** (dòng dưới); câu đang dùng là "some have a different colour from mum" · "có con khác màu lông mèo mẹ".
> Lượt 3 (19/11, tester c13): quay lại câu cũ "some have a different colour from mum" · "có con khác màu lông mèo mẹ". Ba mèo con đều sẫm màu, mèo mẹ vằn xám, nên nửa "có con giống màu mẹ" không thấy trong ảnh. Clip TTS cũ của câu này dùng lại được nếu chưa xoá.

#### group explore_humans
label.en: People
label.vi: Con người
color: cham
sentence.en: People grow up, too.
sentence.vi: Con người cũng lớn lên như vậy.
fact.en: Grown-ups are taller than children.
fact.vi: Người lớn cao hơn các bạn nhỏ.
> SK-163 vòng 2 (X2, 11/12, K3, K4): `fact` cũ (em bé nhiều xương hơn) nói điều bé không thấy trong hình vẽ bốn người. Đổi sang điều thấy (người lớn cao hơn bạn nhỏ); hết cờ số liệu xương, các dòng nguồn xương ngay dưới giữ làm lịch sử. Cần clip mới.
> [CẦN KIỂM] Em bé sinh ra có khoảng ba trăm xương; lớn lên, nhiều xương liền lại, người lớn còn hai trăm lẻ sáu. Nguồn (đã mở 26/11): Cleveland Clinic, "How Many Bones Does a Baby Have?", https://health.clevelandclinic.org/how-many-bones-does-a-baby-have ("A newborn has 275 to 300 bones, while most adults have 206." · "As a baby grows, their smaller bones join together to create larger bones"); Case Western Reserve University, tin "Anatomy's Darin Croft explains why adults have nearly 100 fewer bones than when they are born", https://case.edu/news/anatomys-darin-croft-explains-why-adults-have-nearly-100-fewer-bones-when-they-are-born ("People are surprised that babies have more bones and adults have fewer."). SK-111 giữ cờ: dòng số liệu (số xương); nguồn đỡ, chờ người kiểm.
> Không con số trong chữ bé nghe (luật brief lô 2–3: không số lớn). Không so cơ thể bé với bạn; so em bé với người lớn. Không nói mệnh đề sửa câu q6 ("Every grown-up was a baby once."; Quyết định 26). Không trùng câu ví dụ từ `baby`, `adult`. Luật 7: hình vẽ bốn người, không thấy xương.
image.brief: [hình vẽ] Bốn người đứng hay ngồi thành một hàng từ nhỏ tới lớn, vẽ nghiêng hay từ phía sau, không vẽ nét mặt: một em bé mặc bộ quần áo liền thân đang bò, một bạn nhỏ mặc áo phông quần soóc, một người lớn, một người già tóc bạc lưng hơi còng; quần áo trơn, không chữ, không hình in; nền kem trơn; không mũi tên, không chữ, không nét viền; vẽ gần thực tế. Cùng nét, cùng nền với `q4_baby`, `q4_child`, `q4_adult`. Khung vuông ô Học.
image.alt.en: A baby, a child, a grown-up and a grandparent
image.alt.vi: Em bé, bạn nhỏ, người lớn và người già
examples.1.en: a baby drinks milk
examples.1.vi: em bé uống sữa
examples.2.en: a baby grows into a child
examples.2.vi: em bé lớn lên thành trẻ em
examples.3.en: a child grows into a grown-up
examples.3.vi: trẻ em lớn lên thành người lớn
examples.4.en: grown-ups grow old, like grandparents
examples.4.vi: người lớn rồi già đi, như ông bà
> Hình tự vẽ (SK-053 quyết định 8): ảnh người thật khó vừa không rõ mặt vừa cùng một kiểu. Vẽ đủ bộ bốn hình (ô này, cộng ba thẻ câu q4) để không thẻ đúng nào là hình vẽ duy nhất giữa ảnh chụp.
> Ví dụ một nói "em bé uống sữa", không nói bú mẹ hay bú bình (SK-053). Ví dụ bốn nói "ông bà" chung, không nói ông bà của em; không nói gì sau chặng già đi.
> [CẦN KIỂM] Chuỗi em bé → trẻ em → người lớn → người già với trẻ năm tới bảy tuổi.

### new_words
id: 038fb730-b3f4-4007-a5a0-41f4d8a98c0a
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: baby, adult

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): hai giỏ theo cách con non bắt đầu cuộc đời, "Drinks milk" · "Bú sữa" (đàn mèo con, mèo con, đàn chó con mới sinh; 29/11 chiều thay đàn lợn con đang bú, cùng cảnh với ảnh giỏ) và "Hatches" · "Nở từ trứng" (vịt con, nòng nọc; tên giỏ rút gọn 29/11 chiều). Năm thẻ, ba và hai. Thẻ sai không vào giỏ; xếp hết năm thẻ là xong.
> **Lệch luật "mỗi nhóm `required` một giỏ" (PM chốt qua đêm, Duy xem lại):** ba nhóm cũ "Kitten / Calf / Piglet" là tên loài, tên giỏ gọi đúng tên thẻ (trái quy ước tên giỏ số sáu). Ý chính một, hai (mẹ đẻ ra, con non bú sữa) nằm ở ranh giới với nhóm `limit` cũ "From an egg", nên nhóm đó **thành giỏ thật**, như PM chốt cho lô bước 2. Mọi thẻ có giỏ, nên không có món bẫy.
> Ảnh giỏ "Drinks milk" là nghé bú trâu mẹ của ô Học "Milk", khác loài với mọi thẻ; vì vậy hai thẻ nghé (bú sữa, trên đồng) bỏ. Ảnh giỏ "Hatches from an egg" là ổ trứng gà trong rơm (`explore_eggs` của *Gọi tên và nhóm động vật* bài ba): ô Học bài này không có ảnh trứng, nở. Vì giỏ là trứng gà, thẻ gà con đổi thành vịt con (`explore_ducklings` của bài ba chủ đề này, bài ngay sau), khác loài, trông khác hẳn ổ trứng. Gà con vẫn là lựa chọn sai của câu q1.
> Thứ tự giỏ: "Drinks milk" trước (ý của bài, ảnh nghé bú dễ thấy); "Hatches" là giỏ cuối. *(29/11 chiều: thẻ đàn lợn con đang bú đổi thành đàn chó con mới sinh, vì cùng cảnh bú với ảnh giỏ; chỗ bé cần nghĩ nay là thẻ mèo con ngẩng đầu và đàn chó con, ảnh không thấy bú.)*

### tray
id: dee9a88e-02ec-47b6-bada-0827d70501b0
type: sort_into_groups
version: 1
prompt.en: Put each baby in its basket.
prompt.vi: Em xếp mỗi con non vào đúng giỏ nhé.
messages.start.en: How does each baby start its life?
messages.start.vi: Mỗi con non bắt đầu cuộc đời thế nào nhỉ?
messages.done.en: Great! Some drink milk. Some hatch from eggs.
messages.done.vi: Tuyệt! Có con bú sữa mẹ, có con nở ra từ trứng.
> `prompt` sáu từ, `start` bảy từ, `done` tám từ EN. `start` không nêu tên giỏ. Lời `balanced`, `has_limited` cũ bỏ (khay SK-072).

#### group tray_milk
label.en: Drinks milk
label.vi: Bú sữa
color: vang_hoe
image.brief: Dùng lại hình `explore_calf`. Từ khoá tìm ảnh (EN): water buffalo calf suckling
image.alt.en: A buffalo calf drinking milk
image.alt.vi: Nghé đang bú sữa

#### group tray_hatch
label.en: Hatches
label.vi: Nở từ trứng
color: nau_dat
image.brief: Dùng lại hình `explore_hatch` ở bài `lon-len/con-vat-de-trung`. Từ khoá tìm ảnh (EN): chick hatching from egg
image.alt.en: A chick coming out of its shell
image.alt.vi: Gà con đang chui ra khỏi vỏ trứng
> SK-163 (11/12, K3): trước ảnh giỏ là ổ trứng nguyên (`explore_eggs`) nên chữ "Hatches" nghe lần đầu mà không có hình nở. Đổi sang `explore_hatch` (gà con chui khỏi vỏ); chữ giữ. Gà con trong ảnh giỏ khác loài hai thẻ (vịt con, nòng nọc). Dòng "giỏ trứng không thấy gà con" ở đầu mục Chơi hết hiệu lực. Việc designer: mục chọn ảnh `tray.tray_hatch` của bài này `same_as` `explore_hatch` của `con-vat-de-trung`, crop vuông; bài 3 giữ `q4_egg`.
> Sửa 29/11 chiều (tester "Lô nội dung 2" mục c): tên cũ "Hatches from an egg" · "Nở ra từ trứng" bốn từ EN, quá quy ước một tới ba từ. Tên mới "Hatches" · "Nở từ trứng": một từ EN (chữ "hatch" bé học ở bài 3, câu q1 bài này có "not hatched"), VI ba tiếng giữ chữ "trứng" để bé năm tuổi hiểu ngay. Hai tên vẫn cùng dạng động từ ("Drinks milk / Hatches"). Cần sinh lại clip nhãn giỏ EN và VI.

#### item tray_litter
label.en: Kittens
label.vi: Đàn mèo con
group: tray_milk
image.brief: Dùng lại hình `explore_kittens`. Từ khoá tìm ảnh (EN): cat with kittens different colors
image.alt.en: A cat with her kittens on the grass
image.alt.vi: Mèo mẹ và đàn mèo con trên cỏ
feedback.en: Look at their mum. Who feeds them?
feedback.vi: Em nhìn mèo mẹ nhé. Ai nuôi các con?

#### item tray_ducklings
label.en: Ducklings
label.vi: Vịt con
group: tray_hatch
image.brief: Dùng lại hình `explore_ducklings` ở bài `lon-len/con-vat-de-trung`. Từ khoá tìm ảnh (EN): ducklings
image.alt.en: A group of fluffy ducklings
image.alt.vi: Đàn vịt con lông tơ
feedback.en: Look! Do they have beaks?
feedback.vi: Em nhìn xem, chúng có mỏ không?

#### item tray_kitten_up
label.en: Kitten
label.vi: Mèo con
group: tray_milk
image.brief: Dùng lại hình `q4` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): kitten sitting floor looking up
image.alt.en: A kitten looking up
image.alt.vi: Mèo con ngẩng đầu nhìn lên
feedback.en: Think of its mum. Who feeds it?
feedback.vi: Em nghĩ tới mèo mẹ. Ai nuôi mèo con?

#### item tray_tadpoles
label.en: Tadpoles
label.vi: Nòng nọc
group: tray_hatch
image.brief: Dùng lại hình `explore_tadpoles` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): tadpoles swimming shallow water
image.alt.en: Tadpoles in water
image.alt.vi: Nòng nọc dưới nước
feedback.en: They live in water, like fish.
feedback.vi: Chúng sống dưới nước, giống con cá.

#### item tray_puppies
label.en: Newborn puppies
label.vi: Chó con mới sinh
group: tray_milk
image.brief: Dùng lại hình `explore_born` ở bài `lon-len/vat-song-nao-cung-co-vong-doi`. Từ khoá tìm ảnh (EN): newborn puppies
image.alt.en: Tiny puppies with closed eyes
image.alt.vi: Những chú chó con nhỏ xíu, mắt nhắm
feedback.en: Their eyes are shut. Who feeds them?
feedback.vi: Mắt chúng còn nhắm. Ai nuôi chúng nhỉ?
> Sửa 29/11 chiều (tester "Lô nội dung 2" mục a): thẻ cũ `tray_piglets` (đàn lợn con đang bú) cùng cảnh bú sữa với ảnh giỏ (nghé bú trâu mẹ): bé xếp theo cảnh giống, không cần nghĩ. Thẻ mới là đàn chó con mới sinh, mắt còn nhắm (ảnh của câu w2 bài này, gốc ở bài 1): con non của thú, ảnh không thấy cảnh bú, bé phải biết chó con bú sữa mẹ (ví dụ ô Học "kittens and puppies, too"). Ảnh nay hai chỗ trong bài (w2, thẻ). Ô Học lợn mẹ giữ; mục chọn ảnh `tray.tray_piglets` (crop vuông) không còn chỗ trỏ trong bài này, giữ lại cho designer quyết. `feedback` bảy từ EN, không chữ của tên giỏ ("drink", "milk", "bú", "sữa").
> `feedback` năm tới tám từ EN, chỉ chỗ cần nhìn (mẹ, mỏ, nơi sống) hay gợi nhớ, không chứa chữ của tên giỏ đúng ở EN lẫn VI ("drink", "milk", "bú", "sữa"; "hatch", "egg", "nở", "trứng"). Tên giỏ VI là "Bú sữa" (không "Bú sữa mẹ") để câu gợi ý ba thẻ giỏ đầu nói được "mèo mẹ", "lợn mẹ". Hai thẻ giỏ cuối (vịt con, nòng nọc) là hai thẻ bé có thể chạm sai khi giỏ "Drinks milk" đang mở: mỏ (chim đẻ trứng, *Gọi tên và nhóm động vật* bài ba) và sống dưới nước như cá (bài bốn) gợi lại cách bắt đầu cuộc đời mà không nói đáp án.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q2, q5; ba lựa chọn), `true_false` (q3 Sai, q6 Sai), `order_sequence` (q4, ba thẻ hình vẽ). *(q2 đổi TF → SC 29/11 tối, SK-081.)*
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.

### q1
id: 7be9ea02-c5ce-40d5-8ebf-291369605fd7
format: single_choice
version: 2
dok: 1
> dựa trên ô Mum gives birth (câu chính "A pig mum gives birth to piglets.", ảnh lợn mẹ và đàn con); chick, tadpoles là con non nở từ trứng, bé thấy ở giỏ "Hatches" hôm nay
prompt.en: Which baby did a mum give birth to?
prompt.vi: Con non nào do mẹ đẻ ra?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for the baby next to its mum.
hint.vi: Em tìm con non đang nằm cạnh mẹ nhé.
explanation_correct.en: Yes! Piglets are born, then drink milk.
explanation_correct.vi: Đúng rồi! Lợn con do mẹ đẻ ra, rồi bú sữa mẹ.
explanation_wrong.en: The answer is the piglets. Their mum had them.
explanation_wrong.vi: Đáp án là đàn lợn con. Lợn mẹ đẻ ra chúng.
> SK-163 (11/12): câu cũ "Which baby was born, not hatched?" có phủ định (K11); đổi thành câu khẳng định, bump 1 → 2 (đổi điều được hỏi: không còn "hatched"). Hint cũ nêu nhóm đáp án ("drinks milk"); hint mới chỉ dấu hiệu thấy trong hình (mẹ nằm cạnh con).
> DOK 1: nhớ lại ô Mum gives birth. Hai lựa chọn sai đều nở từ trứng. Ba ảnh bé đã gặp ở ô Học và kệ Chơi hôm nay. *(SK-071 bước 2, 29/11: thẻ gà con bỏ khỏi Chơi; đàn lợn con, nòng nọc vẫn là thẻ, nên đáp án vẫn là ảnh quen, không phải ảnh lạ duy nhất. 29/11 chiều: đàn lợn con không còn là thẻ Chơi, nhưng vẫn là ô Học "Mum gives birth" hôm nay, nên đáp án vẫn là ảnh quen.)*

#### option q1_chick
correct: false
feedback.en: A chick hatches out of an egg.
feedback.vi: Gà con nở ra từ quả trứng.
label.en: chick
label.vi: gà con
image.brief: Dùng lại hình `w1_chick` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): yellow chick standing ground side view
image.alt.en: A yellow chick
image.alt.vi: Gà con lông vàng

#### option q1_piglets
correct: true
label.en: piglets
label.vi: lợn con
image.brief: Dùng lại hình `explore_piglets`. Từ khoá tìm ảnh (EN): piglets nursing sow
image.alt.en: Piglets drinking milk
image.alt.vi: Đàn lợn con đang bú

#### option q1_tadpoles
correct: false
feedback.en: Tadpoles hatch from eggs in the water.
feedback.vi: Nòng nọc nở ra từ trứng dưới nước.
label.en: tadpoles
label.vi: nòng nọc
image.brief: Dùng lại hình `explore_tadpoles` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): tadpoles swimming shallow water
image.alt.en: Tadpoles in water
image.alt.vi: Nòng nọc dưới nước

### q2
id: 3d5c858b-148b-4d02-9501-6a6fd56c3931
format: single_choice
version: 2
dok: 1
> dựa trên ô Kittens (câu chính "A kitten grows into a cat.", hình mèo mẹ) và ô Milk (nghé còn bú); chó con mới sinh là hình đã gặp ở bài 1
prompt.en: Which one is all grown up?
prompt.vi: Con nào đã lớn hẳn rồi?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at how big each one is.
hint.vi: Em nhìn xem con nào to hơn cả nhé.
explanation_correct.en: Yes! A kitten grows into an adult cat.
explanation_correct.vi: Đúng rồi! Mèo con lớn lên thành mèo lớn.
explanation_wrong.en: The answer is the cat. It is an adult.
explanation_wrong.vi: Đáp án là con mèo. Mèo đã lớn rồi.
> SK-163 (11/12): prompt "Which one is an adult?" → "Which one is all grown up?" (không dùng chữ lựa chọn/từ mới trong câu hỏi; "adult" giữ ở giải thích và màn Từ vựng); ảnh `q2_calf` đổi từ `explore_calf` (có cả trâu mẹ lớn trong khung, hai lựa chọn cùng là con lớn) sang nghé đứng riêng `q3` ở `goi-ten-va-nhom-dong-vat/dong-vat-co-vu` (việc designer, ghi ở ticket). Bump 1 → 2 (đổi lựa chọn và điều được hỏi).
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #8 2·q2):** danh sách đề xuất đổi câu TF cũ "A calf grows into a buffalo." sang SC, ý 2.2, có từ `core` "adult". E1a đã đổi sang SC "Which one is a calf?" (lý do ở dòng dưới) nhưng chưa có "adult"; E2 đổi chữ câu sang "Which one is an adult?" (cùng ô, SC, DOK 1, ý 2.2: con non lớn lên thành con vật đã lớn). Hai con non (nghé, chó con mới sinh) là lựa chọn sai; đáp án là mèo lớn (ô Kittens "A kitten grows into a cat."). Không dùng trâu (đáp án câu q5 cũ; q5 nay hỏi ý 2.1 nhưng vẫn có trâu). Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, nhãn và `feedback` lựa chọn (`q2_cat` mới; `q2_calf` nay là lựa chọn sai, `feedback` mới). Đáp án đúng vẫn ở chỗ một trong file.
> *(E1a, 29/11 tối, lịch sử:)* câu cũ `true_false` "A calf grows into a buffalo." (Đúng) đổi sang `single_choice` "Which one is a calf?", cùng vai, vì dãy sáu format của bài 1 tới 5 trước đây giống hệt nhau và câu cũ nói sẵn đáp án câu q5.

#### option q2_cat
correct: true
label.en: cat
label.vi: con mèo
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

#### option q2_calf
correct: false
feedback.en: A calf is a baby. It still drinks milk.
feedback.vi: Nghé còn bé. Nghé vẫn bú sữa mẹ.
label.en: calf
label.vi: con nghé
image.brief: [ảnh] "Buffalo Calf and Cattle Egret in Aswan, Egypt" (Mohamed Suttra, CC BY 4.0, Wikimedia Commons; designer SK-163 vòng 3), nghé đứng một mình thấy cả thân, chân dài, con diệc bạc nhỏ bên chân làm thước; khung 5:2. Từ khoá tìm ảnh (EN): buffalo calf cattle egret
image.alt.en: A young buffalo with a small bird
image.alt.vi: Con nghé với một chú chim nhỏ

#### option q2_puppies
correct: false
feedback.en: These puppies were just born.
feedback.vi: Đàn chó con này vừa mới sinh.
label.en: puppies
label.vi: chó con
image.brief: Dùng lại hình `explore_born` ở bài `lon-len/vat-song-nao-cung-co-vong-doi`. Từ khoá tìm ảnh (EN): newborn puppies
image.alt.en: Tiny puppies with closed eyes
image.alt.vi: Những chú chó con nhỏ xíu, mắt nhắm
> `alt` ba lựa chọn tả đồng đều. Ảnh chó con mới sinh ba chỗ trong bài (w2, thẻ Chơi, câu này). E2: bỏ lựa chọn mèo con (`q2_kitten`, ảnh `q4` của *Gọi tên và nhóm động vật* bài một; mèo con cạnh mèo lớn dễ thành "chọn con to hơn"), `feedback` chó con viết lại để nói "vừa sinh" (con non), cần `tts`.
> Designer: `q2.q2_kitten` (crop 5:2 riêng, SK-071 mục "designer 29/11 tối") không còn chỗ trỏ ở bài này; thêm mục `q2.q2_cat` (crop 5:2 từ `w3_cat` của `khung-long/khung-long-la-gi`; bài này câu q5 cũ đã có mục cùng ảnh nếu còn).

### q3
id: f014f51d-029f-484b-9041-0fd5ecb2d552
format: true_false
version: 1
dok: 1
> dựa trên ô Mum gives birth (câu chính "A pig mum gives birth to piglets.", ảnh lợn mẹ và đàn con) và giỏ "Hatches" hôm nay (ảnh gà con chui khỏi vỏ)
> version giữ 1 (SK-163): chỉ đổi lời `explanation_wrong` (bỏ "born, not hatched": `_topic.md` cấm cụm này ở câu `true_false`; câu giờ khẳng định, không phủ định); prompt, đáp án không đổi.
prompt.en: A piglet hatches from an egg.
prompt.vi: Lợn con nở ra từ quả trứng.
image.brief: Dùng lại hình `explore_piglets`. Từ khoá tìm ảnh (EN): piglets nursing sow
image.alt.en: Piglets drinking milk
image.alt.vi: Đàn lợn con đang bú
answer: false
hint.en: Look at the piglets and their mum.
hint.vi: Em nhìn đàn lợn con và lợn mẹ nhé.
explanation_correct.en: A pig mum gives birth to piglets.
explanation_correct.vi: Lợn mẹ đẻ ra đàn lợn con.
explanation_wrong.en: This is false. A pig mum gives birth to piglets.
explanation_wrong.vi: Câu này sai. Lợn mẹ đẻ ra lợn con.
feedback_true.en: Piglets drink milk. Chicks hatch from eggs.
feedback_true.vi: Lợn con bú sữa mẹ. Gà con mới nở từ trứng.
> DOK 1: nhớ lại ý chính một. `explanation_correct` là câu chính ô Mum gives birth, đứng một mình được.

### q4
id: 1ee68b78-2c1c-46c6-976a-59427a814643
format: order_sequence
version: 1
dok: 2
> dựa trên ô People (hình vẽ bốn người từ nhỏ tới lớn; `fact` "Grown-ups are taller than children." khớp hình)
> version giữ 1 (SK-163): chỉ đổi lời hint (không đổi đáp án, thẻ, điều được hỏi).
prompt.en: Start with the baby. Put them in order.
prompt.vi: Bắt đầu từ em bé. Em xếp theo thứ tự nhé.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_baby, q4_child, q4_adult
hint.en: Look for the tallest one.
hint.vi: Em tìm người cao nhất nhé.
explanation_correct.en: Yes! A child grows into a grown-up.
explanation_correct.vi: Đúng rồi! Trẻ em lớn lên thành người lớn.
explanation_wrong.en: The order is baby, child, then grown-up.
explanation_wrong.vi: Thứ tự là em bé, trẻ em, rồi người lớn.
> DOK 2: xếp ba chặng người lớn lên, bắt đầu từ em bé. Không xếp người già ở thẻ cuối (SK-053: không để ý "sau đó là chết"). Gợi ý chỉ nhắc một đầu. Thẻ trong file không theo thứ tự đúng.
> Ba thẻ là hình tự vẽ cùng nét, cùng nền với ô People (SK-053 quyết định 8).

#### item q4_adult
label.en: grown-up
label.vi: người lớn
image.brief: [hình vẽ] Một người lớn đứng thẳng, vẽ nghiêng toàn thân, không vẽ nét mặt, áo sơ mi và quần dài trơn; cùng nét, cùng nền kem với `explore_humans`; không chữ, không hình in, không nét viền; vẽ gần thực tế. Thẻ `order_sequence` vuông; khung 4:3 câu q6; thẻ từ 2:1.
image.alt.en: A grown-up
image.alt.vi: Một người lớn

#### item q4_baby
label.en: baby
label.vi: em bé
image.brief: [hình vẽ] Một em bé mặc bộ quần áo liền thân màu kem đang ngồi hay bò, vẽ nghiêng toàn thân, không vẽ nét mặt; cùng nét, cùng nền kem với `explore_humans`; không bình sữa có chữ, không chữ, không nét viền; vẽ gần thực tế. Thẻ `order_sequence` vuông; thẻ từ 2:1.
image.alt.en: A baby crawling
image.alt.vi: Em bé đang bò

#### item q4_child
label.en: child
label.vi: trẻ em
image.brief: [hình vẽ] Một bạn nhỏ năm, sáu tuổi đứng, vẽ nghiêng toàn thân, không vẽ nét mặt, áo phông và quần soóc trơn; cùng nét, cùng nền kem với `explore_humans`; không chữ, không hình in, không nét viền; vẽ gần thực tế. Thẻ `order_sequence` vuông.
image.alt.en: A child standing
image.alt.vi: Một bạn nhỏ đang đứng

### q5
id: 1cf34fcb-9d05-4cc6-ac74-62272e8d0574
format: single_choice
version: 1
dok: 2
> dựa trên ô Mum gives birth (câu chính, lợn mẹ) và ô Milk (ảnh nghé bú trâu mẹ, câu chính "Babies drink milk and grow up."); gà mái, ếch đẻ trứng bé đã gặp ở chủ đề số một và giỏ "Hatches" hôm nay
prompt.en: Like a pig mum, which mum gives birth?
prompt.vi: Giống lợn mẹ, con mẹ nào đẻ ra con?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of the calf drinking its mum's milk.
hint.vi: Em nghĩ tới chú nghé bú sữa trâu mẹ nhé.
explanation_correct.en: Yes! A buffalo mum gives birth to a calf.
explanation_correct.vi: Đúng rồi! Trâu mẹ đẻ ra nghé con.
explanation_wrong.en: The answer is the buffalo. It gives birth to a calf.
explanation_wrong.vi: Đáp án là con trâu. Trâu mẹ đẻ ra nghé.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #8 2·q5):** câu cũ "A calf grows up. What will it be?" (ý 2.2) thay bằng câu hỏi ý chính một (2.1 mẹ đẻ ra con, trước chỉ có câu DOK 1). `## Lộ trình` ghi câu 5 là `single_choice`: câu mới **giữ SC**, không đổi khoá format; không chuyển sang q4 (`order_sequence` cũ em bé → trẻ em → người lớn, ý 2.3 duy nhất ở DOK 2). Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, nhãn và `feedback` lựa chọn đổi (`q5_frog` mới, `q5_hen` `feedback` mới).
> DOK 2: áp ý "lợn mẹ, mèo mẹ đẻ ra con" (ô Mum gives birth) sang một con vật khác; ảnh ô Milk là nghé bú trâu mẹ, nên bé suy được trâu mẹ đẻ con. Gà mái và ếch là hai con vật đẻ trứng bé đã gặp (chủ đề số một; Chơi bài này có giỏ con nở từ trứng). Đáp án đúng vẫn ở chỗ hai trong file.

#### option q5_frog
correct: false
feedback.en: A frog lays eggs in the water.
feedback.vi: Ếch đẻ trứng dưới nước.
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

#### option q5_buffalo
correct: true
label.en: buffalo
label.vi: con trâu
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A water buffalo
image.alt.vi: Con trâu

#### option q5_hen
correct: false
feedback.en: A hen lays eggs. Chicks hatch out.
feedback.vi: Gà mái đẻ trứng. Gà con nở ra.
label.en: hen
label.vi: gà mái
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân

### q6
id: 91b46523-89be-4265-b385-827e3c2a08bb
format: true_false
version: 1
dok: 2
misconception: grown_ups_never_babies
> dựa trên ô People (câu chính "People grow up, too.", hình vẽ bốn người từ em bé tới người lớn)
prompt.en: Grown-ups were born big, like now.
prompt.vi: Người lớn sinh ra đã to như bây giờ.
image.brief: Dùng lại hình `q4_adult`.
image.alt.en: A grown-up
image.alt.vi: Một người lớn
answer: false
hint.en: Think of how you grow each year.
hint.vi: Em nghĩ xem em lớn lên thế nào qua từng năm nhé.
explanation_correct.en: Every grown-up was a baby once.
explanation_correct.vi: Người lớn nào cũng từng là em bé.
explanation_wrong.en: This is false. Grown-ups were babies once.
explanation_wrong.vi: Câu này sai. Người lớn cũng từng là em bé.
feedback_true.en: Grown-ups grew from babies, just like you.
feedback_true.vi: Người lớn cũng lớn lên từ em bé, như em.
> Câu misconception (`grown_ups_never_babies`), DOK 2: bé nghĩ "người lớn lúc nào cũng to" sẽ chạm Đúng. Bé áp ô People và câu q4 để bác.
> Câu `statement` của key ("Grown-ups were never babies.") có chữ "never"; câu hỏi viết khẳng định (luật Explorer số năm) nên nói "born big, like now". `explanation_correct` là đúng câu `correction` ở `_topic.md`.
> Hình là một người lớn (vật bé phải nghĩ tới), hình vẽ đứng một mình (câu `true_false` một hình). Gợi ý không giả định bé có ảnh gia đình hay đủ bố mẹ.

## Từ vựng

### baby
id: 181f71bc-2529-4026-823b-248b4804de95
tier: core
term.en: baby
term.vi: em bé, con non
example.en: A baby grows into a child.
example.vi: Em bé lớn lên thành trẻ em.
image.brief: Dùng lại hình `q4_baby`.
image.alt.en: A baby crawling
image.alt.vi: Em bé đang bò

### adult
id: 5b1a48bd-b73b-44c1-8ffc-2a8b09abb617
tier: core
term.en: adult
term.vi: người lớn, con vật đã lớn
example.en: Kittens and babies grow into adults.
example.vi: Mèo con lớn thành mèo lớn, em bé lớn thành người lớn.
image.brief: Dùng lại hình `q4_adult`.
image.alt.en: A grown-up
image.alt.vi: Một người lớn
> Từ khoá Oak "adult". Câu hỏi và lời nhắn dùng "grown-up" · "người lớn" (dễ nghe hơn); hai chữ cùng nghĩa, ví dụ của từ nối hai chữ qua "người lớn".
> Ví dụ nói cả hai nghĩa của từ (con vật đã lớn, người lớn), không giả định bé đi học (tester N5, 19/11). Hình vẫn là người lớn `q4_adult`; câu ví dụ có "babies" nối với hình.

### kitten
id: d8e34eb0-4563-4747-9e5d-a3d3ece35e1f
tier: extra
term.en: kitten
term.vi: mèo con
example.en: The kitten drinks its mum's milk.
example.vi: Mèo con bú sữa mèo mẹ.
image.brief: Dùng lại hình `explore_kittens`. Từ khoá tìm ảnh (EN): cat with kittens different colors
image.alt.en: A cat with her kittens on the grass
image.alt.vi: Mèo mẹ và đàn mèo con trên cỏ

### piglet
id: f3497c9a-abe1-43a5-b1f3-1e15ae6f4380
tier: extra
term.en: piglet
term.vi: lợn con
example.en: A piglet grows into a big pig.
example.vi: Lợn con lớn lên thành con lợn to.
image.brief: Dùng lại hình `explore_piglets`. Từ khoá tìm ảnh (EN): piglets nursing sow
image.alt.en: Piglets drinking milk
image.alt.vi: Đàn lợn con đang bú

## Thưởng

### pig_card
id: 189a2f3d-4c39-40bc-a44c-9ca3f569c6c0
set: life_cycles
rarity: common
name.en: Pig
name.vi: Con lợn
tag.en: A big family
tag.vi: Một đại gia đình
fact.en: A pig mum can have many piglets.
fact.vi: Lợn mẹ có thể đẻ nhiều lợn con một lứa.
image.brief: Dùng lại hình `explore_piglets`. Từ khoá tìm ảnh (EN): piglets nursing sow
image.alt.en: Piglets drinking milk
image.alt.vi: Đàn lợn con đang bú
> Bộ `set: life_cycles`. Không trùng thẻ đã có (`buffalo_card` ở *Gọi tên và nhóm động vật* bài 6, nên không làm thẻ trâu).
> SK-163 (K16): bỏ số "ten" (ảnh đàn lợn con không đếm được mười); thẻ nói "nhiều". Tag đổi theo để không trùng fact.
> [CẦN KIỂM] Lợn nái một lứa thường đẻ nhiều con (khoảng tám tới mười hai); bài chỉ nói "nhiều".

## Ghi chú cho hoạ sĩ

- **Loại hình:** ảnh chụp thật, trừ bộ bốn hình tự vẽ người (ô People `explore_humans`, ba thẻ q4 `q4_baby`, `q4_child`, `q4_adult`; SK-053 quyết định 8; mục `own`, `changes: ["drawn"]`, credit "Science Kids"). Bốn hình cùng nét, cùng nền kem, không vẽ nét mặt, không chữ. Em bé mặc quần áo (không em bé trần).
- **Ảnh mới, hình gốc của cả chủ đề:** lợn mẹ cho đàn con bú (`explore_piglets`; bài 3 w2, kệ Chơi bài 3 dùng lại), nghé bú trâu mẹ (`explore_calf`; bài 4 ô Like mum dùng lại).
- **Ảnh mới chỉ dùng ở bài này:** mèo mẹ với đàn mèo con (`explore_kittens`; ảnh đã chọn 19/11: mèo mẹ vằn xám, ba mèo con đen đang bú trên cỏ, có con khác màu mẹ).
- **Ảnh dùng lại:** *Gọi tên và nhóm động vật* bài 1 `w1` (hàng rào tre, hình câu w1, w2, q1, q4, q5), `q4` mèo con (món Chơi), bài 2 `q3` nghé (món Chơi), bài 3 `w1_chick` (món Chơi, q1), bài 4 `explore_tadpoles` (món Chơi, q1); bài 1 chủ đề này `explore_old`, `explore_born` (w2); Discoverer *Khủng long* `w3_cat` (w1, q5), `w3_hen` (w1, q5), `w1_buffalo` (q5). *(Danh sách trước SK-071; chỗ dùng ở màn giỏ xem hai mục dưới.)*
- **Màn giỏ (SK-071 bước 2):** giỏ "Drinks milk" là nghé bú trâu mẹ của ô Học (thẻ: đàn mèo con, mèo con ngẩng đầu, đàn chó con mới sinh `lon-len/vat-song-nao-cung-co-vong-doi` `explore_born`; 29/11 chiều thay đàn lợn con); giỏ "Hatches" là ổ trứng gà trong rơm `goi-ten-va-nhom-dong-vat/chim-va-bo-sat` `explore_eggs` (thẻ: vịt con `lon-len/con-vat-de-trung` `explore_ducklings`, nòng nọc). Ảnh giỏ khung vuông `tray_item`; giỏ nghé phải thấy rõ nghé đang bú; giỏ trứng không thấy gà, không thấy gà con. Bỏ thẻ gà con (`w1_chick` còn ở q1), hai thẻ nghé (`explore_calf` thành ảnh giỏ; `goi-ten-va-nhom-dong-vat/dong-vat-co-vu` `q3` không còn dùng ở bài này). Không ảnh mới.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_calf` nghé bú | ô Học "Milk", giỏ "Drinks milk", q2 | 3 |
  | `chim-va-bo-sat/explore_eggs` ổ trứng | giỏ "Hatches" | 1 |
  | `vat-song-nao-cung-co-vong-doi/explore_born` chó con mới sinh | w2, thẻ | 2 (từ 29/11 chiều) |
  | `con-vat-de-trung/explore_ducklings` vịt con | thẻ | 1 |
  | `explore_kittens` mèo mẹ và mèo con | ô Học "Kittens", thẻ, từ `kitten` | 3 |
  | `con-vat-nuoi-trong-nha/q4` mèo con | thẻ | 1 |
  | `ca-va-luong-cu/explore_tadpoles` nòng nọc | thẻ, q1 | 2 |
  | `chim-va-bo-sat/w1_chick` gà con | q1 | 1 |
  | `explore_piglets` lợn con | ô Học, q1, q3, từ `piglet`, thẻ thưởng | 5 (29/11 chiều bỏ thẻ; quá luật 7 từ trước, không do giỏ; SK-077) |
- **`alt` riêng:** w2 `w2_old` dùng `explore_old` với `alt` "A pet with a grey face" · "Con vật có mõm bạc" (19/11, tester c7).
- **Không có:** cảnh đang sinh, máu, nhau thai, con vật bị giết mổ, lợn ở chợ, thẻ tai có chữ. Lợn ở chuồng sạch.
- **Ảnh khó:** nghé đang bú trâu mẹ (đúng trâu nước, không phải bò); mèo con khác màu mẹ trong cùng một ảnh.
- **Màu:** Học: mẹ đẻ ra `nau_dat`, bú sữa `vang_hoe`, mèo con `gi_dong`, con người `cham`. Giỏ: bú sữa `vang_hoe`, nở từ trứng `nau_dat`.

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (baby, adult). Chơi `sort_into_groups` (SK-071 bước 2): hai giỏ (`tray_milk`, `tray_hatch`, theo thứ tự mở), năm thẻ, không món bẫy. Khởi động `single_choice` hai lựa chọn (w1, w2). Quiz `single_choice` (q1, q5; ba lựa chọn), `true_false` (q2 Đúng, q3 Sai, q6 Sai), `order_sequence` (q4). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`grown_ups_never_babies`). Không có `labels` ở câu `true_false`.
- **`order_sequence` q4:** thứ tự đúng `q4_baby`, `q4_child`, `q4_adult`; ba thẻ hình vẽ.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Drinks milk" mở; chạm Vịt con → thẻ về kệ, đọc `feedback` ("Look! Do they have beaks?"); chạm Đàn mèo con, Mèo con, Chó con mới sinh → vào giỏ, giỏ đóng, giỏ "Hatches" mở; chạm Vịt con, Nòng nọc → `done` và mũi tên sang Quiz.
- **Khởi động trỏ:** w1 → `goi-ten-va-nhom-dong-vat/dong-vat-co-vu` (đã có id), w2 → `lon-len/vat-song-nao-cung-co-vong-doi` (chạy `ids` bài 1 trước).
- **Thưởng:** `set: life_cycles`.
- **Từ EN có thể ngoài Starters/Movers:** piglet, calf, kitten, buffalo, born, give birth, hatched, grown-up, adult, tadpoles, petting.
