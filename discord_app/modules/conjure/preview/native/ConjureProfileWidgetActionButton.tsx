// === Module 19367: ConjureProfileWidgetActionButton ===

// Module 19367 (ConjureProfileWidgetActionButton)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import Text_Text from "Text/Text" /* 5831 */;
import components_Button_Button from "components/Button/Button" /* 5845 */;
import toastUtils from "toastUtils" /* 6023 */;
import openConjureDestination from "openConjureDestination" /* 10908 */;
import useConjureAddWidgetToProfileDefault from "useConjureAddWidgetToProfile" /* 15995 */;
import turnOnConjureServerWidgetDefault from "turnOnConjureServerWidget" /* 16000 */;
import useConjureProfileWidgetActionDefault from "useConjureProfileWidgetAction" /* 19368 */;
import noop from "module_19" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;

require = fn;
function ProfileWidgetAction(project) {
  project = project.project;
  const tmp = closure_8();
  const tmp4 = useConjureProfileWidgetActionDefault(project, true);
  const tmp5 = useConjureAddWidgetToProfileDefault;
  const obj = { showToast: toastUtils.showToast, turnOnServerWidget: turnOnConjureServerWidgetDefault };
  const intl = util.intl;
  const stringResult = intl.string(_modDef4451.B6hJQC);
  if ("publish_first" === tmp4) {
    const obj2 = { style: tmp.container, children: null };
    const obj3 = { variant: "primary", size: "sm", text: stringResult, disabled: true, onPress: NOOP };
    items = [timestampProducer(components_Button_Button.Button, obj3), ];
    const obj4 = { variant: "body-sm/normal", color: "text-subtle", style: tmp.hint, children: null };
    const intl3 = util.intl;
    obj4.children = intl3.string(_modDef4451.kDnsfQ);
    items[1] = timestampProducer(Text_Text.Text, obj4);
    obj2.children = items;
    return metroImportDefault(View, obj2);
  } else if ("add" === tmp4) {
    const obj6 = { style: tmp.container, children: null };
    const obj7 = { variant: "primary", size: "sm", text: stringResult, loading: null, disabled: null, onPress: null };
    ({ adding: obj5.loading, disabled: obj5.disabled, add: obj5.onPress } = tmp5Result);
    obj6.children = timestampProducer(components_Button_Button.Button, obj7);
    return timestampProducer(View, obj6);
  } else if ("open" === tmp4) {
    const obj8 = { style: tmp.container, children: null };
    const obj15 = { variant: "secondary", size: "sm", text: null, onPress: null };
    const intl2 = util.intl;
    obj15.text = intl2.string(_modDef4451["+W6q0F"]);
    obj15.onPress = function onPress() {
      return openConjureDestination.openOwnProfileWidgets();
    };
    obj8.children = timestampProducer(components_Button_Button.Button, obj15);
    return timestampProducer(View, obj8);
  } else {
    return null;
  }
  tmp5Result = tmp5(project, openConjureDestination.openOwnProfileWidgets, { showToast: toastUtils.showToast, turnOnServerWidget: turnOnConjureServerWidgetDefault });
}
const View = fn(17).View;
const NOOP = fn(1071).NOOP;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5310);
let obj2 = { container: { marginTop: nativeDefault.space.PX_16, alignItems: "center", gap: nativeDefault.space.PX_8 }, hint: { textAlign: "center" } };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/native/ConjureProfileWidgetActionButton.tsx");

export default function ConjureProfileWidgetActionButton(projectId) {
  projectId = projectId.projectId;
  items = [ConjureProjectStore];
  const items1 = [projectId];
  const stateFromStores = projectId(504).useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
  let tmp2 = null;
  if (null != stateFromStores) {
    const obj2 = { project: stateFromStores };
    tmp2 = closure_6(ProfileWidgetAction, obj2);
  }
  return tmp2;
};