---
id: 270b3002-d6ab-46cd-bf4f-6f59d9cb30cd
topic: lich-su-trai-dat-va-su-song
slug: nhung-lan-tuyet-chung-lon
order: 4
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: The great extinctions
vi: Những lần tuyệt chủng lớn
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`new-earth-history-and-life` bài 4).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-108, ngày 05/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` sau bài 3 (w2 ôn bài 3).

## Mục tiêu
en: I can compare great extinctions and explain how life came back.
vi: Em so sánh được những lần tuyệt chủng lớn và giải thích sự sống đã trở lại thế nào.
> Mười một từ EN. G1–G5: một ý chung về lịch sử sự sống; không địa danh, không người.
> Ranh giới (G4): Discoverer *Khủng long* bài 5 đã dạy chuỗi "đá vũ trụ → bụi che nắng → cây chết → khủng long hết thức ăn" (`extinct`, `asteroid`, `dust`); Discoverer *Bảo vệ thiên nhiên* bài 3 dạy mất một loài thì lưới thức ăn đổi. Bài này chỉ nhắc ngắn khủng long (đoạn một, bốn); phần mới: tuyệt chủng hàng loạt là gì, đã xảy ra nhiều lần với nguyên nhân khác nhau (núi lửa, băng giá, đá vũ trụ), dấu vết trong lớp đá, và vòng "tuyệt chủng → loài sống sót lan rộng → loài mới".
> Giọng trung tính (ticket SK-108 Luật riêng): không cảnh chết chóc, không xác con vật; "chết hết", "biến mất" nói ở mức loài. Không nói tới tuyệt chủng ngày nay, biến đổi khí hậu ngày nay (để chủ đề *Trái Đất đang nóng lên*).

## Ý chính
1.en: In a mass extinction, many kinds of living things die out quickly.
1.vi: Trong một lần tuyệt chủng hàng loạt, rất nhiều loài sinh vật chết hết trong thời gian ngắn.
2.en: The great extinctions had different causes, like volcanoes, ice and a space rock.
2.vi: Những lần tuyệt chủng lớn có nguyên nhân khác nhau, như núi lửa, băng giá và đá vũ trụ.
3.en: After each extinction, survivors spread out and new kinds slowly appeared.
3.vi: Sau mỗi lần tuyệt chủng, những loài sống sót lan rộng ra và các loài mới dần xuất hiện.
> Từ cụ thể tới trừu tượng: tuyệt chủng hàng loạt là gì → so nhiều lần, nhiều nguyên nhân → vòng phục hồi (bắc cầu tới bài 7). Câu EN mười hai, mười ba, mười một từ.
> Ghép ý chính với đoạn đọc (đếm tay; máy chạy `--key-points` lại): ý một ↔ đoạn hai; ý hai ↔ đoạn ba; ý ba ↔ đoạn năm (cả ba trùng nguyên câu đầu). Đoạn một, bốn không ghép ý chính.

## Khởi động

> Hai câu, khác dạng, DOK một: w1 `true_false` ôn Discoverer *Khủng long* bài 5 (bụi che nắng, cây chết; nền cho đoạn bốn và câu q5); w2 `single_choice` ôn bài 3 (lớp dưới cổ hơn; nền cho đoạn hai "hoá thạch bỗng dừng ở một lớp").

### w1
id: c034b049-40be-48ed-9576-3eebc459b3bd
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: khung-long/vi-sao-khung-long-bien-mat
prompt.en: After the giant space rock hit, dust blocked sunlight and many plants died.
prompt.vi: Sau khi khối đá vũ trụ khổng lồ đâm xuống, bụi che ánh nắng và nhiều cây chết.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 4:3: một cánh rừng cây dương xỉ và cây lá kim dưới bầu trời xám nâu đầy bụi, Mặt Trời chỉ là một đốm mờ. Không con vật, không xác, không lửa, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): forest under dark dusty sky dim sun illustration
image.alt.en: A forest under a dark, dusty sky
image.alt.vi: Cánh rừng dưới bầu trời tối đầy bụi
answer: true
hint.en: Think about what plants need from the sky every day.
hint.vi: Em nghĩ xem mỗi ngày cây cần gì từ bầu trời.
explanation_correct.en: Yes. Without sunlight, plants could not make food, and the food chain broke.
explanation_correct.vi: Đúng rồi. Không có ánh nắng, cây không làm ra thức ăn, và chuỗi thức ăn bị đứt.
explanation_wrong.en: It is true. Dust hid the Sun, so many plants died.
explanation_wrong.vi: Câu này đúng. Bụi che Mặt Trời, nên nhiều cây chết.
feedback_false.en: Plants make food from sunlight. Dust in the sky blocked it.
feedback_false.vi: Cây làm ra thức ăn nhờ ánh nắng. Bụi trên trời đã che mất nắng.
> Hình giấy cắt riêng (không mượn hình Discoverer: `same_as` không trỏ khác nhóm tuổi). Câu đúng; hình tả lúc được nói tới.

### w2
id: 5882b7a9-c83c-4387-be11-dfb450e4723b
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: lich-su-trai-dat-va-su-song/doc-lich-su-trong-lop-da
prompt.en: In layers of rock, which layer is usually the oldest?
prompt.vi: Trong các lớp đá, lớp nào thường cổ nhất?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Rock layers where many fossils stop at one line
image.alt.vi: Các lớp đá, nhiều hoá thạch dừng lại ở một đường
hint.en: Think about which layer had to settle before all the others.
hint.vi: Em nghĩ xem lớp nào phải lắng xuống trước mọi lớp khác.
explanation_correct.en: Yes. The bottom layer settled first, so it is the oldest.
explanation_correct.vi: Đúng rồi. Lớp dưới cùng lắng xuống trước tiên, nên nó cổ nhất.
explanation_wrong.en: The answer is the bottom layer. New layers settle on top of it.
explanation_wrong.vi: Đáp án là lớp dưới cùng. Các lớp mới lắng lên trên nó.
> Bốn lựa chọn giấy cắt cùng một vách đá bốn lớp (mẫu `cliffHighlight` của bài 3, không hoá thạch), khung dọc 4:5; mỗi hình sáng một chỗ. Hình câu hỏi là hình đoạn hai (giấy cắt); app ẩn.

#### option w2_bottom
correct: true
label.en: The bottom layer
label.vi: Lớp dưới cùng
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5: mặt cắt vách đá bốn lớp nằm ngang, lớp dưới cùng sáng màu ấm, các lớp khác nhạt. Bốn lựa chọn cùng vách. Không hoá thạch, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cliff four layers bottom highlighted illustration
image.alt.en: Four rock layers, the bottom one lit up
image.alt.vi: Bốn lớp đá, lớp dưới cùng sáng lên

#### option w2_top
correct: false
feedback.en: The top layer settled last, so it is the youngest.
feedback.vi: Lớp trên cùng lắng xuống sau cùng, nên nó trẻ nhất.
label.en: The top layer
label.vi: Lớp trên cùng
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng vách: lớp trên cùng sáng lên. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cliff four layers top highlighted illustration
image.alt.en: Four rock layers, the top one lit up
image.alt.vi: Bốn lớp đá, lớp trên cùng sáng lên

#### option w2_middle
correct: false
feedback.en: A middle layer has older layers below it.
feedback.vi: Lớp ở giữa còn có những lớp cổ hơn nằm dưới.
label.en: A middle layer
label.vi: Một lớp ở giữa
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng vách: lớp thứ hai từ trên sáng lên. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cliff four layers middle highlighted illustration
image.alt.en: Four rock layers, a middle one lit up
image.alt.vi: Bốn lớp đá, một lớp ở giữa sáng lên

#### option w2_same
correct: false
feedback.en: Layers settle one after another, so they cannot all be the same age.
feedback.vi: Các lớp lắng xuống lần lượt, nên không thể cùng tuổi.
label.en: All the same age
label.vi: Mọi lớp cùng tuổi
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng vách: cả bốn lớp cùng sáng như nhau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): cliff four layers all highlighted illustration
image.alt.en: Four rock layers, all lit up the same
image.alt.vi: Bốn lớp đá, tất cả sáng như nhau

## Đọc

> Năm đoạn, hai trăm lẻ một từ EN (đếm tay 05/12: ba mươi tám, ba mươi bảy, bốn mươi bảy, ba mươi sáu, bốn mươi ba), mỗi câu tối đa mười bốn từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 215 · 210 · 265 · 205 · 275. VI khoảng 225 · 230 · 265 · 245 · 265. Đoạn ba và năm sát mức 290 / 270: nhờ máy đếm.
> Mạch: khủng long không phải lần duy nhất (nhắc lại) → tuyệt chủng hàng loạt là gì, dấu vết trong lớp đá → lần tệ nhất do núi lửa → lần do băng giá, lần do đá vũ trụ → sau mỗi lần, loài sống sót lan rộng, loài mới xuất hiện.
> Dừng lại nghĩ sau đoạn hai: năm lần có cùng nguyên nhân không; đoạn ba, bốn trả lời.
> Từ in đậm: mass extinction (đoạn hai), eruptions (đoạn ba), survivors, spread (đoạn năm). Không in đậm `extinct`, `asteroid`, `dust`, `species`, `oxygen`, `fossil`, `recover`.
> Hình: năm hình giấy cắt (cảnh xưa không chụp được; không cảnh chết chóc).

### read
id: bcc2aea5-7957-49cb-b95d-a5ff8deef3dd
type: read_passage
version: 1
stop.after: 2
stop.question.en: Did all the great extinctions have the same cause?
stop.question.vi: Mọi lần tuyệt chủng lớn có cùng một nguyên nhân không?

#### paragraph read_p1
text.en: You may know that a space rock helped end the dinosaurs. That was not the first time huge numbers of living things died. Rock layers show several such times. Scientists call the five biggest the great extinctions.
text.vi: Có thể em đã biết một khối đá vũ trụ góp phần làm khủng long biến mất. Đó không phải lần đầu rất nhiều sinh vật cùng chết. Các lớp đá cho thấy nhiều lần như thế. Các nhà khoa học gọi năm lần lớn nhất là những lần tuyệt chủng lớn.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2: mặt cắt một vách đá cao nhiều lớp, có năm đường mảnh màu sẫm nằm ngang ở năm độ cao khác nhau (năm lần tuyệt chủng), giữa các đường là hoá thạch nhỏ nhiều kiểu. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): tall cliff layers five dark lines fossils illustration
image.alt.en: A tall cliff with five dark lines across it
image.alt.vi: Vách đá cao có năm đường sẫm cắt ngang
> Ba mươi tám từ; câu dài nhất mười hai từ.
> [CẦN KIỂM] Năm lần tuyệt chủng hàng loạt lớn ("Big Five"): cuối kỷ Ordovic (khoảng bốn trăm bốn mươi lăm triệu năm trước), cuối kỷ Devon (khoảng ba trăm bảy mươi hai triệu năm trước), cuối kỷ Permi (khoảng hai trăm năm mươi hai triệu năm trước), cuối kỷ Trias (khoảng hai trăm lẻ một triệu năm trước), cuối kỷ Phấn trắng (sáu mươi sáu triệu năm trước). Nguồn (chưa mở): Natural History Museum (London), "What is a mass extinction and are we in one now?"; Smithsonian, "Mass extinctions". Hình năm đường là cách vẽ gợi ý, không phải mặt cắt thật.

#### paragraph read_p2
text.en: In a **mass extinction**, many kinds of living things die out quickly. For Earth, quickly can mean thousands of years. In rock layers, many kinds of fossils suddenly stop. Above that line, they are never found again.
text.vi: Trong một lần tuyệt chủng hàng loạt, rất nhiều loài sinh vật chết hết trong thời gian ngắn. Với Trái Đất, ngắn có thể là vài nghìn năm. Trong các lớp đá, nhiều loại hoá thạch bỗng dừng lại. Phía trên đường ấy, không bao giờ thấy chúng nữa.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2: mặt cắt bốn lớp đá; ba lớp dưới có nhiều hoá thạch nhiều kiểu (bọ ba thuỳ, vỏ sò, san hô), tới một đường sẫm thì dừng; lớp trên đường đó chỉ có hai hoá thạch nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rock layers many fossils stop at dark line illustration
image.alt.en: Rock layers where many fossils stop at one line
image.alt.vi: Các lớp đá, nhiều hoá thạch dừng lại ở một đường
> Ba mươi bảy từ; câu dài nhất mười hai từ. `**mass extinction**` trùng đúng `term.en` (key `mass_extinction`).
> [CẦN KIỂM] Tuyệt chủng hàng loạt: mất phần lớn loài (thường hơn ba phần tư) trong thời gian ngắn theo thang địa chất (từ vài nghìn tới vài trăm nghìn năm; lần cuối kỷ Phấn trắng rất nhanh). Nguồn như đoạn một. Chữ cho trẻ "có thể là vài nghìn năm".

#### think read_think_same
label.en: Yes, all were space rocks
label.vi: Có, đều là đá vũ trụ
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung tròn, nền trời: năm khối đá vũ trụ nhỏ bay thành hàng về phía một quả cầu. Ba lựa chọn cùng khung tròn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): five space rocks towards planet illustration
image.alt.en: Five space rocks heading towards a planet
image.alt.vi: Năm khối đá vũ trụ bay về phía một hành tinh

#### think read_think_different
label.en: No, the causes were different
label.vi: Không, nguyên nhân khác nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: ba ô nhỏ trong vòng tròn, một núi lửa phun khói, một vùng băng trắng, một khối đá vũ trụ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): volcano ice space rock three small scenes illustration
image.alt.en: A volcano, a sheet of ice and a space rock
image.alt.vi: Một núi lửa, một vùng băng và một khối đá vũ trụ

#### think read_think_unknown
label.en: Nobody can ever know
label.vi: Không ai biết được
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng khung: vách đá nhiều lớp bị một lớp sương trắng che kín. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): rock layers hidden by mist illustration
image.alt.en: Rock layers hidden behind thick mist
image.alt.vi: Các lớp đá bị sương dày che kín
> Câu hỏi chín từ; lựa chọn dài nhất năm từ. Không chấm; đoạn ba, bốn trả lời.

#### paragraph read_p3
text.en: The great extinctions had different causes, like volcanoes, ice and a space rock. About 252 million years ago, giant **eruptions**{eruption} went on for thousands of years. Their gases heated the air and seas. The water lost much of its oxygen. Most kinds of sea life died out.
text.vi: Những lần tuyệt chủng lớn có nguyên nhân khác nhau, như núi lửa, băng giá và đá vũ trụ. Khoảng hai trăm năm mươi hai triệu năm trước, núi lửa phun trào suốt hàng nghìn năm. Khí núi lửa làm không khí và biển nóng lên. Nước mất nhiều ô-xi. Phần lớn loài sinh vật biển chết hết.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2: một vùng đất rộng có nhiều khe nứt dài phun dung nham đỏ cam và cột khói xám, trời vàng xám, phía xa một vùng biển màu xanh đục. Không con vật, không xác, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): huge volcanic fissure eruptions grey sky illustration
image.alt.en: Long cracks in the land pouring out lava and smoke
image.alt.vi: Những khe nứt dài phun dung nham và khói
> Bốn mươi bảy từ; câu dài nhất mười ba từ (câu một). Số "252" ở EN đọc bằng giọng EN; VI viết chữ. Không nêu tên "Great Dying", "Siberian Traps" (G2: không xoay quanh địa danh).
> [CẦN KIỂM] Tuyệt chủng cuối kỷ Permi (khoảng hai trăm năm mươi hai triệu năm trước) gắn với phun trào bẫy Siberia kéo dài; khí các-bô-níc làm Trái Đất nóng lên, biển thiếu ô-xi và bị a-xít hoá; mất khoảng chín mươi phần trăm loài sinh vật biển trở lên. Nguồn (chưa mở): Natural History Museum (London), "The Permian mass extinction"; Smithsonian Ocean, "The Great Dying". Chữ cho trẻ "most kinds of sea life".

#### paragraph read_p4
text.en: Other times, Earth grew cold. About 445 million years ago, ice spread and seas got shallower. Many sea animals lost their homes. The last great extinction came 66 million years ago, when a space rock hit.
text.vi: Có lần khác, Trái Đất trở lạnh. Khoảng bốn trăm bốn mươi lăm triệu năm trước, băng lan rộng và biển cạn đi. Nhiều con vật biển mất nơi sống. Lần tuyệt chủng lớn gần nhất xảy ra sáu mươi sáu triệu năm trước, khi một khối đá vũ trụ đâm xuống.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2 chia đôi trên dưới, cùng một bờ biển: nửa trên là bờ biển phủ băng trắng, nước rút xa, đáy biển nông lộ ra; nửa dưới là bầu trời tối có một vệt sáng của khối đá vũ trụ đang rơi xa xa. Không con vật, không lửa, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): icy shore shallow sea and falling space rock two panels illustration
image.alt.en: An icy shore above, a falling space rock below
image.alt.vi: Bờ biển phủ băng ở trên, đá vũ trụ rơi ở dưới
> Ba mươi sáu từ; câu dài nhất mười bốn từ (câu bốn). Ghép hai ảnh xếp trên dưới (luật khung 1).
> [CẦN KIỂM] Tuyệt chủng cuối kỷ Ordovic gắn với kỷ băng hà: băng lan ở cực nam, mực nước biển hạ, biển nông trên thềm lục địa mất đi. Tuyệt chủng cuối kỷ Phấn trắng (sáu mươi sáu triệu năm trước) gắn với va chạm thiên thạch Chicxulub (và núi lửa Deccan). Nguồn (chưa mở): Natural History Museum (London), "End-Ordovician extinction"; NASA, "The Chicxulub impact". Không nói tuyệt chủng cuối kỷ Devon, Trias (giữ đoạn ngắn).

#### paragraph read_p5
text.en: After each extinction, **survivors**{survivor} **spread** out and new kinds slowly appeared. The survivors found empty places to live. Over millions of years, they changed into many new kinds. After the dinosaurs, mammals spread across the land. Life came back, but never the same.
text.vi: Sau mỗi lần tuyệt chủng, những loài sống sót lan rộng ra và các loài mới dần xuất hiện. Chúng tìm thấy những nơi sống còn trống. Qua hàng triệu năm, chúng biến đổi thành nhiều loài mới. Sau khủng long, các loài thú lan khắp mặt đất. Sự sống trở lại, nhưng không bao giờ y như cũ.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 3:2: một đồng cỏ có rừng thưa sau thời khủng long, nhiều con thú nhỏ và vừa khác nhau (con giống chồn, con giống hươu nhỏ, con giống ngựa nhỏ) đang đi lại; một hộp sọ khủng long hoá đá nửa vùi trong đất ở góc. Không cảnh săn, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): early mammals spreading meadow after dinosaurs illustration
image.alt.en: Many kinds of small mammals across a meadow
image.alt.vi: Nhiều loài thú nhỏ trên một đồng cỏ
> Bốn mươi ba từ; câu dài nhất mười một từ (câu một). `**survivors**{survivor}` ghi key cho chắc; `**spread**` in đậm ở lần gặp đầu (câu một), câu bốn không in đậm. Câu ba "changed into many new kinds" là cầu sang bài 7 (*Sinh vật thay đổi qua thời gian*), không giải thích cơ chế (để *Di truyền và thích nghi*).
> [CẦN KIỂM] Sau mỗi lần tuyệt chủng, sự đa dạng phục hồi trong vài triệu tới hàng chục triệu năm; sau sáu mươi sáu triệu năm trước, thú lan rộng và đa dạng nhanh. Nguồn (chưa mở): Natural History Museum (London), "How life recovered after the dinosaurs"; Smithsonian, "Age of Mammals".

### new_words
id: cf2f80e5-093e-4732-aca9-8152e81cc6aa
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: mass_extinction, eruption, survivor, spread

## Chơi

> Vòng `arrange_board` / `cycle` (khớp `thinking_tool: feedback_loop`): vòng "sự sống phong phú → thảm hoạ → nhiều loài chết hết → loài sống sót lan rộng → loài mới xuất hiện → lại phong phú". Nối ý chính một, ba. Ô một đặt sẵn (`cycle` bắt buộc mốc), bé đặt bốn thẻ. Chế độ `check_all`. Bậc 2: `cycle` có mốc, không nhãn mũi tên.
> Năm thẻ giấy cắt style E cùng một bờ biển và đáy biển nông qua các chặng (luật khung 8: cùng cảnh, chỉ khác điều được so), crop vuông một trên một; hình nền `background_image` 5:6 là bờ biển trống.
> Thẻ "Nhiều loài chết" vẽ **đáy biển vắng**, ít sinh vật còn lại; không xác, không con vật nằm chết (ticket Luật riêng).
> Nhãn thẻ dài nhất: EN "Survivors spread", "New kinds appear" mười sáu ký tự, từ EN dài nhất "Survivors" chín ký tự; VI "Thảm hoạ ập tới", "Nhiều loài chết", "Loài mới ra đời" mười lăm ký tự (giới hạn tạm EN mười tám, VI mười bảy, từ EN mười).
> Khác Chơi bài 3 (`stack`). Câu q3 `order_sequence` xếp chuỗi núi lửa → nóng → thiếu ô-xi → sinh vật biển chết (đoạn ba), khác vòng Chơi.

### arrange
id: 01bb9644-8cdd-4275-86ca-066e97000618
type: arrange_board
version: 1
layout: cycle
prompt.en: How does life come back after a mass extinction? Finish the loop.
prompt.vi: Sau một lần tuyệt chủng hàng loạt, sự sống trở lại thế nào? Em hoàn thành vòng này.
fixed: arrange_s1
background_image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung 5:6: một bờ biển trống nhìn nghiêng, nửa trên là đất liền có đồi thấp, nửa dưới là mặt cắt biển nông với đáy cát; không sinh vật, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): empty shore and shallow sea cutaway illustration
background_image.alt.en: An empty shore beside a shallow sea
background_image.alt.vi: Bờ biển trống cạnh vùng biển nông
messages.start.en: The busy world is set. What can break it?
messages.start.vi: Thế giới đông vui đã đặt sẵn. Điều gì làm nó đổ vỡ?
messages.done.en: Yes! Life came back each time, with new kinds of living things.
messages.done.vi: Đúng rồi! Lần nào sự sống cũng trở lại, với những loài sinh vật mới.

#### slot arrange_s1
answer: arrange_many

#### slot arrange_s2
answer: arrange_disaster

#### slot arrange_s3
answer: arrange_few

#### slot arrange_s4
answer: arrange_survivors

#### slot arrange_s5
answer: arrange_new

#### card arrange_many
label.en: Many kinds
label.vi: Rất nhiều loài
image.brief: [hình vẽ] Giấy cắt style E (SK-108), vuông 1:1, mẫu `shoreScene`: bờ biển và đáy biển nông đông đúc, san hô, bọt biển, bọ ba thuỳ, cá, cây ven bờ. Năm thẻ cùng bờ biển, cùng góc nhìn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): busy shallow sea many kinds of life illustration
image.alt.en: A shallow sea crowded with many kinds of life
image.alt.vi: Vùng biển nông đông đúc nhiều loài sinh vật

#### card arrange_disaster
label.en: Disaster
label.vi: Thảm hoạ ập tới
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng bờ biển: phía sau đồi một núi lửa phun cột khói xám lớn, trời tối vàng xám; sinh vật dưới biển vẫn còn nhưng mờ đi. Không lửa ngọn trên sinh vật, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): volcano erupting behind busy shore illustration
image.alt.en: A volcano erupting behind the shore
image.alt.vi: Núi lửa phun trào phía sau bờ biển
feedback.en: Volcanoes, ice or a space rock can change the whole planet.
feedback.vi: Núi lửa, băng giá hay đá vũ trụ có thể làm thay đổi cả hành tinh.

#### card arrange_few
label.en: Most kinds die
label.vi: Nhiều loài chết
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng bờ biển: đáy biển gần như trống, chỉ còn hai sinh vật nhỏ (một con ốc, một bọt biển nhỏ), trời xám; không xác, không con vật nằm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): nearly empty seabed two small creatures illustration
image.alt.en: A nearly empty seabed with two small creatures
image.alt.vi: Đáy biển gần như trống, còn hai sinh vật nhỏ
feedback.en: When seas get too hot or too cold, many kinds cannot live.
feedback.vi: Khi biển quá nóng hay quá lạnh, nhiều loài không sống nổi.

#### card arrange_survivors
label.en: Survivors spread
label.vi: Loài sống sót
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng bờ biển, trời trong lại: nhiều con ốc và bọt biển nhỏ cùng loại với thẻ trước đã lan khắp đáy biển. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): same small creatures spreading across seabed illustration
image.alt.en: Small snails and sponges spreading across the seabed
image.alt.vi: Ốc nhỏ và bọt biển lan khắp đáy biển
feedback.en: A few kinds lived on. What did they do with all that empty space?
feedback.vi: Vài loài sống sót. Chúng làm gì với những chỗ trống ấy?

#### card arrange_new
label.en: New kinds appear
label.vi: Loài mới ra đời
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng bờ biển: đáy biển có nhiều kiểu sinh vật mới khác thẻ đầu (cúc đá, cá kiểu khác, san hô kiểu khác), ven bờ có cây mới. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): seabed with new different kinds of life illustration
image.alt.en: A seabed full of new and different life
image.alt.vi: Đáy biển đầy sinh vật mới, khác trước
feedback.en: New kinds take millions of years to appear. Does that come early or late?
feedback.vi: Loài mới cần hàng triệu năm để xuất hiện. Điều đó đến sớm hay muộn?
> `feedback` hỏi về chính thẻ, không nói ô số mấy; EN dài nhất bảy mươi ba ký tự (`arrange_new`), VI dài nhất bảy mươi hai ký tự. `done` sáu mươi bốn ký tự EN. Mũi tên cuối của vòng nối "Loài mới ra đời" về "Rất nhiều loài": đúng vì sự đa dạng phục hồi.

## Quiz

> Hình tư duy: feedback_loop (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `single_choice` bốn lựa chọn (q1, q5), `true_false` (q2; q6 lời Na), `order_sequence` (q3, bốn thẻ), `fill_blank_bank` (q4, câu Từ mới). Không `multi_choice`. Một câu misconception: q6 `extinction_only_once`.
> Dãy format sc, tf, os, fbb, sc, tf (`_topic.md`); khác bài 3 (tf, fbb, sc, mc, sc, tf). Đây là câu `order_sequence` bắt buộc của chủ đề (`required_formats`).
> Kiểu hình mỗi câu (kể cả hình câu hỏi bị ẩn): w1 giấy cắt; w2 giấy cắt; q1 giấy cắt; q2 giấy cắt; q3 giấy cắt; q4 giấy cắt; q5 giấy cắt; q6 ảnh.

### q1
id: b41ae2b4-7c6c-4836-bf51-b256e03b747e
format: single_choice
version: 1
dok: 1
prompt.en: What is a mass extinction?
prompt.vi: Tuyệt chủng hàng loạt là gì?
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A tall cliff with five dark lines across it
image.alt.vi: Vách đá cao có năm đường sẫm cắt ngang
hint.en: Think about how many kinds disappear, and how fast.
hint.vi: Em nghĩ xem bao nhiêu loài biến mất, và nhanh tới mức nào.
explanation_correct.en: Yes. In a mass extinction, a huge share of all kinds die out together.
explanation_correct.vi: Đúng rồi. Trong tuyệt chủng hàng loạt, rất nhiều loài cùng chết hết một lúc.
explanation_wrong.en: The answer is many kinds dying out in a short time.
explanation_wrong.vi: Đáp án là rất nhiều loài chết hết trong thời gian ngắn.
> DOK 1: nhớ lại định nghĩa (đoạn hai). Bốn lựa chọn giấy cắt cùng khung dọc 4:5, nền kem. Hình câu hỏi là hình đoạn một; app ẩn.

#### option q1_many
correct: true
label.en: Many kinds die out in a short time
label.vi: Rất nhiều loài chết hết trong thời gian ngắn
image.brief: Dùng lại hình `arrange_few`.
image.alt.en: A nearly empty seabed with two small creatures
image.alt.vi: Đáy biển gần như trống, còn hai sinh vật nhỏ
> Mượn thẻ Chơi: Chơi không thuộc lượt (Khởi động + Quiz), nên không phạm luật "vừa lựa chọn vừa thẻ" trong lượt. Nếu máy báo `option_and_card` thì designer vẽ bản riêng cùng cảnh, khoá `q1_many`.

#### option q1_old_age
correct: false
feedback.en: One animal dying is normal. A mass extinction ends whole kinds.
feedback.vi: Một con vật chết là chuyện bình thường. Tuyệt chủng hàng loạt làm mất cả loài.
label.en: One old animal dies
label.vi: Một con vật già chết đi
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5, nền kem: một con voi già lông xám đứng nghỉ dưới tán cây, mắt mở (khoẻ, yên, không thương tích). Hình thật là voi đứng, mắt mở (designer 1, 05/12). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): old elephant resting under tree illustration
image.alt.en: An old elephant resting under a tree
image.alt.vi: Con voi già đứng nghỉ dưới tán cây

#### option q1_move
correct: false
feedback.en: Moving to a new home is migration. The animals are still alive.
feedback.vi: Chuyển tới nơi ở mới là di cư. Những con vật ấy vẫn còn sống.
label.en: Animals move to a new home
label.vi: Con vật chuyển tới nơi ở mới
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một đàn chim bay thành hình chữ V trên đồi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): flock of birds flying v shape illustration
image.alt.en: A flock of birds flying in a V
image.alt.vi: Đàn chim bay thành hình chữ V

#### option q1_new
correct: false
feedback.en: Finding a new kind adds to life. An extinction takes kinds away.
feedback.vi: Tìm thấy loài mới là thêm vào. Tuyệt chủng là mất đi nhiều loài.
label.en: A new kind of animal is found
label.vi: Tìm thấy một loài vật mới
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một con ếch nhỏ màu lạ đậu trên lá rừng, chiếc kính lúp đặt trên lá bên cạnh. Không tay, không người, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small unusual frog on leaf magnifying glass illustration
image.alt.en: A small, unusual frog on a leaf
image.alt.vi: Con ếch nhỏ màu lạ trên chiếc lá

### q2
id: 2ca7d78c-8a10-4ef9-83be-7285f33ae030
format: true_false
version: 1
dok: 2
prompt.en: All five great extinctions were caused by space rocks.
prompt.vi: Cả năm lần tuyệt chủng lớn đều do đá vũ trụ gây ra.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 4:3: một khối đá vũ trụ to có vệt sáng phía sau đang lao về phía một quả cầu xanh nâu, nền vũ trụ. Không châu lục thật, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): space rock heading towards planet illustration
image.alt.en: A space rock streaking towards a planet
image.alt.vi: Khối đá vũ trụ lao về phía một hành tinh
answer: false
hint.en: Remember what happened 252 million years ago, and what happened 445 million years ago.
hint.vi: Em nhớ lại điều xảy ra hai trăm năm mươi hai triệu năm trước, và bốn trăm bốn mươi lăm triệu năm trước.
explanation_correct.en: The great extinctions had different causes, such as huge eruptions, ice and a space rock.
explanation_correct.vi: Những lần tuyệt chủng lớn có nguyên nhân khác nhau, như núi lửa phun trào, băng giá và đá vũ trụ.
explanation_wrong.en: It is false. Only the last one was a space rock. Others came from volcanoes or ice.
explanation_wrong.vi: Câu này sai. Chỉ lần gần nhất là do đá vũ trụ. Những lần khác do núi lửa hay băng giá.
feedback_true.en: The worst one came from volcanoes that erupted for thousands of years.
feedback_true.vi: Lần tệ nhất do núi lửa phun trào suốt hàng nghìn năm.
> DOK 2: so các nguyên nhân (đoạn ba, bốn). Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn), một câu mười lăm từ (sát; nếu máy cảnh báo, bỏ "huge"). Hình đá vũ trụ tả vật được nói tới. Gợi ý trỏ tới hai mốc thời gian, không nói nguyên nhân.

### q3
id: 7aa1fddb-62d3-45f2-aacf-e29845aa903b
format: order_sequence
version: 1
dok: 2
prompt.en: Put the steps of the worst extinction in order.
prompt.vi: Em xếp các bước của lần tuyệt chủng tệ nhất theo thứ tự.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Long cracks in the land pouring out lava and smoke
image.alt.vi: Những khe nứt dài phun dung nham và khói
answer: q3_erupt, q3_warm, q3_oxygen, q3_sea_life
hint.en: Start with what came out of the ground, then follow what it changed.
hint.vi: Em bắt đầu từ thứ phun ra từ lòng đất, rồi lần theo những gì nó làm thay đổi.
explanation_correct.en: Yes. Eruptions warmed the world, the seas lost oxygen, and most sea life died.
explanation_correct.vi: Đúng rồi. Núi lửa làm thế giới nóng lên, biển mất ô-xi, và phần lớn sinh vật biển chết.
explanation_wrong.en: The order is eruptions, warmer seas, less oxygen, then most sea life gone.
explanation_wrong.vi: Thứ tự là núi lửa phun, biển nóng lên, ít ô-xi, rồi phần lớn sinh vật biển mất đi.
> DOK 2: xếp chuỗi nhân quả của đoạn ba (khác vòng Chơi). Bốn thẻ giấy cắt cùng một vùng biển và bờ, khung `order_item` vuông 1:1 (như các chủ đề Scientist trước), chỉ khác điều thay đổi (luật khung 8). Hình câu hỏi là hình đoạn ba (app hiện hay ẩn tuỳ format; `alt` không nói thứ tự).

#### item q3_erupt
label.en: Volcanoes erupt for ages
label.vi: Núi lửa phun rất lâu
image.brief: [hình vẽ] Giấy cắt style E (SK-108), vuông 1:1, mẫu `permianShore`: bờ biển có khe nứt phun dung nham đỏ cam và khói xám; biển dưới còn xanh trong, có sinh vật. Bốn thẻ cùng bờ, cùng góc. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): lava cracks beside clear busy sea illustration
image.alt.en: Lava pours out beside a clear, busy sea
image.alt.vi: Dung nham phun ra bên vùng biển trong, đông vui

#### item q3_warm
label.en: Air and seas get hotter
label.vi: Không khí và biển nóng lên
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng bờ: khói đã tan thành bầu trời vàng cam nóng, mặt biển chuyển xanh đục ấm, sinh vật vẫn còn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): same shore hot orange sky warm sea illustration
image.alt.en: The same shore under a hot orange sky
image.alt.vi: Cùng bờ biển dưới bầu trời cam nóng

#### item q3_oxygen
label.en: Water loses oxygen
label.vi: Nước mất ô-xi
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng bờ: nước biển chuyển màu xanh xám tối, không còn bọt khí nhỏ, sinh vật thưa đi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): same sea dull grey water fewer creatures illustration
image.alt.en: The sea turns dull grey with fewer creatures
image.alt.vi: Biển chuyển xám đục, sinh vật thưa đi

#### item q3_sea_life
label.en: Most sea life is gone
label.vi: Phần lớn sinh vật biển mất
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng bờ: đáy biển gần như trống, chỉ còn vài vỏ ốc nhỏ còn sống; không xác. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): same seabed nearly empty few snails illustration
image.alt.en: The seabed is almost empty
image.alt.vi: Đáy biển gần như trống trơn
> `q3_sea_life` khác thẻ Chơi `arrange_few` (bờ có dung nham phía sau, nước xám) để khỏi trùng ảnh giữa câu q1 (mượn `arrange_few`) và câu q3 (luật khung 11: một ảnh hiện một lần trong lượt).

### q4
id: 1c2616d3-7e57-4fb4-ad80-24cdebd80cd4
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Many kinds of small mammals across a meadow
image.alt.vi: Nhiều loài thú nhỏ trên một đồng cỏ
sentence.en: Small mammals lived on after the dinosaurs died out. They were {1}, and they spread across the land.
sentence.vi: Những loài thú nhỏ vẫn sống sau khi khủng long tuyệt chủng. Chúng là những loài {1}, và chúng lan khắp mặt đất.
answers: q4_survivors
hint.en: Look for the word for living things that make it through a disaster.
hint.vi: Em tìm từ chỉ những sinh vật vượt qua được một thảm hoạ.
explanation_correct.en: Yes. Survivors find empty places, so their families can spread and change.
explanation_correct.vi: Đúng rồi. Loài sống sót tìm được chỗ trống, nên con cháu chúng lan rộng và thay đổi.
explanation_wrong.en: The word is survivors. They lived through the extinction.
explanation_wrong.vi: Từ cần điền là sống sót. Chúng đã sống qua lần tuyệt chủng.
> Câu Từ mới (SK-047), DOK 2: dùng từ core `survivor` (số nhiều). Câu không chứa gốc từ ("lived on", không "survive"). Bốn thẻ danh từ số nhiều, giấy cắt vuông 1:1, nền kem. VI: ô trống sau "những loài", thẻ VI "sống sót" đọc thành "những loài sống sót". Hình câu hỏi là hình đoạn năm; app ẩn.

#### bank q4_survivors
label.en: survivors
label.vi: sống sót
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung vuông 1:1, nền kem: hai con thú nhỏ giống chồn ló ra khỏi hang dưới gốc cây, trời đã trong. Bốn thẻ cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two small mammals coming out of burrow illustration
image.alt.en: Two small mammals peeping out of a burrow
image.alt.vi: Hai con thú nhỏ ló ra khỏi hang

#### bank q4_giants
label.en: giants
label.vi: khổng lồ
feedback.en: The mammals that lived on were small, not giant.
feedback.vi: Những loài thú sống sót đều nhỏ, không khổng lồ.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một con thú khổng lồ dáng voi ma mút đứng cạnh một cái cây nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): giant mammoth beside small tree illustration
image.alt.en: A giant woolly animal beside a small tree
image.alt.vi: Con thú khổng lồ lông dày cạnh cây nhỏ

#### bank q4_fossils
label.en: fossils
label.vi: hoá thạch
feedback.en: These mammals were alive and moving, not turned to rock.
feedback.vi: Những con thú này còn sống và đi lại, chưa hoá đá.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một xương hàm hoá đá nằm trong phiến đá xám. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): fossil jaw in grey rock illustration
image.alt.en: A fossil jaw bone in grey rock
image.alt.vi: Xương hàm hoá đá trong phiến đá xám

#### bank q4_plants
label.en: plants
label.vi: cây cối
feedback.en: Mammals are animals. Plants cannot run across the land.
feedback.vi: Thú là động vật. Cây cối không chạy khắp mặt đất được.
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một bụi cây lá rộng và vài cây dương xỉ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): leafy bush and ferns illustration
image.alt.en: A leafy bush and a few ferns
image.alt.vi: Một bụi cây lá rộng và vài cây dương xỉ

### q5
id: 5dad9910-0727-4175-9050-328300546870
format: single_choice
version: 1
dok: 3
prompt.en: After the space rock hit, dust hid the Sun for months. Which animal most likely survived?
prompt.vi: Sau khi đá vũ trụ đâm xuống, bụi che Mặt Trời nhiều tháng. Con vật nào dễ sống sót nhất?
image.brief: Dùng lại hình `w1`.
image.alt.en: A forest under a dark, dusty sky
image.alt.vi: Cánh rừng dưới bầu trời tối đầy bụi
hint.en: Follow the food: when plants stop growing, who still has something to eat?
hint.vi: Em lần theo thức ăn: khi cây ngừng mọc, con nào vẫn còn thứ để ăn?
explanation_correct.en: Yes. A small burrower needs little food and can eat seeds and insects.
explanation_correct.vi: Đúng rồi. Con vật nhỏ đào hang cần ít thức ăn, và ăn được hạt, côn trùng.
explanation_wrong.en: The answer is the small burrower. It needs little food and can hide.
explanation_wrong.vi: Đáp án là con vật nhỏ đào hang. Nó cần ít thức ăn và có chỗ trú.
> DOK 3 "chọn lý do đúng nhất" trong tình huống mới: áp chuỗi thức ăn (Discoverer *Khủng long* bài 5, *Bảo vệ thiên nhiên* bài 1) và ý "loài sống sót" (đoạn năm) để dự đoán. Câu hỏi hai câu, mười và năm từ. Bốn lựa chọn giấy cắt cùng khung dọc 4:5, nền kem. Hình câu hỏi là hình w1 (giấy cắt); app ẩn. Hình w1 đã hiện ở Khởi động; ở q5 bị ẩn nên không tính lần hiện thứ hai.
> [CẦN KIỂM] Sau va chạm cuối kỷ Phấn trắng, bụi và muội than làm tối trời nhiều tháng tới vài năm; động vật nhỏ, ăn tạp, ăn hạt, côn trùng, xác hữu cơ, sống trong hang hay dưới nước ngọt có tỉ lệ sống sót cao hơn; động vật lớn trên cạn hầu như không còn. Nguồn (chưa mở): Natural History Museum (London), "How did mammals survive the asteroid?"; Smithsonian, "What survived the dinosaur extinction".

#### option q5_burrower
correct: true
label.en: A small burrower that eats seeds and insects
label.vi: Con vật nhỏ đào hang, ăn hạt và côn trùng
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung dọc 4:5, nền kem: một con thú nhỏ giống chuột chù ngồi ở miệng hang dưới đất, cạnh vài hạt và một con bọ. Bốn lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small mammal at burrow seeds beetle illustration
image.alt.en: A small mammal by its burrow with seeds
image.alt.vi: Con thú nhỏ bên miệng hang có hạt

#### option q5_giant
correct: false
feedback.en: Without sunlight, plants died, so huge leaf-eaters ran out of food.
feedback.vi: Không có nắng, cây chết, nên con vật khổng lồ ăn lá hết thức ăn.
label.en: A giant plant-eater that needs lots of leaves
label.vi: Con vật khổng lồ ăn rất nhiều lá
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một con khủng long cổ dài khổng lồ vươn cổ ăn lá trên ngọn cây. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): long-necked dinosaur eating treetop leaves illustration
image.alt.en: A long-necked giant eating leaves from a tree
image.alt.vi: Con khổng lồ cổ dài ăn lá trên cây

#### option q5_hunter
correct: false
feedback.en: When plant-eaters went hungry, big hunters lost their food too.
feedback.vi: Khi con vật ăn cỏ đói, con săn mồi lớn cũng mất thức ăn.
label.en: A big hunter that eats large plant-eaters
label.vi: Con săn mồi lớn ăn những con ăn cỏ to
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền: một con khủng long ăn thịt lớn đứng nhìn xa, miệng khép (không cảnh săn, không con mồi). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): large meat-eating dinosaur standing illustration
image.alt.en: A large meat-eating dinosaur standing still
image.alt.vi: Khủng long ăn thịt lớn đứng yên

#### option q5_sea_reptile
correct: false
feedback.en: Big sea hunters need many big fish, and sea food chains broke too.
feedback.vi: Con săn mồi lớn dưới biển cần nhiều cá to, mà chuỗi thức ăn dưới biển cũng đứt.
label.en: A huge sea reptile that hunts big fish
label.vi: Bò sát biển khổng lồ săn cá to
image.brief: [hình vẽ] Giấy cắt style E (SK-108), cùng nền nhưng là nước biển xanh: một con bò sát biển thân dài, bốn mái chèo bơi một mình. Không con mồi, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): large marine reptile swimming alone illustration
image.alt.en: A huge sea reptile swimming alone
image.alt.vi: Bò sát biển khổng lồ bơi một mình

### q6
id: 1e341639-4d54-42e4-a388-22dc86f6fb24
format: true_false
version: 1
dok: 3
misconception: extinction_only_once
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Living things died out in huge numbers only once, when the dinosaurs vanished.
statement.vi: Sinh vật chết hàng loạt chỉ có một lần, khi khủng long biến mất.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một bộ xương khủng long dựng đứng trong sảnh bảo tàng, chụp nghiêng thấy cả bộ xương (Commons CC0, CC BY, hoặc Smithsonian CC0 Open Access); không thấy biển tên, bảng chữ, người. Không chữ, không logo. Ảnh thật: bệ trưng bày có hai tấm biển rất nhỏ, không đọc được ở cỡ hiển thị, không người; chấp nhận (designer 1, 05/12). Từ khoá tìm ảnh (EN): dinosaur skeleton museum hall
image.alt.en: A dinosaur skeleton standing in a museum hall
image.alt.vi: Bộ xương khủng long dựng trong sảnh bảo tàng
hint.en: Think about the dark lines across the tall cliff.
hint.vi: Em nghĩ tới những đường sẫm cắt ngang vách đá cao.
explanation_correct.en: There have been at least five great extinctions. The dinosaurs vanished in the last one.
explanation_correct.vi: Đã có ít nhất năm lần tuyệt chủng lớn. Khủng long biến mất trong lần gần nhất.
explanation_wrong.en: It is false. Rock layers show five great extinctions, with different causes.
explanation_wrong.vi: Câu này sai. Các lớp đá cho thấy năm lần tuyệt chủng lớn, với nguyên nhân khác nhau.
feedback_true.en: The worst one happened long before dinosaurs even existed.
feedback_true.vi: Lần tệ nhất xảy ra từ rất lâu, trước cả khi có khủng long.
> DOK 3: bắt lỗi lời Na (ý sai `extinction_only_once`). Câu `statement` mười ba từ. `explanation_correct` đứng một mình (thẻ ôn): hai câu bảy và sáu từ. Ảnh bộ xương khủng long tả vật được nói tới, không lộ đáp án.

## Câu hỏi mở

> Câu "vì sao" (DOK 3), nối ý chính một (nhiều loài mất) với ý chính ba (loài sống sót lan rộng, loài mới) và câu q5. Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 36ce08ad-9954-4493-84ab-f6429c964dd9
type: open_response
version: 1
dok: 3
prompt.en: Why did mammals spread so widely after the dinosaurs died out?
prompt.vi: Vì sao các loài thú lan rộng khắp nơi sau khi khủng long tuyệt chủng?
image.brief: [hình vẽ] Giấy cắt style E (SK-108), khung ngang 5:2: một vùng đồng cỏ và rừng thưa rộng, vắng, chỉ có hai con thú nhỏ ở một góc; một hộp sọ khủng long hoá đá nửa vùi trong đất ở góc kia. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): wide empty meadow two small mammals dinosaur skull illustration
image.alt.en: A wide, empty land with two small mammals
image.alt.vi: Vùng đất rộng vắng, có hai con thú nhỏ
hints.1.en: What was left when the big animals were gone?
hints.1.vi: Khi những con vật lớn không còn, điều gì còn lại?
hints.2.en: How long did the survivors have to change?
hints.2.vi: Loài sống sót có bao lâu để thay đổi?
sample.en: The big animals were gone, so there were empty places and food. Small mammals survived. Over millions of years, they spread out and changed into many new kinds.
sample.vi: Những con vật lớn không còn, nên có nhiều chỗ trống và thức ăn. Thú nhỏ đã sống sót. Qua hàng triệu năm, chúng lan rộng và biến đổi thành nhiều loài mới.
> Câu hỏi mười một từ; câu mẫu hai mươi chín từ (giới hạn bốn mươi). Ý chấm bốn, ba, bốn từ.

#### point open_empty
text.en: Empty places to live
text.vi: Có nhiều chỗ trống để sống

#### point open_survived
text.en: Small mammals survived
text.vi: Thú nhỏ đã sống sót

#### point open_changed
text.en: Changed into new kinds
text.vi: Biến đổi thành loài mới

## Từ vựng

> Bốn từ core (mass extinction, eruption, survivor, spread), cả bốn in đậm một lần ở phần Đọc. Không lặp từ core đã học (`extinct`, `asteroid`, `dust`, `species`, `recover`, `disappear`, `oxygen`).

### mass_extinction
id: 33b8186e-4581-4530-a4fd-4797f4271b89
tier: core
term.en: mass extinction
term.vi: tuyệt chủng hàng loạt
example.en: In a mass extinction, most kinds of sea life can vanish.
example.vi: Trong một lần tuyệt chủng hàng loạt, phần lớn loài sinh vật biển có thể biến mất.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: Rock layers where many fossils stop at one line
image.alt.vi: Các lớp đá, nhiều hoá thạch dừng lại ở một đường

### eruption
id: fd859d1a-6e3d-4192-8ea1-98fdee1386fc
tier: core
term.en: eruption
term.vi: phun trào
example.en: During an eruption, a volcano pours out lava, ash and gas.
example.vi: Khi phun trào, núi lửa tuôn ra dung nham, tro và khí.
image.brief: [ảnh] Một ngọn núi lửa đang phun cột tro xám cao, chụp từ xa ban ngày (USGS phạm vi công cộng, Commons CC0, CC BY); khung thẻ từ 4:3. Không người, không nhà, không xe, không chữ. Từ khoá tìm ảnh (EN): volcano erupting ash column USGS
image.alt.en: A volcano blasting a tall column of grey ash
image.alt.vi: Núi lửa phun cột tro xám cao

### survivor
id: d1dd9880-a6b9-4b08-abec-366c03f45039
tier: core
term.en: survivor
term.vi: loài sống sót
example.en: Small mammals were survivors when the dinosaurs died out.
example.vi: Thú nhỏ là những loài sống sót khi khủng long tuyệt chủng.
image.brief: Dùng lại hình `q4_survivors`.
image.alt.en: Two small mammals peeping out of a burrow
image.alt.vi: Hai con thú nhỏ ló ra khỏi hang

### spread
id: 7748c399-77a8-416e-a65c-eb4e8f535b28
tier: core
term.en: spread
term.vi: lan rộng
example.en: After the extinction, mammals spread to every kind of land.
example.vi: Sau lần tuyệt chủng, các loài thú lan rộng tới mọi vùng đất.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Many kinds of small mammals across a meadow
image.alt.vi: Nhiều loài thú nhỏ trên một đồng cỏ

## Thưởng

### nautilus
id: 1c6ab785-0b6a-4ffa-bf84-cbab01f7c6aa
set: earth_history
rarity: common
name.en: Nautilus
name.vi: Ốc anh vũ
tag.en: A cousin of the ammonites that lived on
tag.vi: Họ hàng của cúc đá còn sống tới nay
fact.en: Ammonites died out with the dinosaurs, but their cousin the nautilus survived.
fact.vi: Cúc đá tuyệt chủng cùng khủng long, nhưng họ hàng của chúng là ốc anh vũ thì sống sót.
image.brief: [ảnh] Một con ốc anh vũ đậu trên sỏi đáy biển, nhìn nghiêng thấy vỏ sọc nâu trắng và xúc tu (NOAA phạm vi công cộng, Commons CC0, CC BY, **không** CC BY-SA; ảnh thật PD, đậu trên đáy, không bơi, designer 1, 05/12); cắt vuông. Không thợ lặn, không bể kính có nhãn, không chữ. Từ khoá tìm ảnh (EN): chambered nautilus
image.alt.en: A nautilus with a striped brown-and-white shell
image.alt.vi: Ốc anh vũ có vỏ sọc nâu trắng
> [CẦN KIỂM] Cúc đá tuyệt chủng ở cuối kỷ Phấn trắng; ốc anh vũ (bộ Nautilida) sống sót tới nay; hai nhóm cùng lớp Chân đầu. Nguồn (chưa mở): Natural History Museum (London), "What are ammonites?"; NOAA Ocean Exploration, "Chambered nautilus". `fact` mười ba từ, nối bài 3 (cúc đá) với ý loài sống sót (đoạn năm), không trùng câu đọc.

## Ghi chú cho hoạ sĩ

- **Ảnh thật (ba):** q6 bộ xương khủng long trong bảo tàng (không biển tên, không người); từ `eruption` núi lửa phun tro (USGS); thẻ thưởng ốc anh vũ đậu trên sỏi đáy biển. Bộ xương q6 có hai tấm biển rất nhỏ trên bệ, không đọc được: chấp nhận.
- **Giấy cắt style E (SK-108), bốn mươi tám hình mới:** w1 rừng dưới trời bụi; bốn lựa chọn w2 (vách bốn lớp, sáng một chỗ); năm đoạn đọc; ba `think` (cùng khung tròn); năm thẻ Chơi và hình nền 5:6 (mẫu `shoreScene`); ba lựa chọn q1 (`q1_many` mượn thẻ Chơi); hình câu hỏi q2; bốn thẻ q3 (mẫu `permianShore`); bốn thẻ q4; bốn lựa chọn q5; câu hỏi mở 5:2. Không mũi tên, không chữ, không số.
- **Không cảnh chết chóc (ticket Luật riêng):** thẻ "Nhiều loài chết", thẻ q3 cuối vẽ đáy biển **vắng**, không xác, không con vật nằm, không xương rải rác mới; con voi già ở q1 đứng nghỉ dưới tán cây, mắt mở, không thương tích. Không cảnh săn, không con mồi ở q5.
- **Chuỗi cùng cảnh (luật khung 8):** mẫu `shoreScene` (Chơi) giữ cùng bờ biển, cùng góc nhìn qua năm thẻ; mẫu `permianShore` (q3) cùng bờ qua bốn thẻ, chỉ đổi màu trời, màu nước, số sinh vật.
- **Bọ ba thuỳ, cúc đá:** dùng dáng chung của bài 2, 3.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `w1` | hình câu w1 (hiện), hình câu q5 (ẩn) | 2 |
| `read_p1` | đoạn một, hình câu q1 (ẩn) | 2 |
| `read_p2` | đoạn hai, hình câu w2 (ẩn), từ `mass_extinction` | 3 |
| `read_p3` | đoạn ba, hình câu q3 | 2 |
| `read_p5` | đoạn năm, hình câu q4 (ẩn), từ `spread` | 3 |
| `arrange_few` | thẻ Chơi, lựa chọn q1 `q1_many` | 2 |
| `q4_survivors` | thẻ q4, từ `survivor` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: `w1` (w1), bốn lựa chọn w2, bốn lựa chọn q1, hình đá vũ trụ q2, bốn thẻ q3 (và hình câu hỏi q3 nếu app hiện), bốn thẻ q4, bốn lựa chọn q5, ảnh bộ xương q6. Không ảnh nào hiện hai lần (hình w1 ở q5 bị ẩn); không ảnh nào vừa là lựa chọn vừa là thẻ trong lượt (`q1_many` mượn thẻ Chơi, Chơi ngoài lượt; nếu máy vẫn báo `option_and_card` thì vẽ bản riêng).
- **Kiểu hình mỗi câu** (kể cả hình câu hỏi ẩn): w1 giấy cắt; w2 giấy cắt (`read_p2`); q1 giấy cắt (`read_p1`); q2 giấy cắt; q3 giấy cắt (`read_p3`); q4 giấy cắt (`read_p5`); q5 giấy cắt (`w1`); q6 ảnh.
- **Khó tìm:** bộ xương khủng long trong bảo tàng mà khung không có biển tên, người (Smithsonian Open Access CC0 có nhiều ảnh sảnh hoá thạch); ốc anh vũ ngoài tự nhiên (NOAA), tránh ảnh bể kính có nhãn.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `khung-long/vi-sao-khung-long-bien-mat`, đã có `id`), `single_choice` (w2, ôn `lich-su-trai-dat-va-su-song/doc-lich-su-trong-lop-da`). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `cycle` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt, có `background_image`). Không thí nghiệm. Quiz: `single_choice` ×2, `true_false` ×2 (q6 lời Na), `order_sequence` (bốn thẻ), `fill_blank_bank` (bốn thẻ). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `nautilus` (common, bộ `earth_history`).
- **Tham chiếu:** `misconception: extinction_only_once` (q6) → `_topic.md`. Mượn trong bài: `q1_many` ← `arrange_few`, q5 ← `w1`. Chạy `ids` sau bài 3.
- **Bold khác dạng từ:** `**mass extinction**` (key `mass_extinction`), `**eruptions**{eruption}`, `**survivors**{survivor}`. `**spread**` đúng dạng.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 38 · 37 · 47 · 36 · 43 = 201; câu Dừng lại nghĩ chín; câu hỏi mở mười một; câu mẫu hai mươi chín; ý dài nhất bốn. Câu EN dài nhất mười lăm từ (`explanation_correct` q2: nếu máy cảnh báo, bỏ "huge"). Mục tiêu mười một từ. Đoạn ba, năm sát mức ký tự (EN khoảng 265, 275; VI khoảng 265): nhờ máy đếm.
- **Nhãn Chơi (SK-116 tạm):** EN dài nhất mười sáu, từ EN dài nhất chín ("Survivors"); VI dài nhất mười lăm. Lời Chơi dài nhất: EN bảy mươi ba ký tự, VI bảy mươi hai ký tự.
- **Giọng đọc:** VI không chữ số; nghe thử "tuyệt chủng hàng loạt", "hai trăm năm mươi hai triệu năm", "bốn trăm bốn mươi lăm triệu năm", "ốc anh vũ", "cúc đá". EN nghe thử "252 million", "445 million", "66 million", "nautilus".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** mass extinction, eruption, survivor, spread, lava, shallow, burrower, reptile, migration, nautilus, ammonite.
