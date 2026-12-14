// discord_app/modules/conjure/remix/ConjureRemixStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";

const map = new Map();
const map1 = new Map();
const map2 = new Map();
const set = new Set();
const set1 = new Set();
let items = [];
let closure_6 = items;
const Store = initializeDefault.Store;
class ConjureRemixStore extends Store {}
const prototype = ConjureRemixStore.prototype;
prototype["getFailure"] = function getFailure(projectId) {
  return map.get(projectId);
};
prototype["getSetupStartedAt"] = function getSetupStartedAt(projectId) {
  value = undefined;
  if (null === map.get(projectId)) {
    value = map2.get(projectId);
  }
  return value;
};
prototype["getSetupStage"] = function getSetupStage(projectId) {
  value = undefined;
  if (null === map.get(projectId)) {
    value = map1.get(projectId);
  }
  return value;
};
prototype["isSetupCompleted"] = function isSetupCompleted(projectId) {
  return set1.has(projectId);
};
prototype["isStarting"] = function isStarting(projectId) {
  return set.has(projectId);
};
prototype["getOfferedCopyWidgetApplicationIds"] = function getOfferedCopyWidgetApplicationIds() {
  return closure_6;
};
const conjureRemixStore = new ConjureRemixStore(DispatcherDefault, {
  CONJURE_REMIX_STATE_SET: function handleRemixStateSet(pending) {
    ({ projectId, failed, stage } = pending);
    if (pending.pending) {
      set1.delete(projectId);
      let tmp14 = null == failed;
      if (tmp14) {
        tmp14 = null !== map.get(projectId);
      }
      if (tmp14) {
        const _Date = Date;
        const result = map2.set(projectId, Date.now());
      }
      if (null == failed) {
        if (null != stage) {
          const result1 = map1.set(projectId, stage);
        }
        const result2 = map.set(projectId, failed);
        return true;
      }
      if (null != failed) {
        map1.delete(projectId);
      }
    } else {
      map2.delete(projectId);
      map1.delete(projectId);
      const hasItem = set1.has(projectId);
      set1.add(projectId);
      return map.delete(projectId) || tmp || !hasItem;
    }
  },
  CONJURE_REMIX_STARTING_SET: function handleRemixStartingSet(projectId) {
    projectId = projectId.projectId;
    if (projectId.starting) {
      set1.delete(projectId);
      const hasItem = set.has(projectId);
      let flag = !hasItem;
      if (!hasItem) {
        set.add(projectId);
        flag = true;
      }
      let deleteResult1 = flag;
    } else {
      deleteResult1 = set.delete(projectId);
    }
    return deleteResult1;
  },
  CONJURE_COPY_WIDGET_OFFER_SET: function handleCopyWidgetOfferSet(applicationId) {
    applicationId = applicationId.applicationId;
    const offered = applicationId.offered;
    const tmp = closure_6.includes(applicationId) !== offered;
    if (!tmp) {
      return tmp;
    } else {
      if (offered) {
        items = [];
        items[HermesBuiltin.arraySpread(arr, 0)] = applicationId;
        let found = items;
      } else {
        found = arr.filter((item) => item !== applicationId);
      }
      closure_6 = found;
    }
  },
  LOGOUT: function handleLogout() {
    let tmp = closure_6.length > 0;
    if (!tmp) {
      tmp = set1.size > 0;
    }
    if (!tmp) {
      tmp = map1.size > 0;
    }
    if (!tmp) {
      tmp = map.size > 0;
    }
    if (!tmp) {
      tmp = set.size > 0;
    }
    closure_6 = items;
    set1.clear();
    map1.clear();
    map.clear();
    map2.clear();
    set.clear();
    return tmp;
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/remix/ConjureRemixStore.tsx");

export default conjureRemixStore;
