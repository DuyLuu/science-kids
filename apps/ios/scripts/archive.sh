#!/bin/sh
# Release archive of Science Kids for a real device or TestFlight (SK-171, SK-020).
#
#   scripts/archive.sh [--method development|release-testing|app-store-connect]
#                      [--pack bundle|flat] [--unsigned] [--skip-export]
#                      [--allow-provisioning] [--dry-run]
#
# 1. `xcodebuild archive` (scheme ScienceKids, Release, generic/platform=iOS) into
#    build/archive/ScienceKids.xcarchive, with CURRENT_PROJECT_VERSION = `git rev-list --count HEAD`.
# 2. `xcodebuild -exportArchive` with Config/ExportOptions-<method>.plist into
#    build/archive/export-<method>/ (an .ipa). Automatic signing with DEVELOPMENT_TEAM from
#    Config/Local.xcconfig. The export always writes a file (`destination = export`): this script
#    never uploads anything to Apple. Uploading is done by hand (Xcode Organizer or Transporter).
#
# --method              which ExportOptions to use (default development). Xcode 16 names them
#                       debugging / release-testing / app-store-connect (`xcodebuild -help`);
#                       `development` here maps to `debugging`.
# --pack bundle         (default) embed content/.build/pack-split/bundle, as the release build.
# --pack flat           embed the flat pack content/.build/pack (every topic), for a device test
#                       while the remote content host is not up (cho-duy.md 1c).
# --unsigned            archive with CODE_SIGNING_ALLOWED=NO and no export (a check on a Mac with
#                       no team, certificate or profile; the archive cannot be installed).
# --skip-export         archive only (signed); install Products/Applications/ScienceKids.app with
#                       `xcrun devicectl` (free Apple ID path, see README).
# --allow-provisioning  pass -allowProvisioningUpdates to xcodebuild: Xcode may register the
#                       bundle id and devices on the Apple account and make profiles. Off unless
#                       given: only the account owner turns it on.
# --dry-run             print the commands, run nothing.
set -eu

here=$(cd "$(dirname "$0")/.." && pwd)        # apps/ios
repo=$(cd "${here}/../.." && pwd)
out="${here}/build/archive"

method=development
pack=bundle
unsigned=0
skip_export=0
allow_provisioning=0
dry_run=0

usage() { sed -n '2,6p' "$0" | sed 's/^# \{0,1\}//'; exit 2; }

while [ $# -gt 0 ]; do
  case "$1" in
    --method) [ $# -ge 2 ] || usage; method=$2; shift 2 ;;
    --method=*) method=${1#--method=}; shift ;;
    --pack) [ $# -ge 2 ] || usage; pack=$2; shift 2 ;;
    --pack=*) pack=${1#--pack=}; shift ;;
    --unsigned) unsigned=1; shift ;;
    --skip-export) skip_export=1; shift ;;
    --allow-provisioning) allow_provisioning=1; shift ;;
    --dry-run) dry_run=1; shift ;;
    -h|--help) usage ;;
    *) echo "error: unknown option $1" >&2; usage ;;
  esac
done

case "${method}" in
  development|release-testing|app-store-connect) ;;
  *) echo "error: --method must be development, release-testing or app-store-connect (got ${method})" >&2; exit 2 ;;
esac
export_options="${here}/Config/ExportOptions-${method}.plist"

case "${pack}" in
  bundle) pack_dir="${repo}/content/.build/pack-split/bundle" ;;
  flat) pack_dir="${repo}/content/.build/pack" ;;
  *) echo "error: --pack must be bundle or flat (got ${pack})" >&2; exit 2 ;;
esac

if [ ! -f "${pack_dir}/catalog/v1/manifest.json" ]; then
  msg="content pack not found at ${pack_dir} (tools/content-cli: npm run build$([ "${pack}" = bundle ] && echo ' -- --split'))"
  if [ "${dry_run}" = 1 ]; then echo "warning: ${msg}" >&2; else echo "error: ${msg}" >&2; exit 1; fi
fi

build_number=$(git -C "${repo}" rev-list --count HEAD)

# Team ID: only from Config/Local.xcconfig (gitignored). Never printed in full.
team=$(sed -n 's/^[[:space:]]*DEVELOPMENT_TEAM[[:space:]]*=[[:space:]]*\([A-Z0-9]*\).*/\1/p' "${here}/Config/Local.xcconfig" 2>/dev/null | tail -n 1)
if [ "${unsigned}" = 0 ] && [ -z "${team}" ]; then
  msg="no DEVELOPMENT_TEAM in Config/Local.xcconfig (copy Config/Local.xcconfig.example); a signed archive needs a team. Use --unsigned for a check without one."
  if [ "${dry_run}" = 1 ]; then echo "warning: ${msg}" >&2; else echo "error: ${msg}" >&2; exit 1; fi
fi

archive="${out}/ScienceKids.xcarchive"
export_dir="${out}/export-${method}"

provisioning=""
[ "${allow_provisioning}" = 1 ] && provisioning="-allowProvisioningUpdates"
signing=""
[ "${unsigned}" = 1 ] && signing="CODE_SIGNING_ALLOWED=NO"

# Print a command (quoted), then run it unless --dry-run.
run() {
  printf '+'
  for arg in "$@"; do
    case "${arg}" in
      *[[:space:]]*|'') printf " '%s'" "${arg}" ;;
      *) printf ' %s' "${arg}" ;;
    esac
  done
  printf '\n'
  [ "${dry_run}" = 1 ] || "$@"
}

echo "Science Kids archive: method=${method} pack=${pack} unsigned=${unsigned} build=${build_number} team=$([ -n "${team}" ] && echo set || echo none)$([ "${dry_run}" = 1 ] && echo ' (dry run)')"

if [ ! -d "${here}/ScienceKids.xcodeproj" ]; then
  run sh "${here}/bootstrap.sh"
fi

run rm -rf "${archive}"
run mkdir -p "${out}"
# shellcheck disable=SC2086 # ${provisioning} and ${signing} are one word or empty on purpose.
run xcodebuild archive \
  -project "${here}/ScienceKids.xcodeproj" \
  -scheme ScienceKids \
  -configuration Release \
  -destination 'generic/platform=iOS' \
  -archivePath "${archive}" \
  -derivedDataPath "${out}/DerivedData" \
  ${provisioning} \
  CURRENT_PROJECT_VERSION="${build_number}" \
  SK_CONTENT_PACK_DIR="${pack_dir}" \
  ${signing}

app="${archive}/Products/Applications/ScienceKids.app"

if [ "${unsigned}" = 1 ] || [ "${skip_export}" = 1 ]; then
  echo "note: no export ($([ "${unsigned}" = 1 ] && echo unsigned || echo --skip-export))."
else
  run rm -rf "${export_dir}"
  # shellcheck disable=SC2086
  run xcodebuild -exportArchive \
    -archivePath "${archive}" \
    -exportOptionsPlist "${export_options}" \
    -exportPath "${export_dir}" \
    ${provisioning}
fi

if [ "${dry_run}" = 0 ]; then
  echo "archive: ${archive}"
  echo "CFBundleVersion: $(/usr/libexec/PlistBuddy -c 'Print :CFBundleVersion' "${app}/Info.plist")"
  echo "app size: $(du -sh "${app}" | cut -f1) (${app})"
  if [ -d "${export_dir}" ] && [ "${unsigned}" = 0 ] && [ "${skip_export}" = 0 ]; then
    for ipa in "${export_dir}"/*.ipa; do [ -f "${ipa}" ] && echo "ipa: $(du -sh "${ipa}" | cut -f1) (${ipa})"; done
  fi
fi
