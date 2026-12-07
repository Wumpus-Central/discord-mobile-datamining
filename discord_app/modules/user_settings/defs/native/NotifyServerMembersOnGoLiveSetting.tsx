// === Module 18047: NotifyServerMembersOnGoLiveSetting ===

// Module 18047 (NotifyServerMembersOnGoLiveSetting)
import util from "util" /* 1113 */;
import _modDef3110 from "module_3110" /* 3110 */;
import UserSettings from "UserSettings" /* 5011 */;
import SettingsConstants from "SettingsConstants" /* 8417 */;
import go_live_GoLiveNotificationUtils from "go_live/GoLiveNotificationUtils" /* 18048 */;
import SettingBuilders from "SettingBuilders" /* 11776 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3110["9l5u6A"]);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3110.QcmgBF);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyServerMembersOnGoLive.useSetting,
  onValueChange: go_live_GoLiveNotificationUtils.onNotifyServerMembersOnGoLiveSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyServerMembersOnGoLiveSetting.tsx");

export default toggle;