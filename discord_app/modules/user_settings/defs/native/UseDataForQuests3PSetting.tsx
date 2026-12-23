// === Module 18573: UseDataForQuests3PSetting ===

// Module 18573 (UseDataForQuests3PSetting)
import util from "util" /* 1114 */;
import UserSettings from "UserSettings" /* 5224 */;
import SettingsConstants from "SettingsConstants" /* 8656 */;
import useParentalControlSettings from "useParentalControlSettings" /* 17320 */;
import useAdPersonalizationTogglesDisabled from "useAdPersonalizationTogglesDisabled" /* 18571 */;
import AdTopicOptOutClientExperiment from "AdTopicOptOutClientExperiment" /* 18572 */;
import SettingBuilders_mod from "SettingBuilders" /* 12305 */;
import size from "module_2" /* 2 */;

function useDataToSupportQuests3PSettingValue() {
  const Quests3PDataOptedOut = UserSettings.Quests3PDataOptedOut;
  return !Quests3PDataOptedOut.useSetting();
}
function useDataToSupportQuests3PSettingIsDisabled() {
  let adPersonalizationThirdPartyLocked = useAdPersonalizationTogglesDisabled.useAdPersonalizationThirdPartyLocked();
  const DropsOptedOut = UserSettings.DropsOptedOut;
  const setting = DropsOptedOut.useSetting();
  const isParentallyControlled = useParentalControlSettings.useIsParentallyControlled();
  if (!adPersonalizationThirdPartyLocked) {
    adPersonalizationThirdPartyLocked = setting;
  }
  if (!adPersonalizationThirdPartyLocked) {
    adPersonalizationThirdPartyLocked = isParentallyControlled;
  }
  return adPersonalizationThirdPartyLocked;
}
function onDataToSupportQuests3PSettingValueChange(arg0) {
  const Quests3PDataOptedOut = UserSettings.Quests3PDataOptedOut;
  Quests3PDataOptedOut.updateSetting(!arg0);
}
const MobileUserSettings = SettingsConstants.MobileUserSettings;
let SettingBuilders = SettingBuilders_mod;
const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.CyLYKZ);
  },
  parent: MobileUserSettings.DATA_AND_PRIVACY,
  usePredicate() {
    return !AdTopicOptOutClientExperiment.useIsAdTopicOptOutClientEnabled();
  },
  useValue: useDataToSupportQuests3PSettingValue,
  onValueChange: onDataToSupportQuests3PSettingValueChange,
  useIsDisabled: useDataToSupportQuests3PSettingIsDisabled
});
let SettingBuilders = SettingBuilders_mod;
const toggle1 = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.CyLYKZ);
  },
  parent: MobileUserSettings.SPONSORED_CONTENT_PREFERENCES,
  usePredicate: AdTopicOptOutClientExperiment.useIsAdTopicOptOutClientEnabled,
  useValue: useDataToSupportQuests3PSettingValue,
  onValueChange: onDataToSupportQuests3PSettingValueChange,
  useIsDisabled: useDataToSupportQuests3PSettingIsDisabled
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/UseDataForQuests3PSetting.tsx");

export default toggle;
export const UseDataForQuests3PSponsoredContentSetting = toggle1;