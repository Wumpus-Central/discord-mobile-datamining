// === Module 18279: NotifyFriendsOnProfileUpdateSetting ===

// Module 18279 (NotifyFriendsOnProfileUpdateSetting)
import util from "util" /* 1113 */;
import _modDef3213 from "module_3213" /* 3213 */;
import UserSettings from "UserSettings" /* 5130 */;
import SettingsConstants from "SettingsConstants" /* 8555 */;
import NotifyFriendsOnProfileUpdateUtils from "NotifyFriendsOnProfileUpdateUtils" /* 18280 */;
import SettingBuilders from "SettingBuilders" /* 11954 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3213.F3llsQ);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3213["6goWcz"]);
  },
  parent: SettingsConstants.MobileUserSettings.DATA_AND_PRIVACY,
  useValue: UserSettings.NotifyFriendsOnProfileUpdate.useSetting,
  onValueChange: NotifyFriendsOnProfileUpdateUtils.onNotifyFriendsOnProfileUpdateSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyFriendsOnProfileUpdateSetting.tsx");

export default toggle;