// === Module 18624: ActivityPrivacyShareMyActivitySetting ===

// Module 18624 (ActivityPrivacyShareMyActivitySetting)
import util from "util" /* 1114 */;
import _modDef3233 from "module_3233" /* 3233 */;
import UserSettings from "UserSettings" /* 5224 */;
import SettingsConstants from "SettingsConstants" /* 8656 */;
import SettingBuilders from "SettingBuilders" /* 12305 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3233.WhdCGP);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3233.UQ9RHJ);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.ShowCurrentGame.useSetting,
  onValueChange: UserSettings.ShowCurrentGame.updateSetting
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ActivityPrivacyShareMyActivitySetting.tsx");

export default toggle;