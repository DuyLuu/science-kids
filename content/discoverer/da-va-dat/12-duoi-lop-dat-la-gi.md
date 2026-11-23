---
id: ea2d0015-c508-404a-9c7a-15bc908f3352
topic: da-va-dat
slug: duoi-lop-dat-la-gi
order: 12
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: What lies under the soil?
vi: Dưới lớp đất là gì?
> Khớp từng chữ SK-062 bảng 1c, bài 12. Bài `extension`, mở chuỗi ba bài cấu tạo Trái Đất "đào xuống" từ lớp đất tới lõi (Duy chốt 20/11, bản rà 20/11 mục 3, #6). Thay chỗ bài lưu kho `06-da-dung-lam-gi.md`.

## Mục tiêu
en: I can name the layers from topsoil down to bedrock.
vi: Em kể được các lớp từ đất mặt xuống tới đá gốc.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-063 bảng A, ngày 22/11/2026. Mọi dòng `id:` để trống; phiên chính chạy `ids` sau bài mười một (câu w1 trỏ bài mười một).
> Nối bài tám (đất gồm những gì: mảnh đá, chất hữu cơ) và bài sáu (phong hoá làm đá vỡ dần), không dạy lại hai bài đó: ô Đá vụn chỉ nhắc "đá đang vỡ dần thành đất". Ô Đất mặt dùng chữ "mùn" của bài mười.
> Ảnh thật là chính (SK-063 mục E: bài 12 nên dùng ảnh thật vách đất, bờ sông lở, giếng đào). Hình giấy cắt chỉ là phương án thay khi không có ảnh hợp lệ (dòng `>` dưới ô `explore_topsoil`); 22/11 designer đã dùng phương án thay cho bốn ô Học (cùng ba thẻ q2, thẻ thưởng), các chỗ khác vẫn là ảnh thật.
> Misconception mới `soil_goes_down_forever` (`_topic.md`): sửa ở ý chính ba, ô Đá gốc, kệ Chơi (nơi đất bị cắt ra đều thấy đá ở dưới) và câu q6 (gắn key, Na chưa đúng). Không dùng `inside_is_lava` (đã dùng ở *Bên trong Trái Đất*).

## Ý chính
1.en: Topsoil on top is dark and full of humus.
1.vi: Lớp đất mặt trên cùng sẫm màu và có nhiều mùn.
2.en: Below it is paler soil, then broken bits of rock.
2.vi: Bên dưới là lớp đất nhạt màu hơn, rồi tới đá vụn.
3.en: At the bottom is bedrock, solid rock in one piece.
3.vi: Dưới cùng là đá gốc, một khối đá rắn liền.
> Ba ý đi từ trên xuống dưới, cũng là từ thứ bé thấy và sờ được (đất vườn) tới thứ nằm sâu, phải đào hay nhìn vách đất mới thấy (đá gốc).
> [CẦN KIỂM] Mặt cắt đất giản lược bốn lớp: đất mặt (tầng A, sẫm màu, nhiều mùn), đất dưới (tầng B, nhạt màu hơn, thường nhiều sét hơn), đá vụn (tầng C, đá đang phong hoá), đá gốc (tầng R). Có nơi thiếu lớp, có nơi lớp rất mỏng hay rất dày. Tên tiếng Việt "đất mặt", "lớp đất dưới", "đá vụn", "đá gốc" cần chuyên môn và sách chốt.

## Khởi động

> Ba câu, DOK 1 (bảng Khởi động mới ở `_topic.md`):
> - w1 ôn bài mười một (hôm trước): nước chảy qua đất nào nhanh nhất.
> - w2 ôn bài sáu (sáu bài trước, khoảng một tuần), `true_false`, Đúng: "Plant roots can crack rock." Câu là nền cho ô Đá vụn.
> - w3 ôn bài tám (bốn bài trước): thành phần nào của đất từng là đá. Câu là nền cho ý chính hai.

### w1
id: d509dd80-beda-4859-9e70-a8384cf23f04
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-va-dat/nuoc-tham-qua-dat-nao-nhanh-hon
prompt.en: Water runs through which soil fastest?
prompt.vi: Nước chảy qua đất nào nhanh nhất?
image.brief: Dùng lại hình `explore_setup` ở bài `da-va-dat/nuoc-tham-qua-dat-nao-nhanh-hon`.
image.alt.en: Two test bottles of soil and a jug of water
image.alt.vi: Hai chai thí nghiệm đựng đất và một ca nước
hint.en: Remember the fair test in the last lesson.
hint.vi: Em nhớ lại thí nghiệm công bằng ở bài trước nhé.
explanation_correct.en: Big sandy grains leave wide gaps for water.
explanation_correct.vi: Hạt cát to để lại khe rộng cho nước chảy qua.
explanation_wrong.en: Water runs fastest through sandy soil.
explanation_wrong.vi: Nước chảy qua đất cát nhanh nhất.
> Ba lựa chọn là ba hình vẽ của bài tám, chín (một câu một kiểu hình): nắm đất nhạt màu hạt to và nắm đất sẫm màu (bộ bàn tay đeo găng của bài chín câu q4), khối đất sét (từ `clay` bài tám). `alt` chỉ tả màu, hạt (câu hỏi về tính chất). Hình câu hỏi là hai chai trước khi đổ nước, không cho thấy kết quả.

#### option w1_sandy
correct: true
label.en: sandy soil
label.vi: đất cát
image.brief: Dùng lại hình `q4_pale` ở bài `da-va-dat/cac-loai-dat-o-viet-nam`.
image.alt.en: A handful of pale soil with big grains
image.alt.vi: Nắm đất nhạt màu, hạt to

#### option w1_clay
correct: false
feedback.en: Clay grains are tiny, so water creeps through slowly.
feedback.vi: Hạt sét rất nhỏ nên nước thấm qua rất chậm.
label.en: clay soil
label.vi: đất sét
image.brief: Dùng lại hình `clay` ở bài `da-va-dat/dat-gom-nhung-gi`. Từ khoá tìm ảnh (EN): lump of wet clay soil
image.alt.en: A lump of soft clay
image.alt.vi: Một khối đất sét dẻo

#### option w1_garden
correct: false
feedback.en: Garden soil is a mix, slower than sand.
feedback.vi: Đất vườn là đất trộn, nước qua chậm hơn đất cát.
label.en: garden soil
label.vi: đất vườn
image.brief: Dùng lại hình `q4_dark` ở bài `da-va-dat/cac-loai-dat-o-viet-nam`.
image.alt.en: A handful of dark crumbly soil
image.alt.vi: Nắm đất nâu sẫm tơi xốp
> [CẦN KIỂM] Đất vườn trộn cát, bùn mịn, sét và mùn nên nước qua chậm hơn đất cát (bài mười một câu q6 dạy ý này).

### w2
id: d0794f04-2694-4def-a5df-770b661871bc
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-va-dat/da-bi-bao-mon-theo-thoi-gian
prompt.en: Plant roots can crack rock.
prompt.vi: Rễ cây có thể làm nứt đá.
image.brief: Dùng lại hình `explore_slow` ở bài `da-va-dat/da-bi-bao-mon-theo-thoi-gian`. Từ khoá tìm ảnh (EN): trees planted on hillside green slope
image.alt.en: Trees growing on a hillside
image.alt.vi: Cây xanh mọc trên sườn đồi
answer: true
hint.en: Remember the lesson about weathering.
hint.vi: Em nhớ lại bài học về phong hoá nhé.
explanation_correct.en: Roots grow into cracks and slowly push rock apart.
explanation_correct.vi: Rễ len vào khe đá và dần đẩy đá nứt ra.
explanation_wrong.en: Growing roots push into cracks and split rock.
explanation_wrong.vi: Rễ lớn dần trong khe, làm đá nứt ra.
feedback_false.en: Tree roots can split an old stone wall.
feedback_false.vi: Rễ cây làm nứt được cả bức tường đá cũ.
> Bài sáu dạy ý này ở ô Phong hoá ("roots push into cracks") và câu q6. Hình câu hỏi là sườn đồi phủ cây, không thấy rễ trên đá (không phải bằng chứng). Chữ EN khác câu w2 của bài tám ("Weathering breaks rock into small pieces."), để không trùng câu.

### w3
id: 02e4994b-37e2-4b00-a792-03f21ddb256b
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-va-dat/dat-gom-nhung-gi
prompt.en: Which part of soil was once rock?
prompt.vi: Thành phần nào của đất từng là đá?
image.brief: Dùng lại hình `explore_jar` ở bài `da-va-dat/dat-gom-nhung-gi`.
image.alt.en: A jar of water with layers of soil
image.alt.vi: Lọ nước có đất lắng thành từng lớp
hint.en: Think about what weathering breaks rock into.
hint.vi: Em nghĩ xem phong hoá làm đá vỡ thành gì nhé.
explanation_correct.en: Sand is tiny bits of broken rock.
explanation_correct.vi: Cát là những mảnh đá vụn rất nhỏ.
explanation_wrong.en: Sand grains are bits of rock broken long ago.
explanation_wrong.vi: Hạt cát là mảnh đá vỡ ra từ rất lâu.
> Ba lựa chọn là ba món kệ Chơi bài tám (cùng là hình vẽ), đúng ba nhóm của kệ đó: mảnh đá, chất hữu cơ, nước. Hình câu hỏi là lọ đất lắng của bài tám (hình vẽ), không chỉ thành phần nào.

#### option w3_sand
correct: true
label.en: sand
label.vi: cát
image.brief: Dùng lại hình `tray_sand` ở bài `da-va-dat/dat-gom-nhung-gi`. Từ khoá tìm ảnh (EN): pile of sand close up grains
image.alt.en: A small pile of sand
image.alt.vi: Một đống cát nhỏ

#### option w3_leaves
correct: false
feedback.en: Rotting leaves come from plants, not rock.
feedback.vi: Lá mục có từ cây cối, không phải từ đá.
label.en: rotting leaves
label.vi: lá mục
image.brief: Dùng lại hình `tray_rotting_leaves` ở bài `da-va-dat/dat-gom-nhung-gi`. Từ khoá tìm ảnh (EN): rotting leaves on soil close up
image.alt.en: A pile of rotting leaves
image.alt.vi: Một nắm lá mục

#### option w3_rain
correct: false
feedback.en: Rain falls from clouds, not from rock.
feedback.vi: Nước mưa rơi từ mây, không phải từ đá.
label.en: rain
label.vi: nước mưa
image.brief: Dùng lại hình `tray_rain` ở bài `da-va-dat/dat-gom-nhung-gi`. Từ khoá tìm ảnh (EN): raindrops falling on soil close up
image.alt.en: Raindrops falling on soil
image.alt.vi: Giọt mưa rơi xuống đất

## Học

> Bốn ô, từ trên xuống dưới, mỗi ô một lớp. Bốn ô dùng **cùng một hình gốc** mặt cắt đất đá (hình giấy cắt style E, phương án thay đã dùng 22/11; dòng `>` dưới ô `explore_topsoil`), mỗi bản designer giữ rõ một lớp và làm nhạt các lớp còn lại, như cách làm ảnh quả bơ của *Bên trong Trái Đất*. Bé thấy cả bốn lớp nằm chồng lên nhau và vị trí của từng lớp.
> Nơi thấy được các lớp (vách đất ven đường, bờ sông lở, hố đào) dạy ở kệ Chơi, không chiếm ô Học.

### explore
id: 6f5a84bf-9d7e-46e3-b3a6-fc6ef8ae6543
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_topsoil
label.en: Topsoil
label.vi: Đất mặt
color: gi_dong
sentence.en: Topsoil on top is dark and full of humus.
sentence.vi: Lớp đất mặt trên cùng sẫm màu và có nhiều mùn.
image.brief: [tự vẽ] Giấy cắt style E, hình gốc của bài: mặt cắt ngang một khoảnh đất nhìn thẳng, từ trên xuống: dải cỏ xanh, dải đất mặt nâu sẫm có rễ trắng mảnh và một con giun, dải đất dưới vàng nâu nhạt, dải đá vụn góc cạnh lẫn đất, dưới cùng là khối đá gốc liền; đá vụn và đá gốc tô nâu đá như lớp vỏ ở *Bên trong Trái Đất* và bài mười ba, mười bốn; không nét viền, không chữ, không mũi tên, không bản đồ, không bờ biển. Bốn ô Học dùng cùng hình gốc; bản này giữ rõ lớp đất mặt, làm nhạt ba lớp dưới. Thẻ `q2_topsoil` và thẻ `topsoil_card` dùng lại.
image.alt.en: A cut in the ground, the dark top layer
image.alt.vi: Vách đất, tô rõ lớp sẫm màu trên cùng
examples.1.en: dark and crumbly
examples.1.vi: sẫm màu, tơi xốp
examples.2.en: full of roots
examples.2.vi: nhiều rễ cây
examples.3.en: worms and ants live here
examples.3.vi: giun, kiến sống ở đây
examples.4.en: a thin top layer
examples.4.vi: một lớp mỏng trên cùng
> **Phương án thay đã dùng (SK-063 mục E; designer 22/11):** không có ảnh thật hợp lệ thấy đủ bốn lớp (ảnh tìm được thiếu lớp đá vụn hay đá gốc, hoặc có thước, người, bảng chữ), nên bốn ô, ba thẻ câu q2 và thẻ `topsoil_card` là hình giấy cắt style E, cùng một kiểu hình. Đá vụn, đá gốc tô nâu đá (bản phương án cũ ghi "xám") để đá gốc cùng màu lớp vỏ ở *Bên trong Trái Đất* và bài mười ba, mười bốn. Designer đã ghi vào `_topic.md` mục Quy ước hình và SK-063. `alt` bốn ô giữ. Chữ bé nghe không đổi.

#### group explore_subsoil
label.en: Subsoil
label.vi: Lớp đất dưới
color: vang_hoe
sentence.en: Below the topsoil is paler soil with less humus.
sentence.vi: Dưới lớp đất mặt là lớp đất nhạt màu hơn, ít mùn hơn.
image.brief: [tự vẽ] Cùng hình giấy cắt gốc của ô `explore_topsoil`; bản này giữ rõ lớp đất dưới vàng nâu nhạt, làm nhạt các lớp còn lại. Không có chữ. Thẻ `q2_subsoil` dùng lại.
image.alt.en: A cut in the ground, the paler soil layer
image.alt.vi: Vách đất, tô rõ lớp đất nhạt màu
examples.1.en: paler in colour
examples.1.vi: màu nhạt hơn
examples.2.en: often more clay
examples.2.vi: thường nhiều đất sét hơn
examples.3.en: harder to dig
examples.3.vi: khó đào hơn
examples.4.en: only long roots reach it
examples.4.vi: chỉ rễ dài mới xuống tới
> [CẦN KIỂM] Lớp đất dưới thường nhạt màu hơn vì ít mùn, thường nhiều sét hơn, chặt hơn.

#### group explore_broken_rock
label.en: Broken rock
label.vi: Đá vụn
color: cham
sentence.en: Next come chunks of rock, slowly breaking apart.
sentence.vi: Tiếp theo là những mảnh đá đang vỡ dần ra.
image.brief: [tự vẽ] Cùng hình giấy cắt gốc của ô `explore_topsoil`; bản này giữ rõ lớp đá vụn góc cạnh màu nâu đá lẫn đất, làm nhạt các lớp còn lại. Không có chữ.
image.alt.en: A cut in the ground, the broken rock layer
image.alt.vi: Vách đất, tô rõ lớp đá vụn
examples.1.en: big and small chunks
examples.1.vi: mảnh to, mảnh nhỏ
examples.2.en: water and roots keep breaking it
examples.2.vi: nước và rễ cây làm đá vỡ thêm
examples.3.en: it slowly becomes new soil
examples.3.vi: dần dần thành đất mới
> Nối bài sáu (phong hoá) và bài tám (đất có mảnh đá rất nhỏ) bằng ví dụ hai, ba; không dùng lại chữ "weathering" ở câu của ô để ô không lặp câu bài sáu.

#### group explore_bedrock
label.en: Bedrock
label.vi: Đá gốc
color: do_son
sentence.en: At the bottom is bedrock, solid rock in one piece.
sentence.vi: Dưới cùng là đá gốc, một khối đá rắn liền.
image.brief: [tự vẽ] Cùng hình giấy cắt gốc của ô `explore_topsoil`; bản này giữ rõ khối đá gốc nâu đá ở dưới cùng, làm nhạt các lớp bên trên. Không có chữ. Thẻ `q2_bedrock` dùng lại.
image.alt.en: A cut in the ground, the solid rock at the bottom
image.alt.vi: Vách đất, tô rõ khối đá rắn dưới cùng
examples.1.en: solid, not broken up
examples.1.vi: rắn chắc, chưa vỡ ra
examples.2.en: it goes down very deep
examples.2.vi: kéo dài xuống rất sâu
examples.3.en: part of Earth's crust
examples.3.vi: là một phần của vỏ Trái Đất
examples.4.en: in some places it shows at the top
examples.4.vi: có nơi đá gốc lộ ra trên mặt đất
> Ví dụ ba bắc cầu sang bài mười ba (vỏ Trái Đất), dùng chữ `crust` bé đã học ở *Bên trong Trái Đất*. [CẦN KIỂM] Đá gốc là phần trên của vỏ Trái Đất; có nơi đá gốc lộ ra (núi đá, lòng suối).

### new_words
id: b94e93cd-fd4a-430f-8064-775a6f9f86ef
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: topsoil, subsoil, bedrock

## Chơi

> "Tìm ba nơi thấy được các lớp đất đá". Bé chọn một vách đất ven đường, một bờ sông lở, một hố đào. Không chọn mặt đất phẳng, nơi các lớp bị che kín. Trò chơi dùng ngay ba ý chính: các lớp nằm dưới mặt đất, chỉ thấy khi đất bị cắt ra.
> - Mỗi nhóm có một ảnh ở nơi khác trên thế giới và một ảnh hợp cảnh Việt Nam nếu có ảnh hợp lệ (G5): vách đồi bị xẻ làm đường và vách đất đỏ ven đường; bờ sông lở và bờ suối; hố đào giữa ruộng và hố đào tròn (brief cũ là giếng đào; không có ảnh hợp lệ, designer 22/11).
> - Ba món bẫy là mặt đất phẳng, mỗi món giống một nhóm ở một điểm: bãi cỏ (cũng ven đường), vũng nước trên đường đất (cũng có nước như bờ sông), ruộng lúa phẳng (cũng là chỗ người ta làm đất). Nhãn bẫy tả vật, cùng dạng với nhãn món đúng.
> - Cả kệ là ảnh chụp. Không có người, không có cảnh sạt lở có nhà, xe (mục Thiên nhiên dữ dội ở `_topic.md`).

### tray
id: 0c3679be-f273-4421-ba53-79580dfb44b1
type: build_tray
version: 1
prompt.en: Find three places where soil layers show
prompt.vi: Tìm ba nơi thấy được các lớp đất đá
capacity: 3
success_when: all_required_and_no_limit
messages.start.en: Find a road cut, a riverbank and a dug hole.
messages.start.vi: Em tìm một vách đất ven đường, một bờ sông lở và một hố đào nhé.
messages.full.en: No more room! Tap one to take it off.
messages.full.vi: Hết chỗ rồi! Em chạm vào để bỏ ra nhé.
messages.balanced.en: Great! Where the ground is cut open, layers show.
messages.balanced.vi: Tuyệt! Chỗ nào đất bị cắt ra, chỗ đó thấy các lớp.
messages.has_limited.en: Flat ground hides the layers underneath.
messages.has_limited.vi: Mặt đất phẳng che kín các lớp bên dưới.
messages.missing.tray_road_group.en: You still need a road cut.
messages.missing.tray_road_group.vi: Em còn thiếu một vách đất ven đường.
messages.missing.tray_river_group.en: You still need a worn riverbank.
messages.missing.tray_river_group.vi: Em còn thiếu một bờ sông lở.
messages.missing.tray_hole_group.en: You still need a dug hole.
messages.missing.tray_hole_group.vi: Em còn thiếu một hố đào.

#### group tray_road_group
label.en: Road cuts
label.vi: Vách đất ven đường
color: vang_hoe
role: required

#### group tray_river_group
label.en: Riverbanks
label.vi: Bờ sông lở
color: cham
role: required

#### group tray_hole_group
label.en: Dug holes
label.vi: Hố đào
color: do_son
role: required

#### group tray_flat_group
label.en: No layers showing
label.vi: Không thấy các lớp
color: nau_dat
role: limit

#### item tray_road_cut
label.en: Hill cut for a road
label.vi: Đồi bị xẻ làm đường
group: tray_road_group
image.brief: [ảnh] Một quả đồi bị xẻ ngang để làm đường, vách xẻ cao thấy rõ lớp đất trên cùng và nhiều lớp đá bên dưới, chụp từ bên kia đường; ưu tiên ảnh USGS (phạm vi công cộng); không có xe, không có người, không có biển báo có chữ. Từ `layer` dùng lại ảnh này. Từ khoá tìm ảnh (EN): road cut rock layers hillside
image.alt.en: A hill cut open beside a road
image.alt.vi: Quả đồi bị xẻ bên đường

#### item tray_lawn
label.en: Grass lawn
label.vi: Bãi cỏ
group: tray_flat_group
image.brief: [ảnh] Một bãi cỏ xanh phẳng, chụp chéo gần mặt đất, không thấy đất bên dưới; không có người, không có đồ vật, không có chữ. Câu q1 dùng lại ảnh này (hình câu hỏi). Từ khoá tìm ảnh (EN): flat green grass lawn
image.alt.en: A flat green lawn
image.alt.vi: Bãi cỏ xanh phẳng

#### item tray_riverbank
label.en: Worn riverbank
label.vi: Bờ sông bị lở
group: tray_river_group
image.brief: [ảnh] Một bờ sông bị nước bào thành vách đứng, chụp gần vừa từ phía sông, thấy rõ lớp đất sẫm màu trên cùng có rễ cỏ thòng xuống và các lớp đất, cát nhạt màu bên dưới; khác ảnh `explore_erosion` của bài sáu (ảnh đó chụp xa); không có nhà, không có người, không có thuyền, không có cảnh lũ. Từ khoá tìm ảnh (EN): eroded riverbank soil layers close
image.alt.en: A steep riverbank with layers
image.alt.vi: Bờ sông dựng đứng có nhiều lớp

#### item tray_soil_pit
label.en: Deep pit in a field
label.vi: Hố đào sâu giữa đồng
group: tray_hole_group
image.brief: [ảnh] Một hố đào sâu hình chữ nhật giữa cánh đồng, nhìn chéo xuống thành hố thấy các lớp đất màu khác nhau từ trên xuống; ưu tiên ảnh hố khảo sát đất của USDA NRCS (phạm vi công cộng); không có người trong hố, không có thước, xẻng, nhãn hay chữ. Câu q2 dùng lại ảnh này (hình câu hỏi). Từ khoá tìm ảnh (EN): soil pit profile field USDA
image.alt.en: A deep pit dug in a field
image.alt.vi: Hố đào sâu giữa đồng

#### item tray_puddle
label.en: Puddle on a dirt path
label.vi: Vũng nước trên đường đất
group: tray_flat_group
image.brief: [ảnh] Một vũng nước mưa đọng trên con đường đất phẳng, chụp chéo gần mặt đất; không có người, không có xe, không có dấu chân lộn xộn, không có chữ. Từ khoá tìm ảnh (EN): puddle on dirt path
image.alt.en: A puddle on a flat dirt path
image.alt.vi: Vũng nước trên đường đất phẳng

#### item tray_red_cut
label.en: Red earth bank by a road
label.vi: Vách đất đỏ ven đường
group: tray_road_group
image.brief: [ảnh] Vách đất đỏ ven một con đường đồi vùng nhiệt đới (Tây Nguyên hay nơi khác có đất đỏ), thấy lớp đất đỏ dày bên trên và đá vụn màu khác ở chân vách, chụp gần vừa; không có xe, không có người, không có chữ. Không có ảnh Việt Nam hợp giấy phép thì lấy vách đất đỏ ở nước khác, ghi ở file chọn ảnh. Từ khoá tìm ảnh (EN): red soil road cut laterite bank
image.alt.en: A red earth bank beside a road
image.alt.vi: Vách đất đỏ bên đường

#### item tray_stream_bank
label.en: Stream bank
label.vi: Bờ suối
group: tray_river_group
image.brief: [ảnh] Một con suối nhỏ khoét vào bờ đất, chụp gần, thấy rễ cây lộ ra và lớp đất trên cùng nằm trên lớp sỏi đá; không có người, không có chữ. Từ khoá tìm ảnh (EN): stream cut bank exposed roots soil
image.alt.en: A small stream cutting into its bank
image.alt.vi: Con suối nhỏ khoét vào bờ đất

#### item tray_rice_field
label.en: Flat rice field
label.vi: Ruộng lúa phẳng
group: tray_flat_group
image.brief: Dùng lại hình `q2_rice` ở bài `khung-long/trai-dat-rat-lau-ve-truoc`. Từ khoá tìm ảnh (EN): green rice paddy field Vietnam wide view
image.alt.en: A green rice field
image.alt.vi: Ruộng lúa xanh

#### item tray_well
label.en: Round dug hole
label.vi: Hố đào tròn
group: tray_hole_group
image.brief: [ảnh] Nhìn từ miệng xuống một cái giếng đất vừa đào, chưa xây thành, thấy vách giếng có các lớp đất màu khác nhau; không có người, không có dây, gàu có chữ, không có nhãn. Ảnh khó tìm: không có thì lấy một hố đào tròn sâu thấy vách đất nhiều lớp (hố trồng cây lớn, hố khảo sát), nhãn đổi thành "Round dug hole" · "Hố đào tròn" và ghi vào file chọn ảnh. Từ khoá tìm ảnh (EN): hand dug well unlined soil wall
image.alt.en: Looking down into a deep, round dug hole
image.alt.vi: Nhìn xuống một hố đào tròn, sâu
> Ảnh thật (designer 22/11, SK-063): không có ảnh giếng đất mới đào mà không có người, nên dùng phương án thay của brief: hố đào tròn sâu nhìn từ miệng xuống. Nhãn đổi từ "Newly dug well" · "Giếng mới đào" sang "Round dug hole" · "Hố đào tròn"; `alt` sửa theo ảnh. Key `tray_well` giữ (file chọn ảnh và bài mười bốn trỏ vào). Chạy lại `tts` cho hai chuỗi nhãn.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `single_choice` (q1, q5), `fill_blank_bank` (q2), `multi_choice` (q3, hai đáp án đúng), `order_sequence` (q4, `version` 2), `true_false` (q6). Mọi câu có hình ở câu hỏi; mọi lựa chọn, thẻ từ, thẻ xếp thứ tự có hình; một câu một kiểu hình (q2 toàn hình giấy cắt, các câu khác toàn ảnh chụp).
> Câu q1, q4 dùng ảnh **chụp gần từng lớp** (không dùng bốn bản làm nổi của hình mặt cắt đất): bản làm nổi cho thấy vị trí trên dưới, sẽ lộ đáp án câu "lớp nào trên cùng" và câu xếp thứ tự. Câu q2 dùng bốn bản làm nổi vì câu đó hỏi tên, không hỏi vị trí.

### q1
id: 3098b65d-6a09-4aae-9c5c-0186b000b630
format: single_choice
version: 1
dok: 1
prompt.en: Which one is topsoil?
prompt.vi: Đâu là đất mặt?
image.brief: Dùng lại hình `tray_lawn`. Từ khoá tìm ảnh (EN): flat green grass lawn
image.alt.en: A flat green lawn
image.alt.vi: Bãi cỏ xanh phẳng
hint.en: Think where roots and worms live.
hint.vi: Em nghĩ xem rễ cây và giun sống ở đâu nhé.
explanation_correct.en: Falling leaves keep feeding this dark top layer.
explanation_correct.vi: Lá rụng xuống luôn nuôi lớp đất sẫm màu trên cùng này.
explanation_wrong.en: Topsoil is dark and crumbly, with roots in it.
explanation_wrong.vi: Đất mặt sẫm màu, tơi xốp, có rễ cây.
> DOK 1: nhận ra lớp đất mặt qua vẻ ngoài (ô Đất mặt). Ba ảnh chụp gần, cùng khung vuông, cùng cỡ; nhãn gọi tên lớp, `alt` chỉ tả vẻ ngoài.

#### option q1_topsoil
correct: true
label.en: topsoil
label.vi: đất mặt
image.brief: [ảnh] Chụp gần một nắm hay một mảng đất mặt nâu sẫm gần đen, tơi thành cục nhỏ, có rễ cỏ trắng mảnh và vụn lá mục, chụp từ trên xuống, nền là chính mặt đất; không có tay, không có dụng cụ, không có chữ. Câu q4, từ `topsoil` và thẻ `topsoil_card` dùng lại ảnh này. Từ khoá tìm ảnh (EN): dark topsoil close up roots crumbly
image.alt.en: Dark crumbly soil with thin roots
image.alt.vi: Đất sẫm màu tơi xốp, có rễ nhỏ

#### option q1_bedrock
correct: false
feedback.en: That is solid rock, at the very bottom.
feedback.vi: Đó là khối đá rắn, nằm dưới cùng.
label.en: bedrock
label.vi: đá gốc
image.brief: [ảnh] Chụp gần một mặt đá gốc xám liền khối, có vài khe nứt thẳng, không có đất phủ (như đá gốc lộ ở chân vách đất hay lòng suối cạn), cùng khung với hai ảnh kia; không có người, không có búa, không có chữ. Câu q4 và từ `bedrock` dùng lại ảnh này. Từ khoá tìm ảnh (EN): bedrock surface close up solid rock
image.alt.en: A dark grey surface of solid rock
image.alt.vi: Mặt đá xám sẫm liền khối
> Ảnh thật (designer 22/11, SK-063): mặt đá phiến xám sẫm chụp gần, liền khối, không thấy khe nứt thẳng như brief. Giữ ảnh, `alt` sửa theo ảnh (mọi chỗ dùng lại ở bài này, bài mười ba câu w1, bài mười bốn câu w3, q5 chép theo). Không câu nào nói tới khe nứt; chữ bé nghe không đổi.

#### option q1_broken
correct: false
feedback.en: Those are chunks of rock, under the soil.
feedback.vi: Đó là những mảnh đá, nằm dưới lớp đất.
label.en: broken rock
label.vi: đá vụn
image.brief: [ảnh] Chụp gần một mảng đá vụn góc cạnh to nhỏ lẫn ít đất nâu nhạt (đá đang phong hoá), cùng khung với hai ảnh kia; không có cỏ, không có tay, không có chữ. Câu q4 dùng lại ảnh này. Từ khoá tìm ảnh (EN): weathered rock fragments soil close up
image.alt.en: Sharp chunks of rock mixed with soil
image.alt.vi: Mảnh đá góc cạnh lẫn đất

### q2
id: bbd7bd44-8d7c-42c5-b6a3-107bd7c3945c
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `tray_soil_pit`. Từ khoá tìm ảnh (EN): soil pit profile field USDA
image.alt.en: A deep pit dug in a field
image.alt.vi: Hố đào sâu giữa đồng
sentence.en: The solid layer at the very bottom is {1}.
sentence.vi: Lớp rắn chắc nằm dưới cùng là {1}.
answers: q2_bedrock
hint.en: Think of rock that has not broken up yet.
hint.vi: Em nghĩ tới khối đá chưa bị vỡ ra nhé.
explanation_correct.en: Bedrock goes down deep and is part of the crust.
explanation_correct.vi: Đá gốc kéo dài xuống sâu, là một phần của vỏ Trái Đất.
explanation_wrong.en: Bedrock is the solid rock under all the layers.
explanation_wrong.vi: Đá gốc là khối đá rắn dưới tất cả các lớp.
> Câu Từ mới: ô trống là từ core `bedrock`; hai thẻ sai cũng là từ core của bài (cùng loại từ). Câu không có chữ "rock", gốc của "bedrock". Ba thẻ là ba bản làm nổi của hình giấy cắt ô Học (cùng kiểu hình).

#### bank q2_topsoil
label.en: topsoil
label.vi: đất mặt
feedback.en: Topsoil is the dark layer right at the top.
feedback.vi: Đất mặt là lớp sẫm màu nằm trên cùng.
image.brief: Dùng lại hình `explore_topsoil`.
image.alt.en: A cut in the ground, the dark top layer
image.alt.vi: Vách đất, tô rõ lớp sẫm màu trên cùng

#### bank q2_bedrock
label.en: bedrock
label.vi: đá gốc
image.brief: Dùng lại hình `explore_bedrock`.
image.alt.en: A cut in the ground, the solid rock at the bottom
image.alt.vi: Vách đất, tô rõ khối đá rắn dưới cùng

#### bank q2_subsoil
label.en: subsoil
label.vi: lớp đất dưới
feedback.en: Subsoil is soft soil, above the rock.
feedback.vi: Lớp đất dưới vẫn là đất, nằm trên đá.
image.brief: Dùng lại hình `explore_subsoil`.
image.alt.en: A cut in the ground, the paler soil layer
image.alt.vi: Vách đất, tô rõ lớp đất nhạt màu

### q3
id: 15c6fe73-8e7e-438b-9896-70dfb18dd174
format: multi_choice
version: 1
dok: 2
prompt.en: What would you find in the topsoil?
prompt.vi: Trong lớp đất mặt, em sẽ thấy những gì?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: Dùng lại hình `tray_road_cut`. Từ khoá tìm ảnh (EN): road cut rock layers hillside
image.alt.en: A hill cut open beside a road
image.alt.vi: Quả đồi bị xẻ bên đường
hint.en: Think where living things can dig and grow.
hint.vi: Em nghĩ xem sinh vật đào hang, mọc rễ ở đâu nhé.
explanation_correct.en: Topsoil is full of life, roots and humus.
explanation_correct.vi: Lớp đất mặt đầy sự sống, rễ cây và mùn.
explanation_wrong.en: Worms and roots live in the topsoil, not in rock.
explanation_wrong.vi: Giun và rễ cây sống trong đất mặt, không ở trong đá.
> DOK 2: ghép bài mười (sự sống trong đất) với ô Đất mặt. Mỏ đá có sức hút vì cũng là nơi đào sâu xuống đất, nhưng ở đó là đá rắn. Ba ảnh chụp; hai đáp án đúng.

#### option q3_worm
correct: true
label.en: earthworms
label.vi: giun đất
image.brief: Dùng lại hình `earthworm` ở bài `da-va-dat/the-nao-la-dat-tot`. Từ khoá tìm ảnh (EN): earthworm on moist soil close up
image.alt.en: An earthworm on damp soil
image.alt.vi: Con giun đất trên đất ẩm

#### option q3_roots
correct: true
label.en: plant roots
label.vi: rễ cây
image.brief: Dùng lại hình `explore_roots` ở bài `da-va-dat/the-nao-la-dat-tot`. Từ khoá tìm ảnh (EN): plant roots in soil close up
image.alt.en: Plant roots spreading through soil
image.alt.vi: Rễ cây len trong đất

#### option q3_solid_rock
correct: false
feedback.en: Solid rock lies far below, under the soil.
feedback.vi: Đá rắn liền nằm sâu bên dưới lớp đất.
label.en: solid rock
label.vi: đá rắn liền
image.brief: Dùng lại hình `quarry` ở bài `da-va-dat/lam-quen-voi-da`. Từ khoá tìm ảnh (EN): open pit stone quarry terraces
image.alt.en: An open quarry
image.alt.vi: Mỏ đá lộ thiên

### q4
id: 6a25982a-cfc5-4742-b192-9f39722b3c21
format: order_sequence
version: 2
dok: 2
prompt.en: Put the layers in order, from top to bottom.
prompt.vi: Xếp các lớp theo thứ tự, từ trên xuống dưới.
image.brief: Dùng lại hình `tray_well`. Từ khoá tìm ảnh (EN): hand dug well unlined soil wall
image.alt.en: Looking down into a deep, round dug hole
image.alt.vi: Nhìn xuống một hố đào tròn, sâu
answer: q4_topsoil, q4_subsoil, q4_broken, q4_bedrock
hint.en: Start with the layer where roots grow.
hint.vi: Em bắt đầu từ lớp có rễ cây mọc nhé.
explanation_correct.en: Dig a deep hole, and you pass all four.
explanation_correct.vi: Đào một hố thật sâu là đi qua cả bốn lớp.
> 22/11: `explanation_correct` đổi "well" · "giếng" thành "hole" · "hố" cho khớp món kệ `tray_well` nay là hố đào tròn (hình câu hỏi dùng lại ảnh đó). Chạy lại `tts` cho hai chuỗi.
explanation_wrong.en: Topsoil, subsoil, broken rock, then bedrock at the bottom.
explanation_wrong.vi: Đất mặt, lớp đất dưới, đá vụn, rồi đá gốc dưới cùng.
> DOK 2: xếp bốn lớp theo thứ tự, mỗi thẻ là ảnh chụp gần một lớp (không cho thấy vị trí). Thẻ trong file không theo thứ tự đúng. `order_sequence` không có `feedback`; app đọc `hint`. Gợi ý chỉ bước đầu, không nói cả chuỗi.

#### item q4_broken
label.en: broken rock
label.vi: đá vụn
image.brief: Dùng lại hình `q1_broken`. Từ khoá tìm ảnh (EN): weathered rock fragments soil close up
image.alt.en: Sharp chunks of rock mixed with soil
image.alt.vi: Mảnh đá góc cạnh lẫn đất

#### item q4_topsoil
label.en: topsoil
label.vi: đất mặt
image.brief: Dùng lại hình `q1_topsoil`. Từ khoá tìm ảnh (EN): dark topsoil close up roots crumbly
image.alt.en: Dark crumbly soil with thin roots
image.alt.vi: Đất sẫm màu tơi xốp, có rễ nhỏ

#### item q4_bedrock
label.en: bedrock
label.vi: đá gốc
image.brief: Dùng lại hình `q1_bedrock`. Từ khoá tìm ảnh (EN): bedrock surface close up solid rock
image.alt.en: A dark grey surface of solid rock
image.alt.vi: Mặt đá xám sẫm liền khối

#### item q4_subsoil
label.en: subsoil
label.vi: lớp đất dưới
image.brief: [ảnh] Chụp gần một mảng đất vàng nâu nhạt, chặt, hơi dính (lớp đất dưới), ít rễ, không có vụn lá, cùng khung với ba ảnh chụp gần kia; không có tay, không có chữ. Từ `subsoil` dùng lại ảnh này. Từ khoá tìm ảnh (EN): pale subsoil clay close up
image.alt.en: Pale, packed soil with few roots
image.alt.vi: Đất nhạt màu, chặt, ít rễ

### q5
id: 2debc883-9925-462f-85ca-eb9db88daa73
format: single_choice
version: 1
dok: 2
prompt.en: Why is topsoil darker than the soil below?
prompt.vi: Vì sao đất mặt sẫm màu hơn lớp đất bên dưới?
image.brief: Dùng lại hình `explore_organic` ở bài `da-va-dat/dat-gom-nhung-gi`. Từ khoá tìm ảnh (EN): topsoil roots organic matter soil profile
image.alt.en: Dark topsoil with roots and bits of leaf
image.alt.vi: Lớp đất mặt sẫm màu có rễ cây và vụn lá
hint.en: Think what falls onto the ground every year.
hint.vi: Em nghĩ xem năm nào cũng có gì rơi xuống mặt đất nhé.
explanation_correct.en: Rotted leaves and roots turn into dark humus.
explanation_correct.vi: Lá và rễ mục thành mùn sẫm màu.
explanation_wrong.en: Humus from rotted leaves makes topsoil dark.
explanation_wrong.vi: Mùn từ lá mục làm đất mặt sẫm màu.
> DOK 2: giải thích một điều bé thấy bằng ý của bài mười (lá mục thành mùn) và bài tám (chất hữu cơ làm đất sẫm màu hơn). Hai lựa chọn sai là hai thứ cũng có trong đất (cát, sỏi), làm đất nhạt màu hay sáng màu hơn. Ba ảnh chụp gần cùng khung.
> [CẦN KIỂM] Mùn làm đất mặt sẫm màu.

#### option q5_humus
correct: true
label.en: more humus
label.vi: nhiều mùn hơn
image.brief: Dùng lại hình `explore_humus` ở bài `da-va-dat/the-nao-la-dat-tot`. Từ khoá tìm ảnh (EN): leaf litter humus forest floor close up
image.alt.en: Dark, rotting leaves on the forest floor
image.alt.vi: Lá mục sẫm màu trên mặt đất rừng

#### option q5_sand
correct: false
feedback.en: Sand is pale, so it would make soil lighter.
feedback.vi: Cát màu nhạt, sẽ làm đất sáng màu hơn.
label.en: more sand
label.vi: nhiều cát hơn
image.brief: [ảnh] Chụp gần một mảng cát vàng nhạt, khô, thấy rõ từng hạt, cùng khung vuông với hai ảnh kia; không có vỏ ốc, không có dấu chân, không có chữ. Từ khoá tìm ảnh (EN): pale sand grains close up
image.alt.en: Pale sand, close up
image.alt.vi: Cát vàng nhạt chụp gần

#### option q5_stones
correct: false
feedback.en: Small stones are found deeper, near broken rock.
feedback.vi: Sỏi đá nhỏ thường nằm sâu hơn, gần lớp đá vụn.
label.en: more small stones
label.vi: nhiều sỏi nhỏ hơn
image.brief: [ảnh] Chụp gần một nắm sỏi nhỏ màu xám, góc cạnh, nằm trên đất, cùng khung vuông với hai ảnh kia; không có tay, không có chữ. Từ khoá tìm ảnh (EN): small grey gravel close up
image.alt.en: Small grey stones, close up
image.alt.vi: Sỏi nhỏ màu xám chụp gần

### q6
id: 8e00496f-f2ca-49f3-b5ca-79f2d36fa8f4
format: true_false
version: 1
dok: 3
misconception: soil_goes_down_forever
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Under our garden, there is soil all the way down.
statement.vi: Dưới vườn nhà mình, xuống sâu mãi vẫn toàn là đất.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: Dùng lại hình `q6` ở bài `da-va-dat/dat-gom-nhung-gi`. Từ khoá tìm ảnh (EN): vegetable garden beds village Vietnam
image.alt.en: A vegetable garden
image.alt.vi: Góc vườn rau
hint.en: Think of a road cut or a worn riverbank.
hint.vi: Em nghĩ tới vách đất ven đường hay bờ sông lở nhé.
explanation_correct.en: Dig deep enough, and you reach broken rock, then bedrock.
explanation_correct.vi: Đào đủ sâu, em sẽ gặp đá vụn, rồi tới đá gốc.
explanation_wrong.en: Soil is only a thin layer on top of rock.
explanation_wrong.vi: Đất chỉ là một lớp mỏng phủ trên đá.
feedback_true.en: Deep down, the soil ends and rock begins.
feedback_true.vi: Xuống đủ sâu, hết đất là tới đá.
> DOK 3: bé áp ý chính ba vào một nơi mới (vườn nhà mình, chỉ thấy mặt đất) bằng bằng chứng đã thấy ở kệ Chơi (nơi đất bị cắt ra đều có đá ở dưới). Lời Na mười từ; cả màn khoảng mười bảy từ EN. Đáp án Sai; `explanation_correct` đứng một mình được.
> Hình là tình huống (vườn rau, chỉ thấy mặt đất), không phải bằng chứng.

## Từ vựng

### topsoil
id: 6da62f89-128a-49bc-87be-947c2073dcf7
tier: core
term.en: topsoil
term.vi: đất mặt
example.en: Plant roots grow in the dark topsoil.
example.vi: Rễ cây mọc trong lớp đất mặt sẫm màu.
image.brief: Dùng lại hình `q1_topsoil`. Từ khoá tìm ảnh (EN): dark topsoil close up roots crumbly
image.alt.en: Dark crumbly soil with thin roots
image.alt.vi: Đất sẫm màu tơi xốp, có rễ nhỏ

### subsoil
id: 9d7ac7c5-60b9-4d3c-8aaf-b80f09d96f30
tier: core
term.en: subsoil
term.vi: lớp đất dưới
example.en: Subsoil is paler and harder to dig.
example.vi: Lớp đất dưới nhạt màu hơn và khó đào hơn.
image.brief: Dùng lại hình `q4_subsoil`. Từ khoá tìm ảnh (EN): pale subsoil clay close up
image.alt.en: Pale, packed soil with few roots
image.alt.vi: Đất nhạt màu, chặt, ít rễ
> [CẦN KIỂM] Tên "lớp đất dưới" cho subsoil (sách có thể gọi "tầng đất dưới").

### bedrock
id: 59d0bba2-dbeb-4726-9758-634cc616fb81
tier: core
term.en: bedrock
term.vi: đá gốc
example.en: Bedrock lies under all the soil.
example.vi: Đá gốc nằm dưới tất cả các lớp đất.
image.brief: Dùng lại hình `q1_bedrock`. Từ khoá tìm ảnh (EN): bedrock surface close up solid rock
image.alt.en: A dark grey surface of solid rock
image.alt.vi: Mặt đá xám sẫm liền khối

### layer
id: 029bb8f1-d3ca-4f34-996d-e26239e19cb4
tier: extra
term.en: layer
term.vi: lớp
example.en: A road cut shows many layers.
example.vi: Vách đất ven đường cho thấy nhiều lớp.
image.brief: Dùng lại hình `tray_road_cut`. Từ khoá tìm ảnh (EN): road cut rock layers hillside
image.alt.en: A hill cut open beside a road
image.alt.vi: Quả đồi bị xẻ bên đường
> Ôn có chủ ý: `layer` là từ core ở *Bên trong Trái Đất*.

### humus
id: 7a1a91fc-3bfe-4492-a8c9-065312debe3e
tier: extra
term.en: humus
term.vi: mùn
example.en: Humus makes the topsoil dark.
example.vi: Mùn làm lớp đất mặt sẫm màu.
image.brief: Dùng lại hình `explore_humus` ở bài `da-va-dat/the-nao-la-dat-tot`. Từ khoá tìm ảnh (EN): leaf litter humus forest floor close up
image.alt.en: Dark, rotting leaves on the forest floor
image.alt.vi: Lá mục sẫm màu trên mặt đất rừng
> Ôn có chủ ý: `humus` là từ core ở bài mười.

## Thưởng

### topsoil_card
id: 252b2034-5acc-470f-ac1f-c5bfd5e2867e
set: rocks
rarity: common
name.en: Topsoil
name.vi: Đất mặt
tag.en: Slow to make
tag.vi: Hình thành rất chậm
fact.en: Topsoil forms very slowly. A thin layer can take hundreds of years.
fact.vi: Đất mặt hình thành rất chậm. Một lớp mỏng có thể mất hàng trăm năm.
> [CẦN KIỂM] Một lớp đất mặt dày khoảng một xăng-ti-mét có thể mất hàng trăm năm mới hình thành (biên tập nhớ, như ghi chú của `soil_was_always_there`); chữ cho trẻ không đưa số đo.
image.brief: Dùng lại hình `explore_topsoil`.
image.alt.en: A cut in the ground, the dark top layer
image.alt.vi: Vách đất, tô rõ lớp sẫm màu trên cùng

## Ghi chú cho hoạ sĩ

- **Loại hình:** ảnh chụp thật (SK-063 mục E: bài 12 ưu tiên vách đất, bờ sông lở, giếng đào), trừ bốn ô Học, ba thẻ câu q2, thẻ `topsoil_card` là hình giấy cắt style E (phương án thay đã dùng 22/11, vì không có ảnh vách đất hợp lệ thấy đủ bốn lớp).
- **Hình gốc mặt cắt đất** (một hình giấy cắt, bốn bản làm nổi): ô `explore_topsoil`, `explore_subsoil`, `explore_broken_rock`, `explore_bedrock`; ba thẻ câu q2 và thẻ `topsoil_card` dùng lại. Mỗi bản giữ rõ một lớp, các lớp khác làm nhạt hẳn (như ba bản quả bơ của *Bên trong Trái Đất*). Đá vụn, đá gốc tô nâu đá, cùng màu lớp vỏ ở *Bên trong Trái Đất* và bài mười ba, mười bốn.
- **Ảnh chụp gần từng lớp (bốn):** `q1_topsoil`, `q4_subsoil`, `q1_broken`, `q1_bedrock`, cùng khung vuông, cùng cỡ, không thấy vị trí trên dưới. Dùng ở câu q1, q4, từ vựng, thẻ thưởng.
- **Ảnh nơi thấy các lớp (kệ Chơi, sáu):** đồi xẻ làm đường, vách đất đỏ ven đường, bờ sông lở chụp gần, bờ suối, hố đào giữa đồng, hố đào tròn (`tray_well`; phương án thay của brief giếng mới đào, designer 22/11). Ba món bẫy: bãi cỏ, vũng nước trên đường đất (ảnh mới), ruộng lúa (dùng lại).
- **Ảnh khác (hai):** cát vàng nhạt chụp gần, sỏi xám chụp gần (lựa chọn sai câu q5).
- **Dùng lại từ bài khác:** bài một `quarry`; bài sáu `explore_slow`; bài tám `explore_jar`, `tray_sand`, `tray_rotting_leaves`, `tray_rain`, `clay`, `explore_organic`, `q6`; bài chín `q4_pale`, `q4_dark`; bài mười `earthworm`, `explore_roots`, `explore_humus`; bài mười một `explore_setup`; *Khủng long* bài một `q2_rice`.
- **Dùng lại trong bài:** `tray_lawn` (hình câu q1), `tray_soil_pit` (hình câu q2), `tray_road_cut` (hình câu q3, từ `layer`), `tray_well` (hình câu q4), các bản hình giấy cắt mặt cắt đất (thẻ q2, thẻ thưởng), bốn ảnh chụp gần (q1, q4, từ vựng).
- **Cùng kiểu trong một câu:** w1 ba hình vẽ (bài tám, chín); w3 ba hình vẽ kệ Chơi bài tám; q1, q4, q5 ảnh chụp gần cùng khung; q2 ba bản hình giấy cắt; q3 ba ảnh chụp.
- **Thiên nhiên dữ dội:** bờ sông lở, vách đồi chụp không có nhà, người, xe; không cảnh sạt lở có thiệt hại (mục Thiên nhiên dữ dội ở `_topic.md`).
- **Màu:** Học: Đất mặt `gi_dong`, Lớp đất dưới `vang_hoe`, Đá vụn `cham`, Đá gốc `do_son`. Chơi: Vách đất ven đường `vang_hoe`, Bờ sông lở `cham`, Hố đào `do_son`, nhóm `limit` `nau_dat`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, bốn nhóm), `word_list` (`new_words`, ba từ core: topsoil, subsoil, bedrock).
  - Chơi: `build_tray` (`tray`): ba chỗ, ba nhóm `required` mỗi nhóm hai món, một nhóm `limit` ba món, chín món.
  - Khởi động: `single_choice` (w1, w3), `true_false` (w2, Đúng). DOK 1.
  - Quiz: `single_choice` (q1, q5), `fill_blank_bank` (q2), `multi_choice` (q3, ba lựa chọn, hai đúng), `order_sequence` (q4, `version` 2, bốn thẻ), `true_false` (q6 Sai, `speaker: na`, `misconception: soil_goes_down_forever`). Năm format. DOK 1, 1, 2, 2, 2, 3.
- **Tham chiếu:** `recall_from.lesson` trỏ `da-va-dat/nuoc-tham-qua-dat-nao-nhanh-hon` (w1), `da-va-dat/da-bi-bao-mon-theo-thoi-gian` (w2), `da-va-dat/dat-gom-nhung-gi` (w3); cả ba đã có id. Misconception mới ở `_topic.md`, `id:` trống.
- **Hình dùng lại từ bài mười** (`earthworm`, `explore_roots`, `explore_humus`): key mới của bài mười sau SK-063; designer làm bài mười trước hay cùng lúc.
- **Bài `extension`** (SK-062 bảng 1c): `oak_lessons: []`.
- **Màn Chơi, ví dụ để kiểm:**
  - chạm Đồi bị xẻ làm đường, Bờ sông bị lở, Hố đào sâu giữa đồng → đạt;
  - chạm Bãi cỏ → `has_limited`;
  - chạm Vách đất đỏ ven đường, Bờ suối, Đồi bị xẻ làm đường (thiếu hố đào) → `missing.tray_hole_group`; chạm Hố đào tròn → `full`; bỏ Đồi bị xẻ làm đường, đặt Hố đào tròn → đạt.
- **Dòng điều kiện màn Chơi:** "Cần đủ Vách đất ven đường, Bờ sông lở, Hố đào · Không thấy các lớp".
- **Số từ EN trên một màn:** Học khoảng hai mươi bảy từ (mục tiêu 10, hướng dẫn 3, bốn nhãn 5, câu dài nhất 10, ô Từ mới 3). Quiz nhiều chữ nhất: q4 (câu hỏi 9, bốn thẻ 7, gợi ý 7), q6 (khoảng mười bảy).
- **Từ EN có thể ngoài Starters/Movers:** topsoil, subsoil, bedrock, humus, layer, crust, crumbly, chunk, road cut, riverbank, pit, puddle, lawn, quarry, paler.
- **Giọng đọc:** chuỗi VI không chữ số, không ký hiệu, không dấu "—". Nghe thử EN "subsoil", "bedrock".
- **Bộ thẻ:** `set: rocks`, thẻ `topsoil_card` mới.
