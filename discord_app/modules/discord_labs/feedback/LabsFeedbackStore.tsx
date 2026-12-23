// discord_app/modules/discord_labs/feedback/LabsFeedbackStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import isLabsFeedbackBypassEnabledDefault from "isLabsFeedbackBypassEnabled.tsx";
import LabsFeedbackGate from "LabsFeedbackGate.tsx";
import LabsFeedbackTypes from "LabsFeedbackTypes.tsx";
import DevSettingsStore from "../../devtools/dev_settings/DevSettingsStore.tsx";
import DeveloperExperimentStore from "../../../stores/DeveloperExperimentStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
let obj = { onSince: {}, promptedAt: {}, lastActivePromptAt: null };
let dependencyMap = {};
let id = null;
let closure_10 = null;
const PersistedStore = initializeDefault.PersistedStore;
class LabsFeedbackStore extends PersistedStore {}
const prototype = LabsFeedbackStore.prototype;
prototype["initialize"] = function initialize(arg0) {
  obj = UserStore;
  this.waitFor(DevSettingsStore, DeveloperExperimentStore, UserStore);
  closure_8 = {};
  closure_10 = null;
  const currentUser = UserStore.getCurrentUser();
  id = undefined;
  if (currentUser != null) {
    id = currentUser.id;
  }
  if (id == null) {
    id = null;
  }
  if (null != arg0) {
    const obj2 = {};
    const merged = Object.assign(obj);
    const merged1 = Object.assign(arg0);
    let tmp4 = obj2;
  } else {
    tmp4 = obj;
  }
  obj = tmp4;
  const currentUser1 = obj.getCurrentUser();
  let labs;
  if (currentUser1 != null) {
    labs = currentUser1.labs;
  }
  if (null != labs) {
    labs = currentUser1.labs;
    const _Object = Object;
    const _Object2 = Object;
    const entries = Object.entries(obj.onSince);
    const fromEntriesResult = Object.fromEntries(
      entries.filter((item) => {
        [tmp] = item;
        let enabled;
        if (labs[tmp] != null) {
          enabled = tmp2.enabled;
        }
        return true === enabled;
      }),
    );
    const _Object3 = Object;
    const _Object4 = Object;
    if (Object.keys(fromEntriesResult).length !== Object.keys(obj.onSince).length) {
      const obj3 = {};
      const merged2 = Object.assign(obj);
      obj3.onSince = fromEntriesResult;
      obj = obj3;
    }
  }
};
prototype["getState"] = function getState() {
  return obj;
};
prototype["getOnSince"] = function getOnSince(arg0) {
  let tmp = obj.onSince[arg0];
  if (tmp == null) {
    tmp = null;
  }
  return tmp;
};
prototype["getLastTypedAt"] = function getLastTypedAt() {
  return closure_10;
};
LabsFeedbackStore.displayName = "LabsFeedbackStore";
LabsFeedbackStore.persistKey = "LabsFeedbackStore";
const labsFeedbackStore = new LabsFeedbackStore(DispatcherDefault, {
  LOGOUT: function resetAccount() {
    closure_8 = {};
    closure_10 = null;
    id = null;
    return true;
  },
  CONNECTION_OPEN: function handleConnectionOpen() {
    obj = UserStore;
    const currentUser = UserStore.getCurrentUser();
    id = undefined;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    let tmp3 = null != id;
    if (tmp3) {
      tmp3 = id !== id;
    }
    if (tmp3) {
      closure_8 = {};
      closure_10 = null;
      id = null;
    }
    const currentUser1 = obj.getCurrentUser();
    let labs;
    if (currentUser1 != null) {
      labs = currentUser1.labs;
    }
    let flag = false;
    if (null != labs) {
      labs = currentUser1.labs;
      const _Object = Object;
      const _Object2 = Object;
      const entries = Object.entries(obj.onSince);
      const fromEntriesResult = Object.fromEntries(
        entries.filter((item) => {
          [tmp] = item;
          let enabled;
          if (labs[tmp] != null) {
            enabled = tmp2.enabled;
          }
          return true === enabled;
        }),
      );
      const _Object3 = Object;
      const _Object4 = Object;
      let flag2 = Object.keys(fromEntriesResult).length !== Object.keys(obj.onSince).length;
      if (flag2) {
        const obj2 = {};
        const merged = Object.assign(obj);
        obj2.onSince = fromEntriesResult;
        obj = obj2;
        flag2 = true;
      }
      flag = flag2;
    }
    if (!flag) {
      flag = tmp3;
    }
    return flag;
  },
  CURRENT_USER_UPDATE: function handleCurrentUserUpdate(user) {
    obj = UserStore;
    const currentUser = UserStore.getCurrentUser();
    id = undefined;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    let tmp3 = null != id;
    if (tmp3) {
      tmp3 = id !== id;
    }
    if (tmp3) {
      closure_8 = {};
      closure_10 = null;
      id = null;
    }
    let tmp6 = tmp3;
    if (null != user.user.labs) {
      const currentUser1 = obj.getCurrentUser();
      let labs;
      if (currentUser1 != null) {
        labs = currentUser1.labs;
      }
      let flag = false;
      if (null != labs) {
        labs = currentUser1.labs;
        const _Object = Object;
        const _Object2 = Object;
        const entries = Object.entries(obj.onSince);
        const fromEntriesResult = Object.fromEntries(
          entries.filter((item) => {
            [tmp] = item;
            let enabled;
            if (labs[tmp] != null) {
              enabled = tmp2.enabled;
            }
            return true === enabled;
          }),
        );
        const _Object3 = Object;
        const _Object4 = Object;
        let flag2 = Object.keys(fromEntriesResult).length !== Object.keys(obj.onSince).length;
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(obj);
          obj2.onSince = fromEntriesResult;
          obj = obj2;
          flag2 = true;
        }
        flag = flag2;
      }
      if (!flag) {
        flag = tmp3;
      }
      tmp6 = flag;
    }
    return tmp6;
  },
  DISCORD_LABS_SET_ENABLED_START: function handleSetEnabledStart(arg0) {
    ({ requestId, labId, enabled } = arg0);
    const currentUser = UserStore.getCurrentUser();
    id = undefined;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    let tmp3 = null != id;
    if (tmp3) {
      tmp3 = id !== id;
    }
    if (tmp3) {
      closure_8 = {};
      closure_10 = null;
      id = null;
    }
    if (null != id) {
      obj = {};
      const merged = Object.assign(closure_8);
      const obj2 = { requestId, enabled };
      obj[labId] = obj2;
      closure_8 = obj;
    }
    return tmp3;
  },
  DISCORD_LABS_SET_ENABLED_SUCCESS: function handleSetEnabledSuccess(labId) {
    labId = labId.labId;
    const currentUser = UserStore.getCurrentUser();
    id = undefined;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    let tmp3 = null != id;
    if (tmp3) {
      tmp3 = id !== id;
    }
    if (tmp3) {
      dependencyMap = {};
      closure_10 = null;
      id = null;
    }
    let requestId;
    if (dependencyMap[labId] != null) {
      requestId = tmp6.requestId;
    }
    if (requestId !== labId.requestId) {
      return tmp3;
    } else {
      let nowResult = globalThis;
      const _Object3 = Object;
      const _Object4 = Object;
      const entries = Object.entries(dependencyMap);
      dependencyMap = Object.fromEntries(
        entries.filter((item) => {
          [tmp] = item;
          return tmp !== labId;
        }),
      );
      const obj2 = {};
      const merged = Object.assign(obj);
      let _Date = obj.onSince;
      if (tmp6.enabled) {
        obj = {};
        const merged1 = Object.assign(_Date);
        _Date = nowResult.Date;
        nowResult = _Date.now();
        obj[labId] = nowResult;
        obj2.onSince = obj;
        let tmp8 = obj2;
      } else {
        const _Object = Object;
        const _Object2 = Object;
        const entries1 = Object.entries(_Date);
        obj2.onSince = Object.fromEntries(
          entries1.filter((item) => {
            [tmp] = item;
            return tmp !== labId;
          }),
        );
        tmp8 = obj2;
      }
      obj = tmp8;
    }
  },
  DISCORD_LABS_SET_ENABLED_FAILURE: function handleSetEnabledFailure(labId) {
    labId = labId.labId;
    const currentUser = UserStore.getCurrentUser();
    id = undefined;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    let tmp3 = null != id;
    if (tmp3) {
      tmp3 = id !== id;
    }
    if (tmp3) {
      dependencyMap = {};
      closure_10 = null;
      id = null;
    }
    let requestId;
    if (dependencyMap[labId] != null) {
      requestId = tmp6.requestId;
    }
    if (requestId === labId.requestId) {
      const _Object = Object;
      const _Object2 = Object;
      const entries = Object.entries(dependencyMap);
      dependencyMap = Object.fromEntries(
        entries.filter((item) => {
          [tmp] = item;
          return tmp !== labId;
        }),
      );
    }
    return tmp3;
  },
  DISCORD_LABS_FEEDBACK_PROMPT_SHOWN: function handlePromptShown(arg0) {
    ({ surface, shownAt } = arg0);
    ({ labId, promptVersion } = arg0);
    const tmp2 = isLabsFeedbackBypassEnabledDefault();
    let flag = !tmp2;
    if (!tmp2) {
      obj = {};
      const merged = Object.assign(obj);
      const obj2 = {};
      const merged1 = Object.assign(obj.promptedAt);
      obj2[LabsFeedbackGate.getPromptKey(labId, promptVersion, surface)] = shownAt;
      obj.promptedAt = obj2;
      if (!obj4.isActiveSurface(surface)) {
        shownAt = obj.lastActivePromptAt;
      }
      obj.lastActivePromptAt = shownAt;
      flag = true;
      obj4 = LabsFeedbackTypes;
    }
    return flag;
  },
  TYPING_START_LOCAL: function handleTypingStartLocal() {
    closure_10 = Date.now();
    return false;
  },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/discord_labs/feedback/LabsFeedbackStore.tsx");

export default labsFeedbackStore;
