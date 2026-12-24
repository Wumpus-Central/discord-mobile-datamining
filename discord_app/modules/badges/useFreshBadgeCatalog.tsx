// discord_app/modules/badges/useFreshBadgeCatalog.tsx
import BadgeDirectoryActionCreators from "BadgeDirectoryActionCreators.tsx";
import noop from "../../../_runtime/metro/00019__.js";
import BadgeDirectoryStore from "BadgeDirectoryStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/badges/useFreshBadgeCatalog.tsx");

export default function useFreshBadgeCatalog(arg0) {
  _require = arg0;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.fetchOnOpen;
  if (flag === undefined) {
    flag = false;
  }
  let ref;
  items = [ref];
  const items1 = [arg0];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let invalidatedAt = null;
      if (null != closure_0) {
        invalidatedAt = BadgeDirectoryStore.getInvalidatedAt(tmp);
      }
      return invalidatedAt;
    },
    items1,
  );
  ref = stateFromStores.useRef(false);
  const items2 = [arg0, stateFromStores, flag];
  const effect = stateFromStores.useEffect(() => {
    if (null != closure_0) {
      if (BadgeDirectoryStore.hasCatalogFor(closure_0)) {
        if (!BadgeDirectoryStore.isCatalogStaleFor(closure_0)) {
          ref.current = true;
        }
      }
      let tmp3 = flag;
      if (flag) {
        tmp3 = !ref.current;
      }
      const obj2 = { isAutomatic: true, ignoreBackoff: tmp3, startedAfter: stateFromStores };
      const badgeDirectory = BadgeDirectoryActionCreators.fetchBadgeDirectory(closure_0, obj2);
    }
  }, items2);
}
