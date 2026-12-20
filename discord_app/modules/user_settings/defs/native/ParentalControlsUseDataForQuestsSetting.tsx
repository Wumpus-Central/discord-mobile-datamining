// === Module 18502: ParentalControlsUseDataForQuestsSetting ===

// Module 18502 (ParentalControlsUseDataForQuestsSetting)
import util from "util" /* 1114 */;
import _modDef2870 from "module_2870" /* 2870 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 17201 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 17205 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8416 */;

require = fn;
const SettingBuilders = fn(12148);
const toggle = SettingBuilders.createToggle({
  useTitle: function useDataForQuestsSettingTitle() {
    const intl = util.intl;
    return intl.string(_modDef2870.ZhaNu8);
  },
  parent: fn(8558).MobileUserSettings.FAMILY_CENTER_PARENTAL_CONTROLS_SETTINGS,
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