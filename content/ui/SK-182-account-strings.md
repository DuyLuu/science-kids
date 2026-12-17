# SK-182 · Chữ giao diện: tài khoản phụ huynh và hai hồ sơ con

Trạng thái: NHÁP do AI viết (content-editor, 17/12/2026), chờ người duyệt. Ticket: `docs/backlog/SK-182-parent-account-two-profiles.md` (phạm vi D, D1–D3).

## Cách dùng
- Khoá theo kiểu `Localizable.xcstrings` hiện có: chữ thường, chấm phân cấp (`profile.name.label`). Tiền tố mới: `gate.`, `auth.`, `who.`, `account.`, `welcome.`. ios-dev chép vào string catalog, `extractionState: manual`, cột "Ghi chú" làm `comment`.
- `%@` = chuỗi (tên, email), `%lld` = số. Câu có số ít/nhiều (`one`/`other` trong catalog) ghi ở cột EN bằng `[1]` và `[n]`; VI không đổi theo số.
- Nhóm đọc: **P** = bố mẹ đọc (câu đầy đủ, không thuật ngữ; không dùng OTP, token, xác thực, đồng bộ); **K** = bé nhìn thấy (ngắn); **K+voice** = bé nghe qua ui-voice.
- Chữ cổng phụ huynh lấy đúng từ canvas `Discoverer-Unlock.dc.html`.
- Chỉ nói điều app làm: giữ tiến độ bài (sao, bài đã học, chuỗi ngày, điểm) và hồ sơ. KHÔNG nói "đồng bộ mọi thứ". Thẻ sưu tầm, từ vựng đã nhớ, câu Khởi động có thể chỉ ở trên máy (chờ bảng B6 của ios-dev); câu `auth.newdevice.note` nói đúng điều đó, sửa lại khi có bảng.
- Trên màn của bố mẹ, tiếng phụ đề VI và EN theo cách các màn Cài đặt hiện có (cả hai ngôn ngữ trong catalog, app chọn theo chế độ). Giọng "em" chỉ dùng với bé; với bố mẹ dùng "bố mẹ".

## 1. Cổng phụ huynh (P)
| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `gate.title` | For grown-ups | Dành cho bố mẹ | Canvas |
| `gate.subtitle` | Solve this to continue. | Nhập kết quả để tiếp tục. | Canvas |
| `gate.answer.label` | Answer | Kết quả | Nhãn ô nhập |
| `gate.confirm` | Confirm | Xác nhận | Canvas |
| `gate.wrong` | Not right. Try again. | Chưa đúng, thử lại nhé. | Canvas |
| `gate.cancel` | Back | Quay lại | |
| `gate.child_hint` | Ask a grown-up to help. | Nhờ bố mẹ giúp em nhé. | K+voice: bé chạm nhầm vào lối của bố mẹ. Câu đọc to số 4 |

(Câu đố `12 + 15 = ?` do app sinh; khi đọc VoiceOver, ios-dev đọc "mười hai cộng mười lăm bằng mấy".)

## 2. Chào mừng: lối đăng nhập
| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `welcome.signin.prompt` | Already have an account? | Đã có tài khoản? | P, chữ nhỏ cạnh nút |
| `welcome.signin.button` | Sign in | Đăng nhập | P, nút chữ |

## 3. Đăng ký, đăng nhập bằng email (P)
| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `auth.signup.title` | Save your child's progress | Giữ tiến độ học của bé | Tiêu đề màn đăng ký |
| `auth.signup.body` | Sign up with your email. It is free. You can then add a second profile. | Bố mẹ đăng ký bằng email, miễn phí. Sau đó có thể thêm hồ sơ thứ hai. | Không ép; có nút "Để sau" |
| `auth.signup.later` | Not now | Để sau | Đóng màn, về chỗ cũ |
| `auth.signin.title` | Sign in | Đăng nhập | |
| `auth.signin.body` | Enter the email you signed up with. We will send you a 6-digit code. | Nhập email bố mẹ đã đăng ký. Chúng tôi sẽ gửi một mã sáu số. | |
| `auth.email.label` | Parent's email | Email của bố mẹ | |
| `auth.email.prompt` | name@example.com | ten@example.com | Placeholder |
| `auth.email.privacy` | We use your email only to sign you in and keep your child's progress. No ads. [CẦN DUY DUYỆT pháp lý] | Email chỉ dùng để bố mẹ đăng nhập và giữ tiến độ của bé. Không gửi quảng cáo. [CẦN DUY DUYỆT pháp lý] | Bỏ phần trong ngoặc vuông khi đưa vào catalog sau khi Duy duyệt; trong lúc chờ, giữ ở `comment` |
| `auth.email.send` | Send code | Gửi mã | Nút chính |
| `auth.email.invalid` | This email does not look right. Please check it. | Email này chưa đúng dạng. Bố mẹ kiểm tra lại nhé. | |
| `auth.code.title` | Enter the 6-digit code | Nhập mã sáu số | |
| `auth.code.sent` | We sent a code to %@. It may take a minute. | Chúng tôi đã gửi mã tới %@. Có thể mất một phút. | Gợi ý thêm: xem cả thư rác |
| `auth.code.spam_hint` | Not there? Look in your spam folder. | Chưa thấy? Bố mẹ xem cả thư rác nhé. | |
| `auth.code.label` | 6-digit code | Mã sáu số | |
| `auth.code.confirm` | Confirm | Xác nhận | |
| `auth.code.resend` | Send a new code | Gửi mã mới | |
| `auth.code.resend_wait` | Send a new code in %lld s | Gửi mã mới sau %lld giây | Đếm ngược 60 giây |
| `auth.code.change_email` | Use a different email | Dùng email khác | Không mất gì đã nhập ở bước trước |
| `auth.code.wrong` | This code is not right. Check it and try again. | Mã này chưa đúng. Bố mẹ kiểm tra rồi nhập lại nhé. | Mã sai |
| `auth.code.expired` | This code has expired. Send a new code. | Mã này đã hết hạn. Bố mẹ gửi mã mới nhé. | Mã hết hạn; hiện nút gửi lại |
| `auth.error.too_many` | Too many tries. Please wait a few minutes. | Đã thử quá nhiều lần. Bố mẹ chờ vài phút rồi thử lại nhé. | Gửi quá nhiều / nhập sai nhiều |
| `auth.error.offline` | No internet. Connect and try again. Your email is still here. | Chưa có mạng. Bố mẹ kết nối mạng rồi thử lại nhé. Email vẫn còn đó. | Không xoá email đã nhập |
| `auth.error.generic` | Something went wrong. Please try again. | Có lỗi xảy ra. Bố mẹ thử lại nhé. | Lỗi không rõ, không hiện mã lỗi |
| `auth.exists.title` | This email already has an account | Email này đã có tài khoản | Khi đăng ký |
| `auth.exists.body` | Sign in instead to get your profiles. | Bố mẹ hãy đăng nhập để lấy lại các hồ sơ. | |
| `auth.exists.action` | Sign in | Đăng nhập | |
| `auth.missing.title` | No account with this email | Chưa có tài khoản với email này | Khi đăng nhập |
| `auth.missing.body` | Check the email, or sign up to save your child's progress. | Bố mẹ kiểm tra lại email, hoặc đăng ký để giữ tiến độ của bé. | |
| `auth.missing.action` | Sign up | Đăng ký | |
| `auth.done.title` | You are signed in | Đã đăng nhập xong | |
| `auth.done.body` | Your child's profile and lessons are saved to this account. | Hồ sơ và các bài học của bé đã gắn với tài khoản này. | Đúng với đường đăng ký từ khách (hồ sơ và tiến độ bài đi theo) |
| `auth.done.button` | Continue | Tiếp tục | |
| `auth.newdevice.note` | Lessons your child finished will appear. Saved words stay on the old device. | Các bài bé đã học sẽ hiện ra. Từ vựng đã nhớ vẫn ở trên máy cũ. | Đã chốt theo bảng I10 (17/12): thẻ sưu tầm suy ra từ bài đã xong nên có trên máy mới; chỉ từ vựng đã nhớ và bài đang dở không sang. Bản "có thể chưa có" không còn đúng, bỏ |
| `auth.loading_profiles` | Getting your profiles… | Đang lấy các hồ sơ… | |

## 4. Hộp thoại máy có hồ sơ khách mà đăng nhập tài khoản khác (P)
Mặc định Huỷ. Có bài thì hai bước; chưa có bài thì một bước.
| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `auth.guestwarn.title` | This device has a profile that is not saved to an account | Máy này đang có một hồ sơ chưa gắn với tài khoản | |
| `auth.guestwarn.body_lessons` | If you sign in, "%@" and [n] lessons will no longer be on this device. | Nếu đăng nhập, hồ sơ "%@" và %lld bài đã học sẽ không còn trên máy này. | `[1]` lesson / `[n]` lessons |
| `auth.guestwarn.body_empty` | If you sign in, the profile "%@" will be removed from this device. It has no lessons yet. | Nếu đăng nhập, hồ sơ "%@" sẽ bị gỡ khỏi máy này. Hồ sơ chưa có bài học nào. | Không cần xác nhận lần hai |
| `auth.guestwarn.cancel` | Cancel | Huỷ | Nút mặc định, nổi bật |
| `auth.guestwarn.keep` | Save this profile to an account instead | Đăng ký để giữ hồ sơ này | Lối sang đường đăng ký (dùng email khác) |
| `auth.guestwarn.continue` | Sign in anyway | Vẫn đăng nhập | Nút phụ, không đỏ chói |
| `auth.guestwarn.confirm.title` | Are you sure? | Bố mẹ chắc chưa? | Bước hai (chỉ khi có bài) |
| `auth.guestwarn.confirm.body` | "%@" and [n] lessons will be removed from this device. This cannot be undone. | Hồ sơ "%@" và %lld bài đã học sẽ bị gỡ khỏi máy này. Không khôi phục lại được. | `[1]`/`[n]` như trên |
| `auth.guestwarn.confirm.yes` | Yes, sign in | Đúng, đăng nhập | |
| `auth.guestwarn.confirm.no` | Cancel | Huỷ | Mặc định |

## 5. "Ai đang học?" (K, hai biến thể theo tuổi + P cho ô Thêm)
| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `who.title.explorer` | Who is learning? | Ai đang học? | K+voice, Explorer 5–7; câu đọc to số 1 |
| `who.title.discoverer` | Who's learning today? | Hôm nay ai học? | K+voice, Discoverer; số 2 (canvas màn 3) |
| `who.title.scientist` | Who is learning today? Pick a profile. | Hôm nay ai học? Chọn hồ sơ của em. | K+voice, Scientist; số 3 |
| `who.hint.explorer` | Tap your picture. | Chạm vào hình của em. | K+voice, nằm trong câu đọc số 1 (đọc liền hai câu) |
| `who.add` | Add profile | Thêm hồ sơ | P: ô Thêm; bé chạm thì ra cổng. Không có chữ Premium |
| `who.add.a11y` | Add a profile. For grown-ups. | Thêm hồ sơ. Dành cho bố mẹ. | VoiceOver |
| `who.profile.a11y` | %@, grade %lld | %@, lớp %lld | VoiceOver; nói tên, không chỉ avatar |
| `who.full` | Both profiles are in use | Cả hai hồ sơ đã có người dùng | Chỉ hiện nếu cần chữ thay ô Thêm; mặc định ẩn ô Thêm |
| `who.you_are` | Learning now | Đang học | Nhãn nhỏ trên hồ sơ đang dùng |

## 6. Thêm hồ sơ (P, dùng lại màn onboarding)
| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `account.add.title` | Add a profile | Thêm hồ sơ cho bé | |
| `account.add.need_account.title` | A second profile needs an account | Muốn thêm hồ sơ thứ hai, bố mẹ cần có tài khoản | Khách bấm Thêm (A2) |
| `account.add.need_account.body` | Sign up with your email. It is free. Your first profile stays as it is. | Bố mẹ đăng ký bằng email, miễn phí. Hồ sơ đầu tiên vẫn giữ nguyên. | |
| `account.add.need_account.action` | Sign up | Đăng ký | |
| `account.add.offline` | Adding a profile needs internet. Connect and try again. | Thêm hồ sơ cần có mạng. Bố mẹ kết nối mạng rồi thử lại nhé. | A12 |
| `account.add.limit` | No more room for profiles on this account. | Tài khoản này đã đủ số hồ sơ. | Khi server trả `profile_limit` |
| `account.add.failed` | The profile could not be added. Please try again. | Chưa thêm được hồ sơ. Bố mẹ thử lại nhé. | |
| `account.add.avatar_taken` | Already used by another profile | Hồ sơ khác đang dùng hình này | Avatar mờ, chỉ VoiceOver và chú thích (Q4) |
| `account.add.adding` | Adding the profile… | Đang thêm hồ sơ… | |

## 7. Mục Tài khoản (P)
| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `account.title` | Account | Tài khoản | |
| `account.guest.line` | Sign up to keep your child's progress and add a second profile. | Đăng ký để giữ tiến độ học của bé và thêm hồ sơ thứ hai. | Không ép; không "mất hết" |
| `account.guest.signup` | Sign up | Đăng ký | |
| `account.guest.signin` | Sign in | Đăng nhập | |
| `account.email.label` | Email | Email | |
| `account.profiles.title` | Profiles | Hồ sơ của bé | |
| `account.profiles.count` | %lld of %lld profiles | %lld trên %lld hồ sơ | Đọc VI: "hai trên hai hồ sơ"; số lấy từ `limit`, không ghi cứng |
| `account.profiles.full` | All profiles are in use | Đã đủ hồ sơ | Ticket ghi "Đã đủ 2 hồ sơ": dùng `%lld` để không ghi cứng, xem `account.profiles.full_n` |
| `account.profiles.full_n` | All %lld profiles are in use | Đã đủ %lld hồ sơ | A11 |
| `account.profiles.add` | Add a profile | Thêm hồ sơ | |
| `account.signout` | Sign out | Đăng xuất | |
| `account.sync.note` | Lessons your child finishes are saved to this account. | Các bài bé học xong được lưu vào tài khoản này. | Chỉ nói bài; không "mọi thứ" |

## 8. Đăng xuất (P)
| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `account.signout.title` | Sign out? | Đăng xuất khỏi tài khoản? | |
| `account.signout.body` | Profiles and finished lessons will be removed from this device. They stay in your account. Saved words and unfinished lessons will be lost. You can sign in again any time. | Các hồ sơ và bài đã học xong sẽ được gỡ khỏi máy này. Chúng vẫn còn trong tài khoản. Từ vựng đã nhớ và bài đang học dở sẽ mất. Bố mẹ đăng nhập lại lúc nào cũng được. | Sửa 17/12 theo I10: từ vựng đã nhớ và bài dở chỉ ở trên máy, câu cũ ngầm hứa giữ hết |
| `account.signout.confirm` | Sign out | Đăng xuất | |
| `account.signout.cancel` | Cancel | Huỷ | Mặc định |
| `account.signout.unsent.title` | [n] lessons are not sent yet | Còn %lld bài chưa gửi đi | `[1]`/`[n]` |
| `account.signout.unsent.body` | They need internet. If you sign out now, these lessons will be lost. | Các bài này cần có mạng để gửi. Nếu đăng xuất bây giờ, các bài này sẽ mất. | |
| `account.signout.unsent.wait` | Wait | Chờ | Nút mặc định |
| `account.signout.unsent.anyway` | Sign out anyway | Vẫn đăng xuất | |
| `account.signout.sending` | Sending lessons… | Đang gửi các bài học… | |

## 9. Khoá ios-dev thêm từ canvas (đã duyệt 17/12, 22 khoá)
| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `gate.purpose.add` | To add a profile. | Để thêm hồ sơ cho bé. | P, giữ nguyên |
| `gate.purpose.parent` | To open the parents' corner. | Để vào Góc phụ huynh. | P, giữ nguyên |
| `gate.purpose.signin` | To sign in. | Để đăng nhập. | P, giữ nguyên |
| `gate.purpose.signup` | To create an account. | Để đăng ký tài khoản. | P, giữ nguyên |
| `gate.problem_a11y %lld %lld` | What is %1$lld times %2$lld? | %1$lld nhân %2$lld bằng mấy? | VoiceOver, giữ nguyên (thay ghi chú "cộng" ở mục 1: phép là nhân) |
| `parent.chip` | For grown-ups | Dành cho bố mẹ | giữ nguyên |
| `parent.title` | Parents' corner | Góc phụ huynh | giữ nguyên |
| `parent.subtitle` | Account and profiles | Tài khoản và hồ sơ | giữ nguyên |
| `account.guest.title` | Guest mode | Chế độ khách | giữ nguyên |
| `account.free` | Free | Miễn phí | GIỮ, nhưng là lời hứa về giá: chờ Duy xác nhận tài khoản luôn miễn phí (gói Premium chưa chốt, cho-duy) |
| `account.add.back_to_list` | Back to the list | Về danh sách | giữ nguyên |
| `who.back` | Back | Quay lại | giữ nguyên |
| `who.add.needs_account` | Needs an account | Cần tài khoản | giữ nguyên |
| `who.room_left` | Room for [1] more profile. / Room for [n] more profiles. | Còn chỗ cho %lld hồ sơ nữa. | giữ nguyên |
| `auth.email.sending` | Sending… | Đang gửi… | giữ nguyên |
| `auth.code.retry` | Try again | Thử lại | giữ nguyên |
| `auth.code.boxes_a11y %lld` | 6-digit code, %lld digits entered | Mã sáu số, đã nhập %lld số | SỬA: thêm "digits"/"số" cho VoiceOver rõ |
| `auth.guest.card %@ %lld` | %1$@ · [n] lessons done | %1$@ · %2$lld bài đã học | SỬA EN: "lessons done: 3" nghe cụt; cần plural `[1]` lesson / `[n]` lessons |
| `auth.signup.keeps` | Profile and progress stay as they are | Hồ sơ và tiến độ được giữ nguyên | giữ nguyên; đúng với đăng ký từ khách trên cùng máy |
| `auth.signin.no_account` | No account yet? | Chưa có tài khoản? | giữ nguyên |
| `auth.signup.has_account` | Already have an account? | Đã có tài khoản? | giữ nguyên |
| `home.switch_profile` | Opens the list of profiles. | Mở danh sách hồ sơ. | VoiceOver hint, giữ nguyên |

Ba câu ios-dev chỉnh (I11): `who.title.explorer` VI "Ai đang học nào?", `who.title.discoverer` VI "Hôm nay ai học nào?" duyệt (khớp clip); `auth.newdevice.note` thay bằng bản ở mục 3.

## Câu đọc to cho ui-voice (đưa vào `content/ui-voice/strings.json`, key = key catalog, đủ en và vi)
1. `who.title.explorer` + `who.hint.explorer`, đọc liền: "Who is learning? Tap your picture." / "Ai đang học nào? Chạm vào hình của em." (thêm "nào" ở bản đọc cho tự nhiên; nếu ui-voice yêu cầu đúng bằng chữ catalog thì đổi `who.title.explorer` VI thành "Ai đang học nào?").
2. `who.title.discoverer`: "Who's learning today?" / "Hôm nay ai học nào?" (tương tự, nên để catalog VI là "Hôm nay ai học nào?").
3. `who.title.scientist`: "Who is learning today? Pick a profile." / "Hôm nay ai học? Chọn hồ sơ của em."
4. `gate.child_hint`: "Ask a grown-up to help." / "Nhờ bố mẹ giúp em nhé."

Chỉ 4 câu cần clip. Mọi chữ của bố mẹ không có giọng. Không đọc tên bé (tên tự nhập, không có clip): bé nhận hồ sơ bằng avatar + tên in trên thẻ; VoiceOver đọc tên.

## Số chuỗi
Cổng 7, Chào mừng 2, Đăng ký/đăng nhập 31, hộp thoại khách 10, "Ai đang học?" 9, Thêm hồ sơ 9, Tài khoản 12, Đăng xuất 9 = **89 khoá**, mỗi khoá có EN và VI.

## Điều chưa chắc
- `auth.email.privacy` chờ Duy duyệt pháp lý; hai chuỗi `auth.newdevice.note` chờ bảng B6 (thẻ, từ vựng).
- Chữ "chúng tôi" (app) ở `auth.signin.body` và `auth.code.sent`: nếu muốn giọng thương hiệu thì đổi thành tên app khi có.
- Mẫu email thật (nội dung thư có mã) thuộc Duy sửa ở Supabase, chưa viết ở đây; nếu cần có thể soạn EN + VI ngắn theo yêu cầu.
- Q4: chữ `account.add.avatar_taken` chỉ dùng nếu chốt chặn trùng avatar.
