// === Module 18624: ParentalControlsUseDataForQuestsSetting ===

// Module 18624 (ParentalControlsUseDataForQuestsSetting)
import util from "util" /* 1114 */;
import _modDef2935 from "module_2935" /* 2935 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 17323 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 17327 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8516 */;

require = fn;
const SettingBuilders = fn(12307);
const toggle = SettingBuilders.createToggle({
  useTitle: function useDataForQuestsSettingTitle() {
    const intl = util.intl;
    return intl.string(_modDef2935.ZhaNu8);
  },
  parent: fn(8658).MobileUserSettings.FAMILY_CENTER_PARENTAL_CONTROLS_SETTINGS,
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