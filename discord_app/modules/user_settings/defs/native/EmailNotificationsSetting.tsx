// === Module 17642: EmailNotificationsSetting ===

// Module 17642 (EmailNotificationsSetting)
import Constants from "Constants" /* 1071 */;
import util from "util" /* 1113 */;
import _modDef3279 from "module_3279" /* 3279 */;
import SettingsConstants from "SettingsConstants" /* 8480 */;
import notifications_NotificationSettingsUtils from "notifications/NotificationSettingsUtils" /* 16359 */;
import MobileNotifSettings from "MobileNotifSettings" /* 17636 */;
import SettingBuilders_mod from "SettingBuilders" /* 11869 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const obj = {
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.TPchzM);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(util.t["16PQ3M"]);
  },
  screen: {
    route: Constants.UserSettingsSections.EMAILS,
    getComponent() {
      return require("SettingsEmailNotificationsScreen").default;
    }
  }
};
let SettingBuilders = SettingBuilders_mod;
const obj3 = {};
const merged = Object.assign(obj);
obj3.parent = SettingsConstants.MobileUserSettings.NOTIFICATIONS;
obj3.usePredicate = function usePredicate() {
  return !notifications_NotificationSettingsUtils.useIsDeclarativeSettingsUIAvailable("EmailNotificationsSetting");
};
const route = SettingBuilders.createRoute(obj3);
let SettingBuilders = SettingBuilders_mod;
const obj4 = {};
const merged1 = Object.assign(obj);
obj4.useDescription = function useDescription() {
  const intl = util.intl;
  return intl.string(_modDef3279.k3h440);
};
obj4.parent = MobileNotifSettings.MobileNotifSettings.NOTIFICATIONS_REDESIGN;
obj4.usePredicate = function usePredicate() {
  return notifications_NotificationSettingsUtils.useIsDeclarativeSettingsUIAvailable("RedesignEmailNotificationsSetting");
};
const route1 = SettingBuilders.createRoute(obj4);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/EmailNotificationsSetting.tsx");

export default route;
export const RedesignEmailNotificationsSetting = route1;