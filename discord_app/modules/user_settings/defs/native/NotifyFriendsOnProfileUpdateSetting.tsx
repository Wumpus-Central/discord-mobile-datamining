// === Module 18059: NotifyFriendsOnProfileUpdateSetting ===

// Module 18059 (NotifyFriendsOnProfileUpdateSetting)
import util from "util" /* 1113 */;
import _modDef3144 from "module_3144" /* 3144 */;
import UserSettings from "UserSettings" /* 5013 */;
import SettingsConstants from "SettingsConstants" /* 8424 */;
import NotifyFriendsOnProfileUpdateUtils from "NotifyFriendsOnProfileUpdateUtils" /* 18060 */;
import SettingBuilders from "SettingBuilders" /* 11785 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3144.F3llsQ);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3144["6goWcz"]);
  },
  parent: SettingsConstants.MobileUserSettings.DATA_AND_PRIVACY,
  useValue: UserSettings.NotifyFriendsOnProfileUpdate.useSetting,
  onValueChange: NotifyFriendsOnProfileUpdateUtils.onNotifyFriendsOnProfileUpdateSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnProfileUpdateSetting.tsx");

export default toggle;