#!/bin/sh
# Build phase "Debug ATS for localhost" (SK-124, project.yml): in Debug builds only, adds
# NSAppTransportSecurity/NSAllowsLocalNetworking = YES to the built Info.plist, so the app can
# download topics from a server on the Mac (`http://localhost:8765`). Release builds are left
# alone: App Transport Security stays whole (https only).
#
# Inputs (Xcode build settings): CONFIGURATION, TARGET_BUILD_DIR, INFOPLIST_PATH.
set -eu

plist="${TARGET_BUILD_DIR}/${INFOPLIST_PATH}"
if [ "${CONFIGURATION}" != "Debug" ]; then
  echo "note: ${CONFIGURATION}: App Transport Security unchanged (https only)."
  exit 0
fi
/usr/libexec/PlistBuddy -c "Delete :NSAppTransportSecurity" "${plist}" >/dev/null 2>&1 || true
/usr/libexec/PlistBuddy -c "Add :NSAppTransportSecurity dict" "${plist}"
/usr/libexec/PlistBuddy -c "Add :NSAppTransportSecurity:NSAllowsLocalNetworking bool true" "${plist}"
echo "note: Debug: NSAllowsLocalNetworking added to ${INFOPLIST_PATH} (SK-124, local content server)."
