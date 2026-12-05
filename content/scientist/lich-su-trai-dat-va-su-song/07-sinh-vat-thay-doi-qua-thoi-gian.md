---
id: 407760ba-2238-40b6-a017-02c3f3071a6c
topic: lich-su-trai-dat-va-su-song
slug: sinh-vat-thay-doi-qua-thoi-gian
order: 7
stage: review
est_minutes: 14
sensitive: false
archived: false
ai_draft: true
thinking_tool: timeline
---

## Tiêu đề
en: Living things change over time
vi: Sinh vật thay đổi qua thời gian
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 7).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-108, ngày 05/12/2026 (người B, soạn bài 5–7). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can use fossils to explain how living things have changed over time.
vi: Em dùng được hoá thạch để giải thích sinh vật đã thay đổi theo thời gian thế nào.
> **Bài capstone** (`tier: 4`, `capstone: true` ở `_topic.md` Lộ trình): câu hỏi mở trả lời lại Câu hỏi lớn "How did Earth and life on it change over billions of years?". Nối **hai mạch** (R4 SK-081): mạch **Trái Đất** (Trái Đất ra đời bài 1, lớp đá bài 3, băng hà bài 5) và mạch **sự sống** (sự sống đầu tiên bài 2, tuyệt chủng bài 4, con người bài 6, sinh vật đổi thay bài 7). Chơi ráp hình lớn `axis` dòng thời gian sáu mốc, mỗi mốc lấy từ một bài.
> **Cầu sang** *Di truyền và thích nghi* (thứ tự 8): đoạn bốn nói "mỗi con non hơi khác bố mẹ", "không con vật nào tự đổi cơ thể", đoạn năm đặt câu hỏi "vì sao con non hơi khác bố mẹ?" để chủ đề sau trả lời. **Không** dạy chọn lọc tự nhiên, di truyền, ADN (ngoài phạm vi SK-108, thuộc SK-109).
> G2: không xoay quanh một nhà khoa học (không nêu Darwin; Darwin thuộc chủ đề sau, bài 5 của *Di truyền và thích nghi*). G5: ngựa (nhiều châu lục), cá voi, mèo; không ví dụ chim là khủng long (Duy 9/11 ở Discoverer: không nói "chim là khủng long"; giữ nhất quán).

## Ý chính
1.en: Fossils show that living things have changed over millions of years.
1.vi: Hoá thạch cho thấy sinh vật đã thay đổi qua hàng triệu năm.
2.en: Living things change slowly, over very many generations.
2.vi: Sinh vật thay đổi rất chậm, qua rất nhiều thế hệ.
3.en: Every living thing today has ancestors from long ago.
3.vi: Mọi sinh vật ngày nay đều có tổ tiên từ rất lâu về trước.
> Từ cụ thể tới trừu tượng: hoá thạch cho thấy gì → thay đổi diễn ra thế nào → mọi sinh vật nối với quá khứ. Câu EN mười một, tám, chín từ.
> Ghép ý chính với **câu đầu** đoạn đọc (dev chạy `validate --key-points` và dán bảng): ý một ↔ đoạn một (trùng nguyên câu); ý hai ↔ đoạn bốn (trùng nguyên câu, bỏ `**`); ý ba ↔ đoạn năm (trùng nguyên câu). Đoạn hai, ba là ví dụ (ngựa, cá voi).

## Khởi động

> Ba câu, hai dạng (bài review ôn rộng): w1 `true_false` ôn bài 5 (voi ma mút; nền cho Chơi mốc "băng hà"), w2 `true_false` ôn bài 6 (nhiều loại người, nay chỉ còn một; nền cho ý "loài thay đổi, có loài biến mất"), w3 `single_choice` ôn Scientist *Đa dạng sự sống* bài 8 (hổ và sư tử cùng chi là họ hàng gần; nền cho "tổ tiên chung" ở đoạn năm). DOK một. Giãn cách: bài 6 khoảng một ngày, bài 5 khoảng hai ngày, *Đa dạng sự sống* khoảng một tuần.

### w1
id: 9beec83b-75d9-45c6-91b4-48cfe9db3238
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lich-su-trai-dat-va-su-song/thoi-ky-bang-ha
prompt.en: Woolly mammoths had thick fur and small ears to keep warm.
prompt.vi: Voi ma mút lông xoăn có lông dày và tai nhỏ để giữ ấm.
image.brief: Dùng lại hình `read_p4` ở bài `lich-su-trai-dat-va-su-song/thoi-ky-bang-ha`.
image.alt.en: Mammoths, a woolly rhino and giant deer on cold grassland
image.alt.vi: Voi ma mút, tê giác lông dài và hươu khổng lồ trên đồng cỏ lạnh
answer: true
hint.en: Think about what would help a big animal in an icy land.
hint.vi: Em nghĩ xem điều gì giúp một con vật lớn sống ở xứ băng giá.
explanation_correct.en: Yes. Fur traps warmth, and small ears let out less heat.
explanation_correct.vi: Đúng rồi. Lông giữ hơi ấm, còn tai nhỏ ít làm mất nhiệt.
explanation_wrong.en: It is true. Mammoths had thick fur, small ears and a layer of fat.
explanation_wrong.vi: Câu này đúng. Voi ma mút có lông dày, tai nhỏ và một lớp mỡ.
feedback_false.en: Big ears and bare skin let heat out. Mammoths lived in the cold.
feedback_false.vi: Tai to và da trơn làm mất nhiệt. Voi ma mút sống nơi giá lạnh.

### w2
id: 49478744-efb3-4c03-b241-dae8ec726f63
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lich-su-trai-dat-va-su-song/con-nguoi-xuat-hien
prompt.en: Several kinds of early humans once lived, but only our species is left.
prompt.vi: Từng có nhiều loại người cổ, nhưng nay chỉ còn loài người chúng ta.
image.brief: Dùng lại hình `read_p3` ở bài `lich-su-trai-dat-va-su-song/con-nguoi-xuat-hien`.
image.alt.en: Three skulls of different sizes on a museum shelf
image.alt.vi: Ba hộp sọ khác cỡ trên kệ bảo tàng
answer: true
hint.en: Think about the skulls from Europe and from an island in Indonesia.
hint.vi: Em nghĩ tới những hộp sọ ở châu Âu và trên một hòn đảo ở In-đô-nê-xi-a.
explanation_correct.en: Yes. Neanderthals and other kinds died out. Our species is the only one today.
explanation_correct.vi: Đúng rồi. Người Nê-an-đéc-tan và các loại khác đã biến mất. Nay chỉ còn loài người ta.
explanation_wrong.en: It is true. Fossil skulls show several kinds of early humans.
explanation_wrong.vi: Câu này đúng. Hộp sọ hoá thạch cho thấy từng có nhiều loại người cổ.
feedback_false.en: Neanderthal skulls look different from ours, yet they lived at the same time.
feedback_false.vi: Hộp sọ người Nê-an-đéc-tan khác hộp sọ ta, mà họ từng sống cùng thời.

### w3
id: 59a6e7b9-8c7c-4f3c-ae3e-20a2c56ab83e
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-dang-su-song/tim-loai-moi
prompt.en: Tigers and lions are in the same genus. What does that tell us?
prompt.vi: Hổ và sư tử ở cùng một chi. Điều đó cho ta biết gì?
image.brief: Dùng lại hình `read_p4` ở bài `da-dang-su-song/tim-loai-moi`.
image.alt.en: A tiger and a lion standing side by side
image.alt.vi: Hổ và sư tử đứng cạnh nhau
hint.en: Think about what the first word of a scientific name shows.
hint.vi: Em nghĩ xem chữ đầu của tên khoa học cho biết điều gì.
explanation_correct.en: Yes. Close relatives share a genus, because they share recent ancestors.
explanation_correct.vi: Đúng rồi. Họ hàng gần ở cùng một chi, vì chúng có chung tổ tiên gần.
explanation_wrong.en: The answer is that they are close relatives. A genus is a small group of relatives.
explanation_wrong.vi: Đáp án là chúng là họ hàng gần. Chi là một nhóm nhỏ các loài họ hàng.
> Bốn lựa chọn dùng lại bốn hình lựa chọn q4 của bài nguồn (giấy cắt, cùng cặp hổ, sư tử, khung tròn); nhãn và `feedback` viết lại. Hình câu hỏi app ẩn. `explanation_correct` thêm "chung tổ tiên gần" để nối đoạn năm (ý mới nhỏ, đúng khoa học).
> [CẦN KIỂM] Các loài cùng chi có chung tổ tiên gần. Nguồn: Natural History Museum (London), "What is a scientific name?".

#### option w3_relatives
correct: true
label.en: They are close relatives
label.vi: Chúng là họ hàng gần
image.brief: Dùng lại hình `q4_genus` ở bài `da-dang-su-song/tim-loai-moi`.
image.alt.en: A tiger and a lion together on one patch
image.alt.vi: Hổ và sư tử cùng đứng trên một mảng giấy

#### option w3_place
correct: false
feedback.en: Tigers live in Asia and most lions in Africa. The genus shows family, not place.
feedback.vi: Hổ sống ở châu Á, phần lớn sư tử ở châu Phi. Chi cho biết họ hàng, không phải nơi sống.
label.en: They live in the same place
label.vi: Chúng sống cùng một nơi
image.brief: Dùng lại hình `q4_place` ở bài `da-dang-su-song/tim-loai-moi`.
image.alt.en: A tiger in a forest, a lion on grassland
image.alt.vi: Hổ trong rừng, sư tử trên đồng cỏ

#### option w3_species
correct: false
feedback.en: Their second names differ, so they are two different species.
feedback.vi: Chữ thứ hai trong tên khác nhau, nên đó là hai loài khác nhau.
label.en: They are the same species
label.vi: Chúng là cùng một loài
image.brief: Dùng lại hình `q4_species` ở bài `da-dang-su-song/tim-loai-moi`.
image.alt.en: A tiger and a lion with matching reflections
image.alt.vi: Hổ và sư tử có bóng giống hệt nhau

#### option w3_day
correct: false
feedback.en: A genus is about family, not about when an animal was named.
feedback.vi: Chi nói về họ hàng, không nói về lúc con vật được đặt tên.
label.en: They were named on one day
label.vi: Chúng được đặt tên cùng ngày
image.brief: Dùng lại hình `q4_day` ở bài `da-dang-su-song/tim-loai-moi`.
image.alt.en: A tiger and a lion under one sun
image.alt.vi: Hổ và sư tử dưới cùng một mặt trời

## Đọc

> Năm đoạn, khoảng hai trăm mười bốn từ EN (đếm tay 05/12: ba mươi sáu, bốn mươi bảy, ba mươi bảy, năm mươi mốt, bốn mươi ba; "fifty-five", "four-toed" tính một), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, `{…}`, đếm tay): khoảng 212 · 248 · 207 · 265 · 255. VI khoảng 225 · 262 · 210 · 245 · 232. Dưới mức soạn 290 / 270 (đoạn bốn, hai sát; máy đếm lại).
> Mạch: hoá thạch trong lớp đá cho thấy sự sống đổi thay (nối bài 2, 3) → ví dụ ngựa: tổ tiên nhỏ bốn ngón, lớp trẻ hơn to hơn ít ngón hơn → ví dụ cá voi: tổ tiên trên cạn, xương hông còn lại → thay đổi rất chậm qua nhiều thế hệ, không con nào tự đổi, ta nói sinh vật tiến hoá → mọi sinh vật có tổ tiên; câu hỏi cầu sang chủ đề sau.
> Dừng lại nghĩ sau đoạn một: hoá thạch ngựa cổ nhất có giống ngựa nay không; đoạn hai trả lời. Không chấm (D6).
> Từ in đậm: ancestor, hoof (`extra`) (đoạn hai); generations, evolves (`{evolve}`) (đoạn bốn); descendants (đoạn năm).
> Hình: một ảnh thật (mèo rừng châu Phi) và bốn hình giấy cắt (vách đá có hoá thạch theo lớp; ba con ngựa; ba họ hàng cá voi; ngựa mẹ và đàn con).

### read
id: 86c38e67-38cb-443f-b7f2-eb3cf91568c5
type: read_passage
version: 1
stop.after: 1
stop.question.en: Horse fossils lie in many rock layers. Would the oldest look like today's horse?
stop.question.vi: Hoá thạch ngựa nằm trong nhiều lớp đá. Con cổ nhất có giống ngựa ngày nay không?

#### paragraph read_p1
text.en: Fossils show that living things have changed over millions of years. The oldest rocks hold only tiny, simple life. Younger rocks hold fish, then land plants and animals. Many fossil species look like nothing alive today.
text.vi: Hoá thạch cho thấy sinh vật đã thay đổi qua hàng triệu năm. Những lớp đá cổ nhất chỉ chứa sự sống tí hon, đơn giản. Lớp đá trẻ hơn có cá, rồi cây và con vật trên cạn. Nhiều loài hoá thạch trông chẳng giống sinh vật nào còn sống.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `fossilCliff` khung 3:2 (khung `read_paragraph`) nền kem: mặt cắt vách đá năm lớp ngang màu khác nhau; lớp dưới cùng chỉ có những chấm và vòm tròn nhỏ (thảm vi sinh); lớp hai có vỏ sò, bọ ba thuỳ; lớp ba có cá; lớp bốn có lá dương xỉ và xương một con bò sát nhỏ; lớp trên cùng có răng và xương một con thú nhỏ. Hoá thạch màu đá nhạt, không xác, không máu. Khác hình lớp đá bài 3 của người A (bố cục, màu khác). Không mũi tên, không số, không chữ.
image.alt.en: A cliff of rock layers, each holding different fossils
image.alt.vi: Vách đá nhiều lớp, mỗi lớp có hoá thạch khác nhau
> [CẦN KIỂM] Thứ tự xuất hiện trong hoá thạch: sự sống đơn bào (ít nhất khoảng ba tỉ năm trăm triệu năm), động vật biển nhiều loại (khoảng năm trăm bốn mươi triệu năm), cá, rồi thực vật và động vật trên cạn (khoảng bốn trăm bảy mươi tới bốn trăm triệu năm). Nguồn (chưa mở): Smithsonian National Museum of Natural History, "Deep Time"; University of California Museum of Paleontology (UCMP), "Understanding Evolution: The history of life"; Natural History Museum (London), "Timeline of life on Earth". Đối chiếu với bài 2, 3 của người A cho khớp mốc.

#### think read_think_same
label.en: Exactly the same
label.vi: Giống y hệt
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `horseThink` khung tròn nền kem: hai con ngựa nâu giống hệt nhau đứng cạnh nhau, cùng cỡ. Ba lựa chọn cùng khung tròn, cùng con ngựa nay bên trái. Không mũi tên, không chữ.
image.alt.en: Two horses exactly alike, side by side
image.alt.vi: Hai con ngựa giống hệt nhau đứng cạnh nhau

#### think read_think_little
label.en: A little different
label.vi: Hơi khác một chút
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn: con ngựa nay bên trái, bên phải một con ngựa hơi nhỏ hơn, cùng dáng. Không mũi tên, không chữ.
image.alt.en: A horse beside a slightly smaller horse
image.alt.vi: Con ngựa bên cạnh một con ngựa nhỏ hơn chút

#### think read_think_very
label.en: Very different
label.vi: Rất khác
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn: con ngựa nay bên trái, bên phải một con vật nhỏ cỡ con cáo, lưng cong, đứng giữa lá rừng. Không mũi tên, không chữ.
image.alt.en: A horse beside a small, fox-sized forest animal
image.alt.vi: Con ngựa bên một con vật rừng nhỏ cỡ con cáo
> Ba hình là kết quả, không chấm; đoạn hai trả lời. Câu hỏi hai câu, bảy và bảy từ; lựa chọn dài nhất ba từ.

#### paragraph read_p2
text.en: Take the horse. About fifty-five million years ago, its **ancestor** was as small as a fox. It had four toes on each front foot and lived in forests. Fossils in younger rocks show bigger horses with fewer toes. Today's horse stands on one **hoof** on each foot.
text.vi: Lấy con ngựa làm ví dụ. Khoảng năm mươi lăm triệu năm trước, tổ tiên của ngựa chỉ nhỏ như con cáo. Nó có bốn ngón ở mỗi chân trước và sống trong rừng. Hoá thạch ở lớp đá trẻ hơn cho thấy ngựa to hơn, ít ngón hơn. Ngựa ngày nay đứng trên một móng guốc ở mỗi chân.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `horseThree` khung 3:2 (khung `read_paragraph`) nền kem: ba khung rời ngang hàng, cùng cỡ, đọc trái sang phải, không nối, không mũi tên; ba con vật cùng nhìn nghiêng, đúng tỉ lệ cỡ: trái con tổ tiên ngựa nhỏ cỡ con cáo, lưng cong, đứng giữa lá rừng; giữa một con ngựa cổ cỡ con dê, chân dài hơn, ở rừng thưa; phải con ngựa ngày nay trên đồng cỏ. Vẽ theo tranh phục dựng khoa học (*Eohippus*, *Merychippus*), không chép tranh. Không mũi tên, không chữ, không số.
image.alt.en: Three horses, from fox-sized ancestor to today's horse
image.alt.vi: Ba con ngựa, từ tổ tiên cỡ con cáo tới ngựa nay
> [CẦN KIỂM] Tổ tiên ngựa sớm (*Eohippus* hay *Hyracotherium*, *Sifrhippus*) khoảng năm mươi lăm triệu năm trước, cỡ con cáo hay chó nhỏ, chân trước bốn ngón, chân sau ba ngón, sống trong rừng ăn lá. Các dòng ngựa về sau to hơn, ít ngón hơn; ngựa nay (*Equus*) một ngón có móng. Tiến hoá ngựa là một cây nhiều nhánh, không phải một đường thẳng; chữ cho trẻ nói "fossils in younger rocks show bigger horses with fewer toes", không nói thẳng một chuỗi. Nguồn (chưa mở): Florida Museum of Natural History, "Fossil Horses in Cyberspace"; American Museum of Natural History, "Horse evolution"; Encyclopaedia Britannica, "Eohippus".

#### paragraph read_p3
text.en: Whales have land ancestors too. The oldest whale fossils had four legs and walked near water. Later ones had short legs and swam well. Some whales today still have tiny hip bones hidden inside their bodies.
text.vi: Cá voi cũng có tổ tiên sống trên cạn. Hoá thạch cá voi cổ nhất có bốn chân và đi lại gần mép nước. Những loài về sau có chân ngắn và bơi giỏi. Một số cá voi ngày nay vẫn còn xương hông tí hon nằm trong cơ thể.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `whaleThree` khung 3:2 (khung `read_paragraph`) nền kem: ba khung rời ngang hàng, cùng cỡ, đọc trái sang phải, không nối, không mũi tên; ba con vật cùng nhìn nghiêng: trái một con thú bốn chân cỡ con chó, đuôi dài, đứng bên bờ nước (*Pakicetus*); giữa một con vật dáng như cá sấu, chân ngắn, đang bơi ở nước nông (*Ambulocetus*); phải một con cá voi lưng gù bơi trong biển xanh. Vẽ theo tranh phục dựng khoa học, không chép tranh. Không xương lộ, không mũi tên, không chữ.
image.alt.en: A land walker, a short-legged swimmer and a whale
image.alt.vi: Con vật đi trên cạn, con bơi chân ngắn và cá voi
> [CẦN KIỂM] *Pakicetus* (khoảng năm mươi triệu năm, Pa-ki-xtan) bốn chân, sống gần nước; *Ambulocetus* (khoảng bốn mươi chín triệu năm) chân ngắn, bơi giỏi; *Basilosaurus* (khoảng bốn mươi triệu năm) còn chân sau tí hon; nhiều cá voi ngày nay còn xương chậu nhỏ trong cơ thể. Nguồn (chưa mở): Smithsonian Ocean, "The evolution of whales"; UCMP, "Understanding Evolution: The evolution of whales"; Natural History Museum (London), "Whale evolution". Chữ "hip bones" · "xương hông" là cách nói giản lược của xương chậu [CẦN KIỂM thuật ngữ].

#### paragraph read_p4
text.en: Living things change slowly, over very many **generations**. Each young animal is a little different from its parents. No single animal changes its body to fit its home. Small differences slowly add up. When a group of living things changes like this, we say it **evolves**{evolve}.
text.vi: Sinh vật thay đổi rất chậm, qua rất nhiều thế hệ. Mỗi con non hơi khác bố mẹ nó một chút. Không con vật nào tự đổi cơ thể để hợp với nơi sống. Những khác biệt nhỏ dần dần cộng lại. Khi một nhóm sinh vật thay đổi như vậy, ta nói nhóm đó tiến hoá.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `foalFamily` khung 3:2 (khung `read_paragraph`) nền kem: một con ngựa mẹ nâu đứng trên đồng cỏ, bên cạnh ba con ngựa con hơi khác nhau (một con màu sẫm hơn, một con chân dài hơn, một con có đốm trắng trên trán). Không mũi tên, không chữ.
image.alt.en: A mare with foals that each look a little different
image.alt.vi: Ngựa mẹ với đàn con, mỗi con hơi khác nhau
> Câu "No single animal changes its body to fit its home." đặt nền cho ý sai của chủ đề sau ("con vật cố gắng thay đổi để hợp với nơi sống"); bài này không gắn key, không giải thích vì sao (chủ đề sau dạy). Không nói "chọn lọc", "sống sót", "gen", "ADN".
> [CẦN KIỂM] Tiến hoá diễn ra ở quần thể qua nhiều thế hệ, không ở một cá thể trong một đời; con cái khác bố mẹ một ít (biến dị). Nguồn (chưa mở): UCMP, "Understanding Evolution: Evolution 101"; Natural History Museum (London), "What is evolution?". Tên VI "tiến hoá" cho "evolve".

#### paragraph read_p5
text.en: Every living thing today has ancestors from long ago. Today's horses are **descendants** of that small, four-toed ancestor. Pet cats are descendants of wild cats, too. But why is each young animal a little different from its parents? That is the next question to explore.
text.vi: Mọi sinh vật ngày nay đều có tổ tiên từ rất lâu về trước. Ngựa ngày nay là hậu duệ của tổ tiên nhỏ bé bốn ngón ấy. Mèo nhà cũng là hậu duệ của mèo hoang. Nhưng vì sao mỗi con non lại hơi khác bố mẹ nó? Đó là câu hỏi tiếp theo để em khám phá.
image.brief: [ảnh] Một con mèo rừng châu Phi (*Felis lybica*) lông vàng xám có sọc mờ, đứng trên cỏ khô, thấy cả con, nhìn nghiêng; không người, không chuồng, không lưới, không vòng cổ, không chữ. Commons CC0 hay CC BY (không CC BY-SA). Cắt khung 3:2 (khung `read_paragraph`). Ảnh thật: mèo rừng châu Phi đang đứng trên cỏ khô, chụp đêm (designer 2, 05/12). Từ khoá tìm ảnh (EN): African wildcat Felis lybica dry grass
image.alt.en: A wild cat standing on dry grass
image.alt.vi: Một con mèo hoang đứng trên cỏ khô
> Câu hỏi "why is each young animal a little different from its parents?" là cầu sang *Di truyền và thích nghi* bài 1 *Con giống bố mẹ nhưng không y hệt*. Câu cuối không nhắc tên chủ đề sau (app có thể đổi thứ tự học).
> [CẦN KIỂM] Mèo nhà là hậu duệ của mèo rừng châu Phi hay Cận Đông (*Felis lybica*). Nguồn (chưa mở): Smithsonian Magazine, "The Taming of the Cat"; Natural History Museum (London), "Where did domestic cats come from?". Alt không nói "African" để khỏi dài; brief ghi loài.

### new_words
id: 61935d15-7ed4-4f28-8e86-89fe29091c40
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: ancestor, descendant, generation, evolve

## Chơi

> **Ráp hình lớn của chủ đề** `arrange_board` / `axis` (khớp `thinking_tool: timeline`): sáu mốc lịch sử Trái Đất và sự sống, từ xa xưa nhất tới gần đây nhất. Sáu ô, **không ô mốc**, bé đặt cả sáu thẻ: sự sống đầu tiên → động vật biển cổ → khủng long → ngựa tí hon cổ → công cụ đá cổ → băng hà gần nhất. Hai nhãn đầu trục. Chế độ `check_all`.
> Bậc 4 (`_topic.md` Lộ trình, capstone; bảng SK-081 Scientist bậc 4 "ráp hình lớn"): sáu thẻ (trần `arrange_card_count`), mỗi thẻ lấy từ một bài: sự sống đầu tiên, động vật biển cổ (bài 2), khủng long (bài 4; lớp đá bài 3), ngựa tí hon cổ (bài 7), công cụ đá cổ (bài 6), băng hà gần nhất (bài 5). Hai cặp khó: ngựa tí hon cổ phải đặt **sau** khủng long (sống sau khi khủng long tuyệt chủng), và công cụ đá cổ **trước** băng hà gần nhất (ba triệu năm so với hai mươi nghìn năm). Không có thẻ "Trái Đất ra đời" của bài 1, vì không có sinh vật; câu hỏi mở nhắc bài 1.
> Sáu thẻ vuông giấy cắt cùng nền kem (một kiểu hình). Nhãn thẻ: EN tối đa mười bảy, VI tối đa mười sáu ký tự; từ EN dài nhất bảy ký tự. Không trùng câu Quiz: q2 xếp ba họ hàng cá voi, không xếp lại sáu mốc này; bài 6 q3 xếp bốn mốc (khủng long, công cụ, loài người, tranh hang) ở bài trước, Chơi này rộng hơn và có ba mốc mới.
> Kề nhau: bài 6 `stack`. Dãy Chơi bài 5–7: row · stack · axis.

### arrange
id: cba2a239-c879-4a31-8ea8-826877ab501e
type: arrange_board
version: 1
layout: axis
prompt.en: Put Earth's story in order, from the oldest to the newest.
prompt.vi: Em xếp câu chuyện của Trái Đất theo thứ tự, từ xa xưa nhất tới gần đây nhất.
axis.low.en: Oldest
axis.low.vi: Xa xưa nhất
axis.high.en: Newest
axis.high.vi: Gần đây nhất
messages.start.en: Think about which rock layer each one is found in.
messages.start.vi: Em nghĩ xem mỗi thứ được tìm thấy ở lớp đá nào.
messages.done.en: Yes! Life changed again and again across Earth's long story.
messages.done.vi: Đúng rồi! Sự sống đã đổi thay hết lần này tới lần khác trong lịch sử dài của Trái Đất.

#### slot arrange_s1
answer: arrange_first_life

#### slot arrange_s2
answer: arrange_sea_animals

#### slot arrange_s3
answer: arrange_dinosaurs

#### slot arrange_s4
answer: arrange_horse

#### slot arrange_s5
answer: arrange_tools

#### slot arrange_s6
answer: arrange_ice_age

#### card arrange_dinosaurs
label.en: Dinosaurs
label.vi: Khủng long
image.brief: [hình vẽ] Giấy cắt style E (SK-108), thẻ vuông nền kem mẫu `storyCards`: một con khủng long cổ dài giữa cây dương xỉ. Sáu thẻ cùng nền kem, cùng khung, cùng cỡ chủ thể. Khác hình w1 bài 6 (bố cục vuông, khủng long nhìn về hướng khác). Không mũi tên, không chữ.
image.alt.en: A long-necked dinosaur among ferns
image.alt.vi: Khủng long cổ dài giữa cây dương xỉ
feedback.en: Dinosaurs came after the first sea animals, and died out long before people.
feedback.vi: Khủng long có sau động vật biển đầu tiên, và tuyệt chủng rất lâu trước khi có người.

#### card arrange_ice_age
label.en: Last ice age
label.vi: Băng hà gần nhất
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng thẻ: một con voi ma mút trên đồng cỏ có tuyết, xa xa là dải băng trắng. Không mũi tên, không chữ.
image.alt.en: A mammoth on snowy grassland near the ice
image.alt.vi: Voi ma mút trên đồng cỏ tuyết gần băng
feedback.en: The last ice age was coldest only about twenty thousand years ago.
feedback.vi: Băng hà gần nhất lạnh nhất chỉ khoảng hai mươi nghìn năm trước.

#### card arrange_first_life
label.en: First life
label.vi: Sự sống đầu tiên
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng thẻ: những ụ đá tròn thấp dưới làn nước biển nông (thảm vi sinh, stromatolite), không con vật nào. Không mũi tên, không chữ.
image.alt.en: Low, round mounds in shallow sea water
image.alt.vi: Những ụ đá tròn thấp dưới nước biển nông
feedback.en: Tiny, simple life lies in the very oldest rocks.
feedback.vi: Sự sống tí hon, đơn giản nằm trong những lớp đá cổ nhất.

#### card arrange_tools
label.en: First stone tools
label.vi: Công cụ đá cổ
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng thẻ: hai hòn cuội ghè sắc và vài mảnh đá vụn trên nền đất khô. Khác thẻ `q3_first_tools` bài 6 (bố cục vuông, màu đá khác). Không tay, không mũi tên, không chữ.
image.alt.en: Two chipped pebbles on dry ground
image.alt.vi: Hai hòn cuội ghè trên nền đất khô
feedback.en: The first stone tools are about three million years old.
feedback.vi: Công cụ đá đầu tiên đã khoảng ba triệu năm tuổi.

#### card arrange_sea_animals
label.en: Early sea animals
label.vi: Động vật biển cổ
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng thẻ: một con bọ ba thuỳ và vài con sứa, bọt biển dưới đáy biển xanh. Không mũi tên, không chữ.
image.alt.en: A trilobite and jellyfish on the old seabed
image.alt.vi: Bọ ba thuỳ và sứa dưới đáy biển xưa
feedback.en: The first animals lived in the sea, long before any lived on land.
feedback.vi: Những con vật đầu tiên sống dưới biển, rất lâu trước khi có con nào sống trên cạn.

#### card arrange_horse
label.en: Tiny early horse
label.vi: Ngựa tí hon cổ
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng thẻ: con tổ tiên ngựa nhỏ cỡ con cáo, lưng cong, giữa lá rừng. Khác hình đoạn hai (bố cục vuông, một con). Không mũi tên, không chữ.
image.alt.en: A fox-sized early horse among forest leaves
image.alt.vi: Tổ tiên ngựa cỡ con cáo giữa lá rừng
feedback.en: This little horse lived after the dinosaurs had died out.
feedback.vi: Chú ngựa nhỏ này sống sau khi khủng long đã tuyệt chủng.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói mốc của chính thẻ hay so với một thẻ khác, không nói ô số mấy. Nhãn dài nhất EN mười bảy ký tự ("Early sea animals", "First stone tools"), VI mười sáu ("Sự sống đầu tiên", "Băng hà gần nhất"); từ EN dài nhất bảy ký tự ("animals"). `prompt` mười một từ; `start` mười từ (năm mươi mốt ký tự); `done` mười từ (năm mươi chín ký tự EN); `feedback` dài nhất `arrange_dinosaurs` (bảy mươi sáu ký tự EN, dưới bảy mươi tám).
> Nhãn trục "Oldest" · "Xa xưa nhất", "Newest" · "Gần đây nhất" theo cách bài 8 *Đa dạng sự sống* đặt nhãn hai đầu.
> [CẦN KIỂM] Mốc (đối chiếu bài 1–4 của người A): sự sống đầu tiên ít nhất ba tỉ năm trăm triệu năm; động vật biển nhiều loại (bọ ba thuỳ) khoảng năm trăm hai mươi triệu năm; khủng long khoảng hai trăm ba mươi tới sáu mươi sáu triệu năm; tổ tiên ngựa khoảng năm mươi lăm triệu năm; công cụ đá cổ nhất khoảng ba triệu ba trăm nghìn năm; băng hà gần nhất lạnh nhất khoảng hai mươi nghìn năm. Nguồn như đoạn một và bài 5, 6. Tên VI "bọ ba thuỳ" chỉ ở brief, không ở nhãn.

## Quiz

> Hình tư duy: timeline (lộ trình ở `_topic.md`).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Năm format: `true_false` (q1; q6 lời Na), `order_sequence` (q2, ba thẻ), `fill_blank_bank` (q3, câu Từ mới), `multi_choice` (q4, bốn lựa chọn, **một** đáp án đúng), `single_choice` bốn lựa chọn (q5). Một câu misconception: q6 `species_never_change` (thêm vào `_topic.md`).
> Dãy format tf · os · fbb · mc · sc · tf. Khác bài 6 (sc · fbb · os · mc · sc · tf).
> Kiểu hình: q1, q6 ảnh thật (một hình mỗi câu); q2, q3, q4, q5 toàn giấy cắt.

### q1
id: 13d1330c-daa8-481b-995a-3f6bf9e12adf
format: true_false
version: 1
dok: 1
prompt.en: The ancestor of today's horse was about as small as a fox.
prompt.vi: Tổ tiên của ngựa ngày nay chỉ nhỏ cỡ con cáo.
image.brief: [ảnh] Một con ngựa nâu đứng trên đồng cỏ xanh, thấy cả con, nhìn nghiêng; không người, không yên cương, không hàng rào chữ, không chữ. Commons CC0 hay CC BY (không CC BY-SA). Khác mọi hình ngựa giấy cắt của bài. Ảnh thật: ngựa nâu không yên, không cương, có một dây đeo cổ mảnh màu đỏ; chữ ký tác giả ở góc đã cắt bỏ (designer 2, 05/12). Từ khoá tìm ảnh (EN): brown horse standing green pasture side view
image.alt.en: A brown horse standing in a green field
image.alt.vi: Con ngựa nâu đứng trên đồng cỏ xanh
answer: true
hint.en: Think about the horse fossils in the oldest rock layers.
hint.vi: Em nghĩ tới hoá thạch ngựa trong những lớp đá cổ nhất.
explanation_correct.en: Yes. It lived in forests about fifty-five million years ago, with four front toes.
explanation_correct.vi: Đúng rồi. Nó sống trong rừng khoảng năm mươi lăm triệu năm trước, chân trước có bốn ngón.
explanation_wrong.en: It is true. Fossils show the horse's early ancestor was fox-sized.
explanation_wrong.vi: Câu này đúng. Hoá thạch cho thấy tổ tiên sớm của ngựa chỉ cỡ con cáo.
feedback_false.en: The oldest horse fossils come from a small forest animal, not a big horse.
feedback_false.vi: Hoá thạch ngựa cổ nhất là của một con vật rừng nhỏ, không phải ngựa to.

### q2
id: c0ccaa44-174b-40b5-b59e-6d97a3a8c7f0
format: order_sequence
version: 1
dok: 2
prompt.en: Put these whale relatives in order, from the oldest to the newest.
prompt.vi: Em xếp các họ hàng cá voi này theo thứ tự, từ cổ nhất tới mới nhất.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A land walker, a short-legged swimmer and a whale
image.alt.vi: Con vật đi trên cạn, con bơi chân ngắn và cá voi
answer: q2_walker, q2_swimmer, q2_whale
hint.en: Think about where whale ancestors lived first: on land or at sea.
hint.vi: Em nghĩ xem tổ tiên cá voi sống ở đâu trước: trên cạn hay dưới biển.
explanation_correct.en: Yes. Legs got shorter over many generations, until only tiny hip bones were left.
explanation_correct.vi: Đúng rồi. Qua nhiều thế hệ, chân ngắn dần, tới khi chỉ còn xương hông tí hon.
explanation_wrong.en: First the four-legged walker, then the short-legged swimmer, then today's whale.
explanation_wrong.vi: Trước hết là con đi bốn chân, rồi con bơi chân ngắn, rồi cá voi ngày nay.
> DOK 2: áp đoạn ba vào ba thẻ. Ba thẻ giấy cắt khung `order_item` (vuông 1:1) cùng nền kem; vẽ riêng, không `same_as` hình đoạn ba (luật khung 2). Thẻ trong file theo thứ tự đúng ở dòng `answer`; app xáo. Hình câu hỏi app ẩn.

#### item q2_walker
label.en: Walks on four legs near water
label.vi: Đi bốn chân bên mép nước
image.brief: [hình vẽ] Giấy cắt style E (SK-108), thẻ `order_item` mẫu `whaleCards`: một con thú bốn chân cỡ con chó, đuôi dài, đứng trên bờ đá bên dòng nước. Ba thẻ cùng nền kem, cùng khung vuông. Không mũi tên, không chữ.
image.alt.en: A four-legged animal on a rocky bank
image.alt.vi: Con thú bốn chân trên bờ đá

#### item q2_swimmer
label.en: Swims well with short legs
label.vi: Bơi giỏi, chân ngắn
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng thẻ: một con vật thân dài như cá sấu, chân ngắn có màng, đang bơi ở vùng nước nông. Không mũi tên, không chữ.
image.alt.en: A long animal with short legs swimming
image.alt.vi: Con vật thân dài chân ngắn đang bơi

#### item q2_whale
label.en: Lives in the sea, tiny hip bones inside
label.vi: Sống ở biển, trong mình còn xương hông tí hon
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng thẻ: một con cá voi xám bơi giữa biển xanh, không thấy chân. Không xương lộ, không mũi tên, không chữ.
image.alt.en: A grey whale swimming in the open sea
image.alt.vi: Con cá voi xám bơi giữa biển

### q3
id: bc7b2720-6a76-4f54-814a-5581a8e25655
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang nền kem: một con mèo mẹ nằm trên tấm thảm, bên cạnh hai mèo con đã lớn, mỗi mèo con lại có một mèo con nhỏ xíu bên cạnh. Không mũi tên, không chữ.
image.alt.en: A cat, her grown kittens and their own kittens
image.alt.vi: Mèo mẹ, mèo con đã lớn và con của chúng
sentence.en: A cat, her kittens and their kittens are three {1}.
sentence.vi: Mèo mẹ, các mèo con và con của mèo con là ba {1}.
answers: q3_generations
hint.en: Think about the word for parents, then their young, then their young's young.
hint.vi: Em nghĩ tới từ chỉ bố mẹ, rồi con, rồi con của con.
explanation_correct.en: Yes. Each new step of parents and young is one more generation.
explanation_correct.vi: Đúng rồi. Mỗi lớp bố mẹ và con nối tiếp là thêm một thế hệ.
explanation_wrong.en: The word is generations: parents, their young, and their young's young.
explanation_wrong.vi: Từ cần điền là thế hệ: bố mẹ, các con, và con của các con.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `generation` (dạng số nhiều "-s"), áp vào gia đình mèo (không dùng gia đình người, theo ghi chú chủ đề *Di truyền và thích nghi*: không bắt bé nói về gia đình mình). Câu không chứa "generation". Bốn thẻ danh từ số nhiều; ba thẻ sai là từ core của bài (`ancestors`, `descendants`) và `fossils`. Câu mười từ kể `{1}`. Bốn thẻ giấy cắt cùng khung vuông 1:1 (khung `bank`) nền kem. Hình câu hỏi app ẩn.

#### bank q3_generations
label.en: generations
label.vi: thế hệ
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `wordFour` khung vuông 1:1 (khung `bank`) nền kem: ba con mèo xếp hàng từ to tới nhỏ (mèo bà, mèo mẹ, mèo con) cùng màu lông. Bốn thẻ cùng khung vuông, cùng nền. Khác hình câu hỏi (xếp hàng, không nằm trên thảm). Không mũi tên, không chữ.
image.alt.en: Three cats in a row: grandmother, mother, kitten
image.alt.vi: Ba con mèo xếp hàng: bà, mẹ, con

#### bank q3_ancestors
label.en: ancestors
label.vi: tổ tiên
feedback.en: Ancestors lived long ago, before all of these cats.
feedback.vi: Tổ tiên sống từ rất lâu, trước tất cả những con mèo này.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: một con mèo rừng lông sọc mờ đứng giữa bụi cây khô. Khác ảnh đoạn năm (giấy cắt, bố cục khác). Không mũi tên, không chữ.
image.alt.en: A striped wild cat among dry bushes
image.alt.vi: Con mèo rừng lông sọc giữa bụi cây khô

#### bank q3_descendants
label.en: descendants
label.vi: hậu duệ
feedback.en: Descendants are the young that come after. The sentence counts the steps.
feedback.vi: Hậu duệ là những con đến sau. Câu này đang đếm các lớp nối tiếp.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: một đàn năm mèo con nhỏ đủ màu đang chơi trên thảm. Không mũi tên, không chữ.
image.alt.en: Five small kittens playing together
image.alt.vi: Năm mèo con nhỏ đang chơi cùng nhau

#### bank q3_fossils
label.en: fossils
label.vi: hoá thạch
feedback.en: Fossils are remains in rock. These cats are alive today.
feedback.vi: Hoá thạch là dấu vết trong đá. Những con mèo này đang sống.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: một phiến đá xám có in hình bộ xương cá nhỏ. Không mũi tên, không chữ.
image.alt.en: A small fish skeleton printed in grey stone
image.alt.vi: Bộ xương cá nhỏ in trên phiến đá xám

### q4
id: a949a933-9a51-4745-ac11-d8c68da50200
format: multi_choice
version: 1
dok: 2
prompt.en: Which clues show that horses have changed over millions of years?
prompt.vi: Những dấu hiệu nào cho thấy ngựa đã thay đổi qua hàng triệu năm?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang nền kem: một đàn ngựa nhiều màu gặm cỏ trên đồng cỏ rộng. Không người, không mũi tên, không chữ.
image.alt.en: A herd of horses of many colours grazing
image.alt.vi: Đàn ngựa nhiều màu đang gặm cỏ
hint.en: Think about which clue compares horses from very different times.
hint.vi: Em nghĩ xem dấu hiệu nào so những con ngựa ở các thời rất khác nhau.
explanation_correct.en: Yes. Only fossils compare horses across millions of years.
explanation_correct.vi: Đúng rồi. Chỉ hoá thạch mới so được ngựa qua hàng triệu năm.
explanation_wrong.en: Only one is right: older horse fossils have more toes than today's horses.
explanation_wrong.vi: Chỉ có một đáp án đúng: hoá thạch ngựa cổ hơn có nhiều ngón hơn ngựa nay.
> DOK 2: phân loại dấu hiệu, tách "thay đổi qua nhiều thế hệ" (đoạn hai, bốn) với khác biệt trong một đàn, sự lớn lên của một con, đặc điểm hiện nay. `multi_choice` bốn lựa chọn, **một** đáp án đúng (giữ `instruction` "Pick all the right answers.", SK-047). Bốn lựa chọn giấy cắt khung tròn nền kem. Hình câu hỏi app ẩn.

#### option q4_toes
correct: true
label.en: Older horse fossils have more toes
label.vi: Hoá thạch ngựa cổ hơn có nhiều ngón hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `horseClues` khung tròn nền kem: hai bộ xương chân ngựa hoá thạch màu đá đặt cạnh nhau, một chân bốn ngón nhỏ, một chân một móng to. Bốn lựa chọn cùng khung tròn. Không mũi tên, không số, không chữ.
image.alt.en: A four-toed fossil foot beside a one-hoofed foot
image.alt.vi: Chân hoá thạch bốn ngón bên chân một móng

#### option q4_colours
correct: false
feedback.en: Horses in one herd differ in colour, but that is not change over time.
feedback.vi: Ngựa trong một đàn khác màu nhau, nhưng đó không phải thay đổi qua thời gian.
label.en: Horses today come in many colours
label.vi: Ngựa ngày nay có nhiều màu lông
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn: ba con ngựa đứng cạnh nhau, một nâu, một đen, một trắng. Không mũi tên, không chữ.
image.alt.en: A brown, a black and a white horse
image.alt.vi: Ngựa nâu, ngựa đen và ngựa trắng

#### option q4_foal
correct: false
feedback.en: A foal grows up in a few years. That is one life, not millions of years.
feedback.vi: Ngựa con lớn lên trong vài năm. Đó là một đời, không phải hàng triệu năm.
label.en: A foal grows bigger as it ages
label.vi: Ngựa con lớn dần theo tuổi
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn: một con ngựa con chân dài đứng cạnh chính nó lúc đã lớn (cùng màu lông, cùng đốm trắng trên trán). Không mũi tên, không chữ.
image.alt.en: A foal beside a grown horse with the same markings
image.alt.vi: Ngựa con bên ngựa lớn có cùng đốm lông

#### option q4_fast
correct: false
feedback.en: Running fast is a feature horses have now. It does not compare times.
feedback.vi: Chạy nhanh là đặc điểm ngựa có bây giờ. Nó không so các thời với nhau.
label.en: Horses can run very fast
label.vi: Ngựa chạy được rất nhanh
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn: một con ngựa đang phi nước đại, bờm tung bay. Không người cưỡi, không mũi tên, không chữ.
image.alt.en: A horse galloping with its mane flying
image.alt.vi: Con ngựa phi nước đại, bờm tung bay
> [CẦN KIỂM] Ngón chân ngựa giảm dần trong các dòng ngựa hoá thạch; ngựa nay còn dấu ngón thoái hoá (xương mác) hai bên. Nguồn như đoạn hai.

### q5
id: 8969ec8a-8591-452f-a780-a4236f72dd46
format: single_choice
version: 1
dok: 3
prompt.en: A fossil animal lies in a deep layer. A similar one, with small changes, lies higher. What best explains this?
prompt.vi: Một hoá thạch con vật nằm ở lớp sâu. Một con tương tự, hơi khác một chút, nằm ở lớp cao hơn. Điều gì giải thích hợp lý nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang nền kem: mặt cắt vách đá ba lớp; lớp dưới có hoá thạch một con vật nhỏ bốn chân; lớp trên có hoá thạch một con vật cùng dáng nhưng chân dài hơn. Không mũi tên, không số, không chữ.
image.alt.en: Two similar fossils in a low and a high layer
image.alt.vi: Hai hoá thạch gần giống ở lớp thấp và lớp cao
hint.en: Think about which layer is older, and how slowly living things change.
hint.vi: Em nghĩ xem lớp nào cổ hơn, và sinh vật thay đổi chậm thế nào.
explanation_correct.en: Yes. The higher one is younger. Its group changed slowly over many generations.
explanation_correct.vi: Đúng rồi. Con ở trên trẻ hơn. Nhóm của nó đã thay đổi chậm qua nhiều thế hệ.
explanation_wrong.en: The higher fossil is a later descendant. Its group changed over many generations.
explanation_wrong.vi: Hoá thạch ở trên là hậu duệ về sau. Nhóm của nó đã đổi thay qua nhiều thế hệ.
> DOK 3 "chọn lý do đúng nhất": nối luật lớp chồng (bài 3, bài 6 w3) với thay đổi chậm qua thế hệ (đoạn bốn); hai lựa chọn sai bắt hai ý sai (một con tự đổi trong đời; lớp sâu trẻ hơn). Câu hỏi ba câu, bảy, tám và bốn từ. Bốn lựa chọn giấy cắt khung tròn nền kem, cùng mặt cắt hai lớp. Hình câu hỏi app ẩn.

#### option q5_descendant
correct: true
label.en: The higher one is a later descendant
label.vi: Con ở trên là hậu duệ về sau
image.brief: [hình vẽ] Giấy cắt style E (SK-108), mẫu `layerPair` khung tròn nền kem: mặt cắt hai lớp đá, con vật nhỏ ở lớp dưới, con vật chân dài hơn ở lớp trên, giữa hai lớp có vài mảnh lá rụng (gợi thời gian dài trôi qua). Bốn lựa chọn cùng mặt cắt hai lớp. Không mũi tên, không chữ.
image.alt.en: A small fossil below, a longer-legged one above
image.alt.vi: Hoá thạch con nhỏ ở dưới, con chân dài ở trên

#### option q5_one_animal
correct: false
feedback.en: One animal cannot live for millions of years, or change its body to fit.
feedback.vi: Một con vật không sống được hàng triệu năm, cũng không tự đổi cơ thể cho hợp.
label.en: One animal changed during its own life
label.vi: Một con vật tự thay đổi trong đời nó
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn: cùng một con vật nhỏ ở cả hai lớp, ở lớp trên nó đang duỗi dài chân như đang cố vươn. Không mũi tên, không chữ.
image.alt.en: The same animal stretching its legs in two layers
image.alt.vi: Cùng một con vật vươn dài chân ở hai lớp

#### option q5_deeper_younger
correct: false
feedback.en: New layers pile on top, so the deeper fossil is the older one.
feedback.vi: Lớp mới chồng lên trên, nên hoá thạch ở sâu hơn là con cổ hơn.
label.en: The deeper one is younger
label.vi: Con ở sâu hơn thì trẻ hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn: hai lớp đá, con vật chân dài ở lớp dưới, con vật nhỏ ở lớp trên (đảo chỗ). Không mũi tên, không chữ.
image.alt.en: A longer-legged fossil below, a small one above
image.alt.vi: Hoá thạch con chân dài ở dưới, con nhỏ ở trên

#### option q5_same_day
correct: false
feedback.en: Rock layers take a very long time to build up, not one day.
feedback.vi: Các lớp đá cần thời gian rất dài để đắp lên, không phải một ngày.
label.en: They died on the same day
label.vi: Chúng chết cùng một ngày
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung tròn: hai hoá thạch con vật nằm cạnh nhau trong cùng một lớp đá. Không xác, không mũi tên, không chữ.
image.alt.en: Two similar fossils side by side in one layer
image.alt.vi: Hai hoá thạch gần giống nằm cạnh nhau cùng một lớp

### q6
id: 9ca321cb-fa69-4cb6-a197-e83f3e2be8c2
format: true_false
version: 1
dok: 3
misconception: species_never_change
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Every kind of living thing has always looked the way it does today.
statement.vi: Loài sinh vật nào cũng luôn trông giống như bây giờ.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một con cá voi lưng gù nhảy lên khỏi mặt biển (breaching), thấy rõ thân và vây ngực dài; không tàu, không người, không chữ. NOAA (PD, có giấy phép nghiên cứu) hay Commons CC0. Cảnh quen làm Na nghĩ "cá voi vẫn luôn như vậy", không lộ đáp án. Từ khoá tìm ảnh (EN): humpback whale breaching NOAA
image.alt.en: A humpback whale leaping out of the sea
image.alt.vi: Cá voi lưng gù nhảy lên khỏi mặt biển
hint.en: Think about the oldest whale fossils.
hint.vi: Em nghĩ tới những hoá thạch cá voi cổ nhất.
explanation_correct.en: Fossils show that living things have changed slowly over millions of years.
explanation_correct.vi: Hoá thạch cho thấy sinh vật đã thay đổi chậm qua hàng triệu năm.
explanation_wrong.en: Na is not right. Early whales had four legs, and early horses had four toes.
explanation_wrong.vi: Na chưa đúng. Cá voi thuở đầu có bốn chân, ngựa thuở đầu có bốn ngón.
feedback_true.en: The oldest whale fossils had legs for walking. Whales today have none.
feedback_true.vi: Hoá thạch cá voi cổ nhất có chân để đi. Cá voi ngày nay không có chân.
> DOK 3: bắt lỗi lời Na (ý sai `species_never_change`), áp cho cá voi trong ảnh. `explanation_correct` đứng một mình (thẻ ôn), mười hai từ. Lời Na mười hai từ.

## Câu hỏi mở

> Câu trả lời lại Câu hỏi lớn của chủ đề (capstone, DOK 3): bé gộp bài 1 (Trái Đất ra đời không có sự sống), bài 2 (sự sống đầu tiên trong biển), bài 3 (lớp đá là bằng chứng), bài 4 (tuyệt chủng), bài 5 (băng hà), bài 6 (con người đến muộn), bài 7 (sinh vật đổi thay). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: c01bd194-d467-428c-a2c7-d2829f9337d7
type: open_response
version: 1
dok: 3
prompt.en: How did Earth and life on it change, and how do we know?
prompt.vi: Trái Đất và sự sống trên đó đã thay đổi thế nào, và làm sao ta biết?
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A cliff of rock layers, each holding different fossils
image.alt.vi: Vách đá nhiều lớp, mỗi lớp có hoá thạch khác nhau
hints.1.en: Think about what lies in deep rock layers and in high ones.
hints.1.vi: Em nghĩ xem lớp đá sâu và lớp đá cao chứa những gì.
hints.2.en: Think about the dinosaurs, the ice ages and the first people.
hints.2.vi: Em nghĩ tới khủng long, thời kỳ băng hà và những người đầu tiên.
sample.en: Life began tiny, in the sea. Later came fish, land life and dinosaurs. Many species died out, ice ages came and went, and humans came last. Rock layers and fossils show this.
sample.vi: Sự sống bắt đầu tí hon, trong biển. Rồi tới cá, sự sống trên cạn và khủng long. Nhiều loài tuyệt chủng, băng hà đến rồi đi, con người đến sau cùng. Lớp đá và hoá thạch cho ta biết điều đó.
> Câu hỏi mười hai từ; câu mẫu ba mươi hai từ (giới hạn bốn mươi), câu dài nhất mười bốn từ. Câu hỏi gần nguyên Câu hỏi lớn ("How did Earth and life on it change over billions of years?") và thêm "how do we know?" cho kỹ năng bằng chứng của chủ đề.
> Ảnh hiện lần duy nhất trong lượt (đoạn một không tính lượt).

#### point open_tiny
text.en: Life began tiny, in the sea
text.vi: Sự sống bắt đầu tí hon, trong biển
#### point open_change
text.en: Species appeared, changed, died out
text.vi: Các loài xuất hiện, đổi thay, biến mất
#### point open_evidence
text.en: Rock layers and fossils show it
text.vi: Lớp đá và hoá thạch cho biết

## Từ vựng

> Bốn từ core (ancestor, descendant, generation, evolve) và một từ `extra` (hoof). Cả năm in đậm một lần ở phần Đọc: `**ancestor**`, `**hoof**` (đoạn hai), `**generations**`, `**evolves**{evolve}` (đoạn bốn), `**descendants**` (đoạn năm). `fossil` (Discoverer), `relative`, `genus`, `species` (Scientist *Đa dạng sự sống*, Discoverer *Bảo vệ thiên nhiên*) không lặp.

### ancestor
id: ea23b1ba-e9b8-41a1-b50f-e27953774009
tier: core
term.en: ancestor
term.vi: tổ tiên
example.en: The ancestor of the horse lived in forests and ate leaves.
example.vi: Tổ tiên của ngựa sống trong rừng và ăn lá cây.
image.brief: Dùng lại hình `arrange_horse`.
image.alt.en: A fox-sized early horse among forest leaves
image.alt.vi: Tổ tiên ngựa cỡ con cáo giữa lá rừng

### descendant
id: 04d45175-deac-45ff-a88d-c22127e70e15
tier: core
term.en: descendant
term.vi: hậu duệ
example.en: Pet cats are descendants of wild cats.
example.vi: Mèo nhà là hậu duệ của mèo hoang.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A wild cat standing on dry grass
image.alt.vi: Một con mèo hoang đứng trên cỏ khô

### generation
id: 0b36bc2e-98fe-450c-88ce-c5920de249b3
tier: core
term.en: generation
term.vi: thế hệ
example.en: A kitten grows up and has kittens: that is a new generation.
example.vi: Mèo con lớn lên rồi đẻ mèo con: đó là một thế hệ mới.
image.brief: Dùng lại hình `q3_generations`.
image.alt.en: Three cats in a row: grandmother, mother, kitten
image.alt.vi: Ba con mèo xếp hàng: bà, mẹ, con

### evolve
id: 23d58331-6729-424b-a3f0-fd9c18df5512
tier: core
term.en: evolve
term.vi: tiến hoá
example.en: Over millions of years, whales evolved from animals that walked on land.
example.vi: Qua hàng triệu năm, cá voi tiến hoá từ những con vật đi trên cạn.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A land walker, a short-legged swimmer and a whale
image.alt.vi: Con vật đi trên cạn, con bơi chân ngắn và cá voi
> Câu ví dụ mười hai từ. Từ "evolution" · "sự tiến hoá" để chủ đề sau (bài 6 *Di truyền và thích nghi*) đưa vào; bài này chỉ dạy động từ.

### hoof
id: 3ce16340-7563-4bd6-b4b3-88faaf3bac19
tier: extra
term.en: hoof
term.vi: móng guốc
example.en: A horse runs on a hard hoof at the end of each leg.
example.vi: Ngựa chạy trên móng guốc cứng ở cuối mỗi chân.
image.brief: Dùng lại hình `q4_toes`.
image.alt.en: A four-toed fossil foot beside a one-hoofed foot
image.alt.vi: Chân hoá thạch bốn ngón bên chân một móng

## Thưởng

### ambulocetus
id: 0ac8b48b-be41-411e-b3a8-01a3c976d68c
set: earth_history
rarity: rare
name.en: Ambulocetus
name.vi: Cá voi biết đi Ambulocetus
tag.en: A whale relative with legs
tag.vi: Họ hàng cá voi có chân
fact.en: Its name means "walking whale". It could walk on land and swim in water!
fact.vi: Tên của nó nghĩa là "cá voi biết đi". Nó vừa đi được trên cạn, vừa bơi được dưới nước!
image.brief: [hình vẽ] Giấy cắt style E (SK-108), thẻ vuông nền kem: một con *Ambulocetus* thân dài như cá sấu, bốn chân to có màng, đuôi khoẻ, đứng ở mép nước nông giữa đá và cây ngập mặn. Vẽ theo tranh phục dựng khoa học, không chép tranh; khác thẻ `q2_swimmer` (đứng ở mép nước, không bơi; bố cục vuông). Không mũi tên, không chữ.
image.alt.en: A long-bodied whale relative standing at the water's edge
image.alt.vi: Họ hàng cá voi thân dài đứng ở mép nước
> [CẦN KIỂM] *Ambulocetus natans* ("cá voi biết đi và bơi"), khoảng bốn mươi chín triệu năm, Pa-ki-xtan; dài khoảng ba mét; sống được cả trên cạn và dưới nước. Nguồn (chưa mở): UCMP, "Understanding Evolution: Ambulocetus"; Smithsonian Ocean, "The evolution of whales". Thẻ `rare` của bài capstone (đề xuất; người A chốt số thẻ rare của bộ). `fact` không trùng chữ đoạn ba. Alt EN mười từ.

## Ghi chú cho hoạ sĩ

- **Ảnh thật mới:** `read_p5` (mèo rừng châu Phi), `q1` (ngựa nâu trên đồng cỏ), `q6` (cá voi lưng gù nhảy, NOAA). Không CC BY-SA, không ảnh AI, không rawpixel; không người, không tay, không chữ.
- **Tranh phục dựng:** tổ tiên ngựa, ngựa cổ, *Pakicetus*, *Ambulocetus* vẽ giấy cắt theo tranh phục dựng khoa học (bảo tàng), không chép tranh; hình dáng cần đúng (người duyệt chuyên môn xem, như luật khủng long của TEMPLATE). Không cảnh săn mồi, không xương lộ ngoài hoá thạch trong đá.
- **Mẫu giấy cắt của bài (đề xuất tên trong kit chủ đề):**
  - `fossilCliff`: vách đá năm lớp, mỗi lớp hoá thạch khác (đoạn một; câu hỏi mở). Khác hình lớp đá của người A ở bài 3.
  - `horseThink`: ba `think` khung tròn (ngựa nay bên trái, bên phải ngựa giống hệt, nhỏ hơn chút, con vật cỡ cáo).
  - `horseThree`: ba con ngựa theo thời gian (đoạn hai); `foalFamily`: ngựa mẹ và ba ngựa con hơi khác nhau (đoạn bốn).
  - `whaleThree`: ba họ hàng cá voi (đoạn ba); `whaleCards`: ba thẻ q2 khung `order_item`.
  - `storyCards`: sáu thẻ Chơi (thảm vi sinh dưới nước nông; bọ ba thuỳ và sứa; khủng long cổ dài; tổ tiên ngựa; cuội ghè; voi ma mút gần băng).
  - `wordFour`: bốn thẻ q3 (ba thế hệ mèo; mèo rừng; năm mèo con; bộ xương cá in đá) và hình câu q3 (mèo mẹ và hai lớp con).
  - `horseClues`: bốn lựa chọn q4 (chân hoá thạch bốn ngón bên chân một móng; ba ngựa ba màu; ngựa con bên chính nó lúc lớn; ngựa phi) và hình câu q4.
  - `layerPair`: bốn lựa chọn q5 cùng mặt cắt hai lớp; hình câu q5 ba lớp.
  - Thẻ thưởng *Ambulocetus*.
- **Không vẽ** mũi tên, chữ, số, cây phát sinh, "thang tiến hoá" một đường thẳng, khỉ biến thành người, người phục dựng. Chuỗi ngựa, cá voi là ba khung rời ngang hàng, đọc trái sang phải (cổ bên trái), không nối bằng đường hay mũi tên.
- **Khung (theo hình thật, designer 2 05/12):** mọi ô `read_paragraph` (kể cả ảnh `read_p5`) là 3:2, không phải dọc 0,8. Ba thẻ q2 (`order_item`) và bốn thẻ q3 (`bank`) vuông 1:1.
- **Ảnh thật khác brief cũ:** `read_p5` mèo rừng đang đứng (chụp đêm), không ngồi; `q1` ngựa nâu có một dây đeo cổ mảnh màu đỏ, chữ ký tác giả ở góc đã cắt bỏ.
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng con ngựa nay; ba thẻ q2 cùng nền; sáu thẻ Chơi cùng nền kem; bốn thẻ q3 cùng khung vuông; bốn lựa chọn q4 cùng khung tròn; bốn lựa chọn q5 cùng mặt cắt.
- **Số hình cần làm:** ảnh thật mới ba; hình giấy cắt mới khoảng ba mươi tám (đoạn một tới bốn; ba `think`; sáu thẻ Chơi; ba thẻ q2; hình câu và bốn thẻ q3; hình câu và bốn lựa chọn q4; hình câu và bốn lựa chọn q5; thẻ thưởng). Mượn: w1 (bài 5 `read_p4`), w2 (bài 6 `read_p3`), w3 (*Đa dạng sự sống* bài 8 `read_p4` và bốn lựa chọn q4).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, câu hỏi mở (hiện) | 2 |
| `read_p3` | đoạn ba, hình câu q2 (ẩn), từ `evolve` | 3 |
| `read_p5` | đoạn năm, từ `descendant` | 2 |
| `arrange_horse` | thẻ Chơi, từ `ancestor` | 2 |
| `q3_generations` | thẻ q3 (hiện), từ `generation` | 2 |
| `q4_toes` | lựa chọn q4 (hiện), từ `hoof` | 2 |
| còn lại | một chỗ | 1 |

- Bài 5 `read_p4` thành ba chỗ (đoạn bốn, từ `ice_age` bài 5; w1 bài 7). Bài 6 `read_p3` thành ba chỗ (đoạn ba, từ `early_human` bài 6; w2 bài 7). *Đa dạng sự sống* bài 8 `read_p4` đã ba chỗ ở bài đó; mượn sang bài khác tính theo bài mượn (luật 7 đếm trong một bài), designer xác nhận. Bốn hình q4 bài 8 mỗi hình thêm một chỗ ở bài này.
- Trong lượt, ảnh hiện: w1, w2 (mượn), bốn lựa chọn w3 (mượn), `q1`, ba thẻ q2, bốn thẻ q3, bốn lựa chọn q4, bốn lựa chọn q5, `q6`, `read_p1` (câu hỏi mở). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `lich-su-trai-dat-va-su-song/thoi-ky-bang-ha`, w2 ôn `lich-su-trai-dat-va-su-song/con-nguoi-xuat-hien`), `single_choice` (w3 ôn `da-dang-su-song/tim-loai-moi`, bốn lựa chọn mượn hình q4 của bài đó). Đọc: `read_passage` (năm đoạn, `stop.after: 1`, ba `think`, không `fact`, năm từ in đậm: `**ancestor**`, `**hoof**`, `**generations**`, `**evolves**{evolve}`, `**descendants**`), `word_list` (bốn core). Chơi: `arrange_board` `axis` (sáu ô, không ô mốc, hai nhãn đầu trục). Không thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `order_sequence` (ba thẻ), `fill_blank_bank` (bốn thẻ), `multi_choice` (bốn lựa chọn, một đúng), `single_choice`. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `ambulocetus` (`rare`, bộ `earth_history`, chờ A chốt).
- **Capstone:** khối `07-sinh-vat-thay-doi-qua-thoi-gian` ở `_topic.md` nên là `thinking_tool: timeline`, `play: arrange_board/axis`, `q5: single_choice`, `q6: true_false`, `tier: 4`, `capstone: true`; đề xuất ở ticket cho người A.
- **Recall và ảnh mượn:** w1 trỏ bài 5, w2 trỏ bài 6, w3 trỏ *Đa dạng sự sống* bài 8 (đã có id). Chạy `ids` theo thứ tự bài 1 → 7.
- **Tham chiếu:** `misconception: species_never_change` (q6) → `_topic.md` (B đã thêm).
- **`play_message_long`:** mọi `feedback`, `messages` đếm tay dưới bảy mươi tám ký tự EN, một trăm ký tự VI; `arrange_dinosaurs` (bảy mươi sáu EN) và `messages.done.vi` (khoảng tám mươi lăm VI) sát mức, máy đếm lại.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 36 · 47 · 37 · 51 · 43 = 214; câu Dừng lại nghĩ hai câu bảy và bảy từ; câu hỏi mở mười hai; câu mẫu ba mươi hai. Câu EN dài nhất mười bốn từ.
- **Giọng đọc:** VI không chữ số; nghe thử "móng guốc", "hậu duệ", "tiến hoá", "Ambulocetus" (đề xuất đọc "Am-bu-lô-xê-tút"), "người Nê-an-đéc-tan", "In-đô-nê-xi-a". EN nghe thử "Ambulocetus", "descendants", "generations", "hoof".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** species, fossil, ancestor, descendant, generation, evolve, hoof, whale, hip, kitten, foal, genus, relatives, Neanderthals, trilobite (chỉ ở brief), Ambulocetus.
