---
id: e5420f75-84cc-4f6c-a108-9d57aa67a29d
topic: bao-ve-thien-nhien
slug: giu-thien-nhien
order: 6
stage: review
est_minutes: 9
sensitive: false
archived: false
ai_draft: true
thinking_tool: causal_chain
---

## Tiêu đề
en: Protecting nature
vi: Giữ thiên nhiên: khu bảo tồn và trồng rừng
> Khớp từng chữ danh mục (`content/syllabus.json`, key `living-things-and-the-environment`, bài 6).

## Mục tiêu
en: I can explain how reserves and new forests help nature.
vi: Em giải thích được khu bảo tồn và rừng trồng mới giúp thiên nhiên thế nào.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-098, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Lesson Oak *changing-environments-nature-reserves*, *changing-environments-reforestation-and-recycling*, *protecting-food-chains* (chỉ lấy mục tiêu). **Bỏ phần tái chế** (recycling): rác đã có ở bài 4; bài này giữ hai ý khu bảo tồn và trồng rừng đúng tên bài. Bài ôn cuối chủ đề (capstone): Chơi ghép cả chủ đề vào một chuỗi từ đồi trọc tới lưới thức ăn đầy đủ (lưới thức ăn bài 1, săn mồi bài 2, loài quay về bài 3, nơi sống bài 4).
> G3: không câu nào bảo bé tự trồng cây, vào rừng, bắt hay nuôi con vật; việc trồng rừng là việc "people" làm. Không ảnh người làm chủ thể. Giọng hy vọng: cả bài là chuyện tốt dần lên.

## Ý chính
1.en: Wild places stay safe inside a nature reserve.
1.vi: Những nơi hoang dã được giữ an toàn trong khu bảo tồn thiên nhiên.
> SK-168 (D3, K1): ý chính một không còn mở bằng "A nature reserve" (thuật ngữ đứng đầu). Dùng "wild places" (không "habitats" như gợi ý ticket) để trùng từ với câu chính ô Safe places ("People keep wild places safe…"); dev chạy lại `validate --key-points`.
2.en: Planting native trees helps a forest grow back.
2.vi: Trồng cây bản địa giúp rừng mọc lại.
3.en: When habitats return, the whole food web returns too.
3.vi: Khi nơi sống quay về, cả lưới thức ăn cũng quay về.
> Từ việc giữ (khu bảo tồn) tới việc làm lại (trồng rừng) rồi tới kết quả (lưới thức ăn quay về, nối bài 1). Bảy; tám; chín từ.
> K1–K16 (SK-160, 10/12): K3 ô đầu tả "người ta giữ nơi hoang dã" trước, đặt tên "nature reserve" sau (ví dụ 1); K5 câu hỏi dẫn ở ví dụ 1 ô Planting trees ("which trees grew here long ago?"), ô cuối "Life returns" trả lời câu trục bằng việc mọi người làm (ví dụ 1: giữ nơi hoang dã, trồng cây, làm sạch sông; ví dụ 2: ruộng cũ thành rừng) rồi mới tới một câu mời "We can" theo Quyết định pm; mọi câu Quiz có dòng `> dựa trên ô` (8/8, SK-160 vòng 2); K8 không "X is called Y"; K10 Quiz chỉ dùng điều ô Học bài này và bài trước; K12 q1 không còn chép câu chính; K13 q2, q3, q4, q6 có "vì/nên" hay chuỗi; K14 dự kiến 3 (nature reserve, native, replant; nhãn ô đổi "Birds and bats help"); K15 một sự kiện mỗi câu; K16 fact không chữ số, bỏ "whole", "most". Ô hồi phục/hy vọng: cả bài. Giữ ý "rừng mọc lại được" và khoá `explore_plant` (Scientist `trai-dat-dang-nong-len/08:133`).
> [CẦN KIỂM] Khu bảo tồn giữ nơi sống và giúp số loài tăng; trồng cây bản địa giúp rừng phục hồi nhanh hơn và có nhiều loài hơn trồng một loại cây. Nguồn (chưa mở): IUCN, "Protected areas"; Royal Botanic Gardens Kew, "Restoring forests with native trees" (Di Sacco và cộng sự 2021, "Ten golden rules for reforestation", Global Change Biology).

## Khởi động

> Hai câu, DOK một, hai format. Bài này là bài thứ chín mươi bảy của Discoverer.
> - w1 ôn bài 5 (hôm trước): loài nguy hiểm vì bị hái quá nhiều.
> - w2 ôn *Hạt đi xa* (hai mươi ba bài trước, mốc "rất xa"): hạt có móc đi nhờ con vật, không nhờ gió (đáp án Sai). Mở đường cho ô "Birds and bats help" và câu q4.

### w1
id: 28dc63ad-cc5e-45b1-b01d-9bd739b8a51d
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: bao-ve-thien-nhien/loai-dang-gap-nguy-hiem
prompt.en: Which one is in danger because people picked too many?
prompt.vi: Loài nào gặp nguy hiểm vì người ta hái quá nhiều?
image.brief: Dùng lại hình `explore_help` ở bài `bao-ve-thien-nhien/loai-dang-gap-nguy-hiem`. Từ khoá tìm ảnh (EN): giant panda eating bamboo forest
image.alt.en: A giant panda eating bamboo in a forest
image.alt.vi: Gấu trúc lớn ăn tre trong rừng
hint.en: People pick flowers, not animals.
hint.vi: Người ta hái hoa, không hái con vật.
explanation_correct.en: Yes! Too many wild slipper orchids were picked.
explanation_correct.vi: Đúng rồi! Lan hài mọc hoang bị hái quá nhiều.
explanation_wrong.en: The slipper orchid. People picked too many.
explanation_wrong.vi: Đáp án là lan hài. Người ta hái quá nhiều.
> Ba ảnh mượn từ thẻ Chơi bài 5, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn.

#### option w1_orchid
correct: true
label.en: slipper orchid
label.vi: lan hài
image.brief: Dùng lại hình `tray_orchid` ở bài `bao-ve-thien-nhien/loai-dang-gap-nguy-hiem`. Từ khoá tìm ảnh (EN): Paphiopedilum flower in forest close up
image.alt.en: A slipper orchid flower in the forest
image.alt.vi: Bông lan hài trong rừng

#### option w1_koala
correct: false
feedback.en: Koalas are in danger because they lose their trees.
feedback.vi: Gấu túi gặp nguy hiểm vì mất cây để sống.
label.en: koala
label.vi: gấu túi
image.brief: Dùng lại hình `tray_koala` ở bài `bao-ve-thien-nhien/loai-dang-gap-nguy-hiem`. Từ khoá tìm ảnh (EN): wild koala in eucalyptus tree
image.alt.en: A koala sitting in a gum tree
image.alt.vi: Con gấu túi ngồi trên cây bạch đàn

#### option w1_tuna
correct: false
feedback.en: Tuna are caught at sea. Picking is for plants.
feedback.vi: Cá ngừ bị đánh bắt ngoài biển. Hái là nói về cây.
label.en: bluefin tuna
label.vi: cá ngừ vây xanh
image.brief: Dùng lại hình `tray_tuna` ở bài `bao-ve-thien-nhien/loai-dang-gap-nguy-hiem`. Từ khoá tìm ảnh (EN): Atlantic bluefin tuna swimming NOAA
image.alt.en: A big bluefin tuna swimming
image.alt.vi: Con cá ngừ vây xanh to đang bơi

### w2
id: f83fcd3d-b13b-4d46-bd54-ce93a483619e
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/hat-di-xa
prompt.en: Hooked seeds float away on the wind.
prompt.vi: Hạt có móc bay đi theo gió.
image.brief: Dùng lại hình `explore_animals` ở bài `cay-song-the-nao/hat-di-xa`. Từ khoá tìm ảnh (EN): cocklebur burrs on plant close up
image.alt.en: Hooked burrs growing on a plant
image.alt.vi: Quả ké có gai móc, dễ móc vào lông thú
answer: false
hint.en: Look at the tiny hooks. What do they grab?
hint.vi: Em nhìn những chiếc móc nhỏ. Chúng bám vào đâu?
explanation_correct.en: Hooked seeds catch on animal fur and ride along.
explanation_correct.vi: Hạt có móc bám vào lông thú và đi theo con vật.
explanation_wrong.en: Animals carry hooked seeds, not the wind.
explanation_wrong.vi: Con vật mang hạt có móc đi, không phải gió.
feedback_true.en: Can tiny hooks catch the wind?
feedback_true.vi: Những chiếc móc nhỏ có bám được vào gió không?

## Học

> Câu hỏi trục: How can people help nature come back? · Con người giúp thiên nhiên quay về thế nào?

> Bốn ô: khu bảo tồn (ý một), trồng cây bản địa (ý hai), chim và dơi giúp (nối *Hạt đi xa*, giúp rừng tự dày lên), sự sống quay về (ý ba). Ô cuối Life returns trả lời câu trục bằng việc mọi người làm (giữ nơi hoang dã, trồng lại) và một câu mời "We can…" (Quyết định pm 10/12, chỉ chỗ này).
> Ghép ý chính với ô: ý một ghép ô Safe places (ô tả trước "People keep wild places safe", ý chính đặt tên "nature reserve" sau); ý hai ghép ô Planting trees; ý ba ghép ô Life returns (đều nguyên câu, riêng ý một gần nguyên câu). Nhờ dev chạy lại `validate --key-points` (SK-160 đổi câu ô một; ý một cần giữ cách biệt ≥ 2 điểm).

### explore
id: 29ecf698-51e2-4b5c-9a01-decf0f0be506
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_reserve
label.en: Safe places
label.vi: Nơi được giữ gìn
color: cham
sentence.en: People keep wild places safe for animals and plants.
sentence.vi: Người ta giữ gìn những nơi hoang dã cho con vật và cây cỏ.
fact.en: Some reserves are under the sea, protecting coral reefs.
fact.vi: Có những khu bảo tồn nằm dưới biển, giữ gìn rạn san hô.
> [CẦN KIỂM] Khu bảo tồn biển giữ rạn san hô, cỏ biển; ví dụ rạn san hô Great Barrier Reef, khu bảo tồn biển Cù Lao Chàm. Nguồn (chưa mở): NOAA Ocean Service, "What is a marine protected area?", https://oceanservice.noaa.gov/facts/mpa.html; IUCN, "Marine protected areas". `fact` mang ý cho câu q5.
image.brief: [ảnh] Một thung lũng hoang dã rộng trong vườn quốc gia: rừng phủ kín sườn núi, có dòng sông uốn qua, chụp từ cao hay ngang tầm; không người, không đường, không nhà, không biển báo, không chữ. Hình câu q1 và từ `nature_reserve` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): national park wilderness valley forest river
image.alt.en: A wide wild valley with forest and a river
image.alt.vi: Thung lũng hoang dã rộng có rừng và dòng sông
examples.1.en: this valley is a nature reserve
examples.1.vi: thung lũng này là một khu bảo tồn thiên nhiên
examples.2.en: people do not cut trees or catch animals
examples.2.vi: người ta không chặt cây hay bắt con vật ở đó
> [CẦN KIỂM] SK-160 vòng 2: một số khu bảo tồn cho khai thác có kiểm soát (IUCN loại IV–VI), nên ví dụ nói "people do not…" cho khu bảo tồn nghiêm ngặt như thung lũng trong ảnh, không "no one". Nguồn (chưa mở): IUCN, "Protected area categories".
examples.3.en: visitors walk quietly and look
examples.3.vi: khách đến thăm đi nhẹ nhàng và ngắm nhìn

#### group explore_plant
label.en: Planting trees
label.vi: Trồng cây
color: gi_dong
sentence.en: Planting native trees helps a forest grow back.
sentence.vi: Trồng cây bản địa giúp rừng mọc lại.
fact.en: People replanted mangrove forests on muddy shores in many places.
fact.vi: Ở nhiều nơi, người ta đã trồng lại rừng ngập mặn trên bãi bùn ven biển.
> [CẦN KIỂM] SK-160: fact nói chung "nhiều nơi" (bỏ "Việt Nam", bỏ "whole"). Rừng ngập mặn được trồng lại ở nhiều nước nhiệt đới (ví dụ Indonesia, Philippines, Kenya, Việt Nam). Nguồn (chưa mở): FAO, "The world's mangroves 2000–2020"; Global Mangrove Alliance, "State of the World's Mangroves". Rừng ngập mặn Cần Giờ (Thành phố Hồ Chí Minh) bị tàn phá trong chiến tranh, được trồng lại từ năm 1978, nay là khu dự trữ sinh quyển thế giới (UNESCO, năm 2000). Nguồn (chưa mở): UNESCO, "Can Gio Mangrove Biosphere Reserve", https://en.unesco.org/biosphere/aspac/can-gio; Ramsar hay FAO, "Mangrove restoration in Viet Nam". G5: ví dụ Việt Nam nằm cạnh ví dụ thế giới (ô Life returns, câu q3).
image.brief: [ảnh] Những cây ngập mặn non mới trồng thành hàng thưa trên bãi bùn ven biển lúc nước ròng, phía xa là rừng ngập mặn già xanh thẫm, chụp ngang tầm; không người, không thuyền, không cọc có chữ, không rác, không chữ. Thẻ từ `q2_replant` và từ `replant` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): mangrove restoration planting seedlings mudflat
image.alt.en: Young mangrove trees planted in mud by the sea
image.alt.vi: Những cây ngập mặn non được trồng trên bãi bùn ven biển
examples.1.en: which trees grew here long ago? native trees
examples.1.vi: cây nào vốn mọc ở đây từ lâu? cây bản địa
examples.2.en: they suit the soil and the rain here
examples.2.vi: chúng hợp với đất và mưa ở đây
examples.3.en: local animals eat from these trees
examples.3.vi: con vật nơi đây ăn quả và lá từ những cây này

#### group explore_seeds
label.en: Birds and bats help
label.vi: Chim và dơi giúp
color: vang_hoe
sentence.en: Birds and bats carry seeds into new forests.
sentence.vi: Chim và dơi mang hạt vào những khu rừng mới.
fact.en: Bats carry seeds at night, and birds by day.
fact.vi: Dơi mang hạt đi vào ban đêm, còn chim mang vào ban ngày.
> [CẦN KIỂM] SK-160: fact nay "dơi mang hạt đi vào ban đêm, còn chim mang vào ban ngày" (bỏ "most birds sleep"). Dơi quả (flying fox) ăn quả ban đêm, bay xa và thả hạt ở bãi trống, giúp rừng mọc lại. Nguồn (chưa mở): Bat Conservation International, "Bats as seed dispersers"; Smithsonian Tropical Research Institute, "Bats and forest regeneration".
image.brief: [ảnh] Một con dơi quả (flying fox) treo trên cành, cầm một quả chín, chụp gần lúc chạng vạng hay ban ngày; ảnh hoang dã, không tay người, không lồng, không chữ. Ảnh đã chọn: dơi quả Seychelles cầm quả, chưa cắn, nên alt nói "holding", không nói "eating". Khác ảnh dơi ở *Âm thanh quanh ta* bài 6. Hình câu q3 (app ẩn) dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): flying fox holding fruit tree
image.alt.en: A fruit bat holding a fruit in a tree
image.alt.vi: Con dơi quả cầm một quả chín trên cây
examples.1.en: a hornbill swallows a fig
examples.1.vi: chim hồng hoàng nuốt một quả sung
examples.2.en: the seed drops far away
examples.2.vi: hạt rơi xuống ở nơi rất xa
examples.3.en: a new tree starts to grow there
examples.3.vi: một cây mới bắt đầu mọc ở đó

#### group explore_return
label.en: Life returns
label.vi: Sự sống quay về
color: do_son
sentence.en: When habitats return, the whole food web returns too.
sentence.vi: Khi nơi sống quay về, cả lưới thức ăn cũng quay về.
fact.en: Insects often come back first, then birds that eat them.
fact.vi: Sâu bọ thường quay về trước, rồi tới những loài chim ăn sâu bọ.
> [CẦN KIỂM] Ở rừng phục hồi, côn trùng và chim ăn côn trùng thường quay về sớm, thú săn lớn quay về sau. Nguồn (chưa mở): Encyclopaedia Britannica, "Ecological succession"; Smithsonian Tropical Research Institute, "Forest regrowth in Panama" (Agua Salud). Ví dụ Costa Rica (Guanacaste) chỉ ở `examples`.
image.brief: [ảnh] Một con chim tu-căng đậu trên cành giữa rừng non xanh, chụp ngang; ảnh hoang dã, không người, không chuồng, không chữ. Hình câu q2 (app ẩn) dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): keel-billed toucan perched forest Costa Rica
image.alt.en: A toucan perched in a green forest
image.alt.vi: Con chim tu-căng đậu giữa rừng xanh
examples.1.en: people keep places safe, plant trees, clean rivers
examples.1.vi: người ta giữ gìn nơi hoang dã, trồng cây, làm sạch sông
examples.2.en: old farms in Costa Rica became forest again
examples.2.vi: ruộng cũ ở Cô-xta Ri-ca đã thành rừng trở lại
examples.3.en: We can enjoy nature and leave it be.
examples.3.vi: Em có thể ngắm nhìn thiên nhiên và để cây cỏ, con vật được yên.
> SK-160 (Quyết định pm 10/12): ví dụ 3 là câu mời duy nhất của chủ đề ("We can…" · "Em có thể…"): quý, ngắm, để yên; không trồng, nhặt, vào rừng. Nếu pm muốn đặt câu này chỗ khác (ví dụ lời `messages.done` của Chơi) thì ghi → pm.

### new_words
id: ff78b328-a2df-4c51-be75-4e4448eb07aa
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: nature_reserve, replant, native

## Chơi

> Ráp chuỗi `arrange_board` `row` (`causal_chain`), **capstone bậc 4**: sáu ô, ô một là ô mốc "A bare hill", năm thẻ bé đặt, **không nhãn mũi tên**. Chuỗi: Đồi trọc → Trồng cây bản địa → Cây lớn lên cao → Sâu bọ và chim → Chim thả hạt → Cú và cáo quay về.
> Nhãn thẻ ngắn (04/12, SK-098): EN tối đa mười tám ký tự vì thẻ hàng sáu ô trên iPhone 16 cắt chữ từ khoảng ký tự thứ mười chín; ý "kéo về", "cây mới mọc" nằm ở hình thẻ và `feedback`.
> Mỗi thẻ là ý của một bài trước: nơi sống (bài 4), lưới thức ăn có sinh vật sản xuất trước (bài 1), con săn mồi cần con mồi (bài 2), loài quay về kéo loài khác về (bài 3), trồng rừng (bài này). Kế chuỗi năm ô của bài 3, nay dài hơn và đi theo chiều tốt lên.
> Sáu thẻ giấy cắt vuông 1:1 cùng một ngọn đồi nhìn ngang, cùng bầu trời; chỉ khác cây, sâu bọ, chim, thú. Không người, không công cụ, không lửa.
> Kiểm trùng Quiz: câu q4 là chuyến đi của một hạt (ba thẻ), không phải chuỗi đồi trọc thành rừng.

### arrange
id: d529baa3-ba18-4c4b-9b3b-f2f90ad70b90
type: arrange_board
version: 1
layout: row
prompt.en: A bare hill. How does the forest come back?
prompt.vi: Một ngọn đồi trọc. Rừng quay về thế nào?
fixed: arrange_s1
messages.start.en: The bare hill is first. What comes next?
messages.start.vi: Đồi trọc ở ô đầu. Tiếp theo là gì?
messages.done.en: Great! Trees came back, then the whole food web.
messages.done.vi: Tuyệt! Cây quay về, rồi cả lưới thức ăn quay về.
> `prompt` ba và sáu từ; `start` năm và ba từ; `done` chín từ. Chữ mới, **cần clip**.

#### slot arrange_s1
answer: arrange_hill

#### slot arrange_s2
answer: arrange_saplings

#### slot arrange_s3
answer: arrange_tall

#### slot arrange_s4
answer: arrange_insects

#### slot arrange_s5
answer: arrange_seeds

#### slot arrange_s6
answer: arrange_hunters

#### card arrange_tall
label.en: Trees grow tall
label.vi: Cây lớn lên cao
feedback.en: Trees need time to grow. What comes first?
feedback.vi: Cây cần thời gian để lớn. Việc gì có trước?
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng ngọn đồi: những cây non nay đã cao ngang nhau, tán lá xanh, có hoa nhỏ và vài quả; chưa có con vật. Không chữ, không mũi tên, không số.
image.alt.en: The same hill with young trees grown tall
image.alt.vi: Ngọn đồi với những cây non đã lớn cao

#### card arrange_hill
label.en: A bare hill
label.vi: Ngọn đồi trọc
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1: một ngọn đồi đất nâu trơ trụi, vài khóm cỏ khô, bầu trời xanh nhạt; không gốc cây chặt, không lửa, không người. Không chữ, không mũi tên, không số. Hình câu q6 dùng lại (hai chỗ).
image.alt.en: A bare brown hill with only dry grass
image.alt.vi: Ngọn đồi đất nâu trơ trụi, chỉ có cỏ khô
> Thẻ ô mốc, không cần `feedback`.

#### card arrange_hunters
label.en: Owls and foxes
label.vi: Cú và cáo quay về
feedback.en: Hunters need lots of prey. Is there enough yet?
feedback.vi: Con săn mồi cần nhiều con mồi. Đã đủ chưa?
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng ngọn đồi nay là rừng dày nhiều tầng: một con cú đậu trên cành, một con cáo đứng ở bìa rừng, chim và bướm quanh tán cây; cú và cáo không ngậm mồi. Không chữ, không mũi tên, không số.
image.alt.en: A thick forest with an owl and a fox
image.alt.vi: Rừng dày có một con cú và một con cáo

#### card arrange_saplings
label.en: New native trees
label.vi: Trồng cây bản địa
feedback.en: Nothing can grow tall before something is planted.
feedback.vi: Chưa trồng gì thì chưa có gì lớn lên được.
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng ngọn đồi: những cây non nhỏ nhiều loại lá khác nhau mọc thưa khắp sườn đồi; không người, không xẻng, không cọc. Không chữ, không mũi tên, không số.
image.alt.en: Small young trees dotted across the bare hill
image.alt.vi: Những cây non nhỏ mọc rải rác trên đồi trọc

#### card arrange_seeds
label.en: Birds drop seeds
label.vi: Chim thả hạt
feedback.en: Birds need fruit trees to visit first.
feedback.vi: Chim cần có cây ăn quả để ghé tới trước đã.
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng ngọn đồi: cây cao có quả; một con chim bay ngang, dưới tán là nhiều cây con mới mọc chen giữa các cây lớn. Không vẽ hạt rơi bằng nét, không mũi tên. Không chữ, không số.
image.alt.en: A bird flying over tall trees and new seedlings
image.alt.vi: Con chim bay trên cây cao và những cây con mới mọc

#### card arrange_insects
label.en: Insects and birds
label.vi: Sâu bọ và chim
feedback.en: Insects need leaves and flowers. When are there many?
feedback.vi: Sâu bọ cần lá và hoa. Khi nào thì có nhiều?
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ vuông 1:1, cùng ngọn đồi với cây đã cao: bướm, ong quanh hoa, sâu trên lá, hai con chim nhỏ đậu trên cành. Không chữ, không mũi tên, không số.
image.alt.en: Butterflies, bees and small birds among the trees
image.alt.vi: Bướm, ong và chim nhỏ giữa những tán cây
> `feedback` mọi thẻ tối đa mười từ, không gọi tên ô. Thẻ xếp lẫn trong kho.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `true_false` (q1 Sai, q5, q6 lời Na), `fill_blank_bank` (q2), `multi_choice` (q3, **một** đáp án đúng), `order_sequence` (q4). Dãy q1 tới q4 TF·FB·MC·OS khác bài 5 (SC·FB·MC·SC).
> Ảnh hiện trong lượt không lặp: w1 ba ảnh bài 5; w2 `explore_animals` (*Hạt đi xa*); q1 `explore_reserve`; q2 ba thẻ; q3 bốn ảnh; q4 ba thẻ giấy cắt; q5 `explore_reef` (#13/3); q6 `arrange_hill`.

### q1
id: 33312c38-dcae-40b0-a0e4-842ace4dd9f6
format: single_choice
version: 3
dok: 1
prompt.en: What happens to old trees in a nature reserve?
prompt.vi: Cây già trong khu bảo tồn thiên nhiên sẽ thế nào?
image.brief: Dùng lại hình `explore_reserve`. Từ khoá tìm ảnh (EN): national park wilderness valley forest river
image.alt.en: A wide wild valley with forest and a river
image.alt.vi: Thung lũng hoang dã rộng có rừng và dòng sông
hint.en: Who else needs those trees?
hint.vi: Còn ai cần những cái cây đó nữa?
explanation_correct.en: A reserve keeps trees safe, so animals keep their homes.
explanation_correct.vi: Khu bảo tồn giữ cây an toàn, nên con vật còn nhà.
> version giữ (SK-168): chỉ đổi lời giải thích, thêm "so" (D6).
explanation_wrong.en: They stay and grow. A reserve keeps them safe.
explanation_wrong.vi: Cây được để yên cho lớn. Khu bảo tồn giữ chúng an toàn.
> SK-194 (22/12): quiz có ba câu đúng/sai; đổi một câu để bé phải nghĩ khu bảo tồn làm gì.

#### option q1_cut
correct: false
feedback.en: Cutting them would take away animal homes.
feedback.vi: Chặt cây thì con vật mất nhà.
label.en: cut for wood
label.vi: bị chặt lấy gỗ
image.brief: Dùng lại hình `q5_cut` ở bài `da-va-dat/da-bi-bao-mon-theo-thoi-gian`.
image.alt.en: Tree stumps on a bare bank
image.alt.vi: Gốc cây bị chặt trên bờ đất trống

#### option q1_grow
correct: true
label.en: left to grow
label.vi: cứ thế lớn lên
image.brief: Dùng lại hình `arrange_wild` ở bài `bao-ve-thien-nhien/con-nguoi-thay-doi-noi-song`. Từ khoá tìm ảnh (EN): tropical rainforest layers interior
image.alt.en: A thick, wild rainforest with many layers
image.alt.vi: Rừng mưa hoang dã rậm rạp, nhiều tầng cây

#### option q1_rice
correct: false
feedback.en: Then forest animals would have nowhere to live.
feedback.vi: Vậy thì con vật trong rừng không còn chỗ ở.
label.en: turned into rice fields
label.vi: biến thành ruộng lúa
image.brief: Dùng lại hình `q2_rice` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh

### q2
id: 2962dae8-a2ff-4790-8dd3-b74d82db5005
format: fill_blank_bank
version: 3
> `version` 1 → 2 (SK-168 D5, K11): thẻ sai `q2_melt` "melt" và `q2_bounce` "bounce" (lấp chỗ, vô lý) đổi thành `q2_cut` (bài 4) và `q2_pick` (bài 5). Câu đổi từ "…where an old forest was cut" sang "…so the forest can grow back", vì "People cut trees where an old forest was cut" nghe vẫn có nghĩa và có thể bị coi là đáp án đúng. Thẻ đúng `q2_replant` giữ.
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_return`. Từ khoá tìm ảnh (EN): keel-billed toucan perched forest Costa Rica
image.alt.en: A toucan perched in a green forest
image.alt.vi: Con chim tu-căng đậu giữa rừng xanh
sentence.en: People {1} trees so a forest can grow back.
sentence.vi: Người ta {1} cây để rừng có thể mọc lại.
answers: q2_replant
hint.en: Think of what people do on a bare hill.
hint.vi: Em nghĩ tới việc người ta làm trên đồi trọc.
explanation_correct.en: Yes! Replanting gives the forest new trees to grow.
explanation_correct.vi: Đúng rồi! Trồng lại cho rừng những cây mới để lớn lên.
explanation_wrong.en: The answer is replant. People plant trees again.
explanation_wrong.vi: Đáp án là trồng lại. Người ta trồng cây một lần nữa.
> dựa trên ô Planting trees (người ta trồng cây ở nơi rừng cũ bị chặt thì rừng mọc lại).
> Câu Từ mới (SK-047): ô trống là từ core `replant`; câu không có gốc "plant". Ba thẻ cùng là động từ. Hình câu hỏi app ẩn.

#### bank q2_replant
label.en: replant
label.vi: trồng lại
image.brief: Dùng lại hình `explore_plant`. Từ khoá tìm ảnh (EN): mangrove restoration planting seedlings mudflat
image.alt.en: Young mangrove trees planted in mud by the sea
image.alt.vi: Những cây ngập mặn non được trồng trên bãi bùn ven biển

#### bank q2_cut
label.en: cut
label.vi: chặt
feedback.en: Cutting trees takes a forest away. It does not help it grow.
feedback.vi: Chặt cây làm rừng mất đi. Việc đó không giúp rừng lớn lên.
image.brief: Dùng lại hình `explore_forest` ở bài `bao-ve-thien-nhien/con-nguoi-thay-doi-noi-song` (rừng sát những cánh đồng từng là rừng). Từ khoá tìm ảnh (EN): rainforest edge farmland aerial view
image.alt.en: Thick forest next to fields where forest once grew
image.alt.vi: Rừng rậm nằm sát những cánh đồng từng là rừng

#### bank q2_climb
feedback.en: Climbing is fun, but it adds no new trees.
feedback.vi: Leo trèo thì vui, nhưng không thêm cây mới nào.
label.en: climb
label.vi: leo
image.brief: Dùng lại hình `explore_air` ở bài `am-thanh-quanh-ta/am-thanh-di-toi-tai`. Từ khoá tìm ảnh (EN): gibbon swinging in rainforest canopy
image.alt.en: A gibbon swinging high in the rainforest
image.alt.vi: Con vượn đu cành trên cao giữa rừng mưa

### q3
id: 73c3e539-ab1f-43a6-b059-ddb940683cbf
format: multi_choice
version: 1
dok: 2
prompt.en: A rainforest was cut. Which trees help it grow back best?
prompt.vi: Một khu rừng mưa bị chặt. Cây nào giúp rừng mọc lại tốt nhất?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
> version giữ (SK-168): chỉ đổi instruction (D11).
image.brief: Dùng lại hình `explore_seeds`. Từ khoá tìm ảnh (EN): flying fox holding fruit tree
image.alt.en: A fruit bat holding a fruit in a tree
image.alt.vi: Con dơi quả cầm một quả chín trên cây
hint.en: Which trees fit the hot, wet rainforest?
hint.vi: Cây nào hợp với rừng mưa nóng và ẩm?
explanation_correct.en: Yes! Trees that grew there before suit the rainforest.
explanation_correct.vi: Đúng rồi! Cây vốn mọc ở đó hợp với rừng mưa.
explanation_wrong.en: Only the trees that grew there before. They fit best.
explanation_wrong.vi: Chỉ có cây vốn mọc ở đó. Chúng hợp nhất.
> dựa trên ô Planting trees (cây bản địa vốn mọc ở nơi này, hợp đất và mưa ở đây, con vật nơi đây ăn từ chúng). Cây xương rồng, thông xứ tuyết là cây hợp nơi khác (nối *Cây thích nghi với nơi khó*); chỉ một loại cây nối bài 4 (DOK 2 áp quy luật cho cảnh mới).
> DOK 2: áp ý chính hai (cây bản địa) vào chỗ mới, loại cây hợp nơi khác (nối *Cây thích nghi với nơi khó*) và ruộng một loại cây (bài 4). **Một đáp án đúng.** Hình câu hỏi app ẩn.

#### option q3_native
correct: true
label.en: Trees that grew there before
label.vi: Cây vốn mọc ở đó
image.brief: Dùng lại hình `explore_space` ở bài `cay-song-the-nao/hat-di-xa`. Từ khoá tìm ảnh (EN): tree seedling forest gap sunlight
image.alt.en: A young tree growing in a sunny forest gap
image.alt.vi: Cây non mọc ở khoảng trống có nắng trong rừng

#### option q3_cactus
correct: false
feedback.en: Cactus grows in dry deserts, not in rainforests.
feedback.vi: Xương rồng mọc ở sa mạc khô, không ở rừng mưa.
label.en: Desert cactus
label.vi: Xương rồng sa mạc
image.brief: [ảnh] Một cây xương rồng saguaro cao đứng giữa sa mạc khô dưới trời xanh, chụp ngang (NPS phạm vi công cộng); không người, không đường, không chữ. Từ khoá tìm ảnh (EN): saguaro cactus desert NPS
image.alt.en: A tall cactus in a dry desert
image.alt.vi: Cây xương rồng cao giữa sa mạc khô

#### option q3_pine
correct: false
feedback.en: These pines like cold, snowy places.
feedback.vi: Những cây thông này hợp với nơi lạnh, có tuyết.
label.en: Snowy pine trees
label.vi: Thông xứ tuyết
image.brief: Dùng lại hình `q3_snow` ở bài `am-thanh-quanh-ta/to-va-nho-gan-va-xa`. Từ khoá tìm ảnh (EN): snow falling quietly in pine forest
image.alt.en: Snow falling softly in a pine forest
image.alt.vi: Tuyết rơi nhẹ trong rừng thông

#### option q3_field
correct: false
feedback.en: One kind of tree feeds only a few animals.
feedback.vi: Một loại cây chỉ nuôi được ít loài con vật.
label.en: Rows of one kind only
label.vi: Chỉ một loại cây, trồng thành hàng
image.brief: Dùng lại hình `arrange_field` ở bài `bao-ve-thien-nhien/con-nguoi-thay-doi-noi-song`. Từ khoá tìm ảnh (EN): cornfield rows to horizon single crop
image.alt.en: Long, straight rows of one crop
image.alt.vi: Những hàng dài thẳng tắp của một loại cây trồng

### q4
id: 8538ec48-3673-4e8c-b3cf-0207c8e0e64a
format: order_sequence
version: 1
dok: 2
prompt.en: A bird eats a fig. Put the seed's trip in order.
prompt.vi: Con chim ăn một quả sung. Em xếp chuyến đi của hạt.
image.brief: Dùng lại hình `q4_eat` (giấy cắt, cùng kiểu với ba thẻ; app ẩn hình câu hỏi).
image.alt.en: A bird eating a fig on a tree
image.alt.vi: Con chim ăn quả sung trên cây
answer: q4_eat, q4_fly, q4_sprout
hint.en: Where does the seed start, and where does it end?
hint.vi: Hạt bắt đầu ở đâu, và kết thúc ở đâu?
explanation_correct.en: Yes! The bird carries the seed to a new place.
explanation_correct.vi: Đúng rồi! Con chim mang hạt tới một nơi mới.
explanation_wrong.en: Eat the fig, fly away, then a tree sprouts.
explanation_wrong.vi: Chim ăn quả sung, bay đi, rồi cây mới nảy mầm.
> dựa trên ô "Birds and bats help" (chim và dơi mang hạt vào khu rừng mới; chim hồng hoàng nuốt quả sung, hạt rơi xa, cây mới mọc).
> DOK 2: áp ô "Birds and bats help" và *Hạt đi xa* thành chuỗi. Ba thẻ giấy cắt cùng một con chim, cùng màu. Thẻ xếp lẫn (app xáo).

#### item q4_sprout
label.en: A new tree sprouts
label.vi: Một cây mới nảy mầm
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ dọc khoảng 0,72:1: bãi đất trống bên bìa rừng non; một cây sung con hai lá nhú lên khỏi đất; con chim đã bay xa, chỉ còn chấm nhỏ trên trời. Không chữ, không mũi tên, không số.
image.alt.en: A tiny fig tree sprouting on open ground
image.alt.vi: Cây sung con nhú lên trên bãi đất trống

#### item q4_eat
label.en: The bird eats the fig
label.vi: Chim ăn quả sung
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ dọc khoảng 0,72:1: một cây sung trong rừng có nhiều quả đỏ; một con chim (kiểu chim hồng hoàng giấy cắt) đậu trên cành, mỏ ngậm một quả sung. Không chữ, không mũi tên, không số.
image.alt.en: A bird eating a fig on a tree
image.alt.vi: Con chim ăn quả sung trên cây

#### item q4_fly
label.en: It flies to a bare place
label.vi: Chim bay tới chỗ đất trống
image.brief: [hình vẽ] Giấy cắt style E (SK-098), thẻ dọc khoảng 0,72:1: cùng con chim dang cánh bay trên một bãi đất trống, xa xa là bìa rừng. Không vẽ hạt rơi bằng nét. Không chữ, không mũi tên, không số.
image.alt.en: The bird flying over open ground
image.alt.vi: Con chim bay trên bãi đất trống

### q5
id: 06768299-bf16-4298-91a5-764407161d6c
format: true_false
version: 1
dok: 2
prompt.en: Fish numbers can grow inside a sea reserve.
prompt.vi: Trong khu bảo tồn biển, số cá có thể tăng lên.
image.brief: Dùng lại hình `explore_reef` ở bài `am-thanh-quanh-ta/am-thanh-duoi-nuoc`. Từ khoá tìm ảnh (EN): busy coral reef many fish underwater
image.alt.en: Many colourful fish around a coral reef
image.alt.vi: Rất nhiều cá nhiều màu quanh rạn san hô
answer: true
hint.en: What happens when fish are kept safe?
hint.vi: Cá được giữ an toàn thì sẽ ra sao?
explanation_correct.en: Yes! Safe fish grow big and have many babies.
explanation_correct.vi: Đúng rồi! Cá được an toàn lớn lên và sinh nhiều cá con.
explanation_wrong.en: It is true. Kept safe, fish can grow in number.
explanation_wrong.vi: Câu này đúng. Được giữ an toàn, số cá có thể tăng.
feedback_false.en: Think of the pandas and whales that came back.
feedback_false.vi: Em nghĩ tới gấu trúc và cá voi đã tăng lên.
> dựa trên ô Safe places (fact "some reserves are under the sea, protecting coral reefs"). "Số cá tăng" nối bài 5 (loài tăng lên khi được giúp, ô With help) và Khởi động; DOK 2 áp ý chính một cho biển (tiền lệ SK-159).
> DOK 2: áp ý chính một vào biển (dùng `fact` của ô Safe places), nối bài 5 (loài tăng lên khi được giúp).
> [CẦN KIỂM] Trong khu bảo tồn biển cấm đánh bắt, số cá và kích cỡ cá thường tăng rõ. Nguồn (chưa mở): Lester và cộng sự 2009, "Biological effects within no-take marine reserves: a global synthesis", Marine Ecology Progress Series; NOAA Ocean Service, "Marine protected areas".

### q6
id: fcb5a193-a9f0-41ed-b25c-03534272a8d5
format: true_false
version: 1
dok: 3
misconception: lost_forest_forever
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: This hill is bare now. So the forest is gone for good.
statement.vi: Ngọn đồi này trơ trụi rồi. Thế là mất hẳn rừng rồi.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `arrange_hill`. (Giấy cắt; câu hỏi một hình, không trộn kiểu.)
image.alt.en: A bare brown hill with only dry grass
image.alt.vi: Ngọn đồi đất nâu trơ trụi, chỉ có cỏ khô
hint.en: Remember the hill in our game.
hint.vi: Em nhớ ngọn đồi trong trò chơi.
explanation_correct.en: With care and time, a forest can grow back.
explanation_correct.vi: Được chăm sóc và có thời gian, rừng có thể mọc lại.
explanation_wrong.en: Na is not right. Planted trees and seeds bring forests back.
explanation_wrong.vi: Na chưa đúng. Cây được trồng và hạt mang tới sẽ đưa rừng quay về.
feedback_true.en: What happened to the bare hill in our game?
feedback_true.vi: Ngọn đồi trọc trong trò chơi đã ra sao?
> dựa trên ô Planting trees (rừng ngập mặn được trồng lại trên bãi bùn) và ô Life returns (nơi sống quay về thì sự sống quay về); bé tự dựng bằng chứng ở Chơi (đồi trọc thành rừng).
> DOK 3: Na chưa đúng. Bé đã tự dựng bằng chứng ở Chơi (đồi trọc thành rừng) và ở ô Planting trees (rừng ngập mặn trồng lại). `explanation_correct` đúng chữ `correction` của `lost_forest_forever`. Lời Na năm và bảy từ.

## Từ vựng

### nature_reserve
id: b6b5fbef-4f8e-4b1d-9f65-e57d5d44f3a3
tier: core
term.en: nature reserve
term.vi: khu bảo tồn thiên nhiên
example.en: Tigers and deer live safely in a nature reserve.
example.vi: Hổ và hươu sống an toàn trong khu bảo tồn thiên nhiên.
image.brief: Dùng lại hình `explore_reserve`. Từ khoá tìm ảnh (EN): national park wilderness valley forest river
image.alt.en: A wide wild valley with forest and a river
image.alt.vi: Thung lũng hoang dã rộng có rừng và dòng sông

### replant
id: 5b9855ac-3236-421c-a7bd-fa87ddac35c4
tier: core
term.en: replant
term.vi: trồng lại
example.en: People replant trees on bare hills.
example.vi: Người ta trồng lại cây trên những ngọn đồi trọc.
image.brief: Dùng lại hình `explore_plant`. Từ khoá tìm ảnh (EN): mangrove restoration planting seedlings mudflat
image.alt.en: Young mangrove trees planted in mud by the sea
image.alt.vi: Những cây ngập mặn non được trồng trên bãi bùn ven biển

### native
id: 0251509e-84f5-4f2e-8171-eb21ec6849ee
tier: core
term.en: native
term.vi: bản địa
example.en: Native trees have always grown in this place.
example.vi: Cây bản địa là cây vốn mọc ở nơi này từ lâu.
image.brief: Dùng lại hình `q3_native`. Từ khoá tìm ảnh (EN): tree seedling forest gap sunlight
image.alt.en: A young tree growing in a sunny forest gap
image.alt.vi: Cây non mọc ở khoảng trống có nắng trong rừng

### mangrove
id: 840253fb-b497-4001-bf43-17c1be33202a
tier: extra
term.en: mangrove
term.vi: cây ngập mặn
example.en: Mangroves grow in salty mud by the sea.
example.vi: Cây ngập mặn mọc trong bùn mặn ven biển.
image.brief: Dùng lại hình `tray_mangrove` ở bài `cay-song-the-nao/hat-di-xa`. Từ khoá tìm ảnh (EN): baby red mangrove seedling shallow water
image.alt.en: A young mangrove growing from a seedling in mud
image.alt.vi: Cây đước con mọc lên từ trụ mầm cắm xuống bùn
> "habitat", "food web", "species", "endangered" là từ `core` các bài trước, chỉ dùng trong câu. "nature reserve" là cụm hai chữ, key `nature_reserve` có gạch dưới (dev kiểm `term` có dấu cách).

## Thưởng

### cassowary_card
id: 0368bc01-f3fe-44c6-a462-d0f3ce0e7149
set: nature_keepers
rarity: rare
name.en: Cassowary
name.vi: Đà điểu đầu mào
tag.en: The rainforest gardener
tag.vi: Người làm vườn của rừng mưa
fact.en: Cassowaries swallow big fruits and spread the seeds far.
fact.vi: Đà điểu đầu mào nuốt chửng quả to rồi rải hạt đi rất xa.
image.brief: [ảnh] Một con đà điểu đầu mào phương nam (Casuarius casuarius) đứng trong rừng mưa, thấy rõ mào trên đầu và cổ xanh đỏ, chụp ngang; ảnh hoang dã hay khu bảo tồn tự nhiên, không chuồng, không lưới, không người, không chữ. Thẻ vuông. Từ khoá tìm ảnh (EN): southern cassowary rainforest Queensland
image.alt.en: A cassowary with a tall crest in the rainforest
image.alt.vi: Con đà điểu đầu mào có mào cao trong rừng mưa
> Thẻ `rare` duy nhất của bộ `nature_keepers` (bài capstone). Hợp chủ đề bài: con vật giúp rừng mọc lại.
> [CẦN KIỂM] Đà điểu đầu mào nuốt nguyên quả to, mang hạt đi xa; có loài cây rừng mưa Queensland gần như chỉ nhờ nó rải hạt. Tên VI "đà điểu đầu mào" là tên hay gặp, kiểm tên quen dùng. Nguồn (chưa mở): Queensland Government, "Southern cassowary"; Australian Museum, "Southern cassowary".

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt:** Chơi sáu thẻ vuông 1:1 `arrange_hill`, `arrange_saplings`, `arrange_tall`, `arrange_insects`, `arrange_seeds`, `arrange_hunters`: **cùng một ngọn đồi, cùng góc nhìn, cùng bầu trời**, chỉ thêm dần cây, sâu bọ, chim, thú; câu q4 ba thẻ dọc khoảng 0,72:1 `q4_eat`, `q4_fly`, `q4_sprout`: cùng một con chim, cùng màu. Không mũi tên, không chữ, không số; không vẽ hạt rơi bằng nét; không người, không xẻng, không lửa.
- **Ảnh mới cần tìm (bảy):** ô Học `explore_reserve` (thung lũng vườn quốc gia), `explore_plant` (cây ngập mặn non mới trồng), `explore_seeds` (dơi quả cầm quả), `explore_return` (chim tu-căng); lựa chọn `q3_cactus` (xương rồng saguaro); thẻ `cassowary_card`.
- **Ảnh mượn:** `explore_help`, `tray_orchid`, `tray_koala`, `tray_tuna` (bài 5); `arrange_field` (bài 4); `explore_animals`, `explore_space`, `tray_mangrove` (*Hạt đi xa*); `explore_freeze` (*Băng tan, nước đóng băng*); `explore_everything` (*Mặt hồ, gương và ánh sáng phản chiếu*); `q3_snow` (#13/4); `explore_reef` (#13/3).
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_reserve` ba (ô Học, hình câu q1, từ nature_reserve); `explore_plant` ba (ô Học, thẻ từ q2, từ replant); `explore_seeds` hai (ô Học, hình câu q3 ẩn); `explore_return` hai (ô Học, hình câu q2 ẩn); `q3_native` (mượn) hai (lựa chọn q3, từ native); `arrange_hill` hai (thẻ Chơi, hình câu q6); `q4_eat` hai (thẻ q4, hình câu q4 ẩn).
- **Đúng khoa học:** cây ngập mặn trồng ở bãi bùn ven biển (đước, mắm), không nhầm rừng tràm; dơi quả đúng loài ăn quả (Pteropus), không dơi ăn côn trùng; đà điểu đầu mào đúng loài phương nam (mào, cổ xanh, yếm đỏ).
- **Giọng hình (ticket SK-098):** không lửa, khói, gốc cây chặt cận cảnh, máy; không con vật trong lồng, không thú săn ngậm mồi.
- **Màu:** Học: Nơi được giữ gìn `cham`, Trồng cây `gi_dong`, Chim và dơi giúp `vang_hoe`, Sự sống quay về `do_son`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (nature_reserve, replant, native).
  - Chơi: `arrange_board` `layout: row`, sáu ô, `fixed: arrange_s1`, năm thẻ bé đặt, không nhãn mũi tên. `thinking_tool: causal_chain`. **Capstone bậc 4** (ở `_topic.md`, `capstone: true`). Số thẻ bé đặt năm, trong ngưỡng `arrange_card_count` ba tới sáu.
  - Khởi động: w1 `single_choice` (trỏ bài 5), w2 `true_false` Sai (trỏ *Hạt đi xa*).
  - Quiz: `true_false` (q1 **Sai** từ SK-160, `version` 2), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, **một** đúng), `order_sequence` (q4, ba thẻ), `true_false` (q5 Đúng; q6 Sai, `speaker: na`, `misconception: lost_forest_forever`). DOK 1, 1, 2, 2, 2, 3.
- **Từ `nature_reserve`:** `term.en` có dấu cách ("nature reserve"); key có gạch dưới, như `food_web` (bài 1).
- **Màn Chơi, ví dụ để kiểm:** đặt "Owls and foxes" ở ô hai → Kiểm tra → thẻ về kho, in `feedback` "Hunters need lots of prey. Is there enough yet?"; đặt đúng năm ô → `done`.
- **Tên thẻ Chơi:** đã rút 04/12 (tester thấy cắt trên iPhone 16). Nhãn dài nhất nay là EN "Insects and birds" (mười bảy ký tự) và VI "Trồng cây bản địa" (mười bảy ký tự).
- **Giọng đọc:** nghe thử VI "tu-căng", "Cô-xta Ri-ca", "đà điểu đầu mào", "cây ngập mặn", "hồng hoàng"; EN "reserve", "native", "replant", "mangrove", "cassowary", "toucan", "saguaro".
- **Từ EN có thể ngoài Starters/Movers:** nature reserve, native, replant, mangrove, habitat, hornbill, toucan, cassowary, cactus, pine, fig, sprout, saplings.
