// === Module 17911: ParentalControlsUseDataForQuestsSetting ===

// Module 17911 (ParentalControlsUseDataForQuestsSetting)
import util from "util" /* 1113 */;
import _modDef2904 from "module_2904" /* 2904 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 16621 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 16625 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8305 */;

require = fn;
const SettingBuilders = fn(11687);
const toggle = SettingBuilders.createToggle({
  useTitle: function useDataForQuestsSettingTitle() {
    const intl = util.intl;
    return intl.string(_modDef2904.ZhaNu8);
  },
  parent: fn(8445).MobileUserSettings.FAMILY_CENTER_PARENTAL_CONTROLS_SETTINGS,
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