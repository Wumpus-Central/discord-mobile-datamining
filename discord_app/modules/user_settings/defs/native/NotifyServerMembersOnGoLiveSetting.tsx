// === Module 17801: NotifyServerMembersOnGoLiveSetting ===

// Module 17801 (NotifyServerMembersOnGoLiveSetting)
import util from "util" /* 1112 */;
import _modDef3125 from "module_3125" /* 3125 */;
import UserSettings from "UserSettings" /* 4976 */;
import SettingsConstants from "SettingsConstants" /* 8375 */;
import go_live_GoLiveNotificationUtils from "go_live/GoLiveNotificationUtils" /* 17802 */;
import SettingBuilders from "SettingBuilders" /* 11617 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3125["9l5u6A"]);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3125.QcmgBF);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyServerMembersOnGoLive.useSetting,
  onValueChange: go_live_GoLiveNotificationUtils.onNotifyServerMembersOnGoLiveSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyServerMembersOnGoLiveSetting.tsx");

export default toggle;