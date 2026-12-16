// === Module 17107: FamilyCenterSettingParentalControlsSetting ===

// Module 17107 (FamilyCenterSettingParentalControlsSetting)
import Constants from "Constants" /* 1071 */;
import util from "util" /* 1114 */;
import _modDef2889 from "module_2889" /* 2889 */;
import SettingsConstants from "SettingsConstants" /* 8561 */;
import SettingBuilders from "SettingBuilders" /* 11962 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const route = SettingBuilders.createRoute({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef2889.ahKIJO);
  },
  parent: SettingsConstants.MobileUserSettings.FAMILY_CENTER,
  unsearchable: true,
  screen: {
    route: Constants.UserSettingsSections.FAMILY_CENTER_PARENTAL_CONTROLS,
    getComponent() {
      return require("UserSettingsFamilyCenterParentalControls").default;
    }
  }
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FamilyCenterSettingParentalControlsSetting.tsx");

export default route;
export const FamilyCenterParentalControlsSetting = route;