// === Module 16869: AgeGroupScreenRowProps ===

// Module 16869 (AgeGroupScreenRowProps)
import util from "util" /* 1113 */;
import _modDef3665 from "module_3665" /* 3665 */;
import AgeVerificationUtils from "AgeVerificationUtils" /* 5952 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5962 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8106 */;
import AgeNoticeSettingsPredicate from "AgeNoticeSettingsPredicate" /* 16822 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupScreenRowProps.tsx");

export const AGE_GROUP_CONFIRM_ROW_PROPS = {
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3665.SH6Tcv);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3665.rJiO86);
  },
  onPress: function onAgeGroupConfirmPress() {
    const obj = AgeVerificationActionCreatorsDefault;
    const result = obj.showAgeVerificationGetStartedModal({ entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.ACCOUNT_AGE_GROUP });
  },
  withArrow: true
};
export function useShowAssignedAdultAgeGroupRow() {
  let showAssignedAgeGroupSettings = AgeVerificationUtils.useShowAssignedAgeGroupSettings();
  AgeNoticeSettingsPredicate;
  if (showAssignedAgeGroupSettings) {
    showAssignedAgeGroupSettings = tmp3 === false;
  }
  return showAssignedAgeGroupSettings;
}
export function useShowAccountStatusAgeGroupRow() {
  let showAssignedAgeGroupSettings = AgeVerificationUtils.useShowAssignedAgeGroupSettings();
  AgeNoticeSettingsPredicate;
  if (showAssignedAgeGroupSettings) {
    showAssignedAgeGroupSettings = tmp3 === true;
  }
  return showAssignedAgeGroupSettings;
}