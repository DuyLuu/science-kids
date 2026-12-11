# SK-121 · Tách gói nội dung tải theo chủ đề (epic)

Trạng thái: done (pm 11/12, đóng cùng commit SK-164 `4bb7895`) · Ngày: 2026-12-06 · Phụ trách: dev (SK-123) + ios-dev, designer, content-editor (SK-124) → tester · Tester: tester
Nguồn: lệnh Duy 06/12; `technical-plan.md` B4.3, B6, B8.0; [SK-119](SK-119-audio-opus-trim-silence.md), [SK-120](SK-120-shrink-images-heic.md); `cho-duy.md` mục 1c.

## Mục tiêu
Bản cài chỉ đóng sẵn 3–4 chủ đề, các chủ đề khác tải từ Cloudflare R2 khi bé mở, để bản cài ≤ 200 MB (lý tưởng 100–150 MB) và lên store được.

## Bối cảnh (06/12)
Bản cài iPhone Debug 532 MB: gói 468 MB (audio Opus ~298 MB, ảnh WebP ~159 MB, JSON ~31 MB), 34 chủ đề / 239 bài, mỗi chủ đề ~5–40 MB. Gói build đã theo địa chỉ nội dung (`assets/<sha256>.<ext>`, `topics/<id>/<version>/pack.json`, `catalog/v1/manifest.json`).

## Chia ticket con
| Ticket | Việc | Agent |
| --- | --- | --- |
| [SK-123](SK-123-pack-split-r2-publish.md) **done `a91cdcc`** | `build` tách gói đóng sẵn + phần đẩy R2; manifest có danh sách file theo chủ đề; `publish` cho R2 (S3 API) có `--dry-run` / `--out-dir`, chưa upload thật | dev → tester |
| [SK-124](SK-124-ios-topic-downloader.md) **review, chờ lượt simulator** | App: bộ tải theo chủ đề (sha, nguyên tử, tải tiếp, offline, hết dung lượng), `SK_CONTENT_BASE_URL`, trạng thái thẻ chủ đề | designer, content-editor → ios-dev → tester |

Mỗi ticket con một commit sau khi tester đạt, không push. Epic done khi hai ticket con done; lần upload R2 đầu tiên và bật URL thật trong app là việc sau khi Duy xác nhận (`cho-duy.md` mục 1c).

## Ngoài phạm vi
- Tạo tài khoản Cloudflare, bucket, token, điền `.env`: Duy làm (`cho-duy.md` mục 1c).
- Upload thật lên R2 khi Duy chưa ghi xác nhận trong `cho-duy.md` mục 1c.
- Production Supabase; ghi `content_publishes` lên Supabase (ticket sau, khi có upload thật).
- Gói Premium / URL ký (SK-088, đang tạm tắt).

## Tiêu chí nghiệm thu (epic)
- [x] SK-123 và SK-124 done. *(`a91cdcc`, `28ca674`.)*
- [x] `.app` Debug đo cùng một cách trước/sau, sau ≤ 200 MB. *(SK-164 tester lượt máy 1, 11/12: `du -sh` 153M, tổng byte 147.464.489 B (~140,6 MiB), `pack/` 84M; trước (SK-120) 657 MiB / 577.976.788 B; giảm ~76%.)*
- [x] Không gửi dữ liệu trẻ khi tải: chỉ `GET` file tĩnh theo đường dẫn nội dung, không query, không header định danh. *(SK-164 tester, `SK124DownloadUITests.testDownloadThenOpen` với máy chủ tĩnh cục bộ trên `content/.build/r2-dryrun`: 1 142 yêu cầu, 0 không phải `GET`, 0 có query; header chỉ `accept`, `accept-encoding`, `accept-language`, `connection`, `host`, `user-agent`; unit `requestsAreBareGets`, `manifestRequestIsBareConditionalGet` đạt.)*

## Phụ thuộc
SK-119, SK-120 done. Hosting: **Duy chốt 06/12: Cloudflare R2**.

## Quyết định đã ghi
- **Duy chốt 06/12: hosting là Cloudflare R2** (egress 0, API tương thích S3). Thay câu hỏi mở cũ "Supabase Storage hay CDN khác". Khớp `technical-plan.md` B4.3 (asset và gói free trên R2 từ 28/10).
- (pm 06/12) Upload R2 là "gửi ra dịch vụ ngoài": lần đầu phải đợi Duy xác nhận trong `cho-duy.md` mục 1c; agent chỉ làm `--dry-run` / `--out-dir` và test bằng server tĩnh local.
- (pm 06/12) Secret R2 chỉ ở `tools/content-cli/.env` trên máy Duy (gitignore), không vào app, không vào git. App chỉ cần URL đọc công khai (`SK_CONTENT_BASE_URL`).
- (pm 06/12) Không khoá bài (`syllabus.md` mục 6), nên "mở khoá" nghĩa là bé chạm chủ đề chưa có trên máy. Premium tạm tắt; khi bật lại thì cổng trả phí đứng trước bước tải.
- (pm 06/12) Tách thành SK-123 (pipeline) và SK-124 (app + UI) để dev và ios-dev làm song song theo hợp đồng manifest ghi ở SK-123.
- (pm 11/12) **Đóng epic.** Ba tiêu chí đạt (số đo ở lượt máy SK-164, xem SK-164 Quyết định (f)). Upload R2 thật nằm ngoài phạm vi epic và vẫn chờ Duy ở `cho-duy.md` mục 1c; khi Duy xác nhận, upload lần đầu làm theo một ticket riêng (dev `publish --confirm`, ios-dev thử trên máy thật).

## Thảo luận

## Câu hỏi còn mở
- (→ Duy) Tạo bucket R2 và xác nhận cho lần upload đầu: `cho-duy.md` mục 1c.
