// === Module 20781: getClientVersionForChangelog ===

// Module 20781 (getClientVersionForChangelog)
import AppInfoUtils from "AppInfoUtils" /* 20782 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  return AppInfoUtils.getAppMajorVersion();
}