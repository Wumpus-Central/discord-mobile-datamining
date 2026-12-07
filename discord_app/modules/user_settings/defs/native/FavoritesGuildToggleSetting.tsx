// === Module 17368: FavoritesGuildToggleSetting ===

// Module 17368 (FavoritesGuildToggleSetting)
import util from "util" /* 1113 */;
import _modDef3920 from "module_3920" /* 3920 */;
import SettingsConstants from "SettingsConstants" /* 8417 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10726 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17369 */;
import SettingBuilders from "SettingBuilders" /* 11776 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3920.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;