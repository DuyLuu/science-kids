# SK-185 · Chữ giao diện: Báo cáo cho phụ huynh (thời gian dùng app và những gì con đã học)

Trạng thái: NHÁP do AI viết (content-editor, 17/12/2026), chờ người duyệt. Ticket: `docs/backlog/SK-185-parent-report.md` (phạm vi D, G2). Nối tiếp `content/ui/SK-182-account-strings.md` và `SK-183-account-manage-strings.md`.

## Cách dùng
- Quy ước khoá như hai file trước: chữ thường, chấm phân cấp, tiền tố mới `report.`. ios-dev chép vào `Localizable.xcstrings` (`extractionState: manual`, cột "Ghi chú" làm `comment`). `%@` = chuỗi, `%lld` = số; nhiều tham số dùng `%1$@`, `%2$lld`. Ở cột EN, `[1]` và `[n]` là hai dạng số ít/nhiều (`one`/`other`); VI không đổi theo số.
- Mọi màn ở file này là màn của bố mẹ (P), sau cổng phụ huynh. Không có chữ cho bé, không câu đọc to, không sinh clip.
- Không dùng trong chữ hiển thị: DOK, OTP, token, đồng bộ, server (nói "máy chủ" hoặc "tài khoản"), mã lỗi, "mạch" (nói "lĩnh vực"). Mã sáu số gọi là "mã".
- Giọng: trung tính, không khen, không chê, không so sánh các con, không đánh giá số phút là nhiều hay ít. Không câu nào kiểu "con học ít quá", "tuyệt vời", "cần cố gắng".
- Không hứa gì về giá hay gói trả phí. Câu có `[CẦN DUY DUYỆT pháp lý]` hoặc `[CẦN DUY DUYỆT giá]`: giữ cờ trong `comment` của catalog tới khi Duy duyệt.
- Số trong câu VI để `%lld` (ios-dev định dạng); khi TTS/VoiceOver đọc, số đọc thành chữ theo máy.
- Tham số tên: `%@` tên hồ sơ lấy nguyên từ hồ sơ, không viết hoa lại.

## 1. Lối vào và thẻ mời khách (P)
Lối vào theo canvas (tab hoặc thẻ trong Góc phụ huynh). Khách không gọi máy chủ; chỉ thấy thẻ mời.

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `report.title` | Reports | Báo cáo | Tên mục và tiêu đề màn |
| `report.entry.hint` | Time in the app and what your child learned | Thời gian dùng app và những gì con đã học | Dòng phụ dưới tên mục |
| `report.guest.title` | See what your child learned | Xem con đã học được gì | Thẻ mời khách |
| `report.guest.body` | Sign up with your email to see a report for each profile. | Bố mẹ đăng ký bằng email để xem báo cáo cho từng hồ sơ. | Cố ý không ghi "miễn phí" ở đây (xem Thảo luận 1). Nút dùng lại `account.guest.signup` |
| `report.guest.later` | Not now | Để sau | Giống `auth.signup.later`; dùng lại khoá đó nếu muốn, giữ ở đây để màn tự đủ |

## 2. Danh sách hồ sơ (P)
Không đặt số liệu các bé cạnh nhau; chỉ avatar, tên, nhóm tuổi.

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `report.list.title` | Choose a profile | Chọn hồ sơ | |
| `report.list.subtitle` | Each report shows one child. | Mỗi báo cáo chỉ nói về một bé. | Nhắc nhẹ: không so các bé |
| `report.list.row.a11y %@ %@` | %1$@, ages %2$@. Open the report. | %1$@, %2$@ tuổi. Mở báo cáo. | VoiceOver. `%2$@` = "5–7", "7–9", "9–11" (như `merge.into.group`) |
| `report.list.empty` | No active profiles. Restore a hidden profile to see its report. | Chưa có hồ sơ nào đang dùng. Bố mẹ khôi phục hồ sơ đã ẩn để xem báo cáo. | Hiếm gặp: mọi hồ sơ đều đã ẩn |

## 3. Chọn kỳ (P)
| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `report.range.7d` | 7 days | 7 ngày | Nút chọn kỳ |
| `report.range.30d` | 30 days | 30 ngày | Nút chọn kỳ |
| `report.range.label` | Time period | Khoảng thời gian | VoiceOver của bộ chọn |
| `report.range.dates %@ %@` | %1$@ to %2$@ | Từ %1$@ đến %2$@ | Dòng ngày dưới bộ chọn; `%@` = ngày theo vùng của máy ("17 Dec", "17 tháng 12"). Ngày tính theo múi giờ của hồ sơ |
| `report.range.today_included` | Up to today | Tính đến hôm nay | Dòng phụ nhỏ cạnh dòng ngày |

## 4. Thời gian dùng app và tổng quan (P)
Bốn ô số theo canvas: thời gian dùng app, trong đó học bài, số bài, số ngày học; thêm chuỗi ngày.

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `report.sum.screen` | Time in the app | Thời gian dùng app | Nhãn ô lớn |
| `report.sum.screen.value` | [n] minutes | %lld phút | `[1]` minute / `[n]` minutes. VI không đổi |
| `report.sum.avg` | Average per day | Trung bình mỗi ngày | Nhãn |
| `report.sum.avg.value` | [n] minutes | %lld phút | Làm tròn tới phút. Tính trên mọi ngày của kỳ, kể cả ngày 0 phút |
| `report.sum.lesson` | Of which in lessons | Trong đó học bài | Nhãn. "Trong đó" = một phần của tổng |
| `report.sum.lesson.value` | [n] minutes | %lld phút | |
| `report.sum.lessons` | Different lessons | Số bài khác nhau | Nhãn |
| `report.sum.lessons.value` | [n] lessons | %lld bài | `[1]` lesson / `[n]` lessons |
| `report.sum.days` | Days with a lesson | Số ngày có học bài | Nhãn |
| `report.sum.days.value` | [n] days | %lld ngày | `[1]` day / `[n]` days |
| `report.sum.streak` | Days in a row | Ngày học liên tiếp | Nhãn chuỗi ngày. Không dùng chữ "streak" |
| `report.sum.streak.value` | [n] days | %lld ngày | `[1]` day / `[n]` days. Khi 0: dùng `report.sum.streak.none` |
| `report.sum.streak.none` | Not started | Chưa bắt đầu | Thay giá trị khi chuỗi bằng 0; không nói "đã mất chuỗi" |
| `report.sum.minutes_hours %lld %lld` | [n] hours [n] minutes | %1$lld giờ %2$lld phút | Dùng khi từ 60 phút trở lên. `%1$lld` giờ, `%2$lld` phút; `[1]` hour / `[n]` hours cho giờ, `[1]` minute / `[n]` minutes cho phút |

### Câu giải thích "thời gian dùng app đếm gì" (P) `[CẦN DUY DUYỆT pháp lý]`
Mở từ nút chữ nhỏ cạnh ô thời gian dùng app. Cùng `cho-duy.md` 22a. Câu nói đúng Quyết định 3 và 4 của ticket: chỉ đếm tổng phút theo ngày; không lưu giờ cụ thể.

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `report.usage.help` | What does this count? | Con số này đếm gì? | Nút chữ nhỏ. VoiceOver cùng câu |
| `report.usage.title` | About time in the app | Về thời gian dùng app | Tiêu đề tờ giải thích |
| `report.usage.what` | This is the time the app is open on the screen while your child is using a profile. | Đây là thời gian app mở trên màn hình khi bé đang dùng một hồ sơ. | [CẦN DUY DUYỆT pháp lý] |
| `report.usage.devices` | It adds up every device that uses this account. | Số này cộng tất cả các máy dùng tài khoản này. | [CẦN DUY DUYỆT pháp lý] |
| `report.usage.skip` | Time in the Parents' Corner is not counted. Time with no touch for a few minutes is not counted either. | Thời gian ở Góc phụ huynh không được tính. Lúc bé không chạm vào máy trong vài phút cũng không được tính. | [CẦN DUY DUYỆT pháp lý]. "Vài phút" thay "năm phút" để đổi ngưỡng không phải sửa chữ; nếu muốn ghi đúng số, ngưỡng hiện là 5 phút |
| `report.usage.keeps` | We keep only the total minutes for each day. We do not keep the hours of the day. | Chúng tôi chỉ giữ tổng số phút của mỗi ngày. Chúng tôi không giữ giờ nào trong ngày. | [CẦN DUY DUYỆT pháp lý]. Đúng Quyết định 3: không lưu giờ bắt đầu/kết thúc |
| `report.usage.close` | OK | Đã hiểu | Đóng; dùng lại nghĩa của `account.gone.button` |

## 5. Biểu đồ phút theo ngày (P)
| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `report.chart.title` | Minutes each day | Số phút mỗi ngày | Tiêu đề biểu đồ |
| `report.chart.a11y %lld %lld %@ %lld` | Minutes each day over the last %1$lld days. Total: %2$lld minutes. Most minutes: %4$lld on %3$@. | Số phút mỗi ngày trong %1$lld ngày qua. Tổng cộng %2$lld phút. Nhiều phút nhất là %4$lld phút vào %3$@. | Một câu VoiceOver tóm tắt cho cả biểu đồ. `%3$@` = ngày đọc được ("thứ Ba", "17 tháng 12"). Khi cả kỳ 0 phút dùng `report.chart.a11y_zero`. Chỉ nêu ngày nhiều nhất như thông tin, không gắn lời khen |
| `report.chart.a11y_zero %lld` | Minutes each day over the last %lld days. No time in the app. | Số phút mỗi ngày trong %lld ngày qua. Chưa có phút nào. | |
| `report.chart.bar.a11y %@ %lld` | %1$@: [n] minutes | %1$@: %2$lld phút | Nếu từng cột được đọc. `[1]` minute / `[n]` minutes |
| `report.chart.nodata %@` | No minutes saved before %@. | Chưa có số phút trước ngày %@. | Chữ nhỏ dưới biểu đồ khi có ngày trước `usage_since`. `%@` = ngày. Ngày này vẽ khác ngày 0 phút (designer) |
| `report.chart.nodata.a11y` | No minutes were saved on these days. | Những ngày này chưa lưu số phút. | VoiceOver cho cột "chưa có số liệu" |
| `report.chart.zero_day` | 0 minutes | 0 phút | Chú giải của ngày 0 phút, khác "chưa có số liệu" |

## 6. So với kỳ trước (P)
Ba câu trung tính: nhiều hơn, ít hơn, bằng. Không dấu mũi tên khen/chê, không màu đỏ xanh (designer). `%lld` ở đầu = số ngày của kỳ trước (7 hoặc 30); số phút chênh làm tròn.

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `report.compare.title` | Compared with the days before | So với những ngày trước đó | Tiêu đề khối |
| `report.compare.more %lld %lld` | [n] more minutes than the %2$lld days before. | Nhiều hơn %1$lld phút so với %2$lld ngày trước đó. | `%1$lld` phút chênh. `[1]` more minute / `[n]` more minutes. Không có "tốt/xấu" |
| `report.compare.less %lld %lld` | [n] fewer minutes than the %2$lld days before. | Ít hơn %1$lld phút so với %2$lld ngày trước đó. | `[1]` fewer minute / `[n]` fewer minutes |
| `report.compare.same %lld` | About the same as the %lld days before. | Gần bằng %lld ngày trước đó. | Dùng khi chênh dưới 10% hoặc dưới 5 phút (ios-dev chọn ngưỡng, ghi ở Quyết định) |
| `report.compare.lessons %lld %lld` | Lessons: [n] this time, [n] before. | Số bài: %1$lld lần này, %2$lld lần trước. | Một dòng phụ; hai số cạnh nhau, không có lời nhận xét |
| `report.compare.this` | This time | Lần này | Nhãn cột/ô của kỳ đang xem (cạnh `report.compare.lessons`). Trung tính |
| `report.compare.before` | Last time | Lần trước | Nhãn của kỳ liền trước cùng độ dài |
| `report.compare.this.a11y` | This period | Kỳ này | VoiceOver, nếu cần rõ hơn |
| `report.compare.before.a11y` | The period before | Kỳ liền trước | VoiceOver |
| `report.compare.none` | Nothing to compare yet. | Chưa có gì để so sánh. | Khi kỳ trước không có dữ liệu (hồ sơ mới) |

## 7. Bài đã học và "Con đã có thể…" (P)
Mỗi bài: tên bài, chủ đề, sao, và một câu từ mục tiêu bài. Mục tiêu trong nội dung viết ở ngôi bé ("I can name…", "Em kể được…"). App ghép khung này với phần sau "I can " / "Em " (xem mục Nội dung bài ở cuối file).

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `report.lessons.title` | Lessons finished | Các bài đã học xong | Tiêu đề khối |
| `report.lessons.count %lld` | [n] lessons in these days | %lld bài trong kỳ này | `[1]` lesson / `[n]` lessons |
| `report.lessons.can.label` | What your child learned | Con đã học được | SỬA 17/12: không còn khung ghép câu. Đây là nhãn nhỏ phía trên câu mục tiêu của từng bài (hoặc tiêu đề khối). Câu mục tiêu hiện nguyên câu sau khi đổi ngôi theo luật cuối mục này |
| `report.lessons.stars.a11y %lld` | [n] of 3 stars | %lld trên ba sao | VoiceOver. `[1]` star / `[n]` stars. [CẦN KIỂM] tối đa sao mỗi bài là ba |
| `report.lessons.stars.none` | No stars yet | Chưa có sao | Bài xong nhưng chưa có sao |
| `report.lessons.again %lld` | Done [n] times | Đã làm %lld lần | `[1]` time / `[n]` times. Chỉ hiện khi từ hai lần; không khen, không chê |
| `report.lessons.name_only` | Details are not available for this lesson on this device. | Máy này chưa có chi tiết của bài này. | Bài thiếu trong `report-index.json` (gói cũ): chỉ có tên bài từ `syllabus.json`. Không nói "lỗi" |
| `report.lessons.more %lld` | Show [n] more lessons | Xem thêm %lld bài | Khi danh sách dài |

### Luật hiển thị mục tiêu bài (cho ios-dev, chốt 17/12)
Mục tiêu của bài viết ở ngôi bé. Không viết lại bài; app đổi ngôi bằng một luật đơn giản, rà 30 mục tiêu mẫu (Explorer, Discoverer, Scientist) đều ra câu đúng ngữ pháp:
- **VI:** nếu câu bắt đầu bằng `Em ` thì thay bằng `Con ` (giữ phần còn lại). "Em kể được ba cách đá hình thành." thành "Con kể được ba cách đá hình thành." "Em biết âm thanh sinh ra từ vật đang rung." thành "Con biết âm thanh sinh ra từ vật đang rung."
- **EN:** nếu bắt đầu bằng `I can ` thì thay bằng `Your child can `; nếu bắt đầu bằng `I know ` thì thay bằng `Your child knows `. "I can explain why the equator is hot and the poles are cold." thành "Your child can explain why…". "I know a year has twelve months." thành "Your child knows a year has twelve months."
- **Dạng lệch:** nếu câu không bắt đầu bằng các tiền tố trên thì không hiện câu mục tiêu của bài đó (chỉ tên bài, chủ đề, sao). Không cắt, không đoán. Hiện không có bài nào rơi vào trường hợp này (xem tên 4 file dưới).
- Hiện câu dưới nhãn `report.lessons.can.label`, không có tiền tố "đã có thể". Bốn file dạng "I know"/"Em biết/nhận ra": `explorer/cay-quanh-em/01`, `explorer/co-the-cua-em/05`, `explorer/lon-len/06`, `explorer/thoi-tiet-va-cac-mua/05`; EN của 4 file này bắt đầu bằng "I know ", còn VI vẫn bắt đầu bằng "Em ". Cả 239 file đều qua được luật trên.
- `validate` nên cảnh báo (không chặn) nếu mục tiêu mới không bắt đầu bằng một trong ba tiền tố.

## 8. Chủ đề và lĩnh vực kỳ này (P)
Nhóm bài theo chủ đề; nhãn lĩnh vực cho phụ huynh. Khoá lĩnh vực theo `strand` trong `_topic.md`; sáu mạch của `syllabus-progression.md` mục 4, tên gần với Chương trình giáo dục phổ thông 2018.

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `report.topics.title` | Topics this time | Chủ đề trong kỳ này | |
| `report.topics.lessons %lld %lld` | [n] of [n] lessons finished | Xong %1$lld trên %2$lld bài | `%1$lld` bài xong, `%2$lld` tổng bài chủ đề. Không có "còn thiếu". `[1]`/`[n]` theo số thứ hai |
| `report.strand.plants_animals` | Plants and animals | Thực vật và động vật | Khoá = `strand` `plants_animals` |
| `report.strand.living_environment` | Living things and their homes | Sinh vật và môi trường sống | `living_environment` |
| `report.strand.humans_health` | The human body and health | Cơ thể người và sức khoẻ | `humans_health` |
| `report.strand.matter_materials` | Materials and matter | Chất và vật liệu | [CẦN KIỂM] khoá `strand` thật của mạch Chất và vật liệu (chưa có chủ đề nào trong `content/`) |
| `report.strand.energy_forces` | Energy and forces | Năng lượng và lực | [CẦN KIỂM] khoá `strand` thật; hiện chưa có chủ đề nào |
| `report.strand.earth_sky` | Earth and sky | Trái Đất và bầu trời | `earth_sky` |
| `report.strand.unknown` | Science | Khoa học | Khi `strand` lạ |
| `report.strand.heading` | Area | Lĩnh vực | Nhãn nhỏ cạnh tên lĩnh vực |

## 9. Từ mới đã gặp (P)
Từ của các bài xong lần đầu trong kỳ (Quyết định 12), EN – VI. Không dùng "đã nhớ".

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `report.words.title` | New words | Từ mới | |
| `report.words.sub` | Words from lessons your child finished for the first time. | Từ của những bài con học xong lần đầu. | |
| `report.words.count %lld` | [n] words | %lld từ | `[1]` word / `[n]` words |
| `report.words.row.a11y %@ %@` | %1$@ means %2$@ | %1$@ nghĩa là %2$@ | VoiceOver; `%1$@` từ EN, `%2$@` nghĩa VI |
| `report.words.none` | No new words in these days. | Kỳ này chưa có từ mới. | Khi không bài nào xong lần đầu |
| `report.words.more %lld` | Show [n] more words | Xem thêm %lld từ | |

## 10. Nên ôn cùng con (P)
Tối đa ba ý, ý có misconception đứng trước. Khung 1: "ý con còn nhầm → ý đúng" (từ `_topic.md`, EN + VI, có `statement` + `correction`). Khung 2: chỉ có câu hỏi.

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `report.review.title` | Talk about it together | Nên ôn cùng con | Tên mục theo ticket (VI); EN không dùng "review" như bài kiểm |
| `report.review.sub` | Ideas your child was not sure about. A short chat is enough. | Những ý con chưa chắc. Trò chuyện ngắn là đủ. | Không nói "sai", "yếu" |
| `report.review.wrong.label` | Your child may think | Con có thể đang nghĩ | Khung 1, dòng "ý sai" |
| `report.review.right.label` | A better idea | Ý đúng hơn | Khung 1, dòng "ý đúng". Không nói "đáp án" |
| `report.review.question.label` | A question to talk about | Một câu hỏi để cùng nói chuyện | Khung 2 |
| `report.review.tip` | Ask your child to explain it in their own words. | Bố mẹ thử nhờ con giải thích bằng lời của con. | Gợi ý dùng được ở cả hai khung |
| `report.review.from %@` | From the lesson: %@ | Từ bài: %@ | Tên bài; `%@` lấy từ `syllabus.json` |
| `report.review.none` | Nothing to talk about right now. | Hiện chưa có ý nào cần ôn. | Khi không có câu `last_points = 0` |
| `report.review.none.sub` | Your child got the recent questions right on the first try. | Con trả lời đúng ngay lần đầu các câu gần đây. | Chỉ hiện khi có câu và đều đúng lần đầu; nếu không có câu nào, bỏ dòng này (xem Thảo luận 3) |

## 11. Cách con trả lời: ba loại câu (P)
Thay cho DOK 1, 2, 3 (Quyết định 13). Hiện "đúng ngay lần đầu / tổng số câu" theo từng loại. Loại không có câu thì ẩn (Explorer không có loại suy luận). Không % to, không xếp hạng, không màu đỏ.

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `report.kinds.title` | How your child answers | Cách con trả lời | |
| `report.kinds.sub` | Questions are of three kinds. | Câu hỏi có ba loại. | Nối vào ba dòng dưới |
| `report.kinds.recall` | Remember | Nhớ | Tên loại 1 (DOK 1). Đề xuất của pm: "Nhớ" |
| `report.kinds.recall.desc` | Remember a fact or a word. | Nhớ lại một điều đã học hoặc một từ. | Một dòng giải thích |
| `report.kinds.understand` | Understand and explain | Hiểu và giải thích | Loại 2 (DOK 2) |
| `report.kinds.understand.desc` | Use an idea to sort, compare or explain. | Dùng một ý để phân loại, so sánh hoặc giải thích. | |
| `report.kinds.reason` | Think it through | Suy luận | Loại 3 (DOK 3). EN "Think it through" vì "Reason" đứng một mình khó hiểu với bố mẹ; VI giữ "Suy luận" theo ticket |
| `report.kinds.reason.desc` | Use what they know in a new situation, or check someone else's idea. | Dùng điều đã biết trong tình huống mới, hoặc kiểm tra ý của người khác. | |
| `report.kinds.row %lld %lld` | [n] of [n] right on the first try | Đúng ngay lần đầu: %1$lld trên %2$lld câu | `%1$lld` số câu đúng lần đầu, `%2$lld` số câu đã làm. `[1]`/`[n]` theo số thứ hai. Không nói "chỉ", "mới" |
| `report.kinds.row.a11y %@ %lld %lld` | %1$@: %2$lld of %3$lld right on the first try | %1$@: đúng ngay lần đầu %2$lld trên %3$lld câu | VoiceOver; `%1$@` tên loại |
| `report.kinds.note` | Questions your child got right on a second try count as learning too. | Câu con trả lời đúng ở lần thứ hai cũng là một bước học. | Chữ nhỏ cuối khối, để bố mẹ không hiểu "chưa đúng lần đầu" là "chưa biết" |
| `report.kinds.none` | No questions answered in these days. | Kỳ này chưa có câu hỏi nào. | Khi không loại nào có câu; thường kèm trạng thái trống |

## 12. Trạng thái (P)
| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `report.loading` | Loading the report… | Đang tải báo cáo… | |
| `report.empty.title` | No lessons in these days | Kỳ này chưa có bài học nào | Hồ sơ chưa học trong kỳ. Không nói "chưa học gì" |
| `report.empty.body %@` | When %@ finishes a lesson, it will show up here. | Khi %@ học xong một bài, báo cáo sẽ hiện ở đây. | `%@` tên hồ sơ |
| `report.empty.try30` | Look at the last 30 days | Xem 30 ngày qua | Nút phụ khi đang ở 7 ngày; không hiện khi đã ở 30 ngày |
| `report.nousage.title` | Minutes are not saved for these days | Những ngày này chưa lưu số phút | Có bài nhưng chưa có số phút (dùng trước khi tính năng có). Khối nhỏ trên biểu đồ |
| `report.nousage.body %@` | The report counts minutes only from %@. Lessons are still shown. | Báo cáo chỉ đếm số phút từ ngày %@. Các bài học vẫn được hiện. | `%@` = `usage_since` |
| `report.nousage.none` | Minutes will show after your child uses the app with this account. | Số phút sẽ hiện sau khi bé dùng app với tài khoản này. | Khi `usage_since` = null |
| `report.offline.title` | The report needs internet | Báo cáo cần có mạng | Mất mạng; Quyết định 16 (không lưu báo cáo) |
| `report.offline.body` | Connect and try again. Nothing is saved on this device. | Bố mẹ kết nối mạng rồi thử lại nhé. Báo cáo không được lưu trên máy này. | Câu sau là sự thật theo Quyết định 16 |
| `report.retry` | Try again | Thử lại | Nút. Cùng chữ với `account.delete.offline.retry` |
| `report.error.generic` | The report could not open. Please try again. | Chưa mở được báo cáo. Bố mẹ thử lại nhé. | Lỗi chung, `invalid_input`, `rules_missing`, mã lạ. Không hiện mã lỗi |
| `report.error.child_gone` | This profile is no longer here. The list has been refreshed. | Hồ sơ này không còn nữa. Danh sách đã được làm mới. | `child_not_found`; cùng nghĩa `account.error.child_not_found`, dùng lại khoá đó được |
| `report.back` | Back to profiles | Về danh sách hồ sơ | Nút ở trạng thái lỗi |

## 13. Màn khoá `premium_required` (P) `[CẦN DUY DUYỆT giá]`
Chưa hiện khi cổng mở (`parent_report_gate = open`). Không giá, không nút mua, không chữ "Premium", không hứa về gói. Chỉ nói báo cáo chưa dùng được với tài khoản này và việc học của bé không đổi.

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `report.locked.title` | The report is not available | Báo cáo hiện chưa dùng được | [CẦN DUY DUYỆT giá] |
| `report.locked.body` | The report is not available for this account right now. | Tài khoản này hiện chưa xem được báo cáo. | [CẦN DUY DUYỆT giá]. Không nêu lý do, không nêu cách mở |
| `report.locked.child_ok` | Your child can keep learning as usual. | Con vẫn học bình thường. | [CẦN DUY DUYỆT giá]. Đúng: cổng chỉ chặn báo cáo |
| `report.locked.back` | Back | Quay lại | Nút duy nhất. Không có nút mua. Dùng lại `gate.cancel` được |

## 14. Mã lỗi (P)
Mã lỗi từ `get_parent_report` và `submit_usage`. `submit_usage` chạy nền, lỗi thì giữ gửi lần sau, không hiện chữ gì cho bố mẹ (kể cả `rejected`: `child_not_found`, `invalid_item`, `date_out_of_range`).

| `error_code` | Nơi gặp | Khoá dùng | Ghi chú |
| --- | --- | --- | --- |
| `not_authenticated` | `get_parent_report` | `report.error.generic` | Hiếm: phiên hết hạn; app xử lý như SK-182 (đăng xuất, giữ bài chưa gửi) |
| `account_not_found` | `get_parent_report` | đường `account.gone.*` (SK-183 B4); ngoài đường đó `account.error.account_not_found` | Dùng lại, không khoá mới |
| `needs_account` | `get_parent_report` (khách) | `account.error.needs_account` | Bình thường khách không gọi; thấy thẻ `report.guest.*` |
| `premium_required` | `get_parent_report` | `report.locked.*` | Mới |
| `child_not_found` | `get_parent_report` | `report.error.child_gone` | Dùng lại nghĩa của `account.error.child_not_found` |
| `invalid_input`, `rules_missing`, mã lạ | `get_parent_report` | `report.error.generic` | Bản app cũ gặp mã lạ cũng dùng câu này |
| lỗi mạng | `get_parent_report` | `report.offline.*` | Có nút `report.retry` |
| `rejected` + `child_not_found` / `invalid_item` / `date_out_of_range` | `submit_usage` | (không hiện) | Chạy nền |

## Nội dung bài có đủ cho báo cáo không (rà 17/12, gửi dev, ios-dev)
- **Có trường:** mọi bài đã soạn có `## Mục tiêu` (en + vi). Kiểm bằng Grep: 239 file bài (đếm cả bài lưu trữ và bài trùng số thứ tự trong `da-va-dat`, `ho-hap`, `thoi-tiet-va-thien-tai`, `nao-bo-va-giac-quan`; ticket nói 228 bài đã soạn, dev đếm lại bằng `content-cli`). 235 file có dạng `en: I can …` và `vi: Em …`; 4 file lệch dạng (chưa tìm được tên file vì công cụ rà không hỗ trợ). Mọi bài có `## Từ vựng`.
- **Mục tiêu viết ở ngôi bé**, chưa viết cho phụ huynh. Không cần trường mới và không viết lại bài: app đổi ngôi bằng luật ở mục 7 ("Em " thành "Con "; "I can " thành "Your child can "; "I know " thành "Your child knows "). Sửa 17/12: 4 file "lệch dạng" thật ra là "I know …" (EN), không phải lỗi; luật đã bao gồm chúng.
- **Misconception (trả lời Q3 của ticket):** câu quiz có `misconception: <id>`. Nội dung "ý sai" và "ý đúng" nằm ở `_topic.md` của chủ đề, mỗi misconception có `statement.en/vi` (ý nhầm) và `correction.en/vi` (ý đúng), cùng `note` (ghi chú biên tập, không đưa cho phụ huynh). Vậy `report-index` nên lấy `wrong = statement`, `right = correction` từ `_topic.md` theo `misconception_id`. Trường đã có, không cần soạn thêm. Lưu ý: nhiều `statement`/`correction` đang kèm dòng `[CẦN KIỂM]` do biên tập; câu hiện cho phụ huynh vẫn là nháp AI.
- **Từ vựng:** `## Từ vựng` có EN, VI, câu ví dụ; đủ cho `vocab [{en, vi}]`.
- **Câu quiz cho khung "chỉ có câu hỏi" (`items.prompt`):** mỗi câu có `prompt.en/vi`; riêng câu `true_false` và `fill_blank_bank` cần ghép với `statement`/`sentence` để đọc được khi tách khỏi bài. Gợi ý cho dev: với câu `true_false` lấy `statement`; với `fill_blank_bank` lấy `sentence` thay `{1}` bằng "…".
- **DOK:** mỗi câu quiz có `dok` (1–3), đủ để ánh xạ ba loại câu.
- **Kết luận:** nội dung hiện có đủ cho báo cáo; chưa cần soạn hàng loạt. Việc còn lại là dev chạy ánh xạ vào `report-index.json` và quyết định 4 bài lệch dạng mục tiêu.

## Tổng kết số khoá
Khoảng 150 khoá `report.*` (đếm theo dòng bảng, mỗi dạng plural tính một khoá), chia: lối vào và khách 5; danh sách 4; kỳ 5; tổng quan 13 và giải thích dùng app 7; biểu đồ 7; so kỳ trước 6; bài đã học 7; chủ đề, lĩnh vực 10; từ mới 6; nên ôn 9; ba loại câu 13; trạng thái 12; màn khoá 4. Bảng mã lỗi (mục 14) không thêm khoá, chỉ ghi ánh xạ.

## Câu cần Duy duyệt
- `[CẦN DUY DUYỆT pháp lý]`: `report.usage.what`, `report.usage.devices`, `report.usage.skip`, `report.usage.keeps` (cùng `cho-duy.md` 22a).
- `[CẦN DUY DUYỆT giá]`: `report.locked.title`, `report.locked.body`, `report.locked.child_ok`.
- `[CẦN KIỂM]`: khoá `report.strand.matter_materials` và `report.strand.energy_forces` (khoá `strand` thật); tối đa ba sao mỗi bài.
