// discord_common/js/packages/storage/native/Storage.tsx
import AppStartPerformanceDefault from "../../app-start-performance/AppStartPerformance.tsx";
import NativeCacheModuleDefault from "../../rtn-codegen/js/NativeCacheModule.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";

function deliverStorageValue() {
  const self = this;
  const apply = closure_5.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_5 = async function _deliverStorageValue() {
  closure_1 = arg1;
  c3 = 0;
  c4 = 0;
  return (async (arg0, value) => {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = closure_1;
            c3 = 1;
            c4 = 1;
            const obj4 = { value, done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_2(value);
          c4 = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp8) {
        c4 = tmp;
        throw tmp8;
      }
    }
  })();
};
function parseValue(arg0) {
  let parsed = arg0;
  if (null != arg0) {
    try {
      const _JSON = JSON;
      parsed = JSON.parse(parsed);
    } catch (err) {}
  }
  return parsed;
}
get_ActivityIndicator = fn(17);
const DCDStrongboxManager = get_ActivityIndicator.NativeModules.DCDStrongboxManager;
class ProxyAsyncStorage {
  constructor() {
    obj = Object.create(new.target.prototype);
    closure_0 = obj;
    promise = new Promise((parseResolve) => {
      obj.parseResolve = parseResolve;
    });
    obj.parsePromise = promise;
    obj.storage = {};
    set = new Set();
    obj.secureKeys = set;
    obj.hasLoaded = false;
    return obj;
  }
}
const prototype = ProxyAsyncStorage.prototype;
prototype["refresh"] = function refresh() {
  const self = this;
  items = arg0;
  if (arg0 === undefined) {
    items = [];
  }
  if (arg1 === undefined) {
    const _Set = Set;
    new Set();
  }
  self.secureKeys = new Set();
  const set1 = new Set();
  const items1 = [self(512).refresh(items)];
  let refreshResult;
  if (DCDStrongboxManager != null) {
    const items2 = [];
    HermesBuiltin.arraySpread(self.secureKeys, 0);
    refreshResult = DCDStrongboxManager.refresh(items2);
  }
  items1[1] = refreshResult;
  let obj = self(512);
  return Promise.all(items1).then((result) => {
    [tmp2, tmp3] = result;
    AppStartPerformanceDefault.mark("\u{1F4BE}", "Storage.refresh() Promise Resolved");
    let num = 0;
    let num2 = 0;
    const keys = Object.keys();
    if (keys !== undefined) {
      num2 = num;
      while (keys[tmp] !== undefined) {
        let length = tmp2[tmp7].length;
        let sum = num + length;
        num = sum;
        if (length <= 10000) {
          continue;
        } else {
          let obj2 = AppStartPerformanceDefault;
          let addDetailResult = obj2.addDetail(tmp7, length);
          num = sum;
          continue;
        }
        continue;
      }
    }
    AppStartPerformanceDefault.addDetail("TotalStorageSize", num2);
    self.hasLoaded = true;
    items = [tmp2, tmp3];
    return items;
  });
};
prototype["keys"] = function keys() {
  return Object.keys(this.storage);
};
prototype["parse"] = function parse(arg0) {
  const self = this;
  [tmp, tmp2] = arg0;
  self(513)(tmp2, (rawData, arg1) => {
    self.storage[arg1] = { parsed: false, rawData };
  });
  self(513)(tmp, (rawData, arg1) => {
    self.storage[arg1] = { parsed: false, rawData };
    const secureKeys = self.secureKeys;
    if (secureKeys.has(arg1)) {
      closure_0 = arg1;
      deliverStorageValue(DCDStrongboxManager.setItem(arg1, rawData), (arg0) => {
        if (arg0) {
          self(dependencyMap[2]).removeItem(closure_0);
          const obj = self(dependencyMap[2]);
        }
      });
    }
  });
  self.parseResolve();
  return Promise.resolve();
};
prototype["get"] = function get(key10009, arg1) {
  const self = this;
  const storage = this.storage;
  if (storage.hasOwnProperty(key10009)) {
    let iter = tmp2;
    if (!self.storage[key10009].parsed) {
      const obj = { parsed: true, value: parseValue(tmp2.rawData) };
      self.storage[key10009] = obj;
      iter = obj;
    }
    return iter.value;
  } else {
    return arg1;
  }
};
prototype["getAfterRefresh"] = function getAfterRefresh(steamContactSyncConnections) {
  closure_0 = steamContactSyncConnections;
  const self = this;
  return (async () => {
    closure_0 = tmp4;
    await self.parsePromise;
    return closure_128_1.get(closure_128_0);
  })();
};
prototype["asyncGet"] = function asyncGet(ContactSyncDMListCTADismissed, arg1, arg2) {
  const self = this;
  dependencyMap = ContactSyncDMListCTADismissed;
  closure_2 = arg1;
  importDefault = arg2;
  const secureKeys = this.secureKeys;
  if (secureKeys.has(ContactSyncDMListCTADismissed)) {
    value = self.getItem(ContactSyncDMListCTADismissed);
  } else {
    value = NativeCacheModuleDefault.getItem(ContactSyncDMListCTADismissed);
  }
  deliverStorageValue(value, (arg0) => {
    if (null != arg0) {
      const _Date = Date;
      const timestamp = Date.now();
      const tmp7 = parseValue(arg0);
      const obj = { parsed: true, value: tmp7 };
      self.storage[tmp] = obj;
      const _Date2 = Date;
      if (null != closure_0) {
        AppStartPerformanceDefault.mark("\u{1F4BE}", tmp10, tmp9);
      }
      closure_2(tmp7);
    } else {
      closure_2(null);
    }
  });
};
prototype["asyncGetRaw"] = function asyncGetRaw(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  const self = this;
  return self(function* () {
    if (item === 2) {
      item = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        item = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            item = 3;
            throw value;
          } else if (arg0 === 2) {
            item = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_128_0 = undefined;
            if (null != tmp2) {
              tmp5(tmp2[3]).mark("\u{1F4BE}", "Get: " + tmp2);
              const obj4 = tmp5(tmp2[3]);
            }
            const secureKeys = self.secureKeys;
            if (secureKeys.has(tmp5)) {
              value = item.getItem(tmp5);
            } else {
              const value2 = tmp5(tmp2[2]).getItem(tmp5);
              const obj5 = tmp5(tmp2[2]);
            }
            c2 = 1;
            item = 1;
          }
        } else if (arg0 === 1) {
          item = 3;
          throw value;
        } else if (arg0 === 2) {
          item = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_128_0 = value;
          let tmp14 = null;
          if (null != closure_128_0) {
            if (null != closure_129_1) {
              tmp5(tmp2[3]).mark("\u{1F4BE}", "Got: " + closure_129_1);
              const obj = tmp5(tmp2[3]);
            }
            tmp14 = closure_128_0;
          }
          item = 3;
          const obj7 = { value: tmp14, done: true };
          return obj7;
        }
      } catch (tmp26) {
        item = tmp;
        throw tmp26;
      }
    }
  })();
};
prototype["getRaw"] = function getRaw(key10009) {
  const storage = this.storage;
  if (storage.hasOwnProperty(key10009)) {
    let tmp2 = null;
    if (!this.storage[key10009].parsed) {
      let rawData = tmp.rawData;
      if (rawData == null) {
        rawData = null;
      }
      tmp2 = rawData;
    }
    return tmp2;
  } else {
    return null;
  }
};
prototype["set"] = function set(arg0, value) {
  this.setRaw(arg0, JSON.stringify(value));
  this.storage[arg0] = { parsed: true, value };
};
prototype["setRaw"] = function setRaw(str, rawData) {
  if (typeof str !== "string") {
    const _Error2 = Error;
    const error = new Error("Key must be a string");
    throw error;
  } else if (typeof rawData !== "string") {
    const _Error = Error;
    const error1 = new Error("value must be a string");
    throw error1;
  } else {
    const self = this;
    const obj2 = { parsed: false, rawData };
    this.storage[str] = obj2;
    const secureKeys = this.secureKeys;
    if (secureKeys.has(str)) {
      const result = DCDStrongboxManager.setItem(str, rawData);
    } else {
      const result1 = NativeCacheModuleDefault.setItem(str, rawData);
    }
  }
};
prototype["remove"] = function remove(arg0) {
  delete tmp2[tmp];
  const secureKeys = this.secureKeys;
  if (secureKeys.has(arg0)) {
    DCDStrongboxManager.removeItem(arg0);
  } else {
    NativeCacheModuleDefault.removeItem(arg0);
  }
};
prototype["clear"] = function clear() {
  this.storage = {};
  NativeCacheModuleDefault.clear();
  if (DCDStrongboxManager != null) {
    items = [];
    HermesBuiltin.arraySpread(this.secureKeys, 0);
    DCDStrongboxManager.clear(items);
  }
};
let obj2 = Object.create(ProxyAsyncStorage.prototype);
let closure_129_0 = obj2;
obj2.parsePromise = new Promise((parseResolve) => {
  obj.parseResolve = parseResolve;
});
obj2.storage = {};
let promise = new Promise((parseResolve) => {
  obj.parseResolve = parseResolve;
});
obj2.secureKeys = new Set();
obj2.hasLoaded = false;
const size = fn(2);
let result = size.fileFinishedImporting("../discord_common/js/packages/storage/native/Storage.tsx");

export const impl = obj2;
