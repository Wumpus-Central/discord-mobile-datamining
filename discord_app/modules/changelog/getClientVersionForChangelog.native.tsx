// === Module 20707: getClientVersionForChangelog ===

// Module 20707 (getClientVersionForChangelog)
import AppInfoUtils from "AppInfoUtils" /* 20708 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  return AppInfoUtils.getAppMajorVersion();
}