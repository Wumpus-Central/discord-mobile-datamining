// === Module 17941: FavoritesGuildToggleSetting ===

// Module 17941 (FavoritesGuildToggleSetting)
import util from "util" /* 1114 */;
import _modDef4077 from "module_4077" /* 4077 */;
import SettingsConstants from "SettingsConstants" /* 8658 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10998 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17942 */;
import SettingBuilders from "SettingBuilders" /* 12307 */;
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