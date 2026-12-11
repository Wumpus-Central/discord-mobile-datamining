// === Module 16747: AccountStandingSetting ===

// Module 16747 (AccountStandingSetting)
import Constants from "Constants" /* 1071 */;
import util from "util" /* 1113 */;
import SettingsConstants from "SettingsConstants" /* 8475 */;
import useAccountStandingStatusLabel from "useAccountStandingStatusLabel" /* 16748 */;
import SettingBuilders from "SettingBuilders" /* 11856 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const route = SettingBuilders.createRoute({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t["16r9jm"]);
  },
  parent: SettingsConstants.MobileUserSettings.ACCOUNT,
  useTrailing: useAccountStandingStatusLabel.useAccountStandingStatusLabel,
  screen: {
    route: Constants.UserSettingsSections.ACCOUNT_STANDING,
    getComponent() {
      return require("SettingsAccountStandingScreen").default;
    }
  }
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AccountStandingSetting.tsx");

export default route;