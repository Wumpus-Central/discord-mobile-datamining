// === Module 17954: FavoritesGuildToggleSetting ===

// Module 17954 (FavoritesGuildToggleSetting)
import util from "util" /* 1114 */;
import _modDef4077 from "module_4077" /* 4077 */;
import SettingsConstants from "SettingsConstants" /* 8660 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 11001 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17955 */;
import SettingBuilders from "SettingBuilders" /* 12313 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef4077.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;