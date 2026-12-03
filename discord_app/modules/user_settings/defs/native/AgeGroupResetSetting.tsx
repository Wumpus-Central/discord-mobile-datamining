// === Module 16407: AgeGroupResetSetting ===

// Module 16407 (AgeGroupResetSetting)
import jsxProd from "jsxProd" /* 21 */;
import util from "util" /* 1112 */;
import _modDef3577 from "module_3577" /* 3577 */;
import useAlertStore from "useAlertStore" /* 5592 */;
import SettingsConstants from "SettingsConstants" /* 8375 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16404 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 16408 */;
import SettingBuilders from "SettingBuilders" /* 11617 */;
import size from "module_2" /* 2 */;

const jsx = jsxProd.jsx;
const pressable = SettingBuilders.createPressable({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3577["bD//cU"]);
  },
  parent: SettingsConstants.MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3577.Gn0SAj);
  },
  onPress() {
    useAlertStore.openAlert(SettingsAgeGroupResetAlert.SETTINGS_AGE_GROUP_RESET_ALERT_ID, jsx(SettingsAgeGroupResetAlert.default, {}));
  },
  withArrow: true,
  usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupResetSetting.tsx");

export default pressable;