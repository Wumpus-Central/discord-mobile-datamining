// === Module 17586: FavoritesGuildToggleSetting ===

// Module 17586 (FavoritesGuildToggleSetting)
import util from "util" /* 1113 */;
import _modDef4023 from "module_4023" /* 4023 */;
import SettingsConstants from "SettingsConstants" /* 8555 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10873 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17587 */;
import SettingBuilders from "SettingBuilders" /* 11954 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef4023.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;