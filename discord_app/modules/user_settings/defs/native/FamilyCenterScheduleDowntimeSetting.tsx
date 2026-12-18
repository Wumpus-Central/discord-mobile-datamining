// === Module 17267: FamilyCenterScheduleDowntimeSetting ===

// Module 17267 (FamilyCenterScheduleDowntimeSetting)
import Constants from "Constants" /* 1071 */;
import util from "util" /* 1114 */;
import _modDef2900 from "module_2900" /* 2900 */;
import SettingsConstants from "SettingsConstants" /* 8586 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const route = SettingBuilders.createRoute({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef2900["w/ISB8"]);
  },
  parent: SettingsConstants.MobileUserSettings.FAMILY_CENTER_PARENTAL_CONTROLS_SETTINGS,
  unsearchable: true,
  screen: {
    route: Constants.UserSettingsSections.FAMILY_CENTER_SCHEDULE_DOWNTIME,
    getComponent() {
      return require("ScheduleDowntimeScreen").default;
    }
  }
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FamilyCenterScheduleDowntimeSetting.tsx");

export default route;