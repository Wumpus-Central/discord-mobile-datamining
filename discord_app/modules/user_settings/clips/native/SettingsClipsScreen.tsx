// === Module 16997: SettingsClipsScreen ===

// Module 16997 (SettingsClipsScreen)
import SettingBuilders from "SettingBuilders" /* 11856 */;
import SettingLayoutDefault from "SettingLayout" /* 16698 */;
import noop from "module_19" /* 19 */;

require = fn;
const MobileUserSettings = fn(8475).MobileUserSettings;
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