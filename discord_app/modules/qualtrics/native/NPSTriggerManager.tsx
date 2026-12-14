// === Module 20510: NPSTriggerManager ===

// Module 20510 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5415 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6994 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 11946 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20511 */;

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