// === Module 17402: FavoritesGuildToggleSetting ===

// Module 17402 (FavoritesGuildToggleSetting)
import util from "util" /* 1113 */;
import _modDef3925 from "module_3925" /* 3925 */;
import SettingsConstants from "SettingsConstants" /* 8439 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10749 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17403 */;
import SettingBuilders from "SettingBuilders" /* 11818 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3925.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;