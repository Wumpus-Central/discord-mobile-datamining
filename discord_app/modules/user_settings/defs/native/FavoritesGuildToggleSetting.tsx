// === Module 17119: FavoritesGuildToggleSetting ===

// Module 17119 (FavoritesGuildToggleSetting)
import util from "util" /* 1112 */;
import _modDef3935 from "module_3935" /* 3935 */;
import SettingsConstants from "SettingsConstants" /* 8375 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10573 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17120 */;
import SettingBuilders from "SettingBuilders" /* 11617 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3935.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;