// === Module 18049: ParentalControlsUseDataForQuestsSetting ===

// Module 18049 (ParentalControlsUseDataForQuestsSetting)
import util from "util" /* 1113 */;
import _modDef2876 from "module_2876" /* 2876 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 16756 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 16760 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8284 */;

require = fn;
const SettingBuilders = fn(11785);
const toggle = SettingBuilders.createToggle({
  useTitle: function useDataForQuestsSettingTitle() {
    const intl = util.intl;
    return intl.string(_modDef2876.ZhaNu8);
  },
  parent: fn(8424).MobileUserSettings.FAMILY_CENTER_PARENTAL_CONTROLS_SETTINGS,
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