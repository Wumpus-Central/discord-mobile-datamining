// === Module 10822: ConjureCopyWidgetSetupSheet ===

// Module 10822 (ConjureCopyWidgetSetupSheet)
import util from "util" /* 1113 */;
import _modDef4345 from "module_4345" /* 4345 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5634 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5776 */;
import ActivityIndicator_ActivityIndicator from "ActivityIndicator/ActivityIndicator" /* 6662 */;
import BottomSheetTitleHeader from "BottomSheetTitleHeader" /* 7612 */;
import ActionSheetContextDefault from "ActionSheetContext" /* 7616 */;
import ActionSheet from "ActionSheet" /* 7669 */;
import useConjureCopyWidgetSetupDefault from "useConjureCopyWidgetSetup" /* 10787 */;
import noop from "module_19" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

require = fn;
function openOwnProfileWidgets() {
  const obj = { userId: AuthenticationStore.getId(), initialSection: UserProfileSections.WIDGETS };
  showUserProfileActionSheetDefault(obj);
}
function close() {
  ActionSheetActionCreatorsDefault.hideActionSheet(ConjureCopyWidgetSetupSheet);
}
class ConjureCopyWidgetSetupSheet {
  constructor(arg0) {
    tmp = closure_1;
    tmp2 = closure_2;
    context = closure_3.useContext(closure_1(closure_2[6]));
    transitionState = undefined;
    if (context != null) {
      transitionState = context.transitionState;
    }
    tmp6 = null == transitionState;
    tmpResult = tmp(tmp2[7]);
    if (!tmp6) {
      str = "visible";
      tmp6 = "visible" === transitionState;
    }
    tmp5Result = tmpResult(global.projectId, tmp6, close, openOwnProfileWidgets);
    obj = { header: null, children: null };
    obj1 = { title: null };
    intl = closure_0(tmp2[10]).intl;
    obj1.title = intl.string(tmp(tmp2[11]).k3tQjA);
    obj.header = jsx(closure_0(tmp2[9]).BottomSheetTitleHeader, obj1);
    obj.children = jsx(closure_0(tmp2[12]).ActivityIndicator, {});
    return jsx(closure_0(tmp2[8]).ActionSheet, obj);
  }
}
const UserProfileSections = fn(8738).UserProfileSections;
const jsx = fn(21).jsx;
const ConjureCopyWidgetSetupSheet = "ConjureCopyWidgetSetupSheet";
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/remix/native/ConjureCopyWidgetSetupSheet.tsx");

export default ConjureCopyWidgetSetupSheet;
export { openOwnProfileWidgets };
export function showConjureCopyWidgetSetupSheet(projectId) {
  const obj2 = { key: ConjureCopyWidgetSetupSheet, content: <ConjureCopyWidgetSetupSheet projectId={projectId} /> };
  ActionSheetActionCreators.showActionSheet(obj2);
}