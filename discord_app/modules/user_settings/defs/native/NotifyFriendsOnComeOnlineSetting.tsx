// === Module 18079: NotifyFriendsOnComeOnlineSetting ===

// Module 18079 (NotifyFriendsOnComeOnlineSetting)
import util from "util" /* 1113 */;
import _modDef3113 from "module_3113" /* 3113 */;
import UserSettings from "UserSettings" /* 5028 */;
import SettingsConstants from "SettingsConstants" /* 8439 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 17601 */;
import SettingBuilders from "SettingBuilders" /* 11818 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3113.A0FVCV);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3113.vHX6RG);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyFriendsOnComeOnline.useSetting,
  onValueChange: FriendOnlineNotificationUtils.onNotifyFriendsOnComeOnlineSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnComeOnlineSetting.tsx");

export default toggle;