// === Module 6221: getSystemVersion ===

// Module 6221 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5264 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  return DeviceUtils.getSystemVersion();
}