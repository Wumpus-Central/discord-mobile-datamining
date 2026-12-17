// === Module 20514: getClientVersionForChangelog ===

// Module 20514 (getClientVersionForChangelog)
import AppInfoUtils from "AppInfoUtils" /* 20515 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  return AppInfoUtils.getAppMajorVersion();
}