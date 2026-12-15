// === Module 18259: ParentalControlsMessageRequests ===

// Module 18259 (ParentalControlsMessageRequests)
import util from "util" /* 1113 */;
import _modDef2881 from "module_2881" /* 2881 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5962 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8106 */;
import useSelectedTeen from "useSelectedTeen" /* 8479 */;
import useParentalControlSettings from "useParentalControlSettings" /* 16964 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 16965 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 16969 */;
import DefaultDMSettingsExperiment from "DefaultDMSettingsExperiment" /* 18245 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8413 */;

require = fn;
const SettingBuilders = fn(11954);
const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t["3o2ojh"]);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef2881["7aYkh1"]);
  },
  parent: fn(8555).MobileUserSettings.FAMILY_CENTER_PARENTAL_CONTROLS_SETTINGS,
  useValue() {
    const defaultGuildsRestricted = useParentalControlSettings.useDefaultGuildsRestricted();
    const selectedTeenId = useSelectedTeen.useSelectedTeenId();
    const ParentalControlledDefaultMessageRequestRestricted = ParentalControlledUserSettings.ParentalControlledDefaultMessageRequestRestricted;
    let tmp3 = !defaultGuildsRestricted;
    if (!defaultGuildsRestricted) {
      tmp3 = !ParentalControlledDefaultMessageRequestRestricted.useControlledSetting(selectedTeenId);
    }
    return tmp3;
  },
  useIsDisabled() {
    return useParentalControlSettings.useDefaultGuildsRestricted();
  },
  onValueChange: function onAllowMessageRequestsFromServerMembersValueChange(arg0) {
    const selectedTeenId = FamilyCenterStore.getSelectedTeenId();
    if (null != selectedTeenId) {
      if (!arg0) {
        if (obj.shouldAgeVerifyForDMDefaultOff()) {
          const obj3 = { entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.MESSAGE_REQUESTS_SETTINGS };
          const result = AgeVerificationActionCreatorsDefault.showAgeVerificationGetStartedModal(obj3);
        }
        obj = DefaultDMSettingsExperiment;
      }
      const ParentalControlledDefaultMessageRequestRestricted = ParentalControlledUserSettings.ParentalControlledDefaultMessageRequestRestricted;
      FamilyCenterSaveErrorUtils.showToastIfSaveFails(ParentalControlledDefaultMessageRequestRestricted.updateControlledSetting(selectedTeenId, !arg0));
    }
  },
  unsearchable: true
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/defs/native/ParentalControlsMessageRequests.tsx");

export default toggle;