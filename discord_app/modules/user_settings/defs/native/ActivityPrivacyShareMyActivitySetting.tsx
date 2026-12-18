// === Module 18444: ActivityPrivacyShareMyActivitySetting ===

// Module 18444 (ActivityPrivacyShareMyActivitySetting)
import util from "util" /* 1114 */;
import _modDef3200 from "module_3200" /* 3200 */;
import UserSettings from "UserSettings" /* 5155 */;
import SettingsConstants from "SettingsConstants" /* 8586 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3200.WhdCGP);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3200.UQ9RHJ);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.ShowCurrentGame.useSetting,
  onValueChange: UserSettings.ShowCurrentGame.updateSetting
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ActivityPrivacyShareMyActivitySetting.tsx");

export default toggle;