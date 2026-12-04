// === Module 17239: FavoritesGuildToggleSetting ===

// Module 17239 (FavoritesGuildToggleSetting)
import util from "util" /* 1113 */;
import _modDef3952 from "module_3952" /* 3952 */;
import SettingsConstants from "SettingsConstants" /* 8444 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10639 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17240 */;
import SettingBuilders from "SettingBuilders" /* 11686 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3952.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;