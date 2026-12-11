// discord_app/modules/parent_tools/native/FamilyCenterLockedParent.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef2881 from "../FamilyCenter.messages.js";
import _modDef3635 from "../../age_assurance/age_notice/intl/AgeNotice.messages.js";
import AgeVerificationAnalyticsUtils from "../../age_assurance/AgeVerificationAnalyticsUtils.tsx";
import AgeVerificationActionCreatorsDefault from "../../age_assurance/AgeVerificationActionCreators.native.tsx";
import useUserAgeGroupDefault from "../hooks/useUserAgeGroup.tsx";
import useSelectedTabDefault from "../hooks/useSelectedTab.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function handleConfirmAge() {
  const obj = AgeVerificationActionCreatorsDefault;
  const result = obj.showAgeVerificationGetStartedModal({
    entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.FAMILY_CENTER_CONNECTION,
  });
}
const View = fn(17).View;
const FamilyCenterSubPages = fn(8342).FamilyCenterSubPages;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5242);
let obj2 = {
  container: {
    alignItems: "center",
    gap: nativeDefault.space.PX_16,
    marginTop: nativeDefault.space.PX_16,
    padding: nativeDefault.space.PX_24,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_FEEDBACK_WARNING,
    borderRadius: nativeDefault.radii.lg,
    backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_WARNING,
  },
  text: { textAlign: "center" },
  actions: { alignSelf: "stretch", paddingVertical: 0 },
};
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterLockedParent.tsx");

export default function FamilyCenterLockedParent(showDisconnect) {
  let flag = showDisconnect.showDisconnect;
  if (flag === undefined) {
    flag = false;
  }
  let handleTabChange;
  const tmp = closure_8();
  const tmp4 = useUserAgeGroupDefault();
  const parentAgeLockoutCopy = handleTabChange(16915).getParentAgeLockoutCopy("teen" === tmp4);
  ({ title, description } = parentAgeLockoutCopy);
  handleTabChange = useSelectedTabDefault().handleTabChange;
  items = [handleTabChange];
  const obj2 = { style: tmp.container, children: null };
  const callback = noop.useCallback(() => {
    handleTabChange(FamilyCenterSubPages.REQUESTS);
  }, items);
  const obj = handleTabChange(16915);
  const items1 = [
    closure_6(handleTabChange(8098).WarningIcon, { size: "lg", color: nativeDefault.colors.ICON_FEEDBACK_WARNING }),
    closure_6(handleTabChange(5762).Heading, {
      variant: "heading-xl/semibold",
      color: "text-strong",
      style: tmp.text,
      children: title,
    }),
    closure_6(handleTabChange(5762).Text, {
      variant: "body-md/normal",
      color: "text-default",
      style: tmp.text,
      children: description,
    }),
  ];
  const obj6 = { style: tmp.actions, children: null };
  const obj7 = { variant: "primary", size: "md", grow: true, text: null, onPress: null };
  const intl = handleTabChange(1113).intl;
  obj7.text = intl.string(_modDef3635["cI+bc/"]);
  obj7.onPress = handleConfirmAge;
  const items2 = [closure_6(handleTabChange(5776).Button, obj7)];
  if (flag) {
    const obj8 = { variant: "secondary", size: "md", grow: true, text: null, onPress: null };
    const intl2 = tmp5(1113).intl;
    obj8.text = intl2.string(_modDef2881["c5L+sl"]);
    obj8.onPress = callback;
    flag = closure_6(tmp5(5776).Button, obj8);
  }
  items2[1] = flag;
  obj6.children = items2;
  items1[3] = closure_7(handleTabChange(6092).ButtonGroup, obj6);
  obj2.children = items1;
  return closure_7(View, obj2);
}
