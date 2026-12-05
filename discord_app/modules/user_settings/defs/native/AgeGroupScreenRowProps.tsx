// === Module 16601: AgeGroupScreenRowProps ===

// Module 16601 (AgeGroupScreenRowProps)
import util from "util" /* 1113 */;
import _modDef3562 from "module_3562" /* 3562 */;
import AgeVerificationUtils from "AgeVerificationUtils" /* 5833 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5843 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7974 */;
import AgeNoticeSettingsPredicate from "AgeNoticeSettingsPredicate" /* 16554 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupScreenRowProps.tsx");

export const AGE_GROUP_CONFIRM_ROW_PROPS = {
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3562.SH6Tcv);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3562.rJiO86);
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