---
id: 2b319744-2a0f-41e8-9c00-97af95098a9e
topic: da-va-dat
slug: cac-loai-dat-o-viet-nam
order: 9
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Different types of soils
vi: Các loại đất: cát, sét, phù sa, đất đỏ
> Khớp từng chữ SK-062 bảng 1c, bài 9. SK-063 bảng B: tên VI bỏ "ở Việt Nam" (G2); tên EN giữ. Slug, tên file giữ (`cac-loai-dat-o-viet-nam`), vì `recall_from`, file chọn ảnh và tiến độ của bé dựa vào slug (SK-062 Quyết định 4). [Nghe thử] tên VI có dấu hai chấm và dấu phẩy.

## Mục tiêu
en: I can compare different kinds of soil.
vi: Em so sánh được các loại đất khác nhau.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Soạn ở SK-039 (11/11/2026); **sửa ở SK-063 bảng B (22/11/2026)**: tên, Mục tiêu bỏ "Việt Nam" (G2); ý chính bỏ "trồng lúa", "hợp để trồng cà phê" (công dụng); thêm ví dụ thế giới (G5): đất cát sa mạc, đất đen đồng cỏ, phù sa sông Nin, đất đỏ ở Bra-xin, Ấn Độ. Phù sa đồng bằng sông Cửu Long, sông Hồng và đất đỏ ba-dan Tây Nguyên giữ làm ví dụ, đứng cạnh ví dụ thế giới.
> Oak lesson 12 (`different-types-of-soils-non-statutory`). Bốn loại đất của Oak (đất cát, đất bùn, đất sét, đất thịt): đất cát, đất sét ở ô một (ý chính một); phù sa (gần với đất bùn của Oak) ở ô hai; đất thịt là từ đọc thêm. Bài sửa `all_soil_is_same` ở ý chính ba, bốn ô Học, kệ Chơi và câu q6 (gắn key, Na nói đúng). Nối *Bề mặt Trái Đất* bài 4 (đất đỏ từ đá núi lửa) ở câu w3 và ô Đất đỏ, không dạy lại núi lửa.

## Ý chính
1.en: Sandy soil has big grains. Clay soil has tiny grains.
1.vi: Đất cát có hạt to. Đất sét có hạt rất nhỏ.
2.en: Rivers make alluvial soil. Old lava rock makes red soil.
2.vi: Sông bồi nên đất phù sa. Đá dung nham xưa tạo nên đất đỏ.
3.en: Each kind of soil has its own colour and grains.
3.vi: Mỗi loại đất có màu và cỡ hạt riêng.
> SK-063: ý một, hai viết lại (bỏ "để trồng lúa", "hợp để trồng cà phê"); ý ba là ý một cũ, viết thành câu khái quát. Ba ý đi từ điều sờ được (hạt to, hạt nhỏ), tới hai loại đất có nguồn gốc rõ (sông bồi, đá núi lửa), tới điều rút ra (đất nào cũng có màu, cỡ hạt riêng).
> [CẦN KIỂM] Đất phù sa ở các đồng bằng sông lớn (sông Nin, sông Mê Kông, sông Hồng); đất đỏ ba-dan hình thành từ đá ba-dan phong hoá (Tây Nguyên; một số vùng ở Bra-xin, Ấn Độ); đất cát ở sa mạc và ven biển; đất đen ở các đồng cỏ lớn. "Ba-dan" hay "bazan" (bảng Tên gọi).

## Khởi động

> Ba câu, DOK 1 (bảng Khởi động mới ở `_topic.md`; không đổi ở SK-063):
> - w1 ôn bài tám (hôm trước): thứ gì chìm xuống đáy lọ.
> - w2 ôn bài tám: đất không chỉ có mảnh đá (Sai).
> - w3 ôn *Bề mặt Trái Đất* bài 4 *Núi lửa* (rất xa, hơn một tháng trước): đất đỏ có từ đá núi lửa xưa. Gợi ý đủ để bé chưa học chủ đề đó vẫn làm được.

### w1
id: cf305d70-71bb-4653-93b5-bd99316744f8
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-va-dat/dat-gom-nhung-gi
prompt.en: In a jar of water, what sinks to the bottom?
prompt.vi: Trong lọ nước, thứ gì chìm xuống đáy?
image.brief: Dùng lại hình `prediction` ở bài `da-va-dat/dat-gom-nhung-gi`.
image.alt.en: A jar of muddy water, just shaken
image.alt.vi: Lọ nước đục vừa lắc xong
hint.en: Remember the Jar test picture in the last lesson.
hint.vi: Em nhớ lại ô Lọ đất lắng ở bài trước nhé.
explanation_correct.en: The heaviest bits always settle at the bottom first.
explanation_correct.vi: Hạt nặng luôn lắng xuống đáy trước tiên.
explanation_wrong.en: Small stones are heavy, so they sink first.
explanation_wrong.vi: Sỏi nhỏ nặng nên chìm xuống trước.
> Bài tám dạy ý này ở ô Lọ đất lắng và câu q4. Hình câu hỏi là lọ vừa lắc, chưa thấy lớp (hình `explore_jar` vẽ sỏi dưới đáy, tức là cho thấy đáp án).

#### option w1_clay
correct: false
feedback.en: Clay bits are tiny, so they settle slowly.
feedback.vi: Hạt sét rất nhỏ nên lắng rất chậm.
label.en: clay
label.vi: đất sét
image.brief: Dùng lại hình `clay` ở bài `da-va-dat/dat-gom-nhung-gi`. Từ khoá tìm ảnh (EN): lump of wet clay soil
image.alt.en: A lump of soft clay
image.alt.vi: Một khối đất sét dẻo

#### option w1_stones
correct: true
label.en: small stones
label.vi: sỏi nhỏ
image.brief: Dùng lại hình `tray_stones` ở bài `da-va-dat/dat-gom-nhung-gi`. Từ khoá tìm ảnh (EN): small gravel stones pile close up
image.alt.en: A small pile of little stones
image.alt.vi: Một đống sỏi nhỏ

#### option w1_leaves
correct: false
feedback.en: Rotting leaves are light and float on top.
feedback.vi: Lá mục nhẹ, nổi lên trên mặt nước.
label.en: rotting leaves
label.vi: lá mục
image.brief: Dùng lại hình `tray_rotting_leaves` ở bài `da-va-dat/dat-gom-nhung-gi`. Từ khoá tìm ảnh (EN): rotting leaves on soil close up
image.alt.en: A pile of rotting leaves
image.alt.vi: Một nắm lá mục

### w2
id: f794b043-3c5c-4c8b-a141-d04218987563
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-va-dat/dat-gom-nhung-gi
prompt.en: Soil is made only of tiny bits of rock.
prompt.vi: Đất chỉ gồm những mảnh đá rất nhỏ.
image.brief: Dùng lại hình `soil` ở bài `da-va-dat/dat-gom-nhung-gi`. Từ khoá tìm ảnh (EN): hand holding garden soil
image.alt.en: Garden soil in a hand
image.alt.vi: Nắm đất vườn trong lòng bàn tay
answer: false
hint.en: Remember everything that was in the jar.
hint.vi: Em nhớ lại mọi thứ có trong lọ đất lắng nhé.
explanation_correct.en: Soil also has organic matter, air and water.
explanation_correct.vi: Đất còn có chất hữu cơ, không khí và nước.
explanation_wrong.en: Soil has rock bits, organic matter, air and water.
explanation_wrong.vi: Đất có mảnh đá, chất hữu cơ, không khí và nước.
feedback_true.en: In the jar, bits of leaf floated on top.
feedback_true.vi: Trong lọ, vụn lá còn nổi lên trên.
> Câu `true_false` dùng đúng chữ EN ở bảng Khởi động và bảng Đúng/Sai (Sai). Gợi ý không gọi tên ô Chất hữu cơ (đó là phản ví dụ).

### w3
id: caf32cf8-3aa4-4cd3-a837-36b9a29eb06b
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: be-mat-trai-dat/nui-lua
prompt.en: Which soil comes from old volcano rock?
prompt.vi: Loại đất nào có từ đá núi lửa xưa?
image.brief: Dùng lại hình `q1` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): volcano cone quiet landscape
image.alt.en: A quiet volcano
image.alt.vi: Núi lửa đang yên lặng
hint.en: Remember the volcano lesson about Earth.
hint.vi: Em nhớ lại bài Núi lửa nhé.
explanation_correct.en: Old lava rock slowly crumbled into this red soil.
explanation_correct.vi: Đá dung nham xưa vỡ vụn dần thành đất đỏ.
explanation_wrong.en: Red soil formed from old volcano rock.
explanation_wrong.vi: Đất đỏ có từ đá núi lửa xưa.
> Ôn món ví dụ "red soil from lava rock" · "đất đỏ ba-dan từ đá dung nham" của ô "Núi lửa đã tắt" (trước 22/11 là "Ở Việt Nam") bài *Núi lửa*. Hình câu hỏi là núi lửa đang yên lặng, không thấy đất đỏ. Ba lựa chọn là ba ảnh mặt đất chụp gần; nhãn "rice field soil" · "đất ruộng lúa" giữ như bảng Khởi động.
> [CẦN KIỂM] Đất đỏ ba-dan do đá dung nham núi lửa thời xưa nguội lại rồi phong hoá mà thành.

#### option w3_sandy
correct: false
feedback.en: Sandy soil forms from sand by the sea.
feedback.vi: Đất cát có từ cát ven biển.
label.en: sandy soil
label.vi: đất cát
image.brief: Dùng lại hình `sandy_soil`. Từ khoá tìm ảnh (EN): sandy soil close up coast grains
image.alt.en: Pale soil with big grains
image.alt.vi: Đất nhạt màu, hạt to
> `alt` tả màu và hạt, không gọi tên loại đất (giống hai lựa chọn kia).

#### option w3_rice
correct: false
feedback.en: Rice field soil is silt left by rivers.
feedback.vi: Đất ruộng lúa là bùn mịn do sông bồi.
label.en: rice field soil
label.vi: đất ruộng lúa
image.brief: Dùng lại hình `alluvial_soil`. Từ khoá tìm ảnh (EN): alluvial soil field close up Mekong Delta
image.alt.en: Soft grey-brown soil in a field
image.alt.vi: Đất nâu xám mềm trên ruộng

#### option w3_red
correct: true
label.en: red soil
label.vi: đất đỏ
image.brief: Dùng lại hình `tray_red_soil` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): red soil field Vietnam basalt
image.alt.en: A deep red field
image.alt.vi: Mặt ruộng màu đỏ sẫm
> `alt` sửa so với gốc ("Red soil in a field" · "Đất đỏ trên ruộng") để ba lựa chọn cùng cách tả (màu, hạt).

## Học

> Bốn ô (SK-063): đất cát và đất sét (ý chính một); đất phù sa; đất đỏ (ý chính hai); đất đen ở đồng cỏ (ví dụ thế giới, G5; cùng ý chính ba). Mỗi ô có ví dụ ở nhiều nơi trên thế giới; ví dụ Việt Nam đứng cạnh, không đứng một mình.
> Ô Đất cát và đất sét không nói "mau khô", "nước chảy qua nhanh": câu q6 để bé tự suy ra từ "khe hở rộng" (bài tám: nước đi vào khe hở), bài mười một tự tìm ra tốc độ nước thấm.
> SK-063: bỏ ô "Feel and look" · "Sờ và nhìn" (ý "đất cát sờ thấy ráp" chuyển vào ô một). Câu an toàn "đeo găng tay, rửa tay" bỏ khỏi ô Học (G3; mục An toàn ở `_topic.md` vẫn giữ cho bố mẹ, bài tám, mười một đã có).
> Không dùng bản đồ đất (`_topic.md`, Quy ước hình mục bảy): vùng đất nói bằng ảnh cảnh và tên vùng.

### explore
id: 16f70e62-dc55-46a7-94c3-b6032533a2bc
type: explore_groups
version: 2
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_sandy
label.en: Sand and clay
label.vi: Cát và sét
color: vang_hoe
sentence.en: Sandy soil has big grains. Clay soil has tiny grains.
sentence.vi: Đất cát có hạt to. Đất sét có hạt rất nhỏ.
image.brief: [sơ đồ ghép ảnh] Hai hình vẽ đặt cạnh nhau trên nền kem, cùng cỡ: bên trái là nắm đất vàng nhạt hạt to `q4_pale`, bên phải là khối đất sét dẻo `clay` ở bài `da-va-dat/dat-gom-nhung-gi`; không có chữ, không có mũi tên.
image.alt.en: Pale sandy soil next to a lump of clay
image.alt.vi: Đất cát nhạt màu bên cạnh khối đất sét
examples.1.en: sand: big grains, wide gaps
examples.1.vi: đất cát: hạt to, khe hở rộng
examples.2.en: sand feels rough
examples.2.vi: đất cát sờ thấy ráp
examples.3.en: wet clay feels smooth and sticky
examples.3.vi: đất sét ướt sờ thấy mịn và dính
examples.4.en: sandy soil in deserts and on coasts
examples.4.vi: đất cát ở sa mạc và ven biển
> SK-063: ô đổi từ "Sandy soil" · "Đất cát" (ảnh `sandy_soil`) sang "Sand and clay" · "Cát và sét" (tên bài có "sét"); giữ key. Ảnh `sandy_soil` vẫn là hình gốc của từ `sandy_soil` và lựa chọn câu w3. Ví dụ bốn thay ví dụ "ven biển miền Trung" (G5); rừng phi lao ven biển Việt Nam còn ở kệ Chơi. [Nghe thử] ví dụ một, ba có dấu hai chấm, dấu phẩy.
> [CẦN KIỂM] Hạt cát to, khe hở lớn; hạt sét rất nhỏ, ướt thì dính; đất cát ở sa mạc và ven biển.

#### group explore_alluvial
label.en: Alluvial soil
label.vi: Đất phù sa
color: cham
sentence.en: Silt left by rivers makes soft alluvial soil.
sentence.vi: Bùn mịn do sông bồi lại tạo nên đất phù sa mềm.
image.brief: Dùng lại hình `explore_erosion` ở bài `da-va-dat/da-bi-bao-mon-theo-thoi-gian`. Từ khoá tìm ảnh (EN): muddy river eroded riverbank
image.alt.en: A river with a worn bank
image.alt.vi: Dòng sông có bờ bị lở
examples.1.en: along the Nile in Egypt
examples.1.vi: dọc sông Nin ở Ai Cập
examples.2.en: in the Mekong and Red River deltas
examples.2.vi: ở đồng bằng sông Cửu Long, sông Hồng
examples.3.en: grey-brown, with fine grains
examples.3.vi: màu nâu xám, hạt mịn
examples.4.en: a new layer after each flood
examples.4.vi: mỗi mùa lũ thêm một lớp mới
> SK-063 (G5): ví dụ một là ví dụ thế giới; hai đồng bằng Việt Nam gộp vào ví dụ hai; ví dụ "lúa và cây ăn trái" bỏ (công dụng). Hình giữ (dòng sông có bờ lở của bài sáu). Discoverer #10 bài 3 (*Sông bồi đất*) sẽ dạy châu thổ hình thành ra sao; ô này chỉ gọi tên loại đất.
> [CẦN KIỂM] Màu đất phù sa (nâu xám); sông Nin bồi phù sa mỗi mùa lũ (trước khi có đập lớn); "mỗi mùa lũ thêm một lớp mới" là giản lược.

#### group explore_red
label.en: Red soil
label.vi: Đất đỏ ba-dan
color: do_son
sentence.en: Old volcano rock slowly broke down into red soil.
sentence.vi: Đá núi lửa xưa vỡ vụn dần thành đất đỏ ba-dan.
image.brief: Dùng lại hình `tray_red_soil` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): red soil field Vietnam basalt
image.alt.en: Red soil in a field
image.alt.vi: Đất đỏ trên ruộng
examples.1.en: the Central Highlands of Vietnam
examples.1.vi: Tây Nguyên ở Việt Nam
examples.2.en: parts of Brazil and India
examples.2.vi: một số vùng ở Bra-xin và Ấn Độ
examples.3.en: red and crumbly
examples.3.vi: màu đỏ, tơi xốp
> SK-063 (G5): thêm ví dụ hai; bỏ ví dụ "cà phê, hồ tiêu và cao su" (công dụng). Ảnh gốc chụp ở Bra-xin (ghi chú SK-033 ở *Núi lửa*), nay khớp ví dụ hai.
> [CẦN KIỂM] Đất đỏ từ đá ba-dan có ở Tây Nguyên, ở vùng nam Bra-xin và cao nguyên Đê-can (Ấn Độ); đất đỏ ba-dan tơi xốp.

#### group explore_black
label.en: Black soil
label.vi: Đất đen
color: gi_dong
sentence.en: Big grasslands often have dark soil, full of rotted roots.
sentence.vi: Những đồng cỏ lớn thường có đất sẫm màu, nhiều rễ cỏ mục.
image.brief: [ảnh] Một cánh đồng cỏ rộng tới chân trời, phía trước là một dải đất vừa cày lật lên màu đen sẫm, tơi; ưu tiên ảnh USDA NRCS hay Commons CC0 (đồng cỏ Bắc Mỹ hay Trung Á); không có người, máy cày có chữ, nhà, không có chữ. Từ khoá tìm ảnh (EN): black soil ploughed field grassland chernozem
image.alt.en: A field of dark, ploughed soil
image.alt.vi: Cánh đồng đất đen vừa cày
examples.1.en: wide grasslands in America and Asia
examples.1.vi: những đồng cỏ rộng ở châu Mỹ, châu Á
examples.2.en: dark, almost black
examples.2.vi: sẫm màu, gần như đen
examples.3.en: soft and crumbly
examples.3.vi: mềm và tơi xốp
> SK-063 (G5, bản rà 20/11 mục 8.4): ví dụ thế giới mới "đất đen đồng cỏ". Câu nói "rễ cỏ mục", chưa dùng chữ "mùn" (từ của bài mười). Không nêu tên nước (tránh nơi đang có xung đột); chỉ nói châu lục.
> [CẦN KIỂM] Đất đen (đất đồng cỏ, như đất chéc-nô-dôm) có lớp trên dày, sẫm màu vì nhiều rễ cỏ mục thành chất hữu cơ; có nhiều ở đồng cỏ Bắc Mỹ, Trung Á, Đông Âu.
> Ảnh thật (designer 22/11, SK-063): cánh đồng đất đen vừa cày tới chân trời, giữa có một dải cỏ (chụp ở Đức, màn hình không ghi nơi); không phải đồng cỏ có dải đất cày. Giữ ảnh cho ô (ô nói về màu đất), `alt` sửa theo ảnh; brief chỉ bỏ câu "câu q1 dùng lại". Câu ô và ví dụ không đổi.

### new_words
id: f6b0dd34-8e7e-4a94-8546-d6c068037d4e
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: alluvial_soil, red_soil, sandy_soil

## Chơi

> Xếp vào ba giỏ cùng lúc (`sort_into_groups`, SK-079, 29/11, nháp AI; thay khay `build_tray` đã bỏ ở SK-078). Bé xếp sáu nơi vào ba giỏ theo loại đất ở nơi đó: đất phù sa, đất đỏ ba-dan, đất cát. Thẻ sai không vào giỏ; xếp hết sáu thẻ là xong.
> SK-063 (G5): mỗi giỏ một nơi trên thế giới và một nơi ở Việt Nam: sa mạc và rừng phi lao ven biển (đất cát); ruộng bên sông Nin và ruộng lúa đồng bằng (đất phù sa); ruộng đất đỏ vừa cày (ảnh chụp ở Bra-xin) và đồi cà phê (đất đỏ).
> Nhãn thẻ tả nơi chốn, không chứa tên loại đất của giỏ (giữ nguyên sáu nhãn).
> **Bỏ ba món bẫy** (sân xi măng, mặt đường nhựa, nền gạch lát; nhóm `limit` "Not soil"), theo luật giỏ: không món bẫy, không nhóm `limit` (SK-071 Quyết định 2, SK-079 mục B). Ý "mặt nền do người làm không phải đất" không phải ý chính của bài; bài một đã dạy đồ người làm. Không bắt buộc đề xuất câu Quiz.
> Ảnh giỏ: "Alluvial soil" lấy ô Học `explore_alluvial` (dòng sông có bờ lở). Ô "Red soil" là ảnh `tray_red_soil` (chính là ảnh thẻ, lại đã dùng năm chỗ), nên giỏ lấy hình vẽ nắm đất đỏ `q4_red`. Ô "Sand and clay" là hình ghép có cả đất sét, nên giỏ "Sandy soil" lấy ảnh từ `sandy_soil` (mặt đất cát chụp gần). Không trùng ảnh thẻ; sáu thẻ là ảnh phong cảnh rộng, khác ba ảnh giỏ.

### tray
id: 83caad49-fd2d-40f7-8021-164fc226d6c2
type: sort_into_groups
version: 2
prompt.en: Sort the places by their soil.
prompt.vi: Em xếp các nơi theo loại đất ở đó nhé.
messages.start.en: Look at each place. Which soil is there?
messages.start.vi: Em xem từng nơi. Ở đó có loại đất nào?
messages.done.en: Great! Different places have different soils.
messages.done.vi: Tuyệt! Mỗi nơi có loại đất khác nhau.
> `prompt` sáu từ, `start` hai câu bốn và bốn từ, `done` sáu từ. `done` giữ chữ `balanced` (SK-063, nói ý chính ba; clip có sẵn, chỉ đổi khoá). `start` không nêu tên giỏ. **Chạy lại `tts`** cho `prompt`, `start`.
> Bỏ `capacity`, `success_when`, `messages.full`, `messages.has_limited`, `messages.missing.*`.

#### group tray_alluvial_group
label.en: Alluvial soil
label.vi: Đất phù sa
color: cham
image.brief: Dùng lại hình `explore_erosion` ở bài `da-va-dat/da-bi-bao-mon-theo-thoi-gian`. Từ khoá tìm ảnh (EN): muddy river eroded riverbank
image.alt.en: A river with a worn bank
image.alt.vi: Dòng sông có bờ bị lở

#### group tray_red_group
label.en: Red soil
label.vi: Đất đỏ ba-dan
color: do_son
image.brief: Dùng lại hình `q4_red`.
image.alt.en: A handful of red crumbly soil
image.alt.vi: Nắm đất đỏ tơi xốp

#### group tray_sandy_group
label.en: Sandy soil
label.vi: Đất cát
color: vang_hoe
image.brief: Dùng lại hình `sandy_soil`. Từ khoá tìm ảnh (EN): sandy soil close up coast grains
image.alt.en: Sandy soil with big grains
image.alt.vi: Đất cát hạt to
> `alt` hai giỏ chép đúng gốc `q4_red`, `sandy_soil`. Ba tên giỏ giữ như ô Học và nhóm khay cũ.

#### item tray_rice
label.en: Delta rice fields
label.vi: Ruộng lúa đồng bằng
group: tray_alluvial_group
image.brief: Dùng lại hình `q2_rice` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh
feedback.en: What does a big river leave on its fields?
feedback.vi: Sông lớn để lại gì trên đồng ruộng?

#### item tray_coffee
label.en: Coffee hill
label.vi: Đồi cà phê
group: tray_red_group
image.brief: [ảnh] Một đồi cà phê xanh, các hàng cây cà phê thẳng lối, thấy rõ đất đỏ giữa các hàng, chụp rộng; ưu tiên Tây Nguyên; không có ảnh Việt Nam hợp giấy phép thì lấy vườn cà phê trên đất đỏ ở nước khác, ghi rõ ở file chọn ảnh; không có người, không có nhà, không có chữ. Câu q3 dùng lại; bài mười câu w1 dùng lại. Từ khoá tìm ảnh (EN): coffee plantation red soil rows
image.alt.en: Rows of coffee plants on a hill
image.alt.vi: Những hàng cà phê trên đồi
feedback.en: Look between the rows. What colour is the soil?
feedback.vi: Em nhìn giữa các hàng cây. Đất có màu gì?
> Giữ món này ở kệ (nơi có đất đỏ, ví dụ Việt Nam đứng cạnh ảnh `tray_red_soil` chụp ở Bra-xin). Cà phê không còn ở ý chính, ô Học, câu hỏi (SK-063).

#### item tray_casuarina
label.en: Casuarina forest
label.vi: Rừng phi lao
group: tray_sandy_group
image.brief: [ảnh] Một rừng phi lao xanh mọc trên bãi cát trắng ven biển, thấy rõ nền cát dưới gốc cây, chụp rộng; ưu tiên ven biển miền Trung; không có người, không có nhà, không có biển chữ. Câu q1 dùng lại; bài mười câu w1 dùng lại. Từ khoá tìm ảnh (EN): casuarina trees sand coast Vietnam
image.alt.en: Casuarina trees growing on sand
image.alt.vi: Rừng phi lao mọc trên cát
feedback.en: Look under the trees. What is the ground made of?
feedback.vi: Em nhìn dưới gốc cây. Mặt đất làm bằng gì?

#### item tray_nile
label.en: Green fields by the Nile
label.vi: Ruộng xanh bên sông Nin
group: tray_alluvial_group
image.brief: [ảnh] Những thửa ruộng xanh trải dọc một bờ sông lớn, phía xa là sa mạc vàng (cảnh hai bên sông Nin ở Ai Cập), chụp rộng; không có người nhận ra mặt, không có thuyền có chữ, không có công trình cổ, không có chữ. Câu q3 dùng lại. Từ khoá tìm ảnh (EN): Nile river green fields desert edge
image.alt.en: Green fields beside a big river
image.alt.vi: Ruộng xanh bên một con sông lớn
feedback.en: A big river floods here each year. What stays?
feedback.vi: Mỗi năm sông lớn tràn qua đây. Thứ gì còn lại?
> SK-063 (G5): món mới thay vườn cây ăn trái. [CẦN KIỂM] Ruộng hai bên sông Nin nằm trên đất phù sa.

#### item tray_red_soil
label.en: Freshly ploughed field
label.vi: Ruộng vừa cày xới
group: tray_red_group
image.brief: Dùng lại hình `tray_red_soil` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): red soil field Vietnam basalt
image.alt.en: A freshly ploughed field
image.alt.vi: Ruộng vừa cày xới
feedback.en: What colour is this soil? What rock made it?
feedback.vi: Đất này màu gì? Loại đá nào tạo ra nó?
> `alt` sửa so với gốc để không chứa tên nhóm "Red soil" · "Đất đỏ".

#### item tray_desert
label.en: Desert with small bushes
label.vi: Sa mạc có bụi cây nhỏ
group: tray_sandy_group
image.brief: [ảnh] Một vùng sa mạc đất cát vàng nhạt, lác đác bụi cây thấp, chụp rộng ngang tầm mắt; không phải đồi cát trơ hoàn toàn (thấy được đó là đất có cây mọc); không có người, lạc đà có người cưỡi, xe, không có chữ. Câu q1 dùng lại; bài mười ba (thẻ câu q2) dùng lại. Từ khoá tìm ảnh (EN): desert sand dunes sparse shrubs
image.alt.en: Sand dunes in a dry desert
image.alt.vi: Đồi cát giữa sa mạc khô
feedback.en: Are the grains here big or tiny?
feedback.vi: Hạt đất ở đây to hay rất nhỏ?
> SK-063 (G5): món mới thay ruộng dưa hấu (đất cát sa mạc, bản rà 20/11 mục 8.4).
> `feedback` sáu thẻ bảy tới mười từ EN, hỏi điều thấy được ở nơi đó (sông bồi, màu đất, cỡ hạt), không gọi tên giỏ.

## Quiz

> Sáu câu, dễ tới khó. DOK từ q1 tới q6: 1, 1, 2, 2, 2, 3 (Discoverer 2·3·1). Bốn format: `single_choice` (q1, q4, q5), `fill_blank_bank` (q2), `multi_choice` (q3), `true_false` (q6). Mọi câu có hình ở câu hỏi; mọi lựa chọn, mọi thẻ từ có hình.
> Không hình lựa chọn nào xuất hiện ở hai câu (kể cả câu Khởi động).
> SK-063: q1 (cây nào giữ đất cát), q3 (cây nào hợp đất phù sa), q4 (đồi cà phê có đất gì) là câu về cây trồng hoặc chỉ có ví dụ Việt Nam; thay bằng ba câu về nơi có đất và vẻ ngoài của đất, có ví dụ thế giới (giữ id). q2, q5, q6 giữ chữ; q2 đổi gợi ý (G5).

### q1
id: 28dc2391-1210-4b13-a5bd-02376035d331
format: single_choice
version: 2
dok: 1
prompt.en: Where do you often find black soil?
prompt.vi: Em thường gặp đất đen ở đâu?
image.brief: Dùng lại hình `texture`.
image.alt.en: Gloved fingers rubbing a pinch of soil
image.alt.vi: Ngón tay đeo găng xoa một nhúm đất
hint.en: Think where grass grows thick year after year.
hint.vi: Em nghĩ xem cỏ mọc dày năm này qua năm khác ở đâu nhé.
explanation_correct.en: Grass roots rot and make grassland soil dark.
explanation_correct.vi: Rễ cỏ mục đi làm đất đồng cỏ sẫm màu.
explanation_wrong.en: Wide grasslands often have dark, black soil.
explanation_wrong.vi: Những đồng cỏ rộng thường có đất đen sẫm màu.
> DOK 1: nhớ lại ô Đất đen ("Big grasslands often have dark soil"). Hình câu hỏi là ngón tay xoa đất (hình vẽ của từ `texture`), không cho thấy nơi nào. Lựa chọn đúng là ảnh đồng cỏ của câu q4 (thấy cỏ, không thấy đất); hai lựa chọn sai là hai món kệ Chơi nhóm đất cát. Ba ảnh cùng là ảnh cảnh chụp rộng. Gợi ý không gọi tên ô "Black soil" (tên ô trùng chữ của câu hỏi).
> SK-063 (22/11, sau ảnh thật của designer): `q1_grassland` thôi dùng lại ảnh `explore_black`, vì ảnh thật là cánh đồng đất đen vừa cày: không khớp nhãn "a wide grassland", lại cho thấy sẵn đất đen (lộ đáp án). Nay dùng lại ảnh đồng cỏ không thấy đất của câu q4 (cùng một nơi thì một ảnh). Hai vai không trái nhau: đáp án ở q1, hình câu hỏi ở q4. Chữ bé nghe không đổi.

#### option q1_desert
correct: false
feedback.en: Deserts have pale, sandy soil.
feedback.vi: Sa mạc có đất cát nhạt màu.
label.en: a dry desert
label.vi: sa mạc khô
image.brief: Dùng lại hình `tray_desert`. Từ khoá tìm ảnh (EN): desert sand dunes sparse shrubs
image.alt.en: Sand dunes in a dry desert
image.alt.vi: Đồi cát giữa sa mạc khô

#### option q1_grassland
correct: true
label.en: a wide grassland
label.vi: đồng cỏ rộng
image.brief: Dùng lại hình `q4`. Từ khoá tìm ảnh (EN): tall grass prairie wide
image.alt.en: A wide, grassy plain
image.alt.vi: Đồng cỏ rộng
> 22/11: đổi từ ảnh `explore_black` sang ảnh câu q4 (lý do ở dòng `>` của câu q1). Designer đổi `same_as` của mục này trong `content/images/discoverer/da-va-dat/cac-loai-dat-o-viet-nam.json` sang mục ảnh câu q4. `alt` chép của gốc.

#### option q1_casuarina
correct: false
feedback.en: Sandy coasts have pale, sandy soil.
feedback.vi: Bờ biển cát có đất cát nhạt màu.
label.en: a sandy coast forest
label.vi: rừng ven biển cát
image.brief: Dùng lại hình `tray_casuarina`. Từ khoá tìm ảnh (EN): casuarina trees sand coast Vietnam
image.alt.en: Casuarina trees growing on sand
image.alt.vi: Rừng phi lao mọc trên cát

### q2
id: 41549f7d-16e1-4956-acc9-8f692859ff15
format: fill_blank_bank
version: 3
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `alluvial_soil`. Từ khoá tìm ảnh (EN): alluvial soil field close up Mekong Delta
image.alt.en: Soft grey-brown soil in a field
image.alt.vi: Đất nâu xám mềm trên ruộng
sentence.en: Rivers bring silt that makes {1}.
sentence.vi: Sông mang bùn mịn về, bồi thành {1}.
answers: q2_alluvial
hint.en: Think of a big river flooding its banks.
hint.vi: Em nghĩ tới lúc một con sông lớn tràn bờ nhé.
explanation_correct.en: Each flood season, rivers leave new silt on fields.
explanation_correct.vi: Mỗi mùa lũ, sông để lại bùn mịn mới trên ruộng.
explanation_wrong.en: Rivers carry silt that builds alluvial soil.
explanation_wrong.vi: Sông mang bùn mịn về, bồi thành đất phù sa.
> SK-063 (G5): gợi ý cũ "Think of the Mekong Delta after the floods." chỉ có ví dụ Việt Nam; gợi ý mới nói chung. Chạy lại `tts` cho hai chuỗi gợi ý. Câu, thẻ giữ.

#### bank q2_pumice
label.en: pumice
label.vi: đá bọt
feedback.en: Pumice is a rock from lava, not from rivers.
feedback.vi: Đá bọt là đá từ dung nham, không từ sông.
image.brief: Dùng lại hình `pumice` ở bài `da-va-dat/nhin-ky-cac-loai-da`. Từ khoá tìm ảnh (EN): pumice rock sample
image.alt.en: A pale grey rock
image.alt.vi: Hòn đá màu xám nhạt

#### bank q2_lava_rock
label.en: lava rock
label.vi: đá dung nham
feedback.en: Lava rock breaks down into red soil instead.
feedback.vi: Đá dung nham vỡ ra thành đất đỏ.
image.brief: Dùng lại hình `tray_dark_rock` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): basalt vesicular rock sample
image.alt.en: A dark rock with tiny holes
image.alt.vi: Hòn đá sẫm màu có lỗ nhỏ

#### bank q2_alluvial
label.en: alluvial soil
label.vi: đất phù sa
image.brief: Dùng lại hình `silt` ở bài `da-va-dat/dat-gom-nhung-gi`. Từ khoá tìm ảnh (EN): silt deposit riverbank close up
image.alt.en: Smooth grey soil
image.alt.vi: Lớp đất mịn màu xám

### q3
id: cef06d4d-3b10-44de-aec1-ce2add498e1e
format: multi_choice
version: 2
dok: 2
prompt.en: Where would you find alluvial soil?
prompt.vi: Em sẽ tìm thấy đất phù sa ở những nơi nào?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: Dùng lại hình `explore_erosion` ở bài `da-va-dat/da-bi-bao-mon-theo-thoi-gian`. Từ khoá tìm ảnh (EN): muddy river eroded riverbank
image.alt.en: A river with a worn bank
image.alt.vi: Dòng sông có bờ bị lở
hint.en: Think about where rivers leave their silt.
hint.vi: Em nghĩ xem sông để bùn mịn lại ở đâu nhé.
explanation_correct.en: Big rivers leave silt on the flat land beside them.
explanation_correct.vi: Sông lớn để bùn mịn lại trên vùng đất phẳng hai bên.
explanation_wrong.en: Nile fields and delta rice fields have alluvial soil.
explanation_wrong.vi: Ruộng bên sông Nin và ruộng lúa đồng bằng có đất phù sa.
> SK-063: câu mới thay câu "cây nào hợp đất phù sa" (cây trồng), giữ id. DOK 2: áp "sông bồi" vào ba nơi. Đồi cà phê có sức hút (cũng là nơi trồng cây). Ba ảnh là ba món kệ Chơi; hai đáp án đúng (một ví dụ thế giới, một ví dụ Việt Nam).

#### option q3_nile
correct: true
label.en: green fields by the Nile
label.vi: ruộng xanh bên sông Nin
image.brief: Dùng lại hình `tray_nile`. Từ khoá tìm ảnh (EN): Nile river green fields desert edge
image.alt.en: Green fields beside a big river
image.alt.vi: Ruộng xanh bên một con sông lớn

#### option q3_coffee
correct: false
feedback.en: Coffee hills have red soil from old lava rock.
feedback.vi: Đồi cà phê có đất đỏ từ đá dung nham xưa.
label.en: a coffee hill
label.vi: đồi cà phê
image.brief: Dùng lại hình `tray_coffee`. Từ khoá tìm ảnh (EN): coffee plantation red soil rows
image.alt.en: Rows of coffee plants on a hill
image.alt.vi: Những hàng cà phê trên đồi

#### option q3_rice
correct: true
label.en: delta rice fields
label.vi: ruộng lúa đồng bằng
image.brief: Dùng lại hình `q2_rice` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh

### q4
id: 8d901b51-bc69-4e5e-82b6-cc12eba03e5d
format: single_choice
version: 2
dok: 2
prompt.en: Which handful most likely comes from a grassland?
prompt.vi: Nắm đất nào dễ lấy từ đồng cỏ nhất?
image.brief: [ảnh] Một đồng cỏ xanh rộng tới chân trời, cỏ cao, không có cây lớn, không thấy đất, chụp ngang; không có người, nhà, đường dây điện, không có chữ. Khác ảnh `explore_black` (ảnh đó thấy đất cày). Câu q1 dùng lại ảnh này (lựa chọn đúng `q1_grassland`). Từ khoá tìm ảnh (EN): tall grass prairie wide
image.alt.en: A wide, grassy plain
image.alt.vi: Đồng cỏ rộng
hint.en: Think what grass roots become when they rot.
hint.vi: Em nghĩ xem rễ cỏ mục đi thì làm đất ra sao nhé.
explanation_correct.en: Rotted roots make grassland soil dark and crumbly.
explanation_correct.vi: Rễ cỏ mục làm đất đồng cỏ sẫm màu, tơi xốp.
explanation_wrong.en: Grassland soil is usually dark and crumbly.
explanation_wrong.vi: Đất đồng cỏ thường sẫm màu và tơi xốp.
> SK-063: câu cũ "Which soil is most likely on a coffee hill?" thay bằng câu đất đồng cỏ (giữ id, giữ bốn hình vẽ lựa chọn). Đáp án đổi từ `q4_red` sang `q4_dark`; hai dòng `feedback` sửa theo vai mới. Hình câu hỏi đổi từ cành cà phê (hình vẽ, bỏ) sang ảnh đồng cỏ mới (không thấy đất, để không lộ màu đất).
> DOK 2: từ nơi (đồng cỏ) suy ra vẻ ngoài của đất (ô Đất đen). Ba lựa chọn sai là vẻ ngoài của ba loại đất khác.
> 22/11: ảnh câu hỏi này cũng là lựa chọn đúng `q1_grassland` của câu q1 (hai vai không trái nhau). Ảnh không thấy đất nên vẫn không lộ đáp án q4.
> Bốn lựa chọn là bốn hình vẽ cùng khung (bàn tay đeo găng cầm một nắm đất). Bài mười hai câu w1 dùng lại `q4_pale`, `q4_dark`.

#### option q4_red
correct: false
feedback.en: Red soil comes from old lava rock.
feedback.vi: Đất đỏ có từ đá dung nham xưa.
label.en: red crumbly soil
label.vi: đất đỏ tơi xốp
image.brief: [hình vẽ] Một bàn tay đeo găng làm vườn màu xanh lá, lòng bàn tay ngửa, cầm một nắm đất màu đỏ gạch, tơi thành những cục nhỏ, hạt mịn; vẽ gần, cùng góc, cùng cỡ với ba lựa chọn kia; nền kem trơn; không thấy mặt, không có chữ, không có nhãn trên găng.
image.alt.en: A handful of red crumbly soil
image.alt.vi: Nắm đất đỏ tơi xốp

#### option q4_grey
correct: false
feedback.en: Grey, smooth soil is common beside big rivers.
feedback.vi: Đất xám mịn hay gặp bên những con sông lớn.
label.en: grey smooth soil
label.vi: đất xám mịn
image.brief: [hình vẽ] Cùng khung với `q4_red`: bàn tay đeo găng xanh lá cầm một nắm đất màu nâu xám, mịn, hơi ẩm, dính thành khối mềm; nền kem trơn; không có chữ.
image.alt.en: A handful of grey smooth soil
image.alt.vi: Nắm đất xám mịn

#### option q4_pale
correct: false
feedback.en: Pale, rough soil is sandy soil.
feedback.vi: Đất vàng nhạt, sờ ráp là đất cát.
label.en: pale rough soil
label.vi: đất vàng nhạt sờ ráp
image.brief: [hình vẽ] Cùng khung với `q4_red`: bàn tay đeo găng xanh lá cầm một nắm đất màu vàng nhạt, hạt to nhìn rõ từng hạt, rời nhau; nền kem trơn; không có chữ. Ô `explore_sandy` (hình ghép) và bài mười hai câu w1 dùng lại hình này.
image.alt.en: A handful of pale soil with big grains
image.alt.vi: Nắm đất nhạt màu, hạt to

#### option q4_dark
correct: true
label.en: dark crumbly soil
label.vi: đất nâu sẫm tơi xốp
image.brief: [hình vẽ] Cùng khung với `q4_red`: bàn tay đeo găng xanh lá cầm một nắm đất màu nâu sẫm gần đen, tơi thành cục nhỏ, có vài vụn rễ, lá mục; nền kem trơn; không có chữ. Bài mười hai câu w1 dùng lại hình này.
image.alt.en: A handful of dark crumbly soil
image.alt.vi: Nắm đất nâu sẫm tơi xốp

### q5
id: 2891503e-da64-4585-b266-9733ee366e7f
format: single_choice
version: 2
dok: 2
prompt.en: Next to red soil, what are sandy grains like?
prompt.vi: So với đất đỏ, hạt đất cát thế nào?
image.brief: Dùng lại hình `magnifying_glass` ở bài `da-va-dat/nhin-ky-cac-loai-da`. Từ khoá tìm ảnh (EN): magnifying glass plain background
image.alt.en: A magnifying glass
image.alt.vi: Chiếc kính lúp
hint.en: Remember the Sand and clay picture.
hint.vi: Em nhớ lại ô Cát và sét nhé.
explanation_correct.en: You can feel each big sandy grain between your fingers.
explanation_correct.vi: Sờ đất cát, em cảm thấy từng hạt to.
explanation_wrong.en: Sandy soil has bigger grains than red soil.
explanation_wrong.vi: Đất cát có hạt to hơn đất đỏ.
> SK-063: gợi ý đổi tên ô ("Sandy soil" · "Đất cát" thành "Sand and clay" · "Cát và sét"); chạy lại `tts` cho hai chuỗi gợi ý.
> DOK 2: so sánh hai loại đất theo một đặc điểm (cỡ hạt), sửa đúng `all_soil_is_same`. Ba lựa chọn là ba hình vẽ cùng khung.
> [CẦN KIỂM] Đất đỏ ba-dan nhiều sét, hạt mịn hơn đất cát.

#### option q5_smaller
correct: false
feedback.en: Small grains feel smooth, but sandy soil feels rough.
feedback.vi: Hạt nhỏ sờ thấy mịn, còn đất cát sờ ráp.
label.en: smaller grains
label.vi: hạt nhỏ hơn
image.brief: [hình vẽ] Hai đống đất nhỏ cạnh nhau trên nền kem trơn, vẽ gần như soi kính lúp: đống trái màu đỏ gạch, hạt mịn; đống phải màu vàng nhạt, hạt còn mịn hơn đống trái; cùng khung với hai lựa chọn kia; không có chữ, không có kính lúp trong hình.
image.alt.en: Pale soil with grains smaller than the red soil
image.alt.vi: Đất nhạt màu có hạt nhỏ hơn đất đỏ

#### option q5_bigger
correct: true
label.en: bigger grains
label.vi: hạt to hơn
image.brief: [hình vẽ] Cùng khung với `q5_smaller`: đống trái đỏ gạch, hạt mịn; đống phải vàng nhạt, hạt to, rời, nhìn rõ từng hạt; không có chữ.
image.alt.en: Pale soil with grains bigger than the red soil
image.alt.vi: Đất nhạt màu có hạt to hơn đất đỏ

#### option q5_same
correct: false
feedback.en: Up close, sandy soil looks different from red soil.
feedback.vi: Nhìn kỹ, đất cát khác hẳn đất đỏ.
label.en: same-size grains
label.vi: hạt bằng nhau
image.brief: [hình vẽ] Cùng khung với `q5_smaller`: đống trái đỏ gạch, hạt mịn; đống phải vàng nhạt, hạt mịn đúng bằng đống trái; không có chữ.
image.alt.en: Pale soil with grains the same as the red soil
image.alt.vi: Đất nhạt màu có hạt bằng đất đỏ

### q6
id: cf954b05-91f8-45cd-947b-31029f43c41c
format: true_false
version: 1
dok: 3
misconception: all_soil_is_same
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Rough soil that dries fast must be sandy soil.
statement.vi: Đất sờ ráp, mau khô, vậy đó là đất cát.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: [ảnh] Một nắm đất màu nâu nhạt trong lòng bàn tay, chụp gần; chỉ thấy bàn tay, không thấy mặt; không có chữ; không lấy ảnh bãi cát hay cát biển. Từ khoá tìm ảnh (EN): gloved hand holding light brown soil
image.alt.en: A handful of soil in a hand
image.alt.vi: Nắm đất trong lòng bàn tay
hint.en: Imagine rubbing each soil between your fingers.
hint.vi: Em tưởng tượng xoa từng loại đất giữa các ngón tay nhé.
explanation_correct.en: Big grains feel rough and let water drain fast.
explanation_correct.vi: Hạt to sờ ráp, nước thoát nhanh nên mau khô.
explanation_wrong.en: Rough soil that dries fast is sandy soil.
explanation_wrong.vi: Đất sờ ráp, mau khô là đất cát.
feedback_false.en: Water drains fast through the big gaps in sand.
feedback_false.vi: Nước thoát nhanh qua khe rộng giữa hạt cát.
> DOK 3: bé dùng hai bằng chứng (sờ ráp, mau khô) để nhận ra một loại đất. "Sờ ráp" có ở ô Cát và sét; "mau khô" không có ở ô nào, bé phải suy ra từ "khe hở rộng" (ô Cát và sét) và bài tám (nước đi vào khe hở). Bé còn nghĩ đất nào cũng như nhau sẽ chọn "Na chưa đúng". Ảnh nắm đất (USDA NRCS, phạm vi công cộng; tay không đeo găng).

## Từ vựng

### alluvial_soil
id: 730f2bcc-fc9c-4493-940d-30925391f494
tier: core
term.en: alluvial soil
term.vi: đất phù sa
example.en: Alluvial soil lies along big rivers.
example.vi: Đất phù sa nằm dọc những con sông lớn.
image.brief: [ảnh] Mặt ruộng đất phù sa ở đồng bằng vừa được cày, đất nâu xám mịn, ẩm, chụp gần sát mặt ruộng; không có nước đọng, không có vết nứt, không có cây, không có người, không có chữ; cùng kiểu khung với ảnh `tray_red_soil` và `sandy_soil` (ba ảnh mặt đất chụp gần của câu w3). Câu w3 và hình câu q2 dùng lại. Từ khoá tìm ảnh (EN): alluvial soil field close up Mekong Delta
image.alt.en: Soft grey-brown soil in a field
image.alt.vi: Đất nâu xám mềm trên ruộng
> SK-063: câu ví dụ cũ "Rice grows well in alluvial soil." nói cây trồng; câu mới nói nơi có đất. Chạy lại `tts`.

### red_soil
id: fdc5fae2-089c-4f92-a4bf-4150b4ea2d9a
tier: core
term.en: red soil
term.vi: đất đỏ ba-dan
example.en: Red soil forms from old lava rock.
example.vi: Đất đỏ ba-dan hình thành từ đá dung nham xưa.
image.brief: Dùng lại hình `tray_red_soil` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): red soil field Vietnam basalt
image.alt.en: Red soil in a field
image.alt.vi: Đất đỏ trên ruộng
> SK-063: câu ví dụ cũ "Coffee grows on red soil in the Central Highlands." nói cây trồng, chỉ có ví dụ Việt Nam; câu mới nói nguồn gốc. Chạy lại `tts`.

### sandy_soil
id: f1da9973-3cb2-4874-a614-614e929b42c7
tier: core
term.en: sandy soil
term.vi: đất cát
example.en: Sandy soil has big grains you can see.
example.vi: Đất cát có hạt to, em nhìn thấy được.
image.brief: [ảnh] Mặt đất cát pha ven biển màu vàng nhạt, hạt to nhìn rõ, vài cọng cỏ thưa, chụp gần sát mặt đất; không phải bãi cát biển có sóng, không có vỏ ốc, không có người, không có chữ; cùng kiểu khung với `alluvial_soil` và `tray_red_soil`. Câu w3 dùng lại. Từ khoá tìm ảnh (EN): sandy soil close up coast grains
image.alt.en: Sandy soil with big grains
image.alt.vi: Đất cát hạt to
> SK-063: ô `explore_sandy` nay là hình ghép hình vẽ; ảnh này giữ làm hình gốc của từ vựng và lựa chọn câu w3.

### texture
id: 89388d64-3e4a-4ee2-b5d4-32c66e4ab8c9
tier: extra
term.en: texture
term.vi: độ thô mịn khi sờ
example.en: Rub soil in your fingers to feel its texture.
example.vi: Em xoa đất giữa các ngón tay để biết đất thô hay mịn.
image.brief: [hình vẽ] Bàn tay đeo găng làm vườn xoa một nhúm đất giữa ngón cái và ngón trỏ, vài hạt đất rơi xuống, vẽ gần; nền kem trơn; không thấy mặt, không có chữ.
image.alt.en: Gloved fingers rubbing a pinch of soil
image.alt.vi: Ngón tay đeo găng xoa một nhúm đất

### loam
id: 4ac2b0e0-55e9-4d22-8509-2dee6304e177
tier: extra
term.en: loam
term.vi: đất thịt
example.en: Loam mixes sand, silt, clay and organic matter.
example.vi: Đất thịt trộn lẫn cát, bùn mịn, đất sét và chất hữu cơ.
image.brief: Dùng lại hình `soil` ở bài `da-va-dat/dat-gom-nhung-gi`. Từ khoá tìm ảnh (EN): hand holding garden soil
image.alt.en: Garden soil in a hand
image.alt.vi: Nắm đất vườn trong lòng bàn tay
> [CẦN KIỂM] Đất thịt là hỗn hợp cát, bùn mịn, đất sét và chất hữu cơ.

## Thưởng

### red_soil_card
id: c5c2f08f-8ebe-480b-95df-f2f14cbbc3c1
set: rocks
rarity: common
name.en: Red soil
name.vi: Đất đỏ
tag.en: Rusty colour
tag.vi: Màu gỉ sắt
fact.en: Red soil gets its colour from rust. Iron in the rock slowly rusts.
fact.vi: Đất đỏ có màu đỏ nhờ gỉ sắt. Sắt trong đá dần dần bị gỉ.
> SK-063: thẻ mới thay thẻ `coffee_card` (cà phê trên đất đỏ ở Tây Nguyên: cây trồng, chỉ có ví dụ Việt Nam; `_topic.md` mục Còn mở cũ đã đề xuất đổi). Thẻ cũ có id 662ea437…, xoá cùng khối; thẻ mới `id:` trống. Bộ `rocks` vẫn mười bốn thẻ.
> [CẦN KIỂM] Màu đỏ của đất đỏ do các ô-xít sắt (gỉ sắt) sinh ra khi đá ba-dan giàu sắt phong hoá (biên tập nhớ).
image.brief: Dùng lại hình `tray_red_soil` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): red soil field Vietnam basalt
image.alt.en: Red soil in a field
image.alt.vi: Đất đỏ trên ruộng

## Ghi chú cho hoạ sĩ

- **SK-063 (22/11), hình đổi so với bản 11/11:**
  - **Ảnh mới (bốn):** đồng cỏ có dải đất cày đen (`explore_black`), đồng cỏ rộng không thấy đất (hình câu q4), sa mạc có bụi cây (`tray_desert`), ruộng xanh bên sông Nin (`tray_nile`).
  - **Sau ảnh thật (22/11):** `explore_black` là cánh đồng đất đen vừa cày có một dải cỏ; giữ cho ô, `alt` đã sửa. Lựa chọn `q1_grassland` đổi sang dùng lại ảnh đồng cỏ của câu q4 (ảnh đất đen lộ đáp án, lệch nhãn "đồng cỏ rộng"). **Việc cho designer:** trong `cac-loai-dat-o-viet-nam.json`, mục `q1_grassland` đổi `same_as` sang mục ảnh câu q4. Không cần ảnh mới.
  - **Hình ghép mới (một):** `explore_sandy` (hình vẽ `q4_pale` cạnh hình vẽ `clay` của bài tám).
  - **Bỏ:** `tray_watermelon`, `tray_orchard` (kệ Chơi); `q1_coffee`, `q1_watermelon`, `q1_casuarina` cũ; `q3_rice` cũ (nay là lựa chọn mới cùng key), `q3_pepper`, `q3_fruit`, `q3_vegetables`; hình vẽ cành cà phê (hình câu q4 cũ); hình ô `explore_feel` (dùng lại kính lúp, không cần làm gì); thẻ `coffee_card` (ảnh `tray_coffee` vẫn dùng ở kệ, câu q3).
  - **Giữ:** mọi ảnh của câu w1, w2, w3, q2, q5, q6, bốn hình vẽ câu q4, `tray_coffee`, `tray_casuarina`, `tray_rice`, `tray_red_soil`, ba món bẫy, từ vựng.
- **G5:** mỗi nhóm kệ Chơi và mỗi ô Học có ví dụ thế giới; ảnh `tray_red_soil` (Bra-xin), `tray_nile`, `tray_desert`, `explore_black` là ví dụ thế giới; `tray_rice`, `tray_coffee`, `tray_casuarina` là ví dụ Việt Nam hay hợp cảnh Việt Nam.
- **Cùng kiểu trong một câu:** w1 hình vẽ bài tám; w3 ba ảnh mặt đất chụp gần; q1, q3 ảnh cảnh chụp rộng; q2 ba ảnh mẫu chụp gần; q4 bốn hình vẽ cùng khung; q5 ba hình vẽ cùng khung.
- **Kệ Chơi (SK-079):** sáu ảnh chụp cảnh nơi chốn. SK-079 bỏ ba món bẫy: sân xi măng, nền gạch lát (gốc ở bài này, không chỗ nào dùng lại) và mặt đường nhựa (dùng lại `tray_road` của bài một; mục gốc ở bài một không đổi).
- **Màn giỏ (SK-079):** ảnh giỏ không trùng thẻ: "Alluvial soil" ô Học (dòng sông có bờ lở, `explore_erosion` bài sáu), "Red soil" hình vẽ nắm đất đỏ `q4_red`, "Sandy soil" ảnh từ `sandy_soil`. Không dùng ảnh `tray_red_soil` (là ảnh thẻ, đã năm chỗ) và hình ghép `explore_sandy` (có cả đất sét).
- **Số chỗ dùng mỗi ảnh trong bài** (luật 7 tối đa ba chỗ; SK-079, dự kiến theo brief, chốt sau khi chạy `images check`):

  | Ảnh (gốc) | Chỗ dùng trong bài | Số chỗ |
  | --- | --- | --- |
  | `da-bi-bao-mon-theo-thoi-gian/explore_erosion` sông lở bờ | ô Học, hình câu q3, giỏ | 3 |
  | `sandy_soil` đất cát | từ `sandy_soil`, w3_sandy, giỏ | 3 |
  | `q4_red` nắm đất đỏ | q4, giỏ | 2 |
  | `nui-lua/tray_red_soil` ruộng đất đỏ | w3_red, ô Học, thẻ, từ `red_soil`, thẻ thưởng | 5 (quá ba từ trước SK-079, không do giỏ; chuyển SK-077) |
  | `alluvial_soil` | từ, w3_rice, hình câu q2 | 3 |
  | `khung-long/.../q2_rice`, `tray_coffee`, `tray_nile` | thẻ, q3 | 2 mỗi ảnh |
  | `tray_casuarina`, `tray_desert` | thẻ, q1 | 2 mỗi ảnh |
- **Hình gốc cho bài sau:** `tray_coffee`, `tray_casuarina` (bài mười câu w1); `q4_pale`, `q4_dark` (bài mười hai câu w1); `tray_desert` (bài mười ba thẻ câu q2).
- **Màu:** Học: Cát và sét `vang_hoe`, Đất phù sa `cham`, Đất đỏ ba-dan `do_son`, Đất đen `gi_dong`. Giỏ: ba giỏ cùng màu với ô Học tương ứng.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, bốn nhóm), `word_list` (`new_words`, ba từ core: alluvial_soil, red_soil, sandy_soil).
  - Chơi: `sort_into_groups` (`tray`, SK-079): ba giỏ cùng lúc (`tray_alluvial_group`, `tray_red_group`, `tray_sandy_group`), sáu thẻ (hai mỗi giỏ), không món bẫy; giỏ và thẻ có nhãn chữ EN/VI.
  - Khởi động: `single_choice` (w1, w3), `true_false` (w2, Sai). DOK 1. `recall_from.lesson`: `da-va-dat/dat-gom-nhung-gi` (w1, w2), `be-mat-trai-dat/nui-lua` (w3).
  - Quiz: `single_choice` (q1 ba lựa chọn, q4 bốn lựa chọn, q5 ba lựa chọn), `fill_blank_bank` (q2), `multi_choice` (q3, ba lựa chọn, hai đúng), `true_false` (q6 Đúng, `speaker: na`, `misconception: all_soil_is_same`).
- **Id (SK-063):** giữ mọi id cũ (bài, câu, block, năm từ vựng). Thẻ `coffee_card` xoá; thẻ `red_soil_card` mới `id:` trống. Câu q1, q3, q4 giữ id, đổi chữ.
- **`version` (tester SK-063 N1, 22/11):** `explore` 2, `tray` 2, q1 2, q3 2, q4 2 (soạn lại), q2 3 (gợi ý), q5 2 (gợi ý). w1, w2, w3, `new_words`, q6 giữ.
- **`tts`:** chạy lại cho tên bài VI, Mục tiêu, ba ý chính, câu ô `explore_sandy`, các ví dụ ô đổi, ô `explore_black`, `messages.balanced`, câu q1, q3, q4 (cả lựa chọn, `feedback`), gợi ý q2, q5, hai câu ví dụ từ vựng, thẻ thưởng.
- **Màn Chơi, ví dụ để kiểm (`sort_into_groups`, SK-079):** mở màn → tự đọc `start`; Rừng phi lao vào giỏ "Đất phù sa" → thẻ trượt về kệ, hiện `feedback` "Look under the trees. What is the ground made of?"; sai lần hai → giỏ "Đất cát" sáng; Đồi cà phê vào "Đất đỏ ba-dan" → thẻ vào giỏ, đọc tên giỏ; xếp hết sáu thẻ → `done`, mũi tên sang Quiz.
- **Nhãn dài:** "Green fields by the Nile", "Desert with small bushes" (thẻ Chơi). Nhờ tester xem trên iPhone bề rộng nhỏ nhất.
- **Số từ EN trên một màn:** Học khoảng hai mươi chín (mục tiêu 7, hướng dẫn 3, bốn nhãn 8, câu dài nhất 10, ô Từ mới 6). Quiz nhiều chữ nhất: q4 (câu hỏi 8, bốn nhãn 12), q3 (câu hỏi 6, hướng dẫn 5, ba nhãn 11), q6 (mười chín).
- **Từ EN có thể ngoài Starters/Movers:** alluvial soil, red soil, sandy soil, clay, silt, texture, loam, grassland, desert, Nile, Egypt, Mekong, delta, Brazil, India, Central Highlands, casuarina, crumbly, rotted, tarmac, cement, pumice, lava.
- **Giọng đọc:** "ba-dan", "Bra-xin", "Ấn Độ", "Ai Cập", "sông Nin" trong chuỗi VI; EN "Mekong", "Nile", "Central Highlands". Chuỗi VI không có chữ số, không ký hiệu, không dấu "—".
