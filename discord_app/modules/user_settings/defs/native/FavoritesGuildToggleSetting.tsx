// === Module 16951: FavoritesGuildToggleSetting ===

// Module 16951 (FavoritesGuildToggleSetting)
import util from "util" /* 1112 */;
import _modDef3858 from "module_3858" /* 3858 */;
import SettingsConstants from "SettingsConstants" /* 9556 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10743 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 16952 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef3858.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;