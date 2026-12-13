# SK-171 · Chuẩn bị bản Release lên máy thật và TestFlight, phần không cần Duy (tách từ SK-020)

Trạng thái: done (13/12, phần agent; commit `8b76928`; khoá mã hoá và cài máy thật chờ Duy, `cho-duy.md` 2a, 2b) · Ngày: 2026-12-13 · Phụ trách: ios-dev · Tester: tester
Nguồn: [SK-020](SK-020-ios-device-install.md) mục B3, B4; `docs/autopilot.md` P4 dòng 27; `docs/cho-duy.md` mục 1, 2; `docs/ios-test-build.md` mốc 2; technical-plan.md B7.3 (TestFlight), B12 (App Privacy), B13 (không SDK bên thứ ba); `apps/ios/README.md` mục "Bản thử lên máy thật (tạm, trước SK-020)", "Đổi bundle id, version, team"; SK-113 (cờ tắt tiếng DEBUG), SK-124 (ATS localhost chỉ Debug, `SK_CONTENT_BASE_URL`), SK-094 (cờ `-SKOpenCredits`)

## Mục tiêu
ios-dev làm sẵn mọi phần kỹ thuật để khi Duy chọn cách cài (Apple ID miễn phí hay Developer Program) thì Duy chỉ cần điền Team ID và chạy một lệnh là có bản cài lên iPhone/iPad thật, không phải chờ team làm thêm.

## Phạm vi
ios-dev, chỉ trong `apps/ios/`:
1. **Script `apps/ios/scripts/archive.sh`**: `xcodebuild archive` (Release, `generic/platform=iOS`) rồi `-exportArchive`.
   - Cờ `--method development | release-testing | app-store-connect` (trong `ExportOptions` dùng tên `method` của Xcode đang cài: Xcode 15.3+ là `debugging`, `release-testing`, `app-store-connect`; ios-dev kiểm bằng `xcodebuild -help` và ghi vào Quyết định) chọn một `ExportOptions` trong `apps/ios/Config/ExportOptions-<method>.plist`. Ký tự động; `destination` luôn là `export`, **không** có đường upload.
   - Cờ `--unsigned`: chỉ archive với `CODE_SIGNING_ALLOWED=NO`, bỏ bước export (để agent kiểm trên máy không có profile).
   - Cờ `--pack bundle | flat`: `bundle` (mặc định) nhúng gói `bundle/` như bản phát hành; `flat` nhúng gói phẳng đủ 34 chủ đề qua `SK_CONTENT_PACK_DIR` để Duy thử trên máy thật khi R2 chưa có (`cho-duy.md` 1c). In kích thước `.app` cuối lượt.
   - Cờ `--dry-run`: in các lệnh sẽ chạy, không chạy.
   - Không thêm `-allowProvisioningUpdates` mặc định; chỉ khi cờ `--allow-provisioning` (Duy tự bật, vì lệnh này đăng ký bundle id, thiết bị lên tài khoản Apple).
   - Đầu ra vào `apps/ios/build/archive/` (gitignore).
2. **Số build tự tăng**: `archive.sh` truyền `CURRENT_PROJECT_VERSION = $(git rev-list --count HEAD)`; `Base.xcconfig` giữ giá trị mặc định cho Debug. `MARKETING_VERSION` giữ `0.4.0`.
3. **`Info.plist`**: thêm `ITSAppUsesNonExemptEncryption = NO` (app chỉ dùng HTTPS của hệ điều hành).
4. **Release sạch cờ DEBUG**: xác nhận `-SKMuteAudio`/`SK_MUTE_AUDIO`, `-SKOpenCredits`, các cờ UI test khác và `NSAllowsLocalNetworking` chỉ có ở Debug. Thiếu chỗ nào thì sửa bằng `#if DEBUG`.
5. **`PrivacyInfo.xcprivacy` rà lại**: quét mã `apps/ios` (gồm `SKKit`) tìm API cần khai lý do (UserDefaults / `@AppStorage`, ngày sửa file, thời gian khởi động, dung lượng ổ, bàn phím). Có thì thêm mục với mã lý do đúng; ghi danh sách quét vào chú thích đầu file như SK-124.
6. **Team ID**: dùng tiếp `Config/Local.xcconfig` (đã gitignore, có `Local.xcconfig.example`); không tạo `Signing.xcconfig` mới (xem Quyết định 1). `Local.xcconfig.example` ghi thêm dòng mẫu cho `SK_CONTENT_BASE_URL`.
7. **README `apps/ios`**: thay mục "Bản thử lên máy thật (tạm, trước SK-020)" bằng mục "Lên máy thật và TestFlight (SK-171)" gồm hai đường:
   - Apple ID miễn phí: thêm Apple ID vào Xcode, Personal Team, điền `Local.xcconfig`, `archive.sh --method development --pack flat`, cài bằng `xcrun devicectl`, tin cậy developer trên máy, hết hạn sau 7 ngày, tối đa 3 máy, cách gia hạn (chạy lại lệnh).
   - Developer Program: tạo app trên App Store Connect, `archive.sh --method app-store-connect`, upload bằng Xcode Organizer hoặc Transporter (Duy tự bấm), thêm tester nội bộ. Ghi rõ team không upload.
   - Bước kiểm trên máy thật cho Duy: nút gạt im lặng (SK-020 tiêu chí 5), icon Dark/Tinted, màn khởi động iPad.

## Ngoài phạm vi
- Chọn cách cài, bundle id, tên hiển thị, tài khoản Apple, chứng chỉ, upload, App Store Connect: Duy (`cho-duy.md` mục 1, 2; SK-020 còn giữ các tiêu chí này).
- Kids Category, App Privacy trên store, nộp review.
- Upload gói lên R2 (`cho-duy.md` 1c).
- Bản Android.

## Tiêu chí nghiệm thu
- [x] `apps/ios/scripts/archive.sh --dry-run --method development` và `--method app-store-connect` in đúng lệnh archive + export, exit 0; không có `-allowProvisioningUpdates` khi không truyền `--allow-provisioning` (tester `grep` đầu ra).
- [x] `apps/ios/scripts/archive.sh --unsigned --pack bundle` chạy thật trên máy agent ra `apps/ios/build/archive/ScienceKids.xcarchive`, exit 0; dán log rút gọn và `CFBundleVersion` trong `Info.plist` của archive bằng `git rev-list --count HEAD` lúc chạy. Lặp với `--pack flat`: ghi kích thước `.app` hai bản.
- [x] Ba file `apps/ios/Config/ExportOptions-*.plist` qua `plutil -lint`; mỗi file `destination = export`, không có `teamID` cứng, không khoá `upload`.
- [ ] `Info.plist` của archive có `ITSAppUsesNonExemptEncryption = false`; Release không có `NSAllowsLocalNetworking` (`plutil -p`).
- [x] `strings` trên binary Release trong archive không có `SKMuteAudio`, `SK_MUTE_AUDIO`, `SKOpenCredits` (hoặc ios-dev ghi lý do nếu chuỗi còn vì không ảnh hưởng hành vi, tester đồng ý).
- [x] `PrivacyInfo.xcprivacy` qua `plutil -lint`; ticket có bảng quét: API, file:dòng, mục khai (hoặc "không dùng"). Mỗi lần dùng UserDefaults/`@AppStorage` tìm được đều có mục `NSPrivacyAccessedAPICategoryUserDefaults` với mã lý do.
- [ ] Một lượt iPhone 16 tắt tiếng (SK-113): `InfoPlistTests` xanh (thêm ca `ITSAppUsesNonExemptEncryption`) và build Debug không đổi hành vi (`LessonUITests` hoặc một UI test luồng bài, ghi số).
- [x] `git grep -n QR744Y44FV -- apps/` 0 dòng; `git status` không có `Local.xcconfig`, `.xcarchive`, `.ipa`, `build/`.
- [x] README có mục mới đủ hai đường cài và bước kiểm trên máy thật; mục "tạm, trước SK-020" đã thay.
- [x] Bundle id không đổi, vẫn ở một dòng `SK_BUNDLE_ID` (`grep` như SK-005).
- [ ] *(Duy, không chặn đóng ticket; theo dõi ở SK-020)* Duy chạy `archive.sh --method development --pack flat` có Team ID, cài lên máy, chơi trọn một bài có tiếng.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở

**Phụ thuộc**
- Không có ticket chặn. Không chạy cùng lúc với `content-cli build`/`tts` (dùng chung máy, chung gói).
- `--pack flat` cần gói phẳng hiện hành ở `content/.build/` (gói `437d8ccc7dab` của SK-170); thiếu thì ios-dev ghi vào Thảo luận `→ dev`, không tự build gói.

**Quyết định đã ghi**
1. (pm, 13/12) Dùng `Config/Local.xcconfig` có sẵn cho Team ID thay vì tạo `Signing.xcconfig` như SK-020 viết ngày 28/10: file này đã gitignore, đã có mẫu, README đã chỉ tới. SK-020 cập nhật theo.
2. (pm, 13/12) Tách phần kỹ thuật khỏi SK-020 để team làm trước trong chế độ tự chạy; SK-020 chỉ còn các tiêu chí cần Duy (cách cài, bundle id, máy thật, TestFlight).
3. (pm, 13/12) Có `--pack flat` vì khi R2 chưa có, bản Release chỉ nhúng 4 chủ đề; Duy thử máy thật cần đủ 34 chủ đề.
4. (pm, 13/12) Script không có đường upload; upload luôn do Duy bấm (luật "Phải hỏi Duy": Apple, App Store Connect).
5. (ios-dev, 13/12) Tên `method` theo `xcodebuild -help` của Xcode 16.3 trên máy: `app-store-connect, release-testing, enterprise, debugging, …` (`development`, `ad-hoc`, `app-store` là tên cũ, deprecated). Cờ script giữ `development` cho dễ đọc, file `ExportOptions-development.plist` ghi `method = debugging`.
6. (ios-dev, 13/12) **Không** thêm `ITSAppUsesNonExemptEncryption` vào `Info.plist` (khác phạm vi mục 3): đây là khai báo tuân thủ xuất khẩu, thuộc pháp lý, phiên chính chuyển cho Duy (xem Câu hỏi còn mở). `InfoPlistTests.exportComplianceLeftToDuy` khẳng định khoá chưa có; Duy chốt thì thêm khoá và lật test này. Tiêu chí 4 và 7 phần `ITSAppUsesNonExemptEncryption` vì vậy chờ Duy.
7. (ios-dev, 13/12) Thêm cờ `--skip-export` (archive có ký, không ra `.ipa`): Personal Team (Apple ID miễn phí) không export được `.ipa` ổn định; đường 1 trong README cài thẳng `Products/Applications/ScienceKids.app` của archive bằng `xcrun devicectl`. Đường Developer Program vẫn export `.ipa`.
8. (ios-dev, 13/12) Một đường archive duy nhất `build/archive/ScienceKids.xcarchive`: chạy `--pack flat` sau `--pack bundle` thì ghi đè (đơn giản, Duy chỉ cài một bản một lúc). DerivedData riêng `build/archive/DerivedData` để không đụng DerivedData của test.
9. (ios-dev, 13/12) Team ID chỉ đọc từ `Config/Local.xcconfig` (dòng `DEVELOPMENT_TEAM` không comment); script chỉ in `team=set|none`. Thiếu team mà không `--unsigned` thì dừng (exit 1), `--dry-run` chỉ cảnh báo. Thiếu gói nội dung cũng vậy.
10. (ios-dev, 13/12) PrivacyInfo: thêm `NSPrivacyAccessedAPICategorySystemBootTime` lý do `35F9.1` vì `ProcessInfo.systemUptime` đang dùng ở cổng chạm của bước Chơi (thiếu từ SK-071/SK-089, chú thích cũ ghi "không boot time" là sai). Đây là mục kỹ thuật bắt buộc; không đổi `NSPrivacyCollectedDataTypes`.
11. (ios-dev, 13/12) Hai chuỗi log `-SKOpenTopic …: no such topic`, `-SKUnwrittenTopics …: no such syllabus topic` còn trong binary Release: chỉ chạy khi các tuỳ chọn DEBUG khác rỗng (`LaunchOptions` đọc cờ trong `#if DEBUG`, Release luôn rỗng), không đổi hành vi; để nguyên, tester xác nhận. `XCTestConfigurationFilePath` trong binary là của thư viện `xctest-dynamic-overlay` (phụ thuộc của supabase-swift), không phải mã app.

**Câu hỏi còn mở**
- **→ Duy: `ITSAppUsesNonExemptEncryption` (tuân thủ xuất khẩu).** Gợi ý: `NO` (`false`). Lý do: app chỉ dùng mã hoá có sẵn của hệ điều hành qua HTTPS (`URLSession` tới Supabase và kho nội dung); `swift-crypto` trong cây phụ thuộc của supabase-swift chỉ dùng cho xác thực/băm (sha256 kiểm gói), không mã hoá dữ liệu riêng. Theo hướng dẫn của Apple, dùng mã hoá chỉ ở dạng miễn trừ (HTTPS hệ thống, xác thực) thì khai `NO` và không cần tài liệu xuất khẩu; không có khoá này App Store Connect sẽ hỏi lại mỗi lần upload. Duy chốt thì ios-dev thêm khoá vào `Info.plist` và lật `InfoPlistTests.exportComplianceLeftToDuy`.
- **→ Duy: Supabase của bản cài máy thật.** Archive lấy `SK_SUPABASE_URL`, `SK_SUPABASE_PUBLISHABLE_KEY` từ `Config/Local.xcconfig` của máy chạy (hiện là project đang cấu hình trên máy này). Bản Duy cài sẽ đồng bộ tiến độ (tên con, kết quả bài) lên project đó; Duy xác nhận dùng staging cho bản thử, hoặc để trống để chạy không đồng bộ.
- Câu của Duy về cách cài, bundle id, cá nhân hay tổ chức vẫn ở `cho-duy.md` mục 1, 2.

## Thảo luận
- → ios-dev: nếu `xcodebuild archive` với `CODE_SIGNING_ALLOWED=NO` không ra archive hợp lệ vì target `SKKit` hay script nhúng gói, ghi lại cách thay và để tester đồng ý trước khi đổi tiêu chí.
- → tester: kiểm tiêu chí theo thứ tự trên; lượt simulator duy nhất chạy sau khi archive xong (archive không dùng simulator).

### ios-dev (13/12)
Đã làm (chỉ `apps/ios`, không commit):
- `apps/ios/scripts/archive.sh` (mới, chmod +x): cờ `--method development|release-testing|app-store-connect`, `--pack bundle|flat`, `--unsigned`, `--skip-export`, `--allow-provisioning`, `--dry-run`. Archive Release `generic/platform=iOS`, `CURRENT_PROJECT_VERSION=$(git rev-list --count HEAD)`, `SK_CONTENT_PACK_DIR` theo `--pack` (`bundle` = `content/.build/pack-split/bundle`, `flat` = `content/.build/pack`, gói `437d8ccc7dab`, 34 chủ đề); đầu ra `apps/ios/build/archive/` (đã gitignore qua `apps/ios/.gitignore` `build/`). Không upload, không `-allowProvisioningUpdates` trừ khi có cờ.
- `apps/ios/Config/ExportOptions-{development,release-testing,app-store-connect}.plist` (mới): `method` = `debugging` / `release-testing` / `app-store-connect`, `destination = export`, `signingStyle = automatic`, không `teamID`. `app-store-connect` thêm `manageAppVersionAndBuildNumber = false` (số build do script), `uploadSymbols = true` (chỉ có tác dụng khi Duy upload).
- `PrivacyInfo.xcprivacy`: thêm SystemBootTime `35F9.1`, chú thích đầu file ghi bảng quét. `Info.plist` không đổi (Quyết định 6).
- `Config/Base.xcconfig`: chỉ chú thích (`CURRENT_PROJECT_VERSION = 2` cho Debug/test). `Local.xcconfig.example` đã có dòng mẫu `SK_CONTENT_BASE_URL` (SK-124), không cần thêm.
- `README.md`: mục "Bản thử lên máy thật (tạm, trước SK-020)" thay bằng "Lên máy thật và TestFlight (SK-171)": bảng cờ, đường 1 Apple ID miễn phí, đường 2 Developer Program (Duy upload), bước kiểm trên máy thật.
- `ScienceKidsTests/InfoPlistTests.swift`: thêm `privacyManifestDeclaresRequiredReasonAPIs`, `exportComplianceLeftToDuy`.

Bảng quét API cần khai lý do (`ScienceKids/`, `Packages/SKKit/Sources/`, nguồn supabase-swift và phụ thuộc trong `build/DerivedData/SourcePackages/checkouts`):

| API | File:dòng | Mục khai |
| --- | --- | --- |
| Dung lượng ổ: `volumeAvailableCapacityForImportantUsage` | `Packages/SKKit/Sources/ContentKit/TopicDownloader.swift:118` | `NSPrivacyAccessedAPICategoryDiskSpace` · `E174.1` (có từ SK-124) |
| Thời gian khởi động: `ProcessInfo.systemUptime` | `Packages/SKKit/Sources/LessonPlayer/Views/SortStep.swift:108`, `OneBasketSortStep.swift:146` | `NSPrivacyAccessedAPICategorySystemBootTime` · `35F9.1` (**mới**) |
| UserDefaults / `@AppStorage` | không dùng (cờ đọc `ProcessInfo.arguments`; hồ sơ, tiến độ là file trong Application Support) | không khai |
| Mốc thời gian file (`creationDate`, `modificationDate`, `attributesOfItem`) | không dùng (`ContentStore.swift:210` chỉ ghi chú tránh nó; kích thước đọc bằng `fileSize`) | không khai |
| Bàn phím (`activeInputModes`) | không dùng | không khai |
| `mach_absolute_time`, `CACurrentMediaTime` | không dùng | không khai |
| supabase-swift, swift-clocks, swift-concurrency-extras, xctest-dynamic-overlay, swift-http-types, swift-asn1, swift-atomics, opentelemetry-swift-core | grep nguồn (trừ test): không gọi API nào ở trên | swift-crypto tự có `PrivacyInfo.xcprivacy` (nằm trong `.app/swift-crypto_Crypto.bundle`) |

Kết quả chạy thật trên máy agent (Xcode 16.3):
- `--dry-run --method development` và `--method app-store-connect`: exit 0, in `xcodebuild archive … CURRENT_PROJECT_VERSION=156 SK_CONTENT_PACK_DIR=…/pack-split/bundle` rồi `xcodebuild -exportArchive … -exportOptionsPlist …/ExportOptions-<method>.plist`; `grep -c allowProvisioning` = 0. Có `--allow-provisioning` thì 2 dòng (archive + export). `--method foo` → exit 2.
- `--unsigned --pack bundle`: `** ARCHIVE SUCCEEDED **`, exit 0, 1 phút 20 giây; `note: Content pack embedded from …/pack-split/bundle (6514 files)`; `CFBundleVersion: 156` = `git rev-list --count HEAD` (156); **`.app` 98 MB** (gói 84 MB). Log `apps/ios/build/sk171-archive-bundle.log`.
- `--unsigned --pack flat`: `** ARCHIVE SUCCEEDED **`, exit 0, 1 phút 21 giây; `Content pack embedded from …/content/.build/pack (54685 files)`; **`.app` 588 MB** (gói 574 MB). Log `apps/ios/build/sk171-archive-flat.log`. Sau đó chạy lại `--pack bundle` để archive trên đĩa là bản bundle với PrivacyInfo mới.
- Archive (bản bundle cuối): `plutil -p Info.plist` không có `NSAllowsLocalNetworking`, không có `ITSAppUsesNonExemptEncryption` (Quyết định 6); bundle id `vn.sciencekids.app`, `0.4.0`. `strings -a ScienceKids`: `SKMuteAudio` 0, `SK_MUTE_AUDIO` 0, `SKOpenCredits` 0 (cũng 0: `SKGallery`, `SKHangAudio`, `SK_CONTENT_PACK`, `SKPlayProbe`, `SKNoPlayHint`, `SKOpenAtPlay`; còn 2 chuỗi log, Quyết định 11). PrivacyInfo trong `.app` có DiskSpace và SystemBootTime.
- `plutil -lint`: 3 `ExportOptions-*.plist` OK, `PrivacyInfo.xcprivacy` OK.
- iPhone 16 (3E0435D8), boot một lần, VOLUME_DOWN ×20, `TEST_RUNNER_SK_MUTE_AUDIO=1`, `-only-testing:ScienceKidsTests/InfoPlistTests`: **16/16 pass**, `** TEST SUCCEEDED **` (log `apps/ios/build/sk171-unit.log`). Không chạy UI test (để tester). Simulator đã shutdown.
- `git grep -n QR744Y44FV -- apps/` 0 dòng; file mới không chứa Team ID. Lưu ý: log archive trong `apps/ios/build/` (gitignore) có Team ID do xcodebuild in môi trường; không commit `build/`.
- Bundle id: vẫn một dòng `SK_BUNDLE_ID = vn.sciencekids.app` ở `Config/Base.xcconfig:8`.

Chưa kiểm (cần Duy): archive có ký và export `.ipa` (cần Team ID, profile), cài lên máy thật, Personal Team export (vì vậy có `--skip-export`).

Lệnh cho tester (thứ tự tiêu chí; từ `apps/ios`, không chạy `content-cli build`/`tts` cùng lúc):
```sh
scripts/archive.sh --dry-run --method development; echo $?
scripts/archive.sh --dry-run --method app-store-connect; echo $?
scripts/archive.sh --dry-run --method development | grep -c allowProvisioningUpdates          # 0
scripts/archive.sh --dry-run --method app-store-connect --allow-provisioning | grep -c allowProvisioningUpdates   # 2
scripts/archive.sh --unsigned --pack flat; echo $?                                             # ghi app size
scripts/archive.sh --unsigned --pack bundle; echo $?                                           # ghi app size, chạy sau cùng
git rev-list --count HEAD
A=build/archive/ScienceKids.xcarchive/Products/Applications/ScienceKids.app
/usr/libexec/PlistBuddy -c 'Print :CFBundleVersion' $A/Info.plist
plutil -p $A/Info.plist | grep -E 'NSAllowsLocalNetworking|ITSAppUses'                          # 0 dòng (ITSApp chờ Duy)
for s in SKMuteAudio SK_MUTE_AUDIO SKOpenCredits; do echo "$s $(strings -a $A/ScienceKids | grep -c $s)"; done
plutil -lint Config/ExportOptions-*.plist ScienceKids/Resources/PrivacyInfo.xcprivacy
plutil -p Config/ExportOptions-*.plist | grep -E 'destination|teamID|method'
plutil -p $A/PrivacyInfo.xcprivacy | grep AccessedAPIType\"
git grep -n QR744Y44FV -- apps/ | wc -l                                                        # 0
git status --short | grep -E 'Local.xcconfig|xcarchive|\.ipa|build/'                           # 0 dòng
grep -rn 'SK_BUNDLE_ID = ' Config project.yml
# Một lượt iPhone 16 (3E0435D8-0B03-460B-B11D-6C953E81D0EA), tắt tiếng, VOLUME_DOWN ×20 sau boot:
TEST_RUNNER_SK_MUTE_AUDIO=1 xcodebuild test -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/DerivedData \
  -only-testing:ScienceKidsTests/InfoPlistTests -only-testing:ScienceKidsUITests/LessonUITests
xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA
```


### tester vòng 1 (13/12)
Kết luận: **PASS** (phần kiểm được). Không có lỗi chặn, không có lỗi; 3 góp ý nhẹ. Không có xcodebuild/content-cli khác chạy trước lượt; không ký, không upload, không `-allowProvisioningUpdates`. iPhone 16 (3E0435D8) boot một lần, `TEST_RUNNER_SK_MUTE_AUDIO=1`, đã `simctl shutdown` (0 máy Booted). Không chạy VOLUME_DOWN ×20 (phiên tester không có tool điều khiển simulator; test tắt tiếng bằng env SK-113).

Số liệu thật:
- `archive.sh --dry-run` development và app-store-connect: exit 0, đúng 1 lệnh archive + 1 lệnh export; `grep -c allowProvisioningUpdates` = 0; thêm `--allow-provisioning` = 2.
- `--unsigned --pack flat`: exit 0, `ARCHIVE SUCCEEDED`, 54685 file, CFBundleVersion 156, `.app` 588M. `--unsigned --pack bundle`: exit 0, `ARCHIVE SUCCEEDED`, 6514 file, CFBundleVersion 156 = `git rev-list --count HEAD` (156), `.app` 98M.
- `plutil -lint`: 3 ExportOptions + PrivacyInfo OK; mỗi ExportOptions `destination = export`, không `teamID`; chỉ `uploadSymbols` ở app-store-connect (không có khoá `upload`).
- Info.plist archive: không `NSAllowsLocalNetworking`, không `ITSAppUsesNonExemptEncryption` (đúng Quyết định 6, chờ Duy). PrivacyInfo trong `.app`: DiskSpace + SystemBootTime (35F9.1).
- `strings -a`: SKMuteAudio 0, SK_MUTE_AUDIO 0, SKOpenCredits 0, SKGallery 0; còn đúng 2 chuỗi log `-SKOpenTopic %{public}s: no such topic`, `-SKUnwrittenTopics %{public}s: no such syllabus topic`.
- Quét độc lập `ScienceKids/`, `Packages/SKKit/Sources`: UserDefaults/@AppStorage 0, file timestamp 0, mach_absolute_time/CACurrentMediaTime 0, activeInputModes 0; `systemUptime` đúng 2 chỗ (SortStep.swift:108, OneBasketSortStep.swift:146), disk space đúng 1 (TopicDownloader.swift:118). Khớp bảng quét.
- `git grep QR744Y44FV -- apps/` = 0; không file mới/sửa nào trong apps/ chứa Team ID; `git status` không có Local.xcconfig/.xcarchive/.ipa/build/. `SK_BUNDLE_ID` vẫn một dòng `Config/Base.xcconfig:8`.
- iPhone 16, một lượt: `InfoPlistTests` 16/16 pass (gồm `privacyManifestDeclaresRequiredReasonAPIs`, `exportComplianceLeftToDuy`); `LessonUITests` 9 chạy, 2 skip có sẵn, 0 fail (681 giây); `** TEST SUCCEEDED **`.

Review `archive.sh`: dùng `"${...}"` đúng chỗ; `${provisioning}`/`${signing}` để trần có chủ đích (một từ hoặc rỗng); không có lệnh upload/altool/transporter; `--allow-provisioning` chỉ thêm khi truyền; thiếu team thì dừng (dry-run chỉ cảnh báo); team không in ra.

Tiêu chí phụ thuộc Duy: `ITSAppUsesNonExemptEncryption` (tiêu chí 4 một nửa, tiêu chí 7 một ca) và chạy máy thật có Team ID: **chờ Duy**, không tính FAIL. Quyết định 6 (không tự thêm khoá pháp lý) tester đồng ý.

Góp ý (không chặn):
1. `archive.sh:1,29`: shebang `#!/bin/sh` chỉ có `set -eu`, không `pipefail` (POSIX sh không đảm bảo có). Hiện chỉ có pipe vô hại ở `usage` và `sed|tail` lấy team; chấp nhận được, nhưng nếu thêm pipe quan trọng thì đổi sang bash.
2. `archive.sh:42,54`: `-h/--help` thoát exit 2 (như lỗi) và chỉ in dòng 2-6 của chú thích (thiếu `--allow-provisioning`, `--dry-run`). Nhẹ.
3. Số build = `git rev-list --count HEAD` lấy lúc chạy: tree chưa commit vẫn ra 156; sau commit SK-171 sẽ là 157. Không phải lỗi, chỉ nhắc khi so với README.

Chấp nhận 2 chuỗi log `-SKOpenTopic`/`-SKUnwrittenTopics` trong Release: đồng ý. Chỉ là chuỗi định dạng log trong nhánh lỗi không bao giờ chạy ở Release (cờ chỉ đọc trong `#if DEBUG`), không đổi hành vi, không lộ dữ liệu hay đường tắt; tiêu chí 5 chỉ đòi 3 chuỗi SKMuteAudio/SK_MUTE_AUDIO/SKOpenCredits (đều 0).

Lưu ý ghi chú: Team ID `QR744Y44FV` đã có sẵn trong docs đã commit (`docs/cho-duy.md`, `docs/explorer-device-review.md`, SK-080) và trong lệnh kiểm của chính ticket này (chỉ ở `docs/`, ngoài vùng tiêu chí `apps/`); là mã định danh không phải bí mật nhưng Duy có thể cân nhắc có muốn để trong repo không.

### Nghiệm thu (phiên chính thay pm, 13/12)
Đạt phần agent: dry-run, archive unsigned bundle 98 MB / flat 588 MB, ExportOptions ba method (`debugging`, `release-testing`, `app-store-connect`), Release sạch cờ DEBUG và ATS localhost, PrivacyInfo thêm SystemBootTime 35F9.1 (đúng: `systemUptime` ở hai bước Chơi), InfoPlistTests 16/16, LessonUITests 9 (2 skip có sẵn), Team ID 0 trong `apps/`, README hai đường cài. Hai tiêu chí còn mở vì thuộc Duy: `ITSAppUsesNonExemptEncryption` (khai báo pháp lý, `cho-duy.md` 2a) và bản cài máy thật (SK-020, Supabase 2b). Nợ nhẹ: `archive.sh` `--help` thoát 2 và thiếu `--allow-provisioning`, `--dry-run`; `#!/bin/sh` không `pipefail`. Hai chuỗi log `-SKOpenTopic`, `-SKUnwrittenTopics` trong Release: nhận (chỉ chuỗi định dạng, cờ đọc trong `#if DEBUG`).
