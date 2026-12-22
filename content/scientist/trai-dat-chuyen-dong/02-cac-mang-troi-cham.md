---
id: a9a73abf-c1f2-44e1-ae90-ff411337f878
topic: trai-dat-chuyen-dong
slug: cac-mang-troi-cham
order: 2
stage: core
est_minutes: 14
sensitive: false
archived: false
ai_draft: true
thinking_tool: sequence
---

## Tiêu đề
en: Plates drift slowly
vi: Các mảng trôi chậm
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (`new-moving-earth` bài 2).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-104, ngày 03/12/2026, người A. Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can use evidence to explain that the continents have moved.
vi: Em dùng được bằng chứng để giải thích rằng các châu lục đã di chuyển.
> G1–G5: tên bài và Mục tiêu nói về mảng, châu lục nói chung; không xoay quanh một người (người đầu tiên đề xuất thuyết trôi dạt lục địa không nêu tên), một nước hay một dụng cụ (vệ tinh đo chỉ là một câu). Ví dụ Nam Mỹ, châu Phi, Đại Tây Dương, Ai-xơ-len là chung thế giới.
> Ranh giới (`_topic.md`): Discoverer *Bề mặt Trái Đất* bài 2 dạy tên châu lục, bài 5 dạy "vỏ vỡ thành mảng"; *Đá và đất* bài 7 dạy hoá thạch hình thành. Bài này dùng hoá thạch làm bằng chứng, không dạy lại cách hình thành.

## Ý chính
1.en: The coasts of South America and Africa fit like puzzle pieces.
1.vi: Bờ biển Nam Mỹ và châu Phi khớp nhau như hai mảnh ghép hình.
2.en: Bones of the same small animal lie in lands far apart.
2.vi: Xương của cùng một loài vật nhỏ nằm ở những vùng đất cách xa nhau.
3.en: Plates drift a few centimetres a year, so oceans slowly open.
3.vi: Các mảng trôi vài xăng-ti-mét mỗi năm, nên đại dương từ từ mở rộng.
> Từ cụ thể tới trừu tượng: hình dạng thấy trên quả địa cầu → xương con vật phải suy luận → chuyển động quá chậm để thấy. Câu EN mười một, mười một, mười một từ.
> K1–K16 (SK-136, 08/12): bậc viết lại chữ (trước trượt 5/16: K1 K3 K10 K13 K14; nặng K1 K3 K10 K14) → sau 0/16 (nháp AI, tự chấm; tester chấm lại); K14 = 4 (continent, fossil, supercontinent, mid-ocean ridge); từ học ở bài 1 dùng tự do: crust, mantle, core, layer, plate (pm 08/12: dạy ở bài 1, bài này không in đậm lại, K14 vẫn 4); từ thường: drift (trong `non-concept-words-en.txt`), coast, globe, clue (clue trong danh sách), ocean, sea floor (ocean đã gặp ở Scientist #1 bài 5, dev đối chiếu); tên riêng: Atlantic (chỉ ở đoạn, câu hỏi mở không tính Quiz), South America, Africa. Bỏ `evidence` (đổi sang "clues"), `drift` khỏi từ vựng, `reptile` (thành "small animal"), `satellite` (thành "Scientists"), `Pangaea` (không dạy tên). K8: ý EN 11 · 11 · 11 từ, ý một và hai không thuật ngữ, ý ba chỉ "plates" (từ thường); che "plates" vẫn còn "drift a few centimetres a year, so oceans slowly open". K5: câu hỏi trục + câu hỏi dẫn "Could they once have been joined?" (đoạn một); từ nối So (đoạn hai, bốn), because (đoạn ba); đoạn cuối trả lời trục. K10: xem dòng `> Soát K10` từng câu; câu q2 đổi sang `supercontinent` (đoạn ba). K16: đoạn một, hai, ba, năm không số; đoạn bốn một mốc "millions of years" kèm "móng tay mọc" ở câu đầu. K15: đoạn hai ba câu sự kiện + hai câu đỡ (bé gặp tên "fossils" sau lời tả).
> Ghép ý chính với câu đầu đoạn (đếm tay, dev chạy `validate --key-points`): ý một ↔ đoạn một ("South America and Africa have coasts with matching shapes.": south, america, africa, coast); ý hai ↔ đoạn hai ("The same small animal once lived in South America and Africa.": same, small, animal); ý ba ↔ đoạn bốn ("Plates still drift slowly today, about as fast as fingernails grow.": plate, drift, slowly). Đoạn ba (siêu lục địa) và năm (sống núi) không ghép ý chính. Ý hai: ý chính một và hai cùng chứa "South America, Africa"? Không: ý hai không chứa tên hai châu lục; ý một vs đoạn hai chung "south, america, africa" (3) nhưng ý một vs đoạn một chung 4 từ nên không đồng hạng.

## Khởi động

> Hai câu, khác dạng: w1 `single_choice` ôn bài 1 (mảng nằm trên đá manti chảy chậm; nền cho đoạn bốn, năm), w2 `true_false` ôn Discoverer *Bề mặt Trái Đất* bài 2 (châu Phi, Nam Mỹ là châu lục; nền cho đoạn một). DOK một.

### w1
id: 498a2617-e5cc-4891-bf0c-3fc70319f844
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: trai-dat-chuyen-dong/cac-lop-cua-trai-dat
prompt.en: What do Earth's plates rest on?
prompt.vi: Các mảng của Trái Đất nằm trên cái gì?
image.brief: Dùng lại hình `w1_mantle`.
image.alt.en: Plates resting on red-orange flowing rock
image.alt.vi: Các mảng nằm trên lớp đá đỏ cam đang chảy
hint.en: Think about the layer that creeps like a river of ice.
hint.vi: Em nghĩ tới lớp bò chậm như một dòng sông băng.
explanation_correct.en: Yes. The plates ride on mantle rock, so they move as it creeps.
explanation_correct.vi: Đúng rồi. Các mảng nằm trên đá manti, nên chúng chuyển động khi nó bò đi.
explanation_wrong.en: The answer is mantle rock. The plates ride on it as it creeps.
explanation_wrong.vi: Đáp án là đá manti. Các mảng nằm trên nó khi nó bò đi.
> Soát K10: w1 ôn bài 1 (đoạn ba, năm). Đếm từ EN: hint 10; đúng 1 · 11; sai 5 · 9. Chữ cùng nghĩa nên giữ `version`. Bốn lựa chọn giấy cắt **mới**, khung dọc 4:5, cùng một mặt cắt: hai tấm mảng nâu đất trên cùng, chỉ khác lớp bên dưới. Bộ màu lớp chung của chủ đề. Hình câu hỏi app ẩn.

#### option w1_mantle
correct: true
label.en: Hot mantle rock
label.vi: Đá manti nóng
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5: hai tấm mảng (vỏ nâu đất trên lớp xanh rêu xám) nằm trên lớp đá đỏ cam đất có dải vòng mờ. Bốn lựa chọn cùng khung, cùng hai tấm mảng, chỉ khác lớp dưới. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tectonic plates on mantle diagram
image.alt.en: Plates resting on red-orange flowing rock
image.alt.vi: Các mảng nằm trên lớp đá đỏ cam đang chảy

#### option w1_water
correct: false
feedback.en: The oceans sit on top of the plates, not under them.
feedback.vi: Đại dương nằm trên các mảng, chứ không nằm dưới.
label.en: Deep ocean water
label.vi: Nước đại dương sâu
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng hai tấm mảng nổi trên một lớp nước xanh lam có gợn sóng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): plates floating on water illustration
image.alt.en: Plates floating on a layer of blue water
image.alt.vi: Các mảng nổi trên một lớp nước xanh lam

#### option w1_air
correct: false
feedback.en: There is no air layer inside Earth. Below the plates is hot rock.
feedback.vi: Bên trong Trái Đất không có lớp không khí. Dưới các mảng là đá nóng.
label.en: A layer of air
label.vi: Một lớp không khí
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng hai tấm mảng lơ lửng trên một khoảng trống xanh trời nhạt có vài đám mây nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): plates floating on air illustration
image.alt.en: Plates hanging over an empty, airy gap
image.alt.vi: Các mảng lơ lửng trên một khoảng trống đầy không khí

#### option w1_core
correct: false
feedback.en: The core is far down, at the centre. The mantle lies in between.
feedback.vi: Nhân ở rất sâu, tại chính giữa. Lớp manti nằm ở giữa hai thứ đó.
label.en: The middle of the core
label.vi: Phần giữa của nhân
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng hai tấm mảng nằm thẳng trên một khối kim loại vàng trắng sáng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): plates on metal core illustration
image.alt.en: Plates sitting right on a glowing metal core
image.alt.vi: Các mảng nằm ngay trên nhân kim loại sáng rực

### w2
id: fa172cdd-0729-4a80-aa16-67460b934eea
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: be-mat-trai-dat/cac-chau-luc-va-dai-duong
prompt.en: Africa and South America are two of Earth's continents.
prompt.vi: Châu Phi và Nam Mỹ là hai trong các châu lục của Trái Đất.
image.brief: [ảnh] Ảnh "The Blue Marble" (Apollo 17, NASA, phạm vi công cộng): Trái Đất tròn thấy châu Phi và vùng biển quanh đó, không thấy Đông Nam Á, Biển Đông (luật bản đồ). Bản xoay đúng chiều bắc lên trên, không chữ. Nếu Discoverer đã có ảnh này (`surface` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`) thì chép nguyên mục, giữ crop và credit (`same_as` không sang nhóm tuổi khác). Từ khoá tìm ảnh (EN): Blue Marble Apollo 17 Africa
image.alt.en: The round Earth from space, with Africa in view
image.alt.vi: Trái Đất tròn nhìn từ vũ trụ, thấy châu Phi
answer: true
hint.en: A continent is a very big area of land.
hint.vi: Châu lục là một vùng đất liền rất rộng.
explanation_correct.en: Yes. Both are huge areas of land, so both are continents.
explanation_correct.vi: Đúng rồi. Cả hai đều là vùng đất liền rất rộng, nên đều là châu lục.
> Soát K10: w2 ôn Discoverer *Bề mặt Trái Đất* bài 2; `continent` là từ mới của bài (dạy ở đoạn ba), K14 đếm một lần. Soát K13: "so"; đếm từ EN: 1 · 10.
explanation_wrong.en: It is true. Both are huge areas of land, so both are continents.
explanation_wrong.vi: Câu này đúng. Cả hai đều là vùng đất liền rất rộng, nên đều là châu lục.
feedback_false.en: Both are continents. They lie on either side of the Atlantic Ocean.
feedback_false.vi: Cả hai đều là châu lục. Chúng nằm ở hai bên Đại Tây Dương.

## Đọc

> Câu hỏi trục: How do we know that the continents move? · Làm sao ta biết các châu lục di chuyển?
> SK-136 (08/12): viết lại chữ năm đoạn theo K1–K16; ảnh, Dừng lại nghĩ giữ. Năm đoạn, một trăm chín mươi bốn từ EN (đếm tay: hai mươi tám, bốn mươi bốn, bốn mươi, ba mươi tám, bốn mươi bốn), câu dài nhất mười hai từ. Ký tự EN (bỏ `**`, đếm tay): 157 · 231 · 222 · 215 · 240, dài nhất đoạn năm 240. VI (đếm tay, ước): khoảng 184 · 233 · 214 · 226 · 242, dài nhất đoạn năm khoảng 242 (dưới mức nhắm 245). Máy đếm lại.
> Mạch: bờ biển khớp nhau, liệu từng nối liền (đoạn một, câu hỏi dẫn) → cùng một con vật, xương thành hoá thạch ở cả hai bên → ngày xưa một mảnh đất khổng lồ, tách ra vì vỏ vỡ thành mảng nằm trên manti (ba) → ngày nay mảng vẫn trôi, đo được (bốn) → sống núi: đá trẻ nhất ở giữa đại dương, manh mối trên đất liền và dưới biển đều cho thấy châu lục di chuyển (năm, trả lời câu hỏi trục).
> Dừng lại nghĩ sau đoạn ba: các châu lục ngày nay còn chuyển động không; đoạn bốn trả lời. Không chấm (D6).
> Từ in đậm: fossils (đoạn hai), supercontinent, continents (đoạn ba), mid-ocean ridge (đoạn năm). `plate` đã dạy và in đậm ở bài 1 (pm 08/12), nên đoạn ba không in đậm lại.
> Vòng 2 (08/12, K10 q3): đoạn một thêm câu "Their rock layers match, too." (VI "Các lớp đá của chúng cũng khớp nhau.") để lựa chọn đúng `q3_rocks` có căn cứ trong đoạn đọc; đoạn một nay khoảng 186 ký tự EN, 201 VI, vẫn dưới 245. Soát K15 đoạn một: ba câu sự kiện (hình khớp, ghép như mảnh, lớp đá khớp), một câu hỏi dẫn.
> Hình: năm hình giấy cắt: hoá thạch bò sát nhỏ và đầu ngón tay (vẽ vì không có ảnh hợp lệ), ba sơ đồ (hai châu lục khớp nhau, siêu lục địa, sống núi). Chỉ vẽ hình dạng thật của Nam Mỹ và châu Phi (`_topic.md` Quy ước hình). Không hình mới.

### read
id: b6018355-d4e6-4934-98c4-1d1bfe3ce8d2
type: read_passage
version: 1
stop.after: 3
stop.question.en: Do the continents still move today, or did they stop long ago?
stop.question.vi: Ngày nay các châu lục còn di chuyển không, hay đã dừng từ lâu rồi?

#### paragraph read_p1
text.en: South America and Africa have coasts with matching shapes. Slide them together on a globe. They fit like two puzzle pieces. Their rock layers match, too. Could they once have been joined?
text.vi: Nam Mỹ và châu Phi có bờ biển với hình dạng khớp nhau. Em đẩy chúng lại gần nhau trên quả địa cầu. Chúng vừa khít như hai mảnh ghép hình. Các lớp đá của chúng cũng khớp nhau. Liệu xưa kia chúng từng nối liền?
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2, nền biển giấy xanh lam: **chỉ hai châu lục** Nam Mỹ (trái) và châu Phi (phải), giấy nâu đất nhạt và vàng đất, hình dạng thật đơn giản hoá, đặt gần nhau để thấy bờ đông Nam Mỹ và bờ tây châu Phi khớp nhau, giữa còn một khe biển hẹp. Không châu lục khác, không biên giới, không lưới kinh vĩ, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): South America Africa coastline fit diagram
image.alt.en: South America and Africa with matching coastlines
image.alt.vi: Nam Mỹ và châu Phi có bờ biển khớp nhau
> [CẦN KIỂM] Hai bờ khớp nhất khi ghép theo mép thềm lục địa (dưới mặt biển), không phải đúng đường bờ hôm nay. Nguồn (chưa mở): USGS, "This Dynamic Earth: Historical perspective", https://pubs.usgs.gov/gip/dynamic/historical.html . Chữ cho trẻ nói "matching shapes", không nói "khớp hoàn toàn".

#### paragraph read_p2
text.en: The same small animal once lived in South America and Africa. Its bones turned to stone. We call them **fossils**. They lie in both places, not in between. It could not swim across a wide, deep ocean. So the two lands were once joined.
text.vi: Xưa kia, cùng một loài vật nhỏ sống ở Nam Mỹ và châu Phi. Xương của nó hoá thành đá. Ta gọi chúng là hoá thạch. Chúng có ở cả hai nơi, không có ở giữa. Nó không thể bơi qua đại dương rộng và sâu. Vậy hai vùng đất ấy từng nối liền.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2: bộ xương bò sát nhỏ màu kem (mõm dài nhọn, sống lưng hạt tròn, đuôi dài) in trên một phiến đá xám, nền tối. Không thước, không nhãn, không chữ. (Đổi từ ảnh sang hình vẽ 03/12: ảnh Mesosaurus CC0 duy nhất là bản đúc dọc có thẻ chữ, các ảnh khác CC BY-SA.) Từ khoá tìm ảnh (EN): Mesosaurus fossil skeleton
image.alt.en: The fossil skeleton of a small reptile in stone
image.alt.vi: Hoá thạch bộ xương một loài bò sát nhỏ trong đá
> [CẦN KIỂM] Mesosaurus sống khoảng hai trăm chín mươi tới hai trăm bảy mươi triệu năm trước, ở vùng nước nông trong lục địa (nước ngọt hay nước lợ, các nghiên cứu khác nhau); hoá thạch có ở miền nam châu Phi và Nam Mỹ (Bra-xin, U-ru-goay). Không bơi được qua đại dương mở. Nguồn (chưa mở): USGS, "This Dynamic Earth: Historical perspective" (hình Mesosaurus, Glossopteris); Discoverer *Đá và đất* bài 7 dùng `fossil`. Chữ cho trẻ không nói tên loài (khó đọc); tên chỉ ở ghi chú và brief.
> Soát K1: câu đầu đoạn hai nối về điều bé đã thấy (hai bờ khớp), không thuật ngữ; "fossils" đứng ở câu ba sau lời tả "bones turned to stone" (K3). Soát K4: "bones turned to stone" là kết quả bé hình dung được; hoá thạch hình thành không dạy lại (Discoverer). K15: ba câu sự kiện (cùng một con vật; có ở hai nơi, không ở giữa; không bơi qua biển) và câu đỡ ("We call them fossils").

#### paragraph read_p3
text.en: Long ago, almost all the land was joined in one giant piece. We call it a **supercontinent**. It broke apart because Earth's crust is cracked into giant plates. The plates ride on the mantle and carry the **continents** with them.
text.vi: Xưa kia, gần như mọi vùng đất nối liền thành một mảnh khổng lồ. Ta gọi nó là siêu lục địa. Nó tách ra vì lớp vỏ Trái Đất nứt thành những mảng khổng lồ. Các mảng nằm trên lớp manti và mang các châu lục đi cùng.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2, nền biển giấy xanh lam: một khối đất liền rất lớn ghép từ bảy mảnh giấy nhiều màu đất (nâu, vàng đất, xanh rêu, gạch nhạt) khít vào nhau như bộ ghép hình, mép ghép thấy rõ. **Không** vẽ hình dạng châu lục thật (không có châu Á, không bản đồ thật). Không biên giới, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): supercontinent puzzle pieces illustration
image.alt.en: One giant landmass made of many fitted pieces
image.alt.vi: Một khối đất liền khổng lồ ghép từ nhiều mảnh
> [CẦN KIỂM] Pangaea hình thành khoảng ba trăm ba mươi lăm triệu năm trước, bắt đầu tách khoảng hai trăm triệu năm trước (chữ cho trẻ bỏ số và bỏ tên Pan-gê-a, K14, K16: chỉ còn "Long ago"). Nguồn (chưa mở): USGS, "This Dynamic Earth: Historical perspective"; NASA Earth Observatory hay National Geographic Education, "Pangaea" (đọc đối chiếu). Hình không vẽ Pangaea theo bản đồ thật vì luật bản đồ Việt Nam (`_topic.md`).
> Soát K1: câu đầu đoạn ba là "Long ago", không thuật ngữ. Soát K3: "supercontinent" sau lời tả "one giant piece"; "plates" sau "crust is cracked into giant". K15: ba câu sự kiện (một mảnh khổng lồ; tách ra vì vỏ nứt thành mảng; mảng nằm trên manti chở châu lục) và một câu đỡ ("We call it a supercontinent"). K4: "land joined in one giant piece" đã có so sánh mảnh ghép ở đoạn một. "Because Earth's crust is cracked into giant plates" (`plate` đã học ở bài 1, không in đậm): [CẦN KIỂM] cách nói đơn giản cho trẻ (siêu lục địa tách do nhiều lực, gồm đối lưu manti, bài 1).

#### think read_think_still
label.en: They stopped long ago
label.vi: Chúng đã dừng từ lâu
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung tròn trên nền giấy điệp: hai mảnh đất giấy nâu đất trên biển xanh lam, nằm yên, viền rõ. Ba lựa chọn Dừng lại nghĩ cùng khung, cùng hai mảnh đất. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two landmasses still illustration
image.alt.en: Two pieces of land sitting still in the sea
image.alt.vi: Hai mảnh đất nằm yên giữa biển

#### think read_think_slow
label.en: They still move, very slowly
label.vi: Vẫn di chuyển, rất chậm
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: cùng hai mảnh đất, sau mỗi mảnh có một bản mờ nằm sát (lệch rất ít), như vừa nhích đi một chút. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): landmasses drifting slowly illustration
image.alt.en: Two pieces of land, each just a tiny bit moved
image.alt.vi: Hai mảnh đất, mỗi mảnh vừa nhích đi một chút

#### think read_think_fast
label.en: They race across like boats
label.vi: Chúng lao đi như thuyền
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: cùng hai mảnh đất, phía sau mỗi mảnh có vệt sóng trắng dài như thuyền đang chạy nhanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): land moving fast with wake illustration
image.alt.en: Two pieces of land leaving long, foamy trails
image.alt.vi: Hai mảnh đất để lại vệt sóng dài
> Ba hình là kết quả, không chấm; đoạn bốn trả lời. Câu hỏi mười hai từ; lựa chọn dài nhất năm từ. Lựa chọn một là ý sai `continents_never_move`.

#### paragraph read_p4
text.en: Plates still drift slowly today, about as fast as fingernails grow. So the Atlantic Ocean gets a little wider each year. Over millions of years, tiny steps add up to a wide ocean.
text.vi: Ngày nay các mảng vẫn trôi chậm, nhanh cỡ móng tay em mọc dài. Vì vậy Đại Tây Dương mỗi năm rộng thêm một chút. Qua hàng triệu năm, những bước nhỏ ấy cộng lại thành một đại dương rộng.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2: bốn đầu ngón tay giơ lên trên nền kem, móng tay sạch, mép móng trắng. Không nhẫn, không sơn móng, không chữ. (Đổi từ ảnh sang hình vẽ 03/12: không có ảnh móng tay hợp lệ.) Từ khoá tìm ảnh (EN): fingertips fingernails illustration
image.alt.en: Close-up of four fingertips with clean nails
image.alt.vi: Cận cảnh bốn đầu ngón tay có móng sạch
> [CẦN KIỂM] (1) Mảng trôi khoảng hai tới mười xăng-ti-mét mỗi năm; móng tay mọc khoảng ba tới bốn xăng-ti-mét mỗi năm (so sánh phổ biến của USGS, NASA). (2) Đại Tây Dương rộng thêm khoảng hai phẩy năm xăng-ti-mét mỗi năm. (3) Đo bằng GPS và vệ tinh. Nguồn (chưa mở): USGS, "This Dynamic Earth: Understanding plate motions"; NASA Space Place, "What Is Plate Tectonics?". `drift` đã in đậm ở đoạn ba (in đậm một lần).

#### paragraph read_p5
text.en: Under the Atlantic, a long mountain chain runs down the middle. We call it the **mid-ocean ridge**. Two plates pull apart here, and hot rock rises. It cools into new sea floor, the youngest rock. Clues on land and at sea agree: continents move.
text.vi: Dưới Đại Tây Dương, một dãy núi dài chạy dọc đáy biển. Ta gọi nó là sống núi giữa đại dương. Ở đây hai mảng tách nhau, đá nóng dâng lên. Nó nguội thành đáy biển mới, là đá trẻ nhất. Manh mối trên đất liền và dưới biển đều cho thấy châu lục di chuyển.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang 3:2, mặt cắt đáy đại dương: nước xanh lam ở trên, ở giữa khung một dãy núi ngầm thấp có khe ở đỉnh; đáy biển hai bên chia thành các dải đối xứng, dải sát sống núi màu sáng nhất, ra xa sẫm dần; bên dưới là lớp manti đỏ cam đất, một dải giấy cam thuôn dâng lên ngay dưới khe. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): mid-ocean ridge seafloor spreading diagram
image.alt.en: Underwater mountains where new sea floor forms
image.alt.vi: Dãy núi ngầm nơi đáy biển mới sinh ra
fact.en: The mid-ocean ridge is the longest mountain chain on Earth. Most of it is underwater!
fact.vi: Sống núi giữa đại dương là dãy núi dài nhất Trái Đất. Phần lớn nó nằm dưới nước!
> [CẦN KIỂM] (1) Hệ thống sống núi giữa đại dương dài khoảng sáu mươi lăm nghìn ki-lô-mét, chủ yếu dưới biển. (2) Đá đáy biển trẻ nhất ở sống núi, già dần đối xứng hai bên. Nguồn (chưa mở): NOAA Ocean Exploration, "What is the mid-ocean ridge?", https://oceanexplorer.noaa.gov/facts/mid-ocean-ridge.html ; USGS, "This Dynamic Earth: Developing the theory". `fact` không trùng `fact` thẻ thưởng.

### new_words
id: 679c2601-4dd0-4afc-8222-7acd9291da1a
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: continent, fossil, supercontinent, mid_ocean_ridge

## Chơi

> Xếp hàng `arrange_board` / `row` (khớp `thinking_tool: sequence`): một đại dương mở ra thế nào, năm ô theo thời gian, nhìn mặt cắt ngang. Ô một đặt sẵn (khối đất liền), bé đặt bốn thẻ: đất nứt → thung lũng sụt → biển tràn vào → đại dương rộng có sống núi. Chế độ `check_all`.
> Năm thẻ giấy cắt cùng khung, cùng đường chân trời, cùng bộ màu lớp (một kiểu hình, vuông một trên một), chỉ khác hình đất và nước. Không nhãn mũi tên: bậc 1 (`_topic.md` Lộ trình). Ví dụ thật (chỉ ở ghi chú, không trong chữ cho trẻ): thung lũng tách giãn Đông Phi (thẻ ba), Biển Đỏ (thẻ bốn), Đại Tây Dương (thẻ năm).
> [CẦN KIỂM] Các giai đoạn mở một đại dương: đất nâng lên và nứt → thung lũng tách giãn → biển hẹp → đại dương có sống núi. Nguồn (chưa mở): USGS, "This Dynamic Earth: Understanding plate motions" (Divergent boundaries: East African Rift, Red Sea).

### arrange
id: 7ecbfb90-cabb-41a0-9875-f16d7da06571
type: arrange_board
version: 1
layout: row
prompt.en: How does a new ocean open? Put the pictures in order.
prompt.vi: Một đại dương mới mở ra thế nào? Em xếp các hình theo thứ tự nhé.
fixed: arrange_s1
messages.start.en: The joined land is set. What happens when it starts to pull apart?
messages.start.vi: Khối đất liền đã đặt sẵn. Điều gì xảy ra khi nó bắt đầu bị kéo ra?
messages.done.en: Yes! The land cracks, the sea floods in, and the ocean slowly widens.
messages.done.vi: Đúng rồi! Đất nứt ra, nước biển tràn vào, và đại dương từ từ rộng ra.

#### slot arrange_s1
answer: arrange_joined

#### slot arrange_s2
answer: arrange_crack

#### slot arrange_s3
answer: arrange_valley

#### slot arrange_s4
answer: arrange_sea

#### slot arrange_s5
answer: arrange_ocean

#### card arrange_joined
label.en: One big piece of land
label.vi: Một khối đất liền lớn
image.brief: [hình vẽ] Giấy cắt style E (SK-104), thẻ vuông, mặt cắt ngang: một khối đất liền liền mạch (lớp đất nâu, lớp đá xám, dưới là manti đỏ cam đất), trên mặt có đồi thấp và vài cây. Năm thẻ cùng khung, cùng đường chân trời, chỉ khác hình đất và nước. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): continent cross-section illustration
image.alt.en: A solid stretch of land with hills and trees
image.alt.vi: Một dải đất liền có đồi và cây

#### card arrange_crack
label.en: The land stretches and cracks
label.vi: Đất bị kéo giãn và nứt ra
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: khối đất hơi phồng lên ở giữa, có vài vết nứt dọc mảnh xuyên qua lớp đá, một dải cam mảnh dâng lên bên dưới chỗ phồng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): land bulging and cracking cross-section
image.alt.en: Land bulging up in the middle, with cracks
image.alt.vi: Đất phồng lên ở giữa, có vết nứt
feedback.en: Pulling the land apart makes the first cracks.
feedback.vi: Kéo đất ra hai bên làm xuất hiện những vết nứt đầu tiên.

#### card arrange_valley
label.en: A long valley sinks down
label.vi: Một thung lũng dài sụt xuống
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: phần giữa khối đất sụt xuống thành thung lũng sâu có vách dốc hai bên, đáy thung lũng khô có một hồ nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rift valley cross-section illustration
image.alt.en: A deep valley sunk between two steep walls
image.alt.vi: Một thung lũng sâu sụt giữa hai vách dốc
feedback.en: The cracked land has dropped, but it is still dry.
feedback.vi: Đất nứt đã sụt xuống, nhưng vẫn còn khô.

#### card arrange_sea
label.en: The sea floods in
label.vi: Nước biển tràn vào
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: thung lũng rộng hơn, nước biển xanh lam lấp đầy thành một biển hẹp giữa hai bờ đất. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): narrow sea between landmasses cross-section
image.alt.en: A narrow sea between two pieces of land
image.alt.vi: Một biển hẹp giữa hai mảnh đất
feedback.en: This sea is still narrow. The land is only starting to part.
feedback.vi: Biển này còn hẹp. Hai bờ đất chỉ mới bắt đầu tách ra.

#### card arrange_ocean
label.en: A wide ocean with a ridge
label.vi: Đại dương rộng có sống núi
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng khung: hai mảnh đất bị đẩy ra sát hai mép thẻ, giữa là đại dương rộng xanh lam đậm, đáy có một dãy núi ngầm thấp ở chính giữa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): wide ocean mid-ocean ridge cross-section
image.alt.en: A wide ocean with underwater mountains in the middle
image.alt.vi: Đại dương rộng có dãy núi ngầm ở giữa
feedback.en: This ocean has had millions of years to grow wide.
feedback.vi: Đại dương này đã có hàng triệu năm để rộng ra.
> `feedback` nói điều thấy trên thẻ, không nói ô số mấy. `prompt` mười từ (hai câu), `start` mười hai từ, `done` mười hai từ; `feedback` dài nhất mười một từ.

## Thí nghiệm

> Thí nghiệm "Ghép lại trang giấy": vẽ ba vạch bút sáp và vài hình con vật nhỏ ngang tờ giấy, xé đôi bằng tay theo mép lượn, người lớn đẩy hai mảnh ra xa và xoay một mảnh khi bé quay đi, rồi bé ghép lại nhờ mép giấy và các vạch màu. Nối đoạn một, hai (bằng chứng: bờ khớp, hoá thạch, lớp đá khớp nhau), câu q2, q3 và câu hỏi mở. Đồ dùng hai món, đều trong `material_ids` (`paper`, `crayons`). Không kéo (xé bằng tay), không lửa, không điện, không đồ ăn; không chụp, quay, gửi.
> Giới hạn của mô hình: châu lục không bị "xé" mà tách dần qua hàng triệu năm, và mép bị sóng biển bào mòn nên không khớp hoàn toàn. Giải thích nói "the same clues", không giả vờ mô hình giống hệt.
> Bước ba có `adult.*` (người lớn đẩy và xoay mảnh giấy để bé không nhớ chỗ cũ).

### exp
id: 0770681b-578d-44c9-8781-fcdcf2350a0f
type: home_experiment
version: 1
minutes: 10
title.en: The torn-page puzzle
title.vi: Ghép lại trang giấy
goal.en: Use edges and lines to fit torn pieces back together.
goal.vi: Dùng mép giấy và các vạch màu để ghép lại hai mảnh đã xé.
safety.en: Tear the paper with your hands only. Keep crayons away from your mouth.
safety.vi: Chỉ xé giấy bằng tay. Không đưa bút sáp lên miệng.
predict.question.en: A grown-up moves the pieces apart. Can you fit them back exactly?
predict.question.vi: Người lớn đẩy hai mảnh ra xa. Em có ghép lại đúng như cũ được không?
observe.question.en: How well did your pieces fit back together?
observe.question.vi: Hai mảnh giấy của em đã ghép lại khít tới đâu?
explanation.en: The torn edges fit, and the crayon lines join up across the tear. Scientists use the same clues. Coasts fit, and matching rocks and fossils line up across the ocean.
explanation.vi: Mép xé khớp nhau, và các vạch bút sáp nối liền qua chỗ xé. Các nhà khoa học dùng đúng những manh mối ấy. Bờ biển khớp nhau, đá và hoá thạch giống nhau xếp thẳng hàng qua đại dương.
> Giải thích ba mươi mốt từ EN (giới hạn bốn mươi lăm). Câu dự đoán hai câu, bảy và bảy từ. Mục tiêu mười từ.

#### material exp_paper
material_id: paper
label.en: a sheet of paper
label.vi: một tờ giấy

#### material exp_crayons
material_id: crayons
label.en: crayons
label.vi: bút sáp màu

#### predict exp_pred_match
label.en: Yes, edges and lines all match
label.vi: Được, mép và vạch đều khớp
image.brief: [hình vẽ] Giấy cắt style E (SK-104), nhìn từ trên xuống mặt bàn gỗ nhạt: hai mảnh giấy trắng ghép sát theo mép xé lượn sóng, ba vạch bút sáp đỏ, xanh lam, vàng nối liền qua chỗ xé, một hình con thằn lằn nhỏ nằm vắt qua chỗ xé. Không tay, không người, không chữ, không mũi tên. Ba hình Dự đoán cùng bàn, cùng hai mảnh giấy. Từ khoá tìm ảnh (EN): torn paper pieces fitted lines matching
image.alt.en: Two torn pieces fitted, with lines joining up
image.alt.vi: Hai mảnh giấy ghép khít, các vạch nối liền

#### predict exp_pred_rough
label.en: Only roughly, by the edges
label.vi: Chỉ gần đúng, nhờ mép giấy
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng bàn: hai mảnh ghép gần sát nhưng lệch một chút, các vạch màu so le không nối liền. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): torn paper pieces misaligned
image.alt.en: Two pieces nearly fitted, with lines out of step
image.alt.vi: Hai mảnh gần khít, các vạch lệch nhau

#### predict exp_pred_never
label.en: No, they cannot fit back
label.vi: Không, không ghép lại được
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng bàn: hai mảnh nằm xa nhau, một mảnh lộn ngược, giữa là khoảng bàn trống. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): torn paper pieces apart on table
image.alt.en: Two torn pieces lying far apart
image.alt.vi: Hai mảnh giấy xé nằm cách xa nhau

#### step exp_s1
text.en: Draw three long crayon lines across the paper. Add two small animal shapes.
text.vi: Vẽ ba vạch bút sáp dài ngang tờ giấy. Vẽ thêm hai hình con vật nhỏ.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), nhìn từ trên xuống bàn gỗ nhạt: một tờ giấy trắng nguyên vẹn, ba vạch bút sáp đỏ, xanh lam, vàng chạy ngang, hai hình thằn lằn nhỏ vẽ nét bút sáp xanh lá; ba cây bút sáp nằm cạnh. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): paper with crayon stripes drawing
image.alt.en: A sheet with three crayon lines and two lizards
image.alt.vi: Tờ giấy có ba vạch bút sáp và hai con thằn lằn

#### step exp_s2
text.en: Tear the paper into two big pieces, with a wavy edge.
text.vi: Xé tờ giấy thành hai mảnh lớn, theo một đường lượn sóng.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng bàn: tờ giấy đã xé thành hai mảnh đặt cạnh nhau, mép xé lượn sóng, sợi giấy lởm chởm ở mép; hai mảnh cách nhau một khe nhỏ. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): paper torn in two wavy edge
image.alt.en: The sheet torn in two along a wavy edge
image.alt.vi: Tờ giấy xé làm đôi theo đường lượn sóng

#### step exp_s3
text.en: Look away while a grown-up slides the pieces apart and turns one around.
text.vi: Em quay đi trong lúc người lớn đẩy hai mảnh ra xa và xoay một mảnh.
adult.en: A grown-up moves the pieces.
adult.vi: Người lớn di chuyển hai mảnh giấy.
image.brief: Dùng lại hình `exp_pred_never`.
image.alt.en: Two torn pieces lying far apart
image.alt.vi: Hai mảnh giấy xé nằm cách xa nhau
> Bước ba mười bốn từ cộng năm từ `adult` = mười chín (giới hạn hai mươi hai).

#### step exp_s4
text.en: Fit the pieces back together. Check the edges and the crayon lines.
text.vi: Ghép hai mảnh lại với nhau. Kiểm tra mép giấy và các vạch bút sáp.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng bàn: hai mảnh giấy đã được đẩy lại gần nhau, còn cách một khe nhỏ, chưa ghép xong. Không tay, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): two torn paper pieces close together
image.alt.en: Two torn pieces moved close, not yet joined
image.alt.vi: Hai mảnh giấy đã gần nhau, chưa ghép xong
> Hình bước bốn không vẽ sẵn kết quả (để không lộ Quan sát).

#### observe exp_obs_match
label.en: Yes, edges and lines all match
label.vi: Được, mép và vạch đều khớp
image.brief: Dùng lại hình `exp_pred_match`.
image.alt.en: Two torn pieces fitted, with lines joining up
image.alt.vi: Hai mảnh giấy ghép khít, các vạch nối liền

#### observe exp_obs_rough
label.en: Only roughly, by the edges
label.vi: Chỉ gần đúng, nhờ mép giấy
image.brief: Dùng lại hình `exp_pred_rough`.
image.alt.en: Two pieces nearly fitted, with lines out of step
image.alt.vi: Hai mảnh gần khít, các vạch lệch nhau

#### observe exp_obs_never
label.en: No, they cannot fit back
label.vi: Không, không ghép lại được
image.brief: Dùng lại hình `exp_pred_never`.
image.alt.en: Two torn pieces lying far apart
image.alt.vi: Hai mảnh giấy xé nằm cách xa nhau
> [CẦN KIỂM] Hoạt động "ghép trang báo xé" là phép so sánh phổ biến cho bằng chứng trôi dạt lục địa (USGS, "This Dynamic Earth: Historical perspective" dẫn lời so sánh với tờ báo xé). Người duyệt xem.

## Quiz

> Hình tư duy: sequence (lộ trình ở `_topic.md`; `thinking_tool` ở frontmatter).
> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `fill_blank_bank` (q2), `multi_choice` (q3, ba đáp án đúng), `single_choice` bốn lựa chọn (q4, q5). Một câu misconception: q6 `continents_never_move`.
> Dãy format tf, fbb, mc, sc, sc, tf khác bài 1 (sc, fbb, tf, mc, sc, tf) và bài 3 (fbb, sc, tf, os, sc, tf).
> Kiểu hình: q1, q6 một hình giấy cắt; q2, q3, q4, q5 toàn giấy cắt (q4 đổi từ ảnh thật 03/12).

### q1
id: 525237b4-a62e-4146-9682-ec65d830509b
format: true_false
version: 2
dok: 1
prompt.en: The small animal in the fossils could swim across a wide ocean.
prompt.vi: Con vật nhỏ trong hoá thạch có thể bơi qua đại dương rộng.
image.brief: Dùng lại hình `arrange_ocean`.
image.alt.en: A wide ocean with underwater mountains in the middle
image.alt.vi: Đại dương rộng có dãy núi ngầm ở giữa
answer: false
hint.en: Think about how wide and deep that ocean is.
hint.vi: Em nghĩ xem đại dương ấy rộng và sâu cỡ nào.
explanation_correct.en: A small animal cannot swim that far, so the lands were joined.
explanation_correct.vi: Con vật nhỏ không bơi xa thế được, nên hai vùng đất từng nối liền.
explanation_wrong.en: It is false. That ocean is too big for such a small animal.
explanation_wrong.vi: Câu này sai. Đại dương ấy quá rộng với một con vật nhỏ như vậy.
> Soát K10: dựa trên đoạn hai ("It could not swim across a wide, deep ocean."). SK-192 (22/12): câu cũ "plates are still moving today" trùng ý với lời Na ở q6, nên đổi câu hỏi (`version` 1 → 2).
feedback_true.en: That ocean is very wide. A small animal could not cross it.
feedback_true.vi: Đại dương ấy rất rộng. Một con vật nhỏ không vượt qua được.

### q2
id: 62818416-444d-42f6-9919-cd99219b52ab
format: fill_blank_bank
version: 2
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `exp_s2`.
image.alt.en: The sheet torn in two along a wavy edge
image.alt.vi: Tờ giấy xé làm đôi theo đường lượn sóng
sentence.en: Long ago, all the land was joined in one giant {1}.
sentence.vi: Xưa kia, mọi vùng đất nối liền thành một {1} khổng lồ.
answers: q2_supercontinent
hint.en: Think of puzzle pieces all fitted into one.
hint.vi: Em nghĩ tới các mảnh ghép hình xếp khít thành một.
explanation_correct.en: Yes. Almost all land was joined in one piece, so it was a supercontinent.
explanation_correct.vi: Đúng rồi. Gần như mọi vùng đất nối liền thành một mảnh, nên đó là siêu lục địa.
explanation_wrong.en: The word is supercontinent. It means all the land joined in one giant piece.
explanation_wrong.vi: Từ cần điền là siêu lục địa. Nó nghĩa là mọi vùng đất nối liền thành một mảnh khổng lồ.
> Câu Từ mới (SK-047), DOK 2 (SK-136: đổi ô trống từ `evidence` sang `supercontinent`, vì `evidence` bỏ khỏi bài (K14); hỏi điều khác nên `version` 1 → 2). Soát K10: dựa trên đoạn ba ("Long ago, almost all the land was joined in one giant piece. We call it a supercontinent."). Một câu "định nghĩa → tên" của lượt (K11; w1, w2 không phải). Câu không chứa gốc từ. Bốn thẻ là danh từ: hai từ mới của bài (`fossil`, `continent`), từ chính và `ridge`; lựa chọn sai là ý bé có thể nghĩ thật. Hình câu hỏi là bước thí nghiệm (không là lựa chọn câu nào); app ẩn. Đếm từ EN: câu 11; hint 8; đúng 1 · 13; sai 4 · 13.

#### bank q2_supercontinent
label.en: supercontinent
label.vi: siêu lục địa
image.brief: Dùng lại hình `read_p3`.
image.alt.en: One giant landmass made of many fitted pieces
image.alt.vi: Một khối đất liền khổng lồ ghép từ nhiều mảnh

#### bank q2_continent
label.en: continent
label.vi: châu lục
feedback.en: A continent is one big area of land, but this was bigger still.
feedback.vi: Châu lục là một vùng đất rộng, nhưng khối đất này còn lớn hơn nhiều.
image.brief: Dùng lại hình `arrange_joined`.
image.alt.en: A solid stretch of land with hills and trees
image.alt.vi: Một dải đất liền có đồi và cây

#### bank q2_fossil
label.en: fossil
label.vi: hoá thạch
feedback.en: A fossil is the stony bones of an animal, not a piece of land.
feedback.vi: Hoá thạch là xương đã hoá đá của một con vật, không phải một vùng đất.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: The fossil skeleton of a small reptile in stone
image.alt.vi: Hoá thạch bộ xương một loài bò sát nhỏ trong đá

#### bank q2_ridge
label.en: ridge
label.vi: sống núi
feedback.en: A ridge is a chain of mountains, not a piece of land.
feedback.vi: Sống núi là một dãy núi, không phải một khối đất liền.
image.brief: [hình vẽ] Giấy cắt style E (SK-104), thẻ từ: cận cảnh một dãy núi ngầm thấp dưới nước xanh lam, đỉnh có khe nứt, vài sợi rong mảnh. Không mũi tên, không chữ. Khác `read_p5` (cận cảnh, không có lớp manti). Từ khoá tìm ảnh (EN): underwater mountain ridge illustration
image.alt.en: A low chain of mountains under the sea
image.alt.vi: Một dãy núi thấp dưới đáy biển

### q3
id: 6ffb31b2-fbcc-4bbb-90e2-0e6a1beea16e
format: multi_choice
version: 1
dok: 2
prompt.en: Which clues show that the continents were once joined?
prompt.vi: Những manh mối nào cho thấy các châu lục từng nối liền?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: The fossil skeleton of a small reptile in stone
image.alt.vi: Hoá thạch bộ xương một loài bò sát nhỏ trong đá
hint.en: A good clue is something that matches on both sides of the ocean.
hint.vi: Manh mối tốt là thứ khớp nhau ở cả hai bờ đại dương.
explanation_correct.en: Yes. Coasts, fossils and rock layers all match across the ocean.
explanation_correct.vi: Đúng rồi. Bờ biển, hoá thạch và lớp đá đều khớp nhau qua đại dương.
explanation_wrong.en: Three clues match across the ocean: coasts, fossils and rock layers.
explanation_wrong.vi: Ba manh mối khớp nhau qua đại dương: bờ biển, hoá thạch và lớp đá.
> DOK 2: áp đoạn một, hai và thí nghiệm vào một manh mối mới (lớp đá khớp nhau, có trong lời giải thích thí nghiệm) và loại một manh mối không chứng minh gì. `multi_choice` ba đáp án đúng (`_topic.md`). Bốn lựa chọn giấy cắt khung dọc 4:5, cùng nền: hai bờ đất ở hai mép khung, biển xanh lam ở giữa, chỉ khác thứ nằm trên hai bờ. Hình câu hỏi là `read_p2` (không phải lựa chọn); app ẩn.
> [CẦN KIỂM] Các dải đá cổ ở đông Bra-xin và tây châu Phi khớp nhau khi ghép hai lục địa. Nguồn (chưa mở): USGS, "This Dynamic Earth: Historical perspective".

#### option q3_coasts
correct: true
label.en: Coasts that fit like puzzle pieces
label.vi: Bờ biển khớp như mảnh ghép hình
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5: hai bờ đất ở hai mép khung, mép bờ trái lồi đúng chỗ mép bờ phải lõm, như hai mảnh ghép. Bốn lựa chọn cùng nền. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): matching coastlines puzzle illustration
image.alt.en: Two coasts with shapes that fit together
image.alt.vi: Hai bờ biển có hình khớp nhau

#### option q3_fossils
correct: true
label.en: The same fossils on both sides
label.vi: Cùng loại hoá thạch ở hai bờ
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: trên mỗi bờ một bộ xương bò sát nhỏ màu kem giống hệt nhau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): same fossil on two coasts illustration
image.alt.en: The same small fossil on each coast
image.alt.vi: Cùng một hoá thạch nhỏ ở mỗi bờ

#### option q3_rocks
correct: true
label.en: Matching rock layers on both sides
label.vi: Lớp đá giống nhau ở hai bờ
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: mép mỗi bờ cắt lộ các dải đá kem, nâu nhạt, gạch, xám theo cùng thứ tự, ngang cùng độ cao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): matching rock layers two coasts illustration
image.alt.en: The same striped rock layers on each coast
image.alt.vi: Cùng các lớp đá sọc ở mỗi bờ

#### option q3_rain
correct: false
feedback.en: Rain falls almost everywhere. It does not show that lands were joined.
feedback.vi: Mưa rơi ở gần như mọi nơi. Nó không cho thấy các vùng đất từng nối liền.
label.en: Rain falls on both lands
label.vi: Mưa rơi trên cả hai vùng đất
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng nền: một đám mây xám trên mỗi bờ, vài giọt mưa xanh rơi xuống. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rain clouds over two coasts illustration
image.alt.en: Grey rain clouds above each coast
image.alt.vi: Mây mưa xám trên mỗi bờ

### q4
id: 2083ad01-f872-450d-8abe-cbd6e3e40edd
format: single_choice
version: 1
dok: 2
prompt.en: About how fast do the plates drift?
prompt.vi: Các mảng trôi nhanh khoảng chừng nào?
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Close-up of four fingertips with clean nails
image.alt.vi: Cận cảnh bốn đầu ngón tay có móng sạch
hint.en: Think of something that grows so slowly you never see it move.
hint.vi: Em nghĩ tới một thứ dài ra chậm tới mức em không bao giờ thấy nó nhúc nhích.
explanation_correct.en: Yes. Plates move a few centimetres a year, like fingernails grow.
explanation_correct.vi: Đúng rồi. Các mảng đi vài xăng-ti-mét mỗi năm, như móng tay mọc dài.
explanation_wrong.en: Plates move about as fast as fingernails grow: a few centimetres a year.
explanation_wrong.vi: Các mảng đi nhanh cỡ móng tay mọc: vài xăng-ti-mét mỗi năm.
> DOK 2: so sánh tốc độ (đoạn bốn) với ba tốc độ quen thuộc. Bốn lựa chọn hình vẽ giấy cắt cùng khung dọc 4:5 (đổi từ ảnh 03/12, vì không có ảnh móng tay hợp lệ; luật một câu một kiểu hình). Hình câu hỏi app ẩn (`read_p4`, cùng đầu ngón tay với lựa chọn đúng; app ẩn hình câu hỏi nên không lộ).

#### option q4_nails
correct: true
label.en: About as fast as fingernails grow
label.vi: Nhanh cỡ móng tay mọc dài
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5, cùng đầu ngón tay của `read_p4` vẽ lại khung dọc (hình riêng). Không chữ. Từ khoá tìm ảnh (EN): fingernails illustration
image.alt.en: Close-up of fingertips with clean nails
image.alt.vi: Cận cảnh đầu ngón tay có móng sạch

#### option q4_snail
correct: false
feedback.en: A snail crawls metres in an hour. Plates need years to move centimetres.
feedback.vi: Ốc sên bò vài mét trong một giờ. Mảng phải mất nhiều năm mới đi được vài xăng-ti-mét.
label.en: About as fast as a snail crawls
label.vi: Nhanh cỡ ốc sên bò
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5: một con ốc sên đang bò trên lá xanh. Không chữ, không tay, không mũi tên. Từ khoá tìm ảnh (EN): snail on leaf illustration
image.alt.en: A snail crawling along a green leaf
image.alt.vi: Một con ốc sên bò trên chiếc lá xanh

#### option q4_walk
correct: false
feedback.en: You walk a metre in a second. Plates are millions of times slower.
feedback.vi: Em đi một mét trong một giây. Mảng chậm hơn hàng triệu lần.
label.en: About as fast as you walk
label.vi: Nhanh cỡ em đi bộ
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5: một hàng dấu chân trần trên cát ướt, biển ở phía trên khung, không người. Không chữ, không mũi tên. Từ khoá tìm ảnh (EN): footprints in sand illustration
image.alt.en: A line of footprints in wet sand
image.alt.vi: Một hàng dấu chân trên cát ướt
> [CẦN KIỂM] Đi bộ khoảng một mét mỗi giây; mảng khoảng năm xăng-ti-mét mỗi năm, tức chậm hơn khoảng sáu trăm triệu lần. "Millions of times" là nói giảm. Người duyệt xem.

#### option q4_car
correct: false
feedback.en: A car is far faster still. Plates move only centimetres a year.
feedback.vi: Ô tô còn nhanh hơn rất nhiều. Mảng chỉ đi vài xăng-ti-mét mỗi năm.
label.en: About as fast as a car
label.vi: Nhanh cỡ ô tô chạy
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5: một con đường uốn qua đồi, một chiếc ô tô nhỏ trên đường. Không biển số, không nhãn hiệu, không chữ, không mũi tên. Từ khoá tìm ảnh (EN): small car winding road hills illustration
image.alt.en: A small car on a winding road
image.alt.vi: Một chiếc ô tô nhỏ trên con đường uốn lượn

### q5
id: e75ae239-3061-41d3-a178-12686839df49
format: single_choice
version: 1
dok: 3
prompt.en: Sea floor rock is youngest at the ridge and oldest near the coasts. What does this show?
prompt.vi: Đá đáy biển trẻ nhất ở sống núi và già nhất ở gần bờ. Điều này cho thấy gì?
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Underwater mountains where new sea floor forms
image.alt.vi: Dãy núi ngầm nơi đáy biển mới sinh ra
hint.en: Think about where new rock is made, and what happens next.
hint.vi: Em nghĩ xem đá mới được tạo ra ở đâu, và sau đó nó ra sao.
explanation_correct.en: Yes. New rock forms at the ridge and moves outwards, so the ocean widens.
explanation_correct.vi: Đúng rồi. Đá mới sinh ra ở sống núi và dịch ra xa, nên đại dương rộng thêm.
> Soát K10: dựa trên đoạn năm ("Two plates pull apart here, and hot rock rises. It cools into new sea floor, the youngest rock.") và đoạn bốn (đại dương rộng thêm). Câu hỏi nói "oldest near the coasts": suy từ "youngest at the ridge". Đếm từ EN: câu hỏi 12 · 4; hint 11; đúng 1 · 12; sai 9 · 7.
explanation_wrong.en: New sea floor forms at the ridge and spreads out. So the ocean is widening.
explanation_wrong.vi: Đáy biển mới sinh ra ở sống núi rồi trải rộng ra. Vậy đại dương đang rộng thêm.
> DOK 3 "bằng chứng nào cho thấy": bé đọc một quy luật (tuổi đá) và chọn kết luận nó chứng minh, nối đoạn năm với đoạn bốn. Bốn lựa chọn giấy cắt khung dọc 4:5, cùng mặt cắt đại dương, chỉ khác điều xảy ra. Hình câu hỏi app ẩn. Câu hỏi hai câu, mười ba và bốn từ.

#### option q5_spread
correct: true
label.en: Sea floor is spreading outwards
label.vi: Đáy biển đang lan rộng ra
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung dọc 4:5, mặt cắt đại dương: sống núi ở giữa, các dải đáy biển đối xứng sáng ở giữa, sẫm dần ra hai bờ; hai bờ đất ở hai mép, mỗi bờ có một bản mờ nằm sát phía trong như vừa lùi ra. Bốn lựa chọn cùng mặt cắt. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): seafloor spreading bands diagram
image.alt.en: New rock at the ridge, pushing the coasts apart
image.alt.vi: Đá mới ở sống núi đẩy hai bờ xa nhau

#### option q5_shrink
correct: false
feedback.en: New rock keeps forming at the ridge, so this ocean is getting wider.
feedback.vi: Đá mới vẫn sinh ra ở sống núi, nên đại dương này đang rộng thêm.
label.en: The ocean is getting smaller
label.vi: Đại dương đang hẹp lại
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng mặt cắt nhưng hai bờ đất xích vào gần nhau, biển hẹp hơn. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): ocean narrowing diagram
image.alt.en: Two coasts closing in on a narrow sea
image.alt.vi: Hai bờ xích lại gần, biển hẹp đi

#### option q5_rivers
correct: false
feedback.en: Rivers bring sand and mud. They cannot line up rock by age like this.
feedback.vi: Sông mang cát và bùn ra biển. Sông không xếp đá theo tuổi như thế này được.
label.en: Rivers carried the rock out to sea
label.vi: Sông mang đá ra biển
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng mặt cắt: hai con sông xanh nhạt chảy từ hai bờ đổ cát nâu ra biển. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): rivers carrying sediment to sea illustration
image.alt.en: Rivers pouring sand into the sea from each coast
image.alt.vi: Sông đổ cát ra biển từ mỗi bờ

#### option q5_still
correct: false
feedback.en: Rock of different ages shows the sea floor has been changing.
feedback.vi: Đá có tuổi khác nhau cho thấy đáy biển vẫn luôn thay đổi.
label.en: The sea floor has stayed the same
label.vi: Đáy biển từ trước tới nay vẫn vậy
image.brief: [hình vẽ] Giấy cắt style E (SK-104), cùng mặt cắt nhưng đáy biển một màu đều, không dải, không sống núi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): flat uniform seafloor diagram
image.alt.en: A flat sea floor all one colour
image.alt.vi: Đáy biển phẳng một màu

### q6
id: 94926ce5-5bf5-4fe9-a4ba-fd53304a039f
format: true_false
version: 2
dok: 3
misconception: continents_never_move
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: The ground under our school moves a little every year.
statement.vi: Mặt đất dưới trường mình năm nào cũng dịch đi một chút.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: Dùng lại hình `read_p1`.
image.alt.en: South America and Africa with matching coastlines
image.alt.vi: Nam Mỹ và châu Phi có bờ biển khớp nhau
hint.en: Think about what lies far below your school.
hint.vi: Em nghĩ xem sâu bên dưới trường em là gì.
explanation_correct.en: A school sits on a plate, and the plate drifts each year.
explanation_correct.vi: Trường học nằm trên một mảng, mà mảng ấy mỗi năm đều trôi đi.
> Soát K10: dựa trên đoạn ba ("carry the continents with them") và đoạn bốn ("Plates still drift slowly today"). Đếm từ EN: lời Na 10; đúng 12; sai 3 · 10; feedback 12; hint 8. SK-192 luật 9: lời Na áp ý vào chỗ bé đứng, vì q4, q5 đã nói các mảng trôi.
explanation_wrong.en: It is true. The school rides on a plate that moves very slowly.
explanation_wrong.vi: Câu này đúng. Ngôi trường đi theo một mảng đang trôi rất chậm.
feedback_false.en: We cannot see it move, but the plate under the school does.
feedback_false.vi: Mình không thấy nó nhúc nhích, nhưng mảng dưới trường vẫn đang trôi.
> DOK 3: kiểm tra lời Na. SK-192 (22/12): Na nói đúng; bé còn nghĩ đất liền đứng yên (ý sai `continents_never_move`) phải cãi lại. `explanation_correct` đứng một mình (thẻ ôn).

## Câu hỏi mở

> Câu "Điều gì sẽ xảy ra…, vì sao" (DOK 3), nối đoạn năm (sống núi tạo đáy biển mới) với đoạn bốn (vài xăng-ti-mét mỗi năm cộng dồn). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: c95e76e2-c451-4893-a776-208acb22aa36
type: open_response
version: 1
dok: 3
prompt.en: If the plates keep drifting, how will the Atlantic Ocean change, and why?
prompt.vi: Nếu các mảng cứ trôi tiếp, Đại Tây Dương sẽ thay đổi thế nào, và vì sao?
image.brief: [hình vẽ] Giấy cắt style E (SK-104), khung ngang: hai bờ đất ở hai mép, đại dương xanh lam ở giữa có sống núi ngầm; phía trên mặt nước một chiếc thuyền buồm nhỏ màu kem để gợi khoảng cách. Không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): ocean between two coasts with ridge illustration
image.alt.en: An ocean with a ridge, between two coasts
image.alt.vi: Đại dương có sống núi, nằm giữa hai bờ
hints.1.en: Think about what happens at the mid-ocean ridge.
hints.1.vi: Em nghĩ xem điều gì xảy ra ở sống núi giữa đại dương.
hints.2.en: Think about tiny steps every year, over millions of years.
hints.2.vi: Em nghĩ tới những bước rất nhỏ mỗi năm, qua hàng triệu năm.
sample.en: The Atlantic will keep getting wider. New sea floor forms at the ridge and pushes the plates apart. A few centimetres a year adds up over millions of years.
sample.vi: Đại Tây Dương sẽ tiếp tục rộng ra. Đáy biển mới sinh ra ở sống núi và đẩy các mảng xa nhau. Vài xăng-ti-mét mỗi năm cộng lại qua hàng triệu năm.
> Câu hỏi mười ba từ; câu mẫu hai mươi chín từ (giới hạn bốn mươi). Hình là điều bé đã thấy (đại dương có sống núi), không phải lý do.

#### point open_ridge
text.en: New sea floor at the ridge
text.vi: Đáy biển mới ở sống núi

#### point open_apart
text.en: Plates move apart
text.vi: Các mảng tách xa nhau

#### point open_add_up
text.en: Tiny steps add up
text.vi: Bước nhỏ cộng dồn lại

## Từ vựng

> Bốn từ core (continent, fossil, supercontinent, mid-ocean ridge), cả bốn in đậm một lần ở phần Đọc. SK-136 (08/12): thay `evidence` và `drift` (id bỏ: 379c8760, 64244d15) vì K14 Scientist không tính Discoverer là "đã học": `evidence` thành "clues" (từ thường); `drift` là từ thường trong `non-concept-words-en.txt` nên không cần ô từ vựng; `continent`, `fossil` nay là từ mới của bài. `plate` không vào danh sách (từ thường). Khối mới `id:` trống, dev chạy `ids`; ảnh dùng lại, không ảnh mới.

### continent
id: 1463d95a-3851-46cf-8960-63e6882005e6
tier: core
term.en: continent
term.vi: châu lục
example.en: Africa is a continent.
example.vi: Châu Phi là một châu lục.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: South America and Africa with matching coastlines
image.alt.vi: Nam Mỹ và châu Phi có bờ biển khớp nhau

### fossil
id: 89151fb9-300b-490b-85bc-53288c134be7
tier: core
term.en: fossil
term.vi: hoá thạch
example.en: A fossil is the bones of an animal turned to stone.
example.vi: Hoá thạch là xương của một con vật đã hoá thành đá.
image.brief: Dùng lại hình `q3_fossils`.
image.alt.en: The same small fossil on each coast
image.alt.vi: Cùng một hoá thạch nhỏ ở mỗi bờ

### supercontinent
id: 5b3b8d16-b912-4293-ae3b-c9a8eba84a8f
tier: core
term.en: supercontinent
term.vi: siêu lục địa
example.en: A supercontinent is many continents joined into one.
example.vi: Siêu lục địa là nhiều châu lục nối lại thành một.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: One giant landmass made of many fitted pieces
image.alt.vi: Một khối đất liền khổng lồ ghép từ nhiều mảnh

### mid_ocean_ridge
id: 581faa05-bd71-4bed-9c6a-fb40c8f87502
tier: core
term.en: mid-ocean ridge
term.vi: sống núi giữa đại dương
example.en: New sea floor is made at the mid-ocean ridge.
example.vi: Đáy biển mới được tạo ra ở sống núi giữa đại dương.
image.brief: Dùng lại hình `read_p5`.
image.alt.en: Underwater mountains where new sea floor forms
image.alt.vi: Dãy núi ngầm nơi đáy biển mới sinh ra

## Thưởng

### iceland_rift
id: afbf0901-7317-4b4d-9de2-2a3ac976009b
set: moving_earth
rarity: common
name.en: The rift in Iceland
name.vi: Khe tách giãn ở Ai-xơ-len
tag.en: Where two plates pull apart on land
tag.vi: Nơi hai mảng tách nhau trên đất liền
fact.en: In Iceland, the ridge rises above the sea. You can walk between two plates!
fact.vi: Ở Ai-xơ-len, sống núi nhô lên khỏi mặt biển. Em có thể đi bộ giữa hai mảng!
image.brief: [ảnh] Khe nứt ở Vườn quốc gia Þingvellir (Ai-xơ-len) mùa đông: vách đá ba-dan đen hai bên khe, tuyết, núi xa (Commons, phạm vi công cộng); không người, không lối đi có khách, không biển báo, không chữ; cắt vuông. (Ảnh chụp dọc lòng khe Almannagjá đều CC BY-SA hoặc có khách, nên dùng ảnh này.) Từ khoá tìm ảnh (EN): Thingvellir rift winter
image.alt.en: A crack between dark rock walls in winter snow
image.alt.vi: Một khe nứt giữa hai vách đá sẫm, có tuyết mùa đông
> [CẦN KIỂM] Þingvellir nằm trong vùng tách giãn giữa mảng Bắc Mỹ và mảng Á-Âu; hai mảng tách nhau khoảng hai xăng-ti-mét mỗi năm. Nguồn (chưa mở): USGS, "This Dynamic Earth: Understanding plate motions" (Iceland); UNESCO, "Þingvellir National Park". `fact` thẻ không trùng `fact` đoạn năm. Tên thẻ không có tên riêng khó đọc (G2, TTS); tên vườn quốc gia chỉ ở brief.

## Ghi chú cho hoạ sĩ

- **Luật bản đồ (`_topic.md`):** `read_p1` chỉ vẽ Nam Mỹ và châu Phi (hình thật đơn giản hoá, không biên giới, không lưới, không tên); `read_p3` siêu lục địa là khối ghép **không** theo hình thật (không có châu Á). Không hình nào khác của bài vẽ châu lục thật. w2 ảnh Trái Đất thật thấy châu Phi, không thấy Đông Nam Á.
- **Ảnh thật:** Trái Đất "Blue Marble" (w2), thẻ thưởng khe nứt Þingvellir mùa đông. Không người làm chủ thể, không chữ, không logo. Đổi sang giấy cắt (designer 03/12, không có ảnh hợp lệ): hoá thạch bò sát nhỏ (`read_p2`), đầu ngón tay (`read_p4`), cả bốn lựa chọn q4 (móng tay vẽ riêng khung dọc, ốc sên, dấu chân trên cát, ô tô trên đường đồi) theo luật một câu một kiểu hình.
- **Giấy cắt style E (SK-104):** bộ màu lớp chung (vỏ nâu đất, manti đỏ cam đất, nước xanh lam); mặt cắt đại dương `read_p5`, `q2_ridge`, bốn lựa chọn q5, thẻ `arrange_ocean`, hình câu hỏi mở cùng một cách vẽ sống núi (dãy núi ngầm thấp có khe ở đỉnh). Bộ dải đáy biển "sáng ở sống núi, sẫm dần ra ngoài" ở `read_p5` và `q5_spread` giống nhau.
- **Chuỗi cùng cảnh (luật khung 8):** bốn lựa chọn w1 cùng hai tấm mảng; ba `think` cùng khung tròn, cùng hai mảnh đất; năm thẻ Chơi cùng khung mặt cắt và đường chân trời; ba hình Dự đoán và bước một, hai, bốn cùng bàn gỗ, cùng tờ giấy; bốn lựa chọn q3 cùng nền hai bờ; bốn lựa chọn q5 cùng mặt cắt đại dương.
- **Thí nghiệm:** không vẽ tay, không vẽ bé; giấy trắng trơn, không chữ. Icon đồ dùng `paper`, `crayons` từ thư viện chung.
- **Ảnh thật: hai** (w2, thẻ thưởng). **Hình vẽ (giấy cắt): ba mươi bảy** (`read_p1` tới `read_p5`; ba `think`; năm thẻ Chơi; bốn lựa chọn w1; ba Dự đoán; ba bước mới; `q2_ridge`; bốn lựa chọn q3; bốn lựa chọn q4; bốn lựa chọn q5; hình câu hỏi mở).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q6 (hiện), từ `continent` | 3 |
| `read_p2` | đoạn hai, thẻ từ `q2_fossil`, hình câu q3 (ẩn) | 3 |
| `read_p3` | đoạn ba, thẻ từ `q2_supercontinent`, từ `supercontinent` | 3 |
| `read_p4` | đoạn bốn, hình câu q4 (ẩn); `q4_nails` là bản vẽ riêng khung dọc | 2 |
| `read_p5` | đoạn năm, hình câu q5 (ẩn), từ `mid_ocean_ridge` | 3 |
| `read_think_slow` | Dừng lại nghĩ (SK-136: không còn thẻ `q2_drift`, từ `drift`; bài 3 `q1_drift` mượn) | 1 (+1 bài 3) |
| `arrange_ocean` | thẻ Chơi, hình câu q1 (hiện) | 2 |
| `arrange_joined` | thẻ Chơi, thẻ từ `q2_continent` | 2 |
| `q3_fossils` | lựa chọn q3, từ `fossil` | 2 |
| `w1_mantle` | lựa chọn w1, hình câu w1 (ẩn) | 2 |
| `exp_pred_match` | Dự đoán, Quan sát | 2 |
| `exp_pred_never` | Dự đoán, bước ba, Quan sát | 3 |
| `exp_pred_rough` | Dự đoán, Quan sát | 2 |
| `exp_s2` | bước hai, hình câu q2 (ẩn) | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: bốn lựa chọn w1, ảnh Trái Đất (w2), `arrange_ocean` (q1), bốn thẻ q2, bốn lựa chọn q3, bốn lựa chọn q4, bốn lựa chọn q5, `read_p1` (q6). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `single_choice` (w1, ôn `trai-dat-chuyen-dong/cac-lop-cua-trai-dat`, soạn cùng lượt), `true_false` (w2, ôn `be-mat-trai-dat/cac-chau-luc-va-dai-duong`). Đọc: `read_passage` (năm đoạn, `stop.after: 3`, ba `think`, một `fact` ở đoạn năm, bốn từ in đậm, bốn từ in đậm: `fossils`, `supercontinent`, `continents`, `mid-ocean ridge`), `word_list` (bốn từ core: `continent`, `fossil`, `supercontinent`, `mid_ocean_ridge`). Chơi: `arrange_board` `row` (năm ô, `fixed: arrange_s1`, bốn thẻ bé đặt). Thí nghiệm: `home_experiment` (hai đồ dùng `paper`, `crayons`; ba Dự đoán; bốn bước, bước ba có `adult.*`; ba Quan sát). Quiz: `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `multi_choice` (ba đúng), `single_choice` ×2. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `iceland_rift` (`common`, bộ `moving_earth`).
- **Tham chiếu:** `misconception: continents_never_move` (q6) → `_topic.md`. `recall_from.lesson`: bài 1 cùng chủ đề (chạy `ids` bài 1 trước, hoặc hai lượt) và Discoverer `be-mat-trai-dat/cac-chau-luc-va-dai-duong`. Ảnh w2 có thể chép nguyên mục Discoverer.
- **Số từ (đếm tay, máy đếm lại):** năm đoạn 28 · 44 · 40 · 38 · 44 = 194; câu Dừng lại nghĩ mười hai; mục tiêu thí nghiệm 10; bước dài nhất 14 (cộng `adult` 19); giải thích 31; câu hỏi mở 13; câu mẫu 29; ý chính 11 · 11 · 11. Câu EN dài nhất trong đoạn đọc mười hai từ.
- **SK-136 (08/12):** viết lại năm đoạn; `term_keys: continent, fossil, supercontinent, mid_ocean_ridge` (bỏ `evidence`, `drift`); hai vocab mới `continent`, `fossil` (id trống); `q2` đổi thành Từ mới `supercontinent` nên `version` 2 (bank `q2_supercontinent`, `q2_continent`, `q2_fossil`, `q2_ridge`); thêm `> Câu hỏi trục`. K14 = 4 (continent, fossil, supercontinent, mid-ocean ridge). Không ảnh mới thừa; ảnh `q2_evidence`, `q2_drift` bỏ.
- **An toàn (tự rà):** đồ dùng không có chữ cấm; xé bằng tay, không kéo; bút sáp không đưa lên miệng (`safety`); không chụp, quay, gửi.
- **Giọng đọc:** VI không chữ số; nghe thử "Pan-gê-a", "siêu lục địa", "sống núi giữa đại dương", "Ai-xơ-len", "xăng-ti-mét", "hàng nghìn ki-lô-mét". EN nghe thử "Pangaea", "supercontinent", "mid-ocean ridge", "Iceland".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** coast, puzzle, fossil, supercontinent, drift, ridge, fingernails, rift.
