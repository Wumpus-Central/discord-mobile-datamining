// === Module 16240: AgeGroupScreenRowProps ===

// Module 16240 (AgeGroupScreenRowProps)
import util from "util" /* 1112 */;
import _modDef3500 from "module_3500" /* 3500 */;
import AgeVerificationUtils from "AgeVerificationUtils" /* 6826 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 6829 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7871 */;
import AgeNoticeSettingsPredicate from "AgeNoticeSettingsPredicate" /* 16194 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupScreenRowProps.tsx");

export const AGE_GROUP_CONFIRM_ROW_PROPS = {
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3500.SH6Tcv);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3500.rJiO86);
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