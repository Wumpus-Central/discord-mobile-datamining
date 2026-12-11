// discord_app/modules/conjure/preview/native/ConjureProfileWidgetActionButton.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4381 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import toastUtils from "../../../../design/mana/components/Toast/toastUtils.native.tsx";
import useConjureAddWidgetToProfileDefault from "../../server_widgets/useConjureAddWidgetToProfile.tsx";
import turnOnConjureServerWidgetDefault from "../../server_widgets/native/turnOnConjureServerWidget.tsx";
import useConjureProfileWidgetActionDefault from "../useConjureProfileWidgetAction.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

require = fn;
function openOwnProfileWidgets() {
  const obj = { userId: AuthenticationStore.getId(), initialSection: UserProfileSections.WIDGETS };
  showUserProfileActionSheetDefault(obj);
}
function ProfileWidgetAction(project) {
  project = project.project;
  const tmp = closure_10();
  const tmp4 = useConjureProfileWidgetActionDefault(project, true);
  const obj = { showToast: toastUtils.showToast, turnOnServerWidget: turnOnConjureServerWidgetDefault };
  const intl = util.intl;
  const stringResult = intl.string(_modDef4381.B6hJQC);
  if ("publish_first" === tmp4) {
    const obj2 = { style: tmp.container, children: null };
    const obj3 = { variant: "primary", size: "sm", text: stringResult, disabled: true, onPress: NOOP };
    items = [React5(components_Button_Button.Button, obj3)];
    const obj4 = { variant: "body-sm/normal", color: "text-subtle", style: tmp.hint, children: null };
    const intl3 = util.intl;
    obj4.children = intl3.string(_modDef4381.kDnsfQ);
    items[1] = React5(Text_Text.Text, obj4);
    obj2.children = items;
    return React6(View, obj2);
  } else if ("add" === tmp4) {
    const obj6 = { style: tmp.container, children: null };
    const obj7 = { variant: "primary", size: "sm", text: stringResult, loading: null, disabled: null, onPress: null };
    ({ adding: obj5.loading, disabled: obj5.disabled, add: obj5.onPress } = tmp5Result);
    obj6.children = React5(components_Button_Button.Button, obj7);
    return React5(View, obj6);
  } else if ("open" === tmp4) {
    const obj8 = { style: tmp.container, children: null };
    const obj15 = { variant: "secondary", size: "sm", text: null, onPress: null };
    const intl2 = util.intl;
    obj15.text = intl2.string(_modDef4381["+W6q0F"]);
    obj15.onPress = openOwnProfileWidgets;
    obj8.children = React5(components_Button_Button.Button, obj15);
    return React5(View, obj8);
  } else {
    return null;
  }
  tmp5Result = useConjureAddWidgetToProfileDefault(project, openOwnProfileWidgets, obj);
}
const View = fn(17).View;
const NOOP = fn(1071).NOOP;
const UserProfileSections = fn(8785).UserProfileSections;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5242);
let obj2 = {
  container: { marginTop: nativeDefault.space.PX_16, alignItems: "center", gap: nativeDefault.space.PX_8 },
  hint: { textAlign: "center" },
};
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/native/ConjureProfileWidgetActionButton.tsx");

export default function ConjureProfileWidgetActionButton(projectId) {
  projectId = projectId.projectId;
  items = [ConjureProjectStore];
  const items1 = [projectId];
  const stateFromStores = projectId(504).useStateFromStores(
    items,
    () => ConjureProjectStore.getProject(projectId),
    items1,
  );
  let tmp2 = null;
  if (null != stateFromStores) {
    const obj2 = { project: stateFromStores };
    tmp2 = closure_8(ProfileWidgetAction, obj2);
  }
  return tmp2;
}
