---
id: c7f121b0-7065-4f57-9f62-c54486a49066
topic: trai-dat-chuyen-dong
slug: khoang-vat-va-tinh-the
order: 6
stage: apply
est_minutes: 12
sensitive: false
archived: false
ai_draft: true
thinking_tool: layer
---

## Tiêu đề
en: Minerals and crystals
vi: Khoáng vật và tinh thể
> Khớp bảng "Danh sách bài" của `_topic.md` và `syllabus.json` theo thứ tự mới (pm 03/12 đổi chỗ bài 6 và 7: bài này lên số 6; dev đổi `syllabus.json`).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-104, ngày 03/12/2026 (người soạn bài 5–7). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain what minerals and crystals are, and why crystal sizes differ.
vi: Em giải thích được khoáng vật và tinh thể là gì, và vì sao tinh thể to nhỏ khác nhau.
> Stage `apply` (`_topic.md` Lộ trình): bé dùng điều đã học về mác-ma, dung nham (bài 4) và nhiệt bên trong (bài 1) để giải thích vì sao tinh thể to nhỏ (câu q5, câu hỏi mở). Bài là "viên gạch" của chu trình đá (bài 7): đá → khoáng vật → tinh thể → các hạt xếp theo khuôn; nguội chậm thì tinh thể lớn (nối núi lửa bài 4).
> G2: không dùng thang Mohs làm ý chính (bài Mohs của Discoverer đã lưu kho); không có tên người; không đá quý, giá tiền, trang sức. G3: không nuôi tinh thể (cần nước nóng; luật ticket), không đập đá. Ví dụ khắp thế giới: đá hoa cương, hang tinh thể ở Mê-hi-cô (thẻ thưởng), không xoay quanh Việt Nam.
> Ranh giới: Discoverer *Đá và đất* bài 2 (đá hoa cương có hạt nhìn thấy được) và bài 4 (đá sinh ra từ đá nóng chảy nguội đi) — bài này nhắc một câu rồi đào sâu (hạt là khoáng vật, khuôn bên trong, cỡ tinh thể theo tốc độ nguội). Không dạy: nguyên tử, liên kết, công thức hoá học, độ cứng.

## Ý chính
1.en: Most rocks are mixes of different grains.
1.vi: Phần lớn các loại đá là hỗn hợp của nhiều loại hạt khác nhau.
2.en: Inside a salt grain, tiny bits line up in a pattern.
2.vi: Bên trong một hạt muối, những mẩu nhỏ xíu xếp hàng theo một khuôn.
3.en: Crystals grow big when they have lots of time.
3.vi: Tinh thể to lên khi có thật nhiều thời gian.
> K1–K16 (SK-136, 08/12): bậc viết lại chữ; trước trượt ≈ 6/16 (K1, K3, K5, K8, K14, K16: đoạn một mở bằng "Look closely at granite", không câu hỏi dẫn và không dòng trục, ý một "Rocks are made of minerals", năm thuật ngữ in đậm cộng particle, hai số "thousands"/"hundreds") → sau 0/16; K14 = 3 (mineral, crystal, geode; `particle` thành "tiny bits" chữ thường, `quartz` bỏ khỏi từ vựng; tên đá và khoáng quen có ảnh granite, basalt, quartz không in đậm, không là thẻ từ, nhận ở mức bài); K8: ba ý EN 7 · 10 · 9 từ, không thuật ngữ; K10: mọi câu dựa trên đoạn đọc hoặc `recall_from`; K13: mọi giải thích có "so/because" hoặc so sánh (gạch xếp tường); K16: bài không còn số.
> Từ cụ thể tới trừu tượng: hạt nhìn thấy trong đá → khuôn bên trong không thấy được → vì sao tinh thể to hay nhỏ.
> Ghép với **câu đầu** mỗi đoạn (đếm tay, máy kiểm lại bằng `validate --key-points`): ý một ↔ đoạn một ("Rocks are full of speckled grains.": rock, grain); ý hai ↔ đoạn ba ("Why is a grain of salt a tiny cube?": salt, grain, tiny); ý ba ↔ đoạn năm (vòng 2: "Big grains need lots of time to grow.": big, lot, time, grow; đoạn bốn "A grain grows…" chỉ chung grow; dev đo lại). Đoạn hai (khoáng vật quanh em) và đoạn bốn (nguội nhanh, nguội chậm) không ghép ý chính.

## Khởi động

> Hai câu, khác dạng, DOK một: w1 `true_false` ôn bài 5 (đá ở đứt gãy cong và tích năng lượng; giữ mạch chủ đề), w2 `single_choice` ôn Discoverer *Đá và đất* bài 4 (dung nham nguội thành đá ba-dan; nền cho đoạn bốn và câu q4, q5). Giãn cách: bài 5 khoảng một ngày; Discoverer rất xa (bé có thể chưa học, G5: gợi ý nói đủ ý).
> Soát K10 (SK-136): w1 ôn bài 5 (`recall_from`), w2 ôn Discoverer *Đá và đất* bài 4 (`recall_from`, giữ nguyên; bốn tên đá là lựa chọn ảnh chụp, không phải thẻ từ nên máy không đếm). Hai câu DOK một, không câu "định nghĩa → tên".

### w1
id: 5b84d8fc-3c0d-47c1-b282-fd0a9c14ca4e
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: trai-dat-chuyen-dong/dut-gay-va-dong-dat
prompt.en: At a stuck fault, the rocks slowly bend and store energy.
prompt.vi: Ở một đứt gãy đang kẹt, đá từ từ cong lại và tích năng lượng.
image.brief: Dùng lại hình `read_p2` ở bài `trai-dat-chuyen-dong/dut-gay-va-dong-dat`.
image.alt.en: A row of trees bending where it crosses a fault
image.alt.vi: Hàng cây cong đi ở chỗ chạy ngang đứt gãy
answer: true
hint.en: Think about the bending ruler, before the slip.
hint.vi: Em nghĩ tới cây thước bị uốn cong, trước cú trượt.
explanation_correct.en: Yes. Friction holds the fault, so the rocks bend and store energy.
explanation_correct.vi: Đúng rồi. Ma sát giữ đứt gãy, nên đá cong lại và tích năng lượng.
explanation_wrong.en: It is true. Stuck rocks bend and store energy until they slip.
explanation_wrong.vi: Câu này đúng. Đá đang kẹt cong lại và tích năng lượng cho tới khi trượt.
feedback_false.en: The plates keep pushing, so stuck rocks bend and store energy.
feedback_false.vi: Các mảng vẫn đẩy, nên đá đang kẹt cong lại và tích năng lượng.

### w2
id: 1c263a22-7373-42ce-8de6-e8bd06550718
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: da-va-dat/da-sinh-ra-the-nao
prompt.en: Which rock forms when lava from a volcano cools?
prompt.vi: Loại đá nào hình thành khi dung nham núi lửa nguội đi?
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A volcano: big crystals deep down, tiny ones on top
image.alt.vi: Núi lửa: tinh thể lớn ở dưới sâu, tinh thể nhỏ ở trên
hint.en: Think of a dark rock with tiny holes from gas.
hint.vi: Em nghĩ tới hòn đá sẫm màu có lỗ nhỏ do khí tạo ra.
explanation_correct.en: Yes. Basalt forms when lava cools at the surface.
explanation_correct.vi: Đúng rồi. Đá ba-dan hình thành khi dung nham nguội trên mặt đất.
explanation_wrong.en: Basalt forms from cooled lava. The others formed in other ways.
explanation_wrong.vi: Đá ba-dan hình thành từ dung nham nguội. Các loại kia hình thành theo cách khác.
> Bốn lựa chọn là ảnh chụp mẫu đá chép nguyên từ Discoverer (giữ credit, `same_as` không sang nhóm tuổi khác). Hình câu hỏi app ẩn (sơ đồ đoạn bốn).

#### option w2_basalt
correct: true
label.en: Basalt
label.vi: Đá ba-dan
image.brief: [ảnh] Chép nguyên ảnh `tray_dark_rock` của Discoverer bài `be-mat-trai-dat/nui-lua`, giữ crop và credit: hòn đá ba-dan sẫm màu có lỗ nhỏ. Từ khoá tìm ảnh (EN): basalt vesicular rock sample
image.alt.en: A dark rock with tiny holes
image.alt.vi: Hòn đá sẫm màu có lỗ nhỏ

#### option w2_sandstone
correct: false
feedback.en: Sandstone forms from layers of sand pressed together.
feedback.vi: Sa thạch hình thành từ các lớp cát bị ép lại.
label.en: Sandstone
label.vi: Sa thạch
image.brief: [ảnh] Chép nguyên ảnh `tray_sandstone` của Discoverer bài `da-va-dat/nhin-ky-cac-loai-da`, giữ crop và credit. Từ khoá tìm ảnh (EN): sandstone rock sample layers
image.alt.en: A yellow-brown rock
image.alt.vi: Hòn đá màu vàng nâu

#### option w2_marble
correct: false
feedback.en: Marble forms when heat and squeezing change limestone.
feedback.vi: Đá cẩm thạch hình thành khi sức nóng và sức ép biến đổi đá vôi.
label.en: Marble
label.vi: Đá cẩm thạch
image.brief: [ảnh] Chép nguyên ảnh `marble` của Discoverer bài `da-va-dat/da-nao-cung-hon`, giữ crop và credit. Từ khoá tìm ảnh (EN): white marble rock sample
image.alt.en: A white sparkly rock
image.alt.vi: Hòn đá trắng lấp lánh

#### option w2_chalk
correct: false
feedback.en: Chalk forms from tiny shells that settle on the sea floor.
feedback.vi: Đá phấn hình thành từ những vỏ rất nhỏ lắng xuống đáy biển.
label.en: Chalk
label.vi: Đá phấn
image.brief: [ảnh] Chép nguyên ảnh `chalk` của Discoverer bài `da-va-dat/da-nao-cung-hon`, giữ crop và credit. Từ khoá tìm ảnh (EN): chalk rock sample
image.alt.en: A white rock
image.alt.vi: Hòn đá màu trắng

## Đọc

> Câu hỏi trục: Why are some crystals big and others tiny? · Vì sao có tinh thể to, có tinh thể nhỏ xíu?
> SK-136 (08/12): viết lại chữ năm đoạn theo K1–K16; ảnh, Dừng lại nghĩ, Chơi giữ. Năm đoạn, một trăm tám mươi bảy từ EN (đếm tay: ba mươi sáu, hai mươi tám, bốn mươi sáu, ba mươi chín, ba mươi tám), câu dài nhất mười hai từ. Ký tự (bỏ `**`, `{key}`, đếm tay, máy đếm lại): EN khoảng 199 · 144 · 224 · 217 · 214; VI khoảng 219 · 185 · 232 · 225 · 242, đoạn năm VI dài nhất (dưới mức soạn 245).
> Mạch: đá đầy hạt lốm đốm, mỗi loại hạt là một khoáng vật → khoáng vật quanh em (muối, thạch anh, ruột bút chì) → vì sao hạt muối là khối vuông (câu hỏi dẫn): các mẩu nhỏ xếp theo khuôn như gạch xếp tường, đó là tinh thể → tinh thể lớn dần như thêm gạch; nguội chậm dưới sâu thì lớn, nguội nhanh thì nhỏ (nối bài 4, bài 7) → tinh thể to cần nhiều thời gian, nước thấm cũng làm tinh thể lớn chậm; tinh thể nhỏ có ít thời gian (đoạn năm trả lời câu hỏi trục).
> Dừng lại nghĩ sau đoạn ba: mác-ma nguội rất chậm dưới sâu thì tinh thể thế nào; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: minerals (đoạn một), quartz (đoạn hai, vòng 2 08/12, sau lời tả "clear, pointed stone"), crystals (đoạn ba), geode (đoạn năm). Mỗi từ một lần, sau lời tả. `particle` thành "tiny bits" chữ thường (K14). K14 tay = 4 (mineral, crystal, geode, quartz). Vòng 2 sửa `rubric_lead_sentence`: đoạn hai "Some of these grains are all around you." (bỏ `minerals` khỏi câu đầu), đoạn ba "Why does a grain of salt look like a tiny cube?" (hết dạng "is a"), đoạn bốn "A grain grows as bits join on, like new bricks in a wall." (bỏ `crystals`), đoạn năm "Big grains need lots of time to grow." (bỏ `crystals`); đoạn năm đưa "Tiny ones had very little time." lên câu hai, geode đứng cuối (hết "So" nối nhầm, tester). Đoạn năm VI khoảng 234 ký tự, hết sát 242.
> Hình: ba ảnh thật (đá hoa cương chụp gần; cụm tinh thể thạch anh; hốc tinh thể tím bổ đôi) và hai sơ đồ giấy cắt (khuôn hạt trong hạt muối; mặt cắt núi lửa với hai ô phóng to).

### read
id: bb611993-1ce3-4f7b-a85f-527581e920d1
type: read_passage
version: 1
stop.after: 3
stop.question.en: Magma cools very slowly, deep underground. What will its crystals be like?
stop.question.vi: Mác-ma nguội rất chậm ở sâu dưới lòng đất. Tinh thể của nó sẽ thế nào?

#### paragraph read_p1
text.en: Rocks are full of speckled grains. Granite has pink, white, grey and black ones. Most rocks are mixes of different grains. Each kind is a natural solid that was never alive. We call it a **mineral**.
text.vi: Đá đầy những hạt lốm đốm. Đá hoa cương có hạt hồng, trắng, xám và đen. Phần lớn các loại đá là hỗn hợp của nhiều loại hạt khác nhau. Mỗi loại hạt là một chất rắn tự nhiên, chưa từng là vật sống. Ta gọi nó là khoáng vật.
image.brief: [ảnh] Mặt đá hoa cương chụp rất gần (mặt cắt hay mặt mài), thấy rõ hạt hồng (fen-spát), trắng, xám trong (thạch anh) và đen (mi-ca, hoóc-blen), kín khung; không thước, không đồng xu, không chữ. Ảnh USGS (phạm vi công cộng) hay CC0. Từ khoá tìm ảnh (EN): granite close-up pink feldspar quartz biotite
image.alt.en: Close-up of granite with pink, white and black grains
image.alt.vi: Đá hoa cương chụp gần, có hạt hồng, trắng và đen
> [CẦN KIỂM] (1) Khoáng vật: chất rắn tự nhiên, vô cơ, có thành phần hoá học xác định và cấu trúc tinh thể; chữ cho trẻ đơn giản hoá thành "a natural solid that was never alive" (bỏ ý "thành phần hoá học xác định"; "never alive" để q3 loại được gỗ). (2) Đá hoa cương chủ yếu gồm thạch anh, fen-spát, mi-ca. Nguồn (chưa mở): USGS, "What is the difference between a rock and a mineral?"; Mineralogical Society of America, "What is a mineral?". Nhắc Discoverer *Đá và đất* bài 2 (đá hoa cương có hạt) một câu, rồi đào sâu.
> Soát K1: câu đầu "Rocks are full of speckled grains." là thứ bé đã thấy, không có từ mới; `granite` đứng ở câu hai (tên đá quen có ảnh, không in đậm). K3: `mineral` đứng sau lời tả "natural solid". K15: ba sự kiện (hạt hồng trắng xám đen; đá là hỗn hợp; chất rắn tự nhiên) và hai câu đỡ (câu đầu, câu đặt tên).

#### paragraph read_p2
text.en: Some of these grains are all around you. Table salt is a mineral. So is the clear, pointed stone in this photo. It is called **quartz**. Even pencil lead is mostly a mineral, not real lead.
text.vi: Một số hạt này có ở khắp quanh em. Muối ăn là một khoáng vật. Hòn đá trong suốt, đầu nhọn trong ảnh này cũng vậy. Nó tên là thạch anh. Ngay cả ruột bút chì phần lớn cũng là khoáng vật, chứ không phải chì thật.
image.brief: [ảnh] Một cụm tinh thể thạch anh trong suốt, nhiều đỉnh nhọn sáu mặt chĩa lên, trên nền xám nhạt; không chữ, không thước, không tay. Ảnh cụm thạch anh Ellenville, CC BY 2.0 (designer đã mở trang gốc). Từ khoá tìm ảnh (EN): clear quartz crystal cluster specimen
image.alt.en: A cluster of clear, pointed quartz crystals
image.alt.vi: Một cụm tinh thể thạch anh trong suốt, đầu nhọn
> [CẦN KIỂM] (1) Thạch anh là một khoáng vật (phổ biến ở vỏ Trái Đất). (2) Muối ăn là ha-lít (natri clorua); ruột bút chì là than chì trộn đất sét, không có kim loại chì ("mostly a mineral" vì có trộn đất sét). Nguồn (chưa mở): USGS, "Quartz"; Mindat, "Halite", "Graphite". SK-136: bỏ tên ha-lít, than chì và ý "hàng nghìn loại" (K14, K16); chữ nói "salt", "pencil lead" bằng lời thường.
> Soát K1: câu đầu "You meet minerals every day." dùng từ đã học ở đoạn một. K15: ba ví dụ (muối, thạch anh, ruột bút chì) và một câu đỡ (câu đầu).

#### paragraph read_p3
text.en: Why does a grain of salt look like a tiny cube? Inside it, tiny bits line up in a pattern. It is like bricks stacked in a wall. Most mineral grains are built this way. We call them **crystals**. So they have flat faces and straight edges.
text.vi: Vì sao một hạt muối trông như khối vuông nhỏ xíu? Bên trong, những mẩu nhỏ xíu xếp hàng theo một khuôn. Như những viên gạch xếp thành tường. Phần lớn hạt khoáng vật đều như thế. Ta gọi chúng là tinh thể. Nên chúng có mặt phẳng và cạnh thẳng.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), mẫu `crystalZoom`, khung ngang nền kem: bên trái một hạt muối hình khối lập phương trắng trong, mặt phẳng, cạnh thẳng; một ô tròn phóng to (viền là mép giấy dày hơn, không nét viền) nối với góc hạt muối bằng một dải giấy kem mờ hình nêm; trong ô tròn là lưới hạt tròn xếp thẳng hàng, xen kẽ hai màu (hạt to xanh rêu nhạt, hạt nhỏ tím nhạt), hàng nào cũng giống hàng nào. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): salt crystal cube particle pattern diagram
image.alt.en: A salt cube, zoomed in to particles in neat rows
image.alt.vi: Hạt muối khối vuông, phóng to thấy các hạt nhỏ xếp hàng
> [CẦN KIỂM] (1) Tinh thể: các nguyên tử (hay ion) xếp theo một khuôn lặp lại trong không gian ba chiều; khuôn quyết định hình dạng mặt, cạnh. (2) Ha-lít có khuôn lập phương nên hạt muối thường là khối lập phương. Nguồn (chưa mở): Mindat, "Crystal"; Smithsonian, "Mineral Sciences: crystals". Chữ cho trẻ nói "tiny particles", không nói "atoms" (Scientist chưa học nguyên tử). Hai màu hạt là natri và clo, chữ không gọi tên.
> [CẦN KIỂM] So sánh mới (SK-136): các mẩu nhỏ xếp theo khuôn lặp lại giống những viên gạch xếp thành tường (khuôn lặp, nhưng gạch là vật lớn nhìn thấy được, còn các hạt trong tinh thể là rất nhỏ; bé không suy ra điều sai ở chỗ "xếp lặp lại").
> Soát K1: câu đầu là câu hỏi dẫn về hạt muối, vật bé đã thấy. K3: `crystals` đứng sau lời tả "tiny bits line up in a pattern". K5: câu hỏi dẫn ở câu một. K15: ba sự kiện (mẩu nhỏ xếp theo khuôn; hạt khoáng vật đều như thế; mặt phẳng, cạnh thẳng) và ba câu đỡ (câu hỏi, gạch xếp tường, câu đặt tên).

#### think read_think_big
label.en: Big crystals
label.vi: Tinh thể lớn
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung tròn: một mặt đá cận cảnh với vài hạt tinh thể lớn góc cạnh (hồng, trắng, đen) ghép kín khung. Không mũi tên, không chữ. Ba lựa chọn Dừng lại nghĩ cùng khung tròn, cùng bảng màu. Từ khoá tìm ảnh (EN): coarse crystal rock texture illustration
image.alt.en: Rock made of a few big crystals
image.alt.vi: Đá gồm vài tinh thể lớn

#### think read_think_tiny
label.en: Tiny crystals
label.vi: Tinh thể nhỏ xíu
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn: mặt đá xám sẫm gần như trơn, lấm tấm hạt rất nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): fine grained dark rock texture illustration
image.alt.en: Dark rock with crystals too small to see
image.alt.vi: Đá sẫm màu có tinh thể nhỏ tới mức khó thấy

#### think read_think_none
label.en: No crystals at all
label.vi: Không có tinh thể nào
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung tròn: mặt đá đen bóng như thuỷ tinh, có một vệt sáng phản chiếu, mép vỡ cong. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): black volcanic glass obsidian illustration
image.alt.en: Shiny black glass with no crystals
image.alt.vi: Thuỷ tinh đen bóng, không có tinh thể
> Ba hình là kết quả, không chấm; đoạn bốn trả lời (và câu `fact` nói thuỷ tinh núi lửa). Câu hỏi hai câu, bảy và bảy từ; lựa chọn dài nhất bốn từ.

#### paragraph read_p4
text.en: A grain grows as bits join on, like bricks in a wall. Deep underground, magma cools slowly. Its crystals have time to grow big, as in granite. Lava cools fast on the surface. Its crystals stay tiny, as in basalt.
text.vi: Một hạt lớn lên khi thêm mẩu nhỏ gắn vào, như thêm gạch vào tường. Mác-ma nguội chậm ở sâu dưới lòng đất. Tinh thể kịp lớn, như trong đá hoa cương. Dung nham nguội nhanh trên mặt đất. Tinh thể vẫn nhỏ xíu, như trong đá ba-dan.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang mặt cắt một ngọn núi lửa: sâu dưới đáy khung là bể mác-ma cam đỏ; một dòng dung nham chảy xuống sườn núi. Hai ô tròn phóng to (mẫu `crystalZoom`): ô cạnh bể mác-ma chứa vài tinh thể lớn góc cạnh (như `read_think_big`), ô cạnh dòng dung nham chứa đá sẫm lấm tấm hạt rất nhỏ (như `read_think_tiny`). Không mũi tên, không chữ, không số, không người. Từ khoá tìm ảnh (EN): magma chamber slow cooling big crystals lava fast cooling diagram
image.alt.en: A volcano: big crystals deep down, tiny ones on top
image.alt.vi: Núi lửa: tinh thể lớn ở dưới sâu, tinh thể nhỏ ở trên
fact.en: Lava that cools in seconds makes shiny black glass, with no crystals at all!
fact.vi: Dung nham nguội chỉ trong vài giây tạo thành thuỷ tinh đen bóng, không có tinh thể nào!
> [CẦN KIỂM] (1) Cỡ tinh thể của đá mác-ma phụ thuộc chủ yếu vào tốc độ nguội: nguội chậm dưới sâu thì hạt thô (đá hoa cương), nguội nhanh trên mặt thì hạt mịn (ba-dan). (2) Nguội cực nhanh thì thành thuỷ tinh núi lửa (obsidian, "đá vỏ chai"), gần như không có tinh thể; SK-136: chữ `fact` không nêu tên obsidian (K14). Nguồn (chưa mở): USGS, "Igneous rocks"; Geological Society (London), "Igneous rocks: crystal size". Đơn giản hoá: thành phần mác-ma cũng khác nhau (đá hoa cương và ba-dan khác thành phần); chữ cho trẻ chỉ nói tốc độ nguội. Người duyệt xem câu q5 và câu hỏi mở cùng đơn giản hoá này. `fact` không trùng `fact` thẻ thưởng.
> [CẦN KIỂM] So sánh mới (SK-136): tinh thể lớn lên khi thêm mẩu nhỏ gắn vào giống thêm gạch vào bức tường (nối so sánh gạch xếp tường ở đoạn ba; chỗ khác thật: tinh thể mọc từ chất lỏng hay dung dịch, không có "thợ" xếp).
> Soát K1: câu đầu nối lại so sánh gạch ở đoạn ba. K4: "time to grow" là ý trừu tượng; kết quả bé hình dung được (đá hoa cương hạt lớn thấy rõ, đá ba-dan hạt nhỏ xíu) và đoạn năm lặp "lots of time". K15: ba sự kiện (tinh thể lớn thêm mẩu; nguội chậm thì lớn; nguội nhanh thì nhỏ) và hai câu đỡ (hai ví dụ granite, basalt). Câu EN dài nhất mười một từ.

#### paragraph read_p5
text.en: Big grains need lots of time to grow. Tiny ones had very little time. Water seeping through rock can grow big ones slowly. It carries minerals into hollow spaces. A hollow rock lined with crystals is a **geode**.
text.vi: Những hạt to cần nhiều thời gian để lớn lên. Hạt nhỏ xíu chỉ có rất ít thời gian. Nước thấm qua đá cũng làm hạt to lớn lên, rất chậm. Nước mang khoáng vật vào những hốc rỗng. Hòn đá rỗng ruột có tinh thể lót bên trong là hốc tinh thể.
image.brief: [ảnh] Một hốc tinh thể thạch anh tím bổ đôi: vỏ đá xám nâu bên ngoài, lòng rỗng lót kín tinh thể tím nhọn; nền trơn; không chữ, không tay, không bảng giá. Ảnh CC0, PD hay CC BY (Commons, bảo tàng), designer mở trang gốc. Từ khoá tìm ảnh (EN): amethyst geode cut open specimen
image.alt.en: A rock split open, lined with purple crystals
image.alt.vi: Hòn đá bổ đôi, lót đầy tinh thể tím
> [CẦN KIỂM] Hốc tinh thể (geode) hình thành khi nước mang khoáng vật hoà tan thấm vào hốc rỗng trong đá (thường là bọt khí trong đá núi lửa hay hốc trong đá vôi) và kết tinh dần trên vách. Nguồn (chưa mở): USGS, "Geodes"; Smithsonian, "Geodes". Thuật ngữ VI "hốc tinh thể"; người duyệt chốt (có nơi gọi "gê-ốt").
> Soát K5: đoạn cuối trả lời câu hỏi trục (tinh thể to cần nhiều thời gian, tinh thể nhỏ có rất ít). K3: `geode` đứng sau lời tả "hollow rock lined with crystals". K1: câu đầu nối lại kết luận đoạn bốn. K15: hai sự kiện (nước thấm làm tinh thể lớn chậm; nước mang khoáng vật vào hốc) và ba câu đỡ (câu đầu, câu đặt tên, câu kết). Đoạn bỏ cụm "dissolved" (từ lạ) và "walls".

### new_words
id: eee91ffa-ed22-444e-a16b-ffe8a21624c9
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: mineral, crystal, geode, quartz

## Chơi

> Tầng `arrange_board` / `stack` (khớp `thinking_tool: layer`): "phóng to dần" từ ngọn núi tới khuôn hạt bên trong. Năm tầng, tầng trên cùng đặt sẵn (núi đá hoa cương), bé đặt bốn thẻ: một mẩu đá → hạt các khoáng vật → một hạt thạch anh là một tinh thể → các hạt nhỏ xếp theo khuôn. Chế độ `check_all`.
> Bậc 2 (`_topic.md` Lộ trình): `stack` không nhãn tầng. Bé phải nối "đá gồm khoáng vật, khoáng vật là tinh thể, tinh thể gồm hạt xếp khuôn" (ý một, hai). Năm thẻ giấy cắt cùng nền (một kiểu hình), vật cỡ gần bằng nhau trên thẻ, nên không xếp được theo cỡ hình; mỗi thẻ từ tầng hai trở đi có một mảnh kính lúp tròn mờ ở góc (cùng một mảnh, không lộ thứ tự).
> **Đổi so với khung dự kiến** (`axis` "nguội nhanh → nguội chậm"): trục cỡ tinh thể chỉ có ba bậc sạch (đá vỏ chai, ba-dan, hoa cương); bậc "tinh thể rất to" (pegmatit) to vì mác-ma nhiều nước, không chỉ vì nguội chậm, nên đặt cuối trục là dạy sai; ba thẻ không đủ bốn thẻ bé đặt. Ý "nguội chậm thì tinh thể to" chuyển sang Dừng lại nghĩ, q4, q5 và câu hỏi mở. Kề nhau: bài 5 `row`, bài 7 `cycle`; bài 4 cũng `stack` nhưng không liền kề. Khác bài 4 (`stack` "cái nào nằm dưới núi lửa"): bài này là "cái nào nằm trong cái nào" khi phóng to. Không trùng câu Quiz: q1 hỏi đá làm từ gì, q2 khuôn trong tinh thể (điền từ), không hỏi lại thứ tự tầng.

### arrange
id: 51612274-bb71-482d-97ad-9e00ab19b29e
type: arrange_board
version: 1
layout: stack
prompt.en: Zoom in from the mountain to its tiniest part. Biggest at the top.
prompt.vi: Em phóng to dần từ ngọn núi tới phần nhỏ nhất. Cái lớn nhất ở trên cùng nhé.
fixed: arrange_s1
background_image.brief: [hình vẽ] Nền giấy cắt style E (SK-104), khung năm trên sáu, năm tầng ngang cao bằng nhau xếp từ trên xuống; tầng trên cùng xám đá đậm, xuống dưới nhạt dần sang kem; mỗi tầng có một vòng tròn mờ rất nhạt ở giữa như mắt kính lúp, vòng tầng dưới nhỏ hơn. Không vật, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): zoom levels layered background
background_image.alt.en: Five layers, each with a faint lens circle
background_image.alt.vi: Năm tầng, tầng nào cũng có một vòng kính mờ
messages.start.en: The granite mountain is at the top. What do you see closer up?
messages.start.vi: Ngọn núi đá hoa cương ở trên cùng. Nhìn gần hơn, em thấy gì?
messages.done.en: Yes! Mountain, rock, minerals, a crystal, then bits in a pattern.
messages.done.vi: Đúng rồi! Núi, đá, khoáng vật, một tinh thể, rồi các mẩu nhỏ xếp theo khuôn.

#### slot arrange_s1
answer: arrange_mountain

#### slot arrange_s2
answer: arrange_rock

#### slot arrange_s3
answer: arrange_grains

#### slot arrange_s4
answer: arrange_crystal

#### slot arrange_s5
answer: arrange_pattern

#### card arrange_mountain
label.en: A granite mountain
label.vi: Một ngọn núi đá hoa cương
image.brief: [hình vẽ] Giấy cắt style E (SK-104), thẻ vuông nền trời xanh nhạt: một mái núi đá hoa cương xám nhạt tròn trịa, vách dựng đứng một bên (dáng gợi Half Dome, Yosemite), chân núi rừng thông xanh sẫm. Năm thẻ cùng khung vuông, mỗi thẻ một vật ở giữa, cỡ vật gần bằng nhau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): granite dome mountain Half Dome
image.alt.en: A rounded grey granite mountain above pine trees
image.alt.vi: Ngọn núi đá hoa cương xám tròn trên rừng thông

#### card arrange_pattern
label.en: Tiny bits in a repeating pattern
label.vi: Những mẩu nhỏ xíu xếp theo khuôn lặp lại
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung vuông, nền kem: lưới hạt tròn hai màu xếp thẳng hàng (mẫu `crystalZoom`, như ô tròn `read_p3`, vẽ lại cho thẻ vuông, đổi màu hạt sang hai tông xám ngọc và kem cho thạch anh); mảnh kính lúp tròn mờ ở góc. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): crystal lattice particles pattern
image.alt.en: Tiny round particles in neat, repeating rows
image.alt.vi: Những hạt tròn nhỏ xếp thành hàng đều đặn
feedback.en: The bits are the tiniest part. They sit inside a crystal.
feedback.vi: Các mẩu nhỏ là phần nhỏ nhất. Chúng nằm bên trong một tinh thể.

#### card arrange_grains
label.en: Grains of different minerals
label.vi: Những hạt khoáng vật khác nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung vuông: mặt đá phóng to kín thẻ, ghép từ những mảnh góc cạnh hồng, trắng, xám trong, đen; mảnh kính lúp tròn mờ ở góc. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): granite mineral grains magnified illustration
image.alt.en: Pink, white, grey and black grains fitted together
image.alt.vi: Hạt hồng, trắng, xám và đen ghép khít nhau
feedback.en: Looking closely at a piece of rock shows its mineral grains.
feedback.vi: Nhìn kỹ một mẩu đá, em thấy các hạt khoáng vật của nó.

#### card arrange_rock
label.en: A piece of granite
label.vi: Một mẩu đá hoa cương
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung vuông: một hòn đá hoa cương cỡ nắm tay, lốm đốm hồng, trắng, đen, đặt giữa thẻ; mảnh kính lúp tròn mờ ở góc. Không tay, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): granite rock sample speckled
image.alt.en: A speckled lump of granite
image.alt.vi: Một hòn đá hoa cương lốm đốm
feedback.en: A mountain is built of rock. A piece of it comes next.
feedback.vi: Ngọn núi được làm bằng đá. Một mẩu đá của nó ở ngay tầng dưới.

#### card arrange_crystal
label.en: One mineral grain: a crystal
label.vi: Một hạt khoáng vật: một tinh thể
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung vuông: một tinh thể thạch anh xám trong, sáu mặt, đầu nhọn, mặt phẳng, cạnh thẳng; mảnh kính lúp tròn mờ ở góc. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): single quartz crystal illustration
image.alt.en: One clear, pointed crystal with flat faces
image.alt.vi: Một tinh thể trong, đầu nhọn, có mặt phẳng
feedback.en: Each mineral grain is a crystal. Pick one grain to zoom in.
feedback.vi: Mỗi hạt khoáng vật là một tinh thể. Em chọn một hạt để phóng to.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói tầng trên của thẻ là gì, không nói tầng số mấy. `prompt` mười hai từ (hai câu), `start` mười hai từ (hai câu), `done` mười một từ; `feedback` dài nhất mười một từ.
> [CẦN KIỂM] "Mỗi hạt khoáng vật là một tinh thể" đúng với đá mác-ma hạt thô như đá hoa cương (mỗi hạt thường là một tinh thể, mép bị hạt bên cạnh chặn nên không có mặt phẳng đẹp). Thẻ `arrange_crystal` vẽ tinh thể có mặt phẳng là đơn giản hoá; người duyệt xem.

## Quiz

> Hình tư duy: layer (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `single_choice` bốn lựa chọn (q1, q5), `fill_blank_bank` (q2, câu Từ mới), `multi_choice` (q3, bốn lựa chọn, **một** đáp án đúng), `true_false` (q4; q6 lời Na). Một câu misconception: q6 `crystals_only_gems` (thêm vào `_topic.md`).
> Dãy format sc · fbb · mc · tf · sc · tf, khác bài 5 (fbb · tf · os · mc · sc · tf) và bài 7 (tf · fbb · mc · sc · sc · tf).
> Câu q5 (DOK 3) "chọn lý do đúng nhất": tinh thể to bằng móng tay thì đá nguội ở đâu. Kiểu hình: q1, q2, q3 toàn ảnh chụp; q4 một hình giấy cắt; q5 toàn giấy cắt; q6 một ảnh chụp.

### q1
id: 6908ace3-3384-4fd9-b017-b0ce071fb46c
format: single_choice
version: 1
dok: 1
prompt.en: What are most rocks made of?
prompt.vi: Phần lớn các loại đá được tạo nên từ gì?
image.brief: Dùng lại hình `arrange_rock`.
image.alt.en: A speckled lump of granite
image.alt.vi: Một hòn đá hoa cương lốm đốm
hint.en: Think about the speckled grains you see in granite.
hint.vi: Em nghĩ tới những hạt lốm đốm em thấy trong đá hoa cương.
explanation_correct.en: Yes. Each grain in a rock is a mineral, so rocks are mixes of minerals.
explanation_correct.vi: Đúng rồi. Mỗi hạt trong đá là một khoáng vật, nên đá là hỗn hợp khoáng vật.
explanation_wrong.en: Rocks are made of minerals, like the grains in granite.
explanation_wrong.vi: Đá được tạo nên từ khoáng vật, như những hạt trong đá hoa cương.
> Soát K10: dựa trên đoạn một. Bốn lựa chọn ảnh chụp (nền gần trơn; ảnh đất nằm trên cỏ). Hình câu hỏi app ẩn.

#### option q1_minerals
correct: true
label.en: Minerals
label.vi: Khoáng vật
image.brief: [ảnh] Hình ghép ba dải ảnh mẫu khoáng vật (James St. John, CC BY 2.0, credit từng phần): thạch anh trong, fen-spát kali hồng cam, mi-ca đen bóng thành lá mỏng. Không chữ, không nhãn, không thước. Khung dọc 4:5. Từ khoá tìm ảnh (EN): quartz feldspar mica mineral specimens
image.alt.en: Pieces of clear, pink and shiny black minerals
image.alt.vi: Những mẩu khoáng vật trong, hồng và đen bóng

#### option q1_soil
correct: false
feedback.en: Soil comes from rock that broke down. Rock itself is made of minerals.
feedback.vi: Đất sinh ra từ đá bị vỡ vụn. Còn đá thì được tạo nên từ khoáng vật.
label.en: Soil
label.vi: Đất
image.brief: [ảnh] Một nắm đất nâu tơi xốp nằm trên cỏ, không tay, không chậu, không chữ. Ảnh USDA, phạm vi công cộng. Từ khoá tìm ảnh (EN): handful of brown soil USDA
image.alt.en: A small pile of brown soil on grass
image.alt.vi: Một nhúm đất nâu nằm trên cỏ

#### option q1_wood
correct: false
feedback.en: Wood comes from trees. Rocks are not made of wood.
feedback.vi: Gỗ có từ cây. Đá không làm bằng gỗ.
label.en: Wood
label.vi: Gỗ
image.brief: [ảnh] Một khúc gỗ cắt ngang thấy rõ vân tròn, trên nền trơn sáng; không chữ. Ảnh CC0. Từ khoá tìm ảnh (EN): wood log cross section rings
image.alt.en: A cut log showing its rings
image.alt.vi: Khúc gỗ cắt ngang thấy vòng vân
> Phản hồi không nói "đá không làm từ thứ gì từng sống", vì có đá hình thành từ vỏ sinh vật (đá phấn) hay xác thực vật (than đá).

#### option q1_plastic
correct: false
feedback.en: Plastic is made by people. Rocks form in nature.
feedback.vi: Nhựa do con người làm ra. Đá hình thành trong tự nhiên.
label.en: Plastic beads
label.vi: Những hạt nhựa
image.brief: [ảnh] Một nắm hạt nhựa nhiều màu trên nền trơn sáng, không chữ, không bao bì. Ảnh CC0. Từ khoá tìm ảnh (EN): colourful plastic pellets white background
image.alt.en: A handful of colourful plastic beads
image.alt.vi: Một nắm hạt nhựa nhiều màu

### q2
id: bb3c2cf4-7d10-4f86-91a9-a30a36ed20a4
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A salt cube, zoomed in to particles in neat rows
image.alt.vi: Hạt muối khối vuông, phóng to thấy các hạt nhỏ xếp hàng
sentence.en: Inside a {1}, tiny bits line up in a pattern that repeats.
sentence.vi: Bên trong một {1}, những mẩu rất nhỏ xếp hàng theo một khuôn lặp lại.
answers: q2_crystal
hint.en: Think about what gives salt grains their cube shape.
hint.vi: Em nghĩ xem điều gì làm hạt muối có hình khối vuông.
explanation_correct.en: Yes. A crystal's tiny bits repeat in a pattern, so it has flat faces.
explanation_correct.vi: Đúng rồi. Các mẩu nhỏ trong tinh thể lặp lại theo khuôn, nên nó có mặt phẳng.
explanation_wrong.en: The word is crystal. Its tiny bits repeat in a neat pattern.
explanation_wrong.vi: Từ cần điền là tinh thể. Các mẩu nhỏ bên trong nó lặp lại theo một khuôn gọn gàng.
> Soát K10: dựa trên đoạn ba. Đây là câu "định nghĩa → tên" duy nhất của Quiz (K11). Câu Từ mới (SK-047), DOK 2: ô trống là từ core `crystal`; bé chọn từ hợp với khuôn bên trong, không chỉ nhận mặt chữ. Câu không chứa gốc từ. Bốn thẻ danh từ số ít bắt đầu bằng phụ âm, cùng là ảnh chụp trên nền trơn. Hình câu hỏi app ẩn.

#### bank q2_crystal
label.en: crystal
label.vi: tinh thể
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A cluster of clear, pointed quartz crystals
image.alt.vi: Một cụm tinh thể thạch anh trong suốt, đầu nhọn

#### bank q2_fossil
label.en: fossil
label.vi: hoá thạch
feedback.en: A fossil is a trace of a living thing kept in rock.
feedback.vi: Hoá thạch là dấu vết sinh vật được giữ lại trong đá.
image.brief: [ảnh] Một hoá thạch cúc đá (ammonite) vỏ xoắn trên nền trơn; không chữ, không nhãn bảo tàng. Ảnh CC0 hay PD; khác ảnh cúc đá của Discoverer. Từ khoá tìm ảnh (EN): ammonite fossil specimen plain background
image.alt.en: A spiral shell fossil in rock
image.alt.vi: Hoá thạch vỏ xoắn trong đá

#### bank q2_pebble
label.en: pebble
label.vi: hòn cuội
feedback.en: A pebble is a small, rounded stone. Its shape comes from rolling in water.
feedback.vi: Hòn cuội là viên đá nhỏ tròn nhẵn. Hình dạng của nó do lăn trong nước mà có.
image.brief: [ảnh] Một hòn cuội xám tròn nhẵn trên nền trơn sáng; không chữ. Ảnh CC0; khác ảnh hòn cuội của Discoverer. Từ khoá tìm ảnh (EN): single smooth grey pebble white background
image.alt.en: A smooth, rounded grey pebble
image.alt.vi: Một hòn cuội xám tròn nhẵn

#### bank q2_bubble
label.en: bubble
label.vi: bong bóng
feedback.en: A bubble is air inside a thin skin of liquid. It is not a crystal.
feedback.vi: Bong bóng là không khí bọc trong một lớp chất lỏng mỏng. Nó không phải tinh thể.
image.brief: [ảnh] Một bong bóng xà phòng óng ánh trên nền tối trơn; không tay, không người, không chữ. Ảnh CC0. Từ khoá tìm ảnh (EN): single soap bubble dark background
image.alt.en: A shiny soap bubble
image.alt.vi: Một bong bóng xà phòng óng ánh

### q3
id: 20a7bd61-5258-4451-adf3-5a6db6101a86
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these is a mineral?
prompt.vi: Thứ nào trong số này là một khoáng vật?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
> version giữ 1 (SK-167): chỉ đổi `instruction` (câu có một đáp án đúng, không báo trước số đáp án); lựa chọn, đáp án, điều hỏi giữ nguyên.
image.brief: Dùng lại hình `arrange_grains`.
image.alt.en: Pink, white, grey and black grains fitted together
image.alt.vi: Hạt hồng, trắng, xám và đen ghép khít nhau
hint.en: Think about which of these is found in nature, not made in a factory.
hint.vi: Em nghĩ xem thứ nào có sẵn trong tự nhiên, không phải do nhà máy làm ra.
explanation_correct.en: Yes. Table salt is a mineral. The others were made by people or trees.
explanation_correct.vi: Đúng rồi. Muối ăn là khoáng vật. Mấy thứ kia do con người hay cây làm ra.
explanation_wrong.en: Only salt is a mineral. People make glass and plastic, and trees grow wood.
explanation_wrong.vi: Chỉ có muối là khoáng vật. Con người làm ra thuỷ tinh và nhựa, còn gỗ do cây mọc ra.
> Soát K10: dựa trên đoạn hai (muối ăn là khoáng vật) và đoạn một (chất rắn tự nhiên). SK-136: bỏ tên ha-lít (K14), gợi ý đổi từ định nghĩa sang cảnh quen (K12). DOK 2: áp định nghĩa ở đoạn một, hai, ba vào đồ quen. `multi_choice` bốn lựa chọn, **một** đáp án đúng (`_topic.md`): bé phải xét từng lựa chọn, không biết trước số đúng. Bốn lựa chọn ảnh chụp trên nền trơn sáng. Hình câu hỏi app ẩn.

#### option q3_salt
correct: true
label.en: Grains of salt
label.vi: Những hạt muối
image.brief: [ảnh] Chép nguyên ảnh `crystal` của Discoverer bài `dai-duong/vi-sao-nuoc-bien-man`, giữ credit: hạt muối hình khối lập phương chụp rất gần. Từ khoá tìm ảnh (EN): salt crystals macro cubes
image.alt.en: Tiny salt crystals shaped like cubes
image.alt.vi: Những tinh thể muối nhỏ hình khối vuông

#### option q3_glass
correct: false
feedback.en: Glass is made by people. It is not found in nature.
feedback.vi: Thuỷ tinh do con người làm ra. Nó không có sẵn trong tự nhiên.
label.en: A glass marble
label.vi: Một viên bi thuỷ tinh
image.brief: [ảnh] Một viên bi thuỷ tinh trong có vân màu, trên nền trơn sáng; không chữ. Ảnh CC0. Từ khoá tìm ảnh (EN): glass marble white background
image.alt.en: A clear glass marble with a coloured swirl
image.alt.vi: Viên bi thuỷ tinh trong có vân màu

#### option q3_plastic
correct: false
feedback.en: Plastic is made by people. Minerals form in nature.
feedback.vi: Nhựa do con người làm ra. Khoáng vật hình thành trong tự nhiên.
label.en: Plastic beads
label.vi: Những hạt cườm nhựa
image.brief: [ảnh] Một nhúm hạt cườm nhựa hình ống nhỏ, nhiều màu (Aney, CC BY 2.5); không chữ. Không có ảnh CC0/PD/CC BY nào chụp một hạt nhựa đỏ nhiều mặt. Khác ảnh `q1_plastic` (hai câu khác nhau, không cùng lượt hiện kề). Từ khoá tìm ảnh (EN): plastic beads colourful pile
image.alt.en: A pile of small, colourful plastic beads
image.alt.vi: Một nhúm hạt cườm nhựa nhỏ nhiều màu
> Đổi 03/12 theo ảnh đã chọn: bỏ ý "hạt đỏ nhiều mặt giống tinh thể"; câu vẫn giữ một đáp án đúng (muối), nhựa là đồ người làm. Nhãn đổi số nhiều cho khớp "Grains of salt".

#### option q3_wood
correct: false
feedback.en: Wood comes from a living tree, so it is not a mineral.
feedback.vi: Gỗ có từ cây sống, nên nó không phải khoáng vật.
label.en: A wooden button
label.vi: Một chiếc cúc gỗ
image.brief: [ảnh] Một chiếc cúc áo bằng gỗ có bốn lỗ, trên nền trơn sáng; không chữ. Ảnh CC0. Từ khoá tìm ảnh (EN): wooden button white background
image.alt.en: A round wooden button with four holes
image.alt.vi: Chiếc cúc gỗ tròn có bốn lỗ

### q4
id: 290fb3e0-d115-40b9-be38-fb44ee55c31e
format: true_false
version: 1
dok: 2
prompt.en: Lava that cools fast at the surface grows big crystals.
prompt.vi: Dung nham nguội nhanh trên mặt đất tạo ra tinh thể lớn.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A volcano: big crystals deep down, tiny ones on top
image.alt.vi: Núi lửa: tinh thể lớn ở dưới sâu, tinh thể nhỏ ở trên
answer: false
hint.en: Think about how much time the bits have to join on.
hint.vi: Em nghĩ xem các mẩu nhỏ có bao nhiêu thời gian để gắn vào.
explanation_correct.en: Right. Fast cooling leaves no time to grow, so the crystals stay tiny.
explanation_correct.vi: Đúng vậy. Nguội nhanh thì không có thời gian lớn lên, nên tinh thể vẫn nhỏ xíu.
explanation_wrong.en: It is false. Fast cooling gives no time, so crystals stay tiny, as in basalt.
explanation_wrong.vi: Câu này sai. Nguội nhanh không cho thời gian, nên tinh thể nhỏ xíu, như trong đá ba-dan.
feedback_true.en: Big crystals need time. Fast-cooling lava gives them very little.
feedback_true.vi: Tinh thể lớn cần thời gian. Dung nham nguội nhanh cho chúng rất ít thời gian.
> Soát K10: dựa trên đoạn bốn (và đoạn năm "lots of time"). DOK 2: áp đoạn bốn. Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn), mười hai từ. Hình câu hỏi hiện (dạng `true_false`), là sơ đồ cả hai nơi nguội, không chỉ trỏ đáp án.

### q5
id: 62110e55-a532-4622-a781-e52607839cfd
format: single_choice
version: 1
dok: 3
prompt.en: A rock has crystals as big as your thumbnail. Where did it most likely form?
prompt.vi: Một hòn đá có tinh thể to bằng móng tay cái. Nhiều khả năng nó hình thành ở đâu?
image.brief: Dùng lại hình `read_think_big`.
image.alt.en: Rock made of a few big crystals
image.alt.vi: Đá gồm vài tinh thể lớn
hint.en: Think about how much time big crystals need to grow.
hint.vi: Em nghĩ xem tinh thể lớn cần bao nhiêu thời gian để lớn lên.
explanation_correct.en: Yes. Deep underground, magma cools slowly, so crystals have time to grow.
explanation_correct.vi: Đúng rồi. Sâu dưới lòng đất, mác-ma nguội chậm, nên tinh thể có thời gian lớn lên.
explanation_wrong.en: Big crystals need lots of time, so the rock cooled slowly, deep down.
explanation_wrong.vi: Tinh thể lớn cần nhiều thời gian, nên đá nguội chậm, ở sâu dưới đất.
> Soát K10: dựa trên đoạn bốn, năm. DOK 3 "chọn lý do đúng nhất": suy ngược từ cỡ tinh thể ra nơi hình thành (đoạn bốn). Lựa chọn sai: hai nơi nguội nhanh (sườn núi lửa, dung nham chảy xuống biển) và một nơi không có đá nóng chảy (lớp bùn: đá trầm tích, nối bài 7). Bốn lựa chọn giấy cắt khung dọc 4:5 cùng mặt cắt núi lửa và hồ, một ngôi sao vàng nhỏ đánh dấu nơi. Hình câu hỏi app ẩn.

#### option q5_deep
correct: true
label.en: Deep underground, cooling slowly
label.vi: Sâu dưới lòng đất, nguội chậm
image.brief: [hình vẽ] Giấy cắt style E (SK-104), mẫu `crystalSites` khung dọc 4:5: mặt cắt một ngọn núi lửa ở giữa, biển xanh ở chân núi bên phải, một hồ nhỏ có lớp bùn ở chân núi bên trái; bể mác-ma cam đỏ sâu dưới núi. Ngôi sao vàng nhỏ đặt **cạnh bể mác-ma sâu**. Bốn lựa chọn cùng cảnh, chỉ khác chỗ ngôi sao. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): magma chamber deep underground volcano cross section
image.alt.en: A star beside the deep pool of magma
image.alt.vi: Ngôi sao cạnh bể mác-ma ở dưới sâu

#### option q5_slope
correct: false
feedback.en: Lava on a volcano's slope cools fast, so its crystals stay tiny.
feedback.vi: Dung nham trên sườn núi lửa nguội nhanh, nên tinh thể vẫn nhỏ xíu.
label.en: On a volcano's slope, cooling fast
label.vi: Trên sườn núi lửa, nguội nhanh
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng cảnh `crystalSites`: ngôi sao vàng đặt trên dòng dung nham ở sườn núi lửa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): lava flow on volcano slope cross section
image.alt.en: A star on lava running down the volcano
image.alt.vi: Ngôi sao trên dòng dung nham chảy xuống sườn núi

#### option q5_sea
correct: false
feedback.en: Lava meeting the sea cools in moments. That makes glass or tiny crystals.
feedback.vi: Dung nham gặp nước biển nguội trong chốc lát. Như thế chỉ thành thuỷ tinh hay tinh thể nhỏ xíu.
label.en: In lava that ran into the sea
label.vi: Trong dung nham chảy xuống biển
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng cảnh: ngôi sao vàng đặt ở chỗ dòng dung nham chạm mặt biển, có vài cuộn hơi nước trắng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): lava entering sea steam cross section
image.alt.en: A star where lava meets the sea
image.alt.vi: Ngôi sao ở chỗ dung nham gặp biển

#### option q5_mud
correct: false
feedback.en: Mud layers never melted, so they did not grow crystals like these.
feedback.vi: Lớp bùn chưa từng nóng chảy, nên không tạo ra những tinh thể như thế này.
label.en: In mud layers on a lake bed
label.vi: Trong lớp bùn dưới đáy hồ
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng cảnh: ngôi sao vàng đặt trong lớp bùn nâu xếp tầng dưới đáy hồ nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mud layers lake bed cross section
image.alt.en: A star in the mud layers under a lake
image.alt.vi: Ngôi sao trong lớp bùn dưới đáy hồ
> [CẦN KIỂM] Đơn giản hoá: đá trầm tích có thể chứa tinh thể nhỏ kết từ nước (muối, thạch cao), và tinh thể lớn cũng có thể kết trong hốc từ nước (đoạn năm). Phản hồi `q5_mud` nói "like these" (tinh thể to của đá nóng chảy nguội chậm). Người duyệt xem.

### q6
id: 514100b3-363d-40e2-8195-6dec1e6443bc
format: true_false
version: 2
dok: 3
misconception: crystals_only_gems
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The pink, white and black specks in granite are crystals.
statement.vi: Những đốm hồng, trắng và đen trong đá hoa cương là tinh thể.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: Dùng lại hình `read_p1`.
image.alt.en: Close-up of granite with pink, white and black grains
image.alt.vi: Đá hoa cương chụp gần, có hạt hồng, trắng và đen
hint.en: Think about how granite's little grains formed.
hint.vi: Em nghĩ xem các hạt nhỏ trong đá hoa cương hình thành ra sao.
explanation_correct.en: Granite's specks are mineral grains that grew as crystals in cooling magma.
explanation_correct.vi: Các đốm trong đá hoa cương là hạt khoáng vật, lớn thành tinh thể khi mác-ma nguội.
explanation_wrong.en: It is true. Each speck is a crystal, even if it looks dull.
explanation_wrong.vi: Câu này đúng. Mỗi đốm là một tinh thể, dù trông xỉn màu.
feedback_false.en: Crystals are not just shiny gems. The grains in granite are crystals.
feedback_false.vi: Tinh thể không phải chỉ là đá quý lấp lánh. Hạt trong đá hoa cương cũng là tinh thể.
> Soát K10: dựa trên đoạn một, ba ("Most mineral grains are built this way. We call them crystals."). DOK 3: kiểm tra lời Na. SK-192 (22/12): Na nói đúng; bé còn nghĩ tinh thể là đá quý (ý sai `crystals_only_gems`) phải cãi lại. `explanation_correct` đứng một mình (thẻ ôn). Hình câu hỏi là đá hoa cương, một hòn đá bình thường.
> [CẦN KIỂM] Đá hoa cương kết tinh hoàn toàn: các hạt hồng (fen-spát), trắng hay xám (thạch anh, fen-spát), đen (mi-ca, hoóc-blen) đều là tinh thể. Lời Na nói riêng về đá hoa cương trong hình nên không cần "can". Nguồn (chưa mở): USGS, "What is granite?".

## Câu hỏi mở

> Soát K10: dựa trên đoạn bốn, năm. Câu "Vì sao…" (DOK 3): nối đoạn bốn (tốc độ nguội) với đoạn bốn, năm (tinh thể lớn dần khi mẩu nhỏ gắn vào, cần nhiều thời gian). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: a3f829ed-9aae-4c65-80a6-0bb930a73a80
type: open_response
version: 1
dok: 3
prompt.en: Granite and basalt both formed from melted rock. Why do they look so different?
prompt.vi: Đá hoa cương và đá ba-dan đều hình thành từ đá nóng chảy. Vì sao trông chúng khác nhau vậy?
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang hai khung tròn cạnh nhau trên nền kem: khung trái là mặt đá hoa cương hạt lớn hồng, trắng, đen; khung phải là mặt đá ba-dan xám sẫm hạt rất mịn. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): granite and basalt texture comparison
image.alt.en: Coarse speckled granite beside smooth dark basalt
image.alt.vi: Đá hoa cương hạt to bên đá ba-dan sẫm mịn
hints.1.en: Think about where each one cooled.
hints.1.vi: Em nghĩ xem mỗi loại nguội đi ở đâu.
hints.2.en: Think about how long the crystals had to grow.
hints.2.vi: Em nghĩ xem tinh thể có bao lâu để lớn lên.
sample.en: Granite cooled slowly, deep underground, so its crystals had time to grow big. Basalt cooled fast at the surface, so its crystals stayed tiny.
sample.vi: Đá hoa cương nguội chậm ở sâu dưới lòng đất, nên tinh thể có thời gian lớn lên. Đá ba-dan nguội nhanh trên mặt đất, nên tinh thể vẫn nhỏ xíu.
> Câu hỏi mười bốn từ (hai câu, tám và sáu); câu mẫu hai mươi lăm từ (giới hạn bốn mươi). Đơn giản hoá thành phần như ghi ở đoạn bốn.

#### point open_granite
text.en: Granite: slow, deep down
text.vi: Hoa cương: nguội chậm, dưới sâu

#### point open_basalt
text.en: Basalt: fast, at the surface
text.vi: Ba-dan: nguội nhanh, trên mặt

#### point open_time
text.en: Time lets crystals grow
text.vi: Có thời gian, tinh thể lớn lên

## Từ vựng

> Bốn từ core (mineral, crystal, geode, quartz; vòng 2 08/12 khôi phục `quartz`). SK-136: bỏ `particle` (thành "tiny bits" chữ thường). Cả ba in đậm một lần ở phần Đọc: `**minerals**` (đoạn một), `**crystals**` (đoạn ba), `**geode**` (đoạn năm). `mineral` là core ở bài Mohs của Discoverer (đã lưu kho) và `extra` ở Discoverer *Đá và đất* bài 7 ("chất khoáng"); ở đây nâng core có chủ ý với nghĩa địa chất "khoáng vật".

### mineral
id: 5a72cc7f-faf1-4142-8c41-59a5748119b7
tier: core
term.en: mineral
term.vi: khoáng vật
example.en: Quartz is a mineral found in many rocks.
example.vi: Thạch anh là một khoáng vật có trong nhiều loại đá.
image.brief: [ảnh] Hình ghép khung 4:3 cùng ba ảnh mẫu khoáng vật của `q1_minerals` (thạch anh trong, fen-spát kali hồng cam, mi-ca đen bóng; James St. John, CC BY 2.0). Dùng lại thẳng bản 4:5 thì lệch khung quá ngưỡng.
image.alt.en: Pieces of clear, pink and shiny black minerals
image.alt.vi: Những mẩu khoáng vật trong, hồng và đen bóng

### crystal
id: 540c3e9c-4365-45da-b3ac-656b81ba951a
tier: core
term.en: crystal
term.vi: tinh thể
example.en: A crystal has flat faces and straight edges.
example.vi: Tinh thể có mặt phẳng và cạnh thẳng.
image.brief: Dùng lại hình `arrange_crystal`.
image.alt.en: One clear, pointed crystal with flat faces
image.alt.vi: Một tinh thể trong, đầu nhọn, có mặt phẳng

### geode
id: bf188d62-9cb7-4b79-8eaf-814c00364505
tier: core
term.en: geode
term.vi: hốc tinh thể
example.en: A geode is hollow, with crystals sparkling inside.
example.vi: Hốc tinh thể rỗng ruột, có tinh thể lấp lánh bên trong.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: A rock split open, lined with purple crystals
image.alt.vi: Hòn đá bổ đôi, lót đầy tinh thể tím
> Câu ví dụ không bảo bé bổ hay đập đá (luật ticket: không đập đá bằng búa).

### quartz
id: 56731be6-4eb8-42a1-9a5e-0a284351914b
tier: core
term.en: quartz
term.vi: thạch anh
example.en: Quartz is clear, with flat faces and a pointed top.
example.vi: Thạch anh trong suốt, có mặt phẳng và đầu nhọn.
image.brief: Dùng lại hình `read_p2` (cụm thạch anh trong suốt; khung 4:3, designer gắn lại khoá `vocab.quartz`).
image.alt.en: A cluster of clear, pointed quartz crystals
image.alt.vi: Một cụm tinh thể thạch anh trong suốt, đầu nhọn
> SK-136 vòng 2 (08/12, pm): khôi phục `quartz` làm từ thứ tư (schema đòi ≥ 4), giữ `id` cũ lấy từ ticket (dev pha A/content-editor F vòng 1). In đậm một lần ở đoạn hai, sau lời tả "clear, pointed stone".

## Thưởng

### naica_crystals
id: eb9e5f68-6d62-4383-af56-8610f58fcc82
set: moving_earth
rarity: common
name.en: The Cave of Crystals
name.vi: Hang Tinh thể
tag.en: Giant crystals deep under a desert
tag.vi: Những tinh thể khổng lồ sâu dưới sa mạc
fact.en: Some crystals in this cave are longer than a bus!
fact.vi: Có những tinh thể trong hang này dài hơn cả một chiếc xe buýt!
image.brief: [ảnh] Hang Tinh thể ở mỏ Naica (Mê-hi-cô): những cột tinh thể thạch cao trắng sữa khổng lồ bắc chéo trong hang. Ảnh Alexander Van Driessche (Commons CC BY 3.0), cắt vuông phần bên trái để bỏ người; không người, không chữ. Từ khoá tìm ảnh (EN): Naica Cave of the Crystals giant selenite
image.alt.en: Huge milky-white crystals crossing a dark cave
image.alt.vi: Những tinh thể trắng sữa khổng lồ bắc chéo trong hang tối
> [CẦN KIỂM] (1) Tinh thể thạch cao (selenit) lớn nhất ở Naica dài khoảng mười hai mét. (2) Chúng lớn lên rất chậm trong nước khoáng ấm suốt hàng trăm nghìn năm; hang rất nóng, không mở cho khách. Nguồn (chưa mở): Van Driessche và cộng sự (2011), "The role and implications of bassanite…", Geology; National Geographic, "Cave of Crystals". Xe buýt thường dài khoảng mười hai mét: "longer than a bus" nói cho tinh thể dài nhất. `fact` không trùng `fact` đoạn bốn. Tên VI "Hang Tinh thể"; người duyệt chốt. Bộ thẻ `moving_earth` như bài 5 (người soạn `_topic.md` chốt).

## Ghi chú cho hoạ sĩ

- **Ảnh thật mới:** `read_p1` (đá hoa cương chụp gần), `read_p2` (cụm thạch anh), `read_p5` (hốc tinh thể tím bổ đôi), `q1_minerals` (mẫu khoáng vật; hình ghép được nếu cần), `q1_soil`, `q1_wood`, `q1_plastic`, `q2_fossil`, `q2_pebble`, `q2_bubble`, `q3_glass`, `q3_plastic`, `q3_wood`, thẻ thưởng (Naica). Chép nguyên từ Discoverer (giữ credit): bốn lựa chọn w2 (`tray_dark_rock` *Núi lửa*, `tray_sandstone` *Nhìn kỹ các loại đá*, `marble`, `chalk` *Đá nào cứng hơn*), `q3_salt` (`crystal` *Vì sao nước biển mặn*).
- **Không ảnh đá quý bán hàng:** không trang sức, bảng giá, cửa hàng; mẫu khoáng vật trên nền trơn như ảnh bảo tàng.
- **Mẫu giấy cắt chung:**
  - `crystalZoom`: ô tròn phóng to (viền bằng mép giấy dày hơn, không nét) nối với vật bằng dải giấy kem mờ hình nêm; bên trong là lưới hạt tròn hai màu xếp thẳng hàng. Dùng cho `read_p3`, `read_p4` (hai ô), thẻ `arrange_pattern`.
  - `crystalSites`: mặt cắt núi lửa, bể mác-ma, dòng dung nham, biển, hồ có lớp bùn; ngôi sao vàng nhỏ đánh dấu nơi. Dùng cho bốn lựa chọn q5 (khung dọc 4:5).
  - Mặt đá ba kiểu (hạt to, hạt mịn, thuỷ tinh đen bóng) dùng chung cho ba `think`, hai khung tròn ở câu hỏi mở; bảng màu khoáng vật: hồng fen-spát, trắng, xám trong thạch anh, đen mi-ca.
- **Chơi `stack`:** năm thẻ vuông giấy cắt cùng nền, vật cỡ gần bằng nhau; từ thẻ `arrange_rock` trở đi có cùng một mảnh kính lúp tròn mờ ở góc (không lộ thứ tự). Núi ở thẻ đầu vẽ dáng gợi Half Dome, không cần giống hệt.
- **Đã chọn ảnh (designer 03/12), khác brief cũ:** `read_p2` nền xám nhạt; `q1_minerals` và `vocab.mineral` là hai hình ghép ba ảnh (4:5 và 4:3); `q1_soil` đất trên cỏ; `q3_plastic` là nhúm hạt cườm ống nhiều màu (chữ q3 đã đổi theo); thẻ thưởng Naica cắt bỏ người. Chép thêm từ Discoverer: `q1_wood` ← `tray_log`, `q3_glass` ← `tray_glass_marble`, `q3_wood` ← `q2_button`.
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng khung tròn; bốn lựa chọn q1 cùng kiểu ảnh mẫu vật chụp gần; bốn thẻ q2 cùng nền trơn; bốn lựa chọn q3 cùng kiểu ảnh đồ vật chụp gần; bốn lựa chọn q5 cùng cảnh `crystalSites`, chỉ khác chỗ ngôi sao.
- **Số hình cần làm:** ảnh thật mới mười bốn (kể trên); chép nguyên từ Discoverer năm; hình vẽ giấy cắt mới mười lăm (`read_p3`, `read_p4`, ba `think`, năm thẻ Chơi, nền Chơi, bốn lựa chọn q5, hình câu hỏi mở) — mười sáu nếu thẻ thưởng phải vẽ.
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q6 (hiện) | 2 |
| `read_p2` | đoạn hai, thẻ `q2_crystal` (hiện) | 2 (SK-136: bỏ từ `quartz`) |
| `read_p3` | đoạn ba, hình câu q2 (ẩn) | 2 |
| `read_p4` | đoạn bốn, hình câu w2 (ẩn), hình câu q4 (hiện) | 3 |
| `read_p5` | đoạn năm, từ `geode` | 2 |
| `read_think_big` | Dừng lại nghĩ, hình câu q5 (ẩn) | 2 |
| `arrange_rock` | thẻ Chơi, hình câu q1 (ẩn) | 2 |
| `arrange_grains` | thẻ Chơi, hình câu q3 (ẩn) | 2 |
| `arrange_crystal` | thẻ Chơi, từ `crystal` | 2 |
| `arrange_pattern` | thẻ Chơi | 1 (SK-136: bỏ từ `particle`) |
| `q1_minerals` | lựa chọn q1 (từ `mineral` là hình ghép riêng 4:3, cùng ba ảnh) | 1 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: `read_p2` bài 5 (w1), bốn lựa chọn w2, bốn lựa chọn q1, bốn thẻ q2, bốn lựa chọn q3, `read_p4` (q4), bốn lựa chọn q5, `read_p1` (q6). Không ảnh nào hiện hai lần. Hình câu hỏi w2 (`read_p4`, ẩn) và q4 (`read_p4`, hiện): chỉ hiện một lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` (w1, ôn `trai-dat-chuyen-dong/dut-gay-va-dong-dat`), `single_choice` (w2, ôn `da-va-dat/da-sinh-ra-the-nao`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn bốn, ba từ in đậm: `**minerals**`, `**crystals**`, `**geode**`), `word_list` (ba core; SK-136 bỏ `particle`, `quartz`). Chơi: `arrange_board` `stack` (năm tầng, `fixed: arrange_s1`, bốn thẻ bé đặt, có `background_image`). Không thí nghiệm. Quiz: `single_choice` ×2, `fill_blank_bank` (bốn thẻ), `multi_choice` (bốn lựa chọn, một đúng), `true_false` ×2 (q6 lời Na). DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `naica_crystals` (`common`, bộ `moving_earth` đề xuất).
- **Thứ tự bài:** `order: 6` theo quyết định pm 03/12 (đổi chỗ với *Chu trình đá*); dev đổi `syllabus.json` (bài 6 *Minerals and crystals*, bài 7 *The rock cycle*).
- **Tham chiếu:** `misconception: crystals_only_gems` (q6) → `_topic.md` (thêm 03/12, `id` trống). Ảnh mượn trỏ bài 5 chủ đề này; chép nguyên từ Discoverer *Núi lửa*, *Nhìn kỹ các loại đá*, *Đá nào cứng hơn*, *Vì sao nước biển mặn*.
- **Số từ (đếm tay, máy đếm lại; SK-136):** năm đoạn 36 · 28 · 46 · 39 · 38 = 187; câu Dừng lại nghĩ mười bốn (hai câu); câu hỏi mở 14; câu mẫu 25; ý dài nhất mười. Câu EN đoạn đọc dài nhất mười hai từ; `explanation`, `hint`, `feedback` mỗi câu ≤ mười ba từ.
- **An toàn (tự rà):** không thí nghiệm (không nuôi tinh thể vì cần nước nóng; không đập hốc tinh thể). Không câu nào bảo bé bổ, đập đá hay nếm muối.
- **Giọng đọc:** VI không chữ số; nghe thử "khoáng vật", "tinh thể", "thạch anh", "ha-lít", "than chì", "mác-ma", "ba-dan", "đá vỏ chai", "hốc tinh thể", "fen-spát" (chỉ ở ghi chú). EN nghe thử "quartz", "geode", "basalt", "granite".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** granite, speckles, grains, mineral, natural, solid, quartz, halite, graphite, crystal, particle, pattern, cubes, magma, lava, basalt, obsidian, seeping, dissolved, hollow, geode, thumbnail.
