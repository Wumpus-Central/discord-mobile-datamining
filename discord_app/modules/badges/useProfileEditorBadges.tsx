// discord_app/modules/badges/useProfileEditorBadges.tsx
import PendingBadgeSettings from "PendingBadgeSettings.tsx";
import noop from "../../../_runtime/metro/00019__.js";
import BadgeDirectoryStore from "BadgeDirectoryStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/badges/useProfileEditorBadges.tsx");

export default function useProfileEditorBadges(arg0, arg1) {
  _require = arg0;
  const tmp = require("useBadges")(arg1);
  importDefault = tmp;
  const tmp2 = require("usePendingBadgeSettings")();
  pendingBadgeDisplayOrder = tmp2.pendingBadgeDisplayOrder;
  const pendingBadgeHiddenBadges = tmp2.pendingBadgeHiddenBadges;
  items = [stateFromStores];
  const items1 = [arg0];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => BadgeDirectoryStore.hasCatalogFor(closure_0),
    items1,
  );
  let obj = require("initialize");
  const items2 = [stateFromStores];
  const items3 = [arg0];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(
    items2,
    () => BadgeDirectoryStore.getBadges(closure_0),
    items3,
  );
  require("useFreshBadgeCatalog")(arg0);
  const obj3 = { pendingBadges: null, pendingCatalogBadges: null, ownsAnyBadge: null };
  const items4 = [tmp, stateFromStoresArray, pendingBadgeDisplayOrder, pendingBadgeHiddenBadges];
  obj3.pendingBadges = pendingBadgeHiddenBadges.useMemo(
    () =>
      PendingBadgeSettings.getPendingProfileBadges(closure_1, stateFromStoresArray, {
        pendingBadgeDisplayOrder,
        pendingBadgeHiddenBadges,
      }),
    items4,
  );
  const items5 = [stateFromStores, stateFromStoresArray, pendingBadgeDisplayOrder, pendingBadgeHiddenBadges];
  obj3.pendingCatalogBadges = pendingBadgeHiddenBadges.useMemo(() => {
    let found = null;
    if (stateFromStores) {
      const obj2 = { pendingBadgeDisplayOrder, pendingBadgeHiddenBadges };
      const result = PendingBadgeSettings.applyPendingBadgeSettings(stateFromStoresArray, obj2);
      found = result.filter((owned) => owned.owned && !owned.hidden);
    }
    return found;
  }, items5);
  let someResult = !stateFromStores;
  if (stateFromStores) {
    someResult = stateFromStoresArray.some((owned) => owned.owned);
  }
  obj3.ownsAnyBadge = someResult;
  return obj3;
}
