// === Module 18177: ParentalControlsUseDataForQuestsSetting ===

// Module 18177 (ParentalControlsUseDataForQuestsSetting)
import util from "util" /* 1113 */;
import _modDef2881 from "module_2881" /* 2881 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 16885 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 16889 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8346 */;

require = fn;
const SettingBuilders = fn(11882);
const toggle = SettingBuilders.createToggle({
  useTitle: function useDataForQuestsSettingTitle() {
    const intl = util.intl;
    return intl.string(_modDef2881.ZhaNu8);
  },
  parent: fn(8485).MobileUserSettings.FAMILY_CENTER_PARENTAL_CONTROLS_SETTINGS,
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