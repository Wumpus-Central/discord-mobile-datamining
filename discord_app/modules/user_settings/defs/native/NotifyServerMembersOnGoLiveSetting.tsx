// === Module 17634: NotifyServerMembersOnGoLiveSetting ===

// Module 17634 (NotifyServerMembersOnGoLiveSetting)
import util from "util" /* 1112 */;
import _modDef3048 from "module_3048" /* 3048 */;
import UserSettings from "UserSettings" /* 4869 */;
import SettingsConstants from "SettingsConstants" /* 9556 */;
import go_live_GoLiveNotificationUtils from "go_live/GoLiveNotificationUtils" /* 17635 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3048["9l5u6A"]);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3048.QcmgBF);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyServerMembersOnGoLive.useSetting,
  onValueChange: go_live_GoLiveNotificationUtils.onNotifyServerMembersOnGoLiveSettingsChanged
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyServerMembersOnGoLiveSetting.tsx");

export default toggle;