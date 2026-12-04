// === Module 17917: NotifyFriendsOnComeOnlineSetting ===

// Module 17917 (NotifyFriendsOnComeOnlineSetting)
import util from "util" /* 1113 */;
import _modDef3140 from "module_3140" /* 3140 */;
import UserSettings from "UserSettings" /* 5043 */;
import SettingsConstants from "SettingsConstants" /* 8445 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 17438 */;
import SettingBuilders from "SettingBuilders" /* 11687 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3140.A0FVCV);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3140.vHX6RG);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyFriendsOnComeOnline.useSetting,
  onValueChange: FriendOnlineNotificationUtils.onNotifyFriendsOnComeOnlineSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnComeOnlineSetting.tsx");

export default toggle;