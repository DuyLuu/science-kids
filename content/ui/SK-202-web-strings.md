# SK-202 · Chữ giao diện: riêng cho bản web

Trạng thái: NHÁP do AI viết (content-editor, 22/12/2026), chờ người duyệt. Ticket: `docs/backlog/SK-202-web-layout-spec.md` (phần B). Kế hoạch: `docs/web-plan.md`.

## Cách dùng
- File này chỉ có chữ mà `Localizable.xcstrings` chưa có, cộng danh sách khoá dùng lại. Bản web sinh chữ từ xcstrings (`export-strings.mjs`, SK-200), nên không chép lại khoá cũ.
- Khoá mới có tiền tố `web.`. Dev đặt vào `apps/web/src/features/<tên>/strings.json`; tên thư mục ghi ở đầu mỗi mục. Không thêm vào xcstrings. `%@` là chuỗi, giữ quy ước của xcstrings.
- Cột "Ai đọc": **bé** hoặc **bố mẹ**. Cột "Đọc to": khoá `ui-voice` phát kèm, hoặc "không". Không tạo clip mới.
- Chữ cho bố mẹ về lưu và xoá dữ liệu gắn `[CẦN DUY DUYỆT pháp lý]`.
- Trước lần chạm đầu tiên trình duyệt không cho phát tiếng, nên màn bắt đầu không có câu đọc to.
- Chữ cho bé hiện theo chế độ ngôn ngữ của hồ sơ. Màn chưa có hồ sơ hoặc chạy trước app (mục 7) hiện cả EN và VI.

## 1. Nút bắt đầu bài (`lesson`)
Cùng màn hiện tên bài và ảnh bìa (chữ lấy từ nội dung bài).

| Khoá | EN | VI | Màn dùng | Ai đọc | Đọc to | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| `web.start.button` | Start | Bắt đầu | Màn bắt đầu bài | bé | không | Nút lớn, luôn kèm hình tam giác phát |
| `web.start.resume` | Keep going | Học tiếp | Màn bắt đầu, khi bài đang dở | bé | không | Thay `web.start.button` |
| `web.start.sound` | Turn your sound on. | Em bật tiếng lên nhé. | Màn bắt đầu, dòng nhỏ cạnh hình loa | bé | không | Ẩn khi công tắc Tự đọc đang tắt |
| `web.start.a11y %@` | Start the lesson: %@ | Bắt đầu bài: %@ | Màn bắt đầu, nhãn trình đọc màn hình của nút | bé | không | `%@` là tên bài. Bài đang dở vẫn dùng được |
| `web.start.dossier %lld` | Case file · Lesson %lld | Hồ sơ khám phá · Bài %lld | Màn bắt đầu bài Scientist, nhãn tab của bìa hồ sơ | bé | không | `%lld` là số bài. Chỉ Scientist. Thêm chữ "khám phá" để không lẫn với "hồ sơ" của bé (`profile.title`); designer xem tab có vừa không |

## 2. Cài đặt (`settings`)

### Tự đọc
| Khoá | EN | VI | Màn dùng | Ai đọc | Đọc to | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| `web.settings.autoread.title` | Read aloud by itself | Tự đọc | Cài đặt, nhãn công tắc | bố mẹ | không | Mặc định bật |
| `web.settings.switch.on` | On | Bật | Cài đặt, chữ cạnh công tắc | bố mẹ | không | Chỉ để nhìn. Trình đọc màn hình đã đọc trạng thái của công tắc nên ẩn chữ này khỏi nó |
| `web.settings.switch.off` | Off | Tắt | Cài đặt, chữ cạnh công tắc | bố mẹ | không | Như trên |
| `web.settings.autoread.on` | The app reads each new page aloud. | Sang trang mới là app tự đọc. | Cài đặt, dòng phụ khi bật | bố mẹ | không | Sau nút bắt đầu |
| `web.settings.autoread.off` | It reads only when your child taps the speaker. | App chỉ đọc khi bé bấm hình loa. | Cài đặt, dòng phụ khi tắt | bố mẹ | không | |
| `web.settings.autoread.reader` | Using a screen reader? Turn this off so two voices do not overlap. | Bố mẹ đang dùng trình đọc màn hình cho bé? Hãy tắt mục này để hai giọng không chồng lên nhau. | Cài đặt, chữ nhỏ dưới công tắc | bố mẹ | không | Web không dò được trình đọc màn hình |

### Nơi lưu tiến độ `[CẦN DUY DUYỆT pháp lý]`
| Khoá | EN | VI | Màn dùng | Ai đọc | Đọc to | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| `web.storage.title` | Progress is saved in this browser | Tiến độ lưu trên trình duyệt này | Cài đặt, tiêu đề khối | bố mẹ | không | [CẦN DUY DUYỆT pháp lý] |
| `web.storage.where` | Your child's name, stars and lessons stay in this browser. They are not sent to us. | Tên, sao và bài đã học của bé chỉ nằm trên trình duyệt này. Chúng tôi không nhận các dữ liệu đó. | Cài đặt | bố mẹ | không | [CẦN DUY DUYỆT pháp lý]. Đúng khi v1 không tài khoản, không đo đạc. Nhà cung cấp trang vẫn có nhật ký địa chỉ IP (`cho-duy.md` 23c), chính sách quyền riêng tư cần nêu |
| `web.storage.lost` | If you clear the browser data, all progress is lost. It cannot be brought back. | Nếu bố mẹ xoá dữ liệu trình duyệt, mọi tiến độ sẽ mất. Không lấy lại được. | Cài đặt | bố mẹ | không | [CẦN DUY DUYỆT pháp lý] |
| `web.storage.other` | Another browser or device will not have this progress. A private window does not keep it. | Trình duyệt khác hay máy khác sẽ không có tiến độ này. Cửa sổ ẩn danh không giữ lại được. | Cài đặt | bố mẹ | không | [CẦN DUY DUYỆT pháp lý]. Gồm cả app trên iPhone, iPad: chưa đồng bộ |
| `web.storage.expire` | Some browsers, such as Safari, may delete it if you do not open this page for a while. | Một số trình duyệt, như Safari, có thể tự xoá nếu lâu bố mẹ không mở lại trang này. | Cài đặt | bố mẹ | không | [CẦN DUY DUYỆT pháp lý]. [CẦN KIỂM] điều kiện xoá của Safari (`web-plan.md` mục 10 ghi bảy ngày dùng trình duyệt); cố ý không ghi số |
| `web.storage.return` | Next time, open this page in the same browser. | Lần sau bố mẹ mở trang bằng đúng trình duyệt này nhé. | Cài đặt, dòng cuối khối | bố mẹ | không | SK-203: không chen vào luồng của bé |
| `web.storage.blocked` | This browser cannot save progress. When you close this page, stars and lessons will be lost. | Trình duyệt này không lưu được tiến độ. Đóng trang là sao và bài đã học sẽ mất. | Trang chủ và Cài đặt, khi bộ nhớ của trình duyệt bị chặn | bố mẹ | không | [CẦN DUY DUYỆT pháp lý] |

### Thông tin khác
| Khoá | EN | VI | Màn dùng | Ai đọc | Đọc to | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| `web.settings.content_version %@` | Lesson version: %@ | Phiên bản bài học: %@ | Cài đặt, cuối trang | bố mẹ | không | `%@` là `content_version` |
| `web.profile.privacy` | The name and grade stay in this browser. No email or photo is needed. | Tên gọi và lớp của bé chỉ lưu trên trình duyệt này. Không cần email hay ảnh. | Hồ sơ của bé (`onboarding`) | bố mẹ | không | [CẦN DUY DUYỆT pháp lý]. Thay `profile.privacy` trên web |

## 3. Xoá dữ liệu của bé, hai bước (`settings`) `[CẦN DUY DUYỆT pháp lý]`
Nút an toàn là mặc định và đứng trên ở cả hai bước.

| Khoá | EN | VI | Màn dùng | Ai đọc | Đọc to | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| `web.delete.button` | Delete my child's data from this browser | Xoá dữ liệu của bé trên trình duyệt này | Cài đặt | bố mẹ | không | [CẦN DUY DUYỆT pháp lý] |
| `web.delete.step1.body %@` | This deletes the name, lessons, stars, points and streak days of %@. Cards, badges, saved words, settings and any unfinished lesson go too. There is no other copy. This cannot be undone. | Việc này xoá tên, bài đã học, sao, điểm và chuỗi ngày của %@. Thẻ, huy hiệu, từ đã nhớ, cài đặt và bài đang học dở cũng mất. Không có bản sao nào khác. Không lấy lại được. | Xác nhận bước một | bố mẹ | không | [CẦN DUY DUYỆT pháp lý]. `%@` là tên hồ sơ. Một câu dùng cho cả hồ sơ chưa học bài nào |
| `web.delete.failed` | Nothing was deleted. Close other Science Kids tabs and try again. | Chưa có gì bị xoá. Bố mẹ đóng các tab Science Kids khác rồi thử lại nhé. | Xoá không được | bố mẹ | không | [CẦN DUY DUYỆT pháp lý]. Dev bảo đảm xoá trọn hoặc không xoá gì; nếu không bảo đảm được thì báo lại để sửa câu |

Phần còn lại của luồng dùng khoá có sẵn (mục 8).

## 4. Đang tải, lỗi, không tìm thấy (`lesson`, dùng chung)
Mất mạng dùng khoá có sẵn `topic.alert.offline.*` (mục 8). Màn lỗi của bé có thêm dòng `gate.child_hint` ("Nhờ bố mẹ giúp em nhé.") và phát clip đó, nếu trang đã có một lần chạm.

| Khoá | EN | VI | Màn dùng | Ai đọc | Đọc to | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| `web.loading.lesson` | Getting your lesson… | Đang mở bài cho em… | `/lesson` khi đang tải | bé | không | Kèm hình chuyển động; giảm chuyển động thì hình đứng yên |
| `web.loading.page` | Loading… | Đang tải… | Các trang khác khi đang tải | bé | không | |
| `web.error.body` | Something went wrong. Tap Try again. | Có lỗi rồi. Em bấm Thử lại nhé. | Tải lỗi khi có mạng | bé | `gate.child_hint` (dòng dưới) | Tiêu đề `content.error.title`, nút `content.error.retry`. Thay `content.error.body` (câu cũ bảo cài lại app) |
| `web.notfound.lesson.title` | We can't find this lesson | Không tìm thấy bài này | `/lesson` với mã bài sai hoặc bài đã ẩn | bé | `gate.child_hint` (dòng dưới) | Nút `lesson.back` |
| `web.notfound.page.title` | We can't find this page | Không tìm thấy trang này | Đường dẫn sai, chủ đề không có | bé | `gate.child_hint` (dòng dưới) | Nút `lesson.back` |
| `web.notfound.body` | Let's pick another lesson. | Mình chọn bài khác nhé. | Dưới hai tiêu đề trên | bé | không | |
| `web.image.missing` | The picture did not load | Hình chưa hiện được | Chỗ ảnh lỗi, và nhãn trình đọc màn hình | bé | không | Ảnh là lựa chọn trả lời thì vẫn phải hiện tên của lựa chọn |

## 5. Bàn phím ở màn Chơi (`play`)
Chỉ hiện khi bé đang dùng bàn phím (focus đến bằng phím Tab). Tên phím vẽ thành hình phím (designer), chữ vẫn đọc được trọn câu.

Enter làm đúng việc cú chạm làm trên iOS, nên mẹo đổi theo kiểu đang chơi (bảng ở `docs/backlog/SK-206-web-play.md`, mục "Ba cách chơi"). Chỉ hiện các dòng của kiểu đang chơi.

### Chung cho mọi kiểu
| Khoá | EN | VI | Màn dùng | Ai đọc | Đọc to | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| `web.play.keys.title` | Play with the keyboard | Chơi bằng bàn phím | Mọi màn Chơi và câu `arrange_board`, tiêu đề khung mẹo | bé | không | |
| `web.play.keys.reach` | Tab: go to a card. | Phím Tab để tới một thẻ. | Mọi màn Chơi và câu `arrange_board`, dòng đầu | bé | không | |
| `web.play.a11y.cancelled` | The card is back. | Thẻ đã về chỗ cũ. | Thông báo trình đọc màn hình: thả thẻ ra ngoài (mọi kiểu), hoặc Escape ở bảng Discoverer, Scientist | bé | không | |

### Explorer: xếp giỏ từng giỏ một, và bảng từng ô
Enter là trả lời luôn, không có bước chọn chỗ.

| Khoá | EN | VI | Màn dùng | Ai đọc | Đọc to | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| `web.play.keys.choose` | Enter: choose this card. | Phím Enter để chọn thẻ này. | Explorer: xếp giỏ từng giỏ, bảng từng ô | bé | không | |

### Discoverer: xếp giỏ
Enter mở hình to; trong tờ hình to có hàng giỏ nhỏ.

| Khoá | EN | VI | Màn dùng | Ai đọc | Đọc to | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| `web.play.keys.zoom` | Enter: see it bigger. | Phím Enter để xem hình to. | Discoverer xếp giỏ, khay thẻ | bé | không | |
| `web.play.keys.basket` | Tab to a basket, then Enter. | Phím Tab tới một giỏ, rồi bấm Enter. | Discoverer xếp giỏ, trong tờ hình to | bé | không | Đi cùng `lesson.play.zoom.tap_basket` |
| `web.play.keys.close` | Escape: close the big picture. | Phím Escape để đóng hình to. | Discoverer xếp giỏ, trong tờ hình to | bé | không | Nút đóng dùng `lesson.play.a11y.zoom_close` |

### Discoverer và Scientist: bảng sắp xếp
Chỉ bộ này có nhấc, chọn chỗ, đặt, trả về.

| Khoá | EN | VI | Màn dùng | Ai đọc | Đọc to | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| `web.play.keys.lift` | Enter: pick it up. | Phím Enter để nhấc thẻ lên. | Bảng Discoverer, Scientist | bé | không | |
| `web.play.keys.move` | Arrows: choose a place. | Phím mũi tên để chọn chỗ đặt. | Bảng Discoverer, Scientist, khi đang nhấc thẻ | bé | không | |
| `web.play.keys.drop` | Enter: put it there. | Phím Enter để đặt thẻ vào đó. | Bảng Discoverer, Scientist, khi đang nhấc thẻ | bé | không | |
| `web.play.keys.cancel` | Escape: put it back. | Phím Escape để trả thẻ về. | Bảng Discoverer, Scientist, khi đang nhấc thẻ | bé | không | |

### Gợi ý trình đọc màn hình của thẻ, theo kiểu
| Kiểu | Khoá gợi ý | EN | VI | Ghi chú |
| --- | --- | --- | --- | --- |
| Explorer, xếp giỏ từng giỏ | `lesson.play.a11y.sort_into_open` (có sẵn) | Puts it in the open basket. | Bỏ vào giỏ đang mở. | |
| Explorer, bảng từng ô | `lesson.arrange.a11y.put_in_lit` (có sẵn) | Put in the lit place | Đặt vào ô đang sáng | |
| Discoverer, xếp giỏ | `web.play.a11y.shelf_hint` (mới) | Press Enter to see it bigger. | Bấm Enter để xem to. | Bé, không đọc to bằng clip. Thay `lesson.play.a11y.shelf_hint` ("Chạm hai lần") |
| Discoverer, Scientist, bảng | `web.play.keys.lift` | Enter: pick it up. | Phím Enter để nhấc thẻ lên. | Khi đang nhấc, trạng thái dùng `lesson.arrange.a11y.lifted` |

## 6. Chữ cũ dùng được nhưng cần biết
- `lesson.play.hint.first.sort_discoverer`, `lesson.play.hint.again.sort_discoverer`, `lesson.explorer.tf_intro` và các câu nói "chạm" giữ nguyên trên laptop: câu phải khớp clip `ui-voice`, và không tạo clip mới. Trẻ hiểu "chạm" là bấm chuột.
- `topic.card.*`, `topic.a11y.*`, `topic.parent.*` không dùng: web tải từng bài khi mở, không tải theo chủ đề.
- `account.*`, `auth.*`, `merge.*`, `report.*`, `who.*`, `welcome.signin.*`, `parent.*`, `profile.world.trial` không dùng ở v1.
- `credits.intro` giữ nguyên ("ứng dụng" đúng cho cả web app).

## 7. Trình duyệt không chạy được (trang tĩnh)
Hiện cả EN và VI, viết thẳng trong HTML vì có thể không chạy được mã.

| Khoá | EN | VI | Màn dùng | Ai đọc | Đọc to | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| `web.browser.old.title` | This browser is too old | Trình duyệt này đã cũ quá | Trang báo trình duyệt cũ | bé | không | |
| `web.browser.old.body` | Ask a grown-up to update it, or to use a newer browser. | Em nhờ bố mẹ cập nhật, hoặc mở bằng trình duyệt mới hơn nhé. | Trang báo trình duyệt cũ | bé | không | Không nêu số phiên bản |
| `web.browser.nojs` | Please turn on JavaScript to use Science Kids. | Bố mẹ hãy bật JavaScript để dùng Science Kids. | Thẻ `noscript` | bố mẹ | không | |

## 8. Khoá có sẵn dùng lại
| Chỗ trên web | Khoá |
| --- | --- |
| Chào mừng, hồ sơ | `welcome.*` (trừ `welcome.signin.*`), `profile.title`, `profile.name.*`, `profile.avatar.label`, `avatar.*`, `profile.grade.*`, `profile.voice.*`, `profile.world.*` (trừ `trial`), `profile.start`, `profile.save_failed` |
| Trang chủ, chủ đề, điều hướng | `home.*`, `topic.*` (trừ nhóm ở mục 6), `tab.*`, `strand.*`, `world.*` |
| Đầu trang bài, quay lại | `lesson.back`, `lesson.play.back`, `lesson.quiz.close` |
| Cài đặt | `settings.open`, `settings.title`, `settings.back`, `settings.language.*`, `settings.save_failed`, `credits.title` |
| Xoá dữ liệu, cổng phụ huynh (trước bước một) | `gate.title`, `gate.purpose.delete_guest`, `gate.child_hint`, `gate.subtitle`, `gate.problem_a11y %lld %lld`, `gate.answer.label`, `gate.wrong`, `gate.confirm`, `gate.cancel` |
| Xoá dữ liệu, bước một | `guest.delete.title` (tiêu đề), `profile.delete.step1.cancel`, `profile.delete.step1.continue` |
| Xoá dữ liệu, bước hai | `profile.delete.step2.title`, `profile.delete.step2.body %@`, `profile.delete.step2.cancel`, `profile.delete.step2.confirm` |
| Đang xoá, xoá xong | `guest.delete.deleting`, `guest.delete.done` (hiện ở Chào mừng) |
| Mất mạng | `topic.alert.offline.title`, `topic.alert.offline.body`, `content.error.retry` |
| Tải lỗi | `content.error.title`, `content.error.retry`, `gate.child_hint` |
| Chơi: trình đọc màn hình | `lesson.arrange.a11y.*`, `lesson.play.a11y.*` (trừ `shelf_hint`) |
| Chơi: tờ hình to (Discoverer) | `lesson.play.zoom.tap_basket`, `lesson.play.a11y.zoom_close`, `lesson.play.a11y.zoom_speaker`, `lesson.play.a11y.sort_into %@` |
| Nguồn hình | `credits.*` |

## Câu cần Duy duyệt
`[CẦN DUY DUYỆT pháp lý]`: `web.storage.title`, `.where`, `.lost`, `.other`, `.expire`, `.blocked`; `web.profile.privacy`; `web.delete.button`, `web.delete.step1.body %@`, `web.delete.failed`. Khoá dùng lại trong luồng xoá (`profile.delete.step2.body %@`) đang có cờ duyệt cùng nhóm SK-183.

`[CẦN KIỂM]`: điều kiện Safari tự xoá dữ liệu (`web.storage.expire`).
