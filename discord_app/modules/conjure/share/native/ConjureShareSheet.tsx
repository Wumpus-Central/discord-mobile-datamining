// discord_app/modules/conjure/share/native/ConjureShareSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4443 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import BottomSheetTitleHeader from "../../../../design/components/Sheet/native/BottomSheetTitleHeader.native.tsx";
import ActionSheet from "../../../../design/components/Sheet/native/ActionSheet.native.tsx";
import ConjureProjectIconDefault from "../../projects/native/ConjureProjectIcon.tsx";
import useConjureSharingModeDefault from "../useConjureSharingMode.tsx";
import ConjureShareAccessDefault from "ConjureShareAccess.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function hideShareSheet() {
  ActionSheetActionCreatorsDefault.hideActionSheet(ConjureShareSheet);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const ConjureShareSheet = "ConjureShareSheet";
const createStyles = fn(5307);
let obj2 = { header: { alignItems: "center", gap: nativeDefault.space.PX_12 }, body: null };
let obj3 = { alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.body = { gap: nativeDefault.space.PX_16 };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/native/ConjureShareSheet.tsx");

export default function ConjureShareSheet(projectId) {
  const tmp = closure_7();
  const tmp4 = useConjureSharingModeDefault(projectId.projectId);
  const project = tmp4.project;
  const intl = util.intl;
  const obj = { style: tmp.header, children: null };
  let tmp7Result = null;
  if (null != project) {
    const obj2 = { project, size: "dialog" };
    tmp7Result = React4(ConjureProjectIconDefault, obj2);
  }
  items = [tmp7Result];
  const intl2 = util.intl;
  let str;
  if (project != null) {
    str = project.name;
  }
  if (str == null) {
    str = "";
  }
  const obj3 = { header: null, children: null };
  const stringResult = intl.string(_modDef4443.mbybxl);
  items[1] = React4(BottomSheetTitleHeader.BottomSheetTitleHeader, {
    title: intl2.formatToPlainString(_modDef4443.pgxjO4, { app: str }),
    subtitle: intl.string(_modDef4443.mbybxl),
  });
  obj.children = items;
  obj3.header = hasOwnProperty(View, obj);
  let tmp8Result = null;
  if (null != project) {
    const obj5 = { style: tmp.body, children: null };
    const obj6 = { project, sharing: tmp4 };
    const items1 = [React4(ConjureShareAccessDefault, obj6)];
    const obj7 = { variant: "primary", text: null, onPress: null };
    const intl3 = util.intl;
    obj7.text = intl3.string(util.t.i4jeWR);
    obj7.onPress = hideShareSheet;
    items1[1] = React4(components_Button_Button.Button, obj7);
    obj5.children = items1;
    tmp8Result = hasOwnProperty(View, obj5);
  }
  obj3.children = tmp8Result;
  return React4(ActionSheet.ActionSheet, obj3);
}
export const CONJURE_SHARE_SHEET_KEY = "ConjureShareSheet";
