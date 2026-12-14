// === Module 17055: SettingsClipsScreen ===

// Module 17055 (SettingsClipsScreen)
import SettingBuilders from "SettingBuilders" /* 11884 */;
import SettingLayoutDefault from "SettingLayout" /* 16750 */;
import noop from "module_19" /* 19 */;

require = fn;
const MobileUserSettings = fn(8486).MobileUserSettings;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/clips/native/SettingsClipsScreen.tsx");

export default function ClipsSettingsScreen() {
  const node = noop.useMemo(() => {
    const obj = { settings: null };
    items = [constants.CLIPS_OPT_OUT_OF_VOICE_RECORDING];
    obj.settings = items;
    const sections = [obj];
    return SettingBuilders.createList({ sections });
  }, []);
  return jsx(SettingLayoutDefault, { node });
};