// === Module 18448: NotifyFriendsOnComeOnlineSetting ===

// Module 18448 (NotifyFriendsOnComeOnlineSetting)
import util from "util" /* 1114 */;
import _modDef3200 from "module_3200" /* 3200 */;
import UserSettings from "UserSettings" /* 5155 */;
import SettingsConstants from "SettingsConstants" /* 8586 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 17958 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3200.A0FVCV);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3200.vHX6RG);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyFriendsOnComeOnline.useSetting,
  onValueChange: FriendOnlineNotificationUtils.onNotifyFriendsOnComeOnlineSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnComeOnlineSetting.tsx");

export default toggle;