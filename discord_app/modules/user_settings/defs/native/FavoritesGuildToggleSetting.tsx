// === Module 17602: FavoritesGuildToggleSetting ===

// Module 17602 (FavoritesGuildToggleSetting)
import util from "util" /* 1114 */;
import _modDef4031 from "module_4031" /* 4031 */;
import SettingsConstants from "SettingsConstants" /* 8561 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10879 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17603 */;
import SettingBuilders from "SettingBuilders" /* 11960 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef4031.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;