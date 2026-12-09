// === Module 20363: NPSTriggerManager ===

// Module 20363 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5379 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6954 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 11872 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20364 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/qualtrics/native/NPSTriggerManager.tsx");

export default new qualtrics_NPSTriggerManagerDefault({
  isPlatformBusy() {
    let isModalOpenResult = NavigationRouteUtils.isModalOpen();
    if (!isModalOpenResult) {
      isModalOpenResult = isAlertOrActionSheetOpen.isAlertOrActionSheetOpen(null);
      const tmpResult = isAlertOrActionSheetOpen;
    }
    if (!isModalOpenResult) {
      isModalOpenResult = useKeyboardIsOpen.getKeyboardIsOpen({ includeCustomKeyboard: true });
      const tmpResult2 = useKeyboardIsOpen;
    }
    return isModalOpenResult;
  }
});