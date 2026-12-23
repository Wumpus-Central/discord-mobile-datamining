// === Module 17939: FavoritesGuildToggleSetting ===

// Module 17939 (FavoritesGuildToggleSetting)
import util from "util" /* 1114 */;
import _modDef4075 from "module_4075" /* 4075 */;
import SettingsConstants from "SettingsConstants" /* 8656 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10996 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17940 */;
import SettingBuilders from "SettingBuilders" /* 12305 */;
import size from "module_2" /* 2 */;

const toggle = SettingBuilders.createToggle({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef4075.OT1NK5);
  },
  parent: SettingsConstants.MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;