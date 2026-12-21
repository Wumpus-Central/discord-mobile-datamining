// === Module 16883: ProfileCustomizationSettingScreenExperimentWrapper ===

// Module 16883 (ProfileCustomizationSettingScreenExperimentWrapper)
import UserProfileMobileEditingRefreshExperiment from "UserProfileMobileEditingRefreshExperiment" /* 16884 */;
import ProfileCustomizationSettingScreenV2Default from "ProfileCustomizationSettingScreenV2" /* 16885 */;
import ProfileCustomizationSettingScreenDefault from "ProfileCustomizationSettingScreen" /* 17012 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/ProfileCustomizationSettingScreenExperimentWrapper.tsx");

export default function ProfileCustomizationSettingScreenExperimentWrapper() {
  const userProfileEditingRefreshConfig = UserProfileMobileEditingRefreshExperiment.useUserProfileEditingRefreshConfig("ProfileCustomizationSettingScreenExperimentWrapper");
  if (userProfileEditingRefreshConfig.enabled) {
    const obj2 = { defaultSection: tmp3 };
    let tmp4Result = jsx(ProfileCustomizationSettingScreenV2Default, { defaultSection: tmp3 });
  } else {
    tmp4Result = jsx(ProfileCustomizationSettingScreenDefault, {});
  }
  return tmp4Result;
};