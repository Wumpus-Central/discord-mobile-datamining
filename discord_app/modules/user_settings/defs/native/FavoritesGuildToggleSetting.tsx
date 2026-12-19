// === Module 17816: FavoritesGuildToggleSetting ===

// Module 17816 (FavoritesGuildToggleSetting)
import util from "util" /* 1114 */;
import _modDef4012 from "module_4012" /* 4012 */;
import SettingsConstants from "SettingsConstants" /* 8558 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10883 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17817 */;
import SettingBuilders from "SettingBuilders" /* 12146 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef4012.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;