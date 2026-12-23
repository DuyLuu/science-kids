# SK-209 · Web: chuẩn bị đưa lên mạng

Trạng thái: phần chuẩn bị done 23/12 · phần đưa lên mạng chờ Duy (`cho-duy.md` 23) · Ngày: 2026-12-22 · Phụ trách: dev → Duy · Tester: tester
Nguồn: [web-plan.md](../web-plan.md) mục 11; [cho-duy.md](../cho-duy.md) mục 23, 1c, 21c; `technical-plan.md` B19, B20; Duy giao 22/12

## Mục tiêu
Khi Duy chọn hosting và mức công khai, đưa bản web lên chỉ còn vài lệnh đã thử khô.

## Phạm vi
**Được sửa:** `apps/web/scripts/release/**`, `apps/web/README.md`, `apps/web/public/` (chỉ `robots.txt`, file header của hosting).

### Dev làm ngay, không gọi dịch vụ ngoài
- `npm run release:check`: build sạch, chạy `check:css`, `export-strings --check`, `typecheck`, `npm test`, kiểm `out/` không chứa trang `/dev`, khoá bí mật hay đường dẫn máy.
- `npm run release:content -- --dry-run`: danh sách file sẽ đẩy (JSON, `.webp`, `.ogg`, `.caf`), tổng dung lượng, phần đã có từ gói iOS theo sha, header `Content-Type` và `Cache-Control` (file theo sha giữ một năm, `index.json` ngắn), CORS chỉ cho tên miền của web.
- Header bảo mật: CSP chỉ cho app và server nội dung, `Referrer-Policy: no-referrer`, chặn nhúng khung. `robots.txt` và thẻ `noindex` tới khi Duy cho mở.
- Hướng dẫn từng bước trong README cho phương án Duy chọn: tạo dự án, biến môi trường, đẩy nội dung, đẩy app, quay lại bản trước.

### Chờ Duy (`cho-duy.md` mục 23)
Tạo tài khoản, bucket, tên miền; đẩy thật lần đầu; bật công khai; chính sách quyền riêng tư.

## Ngoài phạm vi
Upload thật, tạo tài khoản, mua tên miền, CI tự đẩy, đăng nhập, trang giới thiệu.

## Tiêu chí nghiệm thu
- [x] `release:check` xanh trên bản sạch; chèn thử một trang `/dev` vào `out/` thì đỏ. *(23/12: chạy với `--local`, vào `.next-209`; chèn vào bản sao của thư mục đó, không phải `out/`.)*
- [x] `--dry-run` in đủ số file và dung lượng, không mở kết nối ra ngoài (chạy khi tắt mạng vẫn xong).
- [x] Phục vụ `out/` ở máy với đúng header CSP: trọn một bài chạy không vi phạm CSP.
- [x] README đủ để người chưa đọc code làm theo; mỗi bước tốn tiền hoặc cần tài khoản ghi rõ "Duy làm". *(23/12: tester và phiên chính đọc đối chiếu với mã; chưa ai làm theo trên máy mới.)*
- [x] Không có secret nào trong git; biến cần khai nằm ở `.env.example` không giá trị.
- [ ] (sau khi Duy trả lời) Bản trên mạng mở được trên iPhone, iPad, laptop; chạy lại mục 7 của SK-208 với tên miền thật.

## Phụ thuộc
Phần dev: SK-208. Phần đưa lên: `cho-duy.md` 23a, 23b, 23c, 23d.

## Quyết định đã ghi
- (22/12, pm) Nội dung không đặt cùng chỗ với app: khoảng 55.000 file, vượt giới hạn số file của hosting tĩnh thông thường (dev kiểm lại con số của gói Duy chọn).

- (23/12, dev) **CSP đặt trong `<meta>` của từng trang, phần còn lại ở header.** Next viết 7–8 script nội tuyến mỗi trang, khác nhau theo trang và theo bản build. Gộp 33 hash của cả bản xuất vào một header là khoảng 1.800 ký tự chỉ riêng hash, quá 2.000 ký tự một dòng của Pages khi thêm các chỉ thị khác; luật header theo từng đường dẫn thì trang 404 (đường dẫn bất kỳ) không có CSP. `<meta>` không có giới hạn đó, đi theo file nên đổi hosting vẫn còn. `frame-ancestors` không đặt được trong `<meta>` nên ở `public/_headers`. Không có `unsafe-inline` hay `unsafe-eval` cho script; `style-src` có `'unsafe-inline'` vì HTML xuất ra có thuộc tính `style=""`.
- (23/12, dev) Bản đưa lên chỉ do `release:build` tạo (xoá thư mục xuất, build với `NEXT_PUBLIC_SK_DEBUG=0`, ghi CSP). Thư mục mặc định `.next-release` (với `--local` là `.next-trial`), không phải `out/`, để không đè bản đang chạy thử. `0` chứ không bỏ trống: bỏ trống thì mã debug còn nằm trong gói JS. `npm run build` thường bị `release:inspect` báo đỏ.
- (23/12, dev) Thiếu `NEXT_PUBLIC_CONTENT_BASE_URL` hoặc địa chỉ không phải https thì dừng; thử trên máy phải gõ `--local`, để bản trỏ về localhost không lên mạng do quên.
- (23/12, dev) Cache: `assets/*` một năm; **mọi** file `v1/*` (không chỉ `index.json`) 300 giây, vì tên không đổi giữa các bản. CORS một origin https, `GET`/`HEAD`.
- (23/12, dev) `noindex` đã có sẵn ở `src/app/layout.tsx`, không sửa; thêm `X-Robots-Tag` và `robots.txt`.

## Câu hỏi còn mở
Toàn bộ mục 23 trong `cho-duy.md`.

## Thảo luận
- (23/12, dev) Đã làm phần "Dev làm ngay". Kết quả:
  - `release:check --local`: `check:css`, `check:strings`, `typecheck` xanh, `npm test` 125/125, build và soát `.next-209`: 182 file, 2,29 MB, xanh.
  - Đỏ đúng khi: chèn `/dev`, khoá AWS giả, đường dẫn máy (trên bản sao bản release); build debug thật (7 lỗi); thiếu địa chỉ nội dung. Các ca còn lại ở `test/release.test.mjs` (12 ca).
  - CSP sau `scripts/release/serve.mjs`: `e2e/209` 3/3 (có ca đối chứng script chèn và địa chỉ lạ bị chặn), `e2e/208/full-lesson` ba lượt 390×844 (Explorer, Discoverer cảnh động, Scientist thí nghiệm) 3/3, không lỗi console.
  - Dry-run (chạy trong `sandbox-exec` cấm mạng): 100.914 file, 773,1 MB; trùng gói iOS 53.143 file, 446,0 MB; còn lại 47.771 file, 327,1 MB.
  - Chưa kiểm: trên Cloudflare thật (header của `_headers` có đè được `Referrer-Policy` mặc định, trang 404), Safari (nhánh clip `.caf`), README do người chưa đọc mã làm theo.
- → pm: (1) số file nội dung là **100.914**, không phải khoảng 55.000 như quyết định 22/12 (web có thêm `.ogg`). (2) `cho-duy.md` 23a ghi "tên phụ miễn phí trước" chỉ đúng cho app: nội dung không có tên miền riêng thì chỉ có `r2.dev`, bị giới hạn tốc độ và không cache, Cloudflare chỉ cho dùng để phát triển. Cho nhóm thử thì cần tên miền (tiền, Duy quyết). (3) 23b (a): Access chỉ khoá app, file trên R2 ai có địa chỉ vẫn tải được. Nên ghi cả ba vào mục 23.
- → dev (sau khi Duy trả lời 23d): viết đường đẩy nội dung theo `plan.tsv`. *(Phiên chính, 23/12: `pack-split` mang mã `18d78adbda84` vì đó là bản đã tách của chính gói `fe46d6b70b81`; 55.204 asset hai bên trùng hết, mọi ảnh và clip `.caf` của web đều có trong đó. Không phải tách lại. Dry-run nay so file, không so mã gói.)*
- → dev (đề xuất, chưa làm): `v1/` bị ghi đè tại chỗ nên quay lại bản nội dung trước phải đẩy lại `v1/` đã lưu. Đặt `v1/` theo phiên bản (ví dụ `v1/<content_version>/`) thì quay lại chỉ là build lại app; phải sửa `build-content.mjs` và `src/content/client.ts`, ngoài phạm vi ticket này.
- → tester: khi đẩy thật, kiểm clip `.caf` dùng chung với iOS: nếu CDN đã cache bản tải không có `Origin` thì Safari cũ có thể bị CORS chặn (chưa kiểm được ở máy).
- (23/12, tester) **PASS có điều kiện.** Bản xuất hiện tại sạch và chạy đúng; còn lỗi ở README và chỗ `inspect` bỏ sót (chưa có thứ nào trong đó nằm trong bản hiện tại).
  - Đã chạy: `release:check -- --local` XANH (`npm test` 125/125; 182 file, 2.29 MB). `e2e/209` 4/4 (thêm ca trang 404 và `/dev` trả 404 có CSP). `e2e/208/full-lesson` 820×1180 và 1280×640: 6/6. Dry-run dưới `sandbox-exec` cấm mạng: 100.914 file, 773.140.876 byte, đếm độc lập khớp; không `--dry-run` thoát mã 2.
  - Dry-run nay in trùng gói iOS 53.117 file, còn 47.797, thiếu 26 ảnh/.caf, gói đã build là `e9423f0c24f2` còn `.content` là `fe46d6b70b81` (nội dung đã build lại sau lượt của dev). Trước khi đẩy: `npm run content` và tách lại gói iOS.
  - → dev, lỗi (README, `check.mjs`):
    1. `release:check -- --local` ghi vào chính `.next-release`, thư mục mà bước 11 đẩy lên. Làm theo "Kiểm trước" rồi bỏ qua hoặc đỏ sớm ở bước 10 thì bước 11 đẩy bản trỏ localhost hoặc bản cũ. Đề nghị: `--local` mặc định thư mục khác, và bước 11 chạy `release:inspect` (không `--local`) ngay trước `wrangler`.
    2. "Quay lại bản trước", mục Nội dung ("đẩy lại `v1/` cũ") đưa file ra ngoài mà không có **[Duy làm]**, cũng chưa có lệnh. "Các lần sau" (bước 7, 9) và tiêu đề bước 9 nên ghi rõ ai đẩy.
    3. (cần kiểm, chưa thử được) Bước 11: `wrangler pages deploy` lấy tên nhánh git đang đứng; nhánh khác nhánh production của dự án (đang là `design/play-ui-discoverer`) thì chỉ ra bản preview. Thêm `--branch=<nhánh production>`.
  - → dev, lỗi (`inspect.mjs`, tái hiện trên bản sao bản xuất, đều XANH):
    4. Khoá giả không bị bắt: `AIza…`, `ghp_…`, `github_pat_…`, `sbp_…`, `sk_live_…`, `sk_` + 48 hex, `sk-svcacct-…`, `ASIA…`, `xoxb-…`, `https://user:mật-khẩu@host`. Giá trị của biến tên `*_KEY` (ví dụ `GEMINI_KEY`) cũng lọt.
    5. `_headers`: luật `/home/*` phía sau gỡ `! Content-Security-Policy` hoặc đè `Referrer-Policy: unsafe-url` vẫn xanh; `frame-ancestors 'none' *` vẫn xanh; bỏ `X-Frame-Options`, `nosniff` vẫn xanh.
    6. File làm đổi hành vi của Pages hoặc không nên lên mạng vẫn xanh: `_redirects` sang tên miền ngoài, `_worker.js`, trang `.htm`/`.HTML` không CSP, `.git/config`, `.dev.vars`, `.npmrc`, `*.sql`, `*.zip`. Đề nghị danh sách đuôi được phép.
  - → dev, góp ý:
    7. `.gitignore` chỉ bỏ qua `.env`; `apps/web/.env.local`, `.env.production` commit được.
    8. `release:build` nhận `https://user:pw@host` (mật khẩu vào gói JS), `https://192.168.x`, `https://[::1]`.
    9. `inspect` cũng xanh khi thẻ CSP nằm trong chú thích HTML hoặc cuối `body`, `robots.txt` thêm `Allow: /`, origin `https://0.0.0.0`. Chỉ xảy ra khi sửa tay sau build.
    10. README "Kiểm trước": nhắc Node 24, Google Chrome, và `npm run content` cần `content/.build`, `.audio-opus` (máy mới clone chưa có); khối "Thử CSP" cần `npm run content` trước.
  - Chưa kiểm: Cloudflare thật, Safari, thiết bị cảm ứng thật, `npm install` trên máy mới, build debug thật (chỉ thử dấu debug giả), `390×844` (dev đã chạy).
- (23/12, dev) **Sửa theo tester**, mục 1 → 10:
  - (1) `--local` ghi vào `.next-trial` và bị từ chối nếu trỏ vào `.next-release`; `release:check` thật xoá `.next-release` cũ ngay từ đầu; bước 11 README soát rồi mới đẩy (`&&`). (2) Thêm **[Duy làm]**, ghi rõ chỗ chưa có lệnh. (3) Đúng: wrangler lấy nhánh git khi không có `--branch` (mã nguồn `workers-sdk/packages/wrangler/src/pages/deploy.ts`); README thêm `--production-branch=main` lúc tạo dự án và `--branch=main` lúc đẩy.
  - (4) thêm các dạng khoá và URL có mật khẩu; biến `*_KEY` và `NEXT_PUBLIC_*` tên như bí mật. (5) `_headers`, `robots.txt` phải trùng file của repo, nội dung `_headers` được soát riêng. (6) danh sách file được phép thay cho danh sách cấm. (7) một hàm kiểm địa chỉ chung (`scripts/release/address.mjs`). (8) thẻ CSP phải thật sự nằm trong `<head>`, trước mọi script.
  - (9, 10) README nhắc Node 24, Chrome, `content/.build`; `.gitignore` gốc bỏ qua `.env.*`, giữ `.env.example` (không file đang theo dõi nào bị ảnh hưởng).
- (23/12, phiên chính) **Kiểm lại sau khi sửa:** chèn 28 ca vào bản sao bản xuất (mọi ca tester nêu, cộng script lạ và script từ tên miền khác), 27 ca đỏ đúng ngay. Ca còn lại là `<script src>` từ tên miền khác: CSP chặn lúc chạy nhưng `inspect` xanh; đã thêm kiểm "tải từ nơi khác" và ca test, nay đỏ. Địa chỉ có mật khẩu, IP, localhost, http đều bị từ chối. `release:check -- --local` 132/132, bản xuất xanh. Đóng phần chuẩn bị.
