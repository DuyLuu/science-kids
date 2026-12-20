#!/bin/sh
# Kiểm một gói do `content-cli build` tạo, độc lập với code của build (shasum, stat, jq, grep; ảnh: sips của macOS).
# SK-120: ảnh là WebP (CHECK_PACK_IMAGE=jpg cho gói cũ build --image-format jpeg, chỉ dùng cho test của content-cli);
#   CHECK_PACK_IMAGE_COUNT=<n>: số ảnh phải đúng n (SK-120: 5659, đổi chỉ khi gói thay đổi hợp lệ).
# Ảnh: nguồn ngoài (6 trường credit), hình ghép (source "composed") và hình tự vẽ (source "Science Kids").
# Cách dùng: sh tools/content-cli/scripts/check-pack.sh [thư mục gói, mặc định content/.build/pack]
# Exit 0 = khớp hết, 1 = có chỗ lệch.
set -eu
PACK=${1:-content/.build/pack}
MANIFEST="$PACK/catalog/v1/manifest.json"
[ -f "$MANIFEST" ] || { echo "Không có $MANIFEST"; exit 1; }
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
fail=0

# 1. sha256 + size của mọi file thật (trừ manifest) so với manifest (pack.json của từng chủ đề + assets).
( cd "$PACK" && find . -type f ! -path ./catalog/v1/manifest.json ! -path ./catalog/v1/report-index.json ! -path './topics/*/*/files.json' | sed 's|^\./||' | LC_ALL=C sort | while read -r f; do
    printf '%s %s %s\n' "$(shasum -a 256 "$f" | cut -d' ' -f1)" "$(stat -f %z "$f")" "$f"
  done ) > "$TMP/disk"
jq -r '(.topics[] | "\(.sha256) \(.size) \(.path)"), (.assets[] | "\(.sha256) \(.size) \(.path)")' "$MANIFEST" | LC_ALL=C sort -k3 > "$TMP/manifest"
if diff "$TMP/manifest" "$TMP/disk" > "$TMP/diff"; then
  echo "sha256 + size: $(wc -l < "$TMP/disk" | tr -d ' ') file thật khớp manifest ($(jq '.topics | length' "$MANIFEST") pack.json, $(jq '.assets | length' "$MANIFEST") asset); không file nào thừa hay thiếu"
else
  echo "sha256 + size: LỆCH (< manifest, > file thật)"; cat "$TMP/diff"; fail=1
fi

# 1a. SK-123: gói tách (remote/): mỗi topic có files_path, sha256 của files.json = files_sha256, mọi file nó liệt kê có thật
#     với đúng sha256 + bytes, download_bytes = tổng bytes. Gói phẳng (manifest không có files_path): bỏ qua bước này, và
#     không được có files.json nào.
if [ "$(jq '[.topics[] | select(has("files_path"))] | length' "$MANIFEST")" = 0 ]; then
  stray_files=$(find "$PACK/topics" -type f -name files.json | wc -l | tr -d ' ')
  [ "$stray_files" = 0 ] || { echo "files.json: gói phẳng mà có $stray_files files.json"; fail=1; }
else
  bad_files=0; files_total=0
  for t in $(jq -r '.topics[] | @base64' "$MANIFEST"); do
    row() { printf '%s' "$t" | base64 -d | jq -r "$1"; }
    fp=$(row '.files_path // ""'); want_sha=$(row '.files_sha256 // ""'); want_bytes=$(row '.download_bytes // -1')
    [ -f "$PACK/$fp" ] || { echo "  thiếu files.json: $fp"; bad_files=$((bad_files + 1)); continue; }
    [ "$(shasum -a 256 "$PACK/$fp" | cut -d' ' -f1)" = "$want_sha" ] || { echo "  $fp: sha256 khác files_sha256 của manifest"; bad_files=$((bad_files + 1)); }
    jq -r '.files[] | "\(.sha256) \(.bytes) \(.path)"' "$PACK/$fp" > "$TMP/files-json"
    sum=0
    while read -r sha bytes f; do
      files_total=$((files_total + 1)); sum=$((sum + bytes))
      [ -f "$PACK/$f" ] && [ "$(stat -f %z "$PACK/$f")" = "$bytes" ] && [ "$(shasum -a 256 "$PACK/$f" | cut -d' ' -f1)" = "$sha" ] || { echo "  $fp: $f thiếu hoặc lệch sha256/bytes"; bad_files=$((bad_files + 1)); }
    done < "$TMP/files-json"
    [ "$sum" = "$want_bytes" ] || { echo "  $fp: tổng bytes $sum, manifest download_bytes $want_bytes"; bad_files=$((bad_files + 1)); }
  done
  echo "files.json: $(jq '.topics | length' "$MANIFEST") chủ đề, $files_total dòng file khớp file thật (sha256 + bytes), download_bytes đúng · lỗi: $bad_files"
  [ "$bad_files" = 0 ] || fail=1
fi

# 1b. SK-119: audio là Opus trong .caf; không còn .m4a; mọi audio trong manifest là .caf kèm duration_ms > 0.
#     CHECK_PACK_AUDIO=m4a: gói cũ (build --audio-format m4a), chỉ dùng cho test của content-cli.
AUDIO_EXT=${CHECK_PACK_AUDIO:-caf}
OTHER_EXT=m4a
[ "$AUDIO_EXT" = caf ] || OTHER_EXT=caf
other_files=$(find "$PACK/assets" -type f -name "*.$OTHER_EXT" 2> /dev/null | wc -l | tr -d ' ')
audio_files=$(find "$PACK/assets" -type f -name "*.$AUDIO_EXT" 2> /dev/null | wc -l | tr -d ' ')
audio_assets=$(jq '[.assets[] | select(.kind == "audio")] | length' "$MANIFEST")
bad_audio=$(jq -r --arg e "$AUDIO_EXT" '.assets[] | select(.kind == "audio") | select((.path | endswith("." + $e) | not) or ($e == "caf" and ((.duration_ms // 0) <= 0))) | .path' "$MANIFEST")
echo "audio: $audio_files file .$AUDIO_EXT · $other_files file .$OTHER_EXT · $audio_assets asset audio trong manifest"
[ "$other_files" = 0 ] && [ "$audio_files" = "$audio_assets" ] && [ -z "$bad_audio" ] || { echo "audio: còn .$OTHER_EXT, số .$AUDIO_EXT khác manifest, hoặc asset audio sai đuôi / thiếu duration_ms: $bad_audio"; fail=1; }
if [ "$AUDIO_EXT" = caf ] && command -v ffprobe > /dev/null 2>&1; then
  sample=$(find "$PACK/assets" -type f -name '*.caf' | LC_ALL=C sort | head -1)
  if [ -n "$sample" ]; then
    probe=$(ffprobe -v error -show_entries stream=codec_name,channels -of csv=p=0 "$sample")
    echo "audio: ffprobe $(basename "$sample") -> $probe"
    [ "$probe" = "opus,1" ] || { echo "audio: clip mẫu không phải opus mono"; fail=1; }
  fi
fi

# 1c. SK-119 vòng 2: CoreAudio chỉ nhận Opus 960 frames/packet (remux ffmpeg từng ghi 967/968 -> app im lặng).
#     afinfo 200 clip đều khoảng cách (hoặc toàn bộ nếu ít hơn); giải mã thử 5 clip bằng afconvert ra WAV,
#     thời lượng WAV (audio packets = số mẫu, /48000) lệch duration_ms của manifest <= 30 ms. Chỉ chạy khi có afinfo/afconvert (macOS).
if [ "$AUDIO_EXT" = caf ] && command -v afinfo > /dev/null 2>&1 && command -v afconvert > /dev/null 2>&1; then
  find "$PACK/assets" -type f -name '*.caf' | LC_ALL=C sort > "$TMP/cafs"
  total=$(wc -l < "$TMP/cafs" | tr -d ' ')
  step=$(( total / 200 )); [ "$step" -ge 1 ] || step=1
  awk -v s="$step" 'NR % s == 1 || s == 1' "$TMP/cafs" > "$TMP/caf-sample"
  checked=0; bad_fpp=0
  while read -r f; do
    checked=$((checked + 1))
    fpp=$(afinfo "$f" 2> /dev/null | sed -n 's/.* \([0-9]*\) frames\/packet.*/\1/p')
    [ "$fpp" = 960 ] || { echo "  $(basename "$f"): $fpp frames/packet (cần 960)"; bad_fpp=$((bad_fpp + 1)); }
  done < "$TMP/caf-sample"
  echo "audio: afinfo $checked/$total clip .caf -> 960 frames/packet · lỗi: $bad_fpp"
  [ "$bad_fpp" = 0 ] && [ "$checked" -ge "$(( total < 20 ? total : 20 ))" ] || fail=1
  decoded=0; bad_dec=0
  for f in $(awk 'NR % 7 == 1' "$TMP/caf-sample" | head -5); do
    h=$(basename "$f" .caf)
    want=$(jq -r --arg h "$h" '.assets[] | select(.kind == "audio" and (.path | endswith($h + ".caf"))) | .duration_ms' "$MANIFEST")
    if afconvert -f WAVE -d LEI16 "$f" "$TMP/dec.wav" 2> /dev/null; then
      got=$(afinfo "$TMP/dec.wav" | sed -n 's/^audio packets: \([0-9]*\).*/\1/p')
      diff_ms=$(awk -v g="$got" -v w="$want" 'BEGIN { d = g / 48 - w; if (d < 0) d = -d; printf "%d", d + 0.999 }')
      [ "$diff_ms" -le 30 ] || { echo "  $h: WAV $got mẫu, manifest duration_ms $want (lệch $diff_ms ms)"; bad_dec=$((bad_dec + 1)); }
    else
      echo "  $h: afconvert không giải mã được"; bad_dec=$((bad_dec + 1))
    fi
    decoded=$((decoded + 1))
  done
  echo "audio: giải mã thử $decoded clip bằng afconvert, thời lượng khớp duration_ms <= 30 ms · lỗi: $bad_dec"
  [ "$decoded" -ge 1 ] && [ "$bad_dec" = 0 ] || fail=1
fi

# 2. Tên asset = sha256 của nội dung.
bad=$(awk '{ n=$3; sub(/^assets\//, "", n); sub(/\.[a-z0-9]+$/, "", n); if ($3 ~ /^assets\// && n != $1) print $3 }' "$TMP/disk")
if [ -z "$bad" ]; then echo "tên asset = sha256 nội dung: đúng cho mọi file trong assets/"; else echo "tên asset sai: $bad"; fail=1; fi

# 3. pack.json: không còn brief; mọi audio.* trỏ tới file có thật; số file assets/ = số hash audio + số hash ảnh khác nhau.
for p in $(jq -r '.topics[].path' "$MANIFEST"); do
  briefs=$(grep -c '"brief"' "$PACK/$p" || true)
  jq -r '.. | objects | select(has("audio")) | .audio | to_entries[] | .value' "$PACK/$p" > "$TMP/audio"
  refs=$(wc -l < "$TMP/audio" | tr -d ' ')
  LC_ALL=C sort -u "$TMP/audio" > "$TMP/audio-unique"
  unique=$(wc -l < "$TMP/audio-unique" | tr -d ' ')
  missing=0
  while read -r h; do [ -f "$PACK/assets/$h.$AUDIO_EXT" ] || { echo "  thiếu assets/$h.$AUDIO_EXT"; missing=$((missing + 1)); }; done < "$TMP/audio-unique"
  echo "$p: grep -c '\"brief\"' = $briefs · audio: $refs chỗ dùng, $unique hash khác nhau, thiếu file: $missing"
  [ "$briefs" = 0 ] && [ "$missing" = 0 ] || fail=1
done
jq -r '.. | objects | select(has("audio")) | .audio | to_entries[] | .value' $(jq -r '.topics[].path' "$MANIFEST" | sed "s|^|$PACK/|") "$MANIFEST" | LC_ALL=C sort -u > "$TMP/all-audio"
# Image (SK-033) = object có "alt"; asset của nó là sha256 của assets/<sha256>.webp (SK-120; .jpg với CHECK_PACK_IMAGE=jpg).
IMG_EXT=${CHECK_PACK_IMAGE:-webp}
[ "$IMG_EXT" = webp ] || [ "$IMG_EXT" = jpg ] || { echo "CHECK_PACK_IMAGE phải là webp hoặc jpg"; exit 1; }
jq -r '.. | objects | select(has("alt")) | .asset // empty' $(jq -r '.topics[].path' "$MANIFEST" | sed "s|^|$PACK/|") | LC_ALL=C sort -u > "$TMP/all-images"
files=0
[ -d "$PACK/assets" ] && files=$(find "$PACK/assets" -type f | wc -l | tr -d ' ')
unique_audio=$(wc -l < "$TMP/all-audio" | tr -d ' ')
unique_images=$(wc -l < "$TMP/all-images" | tr -d ' ')
echo "assets/: $files file · hash audio khác nhau trong pack.json + manifest: $unique_audio · hash ảnh khác nhau trong pack.json: $unique_images"
[ "$files" = "$((unique_audio + unique_images))" ] || fail=1

# 4. Theo thứ tiếng (SK-024): số asset mỗi lang trong manifest = số hash audio.<lang> khác nhau trong pack.json.
for lang in $(jq -r '.assets[] | select(.kind == "audio") | .lang' "$MANIFEST" | LC_ALL=C sort -u); do
  in_manifest=$(jq -r --arg l "$lang" '[.assets[] | select(.kind == "audio" and .lang == $l)] | length' "$MANIFEST")
  in_packs=$(jq -r --arg l "$lang" '.. | objects | select(has("audio")) | .audio[$l] // empty' $(jq -r '.topics[].path' "$MANIFEST" | sed "s|^|$PACK/|") | LC_ALL=C sort -u | wc -l | tr -d ' ')
  echo "lang $lang: $in_manifest asset trong manifest · $in_packs hash audio.$lang khác nhau trong pack.json"
  [ "$in_manifest" = "$in_packs" ] || fail=1
done

# 5. Ảnh (SK-033, SK-120): mỗi image.asset trong pack.json có dòng kind image trong manifest và file .webp; manifest không thừa ảnh.
#    Mỗi ảnh: WebP (RIFF....WEBP), không EXIF/ICC/XMP, cạnh dài <= trần theo vai trò (800/640/512, xem ROLE_EDGES trong
#    src/images-webp.ts; asset nhiều vai trò lấy trần lớn nhất; vai trò lạ 800), width/height đúng file, giải mã được,
#    credit đủ 6 trường, giấy phép hợp quy tắc.
#    Hình ghép (credit.source = "composed", dev 10/11): title, author, license; changes có "composed";
#    parts không rỗng, mỗi part đủ 6 trường, giấy phép hợp quy tắc, URL https, không phải hình ghép;
#    part tự vẽ (source "Science Kids"): title, author/license "Science Kids", không URL;
#    có part CC BY thì giấy phép hình ghép phải là CC BY; có part tự vẽ mà không part CC BY thì giấy phép
#    là "Science Kids", license_url trống; còn lại giấy phép hợp quy tắc, license_url https.
#    Hình tự vẽ (credit.source = "Science Kids", dev 10/11): title; author, license "Science Kids";
#    license_url trống, không source_url, không parts; changes có "drawn".
jq -r '.assets[] | select(.kind == "image") | .sha256' "$MANIFEST" | LC_ALL=C sort -u > "$TMP/manifest-images"
if diff "$TMP/all-images" "$TMP/manifest-images" > "$TMP/diff-images"; then
  echo "ảnh: $unique_images hash trong pack.json = $(wc -l < "$TMP/manifest-images" | tr -d ' ') dòng kind image trong manifest"
else
  echo "ảnh: pack.json và manifest lệch (< pack.json, > manifest)"; cat "$TMP/diff-images"; fail=1
fi
LICENSE_RE='^(CC0 1\.0|Public domain|PDM 1\.0|CC BY [1-4]\.[05]( [a-z]{2,}(-[a-z]+)?)?)$'
OWN='Science Kids'
OWN_METHODS='["drawn"]'
bad_images=0
# SK-188: lớp ảnh của motion_scene (/learn/*/layers/*/image, WebP có alpha, SVG rasterize 2 px mỗi u) có trần 1440.
# Trần cạnh dài theo vai trò (độc lập với code build): đường JSON của mỗi Image trong pack.json -> trần; mỗi hash lấy max.
# Trần của cover_image (có asset, không có alt) là 800.
for p in $(jq -r '.topics[].path' "$MANIFEST"); do
  jq -r '
    def edge: if . == "/learn/*/layers/*/image" or . == "/lessons/*/learn/*/layers/*/image" then 1440
      elif . == "/learn/*/groups/*/image" or . == "/learn/*/paragraphs/*/image" or . == "/experiment/steps/*/image" or . == "/open_response/image" or . == "/play/background_image" then 800
      elif . == "/quiz/*/image" or . == "/warmup/*/image" or . == "/quiz/*/options/*/image" or . == "/warmup/*/options/*/image" or . == "/learn/*/stop_and_think/options/*/image" or . == "/experiment/predict/options/*/image" or . == "/experiment/observe/options/*/image" or . == "/play/items/*/image" or . == "/reward/collectible/image" then 640
      elif . == "/vocab/*/image" or . == "/play/cards/*/image" or . == "/play/groups/*/image" or . == "/quiz/*/bank/*/image" or . == "/warmup/*/bank/*/image" or . == "/quiz/*/items/*/image" or . == "/quiz/*/cards/*/image" or . == "/quiz/*/chart/bars/*/image" then 512
      else 800 end;
    . as $root
    | [paths(type == "object" and has("asset") and (has("alt") or (.image_key? != null)))] | .[]
    | . as $path | ($root | getpath($path)) as $node
    | ($path | map(tostring)) as $parts
    | (if ($parts | last) == "cover_image" then 800 else ("/" + ($parts | join("/") | gsub("/[0-9]+(?=/|$)"; "/*"))) | edge end) as $e
    | "\($node.asset)\t\($e)"' "$PACK/$p"
done | LC_ALL=C sort | awk -F'\t' '{ if (!($1 in m) || $2 + 0 > m[$1] + 0) m[$1] = $2 } END { for (h in m) print h "\t" m[h] }' > "$TMP/ceilings"
# Chỉ phần ảnh của manifest (nhỏ hơn nhiều: audio chiếm ~90% asset) cho các jq theo từng ảnh bên dưới.
IMGMAN="$TMP/images-manifest.json"
jq '{assets: [.assets[] | select(.kind == "image")]}' "$MANIFEST" > "$IMGMAN"
jq -r '.assets[] | select(.kind == "image") | [.path, .width, .height, .sha256] | @tsv' "$MANIFEST" | awk -F'\t' 'NR == FNR { c[$1] = $2; next } { print $1 "\t" $2 "\t" $3 "\t" $4 "\t" (($4 in c) ? c[$4] : "?") }' "$TMP/ceilings" - > "$TMP/image-rows"
while IFS="$(printf '\t')" read -r p w h sha ceil; do
  f="$PACK/$p"
  problem=""
  case "$p" in assets/*."$IMG_EXT") ;; *) problem="$problem đuôi không phải .$IMG_EXT;" ;; esac
  [ -f "$f" ] || { echo "  $p: thiếu file"; bad_images=$((bad_images + 1)); continue; }
  if [ "$IMG_EXT" = webp ]; then
    # RIFF....WEBP: 52494646, 4 byte cỡ, 57454250
    [ "$(head -c 12 "$f" | od -An -tx1 | tr -d ' \n' | sed 's/^\(........\)........\(........\)$/\1\2/')" = "5249464657454250" ] || problem="$problem không phải WebP (RIFF....WEBP);"
    if head -c 65536 "$f" | LC_ALL=C grep -a -q -e 'EXIF' -e 'ICCP' -e 'XMP '; then problem="$problem còn EXIF, ICC hoặc XMP;"; fi
    if [ "$ceil" = "?" ]; then problem="$problem không tìm thấy vai trò trong pack.json;"; elif [ "$w" -gt "$ceil" ] || [ "$h" -gt "$ceil" ]; then problem="$problem cạnh dài ${w}x${h} > trần vai trò $ceil;"; fi
  else
    [ "$(head -c 3 "$f" | od -An -tx1 | tr -d ' \n')" = "ffd8ff" ] || problem="$problem không phải JPEG;"
    if head -c 65536 "$f" | LC_ALL=C grep -a -q -e 'Exif' -e 'ICC_PROFILE'; then problem="$problem còn EXIF hoặc ICC;"; fi
    [ "$w" -le 1024 ] && [ "$h" -le 1024 ] || problem="$problem cạnh dài > 1024;"
  fi
  if command -v sips > /dev/null 2>&1; then
    dims=$(sips -g pixelWidth -g pixelHeight "$f" 2> /dev/null | awk '/pixelWidth/ { w = $2 } /pixelHeight/ { h = $2 } END { print w " " h }')
    [ "$dims" = "$w $h" ] || problem="$problem manifest ghi ${w}x${h}, file là ${dims};"
  fi
  source=$(jq -r --arg p "$p" '.assets[] | select(.path == $p) | .credit.source // ""' "$IMGMAN")
  if [ "$source" = "composed" ]; then
    composed_problem=$(jq -r --arg p "$p" --arg re "$LICENSE_RE" --arg own "$OWN" '
      def filled: type == "string" and length > 0;
      def https: type == "string" and startswith("https://");
      def lic: type == "string" and test($re);
      def by: type == "string" and startswith("CC BY");
      def blank: . == null or . == "";
      .assets[] | select(.path == $p) | .credit as $c
      | (if ($c.parts | type) == "array" then $c.parts else [] end) as $parts
      | ([$parts[] | .source == $own] | any) as $has_own
      | ([$parts[] | .license | by] | any) as $has_by
      | [ (if ([$c.title, $c.author, $c.license] | all(filled)) then empty else " credit hình ghép thiếu trường;" end),
          (if $has_own and ($has_by | not) then
             (if $c.license == $own and ($c.license_url | blank) then empty
              else " có part tự vẽ, không part CC BY mà giấy phép hình ghép là \"\($c.license)\" (phải là \"\($own)\", license_url trống);" end)
           else
             (if ($c.license | lic) then empty else " giấy phép hình ghép \"\($c.license)\" không hợp quy tắc;" end),
             (if ($c.license_url | https) then empty else " URL không phải https: \($c.license_url);" end)
           end),
          (if (($c.changes | type) == "array") and ($c.changes | index("composed")) then empty else " changes của hình ghép thiếu \"composed\";" end),
          (if ($parts | length) > 0 then empty else " hình ghép không có parts;" end),
          ($parts[] | (.title // "") as $t
            | if .source == $own then
                (if (.title | filled) and .author == $own and .license == $own and (.license_url | blank) and (.source_url | blank) then empty
                 else " part tự vẽ \"\($t)\": cần title, author và license \"\($own)\", không URL;" end)
              else
                (if ([.title, .author, .license, .license_url, .source, .source_url] | all(filled)) then empty else " part \"\($t)\" thiếu trường;" end),
                (if (.license | lic) then empty else " part \"\($t)\": giấy phép \"\(.license)\" không hợp quy tắc;" end),
                (if (.license_url | https) and (.source_url | https) then empty else " part \"\($t)\": URL không phải https;" end),
                (if .source == "composed" then " part \"\($t)\" lại là hình ghép;" else empty end)
              end),
          (if $has_by and (($c.license | by) | not) then " có part CC BY mà giấy phép hình ghép là \"\($c.license)\" (phải là CC BY);" else empty end)
        ] | join("")' "$IMGMAN")
    problem="$problem$composed_problem"
  elif [ "$source" = "$OWN" ]; then
    own_problem=$(jq -r --arg p "$p" --arg own "$OWN" --argjson methods "$OWN_METHODS" '
      def filled: type == "string" and length > 0;
      def blank: . == null or . == "";
      .assets[] | select(.path == $p) | .credit as $c
      | [ (if ($c.title | filled) then empty else " credit hình tự vẽ thiếu title;" end),
          (if $c.author == $own and $c.license == $own then empty else " hình tự vẽ phải có author và license \"\($own)\";" end),
          (if ($c.license_url | blank) and ($c.source_url | blank) then empty else " hình tự vẽ không có license_url hay source_url;" end),
          (if ($c | has("parts")) then " hình tự vẽ không có parts;" else empty end),
          (if (($c.changes | type) == "array") and ([$c.changes[] | . as $m | $methods | index($m)] | any) then empty else " changes của hình tự vẽ thiếu cách làm (\($methods | join(", ")));" end)
        ] | join("")' "$IMGMAN")
    problem="$problem$own_problem"
  else
    credit=$(jq -r --arg p "$p" '.assets[] | select(.path == $p) | .credit | [.title, .author, .license, .license_url, .source, .source_url] | map(. // "" | tostring) | @tsv' "$IMGMAN")
    license=$(printf '%s' "$credit" | cut -f3)
    printf '%s' "$credit" | awk -F'\t' '{ for (i = 1; i <= 6; i++) if ($i == "") exit 1 }' || problem="$problem credit thiếu trường;"
    printf '%s\n' "$license" | grep -E -q "$LICENSE_RE" || problem="$problem giấy phép \"$license\" không hợp quy tắc;"
    for u in "$(printf '%s' "$credit" | cut -f4)" "$(printf '%s' "$credit" | cut -f6)"; do
      case "$u" in https://*) ;; *) problem="$problem URL không phải https: $u;" ;; esac
    done
  fi
  if [ -n "$problem" ]; then echo "  $p:$problem"; bad_images=$((bad_images + 1)); fi
done < "$TMP/image-rows"
composed_count=$(jq '[.assets[] | select(.kind == "image" and .credit.source == "composed")] | length' "$MANIFEST")
own_count=$(jq --arg own "$OWN" '[.assets[] | select(.kind == "image" and .credit.source == $own)] | length' "$MANIFEST")
kinds=""
[ "$composed_count" = 0 ] || kinds="$composed_count hình ghép, kiểm cả parts"
[ "$own_count" = 0 ] || kinds="${kinds:+$kinds; }$own_count hình tự vẽ"
composed_note=""
[ -z "$kinds" ] || composed_note=" ($kinds)"
echo "ảnh: $(wc -l < "$TMP/image-rows" | tr -d ' ') file kiểm định dạng $IMG_EXT, metadata, trần cạnh dài, kích thước, credit, giấy phép$composed_note · lỗi: $bad_images"
[ "$bad_images" = 0 ] || fail=1

# 5b. SK-120: không còn ảnh đuôi khác; số ảnh đúng (CHECK_PACK_IMAGE_COUNT); giải mã thật ~100 ảnh đều khoảng cách
#     (dwebp, hoặc sips nếu không có dwebp), và kích thước giải mã đúng manifest; thống kê dung lượng theo cạnh dài.
if [ "$IMG_EXT" = webp ]; then OTHER_IMG=jpg; else OTHER_IMG=webp; fi
other_img_files=$(find "$PACK/assets" -type f -name "*.$OTHER_IMG" 2> /dev/null | wc -l | tr -d ' ')
img_files=$(find "$PACK/assets" -type f -name "*.$IMG_EXT" 2> /dev/null | wc -l | tr -d ' ')
img_assets=$(jq '[.assets[] | select(.kind == "image")] | length' "$MANIFEST")
echo "ảnh: $img_files file .$IMG_EXT · $other_img_files file .$OTHER_IMG · $img_assets asset ảnh trong manifest"
[ "$other_img_files" = 0 ] && [ "$img_files" = "$img_assets" ] || { echo "ảnh: còn .$OTHER_IMG hoặc số .$IMG_EXT khác manifest"; fail=1; }
if [ -n "${CHECK_PACK_IMAGE_COUNT:-}" ]; then
  [ "$img_assets" = "$CHECK_PACK_IMAGE_COUNT" ] && echo "ảnh: số ảnh = $CHECK_PACK_IMAGE_COUNT như yêu cầu" || { echo "ảnh: có $img_assets ảnh, yêu cầu $CHECK_PACK_IMAGE_COUNT (chỉ đổi khi gói thay đổi hợp lệ, ghi lý do vào ticket)"; fail=1; }
fi
if [ "$IMG_EXT" = webp ] && { command -v dwebp > /dev/null 2>&1 || command -v sips > /dev/null 2>&1; }; then
  total_img=$(wc -l < "$TMP/image-rows" | tr -d ' ')
  step=$(( total_img / 100 )); [ "$step" -ge 1 ] || step=1
  awk -F'\t' -v s="$step" 'NR % s == 1 || s == 1 { print $1 "\t" $2 "\t" $3 }' "$TMP/image-rows" > "$TMP/image-sample"
  decoded=0; bad_dec=0
  while IFS="$(printf '\t')" read -r p w h; do
    decoded=$((decoded + 1))
    if command -v dwebp > /dev/null 2>&1; then
      info=$(dwebp -quiet -o "$TMP/dec.png" "$PACK/$p" 2>&1 && sips -g pixelWidth -g pixelHeight "$TMP/dec.png" 2> /dev/null | awk '/pixelWidth/ { w = $2 } /pixelHeight/ { h = $2 } END { print w " " h }') || info="lỗi giải mã"
    else
      info=$(sips -g pixelWidth -g pixelHeight "$PACK/$p" 2> /dev/null | awk '/pixelWidth/ { w = $2 } /pixelHeight/ { h = $2 } END { print w " " h }')
    fi
    [ "$info" = "$w $h" ] || { echo "  $p: giải mã -> \"$info\", manifest ${w}x${h}"; bad_dec=$((bad_dec + 1)); }
  done < "$TMP/image-sample"
  echo "ảnh: giải mã thử $decoded ảnh WebP (đều khoảng cách), kích thước đúng manifest · lỗi: $bad_dec"
  [ "$decoded" -ge 1 ] && [ "$bad_dec" = 0 ] || fail=1
fi
jq -r '.assets[] | select(.kind == "image") | [(if .width > .height then .width else .height end), .size] | @tsv' "$MANIFEST" | awk -F'\t' '{ k = ($1 > 640) ? "641-800" : ($1 > 512 ? "513-640" : "<=512"); n[k]++; b[k] += $2; tn++; tb += $2 } END { for (e in n) printf "  cạnh dài %s: %d ảnh, %.1f MB\n", e, n[e], b[e] / 1e6; printf "  tổng: %d ảnh, %.1f MB\n", tn, tb / 1e6 }' | LC_ALL=C sort

# 5. SK-185: catalog/v1/report-index.json (gói phẳng và bundle/; remote/ không có): cấu trúc, và đúng tập bài chưa archived của các pack.json trong gói.
RI="$PACK/catalog/v1/report-index.json"
if [ -f "$RI" ]; then
  ri_bad=$(jq -r '
    def bi: (type == "object") and ((.en // "") | type == "string" and length > 0) and ((.vi // "") | type == "string" and length > 0);
    (if .schema_version != 1 then "schema_version != 1" else empty end),
    (.lessons | to_entries[] | .key as $id | .value
      | (if (.topic | type) != "string" then "\($id): thiếu topic" else empty end),
        (if (.objective | bi | not) then "\($id): objective thiếu en/vi" else empty end),
        (if ((.vocab | type) != "array") or ([.vocab[] | bi | not] | any) then "\($id): vocab sai" else empty end),
        (if ((.items | length) == 0) then "\($id): không có câu quiz" else empty end),
        (.items | to_entries[] | .key as $q | .value
          | (if (.dok | IN(1, 2, 3) | not) then "\($id)/\($q): dok không phải 1-3" else empty end),
            (if (.prompt | bi | not) then "\($id)/\($q): prompt thiếu en/vi" else empty end),
            (if has("misconception") | not then "\($id)/\($q): thiếu misconception" else empty end),
            (if (.misconception != null) and ((.misconception.wrong | bi | not) or (.misconception.right | bi | not)) then "\($id)/\($q): misconception thiếu wrong/right" else empty end)))
  ' "$RI" | head -20)
  find "$PACK/topics" -name pack.json -exec jq -r '.lessons[] | select(.archived != true) | .id' {} + | LC_ALL=C sort > "$TMP/ri-want"
  jq -r '.lessons | keys[]' "$RI" | LC_ALL=C sort > "$TMP/ri-have"
  ri_diff=$(diff "$TMP/ri-want" "$TMP/ri-have" | head -10 || true)
  echo "report-index.json: $(wc -l < "$TMP/ri-have" | tr -d ' ') bài (pack.json có $(wc -l < "$TMP/ri-want" | tr -d ' ') bài chưa archived), $(jq '[.lessons[].items | length] | add' "$RI") câu quiz, $(stat -f %z "$RI") byte"
  [ -z "$ri_bad" ] && [ -z "$ri_diff" ] || { echo "report-index.json: LỖI"; [ -z "$ri_bad" ] || echo "$ri_bad"; [ -z "$ri_diff" ] || { echo "  tập bài lệch pack.json (< pack.json, > chỉ mục):"; echo "$ri_diff"; }; fail=1; }
fi

[ "$fail" = 0 ] && echo "OK" || echo "CÓ LỖI"
exit "$fail"
