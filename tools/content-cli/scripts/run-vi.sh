#!/bin/bash
# SK-166: run the Vietnamese TTS (`content-cli tts --lang vi`) over topics, one at a time, with a PID lock so two
# runs never share the TTS model (a second run overlapped the first on 10/12 and both slowed to a crawl).
#   scripts/run-vi.sh <progress-dir> <age_group/topic>...
# Per topic: content/.build/tts/<topic>/topic.json and nn-*.json -> clips in the same folder; one line per topic in
# <progress-dir>/progress.txt, "VIDONE" at the end, "FAIL" and exit 1 at the first failing topic.
# Lock: $RUN_VI_LOCK (default content/.build/tts/.run-vi.lock) holds the PID of the run. A second run exits 3 and
# prints that PID; a lock whose PID is dead is removed and the run goes on.
# RUN_VI_CMD replaces `node tools/content-cli/src/cli.ts` (tests use a fake command; never the real TTS).
set -u
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
cd "$ROOT" || exit 1
LOCK="${RUN_VI_LOCK:-content/.build/tts/.run-vi.lock}"
CLI="${RUN_VI_CMD:-node tools/content-cli/src/cli.ts}"
if [ $# -lt 2 ]; then
  echo "usage: run-vi.sh <progress-dir> <age_group/topic>..." >&2
  exit 2
fi
PROGRESS_DIR="$1"
shift
mkdir -p "$(dirname "$LOCK")" "$PROGRESS_DIR"

if [ -e "$LOCK" ]; then
  other="$(cat "$LOCK" 2>/dev/null)"
  if [ -n "$other" ] && kill -0 "$other" 2>/dev/null; then
    echo "run-vi.sh: đang có một lượt chạy khác, PID $other (khoá $LOCK)" >&2
    exit 3
  fi
  echo "run-vi.sh: khoá cũ của PID ${other:-?} đã chết, gỡ khoá" >&2
  rm -f "$LOCK"
fi
# noclobber makes the write atomic: of two runs that both saw no lock, one loses and exits.
if ! (set -C; echo $$ > "$LOCK") 2>/dev/null; then
  echo "run-vi.sh: vừa có lượt chạy khác giành khoá, PID $(cat "$LOCK" 2>/dev/null)" >&2
  exit 3
fi
trap '[ "$(cat "$LOCK" 2>/dev/null)" = "$$" ] && rm -f "$LOCK"' EXIT
trap 'exit 130' INT TERM

for topic in "$@"; do
  name="${topic//\//-}"
  dir="content/.build/tts/$topic"
  files=("$dir/topic.json" "$dir"/[0-9][0-9]-*.json)
  start=$(date +%s)
  # shellcheck disable=SC2086
  $CLI tts "${files[@]}" --lang vi --no-review --out "$dir" > "$PROGRESS_DIR/tts-vi-$name.log" 2>&1
  rc=$?
  echo "vi $topic exit $rc secs $(( $(date +%s) - start )) $(date +%T)" >> "$PROGRESS_DIR/progress.txt"
  if [ $rc -ne 0 ]; then
    echo FAIL >> "$PROGRESS_DIR/progress.txt"
    exit 1
  fi
done
echo VIDONE >> "$PROGRESS_DIR/progress.txt"
