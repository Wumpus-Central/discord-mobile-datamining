// discord_app/modules/conjure/rail/useConjureActiveProjects.tsx
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/rail/useConjureActiveProjects.tsx");

export default function useConjureActiveProjects(arg0, open) {
  [tmp3, tmp4] = first.useState({ open, left: null });
  _require = tmp4;
  let tmp5 = tmp3.open !== open ? tmp3.open : tmp3.left;
  dependencyMap = tmp5;
  if (tmp3.open !== open) {
    const obj3 = { open, left: tmp5 };
    tmp4(obj3);
  }
  items = [tmp5];
  const effect = obj.useEffect(() => {
    if (null != closure_1) {
      closure_0((arg0) => {
        const obj = {};
        const merged = Object.assign(arg0);
        obj.left = null;
        return obj;
      });
    }
  }, items);
  _slicedToArray = tmp5;
  const obj2 = { open, left: null };
  let tmp = _slicedToArray;
  const tmp2 = _slicedToArray(first.useState({ open, left: null }), 2);
  const items1 = [arg0, open, tmp5];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(
    require("conjureRailActivity").CONJURE_RAIL_ACTIVITY_STORES,
    () => {
      const found = closure_0.filter((id) => {
        if (id.id === set) {
          return false;
        } else {
          const conjureRailActivity = closure_0(closure_1[3]).readConjureRailActivity(id.id);
          let tmp4 = "working" === conjureRailActivity;
          if (!tmp4) {
            let tmp5 = "unread" === conjureRailActivity;
            if (tmp5) {
              tmp5 = id.id !== closure_1_2;
            }
            tmp4 = tmp5;
          }
          return tmp4;
        }
      });
      return found.map((id) => id.id);
    },
    items1,
  );
  closure_129_0 = stateFromStoresArray;
  closure_129_3 = undefined;
  const tmpResult = tmp(
    first.useState(() => new Set(closure_0)),
    2,
  );
  first = tmpResult[0];
  closure_129_1 = first;
  closure_129_2 = tmp9;
  if (stateFromStoresArray.some((item) => !set.has(item))) {
    const _Set = Set;
    const items2 = [];
    HermesBuiltin.arraySpread(stateFromStoresArray, HermesBuiltin.arraySpread(first, 0));
    set = new Set(items2);
    if (null != open) {
      set.delete(open);
    }
    tmp9(set);
  }
  const obj4 = require("initialize");
  closure_129_3 = obj.useRef(new Map());
  const items3 = [stateFromStoresArray, first, 5000];
  const effect1 = obj.useEffect(() => {
    set = new Set(set);
    while (tmp !== undefined) {
      let tmp4 = closure_2(tmp2, 2);
      first = tmp4[0];
      let tmp6 = first;
      let tmp7 = tmp4[1];
      let hasItem = set.has(first);
      let hasItem1 = !hasItem;
      if (!hasItem) {
        hasItem1 = set.has(tmp6);
      }
      if (!hasItem1) {
        let _clearTimeout = clearTimeout;
        let clearTimeoutResult = clearTimeout(tmp7);
        let current = first.current;
        let deleteResult = current.delete(tmp6);
      }
      continue;
    }
    function _loop(iter) {
      closure_0 = iter;
      if (!set.has(iter)) {
        let current = first.current;
        if (!current.has(iter)) {
          const current2 = first.current;
          const _setTimeout = setTimeout;
          const result = current2.set(
            iter,
            setTimeout(() => {
              const current = ref.current;
              current.delete(closure_0);
              closure_2_2((items) => {
                set = new Set(items);
                set.delete(iter);
                return set;
              });
            }, 5000),
          );
        }
      }
      return 1;
    }
    const iter = set[Symbol.iterator]();
    while (iter !== undefined) {
      let _loopResult = _loop(iter.next());
      continue;
    }
    tmp = first.current[Symbol.iterator]();
  }, items3);
  const effect2 = obj.useEffect(() => {
    const current = first.current;
    return () => {
      const values = current.values();
      while (tmp2 !== undefined) {
        let _clearTimeout = clearTimeout;
        let clearTimeoutResult = clearTimeout(tmp3);
        continue;
      }
      current.clear();
    };
  }, []);
  const items4 = [arg0, first];
  return first.useMemo(() => closure_0.filter((id) => set.has(id.id)), items4);
}
export const CONJURE_RAIL_ACTIVITY_HIDE_DELAY_MS = 5000;
