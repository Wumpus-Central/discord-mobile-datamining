// === Module 18118: showEmailSettingsUpdateErrorToast ===

// Module 18118 (showEmailSettingsUpdateErrorToast)
import util from "util" /* 1114 */;
import ToastUtils from "ToastUtils" /* 6113 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/notifications/showEmailSettingsUpdateErrorToast.native.tsx");

export default function showEmailSettingsUpdateErrorToast() {
  const intl = util.intl;
  ToastUtils.presentFailedToast(intl.string(util.t.F8FvUy));
};