// === Module 18868: useFavoritesGuildResetAction ===

// Module 18868 (useFavoritesGuildResetAction)
import router_utils from "router_utils" /* 1100 */;
import util from "util" /* 1114 */;
import _modDef4075 from "module_4075" /* 4075 */;
import UserSettings from "UserSettings" /* 5224 */;
import FavoritesUtils from "FavoritesUtils" /* 5599 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10996 */;
import noop from "module_19" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5765 */;

require = fn;
const Routes = fn(1071).Routes;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/hooks/useFavoritesGuildResetAction.tsx");

export default function useFavoritesGuildResetAction() {
  const DeveloperMode = UserSettings.DeveloperMode;
  const setting = DeveloperMode.useSetting();
  let obj = { isAvailable: setting, label: null, subLabel: null, perform: null };
  const callback = noop.useCallback(() => {
    if (obj.isFavoritesGuildId(guildId.getGuildId())) {
      router_utils.transitionTo(constants.ME);
      const tmpResult = router_utils;
    }
    obj = FavoritesUtils;
    FavoritesActionCreators.resetFavoritesGuild();
    const tmpResult2 = FavoritesActionCreators;
  }, []);
  const intl = util.intl;
  obj.label = intl.string(_modDef4075.YkET6R);
  const intl2 = util.intl;
  obj.subLabel = intl2.string(_modDef4075.ZzcwNk);
  obj.perform = callback;
  return obj;
};