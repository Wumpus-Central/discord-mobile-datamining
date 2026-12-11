// === Module 16744: AgeGroupResetSetting ===

// Module 16744 (AgeGroupResetSetting)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1113 */;
import _modDef3601 from "module_3601" /* 3601 */;
import useAlertStore from "useAlertStore" /* 5681 */;
import SettingsConstants from "SettingsConstants" /* 8475 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16741 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 16745 */;
import SettingBuilders from "SettingBuilders" /* 11856 */;
import size from "module_2" /* 2 */;

const jsx = jsxProd.jsx;
const pressable = SettingBuilders.createPressable({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3601["bD//cU"]);
  },
  parent: SettingsConstants.MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3601.Gn0SAj);
  },
  onPress() {
    useAlertStore.openAlert(SettingsAgeGroupResetAlert.SETTINGS_AGE_GROUP_RESET_ALERT_ID, jsx(SettingsAgeGroupResetAlert.default, {}));
  },
  withArrow: true,
  usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupResetSetting.tsx");

export default pressable;