// === Module 16366: turnOnConjureServerWidget ===

// Module 16366 (turnOnConjureServerWidget)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import ApplicationUtils from "ApplicationUtils" /* 12890 */;
import conjureServerWidgetConsent from "conjureServerWidgetConsent" /* 16363 */;
import ActionSheetStore from "ActionSheetStore" /* 5835 */;

require = fn;
const ConjureServerWidgetConsentSheet = "ConjureServerWidgetConsentSheet";
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/server_widgets/native/turnOnConjureServerWidget.tsx");

export default function turnOnConjureServerWidget(clientId, arg1, arg2, fn) {
  try {
    (function openConsentPrompt(clientId, arg1, arg2) {
      const conjureServerWidgetConsentRequest = conjureServerWidgetConsent.getConjureServerWidgetConsentRequest(clientId, arg1, arg2);
      if (null != conjureServerWidgetConsentRequest) {
        if (open.isOpen()) {
          const obj3 = ActionSheetActionCreatorsDefault;
          const tmp6 = asyncRequireImpl(dependencyMap[3], dependencyMap.paths);
          const obj2 = {};
          const merged = Object.assign(conjureServerWidgetConsentRequest);
          obj2.sheetKey = sheetKey;
          obj2.disableHapticOnOpen = true;
          obj3.openLazy(tmp6, sheetKey, obj2, "stack");
        } else {
          ApplicationUtils.openOAuth2Modal(conjureServerWidgetConsentRequest);
          const tmpResult = ApplicationUtils;
        }
      }
    })(clientId, arg1, arg2);
    if (fn != null) {
      fn();
    }
  } catch (tmp8) {
    if (tmp != null) {
      tmp();
    }
    throw tmp8;
  }
};