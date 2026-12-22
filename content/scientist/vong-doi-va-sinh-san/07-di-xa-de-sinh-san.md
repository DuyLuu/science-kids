---
id: 5488422d-f984-40a2-b660-1b1dfd8de821
topic: vong-doi-va-sinh-san
slug: di-xa-de-sinh-san
order: 7
stage: apply
est_minutes: 13
sensitive: false
archived: false
ai_draft: true
thinking_tool: feedback_loop
---

## Tiêu đề
en: Long journeys to breed
vi: Đi thật xa để sinh sản
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 7).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-106, ngày 04/12/2026 (người B, soạn bài 5–8). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain why some animals travel far to breed, then return.
vi: Em giải thích được vì sao có con vật đi thật xa để sinh sản, rồi quay về.
> Stage `apply`: áp ý "vòng đời" của bài 1–3 vào những con vật mà mỗi chặng vòng đời ở một nơi khác nhau. Góc Scientist (`_topic.md` Danh sách bài): **vì sao** quay về nơi sinh; ví dụ cá hồi (chính), cá chình, nhạn biển Bắc Cực; thẻ thưởng cua đỏ.
> G4: Discoverer *Đại dương* bài 6 đã dạy cá voi lưng gù, rùa biển di cư (`migrate`, `journey`, `nest`, `hatch` core); Discoverer *Sông, hồ* bài 4 dạy chim di cư dừng ở vùng ngập nước; bài 7 của chủ đề đó có `freshwater` (core), `tadpole` (extra). Bài này không nhắc cá voi, rùa, chim dừng chân; các từ đó dùng không in đậm. Điều mới: bãi sinh sản khác nơi kiếm ăn; vì sao trứng cần nơi riêng; bản năng; lần theo mùi về đúng con suối; hai chiều ngược nhau (cá hồi, cá chình).
> Phù hợp tuổi (ticket SK-106): chỉ nói "đẻ trứng", "đẻ trứng dưới nước" (`spawn`), không tả giao phối. Không cảnh săn mồi (không gấu bắt cá hồi).
> Không thí nghiệm (không nuôi, bắt con vật; bài 6 đã có thí nghiệm).
> G5: ví dụ khắp thế giới (sông vùng lạnh, biển ấm xa, Bắc Cực, Nam Cực, đảo Giáng Sinh ở thẻ thưởng); không bản đồ đường di cư thật.

## Ý chính
1.en: Some animals travel very far to reach the place where they breed.
1.vi: Có những con vật đi rất xa để tới nơi chúng sinh sản.
2.en: A salmon hatches in a stream, grows at sea, then swims home.
2.vi: Cá hồi nở trong suối, lớn ngoài biển, rồi bơi về nhà.
3.en: A good place keeps eggs and young safe and well fed.
3.vi: Một nơi tốt giữ cho trứng và con non an toàn, đủ ăn.
> Từ cụ thể tới trừu tượng: có con vật đi xa để sinh sản → một vòng đời trọn vẹn (cá hồi) → quy luật chung: nơi đẻ phải hợp với trứng và con non. Câu EN mười hai, mười hai, mười một từ; không thuật ngữ trong ý chính (K8; `spawn`, `breeding ground` chỉ ở đoạn đọc và từ vựng).
> K1–K16 (SK-143, 08/12): bậc viết lại chữ (nặng trượt K1, K3, K4, K5, K8 ở lời đọc cũ; luật xếp dựng lại, nhưng không đổi thứ tự đoạn, Chơi, ảnh đoạn; đổi hai thẻ q1); trước trượt 9/16 (K1, K3, K4, K5, K8, K11, K13, K15, K16) → sau 0/16 (đếm tay); K14 = 4 (spawn, instinct, upstream, breeding ground; nhóm dưới bỏ khỏi chữ: migrate, journey, freshwater; còn hatch, tadpole, toad; tên sinh vật cụ thể có ảnh: salmon, eel, tern, toad, ghi để pm nhận ở mức bài).
> Soát K5, K8, K10, K13: K5 câu hỏi trục + câu hỏi đầu đoạn ba và câu "So why do they all go?" ở đoạn năm, từ nối "So", "Then", "Years later"; K8 ba ý không thuật ngữ; K10 mỗi câu Quiz dựa trên đoạn đọc (q5 thêm bài 03 như cũ); K13 giải thích đều có lý do.
> Ghép ý chính với **câu đầu** đoạn đọc (đếm tay, dev chạy `validate --key-points`): ý một ↔ đoạn một ("A family may travel far to meet at one special place.": travel, far, place = 3); ý hai ↔ đoạn hai ("A salmon hatches in a stream, from an egg hidden in gravel.": salmon, hatch, stream = 3); ý ba ↔ đoạn bốn ("A good home keeps young animals safe and well fed.": good, keep, young, safe, well, fed = 6). Đoạn năm ("Other animals travel in other ways.") chung ý một hai từ (animal, travel), thua đoạn một (3). Bảng [1, 2, 4] giữ nguyên.

## Khởi động

> Hai câu `true_false`, một Đúng một Sai, DOK một. w1 ôn Discoverer *Đại dương* bài 6 (di cư là đi xa mỗi năm rồi quay về; nền cho đoạn một), w2 ôn bài 3 (ếch đẻ trứng dưới nước; nền cho câu q5). Giãn cách: bài 3 khoảng bốn ngày; bài Discoverer ôn dài hạn.
> Người A đổi slug bài 3 thì sửa `recall_from`. Nếu bài 3 có hình ao ếch hợp, designer đổi w2 sang "Dùng lại hình …" của bài đó và sửa bảng số chỗ.

### w1
id: de27d853-d6a6-42f5-83f1-c9e321a7d0e8
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: dai-duong/ca-voi-va-rua-bien-di-xa
prompt.en: Many cranes fly far each year, then come back.
prompt.vi: Nhiều loài sếu mỗi năm bay đi thật xa, rồi quay trở lại.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang: một đàn sếu xám bay dài thành hàng trên những dãy đồi xanh và một con sông uốn khúc, trời chiều cam nhạt. Không mũi tên, không chữ, không người, không bản đồ. Từ khoá tìm ảnh (EN): cranes flying in a line over hills illustration
image.alt.en: A long line of cranes flying over green hills
image.alt.vi: Đàn sếu bay thành hàng dài trên đồi xanh
answer: true
hint.en: Think about birds that leave when winter comes.
hint.vi: Em nghĩ tới những loài chim rời đi khi mùa đông tới.
explanation_correct.en: Yes. Many cranes leave each year and return, so their trip is there and back.
explanation_correct.vi: Đúng rồi. Nhiều loài sếu đi rồi quay về mỗi năm, nên chuyến đi là đi và về.
explanation_wrong.en: It is true. Many cranes fly far each year and come back.
explanation_wrong.vi: Câu này đúng. Nhiều loài sếu bay đi thật xa mỗi năm rồi quay về.
feedback_false.en: Many cranes leave and return each year, like a trip there and back.
feedback_false.vi: Nhiều loài sếu đi rồi quay về mỗi năm, như một chuyến đi và về.
> Hình là đàn sếu (không phải cá voi, rùa của bài Discoverer, không phải chim dừng ở vùng ngập nước), để không lặp hình bài khác. SK-143 (F), K14/K11: bỏ từ `migrate` và câu "định nghĩa → tên" (còn một câu định nghĩa → tên ở q1); câu nói về sếu cho khớp hình; cùng ý ôn "đi xa rồi quay về" nên `version` giữ 1. [CẦN KIỂM] Nhiều loài sếu di cư theo mùa (sếu đầu đỏ, sếu cổ trắng); có quần thể sếu sống một chỗ, nên câu nói "nhiều loài", không nói mọi loài.

### w2
id: c8b83776-4d1a-45d7-836d-7da792e1a821
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: vong-doi-va-sinh-san/vong-doi-ech-va-con-trung
prompt.en: Frogs lay their eggs on dry land, far from any water.
prompt.vi: Ếch đẻ trứng trên đất khô, xa mọi nguồn nước.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang: một con ếch xanh ngồi trên lá súng giữa ao, vài cây cỏ nến ở bờ, không thấy trứng (không lộ đáp án). Không mũi tên, không chữ, không người. Từ khoá tìm ảnh (EN): frog sitting on lily pad in pond illustration
image.alt.en: A green frog sitting on a lily pad
image.alt.vi: Con ếch xanh ngồi trên lá súng
answer: false
hint.en: Think about where tadpoles live.
hint.vi: Em nghĩ xem nòng nọc sống ở đâu.
explanation_correct.en: Right. Frogs lay eggs in water, and the tadpoles live there too.
explanation_correct.vi: Đúng vậy. Ếch đẻ trứng dưới nước, và nòng nọc cũng sống ở đó.
explanation_wrong.en: It is false. Frog eggs need water, because tadpoles live in it.
explanation_wrong.vi: Câu này sai. Trứng ếch cần nước, vì nòng nọc sống dưới nước.
feedback_true.en: Frog eggs dry out on land. Frogs lay them in ponds.
feedback_true.vi: Trứng ếch để trên cạn sẽ khô. Ếch đẻ trứng ở ao.
> Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn). Ôn bài 3 (người A) ở mức "ếch đẻ trứng dưới nước, nòng nọc sống dưới nước": nếu bài 3 không dạy ý này thì đổi câu. [CẦN KIỂM] Phần lớn loài ếch đẻ trứng dưới nước; vài loài nhiệt đới đẻ trên lá, chỗ đất ẩm sát nước. Câu nói về "frogs" chung, nên đáp án Sai vẫn đúng ("far from any water"). Nguồn (chưa mở): Encyclopaedia Britannica, "Frog: reproduction".

## Đọc

> Câu hỏi trục: Why do some animals travel so far to breed? · Vì sao có con vật đi thật xa để sinh sản?
> Viết lại 08/12 (SK-143, content-editor F, nháp AI), đếm tay: năm đoạn, 211 từ EN (40 · 38 · 41 · 47 · 45); câu EN dài nhất 12 từ; ký tự EN (bỏ `**`) 196 · 186 · 239 · 237 · 223; ký tự VI 194 · 185 · 239 · 222 · 217. **Đoạn > 230: EN đoạn ba 239, đoạn bốn 237; VI đoạn ba 239; không đoạn nào > 245.**
> Mạch: một chuyến đi xa của cả nhà để gặp nhau (đoạn một, quen) → con vật cũng vậy, để sinh sản; ăn một nơi, sinh con nơi khác → cá hồi: nở trong suối, lớn ngoài biển, về nhà đẻ trứng (hai) → làm sao một con cá tìm đúng một con sông: bản năng, mùi, bơi ngược dòng (ba, trả lời Dừng lại nghĩ) → nơi tốt giữ con non an toàn, đủ ăn; suối hợp với trứng, biển thì không (bốn) → con vật khác đi cách khác; vì sao đều đi xa: nơi tốt cho trứng chưa chắc là nơi kiếm ăn (năm, trả lời câu hỏi trục).
> Dừng lại nghĩ sau đoạn hai: cá hồi ở ngoài biển xa, làm sao tìm về con sông của mình; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: spawn (đoạn hai), instinct, upstream (đoạn ba), breeding ground (đoạn bốn), mỗi từ đứng sau câu tả (K3). `hatch` là từ nhóm dưới, không in đậm. Bỏ khỏi chữ đoạn đọc: `migrate`, `journey`, `freshwater` (thành "stream water"), "oxygen", "rapids", số "thousands of kilometres" (K16), câu "Long summer days…" (K15). Không nhắc cá hồi chết sau khi đẻ trứng; không nhắc cá chình, nhạn biển chết.
> Hình: hai ảnh thật (cá hồi đỏ bơi ngược dòng; nhạn biển Bắc Cực bay) và ba hình giấy cắt (nơi kiếm ăn và bãi sinh sản; trứng cá hồi trong sỏi; suối và biển).

### read
id: 7847817a-5cf6-44ed-b512-f334f5ce90aa
type: read_passage
version: 1
stop.after: 2
stop.question.en: The adult salmon are far out at sea. How do they find their home river?
stop.question.vi: Cá hồi trưởng thành đang ở ngoài biển xa. Làm sao chúng tìm được con sông quê nhà?

#### paragraph read_p1
text.en: A family may travel far to meet at one special place. Some animals do too, to breed. That means to have young. They feed in one place but have their young in another. So the long trip is worth it.
text.vi: Cả nhà có thể đi xa để gặp nhau ở một nơi đặc biệt. Có con vật cũng vậy, để sinh sản. Sinh sản là có con non. Chúng kiếm ăn ở một nơi nhưng sinh con ở nơi khác. Vì vậy chuyến đi dài là đáng giá.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), mẫu `twoPlaces` khung ngang chia đôi mềm: bên trái biển xanh rộng có một đàn cá bạc và nhiều sinh vật nhỏ (nơi kiếm ăn); bên phải một con suối trong chảy giữa đồi xanh, dưới đáy suối có một ổ trứng cam nhỏ trong sỏi (bãi sinh sản); một dải nước bạc mảnh nối hai nơi. Không mũi tên, không chữ, không số, không bản đồ. Từ khoá tìm ảnh (EN): feeding place sea versus breeding stream illustration
image.alt.en: A rich sea beside a quiet stream
image.alt.vi: Một bên biển nhiều thức ăn, một bên con suối yên tĩnh
> [CẦN KIỂM] Nhiều loài di cư giữa nơi kiếm ăn và nơi sinh sản vì hai nơi có điều kiện khác nhau (thức ăn cho con trưởng thành; nơi an toàn, đủ thức ăn cho trứng và con non). Nguồn (chưa mở): Encyclopaedia Britannica, "Migration (animal)"; National Geographic Education, "Migration" (chỉ đọc đối chiếu).
> [CẦN KIỂM] So sánh mới (K4): "cả nhà đi xa để gặp nhau ở một nơi đặc biệt" cho chuyến đi xa của con vật: đúng ở điểm "đi xa vì ở đó có điều mình cần"; khác ở chỗ con vật đi theo bản năng, không "hẹn gặp". Câu sau nói rõ "Some animals do too, to breed". K15 đoạn một: sự kiện mới 3 (con vật đi xa để sinh sản; ăn một nơi, sinh con nơi khác; chuyến đi đáng giá), câu đỡ 2 (cả nhà, giải nghĩa "breed"). `breed` giải nghĩa bằng "to have young" (lời thường; không tả cách).

#### paragraph read_p2
text.en: A salmon hatches in a stream, from an egg hidden in gravel. The young fish swim down to the sea, with lots of food. Years later, the grown fish swim home and lay eggs. We say they **spawn**.
text.vi: Cá hồi nở trong một con suối, từ quả trứng giấu trong sỏi. Cá con bơi xuôi ra biển, nơi có nhiều thức ăn. Nhiều năm sau, cá lớn bơi về nhà và đẻ trứng. Ta nói chúng đẻ trứng dưới nước.
image.brief: [hình vẽ] Giấy cắt style E (SK-106): cận cảnh trứng cá hồi màu cam hồng tròn nằm giữa sỏi đá dưới nước suối trong (designer 04/12: ảnh hợp giấy phép chỉ có bản 371 điểm ảnh, dưới mức 600, nên vẽ). Không tay, không dụng cụ, không mũi tên, không chữ. Từ khoá tìm ảnh (EN): salmon eggs in gravel streambed illustration
image.alt.en: Round orange salmon eggs among stones in a stream
image.alt.vi: Trứng cá hồi tròn màu cam giữa sỏi trong suối
> [CẦN KIỂM] Cá hồi (Đại Tây Dương, Thái Bình Dương) đẻ trứng trong ổ sỏi ở suối nước ngọt mát; cá con sống ở suối một tới vài năm rồi ra biển; lớn ở biển một tới năm năm rồi về đẻ. Cá hồi Thái Bình Dương chết sau khi đẻ; cá hồi Đại Tây Dương có con về đẻ nhiều lần. Nguồn (chưa mở): NOAA Fisheries, "Atlantic salmon", "Sockeye salmon"; U.S. Fish and Wildlife Service, "Pacific salmon life cycle". Chữ cho trẻ không nói cá chết sau khi đẻ. Thuật ngữ VI `spawn` "đẻ trứng" (sách Sinh học: "đẻ trứng", "sinh sản"); "bãi đẻ".

#### think read_think_smell
label.en: They follow its smell
label.vi: Chúng lần theo mùi
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung tròn nền xanh biển: một con cá hồi bạc gần cửa sông, vài dải nước mờ màu xanh lục từ sông lan ra biển uốn quanh đầu cá. Ba lựa chọn Dừng lại nghĩ cùng khung tròn, cùng con cá, cùng cửa sông. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): salmon at river mouth following scent illustration
image.alt.en: A salmon near a river mouth, river water curling round
image.alt.vi: Cá hồi gần cửa sông, dải nước sông uốn quanh

#### think read_think_any
label.en: They swim into any river
label.vi: Chúng bơi vào sông nào cũng được
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: con cá hồi bơi về phía ba cửa sông giống nhau, chưa chọn cửa nào. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): salmon facing three river mouths illustration
image.alt.en: A salmon facing three river mouths that look alike
image.alt.vi: Cá hồi trước ba cửa sông giống nhau

#### think read_think_moon
label.en: They follow the Moon
label.vi: Chúng đi theo Mặt Trăng
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: con cá hồi trên mặt biển đêm, Mặt Trăng tròn trắng phía trên. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): salmon under full moon at sea illustration
image.alt.en: A salmon at sea under a full Moon
image.alt.vi: Cá hồi trên biển dưới trăng tròn
> Ba hình là kết quả, không chấm; đoạn ba trả lời. Câu hỏi hai câu, tám và bảy từ; lựa chọn dài nhất năm từ.

#### paragraph read_p3
text.en: How does a fish find one river in the whole sea? Nobody teaches salmon the way home. We call this **instinct**. Near the coast, they follow smell. Each river smells different, like your home. Then they swim against the flowing water, **upstream**.
text.vi: Làm sao một con cá tìm được đúng một con sông giữa cả biển? Không ai dạy cá hồi đường về nhà. Ta gọi đó là bản năng. Gần bờ biển, chúng lần theo mùi. Mỗi con sông có mùi riêng, như nhà em. Rồi chúng bơi chống dòng nước, tức là ngược dòng.
image.brief: [ảnh] Cá hồi đỏ (sockeye) màu đỏ thẫm đầu xanh bơi thành đàn ngược dòng một con suối nông, nước trong. Ảnh U.S. Fish and Wildlife Service, NPS hay Bureau of Land Management (phạm vi công cộng; đọc dòng credit) hay Commons CC0, CC BY; không người, không gấu, không chim bắt cá, không lưới, không chữ. **Khác** ảnh câu q6 (cá nhảy thác). Từ khoá tìm ảnh (EN): sockeye salmon swimming upstream shallow creek
image.alt.en: Red salmon swimming together up a shallow stream
image.alt.vi: Đàn cá hồi đỏ bơi ngược một con suối nông
> [CẦN KIỂM] Cá hồi ngoài biển định hướng nhờ từ trường Trái Đất (có bằng chứng); gần bờ, chúng nhận ra mùi riêng của dòng suối nơi chúng lớn lên (in dấu mùi khi còn nhỏ) và bơi ngược dòng về đúng nơi đó; phần lớn về đúng suối sinh, một phần nhỏ đi lạc sang suối khác. Nguồn (chưa mở): Hasler & Scholz (1983), *Olfactory imprinting and homing in salmon*; Putman et al. (2013), *Current Biology*, "Evidence for geomagnetic imprinting as a homing mechanism in Pacific salmon"; NOAA Fisheries, "Salmon homing". Chữ cho trẻ chỉ nói mùi (không dạy từ trường, để khỏi quá tải). Câu "born with an instinct to return" và "remember" không mâu thuẫn: muốn quay về là bản năng, mùi sông là điều nhớ.
> [CẦN KIỂM] So sánh mới (K4): "mỗi con sông có mùi riêng, như nhà em" cho việc cá hồi nhận ra sông quê bằng mùi: đúng ở điểm "mỗi nơi có mùi riêng, ta nhận ra nơi mình sống"; khác ở chỗ cá "nhớ" mùi từ khi còn nhỏ (không nói thêm). Chữ bỏ "remember" và "rapids" (K15: ≤ 3 sự kiện mới: bản năng; lần theo mùi; bơi ngược dòng). K1: câu đầu là câu hỏi quen, không thuật ngữ. Giải nghĩa `instinct` bằng "nobody teaches" (câu trước), tên sau ("We call this instinct").

#### paragraph read_p4
text.en: A good home keeps young animals safe and well fed. For salmon eggs, that home is a cool, clean stream. We call it a **breeding ground**. The sea is too salty for eggs, and full of egg-eaters. So the long trip gives the eggs their best chance.
text.vi: Một nơi ở tốt giữ cho con non an toàn và đủ ăn. Với trứng cá hồi, nơi ấy là con suối mát và sạch. Ta gọi đó là bãi sinh sản. Biển quá mặn với trứng, và có nhiều loài ăn trứng. Vì vậy chuyến đi dài cho trứng cơ hội tốt nhất.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), mẫu `streamVsSea` khung ngang 2:1 chia đôi (dùng chung cho câu hỏi mở 5:2): bên trái mặt cắt con suối nông, nước trong xanh nhạt có vài bọt khí trắng nhỏ, ổ trứng cam trong sỏi, không có cá lớn; bên phải mặt cắt biển xanh sẫm, cùng một ổ trứng cam trôi giữa nước, nhiều cá to há miệng gần đó (không cắn, không máu). Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): salmon eggs safe in stream versus open sea predators illustration
image.alt.en: Eggs safe in a stream, eggs at risk at sea
image.alt.vi: Trứng an toàn trong suối trong, trứng gặp nguy ngoài biển
> [CẦN KIỂM] Trứng cá hồi cần nước ngọt lạnh, giàu ô-xy chảy qua sỏi; trứng và cá bột không chịu được nước mặn (cá con chỉ chịu nước mặn sau khi biến đổi thành cá con ra biển, "smolt"). Biển nhiều loài ăn trứng, cá bột hơn suối đầu nguồn. Nguồn (chưa mở): NOAA Fisheries, "Salmon life cycle: eggs and alevins"; U.S. Fish and Wildlife Service, "Salmon in the classroom" (chỉ đọc đối chiếu). Đoạn này bác ý sai `breeding_place_any` (câu q6).
> [CẦN KIỂM] So sánh mới (K4): "một nơi ở tốt giữ cho con non an toàn và đủ ăn" cho bãi sinh sản: đúng ở điểm "an toàn, đủ ăn"; chữ đã nói "nơi ở của trứng", không so với nhà người. K15 đoạn bốn: sự kiện mới 3 (suối là nơi ở tốt của trứng; biển quá mặn, nhiều loài ăn trứng; chuyến đi cho trứng cơ hội tốt nhất), câu đỡ 2 (câu mở "good home", câu đặt tên). Bỏ "full of oxygen", "freshwater" (K14).

#### paragraph read_p5
text.en: Other animals travel in other ways. Eels grow up in rivers, then lay eggs far out at sea. Arctic terns fly from the south to breed in the north. So why do they all go? A good place for eggs is not always where animals feed.
text.vi: Con vật khác đi theo cách khác. Cá chình lớn ở sông, rồi đẻ trứng ngoài biển xa. Nhạn biển bay từ phương nam lên phương bắc để sinh sản. Vậy vì sao chúng đều đi xa? Nơi tốt cho trứng chưa chắc là nơi con vật kiếm ăn.
image.brief: [ảnh] Một con nhạn biển Bắc Cực (Arctic tern) trắng mũ đen mỏ đỏ đang bay trên nền trời xanh, cánh dang rộng. Ảnh U.S. Fish and Wildlife Service hay NOAA (phạm vi công cộng; đọc dòng credit) hay Commons CC0, CC BY; không người, không chữ, không con mồi bị bắt. Từ khoá tìm ảnh (EN): Arctic tern in flight blue sky USFWS
image.alt.en: A white tern with a black cap flying
image.alt.vi: Con nhạn biển trắng đầu đen đang bay
> [CẦN KIỂM] (1) Cá chình châu Âu (*Anguilla anguilla*) lớn ở sông, hồ châu Âu, bơi khoảng năm tới sáu nghìn ki-lô-mét tới biển Sargasso để đẻ; ấu trùng trôi về châu Âu. (2) Nhạn biển Bắc Cực sinh sản ở vùng Bắc Cực, cận Bắc Cực mùa hè và trú đông ở vùng biển quanh châu Nam Cực; một năm bay khoảng bảy mươi nghìn ki-lô-mét (Egevang và cộng sự, 2010, *PNAS*). Ngày hè dài ở vùng cực cho nhiều giờ kiếm ăn cho chim non. Nguồn (chưa mở): Encyclopaedia Britannica, "European eel", "Arctic tern"; Egevang et al. (2010), "Tracking of Arctic terns reveals longest animal migration"; U.S. Fish and Wildlife Service, "Arctic tern". Chữ cho trẻ không nêu tên biển Sargasso.

### new_words
id: b1374bee-181f-436a-b71e-6108ed39a330
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: spawn, instinct, upstream, breeding_ground

## Chơi

> **Vòng** `arrange_board` / `cycle` (khớp `thinking_tool: feedback_loop`): vòng đời cá hồi, mỗi chặng ở một nơi. Sáu ô, ô một đặt sẵn (trứng nằm trong sỏi ở suối mát; `cycle` bắt buộc ô mốc), bé đặt năm thẻ: cá con nở và lớn trong suối → bơi xuôi ra biển → kiếm ăn, lớn lên ngoài biển nhiều năm → lần theo mùi về đúng con sông → bơi ngược dòng, đẻ trứng trong sỏi → về ô đầu. Chế độ `check_all`.
> Bậc 2 (cột Scientist bảng SK-081: `cycle` có mốc, không nhãn mũi tên). Mỗi nhãn nói rõ cá đang ở đâu (suối, xuôi ra biển, biển, cửa sông, ngược dòng), nên chỉ có một thứ tự đúng. Năm thẻ bé đặt nằm trong `arrange_card_count`. Có hình nền (khung 5:6).
> Sáu thẻ vuông giấy cắt cùng mẫu `salmonCycle` (một kiểu hình). Không trùng câu Quiz: q1 gọi tên "đẻ trứng" (`spawn`), q2 so cá hồi với cá chình, q4 hỏi vì sao cá con ra biển, không hỏi lại vòng này.
> Kề nhau: bài 6 `row`, bài 8 `axis`. Bài 5 cũng `cycle` nhưng không liền kề (R2 chỉ cấm hai bài liền nhau).

### arrange
id: 98131163-f24f-4cdd-ba77-d236fdf495d8
type: arrange_board
version: 1
layout: cycle
prompt.en: Follow a salmon through its whole life cycle, from river to sea and back.
prompt.vi: Em theo một con cá hồi đi trọn vòng đời, từ sông ra biển rồi trở về nhé.
fixed: arrange_s1
background_image.brief: [hình vẽ] Nền giấy cắt style E (SK-106), khung 5:6: góc trên bên trái là đồi xanh có con suối nhỏ chảy xuống, uốn thành con sông qua giữa khung, đổ ra biển xanh rộng ở nửa dưới. Không cá, không trứng (để các thẻ nói), không mũi tên, không chữ, không số, không bản đồ. Từ khoá tìm ảnh (EN): stream to river to sea landscape background illustration
background_image.alt.en: A stream running down hills to the sea
background_image.alt.vi: Con suối chảy từ đồi xuống sông rồi ra biển
messages.start.en: The eggs lie in a cool stream. What happens to them first?
messages.start.vi: Trứng nằm trong con suối mát. Điều gì xảy ra với trứng trước tiên?
messages.done.en: Yes! Hatch, swim to sea, grow, smell the way home, then spawn.
messages.done.vi: Đúng rồi! Nở ra, bơi ra biển, lớn lên, lần mùi về nhà, rồi đẻ trứng.

#### slot arrange_s1
answer: arrange_eggs

#### slot arrange_s2
answer: arrange_hatch

#### slot arrange_s3
answer: arrange_down

#### slot arrange_s4
answer: arrange_sea

#### slot arrange_s5
answer: arrange_smell

#### slot arrange_s6
answer: arrange_spawn

#### card arrange_eggs
label.en: Eggs lie in gravel in a cool stream
label.vi: Trứng nằm trong sỏi ở con suối mát
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ vuông mẫu `salmonCycle`: mặt cắt đáy suối nông, ổ trứng cam tròn giữa sỏi xám, nước trong. Sáu thẻ cùng bộ màu, cùng kiểu mặt cắt, mỗi thẻ một chặng. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): salmon eggs in stream gravel illustration
image.alt.en: Orange eggs tucked among grey stones in a stream
image.alt.vi: Trứng cam nằm giữa sỏi xám trong suối

#### card arrange_sea
label.en: They grow big at sea
label.vi: Lớn lên ngoài biển
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: biển xanh sẫm rộng, ba con cá hồi bạc to khoẻ bơi giữa đàn cá nhỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): big silver salmon in open ocean illustration
image.alt.en: Big silver salmon swimming in the open sea
image.alt.vi: Cá hồi bạc to bơi giữa biển khơi
feedback.en: Young salmon must reach the sea before they can feed there.
feedback.vi: Cá hồi con phải ra tới biển rồi mới kiếm ăn ở đó được.

#### card arrange_spawn
label.en: They spawn upstream
label.vi: Ngược dòng, đẻ trứng
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: hai con cá hồi đỏ thẫm ở đáy suối nông, đang dùng đuôi khoét một hố sỏi nhỏ, vài trứng cam trong hố. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): red salmon making nest in stream gravel illustration
image.alt.en: Two red salmon at a gravel nest in a stream
image.alt.vi: Hai con cá hồi đỏ bên ổ sỏi trong suối
feedback.en: First they must find the right river. How do they do that?
feedback.vi: Trước hết chúng phải tìm đúng con sông. Chúng làm thế nào?

#### card arrange_hatch
label.en: Young salmon hatch
label.vi: Cá hồi con nở ra
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: vài con cá hồi con nhỏ có chấm sẫm hai bên thân bơi giữa sỏi trong suối. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): young salmon fry in stream illustration
image.alt.en: Tiny spotted young fish among stream stones
image.alt.vi: Những cá con nhỏ có chấm giữa sỏi suối
feedback.en: Everything starts with the eggs in the stream. What comes out of them?
feedback.vi: Mọi thứ bắt đầu từ trứng trong suối. Từ trứng nở ra gì?

#### card arrange_smell
label.en: Smell leads them home
label.vi: Lần theo mùi về sông
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: một con cá hồi to ở cửa sông, vài dải nước mờ xanh lục từ sông lan ra uốn quanh đầu cá. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): adult salmon at river mouth illustration
image.alt.en: A big salmon at a river mouth
image.alt.vi: Cá hồi to ở cửa sông
feedback.en: They come home only after growing big at sea.
feedback.vi: Chúng chỉ về nhà sau khi đã lớn ngoài biển.

#### card arrange_down
label.en: They swim downriver to the sea
label.vi: Chúng bơi xuôi dòng ra biển
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: một đàn cá hồi nhỏ màu bạc bơi xuôi theo dòng sông rộng, phía trước là biển. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): young silver salmon swimming downriver illustration
image.alt.en: Small silver fish heading down a wide river
image.alt.vi: Đàn cá bạc nhỏ bơi xuôi dòng sông rộng
feedback.en: The young fish grow in the stream before they leave.
feedback.vi: Cá con lớn lên trong suối rồi mới rời đi.
> Thẻ trong file không theo thứ tự đúng. `feedback` nói điều xảy ra trước, không nói ô số mấy; thẻ ô mốc `arrange_eggs` không có `feedback`. `prompt` mười bốn từ, `start` mười một từ (hai câu), `done` mười một từ; nhãn dài nhất chín từ; `feedback` dài nhất mười hai từ.
> [CẦN KIỂM] Vòng đơn giản hoá (nguồn ở đoạn hai): trứng → cá bột (alevin) → cá con (fry, parr) → cá con ra biển (smolt) → cá trưởng thành ở biển → về sông đẻ. Thẻ gộp cá bột và cá con làm một chặng.

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `fill_blank_bank` (q1, câu Từ mới), `multi_choice` (q2, năm lựa chọn, **một** đáp án đúng), `true_false` (q3; q6 lời Na), `single_choice` bốn lựa chọn (q4, q5). Một câu misconception: q6 `breeding_place_any` (thêm vào `_topic.md`).
> Dãy format fbb · mc · tf · sc · sc · tf. Khác bài 6 (tf · fbb · sc · mc · sc · tf) và bài 8 (tf · fbb · os · sc · sc · tf).
> Câu q5 (DOK 3) áp ý bài này và bài 3 (trứng ếch, cóc cần nước) vào con cóc đi về ao. Kiểu hình: q1, q2, q4, q5 toàn giấy cắt; q3 một hình giấy cắt; q6 một ảnh chụp.

### q1
id: e7456f85-1064-4bbd-9ece-23d102f0b4da
format: fill_blank_bank
version: 2
dok: 1
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_eggs`.
image.alt.en: Orange eggs tucked among grey stones in a stream
image.alt.vi: Trứng cam nằm giữa sỏi xám trong suối
sentence.en: The salmon reach their home stream at last. There, they lay their eggs in the gravel. They have come home to {1}.
sentence.vi: Cuối cùng cá hồi cũng về tới con suối quê nhà. Ở đó, chúng đẻ trứng trong sỏi. Chúng về nhà để {1}.
answers: q1_spawn
hint.en: Think about the new word for laying eggs in water.
hint.vi: Em nghĩ tới từ mới chỉ việc cá hồi làm khi về tới suối.
explanation_correct.en: Yes. When fish lay their eggs in water, they spawn.
explanation_correct.vi: Đúng rồi. Từ mới này chỉ việc cá đẻ trứng dưới nước.
explanation_wrong.en: The word is spawn. It means laying eggs in water.
explanation_wrong.vi: Từ cần điền là đẻ trứng. Từ này chỉ việc cá đẻ trứng dưới nước.
> SK-143 (F), K11/K14: bỏ hai thẻ lấp chỗ `migrate` (từ nhóm dưới, đã nói trong câu) và `hibernate` (không có trong bài, không bé nào nghĩ cá hồi ngủ đông); thay `feed`, `grow` (ý sai bé có thể nghĩ thật: về nhà để ăn, để lớn). `version` 1 → 2. Dựa trên đoạn hai (về nhà và đẻ trứng).
> Câu Từ mới (SK-047), DOK 1: ô trống là từ core `spawn`; câu không chứa gốc "spawn" (câu hai nói nghĩa, nên DOK 1). Bốn thẻ động từ nguyên mẫu ("home to {1}"): `hatch`, `migrate` là từ Discoverer (bẫy gần nghĩa: cá hồi đã di cư rồi, trứng mới nở sau); `hibernate` ngoài bài. Bốn thẻ giấy cắt khung vuông một trên một nền kem (theo khung `arrange_spawn` được mượn). Ba câu, chín, chín, sáu từ. Hình câu hỏi app ẩn.
> Thuật ngữ VI: "spawn" dịch "đẻ trứng" trùng với "lay eggs"; thẻ từ ghi "đẻ trứng (dưới nước)". Câu VI không chèn chữ EN (TTS). Người duyệt chốt.

#### bank q1_spawn
label.en: spawn
label.vi: đẻ trứng
image.brief: Dùng lại hình `arrange_spawn`.
image.alt.en: Two red salmon at a gravel nest in a stream
image.alt.vi: Hai con cá hồi đỏ bên ổ sỏi trong suối

#### bank q1_hatch
label.en: hatch
label.vi: nở
feedback.en: Eggs hatch later. The adults came home to lay them.
feedback.vi: Trứng nở sau. Cá trưởng thành về nhà để đẻ trứng.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung vuông một trên một nền kem: một quả trứng cá trong suốt màu cam, một cá con bé xíu đang chui ra. Bốn thẻ cùng khung vuông nền kem. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): tiny fish hatching from egg illustration
image.alt.en: A tiny fish wriggling out of an orange egg
image.alt.vi: Cá con bé xíu chui ra khỏi trứng cam

#### bank q1_feed
label.en: feed
label.vi: kiếm ăn
feedback.en: Salmon feed at sea. At home, they lay eggs.
feedback.vi: Cá hồi kiếm ăn ngoài biển. Về nhà, chúng đẻ trứng.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung vuông một trên một nền kem: một con cá hồi bạc giữa vài con cá nhỏ, có một con cá nhỏ đang bị đuổi nhưng không cắn, không máu. Bốn thẻ cùng khung vuông nền kem. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): silver salmon among small fish in open water illustration
image.alt.en: A silver salmon swimming among small fish
image.alt.vi: Cá hồi bạc bơi giữa những con cá nhỏ

#### bank q1_grow
label.en: grow
label.vi: lớn lên
feedback.en: Salmon grow up at sea. At home, they lay eggs.
feedback.vi: Cá hồi lớn lên ngoài biển. Về nhà, chúng đẻ trứng.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung vuông một trên một nền kem: ba con cá hồi, một nhỏ, một vừa, một to, xếp hàng từ trái sang phải. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): small medium big salmon in a row illustration
image.alt.en: Three salmon in a row: small, middle, big
image.alt.vi: Ba con cá hồi nhỏ, vừa, to xếp hàng

### q2
id: 3751deaa-09a9-43ac-b27f-a7c2557b55e1
format: multi_choice
version: 1
dok: 2
prompt.en: Which of these is true about salmon?
prompt.vi: Điều nào dưới đây đúng về cá hồi?
instruction.en: Pick the right answer or answers.
instruction.vi: Chọn đáp án đúng, có thể hơn một.
image.brief: Dùng lại hình `arrange_sea`.
image.alt.en: Big silver salmon swimming in the open sea
image.alt.vi: Cá hồi bạc to bơi giữa biển khơi
hint.en: Think about where salmon eggs are laid, and where adults feed.
hint.vi: Em nghĩ xem trứng cá hồi được đẻ ở đâu, và cá lớn kiếm ăn ở đâu.
explanation_correct.en: Yes. They hatch in a stream, then swim to the sea for food.
explanation_correct.vi: Đúng rồi. Cá nở ở suối, rồi bơi ra biển để kiếm ăn.
explanation_wrong.en: Only one is right: they hatch in a stream, then go to sea for food.
explanation_wrong.vi: Chỉ có một điều đúng: cá nở ở suối, rồi ra biển để kiếm ăn.
> DOK 2: gom đoạn hai, ba, năm; bẫy chính là chiều của cá chình (`q2_reverse`). `multi_choice` năm lựa chọn, **một** đáp án đúng (bài 5 hai, bài 6 ba, bài 7 một). Năm lựa chọn giấy cắt khung tròn nền kem, cùng con cá hồi nhỏ. Hình câu hỏi app ẩn.

#### option q2_river_sea
correct: true
label.en: They hatch in rivers and grow up at sea
label.vi: Chúng nở ở sông và lớn lên ngoài biển
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung tròn nền kem: nửa trên một con suối có cá con nhỏ, nửa dưới biển xanh có cá hồi to. Năm lựa chọn cùng khung tròn, cùng kiểu cá. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small fish in stream big fish in sea illustration
image.alt.en: Small fish in a stream, big fish at sea
image.alt.vi: Cá nhỏ trong suối ở trên, cá to ngoài biển ở dưới

#### option q2_reverse
correct: false
feedback.en: That is the eel's way. Salmon do it the other way round.
feedback.vi: Đó là đường của cá chình. Cá hồi đi theo chiều ngược lại.
label.en: They hatch at sea and grow up in rivers
label.vi: Chúng nở ngoài biển và lớn lên ở sông
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: nửa trên biển xanh có cá con nhỏ, nửa dưới con sông có cá to. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small fish at sea big fish in river illustration
image.alt.en: Small fish at sea, big fish in a river
image.alt.vi: Cá nhỏ ngoài biển ở trên, cá to trong sông ở dưới

#### option q2_pond
correct: false
feedback.en: Salmon make long journeys. They do not stay in one pond.
feedback.vi: Cá hồi đi những chuyến rất dài. Chúng không ở yên một cái ao.
label.en: They spend their whole life in one pond
label.vi: Chúng sống cả đời trong một cái ao
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: một cái ao nhỏ tròn có một con cá hồi bơi vòng quanh. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): fish circling in small pond illustration
image.alt.en: A salmon circling in a small round pond
image.alt.vi: Cá hồi bơi vòng trong ao nhỏ

#### option q2_parents
correct: false
feedback.en: Nobody teaches them. Salmon return by instinct and smell.
feedback.vi: Không ai dạy chúng. Cá hồi quay về nhờ bản năng và mùi.
label.en: Their parents lead them home
label.vi: Bố mẹ dẫn chúng về nhà
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: hai con cá hồi to bơi trước, một đàn cá con nhỏ bơi theo sau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): big fish leading small fish illustration
image.alt.en: Two big salmon leading a group of small ones
image.alt.vi: Hai cá hồi to dẫn một đàn cá nhỏ

#### option q2_sea_eggs
correct: false
feedback.en: Salmon swim home and lay their eggs in streams.
feedback.vi: Cá hồi bơi về nhà và đẻ trứng ở suối.
label.en: They lay their eggs in salty sea water
label.vi: Chúng đẻ trứng trong nước biển mặn
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: một ổ trứng cam trôi giữa biển xanh sẫm, cạnh một con cá hồi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): fish eggs floating in sea illustration
image.alt.en: Orange eggs drifting in the dark blue sea
image.alt.vi: Trứng cam trôi giữa biển xanh sẫm

### q3
id: 84f8f90a-dafd-469e-8ca0-c048a4286210
format: true_false
version: 1
dok: 2
prompt.en: Eels and salmon both travel between rivers and the sea, but in opposite directions.
prompt.vi: Cá chình và cá hồi đều đi giữa sông và biển, nhưng theo hai chiều ngược nhau.
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A rich sea beside a quiet stream
image.alt.vi: Một bên biển nhiều thức ăn, một bên con suối yên tĩnh
answer: true
hint.en: Think about where each fish spawns.
hint.vi: Em nghĩ xem mỗi loài cá đẻ trứng ở đâu.
explanation_correct.en: Yes. Salmon spawn in rivers. Eels grow up in rivers and spawn at sea.
explanation_correct.vi: Đúng rồi. Cá hồi đẻ trứng ở sông. Cá chình lớn ở sông và đẻ trứng ngoài biển.
explanation_wrong.en: It is true. Salmon go to rivers to spawn; eels go to the sea.
explanation_wrong.vi: Câu này đúng. Cá hồi về sông để đẻ; cá chình ra biển để đẻ.
feedback_false.en: Both fish use rivers and the sea. Only their direction is different.
feedback_false.vi: Cả hai loài cá đều sống ở sông và biển. Chỉ có chiều đi là khác.
> DOK 2: so hai loài (đoạn hai, năm). Câu mười bốn từ.

### q4
id: 8c151acb-a58c-4d50-b78e-d33f85055be1
format: single_choice
version: 1
dok: 2
prompt.en: Why do young salmon swim down to the sea?
prompt.vi: Vì sao cá hồi con bơi xuôi ra biển?
image.brief: Dùng lại hình `arrange_down`.
image.alt.en: Small silver fish heading down a wide river
image.alt.vi: Đàn cá bạc nhỏ bơi xuôi dòng sông rộng
hint.en: Think about where a young fish can find a lot to eat.
hint.vi: Em nghĩ xem cá con tìm được nhiều thức ăn ở đâu.
explanation_correct.en: Yes. The sea is full of food, so salmon can grow big there.
explanation_correct.vi: Đúng rồi. Biển có rất nhiều thức ăn, nên cá hồi lớn nhanh ở đó.
explanation_wrong.en: The sea has plenty of food, so young salmon go there to grow big.
explanation_wrong.vi: Biển có nhiều thức ăn, nên cá hồi con ra đó để lớn.
> DOK 2: giải thích bằng đoạn một, hai (nơi kiếm ăn khác bãi sinh sản). Ba lựa chọn sai: suối quá lạnh cho cá (nhưng trứng cần nước mát), đi tìm bố mẹ, đẻ trứng ngoài biển (nhầm với cá chình). Bốn lựa chọn giấy cắt khung tròn nền xanh. Hình câu hỏi app ẩn.

#### option q4_food
correct: true
label.en: They find more food there
label.vi: Ở đó có nhiều thức ăn hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung tròn nền xanh biển: một con cá hồi bạc giữa nhiều cá nhỏ và sinh vật nhỏ trôi nổi. Bốn lựa chọn cùng khung tròn, cùng con cá. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): salmon among plenty of small prey sea illustration
image.alt.en: A salmon surrounded by lots of small sea food
image.alt.vi: Cá hồi giữa rất nhiều thức ăn nhỏ ngoài biển

#### option q4_cold
correct: false
feedback.en: Cool streams are good for salmon. They leave to find more food.
feedback.vi: Suối mát rất hợp với cá hồi. Chúng đi để tìm thêm thức ăn.
label.en: The stream is too cold for fish
label.vi: Suối quá lạnh cho cá
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: con cá hồi nhỏ trong suối có băng mỏng phủ mặt nước. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small fish under thin ice stream illustration
image.alt.en: A small salmon under a thin layer of ice
image.alt.vi: Cá hồi nhỏ dưới lớp băng mỏng

#### option q4_parents
correct: false
feedback.en: Young salmon do not follow their parents. They go to the sea to feed.
feedback.vi: Cá hồi con không đi theo bố mẹ. Chúng ra biển để kiếm ăn.
label.en: They are looking for their parents
label.vi: Chúng đi tìm bố mẹ
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: con cá hồi nhỏ ngó quanh giữa biển rộng, xa xa hai bóng cá to. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small fish searching in open sea illustration
image.alt.en: A small salmon looking around in the wide sea
image.alt.vi: Cá hồi nhỏ ngó quanh giữa biển rộng

#### option q4_eggs
correct: false
feedback.en: Salmon lay eggs in streams, not at sea. They are too young to spawn.
feedback.vi: Cá hồi đẻ trứng ở suối, không phải ngoài biển. Cá con còn quá nhỏ để đẻ.
label.en: They want to lay eggs at sea
label.vi: Chúng muốn đẻ trứng ngoài biển
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: con cá hồi nhỏ cạnh một ổ trứng cam giữa biển. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): small fish beside eggs at sea illustration
image.alt.en: A small salmon beside orange eggs at sea
image.alt.vi: Cá hồi nhỏ cạnh ổ trứng cam ngoài biển

### q5
id: 3509fbb2-f053-42fe-9eeb-41550dc6a1d2
format: single_choice
version: 1
dok: 3
prompt.en: A toad lives in a wood all year. Each spring, it walks to the pond where it hatched. What is the most likely reason?
prompt.vi: Một con cóc sống trong rừng quanh năm. Mỗi mùa xuân, nó đi bộ tới cái ao nơi nó nở ra. Lý do nào có khả năng nhất?
image.brief: [hình vẽ] Giấy cắt style E (SK-106), mẫu `toadWalk` khung ngang: một con cóc nâu sần đang bò trên nền lá khô giữa các gốc cây rừng, phía xa bên phải thấp thoáng một cái ao xanh. Không trứng, không nòng nọc (không lộ đáp án). Không mũi tên, không chữ, không số, không người, không đường. Từ khoá tìm ảnh (EN): toad walking through woodland towards pond illustration
image.alt.en: A toad crawling through a wood towards a pond
image.alt.vi: Con cóc bò qua rừng về phía cái ao
hint.en: Think about what toad eggs and tadpoles need.
hint.vi: Em nghĩ xem trứng cóc và nòng nọc cần gì.
explanation_correct.en: Yes. Toad eggs and tadpoles need water. The pond is its breeding ground.
explanation_correct.vi: Đúng rồi. Trứng cóc và nòng nọc cần nước. Cái ao là bãi sinh sản của nó.
explanation_wrong.en: It goes to breed. Its eggs and tadpoles need the pond's water.
explanation_wrong.vi: Nó đi để sinh sản. Trứng và nòng nọc của nó cần nước ao.
> DOK 3 "điều gì có khả năng nhất": ghép bài 3 (ếch, cóc đẻ trứng dưới nước; nòng nọc sống dưới nước) với bài này (bãi sinh sản khác nơi sống, quay về nơi sinh). Ba câu, chín, mười một, sáu từ. Bốn lựa chọn giấy cắt khung dọc 4:5 cùng cảnh rừng và ao `toadWalk`. Hình câu hỏi app ẩn.
> [CẦN KIỂM] Cóc châu Âu (*Bufo bufo*) sống trên cạn, mỗi mùa xuân đi bộ có khi tới vài ki-lô-mét về ao nơi nó nở ra để đẻ trứng. Nguồn (chưa mở): Froglife, "Common toad"; Encyclopaedia Britannica, "Toad". Chữ cho trẻ không nêu tên nơi.

#### option q5_breed
correct: true
label.en: Its eggs and tadpoles need water to grow
label.vi: Trứng và nòng nọc của nó cần nước để lớn
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung dọc 4:5, cùng cảnh `toadWalk`: phóng vào mép ao, chuỗi trứng cóc dài trong suốt quấn quanh cọng cỏ dưới nước, vài nòng nọc đen. Bốn lựa chọn cùng cảnh rừng và ao, chỉ khác phần phóng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): toad spawn strings and tadpoles in pond illustration
image.alt.en: Strings of toad eggs and tadpoles in the pond
image.alt.vi: Chuỗi trứng cóc và nòng nọc trong ao

#### option q5_food
correct: false
feedback.en: Adult toads find food in the wood. The pond is for their eggs.
feedback.vi: Cóc trưởng thành kiếm ăn trong rừng. Cái ao là để đẻ trứng.
label.en: The pond has more food for adult toads
label.vi: Ao có nhiều thức ăn hơn cho cóc lớn
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng cảnh: con cóc ngồi bên ao, nhiều con côn trùng nhỏ bay trên mặt ao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): toad by pond with insects illustration
image.alt.en: A toad by the pond with insects flying above
image.alt.vi: Cóc bên ao, côn trùng bay phía trên

#### option q5_lost
correct: false
feedback.en: It goes to the same pond each spring. That is not random.
feedback.vi: Mùa xuân nào nó cũng về đúng cái ao ấy. Đó không phải ngẫu nhiên.
label.en: It is lost and wandering at random
label.vi: Nó bị lạc và đi lung tung
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng cảnh: con cóc giữa rừng, đường nó đi là vệt chấm lá khô ngoằn ngoèo nhiều hướng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): toad wandering zigzag in woods illustration
image.alt.en: A toad's zigzag trail through the wood
image.alt.vi: Vệt đường ngoằn ngoèo của con cóc trong rừng

#### option q5_hot
correct: false
feedback.en: Spring in a wood is not too hot. The reason is its eggs.
feedback.vi: Mùa xuân trong rừng không quá nóng. Lý do là trứng của nó.
label.en: The wood gets too hot in spring
label.vi: Rừng quá nóng vào mùa xuân
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng cảnh: rừng dưới Mặt Trời vàng gắt, lá khô cong, con cóc nép dưới gốc cây. Không mũi tên, không chữ, không nhiệt kế. Từ khoá tìm ảnh (EN): hot sun over dry woodland toad illustration
image.alt.en: A harsh Sun over a dry wood, a toad hiding
image.alt.vi: Nắng gắt trên rừng khô, con cóc nép mình

### q6
id: 9dcd6070-1b84-40fe-bfaf-25fe3ab96f15
format: true_false
version: 2
dok: 3
misconception: breeding_place_any
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: Salmon eggs laid out in the sea would have little chance to survive.
statement.vi: Trứng cá hồi mà đẻ ngoài biển thì rất khó sống sót.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: true
image.brief: [ảnh] Một con cá hồi đang nhảy vọt lên khỏi mặt nước vượt một thác nhỏ hay ghềnh đá. Ảnh U.S. Fish and Wildlife Service, NPS hay NOAA (phạm vi công cộng; đọc dòng credit) hay Commons CC0, CC BY; **không gấu**, không chim, không người, không lưới, không chữ. **Khác** ảnh đoạn ba (đàn cá bơi suối nông). Đây là cảnh làm Na nghĩ vậy (chuyến đi vất vả), không lộ đáp án. Từ khoá tìm ảnh (EN): salmon leaping up waterfall
image.alt.en: A salmon leaping up a small waterfall
image.alt.vi: Cá hồi nhảy vọt qua thác nhỏ
hint.en: Think about what salmon eggs need, and what the sea is like.
hint.vi: Em nghĩ xem trứng cá hồi cần gì, và biển thì thế nào.
explanation_correct.en: Eggs need cool, clean stream water. The sea is too salty and has egg-eaters.
explanation_correct.vi: Trứng cần nước suối mát, sạch. Biển quá mặn và có nhiều loài ăn trứng.
explanation_wrong.en: Na is right. The sea is too salty for the eggs and full of egg-eaters.
explanation_wrong.vi: Na nói đúng. Biển quá mặn với trứng và đầy loài ăn trứng.
feedback_false.en: Salmon swim very far to reach a stream. Why do they bother?
feedback_false.vi: Cá hồi bơi rất xa để về suối. Chúng mất công thế để làm gì?
> SK-192 (22/12): lời Na đổi sang ý đúng, `answer: true`, `version` 2 (nguồn như đoạn bốn).
> DOK 3: bắt lỗi lời Na (ý sai `breeding_place_any`: thấy chuyến đi vất vả nên nghĩ nơi đẻ nào cũng như nhau). Gợi ý trỏ điều trứng cần, không trỏ câu đầu đoạn bốn. `explanation_correct` đứng một mình (thẻ ôn), hai câu, tám và mười từ.

## Câu hỏi mở

> Câu "Vì sao…" (DOK 3): nối đoạn bốn (trứng cần gì, biển thế nào) với đoạn ba (về đúng con suối). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: 72f4ea6f-fccf-4f05-83fb-005a35b5b924
type: open_response
version: 1
dok: 3
prompt.en: Why do salmon swim all the way back to the stream where they hatched?
prompt.vi: Vì sao cá hồi bơi cả chặng đường dài về đúng con suối nơi chúng nở ra?
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Eggs safe in a stream, eggs at risk at sea
image.alt.vi: Trứng an toàn trong suối trong, trứng gặp nguy ngoài biển
hints.1.en: Think about what salmon eggs need.
hints.1.vi: Em nghĩ xem trứng cá hồi cần gì.
hints.2.en: Think about why their own stream is a safe choice.
hints.2.vi: Em nghĩ xem vì sao con suối của chính chúng là lựa chọn an toàn.
sample.en: Their eggs need cool, clean stream water. The sea is too salty and has egg-eaters. Their home stream worked for them, so it is a safe place for eggs.
sample.vi: Trứng của chúng cần nước suối mát, sạch. Biển quá mặn và có nhiều loài ăn trứng. Con suối quê nhà đã nuôi chúng lớn, nên đó là nơi an toàn cho trứng.
> Câu hỏi mười bốn từ; câu mẫu ba mươi ba từ (giới hạn bốn mươi), câu dài nhất mười hai từ.

#### point open_needs
text.en: Eggs need cool, clean freshwater
text.vi: Trứng cần nước ngọt mát, sạch
#### point open_sea
text.en: Sea is salty and dangerous
text.vi: Biển mặn và nhiều nguy hiểm
#### point open_home
text.en: Home stream worked before
text.vi: Suối quê đã nuôi chúng lớn

## Từ vựng

> Bốn từ core (spawn, instinct, upstream, breeding ground), không từ `extra`. Cả bốn in đậm một lần ở phần Đọc: `**spawn**` (đoạn hai), `**instinct**`, `**upstream**` (đoạn ba), `**breeding ground**` (đoạn bốn). `migrate`, `journey`, `hatch`, `nest` core Discoverer *Đại dương* bài 6; `freshwater` core, `tadpole` extra Discoverer *Sông, hồ* bài 7: không lặp.

### spawn
id: a0e5dce4-1c14-4395-bee8-ac93f4be02e5
tier: core
term.en: spawn
term.vi: đẻ trứng (dưới nước)
example.en: Salmon swim home to spawn in the gravel of their stream.
example.vi: Cá hồi bơi về nhà để đẻ trứng trong sỏi ở con suối của chúng.
image.brief: Dùng lại hình `arrange_spawn`.
image.alt.en: Two red salmon at a gravel nest in a stream
image.alt.vi: Hai con cá hồi đỏ bên ổ sỏi trong suối

### instinct
id: f84312ce-6e5a-4cae-99b9-4378539225a5
tier: core
term.en: instinct
term.vi: bản năng
example.en: Salmon know to return home by instinct, without being taught.
example.vi: Cá hồi biết quay về nhà nhờ bản năng, không cần ai dạy.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: Red salmon swimming together up a shallow stream
image.alt.vi: Đàn cá hồi đỏ bơi ngược một con suối nông

### upstream
id: 7cc3ee17-ddca-4720-99c4-da47fbdaeb94
tier: core
term.en: upstream
term.vi: ngược dòng
example.en: Swimming upstream is hard, because the water pushes against you.
example.vi: Bơi ngược dòng rất khó, vì nước đẩy ngược lại.
image.brief: Dùng lại hình `q6`.
image.alt.en: A salmon leaping up a small waterfall
image.alt.vi: Cá hồi nhảy vọt qua thác nhỏ

### breeding_ground
id: 2dcf1112-782f-46b1-a09c-efe1a4542131
tier: core
term.en: breeding ground
term.vi: bãi sinh sản
example.en: A quiet pond is a good breeding ground for toads.
example.vi: Một cái ao yên tĩnh là bãi sinh sản tốt cho cóc.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: Eggs safe in a stream, eggs at risk at sea
image.alt.vi: Trứng an toàn trong suối trong, trứng gặp nguy ngoài biển

## Thưởng

### red_crab
id: ef1c714e-0f68-4b5e-9896-c9c4bcf5f8b1
set: new_life
rarity: common
name.en: Christmas Island red crab
name.vi: Cua đỏ đảo Giáng Sinh
tag.en: A land crab that marches to the sea
tag.vi: Loài cua cạn hành quân ra biển
fact.en: Each year, millions of red crabs march from the forest to the sea to spawn!
fact.vi: Mỗi năm, hàng triệu con cua đỏ hành quân từ rừng ra biển để đẻ trứng!
image.brief: [ảnh] Một đám cua đỏ tươi đảo Giáng Sinh nép dưới một gờ đá (ảnh đã chọn, designer 04/12: CC0, không dùng ảnh Parks Australia; không phải cảnh bò kín nền rừng). Không người, không xe, không cua bị cán, không chữ. Thẻ vuông: đám cua giữa khung. Từ khoá tìm ảnh (EN): Christmas Island red crab
image.alt.en: Bright red crabs gathered under a rocky ledge
image.alt.vi: Đám cua đỏ tươi nép dưới gờ đá
> [CẦN KIỂM] Cua đỏ đảo Giáng Sinh (*Gecarcoidea natalis*) sống trong rừng; đầu mùa mưa (khoảng tháng Mười, tháng Mười Một) hàng chục triệu con di cư ra bờ biển, cua cái thả trứng xuống biển theo pha Mặt Trăng; ấu trùng sống ở biển rồi cua con bò về rừng. Nguồn (chưa mở): Parks Australia, "Christmas Island National Park: red crab migration"; Encyclopaedia Britannica, "Christmas Island red crab". Chữ cho trẻ nói "millions" (số ước tính khoảng bốn mươi tới năm mươi triệu). Bộ thẻ `new_life` theo `_topic.md` (người A).

## Ghi chú cho hoạ sĩ

- **Không bản đồ đường di cư.** Biển, sông, suối là cảnh tượng trưng; không ghi tên biển, không vẽ châu lục.
- **Không cảnh săn mồi:** không gấu bắt cá hồi, không chim bắt cá, không cá cắn trứng thấy máu. `read_p4` vẽ cá to "há miệng gần trứng", không cắn.
- **Ảnh thật mới:** `read_p3` (cá hồi đỏ bơi ngược suối), `read_p5` (nhạn biển Bắc Cực bay), `q6` (cá hồi nhảy thác, không gấu), thẻ thưởng (đám cua đỏ dưới gờ đá). `read_p2` trứng cá hồi chuyển sang giấy cắt (ảnh hợp giấy phép quá nhỏ). Ưu tiên USFWS, NOAA, NPS (phạm vi công cộng), Commons CC0, CC BY; không CC BY-SA, không ảnh AI, không người.
- **Mẫu giấy cắt của bài (đề xuất tên trong kit chủ đề):**
  - `twoPlaces`: biển nhiều cá (trái), suối đồi có ổ trứng (phải), dải nước bạc nối (`read_p1`).
  - `salmonCycle`: mặt cắt suối, sông, biển; cá hồi các chặng (trứng cam, cá con có chấm, cá bạc xuôi dòng, cá bạc to ngoài biển, cá ở cửa sông, cá đỏ ở ổ sỏi). Dùng cho sáu thẻ Chơi, hình nền 5:6 (chỉ cảnh), năm lựa chọn q2, bốn lựa chọn q4, ba `think` (khung tròn).
  - `streamVsSea`: suối trong có bọt khí và ổ trứng (trái), biển sẫm có ổ trứng và cá to há miệng (phải) (`read_p4`, khung 2:1).
  - `toadWalk`: rừng lá khô, cóc nâu, ao xa; hình câu q5 và bốn lựa chọn khung dọc 4:5.
- **Mùi sông** vẽ bằng dải nước mờ xanh lục uốn quanh đầu cá (không mũi tên, không chữ).
- **Chuỗi cùng cảnh (luật khung 8):** ba `think` cùng khung tròn, cùng con cá, cùng cửa sông; sáu thẻ Chơi cùng bộ màu `salmonCycle`; bốn thẻ q1 cùng khung vuông nền kem (theo `arrange_spawn`); năm lựa chọn q2 cùng khung tròn nền kem; bốn lựa chọn q4 cùng khung tròn nền xanh; bốn lựa chọn q5 cùng cảnh `toadWalk`.
- **Số hình cần làm:** ảnh thật mới bốn; hình vẽ giấy cắt mới ba mươi lăm (w1, w2, `read_p1`, `read_p2`, `read_p4`, ba `think`, sáu thẻ Chơi, hình nền Chơi, ba thẻ q1, năm lựa chọn q2, bốn lựa chọn q4, hình câu q5 và bốn lựa chọn q5).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q3 (hiện) | 2 |
| `read_p3` | đoạn ba, từ `instinct` | 2 |
| `read_p4` | đoạn bốn, câu hỏi mở (hiện), từ `breeding_ground` | 3 |
| `arrange_spawn` | thẻ Chơi, thẻ `q1_spawn` (hiện), từ `spawn` | 3 |
| `arrange_eggs` | thẻ Chơi, hình câu q1 (ẩn) | 2 |
| `arrange_sea` | thẻ Chơi, hình câu q2 (ẩn) | 2 |
| `arrange_down` | thẻ Chơi, hình câu q4 (ẩn) | 2 |
| `q6` | hình câu q6 (hiện), từ `upstream` | 2 |
| còn lại | một chỗ | 1 |

- Trong lượt, ảnh hiện: w1, w2, bốn thẻ q1 (`arrange_spawn` qua `q1_spawn`), năm lựa chọn q2, `read_p1` (q3), bốn lựa chọn q4, bốn lựa chọn q5, `q6`, `read_p4` (câu hỏi mở). Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `dai-duong/ca-voi-va-rua-bien-di-xa`, Discoverer; w2 ôn `vong-doi-va-sinh-san/vong-doi-ech-va-con-trung`, bài 3 người A). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, bốn từ in đậm: `**spawn**`, `**instinct**`, `**upstream**`, `**breeding ground**`), `word_list` (bốn core). Chơi: `arrange_board` `cycle` (sáu ô, ô mốc `arrange_s1`, năm thẻ bé đặt, có `background_image`). Không thí nghiệm. Quiz: `fill_blank_bank` (bốn thẻ), `multi_choice` (năm lựa chọn, một đúng), `true_false` ×2 (q6 lời Na), `single_choice` ×2. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (hai gợi ý, ba ý). Thưởng: `red_crab` (`common`, bộ `new_life`).
- **Recall:** w2 trỏ slug bài 3 theo bảng Danh sách bài (`vong-doi-ech-va-con-trung`); người A đổi slug thì sửa. Chạy `ids` bài 3 trước bài 7.
- **Tham chiếu:** `misconception: breeding_place_any` (q6) → `_topic.md` (thêm 04/12, `id` trống).
- **SK-143 (F):** q1 `version` 2, đổi hai thẻ `q1_migrate`, `q1_hibernate` → `q1_feed`, `q1_grow` (hai hình giấy cắt mới; gỡ hai hình cũ); w1 đổi câu (sếu, bỏ `migrate`). Không nhắc cá hồi chết sau khi đẻ.
- **Số từ (đếm tay 08/12 SK-143, máy đếm lại):** năm đoạn 40 · 38 · 41 · 47 · 45 = 211; câu Dừng lại nghĩ mười lăm (hai câu); câu hỏi mở 14; câu mẫu 33. Câu EN dài nhất mười lăm từ (đoạn ba câu ba, đoạn năm câu hai).
- **Giọng đọc:** VI không chữ số; nghe thử "cá hồi", "cá chình", "nhạn biển Bắc Cực", "ngược dòng", "bản năng", "bãi sinh sản", "ô-xy", "linh dương đầu bò", "đảo Giáng Sinh". EN nghe thử "salmon", "spawn", "instinct", "upstream", "eels", "Arctic terns", "Antarctica", "Christmas Island".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** breed, journey, salmon, spawn, gravel, plentiful, instinct, coast, rapids, upstream, breeding ground, freshwater, oxygen, eels, kilometres, Arctic, terns, Antarctica, wildebeest, hibernate, toad, tadpoles, crab.
