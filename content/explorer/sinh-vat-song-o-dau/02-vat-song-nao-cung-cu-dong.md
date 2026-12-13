---
id: 4d463c1c-bd1c-45c1-b852-d08fa6023610
topic: sinh-vat-song-o-dau
slug: vat-song-nao-cung-cu-dong
order: 2
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Living things and movement
vi: Vật sống nào cũng cử động
> Giữ đúng tên ở `content/syllabus.json` (bài số hai).

## Mục tiêu
en: I can say how living things move.
vi: Em kể được vật sống cử động thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi rubric Explorer lô E1 (SK-161, content-editor T, 10/12): bậc sửa tại chỗ; chưa có người duyệt.
> Bài cặp đôi hai ý: vật sống nào cũng cử động (kể cả cây, chỉ là rất chậm), nhưng cử động chưa chắc đã sống. Sửa `moving_means_alive` ở ô Học "Not alive" và câu q6 (gắn key). Phần Chơi trước có món bẫy biết chạy, biết bay; SK-071 bước 2 (28–29/11) bỏ bẫy, giỏ chỉ còn ba cách di chuyển của con vật.
> Không dùng ví dụ hoa hướng dương (sườn ghi `[CẦN KIỂM]`: chỉ cây non quay theo mặt trời). Ví dụ cây cử động: dây mướp leo giàn, cây non nghiêng về phía sáng, cây trinh nữ cụp lá.

## Ý chính
1.en: Animals walk, swim, fly and hop.
1.vi: Con vật đi, bơi, bay và nhảy.
2.en: Plants move too, but very slowly.
2.vi: Cây cũng cử động, nhưng rất chậm.
3.en: Some things move but are not alive.
3.vi: Có những thứ cử động được nhưng không phải vật sống.
> K1–K16 (SK-161, 10/12): bậc sửa tại chỗ. K14 dự kiến 0 (vine, sensitive plant là tên thấy được; move, alive chữ thường hoặc đã học ở bài một; dev đo lại). K8 ba ý một câu ≤ 8 từ. K16 0 số, "hours" ở `feedback` là thời gian chung. Ô 1 đổi câu chính thành "Animals walk, swim, fly and hop." (SK-161) để ý chính 1 ghép được ô (lỗi `no_shared_words`: trước chung 1 từ) và q1 có cơ sở "swim" trong ô. Ý chính → ô dự kiến: ý 1 → ô 1 Animals move (animal, walk, swim, fly, hop = 5), ý 2 → ô 2 Plants move slowly (plant, move, slowly = 3), ý 3 → ô 4 Not alive (move, alive, thing = 3) = [1,2,4]; bảng ios-dev hiện [1,2,4], không đổi.

## Khởi động

> Hai câu: w1 ôn bài một (bài trước), w2 ôn bài năm chủ đề *Gọi tên và nhóm động vật* (chân giúp con vật di chuyển).

### w1
id: a3eab3e1-f4e0-49eb-8c4f-a0241c813182
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/vat-song-hay-khong-song
prompt.en: Which one needs water?
prompt.vi: Cái nào cần nước?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Water helps things grow.
hint.vi: Có nước thì cây mới lớn lên được.
explanation_correct.en: Yes! Young plants need water to grow.
explanation_correct.vi: Đúng rồi! Cây non cần nước để lớn lên.
explanation_wrong.en: The answer is the young plants. They drink water.
explanation_wrong.vi: Đáp án là cây non. Cây non hút nước.
> ôn bài vat-song-hay-khong-song, ô Plants

#### option w1_seedlings
correct: true
label.en: young plants
label.vi: cây non
image.brief: Dùng lại hình `explore_plants` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): young vegetable seedlings soil row
image.alt.en: Young plants in the soil
image.alt.vi: Cây non mọc trên đất

#### option w1_ball
correct: false
feedback.en: A ball needs no water at all.
feedback.vi: Quả bóng không cần nước.
label.en: ball
label.vi: quả bóng
image.brief: Dùng lại hình `w1_ball` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`. Từ khoá tìm ảnh (EN): ball plastic toy colorful
image.alt.en: A round ball
image.alt.vi: Quả bóng tròn

### w2
id: 91c345e0-c0f7-460d-b197-3a0f41b04634
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/co-the-cac-con-vat
prompt.en: Which one uses legs to jump?
prompt.vi: Con nào dùng chân để nhảy?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for long back legs.
hint.vi: Em tìm con có đôi chân sau dài nhé.
explanation_correct.en: Yes! Long back legs help a frog jump.
explanation_correct.vi: Đúng rồi! Đôi chân sau dài giúp ếch nhảy xa.
explanation_wrong.en: The answer is the frog. It has long legs.
explanation_wrong.vi: Đáp án là con ếch. Ếch có chân sau dài.
> ôn bài co-the-cac-con-vat, ô Legs

#### option w2_carp
correct: false
feedback.en: A carp has fins, no legs.
feedback.vi: Cá chép có vây, không có chân.
label.en: carp
label.vi: cá chép
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi

#### option w2_frog
correct: true
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

## Học

> Câu hỏi trục: Is everything that moves alive? · Vật nào cử động cũng là vật sống sao?
> Trật tự ô (K5): mạch kể một nhịp: con vật cử động, cây cũng cử động nhưng chậm, một cây cử động nhanh, nhưng ô tô chạy được lại không sống. Ô cuối trả lời trục.
> Bốn ô: con vật (cử động thấy rõ), cây cử động chậm, cây cử động nhanh (trinh nữ), vật cử động mà không sống.
> SK-070 lô 1 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Ý chính một (đi, bơi, bay, nhảy) trước chỉ ở ví dụ ô "Animals move" và kệ Chơi (SK-072 đã bỏ "đủ nhóm"): `fact` ô đó nói một con vừa lội nước vừa bay. Lời dặn an toàn "thân trinh nữ có gai" (`_topic.md` mục An toàn) trước ở ví dụ ba, nay ở `fact` ô "Sensitive plant". Bảng hệ quả ở SK-070 mục "Content-editor lô 1".

### explore
id: 7475f6fd-2403-49be-b541-17c996b20b85
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_animals_move
label.en: Animals move
label.vi: Con vật cử động
color: gi_dong
sentence.en: Animals walk, swim, fly and hop.
sentence.vi: Con vật đi, bơi, bay và nhảy.
fact.en: Egrets can walk in water and fly.
fact.vi: Cò vừa biết lội nước, vừa biết bay.
> Đã kiểm SK-111 (Audubon) Cò lội chậm trong nước nông để kiếm ăn, rồi bay đi. Nguồn (đã mở 25/11): Audubon, "Great Egret", https://www.audubon.org/field-guide/bird/great-egret (trang nói "Forages mostly by standing or walking in shallow water."; mục hành vi ghi "Direct Flight").
> `fact` mang một phần ý chính một ("Animals walk, swim, fly and hop.", trước chỉ ở bốn ví dụ) bằng một con vật cụ thể có hai cách di chuyển (ngoại lệ hai của luật 4). Ảnh cò đang bay: khớp vế "fly"; vế lội nước ảnh không thấy (luật 7).
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ
examples.1.en: an egret flies
examples.1.vi: con cò bay
examples.2.en: a fish swims
examples.2.vi: con cá bơi
examples.3.en: a frog hops
examples.3.vi: con ếch nhảy
examples.4.en: a cat walks
examples.4.vi: con mèo đi

#### group explore_slow_plants
label.en: Plants move slowly
label.vi: Cây cử động chậm
color: vang_hoe
sentence.en: Plants move, but very, very slowly.
sentence.vi: Cây cũng cử động, nhưng rất, rất chậm.
fact.en: Vine tips circle, even slower than a snail.
fact.vi: Ngọn dây leo xoay vòng, còn chậm hơn cả ốc sên.
> T vòng 3 (SK-161, M4 tester): `fact` đổi để ô có chính ý "cây chậm hơn ốc sên" mà q4, q5 dựa vào (bản cũ chỉ có "very, very slowly"). Chữ in 7 + 7 = 14 từ. Ốc sên có ảnh riêng ở thẻ q4, nhưng ô này chưa có ảnh ốc sên: nếu `terms` tính `snail` thành thuật ngữ thứ ba thì báo T đổi chữ. [CẦN KIỂM] tua cuốn quay vòng chậm hơn ốc sên bò (xem dòng [CẦN KIỂM] ở q4); người kiểm xác nhận hoặc đổi sang "very slowly".
> Đã kiểm SK-111 (Botany online, University of Hamburg) Ngọn tua cuốn của cây leo xoay vòng chậm để tìm chỗ bám. Nguồn (đã mở 25/11): Botany online, Đại học Hamburg, "Movement of tendrils", https://www-archiv.fdm.uni-hamburg.de/b-online/e32/32e.htm (trang nói "The tip starts with an autonomous circling movement described as circumnutation by C. DARWIN", và tua chỉ uốn quấn khi ngọn đã tìm được chỗ bám).
> `fact` nối ảnh (tua cuốn quấn thanh tre) với câu q3 ("Which plant climbs up a stick?") mà không chép ví dụ một ("a vine climbs up a stick"). Đổi 25/11 theo tester lô 1 (Nên sửa 5): bản trước "Vine tips circle slowly to find sticks." · "…tìm thanh tre để bám." gần trùng câu ví dụ của từ `vine` ("A vine climbs up a stick.") và VI thêm "thanh tre" mà EN không có. Câu mới không nói "stick", sát nguồn ("found a support"). Chữ in mười ba từ. Câu q4, q5 (cây chậm hơn ốc sên) vẫn dựa vào câu chính "very, very slowly".
image.brief: [ảnh] Ngọn một dây mướp (hoặc dây bầu, dây bí) có tua cuốn xoắn quanh thanh tre của giàn, ảnh ngang, chụp gần thấy rõ tua cuốn; nền lá xanh mờ; không có người, không có tay, không có chữ. Từ khoá tìm ảnh (EN): gourd vine tendril curling bamboo
image.alt.en: A vine curling around a stick
image.alt.vi: Ngọn dây leo quấn quanh thanh tre
examples.1.en: a vine climbs up a stick
examples.1.vi: dây mướp leo lên thanh tre
examples.2.en: young plants lean to the light
examples.2.vi: cây non nghiêng về phía ánh sáng
examples.3.en: flowers open in the morning
examples.3.vi: hoa nở ra vào buổi sáng
> [CẦN KIỂM] Tua cuốn dây mướp, dây bầu quấn vào giàn trong nhiều giờ; cây non trồng gần cửa sổ nghiêng về phía sáng; nhiều loài hoa (hoa mười giờ) nở khi nắng lên. Hình gốc, dùng lại ở câu q3, câu q4, câu q5, từ `vine`, và bài ba.

#### group explore_sensitive
label.en: Sensitive plant
label.vi: Cây trinh nữ
color: cham
sentence.en: Its leaves fold up when touched.
sentence.vi: Chạm nhẹ vào, lá trinh nữ cụp lại.
fact.en: Its stem hides tiny, sharp thorns.
fact.vi: Thân cây trinh nữ giấu những chiếc gai nhỏ và nhọn.
> Đã kiểm SK-111 (Queensland Government) Thân cây trinh nữ (Mimosa pudica) có gai nhỏ, nhọn. Nguồn (đã mở 25/11): Chính quyền bang Queensland (Úc), "Common sensitive plant", https://www.business.qld.gov.au/industries/farms-fishing-forestry/agriculture/land-management/health-pests-weeds-diseases/weeds-diseases/invasive-plants/other/common-sensitive-plant (trang nói "Stems are reddish-brown or purple, round, often woody, with short, curved prickles."). Trang gọi là gai cong ngắn; "tiny, sharp thorns" giữ đúng ý cho bé.
> `fact` mang lời dặn an toàn của ví dụ ba ("its stem has tiny thorns", `_topic.md` mục An toàn), vì app không đọc `examples` nữa mà câu chính nói "when touched". Câu không rủ bé chạm. Không trùng `fact` thẻ trinh nữ (lá khép ban đêm).
image.brief: [ảnh] Một nhánh cây trinh nữ (cây mắc cỡ) với lá kép nhỏ đang xoè ra và vài bông hoa tròn màu hồng tím, ảnh ngang, chụp gần; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): Mimosa pudica leaves flowers
image.alt.en: A sensitive plant with pink flowers
image.alt.vi: Cây trinh nữ có hoa màu hồng
examples.1.en: the leaves fold up fast
examples.1.vi: lá cụp lại rất nhanh
examples.2.en: later they open again
examples.2.vi: một lúc sau lá xoè ra
examples.3.en: its stem has tiny thorns
examples.3.vi: thân cây có gai nhỏ
> [CẦN KIỂM] Lá trinh nữ cụp lại ngay khi bị chạm, vài phút sau xoè ra lại; thân có gai nhỏ. Câu không rủ bé tự chạm (ví dụ ba nhắc có gai; từ SK-070 lời nhắc này ở `fact` của ô). Hình gốc, dùng lại ở câu q2, câu q6, từ `sensitive_plant`, thẻ thưởng.

#### group explore_not_alive
label.en: Not alive
label.vi: Không phải vật sống
color: nau_dat
sentence.en: A toy car moves. It is not alive.
sentence.vi: Ô tô đồ chơi chạy được. Nhưng nó không phải vật sống.
fact.en: Rivers move too, but are not alive.
fact.vi: Dòng sông cũng chuyển động, nhưng sông không phải vật sống.
> Đã kiểm SK-111 (National Park Service, USGS) Nước sông chảy (chuyển động) nhưng nước là vật không sống. Nguồn (đã mở 25/11, ghép ba trang): National Park Service (Zion), giáo án "Living, Non-Living", https://www.nps.gov/common/uploads/teachers/lessonplans/3rd%20Lesson%20Plan%20Living,%20Non-Living.pdf ("Some examples of non-living things include rocks, water, weather, climate…"); USGS, "The Water Cycle for Kids", https://water.usgs.gov/edu/watercycle-kids-adv.html ("…water … tries to flow downhill."); National Geographic Education, "Abiotic Factor", https://education.nationalgeographic.org/resource/resource-library-abiotic-factor/ (thành phần không sống của hệ sinh thái).
> `fact` thêm một vật tự nhiên cử động mà không sống (ý chính ba), thay ba ví dụ đồ vật (bóng bay, quạt, xích đu) không còn được đọc. Câu w2 bài bốn ("A balloon floats up, so it is alive.") dựa vào ý chính ba này và câu q6 hôm nay (bóng bay là lựa chọn sai, có phản hồi), không cần ví dụ bóng bay. Chữ in trang này mười lăm từ (câu chính tám, `fact` bảy).
image.brief: Dùng lại hình `tray_car` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): red plastic toy car side view
image.alt.en: A red toy car
image.alt.vi: Chiếc ô tô đồ chơi màu đỏ
examples.1.en: a balloon floats up
examples.1.vi: quả bóng bay bay lên
examples.2.en: a fan spins round
examples.2.vi: cái quạt quay tròn
examples.3.en: a swing goes back and forth
examples.3.vi: cái xích đu đung đưa
> Không dùng cánh diều, tàu hoả, quả bóng lăn (ví dụ trong quiz của nguồn tham khảo).

### new_words
id: 46a05cd2-2727-48c1-b531-4137288dc84f
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: move, alive

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 28–29/11, nháp AI; chế độ từng giỏ một): ba giỏ theo cách di chuyển, đúng mục tiêu "kể được vật sống cử động thế nào": biết bơi (cá chép), biết bay (chim sẻ), biết đi (mèo, chó). Bốn thẻ. Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong. Lấy lại trọn ý chính một mà SK-072 làm yếu (con vật di chuyển nhiều kiểu): mỗi kiểu một giỏ.
> **Bỏ ba món bẫy** (ô tô đồ chơi, bóng bay, khủng long đồ chơi; nhóm "Not alive"), theo SK-071 Quyết định 2. Ý chính ba và `moving_means_alive` (cử động chưa chắc là sống) còn ở ô Học "Not alive" và câu q6 (bóng bay, ô tô đồ chơi là lựa chọn sai, có `feedback`). Không cần đề xuất câu mới.
> Thẻ cò thành ảnh giỏ "Biết bay": ảnh cò bay là ảnh ô Học "Animals move" (ưu tiên ô Học, luật SK-071 Quyết định 24), khác loài với thẻ chim sẻ. Giỏ "Biết đi" và "Biết bơi" không lấy được ảnh ô Học (ô Học chỉ có cò, dây mướp, trinh nữ, ô tô đồ chơi): dùng lại trâu gặm cỏ (thấy đủ bốn chân) và cá heo nhảy khỏi mặt biển của chủ đề *Gọi tên và nhóm động vật*, khác loài với mọi thẻ. Cá heo bơi mà không phải cá, không giống cá chép.
> Thứ tự giỏ: "Biết bơi" trước (cá trong nước, dễ thấy nhất), rồi "Biết bay" (cánh), "Biết đi" là giỏ cuối. Để "Biết đi" cuối vì chim sẻ cũng đi, nhảy trên đất: mở giỏ "Biết đi" trước thì bé chạm chim sẻ sẽ bị từ chối dù không sai hẳn.
> Ba giỏ đi, bơi, bay giống bài một *Gọi tên và nhóm động vật* (chế độ mẫu #1). Lộ trình mẫu #1 (SK-081) sẽ đổi giỏ bài đó sang "nuôi trong nhà / ngoài đồng", nên hai bài sẽ không còn trùng (PM chốt qua đêm, Duy xem lại).

### tray
id: 9d91a8ae-c2a5-4742-b563-9a15234c3801
type: sort_into_groups
version: 1
prompt.en: Put each animal in its basket.
prompt.vi: Em xếp mỗi con vật vào đúng giỏ nhé.
messages.start.en: How does each animal move?
messages.start.vi: Mỗi con vật di chuyển thế nào nhỉ?
messages.done.en: Great! Animals swim, fly or walk.
messages.done.vi: Tuyệt! Con vật có con bơi, có con bay, có con đi.
> `prompt` sáu từ, `start` năm từ, `done` sáu từ. `start` không nêu tên giỏ. Lời `balanced`, `has_limited` cũ bỏ (khay SK-072).

#### group tray_swim
label.en: Swims
label.vi: Biết bơi
color: cham
image.brief: Dùng lại hình `tray_dolphin` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): dolphin jumping out of sea NOAA
image.alt.en: A dolphin jumping out of the sea
image.alt.vi: Cá heo nhảy lên khỏi mặt biển

#### group tray_fly
label.en: Flies
label.vi: Biết bay
color: vang_hoe
image.brief: Dùng lại hình `explore_animals_move`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ

#### group tray_walk
label.en: Walks
label.vi: Biết đi
color: gi_dong
image.brief: Dùng lại hình `explore_plants` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): water buffalo grazing grass field
image.alt.en: A buffalo eating grass
image.alt.vi: Con trâu gặm cỏ

#### item tray_cat
label.en: Cat
label.vi: Con mèo
group: tray_walk
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm
feedback.en: Look at its four legs.
feedback.vi: Em nhìn bốn cái chân của nó nhé.

#### item tray_carp
label.en: Carp
label.vi: Cá chép
group: tray_swim
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi
feedback.en: Look at its fins and tail.
feedback.vi: Em nhìn vây và đuôi của nó nhé.

#### item tray_dog
label.en: Dog
label.vi: Con chó
group: tray_walk
image.brief: Dùng lại hình `explore_pets` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): yellow dog lying porch Vietnam
image.alt.en: A dog lying on the floor
image.alt.vi: Chú chó nằm trên sàn nhà
feedback.en: Does it have wings or fins?
feedback.vi: Nó có cánh hay có vây không?

#### item tray_sparrow
label.en: Sparrow
label.vi: Chim sẻ
group: tray_fly
image.brief: Dùng lại hình `tray_sparrow` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): Eurasian tree sparrow perched branch
image.alt.en: A sparrow on a branch
image.alt.vi: Chim sẻ đậu trên cành
feedback.en: Look! Does it have wings?
feedback.vi: Em nhìn xem, nó có cánh không?
> `feedback` bốn tới sáu từ EN, chỉ chỗ cần nhìn (chân, vây, cánh), không gọi tên giỏ. VI dùng "nó" vì app vừa đọc tên thẻ.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q3, q6; ba lựa chọn), `true_false` (q2, q5), `order_sequence` (q4).

### q1
id: c665eb30-6c56-4b5d-8d38-315b5101c3c3
format: single_choice
version: 1
dok: 1
prompt.en: Which animal can swim?
prompt.vi: Con nào biết bơi?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for fins and a tail.
hint.vi: Em tìm con có vây và có đuôi nhé.
explanation_correct.en: Yes! A carp swims by moving its tail.
explanation_correct.vi: Đúng rồi! Cá chép quẫy đuôi để bơi.
explanation_wrong.en: The answer is the carp. It has fins.
explanation_wrong.vi: Đáp án là cá chép. Cá chép có vây.
> dựa trên ô Animals move

#### option q1_cat
correct: false
feedback.en: A cat walks on four legs.
feedback.vi: Mèo đi bằng bốn chân.
label.en: cat
label.vi: con mèo
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

#### option q1_sparrow
correct: false
feedback.en: A sparrow flies with its wings.
feedback.vi: Chim sẻ bay bằng đôi cánh.
label.en: sparrow
label.vi: chim sẻ
image.brief: Dùng lại hình `tray_sparrow` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): Eurasian tree sparrow perched branch
image.alt.en: A sparrow on a branch
image.alt.vi: Chim sẻ đậu trên cành

#### option q1_carp
correct: true
label.en: carp
label.vi: cá chép
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp seen from the side
image.alt.vi: Con cá chép nhìn từ bên hông
> Ba con đều là món Chơi bé vừa chạm.

### q2
id: ec813811-810f-4701-bbc8-46de037c6529
format: true_false
version: 1
dok: 1
prompt.en: A sensitive plant folds up when touched.
prompt.vi: Chạm vào cây trinh nữ, lá cây cụp lại.
image.brief: Dùng lại hình `explore_sensitive`. Từ khoá tìm ảnh (EN): Mimosa pudica leaves flowers
image.alt.en: A sensitive plant with pink flowers
image.alt.vi: Cây trinh nữ có hoa màu hồng
answer: true
hint.en: Think of touching its leaves.
hint.vi: Em nghĩ tới lúc chạm vào lá của nó nhé.
explanation_correct.en: Yes! Later, its leaves open up again.
explanation_correct.vi: Đúng rồi! Một lúc sau, lá lại xoè ra.
explanation_wrong.en: This is true. Later, its leaves open again.
explanation_wrong.vi: Câu này đúng. Một lúc sau, lá lại xoè ra.
feedback_false.en: A sensitive plant folds its leaves up fast.
feedback_false.vi: Lá trinh nữ cụp lại rất nhanh.
> dựa trên ô Sensitive plant
> Rà chữ tester 14/11 (n3): câu cũ "A sensitive plant stays still when touched." (Sai) là phủ định trá hình; nay viết thẳng ý đúng, đáp án Đúng. Ảnh trinh nữ lá đang xoè, không cho thấy lá cụp (không làm bằng chứng). Để bài vẫn có một câu Sai, câu q5 đổi sang câu so sánh (đáp án Sai).

### q3
id: 2a9681b8-bbe3-4f54-b914-4a3682dc6c81
format: single_choice
version: 1
dok: 1
prompt.en: Which plant climbs up a stick?
prompt.vi: Cây nào leo lên thanh tre?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for a curly part that holds on.
hint.vi: Em tìm cây có tua xoăn bám vào nhé.
explanation_correct.en: Yes! A vine curls round a stick slowly.
explanation_correct.vi: Đúng rồi! Dây mướp từ từ quấn quanh thanh tre.
explanation_wrong.en: The answer is the vine. Its curly tips hold on.
explanation_wrong.vi: Đáp án là dây mướp. Ngọn xoăn của nó bám vào thanh tre.
> dựa trên ô Plants move slowly
> Hai lựa chọn sai là hai cây bé đã gặp (hoa sen ở chủ đề trước và bài một; cây non ở bài một), nên đáp án không phải "cây lạ duy nhất"; cả ba đều là cây, bé phải nhìn tua cuốn.

#### option q3_lotus
correct: false
feedback.en: A lotus grows up from the pond.
feedback.vi: Hoa sen mọc thẳng lên từ ao.
label.en: lotus
label.vi: hoa sen
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao

#### option q3_vine
correct: true
label.en: vine
label.vi: dây mướp
image.brief: Dùng lại hình `explore_slow_plants`. Từ khoá tìm ảnh (EN): gourd vine tendril curling bamboo
image.alt.en: A thin green stem curling round and round
image.alt.vi: Thân xanh mảnh cuốn tròn nhiều vòng

#### option q3_seedlings
correct: false
feedback.en: Young plants are still small and low.
feedback.vi: Cây non còn nhỏ và thấp.
label.en: young plants
label.vi: cây non
image.brief: Dùng lại hình `explore_plants` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): young vegetable seedlings soil row
image.alt.en: Young plants in the soil
image.alt.vi: Cây non mọc trên đất

### q4
id: 9e06ff5c-e19f-44dc-98c3-9d26c3ed922b
format: order_sequence
version: 1
dok: 2
prompt.en: Tap from slowest to fastest.
prompt.vi: Em chạm từ chậm nhất tới nhanh nhất.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_vine, q4_snail, q4_egret
hint.en: Start with the plant.
hint.vi: Em bắt đầu từ cái cây nhé.
explanation_correct.en: Yes! The egret is the fastest one here.
explanation_correct.vi: Đúng rồi! Con cò nhanh nhất ở đây.
explanation_wrong.en: The order is vine, snail, then egret.
explanation_wrong.vi: Thứ tự là dây mướp, ốc sên, rồi con cò.
> dựa trên ô Plants move slowly (`fact`: ngọn dây leo chậm hơn cả ốc sên; câu chính "very, very slowly") và ô Animals move (cò bay)
> Ảnh thẻ `q4_vine` đổi (SK-161): thẻ xếp thứ tự không dùng chung ảnh với lựa chọn `q3_vine` (`option_and_card`); xem brief mới ở thẻ.
> DOK 2: so sánh tốc độ, có cây trong dãy để bé thấy cây cũng cử động. Thẻ trong file không theo thứ tự đúng. Ba thẻ cùng cỡ vật trong khung vuông, để bé dựa vào hiểu biết, không dựa vào cỡ hình.
> [CẦN KIỂM] Tua cuốn của cây leo chậm hơn ốc sên bò (biên tập nhớ: tua cuốn quấn trong hàng giờ, ốc sên bò được vài centimet mỗi phút).

#### item q4_snail
label.en: snail
label.vi: ốc sên
image.brief: Dùng lại hình `tray_snail` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): garden snail on leaf side view
image.alt.en: A snail on a leaf
image.alt.vi: Con ốc sên trên lá

#### item q4_egret
label.en: egret
label.vi: con cò
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ

#### item q4_vine
label.en: vine
label.vi: dây mướp
image.brief: [ảnh] Một dây leo (dưa chuột, bầu, bí hoặc mướp) leo lên giàn, thấy rõ thân dây và vài tua cuốn bám vào giàn, ảnh dọc khoảng 0,72:1, khác cảnh với ảnh `explore_slow_plants` (không cùng một ngọn dây); nền lá xanh; không có người, không có tay, không có chữ. Từ khoá tìm ảnh (EN): cucumber vine climbing trellis vertical
image.alt.en: A vine climbing a trellis
image.alt.vi: Dây leo bám trên giàn

### q5
id: 5dcfed6a-f898-45b8-a176-19149a2da476
format: true_false
version: 2
> `version` 1 → 2 (SK-161 tester vòng 3 N1, phiên chính 10/12): chủ thể đổi từ "a plant" (chung, dễ lẫn với cây trinh nữ cụp lá nhanh ở ô Sensitive plant) sang "a vine" (dây leo của ô Plants move slowly). Đáp án vẫn Sai.
dok: 2
prompt.en: A vine moves faster than a snail.
prompt.vi: Dây leo cử động nhanh hơn ốc sên.
image.brief: Dùng lại hình `explore_slow_plants`. Từ khoá tìm ảnh (EN): gourd vine tendril curling bamboo
image.alt.en: A vine curling around a stick
image.alt.vi: Ngọn dây leo quấn quanh thanh tre
answer: false
hint.en: Think of a snail on a leaf.
hint.vi: Em nghĩ tới con ốc sên trên chiếc lá nhé.
explanation_correct.en: A vine moves even slower than a snail.
explanation_correct.vi: Dây leo cử động còn chậm hơn cả ốc sên.
explanation_wrong.en: This is false. A snail moves faster than a vine.
explanation_wrong.vi: Câu này sai. Ốc sên đi nhanh hơn dây mướp.
feedback_true.en: A vine takes hours to curl up.
feedback_true.vi: Dây mướp mất nhiều giờ mới quấn xong.
> dựa trên ô Plants move slowly (`fact`: ngọn dây leo chậm hơn cả ốc sên)
> Rà chữ tester 14/11 (n3): thay câu "A snail is slow, but it is alive." (Đúng) để bài vẫn có một câu Sai sau khi câu q2 đổi sang Đúng. DOK 2: so sánh tốc độ của cây với con vật chậm nhất bé biết. Câu khẳng định, đáp án Sai; giải thích khi đúng không mở đầu bằng "Yes!". Ảnh dây mướp là vật được nói tới, không cho thấy tốc độ. [CẦN KIỂM] như câu q4 (tua cuốn quấn trong hàng giờ).

### q6
id: ed26f5aa-7b01-49d0-8dd9-e5aa4b458d2a
format: single_choice
version: 1
dok: 2
misconception: moving_means_alive
prompt.en: Which one is alive?
prompt.vi: Cái nào là vật sống?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for one that grows and drinks.
hint.vi: Em tìm cái biết lớn lên và biết uống nước nhé.
explanation_correct.en: Yes! A sensitive plant grows, so it is alive.
explanation_correct.vi: Đúng rồi! Cây trinh nữ lớn lên, nên là vật sống.
explanation_wrong.en: The answer is the sensitive plant. It grows.
explanation_wrong.vi: Đáp án là cây trinh nữ. Cây trinh nữ lớn lên.
> dựa trên ô Not alive (xe chạy được mà không sống) và ô Sensitive plant (tên cây trinh nữ)
> Câu misconception (`moving_means_alive`), bằng hình: hai lựa chọn sai là đồ vật cử động rõ (ô tô chạy, bóng bay bay lên), đáp án là cây. Bé nghĩ "cử động là sống" sẽ chọn đồ vật.
> DOK 2: phân loại bằng dấu hiệu "lớn lên, cần nước", không bằng dấu hiệu "cử động". Ba hình bé đều đã gặp (trinh nữ ở Học hôm nay, ô tô ở bài một và ô Học "Not alive", bóng bay ở câu q6 bài một). SK-071 bước 2 bỏ ô tô, bóng bay khỏi Chơi; đáp án vẫn không là hình lạ duy nhất.

#### option q6_sensitive
correct: true
label.en: sensitive plant
label.vi: cây trinh nữ
image.brief: Dùng lại hình `explore_sensitive`. Từ khoá tìm ảnh (EN): Mimosa pudica leaves flowers
image.alt.en: A sensitive plant with pink flowers
image.alt.vi: Cây trinh nữ có hoa màu hồng

#### option q6_balloon
correct: false
feedback.en: A balloon floats, but it never grows.
feedback.vi: Bóng bay bay lên được, nhưng không bao giờ lớn lên.
label.en: balloon
label.vi: quả bóng bay
image.brief: Dùng lại hình `w1_balloon` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): red balloon plain background
image.alt.en: A red balloon
image.alt.vi: Quả bóng bay màu đỏ

#### option q6_car
correct: false
feedback.en: A toy car moves, but never grows.
feedback.vi: Ô tô đồ chơi chạy được, nhưng không lớn lên.
label.en: toy car
label.vi: ô tô đồ chơi
image.brief: Dùng lại hình `tray_car` ở bài `sinh-vat-song-o-dau/vat-song-hay-khong-song`. Từ khoá tìm ảnh (EN): red plastic toy car side view
image.alt.en: A red toy car
image.alt.vi: Chiếc ô tô đồ chơi màu đỏ

## Từ vựng

### move
id: ac5355af-58ba-4a01-bf78-baab56282370
tier: core
term.en: move
term.vi: cử động
example.en: Fish move their tails to swim.
example.vi: Cá cử động đuôi để bơi.
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi

### alive
id: 99d40967-d5ec-4bac-ad48-d3504d5817fe
tier: core
term.en: alive
term.vi: đang sống
example.en: A snail is slow, but alive.
example.vi: Ốc sên đi chậm, nhưng vẫn đang sống.
image.brief: Dùng lại hình `tray_snail` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): garden snail on leaf side view
image.alt.en: A snail on a leaf
image.alt.vi: Con ốc sên trên lá

### sensitive_plant
id: b6d91e8e-6ac3-41bd-9d1f-3d8b13333802
tier: extra
term.en: sensitive plant
term.vi: cây trinh nữ
example.en: A sensitive plant folds its leaves.
example.vi: Cây trinh nữ cụp lá lại.
image.brief: Dùng lại hình `explore_sensitive`. Từ khoá tìm ảnh (EN): Mimosa pudica leaves flowers
image.alt.en: A sensitive plant with pink flowers
image.alt.vi: Cây trinh nữ có hoa màu hồng

### vine
id: 938b4b3a-f292-4dd5-a9d2-065f5a5658e3
tier: extra
term.en: vine
term.vi: dây mướp
example.en: A vine climbs up a stick.
example.vi: Dây mướp leo lên thanh tre.
image.brief: Dùng lại hình `explore_slow_plants`. Từ khoá tìm ảnh (EN): gourd vine tendril curling bamboo
image.alt.en: A vine curling around a stick
image.alt.vi: Ngọn dây leo quấn quanh thanh tre

## Thưởng

### sensitive_plant_card
id: cdd671a5-b066-4356-afda-d22c333ef15a
set: living_things
rarity: rare
name.en: Sensitive plant
name.vi: Cây trinh nữ
tag.en: A plant that moves fast
tag.vi: Cây cử động nhanh
fact.en: Its leaves also fold up at night.
fact.vi: Lá trinh nữ cũng cụp lại khi trời tối.
image.brief: Dùng lại hình `explore_sensitive`. Từ khoá tìm ảnh (EN): Mimosa pudica leaves flowers
image.alt.en: A sensitive plant with pink flowers
image.alt.vi: Cây trinh nữ có hoa màu hồng
> [CẦN KIỂM] Lá trinh nữ khép lại vào ban đêm (biên tập nhớ, như nhiều cây họ đậu).

## Ghi chú cho hoạ sĩ

- **Loại hình:** toàn ảnh chụp thật. Ảnh mới chọn ảnh ngang (thẻ ba lựa chọn khung 5:2).
- **Ảnh cần tìm (hai):** ngọn dây mướp có tua cuốn quấn thanh tre; nhánh cây trinh nữ lá xoè có hoa.
- **Ảnh khó:** trinh nữ đang xoè lá (nhiều ảnh chụp lúc lá đã cụp; câu q2 cần ảnh lá xoè). Dây mướp: chọn ảnh thấy rõ tua xoắn, không chỉ thấy lá.
- **q4 (`order_sequence`):** dây mướp, ốc sên, con cò cùng cỡ trong khung vuông. **SK-161:** thẻ `q4_vine` đổi sang ảnh mới (dây leo giàn tre, dọc 0,72:1, khác cảnh `explore_slow_plants`) để hết `option_and_card` (trước: q3_vine, q4_vine, q5 cùng một ảnh). Ảnh `explore_slow_plants` còn q3 và q5 (hai câu hỏi hai điều khác nhau).
- **Dùng lại:** bài một (`explore_plants`, `tray_car`); chủ đề *Gọi tên và nhóm động vật* (`w1`, `w1_lotus`, `explore_pets`, `explore_fish`, `tray_snail`); *Khủng long* (`w3_cat`, `q4_frog`, `q6`); *Hô hấp* (`tray_egret`, `tray_sparrow`, `w1_balloon`); *Bề mặt Trái Đất* (`w1_ball`).
- **Màu:** Học: con vật cử động `gi_dong`, cây cử động chậm `vang_hoe`, cây trinh nữ `cham`, không phải vật sống `nau_dat`. Giỏ: biết bơi `cham`, biết bay `vang_hoe`, biết đi `gi_dong`.
- **Màn giỏ (SK-071 bước 2):** giỏ "Swims" là cá heo nhảy khỏi mặt biển (thẻ: cá chép); giỏ "Flies" là cò bay của ô Học (thẻ: chim sẻ); giỏ "Walks" là trâu gặm cỏ (thẻ: mèo, chó). Ảnh giỏ khung vuông `tray_item`; trâu phải thấy rõ bốn chân. Không ảnh mới.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `ho-hap/tray_egret` cò bay | ô Học "Animals move", q4_egret, giỏ "Flies" | 3 |
  | `dong-vat-co-vu/tray_dolphin` cá heo | giỏ "Swims" | 1 |
  | `con-vat-an-gi/explore_plants` trâu gặm cỏ | giỏ "Walks" | 1 |
  | `w3_cat` mèo | thẻ, q1_cat | 2 |
  | `explore_pets` chó | thẻ | 1 |
  | `ho-hap/tray_sparrow` chim sẻ | thẻ, q1_sparrow | 2 |
  | `explore_fish` cá chép | thẻ, w2_carp, q1_carp, từ `move` | 4 (quá luật 7 từ trước, không do giỏ; SK-077) |
  | `tray_car` ô tô đồ chơi, `w1_balloon` bóng bay | không còn ở Chơi; ô Học, q6 | 2 và 1 |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (move, alive). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_swim`, `tray_fly`, `tray_walk`, theo thứ tự mở), bốn thẻ, không món bẫy. Khởi động `single_choice` (w1, w2; hai lựa chọn). Quiz `single_choice` (q1, q3, q6), `true_false` (q2 Đúng, q5 Sai), `order_sequence` (q4). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`moving_means_alive`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn và thẻ xếp thứ tự). q4 thứ tự đúng: dây mướp, ốc sên, con cò.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một; bài kiểm lại "Sai không vào giỏ" của SK-071):** mở màn → `start`, giỏ "Swims" mở; chạm Con mèo → thẻ về kệ, đọc `feedback` ("Look at its four legs."); chạm Cá chép → vào giỏ, giỏ đóng, giỏ "Flies" mở; chạm Chim sẻ → giỏ đóng, giỏ "Walks" mở; chạm Con mèo, Con chó → `done` và mũi tên sang Quiz.
- **Từ EN có thể ngoài Starters/Movers:** move, alive, slowly, sensitive plant, vine, egret, carp, balloon, swing, fold.
