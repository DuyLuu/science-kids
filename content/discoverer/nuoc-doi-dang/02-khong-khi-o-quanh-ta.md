---
id: e4db198a-ee3b-4a77-8705-a0415c313ae8
topic: nuoc-doi-dang
slug: khong-khi-o-quanh-ta
order: 2
stage: core
est_minutes: 8
sensitive: false
archived: false
ai_draft: true
---

## Tiêu đề
en: Air is all around us
vi: Không khí ở quanh ta
> Khớp từng chữ danh mục (`introduction-to-states-of-matter-and-changing-states` bài 2; `extension: true`, không có lesson Oak).

## Mục tiêu
en: I can find signs that air is all around us.
vi: Em tìm được dấu hiệu cho thấy không khí có ở khắp quanh ta.
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-067, ngày 24/11/2026. Mọi dòng `id:` để trống.
> Mục tiêu tự đặt (bài mở rộng, lấy từ Scientist #1 cũ bài 3 *Không khí có gì?*; SK-067 mục A2).
> G1–G5: ý chính chỉ nói không khí và dấu vết tự nhiên (bọt khí, gió); cái chai chỉ ở ví dụ ô Học và câu q6 (luật chung 3).
> Kế thừa: ô Học đầu nhắc lại một câu *Hô hấp* bài 1, 2 (ta hít không khí vào phổi) và *Thời tiết và thiên tai* bài 1 (gió là không khí chuyển động); ô cuối nối *Đá và đất* bài 8 (đất có không khí). Không dạy lại.
> Không dạy: thành phần không khí, ô-xy (để #11, Scientist); hô hấp (#3); không khí nặng, áp suất; ô nhiễm không khí (#14).

## Ý chính
1.en: Air is a gas. It is invisible, but it is everywhere.
1.vi: Không khí là chất khí. Ta không nhìn thấy được, nhưng không khí có ở khắp nơi.
2.en: Air takes up space. Things that look empty are full of air.
2.vi: Không khí chiếm chỗ. Những chỗ trông như trống rỗng thật ra đầy không khí.
3.en: We can see signs of air, like bubbles and wind.
3.vi: Ta thấy được dấu vết của không khí, như bọt khí và gió.
> Ba ý của SK-067 bài 2, sửa chữ, không đổi ý. Ý hai viết chung "chỗ trông như trống rỗng" thay "cái chai rỗng" của ticket, để ý chính không là đồ vật; cái chai ở ví dụ một ô Chiếm chỗ và câu q6. Câu dài nhất mười từ EN.

## Khởi động

> Ba câu, DOK một, mọi câu trỏ bài Discoverer (bảng Khởi động ở `_topic.md`):
> - w1 ôn bài 1 (hôm trước): chất khí không giữ hình dạng, lan ra đầy chỗ trống.
> - w2 ôn *Sóng và thuỷ triều* (bảy bài trước, khoảng một tuần): gió tạo ra sóng. Giải thích khi đúng bắc cầu: gió là không khí chuyển động.
> - w3 ôn *Vì sao ta phải thở* (bốn mươi bốn bài trước, rất xa): con vật hít thở không khí; quả bóng bay chứa không khí nhưng không thở (nhóm "Không biết thở" ở kệ bài đó). Lựa chọn vỏ ốc rỗng dẫn vào ý chính hai.

### w1
id: 1fd634a1-9c28-40cb-9abe-4300e0a5712c
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: nuoc-doi-dang/the-ran-long-va-khi
prompt.en: A gas keeps its own shape, like a rock.
prompt.vi: Chất khí giữ nguyên hình dạng, giống như hòn đá.
image.brief: Dùng lại hình `explore_gas` ở bài `nuoc-doi-dang/the-ran-long-va-khi`. Từ khoá tìm ảnh (EN): air bubbles underwater rising clear water
image.alt.en: Bubbles rising through clear water
image.alt.vi: Bọt khí nổi lên trong làn nước trong
answer: false
hint.en: Think what a gas does in a big cave.
hint.vi: Em nghĩ xem chất khí làm gì trong một hang động lớn nhé.
explanation_correct.en: A gas spreads out to fill any space.
explanation_correct.vi: Chất khí lan ra đầy mọi chỗ trống.
explanation_wrong.en: A gas has no shape. It spreads out.
explanation_wrong.vi: Chất khí không có hình dạng riêng. Nó lan ra khắp nơi.
feedback_true.en: Rock keeps its shape. A gas spreads out.
feedback_true.vi: Đá giữ nguyên hình dạng. Chất khí thì lan ra.
> Câu khẳng định, đáp án Sai; `explanation_correct` đúng nguyên câu chính ô Chất khí bài 1, đứng một mình được.

### w2
id: 3b8715d4-0a48-48aa-baf7-2b9f6dcc2f29
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: dai-duong/song-va-thuy-trieu
prompt.en: Wind blowing over the sea makes waves.
prompt.vi: Gió thổi trên mặt biển tạo ra sóng.
image.brief: Dùng lại hình `tray_deep_ocean` ở bài `da-va-dat/vo-trai-dat`. Từ khoá tìm ảnh (EN): open ocean deep blue horizon no land
image.alt.en: Deep blue ocean with no land
image.alt.vi: Đại dương xanh thẫm, không thấy đất liền
answer: true
hint.en: Think of the sea on a windy day.
hint.vi: Em nghĩ tới biển vào ngày nhiều gió nhé.
explanation_correct.en: Yes! Wind is moving air. It pushes the water.
explanation_correct.vi: Đúng rồi! Gió là không khí chuyển động. Gió đẩy mặt nước.
explanation_wrong.en: Wind makes waves. Stronger wind makes bigger waves.
explanation_wrong.vi: Gió tạo ra sóng. Gió càng mạnh, sóng càng to.
feedback_false.en: On windy days, the sea has bigger waves.
feedback_false.vi: Ngày nhiều gió, biển có sóng to hơn.
> Câu khẳng định đúng nguyên ý chính một của *Sóng và thuỷ triều*. Hình là mặt biển lặng (không phải ảnh sóng bạc đầu `explore_wind`, ảnh đó gần như nói đáp án).

### w3
id: 06786dac-f3e7-4655-9daa-450ad86e9660
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: ho-hap/vi-sao-ta-phai-tho
prompt.en: Which one breathes air?
prompt.vi: Thứ nào hít thở không khí?
image.brief: Dùng lại hình `explore_around` ở bài `nuoc-doi-dang/the-ran-long-va-khi`. Từ khoá tìm ảnh (EN): mountain stream boulders blue sky
image.alt.en: Big rocks by a mountain stream
image.alt.vi: Những tảng đá lớn bên dòng suối trên núi
hint.en: Think which one is alive.
hint.vi: Em nghĩ xem thứ nào là vật sống nhé.
explanation_correct.en: Yes! Birds breathe air into their lungs.
explanation_correct.vi: Đúng rồi! Chim hít không khí vào phổi.
explanation_wrong.en: The answer is the sparrow. Living animals breathe air.
explanation_wrong.vi: Đáp án là chim sẻ. Con vật sống thì hít thở không khí.
> Câu ôn kệ Chơi của *Vì sao ta phải thở* (quả bóng bay ở nhóm "Không biết thở"). Ba ảnh chụp, đều đã gặp. Hình câu hỏi là cảnh suối bài 1, không phải lựa chọn nào.

#### option w3_balloon
correct: false
feedback.en: A balloon holds air, but it is not alive.
feedback.vi: Quả bóng chứa không khí, nhưng không phải vật sống.
label.en: balloon
label.vi: quả bóng bay
image.brief: Dùng lại hình `w1_balloon` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): red balloon plain background
image.alt.en: A red balloon
image.alt.vi: Quả bóng bay màu đỏ

#### option w3_sparrow
correct: true
label.en: sparrow
label.vi: chim sẻ
image.brief: Dùng lại hình `tray_sparrow` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): Eurasian tree sparrow perched branch
image.alt.en: A sparrow on a branch
image.alt.vi: Chim sẻ đậu trên cành

#### option w3_shell
correct: false
feedback.en: An empty shell is not alive. It cannot breathe.
feedback.vi: Vỏ ốc rỗng không phải vật sống, không thở được.
label.en: empty seashell
label.vi: vỏ ốc rỗng
image.brief: Dùng lại hình `tray_shell` ở bài `be-mat-trai-dat/nui-lua`. Từ khoá tìm ảnh (EN): seashell white sand
image.alt.en: A seashell on the sand
image.alt.vi: Vỏ ốc biển trên cát

## Học

> Năm ô: ô đầu nhắc lại, ba ô giữa ứng với ba ý chính, ô cuối nối *Đá và đất*:
> - Hít thở (nhắc lại): ta hít không khí vào phổi (*Hô hấp* bài 1, 2), gió là không khí chuyển động (*Thời tiết và thiên tai* bài 1), cá heo ngoi lên để thở (*Mỗi loài thở một kiểu*). Ví dụ ba là câu hỏi dẫn vào bài.
> - Không khí là chất khí (ý chính một): ảnh trời trong; ví dụ "không khí có cả trong nước và trong đất" dẫn tới ô cuối.
> - Chiếm chỗ (ý chính hai): **hình giấy cắt hai khung** vỏ ốc trên cát rồi bị nước triều phủ, bọt khí thoát ra (bằng chứng không khí ở trong vỏ). Ví dụ một là cái chai (đồ vật, chỉ là ví dụ).
> - Dấu vết của không khí (ý chính ba): ảnh suối sủi bọt trắng; ví dụ: bọt khí, gió, cánh diều.
> - Không khí trong đất: nối *Đất gồm những gì* (đất có không khí) và *Thế nào là đất tốt* (đường hầm giun); bằng chứng cho câu q5.
> Ghép ý chính với ô (`KeyPointPictures.match`, tính tay, bảng ở `_topic.md`): ý một ghép ô Air is a gas (air, gas, invisibl, everywher), ý hai ghép ô Takes up space (bảy từ), ý ba ghép ô Signs of air (see, sign, air, bubbl, wind). Ô Breathing, Air in soil không ghép.

### explore
id: df021671-a493-42d6-af6e-17a1a063dfdf
type: explore_groups
version: 1
prompt.en: Tap each picture
prompt.vi: Chạm từng hình
complete_when: all_seen

#### group explore_breathe
label.en: Breathing
label.vi: Hít thở
color: do_son
sentence.en: We breathe air into our lungs.
sentence.vi: Ta hít không khí vào phổi.
image.brief: [ảnh] Một con cá heo hoang dã nhô lên khỏi mặt biển để thở, thấy lỗ thở trên đỉnh đầu, chụp ngang mặt nước; không tàu, người, chữ; không phải cá heo nuôi trong bể; không chọn ảnh cột nước phun trắng xoá. Hình câu q3 dùng lại. Từ khoá tìm ảnh (EN): wild dolphin surfacing breathing blowhole
image.alt.en: A dolphin coming up for air
image.alt.vi: Cá heo ngoi lên mặt nước để thở
examples.1.en: wind is air that is moving
examples.1.vi: gió là không khí đang chuyển động
examples.2.en: dolphins and whales come up to breathe air
examples.2.vi: cá heo, cá voi ngoi lên để hít thở không khí
examples.3.en: but can you see the air?
examples.3.vi: nhưng em có nhìn thấy không khí không?
> Câu chính và ví dụ một, hai nhắc lại ý đã học, bé chưa học vẫn hiểu. Không dạy ô-xy, phổi làm gì (#3).

#### group explore_sky
label.en: Air is a gas
label.vi: Không khí là chất khí
color: cham
sentence.en: Air is an invisible gas. It is everywhere.
sentence.vi: Không khí là chất khí ta không nhìn thấy được. Không khí có ở khắp nơi.
image.brief: [ảnh] Bầu trời xanh trong, gần như không mây, trên một cánh đồng cỏ phẳng có một cái cây, chụp rộng (designer đã chọn ảnh cánh đồng ở vùng đồi Shan, Myanmar, CC BY 4.0); không người, nhà, dây điện, máy bay, chữ. Lựa chọn `q1_air`, từ `air` dùng lại; bài 3 (thẻ w1) dùng lại. Từ khoá tìm ảnh (EN): clear blue sky flat grassy field
image.alt.en: A clear sky over a flat, grassy field
image.alt.vi: Bầu trời trong trên cánh đồng cỏ phẳng
examples.1.en: air fills the sky, caves and holes
examples.1.vi: không khí đầy bầu trời, hang động và các hốc
examples.2.en: clean air has no colour
examples.2.vi: không khí sạch không có màu
examples.3.en: it spreads out, like every gas
examples.3.vi: không khí lan ra, như mọi chất khí
examples.4.en: it is even in water and soil
examples.4.vi: không khí có cả trong nước và trong đất
> [CẦN KIỂM] Một lượng không khí nhỏ trông không màu; bầu trời xanh vì ánh nắng tán xạ trong lớp không khí rất dày (chỉ ở dòng này, chữ cho trẻ không giải thích). Ví dụ bốn: không khí có trong nước (cá lấy ô-xy từ nước, *Mỗi loài thở một kiểu*) và trong đất (*Đất gồm những gì*); không dùng chữ "hoà tan".

#### group explore_space
label.en: Takes up space
label.vi: Chiếm chỗ
color: vang_hoe
sentence.en: Air takes up space. Things that look empty are full of air.
sentence.vi: Không khí chiếm chỗ. Những chỗ trông như trống rỗng thật ra đầy không khí.
image.brief: [hình vẽ] Giấy cắt style E (SK-067). Khung dọc khoảng 0,85:1, mọi chủ thể trong vùng an toàn giữa khung; chuỗi hai khung xếp trên dưới, cùng một bờ cát nhìn ngang, cùng một vỏ ốc (vỏ ốc xoắn màu kem có vân nâu): khung trên, vỏ ốc rỗng nằm nghiêng trên cát ướt, miệng vỏ hướng lên, biển và sóng nhỏ ở xa; khung dưới, nước triều đã phủ kín vỏ ốc (lớp nước gỉ đồng nhạt), một chuỗi bọt khí tròn màu kem nổi lên từ miệng vỏ tới mặt nước. Không mũi tên, không chữ, không số, không tay người, không con vật trong vỏ. Bộ mảnh cho hình câu q4 và ba thẻ q4.
image.alt.en: A shell under water, with bubbles coming out
image.alt.vi: Vỏ ốc chìm dưới nước, bọt khí thoát ra
examples.1.en: a bottle that looks empty is full of air
examples.1.vi: cái chai trông như rỗng thật ra đầy không khí
examples.2.en: when water covers a shell, bubbles come out
examples.2.vi: khi nước phủ lên vỏ ốc, bọt khí thoát ra
examples.3.en: the bubbles are the air from inside
examples.3.vi: bọt khí chính là không khí ở bên trong vỏ
examples.4.en: water gets in only as air gets out
examples.4.vi: nước chỉ vào được khi không khí thoát ra
> Ô dùng hình giấy cắt vì cảnh "vỏ ốc bị nước phủ, bọt khí thoát ra" khó có ảnh thật hợp lệ, và cần hai khung cùng cảnh (TEMPLATE luật khung 8). Ví dụ hai, ba là bằng chứng cho câu q4, q6.

#### group explore_signs
label.en: Signs of air
label.vi: Dấu vết của không khí
color: gi_dong
sentence.en: We can see signs of air, like bubbles and wind.
sentence.vi: Ta thấy được dấu vết của không khí, như bọt khí và gió.
image.brief: [ảnh] Nước suối chảy xiết qua những tảng đá, sủi bọt trắng xoá, chụp gần vừa; không người, thuyền, áo phao, chữ. Món kệ `tray_foam`, từ `bubble` dùng lại. Từ khoá tìm ảnh (EN): white water stream foam rapids rocks
image.alt.en: White, bubbly water rushing over rocks
image.alt.vi: Nước suối sủi bọt trắng chảy qua đá
examples.1.en: bubbles rise up in ponds and streams
examples.1.vi: bọt khí nổi lên trong ao, trong suối
examples.2.en: white foam in a fast stream is full of air
examples.2.vi: bọt trắng ở suối chảy xiết chứa đầy không khí
examples.3.en: wind bends grass and shakes leaves
examples.3.vi: gió làm cỏ nghiêng, làm lá rung
examples.4.en: a kite flies on moving air
examples.4.vi: cánh diều bay nhờ không khí chuyển động
> [CẦN KIỂM] Màu trắng của nước suối chảy xiết là do vô số bọt khí nhỏ lẫn trong nước.

#### group explore_soil
label.en: Air in soil
label.vi: Không khí trong đất
color: nau_dat
sentence.en: Dry soil has tiny gaps full of air.
sentence.vi: Đất khô có những khe nhỏ đầy không khí.
image.brief: Dùng lại hình `soil` ở bài `da-va-dat/dat-gom-nhung-gi`. Từ khoá tìm ảnh (EN): hand holding garden soil
image.alt.en: Garden soil in a hand
image.alt.vi: Nắm đất vườn trong lòng bàn tay
examples.1.en: worm tunnels let air into soil
examples.1.vi: đường hầm của giun cho không khí vào đất
examples.2.en: pour water on dry soil, and bubbles come up
examples.2.vi: tưới nước lên đất khô, bọt khí sủi lên
examples.3.en: the water pushes the air out
examples.3.vi: nước đẩy không khí ra ngoài
examples.4.en: plant roots need this air too
examples.4.vi: rễ cây cũng cần không khí này
> Nối *Đất gồm những gì* ý chính hai ("đất có những mẩu đá nhỏ, không khí và nước") và *Thế nào là đất tốt* (đường hầm giun cho không khí vào). Ví dụ hai, ba là bằng chứng cho câu q5.
> [CẦN KIỂM] Tưới nước lên đất khô thấy bọt khí sủi lên vì nước chiếm chỗ không khí trong khe đất (SK-067 mục B bài 2 ghi `[CẦN KIỂM]` ý "đất có không khí"); rễ cây cần không khí trong đất.

### new_words
id: 63e02696-a7fd-4bcd-9eeb-fc1ae4e98b56
type: word_list
version: 1
title.en: New words
title.vi: Từ mới
term_keys: air, bubble, invisible

## Chơi

> "Tìm dấu vết của không khí". Bé chọn một dấu vết bọt khí và một dấu vết gió (ý chính ba). Nhóm `limit` "Chỉ có nước": cảnh có nước nhưng không có dấu vết không khí (mặt hồ phẳng lặng không gợn, giọt mưa trên lá). Lời nhắn `has_limited` nói rõ "không thấy dấu vết", không nói "không có không khí".
> Bẫy: mặt hồ phẳng lặng (giống ảnh bọt khí vì cũng là nước); cánh diều và hạt bồ công anh (không thấy gió, chỉ thấy thứ gió đẩy).
> Cả kệ là ảnh chụp.

### tray
id: f9145cb5-f90c-498b-96f1-1f66f3d4aecb
type: build_tray
version: 1
prompt.en: Find signs of air
prompt.vi: Tìm dấu vết của không khí
capacity: 2
success_when: all_required_and_no_limit
messages.start.en: Find one bubble sign and one wind sign.
messages.start.vi: Em tìm một dấu vết bọt khí và một dấu vết gió nhé.
messages.full.en: No more room! Tap one to take it off.
messages.full.vi: Hết chỗ rồi! Em chạm vào để bỏ ra nhé.
messages.balanced.en: Great! Air was there all along.
messages.balanced.vi: Tuyệt! Không khí vẫn luôn ở đó.
messages.has_limited.en: That shows water, but no sign of air.
messages.has_limited.vi: Hình đó có nước, nhưng không thấy dấu vết của không khí.
messages.missing.tray_bubble_group.en: You still need some bubbles.
messages.missing.tray_bubble_group.vi: Em còn thiếu bọt khí.
messages.missing.tray_wind_group.en: You still need a sign of wind.
messages.missing.tray_wind_group.vi: Em còn thiếu dấu vết của gió.

#### group tray_bubble_group
label.en: Bubbles
label.vi: Bọt khí
color: gi_dong
role: required

#### group tray_wind_group
label.en: Wind
label.vi: Gió
color: vang_hoe
role: required

#### group tray_water_group
label.en: Just water
label.vi: Chỉ có nước
color: cham
role: limit
> Dòng điều kiện sẽ là "Cần đủ Bọt khí, Gió · Chỉ có nước".

#### item tray_pond_bubbles
label.en: Bubbles in a pond
label.vi: Bọt khí trong hồ
group: tray_bubble_group
image.brief: Dùng lại hình `explore_gas` ở bài `nuoc-doi-dang/the-ran-long-va-khi`. Từ khoá tìm ảnh (EN): air bubbles underwater rising clear water
image.alt.en: Bubbles rising through clear water
image.alt.vi: Bọt khí nổi lên trong làn nước trong

#### item tray_still_lake
label.en: Still lake
label.vi: Mặt hồ phẳng lặng
group: tray_water_group
image.brief: [ảnh] Mặt hồ phẳng lặng như gương, phản chiếu núi và trời, không một gợn sóng, không bọt, chụp lúc trời trong (không sương mù); không người, thuyền, cầu, chữ. Lựa chọn `q1_water` dùng lại. Từ khoá tìm ảnh (EN): calm lake mirror reflection mountains
image.alt.en: A still lake like a mirror
image.alt.vi: Mặt hồ phẳng lặng như gương

#### item tray_kite
label.en: Kite
label.vi: Cánh diều
group: tray_wind_group
image.brief: [ảnh] Một chuỗi diều dài nối nhau bay cao trên nền trời nhiều mây, không thấy người thả (designer đã chọn `Sky, Cloud and Kite (10359735263).jpg`, CC BY 2.0, Yoshikazu TAKADA; thay ảnh diều có bạn nhỏ là chủ thể); không người, chữ. Lựa chọn `q3_kite` dùng lại. Từ khoá tìm ảnh (EN): string of kites cloudy sky
image.alt.en: A long string of kites flying high in a cloudy sky
image.alt.vi: Một chuỗi diều dài bay cao trên trời nhiều mây

#### item tray_foam
label.en: Foamy stream
label.vi: Suối sủi bọt
group: tray_bubble_group
image.brief: Dùng lại hình `explore_signs`. Từ khoá tìm ảnh (EN): white water stream foam rapids rocks
image.alt.en: White, bubbly water rushing over rocks
image.alt.vi: Nước suối sủi bọt trắng chảy qua đá

#### item tray_raindrops
label.en: Raindrops on a leaf
label.vi: Giọt mưa trên lá
group: tray_water_group
image.brief: [ảnh] Những giọt nước mưa tròn đọng trên một chiếc lá to (lá sen, lá khoai môn), chụp gần; không người, tay, côn trùng, chữ. Ảnh chụp, khác hình vẽ `tray_wet_leaf` của *Nắng, mưa, gió, mây* (kệ này toàn ảnh chụp). Từ khoá tìm ảnh (EN): raindrops on lotus leaf close up
image.alt.en: Round raindrops on a big leaf
image.alt.vi: Giọt mưa tròn trên chiếc lá to

#### item tray_rice_wind
label.en: Waving rice
label.vi: Lúa rạp theo gió
group: tray_wind_group
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa

#### item tray_seeds
label.en: Flying seeds
label.vi: Hạt bồ công anh bay
group: tray_wind_group
image.brief: [ảnh] Một cụm hạt bồ công anh có túm lông trắng trên nền trời xanh, vài hạt đã rời ra sắp bay, chụp gần (designer đã chọn `Borrowing the sky - Flickr - frankieleon.jpg`, CC BY 2.0; ảnh hạt bay tung đều có người thổi); không người, tay, miệng thổi, chữ. Lựa chọn `q3_seeds`, từ `breeze` dùng lại. Từ khoá tìm ảnh (EN): dandelion seeds blowing wind sky
image.alt.en: Fluffy dandelion seeds ready to fly
image.alt.vi: Hạt bồ công anh sắp bay

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 1, 2, 2, 2, 3. Năm format: `single_choice` (q1), `fill_blank_bank` (q2), `multi_choice` (q3, hai đáp án đúng), `order_sequence` (q4), `true_false` (q5, q6). Mọi câu có hình ở câu hỏi; mọi lựa chọn, thẻ từ, thẻ xếp thứ tự có hình.
> Kiểu hình: q4 toàn giấy cắt (hình câu hỏi và ba thẻ); q1, q2, q3, q5, q6 toàn ảnh chụp. Không ảnh nào dùng quá ba chỗ; không ảnh nào vừa là lựa chọn câu này vừa là thẻ câu khác.

### q1
id: 81c07a30-9d06-4fab-8a7f-63ce9634ed30
format: single_choice
version: 1
dok: 1
prompt.en: What is inside a bubble under water?
prompt.vi: Bên trong bọt khí dưới nước là gì?
image.brief: Dùng lại hình `explore_gas` ở bài `nuoc-doi-dang/the-ran-long-va-khi`. Từ khoá tìm ảnh (EN): air bubbles underwater rising clear water
image.alt.en: Bubbles rising through clear water
image.alt.vi: Bọt khí nổi lên trong làn nước trong
hint.en: Think what came out of the shell under water.
hint.vi: Em nghĩ xem thứ gì thoát ra từ vỏ ốc dưới nước nhé.
explanation_correct.en: Yes! A bubble is a little pocket of air.
explanation_correct.vi: Đúng rồi! Bọt khí là một túi không khí nhỏ.
explanation_wrong.en: The answer is air. Bubbles are air under water.
explanation_wrong.vi: Đáp án là không khí. Bọt khí là không khí ở dưới nước.
> DOK 1: nhớ lại ý chính ba và ô Chiếm chỗ. Hình câu hỏi là bọt khí (vật được hỏi), `alt` không nói "air". Gợi ý trỏ bằng chứng (vỏ ốc), không trỏ tên ô.

#### option q1_water
correct: false
feedback.en: Water is all around the bubble, not inside it.
feedback.vi: Nước bao quanh bọt khí, không ở bên trong.
label.en: water
label.vi: nước
image.brief: Dùng lại hình `tray_still_lake`. Từ khoá tìm ảnh (EN): calm lake mirror reflection mountains
image.alt.en: A still lake like a mirror
image.alt.vi: Mặt hồ phẳng lặng như gương

#### option q1_air
correct: true
label.en: air
label.vi: không khí
image.brief: Dùng lại hình `explore_sky`. Từ khoá tìm ảnh (EN): clear blue sky flat grassy field
image.alt.en: A clear sky over a flat, grassy field
image.alt.vi: Bầu trời trong trên cánh đồng cỏ phẳng

#### option q1_sand
correct: false
feedback.en: Sand sinks to the bottom. It makes no bubbles.
feedback.vi: Cát chìm xuống đáy, không tạo ra bọt khí.
label.en: sand
label.vi: cát
image.brief: Dùng lại hình `tray_sand` ở bài `nuoc-doi-dang/the-ran-long-va-khi`. Từ khoá tìm ảnh (EN): dry sand flowing down dune close up
image.alt.en: Dry sand trickling down a dune
image.alt.vi: Cát khô chảy xuống sườn đồi cát

### q2
id: 6a73ada0-ebbc-4087-8a06-e496b808e2bb
format: fill_blank_bank
version: 1
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `explore_wind` ở bài `dai-duong/song-va-thuy-trieu`. Từ khoá tìm ảnh (EN): windy sea whitecaps spray
image.alt.en: Windy sea with white-topped waves
image.alt.vi: Biển ngày gió, sóng bạc đầu
sentence.en: You can feel wind, but air itself is {1}.
sentence.vi: Em cảm thấy gió, nhưng chính không khí thì {1}.
answers: q2_invisible
hint.en: Try to spot the air between you and a tree.
hint.vi: Em thử tìm không khí giữa em và một cái cây nhé.
explanation_correct.en: Air is all around, yet we cannot see it.
explanation_correct.vi: Không khí ở khắp quanh ta, vậy mà ta không nhìn thấy.
explanation_wrong.en: Air is invisible. We see only what it moves.
explanation_wrong.vi: Ta không nhìn thấy không khí. Ta chỉ thấy những thứ nó làm chuyển động.
> Câu Từ mới (SK-047): ô trống là từ core `invisible`. Câu EN, VI không chứa gốc từ của đáp án. Ba thẻ cùng là tính từ, cùng ảnh chụp. Thẻ "blue" là bẫy (trời, biển trông xanh). Hình câu hỏi là biển ngày gió (thấy thứ gió làm chuyển động), không phải thẻ nào.

#### bank q2_blue
label.en: blue
label.vi: màu xanh
feedback.en: The sea and sky look blue. Air close up has no colour.
feedback.vi: Biển và trời trông xanh. Nhìn gần, không khí không có màu.
image.brief: Dùng lại hình `tray_deep_ocean` ở bài `da-va-dat/vo-trai-dat`. Từ khoá tìm ảnh (EN): open ocean deep blue horizon no land
image.alt.en: Deep blue ocean with no land
image.alt.vi: Đại dương xanh thẫm, không thấy đất liền

#### bank q2_invisible
label.en: invisible
label.vi: không nhìn thấy được
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa

#### bank q2_hard
label.en: hard
label.vi: cứng
feedback.en: Air is a gas. It is not hard like wood.
feedback.vi: Không khí là chất khí, không cứng như gỗ.
image.brief: Dùng lại hình `q3_driftwood` ở bài `da-va-dat/lam-quen-voi-da`. Từ khoá tìm ảnh (EN): grey driftwood log beach
image.alt.en: A grey, smooth log on the sand
image.alt.vi: Khúc gỗ xám nhẵn trên cát

### q3
id: 33877a62-0be3-483c-b301-e70f89127c39
format: multi_choice
version: 1
dok: 2
prompt.en: Which ones are pushed by moving air?
prompt.vi: Những thứ nào được không khí chuyển động đẩy đi?
instruction.en: Pick all the right answers.
instruction.vi: Chọn tất cả đáp án đúng
image.brief: Dùng lại hình `explore_breathe`. Từ khoá tìm ảnh (EN): wild dolphin surfacing breathing blowhole
image.alt.en: A dolphin coming up for air
image.alt.vi: Cá heo ngoi lên mặt nước để thở
hint.en: Think what wind can lift or carry.
hint.vi: Em nghĩ xem gió nâng lên hay mang đi được những gì nhé.
explanation_correct.en: Moving air lifts kites and carries seeds far away.
explanation_correct.vi: Không khí chuyển động nâng cánh diều, mang hạt cây bay thật xa.
explanation_wrong.en: The kite and the seeds ride on moving air.
explanation_wrong.vi: Cánh diều và hạt bồ công anh bay nhờ không khí chuyển động.
> DOK 2: áp ý chính ba (gió là dấu vết của không khí) để phân loại bốn thứ. **Hai đáp án đúng** (bảng `multi_choice` ở `_topic.md`): cánh diều (thứ con người làm, đã gặp ở *Hô hấp*) và hạt bồ công anh (tự nhiên); hai ảnh trông khác hẳn nhau, `alt` không chung chữ gọi tên đáp án. Hai bẫy: hòn cuội (quá nặng), rùa biển (bơi bằng chân chèo). Bốn ảnh chụp. Hình câu hỏi không phải lựa chọn nào.

#### option q3_kite
correct: true
label.en: kite
label.vi: cánh diều
image.brief: Dùng lại hình `tray_kite`. Từ khoá tìm ảnh (EN): string of kites cloudy sky
image.alt.en: A long string of kites flying high in a cloudy sky
image.alt.vi: Một chuỗi diều dài bay cao trên trời nhiều mây

#### option q3_pebble
correct: false
feedback.en: A pebble is too heavy for a breeze to move.
feedback.vi: Hòn cuội quá nặng, gió nhẹ không đẩy được.
label.en: pebble
label.vi: hòn cuội
image.brief: Dùng lại hình `w1_stone` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): smooth pebble stone sand
image.alt.en: A smooth stone
image.alt.vi: Hòn đá cuội

#### option q3_seeds
correct: true
label.en: dandelion seeds
label.vi: hạt bồ công anh
image.brief: Dùng lại hình `tray_seeds`. Từ khoá tìm ảnh (EN): dandelion seeds blowing wind sky
image.alt.en: Fluffy dandelion seeds ready to fly
image.alt.vi: Hạt bồ công anh sắp bay

#### option q3_turtle
correct: false
feedback.en: A turtle swims with its flippers, not the wind.
feedback.vi: Rùa bơi bằng chân chèo, không nhờ gió.
label.en: sea turtle
label.vi: rùa biển
image.brief: Dùng lại hình `tray_turtle` ở bài `dai-duong/ran-san-ho`. Từ khoá tìm ảnh (EN): green sea turtle swimming coral reef
image.alt.en: A sea turtle swimming over a reef
image.alt.vi: Rùa biển bơi trên rạn san hô

### q4
id: f53d147b-0238-489f-bd83-e43347701e29
format: order_sequence
version: 1
dok: 2
prompt.en: Put them in order: the sea covers a shell.
prompt.vi: Xếp theo thứ tự: nước biển phủ lên vỏ ốc.
image.brief: [hình vẽ] Giấy cắt style E (SK-067), cùng bộ mảnh với `explore_space`: bờ cát ướt nhìn ngang, sóng nhỏ đang tràn lên từ phía biển; chưa thấy vỏ ốc. Khung 4:3. Không mũi tên, không chữ, không số.
image.alt.en: Small waves coming up a sandy shore
image.alt.vi: Sóng nhỏ đang tràn lên bờ cát
answer: q4_dry, q4_bubbles, q4_full
hint.en: Think where the air goes as water comes in.
hint.vi: Em nghĩ xem nước tràn vào thì không khí đi đâu nhé.
explanation_correct.en: Yes! Water got in only after the air bubbled out.
explanation_correct.vi: Đúng rồi! Nước chỉ vào được sau khi không khí sủi bọt thoát ra.
explanation_wrong.en: Dry shell, then bubbles come out, then it fills.
explanation_wrong.vi: Vỏ ốc khô, rồi bọt khí thoát ra, rồi nước đầy vỏ.
> DOK 2: xếp ba khung của một hiện tượng, dùng ý chính hai và ví dụ hai tới bốn ô Chiếm chỗ. Ba thẻ giấy cắt cắt riêng (thẻ dọc khoảng 0,72:1, không `same_as` tới hình hai khung `explore_space`), cùng bộ mảnh, cùng cỡ khung. Thẻ trong file không theo thứ tự đúng. `order_sequence` không có `feedback`; app đọc `hint`.

#### item q4_bubbles
label.en: bubbles come out
label.vi: bọt khí thoát ra
image.brief: [hình vẽ] Giấy cắt style E (SK-067), thẻ dọc khoảng 0,72:1, cùng bộ mảnh với `explore_space`: vỏ ốc nằm dưới lớp nước nông gỉ đồng nhạt, một chuỗi bọt khí tròn màu kem nổi lên từ miệng vỏ tới mặt nước. Không mũi tên, không chữ, không số.
image.alt.en: A shell under water, giving off bubbles
image.alt.vi: Vỏ ốc dưới nước, bọt khí thoát ra

#### item q4_full
label.en: full of water
label.vi: nước đầy vỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-067), thẻ dọc khoảng 0,72:1, cùng bộ mảnh với `explore_space`: vỏ ốc nằm yên dưới lớp nước nông gỉ đồng nhạt, không còn bọt khí nào, miệng vỏ cùng màu nước xung quanh. Không mũi tên, không chữ, không số.
image.alt.en: A shell resting quietly under water
image.alt.vi: Vỏ ốc nằm yên dưới nước

#### item q4_dry
label.en: dry on the sand
label.vi: khô trên cát
image.brief: [hình vẽ] Giấy cắt style E (SK-067), thẻ dọc khoảng 0,72:1, cùng bộ mảnh với `explore_space`: vỏ ốc rỗng nằm nghiêng trên cát khô màu kem, miệng vỏ hướng lên, mép nước ở xa phía trên thẻ. Không mũi tên, không chữ, không số.
image.alt.en: An empty shell on dry sand
image.alt.vi: Vỏ ốc rỗng trên cát khô

### q5
id: f443273b-9b7f-48c8-9a02-068976999400
format: true_false
version: 1
dok: 2
prompt.en: Pour water on dry soil. Bubbles come up from it.
prompt.vi: Tưới nước lên đất khô. Bọt khí sủi lên từ đất.
image.brief: [ảnh] Đất khô nứt nẻ nhìn gần, không người, không tay (designer chọn `Dry Cracked Mud (4957b8b2-f52c-43b0-acc2-ead42cf6f03b).jpg`, PD, NPS; phiên chính 24/11 bỏ ảnh bàn tay cầm đất). Từ khoá tìm ảnh (EN): dry cracked soil close up
image.alt.en: Dry, cracked soil seen up close
image.alt.vi: Đất khô nứt nẻ nhìn gần
answer: true
hint.en: Think what fills the tiny gaps in dry soil.
hint.vi: Em nghĩ xem thứ gì nằm trong những khe nhỏ của đất khô nhé.
explanation_correct.en: Yes! Water pushes out the air hiding in the soil.
explanation_correct.vi: Đúng rồi! Nước đẩy không khí trốn trong đất ra ngoài.
explanation_wrong.en: Dry soil holds air. Water pushes it out as bubbles.
explanation_wrong.vi: Đất khô chứa không khí. Nước đẩy không khí ra thành bọt.
feedback_false.en: The gaps in dry soil are full of air.
feedback_false.vi: Những khe nhỏ trong đất khô đầy không khí.
> DOK 2: dự đoán điều xảy ra từ ý chính hai và ô Không khí trong đất. Hình là đất (tình huống), không thấy bọt khí.
> [CẦN KIỂM] Như ô Không khí trong đất.

### q6
id: 7ccb972b-04ce-4066-a80d-e85f215b2709
format: true_false
version: 1
dok: 3
misconception: empty_bottle_has_nothing
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The bottle looks empty. But it is full of air.
statement.vi: Cái chai trông như rỗng. Nhưng bên trong đầy không khí.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: [hình vẽ] Giấy cắt: chiếc chai thuỷ tinh trong, rỗng, không nắp, không nhãn, đứng trên phiến đá ngoài trời, sau là cỏ và đồi; không chữ, logo, người (phiên chính 24/11: ảnh chai cũ còn nhãn có chữ). Bài 3 (hình câu w1) dùng lại hình này.
image.alt.en: An empty, clear glass bottle on a rock outdoors
image.alt.vi: Chiếc chai thuỷ tinh trong, rỗng, đứng trên tảng đá ngoài trời
hint.en: Think of the shell that went under water.
hint.vi: Em nghĩ tới vỏ ốc bị nước phủ lên nhé.
explanation_correct.en: A bottle that looks empty is full of air.
explanation_correct.vi: Cái chai trông như rỗng thật ra đầy không khí.
explanation_wrong.en: Na is right. Under water, air would bubble out of it.
explanation_wrong.vi: Na nói đúng. Dưới nước, không khí trong chai sẽ sủi bọt thoát ra.
feedback_false.en: Air is invisible, but it fills the bottle.
feedback_false.vi: Ta không nhìn thấy không khí, nhưng nó đầy trong chai.
> DOK 3: **Na nói đúng** (như *Đại dương* bài 7): bé còn giữ ý sai "chai rỗng không có gì" sẽ chọn "Na chưa đúng". Bé phải dùng bằng chứng vỏ ốc (ô Chiếm chỗ, câu q4) cho một vật mới (cái chai). Gợi ý trỏ bằng chứng, không trỏ tên ô. Lời Na hai câu, bốn và sáu từ EN.
> `explanation_correct` đúng chữ `correction` của `empty_bottle_has_nothing`, đứng một mình được. Hình là cái chai (tình huống, đồ vật chỉ ở câu này; luật chung 3).

## Từ vựng

### air
id: 0cbc8b89-c2df-46e4-b5ed-eed418ab7bb1
tier: core
term.en: air
term.vi: không khí
example.en: Air is all around us, even in soil.
example.vi: Không khí ở khắp quanh ta, cả trong đất.
image.brief: Dùng lại hình `explore_sky`. Từ khoá tìm ảnh (EN): clear blue sky flat grassy field
image.alt.en: A clear sky over a flat, grassy field
image.alt.vi: Bầu trời trong trên cánh đồng cỏ phẳng
> Explorer đã có từ `air` (`core` ở *Muốn lớn lên con vật cần gì*); Discoverer chưa có từ này ở `core`.

### bubble
id: 4f27a59f-19cf-486b-99b8-3bc4ec453e81
tier: core
term.en: bubble
term.vi: bọt khí
example.en: A bubble is a pocket of air in water.
example.vi: Bọt khí là một túi không khí nhỏ trong nước.
image.brief: Dùng lại hình `explore_signs`. Từ khoá tìm ảnh (EN): white water stream foam rapids rocks
image.alt.en: White, bubbly water rushing over rocks
image.alt.vi: Nước suối sủi bọt trắng chảy qua đá
> Từ `extra` của *Đá nào thấm nước*; ở đây nâng lên `core` (SK-067 gợi ý).

### invisible
id: 3848006c-327c-4694-bd6c-eb8fab5a3f6b
tier: core
term.en: invisible
term.vi: không nhìn thấy được
example.en: Air is invisible. We cannot see it.
example.vi: Không khí là thứ không nhìn thấy được. Mắt ta không thấy nó.
image.brief: Dùng lại hình `w1` ở bài `ho-hap/vi-sao-ta-phai-tho`. Từ khoá tìm ảnh (EN): rice field wind waves Vietnam
image.alt.en: Wind blowing over a rice field
image.alt.vi: Gió thổi trên cánh đồng lúa
> Chọn `invisible` thay `space` (SK-067 cho chọn): `space` là từ `core` của *Trái Đất tự quay* với nghĩa "vũ trụ"; `invisible` dùng lại ở bài 5, 6 cho hơi nước. Ảnh lúa rạp theo gió: thấy thứ gió đẩy, không thấy không khí.

### breeze
id: b3711888-5804-4974-9c83-6eb96eab0079
tier: extra
term.en: breeze
term.vi: làn gió nhẹ
example.en: A soft breeze carries the seeds away.
example.vi: Làn gió nhẹ mang những hạt cây bay đi.
image.brief: Dùng lại hình `tray_seeds`. Từ khoá tìm ảnh (EN): dandelion seeds blowing wind sky
image.alt.en: Fluffy dandelion seeds ready to fly
image.alt.vi: Hạt bồ công anh sắp bay

## Thưởng

### air_bubbles_card
id: dafd26f9-6f52-4f93-ad7a-63ebf264e4d4
set: water_states
rarity: common
name.en: Air bubbles
name.vi: Bọt khí
tag.en: Air under water
tag.vi: Không khí dưới nước
fact.en: A water spider lives under water in an air bubble.
fact.vi: Có loài nhện nước sống dưới nước, trong một bọt khí.
image.brief: [hình vẽ] Giấy cắt style E (SK-067; designer vòng 2, 24/11: tìm ảnh chụp không có ảnh đạt, bọt kèm cây, người, bình lặn hay viên sủi có chữ): chùm bọt khí tròn nhỏ ở đáy, to dần khi nổi lên trong làn nước gỉ đồng trong, vệt nắng mờ từ trên. Thẻ vuông: chùm bọt khí ở giữa khung. Không cây, người, bình lặn, chữ, số, mũi tên.
image.alt.en: Round air bubbles rising through clear water
image.alt.vi: Bọt khí tròn nổi lên trong làn nước trong
> [CẦN KIỂM] Nhện chuông lặn (Argyroneta aquatica, châu Âu và châu Á) sống dưới nước trong một túi khí nó tự làm từ tơ. Hình thẻ nay là giấy cắt bọt khí nổi lên trong nước (không còn ảnh sóng vỡ, không còn ảnh bọt trong băng hồ); hình không vẽ nhện.

## Ghi chú cho hoạ sĩ

- **Hình giấy cắt style E (năm, SK-067 mục E):** ô Học `explore_space` (hai khung trên dưới: vỏ ốc trên cát, rồi nước triều phủ, bọt khí thoát ra); hình câu q4 (bờ cát, sóng nhỏ tràn lên, chưa có vỏ ốc); ba thẻ q4 `q4_dry`, `q4_bubbles`, `q4_full` (thẻ dọc khoảng 0,72:1, dựng riêng từ bộ mảnh, không `same_as` tới `explore_space`). Không mũi tên, không chữ, không số, không tay người, không con vật trong vỏ. Bọt khí là hình tròn giấy màu kem, không vẽ làn khói.
- **Ảnh mới cần tìm (tám):** ô Học `explore_breathe` (cá heo hoang dã ngoi lên thở), `explore_sky` (trời trong trên cánh đồng cỏ phẳng), `explore_signs` (suối chảy xiết sủi bọt trắng); kệ Chơi `tray_still_lake` (hồ phẳng lặng như gương), `tray_raindrops` (giọt mưa trên lá to, **ảnh chụp**), `tray_seeds` (hạt bồ công anh bay); Quiz `q6` (chai thuỷ tinh rỗng, không nhãn); thẻ `air_bubbles_card`.
- **Dùng lại từ bài khác:** bài 1 `explore_gas`, `explore_around`, `tray_sand`; *Sóng và thuỷ triều* `explore_wind`; *Vỏ Trái Đất* `tray_deep_ocean`; *Vì sao ta phải thở* `w1`, `w1_balloon`, `w1_stone`, `tray_sparrow` (designer vòng 2, 24/11: `tray_kite` nay là ảnh riêng chuỗi diều, `air_bubbles_card` là giấy cắt); *Núi lửa* `tray_shell`; *Đất gồm những gì* `soil`; *Làm quen với đá* `q3_driftwood`; *Rạn san hô* `tray_turtle`.
- **Không dùng lại hình vẽ nét cũ** `tray_wet_leaf`, `tray_puddle`, `tray_bending` của *Nắng, mưa, gió, mây*: kệ, câu của bài này toàn ảnh chụp.
- **Số chỗ dùng mỗi ảnh trong bài (tối đa ba):**
  - `explore_gas` (bài 1): hình câu w1, món `tray_pond_bubbles`, hình câu q1 (ba).
  - `explore_sky`: ô Học, lựa chọn `q1_air`, từ `air` (ba).
  - `explore_signs`: ô Học, món `tray_foam`, từ `bubble` (ba).
  - `w1` (*Vì sao ta phải thở*): món `tray_rice_wind`, thẻ `q2_invisible`, từ `invisible` (ba).
  - `explore_breathe`: ô Học, hình câu q3 (hai).
  - `tray_seeds`: món kệ, lựa chọn `q3_seeds`, từ `breeze` (ba).
  - `tray_kite`: món kệ, lựa chọn `q3_kite` (hai).
  - `tray_still_lake`: món kệ, lựa chọn `q1_water` (hai).
  - `soil` (*Đất gồm những gì*): ô Học, hình câu q5 (hai).
  - Mọi ảnh khác: một chỗ.
- **Hai đáp án đúng không giống nhau (câu q3):** chuỗi diều nhiều màu trên trời mây, cụm hạt bồ công anh trắng trên trời xanh; khác hình dáng, khác cỡ.
- **Màu:** Học: Hít thở `do_son`, Không khí là chất khí `cham`, Chiếm chỗ `vang_hoe`, Dấu vết `gi_dong`, Không khí trong đất `nau_dat`. Chơi: Bọt khí `gi_dong`, Gió `vang_hoe`, nhóm `limit` `cham`.

## Ghi chú cho dev

- **Block và format:**
  - Học: `explore_groups` (`explore`, năm nhóm), `word_list` (`new_words`, ba từ core: air, bubble, invisible).
  - Chơi: `build_tray` (`tray`): hai chỗ, hai nhóm `required` (Bọt khí hai món, Gió ba món), một nhóm `limit` hai món, bảy món.
  - Khởi động: `true_false` (w1 Sai, `recall_from.lesson: nuoc-doi-dang/the-ran-long-va-khi`; w2 Đúng, `dai-duong/song-va-thuy-trieu`), `single_choice` (w3, `ho-hap/vi-sao-ta-phai-tho`). DOK 1. Bài 1 chủ đề này chưa có id: chạy `ids` cho bài 1 trước bài này.
  - Quiz: `single_choice` (q1), `fill_blank_bank` (q2), `multi_choice` (q3, bốn lựa chọn, hai đúng), `order_sequence` (q4, ba thẻ), `true_false` (q5 Đúng; q6 **Đúng**, `speaker: na`, `misconception: empty_bottle_has_nothing`). Năm format. DOK 1, 1, 2, 2, 2, 3.
- **Tham chiếu:** `topic: nuoc-doi-dang`; `misconception: empty_bottle_has_nothing` (key mới ở `_topic.md`). Bài 3 trỏ bài này ở câu w1.
- **Màn Chơi, ví dụ để kiểm:**
  - chạm Bọt khí trong hồ, Cánh diều → đạt;
  - chạm Mặt hồ phẳng lặng → `has_limited`;
  - chạm Suối sủi bọt, Bọt khí trong hồ (thiếu gió) → `missing.tray_wind_group`; chạm thêm Lúa rạp theo gió → `full`; bỏ Bọt khí trong hồ, đặt Lúa rạp theo gió → đạt.
- **Dòng điều kiện màn Chơi:** "Cần đủ Bọt khí, Gió · Chỉ có nước".
- **Số từ EN trên một màn:** Học khoảng bốn mươi từ (mục tiêu mười, hướng dẫn ba, năm nhãn mười hai, câu dài nhất mười một, ô Từ mới khoảng năm), hơi quá ba mươi như #7, #8. Quiz nhiều chữ nhất: q6 (khoảng hai mươi mốt), q2 (khoảng mười chín).
- **Từ EN có thể ngoài Starters/Movers:** air (Starters có), bubble, invisible, breeze, lungs, dolphin, whale, foam, kite, dandelion, seeds, flippers, tunnel, gaps, pocket.
- **Giọng đọc:** chuỗi VI không chữ số, không ký hiệu, không dấu "—". Nghe thử VI "bồ công anh", "sủi bọt", "không nhìn thấy được". Nghe thử EN "invisible", "breeze", "dandelion".
