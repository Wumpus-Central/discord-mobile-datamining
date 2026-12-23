// === Module 18622: ParentalControlsUseDataForQuestsSetting ===

// Module 18622 (ParentalControlsUseDataForQuestsSetting)
import util from "util" /* 1114 */;
import _modDef2933 from "module_2933" /* 2933 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 17321 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 17325 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8514 */;

require = fn;
const SettingBuilders = fn(12305);
const toggle = SettingBuilders.createToggle({
  useTitle: function useDataForQuestsSettingTitle() {
    const intl = util.intl;
    return intl.string(_modDef2933.ZhaNu8);
  },
  parent: fn(8656).MobileUserSettings.FAMILY_CENTER_PARENTAL_CONTROLS_SETTINGS,
  useValue: function useDataToSupportQuestsSettingValue() {
    const selectedTeenId = FamilyCenterStore.getSelectedTeenId();
    const ParentalControlledDropsOptedOut = ParentalControlledUserSettings.ParentalControlledDropsOptedOut;
    return !ParentalControlledDropsOptedOut.useControlledSetting(selectedTeenId);
  },
  onValueChange: function onDataToSupportQuestsSettingValueChange(arg0) {
    const selectedTeenId = FamilyCenterStore.getSelectedTeenId();
    const ParentalControlledDropsOptedOut = ParentalControlledUserSettings.ParentalControlledDropsOptedOut;
    FamilyCenterSaveErrorUtils.showToastIfSaveFails(ParentalControlledDropsOptedOut.updateControlledSetting(selectedTeenId, !arg0));
  },
  unsearchable: true
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ParentalControlsUseDataForQuestsSetting.tsx");

export default toggle;