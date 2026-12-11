// === Module 18118: ParentalControlsUseDataForQuestsSetting ===

// Module 18118 (ParentalControlsUseDataForQuestsSetting)
import util from "util" /* 1113 */;
import _modDef2879 from "module_2879" /* 2879 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 16837 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 16841 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8336 */;

require = fn;
const SettingBuilders = fn(11856);
const toggle = SettingBuilders.createToggle({
  useTitle: function useDataForQuestsSettingTitle() {
    const intl = util.intl;
    return intl.string(_modDef2879.ZhaNu8);
  },
  parent: fn(8475).MobileUserSettings.FAMILY_CENTER_PARENTAL_CONTROLS_SETTINGS,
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