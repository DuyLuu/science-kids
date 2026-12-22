---
id: b0846a73-7931-43ed-8b10-ad31db03219d
topic: sinh-vat-song-o-dau
slug: noi-song-cua-con-vat
order: 4
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Animal habitats
vi: Nơi sống của con vật
> Giữ đúng tên ở `content/syllabus.json` (bài số bốn).

## Mục tiêu
en: I can match animals to where they live.
vi: Em ghép được con vật với nơi sống của nó.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi rubric Explorer lô E1 (SK-161, content-editor T, 10/12): bậc sửa tại chỗ; chưa có người duyệt.
> "Habitat" dịch là "nơi sống", không dịch "nhà" (sườn: dịch "nhà" dễ rơi vào quan niệm sai "nơi sống chỉ là cái nhà"). Sửa `habitat_is_a_home` ở ý chính hai, `fact` hai ô Học "Pond" (chỗ trốn) và "Forest" (cây để leo, thức ăn) (từ SK-070 25/11; trước là ví dụ của bốn ô, nay app không đọc `examples`) và câu q6 (gắn key).
> Bốn nơi sống Việt Nam: ao, rừng, biển, rừng ngập mặn; khác nhau theo ướt, khô, mặn, ngọt chứ không chỉ "nóng, lạnh". Không dùng các cặp con vật, nơi sống trong quiz của nguồn tham khảo (gấu Bắc Cực, lạc đà, cá hề, sóc, hà mã, hải cẩu, nòng nọc với ao).
> Chỉ nói nơi sống **có** thức ăn; không nói con nào ăn con nào (để dành chủ đề *Chuỗi thức ăn*).

## Ý chính
1.en: Monkeys and birds live in forests.
1.vi: Khỉ và chim sống trong rừng.
2.en: A pond gives frogs food and hiding places. It is a habitat.
2.vi: Ao cho ếch thức ăn và chỗ trốn. Ao là một nơi sống.
3.en: Fish live in the sea. They find what they need there.
3.vi: Cá sống ở biển. Ở đó, cá tìm được thứ chúng cần.
> T vòng 2 (SK-161, 10/12, L6 tester): ý 1 và 3 bỏ tên "douc", "starfish", "sea turtles" (ô Học nói tên mà lúc đó không hiện hình riêng con vật); ghép giữ [2,1,3]: ý 1 → Forest (monkey, bird, live, forest), ý 2 → Pond, ý 3 → Sea (fish, live, sea; ảnh rạn san hô có cá).
> K1–K16 (SK-161, 10/12): bậc sửa tại chỗ. K14 dự kiến 1 (habitat) hoặc 2 nếu tester không nhận mudskipper là tên thấy được (ô 4 chỉ có ảnh rừng đước, không có ảnh con cá); mangrove, pond, forest, douc theo danh sách; dev đo lại. K3 habitat: bốn ô cho thấy bốn nơi bằng ảnh và `fact` nói nơi đó cho con vật gì (chỗ trốn, thức ăn); từ "habitat" đặt sau phần tả (ý chính 2, thẻ Chơi `done`, từ vựng). K8 ý ≤ 2 câu, mỗi câu ≤ 8 từ, 1 thuật ngữ đứng sau phần tả. K16 0 số. Ý chính đổi cả ba (SK-161) vì ý 2 và 3 trước chung ≤ 1 từ với mọi ô (`no_shared_words`) và ý 1 hoà 3-3: nay mỗi ý bám một ô bằng chính từ của ô, vẫn giữ `habitat_is_a_home` (ao cho thức ăn, chỗ trốn, không chỉ là nhà). Ý chính → ô dự kiến: ý 1 → ô 2 Forest (douc, forest, live; hoà 3-3 với ô 3, ô trước thắng), ý 2 → ô 1 Pond (pond, frog = 2), ý 3 → ô 3 Sea (sea, turtle, live = 3) = [2,1,3]; bài này chưa có dòng trong bảng ios-dev (đang dùng mặc định [1,2,3]) → **thêm dòng [2,1,3]** nếu dev đo ra đúng vậy.

## Khởi động

> Ba câu: w1 ôn bài ba (bài trước), w2 ôn bài hai, w3 ôn bài bảy chủ đề *Gọi tên và nhóm động vật* (côn trùng, dùng ở kệ Chơi hôm nay).

### w1
id: bb3bf303-d1a8-4480-81d3-223276e62bf5
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song
prompt.en: Which leaf is dead?
prompt.vi: Chiếc lá nào đã chết?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at the colour of each leaf.
hint.vi: Em nhìn màu của từng chiếc lá nhé.
explanation_correct.en: Yes! A dry, brown leaf is dead.
explanation_correct.vi: Đúng rồi! Lá khô màu nâu là lá đã chết.
explanation_wrong.en: The answer is the dry leaf. It fell off.
explanation_wrong.vi: Đáp án là chiếc lá khô. Lá đã rụng.
> ôn bài dang-song-da-chet-chua-tung-song, ô Dead

#### option w1_green
correct: false
feedback.en: This leaf is green and growing.
feedback.vi: Chiếc lá này còn xanh, còn lớn.
label.en: green leaves
label.vi: lá xanh
image.brief: Dùng lại hình `explore_alive` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): Terminalia catappa green leaves branch
image.alt.en: Green leaves on a branch
image.alt.vi: Lá xanh trên cành cây

#### option w1_dry_leaf
correct: true
label.en: dry leaf
label.vi: lá khô
image.brief: Dùng lại hình `explore_dead` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): dry fallen leaf on ground top view
image.alt.en: A brown leaf lying on the ground
image.alt.vi: Lá màu nâu nằm trên đất

### w2
id: 916fcc4c-2e37-498f-957c-af8319c95920
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/vat-song-nao-cung-cu-dong
prompt.en: A balloon floats up, so it is alive.
prompt.vi: Bóng bay bay lên được, nên là vật sống.
image.brief: Dùng lại hình `w1_balloon` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): red balloon plain background
image.alt.en: A red balloon
image.alt.vi: Quả bóng bay màu đỏ
answer: false
hint.en: Living things eat and grow.
hint.vi: Vật sống biết ăn và lớn lên.
explanation_correct.en: A balloon moves, but it is not alive.
explanation_correct.vi: Bóng bay cử động được, nhưng không phải vật sống.
explanation_wrong.en: This is false. Only living things grow.
explanation_wrong.vi: Câu này sai. Chỉ vật sống mới lớn lên.
> ôn bài vat-song-nao-cung-cu-dong, ô Not alive
feedback_true.en: Air and wind move a balloon.
feedback_true.vi: Không khí và gió làm bóng bay bay lên.
> Ôn `moving_means_alive` của bài hai. [CẦN KIỂM] Cách nói cho bé: bóng bay "bay lên" nhờ khí nhẹ bên trong và gió; câu không giải thích khí nhẹ.

### w3
id: 921ca84a-9d74-4c02-903c-8f1bc00a7ec7
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan
prompt.en: Which one is an insect?
prompt.vi: Con nào là côn trùng?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Count the legs on each one.
hint.vi: Em đếm chân của từng con nhé.
explanation_correct.en: Yes! A dragonfly has six legs.
explanation_correct.vi: Đúng rồi! Chuồn chuồn có sáu chân.
explanation_wrong.en: The answer is the dragonfly. It has six legs.
explanation_wrong.vi: Đáp án là chuồn chuồn. Chuồn chuồn có sáu chân.
> ôn bài con-trung-va-con-vat-nhieu-chan, ô Insects

#### option w3_dragonfly
correct: true
label.en: dragonfly
label.vi: chuồn chuồn
image.brief: Dùng lại hình `q6_dragonfly` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): dragonfly perched grass side view
image.alt.en: A dragonfly on a grass stem
image.alt.vi: Con chuồn chuồn đậu trên ngọn cỏ

#### option w3_spider
correct: false
feedback.en: A spider has eight legs.
feedback.vi: Con nhện có tám chân.
label.en: spider
label.vi: con nhện
image.brief: Dùng lại hình `explore_spiders` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): garden orb spider web
image.alt.en: A spider in its web
image.alt.vi: Con nhện trên mạng tơ
> [CẦN KIỂM] Ảnh chuồn chuồn đậu của chủ đề trước thấy đủ sáu chân; nếu không, người chọn ảnh báo lại để đổi câu.

## Học

> Câu hỏi trục: Where do animals live? · Con vật sống ở đâu?
> Trật tự ô (K5): khuôn song song "X live in the Y" qua bốn nơi (ao, rừng, biển, rừng ngập mặn); mỗi `fact` nói nơi đó cho con vật thứ gì. Các ô cùng trả lời trục.
> Bốn ô, mỗi ô một nơi sống Việt Nam và những thứ nơi đó cho con vật (ví dụ là nhu cầu, không phải danh sách con vật), để bé hiểu nơi sống không chỉ là "cái nhà". Từ SK-070 lô 1 app không đọc ví dụ; nhu cầu bé nghe ở `fact` hai ô "Pond", "Forest" (dòng SK-070 ngay dưới).
> Từ gần tới xa: ao làng, rừng, biển, rừng ngập mặn.
> SK-070 lô 1 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Bài này trước dạy ý chính hai (nơi sống cho thức ăn, nước, chỗ trú; sửa `habitat_is_a_home`) hoàn toàn bằng `examples`. Nay: chỗ trú ở `fact` ô "Pond", thức ăn và cây để leo ở `fact` ô "Forest"; nước bé thấy ở ảnh ao, biển và câu q4 tự suy. Câu q6 (ếch tìm thức ăn ở ao) vẫn là DOK 2: bé áp ý "nơi sống cho con vật thứ nó cần" từ ô "Forest" sang ao. Bảng hệ quả ở SK-070 mục "Content-editor lô 1".

### explore
id: 65053ae4-ac13-4d71-9311-f6153c53dc5b
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_pond
label.en: Pond
label.vi: Ao
color: cham
sentence.en: Frogs and fish live in the pond.
sentence.vi: Ếch và cá sống ở ao.
fact.en: Pond plants hide tadpoles and feed them.
fact.vi: Cây cỏ dưới ao giúp nòng nọc trốn, và là thức ăn của chúng.
> [CẦN KIỂM] T vòng 2 (SK-161, L4 tester, q6): thêm "feed them" để ô Pond có dấu hiệu "ao cho thức ăn" mà q6 cần (nòng nọc ăn tảo, cây thuỷ sinh; nguồn RHS, NPS ở trên nói chỗ trú, chưa nói thức ăn; người kiểm xác nhận). Chữ in 6 + 7 = 13 từ.
> Đã kiểm SK-111 (RHS, National Park Service) Cây thuỷ sinh trong ao cho nòng nọc và con non chỗ trú ẩn. Nguồn (đã mở 25/11): Royal Horticultural Society, "Wildlife ponds", https://www.rhs.org.uk/ponds/wildlife-ponds ("[oxygenating plants] give tadpoles and other larvae plenty of underwater cover from predators."); phụ: National Park Service, Kenilworth Park and Aquatic Gardens, "Pond ecosystem", https://www.nps.gov/keaq/learn/nature/pond-ecosystem.htm (cây ao cho cá, thú nhỏ chỗ trú).
> `fact` đổi 25/11 (chốt nguồn): "frogs" → "tadpoles", sát trang RHS. Nòng nọc bé đã học ở *Gọi tên và nhóm động vật* bài bốn ("A tadpole is a baby frog.").
> `fact` mang ý của ví dụ hai ("water plants to hide in"), vì ý chính hai và câu q6 (`habitat_is_a_home`) cần bé nghe nơi sống cho con vật nhiều thứ, không chỉ chỗ ở (ngoại lệ luật 4). Câu không nói thức ăn của ếch, để câu q6 vẫn phải suy. Luật 7: ảnh ao làng có bèo, không thấy nòng nọc.
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê
examples.1.en: water to swim in
examples.1.vi: nước để bơi
examples.2.en: water plants to hide in
examples.2.vi: cây cỏ dưới nước để trốn
examples.3.en: tiny bugs to eat
examples.3.vi: côn trùng nhỏ để ăn

#### group explore_forest
label.en: Forest
label.vi: Rừng
color: gi_dong
sentence.en: Monkeys and birds live in the forest.
sentence.vi: Khỉ và chim sống trong rừng.
fact.en: Monkeys climb tall trees to eat leaves.
fact.vi: Khỉ leo lên cây cao để ăn lá.
> T vòng 2 (SK-161, L6): "Doucs" → "Monkeys" (ô chỉ có ảnh tán rừng, không hiện voọc); voọc vẫn có hình ở thẻ Chơi, q1, q2.
> Đã kiểm SK-111 (Animal Diversity Web) Voọc chà vá sống trên cây, ăn chủ yếu lá. Nguồn (đã mở 25/11): Animal Diversity Web (University of Michigan), "Pygathrix nemaeus", https://animaldiversity.org/accounts/Pygathrix_nemaeus/ ("This species is arboreal and diurnal." · "Douc langurs eat mainly leaves, which comprise about 82% of their diet.").
> `fact` gộp ví dụ một ("tall trees to climb") và ví dụ hai ("leaves and fruit to eat"): ý chính hai (nơi sống có thức ăn), câu w1 bài năm ("Which animal lives in the forest?", gợi ý "climbs trees") và câu w2 bài 3 *Những nơi sống trên Trái Đất* ("Forests have tall trees to climb.") cần (ngoại lệ luật 4). Luật 7: ảnh tán rừng từ trên cao, không thấy voọc.
image.brief: Dùng lại hình `w1_forest` ở bài `thoi-tiet-va-thien-tai/lu-lut-va-han-han`. Từ khoá tìm ảnh (EN): forest green canopy aerial
image.alt.en: A green forest
image.alt.vi: Khu rừng xanh
examples.1.en: tall trees to climb
examples.1.vi: cây cao để leo
examples.2.en: leaves and fruit to eat
examples.2.vi: lá và quả để ăn
examples.3.en: cool shade on hot days
examples.3.vi: bóng mát những ngày nắng

#### group explore_sea
label.en: Sea
label.vi: Biển
color: vang_hoe
sentence.en: Fish live in the sea.
sentence.vi: Cá sống ở biển.
fact.en: Some sea animals swim up to breathe air.
fact.vi: Có con vật biển bơi lên mặt nước để hít thở không khí.
> T vòng 2 (SK-161, L6): bỏ "Starfish", "sea turtles" (ảnh rạn san hô không hiện sao biển, rùa; có cá). Ý `fact` giữ (rùa biển, cá heo phải lên mặt nước để thở, nguồn NOAA ở trên); "some sea animals" nói chung, không tên.
> Đã kiểm SK-111 (NOAA Fisheries) Rùa biển thở bằng phổi, phải lên mặt nước để thở. Nguồn (đã mở 25/11): NOAA Fisheries, "Green turtle", https://www.fisheries.noaa.gov/species/green-turtle ("Green turtles, like all sea turtles, are reptiles and must surface to breathe.").
> VI không dùng chữ "ngoi" (máy đọc thành "ngồi", lô 0). Luật 7: ảnh rạn san hô, không thấy rùa. Chữ in mười lăm từ (câu chính tám, `fact` bảy). Ý "nước mặn" (ví dụ một) không câu nào cần: câu q3 dựa vào câu chính ("Starfish … live in the sea").
image.brief: Dùng lại hình `q4` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): coral reef underwater fish NOAA
image.alt.en: A coral reef under the sea
image.alt.vi: Rạn san hô dưới biển
examples.1.en: salty water
examples.1.vi: nước mặn
examples.2.en: rocks and coral to hide in
examples.2.vi: đá và san hô để trốn
examples.3.en: a starfish on a rock
examples.3.vi: sao biển trên đá

#### group explore_mangrove
label.en: Mangrove
label.vi: Rừng ngập mặn
color: nau_dat
sentence.en: Small fish hop on the mangrove mud.
sentence.vi: Cá nhỏ nhảy trên bùn rừng ngập mặn.
fact.en: Some fish can climb mangrove roots.
fact.vi: Có loài cá leo được lên rễ cây đước.
> T vòng 2 (SK-161, L6): "Mudskippers" → "Small fish" (ảnh rừng đước không có cá); tên cá thòi lòi nói ở khối Từ vựng và thẻ thưởng, nơi có ảnh con cá.
> Đã kiểm SK-111 (Two Oceans Aquarium) Cá thòi lòi dùng vây ngực bám, leo lên rễ đước. Nguồn (đã mở 25/11): Two Oceans Aquarium (Cape Town), "Mudskipper", https://www.aquarium.co.za/animals/mudskipper ("Some species climb up into the tangled roots of mangroves to hunt." · "…using their sturdy pectoral fins as legs."). Trang nói "một số loài"; câu dùng "can" nên khớp.
> Không trùng `fact` thẻ cá thòi lòi ("This fish uses its fins to hop."): thẻ nói nhảy, ô này nói leo. Luật 7: ảnh rừng đước, thấy rõ rễ, không thấy cá.
image.brief: [ảnh] Rừng đước lúc nước ròng: nhiều rễ đước cong cắm xuống bùn, nước nông lấp loáng, ảnh ngang chụp rộng; ưu tiên Cần Giờ hoặc Cà Mau; không có người, không có thuyền, không có biển chữ, không có chữ. Từ khoá tìm ảnh (EN): mangrove forest roots mud Vietnam
image.alt.en: Mangrove trees in the mud
image.alt.vi: Rừng cây đước trên bùn
examples.1.en: trees with roots in water
examples.1.vi: cây có rễ đứng trong nước
examples.2.en: soft, wet mud
examples.2.vi: bùn mềm và ướt
examples.3.en: crabs dig holes in the mud
examples.3.vi: cua đào hang trong bùn
> [CẦN KIỂM] Cá thòi lòi sống ở bãi bùn rừng ngập mặn, ra khỏi nước được một lúc nhờ giữ nước trong mang và thở qua da; cua còng đào hang trong bùn. Hình gốc, dùng lại ở từ `mangrove` và bài năm.

### new_words
id: 6e783df3-446b-4f7a-a645-9d7c0417ba7d
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: habitat, pond, forest

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 28–29/11, nháp AI; chế độ từng giỏ một): ba giỏ là ba nơi sống của ô Học, đúng mục tiêu "ghép được con vật với nơi sống": rừng (voọc), ao (ếch, cá chép), biển (sao biển, cá heo). Năm thẻ. Thẻ sai không vào giỏ; xếp hết năm thẻ là xong.
> **Giỏ theo nơi sống, không theo ba nhóm `required` cũ** (cá, lưỡng cư, côn trùng: phần ôn chủ đề trước, không phải ý của bài). Ba món bẫy cũ (voọc, sao biển, cá heo) có nơi sống thật trong bài, nên thành thẻ của giỏ rừng và giỏ biển; **không còn món bẫy** (SK-071 Quyết định 2). Lệch luật "mỗi nhóm `required` một giỏ" (PM chốt qua đêm, Duy xem lại).
> Bỏ thẻ cá rô đồng và chuồn chuồn (giỏ tối đa sáu thẻ; chuồn chuồn có dòng `[CẦN KIỂM]` "con của ao", không hợp làm thẻ chấm đúng sai). Phần ôn ba nhóm con vật (cá, lưỡng cư, côn trùng) không còn ở Chơi; câu w3 vẫn ôn côn trùng. Ý phân biệt của bẫy cũ (cá heo, sao biển ở dưới nước nhưng không sống ở ao) nay là ranh giới giữa giỏ ao và giỏ biển; câu q3 (sao biển sống ở đâu) và q5 (cá heo sống ở ao, Sai) vẫn hỏi.
> Thứ tự giỏ: rừng trước (voọc ngồi trên cây, dễ thấy nhất), rồi ao (bé phải tách cá chép, ếch khỏi hai con biển: chỗ cần nghĩ nhất), biển là giỏ cuối.
> Ảnh giỏ là ảnh cảnh, không là con vật nào trong thẻ (TEMPLATE: giỏ nói nơi sống thì dùng ảnh cảnh). "Biển" dùng ảnh rạn san hô của ô Học "Sea". "Ao" và "Rừng" **không** lấy ảnh ô Học: ảnh ao làng và ảnh rừng nhìn từ trên cao đã dùng bốn chỗ mỗi ảnh trong bài (ô Học, q3, q4, một từ; luật 7 tối đa ba). "Ao" dùng ảnh hoa sen trên mặt ao (chủ đề *Gọi tên và nhóm động vật*); "Rừng" dùng ảnh rừng A-ma-dôn nhìn từ trên cao (chủ đề *Những nơi sống trên Trái Đất*; có dòng sông nhỏ ở xa, tán rừng chiếm gần hết khung). Designer xem lại: nếu sông làm bé nghĩ tới nước thì tìm ảnh rừng khác (brief ở Ghi chú cho hoạ sĩ).

### tray
id: 8b391670-b126-41ad-b41b-a39c04ad94ed
type: sort_into_groups
version: 1
prompt.en: Put each animal in its basket.
prompt.vi: Em xếp mỗi con vật vào đúng giỏ nhé.
messages.start.en: Where does each animal live?
messages.start.vi: Mỗi con vật sống ở đâu nhỉ?
messages.done.en: Great! Each habitat gives animals what they need.
messages.done.vi: Tuyệt! Mỗi nơi sống cho con vật đủ thứ chúng cần.
> `prompt` sáu từ, `start` năm từ, `done` tám từ (ý chính ba; dùng từ mới `habitat`). Sửa theo tester 29/11: câu cũ "Great! Each animal lives where it finds what it needs." quá tám từ của Explorer. **Chạy lại `tts`** cho `done`. Không viết "home" · "nhà" ở bất cứ câu nào (`habitat_is_a_home`). Lời `balanced`, `has_limited` cũ bỏ (khay SK-072).

#### group tray_forest
label.en: Forest
label.vi: Rừng
color: gi_dong
image.brief: Dùng lại hình `explore_amazon` ở bài `noi-song-tren-trai-dat/rung-mua-nhiet-doi`. Từ khoá tìm ảnh (EN): Amazon rainforest aerial; Amazon river forest
image.alt.en: A huge forest with a river
image.alt.vi: Khu rừng rộng lớn có dòng sông

#### group tray_pond
label.en: Pond
label.vi: Ao
color: cham
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao

#### group tray_sea
label.en: Sea
label.vi: Biển
color: vang_hoe
image.brief: Dùng lại hình `explore_sea`. Từ khoá tìm ảnh (EN): coral reef underwater fish NOAA
image.alt.en: A coral reef under the sea
image.alt.vi: Rạn san hô dưới biển

#### item tray_starfish
label.en: Starfish
label.vi: Sao biển
group: tray_sea
image.brief: Dùng lại hình `explore_spiny` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): starfish on rock tide pool
image.alt.en: A starfish on a rock
image.alt.vi: Con sao biển trên tảng đá
feedback.en: Look at the rock it holds on to.
feedback.vi: Em nhìn tảng đá mà nó đang bám vào nhé.
> Sửa theo tester 29/11: câu VI cũ có chữ "sao biển", nghe như lộ tên giỏ "Biển". Câu mới (tám từ EN) chỉ chỗ cần nhìn trong ảnh (tảng đá ven bờ), không gọi tên con vật hay tên giỏ. **Chạy lại `tts`** cho câu này.

#### item tray_frog
label.en: Frog
label.vi: Con ếch
group: tray_pond
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước
feedback.en: Its skin must stay wet.
feedback.vi: Da của nó lúc nào cũng phải ẩm ướt.

#### item tray_douc
label.en: Douc
label.vi: Con voọc
group: tray_forest
image.brief: Dùng lại hình `explore_wild` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): red-shanked douc langur tree
image.alt.en: A douc in a tree
image.alt.vi: Con voọc trên cây
feedback.en: Look where it sits. Can it swim?
feedback.vi: Em nhìn chỗ nó ngồi. Nó có bơi được không?

#### item tray_carp
label.en: Carp
label.vi: Cá chép
group: tray_pond
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi
feedback.en: It needs water all the time.
feedback.vi: Nó lúc nào cũng cần ở trong nước.

#### item tray_dolphin
label.en: Dolphin
label.vi: Cá heo
group: tray_sea
image.brief: Dùng lại hình `tray_dolphin` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): dolphin jumping out of sea NOAA
image.alt.en: A dolphin jumping out of the sea
image.alt.vi: Cá heo nhảy lên khỏi mặt biển
feedback.en: It is very big. Where can it swim?
feedback.vi: Nó to lắm. Nó bơi được ở đâu nhỉ?
> `feedback` năm tới tám từ EN, không gọi tên giỏ (không nói "pond", "sea", "forest"). Ếch: da cần ẩm [CẦN KIỂM: ếch thở một phần qua da ẩm, phải giữ da ướt; *Hô hấp* bài bốn của Discoverer dạy ý này]. Sao biển: chỉ tảng đá ven bờ trong ảnh (từ 29/11; câu cũ gợi nhớ ô Học "Sea" nhưng chữ VI "sao biển" nghe như tên giỏ).

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q3, q4; ba lựa chọn), `true_false` (q2, q5, q6). Bài này không dùng `order_sequence`: nơi sống không có thứ tự tự nhiên.
> Câu q3, q4 có lựa chọn là ảnh một nơi sống (cảnh ao, biển, rừng, đồi cát): mỗi ảnh là một cảnh cụ thể, khác nhau rõ bằng mắt (luật Explorer số hai, số bảy).

### q1
id: 06e0c29b-e06b-4ee6-b5be-d9e9489d1ed0
format: single_choice
version: 1
dok: 1
prompt.en: Which animal lives in a pond?
prompt.vi: Con nào sống ở ao?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Remember the village pond.
hint.vi: Em nhớ lại cái ao ở làng nhé.
explanation_correct.en: Yes! A frog swims and hides in ponds.
explanation_correct.vi: Đúng rồi! Ếch bơi và trốn trong ao.
explanation_wrong.en: The answer is the frog. It hides in pond plants.
explanation_wrong.vi: Đáp án là con ếch. Ếch trốn trong cây cỏ dưới ao.
> dựa trên ô Pond
> Hình câu hỏi là góc vườn, không phải ao (ao là bằng chứng của đáp án). Ba con bé đều đã gặp ở chủ đề trước và ở kệ Chơi hôm nay.

#### option q1_douc
correct: false
feedback.en: A douc lives high in forest trees.
feedback.vi: Voọc sống trên cây cao trong rừng.
label.en: douc
label.vi: con voọc
image.brief: Dùng lại hình `explore_wild` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): red-shanked douc langur tree
image.alt.en: A douc in a tree
image.alt.vi: Con voọc trên cây

#### option q1_starfish
correct: false
feedback.en: A starfish lives in the salty sea.
feedback.vi: Sao biển sống ở biển nước mặn.
label.en: starfish
label.vi: sao biển
image.brief: Dùng lại hình `explore_spiny` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): starfish on rock tide pool
image.alt.en: A starfish on a rock
image.alt.vi: Con sao biển trên tảng đá

#### option q1_frog
correct: true
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

### q2
id: a8998fdd-d81f-4cfc-8019-29709d5715d1
format: single_choice
version: 2
dok: 1
> dựa trên ô Mangrove (câu chính "Small fish hop on the mangrove mud.")
> SK-193 (22/12): câu đúng/sai thứ ba, đổi sang chọn hình.
prompt.en: Which fish can hop on mud?
prompt.vi: Con cá nào nhảy được trên bùn?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a fish with strong front fins.
hint.vi: Em nghĩ tới con cá có vây trước khoẻ nhé.
explanation_correct.en: Yes! A mudskipper hops with its fins.
explanation_correct.vi: Đúng rồi! Cá thòi lòi nhảy bằng vây.
explanation_wrong.en: The answer is the mudskipper. It hops with its fins.
explanation_wrong.vi: Đáp án là cá thòi lòi. Nó nhảy bằng vây.

#### option q2_goldfish
correct: false
feedback.en: A goldfish must stay in water.
feedback.vi: Cá vàng phải ở dưới nước.
label.en: goldfish
label.vi: cá vàng
image.brief: Dùng lại hình `q5_goldfish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): goldfish tank
image.alt.en: An orange swimmer in a tank
image.alt.vi: Con màu cam bơi trong bể

#### option q2_mudskipper
correct: true
label.en: mudskipper
label.vi: cá thòi lòi
image.brief: Dùng lại hình `q1_mudskipper` ở bài `noi-song-tren-trai-dat/bac-cuc`. Từ khoá tìm ảnh (EN): mudskipper
image.alt.en: A small brown animal on a rock
image.alt.vi: Con vật nhỏ màu nâu trên đá

#### option q2_carp
correct: false
feedback.en: A carp swims in the pond all day.
feedback.vi: Cá chép bơi dưới ao cả ngày.
label.en: carp
label.vi: cá chép
image.brief: Dùng lại hình `q5_carp` ở bài `goi-ten-va-nhom-dong-vat/co-the-cac-con-vat`. Từ khoá tìm ảnh (EN): common carp
image.alt.en: A big swimmer in dark water
image.alt.vi: Con vật to bơi dưới nước

### q3
id: 6f1f3c8b-edc3-4eff-b9e2-7c88d3d96055
format: single_choice
version: 1
dok: 1
prompt.en: Tadpoles hide in water plants. Which habitat is it?
prompt.vi: Nòng nọc trốn trong cây cỏ dưới nước. Đó là nơi sống nào?
image.brief: Dùng lại hình `explore_tadpoles` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): tadpoles swimming shallow water
image.alt.en: Tadpoles in water
image.alt.vi: Nòng nọc dưới nước
hint.en: Think of plants under the water.
hint.vi: Em nghĩ tới cây cỏ ở dưới nước nhé.
explanation_correct.en: Yes! Pond plants hide the tadpoles.
explanation_correct.vi: Đúng rồi! Cây cỏ dưới ao cho nòng nọc chỗ trốn.
explanation_wrong.en: The answer is the pond. It has hiding places.
explanation_wrong.vi: Đáp án là cái ao. Ao có chỗ để trốn.
> dựa trên ô Pond (`fact`: cây cỏ dưới ao cho nòng nọc chỗ trốn)
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #2 bài 4 · q3): câu cũ "Where does a starfish live?" (ý một, đã hỏi năm lần) đổi sang ý hai (nơi sống có chỗ trú ẩn), đưa từ core `habitat` vào câu hỏi. Giữ ô q3, `single_choice`, DOK 1 (nhớ lại `fact` ô "Pond"), cùng ba lựa chọn ảnh nơi sống (khoá giữ). Hình câu hỏi là đàn nòng nọc (vật được nói tới); app Explorer ẩn hình này khi mọi lựa chọn có hình. Đổi chữ: `prompt`, `hint`, hai `explanation`, `feedback` hai lựa chọn sai; `q3_pond` thành đáp án, `q3_sea` thành lựa chọn sai. Ý "sao biển sống ở biển" còn ở thẻ Chơi giỏ "Biển".
> Hai câu EN năm và bốn từ.

#### option q3_pond
correct: true
label.en: pond
label.vi: cái ao
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê

#### option q3_sea
correct: false
feedback.en: Tadpoles do not live in the salty sea.
feedback.vi: Nòng nọc không sống ở biển nước mặn.
label.en: sea
label.vi: biển
image.brief: Dùng lại hình `q4` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): coral reef underwater fish NOAA
image.alt.en: A coral reef under the sea
image.alt.vi: Rạn san hô dưới biển

#### option q3_forest
correct: false
feedback.en: A forest has trees, but tadpoles need water.
feedback.vi: Rừng có cây, nhưng nòng nọc cần nước.
label.en: forest
label.vi: khu rừng
image.brief: Dùng lại hình `w1_forest` ở bài `thoi-tiet-va-thien-tai/lu-lut-va-han-han`. Từ khoá tìm ảnh (EN): forest green canopy aerial
image.alt.en: A green forest
image.alt.vi: Khu rừng xanh

### q4
id: 61ece489-9b82-44cb-b60b-75b17751f8ec
format: single_choice
version: 2
dok: 2
> dựa trên ô Forest (câu chính "Monkeys and birds live in the forest.", `fact` về khỉ leo cây cao)
> SK-193 (22/12): câu cũ là lần thứ ba đáp án là ao.
prompt.en: A monkey climbs and eats leaves. Where does it live?
prompt.vi: Khỉ leo trèo và ăn lá. Khỉ sống ở đâu?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for a place with tall trees.
hint.vi: Em tìm nơi có cây cao nhé.
explanation_correct.en: Yes! The forest has trees and leaves.
explanation_correct.vi: Đúng rồi! Rừng có cây và có lá.
explanation_wrong.en: The answer is the forest. It has tall trees.
explanation_wrong.vi: Đáp án là khu rừng. Rừng có cây cao.

#### option q4_pond
correct: false
feedback.en: Frogs and fish live in the pond.
feedback.vi: Ếch và cá mới sống ở ao.
label.en: pond
label.vi: cái ao
image.brief: Dùng lại hình `q4_pond` ở bài `sinh-vat-song-o-dau/noi-song-cua-cay`. Từ khoá tìm ảnh (EN): pond
image.alt.en: Still water with green on top
image.alt.vi: Mặt nước lặng phủ màu xanh

#### option q4_forest
correct: true
label.en: forest
label.vi: khu rừng
image.brief: Dùng lại hình `q3_forest`. Từ khoá tìm ảnh (EN): green forest
image.alt.en: Many green and pink treetops
image.alt.vi: Màu xanh dày đặc nhìn từ trên cao

#### option q4_dunes
correct: false
feedback.en: Sand hills have no leaves to eat.
feedback.vi: Đồi cát không có lá để ăn.
label.en: sand hills
label.vi: đồi cát
image.brief: [ảnh] Đồi cát (ảnh đã có của câu này). Từ khoá tìm ảnh (EN): sand hills sunny
image.alt.en: Yellow hills under a blue sky
image.alt.vi: Những đồi vàng dưới trời nắng

### q5
id: 2bfaaf62-7067-4ccf-8bf5-1c1313c04b35
format: true_false
version: 1
dok: 2
prompt.en: A dolphin can live in a pond.
prompt.vi: Cá heo sống được ở ao.
image.brief: Dùng lại hình `tray_dolphin` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): dolphin jumping out of sea NOAA
image.alt.en: A dolphin jumping out of the sea
image.alt.vi: Cá heo nhảy lên khỏi mặt biển
answer: false
hint.en: Think how far a dolphin swims.
hint.vi: Em nghĩ xem cá heo bơi xa thế nào.
explanation_correct.en: A dolphin needs lots of room to swim.
explanation_correct.vi: Cá heo cần chỗ thật rộng để bơi.
explanation_wrong.en: This is false. A pond is too small.
explanation_wrong.vi: Câu này sai. Ao quá nhỏ cho cá heo.
feedback_true.en: A pond is too small for a dolphin.
feedback_true.vi: Cái ao quá nhỏ cho cá heo.
> dựa trên ô Sea (biển rộng; tên cá heo đã gặp ở thẻ Chơi của bài)
> DOK 2: ao có nước, cá heo bơi, nhưng nơi sống phải đủ mọi thứ con vật cần (ở đây là chỗ rộng). [CẦN KIỂM] Phần lớn cá heo sống ở biển; vài loài sống ở sông lớn (cá heo Irrawaddy ở sông Mê Kông), nên câu không nói "cá heo chỉ sống ở biển".

### q6
id: 2e2634b3-0523-403a-af80-75e3527408a3
format: true_false
version: 1
dok: 2
misconception: habitat_is_a_home
prompt.en: A frog finds food in its pond.
prompt.vi: Ếch tìm được thức ăn ngay ở ao của nó.
image.brief: [ảnh] Một con ếch ngồi trên lá súng hoặc lá sen nổi trên mặt ao, ảnh ngang, thấy cả con và mặt nước xung quanh; không có con mồi trong miệng, không có côn trùng nổi bật, không có người, không có chữ. Từ khoá tìm ảnh (EN): frog sitting on lily pad pond
image.alt.en: A frog on a leaf in a pond
image.alt.vi: Con ếch ngồi trên lá giữa ao
answer: true
hint.en: Remember what the pond gives tadpoles.
hint.vi: Em nhớ lại cái ao cho nòng nọc những gì nhé.
explanation_correct.en: Yes! A habitat gives food and hiding places.
explanation_correct.vi: Đúng rồi! Nơi sống cho con vật thức ăn và chỗ trốn.
explanation_wrong.en: This is true. A pond has food for frogs.
explanation_wrong.vi: Câu này đúng. Ở ao có thức ăn cho ếch.
feedback_false.en: A pond gives a frog food and water.
feedback_false.vi: Ao cho ếch thức ăn và nước.
> dựa trên ô Pond (`fact`: cây cỏ dưới ao cho nòng nọc chỗ trốn và là thức ăn; ý chính 2 của bài)
> Câu misconception (`habitat_is_a_home`): bé nghĩ "nơi sống chỉ là chỗ ngủ" sẽ chạm ngón cái xuống. DOK 2: áp ý "nơi sống cho thức ăn, nước, chỗ trốn" vào ếch và ao. Ảnh không thấy ếch đang bắt mồi (không làm bằng chứng).
> Chỉ nói "ao có thức ăn cho ếch", không nói ếch ăn con gì (rà chữ tester 14/11 n2: *Chuỗi thức ăn* bài hai dạy "Ếch ăn châu chấu"). Hình gốc, dùng lại ở từ `pond`.
> Gợi ý đổi 25/11 theo tester lô 1 (góp ý): bản trước "Remember what the pond gives a frog." · "Em nhớ lại cái ao cho ếch những gì nhé." Từ chốt nguồn 25/11 `fact` ô Pond nói nòng nọc (ếch con), nên gợi ý trỏ đúng câu bé vừa nghe; bé nối từ nòng nọc sang ếch. Cần sinh lại hai clip `hint`.

## Từ vựng

### habitat
id: d3f46e49-4151-4824-b9fd-9f9f070ba87d
tier: core
term.en: habitat
term.vi: nơi sống
example.en: A pond is a habitat for frogs.
example.vi: Cái ao là nơi sống của ếch.
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê

### pond
id: 171ba89a-187f-404d-9299-505b587f8694
tier: core
term.en: pond
term.vi: cái ao
example.en: Fish and frogs live in the pond.
example.vi: Cá và ếch sống trong ao.
image.brief: Dùng lại hình `q6`. Từ khoá tìm ảnh (EN): frog sitting on lily pad pond
image.alt.en: A frog on a leaf in a pond
image.alt.vi: Con ếch ngồi trên lá giữa ao

### forest
id: 396f64be-0d1e-4c12-b185-238dd4a05238
tier: core
term.en: forest
term.vi: rừng
example.en: Doucs live in the forest.
example.vi: Voọc sống trong rừng.
image.brief: Dùng lại hình `w1_forest` ở bài `thoi-tiet-va-thien-tai/lu-lut-va-han-han`. Từ khoá tìm ảnh (EN): forest green canopy aerial
image.alt.en: A green forest
image.alt.vi: Khu rừng xanh

### mangrove
id: 57c7d682-e3dd-4e3a-b0c7-1d0e32d21173
tier: extra
term.en: mangrove
term.vi: rừng ngập mặn
example.en: Mangrove trees grow in salty mud.
example.vi: Cây rừng ngập mặn mọc trong bùn nước mặn.
image.brief: Dùng lại hình `explore_mangrove`. Từ khoá tìm ảnh (EN): mangrove forest roots mud Vietnam
image.alt.en: Mangrove trees in the mud
image.alt.vi: Rừng cây đước trên bùn

### mudskipper
id: 92122672-7562-4b5c-8389-423567bc0d1d
tier: extra
term.en: mudskipper
term.vi: cá thòi lòi
example.en: A mudskipper hops on the mud.
example.vi: Cá thòi lòi nhảy trên bùn.
image.brief: [ảnh] Một con cá thòi lòi nằm trên bãi bùn ướt, nhìn ngang, thấy rõ đôi mắt lồi trên đỉnh đầu và vây ngực; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): mudskipper on mud Periophthalmus
image.alt.en: A mudskipper on the mud
image.alt.vi: Con cá thòi lòi trên bùn
> Hình gốc, thẻ thưởng dùng lại.

## Thưởng

### mudskipper_card
id: 890d8607-a66c-4882-814e-e2de4598bdc3
set: living_things
rarity: rare
name.en: Mudskipper
name.vi: Cá thòi lòi
tag.en: A fish that hops on mud
tag.vi: Cá biết nhảy trên bùn
fact.en: This fish uses its fins to hop.
fact.vi: Cá thòi lòi dùng vây để nhảy trên bùn.
image.brief: Dùng lại hình `mudskipper`. Từ khoá tìm ảnh (EN): mudskipper on mud Periophthalmus
image.alt.en: A mudskipper on the mud
image.alt.vi: Con cá thòi lòi trên bùn
> [CẦN KIỂM] Cá thòi lòi chống vây ngực để bò, nhảy trên bùn; có ở bãi bùn ven biển, rừng ngập mặn miền Nam.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, q4, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật. Cảnh nơi sống là ảnh ngang rộng, hợp thẻ ba lựa chọn 5:2.
- **Ảnh cần tìm (bốn):** rừng đước lúc nước ròng (Học); đồi cát (q4); ếch ngồi trên lá súng giữa ao (q6, từ `pond`); cá thòi lòi trên bùn (từ, thẻ).
- **Ảnh khó:** ảnh rừng ngập mặn Việt Nam có giấy phép, không có thuyền du lịch, biển chữ; cá thòi lòi thấy rõ cả con.
- **Dùng lại:** bài ba (`explore_alive`; `explore_dead` lá khô, gốc từ 29/11 thay `tray_dry_leaf` của *Đá và đất* đã bỏ); chủ đề *Gọi tên và nhóm động vật* (`w1`, `q1` ao làng, `explore_fish`, `tray_perch`, `explore_wild`, `q6_dragonfly`, `explore_spiders`, `tray_dolphin`, `explore_spiny`); *Khủng long* (`q4_frog`); *Hô hấp* (`w1_balloon`, `q4` rạn san hô); *Bề mặt Trái Đất* (`tray_forest`).
- **Màu:** Học: ao `cham`, rừng `gi_dong`, biển `vang_hoe`, rừng ngập mặn `nau_dat`. Giỏ: rừng `gi_dong`, ao `cham`, biển `vang_hoe` (cùng màu ô Học).
- **Màn giỏ (SK-071 bước 2):** ba ảnh giỏ là ảnh cảnh, không có con vật nào của thẻ: "Forest" là rừng A-ma-dôn nhìn từ trên cao (thẻ: voọc); "Pond" là hoa sen trên mặt ao (thẻ: ếch, cá chép); "Sea" là rạn san hô của ô Học (thẻ: sao biển, cá heo). Ảnh giỏ khung vuông `tray_item`: rừng phải là tán cây xanh kín gần hết khung, sông chỉ là vệt nhỏ; hoa sen phải thấy mặt nước ao quanh hoa. Nếu khung vuông của ảnh A-ma-dôn thấy sông rõ quá, tìm ảnh mới: [ảnh] Tán rừng nhiệt đới xanh kín nhìn từ trên cao hoặc từ dưới tán, không thấy sông, hồ, đường, nhà, người, chữ; ảnh thật miễn phí cho phép thương mại (CC0, PD, CC BY), không ảnh AI. Từ khoá tìm ảnh (EN): tropical forest canopy green.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `ho-hap/q4` rạn san hô | ô Học "Sea", q3_sea, giỏ "Sea" | 3 |
  | `noi-song-tren-trai-dat/explore_amazon` rừng A-ma-dôn | giỏ "Forest" | 1 |
  | `w1_lotus` hoa sen trên mặt ao | giỏ "Pond" | 1 |
  | `explore_wild` voọc | thẻ, q1_douc, q2 | 3 |
  | `explore_spiny` sao biển | thẻ, q1_starfish, hình câu q3 | 3 |
  | `q4_frog` ếch nhìn thẳng | thẻ, q1_frog | 2 |
  | `explore_fish` cá chép | thẻ, hình câu q4 | 2 |
  | `tray_dolphin` cá heo | thẻ, q5 | 2 |
  | `q1` ao làng, `tray_forest` rừng (không dùng ở giỏ) | ô Học, q3, q4, một từ | 4 mỗi ảnh (quá luật 7 từ trước; SK-077) |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (habitat, pond, forest). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_forest`, `tray_pond`, `tray_sea`, theo thứ tự mở), năm thẻ (một, hai, hai), không món bẫy. Khởi động `single_choice` (w1, w3; hai lựa chọn), `true_false` (w2 Sai). Quiz `single_choice` (q1, q3, q4), `true_false` (q2 Đúng, q5 Sai, q6 Đúng). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`habitat_is_a_home`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Forest" mở; chạm Con voọc → giỏ đóng, giỏ "Pond" mở; chạm Cá heo → thẻ về kệ, đọc `feedback` ("It is very big. Where can it swim?"); chạm Con ếch, Cá chép → giỏ đóng, giỏ "Sea" mở; chạm Sao biển, Cá heo → `done` và mũi tên sang Quiz.
- **Từ EN có thể ngoài Starters/Movers:** habitat, pond, forest, mangrove, mudskipper, amphibian, insect, douc, coral, salty, hiding places.
