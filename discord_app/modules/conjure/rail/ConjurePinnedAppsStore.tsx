// discord_app/modules/conjure/rail/ConjurePinnedAppsStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import conjureLegacyPinnedApps from "conjureLegacyPinnedApps.tsx";
import UserSettingsProtoStore from "../../user_settings/UserSettingsProtoStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

require = fn;
function refreshSnapshot() {
  arr = (function computePinnedProjectIds() {
    id = id.getId();
    if (null == id) {
      return closure_1_4;
    } else {
      const conjure = settings.settings.conjure;
      let pinnedProjectIds;
      if (conjure != null) {
        pinnedProjectIds = conjure.pinnedProjectIds;
      }
      if (pinnedProjectIds == null) {
        pinnedProjectIds = closure_1_4;
      }
      const legacyPinnedProjectIds = conjureLegacyPinnedApps.getLegacyPinnedProjectIds(id);
      if (0 === legacyPinnedProjectIds.length) {
        return pinnedProjectIds;
      } else {
        items = [];
        HermesBuiltin.arraySpread(pinnedProjectIds, 0);
        for (const item10018 of legacyPinnedProjectIds) {
          if (items.length >= conjureLegacyPinnedApps.MAX_PINNED_CONJURE_APPS) {
            obj3.return();
            break;
          } else {
            let tmp10Result = conjureLegacyPinnedApps;
            let isValidFixed64IdResult = tmp10Result.isValidFixed64Id(item10018);
            if (isValidFixed64IdResult) {
              isValidFixed64IdResult = !items.includes(item10018);
            }
            if (isValidFixed64IdResult) {
              arr = items.push(item10018);
            }
            continue;
          }
          return items;
        }
      }
    }
  })();
  let flag = true;
  if (arr !== arr) {
    flag = false;
    if (arr2.length === arr.length) {
      let num2 = 0;
      flag = true;
      if (0 < arr2.length) {
        flag = false;
        while (arr2[num2] === arr[num2]) {
          let sum = num2 + 1;
          num2 = sum;
          flag = true;
          if (sum >= arr2.length) {
            break;
          }
        }
      }
    }
  }
  let flag2 = !flag;
  if (!flag) {
    flag2 = true;
  }
  return flag2;
}
let items = [];
const Store = initializeDefault.Store;
class ConjurePinnedAppsStore extends Store {}
const prototype = ConjurePinnedAppsStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(AuthenticationStore, UserSettingsProtoStore);
  arr = (function computePinnedProjectIds() {
    id = id.getId();
    if (null == id) {
      return closure_1_4;
    } else {
      const conjure = settings.settings.conjure;
      let pinnedProjectIds;
      if (conjure != null) {
        pinnedProjectIds = conjure.pinnedProjectIds;
      }
      if (pinnedProjectIds == null) {
        pinnedProjectIds = closure_1_4;
      }
      const legacyPinnedProjectIds = conjureLegacyPinnedApps.getLegacyPinnedProjectIds(id);
      if (0 === legacyPinnedProjectIds.length) {
        return pinnedProjectIds;
      } else {
        items = [];
        HermesBuiltin.arraySpread(pinnedProjectIds, 0);
        for (const item10018 of legacyPinnedProjectIds) {
          if (items.length >= conjureLegacyPinnedApps.MAX_PINNED_CONJURE_APPS) {
            obj3.return();
            break;
          } else {
            let tmp10Result = conjureLegacyPinnedApps;
            let isValidFixed64IdResult = tmp10Result.isValidFixed64Id(item10018);
            if (isValidFixed64IdResult) {
              isValidFixed64IdResult = !items.includes(item10018);
            }
            if (isValidFixed64IdResult) {
              arr = items.push(item10018);
            }
            continue;
          }
          return items;
        }
      }
    }
  })();
  let flag = true;
  if (arr !== arr) {
    flag = false;
    if (arr2.length === arr.length) {
      let num2 = 0;
      flag = true;
      if (0 < arr2.length) {
        flag = false;
        while (arr2[num2] === arr[num2]) {
          let sum = num2 + 1;
          num2 = sum;
          flag = true;
          if (sum >= arr2.length) {
            break;
          }
        }
      }
    }
  }
};
prototype["getPinnedProjectIds"] = function getPinnedProjectIds() {
  return arr;
};
prototype["isPinned"] = function isPinned(arg0) {
  let hasItem = null != arg0;
  if (hasItem) {
    hasItem = arr.includes(arg0);
  }
  return hasItem;
};
ConjurePinnedAppsStore.displayName = "ConjurePinnedAppsStore";
const conjurePinnedAppsStore = new ConjurePinnedAppsStore(DispatcherDefault, {
  CACHE_LOADED: refreshSnapshot,
  CONJURE_RAIL_LEGACY_PINS_UPDATED: refreshSnapshot,
  CONNECTION_OPEN: refreshSnapshot,
  LOGOUT: refreshSnapshot,
  OVERLAY_INITIALIZE: refreshSnapshot,
  USER_SETTINGS_PROTO_ENQUEUE_UPDATE: refreshSnapshot,
  USER_SETTINGS_PROTO_UPDATE: refreshSnapshot,
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/rail/ConjurePinnedAppsStore.tsx");

export default conjurePinnedAppsStore;
export const MAX_PINNED_CONJURE_APPS = fn(7996).MAX_PINNED_CONJURE_APPS;
