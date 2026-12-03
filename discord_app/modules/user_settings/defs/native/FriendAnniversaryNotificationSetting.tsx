// === Module 17307: FriendAnniversaryNotificationSetting ===

// Module 17307 (FriendAnniversaryNotificationSetting)
import util from "util" /* 1112 */;
import _modDef3285 from "module_3285" /* 3285 */;
import UserSettings from "UserSettings" /* 4976 */;
import SettingsConstants from "SettingsConstants" /* 8375 */;
import MobileNotifSettings from "MobileNotifSettings" /* 17285 */;
import FriendAnniversaryNotificationUtils from "FriendAnniversaryNotificationUtils" /* 17308 */;
import SettingBuilders_mod from "SettingBuilders" /* 11617 */;
import size from "module_2" /* 2 */;

let SettingBuilders = SettingBuilders_mod;
const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.BVO96v);
  },
  parent: SettingsConstants.MobileUserSettings.NOTIFICATIONS,
  useValue: UserSettings.EnableFriendAnniversaryNotifications.useSetting,
  useDescription() {
    const intl = util.intl;
    return intl.string(util.t["00TNo7"]);
  },
  onValueChange: FriendAnniversaryNotificationUtils.onFriendAnniversaryNotificationSettingsChanged
});
let SettingBuilders = SettingBuilders_mod;
const obj2 = {};
const merged = Object.assign(toggle);
obj2.useTitle = function useTitle() {
  const intl = util.intl;
  return intl.string(_modDef3285.KEDd8y);
};
obj2.useDescription = undefined;
obj2.parent = MobileNotifSettings.MobileNotifSettings.NOTIF_CATEGORY_FRIENDS_ACTIVITY;
const toggle1 = SettingBuilders.createToggle(obj2);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FriendAnniversaryNotificationSetting.tsx");

export default toggle;
export const RedesignFriendAnniversaryNotificationSetting = toggle1;