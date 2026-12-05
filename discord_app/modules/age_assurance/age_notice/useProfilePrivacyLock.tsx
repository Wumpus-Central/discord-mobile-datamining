// === Module 16692: useProfilePrivacyLock ===

// Module 16692 (useProfilePrivacyLock)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5833 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5846 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8270 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/useProfilePrivacyLock.tsx");

export function useIsProfilePrivacyLocked() {
  let isSettingTeenByDefault = RegionalFeatureConfigUtils.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.PROFILE_VISIBILITY_FRIENDS_ONLY);
  if (isSettingTeenByDefault) {
    isSettingTeenByDefault = !obj2.useIsVerifiedAdult();
  }
  return isSettingTeenByDefault;
}
export function useProfilePrivacyNoticeVariant() {
  let isSettingTeenByDefault = RegionalFeatureConfigUtils.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.PROFILE_VISIBILITY_FRIENDS_ONLY);
  if (isSettingTeenByDefault) {
    isSettingTeenByDefault = !obj2.useIsVerifiedAdult();
  }
  AgeVerificationUtils;
  if (isSettingTeenByDefault) {
    let str = "unconfirmed";
    if (tmp5) {
      str = "teen";
    }
    return str;
  }
  obj2 = AgeVerificationUtils;
}