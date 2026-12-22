---
id: e5553e44-a083-4cbd-9dd9-bdf52895bc7f
topic: goi-ten-va-nhom-dong-vat
slug: con-trung-va-con-vat-nhieu-chan
order: 7
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
cover_image: learn.explore.explore_insects
thinking_tool: spectrum
---

## Tiêu đề
en: Insects and other many-legged animals
vi: Côn trùng và con vật nhiều chân
> Bài mở rộng, không có trong sườn Oak (Oak Year 1 không dạy động vật không xương sống). Duy yêu cầu 13/11 sau khi chạy thử. Tên bài do biên tập đặt; PM thêm bài này vào `content/syllabus.json` và `syllabus.md` (chủ đề từ sáu thành tám bài).

## Mục tiêu
en: I can name animals with no backbone.
vi: Em gọi tên được những con vật không có xương sống.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi lại lô E1 Explorer, ticket SK-161, ngày 10/12/2026 (content-editor S; bậc ghi ở dòng K1–K16 dưới Ý chính). Ticket gốc SK-041, ngày 13/11/2026.
> Ý xuyên suốt bài bảy và tám: có xương sống hay không có xương sống. Cá, lưỡng cư, bò sát, chim, động vật có vú (bài hai đến bốn) đều có xương sống. Bài này là nhóm chân khớp (côn trùng, nhện, cua tôm, cuốn chiếu); bài tám là thân mềm, da gai, bọt biển, sứa.
> Không bắt bé nhớ tên ngành ("chân khớp", "chân đốt"). Chữ cho bé nói bằng điều nhìn thấy: số chân, chân gập được ở khớp. Tên nhóm "arthropod" · "chân khớp" chỉ là từ `extra` để nghe.
> Sửa `bugs_not_animals` ở câu q6 (gắn key). Ý "nhện là côn trùng" sửa ở ô "Spiders" và câu q3, không gắn key.

## Ý chính
1.en: You have a backbone. Feel it on your back.
1.vi: Em có xương sống. Em sờ dọc lưng mình thử xem.
2.en: Insects and spiders have no backbone.
2.vi: Côn trùng và nhện không có xương sống.
3.en: Their legs bend at lots of little joints.
3.vi: Chân của chúng gập được ở nhiều khớp nhỏ.
> Ghép ý chính (SK-071 đợt 4, sửa `no_shared_words`; TEMPLATE luật 4): ý một và ý ba trước 27/11 chỉ chung một từ EN với mỗi ô Học. Không đổi ý của ý chính nào, vì Khởi động ở bốn bài chủ đề khác trỏ vào bài này. Ý một giữ chữ; câu chính ô "Backbone" thêm "along the back", nên ý một chung "backbone", "back" với ô đó. Ý ba đổi "many" thành "lots of" (cùng nghĩa, VI giữ nguyên), nên chung "lots", "legs" với ô "Lots of legs" (cuốn chiếu, ảnh thấy rõ các khớp chân). Ý hai ghép ô "Insects" như cũ. Tính tay theo `key-points.ts`; phiên chính in `validate --key-points` để chốt.
> Từ cụ thể tới trừu tượng: điều bé tự sờ được (xương sống của mình), những con bé thấy quanh nhà, rồi điểm chung của cả nhóm (chân có khớp).
> Đã kiểm E2 (kiến thức phổ thông): Ý ba: động vật chân khớp có bộ xương ngoài cứng và chân có nhiều đốt nối bằng khớp. Chữ cho bé không nói "bộ xương ngoài".
> K1–K16 (SK-161, 10/12): bậc **sửa tại chỗ** (trước trượt K5 chưa có câu trục; K10 chưa có `> dựa trên ô`; K12 hint w2, q6 là câu có/không (SK-047), q4 chép ý chính, w1, q2, q3 giải thích chép câu hỏi hay hai câu; K13; K15 câu chính ô Insects hai sự kiện ("six legs and no backbone", pm 10/12); K14 máy 5) → sau 0/16 (tự soát, chưa chạy máy). **Đổi khối chữ**: câu chính ô Insects còn "Insects have six legs." (thấy được trong ảnh châu chấu); ý "không có xương sống" chuyển sang `fact` ô đó ("An insect has no backbone inside.", đúng ngoại lệ luật 4: ý Quiz cần), thay `fact` châu chấu nghe bằng bụng (không ai hỏi lại). **Bỏ từ vựng `arthropod`** (K14: nhóm khái niệm thứ ba của bài sau khi bỏ "insects" khỏi bài sáu làm `insect` thành từ mới ở đây). **Vòng 2 (10/12): bỏ "centipede" khỏi chữ Học (ô Lots of legs), nhãn ô Crabs bỏ "shrimps", bỏ "tadpoles" ở w3; K14 = 2 (backbone, insect). Câu hỏi trục đổi để khớp mẫu đếm chân; câu chính ô Insects có hai câu để ghép ý chính hai.** (Vòng 1:) K14 dự kiến **2** (backbone, insect). shrimp, crab, millipede, centipede, spider, ant là tên thấy được hoặc chữ thường (centipede chỉ ở `fact` cảnh báo an toàn, không có ảnh rết, cố ý: nếu tester không nhận là tên thấy được thì K14 = 3, báo pm). K5 câu trục "Which animals have no backbone?", bốn ô sau trả lời. K6: câu chính + `fact` 13, 10, 13, 14, 15 từ. K10 q5: "chân gập ở khớp nhỏ" bé thấy trong ảnh cua (khớp chân) và nghe ở ý chính ba, chưa có ở ô Học: ghi ở đó, tester xem. K16: "six, eight, ten" ≤ 10, ảnh châu chấu, nhện đếm được; cua "ten legs" `> [CẦN KIỂM]` (mười chân gồm hai càng; ảnh cua đồng thấy tám chân bò và hai càng). Không đổi đáp án, lựa chọn, điều được hỏi nên không bump `version`. Giữ khoá bị chủ đề khác mượn: `tray_ant`, `explore_millipedes`, `q4_butterfly`.

## Khởi động

> Ba câu ôn trộn: w1 bài sáu (bài trước), w2 bài hai, w3 bài bốn.

### w1
id: 3fd9ad49-815d-4942-a9c5-1e197e5a9875
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-vat-an-gi
prompt.en: Which one eats plants and meat?
prompt.vi: Con nào ăn cả thực vật lẫn thịt?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Remember the Eat both picture.
hint.vi: Em nhớ lại ô Ăn tạp nhé.
explanation_correct.en: Yes! A duck eats rice and snails.
explanation_correct.vi: Đúng rồi! Vịt ăn cả thóc lẫn ốc.
explanation_wrong.en: The answer is the duck. It eats rice and snails.
explanation_wrong.vi: Đáp án là con vịt. Vịt ăn thóc và ốc.
> ôn bài con-vat-an-gi, ô Eat both (có con ăn cả thực vật lẫn thịt; thẻ Chơi vịt vào giỏ "Eats both").
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #1 bài 7 · w1): câu cũ "Which one is a meat-eater?" (thỏ, cò; ôn ý hai bài sáu, ý hỏi quá nhiều) đổi sang ôn ý ba bài sáu (ăn tạp). Giữ ô w1, `single_choice`, DOK 1, hai lựa chọn, `recall_from` bài sáu. Vịt là thẻ giỏ "Ăn tạp" bài sáu. Lựa chọn cò bỏ (khoá `w1_egret` dùng lại ảnh *Hô hấp*, không chỗ nào trỏ). Đổi chữ: `prompt`, `hint`, hai `explanation`, lựa chọn mới `w1_duck`.
> Khoa học: vịt nhà ăn thóc, ốc, giun (ăn tạp), cùng ý ô "Eat both" bài sáu (ví dụ ba "a duck eats rice and snails"); kiến thức phổ thông, không thêm cờ.
> Hình câu hỏi là hàng rào tre trước khu vườn, trung tính cho cả thỏ lẫn vịt. Không dùng ao, ruộng (gợi con cò), cũng không dùng trời chiều (gợi con biết bay; rà chữ tester 13/11 N4). Gợi ý nhắc tên ô Học vì điều cần biết (thức ăn) không nhìn thấy (main session chốt 12/11, câu 4).

#### option w1_rabbit
correct: false
feedback.en: A rabbit eats leaves and grass.
feedback.vi: Thỏ ăn lá rau và cỏ.
label.en: rabbit
label.vi: con thỏ
image.brief: Dùng lại hình `explore_fur` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): white rabbit sitting grass
image.alt.en: A white rabbit on the grass
image.alt.vi: Con thỏ trắng trên cỏ

#### option w1_duck
correct: true
label.en: duck
label.vi: con vịt
image.brief: Dùng lại hình `w1_duck` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): duck standing pond bank
image.alt.en: A duck standing on the grass
image.alt.vi: Con vịt đứng trên bãi cỏ

### w2
id: 2eeb85ac-f2f8-4cdb-85eb-b307f4492e77
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/dong-vat-co-vu
prompt.en: A bat is a bird.
prompt.vi: Con dơi là một loài chim.
image.brief: Dùng lại hình `bat` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu` (từ vựng `bat`: ảnh dơi quả đang bay, cùng ảnh mục `q5_bat` cũ; SK-161 vòng 3: q5 bài đó nay là `q5_rabbit`).
image.alt.en: A bat flying with open wings
image.alt.vi: Con dơi đang bay, dang rộng cánh
answer: false
hint.en: Look at the bat's wings.
hint.vi: Em nhìn đôi cánh của con dơi nhé.
explanation_correct.en: A bat has fur, not feathers.
explanation_correct.vi: Dơi có lông, không có lông vũ.
explanation_wrong.en: This is false. A bat has fur, not feathers.
explanation_wrong.vi: Câu này sai. Dơi có lông, không có lông vũ.
feedback_true.en: A bat is a mammal.
feedback_true.vi: Con dơi là động vật có vú.
> ôn bài dong-vat-co-vu, ô Hair or fur (động vật có vú có lông; dơi là thú biết bay). SK-161 (S): hint cũ "Does a bat have feathers?" là câu có/không (SK-047, K12).
> Câu ví dụ Đạt ở luật Explorer số 5 của TEMPLATE. Đáp án Sai, giải thích khi đúng không mở đầu bằng "Yes!". Chuẩn bị ý "có nhiều nhóm con vật" trước khi gặp nhóm mới.
> SK-114 vòng 3 (content-editor 01/12, nháp AI): mục chọn ảnh `w2` từ SK-043 là ảnh dơi quả Seychelles đang bay (cùng ảnh `q5_bat` bài hai), không phải dơi treo; brief và `alt` sửa theo. Ảnh dơi bay khớp brief ví dụ Đạt của TEMPLATE ("Một con dơi đang bay").

### w3
id: 320151bd-0db5-4300-93f1-dd1c9bb03fdf
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/ca-va-luong-cu
prompt.en: Frogs lay eggs in water.
prompt.vi: Ếch đẻ trứng dưới nước.
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước
answer: true
hint.en: Remember how a frog grows.
hint.vi: Em nhớ lại con ếch lớn lên thế nào nhé.
explanation_correct.en: Yes! Frog eggs float in the water.
explanation_correct.vi: Đúng rồi! Trứng ếch nổi trong nước.
explanation_wrong.en: This is true. Frog eggs are soft, like jelly.
explanation_wrong.vi: Câu này đúng. Trứng ếch mềm, trông như thạch.
> ôn bài ca-va-luong-cu, ô Amphibians (`fact`: ếch đẻ trứng mềm như thạch dưới nước).
feedback_false.en: Frog eggs float in ponds and rice fields.
feedback_false.vi: Trứng ếch nổi trên mặt ao, mặt ruộng.
> Hình là con ếch, không phải ảnh trứng ếch của bài bốn (bằng chứng của đáp án).

## Học

> Câu hỏi trục: How many legs do animals with no backbone have? · Những con vật không có xương sống có bao nhiêu chân?
> SK-161 vòng 2 (S, 10/12, L3): trục cũ "Which animals have no backbone?" lệch mẫu song song của bốn ô sau (đếm chân: sáu, tám, mười, rất nhiều). Trục mới gói cả hai: ô "Backbone" mở (chúng ta có xương sống; ô Insects nói côn trùng không có), bốn ô sau trả lời bằng số chân. Ý chính một (xương sống), hai (côn trùng, nhện không có xương sống), ba (chân gập ở khớp) giữ.

> Năm ô, từ cụ thể tới trừu tượng: xương sống (bé tự sờ, nối bài hai đến bốn), côn trùng (sáu chân), nhện (tám chân), cua và tôm (mười chân), cuốn chiếu và rết (rất nhiều chân). Đếm chân là cách bé tự phân biệt được, không cần tên ngành.
> Năm ô (schema cho hai đến sáu): bốn nhóm chân khớp Duy liệt kê, cộng ô xương sống để nối các bài trước.
> Không có ảnh bọ cạp, ảnh rết: hai con này chỉ có trong ví dụ chữ, để màn Học không có hình gây sợ. Vì vậy tên ô chỉ là "Spiders" · "Nhện" (rà chữ tester 13/11 N6): ảnh và tên ô cùng nói về một con.
> SK-070 lô 1 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Hai lời dặn an toàn trước ở ví dụ ("look, but do not touch" ô "Spiders"; "do not touch a centipede" ô "Lots of legs") nay ở `fact` hai ô đó. Bọ cạp không còn được đọc ở Học (chỉ còn trong giải thích câu w1 bài tám). Câu q2 ("A fish has a backbone.") trước dựa vào ví dụ một ô "Backbone"; nay gợi ý câu q2 đổi sang xương cá bé thấy khi ăn (hiểu biết đời thường), `fact` ô "Backbone" nói xương sống của rắn. Ý chính một ("You have a backbone.") bé nghe ở câu ví dụ của từ `backbone` trên trang "Từ mới" ("You have a backbone, too."). Bảng hệ quả ở SK-070 mục "Content-editor lô 1".

### explore
id: da82a8ad-7861-453f-b0c1-00bf923d1029
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_backbone
label.en: Backbone
label.vi: Xương sống
color: do_son
sentence.en: Many animals have a backbone along the back.
sentence.vi: Nhiều con vật có xương sống chạy dọc lưng.
> Câu chính đổi 27/11 (SK-071 đợt 4, ghép ý chính một): cũ "Lots of animals have a backbone." · "Rất nhiều con vật có xương sống." Câu mới tám từ EN, cùng ý, thêm chỗ của xương sống (dọc lưng), khớp ý chính một "Feel it on your back" và ảnh bộ xương khủng long (thấy rõ cột sống dọc lưng). Bỏ chữ "Lots" để ô này không chung từ với ô "Lots of legs". `fact` ô này ("A snake's backbone has so many bones!") kiểm lại theo luật SK-070: bảy từ, không trùng câu chính, không số, vẫn hợp ô và hợp ảnh (luật 7: ảnh không thấy rắn). Không đổi `fact`.
fact.en: Fish, frogs and snakes have backbones.
fact.vi: Cá, ếch và rắn đều có xương sống.
> SK-161 vòng 2 (S, 10/12, L4 K10): `fact` cũ "A snake's backbone has so many bones!" · "Xương sống của rắn có rất, rất nhiều đốt xương!" (nguồn Florida Museum đã kiểm 25/11: trăm ba mươi tám đốt ở trăn Miến Điện, chép lại nếu người duyệt cần) đổi để hai câu Quiz có dấu hiệu ngay trong chữ ô: q2 (cá có xương sống) và q4 (ếch có xương sống). Kiến thức phổ thông, không số. Chữ in mười bốn từ (câu chính tám, `fact` sáu).
image.brief: Dùng lại hình `t_rex` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): Tyrannosaurus rex skeleton museum mount side view horizontal posture
image.alt.en: A T. rex skeleton in a museum
image.alt.vi: Bộ xương khủng long bạo chúa trong bảo tàng
> K1, K3: `t_rex` (bộ xương khủng long trong bảo tàng) cho thấy cột sống chạy dọc lưng; câu chính "Many animals have a backbone along the back." nói đúng dấu hiệu đó. Ảnh là con vật bé biết (khủng long), không là vật thấy hằng ngày: K1 đạt nhờ K3, ý bé tự sờ lưng ở ý chính một. (Dòng chuyển từ đầu bài xuống ô đầu theo L1, S vòng 2.)
examples.1.en: fish, birds and mammals
examples.1.vi: cá, chim và động vật có vú
examples.2.en: frogs and snakes have one, too
examples.2.vi: ếch và rắn cũng có xương sống
examples.3.en: feel the bones down your back
examples.3.vi: em sờ những đốt xương dọc lưng mình
examples.4.en: it helps the body stand and move
examples.4.vi: xương sống giúp cơ thể đứng thẳng và cử động
> Rà chữ tester 13/11 (N2), phương án (a): ảnh bộ xương mèo bỏ (bé vừa thấy con mèo sống trong cùng bài, dễ hiểu thành "con mèo chết rồi"). Dùng lại bộ xương khủng long bạo chúa trong bảo tàng của chủ đề *Khủng long* (Discoverer): trẻ thấy vui, không thấy buồn, và thấy rõ cột sống dài. Designer chép mục gốc như các ảnh Discoverer khác. `sentence` đổi cho khớp hình; "cá, chim, động vật có vú" xuống ví dụ một.
> Ô Học trộn một hình bộ xương với bốn ảnh con vật sống; luật "một loại hình" chỉ áp cho câu và kệ, nên không vướng.
> Đã kiểm E2 (kiến thức phổ thông): Ví dụ hai: lưỡng cư, bò sát có xương sống (động vật có xương sống gồm cá, lưỡng cư, bò sát, chim, thú).

#### group explore_insects
label.en: Insects
label.vi: Côn trùng
color: vang_hoe
sentence.en: Insects have six legs. They have no backbone.
sentence.vi: Côn trùng có sáu chân. Côn trùng không có xương sống.
fact.en: A grasshopper jumps on strong back legs.
fact.vi: Châu chấu nhảy nhờ đôi chân sau khoẻ.
> SK-161 (S, 10/12): câu chính cũ "Insects have six legs and no backbone." một câu hai sự kiện (K15, pm 10/12); vòng 1 tách "six legs" lên câu chính, "no backbone" xuống `fact`; vòng 2 (L1/`key_point_picture`) đưa "no backbone" lại câu chính thành câu thứ hai ("They have no backbone."), mỗi câu một ý: máy ghép ý chính hai ("Insects and spiders have no backbone.") với ô này nhờ chung "insect", "backbone" (chỉ đọc nhãn + câu chính, không đọc `fact`). `fact` mới nói con trong ảnh (châu chấu có đôi chân sau to, khoẻ, nhảy): kiến thức phổ thông, không số. `fact` cũ "Grasshoppers hear with ears on their tummies." và vòng 1 "An insect has no backbone inside." đã bỏ. Chữ in mười lăm từ (câu chính tám, `fact` bảy).
> Đã kiểm E2 (nguồn đã dẫn): Châu chấu có cơ quan nghe (màng nhĩ) ở hai bên đốt bụng đầu tiên. Nguồn (đã mở 25/11): NC State University, General Entomology, "Mechanoreceptors", https://genent.cals.ncsu.edu/bug-bytes/senses/mechanoreceptors/ (tympanal organs "on the abdomen (in grasshoppers, cicadas, and some moths)"); NC State, "Family Acrididae", https://genent.cals.ncsu.edu/insect-identification/order-orthoptera/family-acrididae/ ("a tympanum on each side of the first abdominal segment").
> (Ghi chú cũ, `fact` châu chấu đã bỏ ở SK-161.) Ảnh châu chấu trên lá: câu nói về con trong ảnh. Không trùng `fact` thẻ kiến vàng.
image.brief: [ảnh] Một con châu chấu xanh đậu trên lá, ảnh ngang, nhìn nghiêng, thấy rõ cả sáu chân và các khớp chân; nền xanh mờ; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): grasshopper on leaf side view
image.alt.en: A grasshopper on a leaf
image.alt.vi: Con châu chấu trên lá
examples.1.en: an ant
examples.1.vi: con kiến
examples.2.en: a butterfly
examples.2.vi: con bướm
examples.3.en: a grasshopper
examples.3.vi: con châu chấu
examples.4.en: a dragonfly
examples.4.vi: con chuồn chuồn
> Đã kiểm E2 (kiến thức phổ thông): Côn trùng trưởng thành có sáu chân. Chuồn chuồn bé đã gặp ở bài ba q6 (không phải chim).

#### group explore_spiders
label.en: Spiders
label.vi: Nhện
color: nau_dat
sentence.en: A spider has eight legs.
sentence.vi: Con nhện có tám chân.
fact.en: Its silk web says: look, but never touch.
fact.vi: Mạng tơ của nhện như muốn nói: chỉ nhìn thôi, đừng chạm vào.
> Đã kiểm E2 (nguồn đã dẫn): Nhện giăng tơ bắt mồi; nhện có nọc, vài loài nguy hiểm với người. Nguồn (đã mở 25/11): University of Kentucky Entomology, EF-622 "Spiders", https://entomology.mgcafe.uky.edu/ef622 ("Some trap their prey in webs or snares…" · "Virtually all spiders have poison glands that connect with the fangs." · chỉ vài loài có nọc rất hại cho người). Phần "chỉ nhìn, đừng chạm" là lời dặn an toàn.
> `fact` mang lời dặn an toàn của ví dụ bốn ("look, but do not touch"), viết theo mẫu ếch phi tiêu độc ở *Những nơi sống trên Trái Đất* bài 3. Ảnh nhện giữa mạng tơ: khớp. Ý "nhện không phải côn trùng" (ví dụ ba) bé tự so: tám chân ở câu chính, sáu chân ở ô "Insects"; câu q3 và câu w3 bài bảy *Sinh vật sống ở đâu?* dựa vào đó.
image.brief: [ảnh] Một con nhện vườn nhỏ màu vàng đen nằm giữa mạng tơ, ảnh ngang, chụp vừa, thấy rõ tám chân và mạng tơ; không chụp quá cận, không thấy răng nanh, không phải nhện lông lá to; nền xanh mờ; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): garden orb spider web
image.alt.en: A spider in its web
image.alt.vi: Con nhện trên mạng tơ
examples.1.en: a spider spins a web
examples.1.vi: nhện giăng tơ
examples.2.en: a scorpion has eight legs, too
examples.2.vi: bọ cạp cũng có tám chân
examples.3.en: spiders are not insects
examples.3.vi: nhện không phải côn trùng
examples.4.en: look, but do not touch
examples.4.vi: chỉ nhìn thôi, đừng chạm vào
> Đã kiểm E2 (kiến thức phổ thông): Nhện và bọ cạp thuộc lớp hình nhện, có tám chân; càng của bọ cạp không tính là chân. Ví dụ bốn là lời dặn an toàn (một số loài nhện, bọ cạp cắn, chích đau).
> Hình gốc, dùng lại ở câu q3 và thẻ Chơi. Từ SK-071 đợt 4, câu q4 (thẻ, từ SK-114 vòng 2 là lựa chọn) và từ `spider` dùng ảnh nhện thứ hai (ảnh này dùng sáu chỗ, tối đa ba).

#### group explore_crabs
label.en: Crabs
label.vi: Cua
color: cham
sentence.en: Crabs have ten legs and hard shells.
sentence.vi: Cua có mười chân và lớp vỏ cứng.
fact.en: A crab's legs bend at little joints.
fact.vi: Chân cua gập được ở những khớp nhỏ.
> SK-161 vòng 2 (S, 10/12): (1) nhãn "Crabs and shrimps" · "Cua và tôm" đổi thành "Crabs" · "Cua" (L6: "shrimps" được nói khi ảnh ô là cua, tôm chưa có hình riêng; tôm vẫn có thẻ Chơi `arrange_shrimp` và lựa chọn `q1_shrimp` có ảnh tôm của chính nó); (2) `fact` cũ "A crab's claws are not for walking." · "Cua không dùng càng để bò." (nguồn ADW ở dòng dưới giữ) đổi sang "chân cua gập ở khớp nhỏ" để câu q5 có dấu hiệu ngay trong chữ ô (K10, L4); ảnh cua đồng thấy các chân bò có khớp. Mất ý "càng không để bò" (chỉ phục vụ chuyện đếm chân ở bảng Chơi, bảng không dùng cua). Ví dụ hai ("a shrimp in the pond") app không đọc, giữ. Chữ in mười bốn từ.
> [CẦN KIỂM] "Crabs have ten legs" · "Cua có mười chân": cua mười chân gồm cả hai càng (đôi chân trước) hay tám chân bò cộng hai càng; ảnh cua đồng thấy tám chân bò và hai càng. Biên tập nhớ cua, tôm thuộc bộ mười chân (Decapoda); người có chuyên môn xác nhận cách nói "mười chân" cho bé 5–7 tuổi (SK-161, K16).
> Đã kiểm E2 (nguồn đã dẫn): Cua bò bằng các đôi chân sau; đôi trước là càng, không dùng để bò. Nguồn (đã mở 25/11): Animal Diversity Web, "Chionoecetes opilio", https://animaldiversity.org/accounts/Chionoecetes_opilio/ ("The back 4 pairs of limbs are used for crawling along the sea floor, while the front pair are chelae (claws)"); phụ: Animal Diversity Web, "Uca pugilator", https://animaldiversity.org/accounts/Uca_pugilator/ (càng là "chelipeds").
> `fact` đổi hai lần ngày 25/11. Bản đầu "A crab's two claws are legs, too!" chỉ đỡ một phần (ADW nói càng không gọi là chân). Bản hai "It walks on eight legs, not its claws." · "Cua bò bằng tám cái chân, không bò bằng càng." bị tester lô 1 chặn (LC1): chữ "tám chân" đẩy bé xếp cua vào nhóm "Eight legs" của khay Chơi cùng bài, trong khi cua thuộc nhóm "More than eight legs". Bản ba theo đề nghị của tester: không có con số, không trái câu chính "Crabs have ten legs", đúng với mọi loài cua (cua bơi cũng không bò bằng càng). Ảnh cua đồng thấy hai càng và các chân bò: khớp. Chữ in mười bốn từ.
image.brief: [ảnh] Một con cua đồng nâu đứng trên bùn ruộng hoặc bờ đất ẩm, ảnh ngang, nhìn từ trên chếch xuống, thấy rõ hai càng và tám chân bò; không có tay người, không có chữ, không phải cua đã luộc. Từ khoá tìm ảnh (EN): freshwater rice field crab mud
image.alt.en: A crab on the mud
image.alt.vi: Con cua trên bùn
examples.1.en: a crab in the rice field
examples.1.vi: cua đồng ngoài ruộng
examples.2.en: a shrimp in the pond
examples.2.vi: tôm dưới ao
examples.3.en: the front legs are big claws
examples.3.vi: đôi chân trước là hai cái càng
> Đã kiểm E2 (kiến thức phổ thông): Cua, tôm (bộ mười chân) có mười chân, đôi trước của cua là đôi càng. Tôm còn có các chân bơi nhỏ dưới bụng; chữ cho bé chỉ nói "mười chân" ở cua.
> Hình gốc, dùng lại ở câu q5, từ `crab` (thẻ cua bỏ khỏi kệ Chơi ở SK-071 đợt 4: ảnh này dùng bốn chỗ, tối đa ba).

#### group explore_millipedes
label.en: Lots of legs
label.vi: Rất nhiều chân
color: gi_dong
sentence.en: Millipedes have lots of legs.
sentence.vi: Cuốn chiếu có rất nhiều chân.
fact.en: A millipede moves its legs in waves.
fact.vi: Cuốn chiếu cử động chân thành từng đợt sóng.
> [CẦN KIỂM] SK-161 vòng 2 (S, 10/12, L6): "Cuốn chiếu cử động các chân thành từng đợt sóng nối nhau" (biên tập nhớ, kiến thức phổ thông về cách bò của cuốn chiếu); xin người có chuyên môn xác nhận. Câu chính cũ "Millipedes and centipedes have lots of legs." và `fact` an toàn "A centipede can bite, so never touch it." (nguồn Kentucky EF-647 ở dòng dưới) bỏ vì "centipede" được nói khi không có hình rết (cố ý không có ảnh rết, ảnh gây sợ). Lời dặn "đừng chạm" vẫn còn ở `fact` ô Spiders ("look, but never touch"). Ví dụ hai, ba về rết app không đọc khi ô có `fact`; giữ nguyên trong file cho người duyệt. Chữ in mười hai từ.
> Đã kiểm E2 (nguồn đã dẫn): Rết có nọc, cắn đau. Nguồn (đã mở 25/11): University of Kentucky Entomology, EF-647 "Centipedes", https://entomology.mgcafe.uky.edu/ef647 ("use sharp fangs to inject venom…" · "The bite can be painful, cause some localized inflammation.").
> Sửa 25/11 theo tester lô 1 (góp ý): bản trước "Centipedes can bite, so never touch one." — chữ "one" dễ hiểu là con cuốn chiếu trong ảnh. Câu mới gọi tên con rết ở đầu câu. VI không đổi. Chữ in mười lăm từ.
> `fact` mang lời dặn an toàn của ví dụ ba ("do not touch a centipede"), có lý do ngắn (rết cắn). Không nói nọc, không tả vết cắn. Ý "cuốn chiếu cuộn tròn" (ví dụ một) là `fact` ô "In dry leaves" của *Sinh vật sống ở đâu?* bài sáu, nên ở đây không lặp. Luật 7: ảnh cuốn chiếu, không có ảnh rết (cố ý).
image.brief: [ảnh] Một con cuốn chiếu nâu bò trên lá khô, ảnh ngang, thân nằm ngang khung, thấy rõ hàng chân dày; không có tay người, không có chữ. Không dùng ảnh rết. Từ khoá tìm ảnh (EN): millipede on dry leaves side view
image.alt.en: A millipede on dry leaves
image.alt.vi: Con cuốn chiếu trên lá khô
examples.1.en: a millipede curls up when scared
examples.1.vi: cuốn chiếu cuộn tròn khi sợ
examples.2.en: a millipede walks slowly
examples.2.vi: cuốn chiếu đi chậm rãi
examples.3.en: a millipede lives on dry leaves
examples.3.vi: cuốn chiếu sống trên lá khô
> [CẦN KIỂM] Cuốn chiếu, rết có nhiều đôi chân (không phải đúng một nghìn, một trăm); nhiều loài cuốn chiếu cuộn tròn khi bị động; rết cắn có nọc, đau. Chữ cho bé không đưa số chân.
> Hình gốc, dùng lại ở thẻ Chơi `arrange_millipede` (SK-114; 27/11 tới 01/12 là ảnh giỏ "More than six legs"). Thẻ câu q4 bỏ ở SK-114 vòng 2.

### new_words
id: 9e403a69-9d11-4a07-9e45-38b547af6fcc
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: backbone, insect, spider

## Chơi

> SK-114 F1 (content-editor 01/12, nháp AI): Chơi đổi từ giỏ (`sort_into_groups`, hai giỏ Sáu chân · Nhiều hơn sáu chân, bốn thẻ) sang ráp hình `arrange_board` `axis` "ít chân tới nhiều chân", đúng lộ trình ở `_topic.md` (khối 07, bậc 3, hình tư duy `spectrum`, không ô mốc). Bốn ô từ trái sang phải: kiến (sáu chân) · nhện (tám chân) · tôm (mười chân) · cuốn chiếu (rất nhiều chân). Bé đặt cả bốn thẻ, đúng "bậc 3–4 bốn tới năm thẻ"; bốn ô là mức tối đa `axis` của Explorer. Explorer không chữ hai đầu trục.
> Dùng ngay bốn ô Học chân khớp ("Insects", "Spiders", "Crabs and shrimps", "Lots of legs"): bảng xếp lại đúng thứ tự các ô đó. Ý "nhện không phải côn trùng" (câu q3) nằm ở ô một và ô hai: lúc ô một sáng, chạm nhện thì thẻ nảy về và bé đếm lại. Thêm ô tôm (mười chân) so với lộ trình "6 · 8 · nhiều" để có bốn thẻ cho bậc 3.
> **Chữ cho bé không nói số chân của tôm.** Tôm có mười chân bò cộng các chân bơi nhỏ dưới bụng (ghi chú ô "Crabs and shrimps"), nên bé đếm trên ảnh có thể ra hơn mười; vẫn ít hơn cuốn chiếu và nhiều hơn nhện, nên thứ tự không đổi. `done` giữ đúng chữ `done` của màn giỏ cũ (côn trùng sáu chân, nhện tám chân), không nói tôm.
> Bỏ thẻ bướm (côn trùng thứ hai; một trục không có hai ô sáu chân). Ảnh bướm còn ở câu q4; hình gốc chuyển xuống lựa chọn `q4_butterfly` (dòng `>` ở đó). Khoá `tray_ant` giữ vì bài khác (cả Discoverer) trỏ "Dùng lại hình `tray_ant`".
> **Trùng với câu q4: đã gỡ** (SK-114 vòng 2, pm chốt 01/12): câu q4 cũ `order_sequence` "Tap from six legs to the most legs." hỏi đúng thứ tự của bảng này; nay q4 là `single_choice` "Which one has a backbone, like you?" (ếch, bướm, nhện), không đếm chân.
> *(Lịch sử)* Màn giỏ SK-071 bước 1 (27/11 tới 01/12): hai giỏ "Six legs" (ảnh châu chấu), "More than six legs" (ảnh cuốn chiếu; tên bốn từ là ngoại lệ đã duyệt); bốn thẻ kiến, bướm; nhện, tôm. Bỏ hai món bẫy chim sẻ, thằn lằn (25/11); ý "có xương sống" ở câu q2.

### arrange
id: de4f6250-512b-4446-b563-141f6f7fb7b4
type: arrange_board
version: 1
layout: axis
prompt.en: Order them by how many legs.
prompt.vi: Em xếp các con vật theo số chân nhé.
messages.start.en: Count the legs. Start with the fewest.
messages.start.vi: Em đếm chân nhé. Bắt đầu từ con ít chân nhất.
messages.done.en: Great! Insects have six legs. Spiders have eight.
messages.done.vi: Tuyệt! Côn trùng có sáu chân. Nhện có tám chân.
> `prompt`, `start` cùng chữ bảng Chơi bài năm (sáu từ; hai câu ba và bốn từ). `done` cùng chữ màn giỏ cũ, nhắc lại điều câu q3 sẽ hỏi; câu q3 là DOK 1, nhớ lại ô "Spiders", nên không lộ thêm. Chữ mới **cần clip** EN và VI: bốn `label` (khoá mới, trừ `tray_ant`), bốn `feedback` (một câu mới cho cuốn chiếu; ba câu cùng chữ thẻ giỏ cũ, sinh lại nếu clip đặt theo khoá), `prompt`, `start` (khoá mới, cùng chữ bài năm).

#### slot arrange_s1
answer: tray_ant

#### slot arrange_s2
answer: arrange_spider

#### slot arrange_s3
answer: arrange_shrimp

#### slot arrange_s4
answer: arrange_millipede

#### card tray_ant
label.en: Ant
label.vi: Con kiến
image.brief: [ảnh] Một con kiến đỏ (kiến vàng) đứng trên lá, ảnh ngang, chụp cận, thấy rõ sáu chân và ba phần thân; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): weaver ant on leaf close up
image.alt.en: An ant on a leaf
image.alt.vi: Con kiến trên lá
feedback.en: Count its legs, one by one.
feedback.vi: Em đếm từng cái chân của nó nhé.
> Hình gốc, dùng lại ở câu q1, câu q6 và các chủ đề khác (Explorer và Discoverer). Khoá `tray_ant` giữ (không đổi sang `arrange_ant`) vì các bài đó trỏ "Dùng lại hình `tray_ant` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`"; TEMPLATE cho giữ khoá cũ khi món đổi chỗ.

#### card arrange_spider
label.en: Spider
label.vi: Con nhện
image.brief: Dùng lại hình `explore_spiders`. Cắt vuông lấy con nhện và một phần mạng tơ, thấy đủ tám chân. Từ khoá tìm ảnh (EN): garden orb spider web
image.alt.en: A spider in its web
image.alt.vi: Con nhện trên mạng tơ
feedback.en: Count its legs on both sides.
feedback.vi: Em đếm chân ở cả hai bên nhé.

#### card arrange_shrimp
label.en: Shrimp
label.vi: Con tôm
image.brief: [ảnh] Một con tôm cảnh màu xanh sẫm nhìn ngang, đang bò trên nền cát sáng; trọn con từ râu tới đuôi, hàng chân bò sáng màu tách rõ trên nền cát; cắt vuông; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): blue shrimp side view walking on sand
image.alt.en: A shrimp in water
image.alt.vi: Con tôm dưới nước
feedback.en: Count the legs under its body.
feedback.vi: Em đếm chân dưới thân nó nhé.
> SK-115 (content-editor 02/12, nháp AI): designer đổi ảnh (ảnh tôm *Hô hấp* chân trong suốt, khó đếm). Nay là hình gốc của chính bài, chỉ dùng ở thẻ này; `q1_shrimp` và từ `arthropod` vẫn dùng `tray_shrimp` *Hô hấp*. `alt` giữ (vẫn đúng).
> Đã kiểm E2 (kiến thức phổ thông; ghi chú ô "Crabs and shrimps"): tôm thuộc bộ mười chân, có năm đôi chân bò, thêm các chân bơi nhỏ dưới bụng. Nhiều hơn tám chân của nhện, ít hơn cuốn chiếu.

#### card arrange_millipede
label.en: Millipede
label.vi: Cuốn chiếu
image.brief: Dùng lại hình `explore_millipedes`. Cắt vuông lấy thân cuốn chiếu, thấy hàng chân dày. Từ khoá tìm ảnh (EN): millipede on dry leaves side view
image.alt.en: A millipede on dry leaves
image.alt.vi: Con cuốn chiếu trên lá khô
feedback.en: Look at its long row of legs.
feedback.vi: Em nhìn hàng chân dài của nó nhé.
> `feedback` bốn thẻ sáu hay bảy từ EN: chỉ chỗ có chân hoặc bảo bé đếm, không nói số chân, không nói ô.

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`).
> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q4, q5; ba lựa chọn), `true_false` (q2, q3, q6). *(01/12, SK-114 vòng 2: câu q4 đổi từ `order_sequence` sang `single_choice` vì trùng bảng Chơi `axis`.)*

### q1
id: ab1a8605-0d57-49c3-ae2c-5b451a7e0357
format: single_choice
version: 1
dok: 1
prompt.en: Which one is an insect?
prompt.vi: Con nào là côn trùng?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Count the legs. Look for six.
hint.vi: Em đếm chân nhé, tìm con có sáu chân.
explanation_correct.en: Yes! An ant has six legs.
explanation_correct.vi: Đúng rồi! Con kiến có sáu chân.
explanation_wrong.en: The answer is the ant. It has six legs.
explanation_wrong.vi: Đáp án là con kiến. Kiến có sáu chân.
> dựa trên ô Insects (côn trùng có sáu chân; ảnh châu chấu thấy rõ sáu chân). Kiến và tôm bé đã gặp ở thẻ Chơi bài này, chim sẻ ở bài ba.
> Ba lựa chọn khác nhau rõ: tôm (nhiều hơn sáu chân), kiến (sáu chân), chim sẻ (hai chân). Rà chữ tester 13/11 (N5): thay mèo bằng nhện, để đáp án không phải con mới duy nhất giữa hai con quen. Đợt 4 (27/11) thay nhện bằng tôm (ghi ở lựa chọn); tôm và kiến đều là thẻ Chơi hôm nay, bé phải đếm chân thật.

#### option q1_shrimp
correct: false
feedback.en: A shrimp has more than six legs.
feedback.vi: Con tôm có nhiều hơn sáu chân.
label.en: shrimp
label.vi: con tôm
image.brief: Dùng lại hình `tray_shrimp` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): freshwater shrimp alive underwater side view
image.alt.en: A shrimp in water
image.alt.vi: Con tôm dưới nước
> SK-077 phần C (đợt 4): lựa chọn nhện đổi sang con tôm. Ảnh nhện dùng sáu chỗ trong bài và vừa là lựa chọn câu này vừa là thẻ câu q4 (`option_and_card`). Tôm là thẻ Chơi bé vừa đếm chân, nên đáp án (kiến, cũng là thẻ Chơi) không là ảnh mới duy nhất (rà chữ tester 13/11 N5 vẫn đạt). Câu q3 vẫn hỏi riêng về nhện.

#### option q1_ant
correct: true
label.en: ant
label.vi: con kiến
image.brief: Dùng lại hình `tray_ant`. Từ khoá tìm ảnh (EN): weaver ant on leaf close up
image.alt.en: An ant on a leaf
image.alt.vi: Con kiến trên lá

#### option q1_sparrow
correct: false
feedback.en: A sparrow has two legs and feathers.
feedback.vi: Chim sẻ có hai chân và có lông vũ.
label.en: sparrow
label.vi: chim sẻ
image.brief: Dùng lại hình `tray_sparrow` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): Eurasian tree sparrow perched branch
image.alt.en: A sparrow on a branch
image.alt.vi: Chim sẻ đậu trên cành

### q2
id: 4ba46e94-f23d-41ba-ab67-2e8cf9be7f73
format: single_choice
version: 2
dok: 1
> dựa trên ô Spiders (câu chính "A spider has eight legs.") và ô Lots of legs (câu chính "Millipedes have lots of legs.")
> SK-193 (22/12): câu đúng/sai thứ ba, đổi sang so số chân.
prompt.en: Which one has more legs than a spider?
prompt.vi: Con nào nhiều chân hơn con nhện?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: A spider has eight. Look for lots.
hint.vi: Nhện có tám chân. Em tìm con nhiều hơn nhé.
explanation_correct.en: Yes! A millipede has lots of legs.
explanation_correct.vi: Đúng rồi! Cuốn chiếu có rất nhiều chân.
explanation_wrong.en: The answer is the millipede. It has lots of legs.
explanation_wrong.vi: Đáp án là cuốn chiếu. Nó có rất nhiều chân.

#### option q2_butterfly
correct: false
feedback.en: A butterfly has six legs.
feedback.vi: Bướm có sáu chân.
label.en: butterfly
label.vi: con bướm
image.brief: Dùng lại hình `q4_butterfly`. Từ khoá tìm ảnh (EN): butterfly flower
image.alt.en: Orange wings on a flower
image.alt.vi: Đôi cánh cam trên bông hoa

#### option q2_millipede
correct: true
label.en: millipede
label.vi: cuốn chiếu
image.brief: Dùng lại hình `q6_millipede` ở bài `sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho`. Từ khoá tìm ảnh (EN): millipede leaf
image.alt.en: A long dark body on a leaf
image.alt.vi: Thân dài, sẫm màu trên lá

#### option q2_lizard
correct: false
feedback.en: A lizard has four legs.
feedback.vi: Thằn lằn có bốn chân.
label.en: lizard
label.vi: thằn lằn
image.brief: Dùng lại hình `q5_lizard` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): lizard rock
image.alt.en: A scaly animal on a rock
image.alt.vi: Con vật có vảy trên đá

### q3
id: d45a8c6f-c68c-48e5-95df-9e17770bce03
format: true_false
version: 1
dok: 1
prompt.en: A fish has a backbone.
prompt.vi: Con cá có xương sống.
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi
answer: true
hint.en: Remember the Backbone picture.
hint.vi: Em nhớ hình Xương sống nhé.
> SK-161 vòng 3 (S, 10/12, M5): hint cũ "Think of the bones in fish you eat." gần nói đáp án Đúng; nay trỏ tên ô (không phải đáp án), theo tester.
explanation_correct.en: Yes! Fish, birds and mammals have backbones.
explanation_correct.vi: Đúng rồi! Cá, chim và động vật có vú đều có xương sống.
explanation_wrong.en: This is true. Fish, birds and mammals have backbones.
explanation_wrong.vi: Câu này đúng. Cá, chim và động vật có vú đều có xương sống.
> dựa trên ô Backbone (`fact` "Fish, frogs and snakes have backbones."; vòng 2 SK-161 đổi `fact` để cá nằm ngay trong chữ ô). Cá có xương bé còn thấy khi ăn cá (theo gợi ý).
feedback_false.en: A fish has a backbone inside its body.
feedback_false.vi: Cá có xương sống bên trong thân.
> Hình là cá chép đang bơi, không thấy xương; ô Học dùng bộ xương khủng long, nên câu này áp ý vào một con vật khác.
> Gợi ý đổi 25/11 (SK-070 lô 1): bản trước "Remember the Backbone picture." · "Em nhớ lại ô Xương sống nhé." trỏ vào ví dụ một ô "Backbone" ("fish, birds and mammals"), mà app không đọc `examples` nữa. Gợi ý mới trỏ vào điều bé biết ở mâm cơm (xương cá), không nói Đúng hay Sai. Cần sinh lại hai clip `hint` (EN, VI).

### q4
id: c195016c-e913-4957-b2eb-de78eb52dc2f
format: single_choice
version: 1
dok: 2
prompt.en: Which one has a backbone, like you?
prompt.vi: Con nào có xương sống, giống em?
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê
hint.en: Remember the Insects picture.
hint.vi: Em nhớ hình Côn trùng nhé.
explanation_correct.en: Yes! A frog has a backbone inside.
explanation_correct.vi: Đúng rồi! Ếch có xương sống bên trong thân.
explanation_wrong.en: The answer is the frog. It has a backbone, like you.
explanation_wrong.vi: Đáp án là con ếch. Ếch có xương sống, giống em.
> dựa trên ô Backbone (`fact` "Fish, frogs and snakes have backbones.": ếch có xương sống) và ô Insects (câu chính "They have no backbone.": bướm là côn trùng). Nhện không có xương sống: ý chính hai. SK-161 (S): hint cũ chép ý chính hai (K12), đổi sang tên ô bé đã nghe; vòng 2 (L4) đổi `fact` ô Backbone và câu chính ô Insects để dấu hiệu nằm trong chữ ô.
> SK-114 (content-editor 01/12, vòng 2, nháp AI; pm chốt 01/12 điểm 1, ngoại lệ có lý do với luật "lượt đổi Chơi không sửa Quiz"): câu cũ `order_sequence` "Tap from six legs to the most legs." (bướm, nhện, cuốn chiếu) làm đúng việc của bảng Chơi `axis` ít chân tới nhiều chân, trùng cả ảnh cuốn chiếu, nên đổi sang `single_choice` như bài bốn (SK-081). Giữ vai câu q4 và DOK 2 (`syllabus-progression.md` mục 7).
> DOK 2: suy hai bước. Bướm có cánh như chim, nên bé dễ nghĩ bướm có xương sống; bé phải nhận ra bướm là côn trùng (ô "Insects" nêu bướm ở ví dụ, ảnh ô là châu chấu) rồi áp ý chính hai. Ếch da trơn, mềm, nên bé dễ nghĩ ếch không có xương; bé phải nhớ ếch là lưỡng cư (bài bốn), có xương sống. Ý chính một, hai trước đây chỉ có câu q2 hỏi (cá có xương sống); câu không đếm chân nên không lặp bảng Chơi hay câu q3.
> Ba lựa chọn: ếch (đáp án, bé đã gặp ở câu w3 hôm nay và bài bốn), nhện (ảnh nhện trên lá, bé đã gặp ở trang Từ mới), bướm (ảnh mới với bé). Đúng luật 6 ở `_topic.md`: có lựa chọn sai bé đã gặp; đáp án không là ảnh mới duy nhất (đáp án là ảnh quen, ảnh mới là lựa chọn sai).
> Gợi ý nhắc ý chính hai ("Insects and spiders have no backbone."), không gọi tên con nào; bé vẫn phải nhận ra bướm là côn trùng.
> Câu hỏi có "like you" để nối ý chính một ("You have a backbone.") và để khác chữ câu q5 bài tám ("Which one has a backbone?", con vật biển). Bài tám hỏi cùng ý với nhóm con vật khác (thân mềm, da gai), nên câu này là lần gặp đầu, bài tám là lần áp lại.
> Đã kiểm E2 (kiến thức phổ thông): lưỡng cư là động vật có xương sống; côn trùng, nhện không có xương sống (ghi chú ý chính ba và ô "Backbone" ví dụ hai, cùng bài).

#### option q4_frog
correct: true
label.en: frog
label.vi: con ếch
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước

#### option q4_butterfly
correct: false
feedback.en: A butterfly is an insect. No backbone!
feedback.vi: Bướm là côn trùng, không có xương sống.
label.en: butterfly
label.vi: con bướm
image.brief: [ảnh] Một con bướm đậu trên bông hoa, cánh mở, ảnh ngang, thấy rõ thân và chân; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): butterfly on flower wings open
image.alt.en: A butterfly on a flower
image.alt.vi: Con bướm đậu trên hoa
> SK-114 (01/12): hình gốc từ đây (trước là thẻ Chơi `tray_butterfly`, bỏ cùng giỏ; ảnh đã chọn, không tìm lại). Hai bài Explorer trỏ khoá cũ đã đổi sang `q4_butterfly` (`lon-len/con-vat-doi-hinh-dang`, `sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho`). SK-114 vòng 2: khoá giữ, nay là lựa chọn khung 5:2 (trước là thẻ thứ tự 1:1). **Designer:** mục `q4.q4_butterfly` là gốc `same_as` của sáu mục ở bài khác (`lon-len/con-vat-doi-hinh-dang` ba mục, `lon-len/vong-doi-cua-cay`, `sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho`, `bau-troi-ngay-va-dem/ngay-va-dem`), đang dùng crop 1:1; đổi crop gốc sang 5:2 thì các chỗ đó đổi theo, nên tách crop 1:1 ra chỗ khác trước.

#### option q4_spider
correct: false
feedback.en: A spider has eight legs and no backbone.
feedback.vi: Nhện có tám chân và không có xương sống.
label.en: spider
label.vi: con nhện
image.brief: [ảnh] Một con nhện màu cam chụp nghiêng trên nền xám trơn, thân chiếm khoảng một phần ba bề ngang khung 5:2, tám chân dài nổi rõ; khác loài, khác nền với nhện vườn của ô "Spiders"; không nanh to, không lông lá, không tay người, không chữ. Từ khoá tìm ảnh (EN): orange spider lateral view plain background
image.alt.en: An orange spider
image.alt.vi: Con nhện màu cam
> SK-077 phần C (đợt 4): ảnh nhện thứ hai, khác ảnh ô Học. SK-114 vòng 2: khoá giữ, nay là lựa chọn khung 5:2. SK-115 (02/12): designer đổi ảnh vì nhện trên lá quá nhỏ trong khung 5:2; `alt` đổi theo ảnh mới. Ảnh này **chỉ dùng ở câu q4**; từ `spider` giữ ảnh nhện linh miêu trên lá cũ (mục `vocab.spider` riêng).
> `alt` ba lựa chọn tả đồng đều (tên con vật và điều thấy được), không nói xương. Bỏ thẻ `q4_millipede` (designer: mục `arrange.arrange_millipede` đang `same_as` `q4.q4_millipede`; chép mục sang `arrange_millipede` trước khi bỏ).

### q5
id: 53678001-d5e5-4e39-bdfe-b69c813ca4c1
format: single_choice
version: 1
dok: 2
prompt.en: Which one has legs with little joints?
prompt.vi: Con nào có chân gập được ở nhiều khớp nhỏ?
image.brief: Dùng lại hình `q3` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): village house yard Vietnam morning
image.alt.en: A yard in a village
image.alt.vi: Sân nhà ở làng quê
hint.en: Look closely at the legs.
hint.vi: Em nhìn kỹ chân của từng con nhé.
explanation_correct.en: Yes! A crab's legs bend at little joints.
explanation_correct.vi: Đúng rồi! Chân cua gập được ở nhiều khớp nhỏ.
explanation_wrong.en: The answer is the crab. Its legs have joints.
explanation_wrong.vi: Đáp án là con cua. Chân cua có nhiều khớp.
> dựa trên ô Crabs (`fact` "A crab's legs bend at little joints."; ảnh cua đồng thấy các chân bò có khớp) và ý chính ba ("Their legs bend at lots of little joints."). Vòng 2 (L4): dấu hiệu "khớp" nay nằm ngay trong chữ ô Crabs (nhãn cũ "Crabs and shrimps").
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #1 bài 7 · q5): câu cũ "Which one has no backbone?" (ếch, chim sẻ, cua; ý hai, đã hỏi năm lần) đổi sang ý ba (chân gập ở nhiều khớp nhỏ), ý chỉ có một câu. Giữ ô q5, `single_choice`, DOK 2, ba lựa chọn (khớp Lộ trình câu 5). DOK 2: giun cũng không có xương sống, nên bé không chọn được theo "không xương sống"; bé phải nhìn chân. Hai lựa chọn sai đều không có chân (giun, rắn), vì chân ếch, chân chim cũng gập ở khớp (rà chữ tester 13/11 n10): câu không đặt con có xương sống có chân làm lựa chọn sai. Ảnh cua (ô Học), giun (bài sáu, câu q1), rắn (bài ba) bé đều đã gặp. Đổi cả câu: `prompt`, `hint`, hai `explanation`; lựa chọn mới `q5_worm`, `q5_snake`; bỏ `q5_frog`, `q5_sparrow` (dùng lại ảnh, không chỗ nào trỏ khoá của bài này).
> Hình câu hỏi là sân nhà, không dùng ruộng (gợi cua đồng).
> Khoa học (kiến thức phổ thông, content-editor E2 bỏ cờ): cua là động vật chân khớp (tên nhóm *Arthropoda* nghĩa là "chân có khớp"), chân có nhiều đốt nối bằng khớp, như ý chính ba; giun và rắn không có chân. Chữ cho bé không nói "chân khớp". Cờ cũ ở câu này ("vỏ cua là bộ xương ngoài") hết chỗ dùng vì câu không nói vỏ nữa.

#### option q5_worm
correct: false
feedback.en: A worm has no legs at all.
feedback.vi: Con giun không có cái chân nào.
label.en: worm
label.vi: con giun
image.brief: Dùng lại hình `q1_worm` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): earthworm on moist soil
image.alt.en: A worm on the soil
image.alt.vi: Con giun trên đất

#### option q5_snake
correct: false
feedback.en: A snake slides on its belly. No legs!
feedback.vi: Rắn trườn bằng bụng, không có chân.
label.en: snake
label.vi: con rắn
image.brief: Dùng lại hình `q5` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): green snake resting on branch
image.alt.en: A snake on the leaves
image.alt.vi: Con rắn nằm trên lá

#### option q5_crab
correct: true
label.en: crab
label.vi: con cua
image.brief: Dùng lại hình `explore_crabs`. Từ khoá tìm ảnh (EN): freshwater rice field crab mud
image.alt.en: A crab on the mud
image.alt.vi: Con cua trên bùn

### q6
id: 9c990cc0-c61f-4584-a21b-2c13394e4229
format: true_false
version: 1
dok: 2
misconception: bugs_not_animals
prompt.en: An ant is an animal.
prompt.vi: Con kiến là một con vật.
image.brief: Dùng lại hình `tray_ant`. Từ khoá tìm ảnh (EN): weaver ant on leaf close up
image.alt.en: An ant on a leaf
image.alt.vi: Con kiến trên lá
answer: true
hint.en: Remember the Animals picture.
hint.vi: Em nhớ hình Con vật nhé.
explanation_correct.en: Yes! An ant moves and finds food.
explanation_correct.vi: Đúng rồi! Con kiến tự đi và tự tìm thức ăn.
explanation_wrong.en: This is true. An ant moves and finds food.
explanation_wrong.vi: Câu này đúng. Con kiến tự đi và tự tìm thức ăn.
> dựa trên ô Animals của bài con-vat-nuoi-trong-nha (con vật tự di chuyển và tự tìm thức ăn; gà mẹ và gà con). SK-161 (S): hint cũ "Does it move and find food?" là câu có/không nhắc đáp án (K12).
feedback_false.en: An ant moves and finds its own food.
feedback_false.vi: Kiến tự đi lại và tự tìm thức ăn.
> Câu misconception (`bugs_not_animals`): nhiều bé nghĩ "con vật" chỉ là con có lông, có bốn chân, còn kiến, sâu bọ là "bọ", không phải con vật. Bé giữ quan niệm này sẽ chạm ngón cái xuống.
> DOK 2: áp định nghĩa "con vật tự di chuyển và tự tìm thức ăn" của bài một vào một con vật nhỏ, không có xương sống. Gợi ý nhắc đúng định nghĩa đó, không nói Đúng hay Sai.

## Từ vựng

### backbone
id: faea959f-ba01-4b50-8ff8-ee54b148fe24
tier: core
term.en: backbone
term.vi: xương sống
example.en: You have a backbone, too.
example.vi: Em cũng có xương sống.
image.brief: Dùng lại hình `t_rex` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): Tyrannosaurus rex skeleton museum mount side view horizontal posture
image.alt.en: A T. rex skeleton in a museum
image.alt.vi: Bộ xương khủng long bạo chúa trong bảo tàng

### insect
id: 9cbd0b7e-c93e-43a3-908c-5620ab51d9db
tier: core
term.en: insect
term.vi: côn trùng
example.en: An insect has six legs.
example.vi: Côn trùng có sáu chân.
image.brief: Dùng lại hình `explore_insects`. Từ khoá tìm ảnh (EN): grasshopper on leaf side view
image.alt.en: A grasshopper on a leaf
image.alt.vi: Con châu chấu trên lá

### spider
id: 4f7dea44-82c5-427f-9374-cf465bdfb53b
tier: core
term.en: spider
term.vi: con nhện
example.en: A spider has eight legs.
example.vi: Con nhện có tám chân.
image.brief: [ảnh] Một con nhện linh miêu nhỏ màu nhạt đứng trên lá xanh, thấy rõ tám chân, crop 2:1; khác ảnh nhện vườn của ô "Spiders"; không nanh to, không tay người, không chữ. Từ khoá tìm ảnh (EN): small spider on green leaf eight legs
image.alt.en: A spider on a leaf
image.alt.vi: Con nhện trên lá
> SK-077 phần C (đợt 4): ảnh nhện thứ hai (ảnh nhện ô Học đã đủ ba chỗ: ô Học, thẻ Chơi, câu q3). SK-115 (02/12): câu q4 đổi sang ảnh nhện cam; từ này giữ ảnh nhện linh miêu trên lá (đã chọn ở `vocab.spider`), nên brief thôi "Dùng lại hình `q4_spider`".

### crab
id: 10b07f2e-4ab9-4354-8834-24abf507bfb9
tier: extra
term.en: crab
term.vi: con cua
example.en: A crab has two big claws.
example.vi: Con cua có hai cái càng to.
image.brief: Dùng lại hình `explore_crabs`. Từ khoá tìm ảnh (EN): freshwater rice field crab mud
image.alt.en: A crab on the mud
image.alt.vi: Con cua trên bùn

> SK-161 (S, 10/12): bỏ khối từ vựng `arthropod` (id `e069d021-7271-4e71-a43f-61c2adb924aa`, term "arthropod" · "động vật chân khớp", `tier: extra`, ví dụ "A shrimp is an arthropod, too.") vì K14 Explorer ≤ 2 khái niệm: gn/07 còn backbone, insect. Không câu Quiz hay bài Explorer nào hỏi lại từ này (grep `arthropod` trong `.md`: chỉ bài này, `_topic.md` và ghi chú Scientist `da-dang-su-song/03` "đã là core Explorer": **báo pm/dev A1 chạy lại `terms` Scientist**; nếu K14 Scientist bài 03 tăng quá trần thì pm quyết đưa từ về Explorer hay miễn). Khoá ảnh `vocab.arthropod` (dùng `tray_shrimp` *Hô hấp*) thành mồ côi → dev/designer, KHÔNG đổi `tray_shrimp`, `q1_shrimp`.
> (Phần còn lại của khối `arthropod` cũ, đã bỏ: `alt` "A shrimp in water" · "Con tôm dưới nước"; tên VI "chân khớp" so với "chân đốt" vẫn [CẦN KIỂM] ở `_topic.md`, pm chốt.)

## Thưởng

### weaver_ant_card
id: 4f749eed-902e-4ab1-af73-843a0b15f827
set: animals
rarity: rare
name.en: Weaver ant
name.vi: Kiến vàng
tag.en: A farmer's helper
tag.vi: Bạn của nhà nông
fact.en: Farmers use weaver ants to guard fruit trees.
fact.vi: Nông dân nuôi kiến vàng để bảo vệ vườn cam, vườn bưởi.
image.brief: [ảnh] Một đàn kiến vàng đang kéo lá kết tổ trên cành cây ăn quả, ảnh ngang, chụp cận; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): weaver ants building leaf nest
image.alt.en: Weaver ants making a leaf nest
image.alt.vi: Đàn kiến vàng làm tổ bằng lá
> [CẦN KIỂM] Nông dân ở đồng bằng sông Cửu Long nuôi kiến vàng trong vườn cam quýt, bưởi để kiến bắt sâu hại (biên tập nhớ). Câu EN tám từ.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q2, q3, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật, ảnh ngang, con vật nằm ngang khung. Một câu, một kệ một loại hình.
- **Ảnh cần tìm (bảy):** châu chấu trên lá; nhện vườn trên mạng tơ; cua đồng trên bùn; cuốn chiếu trên lá khô; kiến trên lá; bướm trên hoa; đàn kiến vàng làm tổ (thẻ).
- **Không gây sợ:** nhện nhỏ, chụp vừa, không cận răng nanh, không phải nhện lông to; cuốn chiếu trên lá, không bò trên da người. Không có ảnh rết, bọ cạp (chỉ có trong ví dụ chữ).
- **Dùng lại:** *Hô hấp* (`tray_sparrow`, `tray_egret`, `tray_shrimp`, `q3`), *Khủng long* (`t_rex` cho ô Xương sống và từ `backbone`, chép mục gốc; `w3_lizard`, `q4_frog`), bài 1 (`w1`), bài 2 (`explore_fur`, `q5_bat` dơi đang bay; trước SK-114 vòng 3 ghi nhầm `tray_bat`), bài 4 (`explore_fish`, `q1`).
- **q4 (`single_choice`, từ SK-114 vòng 2, 01/12), không ảnh mới:** ba lựa chọn khung 5:2, con vật cùng cỡ trong khung: `q4_frog` (ếch đồng nhìn thẳng, chép mục `q4_frog` *Khủng long* như câu w3), `q4_butterfly` (bướm trên hoa, khoá giữ, crop 1:1 → 5:2), `q4_spider` (nhện trên lá, khoá giữ, crop 1:1 → 5:2). Designer: thêm `q4.q4_frog`; đổi crop `q4.q4_butterfly`, `q4.q4_spider`; bỏ `q4.q4_millipede`. **Hai việc trước khi đổi:** (1) `q4.q4_butterfly` là gốc `same_as` của sáu mục ở bài khác, đang dùng crop 1:1: tách crop 1:1 ra (chép mục vào các chỗ đó hoặc giữ một mục gốc 1:1 khác); (2) `arrange.arrange_millipede` đang `same_as` `q4.q4_millipede`: chép mục sang trước khi bỏ.
- *(Lịch sử)* q4 `order_sequence` (tới 01/12): bướm, nhện (ảnh thứ hai), cuốn chiếu cắt cùng cỡ trong khung.
- **Ảnh mới (đợt 4), một ảnh:** nhện nhỏ trên lá, thấy rõ tám chân, khác ảnh nhện vườn của ô "Spiders". Cùng luật "không gây sợ" như ảnh nhện cũ. Từ SK-115 (02/12) ảnh này chỉ còn ở từ `spider`.
- **Ảnh mới SK-115 (designer 02/12), hai ảnh:** nhện cam nhìn nghiêng trên nền xám (lựa chọn `q4_spider`, khung 5:2); tôm xanh nhìn ngang trên cát (thẻ Chơi `arrange_shrimp`, thay ảnh tôm *Hô hấp*).
- **Chơi `arrange_board` `axis` (SK-114 F1, 01/12), không ảnh mới:** bốn thẻ crop vuông 1:1 (khung `arrange_card`), toàn ảnh chụp, con vật chiếm cùng một phần khung, **thấy chân đếm được** (bé đếm chân để đặt): `tray_ant` (kiến, sáu chân), `arrange_spider` (nhện vườn `explore_spiders`, tám chân), `arrange_shrimp` (tôm, hàng chân dưới thân; tới SK-115 là `tray_shrimp` của *Hô hấp*, từ 02/12 là ảnh tôm xanh riêng của bài), `arrange_millipede` (cuốn chiếu `explore_millipedes`, hàng chân dày). Designer: chuyển `tray.tray_ant` → `arrange.tray_ant`, `tray.tray_butterfly` → `q4.q4_butterfly` (cùng ảnh); thêm `arrange.arrange_spider`, `arrange.arrange_shrimp`, `arrange.arrange_millipede` (dùng lại ảnh có sẵn, crop vuông); bỏ `tray.tray_six`, `tray.tray_more`, `tray.tray_spider`, `tray.tray_shrimp`. Ảnh tôm cắt vuông không thấy chân thì báo content-editor (phương án: đổi thẻ ba sang cua, khi đó bớt từ `crab` sang ảnh khác cho đủ luật ba chỗ).
- *(Lịch sử)* Màn giỏ SK-071 đợt 4 (27/11 tới 01/12): giỏ "Six legs" là châu chấu (thẻ: kiến, bướm), giỏ "More than six legs" là cuốn chiếu (thẻ: nhện, tôm).
- **Màu** (rà chữ tester 13/11 N1): Học: xương sống `do_son`, côn trùng `vang_hoe`, nhện `nau_dat`, cua và tôm `cham`, rất nhiều chân `gi_dong`. Bảng ráp hình không có màu nhóm (app lo).
- **Số chỗ dùng mỗi ảnh trong bài** (cập nhật SK-114, 01/12; chốt sau `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ | Hiện trong lượt |
  | --- | --- | --- | --- |
  | `explore_spiders` nhện vườn | ô Học, thẻ Chơi `arrange_spider`, q3 | 3 | 1 |
  | `tray_ant` kiến | thẻ Chơi, q1_ant, q6 | 3 | 2 (q1 đáp án "côn trùng"; q6 "kiến là con vật") |
  | `explore_insects` châu chấu | ô Học, từ `insect` | 2 | 0 |
  | `explore_millipedes` cuốn chiếu | ô Học, thẻ Chơi `arrange_millipede` | 2 | 0 |
  | `explore_crabs` cua | ô Học, q5_crab, từ `crab` | 3 | 1 |
  | `tray_shrimp` tôm (*Hô hấp*) | q1_shrimp, từ `arthropod` | 2 | 1 |
  | ảnh mới `arrange_shrimp` tôm xanh nhìn ngang (SK-115) | thẻ Chơi `arrange_shrimp` | 1 | 0 |
  | `q4_butterfly` bướm (gốc từ SK-114) | q4_butterfly | 1 | 1 |
  | `q4_spider` nhện cam (ảnh mới SK-115) | lựa chọn q4 | 1 | 1 |
  | `vocab.spider` nhện linh miêu trên lá (ảnh đợt 4) | từ `spider` | 1 | 0 |
  | `t_rex` bộ xương | ô Học "Backbone", từ `backbone` | 2 | 0 |
  | `tray_sparrow` chim sẻ | q1_sparrow | 1 | 1 |
  | `q4_frog` ếch | w3, q4_frog | 2 | 2 (w3 "ếch đẻ trứng dưới nước"; q4 "có xương sống") |
  | các ảnh còn lại (thỏ, vịt, dơi, cá chép, giun, rắn, đàn kiến vàng, góc vườn, ao làng, sân nhà) | một chỗ mỗi ảnh | 1 | ≤ 1 |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` năm nhóm + `word_list` (backbone, insect, spider). Chơi (SK-114 F1, 01/12) `arrange_board` (`arrange`), `layout: axis`, bốn ô, không ô mốc, bốn thẻ bé đặt (`tray_ant`, `arrange_spider`, `arrange_shrimp`, `arrange_millipede`), không `axis.*`; Explorer `one_slot_at_a_time`; `thinking_tool: spectrum` ở frontmatter; block mới, `id` để trống (chạy `ids`). Thẻ kiến giữ khoá `tray_ant` vì bài khác trỏ tới. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Sai, w3 Đúng). Quiz `single_choice` (q1, q4, q5), `true_false` (q2 Đúng, q3 Sai, q6 Đúng). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`bugs_not_animals`). Câu q4 đổi từ `order_sequence` sang `single_choice` ở SK-114 vòng 2 (01/12): giữ `id`, đổi `format`, bỏ `answer` và ba `item`, thêm ba `option` (`q4_frog` đúng, `q4_butterfly`, `q4_spider`); clip cũ của câu q4 hết chỗ dùng, trừ hai nhãn "butterfly" · "con bướm", "spider" · "con nhện" cùng chữ (sinh lại nếu clip đặt theo khoá cũ `item`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn). Bài không còn câu `order_sequence`.
- **Màn Chơi, ví dụ để kiểm (từng ô một):** mở màn → đọc `start`; ô một sáng; chạm Con nhện → nảy về, đọc "Count its legs on both sides."; chạm Con kiến → vào ô một, ô hai sáng; chạm Cuốn chiếu → nảy về; chạm Con tôm → nảy về (lần hai) → thẻ Con nhện sáng; chạm Con nhện, Con tôm, Cuốn chiếu → đọc `done`, mũi tên sang Quiz. Không nút Xong. Reduce Motion: không nảy.
- *(Lịch sử)* Chơi 27/11 tới 01/12: `sort_into_groups` hai giỏ (`tray_six`, `tray_more`), bốn thẻ.
- **Bộ thẻ** `set: animals` như sáu bài trước.
- **Syllabus:** bài mới, chưa có trong `content/syllabus.json`; PM/phiên chính thêm trước khi chạy `ids` (không có `oak_lessons`).
- **Từ EN có thể ngoài Starters/Movers:** backbone, insect, joints, millipede, centipede, scorpion, grasshopper, arthropod, claws, weaver ant.
