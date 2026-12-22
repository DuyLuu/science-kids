---
id: f8d6eae8-494f-4f54-938f-2f02a7e54b36
topic: goi-ten-va-nhom-dong-vat
slug: con-vat-nuoi-trong-nha
order: 1
stage: opener
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Naming and grouping familiar animals
vi: Những con vật quen thuộc
> Giữ đúng tên ở `content/syllabus.json` (`naming-and-grouping-animals`, bài số một).
> SK-071 đợt 4 (27/11, nháp AI): tên VI cũ "Con vật nuôi trong nhà" không cùng nghĩa với tên EN (tester). Đổi VI thành "Những con vật quen thuộc" cho khớp "familiar animals"; giữ tên EN theo lesson Oak. Bỏ vế "gọi tên và xếp nhóm" như các bài hai đến bốn (VI là tên nhóm con vật). Bài có thú cưng, vật nuôi trong chuồng và động vật hoang dã, nên không gọi là "con vật nuôi trong nhà". `slug` giữ nguyên. Phiên chính sửa `content/syllabus.json` cùng chữ.

## Mục tiêu
en: I can sort pets and wild animals.
vi: Em xếp nhóm được thú cưng và động vật hoang dã.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi lại lô E1 Explorer, ticket SK-161, ngày 10/12/2026 (content-editor S, bậc ghi ở dòng K1–K16 dưới Ý chính). Ticket gốc SK-041, ngày 12/11/2026.
> Bài mở màn (`opener`) của chủ đề Explorer đầu tiên. Sửa `pets_have_four_legs` ở ô Học "Pets", phần Chơi và câu q6 (gắn key).

## Ý chính
1.en: A pet lives with us at home.
1.vi: Thú cưng sống cùng nhà với mình.
2.en: Wild animals live free and find food.
2.vi: Động vật hoang dã sống tự do và tự tìm thức ăn.
3.en: All animals move and eat to live.
3.vi: Con vật nào cũng tự di chuyển và ăn để sống.
> Từ cụ thể tới trừu tượng: thú cưng bé thấy ở nhà, rồi con vật sống xa người, rồi ý chung "con vật là gì".
> K1–K16 (SK-161, 10/12): bậc **sửa tại chỗ** (trước trượt K5 chưa có câu trục, K10 chưa có dòng `> dựa trên ô`, K12 ba gợi ý là câu hỏi diễn lại câu hỏi (q2, q3, q5), K13 vài giải thích chép câu hỏi hay hai câu lý do (w2, q1, q4, q5, q6), K14 "wings" ở w2 nói khi ảnh trâu không có cánh) → sau 0/16 (tự soát, chưa chạy máy). **Vòng 2 (10/12): K14 = 2 (pets, wild animals; tester tính tay "wild animal"; nhãn ô "Farm animals" đổi thành "Animals in the yard" và bỏ từ vựng `farm_animal`); K10 q4 đổi `fact` ô Pets.** (Vòng 1: wings, fins là tên thấy được có hình: wings ở thẻ vẹt, fins ở thẻ cá vàng). K1 đạt: ô đầu là gà mẹ và gà con quen mắt, câu chính nói điều bé thấy (đi, tìm ăn), không giải nghĩa thuật ngữ. K5 mạch kể từ con vật chung tới ba nhóm, ba ô nhóm cùng khuôn "sống ... (cùng nhà, trong chuồng, tự do)". K6: câu chính + `fact` 13, 14, 15, 15 từ; K15 "Animals move and find food." là một ý (cách con vật sống). K16 0 số. Không đổi khoá ảnh (`w1` 151 chỗ mượn, `w1_lotus`, `w1_hat`, `q4`, `q2_douc`, `explore_*`, `tray_*` bị chủ đề khác mượn), không đổi đáp án hay lựa chọn nên không bump `version`.

## Khởi động

> Hai câu kiến thức nền (`prior_knowledge`), vì đây là bài đầu của nhóm Explorer. Cả hai câu chỉ cần nhìn hình và nghe câu hỏi.

### w1
id: 010c8ae6-f174-4d0d-8d29-a67a535ce67e
format: single_choice
version: 1
dok: 1
recall_from.kind: prior_knowledge
recall_from.note.en: Prior knowledge: children see animals every day.
recall_from.note.vi: Kiến thức nền: bé thấy con vật quanh mình mỗi ngày.
prompt.en: Which one is an animal?
prompt.vi: Đâu là con vật?
image.brief: [ảnh] Một hàng rào tre đứng trước khu vườn cây xanh (ảnh vườn thực vật, không phải Việt Nam), nắng sáng; không có con vật, không có hoa nổi bật, không có nón, không có người, không có chữ. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
> Theo hình designer chọn (SK-041, designer 12/11): hàng rào tre trước vườn thực vật; brief và `alt` sửa theo, mọi chỗ dùng lại sửa `alt` theo.
hint.en: Look for legs and eyes.
hint.vi: Em tìm thứ có chân và có mắt nhé.
explanation_correct.en: Yes! A duck walks, swims and eats.
explanation_correct.vi: Đúng rồi! Vịt biết đi, biết bơi và tự kiếm ăn.
explanation_wrong.en: The answer is the duck. It can walk.
explanation_wrong.vi: Đáp án là con vịt. Vịt tự đi được.
> ôn bài kiến thức nền (bài mở đầu, không có bài trước), ô Animals ở bài này (con vật tự đi và tự tìm ăn).
> Hình câu hỏi là hình gốc của chủ đề (vườn trung tính), dùng lại ở nhiều câu bài sau (bảng Hình dùng chung ở `_topic.md`).
> Hoa sen là vật sống nhưng không phải con vật; bé có thể phân vân. Gợi ý chỉ vào điều nhìn thấy (chân, mắt), không gọi tên lựa chọn.

#### option w1_lotus
correct: false
feedback.en: A lotus is a flower, not an animal.
feedback.vi: Hoa sen là một bông hoa, không phải con vật.
label.en: lotus flower
label.vi: bông hoa sen
image.brief: [ảnh] Một bông sen hồng nở trên mặt ao, lá sen xanh xung quanh, chụp ngang; bông hoa chiếm phần lớn khung; không có người, không có chữ. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao

#### option w1_duck
correct: true
label.en: duck
label.vi: con vịt
image.brief: [ảnh] Một con vịt nhà đứng trên bờ đá có cỏ, nhìn ngang, thấy cả con và hai chân; không thấy ao; không có người, không có chữ. Cùng cỡ trong khung như hai hình kia. Từ khoá tìm ảnh (EN): duck standing pond bank
image.alt.en: A duck standing on the grass
image.alt.vi: Con vịt đứng trên bãi cỏ
> Hình gốc, dùng lại ở bài ba (ô Học "Birds", giỏ "Bird" từ SK-071 đợt 4), bài bốn, năm (q1, q5; thẻ Chơi `arrange_duck` từ SK-114, trước đó giỏ "Two legs"), sáu.

#### option w1_hat
correct: false
feedback.en: Hats cannot walk or eat.
feedback.vi: Nón lá không tự đi, không tự ăn được.
label.en: conical hats
label.vi: nón lá
image.brief: [ảnh] Nhiều chiếc nón lá treo thành hàng trên dây đỏ, chóp nhọn, nền tối; không có người, không có chữ, không có hình vẽ trên nón. Ảnh ngang (khung ba lựa chọn 5:2). Từ khoá tìm ảnh (EN): Vietnamese conical hat non la
image.alt.en: Conical hats hanging in rows
image.alt.vi: Những chiếc nón lá treo thành hàng
> SK-054 (đợt 4): `alt` cũ "A conical hat" · "Chiếc nón lá" trùng hoặc gần trùng `label`, nên VoiceOver không nói thêm gì về hình. `alt` mới tả hình (chóp nhọn). Các chỗ "Dùng lại hình `w1_hat`" ở chủ đề khác chưa đổi (ghi ở SK-054).
> SK-114 vòng 3 (content-editor 01/12, nháp AI; pm chốt vòng 2 điểm b): ảnh thật của mục `w1.w1_hat` là "Nón lá đồ chơi" (Commons), cắt 5:2 thấy khoảng mười hai chiếc nón treo trên dây đỏ (content-editor mở ảnh trong `content/.images/`). Brief, `alt`, nhãn và `feedback` đổi sang số nhiều cho khớp, như `tray_hat` ở *Thời tiết và các mùa* (F3). Nhãn VI bỏ "chiếc" ("nón lá" đúng cả số ít lẫn số nhiều). Câu hỏi "Which one is an animal?" vẫn ổn: bé chọn một thẻ, thẻ nón là một nhóm đồ vật.

### w2
id: 1d08585d-1021-4467-a983-568d90a51ab7
format: true_false
version: 1
dok: 1
recall_from.kind: prior_knowledge
recall_from.note.en: Prior knowledge: children know which animals fly.
recall_from.note.vi: Kiến thức nền: bé biết con vật nào biết bay.
prompt.en: A buffalo can fly.
prompt.vi: Con trâu biết bay.
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A buffalo drinking at a stream
image.alt.vi: Con trâu uống nước bên suối
answer: false
hint.en: Look at its legs and back.
hint.vi: Em nhìn chân và lưng con trâu nhé.
explanation_correct.en: A buffalo walks on its legs.
explanation_correct.vi: Trâu đi bằng chân của nó.
explanation_wrong.en: This is false. A buffalo walks on its legs.
explanation_wrong.vi: Câu này sai. Trâu đi bằng chân của nó.
feedback_true.en: A buffalo walks. It stays on the ground.
feedback_true.vi: Con trâu đi trên mặt đất.
> ôn bài kiến thức nền (bài mở đầu, không có bài trước), ô Animals ở bài này (con vật tự đi lại).
> SK-161 (S, 10/12): bỏ "wings" ở giải thích và `feedback_true` (ảnh trâu không có cánh, K14 tên thấy được phải có hình) và bỏ "cannot fly" lặp câu hỏi (K13); lý do nay là dấu hiệu thấy được (chân). Chỉ đổi chữ giải thích, không bump `version`.
> Câu dễ có chủ ý, để bé làm quen hai biểu tượng ngón cái chỉ lên, ngón cái chỉ xuống ngay ở bài đầu. Đáp án Sai, nên giải thích khi đúng không mở đầu bằng "Yes!". `alt` dùng bản "A buffalo drinking at a stream" · "Con trâu uống nước bên suối" như mọi chỗ dùng lại hình này trong chủ đề (SK-054 đợt 4: bản cũ "A water buffalo" · "Con trâu" có `alt.vi` trùng nhãn "con trâu" ở bài hai w2, bài sáu q3; đổi cả chủ đề cho đồng bộ).
> Không có `labels`: Explorer hiện hai biểu tượng, không có chữ (luật Explorer số 5).

## Học

> Câu hỏi trục: Which animals live with us, and which live free? · Con vật nào sống cùng mình, con vật nào sống tự do?

> Bốn ô, từ cụ thể tới trừu tượng hơn: con vật nói chung (ý chính ba, bé thấy hằng ngày), thú cưng (ý chính một), vật nuôi trong chuồng (bản địa hoá: trâu, gà không phải thú cưng), động vật hoang dã (ý chính hai). Ô "Pets" có cá vàng và vẹt để sửa `pets_have_four_legs`.
> Ô "Farm animals" là phần thêm so với sườn: bé Việt Nam thấy trâu, gà, vịt quanh nhà, dễ gộp vào thú cưng hoặc thấy không thuộc nhóm nào. Quiz không hỏi nhóm này để khỏi rối; bài hai ôn ở Khởi động w2.
> SK-070 lô 1 (25/11, nháp AI; sửa sau khi xác nhận không phiên SK-071 nào đang sửa file này): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Misconception `pets_have_four_legs` (câu q6) trước dựa vào ví dụ hai, ba ô "Pets" (cá vàng, vẹt): nay `fact` ô "Pets" nói mình cho cá cảnh, chim cảnh ăn (cũng đỡ câu q3 "Pets find their own food."). Ý chính hai (động vật hoang dã tự tìm thức ăn) trước chỉ ở ví dụ ba ô "Wild animals": nay ở `fact` ô đó. Không dựa vào khay Chơi (SK-071 sẽ đổi). Bảng hệ quả ở SK-070 mục "Content-editor lô 1".

### explore
id: 3c413dc8-4429-40a0-a82e-f46129668ac0
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_animals
label.en: Animals
label.vi: Con vật
color: gi_dong
sentence.en: Animals move and find food.
sentence.vi: Con vật tự di chuyển và tự tìm thức ăn.
fact.en: A hen clucks to call chicks to food.
fact.vi: Gà mẹ kêu cục cục để gọi gà con tới ăn.
> Đã kiểm SK-111 (Extension Foundation Poultry, Maryland Extension) Gà mái mẹ có tiếng kêu riêng gọi gà con tới chỗ có thức ăn. Nguồn (đã mở 25/11): Extension Foundation (Poultry), "Vocalization of chickens in small and backyard poultry flocks", https://poultry.extension.org/articles/poultry-behavior/vocalization-of-chickens-in-small-and-backyard-poultry-flocks/ ("a hen has special vocalizations to lead chicks to food and waits until they are present before eating the food."); phụ: University of Maryland Extension, FS-1177, https://extension.umd.edu/resource/relationships-between-chicken-vocalizations-and-health-behavior-and-welfare-fs-1177 ("Mother hens are known to make 'food calls'…").
> Ảnh gà mẹ và gà con bới đất tìm ăn: câu khớp ảnh. Ảnh này dùng ở ba ô Học; `fact` mỗi ô khác nhau (*Sinh vật sống ở đâu?* bài một: gà con biết đi ngay ngày đầu; bài sáu ở đây: gà nuốt sỏi).
image.brief: [ảnh] Một con gà mái mẹ cùng đàn gà con lông vàng đang bới đất tìm ăn trong sân đất ở làng quê, chụp ngang tầm thấp; không có người, không có chữ. Từ khoá tìm ảnh (EN): hen with chicks pecking yard
image.alt.en: A hen and chicks looking for food
image.alt.vi: Gà mẹ và gà con tìm thức ăn
examples.1.en: a duck swims
examples.1.vi: con vịt bơi
examples.2.en: a bird flies
examples.2.vi: con chim bay
examples.3.en: a dog runs
examples.3.vi: con chó chạy
examples.4.en: a hen pecks for food
examples.4.vi: con gà mổ thức ăn
> Hình gốc, dùng lại ở từ `animal` và ô Học "Different food" bài sáu.

#### group explore_pets
label.en: Pets
label.vi: Thú cưng
color: vang_hoe
sentence.en: A pet lives with us at home.
sentence.vi: Thú cưng sống cùng nhà với mình.
fact.en: We feed kittens fish. Fish can be pets.
fact.vi: Mình cho mèo con ăn cá. Cá cũng có thể là thú cưng.
> SK-161 vòng 2 (S, 10/12): `fact` cũ "We feed pet fish and birds, too." · "Mình cũng cho cá cảnh và chim cảnh ăn nữa." đổi để câu q4 (mèo con ăn được gì; đáp án cá nhỏ) có dấu hiệu ngay trong chữ ô (K10, L4: trước "mèo thích ăn cá" không nằm ở ô nào). Vẫn đỡ câu q3 ("Pets find their own food.": mình cho ăn) và q6 (cá có thể là thú cưng; thẻ Chơi cá vàng, vẹt cũng ở đây). Mất ý "chim cảnh" ở `fact`: ý đó còn ở thẻ Chơi vẹt yến phụng và từ `pet` (ví dụ vẹt). "Mèo ăn cá" là kiến thức phổ thông, không số liệu. Chữ in mười bốn từ (câu chính bảy, `fact` bảy).
> [CẦN KIỂM] Cá cảnh, chim cảnh là thú cưng; người nuôi cho chúng ăn. **Nguồn đỡ một phần** (đã mở 25/11): RSPCA, "Fish", https://www.rspca.org.uk/adviceandwelfare/pets/fish ("Fish need feeding regularly…"); RSPCA, "Birds" và "Bird diet", https://www.rspca.org.uk/adviceandwelfare/pets/birds · https://www.rspca.org.uk/adviceandwelfare/pets/birds/diet (chỉ có mục "the right food for your bird", nói về vẹt, không có câu nói thẳng người cho chim ăn). Câu nói việc chăm sóc thú cưng, phần chim là suy ra từ mục thức ăn. SK-111 giữ cờ: nguồn đỡ một phần (phần chim cảnh chỉ suy ra).
> `fact` mang ý của ví dụ hai, ba, bốn (cá vàng, vẹt; "we feed them"): câu q6 (`pets_have_four_legs`, cá vàng là thú cưng), câu q3 ("Pets find their own food.", Sai), câu w1 bài hai ("A goldfish can be a pet.") và câu w2 bài một *Chuỗi thức ăn* ("People feed a pet goldfish.") cần (ngoại lệ luật 4). Câu nói "cá cảnh", không nói "cá vàng", để câu q6 vẫn phải nối cá vàng với cá cảnh. Luật 7: ảnh con chó, không thấy cá, chim.
image.brief: [ảnh] Một con chó lông trắng đốm nâu nằm trên sàn gạch trong nhà, nhìn ngang, thấy cả con; không có vòng cổ có chữ hay thẻ đeo, không có người, không có chữ. Từ khoá tìm ảnh (EN): yellow dog lying porch Vietnam
image.alt.en: A dog lying on the floor
image.alt.vi: Chú chó nằm trên sàn nhà
examples.1.en: a dog or a cat
examples.1.vi: con chó, con mèo
examples.2.en: a goldfish in a tank
examples.2.vi: cá vàng trong bể
examples.3.en: a parakeet
examples.3.vi: con vẹt yến phụng
examples.4.en: we feed them and keep them clean
examples.4.vi: mình cho chúng ăn và giữ chúng sạch sẽ
> Ví dụ hai và ba là thú cưng không có bốn chân (`pets_have_four_legs`). Ví dụ bốn là cách chăm sóc, nối câu q3. Từ SK-070 lô 1 app không đọc ví dụ; ba ý này ở `fact` của ô.
> Hình gốc, dùng lại ở thẻ Chơi `tray_dog`, lựa chọn q5_dog, và bài năm (q1_dog; giỏ "Four legs" 28/11 tới 01/12, bỏ ở SK-114). Từ 27/11 (SK-077 phần C) câu q3 dùng ảnh mèo con, từ `pet` dùng ảnh vẹt: ảnh này còn ba chỗ trong bài.

#### group explore_farm
label.en: Animals in the yard
label.vi: Vật nuôi trong chuồng
> SK-161 vòng 2 (S, 10/12, L7): nhãn cũ "Farm animals" (hai từ, máy tính là thẻ từ) cộng "pets", "wild animals" làm K14 gn/01 thành 3 (tester, pm chốt). Nhãn nay bốn từ (thẻ câu, không phải thuật ngữ); bỏ khối Từ vựng `farm_animal`. Câu chính ô vẫn nói "Farm animals live in a shed or yard." (chữ thường, không in đậm). Nhãn VI giữ. Chỗ khác gọi ô này bằng nhãn cũ đã đổi theo (gn/02 w2); thẻ Chơi, nhóm của bài khác tên "Farm animal" là nhãn riêng của họ, không đụng.
color: nau_dat
sentence.en: Farm animals live in a shed or yard.
sentence.vi: Vật nuôi trong chuồng sống ở chuồng hay ngoài sân.
fact.en: Buffaloes love to cool off in mud.
fact.vi: Trâu rất thích đầm mình trong bùn cho mát.
> Đã kiểm SK-111 (Animal Diversity Web) Trâu nước hay đầm mình trong bùn cho mát. Nguồn (đã mở 25/11): Animal Diversity Web, "Bubalus bubalis", https://animaldiversity.org/accounts/Bubalus_bubalis/ ("Thus, water buffalo are known for wallowing in mud." · "Wallowing in mud helps to cool the animal…").
> Chữ in mười lăm từ (câu chính tám, `fact` bảy). Không trùng `fact` thẻ trâu ở bài sáu ("A buffalo chews its food again and again."). Luật 7: ảnh trâu uống nước bên suối, không thấy bùn.
image.brief: Dùng lại hình `w1_buffalo` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): water buffalo drinking stream horns
image.alt.en: A buffalo drinking at a stream
image.alt.vi: Con trâu uống nước bên suối
examples.1.en: buffaloes help on the rice field
examples.1.vi: trâu giúp cày ruộng
examples.2.en: hens give us eggs
examples.2.vi: gà cho mình trứng
examples.3.en: ducks and pigs
examples.3.vi: vịt và lợn
examples.4.en: people look after them
examples.4.vi: người chăm sóc chúng
> Tên nhóm VI "Vật nuôi trong chuồng", không viết "Vật nuôi" trơn (bảng Tên gọi ở `_topic.md`). Không nói chuyện nuôi để lấy thịt (mục An toàn).
> Câu w2 ở trên cũng dùng ảnh trâu này; bé gặp trâu hai lần ở bài đầu, không sao, vì câu w2 hỏi chuyện bay, không hỏi nhóm.

#### group explore_wild
label.en: Wild animals
label.vi: Động vật hoang dã
color: cham
sentence.en: Wild animals live free, far from homes.
sentence.vi: Động vật hoang dã sống tự do, xa nhà của người.
fact.en: Wild animals, like doucs, find their own food.
fact.vi: Con vật hoang dã, như voọc, tự tìm lấy thức ăn.
> SK-164 (P, 11/12): `fact` cũ "A douc finds all its food by itself." chỉ nói voọc; cò (đáp án q5) không có dấu hiệu "tự tìm thức ăn, sống tự do" ở ô Học nào (K10). Vòng 2 (K3 tester): bản vòng 1 nói "egrets" trên ảnh voọc (tên không có hình); nay `fact` nói điều chung thấy được qua con voọc trong ảnh: "Wild animals, like doucs, find their own food." (tám từ EN; phiên chính rút từ chín từ sau dev A2). Cò ở q5 là chỗ áp dụng: bé tự nhận cò là con vật hoang dã (câu chính "live free, far from homes"), loại hai thú cưng được người cho ăn (ô Pets) — DOK 2. version giữ 1 (SK-164): ô Học đổi lời, không đổi điều hỏi q5.
> Đã kiểm SK-111 (Animal Diversity Web) Voọc hoang dã tự kiếm lá trên cây; không ai cho ăn. Nguồn (đã mở 25/11): Animal Diversity Web, "Pygathrix nemaeus", https://animaldiversity.org/accounts/Pygathrix_nemaeus/ ("Douc langurs eat mainly leaves…" · "Doucs are very particular when foraging for food."). "By itself" là cách nói cho bé của ý tự kiếm ăn (foraging).
> `fact` mang ý chính hai ("Wild animals live free and find food.", trước chỉ ở ví dụ ba "they find their own food") nói cụ thể bằng con voọc trong ảnh (ngoại lệ hai của luật 4). Câu w2 bài một *Sinh vật sống ở đâu?* ("Wild animals find their own food.") và câu w2 bài một *Những nơi sống trên Trái Đất* cần. Câu q5 (cò tự tìm thức ăn) vẫn là DOK 2: bé loại hai thú cưng được người cho ăn (`fact` ô "Pets") và nhận ra cò là con vật hoang dã. Không trùng `fact` thẻ voọc (chân như đôi tất đỏ).
image.brief: [ảnh] Một con voọc chà vá chân nâu ngồi trên cành cây trong rừng, thấy cả con, rõ mặt xám, chân nâu đỏ; không có người, không có biển, không có chữ, không thấy chuồng. Ưu tiên ảnh chụp ở Sơn Trà, Đà Nẵng. Từ khoá tìm ảnh (EN): red-shanked douc langur tree
image.alt.en: A douc in a tree
image.alt.vi: Con voọc trên cây
examples.1.en: monkeys in the forest
examples.1.vi: voọc, khỉ trong rừng
examples.2.en: egrets in the rice field
examples.2.vi: cò ngoài đồng lúa
examples.3.en: they find their own food
examples.3.vi: chúng tự tìm thức ăn
examples.4.en: let them live free
examples.4.vi: để chúng sống tự do
> Ví dụ bốn là lời khuyên bé làm được: không bắt, không nuôi động vật hoang dã (nói bằng câu khẳng định). Voọc chà vá chân nâu là loài quý ở Việt Nam [CẦN KIỂM]; thẻ thưởng nói thêm.

### new_words
id: 1e4a56a1-b525-4e8d-b5b2-06411e51547b
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: animal, pet, wild_animal

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 1, 27/11, nháp AI): bé xếp bốn thú cưng vào ba giỏ theo cách di chuyển: biết đi (chó, mèo), biết bay (vẹt yến phụng), biết bơi (cá vàng). Thẻ sai không vào giỏ; xếp hết bốn thẻ là xong.
> Dùng ngay ô "Pets": bé tự đặt vẹt vào giỏ "Biết bay" và cá vàng vào giỏ "Biết bơi", nên thấy thú cưng không chỉ là con bốn chân (`pets_have_four_legs`). Ý này SK-072 làm yếu đi (khay chỉ cần đủ ba thú cưng); giỏ lấy lại trọn.
> **Bỏ ba món bẫy** (voọc, cò, cá sấu; nhóm "Not a pet"), theo Duy chốt 25/11 (SK-071 Quyết định 2). Ý "thú cưng hay động vật hoang dã" của bẫy cũ đã có ở Quiz: câu q2 (con nào là động vật hoang dã, đáp án voọc), q5 (con nào tự tìm thức ăn, đáp án cò), q6 (con nào làm thú cưng được, cá sấu và voọc là lựa chọn sai). Không cần đề xuất câu mới.
> Ảnh giỏ không lấy được từ ô Học: ô Học không có con biết bay, biết bơi; ảnh trâu của ô "Farm animals" khuất hai chân sau (designer 12/11, ghi ở bài năm), không hợp giỏ "Biết đi"; ảnh chó là thẻ. Ba ảnh giỏ dùng lại ảnh có sẵn của chủ đề, khác loài với cả bốn thẻ: trâu gặm cỏ (bài sáu, thấy đủ bốn chân), cò đang bay (đã có ở câu q5), cá heo nhảy khỏi mặt biển (bài hai). Cá heo bơi mà không phải cá, không giống cá vàng.
> **Thứ tự giỏ** (ghi 29/11 chiều, tester SK-071 "Lô nội dung 2" mục d; thứ tự không đổi): "Walks" mở trước: hai thẻ chó, mèo đi bằng bốn chân, thú cưng bé thấy hằng ngày, dễ nhận nhất. Rồi "Flies" (vẹt có cánh, thấy rõ), "Swims" cuối (cá vàng). Lúc giỏ "Walks" mở, bé chạm vẹt hay cá vàng thì thẻ về kệ: chính chỗ sửa `pets_have_four_legs`.

### tray
id: e5503496-dbcf-4470-8455-2d504a5d11ca
type: sort_into_groups
version: 1
prompt.en: Put each pet in its basket.
prompt.vi: Em xếp mỗi thú cưng vào đúng giỏ nhé.
messages.start.en: How does each pet move?
messages.start.vi: Mỗi con thú cưng di chuyển thế nào nhỉ?
messages.done.en: Great! Pets can walk, fly or swim.
messages.done.vi: Tuyệt! Thú cưng có con biết đi, có con biết bay, có con biết bơi.
> `prompt` sáu từ, `start` năm từ, `done` bảy từ. `done` giữ chữ `balanced` cũ (clip có sẵn, chỉ đổi khoá). `start` không nêu tên giỏ: giỏ có hình và tự đọc tên.
> Giỏ, thẻ và ý của bài: bảng ở SK-071 mục "Content-editor bước 1 (đợt 4)". Đây là bài thử chính của ios-dev (tiêu chí "Chơi trên iPhone 16", "Sai không vào giỏ", "Kéo"): khoá giỏ `tray_walk`, `tray_fly`, `tray_swim` và bốn thẻ chó, mèo, vẹt yến phụng, cá vàng đúng như tiêu chí.

#### group tray_walk
label.en: Walks
label.vi: Biết đi
color: gi_dong
image.brief: Dùng lại hình `explore_plants` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): water buffalo grazing grass field
image.alt.en: A buffalo eating grass
image.alt.vi: Con trâu gặm cỏ

#### group tray_fly
label.en: Flies
label.vi: Biết bay
color: vang_hoe
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ

#### group tray_swim
label.en: Swims
label.vi: Biết bơi
color: cham
image.brief: Dùng lại hình `tray_dolphin` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): dolphin jumping out of sea NOAA
image.alt.en: A dolphin jumping out of the sea
image.alt.vi: Cá heo nhảy lên khỏi mặt biển

#### item tray_dog
label.en: Dog
label.vi: Con chó
group: tray_walk
image.brief: Dùng lại hình `explore_pets`. Từ khoá tìm ảnh (EN): yellow dog lying porch Vietnam
image.alt.en: A dog lying on the floor
image.alt.vi: Chú chó nằm trên sàn nhà
feedback.en: Look at its legs and paws.
feedback.vi: Em nhìn chân và bàn chân của nó nhé.

#### item tray_cat
label.en: Cat
label.vi: Con mèo
group: tray_walk
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm
feedback.en: Look at its four soft paws.
feedback.vi: Em nhìn bốn bàn chân mềm của nó nhé.

#### item tray_parakeet
label.en: Parakeet
label.vi: Vẹt yến phụng
group: tray_fly
image.brief: [ảnh] Một con vẹt yến phụng lông xanh lá đậu trên thanh gỗ, nhìn ngang, thấy cả con; nền mờ trong nhà, có thể thấy vài nan lồng mờ phía sau; không có người, không có chữ, không có nhãn hiệu. Từ khoá tìm ảnh (EN): budgerigar perch cage green
image.alt.en: A parakeet on a perch
image.alt.vi: Con vẹt yến phụng đậu trên thanh gỗ
feedback.en: Look! Does it have wings?
feedback.vi: Em nhìn xem, nó có cánh không?
> Chọn vẹt nuôi (yến phụng), không chọn chim chào mào, chim sáo nhốt lồng: chim hoang dã bị bắt về nuôi là chuyện không nên khuyến khích.
> Hình gốc, dùng lại ở câu q5, từ `pet` bài này, bài hai (câu w2). Giỏ "Two legs" bài năm thôi dùng ảnh này từ 28/11 (chỉ thấy một bàn chân; đổi sang vịt `w1_duck`).

#### item tray_goldfish
label.en: Goldfish
label.vi: Cá vàng
group: tray_swim
image.brief: [ảnh] Một con cá vàng đuôi dài bơi trong bể kính có cây thuỷ sinh xanh, nhìn ngang, thấy cả con; không có người, không có nhãn hiệu, không có chữ. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể
feedback.en: Look at its fins and tail.
feedback.vi: Em nhìn vây và đuôi của nó nhé.
> Hình gốc, dùng lại ở câu q6 bài này và các bài hai, bốn, năm, tám.
> `feedback` mỗi thẻ năm hay sáu từ EN, chỉ chỗ cần nhìn (chân, cánh, vây), không gọi tên giỏ. VI dùng "nó" thay tên con vật, vì app vừa đọc tên thẻ.

## Quiz

> Hình tư duy: cluster (lộ trình ở `_topic.md`).
> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2 (Explorer 3·3·0). Hai format: `true_false` (q1, q3), `single_choice` (q2, q4, q5, q6; ba lựa chọn). Bài này không dùng `order_sequence`: ý của bài không có thứ tự tự nhiên.
> Mọi câu có hình ở câu hỏi; mọi lựa chọn có hình. Không câu nào hỏi tên hay chữ của lựa chọn (luật Explorer số 1).

### q1
id: 93491cc2-b68b-4bbd-a7f9-2d2626eb0a68
format: true_false
version: 2
dok: 1
> dựa trên ô Animals in the yard (`fact` "Buffaloes love to cool off in mud.")
> SK-193 (22/12): câu cũ ("A cat can be a pet.") quá hiển nhiên.
prompt.en: Buffaloes love to lie in mud.
prompt.vi: Trâu thích đầm mình trong bùn.
image.brief: Dùng lại hình `q1_buffalo` ở bài `chuoi-thuc-an/moi-loai-mot-vai`. Từ khoá tìm ảnh (EN): water buffalo
image.alt.en: A buffalo drinking at the muddy edge
image.alt.vi: Con trâu uống nước bên bờ bùn
answer: true
hint.en: Think of a very hot day.
hint.vi: Em nghĩ tới một ngày thật nóng nhé.
explanation_correct.en: Yes! Wet mud keeps a buffalo cool.
explanation_correct.vi: Đúng rồi! Bùn ướt giúp trâu mát người.
explanation_wrong.en: This is true. Mud keeps a buffalo cool.
explanation_wrong.vi: Câu này đúng. Bùn giúp trâu mát người.
feedback_false.en: Buffaloes get hot. Mud feels cool.
feedback_false.vi: Trâu dễ bị nóng. Bùn thì mát.

### q2
id: 60c4ef15-56a4-46a1-b5f7-4ba96eea643c
format: single_choice
version: 1
dok: 1
prompt.en: Which one is a wild animal?
prompt.vi: Con nào là động vật hoang dã?
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa
hint.en: Look for an animal far from homes.
hint.vi: Em tìm con vật sống xa nhà của người nhé.
explanation_correct.en: Yes! The douc lives free in the forest.
explanation_correct.vi: Đúng rồi! Con voọc sống tự do trong rừng.
explanation_wrong.en: The answer is the douc. It lives free.
explanation_wrong.vi: Đáp án là con voọc. Voọc sống tự do trong rừng.
> dựa trên ô Wild animals (sống tự do, xa nhà của người; con voọc trên cây).
> Đáp án là ảnh ô Học "Wild animals"; mèo là món Chơi, gà mái bé đã gặp ở nhà, nên đáp án không là hình duy nhất bé đã thấy hôm nay.
> Hình câu hỏi là cánh đồng trống, không có rừng (tránh gợi đáp án).

#### option q2_cat
correct: false
feedback.en: A cat often lives in our home.
feedback.vi: Mèo thường sống trong nhà cùng người.
label.en: cat
label.vi: con mèo
image.brief: Dùng lại hình `w3_cat` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): tabby cat on step side view
image.alt.en: A cat on a step
image.alt.vi: Con mèo trên bậc thềm

#### option q2_hen
correct: false
feedback.en: A hen lives in our yard.
feedback.vi: Gà mái sống ở sân, ở chuồng nhà mình.
label.en: hen
label.vi: con gà mái
image.brief: Dùng lại hình `w3_hen` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): brown hen standing farmyard side view
image.alt.en: A hen in a yard
image.alt.vi: Con gà mái trong sân

#### option q2_douc
correct: true
label.en: douc
label.vi: con voọc
image.brief: Dùng lại hình `explore_wild`. Từ khoá tìm ảnh (EN): red-shanked douc langur tree
image.alt.en: A douc in a tree
image.alt.vi: Con voọc trên cây

### q3
id: 22ef9f83-1ef8-4719-a09f-d2674a1802af
format: true_false
version: 1
dok: 1
prompt.en: Pets find their own food.
prompt.vi: Thú cưng tự đi tìm thức ăn.
image.brief: Dùng lại hình `q4`. Từ khoá tìm ảnh (EN): kitten sitting floor looking up
image.alt.en: A kitten looking up
image.alt.vi: Mèo con ngẩng đầu nhìn lên
> SK-077 phần C (đợt 4): hình đổi từ ảnh chó của ô "Pets" (ảnh đó dùng năm chỗ trong bài, tối đa ba) sang ảnh mèo con của câu q4. Mèo con cũng là thú cưng, không có bát ăn trong hình, nên không lộ đáp án. Ảnh mèo con hiện một lần trong lượt (hình câu q4 bị ẩn vì mọi lựa chọn có hình).
answer: false
hint.en: Remember the dog from the Pets picture.
hint.vi: Em nhớ chú chó ở hình Thú cưng nhé.
explanation_correct.en: We feed our pets every day.
explanation_correct.vi: Mình cho thú cưng ăn mỗi ngày.
explanation_wrong.en: This is false. People feed their pets.
explanation_wrong.vi: Câu này sai. Người cho thú cưng ăn.
feedback_true.en: People put food in a pet's bowl.
feedback_true.vi: Người đổ thức ăn vào bát cho thú cưng.
> dựa trên ô Pets (`fact` "We feed kittens fish.": mình cho thú cưng ăn) và ô Wild animals (voọc tự tìm thức ăn).
> Câu khẳng định, đáp án Sai (không viết câu phủ định, luật Explorer số 5). Hình là ảnh mèo con (đổi 27/11, ghi ở trên). Nối ví dụ bốn của ô "Pets" và ý chính hai (động vật hoang dã thì tự tìm thức ăn). Từ SK-070 lô 1 app không đọc ví dụ: hai ý này bé nghe ở `fact` ô "Pets" và ô "Wild animals".

### q4
id: ed329b1e-7036-4cd1-9836-1d4d727e4c0b
format: single_choice
version: 1
dok: 2
prompt.en: This kitten is hungry. What can it eat?
prompt.vi: Mèo con đang đói. Mèo con ăn được gì?
image.brief: [ảnh] Một con mèo con lông vằn ngồi trên khúc gỗ, nền cây xanh, ngẩng đầu nhìn lên, thấy cả con; không có bát, không có thức ăn trong hình, không có người, không có chữ. Từ khoá tìm ảnh (EN): kitten sitting floor looking up
image.alt.en: A kitten looking up
image.alt.vi: Mèo con ngẩng đầu nhìn lên
hint.en: Remember what we feed kittens.
hint.vi: Em nhớ mình cho mèo con ăn gì nhé.
explanation_correct.en: Yes! Cats like to eat fish.
explanation_correct.vi: Đúng rồi! Mèo thích ăn cá.
explanation_wrong.en: The answer is the small fish. Cats like to eat fish.
explanation_wrong.vi: Đáp án là cá nhỏ. Mèo thích ăn cá.
> dựa trên ô Pets (`fact` "We feed kittens fish."; vòng 2 SK-161 đổi `fact` để dấu hiệu nằm trong ô). Tên đáp án "cá nhỏ" nói ngay ở `fact` đó.
> DOK 2: áp dụng "mình chăm sóc thú cưng" vào việc chọn thức ăn. Hai câu EN bốn từ và bốn từ; cả màn dưới mười lăm từ.
> Bó cỏ và nải chuối là đồ ăn của con vật khác và của người, chuẩn bị cho bài sáu (con vật ăn khác nhau).
> Rà chữ tester 12/11 (N3, n4, n11): đáp án đổi từ "cơm trộn cá" sang "cá nhỏ". Mèo là loài ăn thịt; cơm trộn cá là thói quen nuôi, không phải lời khuyên nên dạy; gợi ý "mèo thích bắt con gì" nay khớp đáp án; ba nhãn cùng dạng. Bỏ dòng `[CẦN KIỂM]` về cơm trộn cá.
> Hình câu hỏi là hình gốc, dùng lại ở câu q3 bài này, bài hai q2 và q4, bài ba w1, bài bốn q3, bài năm w2 (SK-077 phần C, đợt 4).

#### option q4_fish
correct: true
label.en: small fish
label.vi: cá nhỏ
image.brief: [ảnh] Một đàn cá nhỏ còn sống bơi trong nước nông trong, chụp từ trên xuống hoặc ngang; không phải cá đã chết, không trong rổ, không có người, không có chữ. Cùng kiểu chụp từ trên xuống như hai hình kia. Từ khoá tìm ảnh (EN): small fish swimming shallow water
image.alt.en: Small fish in water
image.alt.vi: Cá nhỏ dưới nước
> Hình gốc (chuyển từ `q1_fish` bài sáu lên đây, rà chữ tester 12/11 N3), dùng lại ở bài sáu q1 và q6.

#### option q4_grass
correct: false
feedback.en: Grass is food for a buffalo.
feedback.vi: Cỏ là thức ăn của con trâu.
label.en: grass
label.vi: bó cỏ
image.brief: [ảnh] Một khay cỏ tươi xanh mọc dày trong hộp kính, chụp chéo từ trên xuống; không có con vật, không có người, không có chữ. Từ khoá tìm ảnh (EN): bundle fresh green grass
image.alt.en: Fresh green grass
image.alt.vi: Cỏ tươi
> Theo hình designer chọn (designer 12/11): khay cỏ, không phải bó cỏ; `alt` sửa theo. Nhãn "grass" · "bó cỏ" là chữ app đọc, giữ nguyên theo lệnh không đổi chữ trẻ nghe; người duyệt xem có nên đổi nhãn VI thành "cỏ tươi".
> Hình gốc, dùng lại ở bài sáu (q1, q6, từ `plant`).

#### option q4_banana
correct: false
feedback.en: Bananas are fruit for people and monkeys.
feedback.vi: Chuối là quả cho người và cho khỉ ăn.
label.en: bananas
label.vi: nải chuối
image.brief: [ảnh] Một nải chuối chín vàng đặt trên nền gỗ, chụp chéo từ trên xuống; không có nhãn dán, không có người, không có chữ. Từ khoá tìm ảnh (EN): bunch ripe bananas wooden table
image.alt.en: A bunch of bananas
image.alt.vi: Nải chuối chín
> Hình gốc, dùng lại ở bài sáu q6. Nhãn EN số nhiều "bananas" vì là cả nải; hai nhãn kia là danh từ không đếm được, cùng dạng "thứ để ăn".

### q5
id: ea58062f-dbd2-444f-a247-06bd52d15ea9
format: single_choice
version: 1
dok: 2
prompt.en: Which animal finds its own food?
prompt.vi: Con nào tự đi tìm thức ăn?
image.brief: Dùng lại hình `q3` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): village house yard Vietnam morning
image.alt.en: A yard in a village
image.alt.vi: Sân nhà ở làng quê
hint.en: Remember the douc from the Wild animals picture.
hint.vi: Em nhớ con voọc ở hình Động vật hoang dã nhé.
explanation_correct.en: Yes! An egret finds its own food.
explanation_correct.vi: Đúng rồi! Cò tự tìm thức ăn.
explanation_wrong.en: The answer is the egret. It finds its own food.
explanation_wrong.vi: Đáp án là con cò. Cò tự tìm thức ăn.
> dựa trên ô Wild animals (`fact` "Wild animals, like doucs, find their own food.", câu chính "Wild animals live free, far from homes.") và ô Pets (mình cho mèo con ăn cá). Cò là chỗ áp dụng; tên "cò" bé đã gặp ở giỏ Chơi "Flies" và thẻ Chơi `tray_egret`.
> version giữ 1 (SK-164): chỉ đổi chỗ dựa ở ô Học; cùng điều hỏi, đáp án, lựa chọn.
> DOK 2: dùng ý "động vật hoang dã tự tìm thức ăn" để phân loại. Cả ba ảnh bé đã gặp ở phần Chơi, không ảnh nào mới hay nổi bật.
> Hình câu hỏi là hình vẽ (sân nhà), lựa chọn là ảnh chụp: luật "một loại hình" áp cho các lựa chọn với nhau, như *Hô hấp* bài một q1.

#### option q5_parakeet
correct: false
feedback.en: A pet parakeet gets food from people.
feedback.vi: Vẹt nuôi được người cho ăn.
label.en: parakeet
label.vi: vẹt yến phụng
image.brief: Dùng lại hình `tray_parakeet`. Từ khoá tìm ảnh (EN): budgerigar perch cage green
image.alt.en: A parakeet on a perch
image.alt.vi: Con vẹt yến phụng đậu trên thanh gỗ

#### option q5_egret
correct: true
label.en: egret
label.vi: con cò
image.brief: Dùng lại hình `tray_egret` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): white egret flying over grass
image.alt.en: An egret flying over the grass
image.alt.vi: Con cò bay trên bãi cỏ

#### option q5_dog
correct: false
feedback.en: A pet dog eats from its bowl.
feedback.vi: Chó nuôi ăn trong bát người đổ cho.
label.en: dog
label.vi: con chó
image.brief: Dùng lại hình `explore_pets`. Từ khoá tìm ảnh (EN): yellow dog lying porch Vietnam
image.alt.en: A dog lying on the floor
image.alt.vi: Chú chó nằm trên sàn nhà

### q6
id: f3a7f9d5-9428-44dc-b99f-19120c8fbf32
format: single_choice
version: 1
dok: 2
misconception: pets_have_four_legs
prompt.en: Which one can be a pet?
prompt.vi: Con nào có thể là thú cưng?
image.brief: [ảnh] Một góc phòng khách có tủ gỗ, cửa sổ, đèn (ảnh không chụp ở Việt Nam); không có con vật, không có bể cá, không có người, không có tranh ảnh hay chữ trên tường. Từ khoá tìm ảnh (EN): living room wooden chairs window
image.alt.en: A living room
image.alt.vi: Phòng khách trong nhà
hint.en: Think about the pets in the lesson.
hint.vi: Em nhớ lại những con thú cưng trong bài nhé.
explanation_correct.en: Yes! A pet fish swims in a tank.
explanation_correct.vi: Đúng rồi! Cá cảnh bơi trong bể.
explanation_wrong.en: The answer is the goldfish. Pets can swim.
explanation_wrong.vi: Đáp án là cá vàng. Thú cưng có con biết bơi.
> dựa trên ô Pets (`fact` "Fish can be pets.") và thẻ Chơi cá vàng (giỏ "Swims"); voọc ở ô Wild animals, cá sấu ở từ vựng `wild_animal`.
> Câu misconception (`pets_have_four_legs`), bằng hình: đáp án là con duy nhất không có chân; hai lựa chọn sai đều có bốn chân và đều là động vật hoang dã. Bé còn giữ quan niệm "thú cưng có bốn chân" sẽ chọn voọc hoặc cá sấu.
> DOK 2: phân loại, phải bỏ qua một đặc điểm gây nhiễu (số chân). Giải thích khi đúng có ba câu ngắn, mỗi câu tối đa năm từ.
> Hình câu hỏi là phòng khách trống: gợi "sống trong nhà" mà không cho thấy con nào. Không có bể cá trong hình (bằng chứng của đáp án).

#### option q6_goldfish
correct: true
label.en: goldfish
label.vi: cá vàng
image.brief: Dùng lại hình `tray_goldfish`. Từ khoá tìm ảnh (EN): goldfish aquarium plants side view
image.alt.en: A goldfish in a tank
image.alt.vi: Cá vàng trong bể

#### option q6_croc
correct: false
feedback.en: A crocodile lives wild by a river.
feedback.vi: Cá sấu sống hoang dã bên sông.
label.en: crocodile
label.vi: cá sấu
image.brief: Dùng lại hình `q1_reptiles` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): Siamese crocodile basking riverbank side view
image.alt.en: A crocodile on a riverbank
image.alt.vi: Con cá sấu trên bờ sông

#### option q6_douc
correct: false
feedback.en: A douc lives free in the forest.
feedback.vi: Voọc sống tự do trong rừng.
label.en: douc
label.vi: con voọc
image.brief: Dùng lại hình `explore_wild`. Từ khoá tìm ảnh (EN): red-shanked douc langur tree
image.alt.en: A douc in a tree
image.alt.vi: Con voọc trên cây

## Từ vựng

### animal
id: 87cc4371-ecb9-4567-8299-d23d41b78b24
tier: core
term.en: animal
term.vi: con vật
example.en: A hen is an animal.
example.vi: Con gà là một con vật.
image.brief: Dùng lại hình `explore_animals`. Từ khoá tìm ảnh (EN): hen with chicks pecking yard
image.alt.en: A hen and chicks looking for food
image.alt.vi: Gà mẹ và gà con tìm thức ăn

### pet
id: 9960d14b-88c2-4ecb-b9b1-6d6c3b9cb59b
tier: core
term.en: pet
term.vi: thú cưng
example.en: A parakeet can be a pet.
example.vi: Vẹt yến phụng có thể là thú cưng.
image.brief: Dùng lại hình `tray_parakeet`. Từ khoá tìm ảnh (EN): budgerigar perch cage green
image.alt.en: A parakeet on a perch
image.alt.vi: Con vẹt yến phụng đậu trên thanh gỗ
> SK-077 phần C (đợt 4): ảnh chó (ô "Pets") dùng năm chỗ trong bài, tối đa ba. Từ `pet` đổi sang ảnh vẹt, câu ví dụ đổi theo ảnh. Thú cưng có lông vũ cũng nhắc `pets_have_four_legs`. Không dùng cá vàng: câu q6 hỏi "con nào làm thú cưng được", đáp án cá vàng, mà trang Từ mới hiện trước Quiz.

### wild_animal
id: def95c70-dd28-4a28-8abf-3992d72ceac7
tier: core
term.en: wild animal
term.vi: động vật hoang dã
example.en: A crocodile is a wild animal.
example.vi: Cá sấu là động vật hoang dã.
image.brief: Dùng lại hình `q1_reptiles` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): Siamese crocodile basking riverbank side view
image.alt.en: A crocodile on a riverbank
image.alt.vi: Con cá sấu trên bờ sông
> SK-077 phần C (đợt 4): ảnh voọc (ô "Wild animals") dùng sáu chỗ trong bài. Từ `wild_animal` đổi sang ảnh cá sấu (trước là món bẫy ở khay, nay khay bỏ bẫy), câu ví dụ đổi theo ảnh. Không dùng ảnh cò: câu q5 có đáp án là cò.

### chick
id: a39ed658-4675-4a9e-b7a5-e6594c123939
tier: core
term.en: chick
term.vi: gà con
example.en: A chick is a baby hen.
example.vi: Gà con là con của gà mái.
image.brief: Dùng lại hình `explore_animals`. Từ khoá tìm ảnh (EN): hen with chicks pecking yard
image.alt.en: A hen and chicks looking for food
image.alt.vi: Gà mẹ và gà con tìm thức ăn
> SK-161 vòng 2 (S, 10/12): bỏ khối `farm_animal` (id cũ `8a0a6443-c03a-410d-892a-664b61c18de1`, `tier: extra`, ví dụ "A buffalo is a farm animal.") để K14 gn/01 còn 2 (pets, wild animals); schema cần đủ bốn từ vựng nên thêm `chick`: tên thấy được (có trong `explorer-picture-names-en.txt`), ảnh gà mẹ và gà con của ô Animals đang hiện, nên không tăng K14. `id` để trống cho dev cấp. → designer: khoá ảnh `vocab.chick` trỏ `explore_animals` (ảnh này thêm một chỗ dùng: ô Học, từ `animal`, từ `chick`); khoá `vocab.farm_animal` mồ côi; KHÔNG đổi `w1_buffalo`. Từ vựng `animal` đã dùng cùng ảnh: nếu tester thấy trùng hai từ một ảnh (luật 11), đổi `chick` sang ảnh khác, báo S.

## Thưởng

### douc_card
id: 08d6dc00-dc53-4b46-bc63-6e3ff0dc2946
set: animals
rarity: rare
name.en: Red-shanked douc
name.vi: Voọc chà vá chân nâu
tag.en: Lives in Vietnam
tag.vi: Sống ở Việt Nam
fact.en: This monkey lives in forests in Vietnam. Its legs look like red socks.
fact.vi: Voọc chà vá chân nâu sống trong rừng ở Việt Nam. Chân voọc màu nâu đỏ, trông như đi tất.
image.brief: [ảnh] Một con voọc chà vá chân nâu ngồi trên cành cây, khác ảnh ô "Wild animals"; thấy rõ cả hai chân màu nâu đỏ (như đi tất), mặt xám và lông tay trắng; hoang dã, không thấy chuồng, không có người, không có chữ. Ưu tiên ảnh chụp ở Sơn Trà, Đà Nẵng. Từ khoá tìm ảnh (EN): red-shanked douc langur legs sitting branch
image.alt.en: A douc with red-brown legs
image.alt.vi: Con voọc có đôi chân nâu đỏ
> SK-077 phần C (đợt 4): ảnh mới, brief mới cho designer. Ảnh ô "Wild animals" dùng sáu chỗ trong bài (tối đa ba); thẻ thưởng lấy ảnh riêng. Ảnh mới cho thấy đúng điều thẻ nói (chân như đi tất).
> [CẦN KIỂM] Voọc chà vá chân nâu sống ở rừng miền Trung Việt Nam (bán đảo Sơn Trà, Đà Nẵng nổi tiếng nhất), cả ở Lào và Cam-pu-chia; phần chân dưới màu nâu đỏ. Câu thứ nhất bảy từ, câu thứ hai sáu từ.
> `rarity: rare` vì là loài quý của Việt Nam. Bộ thẻ mới `set: animals` (ios-dev thêm khoá `collectible.set.animals`).

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q1, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật, trừ hình câu q5 dùng lại hình vẽ sân nhà của *Hô hấp*. Không có hình tự vẽ mới. Mỗi hình một con vật hoặc một vật, thấy cả con, nền đơn giản, không chữ (Quy ước hình ở `_topic.md`).
- **Ảnh cần tìm (mười lăm):**
  - Khởi động (bốn): góc vườn có hàng rào tre (câu w1); bông sen hồng; vịt cỏ trên bờ ao; nón lá (ảnh thật: nhiều chiếc nón treo thành hàng, SK-114 vòng 3).
  - Học (ba): gà mẹ và gà con bới đất; chó vàng nằm trên hiên; voọc chà vá chân nâu trên cây.
  - Chơi (ba): vẹt yến phụng; cá sấu bên bờ nước (thử dùng lại ảnh *Khủng long* trước); cá vàng trong bể.
  - Quiz (năm, chưa tính các hình dùng lại): mèo con ngẩng nhìn (câu q4); đàn cá nhỏ bơi; bó cỏ; nải chuối; phòng khách trống (câu q6).
  - Tổng mười lăm ảnh mới: bốn, ba, ba, năm.
- **Dùng lại từ chủ đề khác:** `khung-long-la-gi/w3_cat`, `w3_hen`; `trai-dat-rat-lau-ve-truoc/w1_buffalo`; `ho-hap/vi-sao-ta-phai-tho` các hình `w1` (ruộng lúa), `q3` (sân nhà, hình vẽ), `tray_egret`.
- **Ảnh khó:** voọc chà vá chân nâu không thấy người, không thấy chuồng, không có chữ (Commons có nhiều ảnh ở Sơn Trà; chọn ảnh hoang dã). Cá nhỏ phải còn sống, trong nước, không trong rổ hay trên thớt.
- **Cùng khung trong một câu:** w1 ba vật đơn lẻ ngoài trời, cùng cỡ; q2, q5, q6 ba con vật cả con, nền thật; q4 ba món ăn chụp chéo từ trên xuống, cùng kiểu nền.
- **Màn giỏ (SK-071, đợt 4):** bốn thẻ và ba ảnh giỏ đều là ảnh chụp con vật cả con, nền thật. Ảnh giỏ khác loài với mọi thẻ và không giống thẻ nào (đã xem bằng mắt theo brief): giỏ "Walks" là trâu gặm cỏ (thẻ: chó, mèo), giỏ "Flies" là cò đang bay (thẻ: vẹt yến phụng), giỏ "Swims" là cá heo nhảy khỏi mặt biển (thẻ: cá vàng). Ảnh giỏ khung `tray_item` (1:1). Ảnh trâu gặm cỏ phải thấy rõ bốn chân trong khung vuông.
- **Ảnh mới (đợt 4):** một ảnh, cho thẻ thưởng `douc_card` (brief ở thẻ): voọc chà vá chân nâu thấy rõ đôi chân nâu đỏ, khác ảnh ô "Wild animals".
- **An toàn:** không người lộ mặt; cá sấu miệng khép; không con vật bị xích, nhốt chật.
- **Màu:** Học: con vật `gi_dong`, thú cưng `vang_hoe`, vật nuôi trong chuồng `nau_dat`, động vật hoang dã `cham`. Giỏ: biết đi `gi_dong`, biết bay `vang_hoe`, biết bơi `cham`.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ; luật 11 Explorer tối đa hai lần trong lượt Khởi động + Quiz). Bảng dự kiến theo brief, đợt 4; chốt sau khi phiên chính chạy lại `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ | Hiện trong lượt |
  | --- | --- | --- | --- |
  | `explore_pets` chó | ô Học, thẻ `tray_dog`, q5_dog | 3 | 1 |
  | `explore_wild` voọc | ô Học, q2_douc, q6_douc | 3 | 2 (q2 đáp án "hoang dã"; q6 lựa chọn sai của "làm thú cưng được") |
  | `w3_cat` mèo | thẻ `tray_cat`, q1, q2_cat | 3 | 2 (q1 "mèo là thú cưng"; q2 lựa chọn sai của "hoang dã") |
  | `w1_buffalo` trâu bên suối | ô Học "Farm animals", w2, từ `farm_animal` | 3 | 1 |
  | `tray_parakeet` vẹt | thẻ, q5_parakeet, từ `pet` | 3 | 1 |
  | `tray_goldfish` cá vàng | thẻ, q6_goldfish | 2 | 1 |
  | `tray_egret` cò bay | giỏ "Flies", q5_egret | 2 | 1 |
  | `q4` mèo con | q4 (hình câu bị ẩn), q3 | 2 | 1 |
  | `explore_animals` gà mẹ, gà con | ô Học, từ `animal` | 2 | 0 |
  | `q1_reptiles` cá sấu | q6_croc, từ `wild_animal` | 2 | 1 |
  | `explore_plants` trâu gặm cỏ (bài sáu) | giỏ "Walks" | 1 | 0 |
  | `tray_dolphin` cá heo (bài hai) | giỏ "Swims" | 1 | 0 |
  | ảnh mới voọc thẻ thưởng | thẻ `douc_card` | 1 | 0 |
  | các ảnh còn lại (hoa sen, vịt, nón lá, gà mái, cá nhỏ, bó cỏ, nải chuối, cảnh câu hỏi) | một chỗ mỗi ảnh | 1 | ≤ 1 |

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, bốn nhóm), `word_list` (`new_words`, ba từ core: animal, pet, wild animal).
  - Chơi: `sort_into_groups` (`tray`, SK-071 đợt 4): ba giỏ (`tray_walk`, `tray_fly`, `tray_swim`), bốn thẻ, không món bẫy.
  - Khởi động: `single_choice` (w1, ba lựa chọn), `true_false` (w2, Sai). Cả hai `prior_knowledge`, DOK một.
  - Quiz: `true_false` (q1 Đúng, q3 Sai), `single_choice` (q2, q4, q5, q6, mỗi câu ba lựa chọn). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`pets_have_four_legs`).
  - `true_false` không có `labels` (Explorer hiện biểu tượng ngón cái chỉ lên, ngón cái chỉ xuống; Duy đổi 30/11).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, SK-071):** mở màn → `start`; Vẹt yến phụng vào giỏ "Biết bơi" → thẻ trượt về kệ, đọc `feedback` của vẹt ("Look! Does it have wings?"); sai lần hai → giỏ "Biết bay" sáng; Con mèo vào "Biết đi" → thẻ nằm trong giỏ, đọc tên giỏ; xếp xong cả bốn thẻ → `done` và mũi tên sang Quiz. Không có câu "Hết chỗ rồi", không bỏ thẻ ra được.
- **Số từ EN trên một màn (Explorer tối đa mười lăm):** Khởi động và Quiz đều dưới mười lăm nếu chỉ tính câu hỏi (hình không chữ, lựa chọn không chữ). Màn nhiều chữ nhất là q4 (tám từ câu hỏi). Gợi ý và giải thích hiện sau khi chạm, nên tính riêng. Màn Học: mỗi ô một câu tối đa tám từ. Màn Chơi: tên giỏ một thứ tiếng (một từ mỗi giỏ), bong bóng một câu tối đa bảy từ; tên thẻ chỉ đọc khi chạm.
- **Câu "Em nghĩ sao?"** (đề xuất schema v1.1 `think_first`, như các chủ đề Discoverer), đặt trước phần Học:
  - Câu: "Are people animals? What do you think?" · "Con người có phải là động vật không? Em nghĩ sao?"
  - Lựa chọn, không chấm điểm: biểu tượng ngón cái chỉ lên, ngón cái chỉ xuống, và "I am not sure" · "Em chưa chắc" (Explorer cần một biểu tượng cho lựa chọn này).
  - Bài hai dạy ý này (ô "People", q6). Bài sáu hỏi lại ở Khởi động w3 ("People are animals, too.", Đúng).
- **Bộ thẻ `set: animals`:** chưa có khoá `collectible.set.animals`; app hiện "Thẻ" tới khi ios-dev thêm.
- **Từ EN có thể ngoài Starters/Movers** (theo trí nhớ, cần đối chiếu): pet, wild, douc, parakeet, egret, conical hat, lotus, crocodile, kitten (Movers?), shed, porch (chỉ ở `alt`).
- **Giọng đọc:** nghe thử EN "douc", "parakeet". VI không có ký hiệu, không chữ số.
