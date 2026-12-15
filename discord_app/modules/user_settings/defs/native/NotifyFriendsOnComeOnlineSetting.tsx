// === Module 18275: NotifyFriendsOnComeOnlineSetting ===

// Module 18275 (NotifyFriendsOnComeOnlineSetting)
import util from "util" /* 1113 */;
import _modDef3181 from "module_3181" /* 3181 */;
import UserSettings from "UserSettings" /* 5130 */;
import SettingsConstants from "SettingsConstants" /* 8555 */;
import FriendOnlineNotificationUtils from "FriendOnlineNotificationUtils" /* 17785 */;
import SettingBuilders from "SettingBuilders" /* 11954 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3181.A0FVCV);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3181.vHX6RG);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyFriendsOnComeOnline.useSetting,
  onValueChange: FriendOnlineNotificationUtils.onNotifyFriendsOnComeOnlineSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnComeOnlineSetting.tsx");

export default toggle;