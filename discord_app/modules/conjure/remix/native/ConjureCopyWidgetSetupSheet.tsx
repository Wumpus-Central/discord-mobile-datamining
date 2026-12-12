// === Module 10883: ConjureCopyWidgetSetupSheet ===

// Module 10883 (ConjureCopyWidgetSetupSheet)
import util from "util" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5671 */;
import ActivityIndicator_ActivityIndicator from "ActivityIndicator/ActivityIndicator" /* 6702 */;
import BottomSheetTitleHeader from "BottomSheetTitleHeader" /* 7652 */;
import ActionSheetContextDefault from "ActionSheetContext" /* 7656 */;
import ActionSheet from "ActionSheet" /* 7709 */;
import useConjureCopyWidgetSetupDefault from "useConjureCopyWidgetSetup" /* 10842 */;
import openConjureDestination from "openConjureDestination" /* 10873 */;
import noop from "module_19" /* 19 */;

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