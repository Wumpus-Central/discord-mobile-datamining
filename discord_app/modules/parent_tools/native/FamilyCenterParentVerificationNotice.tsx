// discord_app/modules/parent_tools/native/FamilyCenterParentVerificationNotice.tsx
import _mod17 from "../../../../_runtime/metro/00017__.js";
import jsxProd from "../../../../_runtime/react/00021_jsxProd.js";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import AgeVerificationAnalyticsUtils from "../../age_assurance/AgeVerificationAnalyticsUtils.tsx";
import AgeVerificationActionCreatorsDefault from "../../age_assurance/AgeVerificationActionCreators.native.tsx";
import InlineNotice from "../../../design/mana/components/InlineNotice/InlineNotice.native.tsx";
import useIsInAdultAgeGroupDefault from "../hooks/useIsInAdultAgeGroup.tsx";
import useUserAgeGroupDefault from "../hooks/useUserAgeGroup.tsx";
import FamilyCenterAgeConfirmationCopy from "../FamilyCenterAgeConfirmationCopy.tsx";
import createStyles from "../../../design/components/Styles/native/createStyles.tsx";
import size from "../../../../_runtime/metro/00002__.js";

function handleConfirmAge() {
  const obj = AgeVerificationActionCreatorsDefault;
  const result = obj.showAgeVerificationGetStartedModal({
    entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.FAMILY_CENTER_CONNECTION,
  });
}
const View = _mod17.View;
const jsx = jsxProd.jsx;
let obj = { container: { marginTop: nativeDefault.space.PX_16 } };
let closure_5 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterParentVerificationNotice.tsx");

export default function FamilyCenterParentVerificationNotice() {
  const tmp = closure_5();
  if (useIsInAdultAgeGroupDefault()) {
    return null;
  } else {
    const teenViewNoticeCopy = FamilyCenterAgeConfirmationCopy.getTeenViewNoticeCopy("teen" === tmp3, handleConfirmAge);
    const actionText = teenViewNoticeCopy.actionText;
    const obj2 = { style: tmp.container, children: null };
    ({ title, message } = teenViewNoticeCopy);
    const obj3 = { type: "info", title, message, action: null, role: "none" };
    let tmp11;
    if (null != actionText) {
      const obj4 = { text: actionText, onPress: handleConfirmAge };
      tmp11 = obj4;
    }
    obj3.action = tmp11;
    obj2.children = jsx(InlineNotice.InlineNotice, { type: "info", title, message, action: null, role: "none" });
    return <View style={tmp.container}>{null}</View>;
  }
  tmp3 = useUserAgeGroupDefault();
}
