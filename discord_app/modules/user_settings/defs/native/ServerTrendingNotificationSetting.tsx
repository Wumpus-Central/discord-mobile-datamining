// === Module 17963: ServerTrendingNotificationSetting ===

// Module 17963 (ServerTrendingNotificationSetting)
import util from "util" /* 1114 */;
import UserSettings from "UserSettings" /* 5155 */;
import SettingsConstants from "SettingsConstants" /* 8586 */;
import ServerTrendingNotificationUtils from "ServerTrendingNotificationUtils" /* 17964 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.Q3VWjI);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(util.t.Wc1RcU);
  },
  parent: SettingsConstants.MobileUserSettings.NOTIFICATIONS,
  useValue: UserSettings.EnableServerTrendingNotifications.useSetting,
  onValueChange: ServerTrendingNotificationUtils.onServerTrendingNotificationSettingsChanged,
  usePredicate() {
    return false;
  }
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ServerTrendingNotificationSetting.tsx");

export default toggle;