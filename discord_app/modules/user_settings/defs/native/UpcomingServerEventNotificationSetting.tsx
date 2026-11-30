// === Module 17155: UpcomingServerEventNotificationSetting ===

// Module 17155 (UpcomingServerEventNotificationSetting)
import util from "util" /* 1112 */;
import UserSettings from "UserSettings" /* 4869 */;
import SettingsConstants from "SettingsConstants" /* 9556 */;
import UpcomingServerEventExperiment from "UpcomingServerEventExperiment" /* 17156 */;
import UpcomingServerEventNotificationUtils from "UpcomingServerEventNotificationUtils" /* 17157 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.MCVmjA);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(util.t.R0VpSW);
  },
  parent: SettingsConstants.MobileUserSettings.NOTIFICATIONS,
  useValue: UserSettings.EnableUpcomingServerEventNotifications.useSetting,
  onValueChange: UpcomingServerEventNotificationUtils.onUpcomingServerEventNotificationSettingsChanged,
  usePredicate: function useExperiment() {
    return UpcomingServerEventExperiment.useUpcomingServerEventExperiment("tabsV2Settings").showSettingsToggle;
  }
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/UpcomingServerEventNotificationSetting.tsx");

export default toggle;