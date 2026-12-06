---
id: 89f37aec-3c8a-49e2-a298-fb520d069717
topic: am-thanh-quanh-ta
slug: am-cao-va-am-thap
order: 5
stage: core
est_minutes: 9
sensitive: false
archived: false
ai_draft: true
thinking_tool: cluster
---

## Tiêu đề
en: High and low sounds
vi: Âm cao và âm thấp: tiếng chim, tiếng ếch
> Khớp từng chữ danh mục (`content/syllabus.json`, key `introduction-to-sound`, bài 5).

## Mục tiêu
en: I can tell high sounds from low sounds.
vi: Em phân biệt được âm cao và âm thấp.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-097, ngày 03/12/2026. Mọi dòng `id:` để trống.
> Lesson Oak *higher-and-lower-sounds*, *changing-the-pitch-of-sounds* (chỉ lấy mục tiêu). Bỏ phần đổi cao độ bằng nhạc cụ, ống hút, chai nước (G2, G3): bé so cao thấp bằng tiếng con vật. Không có đơn vị héc.
> Tách rõ cao/thấp với to/nhỏ (bài 4): misconception `high_means_loud` ở câu q6, Na nói đúng.

## Ý chính
1.en: Songbirds sing high notes. Bullfrogs croak low notes.
1.vi: Chim hót ra những nốt cao. Ễnh ương kêu những nốt thấp.
2.en: Fast vibrations make high sounds. Slow vibrations make low sounds.
2.vi: Rung nhanh thì tiếng cao. Rung chậm thì tiếng thấp.
3.en: Small animals often vibrate faster. Their voices sound higher.
3.vi: Con vật nhỏ thường rung nhanh hơn. Giọng của chúng nghe cao hơn.
> Từ điều bé nghe được (chim cao, ếch trầm) tới nguyên nhân (rung nhanh, rung chậm), rồi tới quy luật cỡ con vật. Bốn và bốn; năm và năm; năm và bốn từ.
> [CẦN KIỂM] Cao độ phụ thuộc tần số rung; vật hay dây thanh nhỏ, nhẹ thường rung nhanh hơn nên tiếng cao hơn (xu hướng chung, có ngoại lệ, nên dùng "often"). Nguồn (chưa mở): BBC Bitesize KS2 "Pitch"; Bowling và cộng sự 2017, "Body size and vocalization in primates and carnivores", Scientific Reports.

## Khởi động

> Hai câu, DOK một, hai format. Bài này là bài thứ tám mươi chín của Discoverer.
> - w1 ôn bài 4 (hôm trước): âm thanh nhỏ dần khi đi xa. Đáp án Sai.
> - w2 ôn *Sinh vật ở sông và hồ* (hai mươi hai bài trước, mốc "khoảng một tháng"): nòng nọc là ếch con. Nối sang tiếng ếch của bài này.

### w1
id: 80334f49-f219-420b-af06-dc4369d663fd
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: am-thanh-quanh-ta/to-va-nho-gan-va-xa
prompt.en: Sounds get louder as they travel farther away.
prompt.vi: Âm thanh càng đi xa càng to hơn.
image.brief: Dùng lại hình `explore_far` ở bài `am-thanh-quanh-ta/to-va-nho-gan-va-xa`. Từ khoá tìm ảnh (EN): howling wolf Blacktail Deer Plateau
image.alt.en: A tiny wolf howling in a wide, snowy valley
image.alt.vi: Con sói nhỏ xíu tru giữa thung lũng tuyết rộng
answer: false
hint.en: Remember the deer far from the waterfall.
hint.vi: Em nhớ con hươu ở xa thác nước.
explanation_correct.en: Yes! Sounds get quieter as they travel farther.
explanation_correct.vi: Đúng rồi! Âm thanh nhỏ dần khi đi càng xa.
explanation_wrong.en: It is false. Far sounds are quieter.
explanation_wrong.vi: Câu này sai. Âm thanh ở xa nghe nhỏ hơn.
feedback_true.en: Is a far wolf's howl loud or soft?
feedback_true.vi: Tiếng sói tru ở xa nghe to hay nhỏ?

### w2
id: cfa5bd54-6548-46c3-b9a7-a9823ac8980c
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: song-ho-va-vong-tuan-hoan-nuoc/sinh-vat-o-song-va-ho
prompt.en: Which picture shows baby frogs?
prompt.vi: Hình nào là ếch con?
image.brief: Dùng lại hình `w1_lotus` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): pink lotus flower pond
image.alt.en: A lotus flower on a pond
image.alt.vi: Bông hoa sen trên mặt ao
hint.en: Baby frogs live in water and have tails.
hint.vi: Ếch con sống dưới nước và có đuôi.
explanation_correct.en: Yes! Tadpoles grow up into frogs.
explanation_correct.vi: Đúng rồi! Nòng nọc lớn lên thành ếch.
explanation_wrong.en: The tadpoles. They grow up into frogs.
explanation_wrong.vi: Đáp án là nòng nọc. Chúng lớn lên thành ếch.
> Ba ảnh mượn, `alt` chép đúng chỗ gốc. Hình câu hỏi app ẩn.

#### option w2_tadpoles
correct: true
label.en: tadpoles
label.vi: nòng nọc
image.brief: Dùng lại hình của từ `tadpole` (trước là kệ `tray_tadpoles`) ở bài `song-ho-va-vong-tuan-hoan-nuoc/sinh-vat-o-song-va-ho`. Từ khoá tìm ảnh (EN): tadpoles shallow lake water
image.alt.en: Many black tadpoles in clear, shallow lake water
image.alt.vi: Rất nhiều nòng nọc đen trong làn nước hồ nông

#### option w2_nymph
correct: false
feedback.en: This young one grows into a dragonfly.
feedback.vi: Con non này lớn lên thành chuồn chuồn.
label.en: a young dragonfly
label.vi: chuồn chuồn non
image.brief: Dùng lại hình `tray_nymph` ở bài `song-ho-va-vong-tuan-hoan-nuoc/sinh-vat-o-song-va-ho`. Từ khoá tìm ảnh (EN): dragonfly nymph underwater
image.alt.en: A young dragonfly underwater on a muddy stone
image.alt.vi: Chuồn chuồn non dưới nước trên hòn đá bùn

#### option w2_carp
correct: false
feedback.en: A carp is a fish. It stays a fish.
feedback.vi: Cá chép là cá. Nó lớn lên vẫn là cá.
label.en: a carp
label.vi: cá chép
image.brief: Dùng lại hình `q1_carp` (trước là kệ `tray_carp`) ở bài `song-ho-va-vong-tuan-hoan-nuoc/sinh-vat-o-song-va-ho`. Từ khoá tìm ảnh (EN): common carp swimming lake water
image.alt.en: A carp swimming in green water
image.alt.vi: Cá chép bơi trong làn nước xanh

## Học

> Bốn ô: chim và ễnh ương (ý một), voi gầm trầm (cụ thể, nối bài 2), rung nhanh và rung chậm (ý hai), con vật nhỏ (ý ba).
> Ghép ý chính với ô: ý một ghép ô High and low; ý hai ghép ô Fast and slow; ý ba ghép ô Small and big (đều nguyên câu). Ô Very low chung "low" với ý một, "rumble" không có ở ý nào. Nhờ dev chạy `validate --key-points`.

### explore
id: d3bac9e4-a637-4d96-8bd3-fd4d065754f2
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_birds
label.en: High and low
label.vi: Cao và thấp
color: vang_hoe
sentence.en: Songbirds sing high notes. Bullfrogs croak low notes.
sentence.vi: Chim hót ra những nốt cao. Ễnh ương kêu những nốt thấp.
fact.en: Many birds sing together at dawn, the dawn chorus.
fact.vi: Lúc rạng sáng, nhiều loài chim cùng hót, gọi là bản hợp xướng bình minh.
> [CẦN KIỂM] "Dawn chorus": nhiều loài chim hót rộ lúc rạng sáng, nhất là mùa sinh sản. Nguồn (chưa mở): Royal Society for the Protection of Birds (RSPB), "The dawn chorus"; Cornell Lab of Ornithology, "Why do birds sing at dawn?".
image.brief: [ảnh] Một con chim nhỏ (chích choè, chim cổ đỏ châu Âu hay chim hét) đậu trên cành, mỏ mở đang hót, cổ hơi phồng, chụp gần ngang tầm; không người, không lồng, không chữ. Giỏ `tray_high` và câu q6 dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): songbird singing on branch beak open
image.alt.en: A small bird singing on a branch
image.alt.vi: Chú chim nhỏ đang hót trên cành
examples.1.en: a songbird sings high and sweet
examples.1.vi: chim hót cao và trong
examples.2.en: a bullfrog croaks low and deep
examples.2.vi: ễnh ương kêu thấp và trầm
examples.3.en: high or low is called pitch
examples.3.vi: tiếng cao hay thấp gọi là cao độ

#### group explore_rumble
label.en: Very low
label.vi: Thấp thật thấp
color: gi_dong
sentence.en: Elephants rumble very low. Some rumbles are too low to hear.
sentence.vi: Voi gầm gừ rất trầm. Có tiếng trầm tới mức tai người không nghe được.
fact.en: Other elephants feel these rumbles through their feet.
fact.vi: Những con voi khác cảm nhận tiếng gầm ấy qua bàn chân.
> [CẦN KIỂM] Voi phát tiếng rất trầm (một phần dưới ngưỡng nghe của người) và cảm nhận rung qua mặt đất bằng chân. Nguồn (chưa mở): Elephant Listening Project, Cornell Lab of Ornithology, https://www.elephantlisteningproject.org/; O'Connell-Rodwell 2007, "Keeping an ear to the ground", Physiology. Nối bài 2 (đàn voi, mặt đất).
image.brief: [ảnh] Voi con đang bú voi mẹ, chụp ngang, cả hai con rõ ràng; không người, không xe, không xích, không chữ. Khác ảnh đàn voi `explore_ground` của bài 2. Giỏ `tray_low` và câu q5 dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): elephant calf suckling mother
image.alt.en: A baby elephant drinking milk from its mother
image.alt.vi: Voi con đang bú sữa voi mẹ
examples.1.en: a deep rumble comes from the throat
examples.1.vi: tiếng gầm trầm phát ra từ cổ họng
examples.2.en: the rumble travels far through the ground
examples.2.vi: tiếng gầm đi rất xa qua mặt đất
examples.3.en: a calf calls higher than its mother
examples.3.vi: voi con kêu cao hơn voi mẹ

#### group explore_speed
label.en: Fast and slow
label.vi: Nhanh và chậm
color: do_son
sentence.en: Fast vibrations make high sounds. Slow vibrations make low sounds.
sentence.vi: Rung nhanh thì tiếng cao. Rung chậm thì tiếng thấp.
fact.en: A mosquito's wings beat hundreds of times each second.
fact.vi: Cánh muỗi đập hàng trăm lần mỗi giây.
> [CẦN KIỂM] Muỗi đập cánh khoảng năm trăm tới tám trăm lần mỗi giây, nên tiếng vo ve cao. Nguồn (chưa mở): Bomphrey và cộng sự 2017, "Smart wing rotation and trailing-edge vortices enable high frequency mosquito flight", Nature; Smithsonian, "Mosquito wingbeats".
image.brief: [hình vẽ] Giấy cắt style E (SK-097), khung Học: bên trái một con muỗi nhỏ, quanh cánh là nhiều vòng cung giấy mảnh **xếp sát nhau**; bên phải một con ễnh ương to, túi kêu phồng, quanh nó là ít vòng cung giấy dày **cách xa nhau**. Không chữ, không mũi tên, không số. Hình câu q4 (app ẩn) và từ `pitch` dùng lại (ba chỗ).
image.alt.en: Close rings by a mosquito, wide rings by a frog
image.alt.vi: Vòng âm thanh dày quanh con muỗi, thưa quanh con ếch
examples.1.en: a mosquito's wings shake very fast
examples.1.vi: cánh muỗi rung rất nhanh
examples.2.en: its whine is high and thin
examples.2.vi: tiếng vo ve của nó cao và mảnh
examples.3.en: a bullfrog's throat shakes slowly
examples.3.vi: cổ họng ễnh ương rung chậm

#### group explore_size
label.en: Small and big
label.vi: Nhỏ và to
color: cham
sentence.en: Small animals often vibrate faster. Their voices sound higher.
sentence.vi: Con vật nhỏ thường rung nhanh hơn. Giọng của chúng nghe cao hơn.
fact.en: This tiny frog is shorter than your thumb.
fact.vi: Chú ếch tí hon này còn ngắn hơn ngón tay cái của em.
> [CẦN KIỂM] Ếch peeper mùa xuân (*Pseudacris crucifer*) dài khoảng hai tới ba xen-ti-mét, tiếng kêu "píp" cao. Nguồn (chưa mở): U.S. National Park Service, "Spring peeper"; Smithsonian's National Zoo, "Spring peeper". `fact` nói về con ếch trong ảnh, nên ảnh phải là ếch peeper.
image.brief: [ảnh] Một con ếch peeper mùa xuân tí hon bám trên cành cây hay cọng cỏ, túi kêu phồng, chụp gần; không tay người cầm, không chữ. Từ `peep` dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): spring peeper calling vocal sac
image.alt.en: A tiny frog calling with a puffed-up throat
image.alt.vi: Chú ếch tí hon đang kêu, cổ phồng to
examples.1.en: a tiny frog peeps high
examples.1.vi: chú ếch tí hon kêu píp píp thật cao
examples.2.en: a big bullfrog croaks low
examples.2.vi: con ễnh ương to kêu ộp ộp thật trầm
examples.3.en: a lion cub's roar is higher than a lion's
examples.3.vi: sư tử con gầm cao hơn sư tử bố

### new_words
id: f966bb37-8a65-4034-ae29-dc449dcb9a0e
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: high, low, pitch

## Chơi

> Xếp vào hai giỏ (`sort_into_groups`): "High sound" · "Tiếng cao" và "Low sound" · "Tiếng thấp". Sáu thẻ, ba và ba, toàn ảnh chụp. Bậc 3 theo lộ trình: thẻ không có gợi ý cỡ hay tên trong giỏ; bé áp ý ba (con nhỏ thường cao) cho con vật mới, và phải bỏ qua độ to (sư tử gầm to nhưng thấp; dế kêu nhỏ nhưng cao).
> Thẻ khó: sư tử (to và thấp), dế (nhỏ tiếng và cao). Ảnh giỏ là ảnh ô Học (chim hót, voi).

### tray
id: cb403087-73d3-4bfa-ba25-e20ed7f08ff8
type: sort_into_groups
version: 1
prompt.en: Is each animal's voice high or low?
prompt.vi: Tiếng của mỗi con vật cao hay thấp?
messages.start.en: Think of each animal's size. Then sort its voice.
messages.start.vi: Em nghĩ xem mỗi con vật to hay nhỏ. Rồi xếp tiếng của nó.
messages.done.en: Great! Small animals often sound high. Big ones sound low.
messages.done.vi: Tuyệt! Con vật nhỏ thường kêu cao. Con vật to kêu trầm.
> `prompt` tám từ; `start` năm và bốn từ; `done` năm và bốn từ. Chữ mới, **cần clip**.

#### group tray_high
label.en: High sound
label.vi: Tiếng cao
color: vang_hoe
image.brief: Dùng lại hình `explore_birds`. Từ khoá tìm ảnh (EN): songbird singing on branch beak open
image.alt.en: A small bird singing on a branch
image.alt.vi: Chú chim nhỏ đang hót trên cành

#### group tray_low
label.en: Low sound
label.vi: Tiếng thấp
color: gi_dong
image.brief: Dùng lại hình `explore_rumble`. Từ khoá tìm ảnh (EN): elephant calf suckling mother
image.alt.en: A baby elephant drinking milk from its mother
image.alt.vi: Voi con đang bú sữa voi mẹ

#### item tray_mouse
label.en: Mouse
label.vi: Con chuột nhắt
group: tray_high
feedback.en: A mouse is tiny. How fast does its voice shake?
feedback.vi: Chuột nhắt rất nhỏ. Giọng của nó rung nhanh hay chậm?
image.brief: [ảnh] Một con chuột đồng (chuột thu hoạch hay chuột rừng) bám trên cọng lúa mì hay cỏ, chụp gần ngoài tự nhiên; không người, không lồng, không bẫy, không chữ. Thẻ vuông 1:1. Câu q2 dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): harvest mouse on wheat stalk
image.alt.en: A tiny mouse holding on to a grass stalk
image.alt.vi: Con chuột nhắt bám trên cọng cỏ

#### item tray_nestlings
label.en: Baby birds
label.vi: Chim non
group: tray_high
feedback.en: These babies are very small. Think of their peeps.
feedback.vi: Mấy chú chim non rất nhỏ. Em nghĩ tới tiếng chiêm chiếp.
image.brief: [ảnh] Hai chim con sáo đất (fieldfare) trong tổ, chụp gần; không tay người, không chữ. Thẻ vuông 1:1. Thẻ từ `q1_high` và từ `high` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): fieldfare nestlings in nest
image.alt.en: Two baby birds sitting in a nest
image.alt.vi: Hai chú chim non nằm trong tổ

#### item tray_cricket
label.en: Cricket
label.vi: Con dế
group: tray_high
feedback.en: Its chirp is soft. Is it high or low?
feedback.vi: Tiếng dế kêu nhỏ. Tiếng ấy cao hay thấp?
image.brief: Dùng lại hình `explore_stop` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): field cricket on leaf close up
image.alt.en: A cricket sitting on a leaf
image.alt.vi: Con dế đậu trên chiếc lá

#### item tray_bullfrog
label.en: Bullfrog
label.vi: Ễnh ương
group: tray_low
feedback.en: A bullfrog is big. Does its throat shake fast?
feedback.vi: Ễnh ương rất to. Cổ họng nó rung nhanh không?
image.brief: [ảnh] Một con ễnh ương Mỹ (bullfrog) to ngồi ở mép ao, nửa người dưới nước, chụp ngang gần; không tay người, không chữ. Thẻ vuông 1:1. Thẻ từ `q1_low` và từ `low` dùng lại (ba chỗ). Từ khoá tìm ảnh (EN): American bullfrog sitting at pond edge
image.alt.en: A big bullfrog sitting at the edge of a pond
image.alt.vi: Con ễnh ương to ngồi ở mép ao

#### item tray_alligator
label.en: Alligator
label.vi: Cá sấu Mỹ
group: tray_low
feedback.en: A big body makes a deep bellow. High or low?
feedback.vi: Thân to tạo tiếng rống trầm. Cao hay thấp?
image.brief: [ảnh] Một con cá sấu Mỹ nổi thấp, đầu áp sát mặt nước, miệng ngậm, chụp ngang từ xa vừa phải; không người, không thuyền, không chữ; không cảnh săn mồi. Thẻ vuông 1:1. Câu q2 dùng lại (hai chỗ). Từ khoá tìm ảnh (EN): American alligator floating water
image.alt.en: An alligator floating low in the water
image.alt.vi: Cá sấu Mỹ nổi sát mặt nước
> [CẦN KIỂM] Cá sấu Mỹ đực rống rất trầm mùa sinh sản. Nguồn (chưa mở): Smithsonian's National Zoo, "American alligator"; U.S. Fish and Wildlife Service.

#### item tray_lion
label.en: Roaring lion
label.vi: Sư tử đang gầm
group: tray_low
feedback.en: A roar is loud. But is it high or low?
feedback.vi: Tiếng gầm rất to. Nhưng nó cao hay thấp?
image.brief: Dùng lại hình `tray_lion` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): male lion roaring savanna
image.alt.en: A lion roaring on dry grass
image.alt.vi: Sư tử gầm trên đồng cỏ khô
> `feedback` mọi thẻ tối đa mười từ, không gọi tên giỏ. Thẻ dế và sư tử nhắc bé tách to/nhỏ khỏi cao/thấp.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `fill_blank_bank` (q1), `single_choice` (q2, q4), `multi_choice` (q3, **một** đáp án đúng), `true_false` (q5 Đúng, q6 Đúng lời Na).
> Ảnh hiện trong lượt không lặp: w1 `explore_far` (bài 4); w2 ba ảnh *Sinh vật ở sông và hồ*; q1 `explore_ground` (bài 2) và ba thẻ; q2 `explore_air` (bài 2) và ba ảnh thẻ Chơi; q3 `tray_hummingbird` và bốn ảnh bài 1; q4 bốn hình giấy cắt; q5 `explore_rumble`; q6 `explore_birds`.

### q1
id: 504dcb29-177d-4ba1-8727-bae16940dc54
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_ground` ở bài `am-thanh-quanh-ta/am-thanh-di-toi-tai`. Từ khoá tìm ảnh (EN): elephant herd walking by river
image.alt.en: A herd of elephants walking beside a river
image.alt.vi: Đàn voi đi bên bờ sông
sentence.en: An elephant's rumble is very {1}.
sentence.vi: Tiếng gầm của voi rất {1}.
answers: q1_low
hint.en: Elephants are big. Their throats shake slowly.
hint.vi: Voi rất to. Cổ họng voi rung chậm.
explanation_correct.en: Yes! An elephant's rumble is very low.
explanation_correct.vi: Đúng rồi! Tiếng gầm của voi rất trầm.
explanation_wrong.en: The answer is low. Big, slow shakes sound low.
explanation_wrong.vi: Đáp án là thấp. Rung chậm thì tiếng trầm.
> Câu Từ mới (SK-047): ô trống là từ core `low`. Thẻ `high` là đối nghĩa (bé vừa học cả hai); thẻ thứ ba khác loại. Hình câu hỏi app ẩn.

#### bank q1_low
label.en: low
label.vi: thấp
image.brief: Dùng lại hình `tray_bullfrog`. Từ khoá tìm ảnh (EN): American bullfrog sitting at pond edge
image.alt.en: A big bullfrog sitting at the edge of a pond
image.alt.vi: Con ễnh ương to ngồi ở mép ao

#### bank q1_high
label.en: high
label.vi: cao
feedback.en: High sounds come from fast, small shakes.
feedback.vi: Tiếng cao do rung nhanh, rung nhỏ.
image.brief: Dùng lại hình `tray_nestlings`. Từ khoá tìm ảnh (EN): fieldfare nestlings in nest
image.alt.en: Two baby birds sitting in a nest
image.alt.vi: Hai chú chim non nằm trong tổ

#### bank q1_shiny
label.en: shiny
label.vi: sáng bóng
feedback.en: Shiny is about light, not about sound.
feedback.vi: Sáng bóng là nói về ánh sáng, không phải âm thanh.
image.brief: Dùng lại hình `tray_snow` ở bài `anh-sang-bong-va-cau-vong/nguon-sang-trong-tu-nhien`. Từ khoá tìm ảnh (EN): snowy mountain peak bright sunshine blue sky
image.alt.en: A snowy mountain peak shining in the sun
image.alt.vi: Đỉnh núi tuyết sáng loá dưới nắng

### q2
id: 7ebbbfaf-97cd-4462-a8d0-c796524a6d92
format: single_choice
version: 1
dok: 1
prompt.en: Which animal has a very low voice?
prompt.vi: Con vật nào có giọng rất trầm?
image.brief: Dùng lại hình `explore_air` ở bài `am-thanh-quanh-ta/am-thanh-di-toi-tai`. Từ khoá tìm ảnh (EN): gibbon swinging rainforest canopy
image.alt.en: A gibbon swinging high in the rainforest
image.alt.vi: Con vượn đu cành trên cao giữa rừng mưa
hint.en: Look for the biggest animal.
hint.vi: Em tìm con vật to nhất.
explanation_correct.en: Yes! A big alligator bellows very low.
explanation_correct.vi: Đúng rồi! Cá sấu to rống rất trầm.
explanation_wrong.en: The alligator. Its big body makes a low bellow.
explanation_wrong.vi: Đáp án là cá sấu. Thân to tạo tiếng rống trầm.
> DOK 1: nhớ lại kết quả màn Chơi. Hình câu hỏi app ẩn.

#### option q2_alligator
correct: true
label.en: an alligator
label.vi: cá sấu Mỹ
image.brief: Dùng lại hình `tray_alligator`. Từ khoá tìm ảnh (EN): American alligator floating water
image.alt.en: An alligator floating low in the water
image.alt.vi: Cá sấu Mỹ nổi sát mặt nước

#### option q2_mouse
correct: false
feedback.en: A mouse is tiny. Its squeak is high.
feedback.vi: Chuột nhắt rất nhỏ. Tiếng chít chít của nó cao.
label.en: a mouse
label.vi: chuột nhắt
image.brief: Dùng lại hình `tray_mouse`. Từ khoá tìm ảnh (EN): harvest mouse on wheat stalk
image.alt.en: A tiny mouse holding on to a grass stalk
image.alt.vi: Con chuột nhắt bám trên cọng cỏ

#### option q2_cricket
correct: false
feedback.en: A cricket chirps high and thin.
feedback.vi: Dế kêu cao và mảnh.
label.en: a cricket
label.vi: con dế
image.brief: Dùng lại hình `explore_stop` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): field cricket on leaf close up
image.alt.en: A cricket sitting on a leaf
image.alt.vi: Con dế đậu trên chiếc lá

### q3
id: 04c4848d-ce8d-4268-98f4-17768c4c0316
format: multi_choice
version: 1
dok: 2
prompt.en: Which wings beat fast enough to whine high?
prompt.vi: Đôi cánh nào đập đủ nhanh để kêu vo ve cao?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: Dùng lại hình `tray_hummingbird` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): hummingbird hovering flower blurred wings
image.alt.en: A hummingbird hovering by a flower
image.alt.vi: Chim ruồi bay đứng bên bông hoa
hint.en: Which tiny wings move faster than you can see?
hint.vi: Đôi cánh tí hon nào chuyển động nhanh tới mức mắt không theo kịp?
explanation_correct.en: Yes! Only the mosquito. Its tiny wings beat very fast.
explanation_correct.vi: Đúng rồi! Chỉ có con muỗi. Cánh tí hon của nó đập rất nhanh.
explanation_wrong.en: Only the mosquito. Very fast wings make a high whine.
explanation_wrong.vi: Chỉ có con muỗi. Cánh đập rất nhanh tạo tiếng vo ve cao.
> DOK 2: áp ý hai. **Một đáp án đúng** (bé không được mặc định "chọn nhiều thì đúng"). Bốn ảnh mượn bài 1. Hình câu hỏi app ẩn.

#### option q3_mosquito
correct: true
label.en: a mosquito
label.vi: con muỗi
image.brief: Dùng lại hình `tray_mosquito` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): mosquito resting on leaf macro wings
image.alt.en: A mosquito resting on a smooth green surface
image.alt.vi: Con muỗi đậu trên một mặt phẳng màu xanh

#### option q3_butterfly
correct: false
feedback.en: Butterfly wings flap slowly. We hardly hear them.
feedback.vi: Cánh bướm vỗ chậm. Ta gần như không nghe thấy.
label.en: a butterfly
label.vi: con bướm
image.brief: Dùng lại hình `q3_butterfly` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): butterfly in flight wildflowers
image.alt.en: A butterfly flying over wildflowers
image.alt.vi: Con bướm bay trên hoa dại

#### option q3_owl
correct: false
feedback.en: An owl flies almost silently. Its wings beat slowly.
feedback.vi: Cú bay gần như không có tiếng. Cánh cú vỗ chậm.
label.en: an owl
label.vi: con cú
image.brief: Dùng lại hình `q3_owl` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): barn owl flying over bushes
image.alt.en: A barn owl flying low over bushes
image.alt.vi: Cú lợn bay thấp trên bụi cây

#### option q3_eagle
correct: false
feedback.en: An eagle glides with big, slow wings.
feedback.vi: Đại bàng lượn với đôi cánh to, vỗ chậm.
label.en: an eagle
label.vi: đại bàng
image.brief: Dùng lại hình `q3_eagle` ở bài `am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong`. Từ khoá tìm ảnh (EN): eagle soaring wings spread
image.alt.en: An eagle soaring with its wings held out
image.alt.vi: Đại bàng lượn trên trời, cánh dang thẳng

### q4
id: 24d6d298-9419-4fd3-b0cf-8f47432e929b
format: single_choice
version: 1
dok: 2
prompt.en: Three frogs call. Which one sounds the highest?
prompt.vi: Ba chú ếch cùng kêu. Chú nào kêu cao nhất?
image.brief: Dùng lại hình `explore_speed`. Từ khoá tìm ảnh (EN): paper cut mosquito frog sound rings
image.alt.en: Close rings by a mosquito, wide rings by a frog
image.alt.vi: Vòng âm thanh dày quanh con muỗi, thưa quanh con ếch
hint.en: Small things often shake faster.
hint.vi: Vật nhỏ thường rung nhanh hơn.
explanation_correct.en: Yes! The tiny frog vibrates fastest, so it sounds highest.
explanation_correct.vi: Đúng rồi! Chú ếch tí hon rung nhanh nhất, nên kêu cao nhất.
explanation_wrong.en: The tiny frog. Small frogs often sound higher.
explanation_wrong.vi: Đáp án là chú ếch tí hon. Ếch nhỏ thường kêu cao hơn.
> DOK 2: áp ý ba. Ba hình giấy cắt cùng kiểu, chỉ khác cỡ ếch; **không vẽ vòng âm thanh** (bé suy từ cỡ). Hình câu hỏi (giấy cắt, app ẩn) cùng kiểu hình với lựa chọn.

#### option q4_big
correct: false
feedback.en: This frog is the biggest. Its throat shakes slowly.
feedback.vi: Chú ếch này to nhất. Cổ họng nó rung chậm.
label.en: the big frog
label.vi: chú ếch to
image.brief: [hình vẽ] Giấy cắt style E (SK-097), khung 5:2 (ô lựa chọn câu ba lựa chọn): một con ếch xanh sẫm to choán gần hết khung, ngồi trên lá súng, túi kêu phồng. Không chữ, không mũi tên, không số, không vòng âm thanh.
image.alt.en: A big frog calling on a lily pad
image.alt.vi: Chú ếch to đang kêu trên lá súng

#### option q4_tiny
correct: true
label.en: the tiny frog
label.vi: chú ếch tí hon
image.brief: [hình vẽ] Giấy cắt style E (SK-097), khung 5:2: cùng chiếc lá súng, cùng màu ếch, nhưng con ếch bé xíu ở giữa lá, túi kêu phồng. Không chữ, không mũi tên, không số, không vòng âm thanh.
image.alt.en: A tiny frog calling on a lily pad
image.alt.vi: Chú ếch tí hon đang kêu trên lá súng

#### option q4_middle
correct: false
feedback.en: This frog is middle-sized. Is there a smaller one?
feedback.vi: Chú ếch này cỡ vừa. Có chú nào nhỏ hơn không?
label.en: the middle frog
label.vi: chú ếch cỡ vừa
image.brief: [hình vẽ] Giấy cắt style E (SK-097), khung 5:2: cùng chiếc lá súng, cùng màu ếch, con ếch cỡ vừa chiếm khoảng nửa lá, túi kêu phồng. Không chữ, không mũi tên, không số, không vòng âm thanh.
image.alt.en: A middle-sized frog calling on a lily pad
image.alt.vi: Chú ếch cỡ vừa đang kêu trên lá súng

### q5
id: 90dda1c6-aa92-4489-b82f-36709a92fd49
format: true_false
version: 1
dok: 2
prompt.en: An elephant calf's call is higher than its mother's.
prompt.vi: Tiếng kêu của voi con cao hơn tiếng của voi mẹ.
image.brief: Dùng lại hình `explore_rumble`. Từ khoá tìm ảnh (EN): elephant calf suckling mother
image.alt.en: A baby elephant drinking milk from its mother
image.alt.vi: Voi con đang bú sữa voi mẹ
answer: true
hint.en: Which one is smaller?
hint.vi: Con nào nhỏ hơn?
explanation_correct.en: Yes! The small calf vibrates faster, so it sounds higher.
explanation_correct.vi: Đúng rồi! Voi con nhỏ hơn nên rung nhanh hơn, tiếng cao hơn.
explanation_wrong.en: It is true. The smaller calf sounds higher.
explanation_wrong.vi: Câu này đúng. Voi con nhỏ hơn nên kêu cao hơn.
feedback_false.en: Think of the tiny frog. Who is smaller here?
feedback_false.vi: Em nghĩ tới chú ếch tí hon. Ở đây ai nhỏ hơn?
> DOK 2: áp ý ba vào cặp con vật mới. Chín từ EN.
> [CẦN KIỂM] Voi con kêu cao hơn voi trưởng thành. Nguồn (chưa mở): Stoeger và cộng sự 2012, "Visualizing sound emission of elephant vocalizations", PLOS ONE; Elephant Listening Project.

### q6
id: 10b2b244-8e8e-47cb-b99d-c80bd4fed7bf
format: true_false
version: 1
dok: 3
misconception: high_means_loud
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: That bird is far away. Its song is high but quiet.
statement.vi: Chú chim ấy ở rất xa. Tiếng hót của nó cao nhưng nhỏ.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: Dùng lại hình `explore_birds`. Từ khoá tìm ảnh (EN): songbird singing on branch beak open
image.alt.en: A small bird singing on a branch
image.alt.vi: Chú chim nhỏ đang hót trên cành
hint.en: Is high the same as loud?
hint.vi: Cao có giống to không?
explanation_correct.en: High or low is different from loud or quiet.
explanation_correct.vi: Cao hay thấp khác với to hay nhỏ.
explanation_wrong.en: Na is right. A sound can be high and quiet.
explanation_wrong.vi: Na nói đúng. Một âm thanh có thể vừa cao vừa nhỏ.
feedback_false.en: Far sounds get quiet. Does a bird's song get lower?
feedback_false.vi: Âm thanh ở xa nhỏ đi. Tiếng chim có thấp đi không?
> DOK 3, **Na nói đúng**: bé còn giữ ý sai "cao nghĩa là to" sẽ chọn "Na chưa đúng". Lời Na hai câu, năm và bảy từ; nối bài 4 (xa thì nhỏ). `explanation_correct` đúng chữ `correction` của `high_means_loud`.

## Từ vựng

### high
id: 37d46871-2660-4581-bf5c-5b9de19c8828
tier: core
term.en: high
term.vi: cao
example.en: Baby birds peep with high voices.
example.vi: Chim non kêu chiêm chiếp bằng giọng cao.
image.brief: Dùng lại hình `tray_nestlings`. Từ khoá tìm ảnh (EN): fieldfare nestlings in nest
image.alt.en: Two baby birds sitting in a nest
image.alt.vi: Hai chú chim non nằm trong tổ

### low
id: a3f36a45-232e-4198-ab15-9ec452c2f2ae
tier: core
term.en: low
term.vi: thấp, trầm
example.en: A bullfrog croaks with a low voice.
example.vi: Ễnh ương kêu bằng giọng trầm.
image.brief: Dùng lại hình `tray_bullfrog`. Từ khoá tìm ảnh (EN): American bullfrog sitting at pond edge
image.alt.en: A big bullfrog sitting at the edge of a pond
image.alt.vi: Con ễnh ương to ngồi ở mép ao

### pitch
id: 726554df-9425-4fd8-a3f7-b83f5992379b
tier: core
term.en: pitch
term.vi: cao độ (độ cao thấp của tiếng)
example.en: A mosquito's whine has a high pitch.
example.vi: Tiếng vo ve của muỗi có cao độ cao.
image.brief: Dùng lại hình `explore_speed`. Từ khoá tìm ảnh (EN): paper cut mosquito frog sound rings
image.alt.en: Close rings by a mosquito, wide rings by a frog
image.alt.vi: Vòng âm thanh dày quanh con muỗi, thưa quanh con ếch

### peep
id: 7bd76ef5-f164-443d-b23b-e333b0cc5f88
tier: extra
term.en: peep
term.vi: kêu píp píp, chiêm chiếp
example.en: The tiny frog peeps all night in spring.
example.vi: Chú ếch tí hon kêu píp píp suốt đêm mùa xuân.
image.brief: Dùng lại hình `explore_size`. Từ khoá tìm ảnh (EN): spring peeper calling vocal sac
image.alt.en: A tiny frog calling with a puffed-up throat
image.alt.vi: Chú ếch tí hon đang kêu, cổ phồng to

## Thưởng

### coqui_card
id: 8e977536-cc6c-4345-b1f1-1009f3a3cd5f
set: nature_sounds
rarity: common
name.en: Coquí frog
name.vi: Ếch coquí
tag.en: Two notes, low then high
tag.vi: Hai nốt, thấp rồi cao
fact.en: Its two-note call sounds like its name, co-kee.
fact.vi: Tiếng kêu hai nốt của nó nghe giống tên nó, "cô-kí".
image.brief: [ảnh] Một con ếch coquí nhỏ màu nâu (đúng loài) bám trên lá xanh, chụp gần; ảnh không thấy túi kêu phồng (không đang kêu); không tay người, không chữ. Thẻ vuông. Từ khoá tìm ảnh (EN): coqui frog Eleutherodactylus coqui leaf
image.alt.en: A small brown frog on a green leaf
image.alt.vi: Chú ếch nhỏ màu nâu trên chiếc lá xanh
> [CẦN KIỂM] Ếch coquí (*Eleutherodactylus coqui*, Puerto Rico) kêu hai nốt "co" (thấp hơn) rồi "qui" (cao hơn). Nguồn (chưa mở): U.S. Geological Survey, "Coqui frog"; Narins và Capranica 1976, "Sexual differences in the auditory system of the tree frog Eleutherodactylus coqui", Science. `tag` "low then high" phải đúng thứ tự nốt.

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (bốn):**
  - Ô Học `explore_speed`: con muỗi với nhiều vòng cung giấy mảnh xếp sát; con ễnh ương với ít vòng cung dày cách xa. Đây là cách vẽ "rung nhanh, rung chậm" duy nhất của chủ đề; giữ cùng kiểu vòng cung bài 1, bài 2.
  - Câu q4, ba ô khung 5:2 (câu ba lựa chọn): cùng lá súng, cùng màu ếch, ba cỡ ếch (to, vừa, tí hon). **Không vòng âm thanh** (bé suy từ cỡ).
  - **Không mũi tên, không chữ, không số.**
- **Ảnh mới cần tìm (tám):** ô Học `explore_birds` (chim hót), `explore_rumble` (voi con đang bú voi mẹ), `explore_size` (ếch peeper); thẻ Chơi `tray_mouse`, `tray_nestlings`, `tray_bullfrog`, `tray_alligator`; thẻ `coqui_card`.
- **Ảnh mượn:** `explore_far` (bài 4); `tadpole` (từ, trước là `tray_tadpoles`), `tray_nymph`, `q1_carp` (trước là `tray_carp`) (*Sinh vật ở sông và hồ*); `w1_lotus` (*Con vật nuôi trong nhà*); `explore_ground`, `explore_air` (bài 2); `explore_stop`, `tray_lion`, `tray_hummingbird`, `tray_mosquito`, `q3_butterfly`, `q3_owl`, `q3_eagle` (bài 1); `tray_snow` (*Nguồn sáng trong tự nhiên*).
- **Số chỗ dùng mỗi ảnh (tối đa ba):** `explore_birds` ba (ô Học, giỏ, q6); `explore_rumble` ba (ô Học, giỏ, q5); `explore_speed` ba (ô Học, hình câu q4, từ pitch); `tray_bullfrog` ba (thẻ, thẻ từ q1, từ low); `tray_nestlings` ba (thẻ, thẻ từ q1, từ high); `explore_size` hai; `tray_mouse`, `tray_alligator`, `explore_stop` (thẻ dế) hai.
- **Đúng khoa học:** ảnh `explore_size` phải là ếch peeper (vì `fact`); ảnh `explore_rumble` có cả voi mẹ và voi con (câu q5); chim non không có tay người.
- **Màu:** Học: Cao và thấp `vang_hoe`, Thấp thật thấp `gi_dong`, Nhanh và chậm `do_son`, Nhỏ và to `cham`. Giỏ: Tiếng cao `vang_hoe`, Tiếng thấp `gi_dong`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (bốn nhóm, có `fact`), `word_list` (high, low, pitch).
  - Chơi: `sort_into_groups`, hai giỏ, sáu thẻ. `thinking_tool: cluster`.
  - Khởi động: w1 `true_false` Sai (trỏ bài 4), w2 `single_choice` (trỏ *Sinh vật ở sông và hồ*).
  - Quiz: `fill_blank_bank` (q1), `single_choice` (q2, ba lựa chọn ảnh), `multi_choice` (q3, bốn lựa chọn, **một** đúng), `single_choice` (q4, ba lựa chọn giấy cắt), `true_false` (q5 Đúng; q6 Đúng, `speaker: na`, `misconception: high_means_loud`). DOK 1, 1, 2, 2, 2, 3.
- **Thẻ mượn ảnh:** `tray_cricket` dùng ảnh `explore_stop` bài 1, `tray_lion` dùng ảnh `tray_lion` bài 1 (cùng key, khác bài). Cả hai khác ảnh mới nên `image_reused` chỉ tính trong bài này.
- **Giọng đọc:** nghe thử VI "ễnh ương", "chiêm chiếp", "píp píp", "cô-kí", "cao độ", "hợp xướng"; EN "bullfrog", "coquí", "pitch", "rumble", "bellow", "nestlings".
- **Từ EN có thể ngoài Starters/Movers:** pitch, vibration, rumble, bellow, whine, peep, chorus, dawn, calf, bullfrog, alligator, songbird.
