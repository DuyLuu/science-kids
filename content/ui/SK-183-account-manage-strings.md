# SK-183 · Chữ giao diện: xoá tài khoản, gộp hồ sơ khách, ẩn và xoá hồ sơ

Trạng thái: NHÁP do AI viết (content-editor, 17/12/2026), chờ người duyệt. Ticket: `docs/backlog/SK-183-account-deletion-merge-guest-apple.md` (phạm vi D, G2). Nối tiếp `content/ui/SK-182-account-strings.md`.

## Cách dùng
- Quy ước như file SK-182: khoá chữ thường, chấm phân cấp, ios-dev chép vào `Localizable.xcstrings` (`extractionState: manual`, cột "Ghi chú" làm `comment`). `%@` = chuỗi, `%lld` = số; ở cột EN, `[1]` và `[n]` là hai dạng số ít/nhiều (`one`/`other`); VI không đổi theo số. Khi có nhiều tham số dùng `%1$@`, `%2$lld`.
- Mọi màn ở file này là màn của bố mẹ (P), sau cổng phụ huynh. Không có chữ cho bé, không cần clip đọc to.
- Không dùng trong chữ hiển thị: OTP, token, xác thực, đồng bộ, server (nói "máy chủ" hoặc "tài khoản"), mã lỗi. Mã sáu số gọi là "mã".
- Chỗ gắn `[CẦN DUY DUYỆT pháp lý]` là câu nháp liên quan quyền riêng tư: giữ cờ trong `comment` của catalog cho tới khi Duy duyệt; bản dev có thể dùng chữ này tạm.
- Không hứa điều gì về giá, về pháp lý, hay về bản sao lưu. Chỉ nói điều app làm: xoá hồ sơ, bài đã học, chuỗi ngày, email; trên mọi máy; không lấy lại được.
- Nút an toàn (Huỷ, Giữ lại) luôn là nút mặc định, đứng trên. Cột Ghi chú ghi rõ nút nào.

## 1. Xoá tài khoản (P, chỉ tài khoản có email)
Màn giải thích (Account-Delete › explain), màn mã (purpose = delete), đang xoá, mất mạng. Màn mã dùng lại các khoá `auth.code.*` của SK-182 (nhập, gửi lại, mã sai, hết hạn); chỉ tiêu đề và câu dẫn riêng.

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `account.delete.button` | Delete account | Xoá tài khoản | Nút ở Góc phụ huynh, dưới Đăng xuất. Chữ gỉ đồng, không đỏ son |
| `account.delete.title` | Delete this account? | Xoá tài khoản này? | Tiêu đề màn giải thích |
| `account.delete.intro` | This deletes the account and everything saved in it. | Việc này xoá tài khoản và mọi thứ đã lưu trong đó. | [CẦN DUY DUYỆT pháp lý] |
| `account.delete.list.title` | What will be deleted | Những thứ sẽ bị xoá | Đầu danh sách |
| `account.delete.item.profiles` | Profiles: %@ | Các hồ sơ: %@ | [CẦN DUY DUYỆT pháp lý]. `%@` = tên các hồ sơ, cách nhau dấu phẩy (ví dụ "Lan, Bin"). Chỉ liệt kê hồ sơ đang hoạt động và đã ẩn |
| `account.delete.item.lessons` | All finished lessons and stars | Mọi bài đã học xong và các sao | [CẦN DUY DUYỆT pháp lý] |
| `account.delete.item.streak` | Streak days and points | Chuỗi ngày học và điểm | [CẦN DUY DUYỆT pháp lý] |
| `account.delete.item.devices` | On every device that uses this account | Trên mọi máy đang dùng tài khoản này | [CẦN DUY DUYỆT pháp lý]. Nói rõ "mọi máy", không chỉ máy này |
| `account.delete.item.email` | Your email address | Địa chỉ email của bố mẹ | [CẦN DUY DUYỆT pháp lý] |
| `account.delete.final` | This cannot be undone. Deleted lessons cannot be brought back. | Việc này không hoàn lại được. Bài học đã xoá không lấy lại được. | [CẦN DUY DUYỆT pháp lý]. Cố ý không nói "xoá vĩnh viễn khỏi mọi hệ thống" (bản sao lưu chưa chốt, cho-duy 21c) |
| `account.delete.unsent` | [n] lessons on this device are not sent yet. They will be lost too. | Máy này còn %lld bài chưa gửi đi. Các bài đó cũng sẽ mất. | Chỉ hiện khi có bài chưa gửi. `[1]` lesson / `[n]` lessons. [CẦN DUY DUYỆT pháp lý] |
| `account.delete.keep` | Keep my account | Giữ tài khoản | Nút an toàn, mặc định, đứng trên |
| `account.delete.send` | Send a code to delete | Gửi mã để xoá | Nút làm mất dữ liệu, không đỏ son |
| `account.delete.code.title` | Enter the code to delete | Nhập mã để xoá tài khoản | Màn mã, purpose = delete |
| `account.delete.code.body` | We sent a 6-digit code to %@. Entering it confirms you want to delete this account. | Chúng tôi đã gửi mã sáu số tới %@. Nhập mã là bố mẹ đồng ý xoá tài khoản này. | `%@` = email. Không có chữ "xác thực" |
| `account.delete.code.confirm` | Delete account | Xoá tài khoản | Nút ở màn mã. Nút Huỷ dùng `account.delete.keep` |
| `account.delete.deleting` | Deleting the account… | Đang xoá tài khoản… | |
| `account.delete.offline` | Deleting needs internet. Nothing was deleted. Connect and try again. | Xoá tài khoản cần có mạng. Chưa có gì bị xoá. Bố mẹ kết nối mạng rồi thử lại nhé. | Không xoá gì trên máy |
| `account.delete.offline.retry` | Try again | Thử lại | Nút ở màn mất mạng khi xoá tài khoản; khách xoá dữ liệu dùng chung khoá này |
| `account.delete.done` | The account was deleted. | Đã xoá tài khoản. | Thông báo trên Chào mừng sau khi xoá xong |

## 2. Khách: xoá dữ liệu của bé (P)
Không có email nên không có bước mã. Có cổng phụ huynh, giải thích, rồi xác nhận.

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `guest.delete.button` | Delete my child's data | Xoá dữ liệu của bé | Nút ở Góc phụ huynh (khách) |
| `guest.delete.title` | Delete your child's data? | Xoá dữ liệu của bé? | |
| `guest.delete.body` | This deletes the profile "%@" and [n] lessons from this device. It also deletes the copy we keep for this profile. This cannot be undone. | Việc này xoá hồ sơ "%@" và %lld bài đã học khỏi máy này. Bản sao chúng tôi giữ cho hồ sơ này cũng bị xoá. Không lấy lại được. | [CẦN DUY DUYỆT pháp lý]. `[1]` lesson / `[n]` lessons. Nói cả bản trên máy chủ nhưng không dùng chữ "máy chủ" |
| `guest.delete.body_empty` | This deletes the profile "%@" from this device. It also deletes the copy we keep for this profile. This cannot be undone. | Việc này xoá hồ sơ "%@" khỏi máy này. Bản sao chúng tôi giữ cho hồ sơ này cũng bị xoá. Không lấy lại được. | [CẦN DUY DUYỆT pháp lý]. Khi chưa có bài nào |
| `guest.delete.keep` | Keep the data | Giữ lại | Nút an toàn, mặc định, đứng trên |
| `guest.delete.confirm` | Delete data | Xoá dữ liệu | Nút làm mất dữ liệu |
| `guest.delete.deleting` | Deleting data… | Đang xoá dữ liệu… | |
| `guest.delete.offline` | Deleting needs internet. Nothing was deleted. Connect and try again. | Xoá dữ liệu cần có mạng. Chưa có gì bị xoá. Bố mẹ kết nối mạng rồi thử lại nhé. | Không xoá gì trên máy, để máy và bản sao không lệch nhau |
| `guest.delete.done` | Your child's data was deleted. | Đã xoá dữ liệu của bé. | Thông báo trên Chào mừng |

## 3. Tài khoản đã bị xoá ở máy khác (P, trên Chào mừng)
Giọng nhẹ, không đổ lỗi, không thuật ngữ. Không nói "lỗi".

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `account.gone.title` | This account is no longer here | Tài khoản này không còn nữa | Account-Gone |
| `account.gone.body` | It was deleted on another device, so this device has been signed out. Nothing is wrong. | Tài khoản đã được xoá trên một máy khác, nên máy này đã đăng xuất. Mọi thứ vẫn ổn. | |
| `account.gone.next` | You can start again or sign up with your email any time. | Bố mẹ có thể bắt đầu lại, hoặc đăng ký bằng email lúc nào cũng được. | |
| `account.gone.button` | OK | Đã hiểu | Đóng thông báo |

## 4. Gộp hồ sơ khách khi đăng nhập (P)
Hiện sau khi bố mẹ nhập đúng mã, máy đang có hồ sơ khách. Tài khoản chưa có hồ sơ nào thì không hỏi. Thay hai hộp thoại cũ `auth.guestwarn.*` của SK-182 (ios-dev bỏ các khoá đó khi màn này vào).

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `merge.title` | What should we do with this device's profile? | Bố mẹ muốn làm gì với hồ sơ đang có trên máy này? | Tiêu đề màn chọn |
| `merge.guest.card %@ %lld` | %1$@ · [n] lessons done on this device | %1$@ · %2$lld bài đã học trên máy này | Thẻ hồ sơ khách. `[1]` lesson / `[n]` lessons |
| `merge.guest.sub %@ %lld` | %1$@ · [n] lessons done | %1$@ · %2$lld bài đã học | Dòng phụ ngắn trên thẻ hồ sơ khách ở màn Gộp (designer dùng thay `merge.guest.card`, không có "trên máy này"). `[1]` lesson / `[n]` lessons |
| `merge.offline.retry` | Try again | Thử lại | Nút ở màn mất mạng khi gộp (`merge.offline.*`) |
| `merge.guest.card_empty %@` | %@ · no lessons yet | %@ · chưa có bài nào | |
| `merge.new` | Add as a new profile | Thêm thành hồ sơ mới | Chỉ hiện khi tài khoản còn chỗ |
| `merge.new.note` | Keeps everything, including saved words. | Giữ nguyên mọi thứ, kể cả từ vựng đã nhớ. | Chữ nhỏ dưới nút |
| `merge.into %@` | Merge into %@ | Gộp vào hồ sơ %@ | Một nút cho mỗi hồ sơ đang hoạt động |
| `merge.into.group %@ %@` | Group: %1$@ (ages %2$@) | Nhóm tuổi: %1$@ (%2$@ tuổi) | Dưới nút gộp. SỬA 17/12 (bản trước chỉ có tên nhóm một tham số): `%1$@` = tên thế giới có sẵn `world.*` (Explorer, Discoverer, Scientist), `%2$@` = khoảng tuổi "5–7", "7–9", "9–11" (theo syllabus.md mục nhóm tuổi). Bố mẹ không biết "Discoverer" là mấy tuổi nên cần cả hai. Để bố mẹ thấy hai hồ sơ khác nhóm tuổi (Quyết định 8) |
| `merge.into.warn` | Lessons and stars are added to this profile. Saved words and a lesson in progress on this device will be lost. | Bài đã học và các sao được thêm vào hồ sơ này. Từ vựng đã nhớ và bài đang học dở trên máy này sẽ mất. | Nói trước điều mất, hiện ngay trên màn chọn, không chỉ ở hộp xác nhận |
| `merge.discard` | Do not keep this progress | Không giữ tiến độ trên máy này | Nút phụ, không đỏ son. Dẫn tới hộp xác nhận |
| `merge.discard.confirm.title` | Remove this progress? | Bỏ tiến độ này? | |
| `merge.discard.confirm.body` | "%@" and [n] lessons will be deleted. This cannot be undone. | Hồ sơ "%@" và %lld bài đã học sẽ bị xoá. Không lấy lại được. | [CẦN DUY DUYỆT pháp lý] (xoá dữ liệu trẻ). `[1]`/`[n]` |
| `merge.discard.confirm.body_empty` | The profile "%@" will be deleted. It has no lessons yet. | Hồ sơ "%@" sẽ bị xoá. Hồ sơ chưa có bài nào. | |
| `merge.discard.confirm.cancel` | Go back | Quay lại | Nút an toàn, mặc định, đứng trên |
| `merge.discard.confirm.yes` | Yes, remove it | Đúng, bỏ đi | |
| `merge.full` | Your account is full, so a new profile cannot be added. You can merge into one you already have. | Tài khoản đã đủ hồ sơ, nên chưa thêm hồ sơ mới được. Bố mẹ có thể gộp vào một hồ sơ đã có. | Hiện khi không có nút Thêm mới; cũng dùng khi server trả `profile_limit` lúc gộp |
| `merge.sending` | Sending lessons… | Đang gửi các bài học… | Trước khi xác nhận mã: gửi hàng đợi của khách |
| `merge.merging` | Saving to your account… | Đang lưu vào tài khoản… | Đang gọi gộp |
| `merge.done.new %@` | "%@" is now in your account. | Hồ sơ "%@" đã nằm trong tài khoản. | Sau `new` |
| `merge.done.into %@` | Lessons were added to "%@". | Các bài học đã được thêm vào hồ sơ "%@". | Sau `into` |
| `merge.done.discard` | The profile on this device was removed. You are signed in. | Hồ sơ trên máy này đã được bỏ. Bố mẹ đã đăng nhập xong. | Sau `discard` |
| `merge.expired.title` | This can no longer be merged | Hồ sơ này không gộp được nữa | Phiếu hết hạn hoặc không còn (để màn quá 15 phút) |
| `merge.expired.body` | Too much time passed. You are signed in, and the profile on this device was removed. | Đã quá lâu nên không gộp được. Bố mẹ đã đăng nhập, còn hồ sơ trên máy này đã được gỡ. | Không đổ lỗi; nói đúng điều đã xảy ra |
| `merge.expired.button` | Continue | Tiếp tục | |
| `merge.offline.send` | Sending your child's lessons needs internet. You are not signed in yet. Connect and try again. | Gửi các bài của bé cần có mạng. Bố mẹ chưa đăng nhập. Hãy kết nối mạng rồi thử lại nhé. | Lúc bấm Xác nhận mã mà hàng đợi khách chưa gửi được. Hồ sơ trên máy còn nguyên |
| `merge.offline.merge` | No internet. Connect and try again. Nothing was changed. | Chưa có mạng. Bố mẹ kết nối mạng rồi thử lại nhé. Chưa có gì bị đổi. | Khi gọi gộp bị mất mạng; thử lại dùng cùng phiếu |

## 5. Ẩn hồ sơ (P, chỉ tài khoản)

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `profile.manage` | Manage | Quản lý | Lối ở mỗi hàng hồ sơ |
| `profile.manage.title %@` | Manage %@ | Quản lý hồ sơ %@ | Tiêu đề tấm quản lý |
| `profile.archive.button` | Hide this profile | Ẩn hồ sơ này | |
| `profile.archive.note` | Hide a profile to make room for another one. | Ẩn hồ sơ để lấy chỗ cho hồ sơ khác. | Chữ nhỏ dưới nút |
| `profile.archive.title %@` | Hide "%@"? | Ẩn hồ sơ "%@"? | |
| `profile.archive.body` | The profile will leave the list. Its lessons are kept, and you can bring it back any time if there is room. A hidden profile does not use up a place. | Hồ sơ sẽ rời khỏi danh sách. Các bài đã học vẫn được giữ, và bố mẹ đưa hồ sơ về lúc nào cũng được nếu còn chỗ. Hồ sơ đã ẩn không chiếm chỗ. | Nói rõ dữ liệu còn, khôi phục được, không tính giới hạn |
| `profile.archive.last_warn` | This is the last active profile. After hiding it, you will need to add a new profile to keep learning. | Đây là hồ sơ đang hoạt động cuối cùng. Ẩn xong, bố mẹ cần tạo một hồ sơ mới để bé học tiếp. | Thêm vào hộp xác nhận ẩn, chỉ khi hồ sơ này là hồ sơ cuối. Hết hồ sơ thì app vào màn tạo hồ sơ |
| `profile.archive.cancel` | Cancel | Huỷ | Mặc định, đứng trên |
| `profile.archive.confirm` | Hide | Ẩn hồ sơ | |
| `profile.archive.done %@` | "%@" is hidden. | Đã ẩn hồ sơ "%@". | |
| `profile.archive.failed` | The profile could not be hidden. Please try again. | Chưa ẩn được hồ sơ. Bố mẹ thử lại nhé. | |
| `profile.archive.offline` | Hiding a profile needs internet. Connect and try again. | Ẩn hồ sơ cần có mạng. Bố mẹ kết nối mạng rồi thử lại nhé. | |

## 6. Hồ sơ đã ẩn: khôi phục và xoá hẳn (P)

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `profile.hidden.title` | Hidden profiles | Hồ sơ đã ẩn | Tiêu đề mục (chỉ hiện khi có) |
| `profile.hidden.note` | Hidden profiles keep their lessons. They do not use up a place. | Hồ sơ đã ẩn vẫn giữ các bài đã học. Chúng không chiếm chỗ. | |
| `profile.restore.button` | Bring back | Đưa về lại | Nút khôi phục |
| `profile.restore.blocked.title` | No room for this profile yet | Chưa có chỗ cho hồ sơ này | Tiêu đề tấm restoreBlocked (khôi phục khi đã đủ chỗ). Thân tấm dùng `profile.restore.blocked` |
| `profile.restore.blocked.ok` | Got it | Đã hiểu | Nút đóng tấm restoreBlocked; khoá riêng, không mượn `account.gone.button` |
| `profile.restore.blocked` | No room right now. Hide another profile first. | Hiện chưa còn chỗ. Bố mẹ hãy ẩn một hồ sơ khác trước. | Lý do dưới nút khoá khi tài khoản đủ hồ sơ; cũng dùng khi server trả `profile_limit` lúc khôi phục |
| `profile.restore.done %@` | "%@" is back in your list. | Hồ sơ "%@" đã về lại danh sách. | |
| `profile.restore.failed` | The profile could not be brought back. Please try again. | Chưa đưa được hồ sơ về lại. Bố mẹ thử lại nhé. | |
| `profile.delete.button` | Delete for good | Xoá hẳn | Chỉ ở hồ sơ đã ẩn. Qua cổng phụ huynh rồi hai bước |
| `profile.delete.step1.title %@` | Delete "%@" for good? | Xoá hẳn hồ sơ "%@"? | Bước một |
| `profile.delete.step1.body` | All lessons, stars and streak days of this profile will be deleted from your account and from every device. This cannot be undone. | Mọi bài đã học, sao và chuỗi ngày của hồ sơ này sẽ bị xoá khỏi tài khoản và khỏi mọi máy. Không lấy lại được. | [CẦN DUY DUYỆT pháp lý] (xoá dữ liệu trẻ). Gợi ý: không cần chữ "vĩnh viễn" vì đã có "không lấy lại được" |
| `profile.delete.step1.cancel` | Keep the profile | Giữ hồ sơ | Nút an toàn, mặc định, đứng trên |
| `profile.delete.step1.continue` | Continue | Tiếp tục | Nút phụ, không đỏ son |
| `profile.delete.step2.title` | One last check | Kiểm tra lần cuối | Bước hai |
| `profile.delete.step2.body %@` | Delete "%@" for good? There is no way to get it back. | Xoá hẳn hồ sơ "%@"? Sẽ không có cách nào lấy lại. | |
| `profile.delete.step2.cancel` | Keep the profile | Giữ hồ sơ | Mặc định, đứng trên |
| `profile.delete.step2.confirm` | Delete for good | Xoá hẳn | |
| `profile.delete.deleting` | Deleting the profile… | Đang xoá hồ sơ… | |
| `profile.delete.done %@` | "%@" was deleted. | Đã xoá hồ sơ "%@". | |
| `profile.delete.failed` | The profile could not be deleted. Please try again. | Chưa xoá được hồ sơ. Bố mẹ thử lại nhé. | |
| `profile.delete.offline` | Deleting needs internet. Nothing was deleted. Connect and try again. | Xoá hồ sơ cần có mạng. Chưa có gì bị xoá. Bố mẹ kết nối mạng rồi thử lại nhé. | |

## 7. Lỗi theo `error_code` (P)
Mỗi mã một câu, không hiện mã lỗi. Câu nói điều gì đã xảy ra, điều gì còn nguyên, và bước kế. Các mã đã có ở SK-182 (`profile_limit` khi thêm hồ sơ, mạng khi đăng nhập) giữ nguyên khoá cũ.

| Khoá | Mã | EN | VI | Ghi chú |
| --- | --- | --- | --- | --- |
| `account.error.reauth_required` | `reauth_required` | The code was too long ago. Nothing was deleted. Send a new code and try again. | Mã đã nhập cách đây quá lâu. Chưa có gì bị xoá. Bố mẹ gửi mã mới rồi thử lại nhé. | Về màn mã, hiện nút gửi lại |
| `account.error.ticket_used` | `ticket_used` | This profile was already saved in a different way. Sign in again to see your profiles. | Hồ sơ này đã được lưu theo cách khác rồi. Bố mẹ đăng nhập lại để xem các hồ sơ. | Phiếu dùng rồi với chế độ hoặc đích khác |
| `account.error.ticket_expired` | `ticket_expired` | Too much time passed, so this profile can no longer be merged. | Đã quá lâu nên hồ sơ này không gộp được nữa. | Ngắn; màn đầy đủ là `merge.expired.*` |
| `account.error.ticket_invalid` | `ticket_invalid` | This profile can no longer be merged. | Hồ sơ này không gộp được nữa. | Mã không liệt kê trong yêu cầu nhưng ticket có trả; dùng chung màn `merge.expired.*` |
| `account.error.not_guest` | `not_guest` | This profile already belongs to an account, so it cannot be merged. | Hồ sơ này đã thuộc về một tài khoản, nên không gộp được. | |
| `account.error.account_not_found` | `account_not_found` | This account is no longer here. Nothing is wrong on your side. | Tài khoản này không còn nữa. Đây không phải lỗi của bố mẹ. | Khi gặp ngoài đường tự đăng xuất (ví dụ trong lúc gọi ẩn hồ sơ). Luồng bình thường dùng `account.gone.*` |
| `account.error.needs_account` | `needs_account` | This needs an account. Sign up with your email to use it. | Việc này cần có tài khoản. Bố mẹ đăng ký bằng email để dùng nhé. | Khách gọi ẩn, khôi phục, xoá hồ sơ hoặc gộp. Có nút Đăng ký (`account.guest.signup`) |
| `account.error.profile_limit_restore` | `profile_limit` (khôi phục) | No room right now. Hide another profile first, then try again. | Hiện chưa còn chỗ. Bố mẹ ẩn một hồ sơ khác trước, rồi thử lại nhé. | Khi khôi phục. Khi thêm hồ sơ dùng `account.add.limit` |
| `account.error.not_archived` | `not_archived` | Only a hidden profile can be deleted for good. Hide it first. | Chỉ xoá hẳn được hồ sơ đã ẩn. Bố mẹ hãy ẩn hồ sơ trước. | Hiếm gặp (máy khác vừa khôi phục hồ sơ) |
| `account.error.child_not_found` | `child_not_found` | This profile is no longer here. The list has been refreshed. | Hồ sơ này không còn nữa. Danh sách đã được làm mới. | Máy khác vừa đổi hồ sơ |
| `account.error.same_user` | `same_user` | You are already signed in to this account. | Bố mẹ đang đăng nhập đúng tài khoản này rồi. | Hiếm gặp |
| `account.error.offline` | lỗi mạng | No internet. Connect and try again. Nothing was changed. | Chưa có mạng. Bố mẹ kết nối mạng rồi thử lại nhé. Chưa có gì bị đổi. | Lỗi mạng chung cho màn quản lý; màn riêng (xoá, gộp, ẩn) có câu riêng ở trên |
| `account.error.generic` | mã lạ, `invalid_input` | Something went wrong. Nothing was changed. Please try again. | Có lỗi xảy ra. Chưa có gì bị đổi. Bố mẹ thử lại nhé. | Bản app cũ gặp mã lạ cũng dùng câu này. Không hiện mã lỗi |

## 8. Khoá do ios-dev và designer thêm, content-editor duyệt (17/12)
Bản chuẩn của các khoá đã có trong `Localizable.xcstrings`. Cột "Catalog" ghi việc ios-dev cần làm.

| Khoá | EN | VI | Ghi chú | Catalog |
| --- | --- | --- | --- | --- |
| `account.ended.title` | This device was signed out | Máy này đã đăng xuất | Mảnh giấy Chào mừng khi tài khoản bị từ chối mà không chắc đã xoá (Quyết định 22, Q3). Không đổ lỗi, không nói chắc là "đã xoá" (khác `account.gone.*`) | Giữ nguyên |
| `account.ended.body` | This device is no longer signed in to your account. The account may have been deleted, or the sign-in may have run out. Sign in again with your email, or start again. | Máy này không còn đăng nhập vào tài khoản. Có thể tài khoản đã bị xoá, hoặc lần đăng nhập đã hết hạn. Bố mẹ đăng nhập lại bằng email, hoặc bắt đầu lại. | Nói thật điều chưa chắc (hai khả năng) và cho hai lối đi. Dùng chung `account.gone.button` làm nút đóng | SỬA chữ (cả EN và VI): bản cũ "…no longer signed in to the account. Sign in again with your email to keep learning, or start again." / "…Bố mẹ đăng nhập lại bằng email để học tiếp, hoặc bắt đầu lại." thiếu lý do nên bố mẹ dễ lo là máy hỏng |
| `account.busy.note` | Please keep the app open a little longer. | Bố mẹ để ứng dụng mở thêm một chút nhé. | Dưới "Đang xoá…" và "Đang lưu…" | SỬA VI: "Bố mẹ giữ máy mở thêm một chút nhé." → "Bố mẹ để ứng dụng mở thêm một chút nhé." ("máy" dễ hiểu là giữ máy bật, EN nói app) |
| `gate.purpose.delete_account` | To delete the account. | Để xoá tài khoản. | Dòng mục đích ở cổng, đúng mẫu `gate.purpose.*` | Giữ nguyên |
| `gate.purpose.delete_guest` | To delete your child's data. | Để xoá dữ liệu của bé. | Như trên | Giữ nguyên |
| `gate.purpose.delete_profile` | To delete a profile for good. | Để xoá hẳn hồ sơ. | Như trên | Giữ nguyên |

Việc ios-dev sửa trong catalog (tóm tắt):
- `merge.into.group %@` → đổi thành `merge.into.group %@ %@`: EN "Group: %1$@ (ages %2$@)", VI "Nhóm tuổi: %1$@ (%2$@ tuổi)"; `%1$@` tên `world.*`, `%2$@` "5–7" / "7–9" / "9–11".
- `account.ended.body` EN và VI như bảng trên.
- `account.busy.note` VI như bảng trên.
- Còn lại giữ nguyên.

## Số chuỗi
**112 khoá** (106 ở mục 1–7, gồm 6 hàng theo yêu cầu designer 17/12 với nút Thử lại hai khoá; cộng 6 khoá mục 8 do ios-dev và designer thêm; đếm bằng số hàng bảng), mỗi khoá có EN và VI: 7 nhóm (xoá tài khoản, khách xoá dữ liệu, tài khoản bị xoá ở máy khác, gộp hồ sơ, ẩn hồ sơ, hồ sơ đã ẩn gồm khôi phục và xoá hẳn, lỗi 12).

## Điều chưa chắc
- Các câu gắn `[CẦN DUY DUYỆT pháp lý]` (xoá tài khoản, xoá dữ liệu khách, bỏ tiến độ, xoá hẳn hồ sơ) chờ Duy. Đặc biệt `account.delete.final` cố ý không nói "xoá khỏi mọi hệ thống" vì bản sao lưu chưa chốt (cho-duy 21c).
- `guest.delete.*` nói "bản sao chúng tôi giữ" cho đúng sự thật (có bản trên máy chủ) mà không doạ; nếu Duy muốn nói rõ hơn hoặc ít hơn thì sửa ở đây.
- Chữ "chúng tôi" như SK-182: đổi sang tên app khi có.
- Khoá `merge.into.group` cần tên ba nhóm tuổi ở dạng chữ cho bố mẹ; nếu catalog chưa có, ios-dev hỏi (đề xuất dùng tên nhóm đã in ở hồ sơ).
