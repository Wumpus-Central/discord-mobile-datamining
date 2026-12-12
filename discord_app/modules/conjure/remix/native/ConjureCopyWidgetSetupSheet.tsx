// discord_app/modules/conjure/remix/native/ConjureCopyWidgetSetupSheet.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef4381 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ActivityIndicator_ActivityIndicator from "../../../../design/components/ActivityIndicator/native/ActivityIndicator.native.tsx";
import BottomSheetTitleHeader from "../../../../design/components/Sheet/native/BottomSheetTitleHeader.native.tsx";
import ActionSheetContextDefault from "../../../action_sheet/native/ActionSheetContext.tsx";
import ActionSheet from "../../../../design/components/Sheet/native/ActionSheet.native.tsx";
import useConjureCopyWidgetSetupDefault from "../useConjureCopyWidgetSetup.tsx";
import openConjureDestination from "../../destinations/openConjureDestination.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

require = fn;
function close() {
  ActionSheetActionCreatorsDefault.hideActionSheet(ConjureCopyWidgetSetupSheet);
}
class ConjureCopyWidgetSetupSheet {
  constructor(arg0) {
    tmp = closure_1;
    tmp2 = closure_2;
    context = closure_3.useContext(closure_1(closure_2[3]));
    transitionState = undefined;
    if (context != null) {
      transitionState = context.transitionState;
    }
    tmp6 = null == transitionState;
    tmpResult = tmp(tmp2[4]);
    if (!tmp6) {
      str = "visible";
      tmp6 = "visible" === transitionState;
    }
    tmp5Result = tmpResult(global.projectId, tmp6, close, closure_0(tmp2[5]).openOwnProfileWidgets);
    obj = { header: null, children: null };
    obj1 = { title: null };
    intl = closure_0(tmp2[8]).intl;
    obj1.title = intl.string(tmp(tmp2[9]).k3tQjA);
    obj.header = jsx(closure_0(tmp2[7]).BottomSheetTitleHeader, obj1);
    obj.children = jsx(closure_0(tmp2[10]).ActivityIndicator, {});
    return jsx(closure_0(tmp2[6]).ActionSheet, obj);
  }
}
const jsx = fn(21).jsx;
const ConjureCopyWidgetSetupSheet = "ConjureCopyWidgetSetupSheet";
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/remix/native/ConjureCopyWidgetSetupSheet.tsx");

export default ConjureCopyWidgetSetupSheet;
export function showConjureCopyWidgetSetupSheet(projectId) {
  const obj2 = { key: ConjureCopyWidgetSetupSheet, content: <ConjureCopyWidgetSetupSheet projectId={projectId} /> };
  ActionSheetActionCreators.showActionSheet(obj2);
}
