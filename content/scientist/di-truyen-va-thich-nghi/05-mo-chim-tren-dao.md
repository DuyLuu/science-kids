---
id: dcefe782-61f6-4135-9a7b-6b76bf859c2c
topic: di-truyen-va-thich-nghi
slug: mo-chim-tren-dao
order: 5
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: Finch beaks on islands
vi: Mỏ chim sẻ trên những hòn đảo
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 5, khoá `evolution-and-inheritance`). Tên đã đổi ở SK-100 từ "Darwin và những chú chim sẻ" (G2).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-109, ngày 05/12/2026 (người B, soạn bài 4–6). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can use finch beaks as evidence that living things change over generations.
vi: Em dùng được mỏ chim sẻ làm bằng chứng cho thấy sinh vật thay đổi qua các thế hệ.
> **Bài bằng chứng** (mạch ý `_topic.md`): bài 4 cho thấy ý "cây hợp nơi sống cho nhiều hạt hơn" ở cây; bài này đưa số liệu thật từ chim sẻ trên một hòn đảo nhỏ: một năm hạn hán, chim mỏ to sống sót nhiều hơn, thế hệ sau mỏ to hơn. Bài 6 gom lại và gọi tên chọn lọc tự nhiên.
> **G2:** bài không xoay quanh Darwin. Darwin chỉ có **một câu** ở đoạn ba ("Long ago, the scientist Charles Darwin collected some of these finches."); không có trong tên bài, Mục tiêu, ý chính, Quiz, Chơi, thẻ thưởng. Các nhà khoa học đo chim sẻ hằng năm (vợ chồng Grant, đảo Daphne Major) không nêu tên. Tên quần đảo Ga-la-pa-gốt chỉ ở đoạn một (bên trong ô Đọc).
> G5: chim sẻ đảo (Thái Bình Dương); bài 4 và bài 6 có ví dụ ở nơi khác. Không có ví dụ Việt Nam ép vào; "chim sẻ" quen với bé (ở Việt Nam là chim sẻ nhà, khác họ; ghi ở [CẦN KIỂM] đoạn một).

## Ý chính
1.en: Island finches have different beaks that suit different foods.
1.vi: Chim sẻ trên đảo có mỏ khác nhau, hợp với những thức ăn khác nhau.
2.en: In a drought, finches with bigger beaks survived and had young.
2.vi: Trong một trận hạn hán, chim sẻ mỏ to hơn sống sót và sinh con.
3.en: Over many generations, small changes like this can turn one kind into many.
3.vi: Qua rất nhiều thế hệ, những thay đổi nhỏ như vậy có thể biến một loài thành nhiều loài.
> Từ cụ thể tới trừu tượng: mỏ hợp thức ăn (nhìn thấy) → một sự kiện đo được (một năm hạn) → điều xảy ra qua rất lâu. Câu EN chín, mười một, mười ba từ.
> Ghép ý chính với **câu đầu** đoạn đọc (dev chạy `validate --key-points` và dán bảng): ý một ↔ đoạn hai, ý hai ↔ đoạn bốn, ý ba ↔ đoạn năm (đều trùng nguyên câu). Đoạn một mở bài, đoạn ba nói cách các nhà khoa học thu bằng chứng.

## Khởi động

> Hai câu `true_false`, DOK một. w1 ôn Scientist *Lịch sử Trái Đất và sự sống* bài 7 (mỗi con non hơi khác bố mẹ: câu cầu của chủ đề trước; nền cho đoạn bốn "mỏ to hơn một chút"); w2 ôn bài 4 (cây ăn thịt; giữ mạch "đặc điểm hợp nơi sống"). Giãn cách: bài 4 một ngày; *Lịch sử Trái Đất* bài 7 khoảng một tuần.

### w1
id: 1ab96b8f-fb73-4e7c-9f41-a3b45805bc93
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian
prompt.en: Each young animal is a little different from its parents.
prompt.vi: Mỗi con non hơi khác bố mẹ nó một chút.
image.brief: Dùng lại hình `read_p4` ở bài `lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian`.
image.alt.en: A mare standing with her three foals
image.alt.vi: Ngựa mẹ đứng cùng ba con ngựa con
answer: true
hint.en: Think about a litter of kittens you have seen.
hint.vi: Em nghĩ tới một lứa mèo con em từng thấy.
explanation_correct.en: Yes. Young look like their parents, but never exactly the same.
explanation_correct.vi: Đúng rồi. Con non giống bố mẹ, nhưng không bao giờ giống y hệt.
explanation_wrong.en: It is true. Each young animal is a little different from its parents.
explanation_wrong.vi: Câu này đúng. Mỗi con non hơi khác bố mẹ nó một chút.
feedback_false.en: Kittens from one litter differ a little in colour and size.
feedback_false.vi: Mèo con cùng một lứa hơi khác nhau về màu lông và kích thước.
> `alt` gốc ("A mare with foals that each look a little different") nói sẵn đáp án, nên đổi (luật Dùng lại hình). Gợi ý dùng mèo con, không gia đình người (luật riêng SK-109).

### w2
id: 08b8cb15-9470-440b-ba48-2191243acb7b
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: di-truyen-va-thich-nghi/thuc-vat-thich-nghi
prompt.en: Carnivorous plants catch insects to get nutrients that poor soil lacks.
prompt.vi: Cây ăn thịt bắt côn trùng để lấy chất khoáng mà đất nghèo thiếu.
image.brief: Dùng lại hình `read_p4` ở bài `di-truyen-va-thich-nghi/thuc-vat-thich-nghi`. Từ khoá tìm ảnh (EN): Nepenthes pitcher plant wild pitchers
image.alt.en: A pitcher plant with cup traps hanging from its leaves
image.alt.vi: Cây nắp ấm có những chiếc bẫy hình cốc treo ở đầu lá
answer: true
hint.en: Think about what boggy soil has very little of.
hint.vi: Em nghĩ xem đất lầy có rất ít thứ gì.
explanation_correct.en: Yes. Insects add nutrients, but the plant still makes its own food.
explanation_correct.vi: Đúng rồi. Côn trùng bù chất khoáng, còn cây vẫn tự làm thức ăn.
explanation_wrong.en: It is true. Insects give these plants the nutrients that boggy soil lacks.
explanation_wrong.vi: Câu này đúng. Côn trùng cho những cây này chất khoáng mà đất lầy thiếu.
feedback_false.en: Boggy soil has few nutrients, so these plants get them from insects.
feedback_false.vi: Đất lầy có ít chất khoáng, nên những cây này lấy từ côn trùng.

## Đọc

> Năm đoạn, khoảng hai trăm mười ba từ EN (đếm tay 05/12, đoạn một sửa 06/12: ba mươi bảy, bốn mươi mốt, bốn mươi bốn, bốn mươi lăm, bốn mươi ba), câu dài nhất mười lăm từ (đoạn năm, câu ba). Ký tự EN (bỏ `**`, `{…}`, đếm tay): khoảng 226 · 235 · 264 · 253 · 250. VI khoảng 215 · 245 · 268 · 240 · 249. Đoạn ba VI sát mức 270, máy đếm lại.
> Mạch: chim sẻ đảo giống nhau trừ cái mỏ → mỗi kiểu mỏ hợp một thức ăn → cách các nhà khoa học thu bằng chứng (một câu Darwin) → năm hạn hán: hạt nhỏ hết, chim mỏ to sống sót → con non mỏ to hơn; qua rất lâu một loài thành nhiều loài.
> Dừng lại nghĩ sau đoạn ba: năm không mưa, hạt nhỏ hết, chim nào sống tốt nhất; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: finch (`{finch}`), beak (`{beak}`) (đoạn một); crack (đoạn hai); record (`{record}`) (đoạn ba).
> Không `fact` (thẻ thưởng chim sẻ gõ kiến giữ điều bất ngờ về dụng cụ).
> Hình: hai ảnh thật (chim sẻ đất trên đá núi lửa; hòn đảo nhỏ) và ba hình giấy cắt (ba kiểu mỏ; năm hạn hán; bố mẹ và con mỏ to).

### read
id: 8fb23f20-6ea3-4a41-8b3f-efcbfaa52190
type: read_passage
version: 1
stop.after: 3
stop.question.en: One year, almost no rain fell and small seeds ran out. Which finches did best?
stop.question.vi: Có một năm gần như không mưa, hạt nhỏ hết dần. Chim sẻ nào sống tốt nhất?

#### paragraph read_p1
text.en: **Finches**{finch} are small birds that mostly eat seeds. More than ten kinds live on the Galápagos, islands in the Pacific Ocean. They are similar in size and colour. The big difference is the shape of their **beaks**{beak}.
text.vi: Chim sẻ là những chú chim nhỏ, chủ yếu ăn hạt. Hơn mười loài chim sẻ sống trên quần đảo Ga-la-pa-gốt, giữa Thái Bình Dương. Chúng gần giống nhau về cỡ và màu lông. Khác biệt lớn nhất là hình dáng cái mỏ.
image.brief: [ảnh] Một con chim sẻ đất (*Geospiza*, ví dụ chim sẻ đất cỡ vừa *Geospiza fortis*) lông sẫm, đứng trên nền sỏi núi lửa nâu đỏ ở quần đảo Ga-la-pa-gốt, nhìn nghiêng thấy rõ mỏ dày; không người, không vòng chân, không chữ. Commons CC0 hay CC BY (không CC BY-SA). Cắt khung 3:2 (khung `read_paragraph`). Từ khoá tìm ảnh (EN): Galapagos ground finch Geospiza fortis volcanic ground
image.alt.en: A dark finch with a thick beak on volcanic ground
image.alt.vi: Chim sẻ lông sẫm, mỏ dày, trên nền đất núi lửa
> [CẦN KIỂM] (1) Nhóm "chim sẻ Darwin" ở Ga-la-pa-gốt khoảng mười bảy, mười tám loài (tuỳ cách đếm; thêm một loài ở đảo Cocos); chữ cho trẻ nói "more than ten". (2) Về họ hàng, chúng thuộc họ Thraupidae (gần chim sẻ hoạ mi Mỹ), không phải họ chim sẻ thật; tên thường gọi là "finches", VI "chim sẻ" theo tên bài pm chốt. (3) Các loài khác nhau chủ yếu ở cỡ và hình mỏ, lông phần lớn đen, nâu, xám. Nguồn (chưa mở): Encyclopaedia Britannica, "Darwin's finch"; Galápagos Conservancy, "Darwin's finches"; Smithsonian Magazine, "Darwin's finches".

#### paragraph read_p2
text.en: Island finches have different beaks that suit different foods. A big, deep beak can **crack** hard seeds. A thin, pointed beak picks insects off leaves. A long beak reaches into cactus flowers. Each kind eats the food its beak handles best.
text.vi: Chim sẻ trên đảo có mỏ khác nhau, hợp với những thức ăn khác nhau. Mỏ to và dày bổ được hạt cứng. Mỏ mảnh, nhọn mổ côn trùng trên lá. Mỏ dài thò được vào hoa xương rồng. Mỗi loài ăn thứ thức ăn mà mỏ của nó làm giỏi nhất.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `beakThree` khung 3:2 (khung `read_paragraph`) nền kem: ba khung rời ngang hàng, cùng cỡ, mỗi khung đầu một chú chim sẻ nhìn nghiêng, lông nâu sẫm giống nhau: trái mỏ to dày đang ngậm một hạt cứng tròn; giữa mỏ mảnh nhọn cạnh một con sâu nhỏ trên lá; phải mỏ dài thò vào một bông hoa xương rồng vàng. Không mũi tên, không chữ, không số.
image.alt.en: Three finches: deep beak, thin beak and long beak
image.alt.vi: Ba chú chim sẻ: mỏ dày, mỏ mảnh và mỏ dài
> [CẦN KIỂM] Chim sẻ đất lớn (*Geospiza magnirostris*) mỏ rất dày bổ hạt cứng; chim sẻ chích (*Certhidea*) mỏ mảnh ăn côn trùng; chim sẻ xương rồng (*Geospiza scandens*) mỏ dài ăn hoa, phấn, mật hoa xương rồng. Nguồn như đoạn một; Princeton University, "Galápagos finches" (nghiên cứu Grant). "Cactus" ở đây là thức ăn của chim, không phải ví dụ cây thích nghi của Discoverer (bài 4 không dùng xương rồng).

#### paragraph read_p3
text.en: Long ago, the scientist Charles Darwin collected some of these finches. Much later, other scientists **recorded**{record} every finch on one tiny island. They measured each beak and noted what each bird ate, year after year. So when the weather changed, they saw what happened.
text.vi: Ngày xưa, nhà khoa học Sác-lơ Đác-uyn từng thu thập vài con chim sẻ này. Rất lâu sau, các nhà khoa học khác ghi chép mọi con chim sẻ trên một hòn đảo nhỏ. Năm nào họ cũng đo từng chiếc mỏ, ghi lại mỗi con ăn gì. Nhờ vậy, khi thời tiết đổi, họ thấy được chuyện gì xảy ra.
image.brief: [ảnh] Đảo Daphne Major (Ga-la-pa-gốt): hòn đảo núi lửa nhỏ, trơ đá, có miệng núi lửa cũ, nhìn từ biển, trời xanh; không thuyền, không người, không chữ. Commons CC0 hay CC BY (không CC BY-SA); đã chọn ảnh, bỏ bản vẽ dự phòng. Cắt khung 3:2. Từ khoá tìm ảnh (EN): Daphne Major island Galapagos
image.alt.en: A tiny rocky island in a blue sea
image.alt.vi: Một hòn đảo đá nhỏ giữa biển xanh
> **G2:** câu Darwin là câu duy nhất nhắc tên ông trong bài; không ảnh, không hình Darwin. "Other scientists" là vợ chồng Peter và Rosemary Grant, nghiên cứu trên đảo Daphne Major từ năm một nghìn chín trăm bảy mươi ba; không nêu tên (G2, không xoay quanh người).
> [CẦN KIỂM] Darwin ghé Ga-la-pa-gốt năm một nghìn tám trăm ba mươi lăm, thu mẫu chim sẻ; nhóm Grant bắt, đo, đeo vòng gần như mọi con chim sẻ trên Daphne Major hằng năm suốt khoảng bốn mươi năm. Nguồn (chưa mở): Princeton University, "Peter and Rosemary Grant"; Natural History Museum (London), "Darwin's finches"; HHMI BioInteractive, "The Origin of Species: The Beak of the Finch". Tên VI "Sác-lơ Đác-uyn" nhờ nghe thử TTS.

#### think read_think_big
label.en: Finches with bigger beaks
label.vi: Chim sẻ mỏ to hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `droughtThink` khung tròn nền kem: đất khô nứt, vài hạt to có gai; một chú chim sẻ mỏ dày đứng giữa, sáng hơn nền. Ba lựa chọn cùng khung tròn, cùng nền đất khô, cùng cỡ chim. Không mũi tên, không chữ.
image.alt.en: A deep-beaked finch on dry ground with big seeds
image.alt.vi: Chim sẻ mỏ dày trên đất khô có hạt to
#### think read_think_small
label.en: Finches with smaller beaks
label.vi: Chim sẻ mỏ nhỏ hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn, cùng nền: một chú chim sẻ mỏ nhỏ mảnh đứng giữa. Không mũi tên, không chữ.
image.alt.en: A small-beaked finch on dry ground with big seeds
image.alt.vi: Chim sẻ mỏ nhỏ trên đất khô có hạt to
#### think read_think_same
label.en: All did equally well
label.vi: Con nào cũng như nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng khung tròn, cùng nền: hai chú chim sẻ đứng cạnh nhau, một mỏ dày, một mỏ nhỏ, cùng cỡ thân. Không mũi tên, không chữ.
image.alt.en: A deep-beaked finch beside a small-beaked finch
image.alt.vi: Chim sẻ mỏ dày và chim sẻ mỏ nhỏ đứng cạnh nhau
> Ba hình là kết quả, không chấm; đoạn bốn trả lời. Câu hỏi hai câu, mười một và bốn từ; lựa chọn dài nhất bốn từ.

#### paragraph read_p4
text.en: In a drought, finches with bigger beaks survived and had young. One year, almost no rain fell on the island. Small, soft seeds ran out, and only big, hard seeds were left. Finches with slightly bigger beaks could crack them. Many others did not survive.
text.vi: Trong một trận hạn hán, chim sẻ mỏ to hơn sống sót và sinh con. Có một năm, trên đảo gần như không có mưa. Hạt nhỏ, mềm hết dần, chỉ còn hạt to và cứng. Chim sẻ có mỏ to hơn một chút bổ được những hạt ấy. Nhiều con khác không sống nổi.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `droughtIsland` khung 3:2 (khung `read_paragraph`) nền kem: mặt đất đảo khô nứt màu nâu nhạt, bụi cây trụi lá, rải rác những quả hạt to có gai cứng (quả cây gai *Tribulus*); một chú chim sẻ mỏ dày đang bổ một hạt; ở xa hai chú chim sẻ khác đậu trên cành khô. Không xác chim, không mũi tên, không chữ, không số.
image.alt.en: Deep-beaked finch cracking a hard seed on dry ground
image.alt.vi: Chim sẻ mỏ dày bổ hạt cứng trên đất khô
> [CẦN KIỂM] Hạn hán năm một nghìn chín trăm bảy mươi bảy trên đảo Daphne Major: số chim sẻ đất cỡ vừa (*Geospiza fortis*) giảm từ khoảng một nghìn hai trăm xuống khoảng một trăm tám mươi; hạt nhỏ mềm cạn, còn hạt to cứng của cây gai *Tribulus cistoides*; con sống sót có mỏ trung bình to và dày hơn. Nguồn (chưa mở): Boag và Grant, *Science* 1981, "Intense natural selection in a population of Darwin's finches"; HHMI BioInteractive, "The Beak of the Finch"; Princeton University. Chữ cho trẻ không nói năm, không nói số chim chết; nói "Many others did not survive", không tả cảnh chết (luật riêng SK-109).

#### paragraph read_p5
text.en: Over many generations, small changes like this can turn one kind into many. After the drought, the young finches had bigger beaks on average, like their parents. Scientists think all the finch kinds here came from one kind that arrived long ago.
text.vi: Qua rất nhiều thế hệ, những thay đổi nhỏ như vậy có thể biến một loài thành nhiều loài. Sau trận hạn hán, chim sẻ non có mỏ trung bình to hơn, giống bố mẹ chúng. Các nhà khoa học cho rằng mọi loài chim sẻ ở đây đều bắt nguồn từ một loài đến đảo từ rất lâu.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `beakFamily` khung 3:2 (khung `read_paragraph`) nền kem: một tổ cỏ khô trên bụi cây, chim bố mẹ mỏ dày đứng cạnh, trong tổ hai chim non cũng mỏ dày; phía sau, trên những mỏm đá xa, bóng nhỏ của vài chú chim sẻ khác dáng mỏ (gợi nhiều loài). Không mũi tên, không cây phát sinh, không chữ.
image.alt.en: Finch parents and chicks with deep beaks in a nest
image.alt.vi: Chim sẻ bố mẹ mỏ dày và chim non mỏ dày trong tổ
> Câu "small changes like this can turn one kind into many" nối thẳng sang bài 6 (tiến hoá, loài mới). "On average" (`average` đã học ở *Khí hậu trên Trái Đất* bài 1) không in đậm.
> [CẦN KIỂM] (1) Thế hệ con của những con sống sót có độ dày mỏ trung bình lớn hơn khoảng bốn phần trăm (khoảng nửa mi-li-mét) so với trước hạn. (2) Mọi loài chim sẻ Darwin bắt nguồn từ một loài tổ tiên tới quần đảo khoảng hai triệu năm trước (con số còn bàn, chữ cho trẻ nói "long ago"). Nguồn (chưa mở): Grant và Grant, *Science* 2002, "Unpredictable evolution in a thirty-year study of Darwin's finches"; Lamichhaney và cộng sự, *Nature* 2015; Natural History Museum (London).

### new_words
id: 549b9363-75ae-403f-8f6d-46117cd2b802
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: finch, beak, crack, record

## Chơi

> **Ráp hình** `arrange_board` / `row` (khớp `thinking_tool: causal_chain`): chuỗi nhân quả của năm hạn hán, sáu ô **không ô mốc**, bé đặt cả sáu thẻ: gần như không mưa → hạt nhỏ hết → chỉ còn hạt cứng → mỏ to bổ được hạt → nhiều mỏ to sống sót → chim non mỏ to. Không nhãn mũi tên. Chế độ `check_all`.
> Bậc 2 (bảng bậc SK-081, Scientist: `row` không mốc). Sáu thẻ (trần `arrange_card_count`). Thẻ là đoạn bốn và câu hai đoạn năm. Hai cặp khó: "hạt nhỏ hết" trước "chỉ còn hạt cứng"; "nhiều mỏ to sống sót" trước "chim non mỏ to".
> Sáu thẻ vuông giấy cắt cùng nền kem (một kiểu hình). Nhãn thẻ: EN dài nhất hai mươi hai ký tự ("More big beaks survive"), VI dài nhất hai mươi ("Mỏ to sống sót nhiều"); từ EN dài nhất bảy ký tự ("survive"). Đúng mức SK-116 (EN 22, VI 21, từ 10).
> Kề nhau: bài 4 `stack`, bài 6 `cycle`. Không trùng Quiz: bài này không có `order_sequence`; q5 hỏi chiều ngược (mưa nhiều, hạt nhỏ) bằng `single_choice`.

### arrange
id: bf2748e2-0b14-498d-af0c-49350f57d4ae
type: arrange_board
version: 1
layout: row
prompt.en: Put the drought story in order, from start to end.
prompt.vi: Em xếp câu chuyện năm hạn hán theo thứ tự, từ đầu tới cuối.
messages.start.en: Start with the weather, then think about the seeds.
messages.start.vi: Em bắt đầu từ thời tiết, rồi nghĩ tới các loại hạt.
messages.done.en: Yes! One dry year changed which beaks were passed on.
messages.done.vi: Đúng rồi! Một năm khô hạn đã đổi loại mỏ được truyền lại cho con.

#### slot arrange_s1
answer: arrange_no_rain

#### slot arrange_s2
answer: arrange_small_gone

#### slot arrange_s3
answer: arrange_hard_left

#### slot arrange_s4
answer: arrange_crack

#### slot arrange_s5
answer: arrange_survive

#### slot arrange_s6
answer: arrange_young

#### card arrange_crack
label.en: Big beaks crack them
label.vi: Mỏ to bổ được hạt
image.brief: [hình vẽ] Giấy cắt style E (SK-109), thẻ vuông nền kem mẫu `droughtCards`: cận cảnh một chú chim sẻ mỏ dày đang bổ đôi một hạt to có gai. Sáu thẻ cùng nền kem, cùng khung, cùng cỡ chủ thể. Khác hình đoạn bốn (cận cảnh, không thấy cảnh đảo). Không mũi tên, không chữ.
image.alt.en: A deep beak splitting a big, spiky seed
image.alt.vi: Mỏ dày bổ đôi một hạt to có gai
feedback.en: Only a deep, strong beak can open a big, hard seed.
feedback.vi: Chỉ mỏ dày và khoẻ mới mở được hạt to, cứng.

#### card arrange_young
label.en: Young have big beaks
label.vi: Chim non mỏ to
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: hai chim non mỏ dày há mỏ trong tổ cỏ. Khác hình đoạn năm (không chim bố mẹ, cận cảnh). Không mũi tên, không chữ.
image.alt.en: Two deep-beaked chicks in a grass nest
image.alt.vi: Hai chim non mỏ dày trong tổ cỏ
feedback.en: Young finches get their beaks from their parents.
feedback.vi: Chim sẻ non nhận cái mỏ từ bố mẹ.

#### card arrange_no_rain
label.en: Almost no rain falls
label.vi: Gần như không mưa
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: trời xanh không mây, Mặt Trời gay gắt trên mặt đất nâu nứt nẻ. Không chim, không mũi tên, không chữ.
image.alt.en: A hot sun over cracked, dry ground
image.alt.vi: Mặt Trời gay gắt trên đất khô nứt nẻ
feedback.en: The story starts with the weather: a very dry year.
feedback.vi: Câu chuyện bắt đầu từ thời tiết: một năm rất khô.

#### card arrange_survive
label.en: More big beaks survive
label.vi: Mỏ to sống sót nhiều
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: năm chú chim sẻ đậu trên cành khô, bốn con mỏ dày, một con mỏ nhỏ. Không xác chim, không mũi tên, không chữ.
image.alt.en: Five finches on a dry branch, most with deep beaks
image.alt.vi: Năm chú chim sẻ trên cành khô, phần lớn mỏ dày
feedback.en: Finches that can still find food are the ones that survive.
feedback.vi: Chim sẻ còn tìm được thức ăn là những con sống sót.

#### card arrange_hard_left
label.en: Only hard seeds left
label.vi: Chỉ còn hạt cứng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: mặt đất khô chỉ còn những hạt to có gai cứng, không còn hạt nhỏ. Không chim, không mũi tên, không chữ.
image.alt.en: Only big, spiky seeds lying on dry ground
image.alt.vi: Chỉ còn những hạt to có gai trên đất khô
feedback.en: Big, hard seeds last longest, so they are what is left.
feedback.vi: Hạt to, cứng còn lại lâu nhất, nên chỉ còn chúng.

#### card arrange_small_gone
label.en: Small seeds run out
label.vi: Hạt nhỏ hết dần
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng thẻ: một bụi cây khô trụi lá, dưới gốc chỉ còn vài hạt nhỏ li ti, chỗ đất trống nhiều. Không chim, không mũi tên, không chữ.
image.alt.en: A dry bush with just a few tiny seeds left
image.alt.vi: Bụi cây khô, dưới gốc chỉ còn vài hạt li ti
feedback.en: With no rain, plants make few new seeds, so soft ones go first.
feedback.vi: Không mưa, cây ít ra hạt mới, nên hạt mềm hết trước.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói điều của chính thẻ, không nói ô số mấy. `prompt` mười từ; `start` chín từ (năm mươi mốt ký tự); `done` mười từ (năm mươi hai ký tự EN, khoảng sáu mươi lăm VI); `feedback` dài nhất `arrange_small_gone` (sáu mươi ba ký tự EN, khoảng năm mươi ba VI). Dưới bảy mươi tám EN, một trăm VI.
> Thẻ `arrange_survive` vẽ chim còn sống trên cành (bốn mỏ dày, một mỏ nhỏ), không vẽ chim chết.

## Quiz

> Hình tư duy: causal_chain (lộ trình ở `_topic.md`).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `single_choice` bốn lựa chọn (q2, q5), `fill_blank_bank` (q3, câu Từ mới), `multi_choice` (q4, bốn lựa chọn, **một** đáp án đúng). Một câu misconception: q6 `beaks_grew_in_drought` (thêm vào `_topic.md`).
> Dãy format tf · sc · fbb · mc · sc · tf. Khác bài 4 (sc · fbb · tf · mc · sc · tf) và bài 6 (tf · os · fbb · mc · sc · tf).
> Kiểu hình: q6 ảnh thật; q1 giấy cắt (vẽ thay ảnh); q2, q3, q4, q5 toàn giấy cắt. Mỗi câu một kiểu hình.

### q1
id: 1747eb4c-75cb-40b5-9b5a-74f81c6378d4
format: true_false
version: 1
dok: 1
prompt.en: On the islands, each kind of finch has a beak that suits its food.
prompt.vi: Trên quần đảo, mỗi loài chim sẻ có cái mỏ hợp với thức ăn của nó.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `islandFinch` (mỏ dài), khung ngang 4:3: một chú chim sẻ xương rồng (*Geospiza scandens*) mỏ dài đậu trên cây xương rồng lê gai (*Opuntia*) có hoa vàng, ở Ga-la-pa-gốt. Không người, không mũi tên, không chữ. Vẽ thay ảnh: ảnh CC BY duy nhất chụp chim đậu trên cọc bê tông. Khác ảnh đoạn một (loài khác, đậu trên cây). Từ khoá tìm ảnh (EN): Galapagos cactus finch Opuntia flower illustration
image.alt.en: A long-beaked finch on a flowering cactus
image.alt.vi: Chim sẻ mỏ dài đậu trên cây xương rồng có hoa
answer: true
hint.en: Think about the finch that cracks hard seeds, and the one that eats insects.
hint.vi: Em nghĩ tới chú chim bổ hạt cứng, và chú chim ăn côn trùng.
explanation_correct.en: Yes. Deep beaks crack seeds, thin beaks pick insects, long beaks reach flowers.
explanation_correct.vi: Đúng rồi. Mỏ dày bổ hạt, mỏ mảnh mổ côn trùng, mỏ dài thò vào hoa.
explanation_wrong.en: It is true. Each kind's beak suits the food it eats.
explanation_wrong.vi: Câu này đúng. Mỏ của mỗi loài hợp với thức ăn của loài ấy.
feedback_false.en: A deep beak cracks seeds, and a thin one picks insects off leaves.
feedback_false.vi: Mỏ dày bổ hạt, còn mỏ mảnh mổ côn trùng trên lá.
> DOK 1: nhớ lại đoạn hai. Câu EN mười bốn từ. Gợi ý mười bốn từ.

### q2
id: 303b48b6-7010-4886-af09-c4733efd4cb9
format: single_choice
version: 1
dok: 2
prompt.en: A finch eats insects that it picks off leaves. Which beak suits it best?
prompt.vi: Một chú chim sẻ ăn côn trùng mổ trên lá. Mỏ nào hợp với nó nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3 nền kem: một cành cây có vài chiếc lá xanh, trên lá có mấy con sâu nhỏ và bọ nhỏ; không có chim. Không mũi tên, không chữ.
image.alt.en: Small insects crawling on green leaves
image.alt.vi: Côn trùng nhỏ bò trên lá xanh
hint.en: Think about the tool you would use to pick up something tiny.
hint.vi: Em nghĩ xem em sẽ dùng dụng cụ gì để gắp một vật nhỏ xíu.
explanation_correct.en: Yes. A thin, pointed beak works like tweezers for small insects.
explanation_correct.vi: Đúng rồi. Mỏ mảnh, nhọn giống như cái nhíp để gắp côn trùng nhỏ.
explanation_wrong.en: The answer is a thin, pointed beak. It can pick tiny insects off leaves.
explanation_wrong.vi: Đáp án là mỏ mảnh, nhọn. Nó mổ được côn trùng nhỏ xíu trên lá.
> DOK 2: áp đoạn hai vào một chú chim mới. Bốn lựa chọn giấy cắt khung tròn nền kem, cùng một đầu chim nhìn nghiêng, chỉ khác mỏ. Hình câu hỏi app ẩn.

#### option q2_thin
correct: true
label.en: A thin, pointed beak
label.vi: Mỏ mảnh, nhọn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `beakFour` khung tròn nền kem: đầu một chú chim lông nâu nhìn nghiêng, mỏ mảnh, nhọn. Bốn lựa chọn cùng đầu chim, cùng màu lông, cùng khung, chỉ khác mỏ. Không thức ăn, không mũi tên, không chữ.
image.alt.en: A bird's head with a thin, pointed beak
image.alt.vi: Đầu chim có mỏ mảnh, nhọn

#### option q2_deep
correct: false
feedback.en: A big, deep beak is built for cracking hard seeds.
feedback.vi: Mỏ to và dày hợp để bổ hạt cứng.
label.en: A big, deep beak
label.vi: Mỏ to, dày
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng đầu chim, cùng khung tròn: mỏ to, dày, ngắn. Không mũi tên, không chữ.
image.alt.en: A bird's head with a big, deep beak
image.alt.vi: Đầu chim có mỏ to, dày

#### option q2_flat
correct: false
feedback.en: A flat, wide beak scoops food from water, not off leaves.
feedback.vi: Mỏ dẹt, rộng hợp để xúc thức ăn dưới nước, không phải trên lá.
label.en: A flat, wide beak
label.vi: Mỏ dẹt, rộng
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng đầu chim, cùng khung tròn: mỏ dẹt, rộng như mỏ vịt. Không mũi tên, không chữ.
image.alt.en: A bird's head with a flat, wide beak
image.alt.vi: Đầu chim có mỏ dẹt, rộng

#### option q2_hooked
correct: false
feedback.en: A hooked beak belongs to birds that hunt bigger animals.
feedback.vi: Mỏ quặp là mỏ của loài chim săn những con vật lớn hơn.
label.en: A sharp, hooked beak
label.vi: Mỏ quặp, sắc
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng đầu chim, cùng khung tròn: mỏ cong quặp xuống ở chóp. Không con mồi, không mũi tên, không chữ.
image.alt.en: A bird's head with a sharp, hooked beak
image.alt.vi: Đầu chim có mỏ quặp, sắc

### q3
id: ff948942-6f7f-487b-b45a-8fbebdb3eef6
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3 nền kem: một chú chim sẻ đứng trên đá cạnh vài hạt to cứng, nhìn nghiêng, cả thân. Không tay, không dụng cụ đo, không mũi tên, không chữ.
image.alt.en: A finch standing on a rock beside hard seeds
image.alt.vi: Chim sẻ đứng trên đá bên cạnh mấy hạt cứng
sentence.en: Scientists measured each finch's {1} to see if it could crack hard seeds.
sentence.vi: Các nhà khoa học đo {1} của từng con chim sẻ để xem nó có bổ được hạt cứng không.
answers: q3_beak
hint.en: Think about which body part touches the seed when a finch eats.
hint.vi: Em nghĩ xem bộ phận nào chạm vào hạt khi chim sẻ ăn.
explanation_correct.en: Yes. Beak size decided which finches could eat in the drought.
explanation_correct.vi: Đúng rồi. Cỡ mỏ quyết định chim sẻ nào ăn được trong năm hạn.
explanation_wrong.en: The word is beak. A finch cracks seeds with its beak.
explanation_wrong.vi: Từ cần điền là mỏ. Chim sẻ bổ hạt bằng mỏ.
> Câu Từ mới (SK-047), DOK 2: áp vào cách các nhà khoa học thu bằng chứng (đoạn ba, bốn). Ô trống là từ core `beak`. Câu không chứa "beak". Bốn thẻ danh từ số ít, bộ phận cơ thể chim. Câu mười ba từ kể `{1}`. Bốn thẻ giấy cắt khung vuông 1:1 (khung `bank`) nền kem, cùng một chú chim sẻ, sáng một bộ phận. Hình câu hỏi app ẩn.

#### bank q3_beak
label.en: beak
label.vi: mỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `finchParts` khung vuông 1:1 nền kem: một chú chim sẻ nâu nhìn nghiêng, cái mỏ tô màu cam nổi bật, phần còn lại nâu nhạt. Bốn thẻ cùng chú chim, cùng khung, mỗi thẻ nổi một bộ phận. Không mũi tên, không chữ.
image.alt.en: A finch with its beak picked out in orange
image.alt.vi: Chim sẻ có cái mỏ tô màu cam nổi bật

#### bank q3_wing
label.en: wing
label.vi: cánh
feedback.en: Wings are for flying. They cannot open seeds.
feedback.vi: Cánh dùng để bay. Cánh không mở được hạt.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng chú chim, cùng khung: cánh tô màu cam nổi bật. Không mũi tên, không chữ.
image.alt.en: A finch with its wing picked out in orange
image.alt.vi: Chim sẻ có cánh tô màu cam nổi bật

#### bank q3_tail
label.en: tail
label.vi: đuôi
feedback.en: A tail helps a bird steer as it flies, not eat.
feedback.vi: Đuôi giúp chim lái hướng khi bay, không giúp chim ăn.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng chú chim, cùng khung: đuôi tô màu cam nổi bật. Không mũi tên, không chữ.
image.alt.en: A finch with its tail picked out in orange
image.alt.vi: Chim sẻ có đuôi tô màu cam nổi bật

#### bank q3_foot
label.en: foot
label.vi: chân
feedback.en: Feet help a finch hold on to a branch, not crack seeds.
feedback.vi: Chân giúp chim sẻ bám cành, không bổ được hạt.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng chú chim, cùng khung: chân tô màu cam nổi bật. Không mũi tên, không chữ.
image.alt.en: A finch with its feet picked out in orange
image.alt.vi: Chim sẻ có đôi chân tô màu cam nổi bật

### q4
id: 3d06dd40-1555-4fca-9bdd-c045fbd36672
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these helped a finch survive the drought?
prompt.vi: Điều nào đã giúp chim sẻ sống sót qua năm hạn hán?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3 nền kem: mặt đất đảo khô nứt, vài bụi cây trụi lá, rải rác hạt to có gai, không chim. Khác hình đoạn bốn (không chim, bố cục khác). Không mũi tên, không chữ.
image.alt.en: Dry, cracked island ground with a few spiky seeds
image.alt.vi: Đất đảo khô nứt, rải rác vài hạt có gai
hint.en: Think about what food was left, and what it took to eat it.
hint.vi: Em nghĩ xem còn lại thức ăn gì, và cần gì mới ăn được nó.
explanation_correct.en: Yes. Only bigger beaks could crack the hard seeds that were left.
explanation_correct.vi: Đúng rồi. Chỉ mỏ to hơn mới bổ được những hạt cứng còn lại.
explanation_wrong.en: Only one is right: a slightly bigger beak, which could crack the hard seeds.
explanation_wrong.vi: Chỉ có một đáp án đúng: mỏ to hơn một chút, bổ được hạt cứng.
> DOK 2: phân loại đặc điểm theo việc nó có giúp ăn hạt cứng không (đoạn bốn). `multi_choice` bốn lựa chọn, **một** đáp án đúng (giữ `instruction` "Pick all the right answers.", SK-047). Bốn lựa chọn giấy cắt khung tròn nền kem, cùng một chú chim sẻ, chỉ khác một đặc điểm. Hình câu hỏi app ẩn.

#### option q4_beak
correct: true
label.en: A slightly bigger, deeper beak
label.vi: Mỏ to và dày hơn một chút
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `finchTraits` khung tròn nền kem: một chú chim sẻ nâu đứng trên đá, mỏ dày hơn bình thường. Bốn lựa chọn cùng chú chim, cùng khung, mỗi lựa chọn khác một đặc điểm. Khác thẻ `q3_beak` (không tô màu bộ phận). Không mũi tên, không chữ.
image.alt.en: A brown finch with a slightly deeper beak
image.alt.vi: Chim sẻ nâu có mỏ dày hơn một chút

#### option q4_feathers
correct: false
feedback.en: Feather colour does not help a bird open hard seeds.
feedback.vi: Màu lông không giúp chim mở được hạt cứng.
label.en: Brighter feathers
label.vi: Lông sáng màu hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng chú chim, cùng khung tròn: lông ngực màu vàng tươi. Không mũi tên, không chữ.
image.alt.en: A finch with bright yellow chest feathers
image.alt.vi: Chim sẻ có lông ngực vàng tươi

#### option q4_tail
correct: false
feedback.en: A long tail cannot help a finch eat big, hard seeds.
feedback.vi: Đuôi dài không giúp chim sẻ ăn được hạt to, cứng.
label.en: A longer tail
label.vi: Đuôi dài hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng chú chim, cùng khung tròn: đuôi dài gấp đôi bình thường. Không mũi tên, không chữ.
image.alt.en: A finch with an extra-long tail
image.alt.vi: Chim sẻ có đuôi dài hơn hẳn

#### option q4_song
correct: false
feedback.en: Singing does not crack seeds. In the drought, food was the problem.
feedback.vi: Tiếng hót không bổ được hạt. Năm hạn hán, cái khó là thức ăn.
label.en: A louder song
label.vi: Tiếng hót to hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng chú chim, cùng khung tròn: chim há mỏ hót, quanh đầu vài vòng cung mảnh gợi tiếng hót (không phải nốt nhạc, không chữ). Không mũi tên.
image.alt.en: A finch singing with its beak open
image.alt.vi: Chim sẻ đang há mỏ hót

### q5
id: 0db88269-b6eb-43a9-8ad4-c04151ad69b5
format: single_choice
version: 1
dok: 3
prompt.en: Later, heavy rain brought lots of small, soft seeds. What would happen to beaks over generations?
prompt.vi: Về sau, mưa lớn mang lại rất nhiều hạt nhỏ, mềm. Mỏ chim sẻ sẽ thay đổi thế nào qua các thế hệ?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung ngang 4:3 nền kem: cùng hòn đảo nhưng xanh tươi sau mưa, cỏ và bụi cây đầy hạt nhỏ li ti, vài vũng nước. Không chim, không mũi tên, không chữ.
image.alt.en: A green island covered in plants with tiny seeds
image.alt.vi: Hòn đảo xanh tươi phủ cây có hạt li ti
hint.en: Think about which beaks handle small seeds best, and which finches have more young.
hint.vi: Em nghĩ xem mỏ nào ăn hạt nhỏ giỏi nhất, và chim nào sẽ có nhiều con hơn.
explanation_correct.en: Yes. Small beaks handle small seeds well, so those finches would have more young.
explanation_correct.vi: Đúng rồi. Mỏ nhỏ ăn hạt nhỏ giỏi, nên những chim sẻ ấy sẽ có nhiều con hơn.
explanation_wrong.en: Smaller beaks would spread, because they suit small, soft seeds best.
explanation_wrong.vi: Mỏ nhỏ hơn sẽ dần nhiều lên, vì mỏ nhỏ hợp nhất với hạt nhỏ, mềm.
> DOK 3 "dự đoán từ bằng chứng" trong tình huống mới (chiều ngược đoạn bốn): bé phải hiểu mỏ to không "tốt hơn" mọi lúc, mà hợp với thức ăn lúc ấy. Ba lựa chọn sai bắt ba ý sai: chọn lọc chỉ đi một chiều; cá thể tự đổi trong đời; đặc điểm thôi di truyền. Câu hỏi hai câu, chín và tám từ. Gợi ý mười lăm từ. Bốn lựa chọn giấy cắt khung tròn nền kem. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Sau đợt El Niño năm một nghìn chín trăm tám mươi hai, tám mươi ba (mưa rất nhiều, hạt nhỏ dồi dào), chọn lọc trên Daphne Major nghiêng về chim sẻ đất cỡ vừa có mỏ nhỏ hơn. Nguồn (chưa mở): Gibbs và Grant, *Nature* 1987, "Oscillating selection on Darwin's finches"; HHMI BioInteractive.

#### option q5_smaller
correct: true
label.en: Smaller beaks would become more common
label.vi: Mỏ nhỏ hơn sẽ dần nhiều lên
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `beakTrend` khung tròn nền kem: một đàn sáu chú chim sẻ trên cỏ xanh, phần lớn mỏ nhỏ, một con mỏ dày. Bốn lựa chọn cùng nền cỏ xanh, cùng khung. Không mũi tên, không chữ.
image.alt.en: Finches on green grass, most with small beaks
image.alt.vi: Đàn chim sẻ trên cỏ xanh, phần lớn mỏ nhỏ

#### option q5_bigger
correct: false
feedback.en: Big beaks helped only while big, hard seeds were the main food.
feedback.vi: Mỏ to chỉ có lợi khi thức ăn chính là hạt to, cứng.
label.en: Beaks would keep getting bigger
label.vi: Mỏ sẽ cứ to thêm mãi
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền, cùng khung tròn: đàn sáu chú chim sẻ, con nào cũng mỏ rất to, dày. Không mũi tên, không chữ.
image.alt.en: A flock of finches, all with huge beaks
image.alt.vi: Đàn chim sẻ, con nào cũng mỏ rất to

#### option q5_shrink
correct: false
feedback.en: A grown finch keeps its beak. It cannot shrink it to fit its food.
feedback.vi: Chim sẻ lớn giữ nguyên cái mỏ. Nó không thu nhỏ mỏ cho hợp thức ăn được.
label.en: Each finch's beak would shrink
label.vi: Mỏ của từng con sẽ teo nhỏ lại
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền, cùng khung tròn: một chú chim sẻ mỏ dày, bên cạnh chính nó (cùng lông, cùng đốm) với mỏ nhỏ hơn. Không mũi tên, không chữ.
image.alt.en: The same finch twice, its beak smaller the second time
image.alt.vi: Cùng một chú chim sẻ, lần sau mỏ nhỏ hơn

#### option q5_stop
correct: false
feedback.en: Young finches always get their beaks from their parents.
feedback.vi: Chim sẻ non luôn nhận cái mỏ từ bố mẹ.
label.en: Young would stop getting their parents' beaks
label.vi: Chim non sẽ thôi giống mỏ bố mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-109), cùng nền, cùng khung tròn: chim bố mẹ mỏ dày đứng cạnh tổ có chim non mỏ đủ kiểu lộn xộn (mảnh, dẹt, quặp). Không mũi tên, không chữ.
image.alt.en: Deep-beaked parents with chicks of mixed beak shapes
image.alt.vi: Chim bố mẹ mỏ dày bên chim non mỏ đủ kiểu

### q6
id: 4213b21e-5fc4-4e59-b092-3d89aae43c01
format: true_false
version: 1
dok: 3
misconception: beaks_grew_in_drought
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: In the drought, each finch's beak grew bigger so it could crack hard seeds.
statement.vi: Trong năm hạn hán, mỏ của từng con chim sẻ to ra để bổ được hạt cứng.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Cận cảnh đầu một chú chim sẻ đất (*Geospiza*) mỏ dày, khoẻ, nhìn nghiêng, nền mờ; không người, không vòng chân, không tay, không chữ. Commons CC0 hay CC BY (không CC BY-SA). Khác ảnh đoạn một và câu q1 (cận cảnh đầu). Cảnh làm Na nghĩ "mỏ nó lớn lên cho vừa hạt", không lộ đáp án. Từ khoá tìm ảnh (EN): Darwin's finch close up thick beak
image.alt.en: Close-up of a finch with a strong, deep beak
image.alt.vi: Cận cảnh chim sẻ có mỏ dày, khoẻ
hint.en: Think about which finches were still alive at the end of the dry year.
hint.vi: Em nghĩ xem những chim sẻ nào còn sống khi năm khô hạn kết thúc.
explanation_correct.en: Beaks did not grow to fit the food. Finches born with bigger beaks survived and passed them on.
explanation_correct.vi: Mỏ không tự lớn cho hợp thức ăn. Chim sẻ sinh ra đã có mỏ to hơn thì sống sót và truyền lại cho con.
explanation_wrong.en: Na is not right. Bigger-beaked finches survived; no finch grew a new beak.
explanation_wrong.vi: Na chưa đúng. Chim sẻ mỏ to hơn sống sót; không con nào tự mọc mỏ mới.
feedback_true.en: A grown finch keeps the beak it has. The bigger-beaked ones survived.
feedback_true.vi: Chim sẻ lớn giữ nguyên cái mỏ nó có. Những con mỏ to hơn thì sống sót.
> DOK 3: bắt lỗi lời Na (ý sai `beaks_grew_in_drought`: thích nghi xảy ra trong một đời, ở từng con). `explanation_correct` đứng một mình (thẻ ôn), hai câu tám và chín từ. Lời Na mười bốn từ.

## Câu hỏi mở

> DOK 3: bé nối đoạn bốn (hạt cứng còn lại, mỏ to bổ được) với đoạn năm (con non nhận mỏ từ bố mẹ). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: cce4fb97-9759-45e1-8203-f442f7f7ed29
type: open_response
version: 1
dok: 3
prompt.en: How did one dry year change the beaks of the next generation?
prompt.vi: Một năm khô hạn đã làm mỏ của thế hệ sau thay đổi thế nào?
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung 5:2 (khung `open_response`) nền kem: hai cảnh ngang hàng, không nối: trái đất đảo khô nứt có hạt to có gai, một chú chim sẻ mỏ dày; phải cùng chỗ ấy, cỏ đã mọc lại, chim bố mẹ mỏ dày và hai chim non mỏ dày. Vẽ riêng đúng khung. Không mũi tên, không chữ.
image.alt.en: A dry year, then parents and young with deep beaks
image.alt.vi: Một năm khô hạn, rồi chim bố mẹ và chim non đều mỏ dày
hints.1.en: Think about which seeds were left, and which beaks could open them.
hints.1.vi: Em nghĩ xem hạt nào còn lại, và mỏ nào mở được chúng.
hints.2.en: Think about what young finches get from their parents.
hints.2.vi: Em nghĩ xem chim sẻ non nhận được gì từ bố mẹ.
sample.en: Only big, hard seeds were left, and only bigger beaks could crack them. More big-beaked finches survived and had young. The young got bigger beaks from their parents.
sample.vi: Chỉ còn hạt to, cứng, và chỉ mỏ to hơn mới bổ được. Nhiều chim sẻ mỏ to sống sót và sinh con hơn. Chim non nhận mỏ to hơn từ bố mẹ.
> Câu hỏi mười hai từ; câu mẫu ba mươi từ (giới hạn bốn mươi), câu dài nhất mười bốn từ. Ba ý không trùng chữ gợi ý.

#### point open_hard
text.en: Only hard seeds were left
text.vi: Chỉ còn hạt cứng
#### point open_survive
text.en: Big beaks survived and bred
text.vi: Chim mỏ to sống sót, sinh con
#### point open_young
text.en: Young got parents' big beaks
text.vi: Chim non có mỏ to như bố mẹ

## Từ vựng

> Bốn từ core (finch, beak, crack, record), không từ `extra`. Cả bốn in đậm một lần ở phần Đọc: `**Finches**{finch}`, `**beaks**{beak}` (đoạn một), `**crack**` (đoạn hai), `**recorded**{record}` (đoạn ba). `drought` (Discoverer *Thời tiết và thiên tai* bài 4), `survive` (Discoverer *Khủng long* bài 5), `island` (Explorer, Discoverer), `average` (Scientist *Khí hậu* bài 1), `generation` (Scientist *Lịch sử Trái Đất* bài 7) không lặp.

### finch
id: 2687b12f-97ec-479e-b8ca-c5b742cba8a2
tier: core
term.en: finch
term.vi: chim sẻ
example.en: A finch is a small bird that mostly eats seeds.
example.vi: Chim sẻ là loài chim nhỏ, chủ yếu ăn hạt.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A dark finch with a thick beak on volcanic ground
image.alt.vi: Chim sẻ lông sẫm, mỏ dày, trên nền đất núi lửa

### beak
id: ba3232e5-e0c7-48e4-baea-4132b427effc
tier: core
term.en: beak
term.vi: mỏ
example.en: A finch uses its beak like a tool.
example.vi: Chim sẻ dùng cái mỏ như một dụng cụ.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Three finches: deep beak, thin beak and long beak
image.alt.vi: Ba chú chim sẻ: mỏ dày, mỏ mảnh và mỏ dài

### crack
id: 9a50907f-7124-483b-a159-b36afaf5abf8
tier: core
term.en: crack
term.vi: bổ vỡ
example.en: A deep, strong beak can crack a hard seed.
example.vi: Mỏ dày và khoẻ bổ vỡ được hạt cứng.
image.brief: Dùng lại hình `arrange_crack`.
image.alt.en: A deep beak splitting a big, spiky seed
image.alt.vi: Mỏ dày bổ đôi một hạt to có gai

### record
id: 0211d115-fe3b-404d-9254-1f156cc3c9a5
tier: core
term.en: record
term.vi: ghi chép
example.en: Scientists record the size of every beak each year.
example.vi: Các nhà khoa học ghi chép cỡ của từng chiếc mỏ mỗi năm.
image.brief: [hình vẽ] Giấy cắt style E (SK-109), khung thẻ từ 4:3 nền kem: một cuốn sổ mở trên phiến đá, hai trang có hình vẽ ba cái mỏ chim cỡ khác nhau, cạnh sổ một cây bút chì. Không chữ, không số, không vạch đo, không tay, không mũi tên.
image.alt.en: An open notebook with drawings of three beaks
image.alt.vi: Cuốn sổ mở có hình vẽ ba cái mỏ chim
> Câu ví dụ EN mười, tám, chín, chín từ. `record` dùng như động từ (in đậm `**recorded**{record}`); câu ví dụ cũng là động từ.

## Thưởng

### woodpecker_finch
id: de7522e4-cd08-46f0-8639-f85106f7e782
set: adaptations
rarity: common
name.en: Woodpecker finch
name.vi: Chim sẻ gõ kiến
tag.en: A finch that uses tools
tag.vi: Chim sẻ biết dùng dụng cụ
fact.en: It holds a cactus spine in its beak to poke insects out of wood!
fact.vi: Nó ngậm một chiếc gai xương rồng để khều côn trùng ra khỏi gỗ!
image.brief: [hình vẽ] Giấy cắt style E (SK-109), mẫu `islandFinch`, thẻ vuông: một chú chim sẻ gõ kiến (*Camarhynchus pallidus*) ở Ga-la-pa-gốt ngậm một chiếc gai xương rồng mảnh, đậu trên cành; không người, không mũi tên, không chữ. Đã chọn bản vẽ giấy cắt: không ảnh CC0, CC BY nào có chim ngậm que hay gai. Từ khoá tìm ảnh (EN): woodpecker finch Camarhynchus pallidus tool illustration
image.alt.en: A small finch holding a thin spine in its beak
image.alt.vi: Chú chim sẻ nhỏ ngậm một chiếc gai mảnh
> [CẦN KIỂM] Chim sẻ gõ kiến dùng gai xương rồng hay que nhỏ để khều ấu trùng côn trùng trong vỏ cây, gỗ mục. Nguồn (chưa mở): Galápagos Conservancy, "Woodpecker finch"; Encyclopaedia Britannica, "Woodpecker finch"; Smithsonian Magazine. Tên VI "chim sẻ gõ kiến" cần chốt. Bộ thẻ `adaptations` (người A chốt). `fact` không trùng chữ đoạn đọc (bài không có `fact` ở đoạn đọc).

## Ghi chú cho hoạ sĩ

- **Ảnh thật mới (ba):** `read_p1` (chim sẻ đất trên nền sỏi núi lửa nâu đỏ; cũng dùng cho từ `finch`), `read_p3` (đảo Daphne Major, ảnh thật, bỏ bản vẽ dự phòng), `q6` (cận cảnh chim sẻ đất lớn mỏ dày).
- **Vẽ thay ảnh (giấy cắt, mẫu `islandFinch`):** `q1` chim sẻ xương rồng mỏ dài trên *Opuntia* có hoa (ảnh CC BY duy nhất chụp chim trên cọc bê tông); thẻ thưởng chim sẻ gõ kiến ngậm gai xương rồng (không ảnh CC0, CC BY nào có chim ngậm que hay gai). Không CC BY-SA, không ảnh AI, không rawpixel; không người, không vòng chân, không chữ. Không ảnh hay hình Darwin.
- **Ảnh đúng khoa học (luật khung 10):** `read_p1`, `q6` là chim sẻ Darwin (*Geospiza* và họ hàng ở Ga-la-pa-gốt), không phải chim sẻ nhà hay sẻ đồng; hình vẽ `q1` là *Geospiza scandens* trên *Opuntia*. Ba hình khác nhau (loài, góc nhìn); designer ghi "chưa chắc đúng loài" nếu không chắc.
- **Mẫu giấy cắt của bài (đề xuất tên trong kit chủ đề):**
  - `beakThree`: đoạn hai, ba khung rời ngang hàng (mỏ dày ngậm hạt; mỏ mảnh cạnh sâu; mỏ dài ở hoa xương rồng).
  - `droughtThink`: ba `think` khung tròn (cùng nền đất khô có hạt to; chim mỏ dày; chim mỏ nhỏ; hai chim cạnh nhau).
  - `droughtIsland`: đoạn bốn (đất khô nứt, hạt to có gai, chim mỏ dày bổ hạt). `beakFamily`: đoạn năm (chim bố mẹ và chim non mỏ dày trong tổ; vài bóng chim khác dáng mỏ ở xa).
  - `droughtCards`: sáu thẻ Chơi vuông (Mặt Trời trên đất nứt; bụi cây khô ít hạt; chỉ còn hạt to có gai; mỏ dày bổ hạt; năm chim trên cành khô; hai chim non mỏ dày).
  - `beakFour`: bốn lựa chọn q2 (cùng đầu chim, khác mỏ: mảnh nhọn; to dày; dẹt rộng; quặp) và hình câu q2 (côn trùng trên lá).
  - `finchParts`: bốn thẻ q3 (cùng chú chim, tô cam một bộ phận) và hình câu q3.
  - `finchTraits`: bốn lựa chọn q4 (cùng chú chim, khác một đặc điểm) và hình câu q4 (đất khô không chim).
  - `beakTrend`: bốn lựa chọn q5 (đàn chim trên cỏ xanh) và hình câu q5 (đảo xanh sau mưa).
  - Từ `record`: sổ mở có hình ba cái mỏ (khung 4:3, không chữ, không số).
  - Câu hỏi mở: hai cảnh khung 5:2, vẽ riêng.
- **Không vẽ** mũi tên, chữ, số, vạch đo; không chim chết, không xác, không cảnh chim săn; không người, không tay (kể cả tay cầm thước đo mỏ), không cây phát sinh.
- **Một kiểu hình mỗi câu, mỗi kệ:** sáu thẻ Chơi cùng giấy cắt; q1, q2, q3, q4, q5 toàn giấy cắt (cả hình câu hỏi bị ẩn); q6 một ảnh thật.
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng nền đất khô; bốn lựa chọn q2 cùng đầu chim; bốn thẻ q3 cùng chú chim; bốn lựa chọn q4 cùng chú chim; bốn lựa chọn q5 cùng nền cỏ.
- **Số hình cần làm:** ảnh thật mới ba; hình giấy cắt mới khoảng ba mươi sáu (`q1`, thẻ thưởng; đoạn hai, bốn, năm; ba `think`; sáu thẻ Chơi; hình câu và bốn lựa chọn q2; hình câu và bốn thẻ q3; hình câu và bốn lựa chọn q4; hình câu và bốn lựa chọn q5; từ `record`; câu hỏi mở). Mượn: w1 (`lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian` `read_p4`, alt sửa), w2 (bài 4 `read_p4`).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, từ `finch` | 2 |
| `read_p2` | đoạn hai, từ `beak` | 2 |
| `arrange_crack` | thẻ Chơi, từ `crack` | 2 |
| còn lại | một chỗ | 1 |

- Bài 4 `read_p4` thành ba chỗ tính cả hai bài (đoạn bốn, hình câu q3 ở bài 4; w2 ở bài này); luật 7 đếm trong một bài nên ở bài này là một chỗ. `lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian` `read_p4` cũng vậy.
- Trong lượt, ảnh hiện: w1, w2 (mượn), `q1`, bốn lựa chọn q2, bốn thẻ q3, bốn lựa chọn q4, bốn lựa chọn q5, `q6`, câu hỏi mở. Không ảnh nào hiện hai lần. Thẻ Chơi không trùng ảnh lựa chọn nào.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian`, w2 ôn `di-truyen-va-thich-nghi/thuc-vat-thich-nghi`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, không `fact`, bốn từ in đậm: `**Finches**{finch}`, `**beaks**{beak}`, `**crack**`, `**recorded**{record}`), `word_list` (bốn core). Chơi: `arrange_board` `row` (sáu ô, không ô mốc, không nhãn mũi tên). Không thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `single_choice` ×2, `fill_blank_bank` (bốn thẻ), `multi_choice` (bốn lựa chọn, một đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `woodpecker_finch` (`common`, bộ `adaptations`).
- **Lộ trình:** khối `05-mo-chim-tren-dao` ở `_topic.md` nên là `thinking_tool: causal_chain`, `play: arrange_board/row`, `q5: single_choice`, `q6: true_false`, `tier: 2`; đề xuất ở ticket cho người A.
- **Recall và ảnh mượn:** w1 trỏ `lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian` (đã có id), w2 trỏ bài 4 (cần id trước: chạy `ids` bài 4 trước bài 5).
- **Tham chiếu:** `misconception: beaks_grew_in_drought` (q6) → `_topic.md` (B đã thêm).
- **`play_message_long`:** mọi `feedback`, `messages` đếm tay dưới bảy mươi tám ký tự EN, một trăm ký tự VI; dài nhất `arrange_small_gone` (sáu mươi ba EN).
- **Nhãn thẻ Chơi sát mức:** "More big beaks survive" hai mươi hai ký tự EN (đúng mức 22), nhờ quét `fit85` xem có cắt không; nếu cắt thì đổi "Big beaks survive" (mười bảy) và báo B.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 40 · 41 · 44 · 45 · 43 = 213; câu Dừng lại nghĩ hai câu mười một và bốn từ; câu hỏi mở mười hai; câu mẫu ba mươi. Câu EN dài nhất mười lăm từ (gợi ý q5). Ký tự đoạn ba VI khoảng 268, nhờ máy đếm.
- **Giọng đọc:** VI không chữ số; nghe thử "Ga-la-pa-gốt", "Sác-lơ Đác-uyn" (có thể cần thêm vào bảng đọc `normalize/vi.ts` nếu viết "Darwin"), "chim sẻ gõ kiến", "bổ vỡ". EN nghe thử "Galápagos" (dấu á), "finches", "Darwin".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** finch, beak, Galápagos, Pacific, crack, cactus, record, measured, drought, survive, average, generation, tweezers, scientist, Darwin, spine.
