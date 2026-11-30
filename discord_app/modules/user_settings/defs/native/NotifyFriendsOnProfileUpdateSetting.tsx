// === Module 17632: NotifyFriendsOnProfileUpdateSetting ===

// Module 17632 (NotifyFriendsOnProfileUpdateSetting)
import util from "util" /* 1112 */;
import _modDef3080 from "module_3080" /* 3080 */;
import UserSettings from "UserSettings" /* 4869 */;
import SettingsConstants from "SettingsConstants" /* 9556 */;
import NotifyFriendsOnProfileUpdateUtils from "NotifyFriendsOnProfileUpdateUtils" /* 17633 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3080.F3llsQ);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3080["6goWcz"]);
  },
  parent: SettingsConstants.MobileUserSettings.DATA_AND_PRIVACY,
  useValue: UserSettings.NotifyFriendsOnProfileUpdate.useSetting,
  onValueChange: NotifyFriendsOnProfileUpdateUtils.onNotifyFriendsOnProfileUpdateSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnProfileUpdateSetting.tsx");

export default toggle;