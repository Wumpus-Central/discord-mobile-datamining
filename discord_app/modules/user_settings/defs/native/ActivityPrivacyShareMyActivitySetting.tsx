// === Module 18075: ActivityPrivacyShareMyActivitySetting ===

// Module 18075 (ActivityPrivacyShareMyActivitySetting)
import util from "util" /* 1113 */;
import _modDef3113 from "module_3113" /* 3113 */;
import UserSettings from "UserSettings" /* 5028 */;
import SettingsConstants from "SettingsConstants" /* 8439 */;
import SettingBuilders from "SettingBuilders" /* 11818 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3113.WhdCGP);
  },
  useDescription() {
    const intl = util.intl;
    return intl.string(_modDef3113.UQ9RHJ);
  },
  parent: SettingsConstants.MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.ShowCurrentGame.useSetting,
  onValueChange: UserSettings.ShowCurrentGame.updateSetting
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ActivityPrivacyShareMyActivitySetting.tsx");

export default toggle;