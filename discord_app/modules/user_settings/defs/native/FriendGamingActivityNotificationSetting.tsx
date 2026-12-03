// === Module 17317: FriendGamingActivityNotificationSetting ===

// Module 17317 (FriendGamingActivityNotificationSetting)
import util from "util" /* 1112 */;
import UserSettings from "UserSettings" /* 4976 */;
import SettingsConstants from "SettingsConstants" /* 8375 */;
import FriendGamingActivityNotificationUtils from "FriendGamingActivityNotificationUtils" /* 17318 */;
import SettingBuilders from "SettingBuilders" /* 11617 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t["yq/aPt"]);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(util.t.Amy1fz);
  },
  parent: SettingsConstants.MobileUserSettings.NOTIFICATIONS,
  useValue: UserSettings.EnableFriendGamingActivityNotifications.useSetting,
  onValueChange: FriendGamingActivityNotificationUtils.onFriendGamingActivityNotificationSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FriendGamingActivityNotificationSetting.tsx");

export default toggle;