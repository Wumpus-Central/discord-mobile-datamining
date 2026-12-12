// discord_app/modules/conjure/server_widgets/native/turnOnConjureServerWidget.tsx
import asyncRequireImpl from "../../../../../_runtime/02125_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import toastUtils from "../../../../design/mana/components/Toast/toastUtils.native.tsx";
import ApplicationUtils from "../../../../utils/native/ApplicationUtils.tsx";
import conjureServerWidgetConsent from "../conjureServerWidgetConsent.tsx";
import ActionSheetStore from "../../../action_sheet/native/ActionSheetStore.tsx";

require = fn;
const ConjureServerWidgetConsentSheet = "ConjureServerWidgetConsentSheet";
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/server_widgets/native/turnOnConjureServerWidget.tsx");

export default function turnOnConjureServerWidget(clientId, onTurnedOn, arg2, fn) {
  try {
    (function openConsentPrompt(clientId, onTurnedOn, arg2) {
      const obj = conjureServerWidgetConsent;
      const conjureServerWidgetConsentRequest = obj.getConjureServerWidgetConsentRequest(
        clientId,
        { onTurnedOn, showToast: toastUtils.showToast },
        arg2,
      );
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
}
