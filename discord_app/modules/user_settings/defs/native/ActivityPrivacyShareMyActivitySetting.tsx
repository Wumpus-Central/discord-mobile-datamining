// === Module 18179: ActivityPrivacyShareMyActivitySetting ===

// Module 18179 (ActivityPrivacyShareMyActivitySetting)
import util from "util" /* 1113 */;
import _modDef3119 from "module_3119" /* 3119 */;
import UserSettings from "UserSettings" /* 5068 */;
import SettingsConstants from "SettingsConstants" /* 8485 */;
import SettingBuilders from "SettingBuilders" /* 11882 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3119.WhdCGP);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3119.UQ9RHJ);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.ShowCurrentGame.useSetting,
  onValueChange: UserSettings.ShowCurrentGame.updateSetting
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ActivityPrivacyShareMyActivitySetting.tsx");

export default toggle;