// === Module 17795: NotifyFriendsOnComeOnlineSetting ===

// Module 17795 (NotifyFriendsOnComeOnlineSetting)
import util from "util" /* 1112 */;
import _modDef3125 from "module_3125" /* 3125 */;
import UserSettings from "UserSettings" /* 4976 */;
import SettingsConstants from "SettingsConstants" /* 8375 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 17316 */;
import SettingBuilders from "SettingBuilders" /* 11617 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3125.A0FVCV);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3125.vHX6RG);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyFriendsOnComeOnline.useSetting,
  onValueChange: FriendOnlineNotificationUtils.onNotifyFriendsOnComeOnlineSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnComeOnlineSetting.tsx");

export default toggle;