---
id: 8ed8b08c-4aaf-4654-9309-caceda5001e2
topic: vong-doi-va-sinh-san
slug: loai-de-it
order: 8
stage: review
est_minutes: 14
sensitive: false
archived: false
ai_draft: true
thinking_tool: spectrum
---

## Tiêu đề
en: Slow life cycles and endangered animals
vi: Vì sao loài đẻ ít dễ bị đe doạ?
> Khớp từng chữ bảng "Danh sách bài" của `_topic.md` và `syllabus.json` (bài 8).
> Trạng thái: **nháp do AI soạn (content-editor), chưa duyệt.** Ticket SK-106, ngày 04/12/2026 (người B, soạn bài 5–8). Mọi dòng `id:` để trống; dev chạy `ids`.

## Mục tiêu
en: I can explain why animals that breed slowly take longest to recover.
vi: Em giải thích được vì sao con vật sinh sản chậm cần lâu nhất để hồi lại.
> **Bài capstone** (`tier: 4`, `capstone: true` ở `_topic.md`): câu hỏi mở trả lời lại Câu hỏi lớn "How do animals and plants make new living things?" và thêm "vì sao có loài chậm". Nối **hai mạch** (R4 SK-081, Scientist ít nhất hai mạch): mạch **động vật** (vòng đời thú bài 1, chim bài 2, ếch và côn trùng bài 3, thời gian mang thai bài 4, đi xa để sinh sản bài 7) và mạch **thực vật** (hạt và cành bài 5, hạt ngủ bài 6). Chơi ráp hình lớn `axis`: năm con vật từ "hồi lại nhanh" tới "hồi lại chậm", mỗi thẻ lấy số liệu kiểu bài 1, 2, 4 (tuổi bắt đầu sinh sản, số con mỗi năm, khoảng cách giữa hai lứa).
> Góc Scientist (`_topic.md` Danh sách bài, đổi tên từ "Cứu loài quý hiếm"): giữ **ý sinh học** của lesson Oak (đẻ ít, lớn chậm thì hồi lại chậm). G3, G4: Discoverer *Bảo vệ thiên nhiên* bài 5 đã dạy loài nguy cấp là khi còn rất ít, nguyên nhân (mất nơi sống, bị bắt, bị hái), có loài đã hồi lại nhờ giúp đỡ (`endangered`, `rare`, `wild` core); bài 6 dạy khu bảo tồn, trồng lại rừng. Bài này **không** dạy lại nguyên nhân hay việc người làm; dùng `endangered`, `species`, `extinct` không in đậm. Điều mới: quần thể, thế hệ, vì sao nhịp sinh sản quyết định tốc độ hồi lại.
> Phù hợp tuổi (ticket SK-106): voi "mang thai", "con non lớn trong bụng mẹ"; không tả giao phối. Không cảnh săn bắn, không xác con vật: đoạn ba nói "hạn hán làm chết nửa đàn" bằng chữ, hình là đàn voi mờ một nửa.
> G5: ví dụ khắp thế giới (chuột, ếch, chim sẻ, hươu đỏ, voi, hải âu lớn, cây sồi, cá hồi; vẹt Ka-ka-pô ở thẻ thưởng). Không thí nghiệm (chủ đề đã có bài 6).

## Ý chính
1.en: Mice have many young each year, but elephants have few.
1.vi: Chuột mỗi năm có rất nhiều con, nhưng voi chỉ có ít con.
2.en: Animals that breed slowly take many years to replace any losses.
2.vi: Con vật sinh sản chậm cần nhiều năm mới bù lại số con bị mất.
3.en: If young grow up slowly, numbers fall and animals are easily hurt.
3.vi: Nếu con non lớn chậm, số lượng giảm và con vật dễ bị tổn thương.
> Từ cụ thể tới trừu tượng: so số con (chuột với voi) → bù lại số con mất cần bao lâu → vì sao con non lớn chậm thì dễ bị tổn thương. Câu EN mười, mười một (ý hai, giữ), mười hai từ; không thuật ngữ trong ý chính. SK-143 vòng 3: ý một bỏ dấu `;` và thêm "mice, elephants" (ghép ý hiệu cao hơn); ý ba không còn lặp ý hai ("grow back" nay ở ý hai: "replace losses").
> K1–K16 (SK-143, 08/12): bậc viết lại chữ (nặng trượt K1, K3, K4, K5, K8 ở lời đọc và ý chính cũ; luật xếp dựng lại, nhưng không đổi thứ tự đoạn, Chơi, lựa chọn, ảnh); capstone giữ: câu hỏi mở trả lời lại Câu hỏi lớn, hai mạch động vật và thực vật (đoạn năm nhắc cây sồi), G3 không kể việc người làm; trước trượt 8/16 (K1, K3, K4, K5, K8, K13, K15, K16) → sau 0/16 (đếm tay); K14 tay = 4 (population, recover, generation, vulnerable: in đậm và Từ vựng). Từ nhóm dưới không in đậm, ghi để tester và pm nhìn: calf, herd, drought, albatross, oak, breeder; Discoverer: species, endangered (đã học); `generation` và `population` có thể đã gặp ở bài 01–04 của E, hỏi E trong Thảo luận.
> Soát K5, K8, K10, K13: K5 câu hỏi trục + câu hỏi cuối ở đoạn năm, từ nối "But", "When", "So", "Suppose"; K8 ba ý không thuật ngữ; K10 mỗi câu Quiz dựa trên đoạn đọc (q3 một thẻ suy ra từ đoạn ba, bốn: ghi ở q3); K13 giải thích đều có lý do.
> Ghép ý chính với **câu đầu** đoạn đọc (đếm tay, dev chạy `validate --key-points`): ý một ↔ đoạn một ("A mouse has many young each year, starting very early in life.": many, young, each, year = 4; "mice"/"mouse" có thể tính hoặc không); ý hai ↔ đoạn ba ("Slow breeders take many years to replace losses.": breed, take, many, year, replac, loss = 6); ý ba ↔ đoạn bốn (SK-143 vòng 3, câu đầu mới "A young elephant grows up slowly.": young, grow, up, slow = 3 đến 4). Đoạn năm ("So why are slow life cycles risky?") chung với ý hai, ba nhiều nhất một từ (slow). Bảng [1, 3, 4] giữ nguyên. **Sát ngưỡng (nhẹ):** ý ba với đoạn ba chung "slow(ly)" (1), nên hiệu còn 2 đến 3.

## Khởi động

> Ba câu, hai dạng (bài capstone ôn rộng như Scientist #3 bài 7, Scientist #4 bài 7): w1 `true_false` ôn bài 4 (thú lớn thường mang thai lâu hơn; nền cho đoạn hai và Chơi), w2 `true_false` ôn bài 7 (cá hồi nở ở sông, lớn ở biển; nền cho đoạn năm), w3 `single_choice` ôn Discoverer *Bảo vệ thiên nhiên* bài 5 (loài nguy cấp là khi còn rất ít; nền cho Mục tiêu). DOK một. w1 Đúng, w2 Sai. Giãn cách: bài 7 khoảng một ngày, bài 4 khoảng bốn ngày; bài Discoverer ôn dài hạn.
> w1 ôn bài 4 của người A ở mức quy luật chung "thú lớn thường mang thai lâu hơn"; nếu bài 4 không dạy ý này (hoặc dạy có ngoại lệ ở câu chữ khác) thì người A báo để đổi câu.

### w1
id: dbe1cc19-76ff-4090-bd3f-b66a4008d2db
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: vong-doi-va-sinh-san/con-vat-mang-thai-bao-lau
prompt.en: Bigger mammals are usually pregnant for longer than small ones.
prompt.vi: Thú lớn thường mang thai lâu hơn thú nhỏ.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang nền kem: một con chuột nhắt xám nhỏ xíu đứng cạnh chân một con voi xám to, cùng trên một dải cỏ. Không mũi tên, không chữ, không số, không người. Nếu bài 4 có hình hợp (thú nhỏ cạnh thú lớn), designer đổi sang "Dùng lại hình …" của bài đó. Từ khoá tìm ảnh (EN): tiny mouse beside elephant illustration
image.alt.en: A tiny mouse standing beside a huge elephant's foot
image.alt.vi: Chuột nhắt nhỏ xíu đứng cạnh chân voi to
answer: true
hint.en: Think about a mouse and an elephant.
hint.vi: Em nghĩ tới con chuột và con voi.
explanation_correct.en: Yes. A mouse is pregnant for about three weeks; an elephant, nearly two years.
explanation_correct.vi: Đúng rồi. Chuột mang thai khoảng ba tuần; voi mang thai gần hai năm.
explanation_wrong.en: It is true. In general, the bigger the mammal, the longer the pregnancy.
explanation_wrong.vi: Câu này đúng. Nói chung, thú càng lớn thì mang thai càng lâu.
feedback_false.en: An elephant is pregnant for nearly two years. A mouse, only about three weeks.
feedback_false.vi: Voi mang thai gần hai năm. Chuột chỉ khoảng ba tuần.
> [CẦN KIỂM] Chuột nhắt nhà mang thai khoảng mười chín tới hai mươi mốt ngày; voi châu Phi khoảng hai mươi hai tháng. Số phải khớp bài 4 (người A); khác thì sửa theo bài 4. Nguồn (chưa mở): Encyclopaedia Britannica, "Gestation"; Smithsonian's National Zoo, "African elephant", "House mouse".

### w2
id: 7aa71ea7-0b3c-4c02-9bdd-e6960725c317
format: true_false
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: vong-doi-va-sinh-san/di-xa-de-sinh-san
prompt.en: Salmon hatch at sea and grow up in rivers.
prompt.vi: Cá hồi nở ngoài biển và lớn lên ở sông.
image.brief: Dùng lại hình `read_think_smell` ở bài `vong-doi-va-sinh-san/di-xa-de-sinh-san`.
image.alt.en: A salmon near a river mouth, river water curling round
image.alt.vi: Cá hồi gần cửa sông, dải nước sông uốn quanh
answer: false
hint.en: Think about where salmon lay their eggs.
hint.vi: Em nghĩ xem cá hồi đẻ trứng ở đâu.
explanation_correct.en: Right. Salmon hatch in rivers and grow up at sea.
explanation_correct.vi: Đúng vậy. Cá hồi nở ở sông và lớn lên ngoài biển.
explanation_wrong.en: It is false. Salmon hatch in rivers, then grow up at sea.
explanation_wrong.vi: Câu này sai. Cá hồi nở ở sông, rồi lớn lên ngoài biển.
feedback_true.en: That is the eel's way. Salmon eggs are laid in cool streams.
feedback_true.vi: Đó là đường của cá chình. Trứng cá hồi được đẻ ở suối mát.
> Đáp án Sai: `explanation_correct` đứng một mình (thẻ ôn). Hình mượn `think` bài 7 (một chỗ ở bài 7); alt không gọi tên đáp án.

### w3
id: 4ba79b6e-43a9-4618-98af-dd765d9754f0
format: single_choice
version: 1
dok: 1
recall_from.kind: lesson
recall_from.lesson: bao-ve-thien-nhien/loai-dang-gap-nguy-hiem
prompt.en: When is a species endangered?
prompt.vi: Khi nào một loài được gọi là đang gặp nguy hiểm?
image.brief: Dùng lại hình `arrange_elephant`.
image.alt.en: A mother elephant with one small calf
image.alt.vi: Voi mẹ với một voi con nhỏ
hint.en: Think about why a species needs help.
hint.vi: Em nghĩ xem vì sao một loài cần được giúp.
explanation_correct.en: Yes. A species is endangered when very few are left.
explanation_correct.vi: Đúng rồi. Một loài đang gặp nguy hiểm khi chỉ còn rất ít.
explanation_wrong.en: A species is endangered when very few of it are left.
explanation_wrong.vi: Một loài đang gặp nguy hiểm khi chỉ còn lại rất ít.
> Bốn lựa chọn giấy cắt khung tròn nền kem, cùng một đồng cỏ. Hình câu hỏi mượn thẻ Chơi `arrange_elephant` (ẩn). Từ VI của `endangered` là "đang gặp nguy hiểm", theo thẻ từ Discoverer *Bảo vệ thiên nhiên* bài 5.

#### option w3_few
correct: true
label.en: When very few are left
label.vi: Khi chỉ còn rất ít
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung tròn nền kem: một đồng cỏ rộng, chỉ có hai con vật nhỏ màu nâu đứng xa nhau. Bốn lựa chọn cùng khung tròn, cùng đồng cỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): only two animals on wide grassland illustration
image.alt.en: A wide grassland with only two animals left
image.alt.vi: Đồng cỏ rộng chỉ còn hai con vật

#### option w3_far
correct: false
feedback.en: Living far away does not make a species endangered. Having very few does.
feedback.vi: Sống ở xa không làm một loài gặp nguy. Còn rất ít mới là gặp nguy.
label.en: When it lives far away
label.vi: Khi nó sống ở rất xa
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: một đàn con vật nâu đông đúc ở tận chân trời xa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): herd far away on horizon illustration
image.alt.en: A big herd far away on the horizon
image.alt.vi: Một đàn đông ở tận chân trời

#### option w3_big
correct: false
feedback.en: Big or small does not decide it. Numbers do.
feedback.vi: To hay nhỏ không quyết định điều đó. Số lượng mới quyết định.
label.en: When it is very big
label.vi: Khi nó rất to
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: một con vật nâu rất to chiếm gần hết đồng cỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): one huge animal on grassland illustration
image.alt.en: One huge animal filling the grassland
image.alt.vi: Một con vật rất to chiếm gần hết đồng cỏ

#### option w3_meat
correct: false
feedback.en: Many meat-eaters are not endangered. What matters is how many are left.
feedback.vi: Nhiều loài ăn thịt không gặp nguy. Điều quan trọng là còn lại bao nhiêu.
label.en: When it eats other animals
label.vi: Khi nó ăn con vật khác
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: một con báo vàng nằm nghỉ trên đồng cỏ (không săn, không máu). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): big cat resting on grassland illustration
image.alt.en: A big cat resting on the grassland
image.alt.vi: Con báo nằm nghỉ trên đồng cỏ

## Đọc

> Câu hỏi trục: Why is a slow life cycle risky for animals? · Vì sao vòng đời chậm làm con vật dễ gặp nguy?
> Năm đoạn, mỗi câu tối đa mười hai từ. Ký tự EN (bỏ `**`, đếm tay, SK-143 vòng 3 08/12): 145 · 161 · 243 · 184 · 212. VI (đếm tay): 152 · 162 · 234 · 176 · 199. Không đoạn nào quá 245. Vòng 3 đổi đoạn một (tách "but"), hai (bỏ "four"), ba (bỏ hũ, xô, thìa và "half"; bỏ dấu `;`), bốn (viết lại, mở bằng cảnh voi con lớn lên chậm), năm (chỉ câu đầu "are slow life cycles").
> Vòng 3 (K2, K4, K6, K16): đoạn ba mở bằng "Slow breeders…" rồi "Mice refill their numbers fast. Elephants refill slowly." (không còn ẩn dụ hũ, xô, thìa); "half" bỏ, còn "over ten years" là số duy nhất của đoạn; đoạn hai bỏ "four years" nên đoạn hai không còn số. Đoạn bốn mở bằng "A young elephant grows up slowly." (không lặp câu cuối đoạn ba). `rubric_lead_sentence` đoạn năm: "is a slow life cycle" trúng mẫu định nghĩa "is a", nay "are slow life cycles" (không đổi ý).
> Mạch (K1, K2, K5): quen thuộc trước (chuột, ếch) → ít con, chăm kỹ (voi, hải âu lớn) → so hũ nước xô với thìa, quần thể, hạn hán làm chết nửa đàn, hồi lại → thế hệ, mất nhanh hơn con non kịp lớn thì số lượng giảm, dễ bị tổn thương → trả lời câu hỏi trục: ít con, bắt đầu muộn thì bù lại chậm; cây sồi cũng vậy (mạch thực vật). Đoạn năm trả lời câu hỏi trục.
> Dừng lại nghĩ sau đoạn hai: một trận dịch làm chết nhiều chuột và nhiều voi, loài nào đông lại nhanh hơn; đoạn ba trả lời. Không chấm (D6).
> Từ in đậm: population, recover (đoạn ba), generation, vulnerable (đoạn bốn); mỗi từ đứng sau ý đã mô tả. `species`, `endangered` là từ đã học (Discoverer), không in đậm.
> K15: đoạn một ba câu mới (chuột, trứng ếch, phần lớn không lớn nổi); đoạn hai ba câu; đoạn ba ba ý mới (bù lại chậm, quần thể, hồi lại) cùng hai câu giúp (chuột bù nhanh, voi bù chậm; hạn hán); đoạn bốn ba sự kiện mới (voi con lớn chậm rồi có con = thế hệ; mất nhanh hơn lớn thì số giảm; dễ bị tổn thương).
> Đã bỏ khỏi đoạn đọc: "thousands of eggs", mang thai, tuổi chuột hai tháng, chuyến đi cá hồi, "sông bị chặn". Hình giữ nguyên.
> Hình: ba ảnh thật (trứng ếch trong ao; voi mẹ và voi con; cây sồi già) và hai hình giấy cắt (đàn voi mờ một nửa; ba thế hệ voi).

### read
id: eef68f95-cdd3-481a-b2dc-3049bf46c983
type: read_passage
version: 1
stop.after: 2
stop.question.en: A disease kills many mice and many elephants. Which group will grow back faster?
stop.question.vi: Một trận dịch làm chết nhiều chuột và nhiều voi. Loài nào sẽ đông lại nhanh hơn?

#### paragraph read_p1
text.en: Mice have many young each year, starting very early in life. A frog lays a huge clump of eggs in a pond. Most never grow up. Still, enough do.
text.vi: Chuột có rất nhiều con mỗi năm, và bắt đầu đẻ từ rất sớm. Ếch đẻ một đám trứng thật to trong ao. Phần lớn không lớn nổi. Nhưng vẫn đủ số con lớn lên.
image.brief: [ảnh] Một đám trứng ếch trong suốt có chấm đen nổi ở mép ao nước trong, giữa cỏ nước. Commons CC0 hay CC BY (không CC BY-SA); không tay, không người, không chữ. Ảnh đã chọn (designer 04/12): dùng lại đúng ảnh trứng ếch Haukipudas mà Explorer và bài 3 chủ đề này đã dùng (cùng `credit.title`); alt chép đúng alt bài 3. Từ khoá tìm ảnh (EN): frogspawn clump in pond
image.alt.en: A clump of jelly-like frog eggs in a pond
image.alt.vi: Một đám trứng ếch như thạch trong ao
> [CẦN KIỂM] (1) Chuột nhắt nhà trưởng thành sinh dục khoảng sáu tới tám tuần tuổi; mỗi lứa khoảng năm tới tám con; một năm có thể năm tới mười lứa. (2) Ếch đồng châu Âu (*Rana temporaria*) đẻ khoảng một nghìn tới bốn nghìn trứng một lần; chỉ một phần rất nhỏ sống tới trưởng thành. Nguồn (chưa mở): Encyclopaedia Britannica, "House mouse", "Frog"; Animal Diversity Web (University of Michigan), "Mus musculus", "Rana temporaria"; Froglife, "Common frog". Ý "most never grow up" nối bài 3 (người A).

#### paragraph read_p2
text.en: An elephant has one calf, then waits years for the next. The albatross, a big seabird, lays one egg at a time. Each young one gets lots of care, so most grow up.
text.vi: Voi đẻ một con, rồi chờ nhiều năm mới có con tiếp theo. Hải âu lớn, loài chim biển to, mỗi lần chỉ đẻ một quả trứng. Mỗi con non được chăm kỹ, nên phần lớn lớn lên được.
image.brief: [ảnh] Một voi mẹ châu Phi và một voi con nhỏ đi sát cạnh nhau trên đồng cỏ, voi con đứng dưới bụng hay cạnh chân mẹ. Ảnh USFWS (phạm vi công cộng; đọc dòng credit) hay Commons CC0, CC BY (không CC BY-SA); không người, không xe, không hàng rào, không chữ. **Khác** ảnh câu q6 (cả đàn voi). Từ khoá tìm ảnh (EN): African elephant mother and calf savanna
image.alt.en: A mother elephant walking with her small calf
image.alt.vi: Voi mẹ đi cùng voi con nhỏ
> [CẦN KIỂM] (1) Voi châu Phi mang thai khoảng hai mươi hai tháng; thường đẻ một con; khoảng cách giữa hai lứa khoảng bốn tới năm năm. (2) Hải âu lớn (*Diomedea exulans*, wandering albatross) nuôi một chim non gần một năm, nên thường hai năm mới đẻ một trứng; bắt đầu sinh sản khoảng mười tuổi. Nguồn (chưa mở): Smithsonian's National Zoo, "African elephant"; Encyclopaedia Britannica, "Albatross"; British Antarctic Survey, "Wandering albatross"; ACAP, "Wandering albatross species assessment". Tên VI "hải âu lớn" cho *Diomedea exulans* (có nơi gọi "hải âu lang thang"); người duyệt chốt. Số mang thai phải khớp bài 4 (người A).

#### think read_think_mice
label.en: The mice
label.vi: Loài chuột
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung tròn nền kem: một bãi cỏ có rất nhiều chuột nhắt xám nhỏ, đông dần. Ba lựa chọn Dừng lại nghĩ cùng khung tròn, cùng bãi cỏ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): many small mice on grass illustration
image.alt.en: Lots of small grey mice on the grass
image.alt.vi: Rất nhiều chuột xám nhỏ trên bãi cỏ

#### think read_think_elephants
label.en: The elephants
label.vi: Loài voi
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn, cùng bãi cỏ: một đàn voi đông đủ, có nhiều voi con. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): full elephant herd with calves illustration
image.alt.en: A full herd of elephants with many calves
image.alt.vi: Đàn voi đông đủ, có nhiều voi con

#### think read_think_same
label.en: Both at the same speed
label.vi: Hai loài nhanh như nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn, cùng bãi cỏ: một nửa bên trái là chuột, nửa bên phải là voi, đông như nhau. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mice and elephants side by side illustration
image.alt.en: Mice on one side, elephants on the other
image.alt.vi: Một bên chuột, một bên voi
> Ba hình là kết quả, không chấm; đoạn ba trả lời. Câu hỏi hai câu, tám và năm từ; lựa chọn dài nhất năm từ.

#### paragraph read_p3
text.en: Slow breeders take many years to replace losses. Mice refill their numbers fast. Elephants refill slowly. All the elephants in a forest are one **population**. A drought kills many of them. Its numbers need over ten years to grow back, or **recover**.
text.vi: Con vật sinh sản chậm cần nhiều năm mới bù lại số con bị mất. Chuột bù lại số lượng rất nhanh. Voi bù lại rất chậm. Tất cả voi trong một khu rừng là một quần thể. Hạn hán làm chết nhiều voi ấy. Phải hơn mười năm, số voi mới hồi lại.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), mẫu `halfHerd` khung ngang: một đàn mười con voi xám đứng thành hàng trên đất khô nứt nẻ; năm con bên phải chỉ là bóng giấy kem nhạt (vắng mặt), năm con bên trái rõ màu, có một voi con. Không xác voi, không xương, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): elephant herd half faded silhouettes drought illustration
image.alt.en: A herd of elephants, half of them pale and missing
image.alt.vi: Đàn voi, một nửa chỉ còn bóng nhạt
> [CẦN KIỂM] Quần thể voi châu Phi tăng tối đa khoảng năm tới bảy phần trăm mỗi năm khi điều kiện tốt, nên muốn gấp đôi (bù lại một nửa đã mất) cần khoảng mười tới mười bốn năm; quần thể chuột có thể tăng nhiều lần trong một năm. Hạn hán năm 2009 ở Am-bô-xê-li (Kê-ni-a) làm chết nhiều voi, số voi sinh ra giảm vài năm sau đó. Nguồn (chưa mở): Foley & Faust (2010), *Oryx*, "Rapid population growth in an elephant population recovering from poaching"; Amboseli Trust for Elephants, "Drought 2009"; IUCN Red List, "Loxodonta africana". Chữ cho trẻ không nêu nơi, không nói săn trộm (G3, phù hợp tuổi). SK-143: "hơn mười năm" là số duy nhất của đoạn, thay "khoảng một năm" của chuột; vòng 3 bỏ ẩn dụ hũ, xô, thìa và "half" (nay "many of them"; hình `halfHerd` vẫn vẽ một nửa là bóng nhạt, ổn vì chỉ là hình).

#### paragraph read_p4
text.en: A young elephant grows up slowly. It will have its own calf: a new **generation**. If animals are lost faster than young grow up, numbers keep falling. They are easily hurt, or **vulnerable**.
text.vi: Một voi con lớn lên rất chậm. Sau này nó có con của nó: đó là một thế hệ mới. Nếu con vật mất nhanh hơn con non kịp lớn, số lượng cứ giảm. Những loài ấy rất dễ bị tổn thương.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), mẫu `generations` khung ngang: ba con voi cái đứng thành hàng từ trái sang phải, to nhỏ dần (bà, mẹ, con), cùng đi trên một dải cỏ vàng. Không mũi tên, không chữ, không số, không vòng năm tháng. Từ khoá tìm ảnh (EN): three generations of elephants grandmother mother calf illustration
image.alt.en: A grandmother, mother and calf elephant in a row
image.alt.vi: Voi bà, voi mẹ và voi con đứng thành hàng
> [CẦN KIỂM] Voi châu Phi cái thường đẻ lứa đầu khoảng mười hai tới mười bốn tuổi. Nhà sinh thái học tính "thời gian thế hệ" là tuổi trung bình của bố mẹ (ở voi khoảng hai mươi lăm năm, theo IUCN); chữ cho trẻ dùng nghĩa đơn giản "từ khi ra đời tới khi có con", nên nói "over ten years" (đúng cho cả hai cách tính). `vulnerable` ở đây là nghĩa thường ("dễ bị tổn thương"); IUCN cũng có hạng "Vulnerable" (sẽ nguy cấp), chữ cho trẻ không dạy các hạng. Nguồn (chưa mở): IUCN Red List, "Loxodonta africana: generation length"; Encyclopaedia Britannica, "Elephant: reproduction"; IUCN, "Red List categories". Đoạn này bác ý sai `quick_bounce_back` (câu q6) cùng đoạn ba.

#### paragraph read_p5
text.en: So why are slow life cycles risky? Few young and a late start mean losses are replaced slowly. Oaks are the same: they need decades to make seeds. Slow breeders cannot refill quickly, so every loss matters more.
text.vi: Vậy vì sao vòng đời chậm lại nguy hiểm? Ít con và bắt đầu muộn thì số mất được bù lại rất chậm. Cây sồi cũng vậy: phải hàng chục năm mới ra hạt. Loài sinh sản chậm không bù nhanh được, nên mỗi lần mất mát nặng hơn.
image.brief: [ảnh] Một cây sồi già tán rộng đứng một mình giữa đồng cỏ xanh, trời xanh. Commons CC0 hay CC BY (không CC BY-SA); không người, không nhà, không hàng rào, không biển tên, không chữ. Khác ảnh quả sồi của bài 5 (`q3_acorn`). Từ khoá tìm ảnh (EN): old oak tree alone in meadow
image.alt.en: A wide old oak tree standing alone in a meadow
image.alt.vi: Cây sồi già tán rộng đứng giữa đồng cỏ
> [CẦN KIỂM] (1) Sồi Anh (*Quercus robur*) thường bắt đầu ra quả sồi đáng kể khi khoảng bốn mươi tuổi (có cây ra sớm hơn, khoảng hai mươi). (2) Đập, vật chắn trên sông ngăn cá hồi về bãi đẻ là một nguyên nhân làm quần thể cá hồi giảm. Nguồn (chưa mở): Woodland Trust, "English oak (Quercus robur)"; Royal Botanic Gardens Kew, "Quercus robur"; NOAA Fisheries, "Dams and salmon". Câu về sông bị chặn nói hệ quả với vòng đời (bài 7), không thành bài về việc người làm (G3); không nói "đập".

### new_words
id: 5fd90bf7-4f25-4644-a80b-9d5f807c1838
type: word_list
version: 1
title.en: New words
title.vi: Từ vựng
term_keys: population, recover, generation, vulnerable

## Chơi

> **Ráp hình lớn của chủ đề** `arrange_board` / `axis` (khớp `thinking_tool: spectrum`): năm con vật từ "hồi lại nhanh hơn" tới "hồi lại chậm hơn" sau một năm khó khăn. Năm ô, **không ô mốc**, bé đặt cả năm thẻ: chuột nhắt → chim sẻ → hươu đỏ → hải âu lớn → voi. Hai nhãn đầu trục. Chế độ `check_all`.
> Bậc 4 (`_topic.md` Lộ trình, capstone; bảng SK-081 Scientist bậc 4 "ráp hình lớn"): mỗi thẻ là một vòng đời thu gọn lấy kiểu số liệu của bài 1 (thú đẻ con), bài 2 (chim đẻ trứng), bài 4 (bao lâu mới có con): tuổi bắt đầu sinh sản và số con mỗi năm. Bé phải gộp **hai** số mới xếp được (con nào đẻ sớm hơn và nhiều hơn thì hồi nhanh hơn); hai cặp phải suy: chim sẻ đứng trước hươu (sớm hơn và nhiều hơn), hải âu đứng trước voi (đẻ sớm hơn và dày hơn một chút). (SK-116, 05/12: nhãn rút còn số con mỗi năm; tuổi bắt đầu chuyển sang `feedback` của thẻ, nên bé gộp hai số khi đọc phản hồi, không còn đọc cả hai trên nhãn.) Năm thẻ bé đặt nằm trong `arrange_card_count`.
> Năm thẻ vuông giấy cắt cùng mẫu `lifePace` (một kiểu hình): mỗi thẻ một con vật trưởng thành và số con non (hay trứng) của nó trong một năm, vẽ bằng hình (nhiều chuột con; một ổ trứng; một hươu con; nửa quả trứng mờ; một voi con nhỏ mờ). Không trùng câu Quiz: q3 xếp chuỗi hồi lại của một đàn voi theo thời gian, q5 so hai loài chim mới, không hỏi lại trục này.
> Kề nhau: bài 7 `cycle`. Dãy Chơi bài 5–8: cycle · row · cycle · axis.

### arrange
id: b923a4e8-3e3e-4ef5-9e7d-9db63d3e5f5b
type: arrange_board
version: 1
layout: axis
prompt.en: After a bad year, which population recovers fastest? Order them from fastest to slowest.
prompt.vi: Sau một năm khó khăn, quần thể nào hồi lại nhanh nhất? Em xếp từ nhanh nhất tới chậm nhất nhé.
axis.low.en: Recovers faster
axis.low.vi: Hồi lại nhanh hơn
axis.high.en: Recovers slower
axis.high.vi: Hồi lại chậm hơn
messages.start.en: Look at the pictures. How many young does each animal have in a year?
messages.start.vi: Em nhìn hình nhé. Mỗi năm, mỗi con vật có bao nhiêu con non?
messages.done.en: Yes! The slower the breeding, the slower the recovery.
messages.done.vi: Đúng rồi! Sinh sản càng chậm thì hồi lại càng chậm.

#### slot arrange_s1
answer: arrange_mouse

#### slot arrange_s2
answer: arrange_sparrow

#### slot arrange_s3
answer: arrange_deer

#### slot arrange_s4
answer: arrange_albatross

#### slot arrange_s5
answer: arrange_elephant

#### card arrange_deer
label.en: Red deer: one a year
label.vi: Hươu đỏ: năm một con
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ vuông mẫu `lifePace`: một con hươu đỏ cái nâu đỏ đứng trên cỏ, một hươu con có đốm trắng bên cạnh. Năm thẻ cùng nền cỏ, cùng khung, mỗi thẻ một con vật và con non của nó trong một năm. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): red deer hind with spotted calf illustration
image.alt.en: A red deer with one spotted calf
image.alt.vi: Hươu đỏ với một hươu con có đốm
feedback.en: One calf a year from age three: slower than sparrows, faster than albatrosses.
feedback.vi: Mỗi năm một con từ ba tuổi thì chậm hơn chim sẻ, nhanh hơn hải âu.

#### card arrange_mouse
label.en: Mouse: dozens a year
label.vi: Chuột: hàng chục con
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: một con chuột nhắt xám mẹ cạnh một ổ cỏ khô có sáu chuột con xám nhỏ (lông đã mọc, không hồng trụi). Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mouse with nest of young illustration
image.alt.en: A grey mouse beside a nest of six young
image.alt.vi: Chuột xám bên ổ có sáu chuột con
feedback.en: Mice start breeding at two months and have the most young. Which end is that?
feedback.vi: Chuột sinh sản từ hai tháng tuổi và có nhiều con nhất. Đó là đầu nào?

#### card arrange_elephant
label.en: Elephant: fewest young
label.vi: Voi: ít con nhất
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: một voi mẹ xám và một voi con nhỏ đứng sát chân mẹ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): mother elephant with small calf illustration
image.alt.en: A mother elephant with one small calf
image.alt.vi: Voi mẹ với một voi con nhỏ
feedback.en: Elephants start latest and have young least often. They recover slowest.
feedback.vi: Voi bắt đầu muộn nhất và ít có con nhất. Voi hồi lại chậm nhất.

#### card arrange_sparrow
label.en: Sparrow: twelve eggs
label.vi: Sẻ: mười hai trứng
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: một con chim sẻ nâu đậu cạnh tổ có năm quả trứng nhỏ lốm đốm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): sparrow beside nest with small eggs illustration
image.alt.en: A brown sparrow beside a nest of small eggs
image.alt.vi: Chim sẻ nâu bên tổ có trứng nhỏ
feedback.en: Sparrows breed at one with many eggs, but mice breed sooner and more.
feedback.vi: Chim sẻ sinh sản từ một tuổi với nhiều trứng, nhưng chuột còn sớm hơn và nhiều hơn.

#### card arrange_albatross
label.en: Albatross: few eggs
label.vi: Hải âu lớn: ít trứng
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: một con hải âu lớn trắng cánh dài ngồi trên ổ đất trên cỏ, một quả trứng trắng to dưới bụng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): albatross sitting on single egg nest illustration
image.alt.en: A big white albatross sitting on one egg
image.alt.vi: Hải âu trắng to ngồi ấp một quả trứng
feedback.en: An albatross starts at ten; an elephant starts later and breeds less often.
feedback.vi: Hải âu bắt đầu từ mười tuổi; voi bắt đầu muộn hơn và ít sinh hơn.
> Thẻ trong file không theo thứ tự đúng. `feedback` so với con bên cạnh trên trục, không nói ô số mấy. `prompt` mười bốn từ (hai câu), `start` mười ba từ (hai câu), `done` mười bốn từ; nhãn dài nhất ba từ, hai mươi hai ký tự (SK-116, content-editor 05/12: nhãn cũ có hai số bị cắt trên iPhone 16, nay nhãn chỉ giữ số con mỗi năm, tuổi bắt đầu sinh sản nằm trong `feedback`; số con mỗi năm một mình đã xếp đúng cả năm thẻ, ảnh gánh phần so sánh); `feedback` dài nhất mười bốn từ (`arrange_sparrow`, `arrange_mouse`).
> [CẦN KIỂM] Số trên thẻ (làm tròn cho trẻ): chuột nhắt nhà sinh sản từ khoảng sáu tới tám tuần, mỗi năm nhiều lứa, mỗi lứa khoảng năm tới tám con; chim sẻ nhà sinh sản từ một tuổi, hai tới bốn lứa mỗi năm, mỗi lứa khoảng bốn tới năm trứng; hươu đỏ cái thường đẻ lứa đầu khoảng hai tới bốn tuổi, mỗi năm một con; hải âu lớn bắt đầu khoảng mười tuổi, hai năm một trứng; voi châu Phi đẻ lứa đầu khoảng mười hai tuổi, cách khoảng bốn tới năm năm. Nguồn (chưa mở): Animal Diversity Web, "Mus musculus", "Passer domesticus", "Cervus elaphus", "Diomedea exulans", "Loxodonta africana"; RSPB, "House sparrow"; British Antarctic Survey, "Wandering albatross". Số voi, chuột khớp đoạn hai, ba và bài 4 (người A).

## Quiz

> Sáu câu, dễ tới khó. DOK q1 tới q6: 1, 2, 2, 2, 3, 3 (Scientist 1·3·2). Bốn format: `true_false` (q1; q6 lời Na), `fill_blank_bank` (q2, câu Từ mới), `order_sequence` (q3, năm thẻ), `single_choice` bốn lựa chọn (q4, q5). Một câu misconception: q6 `quick_bounce_back` (thêm vào `_topic.md`).
> Dãy format tf · fbb · os · sc · sc · tf. Khác bài 7 (fbb · mc · tf · sc · sc · tf). `order_sequence` (format bắt buộc của chủ đề) có ở bài này; người A có thể thêm ở bài 1–4.
> Câu q5 (DOK 3) là câu capstone: ghép bài 2 (chim đẻ trứng, số trứng), bài 4 (bao lâu mới có con) và bài này (sinh sản chậm thì dễ bị tổn thương). Kiểu hình: q1, q6 một ảnh chụp; q2, q3, q4, q5 toàn giấy cắt.

### q1
id: 7b1c1280-7be8-4aa5-9048-e3cc3df1975e
format: true_false
version: 1
dok: 1
prompt.en: An elephant usually has just one calf at a time.
prompt.vi: Voi thường chỉ đẻ một con mỗi lần.
image.brief: Dùng lại hình `read_p2`.
image.alt.en: A mother elephant walking with her small calf
image.alt.vi: Voi mẹ đi cùng voi con nhỏ
answer: true
hint.en: Think about the elephant in the reading.
hint.vi: Em nghĩ tới con voi trong bài đọc.
explanation_correct.en: Yes. One calf comes alone, and the next comes years later.
explanation_correct.vi: Đúng rồi. Voi con ra đời một mình, và con tiếp theo đến nhiều năm sau.
explanation_wrong.en: It is true. Elephants usually have one calf at a time.
explanation_wrong.vi: Câu này đúng. Voi thường đẻ một con mỗi lần.
feedback_false.en: Twin elephants are very rare. Almost always, there is one calf.
feedback_false.vi: Voi sinh đôi rất hiếm. Gần như luôn chỉ có một voi con.
> [CẦN KIỂM] Voi sinh đôi chỉ khoảng một phần trăm số lần sinh. Nguồn: như đoạn hai. SK-143 vòng 3: đoạn hai nói "chờ nhiều năm" (bỏ số bốn, K16); [CẦN KIỂM] khoảng cách lứa voi châu Phi bốn tới năm năm (không còn nằm trong chữ trẻ đọc).

### q2
id: 3353c542-bf57-4107-94a2-a5f936cc70df
format: fill_blank_bank
version: 1
dok: 2
prompt.en: Pick the missing word
prompt.vi: Chọn từ còn thiếu
image.brief: Dùng lại hình `arrange_albatross`.
image.alt.en: A big white albatross sitting on one egg
image.alt.vi: Hải âu trắng to ngồi ấp một quả trứng
sentence.en: Four hundred albatrosses nest on one rocky island. Together, these birds make up one {1}.
sentence.vi: Bốn trăm con hải âu lớn làm tổ trên một hòn đảo đá. Cùng nhau, những con chim này tạo thành một {1}.
answers: q2_population
hint.en: Think about all the albatrosses on that one island.
hint.vi: Em nghĩ tới tất cả hải âu trên hòn đảo ấy.
explanation_correct.en: Yes. All the albatrosses on the island make up one population.
explanation_correct.vi: Đúng rồi. Tất cả hải âu trên đảo tạo thành một quần thể.
explanation_wrong.en: All the albatrosses on one island, together, are a population.
explanation_wrong.vi: Tất cả hải âu trên một hòn đảo, gộp lại, là một quần thể.
> Câu Từ mới (SK-047), DOK 2: ô trống là từ core `population`, đặt vào nơi mới (đảo hải âu). Câu không chứa gốc "popul". Bẫy: `species` (từ Discoverer: là "loài", không phải "cả đàn ở một nơi"), `generation` (từ cùng bài), `habitat` (từ Explorer: là nơi sống). Bốn thẻ danh từ số ít sau "one", cùng giấy cắt. Hai câu, tám và tám từ. Hình câu hỏi app ẩn.

#### bank q2_population
label.en: population
label.vi: quần thể
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang 3:2 nền kem (theo khung `read_p4` được mượn): một hòn đảo đá xám giữa biển xanh, trên đỉnh cỏ có rất nhiều chim hải âu trắng ngồi ổ. Bốn thẻ cùng khung ngang 3:2 nền kem. Không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): albatross colony on island illustration
image.alt.en: Many white albatrosses nesting on a rocky island
image.alt.vi: Rất nhiều hải âu trắng làm tổ trên đảo đá

#### bank q2_species
label.en: species
label.vi: loài
feedback.en: A species is a kind of living thing. This sentence counts the birds in one place.
feedback.vi: Loài là một kiểu sinh vật. Câu này đếm những con chim ở một nơi.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung: bốn con chim biển khác loài đứng thành hàng (hải âu, chim cánh cụt, chim mòng biển, chim cốc), mỗi loài một con. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): four different seabird kinds in a row illustration
image.alt.en: Four different kinds of seabird in a row
image.alt.vi: Bốn loài chim biển khác nhau đứng thành hàng

#### bank q2_generation
label.en: generation
label.vi: thế hệ
feedback.en: A generation is a length of time, from birth to having young.
feedback.vi: Thế hệ là một quãng thời gian, từ khi ra đời tới khi có con.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A grandmother, mother and calf elephant in a row
image.alt.vi: Voi bà, voi mẹ và voi con đứng thành hàng

#### bank q2_habitat
label.en: habitat
label.vi: nơi sống
feedback.en: A habitat is the place where animals live, not the animals themselves.
feedback.vi: Nơi sống là chỗ con vật ở, không phải chính những con vật.
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung: cùng hòn đảo đá giữa biển, đỉnh cỏ trống, không có chim. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): empty rocky island grassy top illustration
image.alt.en: The same rocky island, empty of birds
image.alt.vi: Hòn đảo đá ấy, không có con chim nào

### q3
id: 1ddba179-4ea1-43b2-ade1-13e305c4611e
format: order_sequence
version: 2
dok: 2
prompt.en: A drought hits an elephant herd. Put what happens next in order.
prompt.vi: Hạn hán ập tới một đàn voi. Em xếp những gì xảy ra sau đó theo thứ tự nhé.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A herd of elephants, half of them pale and missing
image.alt.vi: Đàn voi, một nửa chỉ còn bóng nhạt
answer: q3_drought, q3_few_calves, q3_grow, q3_breed, q3_back
hint.en: Think about how long a calf takes to grow up.
hint.vi: Em nghĩ xem voi con cần bao lâu để lớn.
explanation_correct.en: Yes. Few elephants are left. Their calves grow slowly, then the herd grows back.
explanation_correct.vi: Đúng rồi. Đàn chỉ còn ít voi. Voi con lớn chậm, rồi đàn đông trở lại.
explanation_wrong.en: Drought, then a small herd, then calves grow and have calves, then a bigger herd.
explanation_wrong.vi: Hạn hán, rồi còn một đàn nhỏ, rồi voi con lớn lên và có con, rồi đàn đông hơn.
> DOK 2: áp đoạn ba, bốn vào một chuỗi thời gian. Năm thẻ giấy cắt vuông (khung `order_item` 1:1) cùng một đàn voi trên cùng một vùng đất, mỗi thẻ đổi một chút (đất khô nứt; đất xanh lại, đàn nhỏ; voi con lớn dần; voi cái trẻ có voi con; đàn đông). Thẻ trong file theo thứ tự đúng ở dòng `answer`; app xáo. Câu dài nhất mười lăm từ (`explanation_wrong`). Hình câu hỏi app ẩn.
> SK-143 vòng 3 (K10, `version` 2): thẻ `q3_few_calves` cũ ("vài năm liền, ít voi con ra đời") không có trong đoạn đọc. Nay năm thẻ đều theo chữ đã đọc: hạn hán làm chết nhiều voi (đoạn ba) → còn một đàn nhỏ (suy trực tiếp từ "kills many") → voi con lớn lên (đoạn bốn) → voi con lớn có con của nó, thế hệ mới (đoạn bốn) → số voi đông lại (đoạn ba "grow back"). Khoá `q3_few_calves` giữ (đổi nghĩa, không đổi id) nhưng ảnh cần vẽ lại bỏ voi con.
> [CẦN KIỂM] Sau hạn hán, voi cái sinh ít hơn một hai năm, rồi có đợt sinh nhiều khi mưa trở lại (Am-bô-xê-li sau năm 2009). Nguồn như đoạn ba. Câu này nay không dùng ý "ít voi con".

#### item q3_drought
label.en: A long drought kills many elephants
label.vi: Một đợt hạn hán dài làm chết nhiều voi
image.brief: [hình vẽ] Giấy cắt style E (SK-106), thẻ vuông mẫu `elephantYears`: đất nâu khô nứt, trời vàng nhạt, ba con voi gầy đứng, vài bóng voi kem nhạt (vắng mặt) bên cạnh. Năm thẻ cùng vùng đất, cùng góc nhìn. Không xác voi, không xương, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): few elephants on cracked dry land illustration
image.alt.en: A few thin elephants on dry, cracked land
image.alt.vi: Vài con voi gầy trên đất khô nứt

#### item q3_few_calves
label.en: Only a small herd is left
label.vi: Chỉ còn lại một đàn nhỏ
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: đất đã xanh lại một chút, chỉ ba con voi lớn đứng gần nhau, không có voi con. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): three adult elephants green land illustration
image.alt.en: A small herd of three adult elephants
image.alt.vi: Một đàn nhỏ chỉ có ba voi lớn

#### item q3_grow
label.en: The calves grow up, slowly
label.vi: Các voi con lớn lên, rất chậm
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: cỏ xanh, vài con voi non đã lớn gần bằng nửa voi mẹ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): young elephants half grown illustration
image.alt.en: Young elephants now half the size of adults
image.alt.vi: Voi non đã lớn bằng nửa voi trưởng thành

#### item q3_breed
label.en: The grown calves have calves of their own
label.vi: Các voi con đã lớn có con của riêng mình
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: hai con voi cái trẻ, mỗi con có một voi con nhỏ bên chân. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): young female elephants with calves illustration
image.alt.en: Two young female elephants, each with a calf
image.alt.vi: Hai voi cái trẻ, mỗi con có một voi con

#### item q3_back
label.en: In the end, the population grows back
label.vi: Cuối cùng, quần thể đông trở lại
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng thẻ: cỏ xanh tốt, một đàn voi đông đủ nhiều lứa tuổi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): full elephant herd on green grass illustration
image.alt.en: A full herd of elephants on green grass
image.alt.vi: Đàn voi đông đủ trên cỏ xanh

### q4
id: f6370dbe-771d-41c5-9080-2e20a1eb7464
format: single_choice
version: 1
dok: 2
prompt.en: Why does a frog lay so many eggs?
prompt.vi: Vì sao ếch đẻ nhiều trứng đến vậy?
image.brief: Dùng lại hình `read_p1`.
image.alt.en: A clump of jelly-like frog eggs in a pond
image.alt.vi: Một đám trứng ếch như thạch trong ao
hint.en: Think about how many eggs and tadpoles grow up.
hint.vi: Em nghĩ xem bao nhiêu trứng và nòng nọc lớn lên được.
explanation_correct.en: Yes. Most eggs and tadpoles are eaten or die, so frogs lay many.
explanation_correct.vi: Đúng rồi. Phần lớn trứng và nòng nọc bị ăn hay chết, nên ếch đẻ rất nhiều.
explanation_wrong.en: Most eggs and tadpoles never grow up. Laying many means enough survive.
explanation_wrong.vi: Phần lớn trứng và nòng nọc không lớn nổi. Đẻ thật nhiều thì vẫn đủ con sống sót.
> DOK 2: giải thích bằng đoạn một và bài 3 (vòng đời ếch). Ba lựa chọn sai: ếch chăm nòng nọc nhiều năm (ngược với voi), trứng nào cũng thành ếch, ếch mang thai lâu (ếch đẻ trứng, nối bài 1, 4). Bốn lựa chọn giấy cắt khung tròn, cùng một góc ao. Hình câu hỏi app ẩn.

#### option q4_most_die
correct: true
label.en: Most eggs and tadpoles never grow up
label.vi: Phần lớn trứng và nòng nọc không lớn nổi
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung tròn nền ao xanh: rất nhiều nòng nọc đen nhỏ, một con cá nhỏ đang bơi tới gần (không cắn), chỉ một con ếch con trên lá súng. Bốn lựa chọn cùng khung tròn, cùng góc ao. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): many tadpoles one froglet pond illustration
image.alt.en: Many tadpoles in a pond, but only one froglet
image.alt.vi: Rất nhiều nòng nọc, nhưng chỉ một ếch con

#### option q4_care
correct: false
feedback.en: Frogs do not care for tadpoles for years. Animals that do, like elephants, have few young.
feedback.vi: Ếch không chăm nòng nọc nhiều năm. Con vật chăm con lâu, như voi, thì có ít con.
label.en: Each tadpole needs years of care
label.vi: Mỗi nòng nọc cần được chăm nhiều năm
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: một con ếch lớn ôm một nòng nọc nhỏ trên lá súng như đang chăm. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): frog cuddling tadpole illustration
image.alt.en: A big frog holding one tadpole on a lily pad
image.alt.vi: Ếch lớn ôm một nòng nọc trên lá súng

#### option q4_all_grow
correct: false
feedback.en: If every egg grew up, ponds would overflow with frogs. Most do not survive.
feedback.vi: Nếu trứng nào cũng lớn thành ếch, ao sẽ tràn ngập ếch. Phần lớn không sống sót.
label.en: Every egg grows into an adult frog
label.vi: Trứng nào cũng lớn thành ếch
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: góc ao đầy chật ếch lớn, ếch ngồi kín mọi lá súng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): pond crowded with frogs illustration
image.alt.en: A pond corner crowded with adult frogs
image.alt.vi: Góc ao chật kín ếch lớn

#### option q4_pregnant
correct: false
feedback.en: Frogs lay eggs. They are not pregnant like mammals.
feedback.vi: Ếch đẻ trứng. Ếch không mang thai như thú.
label.en: Frogs are pregnant for a long time
label.vi: Ếch mang thai rất lâu
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng khung tròn: một con ếch bụng tròn to ngồi trên lá súng. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): frog with round belly on lily pad illustration
image.alt.en: A round-bellied frog sitting on a lily pad
image.alt.vi: Ếch bụng tròn ngồi trên lá súng

### q5
id: 9622d381-56f3-46a9-b725-16bf6c352316
format: single_choice
version: 2
dok: 3
prompt.en: Two seabirds each lose half their birds in a storm. The grey bird lays three eggs a year, from age one. The white bird lays one egg every two years, from age ten. Which is more vulnerable?
prompt.vi: Hai loài chim biển, mỗi loài mất một nửa số chim trong một cơn bão. Chim xám mỗi năm đẻ ba trứng, từ một tuổi. Chim trắng hai năm đẻ một trứng, từ mười tuổi. Loài nào dễ bị tổn thương hơn?
image.brief: [hình vẽ] Giấy cắt style E (SK-106), mẫu `twoSeabirds` khung ngang: hai vách đá cạnh nhau trên biển; vách trái có một đàn chim biển xám nhỏ, vách phải có một đàn chim biển trắng to; mỗi đàn một nửa chỉ là bóng giấy kem nhạt (đã mất); trời mây xám sau bão. Không trứng (không lộ đáp án), không xác chim, không mũi tên, không chữ, không số. Từ khoá tìm ảnh (EN): two seabird colonies after storm half faded illustration
image.alt.en: Grey birds and white birds, half of each faded
image.alt.vi: Chim xám và chim trắng, mỗi đàn mờ một nửa
hint.en: Think about how many young each bird has, and when it starts.
hint.vi: Em nghĩ xem mỗi loài chim có bao nhiêu con, và bắt đầu đẻ từ lúc nào.
explanation_correct.en: Yes. The white bird starts late and lays few eggs, so it recovers slowly.
explanation_correct.vi: Đúng rồi. Chim trắng bắt đầu muộn và đẻ ít trứng, nên hồi lại chậm.
explanation_wrong.en: The white bird. It breeds late and slowly, so its losses take years to replace.
explanation_wrong.vi: Là chim trắng. Nó sinh sản muộn và chậm, nên cần nhiều năm mới bù lại số mất.
> DOK 3, câu capstone "chọn lý do đúng nhất": ghép bài 2 (chim đẻ trứng, số trứng mỗi lứa), bài 4 (bao lâu mới có con), bài này (quần thể, dễ bị tổn thương). Hai loài chim **không** nêu tên (để bé suy luận từ số, không nhớ). Bốn câu, mười, mười, mười một, bốn từ. Bốn lựa chọn giấy cắt khung dọc 4:5 cùng hai vách đá `twoSeabirds`, mỗi lựa chọn làm nổi một bên và cảnh vài năm sau. Hình câu hỏi app ẩn.

#### option q5_white
correct: true
label.en: The white bird: it replaces losses very slowly
label.vi: Chim trắng: nó bù lại số mất rất chậm
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung dọc 4:5, cùng hai vách đá `twoSeabirds` vài năm sau: vách phải (chim trắng) nổi rõ, vẫn còn nhiều bóng nhạt; vách trái nhạt đi, đã đông lại. Bốn lựa chọn cùng hai vách đá, chỉ khác phần nổi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): white seabird colony still half empty illustration
image.alt.en: The white birds' cliff, still half empty years later
image.alt.vi: Vách đá chim trắng, nhiều năm sau vẫn vắng một nửa

#### option q5_grey
correct: false
feedback.en: Size is not the reason. Laying more eggs helps the grey bird recover fast.
feedback.vi: Kích thước không phải lý do. Đẻ nhiều trứng giúp chim xám hồi lại nhanh.
label.en: The grey bird: it is smaller, so it is weaker
label.vi: Chim xám: nó nhỏ hơn nên yếu hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng hai vách đá: vách trái (chim xám) nổi rõ, còn vắng; vách phải nhạt đi. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): grey seabird colony half empty illustration
image.alt.en: The grey birds' cliff standing out, half empty
image.alt.vi: Vách đá chim xám nổi rõ, vắng một nửa

#### option q5_big
correct: false
feedback.en: Size is not the reason. How fast a bird breeds decides how fast it recovers.
feedback.vi: Kích thước không phải lý do. Sinh sản nhanh hay chậm mới quyết định hồi lại nhanh hay chậm.
label.en: The white bird: it is bigger, so it is weaker
label.vi: Chim trắng: nó to hơn nên yếu hơn
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng hai vách đá: một con chim trắng to phóng lớn ở giữa, cánh rủ. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): big white seabird drooping wings illustration
image.alt.en: One big white bird with drooping wings
image.alt.vi: Một con chim trắng to rủ cánh

#### option q5_same
correct: false
feedback.en: They lost the same share, but they do not breed at the same speed.
feedback.vi: Hai loài mất cùng một phần, nhưng không sinh sản nhanh như nhau.
label.en: Both the same: the storm hit them equally
label.vi: Như nhau: cơn bão đánh vào hai loài như nhau
image.brief: [hình vẽ] Giấy cắt style E (SK-106), cùng hai vách đá: cả hai vách nổi rõ như nhau, mỗi bên vắng một nửa. Không mũi tên, không chữ. Từ khoá tìm ảnh (EN): two seabird cliffs equally half empty illustration
image.alt.en: Both cliffs standing out, each half empty
image.alt.vi: Cả hai vách đá nổi rõ, mỗi bên vắng một nửa

### q6
id: 5aa9925c-c629-473f-9970-590ef658c5b9
format: true_false
version: 1
dok: 3
misconception: quick_bounce_back
prompt.en: Is Na right?
prompt.vi: Na nói đúng không?
instruction.en: Challenge: check Na's idea
instruction.vi: Thử thách: kiểm tra ý của Na
statement.en: If elephants are left in peace, their numbers will be back in a year.
statement.vi: Nếu voi được yên ổn, chỉ một năm là số voi sẽ đông lại như cũ.
speaker: na
labels.true.en: Yes
labels.true.vi: Na đúng
labels.false.en: No
labels.false.vi: Na chưa đúng
answer: false
image.brief: [ảnh] Một đàn voi châu Phi nhiều con đi thành hàng qua đồng cỏ hay bãi bùn khô, có cả voi con. Ảnh USFWS (phạm vi công cộng; đọc dòng credit) hay Commons CC0, CC BY (không CC BY-SA); không người, không xe, không chữ. **Khác** ảnh đoạn hai (voi mẹ và voi con). Đây là cảnh làm Na nghĩ vậy (đàn voi khoẻ mạnh), không lộ đáp án. Từ khoá tìm ảnh (EN): African elephant herd walking in line
image.alt.en: A herd of elephants walking in a line
image.alt.vi: Đàn voi đi thành hàng
hint.en: Think about how often an elephant has a calf.
hint.vi: Em nghĩ xem bao lâu voi mới có một con.
explanation_correct.en: Elephants have one calf at a time, so recovery takes over ten years.
explanation_correct.vi: Voi mỗi lần chỉ đẻ một con, nên phải hơn mười năm mới hồi lại.
explanation_wrong.en: One year is far too short. Elephants breed very slowly.
explanation_wrong.vi: Một năm là quá ngắn. Voi sinh sản rất chậm.
feedback_true.en: Elephants breed slowly, so numbers need years to grow back.
feedback_true.vi: Voi sinh sản chậm, nên số voi cần nhiều năm mới đông lại.
> DOK 3: bắt lỗi lời Na (ý sai `quick_bounce_back`: nghĩ rằng chỉ cần thôi gây hại là loài hồi lại ngay). Gợi ý trỏ nhịp sinh sản, không trỏ câu đầu đoạn ba, bốn. `explanation_correct` đứng một mình (thẻ ôn), mười hai từ.

## Câu hỏi mở

> **Trả lời lại Câu hỏi lớn của chủ đề** ("How do animals and plants make new living things?", `_topic.md`) và thêm "vì sao có loài chậm", DOK 3, câu capstone: bé nối bài 1–4 (con vật đẻ trứng hay đẻ con, mang thai bao lâu), bài 5 (hoa, hạt, cành), bài 6 (hạt chờ), bài 7 (đi xa để sinh sản) và bài 8 (sinh sản chậm thì hồi lại chậm). Bé nói to với người lớn; không chấm, không nhập chữ (D6).

### open
id: f0e07ace-c738-41c0-9015-ee198ccffe61
type: open_response
version: 1
dok: 3
prompt.en: How do animals and plants make new living things? Why are some slower?
prompt.vi: Con vật và cây sinh ra thế hệ mới thế nào? Vì sao có loài chậm hơn?
image.brief: [hình vẽ] Giấy cắt style E (SK-106), khung ngang chia bốn ô bằng nhau (hai hàng hai cột) trên nền kem, không viền: ô một một tổ chim có ba quả trứng; ô hai voi mẹ và voi con; ô ba một bông hoa có ong và một quả chín bên cạnh; ô bốn cây dâu tây có thân bò bén rễ. Không người, không mũi tên, không chữ, không dấu hỏi. Từ khoá tìm ảnh (EN): nest eggs elephant calf flower fruit strawberry runner four panels illustration
image.alt.en: Bird eggs, an elephant calf, a flower, a strawberry plant
image.alt.vi: Tổ trứng, voi con, bông hoa, cây dâu tây
hints.1.en: Think about eggs, and babies growing inside their mother.
hints.1.vi: Em nghĩ tới trứng, và con non lớn trong bụng mẹ.
hints.2.en: Think about flowers, seeds and new plants from stems.
hints.2.vi: Em nghĩ tới hoa, hạt và cây mới mọc từ thân.
hints.3.en: Think about how many young an elephant has.
hints.3.vi: Em nghĩ xem voi có bao nhiêu con.
sample.en: Animals have young that grow up and breed. Some hatch from eggs; some grow inside their mother. Plants make seeds in flowers, or grow copies from stems. Slow breeders replace losses slowly.
sample.vi: Con vật sinh ra con non, con non lớn lên rồi lại sinh sản. Có con nở từ trứng; có con lớn trong bụng mẹ. Cây tạo hạt từ hoa, hoặc mọc cây giống hệt từ cành. Loài sinh sản chậm bù lại số mất rất chậm.
> Câu hỏi mười ba từ (hai câu, tám và năm); câu mẫu ba mươi hai từ (giới hạn bốn mươi), câu dài nhất mười từ. Hình là bốn cách sinh sản (điều cần giải thích), không phải câu trả lời. Phù hợp tuổi: "grow inside their mother" theo ticket ("con non lớn trong bụng mẹ").

#### point open_animals
text.en: Eggs, or young born live
text.vi: Đẻ trứng, hoặc đẻ con
#### point open_plants
text.en: Seeds from flowers, or copies
text.vi: Hạt từ hoa, hoặc cây giống hệt
#### point open_slow
text.en: Few young, slow recovery
text.vi: Ít con, hồi lại chậm

## Từ vựng

> Bốn từ core (population, recover, generation, vulnerable), không từ `extra`. Cả bốn in đậm một lần ở phần Đọc: `**population**`, `**recover**` (đoạn ba), `**generation**`, `**vulnerable**` (đoạn bốn). `species`, `endangered`, `extinct` core Discoverer; `habitat` core Explorer: không lặp.

### population
id: b8077988-cfa3-4147-aef2-fa25bf387738
tier: core
term.en: population
term.vi: quần thể
example.en: The albatross population on the island is slowly growing.
example.vi: Quần thể hải âu trên đảo đang tăng dần.
image.brief: Dùng lại hình `q2_population`.
image.alt.en: Many white albatrosses nesting on a rocky island
image.alt.vi: Rất nhiều hải âu trắng làm tổ trên đảo đá

### recover
id: 17538ce4-a108-4ad1-8c47-7f5210e91deb
tier: core
term.en: recover
term.vi: hồi lại
example.en: A mouse population can recover in about a year.
example.vi: Quần thể chuột có thể hồi lại trong khoảng một năm.
image.brief: Dùng lại hình `q3_back`.
image.alt.en: A full herd of elephants on green grass
image.alt.vi: Đàn voi đông đủ trên cỏ xanh

### generation
id: df207026-38c2-4340-99d2-6ec65504e1af
tier: core
term.en: generation
term.vi: thế hệ
example.en: A grandmother, a mother and a calf are three generations.
example.vi: Bà, mẹ và con là ba thế hệ.
image.brief: Dùng lại hình `read_p4`.
image.alt.en: A grandmother, mother and calf elephant in a row
image.alt.vi: Voi bà, voi mẹ và voi con đứng thành hàng

### vulnerable
id: d44332c6-fe2a-4d9b-a990-77f2616aab21
tier: core
term.en: vulnerable
term.vi: dễ bị tổn thương
example.en: Animals that breed slowly are vulnerable when their numbers fall.
example.vi: Con vật sinh sản chậm rất dễ bị tổn thương khi số lượng giảm.
image.brief: Dùng lại hình `read_p3`.
image.alt.en: A herd of elephants, half of them pale and missing
image.alt.vi: Đàn voi, một nửa chỉ còn bóng nhạt

## Thưởng

### kakapo
id: d4950860-566f-4f69-bef9-ff32ab6319bb
set: new_life
rarity: rare
name.en: Kakapo
name.vi: Vẹt Ka-ka-pô
tag.en: A heavy parrot that cannot fly
tag.vi: Chú vẹt nặng nề không biết bay
fact.en: It only breeds in years when rimu trees are loaded with fruit!
fact.vi: Chú chỉ sinh sản vào những năm cây rimu sai trĩu quả!
image.brief: [ảnh] Một con vẹt Ka-ka-pô lông xanh rêu lốm đốm, mặt tròn như cú, đứng trên nền rừng hay cành thấp. Ảnh Department of Conservation New Zealand (đọc giấy phép trên trang, chỉ dùng khi CC BY) hay Commons CC0, CC BY (không CC BY-SA); không tay, không người, không thiết bị theo dõi rõ, không chữ. Thẻ vuông: con vẹt giữa khung. Từ khoá tìm ảnh (EN): kakapo parrot Department of Conservation
image.alt.en: A mossy green parrot with an owl-like face
image.alt.vi: Con vẹt xanh rêu có mặt giống cú
> [CẦN KIỂM] Ka-ka-pô (*Strigops habroptilus*), vẹt không bay, nặng nhất thế giới, chỉ có ở Niu Di-lân; chỉ sinh sản vào năm cây rimu (*Dacrydium cupressinum*) ra quả rất nhiều, thường hai tới bốn năm một lần; mỗi lứa một tới bốn trứng; số lượng còn khoảng hai trăm con (2020–2024). Nguồn (chưa mở): New Zealand Department of Conservation, "Kakapo"; Kakapo Recovery, "Breeding"; Encyclopaedia Britannica, "Kakapo". Thẻ cuối chủ đề, `rarity: rare`: người A dùng tối đa một thẻ `rare` ở bài 1–4 (chủ đề tối đa hai). Tên EN viết "Kakapo" không dấu (pm chốt 04/12) để font và TTS EN chắc chắn đọc được. `fact` không trùng chữ đoạn đọc. Bộ thẻ `new_life` theo `_topic.md` (người A).

## Ghi chú cho hoạ sĩ

- **Không cảnh chết chóc, săn bắn:** "nửa đàn bị mất" vẽ bằng bóng giấy kem nhạt (vắng mặt), không xác, không xương, không máu. Không người, không súng, không bẫy.
- **Ảnh thật mới:** `read_p1` (trứng ếch trong ao; dùng lại đúng ảnh Haukipudas của Explorer và bài 3, cùng `credit.title`), `read_p2` (voi mẹ và voi con), `read_p5` (cây sồi già giữa đồng cỏ), `q6` (đàn voi đi thành hàng), thẻ thưởng (vẹt Ka-ka-pô). Ưu tiên USFWS (phạm vi công cộng), Commons CC0, CC BY; không CC BY-SA, không ảnh AI.
- **Mẫu giấy cắt của bài (đề xuất tên trong kit chủ đề):**
  - `halfHerd`: đàn mười voi trên đất khô, năm con là bóng kem nhạt (`read_p3`).
  - `generations`: ba voi cái to nhỏ dần (bà, mẹ, con) (`read_p4`).
  - `lifePace`: năm thẻ vuông, mỗi thẻ một con vật trưởng thành với con non hay trứng của nó (chuột và ổ sáu chuột con có lông; chim sẻ và tổ năm trứng; hươu đỏ và hươu con đốm; hải âu ngồi một trứng; voi mẹ và một voi con). Cùng nền cỏ, cùng khung.
  - `elephantYears`: năm thẻ vuông cùng vùng đất, đàn voi qua các năm (q3).
  - `twoSeabirds`: hai vách đá, chim xám nhỏ và chim trắng to, mỗi đàn một nửa là bóng nhạt (hình câu q5 và bốn lựa chọn 4:5).
  - Hình câu hỏi mở: bốn ô (tổ trứng, voi mẹ và voi con, hoa có ong và quả, dâu tây có thân bò).
- **Chuột con** vẽ đã có lông xám (không vẽ chuột sơ sinh hồng trụi).
- **Chuỗi cùng cảnh (luật khung 8):** bốn lựa chọn w3 cùng đồng cỏ khung tròn; ba `think` cùng bãi cỏ; năm thẻ Chơi cùng nền `lifePace`; bốn thẻ q2 cùng khung ngang 3:2 nền kem (hai thẻ cùng hòn đảo); năm thẻ q3 cùng vùng đất; bốn lựa chọn q4 cùng góc ao; bốn lựa chọn q5 cùng hai vách đá.
- **Số hình cần làm:** ảnh thật mới năm; hình vẽ giấy cắt mới ba mươi ba (w1, bốn lựa chọn w3, `read_p3`, `read_p4`, ba `think`, năm thẻ Chơi, ba thẻ q2, năm thẻ q3, bốn lựa chọn q4, hình câu q5 và bốn lựa chọn q5, hình câu hỏi mở). Mượn bài 7: w2 (`read_think_smell`).
- **Số chỗ dùng mỗi ảnh** (tối đa ba; trong lượt mỗi ảnh hiện một lần):

| Ảnh | Chỗ dùng | Số chỗ |
| --- | --- | --- |
| `read_p1` | đoạn một, hình câu q4 (ẩn) | 2 |
| `read_p2` | đoạn hai, hình câu q1 (hiện) | 2 |
| `read_p3` | đoạn ba, hình câu q3 (ẩn), từ `vulnerable` | 3 |
| `read_p4` | đoạn bốn, thẻ `q2_generation` (hiện), từ `generation` | 3 |
| `arrange_elephant` | thẻ Chơi, hình câu w3 (ẩn) | 2 |
| `arrange_albatross` | thẻ Chơi, hình câu q2 (ẩn) | 2 |
| `q2_population` | thẻ q2 (hiện), từ `population` | 2 |
| `q3_back` | thẻ q3 (hiện), từ `recover` | 2 |
| còn lại | một chỗ | 1 |

- Bài 7: `read_think_smell` thành hai chỗ (Dừng lại nghĩ bài 7, w2 bài 8).
- Trong lượt, ảnh hiện: w1, w2 (`read_think_smell` bài 7), bốn lựa chọn w3, `read_p2` (q1), bốn thẻ q2 (`read_p4` qua `q2_generation`), năm thẻ q3, bốn lựa chọn q4, bốn lựa chọn q5, `q6`, hình câu hỏi mở. Không ảnh nào hiện hai lần.

## Ghi chú cho dev

- **Block và format:** Khởi động `true_false` ×2 (w1 ôn `vong-doi-va-sinh-san/con-vat-mang-thai-bao-lau`, bài 4 người A; w2 ôn `vong-doi-va-sinh-san/di-xa-de-sinh-san`), `single_choice` (w3 ôn `bao-ve-thien-nhien/loai-dang-gap-nguy-hiem`, Discoverer). Đọc: `read_passage` (năm đoạn, `stop.after: 2`, ba `think`, không `fact`, bốn từ in đậm: `**population**`, `**recover**`, `**generation**`, `**vulnerable**`), `word_list` (bốn core). Chơi: `arrange_board` `axis` (năm ô, không ô mốc, năm thẻ bé đặt, hai nhãn đầu trục). Không thí nghiệm. Quiz: `true_false` ×2 (q6 lời Na), `fill_blank_bank` (bốn thẻ), `order_sequence` (năm thẻ), `single_choice` ×2. DOK 1, 2, 2, 2, 3, 3. Câu hỏi mở: `open_response` (ba gợi ý, ba ý), trả lời lại Câu hỏi lớn. Thưởng: `kakapo` (`rare`, bộ `new_life`).
- **Capstone:** `_topic.md` khối `### 08-loai-de-it` có `tier: 4`, `capstone: true`; hai mạch (động vật, thực vật) ghi ở Mục tiêu.
- **Recall và ảnh mượn:** w1 bài 4 (người A), w2 bài 7 (mượn `read_think_smell`). Chạy `ids` theo thứ tự bài 1 → 8.
- **Tham chiếu:** `misconception: quick_bounce_back` (q6) → `_topic.md` (thêm 04/12, `id` trống).
- **Số từ (đếm tay 08/12 SK-143, máy đếm lại):** năm đoạn 31 · 34 · 45 · 41 · 38 = 189; câu Dừng lại nghĩ mười bốn (hai câu); câu hỏi mở 13; câu mẫu 32. Câu đọc tối đa mười hai từ; Chơi `prompt` câu hai, `start`, `done` như cũ.
- **SK-143 (F):** không đổi id, không khối mới (viết lại chữ: đoạn đọc, `stop.question`, q1, q4 prompt, nhãn `q5_big`, alt và gợi ý câu hỏi mở). **Vòng 3 (content-editor 08/12): q3 và q5 `version` 1 → 2** (q3: ba thẻ đổi nhãn, `q3_few_calves` đổi cả ảnh/alt: bỏ voi con; q5: nhãn `q5_grey`). Ảnh mới: không; ảnh đổi: `q3_few_calves` (designer). Câu trục đặt ở đầu mục Đọc. `recover` còn trong word_list nhưng khi đọc câu đầu tiên dùng "grow back" để mô tả trước.
- **Giọng đọc:** VI không chữ số; nghe thử "quần thể", "thế hệ", "dễ bị tổn thương", "hồi lại", "hải âu lớn", "hươu đỏ", "Ka-ka-pô", "rimu", "bốn trăm". EN nghe thử "population", "generation", "vulnerable", "albatross", "Kakapo", "rimu".
- **Từ EN có thể ngoài Starters/Movers/Flyers:** pregnant, calf, wandering albatross, breed, replace, losses, population, drought, recover, generation, vulnerable, oaks, decades, species, bounce back, sparrow, red deer, seabirds, habitat, tadpoles, froglet, Kakapo, rimu.
