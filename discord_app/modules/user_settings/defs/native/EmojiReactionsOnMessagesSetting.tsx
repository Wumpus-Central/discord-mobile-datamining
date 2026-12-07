// === Module 17513: EmojiReactionsOnMessagesSetting ===

// Module 17513 (EmojiReactionsOnMessagesSetting)
import util from "util" /* 1113 */;
import UserSettings from "UserSettings" /* 5011 */;
import SettingsConstants from "SettingsConstants" /* 8417 */;
import SettingBuilders from "SettingBuilders" /* 11776 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t["zge/fP"]);
  },
  parent: SettingsConstants.MobileUserSettings.CHAT,
  useValue: UserSettings.RenderReactions.useSetting,
  onValueChange: UserSettings.RenderReactions.updateSetting
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/EmojiReactionsOnMessagesSetting.tsx");

export default toggle;