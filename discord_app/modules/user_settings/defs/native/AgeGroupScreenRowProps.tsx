// === Module 16404: AgeGroupScreenRowProps ===

// Module 16404 (AgeGroupScreenRowProps)
import util from "util" /* 1112 */;
import _modDef3577 from "module_3577" /* 3577 */;
import AgeVerificationUtils from "AgeVerificationUtils" /* 5796 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5806 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7935 */;
import AgeNoticeSettingsPredicate from "AgeNoticeSettingsPredicate" /* 16358 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupScreenRowProps.tsx");

export const AGE_GROUP_CONFIRM_ROW_PROPS = {
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3577.SH6Tcv);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3577.rJiO86);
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