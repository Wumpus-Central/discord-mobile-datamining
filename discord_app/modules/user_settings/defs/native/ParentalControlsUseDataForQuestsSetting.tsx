// === Module 17789: ParentalControlsUseDataForQuestsSetting ===

// Module 17789 (ParentalControlsUseDataForQuestsSetting)
import util from "util" /* 1112 */;
import _modDef2902 from "module_2902" /* 2902 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 16497 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 16501 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8235 */;

require = fn;
const SettingBuilders = fn(11617);
const toggle = SettingBuilders.createToggle({
  useTitle: function useDataForQuestsSettingTitle() {
    const intl = util.intl;
    return intl.string(_modDef2902.ZhaNu8);
  },
  parent: fn(8375).MobileUserSettings.FAMILY_CENTER_PARENTAL_CONTROLS_SETTINGS,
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