// === Module 16720: PremiumSettingScreen ===

// Module 16720 (PremiumSettingScreen)
import useNavigation from "useNavigation" /* 1504 */;
import UserSettingsModalActionCreatorsDefault from "UserSettingsModalActionCreators" /* 7263 */;
import useSettingNavigationRoute from "useSettingNavigationRoute" /* 7266 */;
import UserSettingsPremiumDefault from "UserSettingsPremium" /* 10032 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumSettingScreen.tsx");

export default function PremiumScreen() {
  const settingNavigationRoute = useSettingNavigationRoute.useSettingNavigationRoute();
  const stackNavigation = useNavigation.useStackNavigation();
  let close;
  if (!stackNavigation.canGoBack()) {
    close = UserSettingsModalActionCreatorsDefault.close;
  }
  const obj3 = { onClose: close };
  const merged = Object.assign(settingNavigationRoute.params);
  return jsx(UserSettingsPremiumDefault, { onClose: close });
};