# SK-124 · App iOS tải chủ đề theo yêu cầu + trạng thái thẻ chủ đề

Trạng thái: done (tester đạt vòng 2/3, 07/12; commit SK-124, hash ghi trong docs/autopilot.md) · Ngày: 2026-12-06 · Phụ trách: designer (spec), content-editor (chữ) → ios-dev · Tester: tester
Nguồn: [SK-121](SK-121-download-pack-per-topic.md) (epic, Duy chốt R2 06/12); [SK-123](SK-123-pack-split-r2-publish.md) mục "Hợp đồng manifest (bản cuối)"; `technical-plan.md` B4.3 (phiên bản bất biến, giữ bản đang học), B7 (`ContentKit`).

## Mục tiêu
Bé chạm một chủ đề chưa có trên máy thì app tải đúng phần còn thiếu, kiểm từng file, chỉ cho vào bài khi đủ; chủ đề đóng sẵn và chủ đề đã tải học được khi offline.

## Phạm vi
**designer** (ghi spec vào `## Thảo luận` → ios-dev, theo style E, dùng token có sẵn; thêm token mới thì ghi vào `packages/design-tokens`):
- Thẻ chủ đề ở 4 trạng thái: sẵn sàng (như hiện nay), chưa tải (dấu tải + dung lượng MB cho phụ huynh), đang tải x% (vòng/thanh tiến độ, không nhấp nháy, tôn trọng Giảm chuyển động), lỗi (nút "thử lại"). Có hướng dẫn cho iPhone và iPad (thẻ ở Trang chủ, màn danh sách chủ đề). VoiceOver: nhãn đọc trạng thái và %.
- Hộp báo nhỏ: offline, hết dung lượng.

**content-editor** (ghi chữ EN/VI vào `## Thảo luận` → ios-dev; ngắn, bé 5–11 hiểu, câu cho phụ huynh tách riêng):
- Chưa tải ("Tap to get this topic"), đang tải, xong, lỗi + thử lại, không có mạng, máy hết chỗ (lời cho phụ huynh, nói cần trống bao nhiêu MB), gợi ý dùng Wi-Fi cho phụ huynh khi chủ đề lớn. Không hứa thời gian.

**ios-dev:**
- `SK_CONTENT_BASE_URL` qua xcconfig → Info.plist (giống `SK_SUPABASE_URL`). Trống: chỉ dùng gói đóng sẵn, thẻ chủ đề chưa có hiện "chưa có trên máy" không có nút tải. Debug được phép `http://localhost` (ATS ngoại lệ chỉ ở Debug); Release chỉ `https`.
- Gói trong bundle đổi trỏ sang `bundle/` của SK-123. App đọc manifest bundle trước; có URL thì tải manifest từ xa (ETag), không chặn mở app.
- Bộ tải theo chủ đề (`ContentKit`, không SDK bên thứ ba): đọc `files.json`, bỏ qua file đã có theo sha (gói đóng sẵn + đã tải), tải phần thiếu vào thư mục tạm, kiểm sha256 từng file; đủ hết mới chuyển nguyên tử vào kho (đổi tên thư mục / ghi file đánh dấu version hoàn tất). Chưa đủ thì không cho vào bài.
- Tải tiếp khi rớt mạng: file đã kiểm sha giữ lại, lần sau chỉ tải phần còn thiếu (mức file là đủ; resume byte bằng `resumeData` nếu dễ). URLSession nền: ios-dev quyết, ghi lý do.
- Cập nhật version: tải version mới bên cạnh, chỉ chuyển khi đủ và bé không đang dở bài của chủ đề đó; lỗi giữa chừng thì version cũ vẫn chạy.
- Lỗi: sha sai → xoá file đó, báo lỗi, không mở gói; offline → hộp báo; hết dung lượng (kiểm `volumeAvailableCapacityForImportantUsage` trước khi tải theo `download_bytes`, và bắt lỗi ghi) → hộp báo cho phụ huynh.
- Kho nằm ở Application Support, đặt `isExcludedFromBackup`; asset dùng chung giữa chủ đề lưu một bản.
- Riêng tư: chỉ `GET` đường dẫn file tĩnh; không query, không header định danh, không gửi id hồ sơ.
- Unit test: sha sai bị từ chối, nửa chừng không lộ gói, resume chỉ tải phần thiếu, cập nhật version không hỏng bản cũ (dùng `URLProtocol` giả).

## Ngoài phạm vi
- Tải trước nhiều chủ đề, xoá chủ đề đã tải trong Góc phụ huynh (ticket sau).
- Trỏ app vào R2 thật (đợi Duy xác nhận ở `cho-duy.md` mục 1c; khi đó chỉ điền `SK_CONTENT_BASE_URL` trong `Local.xcconfig`).
- Cổng Premium (SK-088).

## Tiêu chí nghiệm thu (tester, một lượt iPhone 16, tắt tiếng SK-113)
Chuẩn bị: `content-cli publish --out-dir <dir>` (SK-123), `python3 -m http.server 8765` trong `<dir>`, `SK_CONTENT_BASE_URL = http://localhost:8765`.
- [ ] Tải thành công: chạm một chủ đề chưa đóng sẵn → thấy %, xong thì vào bài, chơi được một bài.
- [ ] Rớt mạng: dừng server giữa lúc tải → thẻ báo lỗi, không vào bài được; bật lại server, chạm thử lại → tải tiếp, log/unit cho thấy file đã có không tải lại; xong vào bài được.
- [ ] Sha sai: sửa một byte một asset trong `<dir>` → chủ đề đó báo lỗi, không mở; chủ đề khác không bị ảnh hưởng.
- [ ] Offline: tắt server (và `SK_CONTENT_BASE_URL` trống ở một lần chạy) → chủ đề đóng sẵn và chủ đề đã tải học được; chủ đề chưa tải hiện trạng thái đúng, app không treo.
- [ ] Trạng thái thẻ khớp spec designer, chữ khớp content-editor; VoiceOver đọc trạng thái.
- [ ] Dung lượng `.app` Debug simulator trước/sau (cùng cách đo, `du -sh`), sau ≤ 200 MB. Không dùng `apps/ios/build/device`.
- [ ] Unit test ContentKit mới + bộ UI thu hẹp liên quan Trang chủ/chủ đề xanh.

## Phụ thuộc
SK-123 (hợp đồng manifest, thư mục `bundle/` và `--out-dir`). designer + content-editor xong trước khi ios-dev làm phần UI.

## Quyết định đã ghi
- (pm 06/12, chốt câu designer) Tải xong **không tự mở** chủ đề: thẻ đổi sang sẵn sàng + announcement VoiceOver, bé chạm lần nữa để vào. Lý do: bé có thể đã lướt sang chỗ khác, tự nhảy màn gây bất ngờ.
- (pm 06/12) Hộp hết dung lượng **bỏ nút "Mở Cài đặt"**, chỉ để chữ cho phụ huynh + nút "Đã hiểu". Lý do: nút ra ngoài app phải qua cổng phụ huynh, chưa đáng làm ở ticket này.
- (pm 06/12) Ngưỡng gợi ý Wi-Fi 25 MB là hằng số trong code ios-dev; lớp phủ hộp báo dùng giá trị cục bộ như spec, designer thêm token ở lượt sau nếu dùng lại.
- (pm 06/12) Gói dùng `content/.build/pack-split/bundle` (SK-123, `SK_CONTENT_PACK_DIR` ở `apps/ios/project.yml`). Chủ đề đóng sẵn: Explorer #1, Discoverer #1, #2, Scientist #1. UI test mở chủ đề khác thì đổi sang chủ đề đóng sẵn hoặc chạy với server local.
- (pm 06/12) Nhận các lệch spec ios-dev ghi: không có hộp hỏi Wi-Fi (chủ đề > 25 MB chỉ có thẻ MB nền vàng + hint VoiceOver, đúng quyết định không chặn di động); "chuẩn bị" dùng chữ đang tải 0 %; icon Wi-Fi 12 → designer vẽ ở lượt sau (không chặn).
- (pm 06/12) Chủ đề archived hiện trên hành trình: hành trình chỉ nối chủ đề từ xa có trong `syllabus.json` (ios-dev đã sửa, chưa chạy). Đề xuất dev bỏ chủ đề `archived` khỏi manifest: ticket nợ sau, không chặn.
- (pm 06/12) Dung lượng: đo chốt bằng `xcodebuild build` thường (không `build-for-testing`, bản đó có thêm ~23 MB XCTest). ios-dev đo build-for-testing Debug: 657 → 203 MB (gồm `debug.dylib` 91 MB chỉ có ở Debug). Tiêu chí ≤ 200 MB xét trên Debug thường hoặc Release.
- (pm 06/12) Cho tải bằng dữ liệu di động, không chặn; chỉ hiện gợi ý Wi-Fi cho phụ huynh khi chủ đề lớn (ngưỡng do ios-dev/designer chọn, ví dụ > 25 MB). Lý do: chủ đề 5–40 MB, chặn sẽ làm bé không học được khi đi đường.
- (ios-dev 06/12) **Không dùng background URLSession**; session thường `ephemeral` (không cookie, không URL cache, không credential store, timeout 30 s), 4 file song song. Lý do: bé chạm rồi ngồi chờ trong app (5–40 MB, file nhỏ vài trăm KB); session nền chỉ chạy download task, cần `handleEventsForBackgroundURLSession` ở app delegate và hệ thống tự hoãn theo pin/mạng, nặng hơn nhiều so với lợi ích; app bị đóng giữa chừng thì lần sau tải tiếp mức file (file đã kiểm sha nằm trong `staging/`). Không làm resume mức byte (`resumeData`): file lớn nhất vài trăm KB nên không đáng.
- (ios-dev 06/12) **Kho** `Application Support/content-store` (`ContentStore`), `isExcludedFromBackup` đặt lại mỗi lần mở app; bố cục như gói (`assets/<sha>.<ext>` một bản dùng chung, `topics/<id>/<version>/pack.json, files.json, installed.json`, `staging/<id>/<version>/`). **Commit nguyên tử** = ghi `installed.json` cuối cùng (sau khi chuyển asset vào `assets/` và `pack.json` vào thư mục version); `StorePackSource` chỉ thấy `pack.json` trong kho khi có `installed.json`, nên tải dở hay app chết giữa lúc chuyển không bao giờ lộ chủ đề. Asset đã có trong bundle không chép vào kho (một bản).
- (ios-dev 06/12) **Bỏ qua file đã có theo tên + size**, không băm lại file bundle/kho khi quyết định tải: asset tên là sha256 và đã kiểm khi ghi; `ContentPack` vẫn kiểm size + sha256 mỗi lần đọc asset. Lý do: băm lại ~2.000 file mỗi lần chạm tốn vài giây. `files.json` phải có đúng dòng `pack.json` khớp manifest, và mọi dòng khác phải là `assets/<sha256>.<ext>` đúng sha của nó (đường dẫn lạ → từ chối cả danh sách).
- (ios-dev 06/12) **Manifest từ xa**: tải sau khi mở app (không chặn), `If-None-Match`/`If-Modified-Since` theo lần trước, lưu vào kho; **dùng từ lần mở app sau** (chọn manifest có `generated_at` mới hơn giữa bundle và bản đã lưu). Chủ đề có version mới mà máy đang có version cũ: mở bản cũ, tải bản mới lặng lẽ (chỉ file đổi), chuyển ở lần mở app sau; bé đang dở bài của chủ đề đó (attempt in_progress, tra lesson → topic qua syllabus) thì giữ bản cũ thêm. Version cũ xoá khi không còn dùng (`ContentCatalog.cleanUp`). Lý do: không đổi nội dung dưới tay bé giữa phiên, code đơn giản; đánh đổi: bản sửa nội dung tới trễ một lần mở app.
- (ios-dev 06/12) **Sau khi cập nhật app** (đổi build hoặc `content_version` của bundle) kiểm lại mọi chủ đề đã tải còn đủ file (stat theo `files.json`, cả file dùng chung với bundle cũ); thiếu thì gỡ `installed.json` để thẻ về "chưa tải" và lần tải sau chỉ lấy phần thiếu. Lý do: chủ đề đã tải dùng chung asset với bundle; bundle mới có thể bỏ asset đó.
- (ios-dev 06/12) **Phân loại lỗi**: mọi `URLError` (trừ huỷ) → `offline` (thẻ Lỗi + hộp ngoại tuyến), vì với bé "không tới được server" và "mất mạng" là một; HTTP khác 200 → `server`; sha/size sai → `verifyFailed` (xoá file, thẻ Lỗi, không hộp); hết chỗ (kiểm trước theo phần còn thiếu + 5 MB dư, và bắt `ENOSPC`/`NSFileWriteOutOfSpaceError` khi ghi) → hộp hết dung lượng, thẻ về "chưa tải". Trạng thái "ngoại tuyến" của thẻ chưa tải lấy từ `NWPathMonitor`.
- (ios-dev 06/12) **Chữ**: "Chuẩn bị" dùng chung chữ đang tải ở 0% (`topic.card.downloading 0`), vì content-editor không có khoá riêng; bỏ hộp hỏi Wi-Fi (`topic.parent.wifi.continue/later` không dùng) theo pm: chủ đề lớn chỉ có thẻ MB nền vàng hoè nhạt + hint VoiceOver `topic.parent.wifi.body`. Chưa vẽ icon Wi-Fi 12 trước số MB (designer chưa có SVG; → designer nếu cần). Thẻ MB dùng MB thập phân, làm tròn lên (như màn Dung lượng của iOS).
- (ios-dev 06/12) **Học tiếp**: trỏ chủ đề đầu tiên theo hành trình còn việc (bài chưa xong, hoặc chủ đề tải được mà chưa có). Nút chính "Chạm để tải về"/"Đang tải… x%"/"Thử lại" giữ cỡ; thẻ MB và rãnh 10 mảnh nằm **dưới** nút thay vì trong nút (nút dùng `TwoLayerButton` một dòng; đặt trong nút phải viết lại kiểu nút). Chủ đề "Chưa có trên máy" (không có URL) không chiếm Học tiếp.
- (ios-dev 06/12) **Chủ đề ngoài syllabus chưa tải** (`an-uong-lanh-manh`) vẫn hiện cuối hành trình Discoverer như trước (thẻ tải), lấy tên từ manifest. Discoverer giờ ghi 15 chủ đề như trước SK-124.
- (ios-dev 06/12) **UI test cũ**: `SKApp.make()` đặt env `SK_CONTENT_PACK` = `content/.build/pack-split/remote` (cây đủ 34 chủ đề, cùng kiểm sha như bundle; chỉ bản Debug đọc), nên các test bài của chủ đề không đóng sẵn (SK095–SK110, SK061, SK089 `da-va-dat`, `-SKOpenLesson` bài khác) không phải sửa từng file. Thiếu cây `remote/` thì env rỗng và app chỉ có bundle. Lớp mới `SK124DownloadUITests` xoá env đó để kiểm đúng bản chỉ có bundle.
- (ios-dev 06/12) **Riêng tư**: `PrivacyInfo.xcprivacy` thêm `NSPrivacyAccessedAPICategoryDiskSpace` lý do `E174.1` (đọc dung lượng trống trước khi ghi file). Kích thước file đọc bằng `URLResourceValues.fileSize`, không dùng `attributesOfItem` (nhóm file timestamp). Yêu cầu chỉ `GET`, không query, không header thêm (trừ `If-None-Match`/`If-Modified-Since` của manifest, là giá trị server trả, không định danh), User-Agent mặc định của hệ thống.
- 07/12, phiên chính: ca rớt mạng/sha sai che bằng unit test, UI test chỉ phủ luồng tải thành công/không server/server không tới được.
- (ios-dev 07/12, vòng 2) **`BundledContentTests` theo gói tách**: bundle chỉ kiểm phần của bundle, toàn hành trình kiểm trên manifest đầy đủ. Bundle: `bundleHasTheConfiguredTopicsAndTheRestToDownload` (test mới) đọc `tools/content-cli/bundle-topics.json` qua `#filePath`, đòi thư viện bundle đúng 4 slug đó, mỗi chủ đề đóng sẵn đủ bài như bản server, mọi chủ đề khác syllabus liệt kê và manifest có thì nằm đúng ô, không có nội dung, có `remoteEntry` để tải, không có bài chơi được. Toàn hành trình: `fullContent()` mở `content/.build/pack-split/remote` (34 chủ đề, cùng manifest với bundle) bằng `ContentPack.load` rồi dựng `AppContent` trên syllabus đóng gói, tức trạng thái "đã tải hết". `packLessonsTakeTheirSlots` (5,5,4,4,5,14,8,8,7,7; 67 bài) và nửa hoá thạch của `lessonPlaceOnTheJourney` (Bài 7/14) chạy trên đó; nửa bài mẫu (Bài 1/5) vẫn chạy trên bundle vì Discoverer #1 đóng sẵn. `packIsWhatTheUITestsRead`: `content_version` của bundle phải bằng của `pack-split/remote` và hai bên liệt kê cùng tập chủ đề; chữ bài mẫu (tiêu đề, khoá quiz, câu hỏi EN) phải khớp cả `pack-split/remote` lẫn `content/.build/pack` (nơi `LessonFixture` đọc), không so version với `content/.build/pack` nữa vì bản split mã hoá lại media nên version khác. Lý do chọn: không mô phỏng `ContentStore` (cần server và kho ghi file trong test đơn vị app); thư mục `remote/` chính là thứ server phục vụ và cũng là thứ `SKApp.make()` đưa cho UI test, nên kiểm ô bài trên đó là kiểm đúng dữ liệu bé sẽ có sau khi tải. Thiếu `remote/` thì test đỏ với lời nhắn chạy `content-cli build --split` (không lặng lẽ bỏ qua).
- (ios-dev 07/12, vòng 2) **Thẻ "Chưa có trên máy" (`.unavailable`) giữ trait nút** (`JourneyMap.swift`): vẫn là cùng một thẻ chạm được, VoiceOver đọc là nút. Không thêm `accessibilityValue`/hint vì nhãn đã có "Chưa có trên máy" (`topic.a11y.unavailable`), thêm nữa thì VoiceOver đọc trạng thái hai lần. Chỉ thẻ đang tải (`isBusy`) bỏ trait nút. Test UI giữ truy vấn `app.buttons[...]` (cũng là kiểm trait). Chạm thẻ này hiện không làm gì (`TopicDownloads.tap` bỏ qua `.unavailable`); trạng thái chỉ xảy ra khi bản build không có URL nội dung hoặc mục manifest không tải được, nên chưa thêm phản hồi (→ designer nếu muốn một hộp báo).
- (ios-dev 07/12, vòng 2) Helper `stop()` của `SK124DownloadUITests` cuộn theo vị trí thẻ: thẻ dưới giữa màn thì `swipeUp`, trên thì `swipeDown`, tối đa 12 lần.

## Thảo luận

### Spec designer (→ ios-dev) · 06/12

**Bám component thật.** "Thẻ chủ đề" của app là `MapStopRow` (Home/JourneyMap.swift): đĩa `StopDisc` (64, hiện tại 80; map B 56/68) + tên (`itemTitle`) + dòng trạng thái. Không có màn danh sách chủ đề riêng; Trang chủ (iPhone và 2 cột iPad) là danh sách. Mọi số dưới đây là việc thêm vào `StopState`, không đổi hình khối hiện có. Không token mới (dùng palette/role/shadow/motion có sẵn); số đo mới đặt ở `ScreenMetrics` như `stopStar`, `stopSealOffset`.

**Một nguyên tắc.** Cả hàng vẫn là một `Button`, chạm vào hàng = hành động của trạng thái (tải / thử lại / mở / hộp báo). Không có nút lồng nhau. Hàng chưa sẵn sàng KHÔNG điều hướng sang màn Chủ đề.

| Trạng thái | Đĩa | Dòng trạng thái (chừa chỗ chữ của content-editor) | Chạm |
| --- | --- | --- | --- |
| Sẵn sàng | như hiện nay (done/inProgress/notStarted/current), không thêm gì | như hiện nay | mở chủ đề |
| Chưa tải | cùng nền giấy `surface_paper`, `paper_3`, icon chủ đề giữ nguyên màu; thêm **chip tải** ở góc dưới phải đúng chỗ triện (`stopSealOffset`) | `captionS`, `text_secondary`: câu cho bé (tối đa ~24 ký tự VI) rồi **thẻ MB** | bắt đầu tải |
| Chưa tải, chủ đề lớn (> 25 MB, ngưỡng đề xuất) | như trên | thẻ MB đổi nền `vang_hoe_light`, thêm icon Wi-Fi 12 trước số (gợi ý cho phụ huynh, không chặn) | như trên |
| Chuẩn bị (chưa có byte) | như "Đang tải" ở 0 mảnh | "Đang chuẩn bị" (~20 ký tự) | bỏ qua chạm (đang bận) |
| Đang tải x% | **vòng tiến độ** thay vòng bài: 10 mảnh giấy quanh đĩa, mảnh đã tải màu `gi_dong`, mảnh chưa tải `giay_lom_deep` (cùng hình học `LessonRing`, dày 6, thêm tham số màu "đã xong"); icon chủ đề giữ nhưng alpha 0,55; bỏ chip tải | `bodyStrong`/`stopStatusStrong`, `text_primary`: "<chữ đang tải> · 42%" (số dùng `Phudu`/`number`). Không thẻ MB | chạm = không làm gì (v1 không có huỷ) |
| Lỗi | đĩa giấy sáng, icon chủ đề alpha 0,55; **chip thử lại** góc dưới phải | dòng 1 `captionS` `text_primary` (~28 ký tự VI), dòng 2 **nhãn Thử lại**: viên giấy `action_primary` `do_son`, chữ `text_on_accent`, `button_s`, cao 32, bo `radius.tag`+vát `tag_chamfer`, bóng `button_under`; chỉ là hình, không phải nút riêng | thử lại (tải tiếp phần thiếu) |
| Ngoại tuyến + chưa tải | đĩa `surface_inactive` (giấy lõm) + chip ngoại tuyến | "Cần mạng để lấy" (~24 ký tự); không thẻ MB | mở **hộp báo ngoại tuyến** |
| Vừa tải xong | triện lá tre `Seal(.check)` đóng một lần (preset `stamp`) rồi biến mất sau 1,2 s; dòng "Đã sẵn sàng" | | tự mở chủ đề nếu bé còn ở Trang chủ và chưa chạm chỗ khác (đề xuất, ios-dev/pm chốt); không thì thôi, hàng thành "Sẵn sàng" |

**Chip (đường kính 28; map B 26; chỉ trang trí, `accessibilityHidden`):** nền `surface_paper`, `Tokens.Shadow.stamp`, icon 16 màu `do_son` (chưa tải: `icon-download`; lỗi: `PaperIcon.retry` có sẵn; ngoại tuyến: `icon-offline` màu `text_secondary`). Nghiêng `shape.tilt_stamp` (-8°) như triện. Chip hiện cùng lượt hiện của hàng, không preset riêng.

**Thẻ MB:** nhãn giấy cắt cao 18, ngang theo chữ, padding ngang 6, bo `radius.tag`, nền `giay_lom` (hoặc `vang_hoe_light` khi lớn), chữ `captionS` Be Vietnam Pro 600, `text_primary`, `shadow.paper_1`; đặt sau chữ trạng thái, cách 6. Định dạng "18 MB" (làm tròn lên số nguyên, `ByteCountFormatter` countStyle `.file`, `allowedUnits` MB/GB). Là câu cho phụ huynh nên bé không cần đọc được; đừng để chữ này làm tăng cao hàng quá một dòng ở cỡ chữ thường. Nếu không đủ chỗ (cỡ chữ lớn, iPhone SE) thẻ MB xuống dòng dưới, hàng cao thêm (đã có `minHeight`, không `maxHeight`).

**Vòng tiến độ, cập nhật.** 10 mảnh = mỗi 10% một mảnh; số % ở text nhảy theo số nguyên, cập nhật tối đa 2 lần/giây (gộp, không animate chữ). Mảnh đổi màu tức thì: không hoạt ảnh, không tween, không quay, không nhấp nháy ở bất cứ chế độ nào, nên Giảm chuyển động không đổi gì (không cần nhánh riêng). Không dùng `ProgressView` mặc định (vòng xoay vô hạn). Không có "chuyển động lặp" nào, giữ hạn mức một chuyển động lặp mỗi màn cho cây/gợi ý sẵn có. Tiến độ không bao giờ lùi (lỗi giữa chừng giữ % đã kiểm sha).

**Học tiếp (`ContinueCard`) khi chủ đề kế chưa có trên máy.** Nút chính vẫn `do_son`: nhãn đổi "<chữ tải>" kèm thẻ MB bên dưới nhãn (caption, `text_on_accent`); lúc tải nhãn là "<chữ đang tải> · x%" và một rãnh 6pt trong nút gồm 10 mảnh `giay` (đã tải) / `do_son_deep` (chưa); nút giữ nguyên kích thước, bị bỏ qua chạm khi đang tải. Lỗi: nhãn "Thử lại" như nút bình thường.

**Hộp báo (ngoại tuyến, hết dung lượng).** Không dùng `alert` hệ thống. Tờ giấy trượt lên (preset `rise`, 440 ms; Giảm chuyển động: hiện tức thì) trên lớp phủ `than_tre` alpha 0,45 (chạm lớp phủ = đóng).
- iPhone: tờ rộng `màn - 2×screen_padding_x` (350), sát đáy cách 20 + safe area, `drop_sheet_up`, mép trên `shape.torn_edge_top`, bo theo nhóm tuổi (Explorer 20, Discoverer 10, Scientist 6), nền `surface_paper`, padding 20.
- iPad (regular width): tờ giữa màn, rộng 480 (không co theo chiều rộng màn), `paper_3`, trượt lên từ đáy tới giữa; nút giữ nguyên cỡ.
- Thứ tự từ trên xuống: hình giấy cắt 160×120 (offline: `design/icons/download/art-offline.svg`; hết chỗ: `design/icons/download/art-storage-full.svg`; xuất WebP bằng `content-cli assets`, bake bóng, `accessibilityHidden`); tiêu đề `titleS` Phudu (≤ 28 ký tự VI); câu cho bé `body` (≤ 90 ký tự, 1–2 dòng); **giếng phụ huynh**: ô lõm `surface_sunken` + `shadow.sunken`, bo 8, padding 12, nhãn `eyebrow` "Dành cho phụ huynh" rồi câu phụ huynh `bodyS` (≤ 140 ký tự; hết chỗ phải ghi số MB cần trống); hàng nút.
- Nút: chính `do_son` full width, cao ≥ touch_target theo nhóm tuổi (tối thiểu 56 Discoverer), nhãn `button` ("Đã hiểu" cho offline, "Thử lại" nếu có thể; hết chỗ chỉ "Đã hiểu"). Nút phụ (chỉ hết chỗ): "Mở Cài đặt" kiểu nút phụ giấy `surface_paper`, cao ≥ 44 (vùng phụ huynh, `touch_target.parent`). Mở Cài đặt ra ngoài app nên cần qua cổng phụ huynh đã có (luật trẻ em); nếu ios-dev thấy nặng thì bỏ nút này, chỉ để chữ.
- Offline: hộp mở khi chạm hàng "chưa tải" lúc mất mạng, và khi tải rớt mạng giữa chừng (lúc đó thẻ ở trạng thái Lỗi, hộp chỉ mở một lần, không mở lại mỗi lần chạm thử lại mà vẫn mất mạng thì hộp hiện lại, đó là phản hồi mong muốn). Hết chỗ: mở trước khi tải (kiểm dung lượng) hoặc khi bắt lỗi ghi; thẻ về "Chưa tải".

**VoiceOver (mỗi hàng một phần tử, thay `accessibilityState`):**
- Chưa tải: "<Tên chủ đề>. Chưa có trên máy, <MB> megabyte. Chạm hai lần để tải." (hint "Chạm hai lần để tải").
- Chuẩn bị / đang tải: "<Tên>. Đang tải, 42 phần trăm." dùng `.updatesFrequently`; value là "42 phần trăm" (`accessibilityValue`), cộng traits `.isButton` bỏ khi bận (`.notEnabled`). Công bố thông báo (`AccessibilityNotification.Announcement`) mỗi mốc 25/50/75% và khi xong ("<Tên>, đã sẵn sàng"), không đọc từng 1%.
- Lỗi: "<Tên>. Chưa tải được. Chạm hai lần để thử lại." Khi lỗi vừa xảy ra, announcement một lần.
- Ngoại tuyến: "<Tên>. Cần có mạng để tải."
- Hộp báo: `accessibilityElement(.contain)`, tiêu đề là header, focus vào tiêu đề khi mở, lớp phủ ẩn, đóng bằng gesture escape (`accessibilityAction(.escape)`).
Chip/hình/vòng đều `accessibilityHidden`; nhãn chữ do content-editor, dùng cùng khoá `String Catalog` với dòng hiển thị để khỏi lệch.

**Tương phản.** Chữ trạng thái `text_secondary` #4E4336 và `text_primary` trên `diep`/`giay`: ≥ 4.5:1 (đã dùng ở Trang chủ). Nhãn "Thử lại" `giay` trên `do_son`: ≥ 4.5:1. Icon chip `do_son` trên `giay` ≥ 3:1. Không dùng `la_tre` cho "đã tải" (xanh lá chỉ để báo đúng; "xong tải" chỉ tính là đúng ở triện thoáng qua). Mảnh vòng `gi_dong` trên `giay_lom_deep` ≥ 3:1 nên đọc được cả khi không thấy màu (có % bằng chữ).

**Cỡ chữ lớn.** Từ `accessibility1` Trang chủ đã dùng bản trail: giữ; chữ trạng thái xuống 2 dòng, thẻ MB xuống dòng ba nếu cần; vòng/chip không đổi cỡ; vùng chạm cả hàng ≥ 56/64 như cũ.

**Icon mới (nét/đặc 24 viewBox, `currentColor`, giống bộ `PaperIcon`):** `design/icons/download/icon-download.svg` (nên thêm `PaperIcon.download`), `icon-offline.svg` (`PaperIcon.offline`), `icon-storage-full.svg` (hết chỗ, dùng khi ở danh sách phụ huynh; v1 không bắt buộc). `retry` đã có. Hình lớn: `art-offline.svg`, `art-storage-full.svg` (giấy cắt, filter `paperE`).

**Chưa chắc / cần người khác:** (1) tự mở chủ đề khi tải xong là đề xuất; (2) chữ "Dành cho phụ huynh" và nút Mở Cài đặt cần pm xác nhận có qua cổng phụ huynh; (3) ngưỡng 25 MB do pm gợi ý, ios-dev đặt hằng; (4) chưa dựng artboard canvas; (5) `LessonRing` cần tham số màu mảnh đã xong để dùng gỉ đồng.


### Chữ content-editor (→ ios-dev)

Bản nháp AI (content-editor, 06/12), chờ người duyệt. Giọng khớp chữ có sẵn trong `Localizable.xcstrings` ("Try again" / "Thử lại"). Quy ước: `%d` là số nguyên; `%d MB` đọc "em-bê" dễ nhầm nên VoiceOver và TTS dùng "megabyte" (cột VoiceOver viết sẵn). Thẻ chỉ hiện nhãn ngắn; câu dài nằm ở hộp báo. Không có câu nào hứa thời gian hay đổ lỗi cho bé. Lời cho phụ huynh luôn gắn nhãn "Dành cho bố mẹ" để bé biết không phải việc của mình.

**Nhãn trên thẻ chủ đề (bé)**

| Khoá đề xuất | EN | VI | Dành cho |
| --- | --- | --- | --- |
| `topic.card.notDownloaded` | Tap to get it | Chạm để tải về | bé |
| `topic.card.downloading` | Getting it… %d%% | Đang tải… %d% | bé |
| `topic.card.ready` | Ready! | Sẵn sàng! | bé |
| `topic.card.error` | Try again | Thử lại | bé (nút) |
| `topic.card.offline` | Needs internet | Cần có mạng | bé |
| `topic.card.unavailable` | Not on this device | Chưa có trên máy | bé (không có nút tải) |
| `topic.card.size` | %d MB | %d MB | phụ huynh (dòng nhỏ dưới thẻ chưa tải) |

**Hộp báo (bé)**

| Khoá đề xuất | EN | VI | Dành cho |
| --- | --- | --- | --- |
| `topic.alert.done` | Your topic is ready. Let's learn! | Chủ đề của em đã sẵn sàng. Cùng học nào! | bé |
| `topic.alert.error.title` | Oops, that did not work | Chưa tải được rồi | bé |
| `topic.alert.error.body` | Let's try again. | Mình thử lại nhé. | bé |
| `topic.alert.offline.title` | No internet right now | Bây giờ chưa có mạng | bé |
| `topic.alert.offline.body` | Ask a grown-up to check the internet. | Em nhờ bố mẹ xem giúp mạng nhé. | bé (kèm lời nhờ người lớn) |
| `topic.alert.unavailable.body` | This topic is not on this device yet. | Chủ đề này chưa có trên máy. | bé |
| `topic.alert.verify.body` | The files are not right. Let's try again. | Tệp tải về chưa đúng. Mình thử lại nhé. | bé (lỗi sha sai; dùng chung nút "Thử lại") |

**Hộp báo và gợi ý cho phụ huynh**

| Khoá đề xuất | EN | VI | Dành cho |
| --- | --- | --- | --- |
| `topic.parent.label` | For parents | Dành cho bố mẹ | phụ huynh (nhãn nhỏ phía trên) |
| `topic.parent.storage.title` | Not enough space | Máy chưa đủ chỗ | phụ huynh |
| `topic.parent.storage.body` | This topic needs %d MB free. Please make some room. | Chủ đề này cần trống %d MB. Bố mẹ giúp em dọn bớt chỗ nhé. | phụ huynh |
| `topic.parent.storage.button` | OK | Đã hiểu | phụ huynh |
| `topic.parent.wifi.body` | This topic is big, about %d MB. Wi-Fi is a good choice. | Chủ đề này khá lớn, khoảng %d MB. Dùng Wi-Fi sẽ tiện hơn. | phụ huynh (chỉ khi lớn hơn ngưỡng; không chặn) |
| `topic.parent.wifi.continue` | Get it now | Tải luôn | phụ huynh (nút tiếp tục, dữ liệu di động vẫn được) |
| `topic.parent.wifi.later` | Not now | Để sau | phụ huynh |

**Nhãn VoiceOver (mỗi trạng thái một nhãn; `%@` là tên chủ đề, `%d` là số phần trăm hoặc megabyte)**

| Khoá đề xuất | EN | VI | Dành cho |
| --- | --- | --- | --- |
| `topic.a11y.notDownloaded` | %@. Not on this device yet. Double tap to get it. About %d megabytes. | %@. Chưa có trên máy. Chạm hai lần để tải về. Khoảng %d megabyte. | VoiceOver |
| `topic.a11y.downloading` | %@. Getting it, %d percent. | %@. Đang tải, %d phần trăm. | VoiceOver (cập nhật theo mốc, ví dụ mỗi 10 phần trăm, tránh đọc liên tục) |
| `topic.a11y.ready` | %@. Ready. Double tap to open. | %@. Sẵn sàng. Chạm hai lần để mở. | VoiceOver |
| `topic.a11y.error` | %@. Could not get it. Double tap to try again. | %@. Chưa tải được. Chạm hai lần để thử lại. | VoiceOver |
| `topic.a11y.offline` | %@. Needs internet. | %@. Cần có mạng. | VoiceOver |
| `topic.a11y.unavailable` | %@. Not on this device. | %@. Chưa có trên máy. | VoiceOver (không có hint "chạm để tải") |
| `topic.a11y.done.announce` | %@ is ready. | %@ đã sẵn sàng. | VoiceOver (announcement khi tải xong) |

Ghi chú cho ios-dev:
- Trong `.xcstrings`, ký tự phần trăm viết `%%`; VI `Đang tải… %d%` cần viết `%d%%` trong khoá thật.
- Trạng thái `unavailable` không có nút, không có hint tải; thẻ nên nhạt hơn nhưng nhãn vẫn đọc được (designer quyết).
- Câu VI cho TTS/VoiceOver không dùng ký hiệu: dùng "phần trăm" và "megabyte" ở nhãn a11y; nhãn thấy trên màn hình có thể dùng "%" và "MB".
- Số MB làm tròn lên số nguyên từ `download_bytes`.
- Tên mascot chưa dùng ở đây; nếu designer muốn bong bóng mascot, dùng lại `topic.alert.done` và `topic.alert.error.body` (đã viết giọng gần gũi).

### ios-dev xong phần code (→ tester) · 06/12

**Đã chạy (ios-dev):** `build-for-testing` (generic iOS Simulator, `-derivedDataPath build/DerivedData`) exit 0. Unit test trên iPhone 16 (3E0435D8…), một lượt, `-only-testing:ContentKitTests -only-testing:DesignSystemTests`: 81 test, 14 test mới `TopicDownloaderTests` đều qua; 1 test hỏng có từ trước, không do SK-124: `LessonCoversTests.builtPackMatchesTheDesignerScript` (so prefix sha ảnh bìa trong `content/.build/pack` với danh sách viết trước SK-120 đổi ảnh sang WebP; → tester cập nhật danh sách). Chạy app tay (tắt tiếng, `-SKContentBaseURL http://localhost:9`): thẻ "Tap to get it · 16 MB" + chip tải, chạm → thẻ "Oops, that did not work / Try again" + hộp ngoại tuyến. Ca tải thành công chưa chạy được ở phía ios-dev (lệnh mở server local bị chặn), tester chạy.

**Dung lượng `.app` Debug simulator** (`du -sh` / `du -sk` trên `apps/ios/build/DerivedData/Build/Products/Debug-iphonesimulator/ScienceKids.app`, cùng kiểu build `build-for-testing`): trước 657M (673.080 KB, gói phẳng 1aabbff1478e, `pack/` 574M) → sau **203M** (208.268 KB, `pack/` 84M). Trong 203M có 23 MB chỉ do `build-for-testing` nhúng (`Frameworks/` XCTest 16 MB, `PlugIns/ScienceKidsTests.xctest` 7 MB) và `ScienceKids.debug.dylib` 91 MB chỉ có ở Debug; bỏ phần test thì ~180M (≤ 200). Tester đo lại bằng `xcodebuild build` thường nếu cần số "sau" không có phần test.

**Lệnh cho tester (một lượt iPhone 16, tắt tiếng SK-113):**
1. Server: `cd content/.build/r2-dryrun && python3 -m http.server 8765` (cây `publish --out-dir` của SK-123).
2. Đặt URL, chọn một trong hai: (a) `Config/Local.xcconfig` thêm `SK_CONTENT_BASE_URL = http:/$()/localhost:8765` rồi build; (b) không sửa file: chạy tay `xcrun simctl launch booted vn.sciencekids.app -SKMuteAudio YES -SKContentBaseURL http://localhost:8765` (thêm `-SKResetDownloads YES` để kho trống; `-SKContentBaseURL none` = như URL trống). Không đặt `SK_CONTENT_PACK` khi kiểm tay.
3. UI test tự động: `TEST_RUNNER_SK124_SERVER=http://localhost:8765 xcodebuild test -project apps/ios/ScienceKids.xcodeproj -scheme ScienceKids -destination 'platform=iOS Simulator,id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -only-testing:ScienceKidsUITests/SK124DownloadUITests` (4 ca: chủ đề đóng sẵn mở được không cần server; không URL → "Not on this device", chạm không mở; server không tới được → thẻ lỗi + hộp ngoại tuyến, chủ đề đóng sẵn vẫn mở; tải `new-brain` 7,5 MB → xong không tự mở, chạm mở). Không đặt `TEST_RUNNER_SK124_SERVER` thì ca tải bị skip.
4. Unit: `-only-testing:ContentKitTests/TopicDownloaderTests` (sha sai, nửa chừng không lộ, resume chỉ tải phần thiếu, cập nhật version hỏng giữa chừng giữ bản cũ, hết chỗ, chỉ GET, manifest có điều kiện).
5. Bộ UI thu hẹp Trang chủ/chủ đề: `OnboardingUITests`, `SK047FlowUITests`, `SK112HomeIPadUITests` (nếu có lượt iPad), một test bài chủ đề không đóng sẵn (ví dụ `SK095PlantsUITests`) để xác nhận env `SK_CONTENT_PACK` = `remote/` hoạt động.
6. Ca tay theo tiêu chí: rớt mạng (Ctrl-C server lúc đang %, thẻ lỗi; bật lại, chạm thử lại; log `download … N of M file(s) on the device`, category `download`: số file đã có > 0); sha sai (sửa một byte một asset trong `r2-dryrun/assets/` thuộc chủ đề đang thử; chủ đề đó lỗi, chủ đề khác tải được; nhớ trả lại byte); offline (tắt server, và một lần `-SKContentBaseURL none`).
Log: `xcrun simctl spawn booted log stream --predicate 'subsystem == "vn.sciencekids.app" && category IN {"download","content"}'`.

**Còn chưa chắc:** (1) chưa thấy chạy thật đường tải thành công trên simulator (unit test có, UI test có nhưng chưa chạy); (2) hộp báo trên iPad chưa xem; (3) ATS: key thêm vào Info.plist đã build bằng PlistBuddy chỉ ở Debug, đã kiểm `NSAllowsLocalNetworking = true` trong bản Debug, chưa kiểm bản Release không có key (script in note và thoát).

ios-dev sửa archived (→ tester): manifest không có cờ `archived` (`PackManifest.TopicEntry` chỉ có id/slug/order/…; content-cli vẫn đưa chủ đề archived SK-062 vào manifest), nên chọn lọc theo danh mục syllabus: khi có syllabus, `Journey.topics` không nối chủ đề từ xa nào nữa (chủ đề syllabus liệt kê đã giữ ô của nó qua `topic_id` → thẻ tải đúng chỗ; chủ đề không liệt kê = archived hoặc chưa phát hành, bỏ). Không có syllabus (`nil`) thì giữ hành vi cũ (nối sau thư viện theo `order`) vì không có gì để đối chiếu. File: `apps/ios/Packages/SKKit/Sources/ContentKit/Journey.swift`, `apps/ios/Packages/SKKit/Tests/ContentKitTests/TopicDownloaderTests.swift` (test mới `archivedRemoteTopicOutsideSyllabusIsLeftOut`, `remoteTopicInSyllabusKeepsItsSlot`; đổi tên `remoteTopicOutsideSyllabusStaysOnJourney` → `remoteTopicWithoutSyllabusIsOnJourney`). Chưa build/test (máy thiếu RAM); tester chạy trong lượt gộp `-only-testing:ContentKitTests/TopicDownloaderTests` + `ContentKitTests/JourneyTests`. Đề xuất → dev: content-cli bỏ chủ đề `archived: true` khỏi manifest (hoặc thêm cờ `archived`) để gói khỏi mang chủ đề chết.

## Câu hỏi còn mở

### Tester, lượt 13 (07/12) → ios-dev · KHÔNG ĐẠT, chưa commit

Một lượt, iPhone 16 (3E0435D8), tắt tiếng, server tĩnh `python3 -m http.server 8765` phục vụ `content/.build/pack-split/remote` (chạy được, không bị chặn quyền). Build-for-testing xanh.

Đạt: ContentKitTests 83 test, chỉ `LessonCoversTests` đỏ (nợ SK-120, file không đổi, đọc `content/.build/pack`, không liên quan SK-124); `TopicDownloaderTests` xanh gồm `archivedRemoteTopicOutsideSyllabusIsLeftOut`, `remoteTopicInSyllabusKeepsItsSlot`, `cutDownloadShowsNothingThenResumes`; `SK124DownloadUITests` `testBundledTopicOpensWithoutServer` và `testDownloadThenOpen` (tải thật từ server local, ra thẻ sẵn sàng, chạm lần hai mở được); bộ thu hẹp xanh: `LessonUITests.testGoldenPathAllRight` (Discoverer), `SK071PackPlayThroughUITests.testOneExplorerLessonPerTopicPlaysThrough` (Explorer), `SK102ScientistTopic1UITests.testLesson2WithExperimentToReward` (Scientist), `SK116ArrangeLabelsUITests` quét 3 nhóm.

**Lỗi 1 (lỗi) · `ScienceKidsTests/OnboardingTests.swift` (`BundledContentTests`) đỏ 3 test do SK-124 đổi bundle còn 4 chủ đề**: `packIsWhatTheUITestsRead` (dòng 351: `embedded.contentVersion` cd3486848d32 ≠ `content/.build/pack` 1aabbff1478e), `packLessonsTakeTheirSlots` (dòng 435–456: chủ đề Discoverer #3–#10 "not in the pack", đếm 10 ≠ 67, `new-solar-system` nil…), `lessonPlaceOnTheJourney` (dòng 473: `rocks-and-soils` nil). Test giả định bundle = cả gói. Mong đợi: sửa test đọc `pack-split/remote` (hoặc chỉ kiểm 4 chủ đề đóng sẵn) rồi xanh. Log: `unit.log` lượt này.

**Lỗi 2 (lỗi test) · `SK124DownloadUITests.testWithoutBaseURLTopicIsNotOnDevice`, dòng 55: "no stop new-brain on Home"**. Thẻ `.unavailable` bị `.accessibilityRemoveTraits(.isButton)` (`JourneyMap.swift` ~dòng 337) nên `app.buttons["home.topic.new-brain"]` không tìm ra. Sửa test truy vấn `app.descendants(matching: .any)["home.topic.<key>"]` (hoặc `otherElements`), hoặc giữ trait nếu designer muốn VoiceOver đọc là nút. Cần chạy lại để xác nhận.

**Lỗi 3 (lỗi test) · `testUnreachableServerShowsOfflineNotice`, dòng 81: "stop new-earth-surface not on screen"**. Phần chính của ca đã qua tới dòng 80 (hộp offline hiện, đóng được, thẻ báo "Chưa tải được", chủ đề không mở); chỗ hỏng là helper `stop()` chỉ `swipeUp()`, sau khi đã cuộn xuống thẻ `new-brain` thì thẻ Discoverer #1 ở trên không bao giờ hiện. Cần `swipeDown()` khi thẻ ở phía trên.

Chưa có ca UI cho "rớt mạng giữa chừng rồi tải tiếp" và "sha sai": chỉ được unit test (`cutDownloadShowsNothingThenResumes`, test sha) che; ticket đòi UI-level (dừng server giữa lúc tải; sửa 1 byte asset trong thư mục phục vụ). Đề xuất ios-dev thêm hoặc pm chấp nhận unit.

Dung lượng `.app` build thường simulator (tổng byte file): Debug 176,4 MB (168,2 MiB), Release 135,3 MB (129,1 MiB), cả hai ≤ 200 MB. Swap free xuống 410 MB một lúc giữa bộ SK116 Scientist rồi hồi lại (1,3 GB).

### ios-dev, vòng 2 (07/12) → tester

Sửa 3 lỗi lượt 13 (quyết định ở "Quyết định đã ghi", mục 07/12). File: `apps/ios/ScienceKidsTests/OnboardingTests.swift` (`BundledContentTests`: helper `repoBuild`, `remoteRoot`, `fullContent`, `bundleTopicSlugs`; sửa `packIsWhatTheUITestsRead`, `packLessonsTakeTheirSlots`, `lessonPlaceOnTheJourney`; thêm `bundleHasTheConfiguredTopicsAndTheRestToDownload`), `apps/ios/ScienceKids/Home/JourneyMap.swift` (thẻ `.unavailable` giữ trait nút), `apps/ios/ScienceKidsUITests/SK124DownloadUITests.swift` (`stop()` cuộn hai chiều).

Đã chạy (iPhone 16 3E0435D8, tắt tiếng, swap trống ~800 MB): `build-for-testing` xanh; `test-without-building` `-only-testing:ScienceKidsTests/BundledContentTests` 11/11 xanh; `SK124DownloadUITests/testWithoutBaseURLTopicIsNotOnDevice` xanh (10,1 s), `testUnreachableServerShowsOfflineNotice` xanh (15,4 s). Chưa chạy lại: `testDownloadThenOpen` (cần server; `stop()` đổi nên tester chạy lại cả lớp SK124 với server), các bộ khác.


## Kết quả tester vòng 2 (07/12, iPhone 16, tắt tiếng SK-113)
- ScienceKidsTests: 108/108 xanh (gồm `bundleHasTheConfiguredTopicsAndTheRestToDownload`, `packIsWhatTheUITestsRead`, `packLessonsTakeTheirSlots`).
- SK124DownloadUITests: 4/4 xanh với server tĩnh 8765 phục vụ `content/.build/pack-split/remote`.
- ContentKitTests: 83 test, chỉ `LessonCoversTests.builtPackMatchesTheDesignerScript` đỏ (nợ SK-120 có từ trước).
- Review: `packIsWhatTheUITestsRead` bỏ so version với `content/.build/pack` là hợp lý (bundle nay là pack-split/bundle, version khác do mã hoá lại media); vẫn so version bundle = remote, cùng tập chủ đề, và chữ bài mẫu với cả `pack-split/remote` lẫn `pack`. Không bị làm yếu vô nghĩa.
- Nợ: ca rớt mạng giữa chừng/sha sai chỉ có unit test, không có UI test (quyết định điều phối).
