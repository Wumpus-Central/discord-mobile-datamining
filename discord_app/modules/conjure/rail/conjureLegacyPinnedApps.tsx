// discord_app/modules/conjure/rail/conjureLegacyPinnedApps.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import Storage3 from "../../../../discord_common/js/packages/storage/Storage.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";

require = fn;
function readLegacyPinnedAppsByUser() {
  const PersistedStore = initializeDefault.PersistedStore;
  state = PersistedStore.migrateAndReadStoreState(ConjurePinnedApps, null).state;
  let projectIdsByUser;
  if (state != null) {
    projectIdsByUser = state.projectIdsByUser;
  }
  if (null != projectIdsByUser) {
    if (typeof projectIdsByUser === "object") {
      const obj = {};
      const _Object = Object;
      const entries = Object.entries(projectIdsByUser);
      const tmp22 = entries[Symbol.iterator]();
      while (tmp22 !== undefined) {
        let tmp6 = _slicedToArray(tmp3, 2);
        [tmp7, tmp8] = tmp6;
        let _Array = Array;
        if (Array.isArray(tmp8)) {
          let _Set = Set;
          let tmp10 = new.target;
          let tmp11 = new.target;
          set = new Set(
            tmp8.filter((item) => {
              let tmp = typeof item === "string";
              if (typeof item === "string") {
                tmp = item.length > 0;
              }
              return tmp;
            }),
          );
          items = [];
          let arraySpreadResult = HermesBuiltin.arraySpread(set, 0);
          if (items.length > 0) {
            obj[tmp7] = tmp16;
          }
        }
        continue;
      }
      return obj;
    }
  }
  return {};
}
const ConjurePinnedApps = "ConjurePinnedApps";
const re5 = /^[1-9]\d{0,19}$/;
let closure_6 = BigInt("18446744073709551615");
let closure_7 = [];
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/rail/conjureLegacyPinnedApps.tsx");

export const MAX_PINNED_CONJURE_APPS = 50;
export const LEGACY_CONJURE_PINNED_APPS_KEY = "ConjurePinnedApps";
export function isValidFixed64Id(item) {
  let isMatch = typeof item === "string";
  if (typeof item === "string") {
    isMatch = re5.test(item);
  }
  if (isMatch) {
    const _BigInt = BigInt;
    isMatch = BigInt(item) <= closure_6;
  }
  return isMatch;
}
export { readLegacyPinnedAppsByUser };
export function writeLegacyPinnedAppsByUser(projectIdsByUser) {
  if (0 === Object.keys(projectIdsByUser).length) {
    const Storage2 = Storage3.Storage;
    Storage2.remove(ConjurePinnedApps);
  } else {
    const Storage = Storage3.Storage;
    const obj = { _state: null, _version: 0 };
    const obj2 = { projectIdsByUser };
    obj._state = obj2;
    const result = Storage.set(ConjurePinnedApps, obj);
  }
}
export function getLegacyPinnedProjectIds(id) {
  let tmp = readLegacyPinnedAppsByUser()[id];
  if (tmp == null) {
    tmp = closure_7;
  }
  return tmp;
}
export function removeLegacyPinnedProjectIds(id, set) {
  const tmp3 = readLegacyPinnedAppsByUser();
  if (null == tmp3[id]) {
    return false;
  } else {
    const found = arr.filter((item) => !set.has(item));
    if (found.length === arr.length) {
      return false;
    } else {
      const obj2 = {};
      const merged = Object.assign(tmp3);
      if (found.length > 0) {
        obj2[id] = found;
      } else {
        delete tmp2[tmp];
      }
      const _Object = Object;
      if (0 === Object.keys(obj2).length) {
        const Storage2 = Storage3.Storage;
        Storage2.remove(ConjurePinnedApps);
      } else {
        const Storage = Storage3.Storage;
        const obj = { _state: null, _version: 0 };
        const obj3 = { projectIdsByUser: obj2 };
        obj._state = obj3;
        const result = Storage.set(ConjurePinnedApps, obj);
      }
      return true;
    }
  }
}
export function clearLegacyPinnedProjectIds(arg0) {
  const tmp3 = readLegacyPinnedAppsByUser();
  if (arg0 in tmp3) {
    const obj = {};
    const merged = Object.assign(tmp3);
    delete tmp2[tmp];
    const _Object = Object;
    if (0 === Object.keys(obj).length) {
      const Storage2 = Storage3.Storage;
      Storage2.remove(ConjurePinnedApps);
    } else {
      const Storage = Storage3.Storage;
      const obj2 = { _state: null, _version: 0 };
      const obj3 = { projectIdsByUser: obj };
      obj2._state = obj3;
      const result = Storage.set(ConjurePinnedApps, obj2);
    }
    return true;
  } else {
    return false;
  }
}
