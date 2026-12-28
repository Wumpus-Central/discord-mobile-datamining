// === Module 18651: NotifyFriendsOnComeOnlineSetting ===

// Module 18651 (NotifyFriendsOnComeOnlineSetting)
import util from "util" /* 1114 */;
import _modDef3235 from "module_3235" /* 3235 */;
import UserSettings from "UserSettings" /* 5226 */;
import SettingsConstants from "SettingsConstants" /* 8661 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 18161 */;
import SettingBuilders from "SettingBuilders" /* 12315 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3235.A0FVCV);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3235.vHX6RG);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyFriendsOnComeOnline.useSetting,
  onValueChange: FriendOnlineNotificationUtils.onNotifyFriendsOnComeOnlineSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnComeOnlineSetting.tsx");

export default toggle;