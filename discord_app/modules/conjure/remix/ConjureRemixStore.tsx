// discord_app/modules/conjure/remix/ConjureRemixStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";

const map = new Map();
const map1 = new Map();
const set = new Set();
let items = [];
let closure_4 = items;
const Store = initializeDefault.Store;
class ConjureRemixStore extends Store {}
const prototype = ConjureRemixStore.prototype;
prototype["getFailure"] = function getFailure(arg0) {
  return map.get(arg0);
};
prototype["getSetupStartedAt"] = function getSetupStartedAt(arg0) {
  value = undefined;
  if (null === map.get(arg0)) {
    value = map1.get(arg0);
  }
  return value;
};
prototype["isStarting"] = function isStarting(arg0) {
  return set.has(arg0);
};
prototype["getOfferedCopyWidgetApplicationIds"] = function getOfferedCopyWidgetApplicationIds() {
  return closure_4;
};
const conjureRemixStore = new ConjureRemixStore(DispatcherDefault, {
  CONJURE_REMIX_STATE_SET: function handleRemixStateSet(pending) {
    ({ projectId, failed } = pending);
    if (pending.pending) {
      let tmp6 = null == failed;
      if (tmp6) {
        tmp6 = null !== map.get(projectId);
      }
      if (tmp6) {
        const _Date = Date;
        const result = map1.set(projectId, Date.now());
      }
      const result1 = map.set(projectId, failed);
      let flag = true;
    } else {
      map1.delete(projectId);
      flag = map.delete(projectId) || tmp;
    }
    return flag;
  },
  CONJURE_REMIX_STARTING_SET: function handleRemixStartingSet(projectId) {
    projectId = projectId.projectId;
    if (projectId.starting) {
      const hasItem = set.has(projectId);
      let flag = !hasItem;
      if (!hasItem) {
        set.add(projectId);
        flag = true;
      }
      let deleteResult = flag;
    } else {
      deleteResult = set.delete(projectId);
    }
    return deleteResult;
  },
  CONJURE_COPY_WIDGET_OFFER_SET: function handleCopyWidgetOfferSet(applicationId) {
    applicationId = applicationId.applicationId;
    const offered = applicationId.offered;
    const tmp = closure_4.includes(applicationId) !== offered;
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
      closure_4 = found;
    }
  },
  LOGOUT: function handleLogout() {
    let flag = 0 !== closure_4.length;
    if (flag) {
      closure_4 = items;
      flag = true;
    }
    return flag;
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/remix/ConjureRemixStore.tsx");

export default conjureRemixStore;
