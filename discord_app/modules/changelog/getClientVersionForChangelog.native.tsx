// === Module 19874: getClientVersionForChangelog ===

// Module 19874 (getClientVersionForChangelog)
import AppInfoUtils from "AppInfoUtils" /* 19875 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  return AppInfoUtils.getAppMajorVersion();
}