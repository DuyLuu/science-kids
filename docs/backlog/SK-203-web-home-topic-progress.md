# SK-203 · Web: hồ sơ của bé, hành trình, chủ đề, lưu tiến độ, Nguồn hình

Trạng thái: done · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 5; spec SK-202; `prd.md` mục 5, 6; Duy giao 22/12

## Mục tiêu
Bé tạo hồ sơ, thấy hành trình của nhóm tuổi mình, chọn bài, và lần sau mở lại vẫn thấy sao và bài đang học dở.

## Phạm vi
**Được sửa:** `apps/web/src/features/{onboarding,home,topic,settings,credits,nav}/**`, `apps/web/src/progress/**` trừ `types.ts`, test của các phần đó.

| Màn | Tham chiếu iOS | Canvas |
| --- | --- | --- |
| Chào mừng, hồ sơ | `Onboarding/{OnboardingModel,OnboardingFlow,WelcomeScreen,ProfileSetupScreen}.swift` | `Discoverer-{Welcome,Profile}`, `iPad-Onboarding-*` |
| Hành trình | `Home/{HomeScreen,JourneyMap,LessonProgressSource}.swift`, `ContentKit/Journey.swift` | `Discoverer-Home-Roadmap-Full`, `iPad-Home-*`, `design/play-ui/journey-roadmap-spec.md` |
| Chủ đề | `Topic/TopicScreen.swift` | `Topic-Lessons-*`, `iPad-Topic-*`, `design/play-ui/topic-lessons-spec.md` |
| Cài đặt, Nguồn hình | `Settings/SettingsScreen.swift`, `Credits/ImageCreditsScreen.swift` | SK-202 (Cài đặt web) |

- **Hồ sơ:** tên, avatar, lớp 1–5 → nhóm tuổi, chế độ ngôn ngữ, giọng đọc gợi ý theo `rules.default_voice_mode`. Một hồ sơ, không hỏi email, ngày sinh hay ảnh.
- **Hành trình:** thẻ Học tiếp, bản đồ chia chặng, ba chip nhóm tuổi (bé xem được nhóm khác), chip chuỗi ngày và sao. Sao cao nhất mỗi bài. Không khoá bài.
- **Điều hướng** Hành trình · Thẻ · Huy hiệu · Từ vựng: thanh dưới ở điện thoại, sidebar khi ngang. Nội dung ba tab sau là SK-207.
- **Lưu trữ:** `ProgressStore` thật trên IndexedDB, tự viết, không thư viện. Dữ liệu có số phiên bản để nâng cấp. Hai tab cùng mở thì tab kia cập nhật (`BroadcastChannel`). IndexedDB bị chặn thì chạy bằng bộ nhớ và báo một dòng. Gọi `navigator.storage.persist()` sau khi xong bài đầu.
- **Cài đặt:** đổi giọng đọc, chế độ ngôn ngữ, công tắc Tự đọc, dòng nói nơi lưu tiến độ, "Xoá dữ liệu của bé trên trình duyệt này" (qua cổng phụ huynh `gate.*` như `ParentGateScreen.swift`, rồi xác nhận hai bước), Nguồn hình, phiên bản nội dung.
- **Nguồn hình:** mọi ảnh có credit trong `credits.json`: tên, tác giả, giấy phép, địa chỉ nguồn in dạng chữ, không phải link bấm được (như iOS, tránh bé ra trang ngoài). Danh sách dài phải cuộn mượt.
- Câu gợi ý "mở lần sau trên cùng trình duyệt" đặt ở Cài đặt, không chen vào luồng của bé.

## Ngoài phạm vi
Màn bài học, nội dung Thẻ/Huy hiệu/Từ vựng, tài khoản, hồ sơ thứ hai, Góc phụ huynh, tải trước chủ đề.

## Tiêu chí nghiệm thu
- [x] Trình duyệt sạch mở `/` → `/welcome`; tạo hồ sơ lớp 1, 3, 5 ra đúng Explorer, Discoverer, Scientist; tải lại trang thì vào thẳng `/home`.
- [x] Hành trình hiện đủ 10 / 14 / 9 chủ đề, 64 / 97 / 67 bài theo thứ tự `syllabus.json`; chặng chia giống `JourneySegment.sizes` (test đơn vị).
- [x] Ghi sẵn vài lượt đã xong vào kho (test): sao cao nhất, thẻ Học tiếp, chuỗi ngày hiện đúng; chuỗi ngày tính bằng `computeStreak`, không tính lại trong app.
- [x] Bài dở: thẻ bài ghi đang học, bấm vào tiếp tục đúng bước.
- [x] Đổi giọng đọc trong Cài đặt có hiệu lực ngay ở bài mở sau đó.
- [x] Xoá dữ liệu: IndexedDB và localStorage của trang trống, quay về `/welcome`. Huỷ ở bước hai thì không mất gì. Không qua được cổng phụ huynh thì không tới được bước xác nhận. Xoá hỏng giữa chừng thì không mất phần nào (câu `web.delete.failed` nói "Chưa có gì bị xoá").
- [x] Nguồn hình: số dòng bằng số ảnh trong `credits.json`; mọi ảnh CC BY có tác giả và giấy phép.
- [x] Đi hết các màn chỉ bằng bàn phím, focus luôn thấy; ba cỡ 390 × 844, 820 × 1180, 1280 × 640 không cuộn ngang.
- [x] Test Playwright cho luồng tạo hồ sơ → chọn chủ đề → mở bài, và test đơn vị cho `ProgressStore` (lưu, đọc lại, nâng phiên bản, IndexedDB bị chặn).

## Phụ thuộc
SK-200 (đủ C), SK-201, SK-202 mục 1–2. Song song SK-204, 205, 206.

## Quyết định đã ghi
- (22/12, pm) Tên bé chỉ nằm trên trình duyệt, không gửi đi đâu và không nằm trong URL.
- (22/12, pm) Có nút xoá dữ liệu ngay ở v1: phụ huynh dùng máy chung cần cách xoá mà không phải vào cài đặt trình duyệt.
- (22/12, phiên chính, content-editor nêu) Xoá phải qua cổng phụ huynh: hai bước xác nhận không ngăn được bé tự bấm, mà mất tiến độ thì không lấy lại được. Dùng lại chữ và luật cổng của iOS.

- (22/12, dev) Chữ giao diện theo ngôn ngữ trình duyệt (như iOS theo máy); tên chủ đề, tên bài theo chế độ ngôn ngữ của hồ sơ.
- (22/12, dev) Đổi giọng đọc trong Cài đặt đi theo chế độ ngôn ngữ (English → en, Tiếng Việt → vi, Cả hai → both) như `SettingsScreen.swift`; không có ô chọn giọng riêng. Giọng riêng chỉ chọn ở bước tạo hồ sơ.
- (22/12, dev) Bản đồ theo đường giấy của iOS (`journey-roadmap-spec.md`), không theo đường chấm trên board `Web-Home`/`iPad-Home` cũ. Không dựng bố cục chữ lớn (đường thẳng) và trạng thái "Sắp có": `index.json` chỉ có bài đã viết. Thẻ Học tiếp từ 744 trở lên dùng ảnh bìa bài (board web), điện thoại dùng hình chủ đề (iOS).
- (22/12, dev, vòng 2) Nguồn hình gộp như iOS; vẽ 30 thẻ đầu rồi thêm từng đợt 250, thẻ ngoài màn hình không dàn trang (`content-visibility`). Tìm trong trang (Ctrl+F) chỉ đủ sau khi vẽ xong (vài giây).
- (22/12, dev) `ProgressStore`: DB `science-kids`, phiên bản = số bước trong `MIGRATIONS` (chỉ thêm, không sửa bước đã phát hành). Xoá là một transaction trên mọi bảng, xong mới xoá `localStorage`/`sessionStorage`. Lượt ghi tiến độ của hồ sơ đã bị xoá thì bỏ, để tab còn mở không làm dữ liệu sống lại. IndexedDB không mở được (bị chặn, phiên bản mới hơn, quá 4 giây) thì chạy bằng bộ nhớ; riêng trường hợp có thể còn dữ liệu trên đĩa thì nút xoá báo hỏng chứ không báo đã xoá.
- (22/12, dev) Khung bốn tab là `TabShell` trong `features/nav/tab-shell.tsx`; SK-207 bọc nội dung Thẻ, Huy hiệu, Từ vựng bằng `<TabShell tab="…">`.
- (22/12, phiên chính, tester nêu) Nguồn hình gộp theo ảnh gốc như `ImageCreditsScreen.swift` (5.631 dòng còn 4.605 thẻ). Tiêu chí đọc lại thành: mỗi ảnh trong `credits.json` thuộc đúng một thẻ, số trên đầu trang là số thẻ sau khi gộp như iOS.
- (22/12, phiên chính, tester nêu) Bé học bằng link bài khi chưa có hồ sơ thì kết quả lưu tạm dưới `guest`. Tạo hồ sơ đầu tiên thì chuyển hết dữ liệu `guest` sang hồ sơ đó trong cùng một transaction, để bé không mất bài vừa học. Không đổi `progress/types.ts`.
- (22/12, phiên chính) Ô chế độ ngôn ngữ trong Cài đặt vẽ thẻ giấy sáng nổi như board `Web-Settings` và iOS. Câu "Cả hai" sai chữ là lỗi chung với iOS, chuyển sang [SK-212](SK-212-voice-both-wording.md).

## Câu hỏi còn mở
Không chặn: chữ về lưu và xoá dữ liệu chờ Duy duyệt cùng `cho-duy.md` 23c.

## Kết quả (22/12, dev)

- `npm run typecheck`: đạt. `npm test`: 47/47. `PORT=3203 SK_DIST_DIR=.next-203 npx playwright test e2e/203 --workers=1`: 15/15.
- Chưa kiểm: học hết một bài thật rồi quay lại hành trình (lượt đã xong được ghi thẳng vào kho); lời gọi `navigator.storage.persist()`; nghe âm thanh (đổi giọng mới kiểm ở hồ sơ đã lưu); trình đọc màn hình; Safari và Firefox; cao dưới 640 và phóng 200 %.
- Test bàn phím chỉ đi Tab qua các màn (không qua Nguồn hình); vòng focus dựa vào luật `!important` ở `base.css`.
- Thứ tự chủ đề và bài so với `index.json` đã build, không so trực tiếp `syllabus.json`.

## Thảo luận

- (22/12, tester) SK-203: PASS có điều kiện, commit được. 9/9 tiêu chí đạt. Đã chạy: `npm test` 57/57, typecheck sạch, `e2e/203/flows` 12/12, `layout` 2/3 ở cả hai lần (một cỡ đứng ở `/credits` vì `li` không hiện trong 30 s: lần 1 ở 390, lần 2 ở 820; chạy riêng thì dòng đầu hiện sau 0,4–0,9 s; chưa rõ nguyên nhân). Test focus đã siết (so lúc có và không có focus, thêm màn Nguồn hình): đạt ở mọi màn tới đó. `e2e/208/sk203-204`: học xong một bài qua vỏ bài (bài dở ở câu quiz cuối ghi sẵn bằng engine, từ đó bấm thật) thì trạm, sao, chuỗi ngày, thẻ Học tiếp, tab thứ hai và `persist()` đều đúng.
  - → pm / content-editor: câu `profile.voice.hint` "Cả hai: đọc tiếng Anh trước, tiếng Việt nối theo" sai với hồ sơ Song ngữ (chỉ tự đọc tiếng Anh, `firstVoice`; iOS cũng vậy, `AppModel.swift:211`). `settings.language.both_detail` "đọc cả hai giọng" cũng nên sửa.
  - → dev: `settings.module.css:20` ô chưa chọn là giấy lõm; board `Web-Settings` và iOS vẽ thẻ giấy sáng nổi.
  - → pm: Nguồn hình 5.631 thẻ; iOS gộp theo ảnh gốc còn 4.605. Tiêu chí đạt (đếm theo `credits.json`), nên chốt có gộp hay không.
  - Góp ý: mở `/lesson?id=` khi chưa có hồ sơ thì lưu dưới `guest`, tạo hồ sơ xong không thấy (đọc code, chưa chạy). Xoá ở tab này khi tab kia đang học: không dữ liệu nào sống lại, nhưng tab kia học tiếp không có dòng báo, thoát ra mới về `/welcome`.
- (22/12, dev, vòng 2) Đã sửa bốn việc.
  1. Cài đặt: ô chế độ, hàng Tự đọc, Nguồn hình là thẻ giấy sáng nổi trên tờ sẫm hơn một nấc.
  2. Nguồn hình: 5.631 ảnh trên 4.605 thẻ; unit test trên bản build: mỗi ảnh thuộc đúng một thẻ, không ảnh CC BY nào mất tác giả hay giấy phép.
  3. Hồ sơ đầu tiên nhận dữ liệu `guest` trong cùng transaction (`progress/idb.ts`, `memory.ts`).
  4. `/credits`: chưa tái hiện được lỗi 30 s. Đo: bản export dòng đầu 0,19–0,38 s (CPU chậm 4 lần: 0,9 s); dev 0,46–0,5 s (4 lần: 1,9 s, một tác vụ dài 960 ms); `layout.spec.ts --repeat-each=3` 9/9 đạt; trong luồng layout dòng đầu 0,41 s. Đã bỏ việc vẽ hết thẻ một lần, nhưng chưa chứng minh đó là nguyên nhân. Đã bỏ mức chờ 30 s ở `layout.spec.ts`. Nếu lỗi lại, xem `error-context.md` là đang tải, báo lỗi mạng hay trang trắng.
  - Chưa chạy sau khi sửa (phiên chính tạm hoãn test nặng): trọn `e2e/203`, `e2e/208/sk203-204`, đo lại `/credits` sau khi vẽ theo đợt trên dev và bản export.
  - Giới hạn: tab bài học mở lúc chưa có hồ sơ, còn mở sau khi tab khác đã tạo hồ sơ, thì lượt ghi sau đó của tab ấy bị bỏ.
- (22/12, phiên chính) Kiểm lại vòng 2: đọc code chuyển dữ liệu `guest`, xem ảnh, chạy `e2e/203` + `e2e/208/sk203-204` 25/25 trên gói nội dung mới (SK-192); dòng đầu Nguồn hình hiện sau 208 ms. Chấp nhận. Lỗi `/credits` trống 30 giây chưa rõ nguyên nhân, không tái hiện được: theo dõi ở SK-208.
