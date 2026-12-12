// === Module 15906: turnOnConjureServerWidget ===

// Module 15906 (turnOnConjureServerWidget)
import asyncRequireImpl from "asyncRequireImpl" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import toastUtils from "toastUtils" /* 5954 */;
import ApplicationUtils from "ApplicationUtils" /* 12411 */;
import conjureServerWidgetConsent from "conjureServerWidgetConsent" /* 15902 */;
import ActionSheetStore from "ActionSheetStore" /* 5672 */;

require = fn;
const ConjureServerWidgetConsentSheet = "ConjureServerWidgetConsentSheet";
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/server_widgets/native/turnOnConjureServerWidget.tsx");

export default function turnOnConjureServerWidget(clientId, onTurnedOn, arg2, fn) {
  try {
    (function openConsentPrompt(clientId, onTurnedOn, arg2) {
      const obj = conjureServerWidgetConsent;
      const conjureServerWidgetConsentRequest = obj.getConjureServerWidgetConsentRequest(clientId, { onTurnedOn, showToast: toastUtils.showToast }, arg2);
      if (null != conjureServerWidgetConsentRequest) {
        if (open.isOpen()) {
          const obj4 = ActionSheetActionCreatorsDefault;
          const tmp6 = asyncRequireImpl(7897, dependencyMap.paths);
          const obj3 = {};
          const merged = Object.assign(conjureServerWidgetConsentRequest);
          obj3.sheetKey = sheetKey;
          obj3.disableHapticOnOpen = true;
          obj4.openLazy(tmp6, sheetKey, obj3, "stack");
        } else {
          ApplicationUtils.openOAuth2Modal(conjureServerWidgetConsentRequest);
          const tmpResult = ApplicationUtils;
        }
      }
      const obj2 = { onTurnedOn, showToast: toastUtils.showToast };
    })(clientId, onTurnedOn, arg2);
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