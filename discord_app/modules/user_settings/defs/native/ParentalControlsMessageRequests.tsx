// === Module 18737: ParentalControlsMessageRequests ===

// Module 18737 (ParentalControlsMessageRequests)
import util from "util" /* 1114 */;
import _modDef2935 from "module_2935" /* 2935 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 6063 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8208 */;
import useSelectedTeen from "useSelectedTeen" /* 8583 */;
import useParentalControlSettings from "useParentalControlSettings" /* 17487 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 17488 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 17492 */;
import DefaultDMSettingsExperiment from "DefaultDMSettingsExperiment" /* 18723 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8517 */;

require = fn;
const SettingBuilders = fn(12539);
const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t["3o2ojh"]);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef2935["7aYkh1"]);
  },
  parent: fn(8659).MobileUserSettings.FAMILY_CENTER_PARENTAL_CONTROLS_SETTINGS,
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