// === Module 16828: AccountDisableSetting ===

// Module 16828 (AccountDisableSetting)
import util from "util" /* 1113 */;
import SettingsConstants from "SettingsConstants" /* 8475 */;
import handleDisableAccountDefault from "handleDisableAccount" /* 16827 */;
import SettingBuilders from "SettingBuilders" /* 11856 */;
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