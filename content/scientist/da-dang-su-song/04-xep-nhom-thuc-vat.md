---
id: 303252b1-5958-40ef-9d64-3aba0c56f356
topic: da-dang-su-song
slug: xep-nhom-thuc-vat
order: 4
stage: core
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: Grouping plants
vi: Xếp nhóm thực vật
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`why-we-group-and-classify-living-things` bài 4; `oak_lessons` của lesson `how-and-why-we-group-plants` ghi ở bài này).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-107, ngày 04/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids` sau bài 3.

## Mục tiêu
en: I can sort plants into groups by how they make new plants.
vi: Em xếp được thực vật thành nhóm theo cách chúng tạo ra cây mới.
> Mười hai từ EN. G1–G5: nhóm thực vật chung khắp thế giới. Ví dụ: xoài, lúa, hoa hồng, xương rồng, hướng dương, dừa, tre, thông, rêu, dương xỉ, thông lông cứng; thanh long chỉ là một ví dụ trong câu q2, đứng cạnh nhiều cây khác.
> Ranh giới (G4): Explorer *Cây quanh em* bài 4 dạy bộ phận cây có hoa (`flowering plant` core); Discoverer *Cây sống thế nào?* bài 1 nói rêu không có rễ thật (`moss` core); `fern`, `conifer` đã là core ở chủ đề khác. Không in đậm lại. Phần mới: cây không có hoa, hạt trong nón, bào tử, lá dương xỉ, xếp nhóm theo cách tạo cây mới.

## Ý chính
1.en: Scientists sort plants by whether they grow flowers.
1.vi: Các nhà khoa học xếp thực vật theo việc chúng có ra hoa hay không.
2.en: Conifers, like pines, make seeds inside cones instead of flowers.
2.vi: Cây lá kim, như cây thông, tạo hạt trong nón thay cho hoa.
3.en: Plants are grouped by how they make new plants.
3.vi: Thực vật được xếp nhóm theo cách chúng tạo cây mới.
> Từ cụ thể tới trừu tượng: hai nhóm quen (có hoa, không có hoa) → một nhóm lạ có hạt mà không có hoa (cây lá kim) → luật xếp nhóm chung (cách tạo cây mới: hạt hay bào tử, nói ở đoạn năm). Câu EN tám, mười một, chín từ. Ý một bỏ chữ `non-flowering` và ý ba bỏ vế "seeds or spores" để ý chính ngắn và câu đầu đoạn không có từ in đậm.
> Ghép ý chính với câu đầu đoạn (đếm tay theo luật key-points): ý một ↔ đoạn một, ý hai ↔ đoạn hai, ý ba ↔ đoạn năm (cả ba trùng nguyên câu đầu đoạn). Câu đầu đoạn bốn chung với ý một chỉ plant, grow = 2, thấp hơn đoạn một (6). Đoạn ba, bốn không ghép ý chính.
> K1–K16 (SK-147, 09/12): trước khi sửa trượt K5 (thiếu câu hỏi trục và câu hỏi dẫn), K8 (câu đầu đoạn một in đậm `non-flowering`; ý chính một, ba có tên thuật ngữ), K10 (bốn đoạn EN 250–265 ký tự, câu mười bốn từ ở đoạn hai và đoạn năm), K14 tay 5 (`capsule` ở câu q3, `hips` ở q1_rose, `speck`). Bậc: viết lại chữ. Sau sửa: K14 máy 3 (non-flowering, spore, frond; cone, conifer, moss đã gặp ở bài trước), tay 4 (thêm `cone` nếu máy không tính là đã gặp); đạt K1–K16.
> Vòng 3 (SK-147, 09/12): K10 q2 đổi sang "A cactus makes seeds inside a fruit, so it is a flowering plant." (tiền đề trong câu, luật ở đoạn một; hint, giải thích bỏ quả thanh long), `version` 1 → 2, ảnh giữ; K13 q1, q3 `explanation_correct` thêm lý do "so" thay chép câu đoạn. Chưa sửa (nhẹ): hint q1 "needle-shaped leaves". K14 giữ 3 (tay 4 nếu máy không tính `cone`).
> Soát K5, K8, K10, K13: K5 có câu hỏi trục + câu hỏi dẫn ở đoạn ba ("Where are a fern's spores?"), đoạn năm trả lời; K8 ba ý chính không dạng gọi tên, câu đầu đoạn không in đậm; K10 đoạn ≤245 ký tự, câu ≤12 từ; K13 giải thích, gợi ý, phản hồi ≤15 từ mỗi câu (đếm tay), không `**` trong `text.vi`.

## Khởi động

> Hai câu, khác dạng, DOK một: w1 `single_choice` ôn Explorer *Cây quanh em* bài 4 (hoa tạo hạt); w2 `true_false` ôn Discoverer *Cây sống thế nào?* bài 1 (rêu không có rễ thật).

### w1
id: 639947ac-2acc-4743-b17f-286c224bfd56
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-quanh-em/cay-co-hoa-re-than-la-hoa
prompt.en: Which part of a flowering plant makes seeds?
prompt.vi: Bộ phận nào của cây có hoa tạo ra hạt?
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Sunflowers with big yellow heads in a field
image.alt.vi: Những bông hướng dương vàng to trên cánh đồng
hint.en: Think about what turns into a fruit full of seeds.
hint.vi: Em nghĩ xem bộ phận nào về sau thành quả chứa hạt.
explanation_correct.en: Yes. The flower makes seeds, and the seeds grow inside a fruit.
explanation_correct.vi: Đúng rồi. Hoa tạo ra hạt, và hạt lớn lên trong quả.
explanation_wrong.en: The answer is the flower. A flower makes seeds.
explanation_wrong.vi: Đáp án là hoa. Hoa tạo ra hạt.
> Bốn lựa chọn ảnh chụp cận, mỗi ảnh một bộ phận, nền tự nhiên. Hình câu hỏi là ảnh đoạn một; app ẩn.

#### option w1_flower
correct: true
label.en: Flower
label.vi: Hoa
image.brief: [ảnh] Một bông dâm bụt đỏ nở trên cành, chụp cận thấy nhuỵ (Commons CC0, CC BY). Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): red hibiscus flower close up
image.alt.en: A red hibiscus flower in bloom
image.alt.vi: Bông dâm bụt đỏ đang nở

#### option w1_root
correct: false
feedback.en: Roots take in water from the soil. They do not make seeds.
feedback.vi: Rễ hút nước từ đất. Rễ không tạo ra hạt.
label.en: Root
label.vi: Rễ
image.brief: [ảnh] Rễ chùm của một cây con nằm trên mặt đất, đất bám ở chân rễ (Commons CC0, CC BY); khác ảnh rễ của Discoverer *Cây sống thế nào?*. Không tay, không người, không chữ. Từ khoá tìm ảnh (EN): young plant roots lying on soil
image.alt.en: The roots of a young plant on soil
image.alt.vi: Rễ của một cây con trên mặt đất

#### option w1_stem
correct: false
feedback.en: A stem holds the plant up and carries water. It does not make seeds.
feedback.vi: Thân giữ cây đứng và dẫn nước. Thân không tạo ra hạt.
label.en: Stem
label.vi: Thân
image.brief: [ảnh] Thân cây non xanh mọc thẳng, chụp cận phần thân có vài lá nhỏ (Commons CC0, CC BY). Không người, không chữ. Từ khoá tìm ảnh (EN): green plant stem close up
image.alt.en: A green plant stem growing straight up
image.alt.vi: Thân cây xanh mọc thẳng lên

#### option w1_leaf
correct: false
feedback.en: A leaf makes food from sunlight. It does not make seeds.
feedback.vi: Lá làm ra thức ăn từ ánh nắng. Lá không tạo ra hạt.
label.en: Leaf
label.vi: Lá
image.brief: [ảnh] Một chiếc lá xanh còn trên cành, có nắng chiếu, thấy rõ gân lá (Commons CC0, CC BY). Không người, không chữ. Từ khoá tìm ảnh (EN): single green leaf veins sunlight
image.alt.en: A green leaf with sunlight shining through
image.alt.vi: Chiếc lá xanh có nắng chiếu qua

### w2
id: 066b11d9-3a79-41b3-a872-7d471bfed7a9
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: cay-song-the-nao/re-hut-nuoc
prompt.en: A moss has no real roots.
prompt.vi: Rêu không có rễ thật.
image.brief: Dùng lại hình `explore_moss` ở bài `cay-song-the-nao/re-hut-nuoc`.
image.alt.en: A soft green cushion of moss on a rock
image.alt.vi: Một đám rêu xanh mềm trên hòn đá
answer: true
hint.en: Remember what holds a moss onto a rock.
hint.vi: Em nhớ lại thứ gì giữ rêu bám vào đá.
explanation_correct.en: Yes. A moss has tiny threads that hold it on, not real roots.
explanation_correct.vi: Đúng rồi. Rêu có những sợi nhỏ giữ nó bám vào, không phải rễ thật.
explanation_wrong.en: It is true. Tiny threads hold a moss onto rocks, not real roots.
explanation_wrong.vi: Câu này đúng. Những sợi nhỏ giữ rêu bám vào đá, không phải rễ thật.
feedback_false.en: A moss soaks up water over its whole body, without real roots.
feedback_false.vi: Rêu thấm nước qua khắp cơ thể, không cần rễ thật.
> Mượn ảnh rêu của Discoverer (ảnh hiện; trong lượt bài này chỉ hiện một lần). Bài đó phải có `id` trước (đã có từ SK-09x).
> [CẦN KIỂM] Rêu có rễ giả (thân rễ, rhizoid) để bám, hút nước chủ yếu qua bề mặt lá thân. Nguồn (chưa mở): Royal Botanic Gardens Kew, "Mosses"; Encyclopaedia Britannica, "Moss".

## Đọc

> Câu hỏi trục: How do scientists sort plants into groups? · Các nhà khoa học xếp thực vật vào nhóm thế nào?
> Viết lại 09/12 (SK-147). Mỗi câu EN tối đa mười hai từ. Ký tự EN (bỏ `**`, `{key}`, đếm tay): khoảng 241 · 226 · 234 · 217 · 219; VI khoảng 231 · 195 · 227 · 190 · 200. Tất cả dưới 245. Câu hỏi dẫn ở đoạn ba; đoạn năm trả lời câu hỏi trục. Đoạn một bỏ câu "Even grasses…", đoạn hai bỏ câu "Seeds sit under the scales", đoạn bốn bỏ câu "Tiny threads…" để đủ chỗ.
> Mạch: hai nhóm lớn có hoa, không có hoa → cây lá kim có hạt trong nón, không có hoa → dương xỉ, rêu không có hạt, tạo bào tử → rêu, dương xỉ cần nơi ẩm → luật xếp nhóm: hạt hay bào tử, rồi quả hay nón.
> Dừng lại nghĩ sau đoạn hai: dương xỉ không hoa, không nón, tạo cây mới bằng cách nào; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: non-flowering (đoạn một), cone (đoạn hai), spores, frond (đoạn ba). `flowering plant`, `conifer`, `fern`, `moss` đã là core nơi khác: không in đậm.
> Hình: năm ảnh thật (hướng dương, nón thông, mặt dưới lá dương xỉ, rêu trên đá, dương xỉ dưới rừng thông); ba `think` giấy cắt.

### read
id: 22f91fec-249e-4eb6-bc8e-e6e4580ef576
type: read_passage
version: 1
stop.after: 2
stop.question.en: A fern has no flowers and no cones. How does it make new ferns?
stop.question.vi: Dương xỉ không có hoa, cũng không có nón. Nó tạo cây mới bằng cách nào?

#### paragraph read_p1
text.en: Scientists sort plants by whether they grow flowers. A flowering plant grows flowers, and its flowers make seeds. The seeds grow inside a fruit. Mango trees, rice and roses are all flowering plants. Plants without flowers are **non-flowering**.
text.vi: Các nhà khoa học xếp thực vật theo việc chúng có ra hoa hay không. Cây có hoa thì ra hoa, và hoa tạo ra hạt. Hạt lớn lên trong quả. Cây xoài, cây lúa và cây hoa hồng đều là cây có hoa. Những cây không ra hoa thuộc nhóm không có hoa.
image.brief: [ảnh] Một cánh đồng hướng dương nở vàng, thấy rõ vài bông to ở gần (Commons CC0, CC BY); khác ảnh hướng dương ở Chơi. Không người, không nhà, không chữ. Từ khoá tìm ảnh (EN): sunflower field big yellow heads
image.alt.en: Sunflowers with big yellow heads in a field
image.alt.vi: Những bông hướng dương vàng to trên cánh đồng
> Câu dài nhất mười hai từ (câu hai). `**non-flowering**` trỏ từ `non_flowering`. Lúa là cây có hoa (hoa nhỏ) nên câu q4 về lúa và tre vẫn giải thích được ở phần phản hồi.
> [CẦN KIỂM] Lúa, cỏ (họ Hoà thảo) là cây có hoa, hoa nhỏ thụ phấn nhờ gió. Nguồn (chưa mở): Royal Botanic Gardens Kew, "Grasses"; Encyclopaedia Britannica, "Grass".

#### paragraph read_p2
text.en: Conifers, like pines, make seeds inside cones instead of flowers. A **cone** is woody and has many hard scales. When the cone dries, the scales open and the seeds fall out. Pine seeds have thin wings and spin away in the wind.
text.vi: Cây lá kim, như cây thông, tạo hạt trong nón thay cho hoa. Nón thông cứng như gỗ, có nhiều vảy cứng. Khi nón khô, vảy mở ra và hạt rơi ra ngoài. Hạt thông có cánh mỏng, nên xoay tròn bay theo gió.
image.brief: [ảnh] Một quả nón thông đã khô, vảy mở rộng, còn trên cành có lá kim (Commons CC0, CC BY); khác các ảnh nón ở câu q3 và thẻ thưởng. Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): open pine cone on branch needles
image.alt.en: An open pine cone on a branch
image.alt.vi: Một nón thông đã mở vảy trên cành
> Câu dài nhất mười hai từ (câu ba). Đoạn bác ý sai `every_plant_has_flowers` lần một (cây có hạt mà không có hoa).
> [CẦN KIỂM] Cây hạt trần (thông, tùng, bách, linh sam) có noãn, hạt nằm trên vảy nón, không có hoa, không có quả thật; nhiều loài thông có hạt mang cánh phát tán nhờ gió. Nguồn (chưa mở): Encyclopaedia Britannica, "Gymnosperm", "Pine"; Royal Botanic Gardens Kew, "Conifers". Câu "Seeds sit under the scales" là nét chung (thường hai hạt mỗi vảy).

#### think read_think_spores
label.en: From tiny dots under its leaves
label.vi: Từ những chấm li ti dưới lá
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung tròn trên nền giấy điệp: một lá dương xỉ lật ngửa, mặt dưới có hai hàng chấm nâu tròn nhỏ. Ba lựa chọn cùng khung, cùng một cây dương xỉ, cùng nền đất rừng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): fern leaf underside brown dots illustration
image.alt.en: A fern leaf with brown dots underneath
image.alt.vi: Lá dương xỉ có chấm nâu ở mặt dưới

#### think read_think_roots
label.en: Only from its old roots
label.vi: Chỉ mọc ra từ rễ cũ
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung: cây dương xỉ thấy cả phần rễ dưới đất, một chồi nhỏ mọc từ rễ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): fern with roots and small shoot illustration
image.alt.en: A fern with a small shoot from its roots
image.alt.vi: Cây dương xỉ có chồi nhỏ mọc từ rễ

#### think read_think_cannot
label.en: It cannot make new ferns
label.vi: Nó không tạo được cây mới
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng khung: một cây dương xỉ đứng một mình trên nền đất rừng trống. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): single fern alone on bare forest floor illustration
image.alt.en: One fern alone on the forest floor
image.alt.vi: Một cây dương xỉ đứng một mình trên đất rừng
> Câu hỏi mười ba từ (hai câu, tám và năm từ); lựa chọn dài nhất sáu từ. Ba hình là kết quả, không chấm; đoạn ba trả lời. Lựa chọn "roots" không sai hẳn (nhiều dương xỉ cũng lan bằng thân rễ) nhưng không phải cách đoạn ba nói; vì không chấm nên giữ.

#### paragraph read_p3
text.en: Ferns and mosses make no seeds at all. Instead, they make tiny **spores**. Where are a fern's spores? Look under its leaf, called a **frond**: you may see brown dots. Each dot holds many spores, as small as dust. The wind carries them away.
text.vi: Dương xỉ và rêu không tạo hạt. Thay vào đó, chúng tạo bào tử li ti. Bào tử của dương xỉ nằm ở đâu? Em lật mặt dưới lá dương xỉ: có thể thấy những chấm nâu. Mỗi chấm chứa rất nhiều bào tử, nhỏ như hạt bụi. Gió mang chúng bay đi.
image.brief: [ảnh] Mặt dưới một lá dương xỉ chụp cận, thấy rõ các hàng chấm nâu tròn (ổ bào tử) dọc hai bên gân (Commons CC0, CC BY). Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): fern frond underside sori close up
image.alt.en: Brown spore dots under a fern frond
image.alt.vi: Những chấm bào tử nâu dưới lá dương xỉ
> Câu dài nhất mười một từ (câu bốn). `**spores**` trỏ từ `spore` (đuôi -s); `**frond**` trỏ từ `frond`. Đoạn bác ý sai lần hai.
> [CẦN KIỂM] Ổ bào tử (sori) ở mặt dưới lá dương xỉ chứa túi bào tử; bào tử cỡ vài chục micromet, phát tán nhờ gió. Rêu mang bào tử trong nang trên cuống mảnh. Nguồn (chưa mở): Royal Botanic Gardens Kew, "Ferns and lycophytes"; Encyclopaedia Britannica, "Fern". Tên VI cho "frond": "lá dương xỉ" (PM chốt; có tài liệu gọi "lá lược", nghe lạ với trẻ).

#### paragraph read_p4
text.en: Mosses are small, soft plants that grow in damp, shady places. They have no flowers, no seeds and no real roots. Ferns have roots, stems and fronds, but they need damp places too. Their spores grow best on wet ground.
text.vi: Rêu là những cây nhỏ, mềm, mọc ở nơi ẩm và râm. Rêu không có hoa, không có hạt và không có rễ thật. Dương xỉ có rễ, thân và lá, nhưng cũng cần nơi ẩm. Bào tử của chúng mọc tốt nhất trên đất ướt.
image.brief: [ảnh] Một tảng đá phủ rêu xanh dày bên bờ suối trong rừng, ánh sáng dịu (Commons CC0, CC BY); khác ảnh rêu `explore_moss` của Discoverer (ảnh đó là đám rêu nhỏ trên hòn đá) và ảnh rêu ở Chơi. Không người, không chữ. Từ khoá tìm ảnh (EN): moss covered rock by forest stream
image.alt.en: Thick moss covering a rock by a stream
image.alt.vi: Rêu dày phủ tảng đá bên suối
> Câu dài nhất mười hai từ (câu ba). Đoạn bác ý sai lần ba. Đoạn gợi ý cho câu hỏi mở (nơi ẩm) nhưng không nói hết lý do.
> [CẦN KIỂM] Bào tử dương xỉ nảy mầm thành nguyên tản cần nước để thụ tinh; rêu cũng cần nước cho tinh trùng bơi. Chữ cho trẻ chỉ nói "spores grow best on wet ground". Nguồn (chưa mở): Encyclopaedia Britannica, "Fern: life cycle"; Royal Botanic Gardens Kew, "Mosses".

#### paragraph read_p5
text.en: Plants are grouped by how they make new plants. Some plants make seeds, and some make spores. Flowering plants and conifers make seeds. Ferns and mosses make spores. So a tall pine with seeds is not a flowering plant.
text.vi: Thực vật được xếp nhóm theo cách chúng tạo cây mới. Có cây tạo hạt, có cây tạo bào tử. Cây có hoa và cây lá kim đều tạo hạt. Dương xỉ và rêu tạo bào tử. Vậy cây thông cao có hạt không phải cây có hoa.
image.brief: [ảnh] Một khoảng rừng thông, dưới gốc thông mọc dày dương xỉ xanh (Commons CC0, CC BY, hoặc NPS, USFS phạm vi công cộng). Không người, không đường mòn có biển, không chữ. Từ khoá tìm ảnh (EN): ferns growing under pine trees forest
image.alt.en: Green ferns growing under tall pine trees
image.alt.vi: Dương xỉ xanh mọc dưới những cây thông cao
> Câu dài nhất mười một từ (câu năm: "So a tall pine with seeds is not a flowering plant" mười một). Ảnh có cả nhóm hạt (thông) và nhóm bào tử (dương xỉ) trong một khung.
> [CẦN KIỂM] Cách chia này đơn giản hoá (bỏ cây hạt trần khác như tuế, bạch quả; bỏ thạch tùng). Nguồn (chưa mở): Natural History Museum (London), "Plant groups"; Royal Botanic Gardens Kew, "Plant classification".

### new_words
id: 8f2af8ff-b736-4633-a9ad-39c0e3c86bf3
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: non_flowering, cone, spore, frond

## Chơi

> Trục `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): "có rễ, hạt, hoa: không có cái nào → có đủ cả ba", ý chính ba. Bốn ô, **không ô mốc**, bé đặt cả bốn thẻ: rêu (không rễ thật, không hạt, không hoa) → dương xỉ (có rễ) → cây thông (có rễ, có hạt) → hoa hướng dương (có rễ, hạt, hoa). Chế độ `check_all`. Bậc 2: `axis` không mốc, không số đo, không nhãn mũi tên.
> Bốn thẻ ảnh chụp vuông một trên một, mỗi ảnh một cây đứng riêng ngoài tự nhiên. Không nền (`axis` không có `background_image`).
> Nhãn thẻ dài nhất: EN "Sunflower" chín ký tự; VI "Hoa hướng dương" mười lăm ký tự (giới hạn tạm EN mười tám, VI mười bảy, ticket SK-107).
> Khác Chơi bài 3 (`cycle`) và bài 5 (khung `stack`). Bài 1 cũng `axis` nhưng không liền kề.

### arrange
id: 6b01b5be-2ebb-40ab-b991-b0357cc63727
type: arrange_board
version: 1
layout: axis
prompt.en: Does each plant have roots, seeds and flowers? Put them on the line.
prompt.vi: Mỗi cây có rễ, hạt và hoa không? Em xếp chúng lên trục.
axis.low.en: None of the three
axis.low.vi: Không có cái nào
axis.high.en: All three
axis.high.vi: Có đủ cả ba
messages.start.en: Check each plant for roots, seeds and flowers.
messages.start.vi: Em xem mỗi cây có rễ, hạt và hoa không.
messages.done.en: Yes! Moss has none, fern has roots, pine adds seeds, sunflower has all.
messages.done.vi: Đúng rồi! Rêu không có gì, dương xỉ có rễ, thông thêm hạt, hướng dương có đủ.

#### slot arrange_s1
answer: arrange_moss

#### slot arrange_s2
answer: arrange_fern

#### slot arrange_s3
answer: arrange_pine

#### slot arrange_s4
answer: arrange_sunflower

#### card arrange_moss
label.en: Moss
label.vi: Rêu
image.brief: [ảnh] Một mảng rêu xanh mọc trên thân cây hay khúc gỗ mục, chụp cận (Commons CC0, CC BY); cắt vuông; khác ảnh `explore_moss` và `read_p4`. Bốn thẻ cùng kiểu ảnh màu ngoài trời. Không người, không chữ. Từ khoá tìm ảnh (EN): moss growing on log close up
image.alt.en: Green moss growing on an old log
image.alt.vi: Rêu xanh mọc trên khúc gỗ cũ
feedback.en: A moss has no real roots, no seeds and no flowers.
feedback.vi: Rêu không có rễ thật, không có hạt, không có hoa.

#### card arrange_fern
label.en: Fern
label.vi: Dương xỉ
image.brief: [ảnh] Một bụi dương xỉ xanh mọc riêng trên đất rừng, thấy rõ các lá xẻ (Commons CC0, CC BY); cắt vuông; khác ảnh dương xỉ ở câu q4, q6 và đoạn năm. Không người, không chữ. Từ khoá tìm ảnh (EN): single fern plant forest floor
image.alt.en: A green fern on the forest floor
image.alt.vi: Bụi dương xỉ xanh trên đất rừng
feedback.en: A fern has roots, but does it grow seeds?
feedback.vi: Dương xỉ có rễ, nhưng nó có tạo hạt không?

#### card arrange_pine
label.en: Pine tree
label.vi: Cây thông
image.brief: [ảnh] Một cây thông đứng riêng trên đồi cỏ, thấy cả tán lá kim, có thể thấy nón trên cành (Commons CC0, CC BY); cắt vuông; khác ảnh thông ở câu q1. Không người, không chữ. Từ khoá tìm ảnh (EN): single pine tree on hill
image.alt.en: A pine tree standing alone on a hill
image.alt.vi: Cây thông đứng riêng trên đồi
feedback.en: A pine has roots and seeds. Does it grow flowers?
feedback.vi: Cây thông có rễ và hạt. Nó có ra hoa không?

#### card arrange_sunflower
label.en: Sunflower
label.vi: Hoa hướng dương
image.brief: [ảnh] Một cây hướng dương đứng riêng, thấy thân, lá và bông hoa vàng (Commons CC0, CC BY); cắt vuông; khác ảnh cánh đồng ở đoạn một. Không người, không chữ. Từ khoá tìm ảnh (EN): single sunflower plant stem leaves flower
image.alt.en: One sunflower plant with a yellow flower
image.alt.vi: Một cây hướng dương có bông hoa vàng
feedback.en: A sunflower has roots, and its flower makes seeds. How many of the three?
feedback.vi: Hướng dương có rễ, và hoa của nó tạo hạt. Vậy có mấy trong ba thứ?
> `prompt` mười hai từ (hai câu), `start` tám từ, `done` mười hai từ; `feedback` dài nhất mười bốn từ (hai câu). Thứ tự duy nhất: mỗi cây có thêm đúng một thứ so với cây trước.
> [CẦN KIỂM] Dương xỉ có rễ thật, thân (thân rễ) và lá; rêu chỉ có rễ giả. Nguồn: như đoạn bốn.

## Quiz

> Hình tư duy: spectrum (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `single_choice` bốn lựa chọn (q1, q5), `true_false` (q2; q6 lời Na), `fill_blank_bank` (q3, câu Từ mới), `multi_choice` **một** đáp án đúng (q4). Một câu misconception: q6 `every_plant_has_flowers`.
> Dãy format sc, tf, fbb, mc, sc, tf (`_topic.md`); khác bài 3.
> Kiểu hình mỗi câu (kể cả hình câu hỏi bị ẩn): q1 ảnh thật; q2 ảnh thật; q3 ảnh thật; q4 ảnh thật; q5 giấy cắt; q6 ảnh thật.

### q1
id: 07c3b48e-e860-4b0f-a3b2-792457144634
format: single_choice
version: 1
dok: 1
prompt.en: Which plant makes its seeds inside cones?
prompt.vi: Cây nào tạo hạt bên trong nón?
image.brief: Dùng lại hình `read_p2`.
image.alt.en: An open pine cone on a branch
image.alt.vi: Một nón thông đã mở vảy trên cành
hint.en: Look for the tree with needle-shaped leaves.
hint.vi: Em tìm cây có lá nhọn như cây kim.
explanation_correct.en: Yes. A pine has no flowers, so it makes its seeds inside cones.
explanation_correct.vi: Đúng rồi. Cây thông không có hoa, nên nó tạo hạt bên trong nón.
explanation_wrong.en: The answer is the pine tree. Conifers make seeds inside cones.
explanation_wrong.vi: Đáp án là cây thông. Cây lá kim tạo hạt bên trong nón.
> Bốn ảnh chụp cả cây ngoài trời. Hình câu hỏi là ảnh đoạn hai (nón thông); app ẩn. Hint mười từ (needle-shaped tính hai).

#### option q1_pine
correct: true
label.en: Pine tree
label.vi: Cây thông
image.brief: [ảnh] Một cành thông có lá kim và vài nón nâu treo, nền trời xanh (Commons CC0, CC BY); khác ảnh thẻ Chơi và ảnh đoạn hai. Không người, không chữ. Từ khoá tìm ảnh (EN): pine branch needles brown cones sky
image.alt.en: A pine branch with needles and brown cones
image.alt.vi: Cành thông có lá kim và nón nâu

#### option q1_mango
correct: false
feedback.en: A mango tree has flowers, and its seeds grow inside fruits.
feedback.vi: Cây xoài có hoa, và hạt của nó nằm trong quả.
label.en: Mango tree
label.vi: Cây xoài
image.brief: [ảnh] Một cành xoài có chùm quả chín treo giữa lá xanh (Commons CC0, CC BY); khác ảnh cây xoài ở Chơi bài 1. Ảnh đang chọn là xoài chín vỏ đỏ tím (cùng ảnh `explore_store` của `cay-song-the-nao/la-lam-thuc-an-cho-cay`), nên alt không nói màu quả. Không người, không chữ. Từ khoá tìm ảnh (EN): ripe mangoes hanging on tree leaves
image.alt.en: Ripe mangoes hanging among green leaves
image.alt.vi: Những quả xoài chín treo giữa lá xanh

#### option q1_fern
correct: false
feedback.en: A fern has no cones. It makes spores under its fronds.
feedback.vi: Dương xỉ không có nón. Nó tạo bào tử dưới lá.
label.en: Fern
label.vi: Dương xỉ
image.brief: [ảnh] Một cây dương xỉ thân gỗ hay bụi dương xỉ to trong rừng ẩm (Commons CC0, CC BY); khác các ảnh dương xỉ khác của bài. Không người, không chữ. Từ khoá tìm ảnh (EN): tree fern in rainforest
image.alt.en: A tall tree fern in a damp forest
image.alt.vi: Cây dương xỉ thân gỗ trong rừng ẩm

#### option q1_rose
correct: false
feedback.en: A rose has flowers. Its seeds grow inside small fruits.
feedback.vi: Hoa hồng có hoa. Hạt của nó nằm trong những quả nhỏ.
label.en: Rose
label.vi: Hoa hồng
image.brief: [ảnh] Một bông hồng đỏ nở giữa lá xanh trên cây (Commons CC0, CC BY). Không người, không bình hoa, không chữ. Từ khoá tìm ảnh (EN): red rose among leaves garden
image.alt.en: A red rose among green leaves
image.alt.vi: Một bông hồng đỏ giữa lá xanh

### q2
id: d2f20db2-8822-4afb-86b8-9b6b9a67fd88
format: true_false
version: 2
dok: 2
prompt.en: A cactus makes seeds inside a fruit, so it is a flowering plant.
prompt.vi: Cây xương rồng tạo hạt trong quả, nên nó là cây có hoa.
image.brief: [ảnh] Một cây xương rồng cột xanh mọc trên đất khô, không có hoa, không có quả (Commons CC0, CC BY, hoặc NPS phạm vi công cộng). Không người, không chậu có chữ, không chữ. Từ khoá tìm ảnh (EN): green cactus desert no flowers
image.alt.en: A spiny green cactus on dry ground
image.alt.vi: Cây xương rồng xanh nhiều gai trên đất khô
answer: true
hint.en: Remember which plants make seeds inside a fruit.
hint.vi: Em nhớ lại cây nào tạo hạt trong quả.
explanation_correct.en: Yes. Seeds inside a fruit come from a flower, so the cactus has flowers.
explanation_correct.vi: Đúng rồi. Hạt trong quả đến từ hoa, nên xương rồng có hoa.
explanation_wrong.en: It is true. Seeds inside a fruit come from a flower.
explanation_wrong.vi: Câu này đúng. Hạt trong quả đến từ hoa.
feedback_false.en: Seeds inside a fruit come from a flower, so the cactus is a flowering plant.
feedback_false.vi: Hạt trong quả đến từ hoa, nên xương rồng là cây có hoa.
> DOK 2: ảnh cố ý không có hoa; bé phải áp luật "tạo hạt trong quả là cây có hoa" (đoạn một) chứ không dựa vào lúc nhìn. Chuẩn bị cho câu q5, q6.
> Vòng 3 (09/12, K10): câu cũ "A cactus is a flowering plant." dựa vào kiến thức xương rồng ra hoa (ngoài bài); nay tiền đề "tạo hạt trong quả" nằm trong câu, bé chỉ áp luật đoạn một. Đổi lời hỏi, đáp án vẫn Đúng: `version` 1 → 2. Gợi ý bỏ quả thanh long (chi tiết mới).
> [CẦN KIỂM] Xương rồng (họ Cactaceae) là cây có hoa; thanh long là quả của cây xương rồng thuộc chi *Selenicereus*. Nguồn (chưa mở): Encyclopaedia Britannica, "Cactus", "Pitaya".

### q3
id: bb0d0bc6-6993-4de9-ba2c-2584d8fba900
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Brown spore dots under a fern frond
image.alt.vi: Những chấm bào tử nâu dưới lá dương xỉ
sentence.en: A moss makes no seeds. Its tiny pods hold {1}.
sentence.vi: Rêu không tạo hạt. Những túi nhỏ của rêu chứa {1}.
answers: q3_spores
hint.en: Remember what ferns and mosses make instead of seeds.
hint.vi: Em nhớ lại dương xỉ và rêu tạo ra gì thay cho hạt.
explanation_correct.en: Yes. A moss has no seeds, so it makes spores instead.
explanation_correct.vi: Đúng rồi. Rêu không có hạt, nên nó tạo bào tử thay vào đó.
explanation_wrong.en: The word is spores. Mosses and ferns make spores, not seeds.
explanation_wrong.vi: Từ cần điền là bào tử. Rêu và dương xỉ tạo bào tử, không tạo hạt.
> Câu Từ mới (SK-047), DOK 2: dùng từ core `spore` (số nhiều -s) cho rêu (đoạn ba chỉ cho thấy bào tử ở dương xỉ). Câu không chứa gốc từ. Bốn thẻ danh từ số nhiều, cùng ảnh chụp cận khung thẻ từ 4:3. Hình câu hỏi là ảnh đoạn ba; app ẩn.
> [CẦN KIỂM] Rêu mang bào tử trong nang (capsule) trên cuống mảnh. Nguồn: như đoạn ba.

#### bank q3_spores
label.en: spores
label.vi: bào tử
image.brief: [ảnh] Những nang bào tử của rêu trên cuống mảnh nhô lên khỏi thảm rêu, chụp cận (Commons CC0, CC BY). Không người, không chữ. Từ khoá tìm ảnh (EN): moss spore capsules on stalks macro
image.alt.en: Moss capsules standing up on thin stalks
image.alt.vi: Nang rêu đứng trên những cuống mảnh

#### bank q3_cones
label.en: cones
label.vi: nón
feedback.en: Cones grow on conifers like pines, not on mosses.
feedback.vi: Nón mọc trên cây lá kim như cây thông, không mọc trên rêu.
image.brief: [ảnh] Vài nón thông nâu nằm trên lớp lá kim rụng dưới đất (Commons CC0, CC BY); khác ảnh đoạn hai. Không người, không tay, không chữ. Từ khoá tìm ảnh (EN): pine cones on forest floor needles
image.alt.en: Pine cones lying on fallen needles
image.alt.vi: Nón thông nằm trên lá kim rụng

#### bank q3_fruits
label.en: fruits
label.vi: quả
feedback.en: Fruits grow from flowers. A moss has no flowers.
feedback.vi: Quả mọc ra từ hoa. Rêu không có hoa.
image.brief: [ảnh] Chùm cà chua chín đỏ còn trên cây (Commons CC0, CC BY). Không người, không tay, không đĩa, không chữ. Từ khoá tìm ảnh (EN): ripe tomatoes on the vine
image.alt.en: Ripe red tomatoes on the plant
image.alt.vi: Cà chua chín đỏ còn trên cây

#### bank q3_petals
label.en: petals
label.vi: cánh hoa
feedback.en: Petals are parts of a flower. A moss has no flowers.
feedback.vi: Cánh hoa là bộ phận của hoa. Rêu không có hoa.
image.brief: [ảnh] Những cánh hoa tím hồng rụng trên cỏ (Commons CC0, CC BY). Không người, không chữ. Từ khoá tìm ảnh (EN): purple petals fallen on grass
image.alt.en: Purple petals fallen on the ground
image.alt.vi: Cánh hoa tím rụng trên mặt đất

### q4
id: aa533da8-1ae0-4ae9-9270-7eb4ba76de00
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these plants make spores, not seeds?
prompt.vi: Những cây nào dưới đây tạo bào tử, không tạo hạt?
instruction.en: Pick the right answer or answers.
instruction.vi: Em chọn đáp án đúng (có thể nhiều hơn một).
> version giữ 1 (SK-167): chỉ đổi `instruction` (câu có một đáp án đúng, không báo trước số đáp án); lựa chọn, đáp án, điều hỏi giữ nguyên.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Thick moss covering a rock by a stream
image.alt.vi: Rêu dày phủ tảng đá bên suối
hint.en: Look for the plant that never grows flowers or cones.
hint.vi: Em tìm cây không bao giờ ra hoa hay có nón.
explanation_correct.en: Yes. Only the fern makes spores. The other three are flowering plants.
explanation_correct.vi: Đúng rồi. Chỉ dương xỉ tạo bào tử. Ba cây kia là cây có hoa.
explanation_wrong.en: Only one is right: the fern. Coconut palms, rice and bamboo all flower.
explanation_wrong.vi: Chỉ một đáp án đúng: dương xỉ. Dừa, lúa và tre đều ra hoa.
> DOK 2: áp luật hạt hay bào tử vào bốn cây quen; bẫy là tre (hiếm khi thấy hoa). `multi_choice` **một** đáp án đúng (`_topic.md`): bé phải dám chọn một. Bốn ảnh chụp cả cây ngoài trời. Hình câu hỏi là ảnh đoạn bốn (rêu); app ẩn.

#### option q4_fern
correct: true
label.en: Fern
label.vi: Dương xỉ
image.brief: [ảnh] Một bụi dương xỉ mọc trên vách đá ẩm hay bên suối, lá xẻ lông chim (Commons CC0, CC BY); khác ảnh dương xỉ ở Chơi, câu q1, q6. Không người, không chữ. Từ khoá tìm ảnh (EN): fern growing on wet rock wall
image.alt.en: A fern growing on a wet rock
image.alt.vi: Bụi dương xỉ mọc trên vách đá ẩm

#### option q4_coconut
correct: false
feedback.en: A coconut palm grows flowers, and a coconut is its fruit.
feedback.vi: Cây dừa có ra hoa, và quả dừa là quả của nó.
label.en: Coconut palm
label.vi: Cây dừa
image.brief: [ảnh] Một hàng cây dừa mọc trên bãi cát, thấy cả thân và tán lá; quả nhỏ, khó thấy (Commons CC0, CC BY). Không người, không chữ. Từ khoá tìm ảnh (EN): coconut palms sandy beach
image.alt.en: Coconut palms growing on a sandy beach
image.alt.vi: Hàng dừa mọc trên bãi cát

#### option q4_rice
correct: false
feedback.en: Rice has small flowers, and each grain is a seed.
feedback.vi: Lúa có hoa nhỏ, và mỗi hạt lúa là một hạt giống.
label.en: Rice
label.vi: Cây lúa
image.brief: [ảnh] Một ruộng lúa đang trổ bông, bông lúa cong xuống (Commons CC0, CC BY); không phải ruộng ở một địa danh có biển tên. Không người, không chữ. Từ khoá tìm ảnh (EN): rice plants with grain heads field
image.alt.en: Rice plants with heavy heads of grain
image.alt.vi: Cây lúa có bông hạt nặng trĩu
> [CẦN KIỂM] "mỗi hạt lúa là một hạt" (quả dĩnh: quả và hạt dính liền). Chữ cho trẻ giữ "each grain is a seed".

#### option q4_bamboo
correct: false
feedback.en: Bamboo flowers only once in many years, but it does make seeds.
feedback.vi: Tre rất nhiều năm mới ra hoa một lần, nhưng tre có tạo hạt.
label.en: Bamboo
label.vi: Cây tre
image.brief: [ảnh] Một khóm tre xanh cao mọc ngoài trời (Commons CC0, CC BY). Không người, không chữ. Từ khoá tìm ảnh (EN): green bamboo grove outdoors
image.alt.en: A tall grove of green bamboo
image.alt.vi: Khóm tre xanh cao vút
> [CẦN KIỂM] Nhiều loài tre ra hoa đồng loạt sau mấy chục năm rồi chết. Nguồn (chưa mở): Encyclopaedia Britannica, "Bamboo"; Royal Botanic Gardens Kew, "Bamboo flowering".

### q5
id: 62049b6c-5755-417e-8823-1e6f45979aa6
format: single_choice
version: 1
dok: 3
prompt.en: A forest plant has no flowers today. Which clue best shows it is non-flowering?
prompt.vi: Một cây trong rừng hôm nay không có hoa. Dấu hiệu nào cho thấy rõ nhất nó là cây không có hoa?
image.brief: Dùng lại hình `read_think_spores`.
image.alt.en: A fern leaf with brown dots underneath
image.alt.vi: Lá dương xỉ có chấm nâu ở mặt dưới
hint.en: Some plants just flower later. Which clue would never change?
hint.vi: Có cây chỉ ra hoa muộn. Dấu hiệu nào không bao giờ đổi?
explanation_correct.en: Yes. Spore dots show the plant makes spores, so it never needs flowers.
explanation_correct.vi: Đúng rồi. Chấm bào tử cho thấy cây tạo bào tử, nên nó không cần hoa.
explanation_wrong.en: The best clue is the spore dots. Having no flowers today proves nothing.
explanation_wrong.vi: Dấu hiệu tốt nhất là chấm bào tử. Hôm nay không có hoa thì chưa chứng minh được gì.
> DOK 3 "bằng chứng nào tốt nhất": phân biệt dấu hiệu bền (cách tạo cây mới) với dấu hiệu nhất thời (hôm nay chưa nở). Lựa chọn "no flowers today" là bẫy của ý sai `every_plant_has_flowers` theo chiều ngược lại. Câu hỏi hai câu, bảy và tám từ. Bốn lựa chọn giấy cắt cùng khung dọc 4:5, cùng một cây dương xỉ của phần Dừng lại nghĩ, nền đất rừng. Hình câu hỏi là hình `think` (giấy cắt); app ẩn.

#### option q5_spores
correct: true
label.en: Brown spore dots under its leaves
label.vi: Có chấm bào tử nâu dưới lá
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung dọc 4:5, nền đất rừng: cây dương xỉ có một lá lật lên, mặt dưới thấy hai hàng chấm nâu. Bốn lựa chọn cùng cây, cùng nền. Không mũi tên, không chữ, không kính lúp. Từ khoá tìm ảnh (EN): fern with one leaf turned up showing brown dots illustration
image.alt.en: A fern leaf turned up to show brown dots
image.alt.vi: Lá dương xỉ lật lên thấy chấm nâu

#### option q5_today
correct: false
feedback.en: Many flowering plants have no flowers on some days. They bloom later.
feedback.vi: Nhiều cây có hoa cũng có ngày không có hoa. Chúng nở sau.
label.en: It has no flowers today
label.vi: Hôm nay nó không có hoa
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng nền: cùng cây dương xỉ, chỉ có lá xanh, không chấm, bên trên có Mặt Trời tròn nhạt chỉ ngày hôm nay. Không mũi tên, không chữ, không lịch. Từ khoá tìm ảnh (EN): green plant leaves only under pale sun illustration
image.alt.en: A plant with only green leaves
image.alt.vi: Một cây chỉ có lá xanh

#### option q5_shade
correct: false
feedback.en: Many flowering plants grow in shade too. Shade is not a plant group.
feedback.vi: Nhiều cây có hoa cũng mọc trong bóng râm. Bóng râm không phải nhóm cây.
label.en: It grows in the shade
label.vi: Nó mọc trong bóng râm
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng nền: cùng cây dương xỉ dưới bóng một thân cây to sẫm màu. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): plant in shade of big tree illustration
image.alt.en: A plant in the shade of a big tree
image.alt.vi: Một cây dưới bóng cây to

#### option q5_green
correct: false
feedback.en: Almost every plant has green leaves, with flowers or without.
feedback.vi: Gần như cây nào cũng có lá xanh, dù có hoa hay không.
label.en: It has green leaves
label.vi: Nó có lá màu xanh
image.brief: [hình vẽ] Giấy cắt style E (SK-107), cùng nền: cùng cây dương xỉ, một lá xanh to được phóng lên trước. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): plant with one big green leaf in front illustration
image.alt.en: A plant with one big green leaf
image.alt.vi: Một cây có một chiếc lá xanh to
> Hình đúng (`q5_spores`) và `read_think_spores` cùng ý nhưng khác khung (dọc 4:5, tròn): hai hình riêng.

### q6
id: c4cbe5bf-f5a6-41b7-85f7-a8c5b5d42435
format: true_false
version: 1
dok: 3
misconception: every_plant_has_flowers
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Every plant grows flowers. This fern just has not bloomed yet.
statement.vi: Cây nào cũng ra hoa. Cây dương xỉ này chỉ là chưa nở hoa thôi.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một lá dương xỉ non đang cuộn tròn đầu lá mọc giữa các lá đã xoè, trong rừng (Commons CC0, CC BY); khác các ảnh dương xỉ khác của bài. Không người, không chữ. Từ khoá tìm ảnh (EN): fern fiddlehead unrolling forest
image.alt.en: A young fern frond slowly unrolling
image.alt.vi: Lá dương xỉ non đang từ từ duỗi ra
hint.en: Look under a fern's frond. What do the brown dots hold?
hint.vi: Em nhìn mặt dưới lá dương xỉ. Những chấm nâu chứa gì?
explanation_correct.en: A fern never grows flowers. It makes new ferns from spores.
explanation_correct.vi: Dương xỉ không bao giờ ra hoa. Nó tạo cây mới từ bào tử.
explanation_wrong.en: It is false. Ferns, mosses and conifers never grow flowers.
explanation_wrong.vi: Câu này sai. Dương xỉ, rêu và cây lá kim không bao giờ ra hoa.
feedback_true.en: A fern can wait for years, and still no flower will come.
feedback_true.vi: Dương xỉ chờ bao nhiêu năm cũng không ra hoa.
> DOK 3: bắt lỗi lời Na (ý sai `every_plant_has_flowers`), có thêm vế "chưa nở" làm lời giải thích nghe hợp lý. Câu `statement` mười một từ (hai câu). `explanation_correct` đứng một mình (thẻ ôn). Ảnh đầu lá cuộn: trông như nụ, khớp lời Na, nhưng là lá non.
> [CẦN KIỂM] Đầu lá dương xỉ non cuộn tròn (fiddlehead, "đầu vĩ cầm") là lá, không phải nụ hoa. Nguồn: Royal Botanic Gardens Kew, "Ferns and lycophytes".

## Câu hỏi mở

> Câu "vì sao" (DOK 3), nối đoạn ba (bào tử), đoạn bốn (nơi ẩm, không rễ thật). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: affa895f-e773-44ff-ab16-10bdddd5e694
type: open_response
version: 1
dok: 3
prompt.en: Why do ferns and mosses grow best in damp, shady places?
prompt.vi: Vì sao dương xỉ và rêu mọc tốt nhất ở nơi ẩm và râm?
image.brief: [hình vẽ] Giấy cắt style E (SK-107), khung ngang 5:2: bên trái bờ suối râm mát có rêu phủ đá và dương xỉ; bên phải bãi đất khô nứt dưới nắng, trống trơn. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): shady stream with moss and ferns beside dry sunny ground illustration
image.alt.en: A shady, mossy stream beside dry, sunny ground
image.alt.vi: Bờ suối râm có rêu cạnh bãi đất khô nắng
hints.1.en: How does a moss get water without real roots?
hints.1.vi: Rêu lấy nước thế nào khi không có rễ thật?
hints.2.en: Where do spores grow best into new plants?
hints.2.vi: Bào tử mọc thành cây mới tốt nhất ở đâu?
sample.en: Mosses have no real roots, so they soak up water from damp air and rocks. Spores grow best on wet ground. Shady places stay damp for longer.
sample.vi: Rêu không có rễ thật, nên rêu thấm nước từ không khí ẩm và đá ướt. Bào tử mọc tốt nhất trên đất ướt. Nơi râm giữ ẩm lâu hơn.
> Câu hỏi mười một từ; câu mẫu hai mươi bảy từ (giới hạn bốn mươi). Ý chấm bốn, bốn, bốn từ.
> [CẦN KIỂM] Lý do đầy đủ: rêu, dương xỉ cần nước để thụ tinh; rêu không có mạch dẫn, dễ khô. Chữ cho trẻ giữ mức "spores grow best on wet ground".

#### point open_no_roots
text.en: Moss has no roots
text.vi: Rêu không có rễ thật

#### point open_wet_spores
text.en: Spores need wet ground
text.vi: Bào tử cần đất ướt

#### point open_shade_damp
text.en: Shade keeps things damp
text.vi: Bóng râm giữ ẩm

## Từ vựng

> Bốn từ core (non-flowering, cone, spore, frond); cả bốn in đậm một lần ở phần Đọc. Không lặp từ core đã học (`flowering plant`, `conifer`, `fern`, `moss`, `seed`).

### non_flowering
id: f6c917aa-db74-4ebb-a293-f83bb88fb55d
tier: core
term.en: non-flowering
term.vi: không có hoa
example.en: A fern is a non-flowering plant.
example.vi: Dương xỉ là cây không có hoa.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Green ferns growing under tall pine trees
image.alt.vi: Dương xỉ xanh mọc dưới những cây thông cao

### cone
id: 0d40b13a-ce8b-4bc4-9cba-9679d6a82ae4
tier: core
term.en: cone
term.vi: nón
example.en: A pine cone opens when it dries.
example.vi: Nón thông mở vảy khi khô.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: An open pine cone on a branch
image.alt.vi: Một nón thông đã mở vảy trên cành
> [CẦN KIỂM] term.vi "nón" (sách sinh học dùng "nón"; trẻ hay nói "quả thông"). PM nghe thử TTS.

### spore
id: 4f4254c4-0b78-4f65-99c5-cc4d62986432
tier: core
term.en: spore
term.vi: bào tử
example.en: The wind carries fern spores far away.
example.vi: Gió mang bào tử dương xỉ bay đi xa.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Brown spore dots under a fern frond
image.alt.vi: Những chấm bào tử nâu dưới lá dương xỉ

### frond
id: c531125a-dbbc-4069-8db5-a7e0488b517e
tier: core
term.en: frond
term.vi: lá dương xỉ
example.en: A young frond unrolls slowly.
example.vi: Lá dương xỉ non duỗi ra từ từ.
image.brief: Dùng lại hình `q4_fern`.
image.alt.en: A fern growing on a wet rock
image.alt.vi: Bụi dương xỉ mọc trên vách đá ẩm

## Thưởng

### bristlecone_pine
id: cbe090a6-2ddc-496d-b33a-429029b07523
set: variety_of_life
rarity: common
name.en: Bristlecone pine
name.vi: Thông lông cứng
tag.en: One of the oldest trees on Earth
tag.vi: Một trong những cây già nhất Trái Đất
fact.en: Some bristlecone pines are more than four thousand years old. They grow on cold, dry mountains.
fact.vi: Có cây thông lông cứng đã hơn bốn nghìn năm tuổi. Chúng mọc trên núi lạnh và khô.
image.brief: [ảnh] Một cây thông lông cứng già, thân xoắn bạc màu, trên sườn núi đá (Commons CC0, CC BY, hoặc NPS, USFS phạm vi công cộng; **không** CC BY-SA). Không người, không biển chữ, không chữ. Từ khoá tìm ảnh (EN): ancient bristlecone pine twisted trunk mountain
image.alt.en: An old bristlecone pine with a twisted trunk
image.alt.vi: Cây thông lông cứng già có thân xoắn
> [CẦN KIỂM] Thông lông cứng Great Basin (*Pinus longaeva*) ở dãy White Mountains (California, Hoa Kỳ); cây "Methuselah" khoảng bốn nghìn tám trăm năm tuổi. Tên VI "thông lông cứng" là dịch nghĩa, chưa thấy tên chuẩn; PM chốt. Nguồn (chưa mở): US Forest Service, "Ancient Bristlecone Pine Forest"; NPS Great Basin, "Bristlecone pines".

## Ghi chú cho hoạ sĩ

- **Ảnh thật (hai mươi lăm):** bốn lựa chọn w1 (dâm bụt, rễ cây con, thân cây, lá); năm ảnh đoạn đọc (cánh đồng hướng dương, nón thông mở, mặt dưới lá dương xỉ, rêu phủ đá bên suối, dương xỉ dưới rừng thông); bốn thẻ Chơi (rêu trên gỗ, bụi dương xỉ, cây thông trên đồi, cây hướng dương); bốn lựa chọn q1 (cành thông có nón, cành xoài có quả, dương xỉ thân gỗ, một bông hồng đỏ giữa lá, không nụ); q2 xương rồng không hoa; bốn thẻ q3 (nang rêu, nón trên lá kim rụng, cà chua, cánh hoa tím hồng rụng trên cỏ); bốn lựa chọn q4 (dương xỉ trên đá ẩm, hàng dừa trên bãi cát, ruộng lúa trổ bông, khóm tre); q6 đầu lá dương xỉ cuộn; thẻ thưởng thông lông cứng. Mượn: w2 ảnh `explore_moss` của Discoverer *Cây sống thế nào?* bài 1; vì `same_as` không trỏ sang nhóm tuổi khác, designer chép nguyên mục ảnh (rêu xanh trên đá, CC0) vào file chọn ảnh của bài này. Không người, không tay, không chữ, không chậu có nhãn.
- **Giấy cắt style E (SK-107), tám hình mới:** ba `think` (cùng một cây dương xỉ, khung tròn); bốn lựa chọn q5 (cùng cây dương xỉ, khung dọc 4:5, nền đất rừng); câu hỏi mở 5:2. Không mũi tên, không chữ, không số, không kính lúp.
- **Mẫu giấy cắt mới cho kit chủ đề:** `fern({underDots, rootShoot, alone, leafUp})`, `forestFloor`, `streamShade` / `dryGround` (câu hỏi mở). Hình hạt và bào tử (`seedVsSpore`) trong `_topic.md` không cần cho bài này.
- **Sáu ảnh dương xỉ phải khác nhau rõ:** mặt dưới lá có chấm (đoạn ba), dưới rừng thông (đoạn năm), bụi trên đất rừng (Chơi), dương xỉ thân gỗ (q1), trên vách đá ẩm (q4), đầu lá cuộn (q6). Ba ảnh rêu khác nhau: `explore_moss` (mượn), rêu phủ đá bên suối (đoạn bốn), rêu trên gỗ (Chơi); thêm nang rêu chụp cận (q3).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu w1 (ẩn) | 2 |
| `read_p2` | đoạn hai, hình câu q1 (ẩn), từ `cone` | 3 |
| `read_p3` | đoạn ba, hình câu q3 (ẩn), từ `spore` | 3 |
| `read_p4` | đoạn bốn, hình câu q4 (ẩn) | 2 |
| `read_p5` | đoạn năm, từ `non_flowering` | 2 |
| `read_think_spores` | Dừng lại nghĩ, hình câu q5 (ẩn) | 2 |
| `q4_fern` | lựa chọn q4, từ `frond` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: bốn lựa chọn w1, `explore_moss` (w2, mượn), bốn lựa chọn q1, xương rồng q2, bốn thẻ q3, bốn lựa chọn q4, bốn lựa chọn q5, đầu lá dương xỉ q6. Không ảnh nào hiện hai lần.
- **Kiểu hình mỗi câu** (kể cả hình câu hỏi ẩn): w1, q1, q3, q4 ảnh (hình câu hỏi `read_p1`, `read_p2`, `read_p3`, `read_p4` ảnh); q5 giấy cắt (hình câu hỏi `read_think_spores` giấy cắt).
- **Khó tìm, đúng khoa học (luật khung 10):** nang rêu (capsule) không nhầm hoa nhỏ; mặt dưới lá dương xỉ thấy rõ ổ bào tử, không phải sâu bệnh; xương rồng q2 **không** có hoa, không có quả; đầu lá dương xỉ cuộn (fiddlehead) còn trên cây, không phải rau đã hái; thông lông cứng đúng loài *Pinus longaeva* hoặc *Pinus aristata*.

## Ghi chú cho dev

- **Block và format:** Khởi động `single_choice` (w1, ôn `cay-quanh-em/cay-co-hoa-re-than-la-hoa`), `true_false` (w2, ôn `cay-song-the-nao/re-hut-nuoc`, mượn `explore_moss` bài đó). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, bốn từ in đậm), `word_list` (bốn từ core). Chơi: `arrange_board` `axis` (bốn ô, **không** `fixed`, bốn thẻ, hai nhãn đầu trục, không nền). Không Thí nghiệm. Quiz: `single_choice` ×2, `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `multi_choice` (bốn lựa chọn, **một** đáp án đúng). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `bristlecone_pine` (common, bộ `variety_of_life`).
- **Tham chiếu:** `misconception: every_plant_has_flowers` (q6) → `_topic.md`. Mượn hình: w2 → `cay-song-the-nao/re-hut-nuoc` `explore_moss`.
- **Bold khác dạng từ:** `**non-flowering**` (key `non_flowering`, term.en có gạch nối, như `warm_blooded` bài 2), `**spores**` (đuôi -s).
- **Số liệu (đếm tay 09/12, SK-147, máy đếm lại):** đoạn EN khoảng 241 · 226 · 234 · 217 · 219 ký tự (dưới 245); câu EN dài nhất trong phần Đọc mười hai từ; câu Dừng lại nghĩ mười ba; câu hỏi mở 11; câu mẫu 27; ý dài nhất 4. Có `> Câu hỏi trục` dưới `## Đọc`. K14 máy 3, tay 4; ảnh mới 0 (q3 đổi chữ "capsules" thành "pods", giữ ảnh nang rêu; `read_think_spores` đổi nhãn "specks" thành "dots"). Mục tiêu mười hai từ.
- **Giọng đọc:** VI không chữ số; nghe thử "bào tử", "nón", "lá dương xỉ", "cây lá kim", "thông lông cứng", "nang rêu", "thanh long". EN nghe thử "non-flowering", "frond", "spore", "conifer", "bristlecone".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** non-flowering, conifer, cone, spore, frond, moss, fern, capsule, scale, speck, bamboo, cactus, bristlecone.
