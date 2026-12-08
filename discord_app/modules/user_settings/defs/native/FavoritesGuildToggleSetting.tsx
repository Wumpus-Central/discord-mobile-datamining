// === Module 17382: FavoritesGuildToggleSetting ===

// Module 17382 (FavoritesGuildToggleSetting)
import util from "util" /* 1113 */;
import _modDef3922 from "module_3922" /* 3922 */;
import SettingsConstants from "SettingsConstants" /* 8424 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10736 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17383 */;
import SettingBuilders from "SettingBuilders" /* 11785 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3922.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;