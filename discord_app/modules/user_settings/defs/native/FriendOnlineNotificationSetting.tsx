// === Module 17600: FriendOnlineNotificationSetting ===

// Module 17600 (FriendOnlineNotificationSetting)
import util from "util" /* 1113 */;
import UserSettings from "UserSettings" /* 5028 */;
import SettingsConstants from "SettingsConstants" /* 8439 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 17601 */;
import SettingBuilders from "SettingBuilders" /* 11818 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t["uvIi/4"]);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(util.t.E6O06k);
  },
  parent: SettingsConstants.MobileUserSettings.NOTIFICATIONS,
  useValue: UserSettings.EnableFriendOnlineNotifications.useSetting,
  onValueChange: FriendOnlineNotificationUtils.onFriendOnlineNotificationSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FriendOnlineNotificationSetting.tsx");

export default toggle;