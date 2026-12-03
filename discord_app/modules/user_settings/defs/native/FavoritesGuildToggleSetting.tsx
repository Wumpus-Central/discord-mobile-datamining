// === Module 17176: FavoritesGuildToggleSetting ===

// Module 17176 (FavoritesGuildToggleSetting)
import util from "util" /* 1112 */;
import _modDef3938 from "module_3938" /* 3938 */;
import SettingsConstants from "SettingsConstants" /* 8379 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10573 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17177 */;
import SettingBuilders from "SettingBuilders" /* 11619 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3938.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;