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
const PersistedStore = initializeDefault.PersistedStore;
class ConjurePendingViewPlacementStore extends PersistedStore {}
const prototype = ConjurePendingViewPlacementStore.prototype;
prototype["initialize"] = function initialize(arg0) {};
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
    ({ projectId, placement } = arg0);
    if (null == placement) {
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
      let activity;
      if (obj3.byProject[projectId] != null) {
        activity = tmp2.activity;
      }
      let flag = activity !== placement.activity || tmp2.voiceChannel !== placement.voiceChannel;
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
        const activity = tmp2.activity;
        let voiceChannel = activity;
        let tmp3 = null != activity;
        if (tmp3) {
          const views2 = views.views;
          tmp3 = !views2.some((id) => id.id === voiceChannel);
        }
        if (!tmp3) {
          voiceChannel = tmp2.voiceChannel;
          let tmp4 = null != voiceChannel;
          if (tmp4) {
            const views3 = views.views;
            tmp4 = !views3.some((id) => id.id === voiceChannel);
          }
          if (!tmp4) {
            let isConjureLiveResult = ConjurePublishTypes.isConjureLive(tmp);
            if (isConjureLiveResult) {
              const result = conjurePendingViewPlacement.conjurePendingViewPlacementDiffers(views, tmp2);
              let tmp9 = !result;
              if (!result) {
                let flag = false;
                if (null != obj3.byProject[projectId]) {
                  const byProject = obj3.byProject;
                  items = [projectId];
                  const obj2 = { byProject: _objectWithoutProperties(byProject, items.map(_toPropertyKey)) };
                  obj3 = obj2;
                  flag = true;
                }
                tmp9 = flag;
              }
              isConjureLiveResult = tmp9;
              const tmp5Result = conjurePendingViewPlacement;
            }
          }
          return isConjureLiveResult;
        }
        let flag2 = false;
        if (null != obj3.byProject[projectId]) {
          const byProject2 = obj3.byProject;
          const items1 = [projectId];
          obj3 = { byProject: _objectWithoutProperties(byProject2, items1.map(_toPropertyKey)) };
          flag2 = true;
        }
        isConjureLiveResult = flag2;
      }
    }
    return false;
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/views/ConjurePendingViewPlacementStore.tsx");

export default conjurePendingViewPlacementStore;
