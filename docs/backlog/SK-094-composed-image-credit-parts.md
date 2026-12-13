# SK-094 · Màn Nguồn hình ghi công tác giả của ảnh ghép CC BY

Trạng thái: done (13/12; commit `ceb1851`) · Ngày: 2026-12-01 · Phụ trách: tester (kiểm) → ios-dev/dev (sửa nếu thiếu) · Tester: tester
Nguồn: `docs/tasks.md` mục 4 (SK-068 tester vòng 2 góp ý 1): ảnh `composed` ghi `author: "Science Kids"`, tác giả thật nằm trong `credit.parts`; CC BY đòi ghi công tác giả.

## Tiêu chí nghiệm thu
- [x] Tester liệt kê mọi ảnh `composed` trong gói có `parts` CC BY (số thật từ manifest).
- [x] Màn Nguồn hình hiện tên từng tác giả + giấy phép của mọi `parts` (ảnh chụp 2 ví dụ).
- [x] Nếu thiếu: sửa (gói hoặc app), test đọc manifest kiểm mọi `parts` CC BY có tác giả không rỗng.

## Thảo luận

### ios-dev (13/12)

**1. Số thật từ manifest** (gói phẳng `content/.build/pack` content_version `437d8ccc7dab`; `pack-split/bundle` và `pack-split/remote` `c197e67e6865` cho cùng số):
- 54.650 asset, 5.748 ảnh có `credit`; **116 file ảnh composed**, cả 116 đều có `parts` (0 file composed thiếu parts).
- **72 file composed có ít nhất một part CC BY** (62 credit khác nhau), tổng **124 part CC BY**: CC BY 2.0 · 82, CC BY 3.0 · 19, CC BY 4.0 · 18, CC BY 2.5 · 5 (không có CC BY-SA). 66 ảnh nguồn khác nhau (theo `source_url`), 47 tác giả.
- **Part CC BY thiếu tác giả: 0.** Thiếu `title`/`license_url`/`source`/`source_url`: 0. Toàn bộ 222 part (mọi giấy phép) đều có `author`.
- → Không có lỗi dữ liệu/pipeline, không cần đề xuất cho dev.

**2. Màn Nguồn hình:** đã đủ từ SK-033/SK-052. `PackManifest.ImageCredit.Part` (ContentKit) đọc `parts`; `ImageCreditsScreen` vẽ mỗi ảnh composed một ô lõm "Ảnh nguồn" (`credits.parts`), mỗi part một khối `credits.part.<i>`: tiêu đề, Tác giả, Giấy phép, Nguồn, địa chỉ trang ảnh và trang giấy phép (chữ thường, chưa là link vì chưa có cổng phụ huynh). Màu/chữ từ `Tokens`. Không sửa màn.

**3. Đã thêm:**
- `apps/ios/ScienceKidsTests/SK094ComposedCreditTests.swift` (5 test): đọc 3 manifest trong `content/.build` theo `#filePath` (bỏ qua nếu chưa build gói); mọi ảnh composed có parts; mọi part CC BY (regex `^CC[ -]?BY`, mọi biến thể) có `author`, `license_url`, `source`, `source_url` không rỗng, và gói phải có ít nhất một (không pass rỗng); qua `ImageCreditItem.group` mỗi card composed có đủ parts và mỗi part CC BY hiện đúng tác giả, giấy phép, nguồn; test cờ `-SKOpenCredits`.
- `apps/ios/ScienceKidsUITests/SK094CreditsUITests.swift` (2 test, VI và EN): mở Nguồn hình chỉ với 2 ảnh ghép `0b53f4ef8e59` "A few different minerals" (3 part: CC BY 2.0 · 2.5 · 4.0) và `277d54fb8beb` "Two food chains with rice and a mouse" (4 part CC BY 2.0), kiểm tên từng tác giả và chữ "CC BY" trong các khối part, chụp `sk094-minerals-{vi,en}.png`, `sk094-food-chains-{vi,en}.png`.
- Cờ DEBUG `-SKOpenCredits <sha256 prefix,…>` (`LaunchOptions.openCredits`, `AppModel.creditsOnlyAtLaunch`, `AppModel.credits(_:only:)`): khi đã có hồ sơ, mở thẳng Nguồn hình chỉ với các ảnh đó (kèm các file khác của cùng ảnh). Bản Release cờ rỗng, danh sách đầy đủ.

**Quyết định đã ghi:**
- Không sửa màn vì đã hiện đủ tác giả + giấy phép + nguồn của từng part; chỉ thêm test khoá hành vi.
- Thêm cờ `-SKOpenCredits` thay vì cuộn trong UI test: ảnh ghép CC BY đầu tiên nằm ở card ~402/4.712 (sắp theo tiêu đề), cuộn tới đó chậm và dễ vỡ. Lọc giữ cả các file cùng ảnh (khác `changes`) để card giống hệt danh sách đầy đủ.
- Test đọc cả 3 gói (`pack`, `pack-split/bundle`, `pack-split/remote`) vì app nhúng `pack-split/bundle` còn UI test mở `pack-split/remote`.

**Kết quả chạy (iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, tắt tiếng):** `build-for-testing` TEST BUILD SUCCEEDED; `SK094ComposedCreditTests` 5/5 pass (0,63 s). UI test chưa chạy (tester chạy).

**Lệnh cho tester** (từ `apps/ios`, sau `xcodegen generate`):
```sh
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/dd-sk094
SIMCTL_CHILD_SK_MUTE_AUDIO=1 TEST_RUNNER_SK_SHOT_DIR="$PWD/build/sk094-shots" \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'id=3E0435D8-0B03-460B-B11D-6C953E81D0EA' -derivedDataPath build/dd-sk094 \
  -only-testing:ScienceKidsTests/SK094ComposedCreditTests \
  -only-testing:ScienceKidsUITests/SK094CreditsUITests
xcrun simctl shutdown 3E0435D8-0B03-460B-B11D-6C953E81D0EA
```
Tester kiểm: 4 ảnh trong `apps/ios/build/sk094-shots/` thấy từng part có tên tác giả, "CC BY …", nguồn; ô "Ảnh nguồn" không viền, đúng style E; nếu card dài quá một màn thì ghi lại phần bị cắt.

### tester vòng 1 (13/12)

**1. Đối chiếu độc lập** (script riêng, `python3 -I`, đọc `content/.build/{pack,pack-split/bundle,pack-split/remote}/catalog/v1/manifest.json`): 116 ảnh composed, 0 thiếu `parts`; 72 ảnh composed có part CC BY; 124 part CC BY; 0 part CC BY thiếu `author`; 47 tác giả khác nhau. Cả 3 gói cho cùng số. Khớp hoàn toàn số của ios-dev.

**2. Review diff:** cờ `-SKOpenCredits` đọc trong `LaunchOptions.init` nằm trong `#if DEBUG` (bản Release `openCredits` luôn rỗng). `AppModel.creditsOnlyAtLaunch` gán ngoài `#if DEBUG` nhưng giá trị rỗng ở Release, danh sách đầy đủ: không lỗi. Test không pass rỗng (`#expect(!pictures.isEmpty)`, `shownCards > 0`); kiểm đúng `author`, `license`, `license_url`, `source`, `source_url` từng part CC BY, cả 3 gói; regex CC BY có test biến thể. Góp ý nhỏ: test bỏ qua (`.enabled(if:)`) khi chưa build gói, nên trên CI không có `content/.build` thì không kiểm gì; cần bước build gói trước khi chạy.

**3. Chạy một lượt** (iPhone 16 `3E0435D8-…`, tắt tiếng, không có xcodebuild/content-cli khác; log `apps/ios/build/sk094-test.log`): `SK094ComposedCreditTests` 5/5 pass; `SK094CreditsUITests` 2/2 pass (17 s). Simulator đã ở trạng thái Shutdown sau khi chạy (simctl shutdown báo "đã tắt").

**4. Ảnh chụp** (xem `sk094-minerals-vi.png`, `sk094-food-chains-en.png`): mỗi part có tiêu đề, Tác giả/By, Giấy phép/Licence "CC BY 2.0", Nguồn, Trang gốc, Văn bản giấy phép; chữ ngắt dòng đúng, không tràn; ô "Ảnh nguồn / Source images" lõm, không viền, màu giấy kem, đúng style E. Card food-chains dài hơn một màn (phải cuộn), không bị cắt trong ảnh EN. Ghi nhận: tiêu đề part là tiếng Anh ở bản VI (dữ liệu nguồn), URL chưa bấm được (chờ cổng phụ huynh, đã biết).

**Kết luận: PASS.**

### Nghiệm thu (phiên chính thay pm, 13/12)
Đạt. Gói không thiếu: 72 ảnh composed có part CC BY, 124 part, 0 thiếu tác giả (ios-dev và tester đếm độc lập khớp). Màn Nguồn hình đã hiện đủ từ SK-033/SK-052, không sửa màn; thêm test chốt: `SK094ComposedCreditTests` 5/5, `SK094CreditsUITests` 2/2 (VI, EN), ảnh chụp tester xem đạt. Nợ không chặn: tiêu đề part tiếng Anh ở bản VI (dữ liệu nguồn Commons); URL chưa bấm được (chờ cổng phụ huynh); CI phải build gói trước test (test tự bỏ qua khi thiếu gói).
