# @science-kids/web

Bản web của Science Kids (kế hoạch: `docs/web-plan.md`, ticket SK-200 trở đi). Next.js xuất tĩnh, không server; nội dung tách khỏi app. Node 24, npm.

```sh
npm install
npm run dev          # http://localhost:3000 + server nội dung http://localhost:4100
npm run build        # out/ (đặt SK_DIST_DIR thì ra thư mục đó)
npm run preview      # phục vụ bản đã build + nội dung
npm test             # node:test
npm run typecheck
npm run test:e2e     # Playwright với Google Chrome của máy, tắt tiếng
```

`npm run dev` cần `content/.build/pack`, `content/.audio-opus`, `content/.build/ui-voice` đã có (do `tools/content-cli` tạo); thiếu `.content/` thì tự chạy `npm run content`. Gói đổi thì chạy lại `npm run content`.

| Biến | Ý nghĩa |
| --- | --- |
| `PORT` | cổng web (3000). Chạy song song: `32<số ticket>` |
| `SK_DIST_DIR` | thư mục build riêng, ví dụ `.next-204` |
| `SK_CONTENT_PORT` | cổng nội dung (4100), đang chạy thì dùng lại |
| `NEXT_PUBLIC_CONTENT_BASE_URL` | nơi app đọc nội dung |
| `NEXT_PUBLIC_SK_DEBUG=1` | bật `/dev/*`, `&step=`, kiểm bài bằng zod |

Sinh file (được commit): `npm run strings` (từ `Localizable.xcstrings`), `npm run art`, `npm run texture` (nền giấy `src/styles/paper.webp` từ token `illustration.background_*`), và `npm run export:css` trong `packages/design-tokens`. Kiểm: `npm run check:strings`; `npm run check:css` chạy trong `packages/design-tokens`.

## Kiểm toàn bộ (SK-208)

Mỗi lúc một server preview. `--output` riêng để Playwright không xoá kết quả cũ trong `test-results/`.

```sh
# 1. Quét mọi bước của 228 bài (khoảng 30 phút), bản xuất có cờ debug
SK_DIST_DIR=.next-208 NEXT_PUBLIC_SK_DEBUG=1 npm run build && PORT=3208 SK_DIST_DIR=.next-208 npm run preview
SK_SWEEP=1 PORT=3208 npx playwright test e2e/208/sweep-all.spec.ts --workers=1 --output=test-results/208-tmp   # SK_SWEEP_ONLY=<đầu id> để quét một bài

# 2. Chín lượt trọn luồng (khoảng 10 phút), bản xuất như người dùng nhận
SK_DIST_DIR=.next-208r npm run build && PORT=3209 SK_DIST_DIR=.next-208r npm run preview
PORT=3209 npx playwright test e2e/208/full-lesson.spec.ts --workers=1 --output=test-results/208-tmp

# 3. So điểm, sao, XP, thứ tự lựa chọn với engine Swift (không cần simulator)
e2e/208/ios/build.sh /tmp/sk208-ios
node e2e/208/ios/compare.mjs /tmp/sk208-ios/sk
node e2e/208/ios/compare.mjs /tmp/sk208-ios/sk --records test-results/208-full
```

Phần B (kết quả ghi vào `test-results/208-b/`):

```sh
# Bản không debug ở 3209: bàn phím, giảm chuyển động, riêng tư, số nền
PORT=3209 npx playwright test e2e/208/journeys.spec.ts --workers=1 --output=test-results/208-tmp
PORT=3209 npx playwright test e2e/208/baseline.spec.ts --workers=1 --output=test-results/208-tmp   # khoảng 12 phút
# Bản debug ở 3208 (tắt 3209 trước): axe và chữ 200%, mạng và lưu trữ, việc cũ để lại
PORT=3208 npx playwright test e2e/208/a11y.spec.ts --workers=1 --output=test-results/208-tmp
PORT=3208 npx playwright test e2e/208/network.spec.ts --workers=1 --output=test-results/208-tmp
PORT=3208 npx playwright test e2e/208/leftovers.spec.ts --workers=1 --output=test-results/208-tmp
PORT=3208 npx playwright test e2e/208/round2.spec.ts --workers=1 --output=test-results/208-tmp      # giữ Enter, chuyển trang, máy hẹp (khoảng 25 phút)
PORT=3208 npx playwright test e2e/195 e2e/211 --workers=1 --output=test-results/208-tmp                 # chín cảnh động; `195/labels` đo nhãn ở 7 cỡ màn (khoảng 16 phút)
PORT=3208 npx playwright test e2e/197 --workers=1 --output=test-results/208-tmp                         # nhật thực: nhãn không chạm Mặt Trời và đĩa trăng (khoảng 1 phút)
PORT=3208 npx playwright test e2e/215 --workers=1 --output=test-results/208-tmp                         # câu ở Cài đặt so với giọng phát, ba nhóm tuổi (khoảng 12 phút)
SK_SHOT_DIR=<thư mục> PORT=3208 npx playwright test e2e/195/between.spec.ts --workers=1 --output=test-results/208-tmp  # chụp cảnh giữa các mốc để người xem
```

## Đưa lên mạng (SK-209)

**Chưa đưa gì lên.** Đang chờ Duy trả lời `docs/cho-duy.md` mục 23 (và 1c, 21c). Phương án viết ở đây: **Cloudflare Pages** cho app, **Cloudflare R2** cho nội dung (khuyến nghị 23a). Chọn hosting khác thì phần kiểm và dry-run giữ nguyên, phần header (`public/_headers`) phải viết lại.

Dòng có **[Duy làm]** là việc cần tài khoản, tốn tiền hoặc đưa thứ gì ra ngoài. Agent không tự làm.

### Kiểm trước, chạy trên máy, không gửi gì đi

Cần có trên máy:

- **Node 24** và `npm`; **Google Chrome** (các test `e2e/` dùng Chrome của máy).
- Nội dung đã dựng: `npm run content` đọc `content/.build/pack`, `content/.audio-opus` và `content/.build/ui-voice`. Ba thư mục này không nằm trong git, **máy mới clone không có**: làm trên máy đã có gói, hoặc dựng lại bằng `tools/content-cli` (xem `tools/content-cli/README.md`; cần cả công cụ sinh giọng đọc).

```sh
cd apps/web
npm install                               # lần đầu trên máy mới
npm run content                           # dựng .content từ gói đã build
NEXT_PUBLIC_CONTENT_BASE_URL=https://<tên miền nội dung> npm run release:check
npm run release:check -- --local          # chưa có tên miền: thử với nội dung ở localhost, KHÔNG đưa bản này lên
npm run release:content -- --dry-run --web-origin https://<tên miền web>
```

- `release:check` chạy `check:css`, `export-strings --check`, `typecheck`, `npm test`, build từ thư mục trống vào `.next-release`, còn với `--local` thì vào `.next-trial` (đổi bằng `SK_DIST_DIR`; `--local` không được ghi vào `.next-release`; `out/` không bị đụng). Lượt không `--local` xoá `.next-release` cũ ngay từ đầu, nên đỏ giữa chừng thì không còn bản cũ để đẩy, ghi CSP vào từng trang rồi soát bản xuất: trang `/dev`, bản debug, khoá bí mật, đường dẫn máy, CSP, `noindex`, `robots.txt`, `_headers`, giới hạn file của Pages.
- **Chỉ đưa lên `.next-release` do `release:check` hoặc `release:build` (không `--local`) tạo ra.** `npm run build` thường không có CSP. Soát lại một thư mục: `npm run release:inspect -- .next-release`.
- `release:content -- --dry-run` cần `.content/` đúng gói (`npm run content`). Ghi `test-results/release-content/plan.tsv` (từng file theo thứ tự đẩy, header, có trong gói iOS chưa) và `cors.json`.
- Thử CSP trên máy với đúng header (cần `npm run content` trước):

```sh
NEXT_PUBLIC_CONTENT_BASE_URL=http://localhost:4209 npm run release:build -- --local   # vào .next-trial
PORT=3209 SK_CONTENT_PORT=4209 node scripts/release/serve.mjs      # cửa sổ riêng
SK_RELEASE=1 PORT=3209 npx playwright test e2e/209 --workers=1 --output=test-results/209-tmp
PORT=3209 npx playwright test e2e/208/full-lesson.spec.ts --grep "390x844" --workers=1 --output=test-results/209-tmp
```

### Header, cache, CORS

| Chỗ | Đặt gì | Ở đâu |
| --- | --- | --- |
| Mỗi trang | CSP đầy đủ (`default-src 'none'`, script chỉ `'self'` và hash của trang đó, mạng chỉ app và server nội dung) | thẻ `<meta>` do `release:build` ghi |
| App | `frame-ancestors 'none'`, `X-Frame-Options`, `Referrer-Policy: no-referrer`, `nosniff`, `X-Robots-Tag: noindex` | `public/_headers` |
| App, `/_next/static/*` | giữ một năm | `public/_headers` |
| Nội dung `assets/*` | `Content-Type` theo đuôi, giữ một năm | đặt lúc đẩy (xem `plan.tsv`) |
| Nội dung `v1/*` | giữ 300 giây (tên không đổi giữa các bản) | đặt lúc đẩy |
| Bucket | CORS chỉ tên miền web, `GET` và `HEAD` | `cors.json` |

### Các bước lần đầu

1. **[Duy làm]** Trả lời 23a (hosting, tên miền), 23b (ai vào được), 23c (quyền riêng tư), 23d (cho đưa nội dung lên).
2. **[Duy làm]** Tài khoản Cloudflare, bật R2, tạo bucket và khoá API như `cho-duy.md` 1c (dùng chung bucket với app iOS). R2 miễn phí 10 GB lưu trữ, 1 triệu lượt ghi và 10 triệu lượt đọc mỗi tháng; có thể đòi thẻ khi bật.
3. **[Duy làm]** Địa chỉ công khai của nội dung. Tên miền riêng (**tốn tiền**, phải là zone trong cùng tài khoản Cloudflare) hoặc `r2.dev`. `r2.dev` bị giới hạn tốc độ, không có cache, Cloudflare chỉ cho dùng để phát triển: đủ cho Duy tự thử, không đủ cho nhóm thử.
4. **[Duy làm]** Tạo dự án Pages kiểu Direct Upload (không nối git): `npx wrangler login`, rồi `npx wrangler pages project create --production-branch=main` (lần đầu `npx` tải wrangler). Ghi lại địa chỉ `https://<dự án>.pages.dev`.
5. **[Duy làm]** Nếu chọn 23b (a): dự án Pages, Settings, **Enable access policy**. Mặc định chỉ khoá bản preview; muốn khoá cả `<dự án>.pages.dev` phải bỏ dấu `*` ở hostname của policy rồi bật lại lần nữa (trang "Known issues" của Pages). Access chỉ khoá app: **file nội dung trên R2 ai có địa chỉ vẫn tải được**.
6. Biến lúc build (đặt trong cửa sổ terminal, mẫu tên ở `.env.example`; Pages không cần biến nào vì build ở máy):
   `export NEXT_PUBLIC_CONTENT_BASE_URL=https://… SK_WEB_ORIGIN=https://<dự án>.pages.dev`
7. `npm run content`, rồi `npm run release:content -- --dry-run`. Đọc các dòng "CHÚ Ý".
8. **[Duy làm]** Dán `cors.json` vào bucket: Settings, **CORS policy**, tab JSON.
9. **[Duy làm] Đẩy nội dung: chưa có lệnh.** Sau khi Duy trả lời 23d, dev viết đường đẩy theo đúng `plan.tsv` (dùng lại phần ký S3 của `tools/content-cli/src/publish/`), thứ tự `assets/` trước, `v1/index.json` cuối; **[Duy làm]** hoặc cho phép chạy lần đầu.
10. `npm run release:check` xanh (không `--local`).
11. **[Duy làm]** Đẩy app, soát ngay trước khi đẩy (soát đỏ thì `&&` chặn lệnh đẩy):

    ```sh
    npm run release:inspect -- .next-release && npx wrangler pages deploy .next-release --project-name <dự án> --branch=main
    ```

    Phải ghi `--branch`: không ghi thì wrangler lấy tên nhánh git đang đứng ([mã nguồn `pages/deploy.ts`](https://github.com/cloudflare/workers-sdk/blob/main/packages/wrangler/src/pages/deploy.ts), `git rev-parse --abbrev-ref HEAD`), và nhánh khác nhánh production của dự án (`main`, đặt ở bước 4) chỉ ra bản preview ([Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)). Đây là tên nhánh khai với Pages, không cần đang đứng ở nhánh git `main`.
12. Kiểm bản trên mạng: `curl -sI https://<web>/ | grep -i -E 'content-security|referrer|frame|robots'`; mở một bài trên iPhone, iPad, laptop; chạy lại mục 7 của SK-208 (chỉ có app và server nội dung).

Đừng bật Web Analytics, Rocket Loader hay tính năng nào chèn script của Cloudflare: CSP sẽ chặn, và dự án không dùng đo đạc bên thứ ba.

### Các lần sau

Nội dung đổi: bước 7, rồi **[Duy làm]** bước 9 (chưa có lệnh). App đổi: bước 10, rồi **[Duy làm]** bước 11. Cả hai: nội dung trước, app sau.

### Quay lại bản trước

- **App [Duy làm]:** dashboard, Workers & Pages, dự án, Deployments, menu ba chấm của bản cũ, **Rollback to this deployment**. Chỉ quay về được bản production; bản quá 30 ngày bị xoá, trừ 100 bản gần nhất và bản đang chạy.
- **Nội dung [Duy làm]:** file trong `assets/` không bao giờ bị ghi đè hay xoá; `v1/` thì bị ghi đè. Vì vậy trước mỗi lần đẩy, giữ lại `v1/` và `plan.tsv` của bản đó (ngoài repo): `cp -R .content/v1 <thư mục lưu>/<content_version>`. Quay lại là đẩy lại `v1/` đã lưu lên bucket (chờ tối đa 300 giây cho cache); **chưa có lệnh cho việc này**, dev viết cùng đường đẩy ở bước 9.

Số liệu giới hạn đọc ngày 23/12/2026 ở developers.cloudflare.com: `pages/platform/limits` (20.000 file, 25 MiB một file, 100 luật `_headers`, 2.000 ký tự một dòng), `pages/configuration/headers`, `pages/configuration/rollbacks`, `pages/configuration/preview-deployments`, `pages/platform/known-issues`, `r2/pricing`, `r2/buckets/public-buckets`, `r2/buckets/cors`.

## Chỗ cắm của các ticket

| Việc | File |
| --- | --- |
| Màn của một route | `src/features/<tên>/index.tsx` |
| Chữ mới | `src/features/<tên>/strings.json`, dạng `{"khoá": {"en": "…", "vi": "…"}}`, tham số `{0}` |
| Renderer trong bài | `src/features/<tên>/register.ts` (hợp đồng ở `features/lesson/registry.ts`) |
| Âm thanh thật | `createSpeech` trong `src/audio/index.ts` (hợp đồng `audio/types.ts`) |
| Lưu thật | `createProgressStore` trong `src/progress/index.ts` (hợp đồng `progress/types.ts`) |

Trong một bài: vỏ bài vẽ đầu trang và chọn renderer; renderer của bước tự đọc lúc mở bằng `useOpeningSpeech` (`features/lesson/use-opening-speech.ts`) và tự vẽ nút đi tiếp (đầu `registry.ts`).

Khoá sau SK-200: `registry.ts`, `use-opening-speech.ts`, `audio/types.ts`, `progress/types.ts`, `src/content/*`, `src/i18n/*`, `src/ui/*`, `src/services.tsx`, `src/app/**`, `package.json`, `next.config.ts`.

Trong màn: màu, chữ, bóng lấy từ biến `--sk-…` (`styles/tokens.css`), lớp chữ `sk-type-*`; mảnh giấy ở `src/ui`; chuyển động đặt trong `@media (prefers-reduced-motion: no-preference)`. Đặt `data-age` để đổi cỡ vùng chạm và bo góc (`PaperFrame age=…`).
