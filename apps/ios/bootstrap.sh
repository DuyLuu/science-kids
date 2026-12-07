#!/usr/bin/env bash
# Generates ScienceKids.xcodeproj from project.yml.
# Installs XcodeGen with Homebrew when it is missing. Safe to run again.
#
#   ./bootstrap.sh          generate the project
#   ./bootstrap.sh --open   generate, then open it in Xcode
set -euo pipefail

cd "$(dirname "$0")"

if command -v xcodegen >/dev/null 2>&1; then
  echo "==> XcodeGen $(xcodegen --version | sed 's/^Version: //') already installed"
else
  if ! command -v brew >/dev/null 2>&1; then
    echo "error: XcodeGen is missing and Homebrew is not installed." >&2
    echo "       Install Homebrew (https://brew.sh) or XcodeGen, then run this script again." >&2
    exit 1
  fi
  echo "==> Installing XcodeGen with Homebrew"
  brew install xcodegen
fi

echo "==> Generating ScienceKids.xcodeproj"
xcodegen generate --spec project.yml

# SK-022: pinned versions of supabase-swift's own dependencies. The xcodeproj is not in git, so the
# resolved file lives next to project.yml and goes into the generated project each time.
resolved_dir="ScienceKids.xcodeproj/project.xcworkspace/xcshareddata/swiftpm"
mkdir -p "$resolved_dir"
cp Package.resolved "$resolved_dir/Package.resolved"
echo "==> Package versions pinned from Package.resolved"

# SK-016: the content pack (with the voice clips) is built by content-cli, not kept in git.
# Without it the app still builds and runs on the schema fixtures, silently.
# SK-124: the app embeds the `bundle/` half of the split pack (SK-123, `build --split`); the
# lesson UI tests open the full `remote/` tree (SKApp.make()).
pack="../../content/.build/pack-split/bundle/catalog/v1/manifest.json"
if [[ -f "$pack" ]]; then
  echo "==> Content pack found: content/.build/pack-split/bundle (embedded at build time)"
  [[ -f "../../content/.build/pack-split/remote/catalog/v1/manifest.json" ]] \
    || echo "warning: no content/.build/pack-split/remote: the UI tests of topics not bundled will not find them." >&2
else
  echo "warning: no content pack at content/.build/pack-split/bundle: the app will run on the fixtures, without audio." >&2
  echo "         The fixture topic is no longer in the syllabus (SK-062): it shows after the listed topics," >&2
  echo "         and the lesson UI tests need the pack. Build it with tools/content-cli for every topic of" >&2
  echo "         content/ (tools/content-cli/README.md, \"Đường đi đầy đủ\": import, tts --lang en," >&2
  echo "         tts --lang vi, build --split; no network once content/.audio has the clips)." >&2
  echo "         Then build the app again (the build phase \"Embed content pack\" copies it)." >&2
fi

if [[ "${1:-}" == "--open" ]]; then
  open ScienceKids.xcodeproj
fi

echo "==> Done: $(pwd)/ScienceKids.xcodeproj"
