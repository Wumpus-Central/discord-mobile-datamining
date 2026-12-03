// === Module 16488: AccountDisableSetting ===

// Module 16488 (AccountDisableSetting)
import util from "util" /* 1112 */;
import SettingsConstants from "SettingsConstants" /* 8375 */;
import handleDisableAccountDefault from "handleDisableAccount" /* 16487 */;
import SettingBuilders from "SettingBuilders" /* 11617 */;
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