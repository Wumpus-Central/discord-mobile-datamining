// === Module 17852: NotifyFriendsOnComeOnlineSetting ===

// Module 17852 (NotifyFriendsOnComeOnlineSetting)
import util from "util" /* 1112 */;
import _modDef3128 from "module_3128" /* 3128 */;
import UserSettings from "UserSettings" /* 4979 */;
import SettingsConstants from "SettingsConstants" /* 8379 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 17373 */;
import SettingBuilders from "SettingBuilders" /* 11619 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3128.A0FVCV);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3128.vHX6RG);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyFriendsOnComeOnline.useSetting,
  onValueChange: FriendOnlineNotificationUtils.onNotifyFriendsOnComeOnlineSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnComeOnlineSetting.tsx");

export default toggle;