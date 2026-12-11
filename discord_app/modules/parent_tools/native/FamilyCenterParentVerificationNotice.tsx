// === Module 16918: FamilyCenterParentVerificationNotice ===

// Module 16918 (FamilyCenterParentVerificationNotice)
import _mod17 from "module_17" /* 17 */;
import jsxProd from "jsxProd" /* 21 */;
import nativeDefault from "native" /* 575 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5898 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8034 */;
import InlineNotice from "InlineNotice" /* 8097 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8403 */;
import useUserAgeGroupDefault from "useUserAgeGroup" /* 16909 */;
import FamilyCenterAgeConfirmationCopy from "FamilyCenterAgeConfirmationCopy" /* 16915 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

function handleConfirmAge() {
  const obj = AgeVerificationActionCreatorsDefault;
  const result = obj.showAgeVerificationGetStartedModal({ entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.FAMILY_CENTER_CONNECTION });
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
};