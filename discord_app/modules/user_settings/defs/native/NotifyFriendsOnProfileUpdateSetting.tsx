// === Module 18295: NotifyFriendsOnProfileUpdateSetting ===

// Module 18295 (NotifyFriendsOnProfileUpdateSetting)
import util from "util" /* 1114 */;
import _modDef3221 from "module_3221" /* 3221 */;
import UserSettings from "UserSettings" /* 5138 */;
import SettingsConstants from "SettingsConstants" /* 8561 */;
import NotifyFriendsOnProfileUpdateUtils from "NotifyFriendsOnProfileUpdateUtils" /* 18296 */;
import SettingBuilders from "SettingBuilders" /* 11960 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3221.F3llsQ);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3221["6goWcz"]);
  },
  parent: SettingsConstants.MobileUserSettings.DATA_AND_PRIVACY,
  useValue: UserSettings.NotifyFriendsOnProfileUpdate.useSetting,
  onValueChange: NotifyFriendsOnProfileUpdateUtils.onNotifyFriendsOnProfileUpdateSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnProfileUpdateSetting.tsx");

export default toggle;