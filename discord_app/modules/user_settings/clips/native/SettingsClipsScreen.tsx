// === Module 17495: SettingsClipsScreen ===

// Module 17495 (SettingsClipsScreen)
import SettingBuilders from "SettingBuilders" /* 12313 */;
import SettingLayoutDefault from "SettingLayout" /* 17195 */;
import noop from "module_19" /* 19 */;

require = fn;
const MobileUserSettings = fn(8660).MobileUserSettings;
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