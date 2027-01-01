// discord_app/modules/conjure/views/ConjurePendingViewPlacementStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import ConjurePublishTypes from "../publish/ConjurePublishTypes.tsx";
import conjurePendingViewPlacement from "conjurePendingViewPlacement.tsx";
import _objectWithoutProperties from "../../../../_runtime/metro/00109__objectWithoutProperties.js";

require = fn;
function _toPropertyKey(obj) {
  let StringResult = obj;
  if (typeof obj === "object") {
    StringResult = obj;
    if (obj) {
      const _Symbol = Symbol;
      if (undefined !== obj[Symbol.toPrimitive]) {
        const call = tmp3.call;
        if (typeof call === "unknown") {
          let callResult = tmp3("string");
        } else {
          callResult = call(obj, "string");
        }
        StringResult = callResult;
        if (typeof callResult === "object") {
          const _TypeError = TypeError;
          const typeError = new TypeError("@@toPrimitive must return a primitive value.");
          throw typeError;
        }
      } else {
        const _String = String;
        StringResult = String(obj);
      }
    }
  }
  let text = StringResult;
  if (typeof StringResult !== "symbol") {
    text = `${tmp}`;
  }
  return text;
}
let obj = { byProject: {} };
let closure_6 = {};
const PersistedStore = initializeDefault.PersistedStore;
class ConjurePendingViewPlacementStore extends PersistedStore {}
const prototype = ConjurePendingViewPlacementStore.prototype;
prototype["initialize"] = function initialize() {
  closure_6 = {};
};
prototype["getState"] = function getState() {
  return obj3;
};
prototype["getPending"] = function getPending(arg0) {
  let tmp = obj3.byProject[arg0];
  if (tmp == null) {
    tmp = null;
  }
  return tmp;
};
ConjurePendingViewPlacementStore.displayName = "ConjurePendingViewPlacementStore";
ConjurePendingViewPlacementStore.persistKey = "ConjurePendingViewPlacement";
const conjurePendingViewPlacementStore = new ConjurePendingViewPlacementStore(DispatcherDefault, {
  CONJURE_PENDING_VIEW_PLACEMENT_SET: function handleSet(arg0) {
    ({ projectId, placement, baseRequestedAppLauncher } = arg0);
    if (null == placement) {
      delete tmp2[tmp];
      let flag2 = false;
      if (null != obj3.byProject[projectId]) {
        const byProject = obj3.byProject;
        items = [projectId];
        const obj2 = { byProject: _objectWithoutProperties(byProject, items.map(_toPropertyKey)) };
        obj3 = obj2;
        flag2 = true;
      }
      return flag2;
    } else {
      if (baseRequestedAppLauncher == null) {
        baseRequestedAppLauncher = null;
      }
      closure_6[projectId] = baseRequestedAppLauncher;
      let activity;
      if (obj3.byProject[projectId] != null) {
        activity = tmp4.activity;
      }
      let flag = activity !== placement.activity || tmp4.voiceChannel !== placement.voiceChannel;
      if (flag) {
        obj = { byProject: null };
        obj3 = {};
        const merged = Object.assign(obj3.byProject);
        obj3[projectId] = placement;
        obj.byProject = obj3;
        obj3 = obj;
        flag = true;
      }
      return flag;
    }
  },
  CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function handlePublishStatus(arg0) {
    ({ projectId, views } = arg0);
    if (null != obj3.byProject[projectId]) {
      if (null != views) {
        const activity = tmp5.activity;
        let voiceChannel = activity;
        let tmp6 = null != activity;
        if (tmp6) {
          const views2 = views.views;
          tmp6 = !views2.some((id) => id.id === voiceChannel);
        }
        if (!tmp6) {
          voiceChannel = tmp5.voiceChannel;
          let tmp7 = null != voiceChannel;
          if (tmp7) {
            const views3 = views.views;
            tmp7 = !views3.some((id) => id.id === voiceChannel);
          }
          if (!tmp7) {
            if (null != views.requestedAppLauncher) {
              let tmp18 = closure_6[projectId];
              if (tmp18 == null) {
                tmp18 = null;
              }
              let tmp19 = views.requestedAppLauncher !== tmp18;
              if (tmp19) {
                delete tmp2[tmp];
                let flag2 = false;
                if (null != obj3.byProject[projectId]) {
                  const byProject2 = obj3.byProject;
                  items = [projectId];
                  obj = { byProject: _objectWithoutProperties(byProject2, items.map(_toPropertyKey)) };
                  obj3 = obj;
                  flag2 = true;
                }
                tmp19 = flag2;
              }
              return tmp19;
            } else {
              let isConjureLiveResult = ConjurePublishTypes.isConjureLive(tmp4);
              if (isConjureLiveResult) {
                const result = conjurePendingViewPlacement.conjurePendingViewPlacementDiffers(views, tmp5);
                let tmp9 = !result;
                if (!result) {
                  delete tmp3[tmp];
                  let flag = false;
                  if (null != obj3.byProject[projectId]) {
                    const byProject = obj3.byProject;
                    const items1 = [projectId];
                    const obj2 = { byProject: _objectWithoutProperties(byProject, items1.map(_toPropertyKey)) };
                    obj3 = obj2;
                    flag = true;
                  }
                  tmp9 = flag;
                }
                isConjureLiveResult = tmp9;
                const tmp32Result = conjurePendingViewPlacement;
              }
              return isConjureLiveResult;
            }
          }
        }
        delete tmp2[tmp];
        let flag3 = false;
        if (null != obj3.byProject[projectId]) {
          const byProject3 = obj3.byProject;
          const items2 = [projectId];
          obj3 = { byProject: _objectWithoutProperties(byProject3, items2.map(_toPropertyKey)) };
          flag3 = true;
        }
        return flag3;
      }
    }
    return false;
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/views/ConjurePendingViewPlacementStore.tsx");

export default conjurePendingViewPlacementStore;
