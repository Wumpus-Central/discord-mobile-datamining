// discord_app/modules/conjure/tips/conjureTipDismissals.tsx
import Storage4 from "../../../../discord_common/js/packages/storage/Storage.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function isConjureTipDismissed(forEach, tip2) {
  const dismissal = forEach.dismissal;
  if (undefined === dismissal) {
    return false;
  } else if ("session" === dismissal) {
    const _HermesInternal = HermesInternal;
    return set.has("" + tip2 + ":" + forEach.id);
  } else if ("app" === dismissal) {
    const Storage2 = Storage4.Storage;
    value = Storage2.get(conjureTipDismissals);
    let forever;
    if (value != null) {
      forever = value.forever;
    }
    let app;
    if (value != null) {
      app = value.app;
    }
    if (app == null) {
      app = {};
    }
    let hasItem;
    if (app[tip2] != null) {
      hasItem = obj2.includes(forEach.id);
    }
    return true === hasItem;
  } else if ("forever" === dismissal) {
    const Storage = Storage4.Storage;
    const value2 = Storage.get(conjureTipDismissals);
    let forever1;
    if (value2 != null) {
      forever1 = value2.forever;
    }
    if (forever1 == null) {
      forever1 = [];
    }
    let app1;
    if (value2 != null) {
      app1 = value2.app;
    }
    return forever1.includes(forEach.id);
  }
}
function subscribe(arg0) {
  closure_0 = arg0;
  set1.add(arg0);
  return () => set1.delete(closure_0);
}
const conjureTipDismissals = "conjureTipDismissals";
let set = new Set();
const set1 = new Set();
let closure_6 = 0;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/tips/conjureTipDismissals.tsx");

export { isConjureTipDismissed };
export function dismissConjureTip(tip, tip2) {
  let forEach = tip;
  let tmp = null;
  if (null != tip.dismissal) {
    if (!isConjureTipDismissed(forEach, tip2)) {
      set = require;
      const Storage = Storage4.Storage;
      value = Storage.get(conjureTipDismissals);
      let forever;
      if (value != tmp) {
        forever = value.forever;
      }
      if (forever == tmp) {
        forever = [];
      }
      let obj = { forever, app: null };
      let app;
      if (value != tmp) {
        app = value.app;
      }
      if (app == tmp) {
        app = {};
      }
      obj.app = app;
      const dismissal = forEach.dismissal;
      if ("session" === dismissal) {
        const _HermesInternal = HermesInternal;
        set.add("" + tip2 + ":" + forEach.id);
        tmp = closure_6;
        closure_6 = closure_6 + 1;
        forEach = set1.forEach;
        const item = forEach((fn) => fn());
      } else if ("app" !== dismissal) {
        if ("forever" === dismissal) {
          const Storage3 = set(510).Storage;
          const obj2 = {};
          const merged = Object.assign(obj);
          items = [];
          items[HermesBuiltin.arraySpread(obj.forever, 0)] = forEach.id;
          obj2.forever = items;
          const result = Storage3.set(conjureTipDismissals, obj2);
        }
      }
      const Storage2 = set(510).Storage;
      set = Storage2.set;
      const obj3 = {};
      const merged1 = Object.assign(obj);
      const obj4 = {};
      const merged2 = Object.assign(obj.app);
      let items1 = obj.app[tip2];
      if (items1 == tmp) {
        items1 = [];
      }
      obj = [];
      obj[HermesBuiltin.arraySpread(items1, 0)] = forEach.id;
      obj4[tip2] = obj;
      obj3.app = obj4;
      const result1 = set(conjureTipDismissals, obj3);
    }
  }
}
export function useConjureTipDismissalsVersion() {
  return noop.useSyncExternalStore(subscribe, () => closure_1_6);
}
