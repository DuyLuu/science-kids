---
id: bf1d8df5-b2db-4333-b2fc-6dae7e42ebc2
topic: bau-troi-ngay-va-dem
slug: mat-troi-moc-mat-troi-lan
order: 3
stage: core
est_minutes: 6
sensitive: false
archived: false
ai_draft: true
thinking_tool: sequence
---

## Tiêu đề
en: Sunrise and sunset
vi: Mặt Trời mọc, Mặt Trời lặn
> Tên mới của bài 3 theo SK-061 (quyết định 4: thay *Bóng nắng đổi theo giờ*). Lúc soạn, `content/syllabus.json` còn tên cũ; dev đổi danh mục ở Phần A1. `id` để trống.

## Mục tiêu
en: I can tell sunrise from sunset.
vi: Em phân biệt được Mặt Trời mọc và Mặt Trời lặn.
> Trạng thái: nháp do AI soạn, chưa duyệt. Lô SK-163 (11/12/2026): soi theo rubric K1–K16 ngưỡng Explorer, sửa chữ vòng 1. Ticket gốc SK-061.
> Ý của SK-061: sáng sớm Mặt Trời mọc, trưa lên cao, nắng nhất, chiều Mặt Trời lặn, rồi trời tối; bình minh, hoàng hôn. Chỉ nói "mọc, lên cao, lặn" như lời thường ngày (khuyến nghị 2); không nói Mặt Trời hay Trái Đất chuyển động, không phía đông, phía tây, không bóng (Discoverer #7, #12).

## Ý chính
1.en: In the morning, the Sun rises.
1.vi: Buổi sáng, Mặt Trời mọc.
2.en: At noon, the Sun is high. Sunshine is strong.
2.vi: Buổi trưa, Mặt Trời lên cao, nắng gắt.
3.en: In the evening, the Sun sets.
3.vi: Chiều tối, Mặt Trời lặn.
> Ba mốc của một ngày theo đúng thứ tự bé sống (sáng, trưa, chiều tối); ý cuối nối sang bài 2 (rồi trời tối).
> K1–K16 (SK-163, 11/12): K1 Đ (ô đầu `explore_sunrise`, "the Sun rises" tả trước, `sunrise` ở `fact` sau); K3 Đ (`sunset` sau câu "the Sun sets"); K4 không áp; K5 Đ (mạch sáng, trưa, chiều tối, lên đèn); K8, K9 Đ (ý 2 hai câu mỗi câu ≤ 8 từ); K10 Đ (q1 ô Sunrise, q2 ô Noon, q3 hình ô Sunset trời cam, q4 ô Sunrise, q5 `fact` ô Sunset); K11 Đ (0 phủ định); K12 Đ (q2 hint đổi, không chép giải thích); K13 Đ, q6 `> K13 miễn`; K14 máy 4 → 1 (`midday` bỏ, `dew`, `misty` bỏ, `noon`, `sunrise`, `sunset` nạp chữ thường, thẻ `streetlights on` đổi nhãn thành `streetlights`); K15 Đ; K16 Đ.
> Ghép với ô Học (`KeyPointPictures.match`): ý 1 → Sunrise (morn, sun, ris), ý 2 → Noon (noon, sun, high; lượt 2 tester n10 đổi EN thành hai câu, "sunshin", "strong" không ghép ô nào khác), ý 3 → Sunset (even, sun, set). Ô Lights on không ghép.
> [CẦN KIỂM] "nắng gắt" lúc trưa: nắng mạnh nhất quanh trưa; nóng nhất thường đầu giờ chiều. Chữ bé nghe chỉ nói "nắng gắt" · "hot", không nói "nóng nhất".

## Khởi động

> Hai câu: w1 ôn bài trước (hai hình vẽ ngày và đêm, mốc "hôm trước"); w2 ôn *Cơ thể của em* bài 4 (mắt để nhìn, mốc "rất xa"; SK-061 khuyến nghị 4).

### w1
id: 33b6e839-3f84-4516-a824-92dc7cd9d2ff
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: bau-troi-ngay-va-dem/ngay-va-dem
> ôn bài bau-troi-ngay-va-dem/ngay-va-dem, ô Day và ô Night (hai hình vẽ ngôi nhà)
prompt.en: Which picture shows day?
prompt.vi: Hình nào là ban ngày?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look at the sky in each picture.
hint.vi: Em nhìn bầu trời trong từng hình nhé.
explanation_correct.en: Yes! By day, we go out and play.
explanation_correct.vi: Đúng rồi! Ban ngày mình ra ngoài chơi.
explanation_wrong.en: The answer is the bright, sunny sky.
explanation_wrong.vi: Đáp án là hình trời sáng, có nắng.
> Ôn ô Day, ô Night bài 2. Hai hình vẽ (không ảnh chụp). Câu ngược với câu q1 bài 2 (hỏi ban ngày thay vì ban đêm).

#### option w1_night
correct: false
feedback.en: This sky is dark, with the Moon.
feedback.vi: Bầu trời này tối, có trăng.
label.en: night
label.vi: ban đêm
image.brief: Dùng lại hình `explore_night` ở bài `bau-troi-ngay-va-dem/ngay-va-dem`.
image.alt.en: The same house under a dark sky
image.alt.vi: Ngôi nhà ấy dưới trời tối

#### option w1_day
correct: true
label.en: day
label.vi: ban ngày
image.brief: Dùng lại hình `explore_day` ở bài `bau-troi-ngay-va-dem/ngay-va-dem`.
image.alt.en: A house under a blue, sunny sky
image.alt.vi: Ngôi nhà dưới trời xanh đầy nắng

### w2
id: 8003faa4-cf63-4eca-b015-3fc182d1472b
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: co-the-cua-em/nam-giac-quan-cua-em
> ôn bài co-the-cua-em/nam-giac-quan-cua-em, ô See ("You see with your eyes."; kiểm 11/12: còn đúng sau E2)
prompt.en: Which part helps you see the sky?
prompt.vi: Bộ phận nào giúp em nhìn bầu trời?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what you close to sleep.
hint.vi: Em nghĩ tới bộ phận em nhắm lại khi ngủ nhé.
explanation_correct.en: Yes! Eyes see colours, like a pink sky.
explanation_correct.vi: Đúng rồi! Mắt nhìn thấy màu, như bầu trời hồng.
explanation_wrong.en: The answer is the eye. Eyes see.
explanation_wrong.vi: Đáp án là con mắt. Mắt để nhìn.
> Ôn ô See của *Cơ thể của em* bài 4 ("You see with your eyes."). Câu mới, gắn với bầu trời; lời khen nối sang trời hồng lúc bình minh của bài này.

#### option w2_eye
correct: true
label.en: eye
label.vi: con mắt
image.brief: Dùng lại hình `w1_eye` ở bài `discoverer/nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: An eye
image.alt.vi: Một con mắt

#### option w2_ear
correct: false
feedback.en: Ears help you hear sounds.
feedback.vi: Tai giúp em nghe âm thanh.
label.en: ear
label.vi: cái tai
image.brief: Dùng lại hình `w1_ear` ở bài `discoverer/nao-bo-va-giac-quan/nao-dieu-khien-co-the`.
image.alt.en: An ear
image.alt.vi: Một cái tai

## Học

> Câu hỏi trục: What does the Sun do from morning to night? · Từ sáng tới tối, Mặt Trời làm gì?
> Bốn ô: ba ảnh chụp, ô Noon là hình vẽ giấy cắt (lượt 4, designer 20/11: không có ảnh trưa nắng hợp lệ). Ba ô đầu theo thứ tự trong ngày (mọc, trưa, lặn); ô bốn là điều bé thấy sau khi Mặt Trời lặn (đèn bật, trời tối dần).
> **Ảnh bình minh (`explore_sunrise`) và ảnh hoàng hôn (`explore_sunset`) trông gần giống nhau**: ở Học hai ảnh đứng hai ô riêng có câu nói rõ; không bao giờ đặt hai ảnh này trong cùng một câu hay cùng một kệ (`_topic.md` Quy ước hình số bảy).
> SK-070 lô 4 (27/11, nháp AI; làm sau cùng vì SK-061 chờ Duy giữ hay đổi bài 3): mỗi ô có thêm `fact`; ô có `fact` thì app không đọc `examples`. Câu q5 (DOK 2, "Birds fly home. What comes next?") cần ý "chim bay về lúc chiều tối" (ví dụ hai ô Sunset): nay ở `fact` ô Sunset (ngoại lệ một luật 4); bé vẫn phải nối sang câu chính ô Lights on. Câu q2 (DOK 1, lúc nào Mặt Trời cao nhất) dựa vào câu chính ô Noon ("the Sun is high up"); lựa chọn gà trống bé thấy ở kệ Chơi (món "Rooster crowing", nhóm Morning), ví dụ "roosters crow" thôi được đọc. Câu q1, q3 dựa vào câu chính và ảnh ô Sunrise, Sunset ("can turn orange": ảnh trời cam). Câu q4, q6 (`sun_stays_still`) dựa vào ba câu chính Sunrise, Noon, Sunset; không `fact` nào nói Mặt Trời "đi", "lên cao rồi lặn" (Quyết định 26). Bảng hệ quả ở SK-070 mục "Content-editor lô 4".
> Chữ cần dạy trước khi hỏi (trước SK-070): "roosters crow" (q2, kệ) ở ô Sunrise; "the sunshine feels very hot" (q2) ở ô Noon; "the sky turns orange", "a boat goes home" (q5; câu chim cũ đã đổi, SK-163 Z2) ở ô Sunset; "lights come on" (q5) ở ô Lights on.

### explore
id: b306563e-b54b-4bb1-b0da-0a964c189788
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_sunrise
label.en: Sunrise
label.vi: Mặt Trời mọc
color: vang_hoe
sentence.en: In the morning, the Sun rises slowly.
sentence.vi: Buổi sáng, Mặt Trời từ từ mọc lên.
fact.en: At sunrise, the grass is often wet.
fact.vi: Lúc bình minh, cỏ thường ướt.
> version giữ 1 (SK-163): chỉ đổi lời `fact` (bỏ `dew`, K14); nguồn Met Office, NWS ở dòng dưới vẫn đỡ ý cỏ ướt buổi sáng.
> Đã kiểm E2 (nguồn đã dẫn) Đêm trời mát, hơi nước đọng thành giọt sương trên cỏ lá; sáng sớm cỏ thường ướt sương. Nguồn (đã mở 27/11): Met Office, "Dew", https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/temperature/dew ("small droplets of water that appear on objects such as leaves or grass in the morning or evening."); University of Wisconsin–Madison, Space Science and Engineering Center, The Weather Guys, https://wxguys.ssec.wisc.edu/2017/04/24/morning-wet-grass/ (tiêu đề "Why is the grass wet in the morning, when it didn't rain?" · "Dew occurs when objects cool."). Thêm: National Weather Service, Glossary "dew", https://forecast.weather.gov/glossary.php?word=dew ("Moisture that has condensed on objects near the ground…"); National Geographic Education "Dew" ("Dew is most likely to form at night, as temperatures drop and objects cool."). Khớp, không đổi câu. Câu không giải thích sương hình thành thế nào (Discoverer).
> Khớp ảnh (bình minh trên cánh đồng sương, ruộng còn ướt). Không nói gà trống (`fact` thẻ `sunrise_card` "Roosters often crow before sunrise."; ví dụ một). Không nói Mặt Trời di chuyển (câu sửa q6 `sun_stays_still`, Quyết định 26; chữ cấm "move"). Không chép ví dụ hai, ba ("the sky turns pink and gold", "we wake up for school"). Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Từ ngoài: "dew". **SK-061 chờ Duy (bài 3 có thể đổi): nếu đổi bài thì soạn lại.**
image.brief: [ảnh] Bình minh trên cánh đồng lúa hay cánh đồng cỏ có sương mù mỏng là là mặt ruộng: Mặt Trời vừa nhô lên sát rặng cây hay chân trời, một phần còn khuất sau sương, trời hồng nhạt và vàng; dấu hiệu buổi sáng rõ (sương sớm, giọt sương, ruộng còn ướt); không người, không chữ; ảnh không chói, không chụp qua kính lọc. Ưu tiên cảnh Việt Nam. Ảnh ngang có khoảng trống (khung vuông ở Học và kệ Chơi, khung 4:3 câu q1 và q6, thẻ từ 2:1). Từ khoá tìm ảnh (EN): misty sunrise rice field; sunrise fog farmland; dawn mist countryside
image.alt.en: A pink sky over the fields
image.alt.vi: Trời hồng trên cánh đồng
examples.1.en: roosters crow
examples.1.vi: gà trống gáy
examples.2.en: the sky turns pink and gold
examples.2.vi: bầu trời ửng hồng và vàng
examples.3.en: we wake up for school
examples.3.vi: mình thức dậy đi học
> Hình gốc của chủ đề (kệ Chơi, câu q1, q6, từ `sunrise`). Không đặt cạnh `explore_sunset`.

#### group explore_noon
label.en: Noon
label.vi: Buổi trưa
color: do_son
sentence.en: At noon, the Sun is high up.
sentence.vi: Buổi trưa, Mặt Trời lên cao.
fact.en: The noon sunshine feels very hot.
fact.vi: Nắng buổi trưa rất gắt.
> SK-163 vòng 2 (Z2, 11/12): `fact` cũ (con vật nghỉ chỗ râm) nói điều hình đường làng không có (K3); đổi sang điều thấy và cảm được trong hình (nắng trưa gắt, đường đất, ruộng sáng rực). Năm từ. Ý "nắng rất gắt" dời từ ví dụ lên `fact` (q2 cần chữ này, nay ở chỗ app đọc). Dòng nguồn "Đã kiểm E2" bên dưới là của câu cũ, giữ làm lịch sử. Không câu Quiz dựa trên câu cũ.
> Đã kiểm E2 (nguồn đã dẫn) Nhiều con vật tránh nắng gắt giữa trưa, nghỉ ở chỗ râm, trong hang, dưới tán cây (nhất là ở nơi nóng). Nguồn (đã mở 27/11): National Geographic Education, "Desert", https://education.nationalgeographic.org/resource/desert/ ("Some xerocoles avoid the sun by resting in scarce shade." · "They sleep through the hot days and do their hunting and foraging at night."); National Park Service, Joshua Tree National Park, "Animal adaptations", https://www.nps.gov/jotr/learn/nature/animal-adaptations.htm ("These underground burrows are places where reptiles and small mammals take refuge from the blazing summer sun" · "Being active at night is a great way to beat the heat. So is seeking shelter."). Thêm: San Diego Zoo Wildlife Alliance, "Reptiles" ("must find shade or a cool spot to cool off."). **Nới:** nguồn nói "lúc nắng gắt, lúc nóng", không có nguyên chữ "noon"; câu nói "at noon" theo tên ô (giữa trưa là lúc nắng gắt), chấp nhận. Trang NPS "Animals" đề xuất cũ không nói ý này. Khớp, không đổi câu.
> VI dùng "chỗ râm mát", không dùng chữ "bóng" (chữ cấm của chủ đề; EN "shade" không phải "shadow"). Luật 7: hình ô (giấy cắt đường làng trưa nắng) không có con vật (ô ngoài ảnh duy nhất của bài không có câu hỏi cần, Quyết định 40). Không chép ví dụ ("the sunshine feels very hot", "we eat lunch and rest", "the sky is bright blue"); món kệ "Resting at noon" là người nghỉ trưa, câu này nói con vật. Không chữ "highest", không nói Mặt Trời đi (q6). Câu chính bảy từ, `fact` tám từ (chữ in mười lăm). Từ ngoài: "shade". **SK-061 chờ Duy.**
image.brief: [hình vẽ] Giấy cắt style E (designer vẽ 20/11, lượt 3, vì không có ảnh trưa nắng hợp lệ): đường làng giữa trưa nắng gắt, trời xanh trong, đường đất, ruộng, hàng cây sáng rực; Mặt Trời ở ngoài khung hoặc là vùng sáng ở mép trên; không bóng đổ; không người, không chữ. Khung vuông ở Học.
image.alt.en: A sunny path between fields
image.alt.vi: Lối đất giữa ruộng nắng gắt
examples.1.en: the sunshine feels very hot
examples.1.vi: nắng rất gắt
examples.2.en: we eat lunch and rest
examples.2.vi: mình ăn trưa rồi nghỉ ngơi
examples.3.en: the sky is bright blue
examples.3.vi: trời xanh chói
> `alt` không có chữ "Sun", "high", "sky" vì câu q2 hỏi "When is the Sun highest in the sky?" và đáp án là ảnh này.
> Câu chính không nói "cao nhất trên đầu": giờ trưa theo Mặt Trời và độ cao thay đổi theo mùa, bài không nói giờ. Không nói bóng ngắn (Discoverer #12).

#### group explore_sunset
label.en: Sunset
label.vi: Mặt Trời lặn
color: cham
sentence.en: In the evening, the Sun sets.
sentence.vi: Chiều tối, Mặt Trời lặn.
fact.en: A boat goes home as the Sun sets.
fact.vi: Lúc Mặt Trời lặn, chiếc thuyền về bến.
> SK-163 vòng 2 (Z2, 11/12): `fact` cũ "Many birds fly home to sleep at sunset." nói chim mà ảnh `explore_sunset` (sông Mê Kông, một con đò, không chim) không có (K3, designer xác nhận); đổi sang điều thấy được trong hình (chiếc đò trên sông lúc Mặt Trời lặn). Bảy từ, một mệnh đề. Chiếc đò nhỏ vào bờ lúc chiều tối là chuyện thường ngày ở sông nước; câu không nói số lượng hay giờ. Câu q5 theo (xem q5). Dòng nguồn "Đã kiểm E2" ngay dưới là của câu chim cũ, không còn đỡ câu mới; giữ làm lịch sử.
> (Lịch sử, câu chim cũ:) Đã kiểm E2 (nguồn đã dẫn) Nhiều loài chim bay về chỗ ngủ (tổ, cây, bãi đậu chung) lúc chạng vạng. Nguồn (đã mở 27/11): Cornell Lab of Ornithology, All About Birds, "Yesterday evening around dusk I watched hundreds and hundreds of birds flying over my house. What were they?", https://www.allaboutbirds.org/news/yesterday-evening-around-dusk-i-watched-hundreds-and-hundreds-of-birds-flying-over-my-house-what-were-they/ (mở bằng trình duyệt: "In the evening, hundreds of them may travel toward roosts and spend the night together."); Woodland Trust, "Starling murmurations", https://woodlandtrust.org.uk/blog/2024/12/starling-murmurations ("Flocks of starlings can often be seen coming into roost over towns across the UK in autumn" · "Always arrive well before dusk…"). Thêm: National Audubon Society, https://audubon.org/magazine/march-april-2009/how-flock-birds-can-fly-and-move-together ("…each afternoon, just before dusk, they fly in from the rural olive groves where they feed"). "Fly home to sleep" là cách nói cho trẻ của "bay về chỗ ngủ" (roost). RSPB murmuration trả 404. Khớp, không đổi câu.
> **Mang ý ví dụ hai** ("birds fly home") cho câu q5 (DOK 2, "Birds fly home. What comes next?": bé cần nối "chim bay về" với buổi chiều tối), thêm chi tiết "về ngủ" (ngoại lệ một luật 4, Quyết định 21). Luật 7: brief ảnh ghi "một con đò nhỏ hoặc đàn chim bay in đen"; content-editor chưa mở ảnh trong gói, tester xem có chim không; không có chim thì câu nói điều ảnh không thấy, vẫn được vì câu q5 cần (Quyết định 40). Không chép ví dụ một, ba. Không nói Mặt Trời đi (q6). Câu chính sáu từ, `fact` tám từ (chữ in mười bốn). Từ ngoài: không. **SK-061 chờ Duy.**
image.brief: [ảnh] Hoàng hôn trên một dòng sông hay đầm nước lặng: Mặt Trời đỏ cam sát rặng tre hay chân trời, trời cam, đỏ, tím; một con đò nhỏ trên nước (ảnh đã chọn: sông Mê Kông, một con đò, không chim; câu chính và `fact` chỉ nói điều thấy trong hình); không người rõ mặt, không chữ; ảnh không chói. Ưu tiên cảnh Việt Nam. Ảnh ngang có khoảng trống (khung vuông ở Học, khung 4:3 câu q3, thẻ từ 2:1). Từ khoá tìm ảnh (EN): sunset river boat; orange sunset river birds; sunset lake silhouette
image.alt.en: An orange sky over a quiet river
image.alt.vi: Trời cam trên dòng sông lặng
examples.1.en: the sky turns orange and red
examples.1.vi: bầu trời chuyển cam, đỏ
examples.2.en: birds fly home
examples.2.vi: chim bay về tổ
examples.3.en: then the sky gets dark
examples.3.vi: rồi trời tối dần
> Hình gốc của chủ đề (câu q3, từ `sunset`; bài 4 w1). Không đặt cạnh `explore_sunrise`.
> [CẦN KIỂM] Trời có thể ửng cam, đỏ lúc hoàng hôn (không phải ngày nào cũng vậy; câu q3 nói "can").

#### group explore_lights
label.en: Lights on
label.vi: Lên đèn
color: gi_dong
sentence.en: After sunset, the streetlights come on.
sentence.vi: Mặt Trời lặn rồi, đèn đường bật sáng.
fact.en: The sky stays light a while after sunset.
fact.vi: Trời vẫn còn sáng một lúc sau khi Mặt Trời lặn.
> Đã kiểm E2 (nguồn đã dẫn) Sau khi Mặt Trời lặn (lúc chạng vạng), bầu trời còn sáng mờ một lúc rồi mới tối hẳn. Nguồn (đã mở 27/11): National Weather Service (Sioux Falls), "Twilight", https://www.weather.gov/fsd/twilight ("Evening civil twilight begins at sunset" · "…the atmosphere is partially illuminated by the sun, being neither totally dark or completely lit."); Hong Kong Observatory, "What is twilight?", https://www.hko.gov.hk/en/education/astronomy-and-time/astronomy/00408-what-is-twilight.html (chạng vạng dân sự: "there will be still ample light to make possible large scale operations, requiring outline only."). Khớp.
> Đổi 27/11 (chốt nguồn): bản trước "Soon after sunset, the sky turns deep blue." · "Mặt Trời vừa lặn, bầu trời chuyển xanh thẫm." chỉ đỡ một phần: không trang cơ quan nào mở được nói "deep blue" hay "blue hour" (chỉ có trang nhiếp ảnh, EarthSky, timeanddate; WMO Cloud Atlas chỉ tả bóng Trái Đất "dark blue−grey"). Câu mới là câu thay đã ghi sẵn, đỡ đủ bởi hai trích trên. Đảo vế so với câu thay ("After sunset, the sky stays light a while.") để không lặp ba chữ đầu "After sunset, the" của câu chính; VI cũng không mở đầu "Mặt Trời lặn rồi" như câu chính VI. Khớp ảnh (phố chạng vạng, trời còn xanh tím, đèn vàng): câu nói vì sao trời trong ảnh chưa tối. Không chép ví dụ ("families eat dinner together", "the first stars come out", "it is time to go home"); không nói đèn bật (đáp án câu q5, câu chính đã nói). Không chữ "night falls", "lights" của câu q5; "light" ở đây là tính từ (trời còn sáng). Không nói trời tối (q5). Câu chính sáu từ, `fact` tám từ (chữ in mười bốn). Từ ngoài: "while" (?). **SK-061 chờ Duy.**
image.brief: [ảnh] Một con phố nhỏ hay đường làng lúc chạng vạng, trời còn xanh tím, đèn đường vừa bật ánh vàng, vài cửa sổ nhà sáng đèn; không biển hiệu có chữ, không biển số xe, không người rõ mặt. Ảnh ngang có khoảng trống (khung vuông ở Học và kệ Chơi, thẻ ba lựa chọn 5:2 câu q2, q5; bài 5 kệ và câu q4; bài 6 w3). Từ khoá tìm ảnh (EN): streetlights dusk street; street lamps twilight village; dusk street lights blue hour
image.alt.en: Yellow lamps under a purple sky
image.alt.vi: Đèn vàng dưới trời tím
examples.1.en: families eat dinner together
examples.1.vi: cả nhà ăn cơm tối
examples.2.en: the first stars come out
examples.2.vi: những ngôi sao đầu tiên hiện ra
examples.3.en: it is time to go home
examples.3.vi: đến giờ về nhà
> Hình gốc của chủ đề (bảng Hình dùng chung ở `_topic.md`); chỗ dùng lại ở bài 5, 6 trỏ `explore_lights` ở bài `bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan`. `alt` không có chữ "evening", "sunset", "next" vì câu q5 có đáp án là ảnh này.

### new_words
id: 0708bb8b-3ba8-4b40-bdfa-85d46f3ef0b7
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: sunrise, sunset

## Chơi

> SK-080 đợt 1 (content-editor 29/11 chiều, nháp AI): ráp hình `arrange_board` `row` "Một ngày của Mặt Trời", đúng layout ghi chờ ở SK-071 bước 2. Ba ô: buổi sáng (bình minh có sương) → buổi trưa (nắng trưa) → chiều tối (đèn đường bật). Ba thẻ bé đặt, không ô mốc (bậc 2 của Explorer). App tự vẽ hai mũi tên, không nhãn mũi tên.
> **Lệch đề xuất SK-071 (ghi lý do):** đề xuất đặt sẵn ô buổi sáng và cho mỗi ô hai thẻ. SK-080 đợt 1 chấm mỗi ô đúng một thẻ, và đặt sẵn ô đầu thì chỉ còn hai thẻ bé đặt, dưới `arrange_card_count` Explorer (ba tới năm). Nên ba ô, ba thẻ, không ô mốc; ô đầu sáng trước (luật từng ô một), `start` mời bé tìm cảnh đầu ngày. Gà gáy, cửa sổ sáng đèn, nghỉ trưa (ba hình vẽ còn lại) không làm thẻ thừa (Explorer không thẻ nhiễu).
> Cả ba thẻ là hình vẽ giấy cắt của kệ cũ (cùng nét, một kiểu hình), không ảnh chụp hoàng hôn (SK-061 khuyến nghị 7, Quy ước hình số bảy). Brief gốc ba hình chuyển sang ba thẻ (khoá mới `arrange_*`); `tray_rooster`, `tray_windows`, `tray_noon_rest` bỏ (grep 29/11: không bài nào trỏ khoá khay bài 3; bài 5 có `tray_streetlights` riêng của bài đó).
> Chế độ từng ô một: sai thì thẻ nảy về, app tự đọc `feedback`; sai hai lần thì thẻ đúng sáng. Không nút Xong.
> Câu q4 (`order_sequence` buổi sáng, buổi trưa, chiều tối; ba hình vẽ khác cùng một ngôi nhà) hỏi cùng thứ tự: **cần PM xem** có đổi câu q4 khi mở lại Quiz không. *(PM chốt 29/11 tối mục 8: đổi; E2 đã đổi q4 sang `single_choice` "Which one comes just before noon?".)* Câu q2 (lựa chọn gà trống) trước dựa một phần vào món gà gáy ở kệ; nay dựa vào câu chính ô Sunrise và thẻ thưởng `sunrise_card` ("Roosters often crow before sunrise.", sau Quiz) cùng câu ví dụ từ `sunrise`: tester xem câu q2 còn đỡ được không.

### arrange
id: 0b99b487-dd19-43fd-9171-389ab6f4f56a
type: arrange_board
version: 1
layout: row
prompt.en: Put the day in order.
prompt.vi: Em xếp một ngày theo thứ tự nhé.
messages.start.en: Tap what comes first in the day.
messages.start.vi: Em chạm vào cảnh đến đầu tiên trong ngày.
messages.done.en: Morning, noon, then evening!
messages.done.vi: Buổi sáng, buổi trưa, rồi chiều tối!

#### slot arrange_s1
answer: arrange_sunrise

#### slot arrange_s2
answer: arrange_noon

#### slot arrange_s3
answer: arrange_streetlights

#### card arrange_sunrise
label.en: Sunrise
label.vi: Bình minh có sương
image.brief: [hình vẽ] Giấy cắt style E, cùng nét với hai thẻ kia của bảng (trước 29/11 là món kệ `tray_sunrise`): Mặt Trời vừa nhô sau rặng tre, trời hồng nhạt, sương trắng mỏng trên ruộng; không chữ. Khung vuông.
image.alt.en: A pink sky over the fields
image.alt.vi: Trời hồng trên cánh đồng
feedback.en: Look! The Sun is just coming up.
feedback.vi: Em nhìn kìa, Mặt Trời vừa nhô lên.

#### card arrange_noon
label.en: Noon sun
label.vi: Nắng trưa
image.brief: [hình vẽ] Giấy cắt style E, cùng nét với hai thẻ kia của bảng (trước 29/11 là món kệ `tray_noon`): đường làng giữa trưa nắng gắt, trời xanh trong; không bóng đổ, không người, không chữ. Khung vuông.
image.alt.en: A sunny path between fields
image.alt.vi: Lối đất giữa ruộng nắng gắt
feedback.en: Look! The sunshine is bright and strong.
feedback.vi: Em nhìn kìa, nắng sáng và gắt.

#### card arrange_streetlights
label.en: Streetlights
label.vi: Đèn đường
image.brief: [hình vẽ] Giấy cắt style E, cùng nét với hai thẻ kia của bảng (trước 29/11 là món kệ `tray_streetlights`): một con đường có hàng đèn đường vừa bật ánh vàng, trời xanh tím chạng vạng; không chữ, không biển hiệu. Khung vuông.
image.alt.en: Yellow lamps under a purple sky
image.alt.vi: Đèn vàng dưới trời tím
feedback.en: Look! The lamps are on. Is it dark?
feedback.vi: Em nhìn kìa, đèn đã bật. Trời tối chưa?
> Explorer không đọc chữ: thẻ chỉ có ảnh, `label` là tên app đọc sau khi chạm (ba nhãn đã có clip ở khay cũ; khoá mới thì sinh lại). `feedback` tả điều nhìn thấy trong hình, không nói ô nào, không chữ "move" (câu q6 `sun_stays_still`); dài nhất tám từ (hai câu). `prompt` năm từ, `start` bảy từ, `done` bốn từ. Chữ mới **cần clip** EN và VI: `prompt`, `start`, `done`, ba `feedback`.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 1, 2, 2, 2. Hai format: `true_false` (q1 Sai, q6 Đúng), `single_choice` (q2, q3, q4, q5; ba lựa chọn). SK-193 (22/12); các dòng mô tả hình phía dưới có chỗ là lịch sử.
> Loại hình: q1, q3, q6 một ảnh; q2, q5 ba **hình vẽ** (lượt 4: gà trống, đường làng trưa, đèn đường; cùng nội dung với hình kệ, đều đã gặp); q4 ba **hình vẽ** giấy cắt mới, cùng khung. Không câu nào trộn ảnh với hình vẽ.
> SK-071 (29/11): tới khi có bảng SK-080, bài không có Chơi, nên hình gà trống gáy (q2, q5) bé gặp lần đầu ở Quiz; đường làng trưa (ô Noon) và đèn đường (ô Lights on, bản ảnh chụp) bé đã gặp ở Học. Đáp án q2 (trưa), q5 (đèn) là hình quen, hình mới duy nhất là lựa chọn sai gà trống: vẫn đúng quy ước "đáp án không là ảnh mới duy nhất". Không đổi Quiz.

### q1
id: bec88acb-9187-44c2-8ece-4a7c71edd003
format: true_false
version: 2
dok: 1
> dựa trên ô Sunrise (`fact` "At sunrise, the grass is often wet.")
> SK-193 (22/12): đổi từ câu chép câu Học sang câu Sai về cỏ lúc bình minh.
prompt.en: At sunrise, grass often feels dry.
prompt.vi: Lúc bình minh, cỏ thường khô ráo.
image.brief: Dùng lại hình `explore_sunrise`. Từ khoá tìm ảnh (EN): misty sunrise rice field
image.alt.en: A pink sky over the fields
image.alt.vi: Trời hồng trên cánh đồng
answer: false
hint.en: Think of walking on grass early.
hint.vi: Em nghĩ lúc đi trên cỏ sáng sớm nhé.
explanation_correct.en: Early grass is often wet.
explanation_correct.vi: Cỏ sáng sớm thường ướt.
explanation_wrong.en: This is false. The grass is wet.
explanation_wrong.vi: Câu này sai. Cỏ thường ướt.
feedback_true.en: Little drops sit on the grass then.
feedback_true.vi: Lúc đó trên cỏ có những giọt nước.

### q2
id: b450e3e3-3710-428f-afb8-2b8f32150ac7
format: single_choice
version: 2
dok: 1
> dựa trên ô Noon ("At noon, the Sun is high up."; hình đường làng trưa nắng)
> version 2 (SK-163): nhãn lựa chọn đúng đổi "midday" → "noon" (K14); đáp án và điều hỏi giữ, hình giữ.
prompt.en: When is the Sun highest in the sky?
prompt.vi: Lúc nào Mặt Trời lên cao nhất?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Look for the brightest, sunniest picture.
hint.vi: Em tìm hình có nắng chói nhất nhé.
explanation_correct.en: Yes! At noon, the sunshine is strong.
explanation_correct.vi: Đúng rồi! Buổi trưa, nắng rất gắt.
explanation_wrong.en: The answer is noon. The Sun is high.
explanation_wrong.vi: Đáp án là buổi trưa. Mặt Trời lên cao.
> DOK 1: nhớ lại ô Noon. Ba hình vẽ khác hẳn nhau: gà trống, đường làng chói nắng, phố lên đèn. Không có ảnh bình minh hay hoàng hôn trong câu.

#### option q2_rooster
correct: false
feedback.en: Roosters crow when the Sun comes up.
feedback.vi: Gà trống gáy lúc Mặt Trời mọc.
label.en: early morning
label.vi: sáng sớm
image.brief: [hình vẽ] Giấy cắt style E, bản khung 5:2 riêng cho câu này (lượt 3), cùng nét với hai lựa chọn kia: gà trống trên hàng rào tre ngửa cổ gáy, nền sáng sớm hồng nhạt; không chữ.
image.alt.en: A rooster crowing
image.alt.vi: Con gà trống đang gáy

#### option q2_noon
correct: true
label.en: noon
label.vi: buổi trưa
image.brief: [hình vẽ] Giấy cắt style E, bản khung 5:2 riêng cho câu này, cùng nét với hai lựa chọn kia: đường làng giữa trưa nắng gắt, trời xanh trong; không bóng đổ, không người, không chữ.
image.alt.en: A sunny path between fields
image.alt.vi: Lối đất giữa ruộng nắng gắt

#### option q2_lights
correct: false
feedback.en: Streetlights come on after sunset.
feedback.vi: Đèn đường bật sau khi Mặt Trời lặn.
label.en: evening
label.vi: chiều tối
image.brief: [hình vẽ] Giấy cắt style E, bản khung 5:2 riêng cho câu này, cùng nét với hai lựa chọn kia: con đường có hàng đèn đường vừa bật, trời xanh tím chạng vạng; không chữ.
image.alt.en: Yellow lamps under a purple sky
image.alt.vi: Đèn vàng dưới trời tím

### q3
id: ac7f41af-3f4c-46d5-9f96-6e4349f45c86
format: single_choice
version: 2
dok: 1
> dựa trên ô Sunset (câu chính "In the evening, the Sun sets.")
> SK-193 (22/12): đổi từ `true_false` sang ba hình.
prompt.en: Which sky shows sunset?
prompt.vi: Bầu trời nào là lúc hoàng hôn?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of the Sun going down.
hint.vi: Em nghĩ lúc Mặt Trời xuống thấp nhé.
explanation_correct.en: Yes! The Sun sets and colours glow.
explanation_correct.vi: Đúng rồi! Mặt Trời lặn, trời lên màu.
explanation_wrong.en: The answer is the orange sky.
explanation_wrong.vi: Đáp án là bầu trời màu cam.

#### option q3_noon
correct: false
feedback.en: This blue sky is at noon.
feedback.vi: Trời xanh này là lúc trưa.
label.en: blue sky
label.vi: trời xanh
image.brief: Dùng lại hình `q4_noon`. Từ khoá tìm ảnh (EN): noon sky village
image.alt.en: A blue sky over a house
image.alt.vi: Trời xanh trên mái nhà

#### option q3_sunset
correct: true
label.en: orange sky
label.vi: trời màu cam
image.brief: Dùng lại hình `explore_sunset`. Từ khoá tìm ảnh (EN): sunset river boat
image.alt.en: A glowing evening over a river
image.alt.vi: Chiều rực trên dòng sông

#### option q3_night
correct: false
feedback.en: This sky is already very dark.
feedback.vi: Trời này đã tối hẳn rồi.
label.en: dark sky
label.vi: trời tối
image.brief: Dùng lại hình `explore_starry` ở bài `bau-troi-ngay-va-dem/cac-vi-sao`. Từ khoá tìm ảnh (EN): starry night meadow
image.alt.en: A night full of dots
image.alt.vi: Đêm đầy những chấm sáng

### q4
id: 17e4a3c0-ea25-49e0-87d5-0c58945a5bf0
format: single_choice
version: 1
dok: 2
> dựa trên ô Sunrise ("In the morning…") và ô Noon (thứ tự sáng rồi trưa)
prompt.en: Which one comes just before noon?
prompt.vi: Lúc nào đến ngay trước buổi trưa?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what you do after waking up.
hint.vi: Em nghĩ tới lúc em vừa thức dậy nhé.
explanation_correct.en: Yes! Morning comes first, then noon.
explanation_correct.vi: Đúng rồi! Buổi sáng đến trước, rồi tới buổi trưa.
explanation_wrong.en: The answer is morning. It comes before noon.
explanation_wrong.vi: Đáp án là buổi sáng. Buổi sáng đến trước buổi trưa.
> **E2 29/11 tối (PM chốt sau E1 mục 8; tester SK-071 E1e mục 6):** câu cũ `order_sequence` "Start with the morning. Put them in order." (sáng → trưa → chiều tối) lặp đúng bảng ráp `row` ngay trước Quiz, nên đổi sang `single_choice` cùng vai (ô q4, DOK 2, ý thứ tự trong ngày). Giữ ba hình vẽ của câu cũ làm ba lựa chọn (khoá giữ); đáp án là buổi sáng, đặt ở chỗ hai trong file. Câu thay, giữ `id` cũ của ô (gắn lại 29/11 đêm), cần `tts` `prompt`, `hint`, giải thích, `feedback` hai lựa chọn sai (nhãn ba lựa chọn giữ chữ cũ).
> DOK 2: bé suy thứ tự quanh một mốc (buổi trưa) mà không xếp lại cả dãy như bảng ráp. Không trùng câu q2 (lúc Mặt Trời cao nhất, đáp án trưa) và q5 (sau khi thuyền về bến, đáp án lên đèn). Ba hình vẽ cùng ngôi nhà, mỗi hình có dấu hiệu đời sống (gà gáy; nón lá phơi hiên lúc trưa; cửa sổ sáng đèn, chim bay về).

#### option q4_evening
correct: false
feedback.en: Evening comes after noon, at the end.
feedback.vi: Chiều tối đến sau buổi trưa, cuối ngày.
label.en: evening
label.vi: chiều tối
image.brief: [hình vẽ] Giấy cắt style E, cùng ngôi nhà mái ngói, cây cau, rặng tre, cánh đồng như `explore_day` bài 2: Mặt Trời tròn đỏ cam đã khuất một nửa sau rặng tre ở mép phải, trời cam ở thấp chuyển tím ở cao, cửa sổ sáng đèn vàng, một đàn chim nhỏ bay về phía rặng tre. Không người, không chữ, không bóng đổ. Khung 5:2 (từ E2 29/11 tối: lựa chọn `single_choice`; trước là thẻ `order_sequence` vuông). Cùng nét, cùng bảng màu với `q4_morning`, `q4_noon`.
image.alt.en: Orange sky and lit windows
image.alt.vi: Trời cam và cửa sổ sáng đèn

#### option q4_morning
correct: true
label.en: morning
label.vi: buổi sáng
image.brief: [hình vẽ] Giấy cắt style E, cùng ngôi nhà, cảnh như `q4_evening`: Mặt Trời tròn vàng nhạt vừa nhô một nửa lên sau rặng tre ở mép trái, trời hồng nhạt chuyển xanh nhạt, sương mỏng trắng trên ruộng, một con gà trống đứng trên hàng rào ngửa cổ gáy; cửa sổ không sáng đèn. Không người, không chữ, không bóng đổ. Khung 5:2 (từ E2 29/11 tối).
image.alt.en: Pink sky and a crowing rooster
image.alt.vi: Trời hồng và gà trống đang gáy

#### option q4_noon
correct: false
feedback.en: This is noon. Look for an earlier time.
feedback.vi: Đây là buổi trưa. Em tìm lúc sớm hơn nhé.
label.en: noon
label.vi: buổi trưa
image.brief: [hình vẽ] Giấy cắt style E, cùng ngôi nhà, cảnh như `q4_evening`: Mặt Trời tròn vàng đậm ở chính giữa phía trên khung, trời xanh đậm, cánh đồng và sân sáng rực, một chiếc nón lá treo ở hiên; không gà, không chim, cửa sổ không sáng đèn. Không người, không chữ, không bóng đổ. Khung 5:2 (từ E2 29/11 tối).
image.alt.en: Blue sky and a hat on the porch
image.alt.vi: Trời xanh và nón lá treo hiên

### q5
id: 9aacd7a6-6ac6-404b-be1d-301e382a3d4d
format: single_choice
version: 2
dok: 2
> dựa trên ô Sunset (`fact` "A boat goes home as the Sun sets."; hình chiếc đò trên sông) và ô Lights on (câu chính "the streetlights come on")
> version 2 (SK-163): nhãn lựa chọn "midday sun" → "noon sun" (K14); đáp án giữ, hình giữ. Vòng 2 (Z2): prompt "Birds fly home." → "A boat goes home." theo `fact` ô Sunset đã đổi (K3); đáp án (lên đèn) và thứ tự "chiều tối rồi đến lên đèn" không đổi. **Không bump thêm** vì câu đã bump 2 ở vòng 1 (HEAD là 1).
prompt.en: A boat goes home. What comes next?
prompt.vi: Chiếc thuyền về bến. Tiếp theo là gì?
image.brief: Dùng lại hình `w1` ở bài `goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha`. Từ khoá tìm ảnh (EN): village garden bamboo fence grass
image.alt.en: A bamboo fence in a garden
image.alt.vi: Hàng rào tre trước khu vườn
hint.en: Think of what happens as it gets dark.
hint.vi: Em nghĩ xem trời tối dần thì có gì nhé.
explanation_correct.en: Yes! The lights come on as night falls.
explanation_correct.vi: Đúng rồi! Trời tối dần, đèn bật sáng.
explanation_wrong.en: The answer is the lights. Night is coming.
explanation_wrong.vi: Đáp án là phố lên đèn. Đêm sắp đến.
> DOK 2: suy ra việc kế tiếp theo thứ tự trong ngày (thuyền về bến ở ô Sunset → lên đèn ở ô Lights on). Cùng ba hình vẽ với câu q2, đáp án khác; ba hình đều đã gặp.

#### option q5_rooster
correct: false
feedback.en: Roosters crow early in the morning.
feedback.vi: Gà trống gáy lúc sáng sớm.
label.en: rooster crowing
label.vi: gà trống gáy
image.brief: [hình vẽ] Giấy cắt style E, cùng hình với lựa chọn gà trống của câu q2 (bản 5:2): gà trống trên hàng rào tre ngửa cổ gáy, nền sáng sớm hồng nhạt; không chữ.
image.alt.en: A rooster crowing
image.alt.vi: Con gà trống đang gáy

#### option q5_noon
correct: false
feedback.en: Noon comes before the boat goes home.
feedback.vi: Buổi trưa đến trước lúc thuyền về bến.
label.en: noon sun
label.vi: nắng trưa
image.brief: [hình vẽ] Giấy cắt style E, cùng hình với lựa chọn buổi trưa của câu q2 (bản 5:2): đường làng giữa trưa nắng gắt, trời xanh trong; không bóng đổ, không người, không chữ.
image.alt.en: A sunny path between fields
image.alt.vi: Lối đất giữa ruộng nắng gắt

#### option q5_lights
correct: true
label.en: lights coming on
label.vi: phố lên đèn
image.brief: [hình vẽ] Giấy cắt style E, cùng hình với lựa chọn chiều tối của câu q2 (bản 5:2): con đường có hàng đèn đường vừa bật, trời xanh tím chạng vạng; không chữ.
image.alt.en: Yellow lamps under a purple sky
image.alt.vi: Đèn vàng dưới trời tím

### q6
id: 4b012468-6b0a-4c80-ad55-8f81404c0904
format: true_false
version: 2
dok: 2
misconception: sun_stays_still
> dựa trên ô Sunrise, Noon, Sunset (ba câu chính: mọc, lên cao, lặn)
> SK-193 (22/12): đổi "all day" (chữ lộ) sang câu Đúng, nói điều mình thấy, không nói Mặt Trời tự đi. Các dòng `>` cũ là lịch sử.
prompt.en: By day, the Sun looks low, then high.
prompt.vi: Trong ngày, Mặt Trời trông lúc thấp, lúc cao.
image.brief: Dùng lại hình `explore_sunrise`. Từ khoá tìm ảnh (EN): misty sunrise rice field
image.alt.en: A pink sky over the fields
image.alt.vi: Trời hồng trên cánh đồng
answer: true
hint.en: Think of the Sun at noon.
hint.vi: Em nhớ lại Mặt Trời lúc buổi trưa nhé.
explanation_correct.en: Yes! Low, then high, then low again.
explanation_correct.vi: Đúng rồi! Thấp, rồi cao, rồi lại thấp.
explanation_wrong.en: This is true. Noon Sun looks high.
explanation_wrong.vi: Câu này đúng. Trưa đến, Mặt Trời trên cao.
feedback_false.en: This Sun is low now. Wait until noon.
feedback_false.vi: Mặt Trời đang thấp. Trưa nó trông cao hơn.
> Câu misconception (`sun_stays_still`), bằng hình, DOK 2: bé chưa để ý Mặt Trời ở chỗ khác nhau trong ngày sẽ chạm ngón cái lên. Câu chỉ kiểm một việc. Hình bình minh (Mặt Trời thấp) là đúng vật được nói tới; `feedback_true` chỉ vào điều thấy trong hình. `explanation_correct` là đúng câu `correction` ở `_topic.md`.
> Lời "rises, climbs high, sets" · "mọc, lên cao, lặn" là cách nói thường ngày (SK-061 khuyến nghị 2), không nói Mặt Trời hay Trái Đất chuyển động.
> [CẦN KIỂM] Quan niệm `sun_stays_still` (mục Misconceptions ở `_topic.md`).

## Từ vựng

### sunrise
id: 9531b412-c0d5-47b7-9e23-04e37b755602
tier: core
term.en: sunrise
term.vi: Mặt Trời mọc
example.en: Roosters crow at sunrise.
example.vi: Gà trống gáy lúc Mặt Trời mọc.
image.brief: Dùng lại hình `explore_sunrise`. Từ khoá tìm ảnh (EN): misty sunrise rice field
image.alt.en: A pink sky over the fields
image.alt.vi: Trời hồng trên cánh đồng

### sunset
id: 99c63aea-ac68-4af7-8840-f0b13b3282f1
tier: core
term.en: sunset
term.vi: Mặt Trời lặn
example.en: We walk home at sunset.
example.vi: Mình đi bộ về nhà lúc Mặt Trời lặn.
image.brief: Dùng lại hình `explore_sunset`. Từ khoá tìm ảnh (EN): sunset river boat
image.alt.en: An orange sky over a quiet river
image.alt.vi: Trời cam trên dòng sông lặng

### morning
id: d74f65d2-e40e-4cf1-bde4-3ae769c51e22
tier: extra
term.en: morning
term.vi: buổi sáng
example.en: I eat breakfast in the morning.
example.vi: Em ăn sáng vào buổi sáng.
image.brief: Dùng lại hình `w1` ở bài `discoverer/nao-bo-va-giac-quan/nao-dieu-khien-co-the`. Từ khoá tìm ảnh (EN): rooster crowing farm yard
image.alt.en: A rooster crowing
image.alt.vi: Con gà trống đang gáy

### evening
id: a8c8a89e-a791-4200-a84a-f2f4b8e7e723
tier: extra
term.en: evening
term.vi: chiều tối
example.en: The streetlights glow in the evening.
example.vi: Chiều tối, đèn đường toả sáng.
image.brief: Dùng lại hình `explore_lights`. Từ khoá tìm ảnh (EN): streetlights dusk street
image.alt.en: Yellow lamps under a purple sky
image.alt.vi: Đèn vàng dưới trời tím

## Thưởng

### sunrise_card
id: 4295feef-6d69-4aaa-8eae-4202392c4020
set: sky
rarity: common
name.en: Sunrise
name.vi: Bình minh
tag.en: A new day begins
tag.vi: Một ngày mới bắt đầu
fact.en: Roosters often crow before sunrise.
fact.vi: Gà trống thường gáy trước khi Mặt Trời mọc.
image.brief: [hình vẽ] Giấy cắt style E: Mặt Trời vừa nhô nửa sau rặng tre, trời xanh nhạt có dải hồng, sương trắng trên ruộng lúa, gà trống đang gáy, bác nông dân đội nón lá vác cuốc ra đồng, nhìn từ phía sau. Khung vuông.
image.alt.en: A farmer walking to the fields at sunrise
image.alt.vi: Bác nông dân ra đồng lúc bình minh
> Hình vẽ (designer 20/11, sau chạy thử): ảnh vịnh cũ trông như hoàng hôn. Thẻ không đứng cạnh ảnh hoàng hôn trong câu nào.
> [CẦN KIỂM] Gà trống thường gáy trước khi Mặt Trời mọc (gáy cả lúc khác trong ngày).

## Ghi chú cho hoạ sĩ

- **SK-193 (22/12):** đổi hình ở q3, đều dùng ảnh có sẵn. Các ghi chú và số đếm ảnh bên dưới có từ trước SK-193.
- **Loại hình:** ba hình vẽ giấy cắt `q4_morning`, `q4_noon`, `q4_evening` (mục `own`, `method: "drawn"`, credit "Science Kids"), cùng ngôi nhà và cảnh với `explore_day`, `explore_night` bài 2, cùng nét, cùng bảng màu. Từ lượt 4 (designer 20/11) thêm hình vẽ: ô Học `explore_noon`, cả sáu món kệ, ba lựa chọn câu q2 (bản 5:2) và ba lựa chọn câu q5 (cùng hình q2). Thẻ thưởng `sunrise_card` cũng là hình vẽ (20/11). Còn ảnh chụp: `explore_sunrise`, `explore_sunset`, `explore_lights`, thẻ từ `morning`.
- **Bình minh và hoàng hôn:** hai ảnh `explore_sunrise` (ruộng có sương) và `explore_sunset` (sông có đò) phải có dấu hiệu riêng ngoài màu trời; không bao giờ cùng một câu, một kệ. Kệ Chơi chỉ có bình minh.
- **Mặt Trời:** không chói giữa khung; ảnh trưa để Mặt Trời ngoài khung. Không bóng đổ dài trong ảnh trưa; không bóng đổ trong hình vẽ.
- **Một câu, một kệ, một loại hình:** kệ sáu hình vẽ; câu q2, q5 ba hình vẽ; câu q4 ba hình vẽ; câu w1 hai hình vẽ giấy cắt; câu w2 hai hình dùng lại từ *Cơ thể của em* (gốc là hình vẽ gần thực tế của Discoverer, nền kem trơn, khác nét giấy cắt; tester n6), không trộn với ảnh chụp.
- **Ảnh chụp mới (ba):** `explore_sunrise`, `explore_sunset`, `explore_lights`; `sunrise_card` là hình vẽ. `explore_noon`, `tray_windows`, `tray_noon_rest` và các món kệ từ lượt 4 là hình vẽ. Giữ đúng key và `alt` các hình gốc.
- **Dùng lại:** `co-the-cua-em/nam-giac-quan-cua-em` `tray_rooster`, `explore_see`, `explore_hear`; bài 2 `explore_day`, `explore_night`; hàng rào tre.
- **Màu:** Học: Sunrise `vang_hoe`, Noon `do_son`, Sunset `cham`, Lights on `gi_dong`. Chơi: bảng `arrange_board` không dùng màu nhóm.
- **Chơi `arrange_board` (SK-080, 29/11):** ba thẻ hình vẽ giấy cắt (đã vẽ ở lượt 4, 20/11), crop vuông 1:1 (khung `arrange_card`): bình minh có sương, nắng trưa, đèn đường bật. Designer chuyển ba mục ảnh `tray.tray_sunrise`, `tray.tray_noon`, `tray.tray_streetlights` sang khoá ba thẻ `arrange_sunrise`, `arrange_noon`, `arrange_streetlights` (dev xác nhận dạng khoá thẻ `arrange_board` trong file chọn ảnh); ba hình `tray_rooster`, `tray_windows`, `tray_noon_rest` không còn dùng. Không ảnh mới, không nền.

## Ghi chú cho dev

- **Block và format:** Học `explore_groups` bốn nhóm + `word_list` (sunrise, sunset). Chơi (SK-080, 29/11) `arrange_board` (`arrange`), `layout: row`, ba ô, ba thẻ bé đặt, không `fixed`; Explorer `one_slot_at_a_time`; `thinking_tool: sequence` ở frontmatter. Khởi động `single_choice` hai lựa chọn (w1, w2). Quiz `true_false` (q1 Đúng, q3 Đúng, q6 Sai), `single_choice` (q2, q4, q5; ba lựa chọn; q4 đổi từ `order_sequence` ở E2 29/11 tối, đáp án `q4_morning`, giữ `id` cũ). DOK 1, 1, 1, 2, 2, 2. Câu có `misconception`: q6 (`sun_stays_still`).
- **Màn Chơi, ví dụ để kiểm (SK-080, từng ô một):** ô một sáng; chạm Đèn đường bật → nảy về, đọc "Look! The lamps are on. Is it dark?"; chạm Bình minh có sương → vào ô một, ô hai sáng; chạm Nắng trưa → vào ô hai; chạm Đèn đường bật → vào ô ba → đọc `done`, mũi tên sang Quiz.
- **Khởi động trỏ:** w1 → bài 2 của chủ đề này; w2 → `co-the-cua-em/nam-giac-quan-cua-em` (đã có id).
- **Hình vẽ:** ba mục `own` trong `content/images/explorer/bau-troi-ngay-va-dem/mat-troi-moc-mat-troi-lan.json`.
- **Từ EN có thể ngoài Starters/Movers:** sunrise, sunset, noon, midday, misty, blazing, streetlights, crow, glow. Nghe thử giọng VI đọc "chang chang", "ửng cam", "chạng vạng".
