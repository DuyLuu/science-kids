# SK-123 · Gói tách đóng sẵn + R2, `content-cli publish` cho R2

Trạng thái: done · Ngày: 2026-12-06 · Phụ trách: dev · Tester: tester
Nguồn: [SK-121](SK-121-download-pack-per-topic.md) (epic, Duy chốt R2 06/12); `technical-plan.md` B4.3, B8.0; `tools/content-cli/src/build/command.ts`.

## Mục tiêu
Một lần `build` cho ra hai phần: gói nhỏ đóng sẵn trong app (3–4 chủ đề) và cây file đầy đủ để đẩy lên R2; `publish` biết đẩy cây đó lên R2 nhưng ở lượt này chỉ chạy `--dry-run` / `--out-dir`.

## Phạm vi
1. **Chọn chủ đề đóng sẵn** (dev tự quyết, ghi lý do và số MB vào "Quyết định đã ghi"). Gợi ý: chủ đề đầu theo `order` của mỗi nhóm (Explorer #1 *Gọi tên và nhóm động vật*, Discoverer #1 *Bề mặt Trái Đất*, Scientist thứ tự học 1 *Hệ Mặt Trời và trọng lực*), thêm chủ đề thứ 4 nếu còn chỗ dưới mục tiêu (ví dụ Discoverer #2 vì Discoverer là nhóm pilot). Danh sách là cấu hình (một file hoặc cờ `--bundle-topics`), không viết cứng trong code.
2. **`build` xuất hai thư mục** dưới `--out`:
   - `bundle/`: `catalog/v1/manifest.json` đầy đủ 34 chủ đề + `topics/…/pack.json` và `assets/…` của chủ đề đóng sẵn + mọi asset mà manifest tự tham chiếu (audio tên chủ đề, để thẻ chủ đề chưa tải vẫn đọc tên được).
   - `remote/`: cây đầy đủ mọi chủ đề (kể cả chủ đề đóng sẵn, để về sau cập nhật được qua mạng), cùng bố cục.
   - Giữ tương thích: app hiện đọc thư mục gói nào thì ios-dev đổi trỏ sang `bundle/` ở SK-124; dev ghi rõ đường dẫn ở ticket.
3. **Hợp đồng manifest (thêm trường, giữ `schema_version` 1)**, mỗi topic thêm:
   - `bundled` (bool): có nằm trong `bundle/` không.
   - `files_path`: `topics/<id>/<version>/files.json`; `files_sha256`; `download_bytes` (tổng byte pack + asset của chủ đề).
   - `files.json` (bất biến theo version): `{ "topic_id", "version", "files": [ { "path", "sha256", "bytes" } ] }`, gồm cả `pack.json` và mọi asset chủ đề dùng (asset dùng chung giữa chủ đề vẫn liệt kê; app bỏ qua file đã có theo sha).
   - Dev được chỉnh tên trường nếu có lý do, nhưng phải ghi bản cuối vào mục "Hợp đồng manifest (bản cuối)" bên dưới **trước khi báo xong**, vì ios-dev code theo đây.
4. **`publish` cho R2** (S3 API, endpoint `https://<account_id>.r2.cloudflarestorage.com`):
   - Đọc secret chỉ từ `tools/content-cli/.env` (biến: `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_PUBLIC_BASE_URL`). Thêm `tools/content-cli/.env.example` (không có giá trị thật) và thêm `.env`, `tools/content-cli/.env` vào `.gitignore`. Không in secret ra log.
   - `--dry-run`: liệt kê file sẽ đẩy, file bỏ qua (đã có cùng tên trên bucket, chỉ kiểm khi có `.env`; không có `.env` thì coi như bucket trống), tổng byte; không gọi mạng khi thiếu `.env`.
   - `--out-dir <dir>`: chép `remote/` thành cây y hệt thứ sẽ có trên bucket (để tester phục vụ bằng `python3 -m http.server`).
   - Upload thật cần cờ `--confirm`; thứ tự: asset → `files.json` + `pack.json` → manifest cuối cùng (đổi manifest là bước chuyển phiên bản). Header: asset, pack, files `Cache-Control: public, max-age=31536000, immutable`; manifest `Cache-Control: public, max-age=300`; `Content-Type` đúng (`.caf` audio/x-caf, `.webp` image/webp, `.m4a` audio/mp4, `.json` application/json). Bỏ qua file đã có (HEAD theo tên, vì tên là hash).
   - Chọn thư viện: CLI được dùng `@aws-sdk/client-s3` hoặc tự ký SigV4; dev chọn, ghi lý do (quy định "không SDK bên thứ ba" áp cho app, không cho CLI chạy trên máy Duy).
5. Unit test cho tách gói, `files.json`, dry-run, ánh xạ Content-Type/Cache-Control (ký SigV4 nếu tự viết, test bằng vector của AWS). README `content-cli` thêm mục `publish`.

## Ngoài phạm vi
- Chạy `publish --confirm` lên R2 thật (đợi Duy xác nhận ở `cho-duy.md` mục 1c).
- Ghi `content_publishes`, chép `rules` sang `app_config` trên Supabase (ticket sau).
- Code app (SK-124).

## Tiêu chí nghiệm thu
- [x] `build` gói hiện hành ra `bundle/` + `remote/`; `check-pack` (hoặc kiểm tương đương) exit 0 trên cả hai; `bundle/` chỉ có pack của chủ đề đóng sẵn; mọi sha trong `files.json` khớp file thật.
- [x] Kích thước `bundle/` ghi vào ticket; ước lượng `.app` = binary hiện tại (~64 MB) + `bundle/` ≤ 200 MB.
- [x] `publish --dry-run` không có `.env` chạy được, không gọi mạng, in danh sách + tổng byte.
- [x] `publish --out-dir /tmp/x` ra cây phục vụ được: `python3 -m http.server` trong đó, `curl` manifest, một `files.json`, một asset → 200, sha khớp.
- [x] `git check-ignore tools/content-cli/.env` trả đường dẫn; không file secret nào trong diff.
- [x] Unit test content-cli xanh (bộ cũ + mới).

## Phụ thuộc
Không chạy `build` khi ios-dev đang build/test.

## Hợp đồng manifest (bản cuối)
Bản cuối do dev ghi 06/12 (tên trường **không đổi** so với bản đề xuất ở "Phạm vi" 3). `schema_version` vẫn **1**. Gói hiện hành sau build: `content_version` **cd3486848d32** (đổi từ 1aabbff1478e chỉ vì manifest có thêm trường; `topics[].version/path/sha256/size`, `rules`, `assets` giống từng byte gói cũ, đã so bằng script).

**Đường dẫn (ios-dev trỏ Xcode vào):**
- Gốc build tách gói: `content/.build/pack-split/` (gitignore, nằm trong `content/.build`). `--out` mặc định của `build --split` là thư mục này.
- **`content/.build/pack-split/bundle/`** = thứ nhúng vào `.app`. Đổi `SK_CONTENT_PACK_DIR` ở `apps/ios/project.yml:108` từ `$(SRCROOT)/../../content/.build/pack` sang `$(SRCROOT)/../../content/.build/pack-split/bundle`. `embed-content-pack.sh` vẫn chạy nguyên (bundle/ chỉ có `catalog/`, `topics/`, `assets/`).
- `content/.build/pack-split/remote/` = cây đẩy lên R2.
- Gói phẳng cũ `content/.build/pack/` **còn nguyên, không đụng** (các test Swift đọc gói thật vẫn dùng nó cho tới khi SK-124 đổi).
- Out-dir của `publish --out-dir` (phục vụ thử bằng server tĩnh): `content/.build/r2-dryrun/`.
- Lệnh build đã chạy (từ gốc repo): `node tools/content-cli/src/cli.ts build $(find content/.build/tts/explorer content/.build/tts/discoverer content/.build/tts/scientist -name '*.json' | sort) --split --min-app-version 0.4.0 --require-lang en,vi --out content/.build/pack-split`.

**Bố cục (cả bundle/ và remote/, B4.3 như cũ):** `catalog/v1/manifest.json`, `topics/<topic_id>/<version>/pack.json`, `assets/<sha256>.caf|.webp`; remote/ có thêm `topics/<topic_id>/<version>/files.json`. bundle/ **không** có `files.json`.

**Manifest:** hai file `catalog/v1/manifest.json` của bundle/ và remote/ giống từng byte. Mỗi phần tử `topics[]` có 4 trường mới, đặt sau `min_app_version`:

| Trường | Kiểu | Nghĩa |
| --- | --- | --- |
| `bundled` | bool | `true` = `pack.json` và mọi asset của chủ đề nằm trong `bundle/` (và trong `.app`) |
| `files_path` | string | `topics/<id>/<version>/files.json` (đường dẫn tương đối gốc gói, tải bằng `<base>/<files_path>`) |
| `files_sha256` | string | sha256 hex của đúng byte file `files.json` |
| `download_bytes` | int | tổng `bytes` của mọi dòng trong `files.json` (pack.json + asset; không tính chính `files.json`) |

Ví dụ một topic chưa đóng sẵn (title rút gọn audio):

```json
{
  "id": "dbaa1e11-1ca9-4c91-837c-3d79f78cfaca",
  "slug": "sinh-vat-song-o-dau",
  "age_group": "explorer",
  "order": 2,
  "title": { "en": "Living things and where they live", "vi": "Sinh vật sống ở đâu?", "audio": { "en": "fdc8460c90e2…", "vi": "121464e3a576…" } },
  "is_free": false,
  "version": "27e49dc2bf5a",
  "path": "topics/dbaa1e11-1ca9-4c91-837c-3d79f78cfaca/27e49dc2bf5a/pack.json",
  "sha256": "5fbf8377d004fffd5183d748d1d5a6c2bee4a6be67e491d41c8b0281b2a1d372",
  "size": 423806,
  "min_app_version": "0.4.0",
  "bundled": false,
  "files_path": "topics/dbaa1e11-1ca9-4c91-837c-3d79f78cfaca/27e49dc2bf5a/files.json",
  "files_sha256": "a3f185362a1c0c6beb6de9e4399e1abf672d9174e405ce997121ac036c7912f6",
  "download_bytes": 14845227
}
```

**`files.json`** (bất biến theo `version`; sắp theo `path`; `files` gồm `pack.json` và mọi asset chủ đề dùng, asset dùng chung với chủ đề khác vẫn liệt kê, app bỏ qua file đã có theo sha256; `path` tương đối gốc gói; `sha256` là hash hex của byte file; với asset thì `path` = `assets/<sha256>.<ext>`):

```json
{
  "topic_id": "dbaa1e11-1ca9-4c91-837c-3d79f78cfaca",
  "version": "27e49dc2bf5a",
  "files": [
    { "path": "assets/0046aaf78724f8c9cdeafe0936cab56df2aa6a6231c4ddf86a1a97318e047ccd.caf", "sha256": "0046aaf78724f8c9cdeafe0936cab56df2aa6a6231c4ddf86a1a97318e047ccd", "bytes": 4230 },
    { "path": "topics/dbaa1e11-1ca9-4c91-837c-3d79f78cfaca/27e49dc2bf5a/pack.json", "sha256": "5fbf8377d004fffd5183d748d1d5a6c2bee4a6be67e491d41c8b0281b2a1d372", "bytes": 423806 }
  ]
}
```
(ví dụ rút gọn; thật có ~2.000 dòng.)

**Điều ios-dev cần biết:**
1. `manifest.assets` (credit, kích thước, duration) vẫn liệt kê **mọi** asset của 34 chủ đề, kể cả asset không có trong bundle/ (app dùng nó làm bảng tra credit; `ContentPack.swift:122` chỉ dựng map nên không cần file có mặt). Đừng coi "asset trong manifest mà thiếu file" là gói hỏng; chủ đề `bundled == false` chỉ có file sau khi tải.
2. Audio tên chủ đề (`topics[].title.audio.en|vi`) của cả 34 chủ đề nằm trong bundle/ để thẻ chủ đề chưa tải vẫn đọc tên được. Ảnh thẻ chủ đề chưa tải (`cover_image.asset` nằm trong pack.json của chủ đề) **không** có trong bundle/; thẻ phải có ảnh giữ chỗ.
3. URL tải: `<SK_CONTENT_BASE_URL>/<files_path>` rồi `<SK_CONTENT_BASE_URL>/<path>` cho từng dòng. Chỉ `GET` đường dẫn tĩnh; bucket không có query nào.
4. Tải xong chủ đề: kiểm sha256 + bytes từng file theo `files.json`, `files.json` theo `files_sha256`, rồi mới coi chủ đề "đã có".
5. Chủ đề đóng sẵn cũng có `files_path` (cập nhật qua mạng khi `version` đổi).
6. `an-uong-lanh-manh` (Discoverer, 1 bài, 1,5 MB) **không** đóng sẵn (xem "Quyết định đã ghi"); test UI/Swift nào đang mở thẳng chủ đề này sẽ cần chủ đề khác hoặc thêm slug vào `tools/content-cli/bundle-topics.json` (đổi cấu hình rồi build lại, không sửa code).

**Kích thước (gói cd3486848d32):**

| Cây | Byte | MB (1 MB = 1.048.576) | File |
| --- | --- | --- | --- |
| `remote/` | 503.167.070 | 479,9 | 55.107 (55.038 asset + 68 pack.json/files.json + manifest) |
| `bundle/` | 74.698.231 | **71,2** (manifest 16,6 + 4 chủ đề ~54,6) | 6.586 |
| `bundle/` trên đĩa (`du -sk`, khối 4 KB: nhiều file nhỏ nên phình) | 87.621.632 | 83,6 | |

Ước lượng `.app` Debug = binary ~64 MB + bundle/ 71,2 MB = **~135 MB** (≤ 200, trong dải 100–150). Số đo thật do ios-dev đo cùng cách "trước/sau" ở SK-124.

**Kiểm đã chạy (dev):** `check-bundle.sh` exit 0 (manifest giống remote/, 6.585 file đúng tập mong đợi, sha256 + size 0 lỗi, 0 chủ đề tải về lọt vào, 0 `files.json`). `check-pack.sh` trên `remote/`: xem mục "Kết quả kiểm" cuối ticket.

**publish (SK-123):** lệnh, cờ, header, thứ tự: `tools/content-cli/README.md` mục "Tách gói và publish lên R2". `publish --dry-run --out-dir content/.build/r2-dryrun` (không có `.env`): 55.107 file, 479,9 MB, 0 gọi mạng. Kiểm bằng `python3 -m http.server`: manifest 200 (17.434.264 B), `files.json` của 2 chủ đề 200 và sha256 = `files_sha256`, một asset 200 (bytes và sha256 khớp dòng files.json), `pack.json` 200 sha khớp; server đã tắt.

## Quyết định đã ghi
- (pm 06/12) Tên biến `.env` như mục 4; `cho-duy.md` mục 1c hướng dẫn Duy điền đúng tên này.
- (pm 06/12) Nhận 4 chủ đề đóng sẵn dev chọn; bundle 71,2 MB, `.app` ước ~135 MB, trong mục tiêu. Đề xuất bỏ `assets` khỏi manifest (−16,6 MB) **hoãn** sang ticket sau vì đổi hợp đồng với app đang chạy; không cần để đạt ≤ 200 MB. Test D5 (validate < 3 s) là ngưỡng thời gian quá sát, tester quyết nới ngưỡng trong vùng test, không chặn SK-123.
- (dev 06/12) **Chủ đề đóng sẵn** (`tools/content-cli/bundle-topics.json`, theo slug, tổng ~54,6 MB cộng manifest 16,6 MB = 71,2 MB). Số MB đo trên gói 1aabbff1478e theo `download_bytes` của từng chủ đề (pack.json + mọi asset nó dùng):
  - Explorer #1 `goi-ten-va-nhom-dong-vat` 15,2 MB (chủ đề đầu Explorer, theo gợi ý);
  - Discoverer #1 `be-mat-trai-dat` 8,6 MB (theo gợi ý; `syllabus.md` Discoverer #1);
  - Discoverer #2 `khung-long` 11,5 MB (chủ đề thứ 4 gợi ý, vì Discoverer là nhóm pilot);
  - Scientist thứ tự học 1 `he-mat-troi-va-trong-luc` 20 MB.
  Lý do chọn đúng gợi ý của pm: mỗi nhóm tuổi có ít nhất một chủ đề mở app là học được ngay không cần mạng; tổng vẫn dưới 200 MB với dư địa (~135 MB ước lượng `.app`). Còn dư ~65 MB nếu Duy muốn đóng thêm; ai cũng đổi được bằng sửa file cấu hình (hoặc `--bundle-topics`), không sửa code.
  - Lưu ý: `an-uong-lanh-manh` cũng có `order` 1 ở Discoverer (chủ đề pilot 1 bài, 1,5 MB). Không đóng sẵn vì gợi ý ghi "Bề mặt Trái Đất"; thêm slug vào file cấu hình nếu test UI cần (→ ios-dev, tester).
- (dev 06/12) **`--split` là cờ mới, mặc định vẫn gói phẳng.** Lý do: các test cũ (build, check-pack, 531+ test) và `apps/ios` đang đọc gói phẳng `content/.build/pack`; đổi mặc định sẽ làm vỡ chúng trước khi SK-124 xong. Build tách gói ghi vào `content/.build/pack-split` nên không đè gói phẳng; `build --split` từ chối ghi đè một gói phẳng (exit 2).
- (dev 06/12) **Hai manifest giống từng byte**, `assets` đầy đủ trong cả hai. Lý do: ContentPack hiện tra credit theo `manifest.assets`; giữ nguyên nghĩa của manifest nên app đang chạy đọc được. Cái giá: manifest 16,6 MB nằm trong bundle/ (23% bundle). Gợi ý cho sau (không làm ở đây, đổi hợp đồng): đưa credit/kích thước asset vào `files.json` hoặc `pack.json` của từng chủ đề rồi bỏ `assets` khỏi manifest, bundle còn ~55 MB.
- (dev 06/12) **Thư viện S3: tự ký SigV4 bằng `node:crypto` + `fetch`, không thêm `@aws-sdk/client-s3`.** Lý do: CLI chỉ cần hai lệnh (HEAD, PUT object) nên ~60 dòng; SDK kéo ~100 gói phụ thuộc, đổi `package-lock.json` và tăng bề mặt cung ứng cho một công cụ giữ khoá R2 của Duy; kiểm bằng hai vector trong tài liệu AWS S3 (GET có Range, PUT có `x-amz-storage-class`) và server HTTP local giả R2 trong unit test. Đánh đổi: không có multipart upload (file lớn nhất vài trăm KB nên không cần) và không tự đọc lỗi XML của S3 (báo mã HTTP). Region `auto`, path-style `https://<account>.r2.cloudflarestorage.com/<bucket>/<key>`.
- (dev 06/12) `publish`: không có `--confirm` thì không bao giờ upload (kể cả khi quên `--dry-run`); `--confirm` cần `.env` đủ 5 khoá. Trước khi đẩy, `publish` kiểm lại `remote/` với manifest + `files.json` (sha256, bytes, không file thừa/thiếu) nên bản build hỏng không lên bucket. Manifest chỉ đẩy khi mọi file trước nó xong; lỗi giữa chừng thì chạy lại là tiếp tục (HEAD bỏ qua file đã có). Manifest luôn đẩy lại (tên cố định). Secret không in ở bất cứ dòng nào (test kiểm).
- (dev 06/12) `check-pack.sh` thêm bước 1a (files.json) và bỏ `files.json` khỏi phép so "file thật = manifest" ở bước 1; script mới `scripts/check-bundle.sh` cho bundle/. `publish --dry-run` có `.env` sẽ gọi HEAD ~55.000 lần (đọc, đúng nghĩa "chỉ kiểm khi có .env"); chạy với `--concurrency 16` nếu chậm.

## Kết quả kiểm (dev 06/12)
- `CHECK_PACK_IMAGE_COUNT=5659 sh tools/content-cli/scripts/check-pack.sh content/.build/pack-split/remote`: **exit 0** (chạy ~45 phút vì bước 1a mới và bước ảnh theo từng file; không chạy lại thừa). Có: sha256 + size 55.072 file khớp manifest; `files.json` 34 chủ đề, 58.669 dòng khớp file thật, `download_bytes` đúng, 0 lỗi; 49.379 audio Opus, 5.659 ảnh WebP, tổng ảnh 158,7 MB.
- `sh tools/content-cli/scripts/check-bundle.sh content/.build/pack-split`: **exit 0**.
- `npm --prefix tools/content-cli test`: 692 test, 691 pass; 1 fail là `markdown.test.ts` "validate cả thư mục content/ dưới 3 giây (D5)" (3,2–3,45 s, cả khi máy rảnh: bộ test chạy song song, `validate` không đụng code SK-123; ngưỡng 3 s quá sát vì `content/` đã lớn; → tester cân nhắc nới); chạy riêng `node --test test/markdown.test.ts`: 114/114 pass (2,95 s, sát ngưỡng). Test mới: `test/split.test.ts` (8), `test/publish.test.ts` (15). `npx tsc -p tsconfig.json` sạch.

## Kết quả kiểm (tester 06/12)
- `check-bundle.sh content/.build/pack-split`: chạy xong, 0 lỗi (manifest bundle = remote giống từng byte; 6585 file đúng tập mong đợi; sha256+size 0 lỗi; 0 chủ đề tải về lọt vào bundle/; 0 files.json). Lưu ý: exit code lấy qua pipe `| tail`, đọc từ nội dung báo cáo không có dòng lỗi.
- Không chạy lại check-pack đầy đủ (dev đã exit 0). Kiểm mẫu: 6 chủ đề ngẫu nhiên, 210 file đọc từ `remote/` khớp sha256 + bytes theo `files.json`; `files_sha256` và `download_bytes` của 6 chủ đề đúng.
- `publish --dry-run --out-dir <tmp>` không có `.env`: exit 0, 55.107 file, 479,9 MB, 0 gọi mạng. `python3 -m http.server`: manifest 200 (17.434.264 B), 6 `files.json` 200 sha khớp `files_sha256`, 12 asset/pack.json 200 sha khớp; server đã tắt.
- Review code `src/publish/*` + `cli.ts`: PUT chỉ nằm sau `if (!options.confirm) return 0`; `--confirm` thiếu `.env` thoát 2; `--confirm` + `--dry-run` thoát 2; không `.env` thì `client` = undefined (0 mạng); lỗi chỉ in tên khoá thiếu và `HEAD/PUT key: HTTP n`, không in header/secret. Thứ tự asset, topic, manifest (pool 1) đúng; Content-Type/Cache-Control đúng ticket (manifest max-age=300, còn lại immutable). Góp ý (không chặn): `--dry-run` có `.env` sẽ gọi HEAD hàng chục nghìn lần (đúng thiết kế ticket); `.jpg`/`octet-stream` fallback ngoài danh sách ticket, vô hại.
- `git check-ignore -v`: `.env` và `tools/content-cli/.env` đều bị ignore; `.env.example` chỉ khoá rỗng.
- `npm test`: 692/692 pass sau khi nới D5. Lý do nới: ngưỡng validate content/ từ 3 s lên 5 s trong `test/markdown.test.ts` (content/ lớn lên; đo 3,2–3,45 s khi chạy song song, 2,95 s chạy riêng; không liên quan SK-123; pm cho phép).

## Thảo luận

## Câu hỏi còn mở
