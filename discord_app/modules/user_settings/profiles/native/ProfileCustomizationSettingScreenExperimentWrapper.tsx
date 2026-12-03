// discord_app/modules/user_settings/profiles/native/ProfileCustomizationSettingScreenExperimentWrapper.tsx
import UserProfileMobileEditingRefreshExperiment from "../../../user_profile/experiments/UserProfileMobileEditingRefreshExperiment.tsx";
import ProfileCustomizationSettingScreenV2Default from "ProfileCustomizationSettingScreenV2.tsx";
import ProfileCustomizationSettingScreenDefault from "ProfileCustomizationSettingScreen.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/ProfileCustomizationSettingScreenExperimentWrapper.tsx",
);

export default function ProfileCustomizationSettingScreenExperimentWrapper() {
  const userProfileEditingRefreshConfig = UserProfileMobileEditingRefreshExperiment.useUserProfileEditingRefreshConfig(
    "ProfileCustomizationSettingScreenExperimentWrapper",
  );
  if (userProfileEditingRefreshConfig.enabled) {
    const obj2 = { defaultSection: tmp3 };
    let tmp4Result = jsx(ProfileCustomizationSettingScreenV2Default, { defaultSection: tmp3 });
  } else {
    tmp4Result = jsx(ProfileCustomizationSettingScreenDefault, {});
  }
  return tmp4Result;
}
