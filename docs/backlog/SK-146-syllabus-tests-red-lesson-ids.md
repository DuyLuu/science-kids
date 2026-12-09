# SK-146 · `SyllabusTests` đỏ hai test vì giả định cũ về `lessonId` trong `syllabus.json`

Trạng thái: done (09/12, commit `b792845`; `SyllabusTests` 6/6 trên iPhone 16) · Ngày: 2026-12-09 · Phụ trách: tester (xác nhận đỏ từ khi nào) → ios-dev (sửa test) · Tester: tester
Nguồn: SK-143, SK-144 Thảo luận `### tester nghiệm thu (09/12)` (lượt iPhone 16 lô 5); `apps/ios/Packages/SKKit/Tests/ContentModelTests/SyllabusTests.swift` dòng 83, 169–170.

## Mục tiêu
Bộ test của app xanh trở lại: hai test `SyllabusTests` kiểm `syllabus.json` theo luật hiện hành (mọi bài đã soạn có `lesson_id`), không theo giả định của SK-101/SK-068 ("chỉ bài mẫu có id", "*Đá và đất* từ bài 11 trở đi chưa có id").

## Phạm vi
- `oakYearOfEachTopic` (dòng 83: chỉ còn bài mẫu có id) và `rocksAndSoilsCarriesTheWrittenLessons` (dòng 169–170: `dropFirst(10)` rỗng id, tổng 132).
- Tester tìm commit làm hai test đỏ (bisect theo `syllabus.json` và file test; ghi commit xanh cuối) như SK-142.
- ios-dev sửa assert theo luật hiện hành; không ghim số bài hay vị trí theo gói (bài học SK-132).

## Ngoài phạm vi
- Sửa `syllabus.json` hay nội dung. Test khác.

## Tiêu chí nghiệm thu
- [x] Ghi được commit làm đỏ và lý do ở Thảo luận.
- [x] `SyllabusTests` pass trên iPhone 16 (tắt tiếng SK-113), không skip; assert mới kiểm "bài không lưu kho nào cũng có `lesson_id`" hoặc tương đương, không ghim số.
- [x] Không đụng 4 file đường bay thẻ chờ Duy.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
- Không chặn nội dung; làm kèm lượt simulator kế (không mở lượt riêng).
- (pm 09/12) Chạy trong lượt iPhone 16 chung của lô 6 (SK-147, SK-148). Tester tìm commit làm đỏ bằng đọc lịch sử git (không chạy simulator riêng); ios-dev sửa test song song, **không build** lúc dev đang TTS/build; tester chạy `SyllabusTests` trong lượt chung và commit SK-146 **riêng** (`git commit -- apps/ios/Packages/SKKit/Tests/ContentModelTests/SyllabusTests.swift docs/backlog/SK-146-…`).

## Thảo luận
### tester 09/12 (commit làm đỏ)

Không simulator, không build; "đỏ" là **theo đọc code và đếm `lesson_id`, chưa chạy**. Số liệu: `git show <commit>:content/syllabus.json | jq` (test đọc đúng `content/syllabus.json`, `SyllabusTests.fileURL`). File test **không đổi từ `7026a85` (02/12, SK-101 + SK-100b)**; hai test đỏ do dữ liệu syllabus, không do mã app.

**Hai assert cần gì.**
- `oakYearOfEachTopic` dòng 83: `scientist.flatMap(\.lessons).compactMap(\.lessonId) == [sample]` (SK-101: chỉ bài mẫu Scientist #1 bài 4 có id).
- `rocksAndSoilsCarriesTheWrittenLessons` dòng 169: `topics.dropFirst(10)` (Discoverer #11–#14) mọi bài `lessonId == nil` (SK-068); dòng 170: tổng id toàn syllabus == 132 (64 Explorer + 67 Discoverer + 1 mẫu SK-101).

**Mốc theo `syllabus.json`** (Scientist có id / Discoverer #11–#14 có id / tổng):

| Commit | Ngày | Scientist | Disc. #11–#14 | Tổng |
| --- | --- | --- | --- | --- |
| `7026a85` (SK-101 + SK-100b) | 02/12 | 1 | 0 | **132** |
| `2180eec` (SK-102 + SK-115) | 03/12 00:58 | **8** | **9** | 148 |
| `6d72a21` (SK-103) | 03/12 12:50 | 23 | 24 | 178 |
| `57e1be6` (SK-104) | 03/12 21:12 | 30 | 30 | 191 |
| `942cad0` (SK-110) = HEAD | 06/12 | 67 | 30 | 228 |

**Kết luận.**
- **Cả hai test đỏ từ `2180eec`** (03/12): dòng 83 đỏ vì Scientist #1 có 8 id (từ bài mẫu duy nhất thành 8; sau đó tăng dần đến 67); dòng 169 đỏ vì chủ đề Discoverer #11 `what-plants-do-and-what-they-need` có 9 id trong cùng commit (khớp với ghi "SK-112 A khoá bộ thẻ plant_life", nhưng id vào `syllabus.json` ở `2180eec`, không phải `f3cbd73`), dòng 170 đỏ vì tổng 148 ≠ 132. `6d72a21` (#12, #13) và `57e1be6` (#14) chỉ làm đỏ thêm, không phải nguyên nhân đầu.
- Hệ quả: sửa chỉ riêng dòng 83 hay chỉ dòng 169 chưa đủ; cần bỏ cả ba ý ghim (chỉ bài mẫu có id, `dropFirst(10)` rỗng id, tổng 132). HEAD: 228 id (Scientist 67, Discoverer #11–#14 30).
- Ticket nào: SK-102 (Scientist #1, `2180eec`) cho dòng 83 và dòng 170; SK-112/SK-115 (chủ đề #11 vào cùng commit) cho dòng 169; assert cũ thuộc SK-101 (dòng 83), SK-068 (dòng 169 "#11–#14 not written yet") và SK-101/SK-068 (tổng 132).

**Lần xanh cuối có bằng chứng:** 02/12, `docs/backlog/SK-101-scientist-lesson-format.md:559` (swift-testing 90/90, `SyllabusTests` xanh; cũng `:409`, `:474` SyllabusTests 6 test). Trên `syllabus.json` của `7026a85`/`f3cbd73`/`6588985` (1 / 0 / 132), assert cũ đúng. Sau `2180eec` không ticket nào ghi chạy `SyllabusTests` trước `docs/progress-2026-12-09.md:14` (đỏ 2 test, lượt lô 5); SK-143/SK-144 `### tester nghiệm thu (09/12)` là nơi ghi.

**Gợi ý cho ios-dev (không ghim số):** dòng 83 → mọi bài Scientist có `lessonId` thì chủ đề có `topicId` (đã có dòng cuối của test #11–#14) và mẫu `1ab2572a…` vẫn nằm ở #1 bài 4; dòng 169–170 → bỏ `dropFirst(10)` rỗng id và tổng 132, giữ `prefix(10)` Discoverer = 67 (ổn định, SK-068) và dòng cuối "id chỉ nằm ở chủ đề có `topicId`".

### ios-dev 09/12

Chỉ sửa `apps/ios/Packages/SKKit/Tests/ContentModelTests/SyllabusTests.swift`. **Chưa build, chưa chạy test, không simulator** (theo pm: dev đang `content-cli`, máy ít swap); logic assert mới kiểm bằng `jq`/`awk` trên dữ liệu HEAD (dưới). 4 file đường bay thẻ không đụng, không stage. Không commit.

**Luật mới đọc từ dữ liệu, không ghim số.** Helper `SyllabusTests.written()` (dòng 22–72): đọc front matter `id`, `archived` của mọi `content/*/*/_topic.md` và `NN-*.md` cùng thư mục (như `content-cli --all`: thư mục có `_topic.md` là chủ đề); bài lưu kho khi bài **hoặc** chủ đề có `archived: true`. Trả `lessons: [topicId: Set<lessonId>]` (chỉ bài không lưu kho) và `archived: Set<lessonId>`. Thiếu `id` → ném `FrontMatterError` có đường dẫn file.

**Assert cũ → mới.**
- `oakYearOfEachTopic` dòng 83 cũ `scientist…compactMap(\.lessonId) == [sample]` ("only the sample lesson has an id", SK-101) → dòng 134–140: mỗi chủ đề Scientist, `Set(lessonId các ô) == bài không lưu kho trong thư mục có _topic.md id = topicId`. Giữ: mẫu `1ab2572a…` vẫn ở #1 bài 4 (dòng 133), năm Oak, khoá, số bài từng chủ đề, mọi chủ đề Scientist có `topicId`, mã hoá lại `TopicEntry`.
- `rocksAndSoilsCarriesTheWrittenLessons` dòng 169 cũ `dropFirst(10)` rỗng id ("#11–#14 not written yet", SK-068) và dòng 170 cũ tổng `== 132` → **bỏ cả hai**; thêm dòng 234–246 (sau khối *Ăn uống lành mạnh*): (a) không id nào nằm hai ô; (b) tập `lesson_id` toàn syllabus == tập bài đã soạn không lưu kho trong `content/`; (c) không bài lưu kho nào giữ ô; (d) mỗi chủ đề có `topicId`: tập id các ô == bài không lưu kho trong thư mục của nó (Đá và đất: 14 ô = 14 bài, 5 bài lưu kho của `da-va-dat` không có ô). Giữ nguyên phần còn đúng: 14 id Đá và đất theo số bài, #1–#6 đủ id, Hệ Mặt Trời / Đại dương / Nước đổi dạng / Sông hồ (id, tiêu đề), `prefix(10)` = 67, *Ăn uống lành mạnh* không còn, dòng cuối "id chỉ nằm ở chủ đề có `topicId`".
- Mỗi chỗ đổi có một dòng chú thích `// SK-146: …` nêu assert cũ đúng tới `2180eec` (03/12).

**Tự kiểm với dữ liệu HEAD (chạy 09/12, từ `content/`):**
```sh
cd content
fm() { awk -v k="$2" 'NR==1&&$0!="---"{exit} NR>1&&$0=="---"{exit} index($0,k": ")==1{print substr($0,length(k)+3); exit}' "$1"; }
written() { for t in */*/_topic.md; do ta=$(fm $t archived); for f in $(dirname $t)/[0-9][0-9]-*.md; do [ "$ta" = true ] || [ "$(fm $f archived)" = true ] || echo "$(fm $t id) $(fm $f id)"; done; done; }
# (b) toàn syllabus
diff <(written | cut -d' ' -f2 | sort) <(jq -r '.groups[].topics[].lessons[].lesson_id // empty' syllabus.json | sort) && echo equal
# (a) trùng id
jq -r '.groups[].topics[].lessons[].lesson_id // empty' syllabus.json | sort | uniq -d | wc -l
# (d) và Scientist từng chủ đề: cặp topic_id + lesson_id
diff <(written | sort) <(jq -r '.groups[].topics[] | select(.topic_id) | .topic_id as $t | .lessons[] | select(.lesson_id) | "\($t) \(.lesson_id)"' syllabus.json | sort) && echo equal
# mẫu SK-101
jq -r '.groups[2].topics[0].lessons[] | select(.number==4) | .lesson_id' syllabus.json
```
Kết quả: (b) `equal` (228 id = 228 bài không lưu kho; 11 bài lưu kho gồm 2 của `an-uong-lanh-manh`, 5 của `da-va-dat`); (a) `0`; (d) `equal` (33 chủ đề, gồm 9 Scientist); (c) 0 id lưu kho trong syllabus; mẫu `1ab2572a-882b-4887-aaf0-35ad26c852c4`. Thêm: 273 file (34 `_topic.md` + 239 bài) đều mở bằng `---`, có dòng đóng `---` đúng, `id` là UUID, `archived:` chỉ `true`/`false`, không CRLF, không dòng thụt tab (parser Swift dựa vào đó). Các assert giữ nguyên đối chiếu lại bằng `jq`: năm Oak ba nhóm, `[5,5,4,4,5,14]`, đếm id `prefix(6…10)` = 37/45/53/60/67, id/tiêu đề #7–#10, 14 id Đá và đất, khoá Explorer #3–#5 và Scientist: khớp.

**Lô 6 (SK-147, SK-148) không làm đỏ lại** nếu giữ luật soạn (giữ `id:`, không đổi số bài): assert mới đọc `content/` lúc chạy. Bài lưu kho hay thêm bài mà `syllabus.json` chưa cập nhật thì (b)/(d) đỏ, đúng ý.

**Lệnh cho tester** (lượt iPhone 16 chung lô 6, sau `build-for-testing` của lượt đó; từ `apps/ios`):
```sh
TEST_RUNNER_SK_MUTE_AUDIO=1 xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,name=iPhone 16' -only-testing:ContentModelTests/SyllabusTests
```
Mong đợi: 6 test `SyllabusTests` pass, không skip (test không có trait `.enabled(if:)`). Nếu lỗi compile ở helper (chưa build lần nào): báo ios-dev, chỉ sửa trong file này.

### tester nghiệm thu (09/12)
Lượt iPhone 16 `3E0435D8` chung lô 6 (swap lúc boot used 13581 MB / free 755 MB; xong used 14085 MB / free 1275 MB), `build-for-testing` exit 0, `TEST_RUNNER_SK_MUTE_AUDIO=1`, log `apps/ios/build/sk147-148.log`.
- `SyllabusTests`: `✔ Suite SyllabusTests passed after 0.420 seconds`, **6/6** test, không skip, không ✘.
- Commit làm đỏ: `2180eec` (03/12), ghi ở mục "tester 09/12" trên (đọc lịch sử, không chạy máy).
- Assert mới không ghim số (đọc `content/` lúc chạy); lô 6 không làm đỏ lại.
- 4 file đường bay thẻ không stage, không đụng.
Kết luận: **đạt**, 3/3 tiêu chí.
