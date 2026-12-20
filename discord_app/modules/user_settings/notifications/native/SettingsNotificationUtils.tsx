// === Module 17983: SettingsNotificationUtils ===

// Module 17983 (SettingsNotificationUtils)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import DeviceUtils from "DeviceUtils" /* 5256 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/notifications/native/SettingsNotificationUtils.tsx");

export function hasAndroidNotificationChannels() {
  let isAndroidResult = PlatformUtils.isAndroid();
  if (isAndroidResult) {
    const _parseInt = parseInt;
    isAndroidResult = parseInt(DeviceUtils.getSystemVersion(), 10) >= 26;
    const tmpResult = DeviceUtils;
  }
  return isAndroidResult;
}