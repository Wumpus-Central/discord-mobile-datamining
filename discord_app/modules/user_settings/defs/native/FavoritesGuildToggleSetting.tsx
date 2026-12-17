// === Module 17641: FavoritesGuildToggleSetting ===

// Module 17641 (FavoritesGuildToggleSetting)
import util from "util" /* 1114 */;
import _modDef4034 from "module_4034" /* 4034 */;
import SettingsConstants from "SettingsConstants" /* 8571 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10892 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17642 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef4034.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;