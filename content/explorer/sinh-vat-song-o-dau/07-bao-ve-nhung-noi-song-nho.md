---
id: 535ec412-0491-4c8f-bce8-02549e5d9b37
topic: sinh-vat-song-o-dau
slug: bao-ve-nhung-noi-song-nho
order: 7
stage: review
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: What tiny animals need
vi: Con vật nhỏ cần gì
> Giữ đúng tên ở `content/syllabus.json` (bài số bảy).
> SK-075 (27/11, nháp AI, G1, G3; PM chốt theo đề xuất, không chờ Duy): tên cũ "Protecting microhabitats" · "Bảo vệ những nơi sống nhỏ", Mục tiêu cũ "I can help keep tiny habitats safe." · "Em biết cách giữ an toàn cho những nơi sống nhỏ xíu." Bài cũ dạy hành vi (ba trong bốn ô là việc bé làm), trái G3. Chọn cách **đổi góc sang ý tự nhiên** (con vật nhỏ cần chỗ trốn, chỗ ẩm hay chỗ nắng; rác và lửa làm hại nơi sống nhỏ), **giữ một ô "Cùng người lớn"** là ô "Look gently" (lời dặn nhìn cùng người lớn rồi đặt đá lại). Slug `bao-ve-nhung-noi-song-nho`, `id`, số bài giữ. **Lệch sườn:** lesson nguồn là `protecting-microhabitats`; bài giữ mục tiêu sườn ở mức ý (điều làm hại, điều con vật cần), không giữ góc "bé bảo vệ". Phiên chính sửa `content/syllabus.json`; PM sửa `syllabus.md`.

## Mục tiêu
en: I can say what tiny animals need.
vi: Em nói được con vật nhỏ cần gì.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soi rubric Explorer lô E1 (SK-161, content-editor T, 10/12): bậc sửa tại chỗ; chưa có người duyệt.
> Bài cuối (`review`): Khởi động ôn trộn bài sáu, bài ba và chủ đề *Gọi tên và nhóm động vật* (mốc giãn cách dài); câu q5, q6 dùng lại con vật của bài sáu. Bài cũng có ý mới (mối đe doạ, việc bé làm được); nếu PM muốn tính là `apply` thì đổi, không cần đổi chữ.
> Sửa `tiny_animals_same_place` ở ý chính ba, hai ô Học "Look gently" (đất ẩm, tối) và "Flowers and water" (nắng), câu q5 và câu q6 (gắn key).
> **Đúng khoa học, không đổ lỗi:** mối đe doạ trong bài chỉ là việc của con người mà bé thấy được và tránh được (vứt rác, đốt lá, phun thuốc sâu). **Không nói lũ lụt** là mối đe doạ do con người (sườn `[CẦN KIỂM]`: lũ phần lớn là thiên tai; trẻ miền Trung có thể vừa trải qua lũ). Không ảnh thiên tai, không ảnh con vật chết. Lời cho bé nhấn vào việc bé làm được, cùng người lớn.
> Không dùng "khách sạn côn trùng" và "hộp tổ chim" làm món chính (hai đáp án trong quiz của nguồn tham khảo); bản Việt Nam là đống cành lá khô, bó ống tre, đĩa nước, luống hoa.

## Ý chính
1.en: Rubbish and fire can harm tiny habitats.
1.vi: Rác và lửa có thể làm hại nơi sống nhỏ.
2.en: Piles of sticks and leaves are hiding places.
2.vi: Đống cành và lá khô là chỗ trốn.
3.en: Worms like damp places. Butterflies like sunny flowers.
3.vi: Giun thích chỗ ẩm. Bướm thích hoa đầy nắng.
> SK-075 (27/11): ý chính hai cũ "We can keep tiny habitats safe." · "Mình có thể giữ an toàn cho nơi sống nhỏ." (hành vi, G3); ý chính ba cũ "Tiny animals need different kinds of places." · "Mỗi con vật nhỏ cần một kiểu chỗ ở khác nhau." Máy báo 27/11: ý một và ý ba cùng nhắm ô "Rubbish" (`same_best_group`), ý hai không chung đủ hai từ với ô nào (`no_shared_words`). Ý ba mới nói cụ thể điều sửa `tiny_animals_same_place` bằng hai con bé gặp ở Học (giun ở ô "Look gently", bướm ở ô "Flowers and water"). Mỗi câu tối đa tám từ EN.
> K1–K16 (SK-161, 10/12): bậc sửa tại chỗ. K14 dự kiến 0 (rubbish, harm, gently, protect là chữ thường theo pm 10/12; habitat, microhabitat đã học ở bài 4, 6; dev đo lại). K1 ô đầu Rubbish: ảnh rác nhựa trên cỏ, câu chính không là định nghĩa. K8 ba ý ≤ 2 câu, mỗi câu ≤ 8 từ. K16 0 số. Ý chính không đổi: `--key-points` không báo bài này, ghép [1,3,4] khớp bảng ios-dev. Sửa SK-161: câu chính ô Look gently tách hai câu (hết "grown-up" làm câu 9 từ theo script), `hint_too_long`/`age_words_en` ở `q5_water_dish` feedback, gợi ý câu hỏi chép `prompt` hoặc có/không (w2, q1), giải thích restate (q4, q6).
> Ghép ý chính (dự kiến, tính theo `KeyPointPictures`; bảng thật lấy từ `validate --key-points`): ý một → Rubbish (`rubbish`, `tiny`), ý hai → Wild corner (`stick`, `leav`, `hid`), ý ba → Flowers and water (`butterfly`, `sunny`, `flower`). Ô "Look gently" (ô "Cùng người lớn") không có ý chính.

## Khởi động

> Ba câu ôn trộn: w1 bài sáu (bài trước), w2 bài ba, w3 bài bảy chủ đề *Gọi tên và nhóm động vật* (mốc giãn cách dài; nối với `small_animals_are_insects` của bài sáu).

### w1
id: afd3454f-ebd0-4caf-a02a-9b056060a69e
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/nhung-noi-song-nho-xiu
prompt.en: Where do earthworms hide?
prompt.vi: Giun đất trốn ở đâu?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Earthworms need soil to live in.
hint.vi: Giun đất cần có đất để sống.
explanation_correct.en: Yes! It is dark and damp under a stone.
explanation_correct.vi: Đúng rồi! Dưới hòn đá tối và ẩm.
explanation_wrong.en: The answer is under a stone. It is damp there.
explanation_wrong.vi: Đáp án là dưới hòn đá. Chỗ đó ẩm.
> ôn bài nhung-noi-song-nho-xiu, ô Under a stone

#### option w1_stone
correct: true
label.en: under a stone
label.vi: dưới hòn đá
image.brief: Dùng lại hình `explore_stone` ở bài `sinh-vat-song-o-dau/nhung-noi-song-nho-xiu`. Từ khoá tìm ảnh (EN): under a rock soil insects worms
image.alt.en: Damp soil under a stone
image.alt.vi: Chỗ ẩm dưới hòn đá

#### option w1_sea
correct: false
feedback.en: The sea is salty water, not soil.
feedback.vi: Biển toàn nước mặn, không có đất cho giun.
label.en: sea
label.vi: biển
image.brief: Dùng lại hình `q4` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): coral reef underwater fish NOAA
image.alt.en: A coral reef under the sea
image.alt.vi: Rạn san hô dưới biển

### w2
id: 13bf8777-b908-4be6-863a-90ab04373096
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song
prompt.en: A plastic bottle was made in a factory.
prompt.vi: Chai nhựa được làm ra trong nhà máy.
image.brief: Dùng lại hình `q4_bottle` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): plastic water bottle no label
image.alt.en: A bottle of water
image.alt.vi: Chai nước
answer: true
hint.en: Remember who made the bottle.
hint.vi: Em nhớ lại ai đã làm ra cái chai nhé.
explanation_correct.en: Yes! People make bottles from plastic.
explanation_correct.vi: Đúng rồi! Người ta làm chai bằng nhựa.
explanation_wrong.en: This is true. A factory makes plastic bottles.
explanation_wrong.vi: Câu này đúng. Nhà máy làm ra chai nhựa.
feedback_false.en: A bottle never grew like a plant.
feedback_false.vi: Cái chai chưa bao giờ lớn lên như cái cây.
> ôn bài dang-song-da-chet-chua-tung-song, ô Never alive
> Rà chữ tester 14/11 (n11): câu cũ "People make plastic bottles." đổi để nối thẳng với câu q3 bài ba ("People made this bottle in a factory."). Ôn bài ba (vật chưa từng sống do người làm ra) bằng câu khẳng định, không dùng "never" · "chưa từng" trong câu hỏi (luật Explorer số năm). Chai nhựa nối sang ô Học "Rubbish" của bài này (chai nhựa vứt bừa là rác).

### w3
id: 4088504b-a892-4926-bac6-9d6f23a0e4c3
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan
prompt.en: A spider is an insect.
prompt.vi: Con nhện là côn trùng.
image.brief: Dùng lại hình `explore_spiders` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): garden orb spider web
image.alt.en: A spider in its web
image.alt.vi: Con nhện trên mạng tơ
answer: false
hint.en: Count the spider's legs.
hint.vi: Em đếm chân con nhện nhé.
explanation_correct.en: A spider has eight legs. It is not an insect.
explanation_correct.vi: Nhện có tám chân. Nhện không phải côn trùng.
explanation_wrong.en: This is false. Insects have six legs.
explanation_wrong.vi: Câu này sai. Côn trùng có sáu chân.
feedback_true.en: A spider has eight legs, not six.
feedback_true.vi: Nhện có tám chân, không phải sáu.
> ôn bài con-trung-va-con-vat-nhieu-chan, ô Spiders
> Ôn câu q3 bài bảy chủ đề trước ("A spider has six legs.", Sai) bằng một câu khác. Đáp án Sai, giải thích khi đúng không mở đầu bằng "Yes!".

## Học

> Câu hỏi trục: What helps and what harms tiny animals? · Điều gì giúp và điều gì làm hại con vật nhỏ?
> Trật tự ô (K5): các ô cùng trả lời trục: rác làm hại; góc vườn tự nhiên, hoa và nước giúp; ô "Look gently" là ô "Cùng người lớn" (G3, lời dặn nhìn nhẹ rồi đặt đá lại), không lạc trục vì nói cách nhìn chỗ ở của con vật nhỏ mà không làm hại nó.
> SK-075 (27/11, G3): bốn ô nay là một điều làm hại (rác), một ô "Cùng người lớn" (nhìn nhẹ nhàng rồi đặt đá lại), hai điều con vật nhỏ cần (chỗ trốn trong cành lá; hoa nắng và nước). Câu chính ô "Wild corner" và "Flowers and water" đổi từ lời rủ làm sang câu tả tự nhiên; ô "Rubbish", "Look gently" giữ chữ. Dòng dưới giữ làm lịch sử.
> Bốn ô (trước SK-075): một mối đe doạ (rác), ba việc bé làm được (nhìn nhẹ nhàng rồi đặt lại, để một góc vườn tự nhiên, trồng hoa và đặt nước). Ô "Look gently" (chỗ tối, ẩm) và ô "Flowers and water" (chỗ nắng) cho thấy con vật nhỏ cần những chỗ khác nhau.
> SK-070 lô 1 (25/11, nháp AI): mỗi ô có thêm `fact` ("Bé có biết?"); ô có `fact` thì app không đọc `examples` nữa. Ý "giun cần chỗ ẩm" (ví dụ ba ô "Look gently", ý chính ba, câu q5) nay ở `fact` ô đó, nói bằng lý do (giun thở qua da ẩm), không chép chữ câu q5. Ví dụ hai ô "Rubbish" ("pick it up with a grown-up") là lời mời nhặt rác kèm lời dặn an toàn; ví dụ không còn được đọc thì lời mời cũng không còn, và không `fact` nào rủ bé nhặt rác, nên không cần chuyển lời dặn. Bảng hệ quả ở SK-070 mục "Content-editor lô 1".

### explore
id: e87b0859-95fa-4ffa-8c46-dcb78bd5c989
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_rubbish
label.en: Rubbish
label.vi: Rác
color: nau_dat
sentence.en: Rubbish can trap and hurt tiny animals.
sentence.vi: Rác có thể làm con vật nhỏ mắc kẹt và bị thương.
fact.en: Plastic can last a very, very long time.
fact.vi: Đồ nhựa có thể tồn tại rất, rất lâu.
> Đã kiểm SK-111 (NOAA Marine Debris Program, NOAA Ocean Service) Nhựa vứt ra ngoài rất lâu mới mất đi. Nguồn (đã mở 25/11): NOAA Marine Debris Program, blog, https://blog.marinedebris.noaa.gov/node/372 (nhựa là "a persistent and long lasting material"); NOAA Ocean Service, "Marine debris" (tutorial), https://oceanservice.noaa.gov/education/tutorial-coastal/marine-debris/md03.html ("…some plastics can break into tinier and tinier pieces, and may never fully go away.").
> `fact` đổi 25/11 (chốt nguồn): bản trước "A plastic bag lasts many, many years." · "Một chiếc túi ni lông tồn tại được rất, rất nhiều năm." chỉ được đỡ một phần (NOAA không nói riêng túi ni lông, không nêu số năm). Câu mới nói chung về nhựa, sát hai trang NOAA. Không nói biển, không gây lo; nối với việc bé làm được (bỏ rác vào thùng, câu q1). Luật 7: ảnh có chai nhựa, túi ni lông trên cỏ, không thấy thời gian trôi. Chữ in mười lăm từ.
image.brief: [ảnh] Vài chai nhựa trơn và túi ni lông bị vứt trên bãi cỏ dưới gốc cây, ảnh ngang; chai không có nhãn, không thấy chữ hay nhãn hiệu; không có người, không có con vật. Từ khoá tìm ảnh (EN): plastic litter on grass
image.alt.en: Plastic rubbish on the grass
image.alt.vi: Rác nhựa vứt trên cỏ
examples.1.en: put rubbish in the bin
examples.1.vi: bỏ rác vào thùng rác
examples.2.en: pick it up with a grown-up
examples.2.vi: nhặt rác cùng người lớn
examples.3.en: use fewer plastic bags
examples.3.vi: dùng ít túi ni lông hơn
> Hình gốc, dùng lại ở món Chơi, câu q1, từ `rubbish`. Ví dụ hai: nhặt rác luôn có người lớn (mảnh vỡ, vật sắc).

#### group explore_look
label.en: Look gently
label.vi: Nhìn nhẹ nhàng
color: cham
sentence.en: Look with a grown-up. Then put it back.
sentence.vi: Em nhìn cùng người lớn. Rồi đặt hòn đá lại chỗ cũ.
fact.en: Worms breathe through their skin.
fact.vi: Giun thở qua lớp da của mình.
> Đã kiểm SK-111 (Illinois Extension, Woodland Trust) Giun đất thở qua da (da phải ẩm thì giun mới thở được; ý "ẩm" để ở giải thích câu q5). Nguồn (đã mở 25/11): University of Illinois Extension, "Adventures with Earthworms: Anatomy", https://web.extension.illinois.edu/worms/anatomy/anatomy10.html ("Worms do not have lungs but I breathe through my skin." · "My skin must stay wet in order for the oxygen to pass through it…"); Woodland Trust, https://www.woodlandtrust.org.uk/blog/2019/04/do-worms-have-eyes/ ("Through their skin – but only if it's kept moist.").
> `fact` gợi ý của ví dụ ba ("worms need it dark and damp", ý chính ba) bằng một điều bất ngờ (giun thở bằng da), không nói "ẩm". Đổi 25/11 theo tester lô 1 (Nên sửa 8): bản trước "Worms breathe through their damp skin." · "Giun thở qua lớp da ẩm của mình." ghép sẵn "giun" với "ẩm", nên câu q5 ("Which one needs a dark, damp place?", DOK 2) thành nhớ lại. Nay bé suy từ ảnh (da mềm, ướt; gợi ý "Look for soft, wet skin."); giải thích câu q5 dạy lại vì sao giun cần chỗ ẩm. Luật 7: ảnh đất ẩm dưới hòn đá, có thể có giun; câu không tả ảnh. Chữ in mười ba từ.
image.brief: Dùng lại hình `explore_stone` ở bài `sinh-vat-song-o-dau/nhung-noi-song-nho-xiu`. Từ khoá tìm ảnh (EN): under a rock soil insects worms
image.alt.en: Damp soil under a stone
image.alt.vi: Đất ẩm dưới hòn đá
examples.1.en: a grown-up lifts the stone slowly
examples.1.vi: người lớn nhấc hòn đá thật nhẹ
examples.2.en: look, but do not catch
examples.2.vi: chỉ nhìn, không bắt
examples.3.en: worms need it dark and damp
examples.3.vi: giun cần chỗ tối và ẩm
> SK-075 (27/11, G3): ô này là ô "Cùng người lớn" của bài (lời dặn an toàn trong một bài tự nhiên, như Explorer #9 bài 4–6). Giữ nhãn "Look gently", câu chính, `fact`, ảnh.
> Rà chữ tester 14/11 (N2): câu chính (câu app đọc trước, câu bé nhớ) có "cùng người lớn". Ví dụ một để người lớn nhấc đá, không phải bé (dưới đá có thể có rết, bọ cạp; không nói ra để khỏi doạ bé, ghi ở Ghi chú cho dev).

#### group explore_wild_corner
label.en: Wild corner
label.vi: Góc vườn tự nhiên
color: gi_dong
sentence.en: Bugs hide in leaves and sticks.
sentence.vi: Côn trùng trốn trong lá khô và cành cây.
fact.en: Some little bees make nests in bamboo tubes.
fact.vi: Có loài ong nhỏ làm tổ trong ống tre.
> [CẦN KIỂM] Một số loài ong sống đơn độc làm tổ trong ống tre, ống sậy rỗng. Nguồn (đã mở 25/11): Nebraska Extension, "Creating a Solitary Bee Hotel" (G2256), https://extensionpubs.unl.edu/publication/g2256/html/view ("…bamboo or pithy reed grasses … may be used as nesting structures."); NC State Extension, "What is a bee hotel?", https://content.ces.ncsu.edu/what-is-a-bee-hotel ("These species would ordinarily nest in hollow plant stems…"). SK-111 giữ cờ: nguồn đỡ đúng câu, nhưng SK-082 xếp dòng ong vào nhóm an toàn, chờ người kiểm.
> `fact` mang ý của ví dụ ba ("bamboo tubes for little bees"): thẻ "bó ống tre" ở giỏ Chơi "Giúp con vật nhỏ" (SK-071 bước 2) là một thứ con vật nhỏ cần, và không chỗ nào khác ở Học nói vì sao (ngoại lệ luật 4). Luật 7: ảnh đống cành khô, không thấy ống tre. Chữ in mười lăm từ.
image.brief: [ảnh] Một góc vườn có cỏ mọc tự nhiên và một đống cành khô, lá khô xếp gọn dưới gốc cây, ảnh ngang; không có người, không có rác, không có lửa, không có chữ. Từ khoá tìm ảnh (EN): log pile wildlife garden corner
image.alt.en: A pile of sticks in a garden
image.alt.vi: Đống cành khô trong góc vườn
examples.1.en: a pile of sticks
examples.1.vi: một đống cành khô
examples.2.en: dry leaves under the trees
examples.2.vi: lá khô dưới gốc cây
examples.3.en: bamboo tubes for little bees
examples.3.vi: ống tre cho ong nhỏ làm tổ
> [CẦN KIỂM] Một số loài ong sống đơn độc làm tổ trong ống tre, ống sậy rỗng. Hình gốc, dùng lại ở món Chơi, câu q3, từ `protect`.
> SK-075 (27/11, G3): câu chính cũ "Leave some leaves and sticks for bugs." · "Để lại ít lá khô và cành cây cho côn trùng." (lời rủ làm). Câu mới tả điều tự nhiên, sáu từ EN; chữ in với `fact` mười bốn từ. Khớp ảnh đống cành, lá khô. Là căn cứ cho câu q4 ("Burning dry leaves helps tiny animals.", Sai) và câu q3 lựa chọn đống cành (`feedback` "hides millipedes and snails"). `fact` ống tre giữ.

#### group explore_flowers
label.en: Flowers and water
label.vi: Hoa và nước
color: vang_hoe
sentence.en: Butterflies visit sunny flowers. Birds drink water.
sentence.vi: Bướm bay tới hoa đầy nắng. Chim uống nước.
fact.en: Butterflies taste with their feet!
fact.vi: Bướm nếm vị bằng chân đấy!
> Đã kiểm SK-111 (Carleton University) Bướm có cơ quan nếm ở chân. Nguồn (đã mở 25/11): Carleton University, Biology, "Do butterflies really taste through their feet?", https://carleton.ca/biology/cu-faq/do-butterflies-really-taste-through-their-feet/ ("Butterflies have chemoreceptors on their feet that act like human taste buds.").
> Ảnh bướm đậu trên hoa: câu khớp ảnh. Không trùng `fact` thẻ đom đóm. Ví dụ ba ("no bug spray in the garden") không câu nào cần: phun thuốc sâu chỉ là thẻ của giỏ "Hại con vật nhỏ" ở Chơi (SK-071 bước 2; trước là món bẫy).
> SK-075 (27/11): câu chính cũ "Flowers help butterflies. Water helps birds." · "Hoa giúp bướm. Nước giúp chim." Câu mới thêm "sunny" (ý "bướm thích nắng" trước chỉ ở ví dụ một, không còn được đọc) để ý chính ba ghép đúng ô này; bảy từ EN, chữ in với `fact` mười hai từ. Câu q3 ("What helps butterflies?", DOK 1) vẫn có căn cứ (bướm bay tới hoa). Chim uống nước: không trái ảnh (ảnh chỉ có bướm, luật 7; ý nước có ở thẻ đĩa nước của giỏ Chơi).
image.brief: Dùng lại hình `q4_butterfly` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): butterfly on flower wings open
image.alt.en: A butterfly on a flower
image.alt.vi: Con bướm đậu trên hoa
> SK-114 (content-editor 01/12): hình gốc ở bài bảy *Gọi tên và nhóm động vật* chuyển từ thẻ Chơi `tray_butterfly` (bỏ) sang thẻ `q4_butterfly`, cùng ảnh. Brief đổi khoá theo; ảnh, chữ không đổi.
examples.1.en: plant flowers in the sun
examples.1.vi: trồng hoa ở chỗ có nắng
examples.2.en: a dish of water for birds
examples.2.vi: một đĩa nước cho chim
examples.3.en: no bug spray in the garden
examples.3.vi: không phun thuốc sâu trong vườn
> Ví dụ một (hoa cần nắng, bướm thích nắng) đối lại ví dụ ba ô "Look gently" (giun cần chỗ tối, ẩm): ý chính ba. Từ SK-070 (25/11) app không đọc hai ví dụ này: ý chính ba bé nghe qua `fact` ô "Look gently" (da ẩm của giun) đặt cạnh ảnh bướm trên hoa ở ô này; câu q5, q6 là DOK 2.

### new_words
id: 43d2998a-beaf-4d58-9949-a3c8a96e91ee
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: protect, rubbish

## Chơi

> **Bài ráp hình lớn của chủ đề** (SK-081, content-editor 29/11 tối, nháp AI; kế hoạch `docs/explorer-device-plan.md` E1a; lộ trình ở `_topic.md`, khối 07, bậc 4, `capstone`). Xếp vào giỏ (`sort_into_groups`, chế độ từng giỏ một): ba giỏ là ba nơi sống bé đã gặp, "Pond" · "Ao" (cá chép, bèo tây), "Sea" · "Biển" (sao biển, cá heo), "In dry leaves" · "Trong đống lá khô" (cuốn chiếu, ốc sên). Sáu thẻ, hai mỗi giỏ, đều là ảnh có sẵn của bài trước: cá chép, sao biển, cá heo (bài bốn), bèo tây (bài năm), cuốn chiếu (bài sáu), ốc sên (bài ba). Thẻ sai không vào giỏ; xếp hết sáu thẻ là xong.
> Ráp lại ý cả chủ đề: con vật (bài bốn), cây (bài năm) và con vật nhỏ (bài sáu) mỗi loài sống ở một nơi hợp với nó. Giỏ cuối giữ ý của chính bài này: đống lá khô là chỗ trốn của con vật nhỏ (ý chính hai), sửa `tiny_animals_same_place` cùng câu q5, q6.
> **Bỏ giỏ cũ** (SK-071 bước 2, 28–29/11: "Helps tiny animals" · "Harms tiny animals", năm thẻ bó ống tre, đĩa nước, luống hoa, đốt lá khô, thuốc sâu). Ý "rác và lửa làm hại nơi sống nhỏ" (ý chính một) còn ở ô Học "Rubbish", câu q1 (cái nào làm hại), q4 (đốt lá khô), từ `harm`. Grep 29/11 tối: bốn thẻ cũ là hình gốc; brief gốc chuyển sang chỗ dùng còn lại: `tray_water_dish` → lựa chọn `q1_water_dish`, `tray_flower_bed` → `q1_flowers` (*Cây quanh em* bài bảy trỏ khoá này, đã đổi theo), `tray_tubes` → `q3_tubes`, `tray_fire` → từ `harm`. `tray_spray` không còn chỗ dùng (ảnh bình phun thuốc rời bài). Giỏ cũ dùng lại ảnh ô Học.
> Thứ tự giỏ: "Pond" trước (cá chép, bèo tây nổi trên nước, dễ thấy nhất), rồi "Sea", "In dry leaves" là giỏ cuối (chỗ trốn nhỏ, phần của bài này). Lúc giỏ "Pond" mở, chạm cá heo thì thẻ về kệ (cá heo cũng bơi, nhưng ở biển).
> Ảnh giỏ khác loài với mọi thẻ: ao làng không có con vật (`q1` của *Gọi tên và nhóm động vật* bài bốn), rạn san hô (`q4` của *Hô hấp*, như câu w1), đống lá khô không thấy con vật (ô Học "In dry leaves" bài sáu, như câu q4).

### tray
id: 43476028-eb94-4273-9f56-cda7224826f5
type: sort_into_groups
version: 1
prompt.en: Put each one in its home.
prompt.vi: Em xếp mỗi con, mỗi cây về đúng nơi sống nhé.
messages.start.en: Where does each one live?
messages.start.vi: Mỗi con, mỗi cây sống ở đâu nhỉ?
messages.done.en: Great! Each one lives in its own place.
messages.done.vi: Tuyệt! Mỗi con, mỗi cây sống ở nơi hợp với mình.
> `prompt` sáu từ, `start` năm từ, `done` tám từ EN. "One" vì có cả cây (bèo tây) lẫn con vật; VI nói rõ "mỗi con, mỗi cây". `done` không chép câu `correction` của câu q6.

#### group tray_pond
label.en: Pond
label.vi: Ao
color: cham
image.brief: Dùng lại hình `q1` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): village pond duckweed bank
image.alt.en: A pond in a village
image.alt.vi: Cái ao ở làng quê

#### group tray_sea
label.en: Sea
label.vi: Biển
color: gi_dong
image.brief: Dùng lại hình `q4` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): coral reef underwater fish NOAA
image.alt.en: A coral reef under the sea
image.alt.vi: Rạn san hô dưới biển

#### group tray_leaves
label.en: In dry leaves
label.vi: Trong đống lá khô
color: vang_hoe
image.brief: Dùng lại hình `explore_leaves` ở bài `sinh-vat-song-o-dau/nhung-noi-song-nho-xiu`. Từ khoá tìm ảnh (EN): pile of dry leaves under tree
image.alt.en: A pile of dry leaves
image.alt.vi: Đống lá khô dưới gốc cây
> Ba nhãn giỏ đúng chữ nhãn ô Học bài bốn ("Pond", "Sea") và bài sáu ("In dry leaves") (một ý một nhãn).

#### item tray_carp
label.en: Carp
label.vi: Cá chép
group: tray_pond
image.brief: Dùng lại hình `explore_fish` ở bài `goi-ten-va-nhom-dong-vat/ca-va-luong-cu`. Từ khoá tìm ảnh (EN): common carp swimming underwater side view
image.alt.en: A carp swimming
image.alt.vi: Con cá chép đang bơi
feedback.en: Look! Is this water fresh or salty?
feedback.vi: Em nhìn xem, nước này ngọt hay mặn?

#### item tray_starfish
label.en: Starfish
label.vi: Sao biển
group: tray_sea
image.brief: Dùng lại hình `explore_spiny` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): starfish on rock tide pool
image.alt.en: A starfish on a rock
image.alt.vi: Con sao biển trên tảng đá
feedback.en: Look at the rock and salty water.
feedback.vi: Em nhìn tảng đá và làn nước mặn nhé.

#### item tray_millipede
label.en: Millipede
label.vi: Cuốn chiếu
group: tray_leaves
image.brief: Dùng lại hình `explore_millipedes` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): millipede on dry leaves side view
image.alt.en: A millipede on dry leaves
image.alt.vi: Con cuốn chiếu trên lá khô
feedback.en: Look at what it is crawling on.
feedback.vi: Em nhìn xem nó đang bò trên gì nhé.

#### item tray_hyacinth
label.en: Water hyacinth
label.vi: Bèo tây
group: tray_pond
image.brief: Dùng lại hình `tray_hyacinth` ở bài `sinh-vat-song-o-dau/noi-song-cua-cay`. Từ khoá tìm ảnh (EN): water hyacinth floating purple flowers
image.alt.en: Water hyacinth on the water
image.alt.vi: Bèo tây nổi trên mặt nước
feedback.en: It floats on calm, fresh water.
feedback.vi: Nó nổi trên mặt nước ngọt, lặng.

#### item tray_dolphin
label.en: Dolphin
label.vi: Cá heo
group: tray_sea
image.brief: Dùng lại hình `tray_dolphin` ở bài `goi-ten-va-nhom-dong-vat/dong-vat-co-vu`. Từ khoá tìm ảnh (EN): dolphin jumping out of sea NOAA
image.alt.en: A dolphin jumping out of the sea
image.alt.vi: Cá heo nhảy lên khỏi mặt biển
feedback.en: Look at the wide water around it.
feedback.vi: Em nhìn làn nước rộng quanh nó nhé.

#### item tray_snail
label.en: Snail
label.vi: Ốc sên
group: tray_leaves
image.brief: Dùng lại hình `tray_snail` ở bài `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`. Từ khoá tìm ảnh (EN): garden snail on leaf side view
image.alt.en: A snail on a leaf
image.alt.vi: Con ốc sên trên lá
feedback.en: Can a snail swim? Where does it hide?
feedback.vi: Ốc sên có bơi được không? Nó trốn ở đâu?
> `feedback` sáu tới tám từ EN, chỉ chỗ cần nhìn (nước, đá, sóng, lá) hay gợi nghĩ, không chứa chữ của tên giỏ đúng ở EN lẫn VI ("pond", "ao"; "sea", "biển"; "dry leaves", "lá khô"). Hai thẻ ao thuộc giỏ đầu, không bao giờ bị từ chối (vẫn cần `feedback`); sao biển, cá heo bị chạm sai khi giỏ "Pond" mở; cuốn chiếu, ốc sên khi giỏ "Pond" hay "Sea" mở.
> [CẦN KIỂM] Ốc sên vườn, cuốn chiếu trốn trong đống lá khô, lá mục (đã ghi ở câu q4 `feedback_true`). Cá chép, bèo tây sống ở nước ngọt; sao biển, cá heo ở biển (bài bốn).
> Chữ mới **cần clip** EN và VI: `prompt`, `start`, `done`, ba nhãn giỏ, sáu nhãn thẻ (nhãn "Carp", "Starfish", "Dolphin", "Water hyacinth", "Millipede", "Snail" đã có clip ở bài khác, khoá mới thì sinh lại), sáu `feedback`.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `single_choice` (q1, q3, q6 ba lựa chọn; q5 hai lựa chọn), `true_false` (q2, q4). Bài này không dùng `order_sequence`: các việc bảo vệ không có thứ tự tự nhiên.

### q1
id: 8e065059-5709-4bc5-9ba1-09a8cdbec813
format: single_choice
version: 1
dok: 1
prompt.en: Which one harms tiny animals?
prompt.vi: Cái nào làm hại con vật nhỏ?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what could trap a tiny animal.
hint.vi: Em nghĩ xem cái nào làm con vật nhỏ mắc kẹt được nhé.
explanation_correct.en: Yes! Rubbish can trap tiny animals.
explanation_correct.vi: Đúng rồi! Rác có thể làm con vật nhỏ mắc kẹt.
explanation_wrong.en: Look at the plastic on the grass.
explanation_wrong.vi: Em nhìn đồ nhựa vứt trên cỏ nhé.
> dựa trên ô Rubbish

#### option q1_flowers
correct: false
feedback.en: Flowers give food to butterflies.
feedback.vi: Hoa cho bướm thức ăn.
label.en: flower bed
label.vi: luống hoa
image.brief: [ảnh] Một luống hoa nhiều màu (hoa ngũ sắc, hoa cúc, hoa mười giờ) dưới nắng, ảnh ngang; không có người, không có biển, không có chữ. Từ khoá tìm ảnh (EN): colorful flower bed sunny garden
image.alt.en: A sunny flower bed
image.alt.vi: Luống hoa đầy nắng
> Hình gốc từ 29/11 tối (trước là thẻ Chơi `tray_flower_bed`, bỏ cùng giỏ cũ; ảnh đã chọn, không tìm lại). Dùng lại ở câu q3; *Cây quanh em* bài bảy trỏ `q1_flowers` ở bài này.

#### option q1_rubbish
correct: true
label.en: rubbish
label.vi: rác nhựa
image.brief: Dùng lại hình `explore_rubbish`. Từ khoá tìm ảnh (EN): plastic litter on grass
image.alt.en: Plastic rubbish on the grass
image.alt.vi: Rác nhựa vứt trên cỏ

#### option q1_water_dish
correct: false
feedback.en: A dish of water helps animals drink.
feedback.vi: Đĩa nước giúp con vật có nước uống.
label.en: dish of water
label.vi: đĩa nước
image.brief: [ảnh] Một đĩa sành nông đựng nước trong đặt trên mặt đất trong vườn, có vài viên sỏi trong đĩa, chụp chếch từ trên xuống; không có người, không có chữ. Từ khoá tìm ảnh (EN): shallow water dish garden stones
image.alt.en: A dish of water in a garden
image.alt.vi: Đĩa nước trong vườn
> Hình gốc từ 29/11 tối (trước là thẻ Chơi `tray_water_dish`; ảnh đã chọn, không tìm lại). [CẦN KIỂM] Đặt vài viên sỏi trong đĩa để ong, bướm đậu uống mà không bị chìm.

### q2
id: 0bf9cf24-df4e-4975-a08f-8dae41019bc2
format: true_false
version: 1
dok: 1
prompt.en: We put the stone back after looking.
prompt.vi: Xem xong, mình đặt hòn đá lại chỗ cũ.
image.brief: Dùng lại hình `explore_stone` ở bài `sinh-vat-song-o-dau/nhung-noi-song-nho-xiu`. Từ khoá tìm ảnh (EN): under a rock soil insects worms
image.alt.en: Damp soil under a stone
image.alt.vi: Đất ẩm dưới hòn đá
answer: true
hint.en: Think of the animals under the stone.
hint.vi: Em nghĩ tới những con vật ở dưới hòn đá nhé.
explanation_correct.en: Yes! Tiny animals need their stone back.
explanation_correct.vi: Đúng rồi! Con vật nhỏ cần hòn đá để trốn.
explanation_wrong.en: This is true. The stone hides them.
explanation_wrong.vi: Câu này đúng. Hòn đá che chỗ cho chúng.
feedback_false.en: Animals under the stone need it back.
feedback_false.vi: Con vật dưới hòn đá cần hòn đá che cho chúng.
> dựa trên ô Look gently

### q3
id: 80994dda-1a11-43a7-8335-e8557a21600c
format: single_choice
version: 1
dok: 1
prompt.en: What helps butterflies?
prompt.vi: Cái gì giúp bướm?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Remember the butterfly in the sun.
hint.vi: Em nhớ lại con bướm ở chỗ nắng nhé.
explanation_correct.en: Yes! Butterflies drink sweet juice from flowers.
explanation_correct.vi: Đúng rồi! Bướm hút mật ngọt từ hoa.
explanation_wrong.en: The answer is the flower bed. Butterflies visit flowers.
explanation_wrong.vi: Đáp án là luống hoa. Bướm hay bay tới hoa.
> dựa trên ô Flowers and water

#### option q3_tubes
correct: false
feedback.en: Bamboo tubes are a home for bees.
feedback.vi: Bó ống tre là chỗ ở cho ong.
label.en: bamboo tubes
label.vi: bó ống tre
image.brief: [ảnh] Một bó ống tre ngắn, cắt bằng, xếp nằm ngang, đầu ống rỗng hướng ra trước, treo hoặc đặt ở góc vườn, chụp gần; không có người, không có chữ. Từ khoá tìm ảnh (EN): bamboo tubes bee nest bundle
image.alt.en: A bundle of bamboo tubes
image.alt.vi: Bó ống tre
> Hình gốc từ 29/11 tối (trước là thẻ Chơi `tray_tubes`; ảnh đã chọn, không tìm lại). [CẦN KIỂM] như ô "Wild corner" (ong đơn độc làm tổ trong ống tre).

#### option q3_sticks
correct: false
feedback.en: A pile of sticks hides millipedes and snails.
feedback.vi: Đống cành khô là chỗ trốn của cuốn chiếu, ốc sên.
label.en: pile of sticks
label.vi: đống cành khô
image.brief: Dùng lại hình `explore_wild_corner`. Từ khoá tìm ảnh (EN): log pile wildlife garden corner
image.alt.en: A pile of sticks in a garden
image.alt.vi: Đống cành khô trong góc vườn

#### option q3_flowers
correct: true
label.en: flower bed
label.vi: luống hoa
image.brief: Dùng lại hình `q1_flowers`. Từ khoá tìm ảnh (EN): colorful flower bed sunny garden
image.alt.en: A sunny flower bed
image.alt.vi: Luống hoa đầy nắng
> Rà chữ tester 14/11 (N3): ba lựa chọn nay đều là việc tốt, mỗi việc giúp một con khác nhau (ô Học: hoa với bướm, ống tre với ong, đống cành với con vật trốn), để bé phải nhớ ô Học, không chọn theo cảm giác "cái nào trông tốt" như câu q1. Không lấy đĩa nước làm lựa chọn sai (đĩa nước cũng giúp bướm uống). *(Từ 29/11 tối, Chơi là bài ráp hình lớn, không còn ba món này; luống hoa bé gặp ở câu q1, đống cành ở ô Học, bó ống tre ở `fact` ô Học "Wild corner".)*

### q4
id: 01964b44-77ad-4ec1-b488-7cd848aadc5d
format: true_false
version: 1
dok: 2
prompt.en: Burning dry leaves helps tiny animals.
prompt.vi: Đốt lá khô giúp con vật nhỏ.
image.brief: Dùng lại hình `explore_leaves` ở bài `sinh-vat-song-o-dau/nhung-noi-song-nho-xiu`. Từ khoá tìm ảnh (EN): pile of dry leaves under tree
image.alt.en: A pile of dry leaves
image.alt.vi: Đống lá khô dưới gốc cây
answer: false
hint.en: Think of who hides in dry leaves.
hint.vi: Em nghĩ xem ai trốn trong đống lá khô nhé.
explanation_correct.en: Fire burns the places where tiny animals hide.
explanation_correct.vi: Lửa đốt mất chỗ trốn của con vật nhỏ.
explanation_wrong.en: This is false. Fire burns their hiding place.
explanation_wrong.vi: Câu này sai. Lửa đốt mất chỗ trốn của chúng.
> dựa trên ô Wild corner (lá khô và cành là chỗ trốn) và bài nhung-noi-song-nho-xiu, ô In dry leaves
feedback_true.en: Millipedes and snails hide in dry leaves.
feedback_true.vi: Cuốn chiếu và ốc sên trốn trong lá khô.
> DOK 2: nối hai bài (đống lá khô là nơi sống nhỏ ở bài sáu) để đánh giá một việc quen ở làng quê. Hình là đống lá chưa đốt (không có lửa, không làm bằng chứng). Đáp án Sai, giải thích khi đúng không mở đầu bằng "Yes!".

### q5
id: 9af07053-08f8-492f-928c-f0d8d9651000
format: single_choice
version: 3
dok: 2
prompt.en: Which one is a safe place to hide?
prompt.vi: Chỗ nào để con vật nhỏ trốn an toàn?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Picture a quiet corner of the garden.
hint.vi: Em hình dung một góc yên tĩnh trong vườn nhé.
explanation_correct.en: Yes! A pile of sticks is a hiding place.
explanation_correct.vi: Đúng rồi! Đống cành khô là chỗ trốn cho con vật nhỏ.
explanation_wrong.en: The answer is the pile of sticks. Tiny animals hide there.
explanation_wrong.vi: Đáp án là đống cành khô. Con vật nhỏ trốn ở đó.
> dựa trên ô Wild corner
> T vòng 2 (SK-161, L9 tester): q5 lên version 2. Câu cũ "What can we make to protect tiny animals?" đọc được hai cách (đĩa nước cũng là việc tốt, "protect" mơ hồ); câu mới "Which one is a place to hide?" chỉ có một đáp án (đống cành, theo câu chính ô Wild corner: "Bugs hide in leaves and sticks."). Từ `protect` vẫn ở Từ vựng, `explanation` và tiêu đề ô; K14 không đổi. Hai lựa chọn giữ.
> E2 (content-editor 29/11 tối, nháp AI; SK-082 danh sách E2 #2 bài 7 · q5): câu cũ "Which one needs a dark, damp place?" (bướm, giun đất, chim sẻ; ý ba, còn câu q3, q6) đổi sang ý hai (đống cành lá là chỗ trốn), ý chỉ hỏi ở DOK 1; thêm từ core `protect` vào câu hỏi. Giữ ô q5, `single_choice`, DOK 2 (khớp Lộ trình câu 5). DOK 2: cả hai lựa chọn đều là việc tốt bé làm được cho con vật; bé phải chọn việc cho con vật chỗ trốn (gợi ý), không chọn theo "việc nào trông tốt". Hai lựa chọn: đống cành (ô Học, lựa chọn sai ở câu q3 về bướm) và đĩa nước (lựa chọn sai câu q1); mỗi ảnh hai lần trong lượt, hỏi hai điều khác nhau. Không lấy luống hoa (đã hai lần trong lượt: q1, q3). Câu EN tám từ. Đổi cả câu; khoá mới `q5_sticks`, `q5_water_dish`; bỏ `q5_butterfly`, `q5_earthworm` (mục ảnh có `crop` riêng thành khoá lạ, designer bỏ), `q5_sparrow`.
> Cờ kiểm của câu cũ ("giun đất thở qua da ẩm") hết chỗ dùng: câu mới không nói ý đó (ý còn ở câu q6, `feedback` giun).

#### option q5_sticks
correct: true
label.en: pile of sticks
label.vi: đống cành khô
image.brief: Dùng lại hình `explore_wild_corner`. Từ khoá tìm ảnh (EN): log pile wildlife garden corner
image.alt.en: A pile of sticks in a garden
image.alt.vi: Đống cành khô trong góc vườn

#### option q5_bottle
correct: false
feedback.en: A bottle can trap a tiny animal.
feedback.vi: Cái chai có thể nhốt con vật nhỏ.
label.en: plastic bottle
label.vi: chai nhựa
image.brief: Dùng lại hình `q5_bottle` ở bài `sinh-vat-song-o-dau/dang-song-da-chet-chua-tung-song`. Từ khoá tìm ảnh (EN): plastic bottle
image.alt.en: A clear shape with a dark lid
image.alt.vi: Vật trong suốt có nắp

#### option q5_water_dish
correct: false
feedback.en: Water helps them drink, not hide.
feedback.vi: Đĩa nước giúp con vật uống, không cho chỗ trốn.
label.en: dish of water
label.vi: đĩa nước
image.brief: Dùng lại hình `q1_water_dish`. Từ khoá tìm ảnh (EN): shallow water dish garden stones
image.alt.en: A dish of water in a garden
image.alt.vi: Đĩa nước trong vườn

### q6
id: ead12d8a-095d-45fc-bb0c-4ab1afa61c3b
format: single_choice
version: 2
dok: 2
misconception: tiny_animals_same_place
prompt.en: Which one likes the sun?
prompt.vi: Con nào thích nắng?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of a bright, warm garden.
hint.vi: Em nghĩ tới một khu vườn sáng và ấm nhé.
explanation_correct.en: Yes! Butterflies visit sunny flowers.
explanation_correct.vi: Đúng rồi! Bướm hay đến những bông hoa dưới nắng.
explanation_wrong.en: Butterflies visit sunny flowers.
explanation_wrong.vi: Bướm hay đến những bông hoa dưới nắng.
> dựa trên ô Flowers and water (câu chính "Butterflies visit sunny flowers."; ảnh ô là con bướm trên hoa)
> T vòng 3 (SK-161, M8 tester): đáp án thằn lằn đổi sang bướm vì dấu hiệu "bướm thích nắng" nằm ở câu chính ô Flowers; dấu hiệu thằn lằn phơi nắng không ở ô Học nào. `q6_lizard` → `q6_butterfly`, ảnh `q4_butterfly` (cũng là ảnh ô Flowers: ô + lựa chọn, hai lần). **version 1 → 2.** Hai lựa chọn sai (giun đất, cuốn chiếu) giữ; giải thích câu sai của chúng nằm ở feedback từng lựa chọn. Ý misconception giữ: bé nghĩ con vật nhỏ nào cũng thích chỗ tối, ẩm.
> Câu misconception (`tiny_animals_same_place`), bằng hình: hai lựa chọn sai là con vật nhỏ thích chỗ tối, ẩm (giun, cuốn chiếu); bé nghĩ "con vật nhỏ nào cũng thích chỗ tối, ẩm" sẽ lúng túng, không chọn được con thích nắng. Không dùng con bướm làm đáp án vì ảnh bướm đậu trên hoa gần như nói thẳng chữ "hoa, nắng".
> DOK 2: so nhu cầu của ba con vật nhỏ (bướm thích nắng; giun, cuốn chiếu thích chỗ ẩm, râm).

#### option q6_butterfly
correct: true
label.en: butterfly
label.vi: con bướm
image.brief: Dùng lại hình `q4_butterfly` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): butterfly on flower wings open
image.alt.en: A butterfly on a flower
image.alt.vi: Con bướm đậu trên bông hoa

#### option q6_earthworm
correct: false
feedback.en: An earthworm hides from the sun.
feedback.vi: Giun đất trốn nắng.
label.en: earthworm
label.vi: giun đất
image.brief: Dùng lại hình `earthworm` ở bài `da-va-dat/the-nao-la-dat-tot`. Từ khoá tìm ảnh (EN): earthworm on moist soil close up
image.alt.en: An earthworm on damp soil
image.alt.vi: Con giun đất trên đất ẩm

#### option q6_millipede
correct: false
feedback.en: A millipede likes damp, shady leaves.
feedback.vi: Cuốn chiếu thích lá ẩm, chỗ râm.
label.en: millipede
label.vi: cuốn chiếu
image.brief: Dùng lại hình `explore_millipedes` ở bài `goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan`. Từ khoá tìm ảnh (EN): millipede on dry leaves side view
image.alt.en: A millipede on dry leaves
image.alt.vi: Con cuốn chiếu trên lá khô

## Từ vựng

### protect
id: 25862d57-45b6-45e6-af83-e3c1363d9481
tier: core
term.en: protect
term.vi: bảo vệ
example.en: We protect tiny habitats.
example.vi: Mình bảo vệ những nơi sống nhỏ xíu.
image.brief: Dùng lại hình `explore_wild_corner`. Từ khoá tìm ảnh (EN): log pile wildlife garden corner
image.alt.en: A pile of sticks in a garden
image.alt.vi: Đống cành khô trong góc vườn

### rubbish
id: 61b72810-122f-4bd8-a860-90108216732b
tier: core
term.en: rubbish
term.vi: rác
example.en: Put rubbish in the bin.
example.vi: Em bỏ rác vào thùng rác.
image.brief: Dùng lại hình `explore_rubbish`. Từ khoá tìm ảnh (EN): plastic litter on grass
image.alt.en: Plastic rubbish on the grass
image.alt.vi: Rác nhựa vứt trên cỏ

### garden
id: cd3fc705-b6bb-4b0a-9261-5865af5f5586
tier: extra
term.en: garden
term.vi: khu vườn
example.en: Bugs and birds visit the garden.
example.vi: Côn trùng và chim ghé thăm khu vườn.
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn

### harm
id: dc90c90a-cde1-487f-b7bf-0a852d911561
tier: extra
term.en: harm
term.vi: làm hại
example.en: Smoke can harm tiny animals.
example.vi: Khói có thể làm hại con vật nhỏ.
image.brief: [ảnh] Một đống lá khô nhỏ đang cháy, có khói, trên nền đất vườn, chụp từ xa vừa; không có người, không có nhà gần, không có cảnh cháy lớn, không có chữ. Từ khoá tìm ảnh (EN): burning pile of leaves smoke
image.alt.en: Dry leaves burning
image.alt.vi: Đống lá khô đang cháy
> Hình gốc từ 29/11 tối (trước là thẻ Chơi `tray_fire`; ảnh đã chọn, không tìm lại). Lửa nhỏ, không đáng sợ.

## Thưởng

### firefly_card
id: bb7a0fb4-284d-4fe1-bb04-0ed6fbd92c99
set: living_things
rarity: rare
name.en: Firefly
name.vi: Đom đóm
tag.en: A tiny light at night
tag.vi: Ngọn đèn nhỏ trong đêm
fact.en: A firefly makes its own light at night.
fact.vi: Đom đóm tự phát ra ánh sáng vào ban đêm.
image.brief: [ảnh] Một con đom đóm đậu trên lá, chụp gần ban ngày, thấy rõ phần đuôi màu vàng nhạt (chỗ phát sáng); ảnh vuông được; không có tay người, không có chữ. Từ khoá tìm ảnh (EN): firefly on leaf close up
image.alt.en: A firefly on a leaf
image.alt.vi: Con đom đóm trên lá
> [CẦN KIỂM] Đom đóm phát sáng ở cuối bụng; đom đóm cần chỗ tối, sạch, ẩm, ít đèn và ít thuốc sâu (biên tập nhớ là đom đóm ít dần ở nơi nhiều đèn, nhiều thuốc sâu; thẻ không nói ý này). Thẻ khép chủ đề: một con vật nhỏ cần nơi sống được giữ gìn.

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q5, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** toàn ảnh chụp thật. Ảnh mới chọn ảnh ngang (thẻ ba lựa chọn 5:2); món Chơi cắt vuông được.
- **Ảnh cần tìm (tám):** rác nhựa trên cỏ (Học); góc vườn có đống cành khô; đĩa nước có sỏi; đống lá nhỏ đang cháy; luống hoa nhiều màu dưới nắng; bình phun thuốc không nhãn; bó ống tre; đom đóm (thẻ).
- **Ảnh khó:** rác nhựa không thấy nhãn hiệu (chọn ảnh xa vừa, hoặc làm mờ nhãn); bình phun thuốc không nhãn; bó ống tre cho ong (nhiều ảnh "khách sạn côn trùng" châu Âu có khung gỗ, biển chữ; chọn ảnh chỉ thấy bó ống tre); đom đóm ban ngày nét. Không có ảnh hợp lệ thì designer báo để đổi món, không vẽ lẻ một hình giữa các ảnh.
- **Lửa:** đống lá nhỏ, khói nhẹ, không thấy nhà, cây cháy hay người.
- **Câu q5, ô `q5_earthworm`** (rà chữ tester 14/11 N5): cắt sát con giun, nền đất chỉ còn một dải mờ, không thấy rõ đất ướt; mục riêng có `crop` riêng.
- **Câu q3** (rà chữ tester 14/11 N3): ba thẻ là bó ống tre, đống cành khô, luống hoa (bỏ lửa, bình phun thuốc); hai ảnh lửa và bình phun thuốc chỉ còn ở kệ Chơi (lửa còn ở từ `harm`).
- **Dùng lại:** bài sáu (`explore_stone`, `explore_leaves`); chủ đề *Gọi tên và nhóm động vật* (`w1`, `explore_spiders`, `q4_butterfly` (trước SK-114 là `tray_butterfly`), `explore_millipedes`); *Khủng long* (`w3_lizard`); *Đá và đất* (`earthworm`); *Hô hấp* (`q4` rạn san hô, `q4_bottle`, `tray_sparrow`).
- **Màu:** Học: rác `nau_dat`, nhìn nhẹ nhàng `cham`, góc vườn tự nhiên `gi_dong`, hoa và nước `vang_hoe`. Giỏ: giúp con vật nhỏ `gi_dong`, hại con vật nhỏ `nau_dat` (cùng màu ô Học "Wild corner", "Rubbish").
- **Màn giỏ (SK-081, 29/11 tối, bài ráp hình lớn), không ảnh mới:** giỏ "Pond" (ao làng `q1` của *Gọi tên và nhóm động vật* bài bốn), "Sea" (rạn san hô `q4` của *Hô hấp*), "In dry leaves" (`explore_leaves` bài sáu); sáu thẻ dùng lại: cá chép `explore_fish`, bèo tây `tray_hyacinth` (bài năm), sao biển `explore_spiny`, cá heo `tray_dolphin`, cuốn chiếu `explore_millipedes`, ốc sên `tray_snail` (*Gọi tên và nhóm động vật* bài tám). Crop vuông `tray_item`. Designer: chuyển mục `tray.tray_water_dish` → `q1.q1_water_dish`, `tray.tray_flower_bed` → `q1.q1_flowers`, `tray.tray_tubes` → `q3.q3_tubes`, `tray.tray_fire` → mục từ `harm` (cùng ảnh, giữ crop đang có); bỏ `tray.tray_spray`, `tray.tray_help`, `tray.tray_harm`; thêm ba mục giỏ và sáu mục thẻ (crop vuông, ảnh có sẵn).
- *(Lịch sử)* Màn giỏ SK-071 bước 2 (28–29/11): "Helps tiny animals" (thẻ bó ống tre, đĩa nước, luống hoa), "Harms tiny animals" (thẻ đốt lá khô, thuốc sâu).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ; dự kiến 29/11 tối, chốt sau `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `explore_wild_corner` đống cành khô | ô Học, q3, từ `protect` | 3 |
  | `explore_rubbish` rác nhựa | ô Học, q1, từ `rubbish` | 3 |
  | `explore_stone` (bài sáu) | w1_stone, ô Học "Look gently", q2 | 3 |
  | `explore_leaves` (bài sáu) | giỏ "In dry leaves", q4 | 2 |
  | `explore_millipedes` | thẻ, q6_millipede | 2 |
  | `q4` rạn san hô (*Hô hấp*) | w1_sea, giỏ "Sea" | 2 |
  | `q1_flowers` luống hoa | q1, q3 | 2 |
  | `q1_water_dish`, `q3_tubes`, `tray_fire` (từ `harm`) | một chỗ mỗi ảnh | 1 |
  | `earthworm` | q5 (mục riêng), q6 | 2 |

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (protect, rubbish). Chơi `sort_into_groups` (SK-081, 29/11 tối, bài ráp hình lớn): ba giỏ (`tray_pond`, `tray_sea`, `tray_leaves`), sáu thẻ (hai, hai, hai), không món bẫy; `thinking_tool: cluster` ở frontmatter. Khởi động `single_choice` (w1, hai lựa chọn), `true_false` (w2 Đúng, w3 Sai). Quiz `single_choice` (q1, q3, q5, q6), `true_false` (q2 Đúng, q4 Sai). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`tiny_animals_same_place`).
- **Vị trí đáp án đúng:** hết hiệu lực 15/11 (SK-047, app xáo lựa chọn).
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, từng giỏ một):** mở màn → `start`, giỏ "Pond" mở; chạm Cá heo → thẻ về kệ, đọc `feedback` ("Look at the wide water around it."); chạm Cá chép, Bèo tây → giỏ đóng, giỏ "Sea" mở; chạm Ốc sên → về kệ; chạm Sao biển, Cá heo → giỏ "In dry leaves" mở; chạm Cuốn chiếu, Ốc sên → `done` và mũi tên sang Quiz.
- **An toàn (cho người duyệt, không vào chữ bé nghe):** dưới đá, đống lá có thể có rết, bọ cạp, rắn; vì vậy mọi lời rủ quan sát đều kèm "đi cùng người lớn", và không câu nào bảo bé tự lật đá.
- **Từ EN có thể ngoài Starters/Movers:** protect, rubbish, harm, habitat, bug spray, bamboo tubes, firefly, scaly, damp, grown-up.
