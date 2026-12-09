// === Module 18073: ParentalControlsUseDataForQuestsSetting ===

// Module 18073 (ParentalControlsUseDataForQuestsSetting)
import util from "util" /* 1113 */;
import _modDef2877 from "module_2877" /* 2877 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 16794 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 16798 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8300 */;

require = fn;
const SettingBuilders = fn(11818);
const toggle = SettingBuilders.createToggle({
  useTitle: function useDataForQuestsSettingTitle() {
    const intl = util.intl;
    return intl.string(_modDef2877.ZhaNu8);
  },
  parent: fn(8439).MobileUserSettings.FAMILY_CENTER_PARENTAL_CONTROLS_SETTINGS,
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