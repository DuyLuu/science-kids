# SK-203 · Web: hồ sơ của bé, hành trình, chủ đề, lưu tiến độ, Nguồn hình

Trạng thái: todo · Ngày: 2026-12-22 · Phụ trách: dev · Tester: tester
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
- [ ] Trình duyệt sạch mở `/` → `/welcome`; tạo hồ sơ lớp 1, 3, 5 ra đúng Explorer, Discoverer, Scientist; tải lại trang thì vào thẳng `/home`.
- [ ] Hành trình hiện đủ 10 / 14 / 9 chủ đề, 64 / 97 / 67 bài theo thứ tự `syllabus.json`; chặng chia giống `JourneySegment.sizes` (test đơn vị).
- [ ] Ghi sẵn vài lượt đã xong vào kho (test): sao cao nhất, thẻ Học tiếp, chuỗi ngày hiện đúng; chuỗi ngày tính bằng `computeStreak`, không tính lại trong app.
- [ ] Bài dở: thẻ bài ghi đang học, bấm vào tiếp tục đúng bước.
- [ ] Đổi giọng đọc trong Cài đặt có hiệu lực ngay ở bài mở sau đó.
- [ ] Xoá dữ liệu: IndexedDB và localStorage của trang trống, quay về `/welcome`. Huỷ ở bước hai thì không mất gì. Không qua được cổng phụ huynh thì không tới được bước xác nhận. Xoá hỏng giữa chừng thì không mất phần nào (câu `web.delete.failed` nói "Chưa có gì bị xoá").
- [ ] Nguồn hình: số dòng bằng số ảnh trong `credits.json`; mọi ảnh CC BY có tác giả và giấy phép.
- [ ] Đi hết các màn chỉ bằng bàn phím, focus luôn thấy; ba cỡ 390 × 844, 820 × 1180, 1280 × 640 không cuộn ngang.
- [ ] Test Playwright cho luồng tạo hồ sơ → chọn chủ đề → mở bài, và test đơn vị cho `ProgressStore` (lưu, đọc lại, nâng phiên bản, IndexedDB bị chặn).

## Phụ thuộc
SK-200 (đủ C), SK-201, SK-202 mục 1–2. Song song SK-204, 205, 206.

## Quyết định đã ghi
- (22/12, pm) Tên bé chỉ nằm trên trình duyệt, không gửi đi đâu và không nằm trong URL.
- (22/12, pm) Có nút xoá dữ liệu ngay ở v1: phụ huynh dùng máy chung cần cách xoá mà không phải vào cài đặt trình duyệt.
- (22/12, phiên chính, content-editor nêu) Xoá phải qua cổng phụ huynh: hai bước xác nhận không ngăn được bé tự bấm, mà mất tiến độ thì không lấy lại được. Dùng lại chữ và luật cổng của iOS.

## Câu hỏi còn mở
Không chặn: chữ về lưu và xoá dữ liệu chờ Duy duyệt cùng `cho-duy.md` 23c.

## Thảo luận
