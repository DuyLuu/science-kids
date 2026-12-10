---
id: a960bee5-74c1-47d1-bdcf-f93222442d28
topic: lon-len
slug: con-vat-doi-hinh-dang
order: 4
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: Animals that change shape
vi: Con vật đổi hình dạng
> Giữ đúng tên ở `content/syllabus.json` (key `new-life`, bài số bốn).

## Mục tiêu
en: I can tell how frogs and butterflies change.
vi: Em kể được con ếch, con bướm đổi hình dạng ra sao.
> Trạng thái: **nháp do AI soạn, chưa duyệt; soi Explorer lô E3 (SK-163, 11/12).** Ticket gốc SK-053.
> Ticket ghi "I can tell how a frog and a butterfly change." (mười từ); đổi sang số nhiều còn tám từ. Câu VI giữ đúng ticket.
> Sườn: Oak Y2 *New life* L4 `changes-in-animal-life-cycles` (vòng đời cho thấy con vật lớn lên, thay đổi; ví dụ trứng ếch → nòng nọc → ếch con → ếch) và misconception của L2 (con non không phải lúc nào cũng là bản thu nhỏ của bố mẹ; sâu và bướm, nòng nọc và ếch). Ý "có con không giống bố mẹ" của L1 nằm ở bài này. Bỏ phần "ghi lại bằng ảnh, nhật ký, theo dõi nhiều ngày" của L4 (SK-053). Không chép câu, hình, ví dụ của sườn.
> Ranh giới (SK-053): *Gọi tên và nhóm động vật* bài 4 đã dạy ếch đẻ trứng trong nước, "A tadpole is a baby frog", và câu q4 xếp trứng ếch → nòng nọc → ếch. Bài này nhắc lại ở Khởi động w1; phần mới là **các chặng giữa** (nòng nọc mọc chân, ếch con còn đuôi) và **vòng đời con bướm**. Câu xếp thứ tự ở đây là sâu → nhộng → bướm, không lặp câu của bài đó.
> Bướm: dùng đúng một loài cho cả bốn hình (bướm cải trắng *Pieris rapae*, cùng loài với ảnh sâu của *Chuỗi thức ăn* bài 2). Chữ bé nghe nói "this caterpillar" · "con sâu này", không nói con sâu nào cũng thành bướm. Dùng "chrysalis" · "nhộng"; không dùng chữ chỉ tổ tơ của tằm, bướm đêm.

## Ý chính
1.en: Some babies look like their parents.
1.vi: Có con non giống bố mẹ.
2.en: A tadpole grows into a frog.
2.vi: Nòng nọc lớn lên thành con ếch.
3.en: This caterpillar becomes a butterfly.
3.vi: Con sâu này lớn lên thành con bướm.
> K1–K16 (SK-163, 11/12): K1 ô đầu ảnh trâu mẹ và nghé; K2 mỗi ô một ý; K3 "tadpole" cùng hình vòng ếch, "chrysalis" lần đầu ở thẻ Chơi có hình riêng, "cabbage white" cùng hình vòng bướm; K4 không có ý bé không thấy; K5 mạch kể giống mẹ, nòng nọc thành ếch, sâu, bướm; K6 câu ≤ 8 từ, `fact` ô Tadpole còn một mệnh đề; K8, K9 ý chính ghép câu chính ô; K10 mọi câu có dòng dựa trên; K11 không phủ định ở prompt; K12 hint chỉ điều bé thấy hay đã nghe; K13 một lý do; K14 = 0 (tadpole, caterpillar, chrysalis là tên thấy được); K15 `fact` một ý; K16 không số.
> Lệch chữ "Bảng soạn": ý ba "A caterpillar becomes a butterfly." đổi "A" thành "This" cho khớp câu VI "Con sâu này" và luật SK-053 (nhiều loài sâu thành bướm đêm).
> Từ cụ thể tới trừu tượng: con non giống mẹ (nghé), con non khác hẳn mẹ (nòng nọc), rồi một vòng đời có bốn hình rất khác nhau (bướm).

## Khởi động

> Hai câu. w1 ôn *Gọi tên và nhóm động vật* bài 4 (ếch đẻ trứng trong nước), theo SK-053; câu mới. Không ôn *Chuỗi thức ăn* bài 2 vì câu q1 của bài đó đã hỏi "What is food for a caterpillar?". w2 ôn bài 3 hôm trước (vịt con nở từ trứng vịt).

### w1
id: 7a3c80d9-82c6-4fb4-8c26-ce4284b6d1bc
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/ca-va-luong-cu
> ôn bài goi-ten-va-nhom-dong-vat/ca-va-luong-cu, ô Amphibians (`fact` "Frogs lay soft, jelly-like eggs in water.", hình ếch)
prompt.en: Frogs lay their eggs in water.
prompt.vi: Ếch đẻ trứng dưới nước.
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước
answer: true
hint.en: Think of where tadpoles swim.
hint.vi: Em nghĩ xem nòng nọc bơi ở đâu nhé.
explanation_correct.en: Yes! Tadpoles hatch from them in the water.
explanation_correct.vi: Đúng rồi! Nòng nọc nở ra từ trứng ở dưới nước.
explanation_wrong.en: This is true. Frog eggs float in water.
explanation_wrong.vi: Câu này đúng. Trứng ếch nổi dưới nước.
feedback_false.en: Frog eggs float in ponds and rice fields.
feedback_false.vi: Trứng ếch nổi trên ao, trên ruộng.
> Câu mới; bài nguồn có ví dụ "they lay eggs in water" ở ô Amphibians, không có câu hỏi này. Từ SK-070 lô 1 (25/11) app không đọc ví dụ đó; ý này nay ở `fact` ô Amphibians ("Frogs lay soft, jelly-like eggs in water.").

### w2
id: 78a44c81-b527-422c-9c9d-23e21d807d5e
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lon-len/con-vat-de-trung
> ôn bài lon-len/con-vat-de-trung, ô Ducklings (câu chính "Ducklings and baby turtles hatch, too.", hình vịt con)
prompt.en: What hatches from a duck egg?
prompt.vi: Từ quả trứng vịt nở ra con gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Each egg hatches its own kind of baby.
hint.vi: Trứng của con nào thì nở ra con non của con ấy.
explanation_correct.en: Yes! Ducklings hatch from duck eggs.
explanation_correct.vi: Đúng rồi! Vịt con nở ra từ trứng vịt.
explanation_wrong.en: The answer is the ducklings. They become ducks.
explanation_wrong.vi: Đáp án là đàn vịt con. Vịt con lớn lên thành vịt.
> Lựa chọn sai là nòng nọc (cũng nở từ trứng, nhưng trứng ếch), không phải gà con (lông vàng giống vịt con, khó phân biệt bằng mắt; luật Explorer số bảy).

#### option w2_ducklings
correct: true
label.en: ducklings
label.vi: vịt con
image.brief: Dùng lại hình `explore_ducklings` ở bài `lon-len/con-vat-de-trung`. Từ khoá tìm ảnh (EN): ducklings
image.alt.en: Fluffy yellow babies
image.alt.vi: Những con non lông vàng
> `alt` riêng ở chỗ này (`alt` gốc "A group of fluffy ducklings" có chữ "duck" của câu hỏi); ảnh, key giữ như hình gốc.
> 19/11 bỏ "on the grass" · "trên cỏ": ảnh thật chụp đàn vịt con trong hộp, không có cỏ (designer, SK-053 mục 3).

#### option w2_tadpoles
correct: false
feedback.en: Tadpoles hatch from frog eggs.
feedback.vi: Nòng nọc nở ra từ trứng ếch.
label.en: tadpoles
label.vi: nòng nọc
image.brief: Dùng lại hình `explore_tadpoles` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): tadpoles swimming shallow water
image.alt.en: Tadpoles in water
image.alt.vi: Nòng nọc dưới nước

## Học

> Câu hỏi trục: How do some baby animals change as they grow? · Có con non lớn lên đổi hình dạng thế nào?
> Bốn ô: nghé giống mẹ (con non giống bố mẹ), vòng đời ếch, con sâu bướm cải trắng, vòng đời bướm. Ô 2 và ô 4 là hình ghép dạng vòng tròn từ ảnh chụp và mũi tên (SK-053 quyết định 8), không chữ.
> Lời dặn an toàn ở ô Caterpillar: chỉ nhìn, không sờ sâu (sâu róm gây ngứa; ví dụ ba, từ SK-070 lô 3 không còn được đọc, Quyết định 37). Không câu nào rủ bé bắt ếch, nòng nọc, sâu.
> SK-070 lô 3 (26/11, nháp AI): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Lời dặn "chỉ nhìn, không sờ sâu" (ví dụ ba ô Caterpillar, SK-053 mục An toàn) không còn được đọc và không vào `fact` (PM chốt bỏ 26/11, Quyết định 37: SK-053 chỉ buộc "không câu nào rủ bé sờ sâu"); `fact` ô Caterpillar là sự thật tự nhiên (sâu lột da khi lớn). Ý câu q3 ("bướm này đẻ trứng trên lá cải", ví dụ ba ô Butterfly) nay ở `fact` ô Butterfly. Ý câu w2 bài 5 ("con bướm chui ra từ nhộng", ví dụ hai ô Butterfly) dựa vào câu chính ô Butterfly, hình vòng bướm (sâu, nhộng, bướm) và câu q4 (xếp sâu, nhộng, bướm). Ý câu q5 ("mèo con trông như mèo nhỏ", ví dụ hai ô Like mum) dựa vào câu chính ô Like mum và câu chính ô Kittens bài 2 ("A kitten grows into a cat."); câu q5 vẫn là DOK 2. Gợi ý câu q1 ("Think of who eats the cabbage leaves.") dựa vào ảnh ô Caterpillar (sâu trên lá cải). Không `fact` nào nói ý sửa câu q6 (`young_look_like_parents`, Quyết định 26). Bảng hệ quả ở SK-070 mục "Content-editor lô 3".

### explore
id: 7452b3ea-0b0a-4651-9074-e10a0deafdd6
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_like
label.en: Like mum
label.vi: Giống mẹ
color: vang_hoe
sentence.en: Some babies look like their parents.
sentence.vi: Có con non trông giống bố mẹ.
fact.en: Buffalo mums have horns, too.
fact.vi: Trâu mẹ cũng có sừng đấy.
> Đã kiểm SK-111 (Animal Diversity Web, National Geographic) Ở trâu nước, cả con đực lẫn con cái đều có sừng (sừng con cái nhỏ hơn). Nguồn (đã mở 26/11): Animal Diversity Web (University of Michigan Museum of Zoology), "Bubalus bubalis", https://animaldiversity.org/accounts/Bubalus_bubalis/ ("Both sexes bear horns, although those of the female are smaller than those of the male."); National Geographic, "Water buffalo", https://www.nationalgeographic.com/animals/mammals/facts/water-buffalo ("Females are smaller in size and weight, but they also have horns, although they are proportionately smaller."). Ý "nghé lớn lên mọc sừng" không có nguồn tổ chức nào, nên câu không nói.
> Đổi 26/11 (tester lô 3, Nên sửa 2, 3; chốt sau khi mở link): bản "A buffalo calf drinks mum's milk for months." trùng ảnh và trùng ý với `fact` ô Milk bài 2, lại không nói ý ô "Like mum"; bản nháp "Buffalo calves grow horns, just like mum." không có nguồn cho vế nghé mọc sừng. Câu chốt nói một chi tiết bất ngờ về trâu mẹ, hợp ô "Like mum" (bé nhìn mẹ để biết nghé lớn lên trông thế nào). Không nói mệnh đề sửa câu q6 ("A tadpole does not look like a frog."; Quyết định 26). Câu chính sáu từ, `fact` năm từ (chữ in mười một). Quyết định 30: "horns" có thể ngoài Starters/Movers (một từ). Không trùng câu ví dụ từ vựng. Nguồn ADW "Females nurse their calves from 6 to 9 months." (đã mở) không dùng nữa vì bỏ ý bú sữa.
> Ảnh (sửa 27/11, SK-070 lô 4, Quyết định 39, "Designer lô 4"): ô nay có khung riêng, cắt từ cùng ảnh gốc của ô Milk bài 2, thấy cả trâu mẹ (đầu cúi gặm cỏ, hai sừng cong) và nghé đứng bú phía sau. Câu nói điều nhìn thấy được trong khung mới. Khung cũ (`same_as` ô Milk) không thấy sừng; tester kiểm sừng thấy rõ ở cỡ ô Học với asset mới.
image.brief: [ảnh] Trâu mẹ có hai sừng cong cúi gặm cỏ, nghé đứng phía sau bú sữa, thấy cả hai con; đồng cỏ, trời sáng; không người, không chữ. Khung vuông ô Học, cắt riêng từ cùng ảnh gốc của ô `explore_calf` bài `lon-len/con-vat-de-con`. Từ khoá tìm ảnh (EN): water buffalo mother horns calf; water buffalo cow and calf grazing
image.alt.en: A buffalo mum and her calf
image.alt.vi: Trâu mẹ và nghé
examples.1.en: a calf looks like a small buffalo
examples.1.vi: nghé trông như con trâu nhỏ
examples.2.en: a kitten looks like a small cat
examples.2.vi: mèo con trông như con mèo nhỏ
examples.3.en: some babies look very different
examples.3.vi: có con non trông khác hẳn bố mẹ
> Ví dụ ba dẫn sang ô 2, 3, 4. "Bố mẹ" ở đây nói về con vật (SK-053 chỉ tránh giả định ở người).

#### group explore_frog
label.en: Tadpole to frog
label.vi: Nòng nọc thành ếch
color: cham
sentence.en: A tadpole grows into a frog.
sentence.vi: Nòng nọc lớn lên thành con ếch.
fact.en: A tadpole eats plants in the water.
fact.vi: Nòng nọc ăn cây cỏ dưới nước.
> SK-163 (K6, K15): `fact` cũ "Most tadpoles eat plants, but frogs eat insects." có hai mệnh đề nối "but"; rút còn một ý (nòng nọc ăn cây cỏ), cùng nguồn Woodland Trust, St Andrews ở dòng `>` ngay dưới. Câu chính 6 + `fact` 7 = 13 từ.
> Đã kiểm SK-111 (Woodland Trust, University of St Andrews) Phần lớn nòng nọc ăn tảo, cây nhỏ dưới nước; ếch trưởng thành ăn côn trùng, sâu bọ. Nguồn (đã mở 26/11): Woodland Trust, "What do frogs eat?", https://www.woodlandtrust.org.uk/blog/2019/03/what-do-frogs-eat/ ("Tadpoles eat algae in the ponds they grow in." · "Small frogs eat insects such as flies and moths, as well as snails, slugs and worms."); University of St Andrews, Tadpoles, "Food chains", https://tadpoles.wp.st-andrews.ac.uk/kids/food-chains/ ("Young tadpoles feed by grazing the surface of pond weeds and also eating tiny floating plants called algae."). St Andrews ghi nòng nọc lớn có ăn con vật nhỏ, nên giữ chữ "Most".
> Không nói nòng nọc là cá, không nói mang (câu q2 "A tadpole grows into a fish.", Sai). Không nói ý sửa câu q6. Khác `fact` lô 1 #1 bài 4 ("Tadpoles grow legs, then lose their tails.") và #2 bài 4 ("Pond plants give tadpoles a place to hide."): khác ý (thức ăn đổi khi lớn). Không cảnh săn mồi chi tiết ("eat insects" là thức ăn, không tả bắt). Luật 7: hình vòng ếch, không thấy thức ăn.
image.brief: [sơ đồ ghép ảnh] Khung vuông, năm ảnh tròn cùng cỡ xếp thành một vòng theo chiều kim đồng hồ: trứng ếch (`q4_eggs` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`), nòng nọc (`explore_tadpoles` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`), nòng nọc mọc chân (`tray_tadpole_legs`), ếch con còn đuôi (`tray_froglet`), ếch (`q4_frog` ở bài `khung-long/khung-long-la-gi`); giữa hai ảnh liền nhau là một mũi tên cong chỉ theo chiều kim đồng hồ, mũi tên cuối từ ếch về trứng ếch; nền giấy trơn; không chữ, không số, không nét viền.
image.alt.en: Frog eggs, tadpoles and frogs in a circle
image.alt.vi: Trứng ếch, nòng nọc và ếch xếp thành vòng
examples.1.en: tiny eggs hatch into tadpoles
examples.1.vi: trứng ếch nở thành nòng nọc
examples.2.en: tadpoles grow legs
examples.2.vi: nòng nọc mọc chân
examples.3.en: the tail gets shorter
examples.3.vi: đuôi ngắn dần
examples.4.en: a young frog hops onto land
examples.4.vi: ếch con nhảy lên bờ
> Năm ảnh nên cùng một nhóm ếch (SK-053; ếch đồng hay họ ếch nhái thật). Ảnh trứng ếch, nòng nọc, ếch đã có từ chủ đề số một; designer ghi loài của từng ảnh, không khớp thì báo content-editor.
> Ảnh thật (designer 19/11, SK-053 mục 9): năm ảnh khác loài nhưng đều là ếch, không có cóc (trứng *Rana*, nòng nọc mọc chân, ếch con chưa rõ loài, ếch *Hoplobatrachus rugulosus*). Đã rà: chữ bé nghe nói "a tadpole", "a frog" chung, không nói cùng một con; giữ chữ. Lượt 2 (19/11, tester B3): designer đổi ảnh nòng nọc mọc chân sang ảnh chân sau thấy rõ (không ghi loài) và ghép lại hình vòng; `alt` "A tadpole with tiny back legs" · "Nòng nọc mới nhú hai chân sau" vẫn đúng. Không câu hỏi nào bắt bé nhìn ra chân trong ảnh.
> [CẦN KIỂM] Ếch: trứng → nòng nọc → nòng nọc mọc hai chân sau, rồi hai chân trước → ếch con còn đuôi (đuôi tiêu dần, không rụng) → ếch.

#### group explore_caterpillar
label.en: Caterpillar
label.vi: Con sâu
color: gi_dong
sentence.en: This caterpillar eats cabbage leaves.
sentence.vi: Con sâu này ăn lá cải.
> SK-163 vòng 2 (X2, 11/12): câu chính cũ "This caterpillar hatched from a tiny egg." nói trứng mà hình (sâu trên lá cải) không có trứng (K3). Câu mới là điều thấy trong hình, và đưa dấu hiệu "cabbage" của q3 vào câu chính ô Học (K10); ý trứng nở ra sâu vẫn ở `explanation_correct` q3 và ô Butterfly. Cần clip mới cho câu chính (EN, VI).
fact.en: This caterpillar sheds its skin as it grows.
fact.vi: Con sâu này lột da khi lớn dần.
> [CẦN KIỂM] Sâu bướm cải trắng (*Pieris rapae*) lột da bốn lần trong lúc lớn. Nguồn (đã mở 26/11): Animal Diversity Web (University of Michigan Museum of Zoology), "Pieris rapae", https://animaldiversity.org/accounts/Pieris_rapae/ ("During this period of development, the larvae undergo five instars and four molts."); Florida Museum of Natural History, "Butterfly Life Cycle" (PDF), https://www.floridamuseum.ufl.edu/wp-content/uploads/sites/16/2022/08/Butterfly-Life-Cycle.pdf ("their skin … becomes tight and eventually splits and sheds, revealing new skin beneath. This is called molting and occurs several times as the larva grows."). SK-111 giữ cờ: dòng số liệu (số lần lột); Animal Diversity Web đỡ đúng số bốn, chờ người kiểm.
> Đổi 26/11 (PM, Quyết định 37): bản đầu "Some caterpillars have hairs that make skin itch." là lời dặn an toàn không bắt buộc (SK-053 chỉ buộc "không câu nào rủ bé sờ sâu"), lại nói loài sâu không có trong ảnh. Câu mới là sự thật tự nhiên hợp chủ đề *Lớn lên*, nói "this caterpillar" theo quy ước chủ đề, khớp ảnh sâu xanh trên lá cải. Không nói ý sửa câu q6 ("A baby animal always looks like its parents."): lột da không phải đổi hình dạng. Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Quyết định 30: "sheds" là từ ngoài Starters/Movers duy nhất. Khác `fact` lô 2 #3/2 ("Many caterpillars eat their own eggshell first.") và thẻ bướm ("Butterflies taste food with their feet."). Không câu nào rủ bé bắt, sờ sâu.
image.brief: Dùng lại hình `explore_plant_food` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): cabbage white caterpillar eating leaf
image.alt.en: A caterpillar on a cabbage leaf
image.alt.vi: Con sâu trên lá cải
examples.1.en: it eats cabbage leaves
examples.1.vi: sâu ăn lá cải
examples.2.en: it grows bigger and bigger
examples.2.vi: sâu lớn dần, lớn dần
examples.3.en: look, but do not touch it
examples.3.vi: em chỉ nhìn, không sờ vào sâu nhé
> Ảnh gốc đã ghi loài *Pieris rapae* (file chọn ảnh `chuoi-thuc-an-la-gi.json`).
> Ví dụ ba là lời dặn an toàn (SK-053: sâu róm gây ngứa). Từ SK-070 lô 3 không còn được đọc; PM chốt bỏ 26/11, Quyết định 37 (cùng mức lời dặn hạt, Quyết định 34). Bài vẫn giữ: không câu nào rủ bé bắt, sờ sâu.
> [CẦN KIỂM] Sâu bướm cải trắng nở từ trứng đẻ trên lá cây họ cải, ăn lá cải.

#### group explore_butterfly
label.en: Butterfly
label.vi: Con bướm
color: nau_dat
sentence.en: This caterpillar becomes a butterfly.
sentence.vi: Con sâu này lớn lên thành con bướm.
fact.en: Cabbage white butterflies lay eggs one by one.
fact.vi: Bướm cải trắng đẻ trứng từng quả một.
> Đã kiểm SK-111 (UC IPM, Maine Extension) Bướm cải trắng (*Pieris rapae*) đẻ trứng từng quả một (không đẻ thành chùm) trên lá cây họ cải. Nguồn (đã mở 26/11): University of California Statewide IPM Program, "Imported cabbageworm", https://ipm.ucanr.edu/agriculture/cole-crops/imported-cabbageworm/ ("Adult females lay whitish, elongated eggs singly on the undersides of leaves."); University of Maine Cooperative Extension, "Imported cabbageworm" (fact sheet 5006), https://extension.umaine.edu/ipm/ipddl/publications/5006e/ ("The yellowish, elongated eggs, are laid singly on the underside of leaves."). Hai trang đều có chữ "singly".
> Đổi 26/11 (tester lô 3, Nên sửa 1): bản trước "Cabbage white butterflies hide eggs under leaves." trái ảnh (phần trứng của hình vòng thấy ba quả trứng vàng nhạt nằm rõ trên mặt lá). Câu mới nói chi tiết ảnh thấy được (trứng đứng rời từng quả).
> Mang ý ví dụ ba ("it lays eggs on cabbage"; câu q3 "This butterfly lays eggs on cabbage.", DOK 1) kèm chi tiết bất ngờ (đẻ từng quả một); chữ "cabbage" nằm trong tên bướm. Chung hai chữ với ví dụ ba ("lays/lay", "eggs"), dưới nửa. Tên "cabbage white" · "bướm cải trắng" là tên thẻ thưởng bài này và loài của cả bốn hình; tên có chữ "cải" để bé nối với lá cải. Không chép câu ví dụ từ `caterpillar` ("This caterpillar eats cabbage leaves."): chung hai chữ. Không trùng `fact` thẻ bướm ("Butterflies taste food with their feet."). Hình vòng bướm có trứng trên lá cải.
image.brief: [sơ đồ ghép ảnh] Khung vuông, bốn ảnh tròn cùng cỡ xếp thành một vòng theo chiều kim đồng hồ: trứng bướm cải trắng trên mặt lá cải (phần cần tìm mới), sâu (`explore_plant_food` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`), nhộng (`tray_chrysalis`), bướm (`q4_butterfly`); giữa hai ảnh liền nhau là một mũi tên cong chỉ theo chiều kim đồng hồ, mũi tên cuối từ bướm về trứng; nền giấy trơn; không chữ, không số, không nét viền. Cả bốn phần là bướm cải trắng (*Pieris rapae*). Nếu không có ảnh trứng hợp lệ thì designer vẽ riêng phần trứng (SK-053 quyết định 8). Từ khoá cho trứng bướm: Pieris rapae eggs; cabbage white butterfly eggs leaf
image.alt.en: Eggs, caterpillar, chrysalis and butterfly in a circle
image.alt.vi: Trứng, sâu, nhộng và bướm xếp thành vòng
examples.1.en: the caterpillar makes a chrysalis
examples.1.vi: con sâu hoá thành nhộng
examples.2.en: a butterfly comes out
examples.2.vi: con bướm chui ra từ nhộng
examples.3.en: it lays eggs on cabbage
examples.3.vi: bướm đẻ trứng trên lá cải
> Ý chính ba. Ví dụ ba nối về chặng đầu: vòng đời lại bắt đầu.
> [CẦN KIỂM] Bướm cải trắng: trứng → sâu → nhộng → bướm; "nhộng" là tên đúng cho chặng này của bướm; EN "chrysalis" (hay "pupa") cho trẻ năm tới bảy tuổi; bướm cải trắng đẻ trứng trên lá cây họ cải.

### new_words
id: ef235ee8-bc53-4a29-a74d-a99bbad49343
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: tadpole, caterpillar, butterfly

## Chơi

> Xếp vào giỏ (`sort_into_groups`, SK-071 bước 2, 29/11, nháp AI; chế độ từng giỏ một): ba giỏ theo con non lớn lên trông thế nào, "Looks like mum" · "Giống mẹ" (mèo con, đàn lợn con), "Becomes a frog" · "Sẽ thành ếch" (nòng nọc mọc chân, trứng ếch; 29/11 chiều trứng ếch thay ếch con còn đuôi, xem dòng `>` ở thẻ), "Becomes a butterfly" · "Sẽ thành bướm" (con sâu, cái nhộng). Sáu thẻ, mỗi giỏ hai. Thẻ sai không vào giỏ; xếp hết sáu thẻ là xong.
> **Lấy lại ý SK-072 làm mất:** khay cũ cho chọn ba chặng ếch mà bỏ qua con bướm; nay ếch và bướm mỗi loài một giỏ, bé phải xếp cả hai (mục tiêu "how frogs and butterflies change").
> **Lệch luật "mỗi nhóm `required` một giỏ" (PM chốt qua đêm, Duy xem lại):** ba nhóm cũ "Young frog / Caterpillar / Chrysalis" gọi đúng tên thẻ (trái quy ước tên giỏ số sáu), và hai nhóm sâu, nhộng là hai chặng của cùng một con bướm. Gộp thành "Becomes a butterfly", đổi "Young frog" thành "Becomes a frog" (gọi con non sẽ thành gì, ý chính hai, ba). Nhóm `limit` cũ "Like mum" là ý chính một và là ranh giới của `young_look_like_parents`, nên **thành giỏ thật**. Mọi thẻ có giỏ, nên không có món bẫy.
> Ảnh giỏ: "Looks like mum" là trâu mẹ và nghé của ô Học "Like mum", nên thẻ nghé bỏ (cùng loài), thay bằng đàn lợn con (`explore_piglets` bài 2, thấy cả lợn mẹ). "Becomes a frog" là con ếch nhìn từ phía trước (`q4_frog`, như câu w1, q6). "Becomes a butterfly" là một con bướm đậu trên hoa của *Gọi tên và nhóm động vật* bài bảy (`tray_butterfly`), không phải bướm cải trắng: ảnh `q4_butterfly` đã dùng bốn chỗ, và ô Học "Butterfly" là hình vòng có cả sâu, nhộng (giống thẻ). Hai giỏ ếch, bướm gọi con lớn mà thẻ sẽ thành: ếch trong giỏ khác loài với ảnh nòng nọc mọc chân, ếch con (designer ghi loài 19/11), bướm trong giỏ khác loài với sâu, nhộng; ảnh giỏ trông khác hẳn thẻ, nên bé phải biết con non đổi hình dạng mới xếp được. Chỗ này là chủ ý của bài, ghi vào ticket.
> Bỏ thẻ nòng nọc (`explore_tadpoles`, còn ở câu w2, q1, q2, q5) để giữ sáu thẻ chia đều; hai thẻ ếch còn lại là hai chặng giữa, phần mới của bài (`_topic.md` mục Ranh giới).
> Thứ tự giỏ: "Looks like mum" trước (trâu mẹ và nghé trông giống nhau, dễ thấy nhất; bé còn `young_look_like_parents` sẽ chạm nòng nọc mọc chân, sâu vào giỏ này và nghe `feedback`), rồi "Becomes a frog", "Becomes a butterfly" là giỏ cuối.
> (Trước 29/11 chiều: `tray_froglet` là ảnh; nếu designer phải vẽ thì bỏ thẻ này. Nay không còn là thẻ.)

### tray
id: b2981d91-4c5d-4719-895d-9a231fa7e791
type: sort_into_groups
version: 1
prompt.en: Put each baby in its basket.
prompt.vi: Em xếp mỗi con non vào đúng giỏ nhé.
messages.start.en: What will each baby look like later?
messages.start.vi: Mỗi con non lớn lên sẽ trông thế nào nhỉ?
messages.done.en: Great! Some babies change shape as they grow.
messages.done.vi: Tuyệt! Có con non đổi hình dạng khi lớn lên.
> `prompt` sáu từ, `start` bảy từ, `done` tám từ EN. `start` không nêu tên giỏ. `done` nói lại ý sửa `young_look_like_parents` mà không chép câu `correction` (câu q6 vẫn là câu bé tự nghĩ). Lời `balanced`, `has_limited` cũ bỏ (khay SK-072).

#### group tray_like_mum
label.en: Looks like mum
label.vi: Giống mẹ
color: vang_hoe
image.brief: Dùng lại hình `explore_like`. Từ khoá tìm ảnh (EN): water buffalo mother horns calf
image.alt.en: A buffalo mum and her calf
image.alt.vi: Trâu mẹ và nghé

#### group tray_frog
label.en: Becomes a frog
label.vi: Sẽ thành ếch
color: cham
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước
> **E2 29/11 tối (tester SK-071 E1e mục 4, "giỏ ếch với thẻ trứng ếch cùng loài"): giữ, có lý do.** Tên giỏ "Becomes a frog" buộc ảnh giỏ là một con ếch (như giỏ "Becomes a butterfly" là một con bướm). Hai ảnh **khác loài**: giỏ là ếch đồng châu Á (*Hoplobatrachus*, ảnh `q4_frog`), thẻ trứng ếch là ảnh Commons "Frog spawn Haukipudas Oulu 20220515" chụp ở Phần Lan (trứng ếch châu Âu, không phải ếch đồng). Hai ảnh trông khác hẳn (con ếch, đám trứng trong nước): bé phải biết trứng sẽ thành ếch, đó là chủ ý của bài (dòng `>` "Ảnh giỏ" đầu mục Chơi). Không đổi.

#### group tray_butterfly
label.en: Becomes a butterfly
label.vi: Sẽ thành bướm
color: gi_dong
image.brief: Dùng lại hình `q4_butterfly` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): butterfly on flower wings open
image.alt.en: A butterfly on a flower
image.alt.vi: Con bướm đậu trên hoa
> Ba tên giỏ cùng dạng cụm động từ. "Becomes a butterfly" mười chín ký tự. Khoá giỏ `tray_like_mum` giữ khoá nhóm cũ; `tray_butterfly` là khoá trong bài này, khác khoá gốc ở bài bảy chủ đề số một (brief trỏ đủ bài).
> SK-114 (content-editor 01/12): bài bảy *Gọi tên và nhóm động vật* bỏ thẻ Chơi `tray_butterfly` (Chơi đổi sang ráp hình); hình gốc nay là thẻ `q4_butterfly` của bài đó, cùng ảnh. Brief đổi khoá theo; ảnh, chữ không đổi.

#### item tray_kitten
label.en: Kitten
label.vi: Mèo con
group: tray_like_mum
image.brief: Dùng lại hình `q4` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): kitten sitting floor looking up
image.alt.en: A kitten looking up
image.alt.vi: Mèo con ngẩng đầu nhìn lên
feedback.en: Picture a big cat. Same shape?
feedback.vi: Em nghĩ tới con mèo lớn. Có cùng dáng không?

#### item tray_chrysalis
label.en: Chrysalis
label.vi: Nhộng
group: tray_butterfly
image.brief: [ảnh] Một cái nhộng bướm cải trắng (*Pieris rapae*) màu xanh lá hay nâu nhạt bám trên thân cây, cành nhỏ hay mặt tường, chụp gần thấy rõ dáng nhộng; đúng loài; nhộng trần, không bọc tơ; không tay, không chữ. Ảnh vuông hoặc ngang có khoảng trống (món Chơi, thẻ `order_sequence`, phần ghép `explore_butterfly`, thẻ từ 2:1). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): Pieris rapae chrysalis; Pieris rapae pupa; cabbage white chrysalis
image.alt.en: A chrysalis on a leaf
image.alt.vi: Cái nhộng nằm trên lá
feedback.en: Think: what comes out of it?
feedback.vi: Em nghĩ xem, con gì chui ra từ nó?
> Loài trong ảnh phải khớp trang gốc (SK-053). Không dùng ảnh tổ tơ của tằm, bướm đêm.
> Ảnh thật (designer 19/11, SK-053 mục 4): nhộng *Pieris rapae* màu nâu nhạt nằm trên mặt lá. `alt` đổi từ "A green chrysalis on a stem" · "Cái nhộng xanh trên thân cây" (ở món này, thẻ q4, từ `chrysalis`); câu ví dụ từ `chrysalis` đổi "on a stem" thành "on a leaf". Không câu bé nghe nào nói nhộng "xanh".

#### item tray_caterpillar
label.en: Caterpillar
label.vi: Con sâu
group: tray_butterfly
image.brief: Dùng lại hình `explore_plant_food` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): cabbage white caterpillar eating leaf
image.alt.en: A caterpillar on a cabbage leaf
image.alt.vi: Con sâu trên lá cải
feedback.en: Does its mum have wings?
feedback.vi: Mẹ của nó có cánh không?

#### item tray_tadpole_legs
label.en: Tadpole with legs
label.vi: Nòng nọc mọc chân
group: tray_frog
image.brief: [ảnh] Một con nòng nọc to đã mọc hai chân sau, đuôi còn dài, bơi hay nằm trong nước trong, chụp ngang gần thấy rõ hai chân; cùng nhóm ếch với `q4_frog` nếu được; không tay, không chữ. Ảnh vuông hoặc ngang có khoảng trống (món Chơi, phần ghép `explore_frog`, thẻ từ 2:1). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): tadpole with legs; tadpole hind legs; frog tadpole legs
image.alt.en: A tadpole with tiny back legs
image.alt.vi: Nòng nọc mới nhú hai chân sau
feedback.en: Does its mum have a long tail?
feedback.vi: Mẹ của nó có đuôi dài thế không?
> 19/11 `alt` đổi từ "A tadpole with two back legs" · "Nòng nọc đã mọc hai chân sau" (ảnh lượt 1 chân rất mờ). Lượt 2: ảnh mới chụp từ trên xuống trong suối nông, hai chân sau có bàn chân thấy rõ ở gốc đuôi (tester B3, designer lượt 2); `alt` hiện tại vẫn đúng, giữ. Thẻ này thuộc giỏ ếch (SK-071 bước 2).

#### item tray_piglets
label.en: Piglets
label.vi: Lợn con
group: tray_like_mum
image.brief: Dùng lại hình `explore_piglets` ở bài `lon-len/con-vat-de-con`. Từ khoá tìm ảnh (EN): piglets nursing sow
image.alt.en: Piglets drinking milk
image.alt.vi: Đàn lợn con đang bú
feedback.en: Compare them with the big pig.
feedback.vi: Em so đàn lợn con với con lợn to nhé.

#### item tray_frog_eggs
label.en: Frog eggs
label.vi: Trứng ếch
group: tray_frog
image.brief: Dùng lại hình `q4_eggs` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): frog spawn eggs water
image.alt.en: Frog eggs in water
image.alt.vi: Trứng ếch dưới nước
feedback.en: What hatches out of these eggs?
feedback.vi: Con gì nở ra từ những quả trứng này?
> Sửa 29/11 chiều (tester "Lô nội dung 2" mục a): thẻ cũ `tray_froglet` (ếch con đủ bốn chân, còn đuôi ngắn) trông như một con ếch, giống ảnh giỏ "Becomes a frog" (con ếch nhìn từ phía trước): bé xếp theo hình giống, không cần biết con non đổi hình dạng. Thẻ mới là trứng ếch (chặng đầu của vòng ếch ở ô Học, ví dụ "tiny eggs hatch into tadpoles"): không giống con ếch chút nào, bé phải biết trứng sẽ thành ếch. Ảnh có sẵn (thẻ câu q4 của *Gọi tên và nhóm động vật* bài 4), một chỗ trong bài này (hình ghép ô Học dùng ảnh đó như một phần, không tính là chỗ). `feedback` năm từ EN, như câu thẻ nhộng ("con gì chui ra"), không chữ của tên giỏ.
> Khoá `tray_froglet` không còn là thẻ, nhưng ảnh vẫn là một phần của hình ghép `explore_frog` (mục `tray.tray_froglet` trong mục chọn ảnh giữ nguyên, phần ghép trỏ tới). Brief gốc của ảnh đó chuyển xuống đây để giữ lịch sử: "[ảnh] Một con ếch con đã có đủ bốn chân, còn một đoạn đuôi ngắn, ngồi trên lá hay mép nước, chụp gần thấy rõ đuôi; không tay, không chữ. Từ khoá tìm ảnh (EN): froglet with tail; young frog tail; metamorphosing froglet." Grep 29/11 chiều: ngoài hình ghép của bài này, không bài nào trỏ `tray_froglet`.
> `feedback` năm tới tám từ EN, chỉ chỗ cần nhìn (đuôi, cánh, dáng) hay gợi nghĩ, không chứa chữ của tên giỏ đúng ở EN lẫn VI ("look", "like", "mum", "giống", "mẹ" cho hai thẻ giỏ đầu; "becomes", "frog", "butterfly", "sẽ", "thành", "ếch", "bướm" cho bốn thẻ còn lại). Bốn thẻ ếch, bướm có thể bị chạm sai khi giỏ "Looks like mum" mở: câu so con non với con mẹ (đuôi, cánh) để bé thấy con non chưa giống mẹ. Thẻ sâu, nhộng có thể bị chạm sai khi giỏ ếch mở: cánh, "con gì chui ra" kéo bé về con bướm mà không gọi tên.
> Ếch con: dòng `>` của SK-053 ở trên vẫn đúng: nếu designer phải vẽ thì bỏ thẻ này.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Ba format: `single_choice` (q1, q3, q5; ba lựa chọn), `true_false` (q2 Sai, q6 Sai), `order_sequence` (q4, ba thẻ). *(q3 đổi TF → SC 29/11 tối, SK-081.)*
> Hình câu `single_choice` và `order_sequence` là hàng rào tre trung tính. Câu nào cũng tự đủ nghĩa khi chỉ nghe.

### q1
id: a9bc5447-351c-4cde-bb96-5c0fe1966a69
format: single_choice
version: 1
dok: 1
> dựa trên ô Butterfly (câu chính "This caterpillar becomes a butterfly.", hình vòng bướm) và ô Caterpillar (hình sâu trên lá cải)
prompt.en: Which one becomes a butterfly?
prompt.vi: Con nào sẽ thành con bướm?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of who eats the cabbage leaves.
hint.vi: Em nghĩ xem con nào ăn lá cải nhé.
explanation_correct.en: Yes! This caterpillar becomes a butterfly.
explanation_correct.vi: Đúng rồi! Con sâu này lớn lên thành con bướm.
explanation_wrong.en: The answer is the caterpillar on the cabbage.
explanation_wrong.vi: Đáp án là con sâu trên lá cải.
> DOK 1: nhớ lại ô Caterpillar, ô Butterfly. Con giun là lựa chọn sai gần (thân dài, mềm như sâu). Không dùng lại câu "Which one is a baby frog?" (bài 4 q3 của chủ đề số một).
> Lựa chọn đúng là ảnh sâu đứng một mình; câu nói về "con sâu này" qua `explanation_correct`.

#### option q1_worm
correct: false
feedback.en: A worm stays a worm as it grows.
feedback.vi: Con giun lớn lên vẫn là con giun.
label.en: worm
label.vi: con giun
image.brief: Dùng lại hình `q1_worm` ở bài `goi-ten-va-nhom-dong-vat/con-vat-an-gi`. Từ khoá tìm ảnh (EN): earthworm on moist soil
image.alt.en: A worm on the soil
image.alt.vi: Con giun trên đất
> [CẦN KIỂM] Giun đất lớn lên không đổi hình dạng.

#### option q1_caterpillar
correct: true
label.en: caterpillar
label.vi: con sâu
image.brief: Dùng lại hình `explore_plant_food` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): cabbage white caterpillar eating leaf
image.alt.en: A caterpillar on a cabbage leaf
image.alt.vi: Con sâu trên lá cải

#### option q1_tadpoles
correct: false
feedback.en: Tadpoles grow into frogs.
feedback.vi: Nòng nọc lớn lên thành ếch.
label.en: tadpoles
label.vi: nòng nọc
image.brief: Dùng lại hình `explore_tadpoles` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): tadpoles swimming shallow water
image.alt.en: Tadpoles in water
image.alt.vi: Nòng nọc dưới nước

### q2
id: a1059422-0f93-4679-b27d-60ffa742ea1f
format: true_false
version: 1
dok: 1
> dựa trên ô Tadpole to frog (câu chính "A tadpole grows into a frog.", hình vòng ếch)
prompt.en: A tadpole grows into a fish.
prompt.vi: Nòng nọc lớn lên thành con cá.
image.brief: [ảnh] Ảnh thật khác `explore_tadpoles`: nhiều nòng nọc nhỏ bơi dưới nước, không người, không chữ ("Tadpoles in Viksjoen", CC BY 4.0). Từ khoá tìm ảnh (EN): tadpoles swimming shallow water
image.alt.en: Tadpoles in water
image.alt.vi: Nòng nọc dưới nước
answer: false
hint.en: Remember the tadpole that grew legs.
hint.vi: Em nhớ lại chú nòng nọc mọc chân nhé.
explanation_correct.en: A tadpole grows into a frog.
explanation_correct.vi: Nòng nọc lớn lên thành con ếch.
explanation_wrong.en: This is false. Tadpoles grow into frogs.
explanation_wrong.vi: Câu này sai. Nòng nọc lớn lên thành ếch.
feedback_true.en: A tadpole grows legs. Fish have fins.
feedback_true.vi: Nòng nọc mọc chân, còn cá có vây.
> DOK 1: nhớ lại ý chính hai. Nòng nọc bơi trong nước, có đuôi, dễ bị nghĩ là cá con. `explanation_correct` là ý chính hai, đứng một mình được.

### q3
id: b18fb193-614f-4603-827a-677bafd23ef2
format: single_choice
version: 1
dok: 1
> dựa trên ô Butterfly (`fact` "Cabbage white butterflies lay eggs one by one.", hình vòng bướm có trứng trên lá cải) và ô Caterpillar (câu chính "This caterpillar eats cabbage leaves.", hình sâu trên lá cải)
> version giữ 1 (SK-163): chỉ đổi lời hint, thêm dấu hiệu "cabbage leaves" vào câu chính ô Caterpillar; prompt, lựa chọn, đáp án không đổi.
prompt.en: Where do cabbage white butterflies lay eggs?
prompt.vi: Bướm cải trắng đẻ trứng ở đâu?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what a caterpillar eats.
hint.vi: Em nghĩ xem con sâu ăn gì nhé.
explanation_correct.en: Yes! Then tiny caterpillars hatch out there.
explanation_correct.vi: Đúng rồi! Rồi sâu non nhỏ xíu nở ra ngay đó.
explanation_wrong.en: The answer is the cabbage leaf.
explanation_wrong.vi: Đáp án là lá cải.
> SK-081 (29/11 tối, nháp AI): câu cũ `true_false` "This butterfly lays eggs on cabbage." (Đúng, hình bướm cải trắng) đổi sang `single_choice`, cùng ý, cùng vai (Hiểu, DOK 1: nhớ lại `fact` ô Butterfly và hình vòng bướm có trứng trên lá cải), vì dãy sáu format của bài 1 tới 5 trước đây giống hệt nhau (SC · TF · TF · OS · SC · TF). Explorer ẩn hình câu hỏi khi mọi lựa chọn có hình, nên câu gọi tên loài ("cabbage white" · "bướm cải trắng"), không nói "con bướm này"; không nói bướm nào cũng đẻ trứng trên lá cải. Hai lựa chọn sai là chỗ đẻ trứng của con vật khác bé đã học: ao (ếch, *Gọi tên và nhóm động vật* bài bốn), ổ rơm (gà, bài ba). Chữ mới **cần clip**: `prompt`, `hint`, `explanation_correct`, `explanation_wrong`, hai `feedback` (EN, VI).
> [CẦN KIỂM] Bướm cải trắng đẻ trứng trên lá cây họ cải (cải bắp, cải xanh).

#### option q3_pond
correct: false
feedback.en: Frogs lay their eggs in ponds.
feedback.vi: Ếch đẻ trứng dưới ao.
label.en: pond
label.vi: cái ao
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê

#### option q3_cabbage
correct: true
label.en: cabbage leaf
label.vi: lá cải
image.brief: Dùng lại hình `tray_cabbage` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): green cabbage leaf vegetable garden
image.alt.en: A green cabbage leaf
image.alt.vi: Lá cải xanh

#### option q3_nest
correct: false
feedback.en: Hens lay their eggs in straw nests.
feedback.vi: Gà mái đẻ trứng trong ổ rơm.
label.en: straw nest
label.vi: ổ rơm
image.brief: Dùng lại hình `explore_eggs` ở bài `goi-ten-va-nhom-dong-vat/chim-va-bo-sat`. Từ khoá tìm ảnh (EN): hen eggs straw nest
image.alt.en: Eggs in a nest of straw
image.alt.vi: Trứng trong ổ rơm
> `alt` lá cải (đáp án) không có chữ "egg"; `alt` ổ rơm có chữ "Eggs" (`alt` gốc) nhưng là lựa chọn sai, nên chữ "eggs" của câu hỏi không chỉ về đáp án.

### q4
id: a1b3e43f-cbbf-410e-915b-2942b9ee50a2
format: order_sequence
version: 1
dok: 2
> dựa trên ô Butterfly (hình vòng bướm: trứng, sâu, nhộng, bướm) và thẻ Chơi Chrysalis (hình nhộng)
prompt.en: Start with the caterpillar. Put them in order.
prompt.vi: Bắt đầu từ con sâu. Em xếp theo thứ tự nhé.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
answer: q4_caterpillar, q4_chrysalis, q4_butterfly
hint.en: A chrysalis stays very still.
hint.vi: Cái nhộng nằm yên một chỗ.
explanation_correct.en: Yes! Then the butterfly lays new eggs.
explanation_correct.vi: Đúng rồi! Rồi bướm lại đẻ trứng mới.
explanation_wrong.en: The order is caterpillar, chrysalis, then butterfly.
explanation_wrong.vi: Thứ tự là con sâu, cái nhộng, rồi con bướm.
> DOK 2: xếp ba chặng của bướm cải trắng theo "Bảng soạn" SK-053 (sâu → nhộng → bướm); sâu là chặng vừa nở. Không lặp câu q4 trứng ếch → nòng nọc → ếch của chủ đề số một. Gợi ý tả thẻ nhộng, không nhắc vị trí thẻ (SK-047; tester N4, 19/11). Thẻ trong file không theo thứ tự đúng.
> Ba thẻ là ảnh chụp cùng loài *Pieris rapae*.

#### item q4_butterfly
label.en: butterfly
label.vi: con bướm
image.brief: [ảnh] Một con bướm cải trắng (*Pieris rapae*) đậu trên bông hoa hay lá, cánh trắng có chấm đen, chụp gần nhìn nghiêng hay từ trên xuống, thấy cả con; đúng loài; không tay, không chữ. Ảnh vuông hoặc ngang có khoảng trống (thẻ `order_sequence`, khung 4:3 câu q3, phần ghép `explore_butterfly`, thẻ từ 2:1, thẻ thưởng vuông; bài 5 w2 dùng lại). Hình gốc của cả chủ đề. Từ khoá tìm ảnh (EN): Pieris rapae; cabbage white butterfly; small white butterfly
image.alt.en: A white butterfly on a flower
image.alt.vi: Con bướm trắng trên bông hoa

#### item q4_caterpillar
label.en: caterpillar
label.vi: con sâu
image.brief: [ảnh] Ảnh thật khác `explore_plant_food`: một con sâu xanh đang ăn mép một chiếc lá xanh, chụp gần, không tay, không chữ ("A caterpillar eating the edge of a leaf", CC0); không nói là lá cải. Từ khoá tìm ảnh (EN): caterpillar eating leaf edge
image.alt.en: A caterpillar on a green leaf
image.alt.vi: Con sâu trên lá xanh

#### item q4_chrysalis
label.en: chrysalis
label.vi: cái nhộng
image.brief: Dùng lại hình `tray_chrysalis`. Từ khoá tìm ảnh (EN): Pieris rapae chrysalis
image.alt.en: A chrysalis on a leaf
image.alt.vi: Cái nhộng nằm trên lá

### q5
id: 739152a2-9b2a-4dc5-bdfc-46af27e01a17
format: single_choice
version: 1
dok: 2
> dựa trên ô Tadpole to frog (câu chính "A tadpole grows into a frog.", hình vòng ếch có nòng nọc mọc chân) và thẻ Chơi Tadpole with legs
> version giữ 1 (SK-163): chỉ đổi lời hint.
prompt.en: A tadpole grows legs. What will it become?
prompt.vi: Nòng nọc mọc chân. Nó sẽ thành con gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of the tadpole with tiny legs.
hint.vi: Em nghĩ tới chú nòng nọc có hai chân nhỏ nhé.
explanation_correct.en: Yes! Its tail goes, and it becomes a frog.
explanation_correct.vi: Đúng rồi! Đuôi mất dần, nòng nọc thành con ếch.
explanation_wrong.en: The answer is the frog. A tadpole becomes a frog.
explanation_wrong.vi: Đáp án là con ếch. Nòng nọc lớn lên thành ếch.
> **E2 29/11 tối (SK-082 danh sách Quiz Explorer, #8 4·q5):** câu cũ "Which baby looks like its parents?" (ý 4.1; ý này còn ở câu q6 misconception và Chơi) thay bằng câu hỏi ý chính hai (4.2, trước chỉ có câu DOK 1 q2). `## Lộ trình` ghi câu 5 là `single_choice`: câu mới **giữ SC**, không đổi khoá format; không chuyển sang q4 (`order_sequence` cũ sâu → nhộng → bướm, ý 4.3). Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, nhãn và `feedback` ba lựa chọn.
> DOK 2: áp ý "nòng nọc lớn lên thành ếch" vào chặng giữa (nòng nọc mọc chân, thẻ Chơi bé vừa xếp). Hai lựa chọn sai là bẫy theo hình: cá (nòng nọc bơi, có đuôi như cá; câu q2 bác ý này ở mức nhớ lại), thằn lằn (có bốn chân và đuôi như nòng nọc mọc chân). Đáp án đúng vẫn ở chỗ hai trong file.
> 29/11 đêm: `feedback.en` `q5_fish` chín từ, tách thành hai câu ngắn ("A fish keeps its tail. It has no legs."; VI theo). Chưa chắc (PM xem): ảnh đáp án `q4_frog` cũng là ảnh giỏ "Becomes a frog" bé vừa thấy ở Chơi, nên câu dễ hơn DOK 2 dự kiến; không có ảnh ếch chụp sẵn khác trong chủ đề ngoài ảnh ếch con của bảng `goi-ten…/04` (`arrange_frog`, cùng ảnh `q4_frog`), nên giữ.

#### option q5_fish
correct: false
feedback.en: A fish keeps its tail. It has no legs.
feedback.vi: Cá giữ đuôi. Cá không có chân.
label.en: fish
label.vi: con cá
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi

#### option q5_frog
correct: true
label.en: frog
label.vi: con ếch
image.brief: [ảnh] Ảnh thật khác `q4_frog`: một con ếch xanh ngồi trên lá súng, thấy cả thân, không người, không chữ ("Rana esculenta on Nymphaea", CC BY 3.0). Từ khoá tìm ảnh (EN): green frog on lily pad
image.alt.en: A green frog on a leaf
image.alt.vi: Con ếch xanh trên lá

#### option q5_lizard
correct: false
feedback.en: A baby lizard already looks like a lizard.
feedback.vi: Thằn lằn con đã trông giống thằn lằn.
label.en: lizard
label.vi: thằn lằn
image.brief: Dùng lại hình `w3_lizard` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): common sun skink Eutropis multifasciata on rock
image.alt.en: A lizard on a rock
image.alt.vi: Con thằn lằn trên hòn đá
> [CẦN KIỂM] Thằn lằn con ra đời (nở từ trứng hay được đẻ ra tuỳ loài; thằn lằn bóng trong ảnh `w3_lizard` thường đẻ con) đã có dáng thằn lằn, không qua chặng nòng nọc. `feedback` cố ý không nói "nở" hay "đẻ".

### q6
id: d5bb6854-6fcb-46b3-945e-d3ac5651f185
format: true_false
version: 1
dok: 2
misconception: young_look_like_parents
> dựa trên ô Tadpole to frog (hình vòng ếch) và ô Butterfly (hình vòng bướm: sâu khác hẳn bướm); ô Like mum là ý đối lập
prompt.en: A baby animal always looks like its parents.
prompt.vi: Con non nào cũng giống bố mẹ.
image.brief: Dùng lại hình `q4_frog` ở bài `khung-long/khung-long-la-gi`. Từ khoá tìm ảnh (EN): rice field frog Hoplobatrachus front view
image.alt.en: A frog seen from the front
image.alt.vi: Con ếch nhìn từ phía trước
answer: false
hint.en: Think of a frog when it was young.
hint.vi: Em nghĩ xem lúc nhỏ, con ếch trông thế nào nhé.
explanation_correct.en: A tadpole does not look like a frog.
explanation_correct.vi: Nòng nọc không giống con ếch.
explanation_wrong.en: This is false. Some babies look very different.
explanation_wrong.vi: Câu này sai. Có con non trông khác hẳn bố mẹ.
feedback_true.en: A caterpillar looks very different from a butterfly.
feedback_true.vi: Con sâu trông khác hẳn con bướm.
> Câu misconception (`young_look_like_parents`), DOK 2: bé nghĩ "con non là bản thu nhỏ của bố mẹ" sẽ chạm Đúng. Bé áp ô Tadpole to frog, ô Butterfly để bác.
> Hình là con ếch (con trưởng thành bé phải nghĩ ngược về lúc nhỏ), không phải nòng nọc; không tự làm bằng chứng. `explanation_correct` là đúng câu `correction` ở `_topic.md`. Chữ "always" giữ câu khẳng định.

## Từ vựng

### tadpole
id: 11f00afb-baa9-4f44-8869-6156b5202864
tier: core
term.en: tadpole
term.vi: nòng nọc
example.en: A tadpole grows legs, then hops out.
example.vi: Nòng nọc mọc chân, rồi nhảy lên bờ.
image.brief: Dùng lại hình `tray_tadpole_legs`. Từ khoá tìm ảnh (EN): tadpole with legs
image.alt.en: A tadpole with tiny back legs
image.alt.vi: Nòng nọc mới nhú hai chân sau
> Trùng có chủ ý: `tadpole` là từ `extra` ở *Gọi tên và nhóm động vật* bài 4; nâng lên `core` ở bài này. Hình khác (nòng nọc mọc chân) để thẻ hai bài không trùng hình.

### caterpillar
id: 9e76fc63-344d-4a80-873b-ecca402f18e5
tier: core
term.en: caterpillar
term.vi: con sâu
example.en: This caterpillar eats cabbage leaves.
example.vi: Con sâu này ăn lá cải.
image.brief: Dùng lại hình `explore_plant_food` ở bài `chuoi-thuc-an/chuoi-thuc-an-la-gi`. Từ khoá tìm ảnh (EN): cabbage white caterpillar eating leaf
image.alt.en: A caterpillar on a cabbage leaf
image.alt.vi: Con sâu trên lá cải
> Trùng có chủ ý: `caterpillar` là từ `extra` ở *Chuỗi thức ăn* bài 2; nâng lên `core` ở bài này (chặng của vòng đời bướm).

### butterfly
id: 72b07d32-67fd-4c39-9403-e8d5c37d547e
tier: core
term.en: butterfly
term.vi: con bướm
example.en: A butterfly comes out of a chrysalis.
example.vi: Con bướm chui ra từ cái nhộng.
image.brief: Dùng lại hình `q4_butterfly`. Từ khoá tìm ảnh (EN): Pieris rapae
image.alt.en: A white butterfly on a flower
image.alt.vi: Con bướm trắng trên bông hoa

### chrysalis
id: bf16b52b-6bc5-4f7b-9ca0-41535dd046c6
tier: extra
term.en: chrysalis
term.vi: nhộng
example.en: The chrysalis stays still on a leaf.
example.vi: Cái nhộng nằm yên trên lá.
image.brief: Dùng lại hình `tray_chrysalis`. Từ khoá tìm ảnh (EN): Pieris rapae chrysalis
image.alt.en: A chrysalis on a leaf
image.alt.vi: Cái nhộng nằm trên lá
> [CẦN KIỂM] "Chrysalis" hay "pupa" cho trẻ năm tới bảy tuổi; nhộng bướm cải trắng bám yên một chỗ.

## Thưởng

### butterfly_card
id: 9f1db0a4-00a9-443c-b3e4-8576dd643307
set: life_cycles
rarity: rare
name.en: Cabbage white
name.vi: Bướm cải trắng
tag.en: From caterpillar to wings
tag.vi: Từ con sâu tới đôi cánh
fact.en: Butterflies taste food with their feet.
fact.vi: Bướm nếm thức ăn bằng chân.
image.brief: Dùng lại hình `q4_butterfly`. Từ khoá tìm ảnh (EN): Pieris rapae
image.alt.en: A white butterfly on a flower
image.alt.vi: Con bướm trắng trên bông hoa
> Bộ `set: life_cycles`. Thẻ nối thẻ `caterpillar_card` (*Chuỗi thức ăn* bài 2, fact "This caterpillar will turn into a butterfly."). Không trùng thẻ đã có.
> [CẦN KIỂM] Bướm có cơ quan nếm ở chân; tên EN thẻ "Cabbage white" (hay "Small white").

## Ghi chú cho hoạ sĩ

- **Loại hình:** ảnh chụp thật, cộng hai hình ghép dạng vòng tròn (ô `explore_frog`, ô `explore_butterfly`). Hình tự vẽ chỉ khi không có ảnh hợp lệ (SK-053 quyết định 8): ếch con còn đuôi (`tray_froglet`), trứng bướm cải trắng (phần của `explore_butterfly`).
- **Ảnh mới, hình gốc của cả chủ đề (giữ đúng key, `alt`, truy vấn đầu ở `_topic.md`):** nhộng bướm cải trắng (`tray_chrysalis`), bướm cải trắng (`q4_butterfly`; bài 5 w2 dùng lại), nòng nọc mọc chân (`tray_tadpole_legs`).
- **Ảnh mới chỉ dùng ở bài này:** ếch con còn đuôi (`tray_froglet`), trứng bướm cải trắng trên lá cải (chỉ là phần của hình ghép `explore_butterfly`).
- **Mỗi chuỗi một loài (SK-053):** bốn hình bướm (trứng, sâu `explore_plant_food`, nhộng, bướm) đều là *Pieris rapae*; năm hình ếch (trứng `q4_eggs`, nòng nọc `explore_tadpoles`, nòng nọc mọc chân, ếch con, ếch `q4_frog`) cùng một nhóm ếch. Ghi loài của ảnh mới ở mục `note` file chọn ảnh; loài trên trang gốc không khớp thì báo content-editor. Ảnh đã chọn 19/11: bướm đủ bốn hình *Pieris rapae* (nhộng nâu nhạt trên lá); năm hình ếch khác loài nhưng đều là ếch, chữ không nói cùng một con.
- **Hình ghép (hai):** `explore_frog` năm ảnh tròn, `explore_butterfly` bốn ảnh tròn, xếp vòng theo chiều kim đồng hồ, mũi tên cong, không chữ (brief ở ô Học). Nếu `tray_froglet` là hình vẽ thì hình ghép `explore_frog` trộn ảnh và một hình vẽ: được, vì ô Học được trộn (khuôn *Cây quanh em*), nhưng khi đó bỏ món `tray_froglet` khỏi kệ Chơi (kệ toàn ảnh chụp).
- **Ảnh dùng lại:** *Gọi tên và nhóm động vật* bài 1 `w1` (hàng rào tre), `q4` mèo con (món Chơi, q5), bài 2 `q3` nghé (món Chơi), bài 4 `explore_tadpoles` (w2, món Chơi, q1, q2, q5, phần ghép), `q4_eggs` (phần ghép), bài 6 `q1_worm` (q1); *Chuỗi thức ăn* bài 2 `explore_plant_food` (ô Caterpillar, món Chơi, q1, q4, q5, từ `caterpillar`, phần ghép); bài 2 chủ đề này `explore_calf` (ô Like mum); bài 3 chủ đề này `explore_ducklings` (w2 `alt` riêng); Discoverer *Khủng long* `q4_frog` (w1, q6, phần ghép).
- **`alt` riêng:** w2 `w2_ducklings` dùng `explore_ducklings` với `alt` "Fluffy yellow babies" · "Những con non lông vàng" (19/11 bỏ "on the grass" · "trên cỏ" vì ảnh không có cỏ).
- **Không có:** tay người cầm sâu, ếch, nòng nọc; sâu róm; tổ tơ của tằm hay bướm đêm; bướm bị ghim, mẫu vật khô.
- **Màu:** Học: giống mẹ `vang_hoe`, nòng nọc thành ếch `cham`, con sâu `gi_dong`, con bướm `nau_dat`. Giỏ: giống mẹ `vang_hoe`, sẽ thành ếch `cham`, sẽ thành bướm `gi_dong`.
- **Màn giỏ (SK-071 bước 2):** giỏ "Looks like mum" là trâu mẹ và nghé của ô Học (`explore_like`; thẻ: mèo con, đàn lợn con `lon-len/con-vat-de-con` `explore_piglets`); giỏ "Becomes a frog" là con ếch `khung-long/khung-long-la-gi` `q4_frog` (thẻ: nòng nọc mọc chân, trứng ếch `goi-ten-va-nhom-dong-vat/ca-va-luong-cu` `q4_eggs`; 29/11 chiều thẻ trứng ếch thay thẻ ếch con còn đuôi, vì ếch con trông giống ảnh giỏ); giỏ "Becomes a butterfly" là bướm đậu trên hoa `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan` `q4_butterfly` (thẻ: con sâu, cái nhộng). Ảnh giỏ khung vuông `tray_item`. **Designer kiểm:** bướm của ảnh giỏ không phải bướm cải trắng (để khác loài với sâu, nhộng; nếu đúng là *Pieris rapae* thì báo content-editor); giỏ trâu thấy rõ cả mẹ lẫn nghé. Bỏ thẻ nòng nọc (`explore_tadpoles` còn ở w2, q1, q2, q5, phần ghép) và thẻ nghé (`goi-ten-va-nhom-dong-vat/dong-vat-co-vu` `q3` không còn dùng ở bài này). Danh sách "Ảnh dùng lại" ở trên là trước SK-071. Không ảnh mới.
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ), các ảnh của màn giỏ; phần trong hình ghép là ảnh khác, không tính; chốt sau khi phiên chính chạy `images check`:

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_like` trâu mẹ và nghé | ô Học "Like mum", giỏ "Looks like mum" | 2 |
  | `khung-long-la-gi/q4_frog` ếch | w1, giỏ "Becomes a frog", q6 | 3 |
  | `con-trung-va-con-vat-nhieu-chan/q4_butterfly` bướm (gốc trước SK-114 là `tray_butterfly`) | giỏ "Becomes a butterfly" | 1 |
  | `con-vat-nuoi-trong-nha/q4` mèo con | thẻ, q5 | 2 |
  | `con-vat-de-con/explore_piglets` lợn con | thẻ | 1 |
  | `tray_tadpole_legs` nòng nọc mọc chân | thẻ, từ `tadpole` | 2 |
  | `ca-va-luong-cu/q4_eggs` trứng ếch | thẻ (từ 29/11 chiều; trước là thẻ ếch con `tray_froglet`, nay ảnh đó chỉ còn trong hình ghép) | 1 |
  | `tray_chrysalis` nhộng | thẻ, q4, từ `chrysalis` | 3 |
  | `chuoi-thuc-an-la-gi/explore_plant_food` sâu | ô Học, thẻ, q1, q4, q5, từ `caterpillar` | 6 (quá luật 7 từ trước, không do giỏ; SK-077) |
  | `ca-va-luong-cu/explore_tadpoles` nòng nọc | w2, q1, q2, q5 | 4 (trước là 5; quá luật 7 từ trước; SK-077) |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (tadpole, caterpillar, butterfly). Chơi `sort_into_groups` (SK-071 bước 2): ba giỏ (`tray_like_mum`, `tray_frog`, `tray_butterfly`, theo thứ tự mở), sáu thẻ, không món bẫy. Khởi động `true_false` (w1 Đúng), `single_choice` hai lựa chọn (w2). Quiz `single_choice` (q1, q5; ba lựa chọn), `true_false` (q2 Sai, q3 Đúng, q6 Sai), `order_sequence` (q4). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`young_look_like_parents`). Không có `labels` ở câu `true_false`.
- **`order_sequence` q4:** thứ tự đúng `q4_caterpillar`, `q4_chrysalis`, `q4_butterfly`.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Looks like mum" mở; chạm Nòng nọc mọc chân → thẻ về kệ, đọc `feedback` ("Does its mum have a long tail?"); chạm Mèo con, Lợn con → giỏ đóng, giỏ "Becomes a frog" mở; chạm Con sâu → về kệ, đọc "Does its mum have wings?"; chạm Nòng nọc mọc chân, Trứng ếch → giỏ đóng, giỏ "Becomes a butterfly" mở; chạm Con sâu, Nhộng → `done` và mũi tên sang Quiz. Bài ba giỏ sáu thẻ: dùng được để kiểm iPad.
- **Hình ghép:** `explore_frog`, `explore_butterfly` (mục `composed` trong file chọn ảnh).
- **Khởi động trỏ:** w1 → `goi-ten-va-nhom-dong-vat/ca-va-luong-cu` (đã có id), w2 → `lon-len/con-vat-de-trung` (chạy `ids` bài 3 trước).
- **Thưởng:** `set: life_cycles`, `rarity: rare`.
- **Từ EN có thể ngoài Starters/Movers:** tadpole, caterpillar, butterfly, chrysalis, cabbage, hatch, ducklings, worm, wings, calf.
