// discord_app/modules/discord_labs/DiscordLabsStore.tsx
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import BackoffDefault from "../../../discord_common/js/packages/backoff/Backoff.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import DiscordLabsDefinitions from "DiscordLabsDefinitions.tsx";
import UserStore from "../../stores/UserStore.tsx";

require = fn;
function withoutLab(arg0, arg1) {
  closure_0 = arg1;
  const entries = Object.entries(arg0);
  return Object.fromEntries(
    entries.filter((item) => {
      [tmp] = item;
      return tmp !== labId;
    }),
  );
}
const FetchState = {
  NOT_FETCHED: 0,
  [0]: "NOT_FETCHED",
  FETCHING: 1,
  [1]: "FETCHING",
  FETCHED: 2,
  [2]: "FETCHED",
  ERROR: 3,
  [3]: "ERROR",
};
let closure_4 = [];
let set = new Set();
let closure_7 = [];
let NOT_FETCHED = FetchState.NOT_FETCHED;
let c9 = null;
let c10 = null;
let dependencyMap = {};
let closure_12 = {};
let closure_13 = new BackoffDefault(5000, 300000);
let c14 = 0;
const Store = initializeDefault.Store;
class DiscordLabsStore extends Store {}
const prototype = DiscordLabsStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(UserStore);
};
prototype["getLabIds"] = function getLabIds() {
  return closure_4;
};
prototype["canEnableLab"] = function canEnableLab(arg0) {
  return !set.has(arg0);
};
prototype["getFetchState"] = function getFetchState() {
  return NOT_FETCHED;
};
prototype["getAvailableLabIds"] = function getAvailableLabIds() {
  return closure_7;
};
prototype["getAvailableFetchState"] = function getAvailableFetchState() {
  return NOT_FETCHED;
};
prototype["shouldFetchAvailableLabIds"] = function shouldFetchAvailableLabIds() {
  let tmp2 = NOT_FETCHED === obj.NOT_FETCHED;
  if (!tmp2) {
    let tmp4 = NOT_FETCHED === tmp.ERROR;
    if (tmp4) {
      const _Date = Date;
      tmp4 = Date.now() >= c14;
    }
    tmp2 = tmp4;
  }
  return tmp2;
};
prototype["isLabEnabled"] = function isLabEnabled(arg0) {
  let tmp = closure_12[arg0];
  if (tmp == null) {
    const currentUser = UserStore.getCurrentUser();
    let enabled;
    if (currentUser != null) {
      const labs = currentUser.labs;
      if (labs != null) {
        if (labs[arg0] != null) {
          enabled = tmp5.enabled;
        }
      }
    }
    tmp = true === enabled;
  }
  return tmp;
};
prototype["isLabUpdating"] = function isLabUpdating(arg0) {
  return null != dependencyMap[arg0];
};
const discordLabsStore = new DiscordLabsStore(DispatcherDefault, {
  DISCORD_LABS_FETCH_START: function handleFetchStart(requestId) {
    requestId = requestId.requestId;
    NOT_FETCHED = obj.FETCHING;
  },
  DISCORD_LABS_FETCH_SUCCESS: function handleFetchSuccess(requestId) {
    ({ labIds, lockedLabIds } = requestId);
    if (requestId.requestId !== c9) {
      return false;
    } else {
      closure_4 = labIds.filter(DiscordLabsDefinitions.isDefinedLab);
      const _Set = Set;
      NOT_FETCHED = obj.FETCHED;
      set = new Set(lockedLabIds.filter(DiscordLabsDefinitions.isDefinedLab));
    }
  },
  DISCORD_LABS_FETCH_FAILURE: function handleFetchFailure(requestId) {
    if (requestId.requestId !== c9) {
      return false;
    } else {
      NOT_FETCHED = obj.ERROR;
    }
  },
  DISCORD_LABS_AVAILABLE_FETCH_START: function handleAvailableFetchStart(requestId) {
    requestId = requestId.requestId;
    NOT_FETCHED = obj.FETCHING;
  },
  DISCORD_LABS_AVAILABLE_FETCH_SUCCESS: function handleAvailableFetchSuccess(labIds) {
    labIds = labIds.labIds;
    if (labIds.requestId !== c10) {
      return false;
    } else {
      closure_7 = labIds.filter(DiscordLabsDefinitions.isDefinedLab);
      NOT_FETCHED = obj.FETCHED;
      closure_13.succeed();
    }
  },
  DISCORD_LABS_AVAILABLE_FETCH_FAILURE: function handleAvailableFetchFailure(requestId) {
    if (requestId.requestId !== c10) {
      return false;
    } else {
      NOT_FETCHED = obj.ERROR;
      const _Date = Date;
      const timestamp = Date.now();
      c14 = timestamp + closure_13.fail();
    }
  },
  DISCORD_LABS_SET_ENABLED_START: function handleSetEnabledStart(labId) {
    labId = labId.labId;
    const obj = {};
    ({ requestId, enabled } = labId);
    const merged = Object.assign(closure_12);
    obj[labId] = enabled;
    closure_12 = obj;
    const obj2 = {};
    const merged1 = Object.assign(closure_11);
    obj2[labId] = requestId;
    closure_11 = obj2;
  },
  DISCORD_LABS_SET_ENABLED_SUCCESS: function handleSetEnabledSuccess(labId) {
    labId = labId.labId;
    if (dependencyMap[labId] !== labId.requestId) {
      return false;
    } else {
      const _Object = Object;
      const _Object2 = Object;
      const entries = Object.entries(dependencyMap);
      dependencyMap = Object.fromEntries(
        entries.filter((item) => {
          [tmp] = item;
          return tmp !== labId;
        }),
      );
      const f109697 = (arg0) => {
        currentUser = currentUser.getCurrentUser();
        let enabled;
        if (currentUser != null) {
          const labs = currentUser.labs;
          if (labs != null) {
            if (labs[arg0] != null) {
              enabled = tmp3.enabled;
            }
          }
        }
        return (true === enabled) === closure_12[arg0];
      };
      const _Object3 = Object;
      const keys = Object.keys(closure_12);
      const found = keys.filter((item) => {
        let tmp2 = !tmp;
        if (null == closure_11[item]) {
          tmp2 = f109698(item);
        }
        return tmp2;
      });
      if (0 !== found.length) {
        closure_12 = found.reduce(withoutLab, closure_12);
      }
    }
  },
  DISCORD_LABS_SET_ENABLED_FAILURE: function handleSetEnabledFailure(labId) {
    labId = labId.labId;
    if (dependencyMap[labId] !== labId.requestId) {
      return false;
    } else {
      const _Object = Object;
      const _Object2 = Object;
      const entries = Object.entries(dependencyMap);
      dependencyMap = Object.fromEntries(
        entries.filter((item) => {
          [tmp] = item;
          return tmp !== labId;
        }),
      );
      const _Object3 = Object;
      const _Object4 = Object;
      const entries1 = Object.entries(closure_12);
      closure_12 = Object.fromEntries(
        entries1.filter((item) => {
          [tmp] = item;
          return tmp !== labId;
        }),
      );
    }
  },
  CURRENT_USER_UPDATE: function handleCurrentUserUpdate() {
    const f109697 = (arg0) => {
      currentUser = currentUser.getCurrentUser();
      let enabled;
      if (currentUser != null) {
        const labs = currentUser.labs;
        if (labs != null) {
          if (labs[arg0] != null) {
            enabled = tmp3.enabled;
          }
        }
      }
      return (true === enabled) === closure_12[arg0];
    };
    const keys = Object.keys(closure_12);
    const found = keys.filter((item) => {
      let tmp2 = !tmp;
      if (null == closure_11[item]) {
        tmp2 = f109698(item);
      }
      return tmp2;
    });
    let flag = 0 !== found.length;
    if (flag) {
      closure_12 = found.reduce(withoutLab, closure_12);
      flag = true;
    }
    return flag;
  },
  CONNECTION_OPEN: function handleConnectionOpen() {
    const f109698 = () => true;
    const keys = Object.keys(closure_12);
    const found = keys.filter((item) => {
      let tmp2 = !tmp;
      if (null == closure_11[item]) {
        tmp2 = f109698(item);
      }
      return tmp2;
    });
    let flag = 0 !== found.length;
    if (flag) {
      closure_12 = found.reduce(withoutLab, closure_12);
      flag = true;
    }
    return flag;
  },
  LOGOUT: function handleLogout() {
    closure_4 = [];
    set = new Set();
    closure_7 = [];
    NOT_FETCHED = obj.NOT_FETCHED;
    c9 = null;
    c10 = null;
    closure_11 = {};
    closure_12 = {};
    closure_13.succeed();
    c14 = 0;
  },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/discord_labs/DiscordLabsStore.tsx");

export default discordLabsStore;
export { FetchState };
