// === Module 17506: FavoritesGuildToggleSetting ===

// Module 17506 (FavoritesGuildToggleSetting)
import util from "util" /* 1113 */;
import _modDef3961 from "module_3961" /* 3961 */;
import SettingsConstants from "SettingsConstants" /* 8485 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10802 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17507 */;
import SettingBuilders from "SettingBuilders" /* 11882 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3961.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;