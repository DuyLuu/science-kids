# SK-122 · Nợ nhỏ SK-119/SK-120: giọng mascot `ui-voice` sang Opus, README content-cli, dọn cache hỏng

Trạng thái: done `697e633` (lượt 12) · Ngày: 2026-12-06 · Phụ trách: dev (content-cli) + ios-dev (phát clip app-line) → tester · Tester: tester
Nguồn: lệnh Duy 06/12 (lượt 12); nợ ghi ở [SK-119](SK-119-audio-opus-trim-silence.md) dòng trạng thái và [SK-120](SK-120-shrink-images-heic.md).

## Mục tiêu
Bản cài nhẹ thêm và pipeline có tài liệu đúng: clip giọng mascot (`ui-voice`, SK-059) cùng định dạng Opus `.caf` như clip bài, README content-cli mô tả bước audio Opus và ảnh WebP, cache hỏng bước 1 của SK-119 được dọn.

## Phạm vi
- dev: đo `content/.build/ui-voice` (số clip, byte, định dạng m4a). Nếu chuyển sang Opus 16 kbps `.caf` (cùng bước cắt lặng/mã hoá của `src/audio-opus.ts`, 960 frames/packet) giảm đáng kể hoặc để đồng nhất thì làm; nếu ui-voice quá nhỏ (vd < 5 MB) hoặc rủi ro cao thì ghi lý do không làm vào "Quyết định đã ghi". `check-pack`/kiểm ui-voice theo định dạng mới.
- dev: `tools/content-cli/README.md` thêm mục "Audio gói: cắt lặng + Opus `.caf`" (SK-119) và "Ảnh gói: WebP theo vai trò" (SK-120: bảng cỡ, q, cờ `--image-format`, `--webp-cache`, `--webp-jobs`, `--min-free-swap-gb`, van an toàn khi ảnh > 160 MB).
- dev: dọn file cache bước 1 hỏng trong `content/.audio-opus` (~800 MB), giữ bước 2 đang dùng (không phải build lại tts); cache cục bộ, không phải dữ liệu thật.
- ios-dev (nếu ui-voice đổi định dạng): kiểm chỗ app nạp clip app-line (đuôi cứng `.m4a`?), sửa để đọc `.caf`; `embed-content-pack.sh` đã chép cả `*.caf` và `*.m4a`.

## Ngoài phạm vi
Clip mới, đổi lời mascot; tách gói (SK-121).

## Tiêu chí nghiệm thu
- [x] ui-voice: hoặc mọi clip là `.caf` Opus 960 frames/packet (`afinfo`), số clip không đổi, app phát được (iPhone 16 tắt tiếng: clip app-line `prepareToPlay` true EN + VI, 0 fail); hoặc quyết định không đổi có số đo và lý do.
- [x] README content-cli có 2 mục trên, khớp cờ thật trong `src/cli.ts`.
- [x] `content/.audio-opus` không còn file bước 1; build lại gói dùng cache (không mã hoá lại 49.379 clip), `check-pack` exit 0 hoặc lý do không cần build.

## Phụ thuộc
SK-119 done `e4d9ab5`, SK-120 done `c1f14a8`.

## Quyết định đã ghi
- **dev 06/12, ui-voice: KHÔNG chuyển sang Opus.** Số đo `content/.build/ui-voice`: 21 file (20 clip `.m4a` AAC + `manifest.json`), 772.087 byte clip (~0,77 MB; `du` 800 KB). Ngưỡng ticket "< 5 MB thì không làm": chỉ tiết kiệm được ~0,6 MB trên bản cài ~627 MB (0,1%), mà phải đổi đuôi trong manifest, test và đường nạp của app. Không đáng rủi ro. Số clip, tên file, manifest giữ nguyên; `src/ui-voice/source.ts` không đổi. Ghi chú: `apps/ios/scripts/embed-content-pack.sh` đã chép cả `*.caf` lẫn `*.m4a` vào `ui-voice/` nên nếu sau này đổi sang `.caf` thì phía nhúng đã sẵn sàng (ios-dev kiểm app đọc tên file từ `manifest.json` hay ghép đuôi `.m4a`). Việc ios-dev trong ticket này: không có.
- **dev 06/12, cache bước 1:** `content/.audio-opus/index.json` có 98.758 entry: 49.379 `step_version 1` (hỏng, caf 961-968 frames/packet) và 49.379 `step_version 2` (đang dùng, khoá khác nên file khác tên). Xác định theo `step_version` trong index và kiểm không file nào dùng chung với bước 2; xoá 98.758 file (`caf/` + `ogg/` của bước 1) và entry của chúng, ghi lại `index.json` (bản cũ lưu ở scratchpad). Trước: `du` 1.635.972 KB (~1,56 GiB, 98.758 caf + 98.758 ogg, index 75 MB); sau: 818.020 KB (~0,78 GiB; 49.379 caf + 49.379 ogg, index 39 MB), giảm ~818 MB. (Ticket ghi ~800 MB: đúng.)
- **dev 06/12, README:** thêm mục "Audio gói: cắt lặng + Opus `.caf` (SK-119)" và "Ảnh gói: WebP theo vai trò (SK-120)", thêm 7 cờ vào bảng cờ `build`, sửa cấu trúc gói và đoạn check-pack. **Van an toàn ảnh > 160 MB không có trong code** (SK-120 chỉ ghi quy trình làm tay hạ q70): README ghi đúng như vậy. Sửa luôn dòng usage trong `src/cli.ts` ghi `assets/<sha256>.jpg` thành `.webp`.

## Thảo luận
**dev 06/12:** xong phần dev, chưa commit, chưa chạy tts, `pgrep xcodebuild` rỗng trước khi build.
- **Build lại gói để kiểm cache:** `cd tools/content-cli && node src/cli.ts build $(find ../../content/.build/tts -name '*.json' | sort) --min-app-version 0.4.0 --require-lang en,vi --min-free-swap-gb 0.2` mất 46 giây (không mã hoá lại: cache `.audio-opus` 818.020 KB và `.images-webp` không đổi), **`content_version` vẫn `1aabbff1478e`** (ui-voice không đổi, cache chỉ bỏ phần thừa), 55.038 asset (audio 49.379 `.caf`, ảnh 5.659 `.webp`). `CHECK_PACK_IMAGE_COUNT=5659 sh tools/content-cli/scripts/check-pack.sh content/.build/pack`: **OK, exit 0** (5.659 ảnh, 158,7 MB). `tsc --noEmit` sạch. Không có test mới (không đổi logic).
- **Không việc cho ios-dev**; gói nhúng đang dùng vẫn đúng, không cần nhúng lại. Tester: không cần chạy simulator cho ticket này; chỉ kiểm README khớp cờ (`node src/cli.ts --help`) và `du -sk content/.audio-opus` ~818 MB.
- **File đổi để commit:** `/Users/buiduyluu/Documents/personal/science-kids/tools/content-cli/README.md`, `/Users/buiduyluu/Documents/personal/science-kids/tools/content-cli/src/cli.ts` (một dòng usage), `/Users/buiduyluu/Documents/personal/science-kids/docs/backlog/SK-122-audio-ui-voice-opus-cleanup.md`. Cache `content/.audio-opus` ngoài git (đã dọn).
- **→ pm:** tiêu chí 1 chọn nhánh "không đổi, có số đo và lý do"; tiêu chí 2 và 3 đạt. Chờ tester xác nhận rồi đánh dấu done.

- **tester 06/12:** ĐẠT, không chạy simulator. (1) ui-voice: 20 clip `.m4a`, `du` 800 KB, lý do không đổi có ghi (nhánh "không đổi"). (2) README có mục Opus `.caf` và WebP; mọi cờ README nêu đều có trong `src/cli.ts` (chỉ `--only-group`, `--test` không có trong cli nhưng không thuộc diff này); bảng 800/640/512 và q80/75/85 khớp `src/images-webp.ts`; diff `cli.ts` chỉ 1 dòng usage. (3) `.audio-opus/index.json` 49.379 entry toàn `step_version` 2, 49.379 `.caf`, `du` 818.020 KB; `catalog/v1/manifest.json` `content_version` `1aabbff1478e`. Không chạy lại check-pack (theo lệnh).

## Câu hỏi còn mở
