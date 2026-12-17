// === Module 18334: NotifyFriendsOnComeOnlineSetting ===

// Module 18334 (NotifyFriendsOnComeOnlineSetting)
import util from "util" /* 1114 */;
import _modDef3192 from "module_3192" /* 3192 */;
import UserSettings from "UserSettings" /* 5143 */;
import SettingsConstants from "SettingsConstants" /* 8571 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 17840 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3192.A0FVCV);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3192.vHX6RG);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyFriendsOnComeOnline.useSetting,
  onValueChange: FriendOnlineNotificationUtils.onNotifyFriendsOnComeOnlineSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnComeOnlineSetting.tsx");

export default toggle;