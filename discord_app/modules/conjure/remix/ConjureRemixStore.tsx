// discord_app/modules/conjure/remix/ConjureRemixStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";

const map = new Map();
const map1 = new Map();
const map2 = new Map();
const set = new Set();
const map3 = new Map();
const set1 = new Set();
const map4 = new Map();
let items = [];
let closure_8 = items;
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
prototype["getSetupStage"] = function getSetupStage(arg0) {
  value = undefined;
  if (null === map.get(arg0)) {
    value = map1.get(arg0);
  }
  return value;
};
prototype["isSetupCompleted"] = function isSetupCompleted(projectId) {
  return set1.has(projectId);
};
prototype["getSourceLive"] = function getSourceLive(projectId) {
  return map4.get(projectId);
};
prototype["isStarting"] = function isStarting(projectId) {
  return set.has(projectId);
};
prototype["isCopying"] = function isCopying(id) {
  let hasItem = set.has(id);
  if (!hasItem) {
    hasItem = null === map.get(id);
  }
  if (!hasItem) {
    hasItem = map3.has(id);
  }
  return hasItem;
};
prototype["getCopyingStartedAt"] = function getCopyingStartedAt(projectId) {
  let setupStartedAt = map3.get(projectId);
  if (setupStartedAt == null) {
    const self = this;
    setupStartedAt = this.getSetupStartedAt(projectId);
  }
  return setupStartedAt;
};
prototype["getOfferedCopyWidgetApplicationIds"] = function getOfferedCopyWidgetApplicationIds() {
  return closure_8;
};
const conjureRemixStore = new ConjureRemixStore(DispatcherDefault, {
  CONJURE_REMIX_STATE_SET: function handleRemixStateSet(pending) {
    ({ projectId, failed, stage, sourceLive } = pending);
    if (pending.pending) {
      set1.delete(projectId);
      map4.delete(projectId);
      let tmp20 = null == failed;
      if (tmp20) {
        tmp20 = null !== map.get(projectId);
      }
      if (tmp20) {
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
      value = map4.get(projectId);
      if (null != sourceLive) {
        const result3 = map4.set(projectId, sourceLive);
      } else {
        map4.delete(projectId);
      }
      const hasItem = set1.has(projectId);
      set1.add(projectId);
      return map.delete(projectId) || tmp || !hasItem || value !== sourceLive;
    }
  },
  CONJURE_REMIX_STARTING_SET: function handleRemixStartingSet(projectId) {
    projectId = projectId.projectId;
    if (projectId.starting) {
      set1.delete(projectId);
      map4.delete(projectId);
      const hasItem = set.has(projectId);
      let flag = !hasItem;
      if (!hasItem) {
        set.add(projectId);
        flag = true;
      }
      let deleteResult2 = flag;
    } else {
      deleteResult2 = set.delete(projectId);
    }
    return deleteResult2;
  },
  CONJURE_REMIX_FINISHING_SET: function handleRemixFinishingSet(projectId) {
    projectId = projectId.projectId;
    if (projectId.finishing) {
      const hasItem = map3.has(projectId);
      let flag = !hasItem;
      if (!hasItem) {
        const _Date = Date;
        const result = map3.set(projectId, Date.now());
        flag = true;
      }
      let deleteResult = flag;
    } else {
      deleteResult = map3.delete(projectId);
    }
    return deleteResult;
  },
  CONJURE_COPY_WIDGET_OFFER_SET: function handleCopyWidgetOfferSet(applicationId) {
    applicationId = applicationId.applicationId;
    const offered = applicationId.offered;
    const tmp = closure_8.includes(applicationId) !== offered;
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
      closure_8 = found;
    }
  },
  LOGOUT: function handleLogout() {
    let tmp = closure_8.length > 0;
    if (!tmp) {
      tmp = set1.size > 0;
    }
    if (!tmp) {
      tmp = map4.size > 0;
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
    if (!tmp) {
      tmp = map3.size > 0;
    }
    closure_8 = items;
    set1.clear();
    map4.clear();
    map1.clear();
    map.clear();
    map2.clear();
    set.clear();
    map3.clear();
    return tmp;
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/remix/ConjureRemixStore.tsx");

export default conjureRemixStore;
