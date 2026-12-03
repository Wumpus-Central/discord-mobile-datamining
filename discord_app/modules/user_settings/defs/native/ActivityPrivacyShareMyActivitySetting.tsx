// === Module 17791: ActivityPrivacyShareMyActivitySetting ===

// Module 17791 (ActivityPrivacyShareMyActivitySetting)
import util from "util" /* 1112 */;
import _modDef3125 from "module_3125" /* 3125 */;
import UserSettings from "UserSettings" /* 4976 */;
import SettingsConstants from "SettingsConstants" /* 8375 */;
import SettingBuilders from "SettingBuilders" /* 11617 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3125.WhdCGP);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3125.UQ9RHJ);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.ShowCurrentGame.useSetting,
  onValueChange: UserSettings.ShowCurrentGame.updateSetting
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ActivityPrivacyShareMyActivitySetting.tsx");

export default toggle;