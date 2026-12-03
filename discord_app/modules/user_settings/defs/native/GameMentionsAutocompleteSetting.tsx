// === Module 17118: GameMentionsAutocompleteSetting ===

// Module 17118 (GameMentionsAutocompleteSetting)
import util from "util" /* 1112 */;
import UserSettings from "UserSettings" /* 4976 */;
import SettingsConstants from "SettingsConstants" /* 8375 */;
import SettingBuilders from "SettingBuilders" /* 11617 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.c0oFDw);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue: UserSettings.IncludeGameMentionsInAutocomplete.useSetting,
  onValueChange: UserSettings.IncludeGameMentionsInAutocomplete.updateSetting
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/GameMentionsAutocompleteSetting.tsx");

export default toggle;