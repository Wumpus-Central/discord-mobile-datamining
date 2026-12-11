// === Module 18372: useFavoritesGuildHideAction ===

// Module 18372 (useFavoritesGuildHideAction)
import router_utils from "router_utils" /* 1099 */;
import util from "util" /* 1113 */;
import _modDef3959 from "module_3959" /* 3959 */;
import FavoritesUtils from "FavoritesUtils" /* 5112 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10785 */;
import noop from "module_19" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5270 */;

require = fn;
const Routes = fn(1071).Routes;
const size = fn(2);
let result = size.fileFinishedImporting("modules/favorites/hooks/useFavoritesGuildHideAction.tsx");

export default function useFavoritesGuildHideAction() {
  let obj = { label: null, subLabel: null, perform: null };
  const callback = noop.useCallback(() => {
    const result = FavoritesActionCreators.setFavoritesGuildVisibility(false, "server_context_menu");
    if (obj2.isFavoritesGuildId(guildId.getGuildId())) {
      router_utils.transitionTo(constants.ME);
      const tmpResult = router_utils;
    }
    obj2 = FavoritesUtils;
  }, []);
  const intl = util.intl;
  obj.label = intl.string(_modDef3959["8FO0y9"]);
  const intl2 = util.intl;
  obj.subLabel = intl2.string(_modDef3959.FaHxWl);
  obj.perform = callback;
  return obj;
};