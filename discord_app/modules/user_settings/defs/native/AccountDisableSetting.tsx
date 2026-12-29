// === Module 17383: AccountDisableSetting ===

// Module 17383 (AccountDisableSetting)
import util from "util" /* 1114 */;
import SettingsConstants from "SettingsConstants" /* 8661 */;
import handleDisableAccountDefault from "handleDisableAccount" /* 17381 */;
import SettingBuilders from "SettingBuilders" /* 12393 */;
import size from "module_2" /* 2 */;

const pressable = SettingBuilders.createPressable({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.jf5GGb);
  },
  parent: SettingsConstants.MobileUserSettings.ACCOUNT,
  onPress: function onAccountDisablePress() {
    handleDisableAccountDefault(false);
  }
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AccountDisableSetting.tsx");

export default pressable;