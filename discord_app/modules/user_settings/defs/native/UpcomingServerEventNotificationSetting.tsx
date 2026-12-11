// === Module 17674: UpcomingServerEventNotificationSetting ===

// Module 17674 (UpcomingServerEventNotificationSetting)
import util from "util" /* 1113 */;
import UserSettings from "UserSettings" /* 5066 */;
import SettingsConstants from "SettingsConstants" /* 8480 */;
import UpcomingServerEventExperiment from "UpcomingServerEventExperiment" /* 17675 */;
import UpcomingServerEventNotificationUtils from "UpcomingServerEventNotificationUtils" /* 17676 */;
import SettingBuilders from "SettingBuilders" /* 11869 */;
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