// === Module 17759: FavoritesGuildToggleSetting ===

// Module 17759 (FavoritesGuildToggleSetting)
import util from "util" /* 1114 */;
import _modDef4042 from "module_4042" /* 4042 */;
import SettingsConstants from "SettingsConstants" /* 8586 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10910 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17760 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef4042.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;