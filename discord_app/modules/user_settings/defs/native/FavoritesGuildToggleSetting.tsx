// === Module 17447: FavoritesGuildToggleSetting ===

// Module 17447 (FavoritesGuildToggleSetting)
import util from "util" /* 1113 */;
import _modDef3959 from "module_3959" /* 3959 */;
import SettingsConstants from "SettingsConstants" /* 8475 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10785 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17448 */;
import SettingBuilders from "SettingBuilders" /* 11856 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3959.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;