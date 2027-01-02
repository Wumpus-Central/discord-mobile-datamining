// discord_app/modules/main_tabs_v2/native/panels/useEdgeOnlySwipeExit.tsx
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
function removeFullSwipeZoneOwner(fullSwipeZoneY, SymbolResult) {
  value = weakMap1.get(fullSwipeZoneY);
  if (null != value) {
    if (value.delete(SymbolResult)) {
      if (0 === value.size) {
        weakMap1.delete(fullSwipeZoneY);
        const result = fullSwipeZoneY.set(null);
      } else {
        let tmp2 = null;
        const values = value.values();
        for (const item10018 of values) {
          tmp2 = item10018;
          continue;
        }
        const result1 = fullSwipeZoneY.set(tmp2);
      }
    }
  }
}
const weakMap = new WeakMap();
const weakMap1 = new WeakMap();
const size = fn(2);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/useEdgeOnlySwipeExit.tsx");

export default function useEdgeOnlySwipeExit(arg0, minY) {
  _require = arg0;
  const context = edgeSwipeOnly1.useContext(edgeSwipeOnly(fullSwipeZoneY[1]));
  edgeSwipeOnly = context.edgeSwipeOnly;
  fullSwipeZoneY = context.fullSwipeZoneY;
  const context1 = edgeSwipeOnly1.useContext(
    require("MainTabsNavigatorPanelContext").MainTabsChannelScreenStackContext,
  );
  edgeSwipeOnly1 = undefined;
  if (context1 != null) {
    edgeSwipeOnly1 = context1.edgeSwipeOnly;
  }
  if (edgeSwipeOnly1 == null) {
    edgeSwipeOnly1 = null;
  }
  let fullSwipeZoneY1;
  if (context1 != null) {
    fullSwipeZoneY1 = context1.fullSwipeZoneY;
  }
  if (fullSwipeZoneY1 == null) {
    fullSwipeZoneY1 = null;
  }
  items = [arg0, edgeSwipeOnly, edgeSwipeOnly1];
  const effect = obj.useEffect(() => {
    if (closure_0) {
      const _Symbol = Symbol;
      const SymbolResult = Symbol("edgeSwipeOnly");
      closure_0 = SymbolResult;
      value = fullSwipeZoneY1.get(edgeSwipeOnly);
      if (null == value) {
        const _Set = Set;
        set = new Set();
        let result = fullSwipeZoneY1.set(edgeSwipeOnly, set);
        value = set;
      }
      value.add(SymbolResult);
      let result1 = edgeSwipeOnly.set(true);
      if (null != edgeSwipeOnly1) {
        let value2 = fullSwipeZoneY1.get(edgeSwipeOnly1);
        if (null == value2) {
          const _Set2 = Set;
          const set1 = new Set();
          const result2 = fullSwipeZoneY1.set(edgeSwipeOnly1, set1);
          value2 = set1;
        }
        value2.add(SymbolResult);
        const result3 = edgeSwipeOnly1.set(true);
      }
      return () => {
        value = weakMap.get(edgeSwipeOnly);
        let tmp2 = null != value && value.delete(SymbolResult);
        if (tmp2) {
          tmp2 = 0 === value.size;
        }
        if (tmp2) {
          weakMap.delete(edgeSwipeOnly);
          const result = edgeSwipeOnly.set(false);
        }
        if (null != edgeSwipeOnly1) {
          const value2 = weakMap.get(edgeSwipeOnly1);
          let tmp5 = null != value2 && value2.delete(SymbolResult);
          if (tmp5) {
            tmp5 = 0 === value2.size;
          }
          if (tmp5) {
            weakMap.delete(edgeSwipeOnly1);
            const result1 = edgeSwipeOnly1.set(false);
          }
        }
      };
    }
  }, items);
  minY = undefined;
  if (minY != null) {
    minY = minY.minY;
  }
  let maxY;
  if (minY != null) {
    maxY = minY.maxY;
  }
  const items1 = [arg0, minY, maxY, fullSwipeZoneY, fullSwipeZoneY1];
  const effect1 = obj.useEffect(() => {
    if (closure_0) {
      if (null != minY) {
        if (null != maxY) {
          const _Symbol = Symbol;
          const SymbolResult = Symbol("fullSwipeZone");
          closure_0 = SymbolResult;
          const obj = { minY: tmp, maxY: tmp3 };
          value = minY.get(fullSwipeZoneY);
          if (null == value) {
            const _Map = Map;
            const map = new Map();
            const result = minY.set(fullSwipeZoneY, map);
            value = map;
          }
          value.delete(SymbolResult);
          const result1 = value.set(SymbolResult, obj);
          const result2 = fullSwipeZoneY.set(obj);
          if (null != fullSwipeZoneY1) {
            let value2 = minY.get(fullSwipeZoneY1);
            if (null == value2) {
              const _Map2 = Map;
              const map1 = new Map();
              const result3 = minY.set(fullSwipeZoneY1, map1);
              value2 = map1;
            }
            value2.delete(SymbolResult);
            const result4 = value2.set(SymbolResult, obj);
            const result5 = fullSwipeZoneY1.set(obj);
          }
          return () => {
            removeFullSwipeZoneOwner(fullSwipeZoneY, SymbolResult);
            if (null != fullSwipeZoneY1) {
              removeFullSwipeZoneOwner(fullSwipeZoneY1, SymbolResult);
            }
          };
        }
      }
    }
  }, items1);
}
