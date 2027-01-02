// discord_app/modules/conjure/publish/ConjureLastPublishStatusStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import discord_common_shallowEqual from "../../../../discord_common/js/packages/shallow-equal/shallowEqual.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";
import conjureViewsStatus from "../views/conjureViewsStatus.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const samePreviewBot = ConjurePublishStatusStore.samePreviewBot;
let obj = { statuses: [] };
let closure_4 = obj;
const PersistedStore = initializeDefault.PersistedStore;
class ConjureLastPublishStatusStore extends PersistedStore {}
const prototype = ConjureLastPublishStatusStore.prototype;
prototype["initialize"] = function initialize(arg0) {
  let tmp = arg0;
  if (arg0 == null) {
    tmp = obj;
  }
  closure_4 = tmp;
};
prototype["getState"] = function getState() {
  return closure_4;
};
prototype["getPublishStatus"] = function getPublishStatus(arg0) {
  closure_0 = arg0;
  const statuses = closure_4.statuses;
  const found = statuses.find((projectId) => projectId.projectId === closure_0);
  let status;
  if (found != null) {
    status = found.status;
  }
  if (status == null) {
    status = null;
  }
  return status;
};
ConjureLastPublishStatusStore.displayName = "ConjureLastPublishStatusStore";
ConjureLastPublishStatusStore.persistKey = "ConjureLastPublishStatus";
const conjureLastPublishStatusStore = new ConjureLastPublishStatusStore(DispatcherDefault, {
  CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function handleProjectPublishStatusUpdate(projectId) {
    projectId = projectId.projectId;
    ({ publishState, surface, previewAppChannels, newUiUnpublished } = projectId);
    if (newUiUnpublished === undefined) {
      newUiUnpublished = false;
    }
    let flag = projectId.safetyHold;
    if (flag === undefined) {
      flag = false;
    }
    let views = projectId.views;
    if (views === undefined) {
      views = null;
    }
    let previewBot = projectId.previewBot;
    if (previewBot === undefined) {
      previewBot = null;
    }
    const statuses = closure_4.statuses;
    const findIndexResult = statuses.findIndex((projectId) => projectId.projectId === projectId);
    let status;
    if (findIndexResult >= 0) {
      status = closure_4.statuses[findIndexResult].status;
    }
    let result = null != status && status.publishState === publishState && status.surface === surface;
    if (result) {
      result = discord_common_shallowEqual.areArraysShallowEqual(status.previewAppChannels, previewAppChannels);
    }
    if (result) {
      let flag2 = status.newUiUnpublished;
      if (flag2 == null) {
        flag2 = false;
      }
      result = flag2 === newUiUnpublished;
    }
    if (result) {
      let flag3 = status.safetyHold;
      if (flag3 == null) {
        flag3 = false;
      }
      result = flag3 === flag;
    }
    if (result) {
      let views1 = status.views;
      if (views1 == null) {
        views1 = null;
      }
      result = conjureViewsStatus.sameConjureViewsStatus(views1, views);
    }
    if (result) {
      let previewBot1 = status.previewBot;
      if (previewBot1 == null) {
        previewBot1 = null;
      }
      result = samePreviewBot(previewBot1, previewBot);
    }
    if (result) {
      if (findIndexResult === closure_4.statuses.length - 1) {
        return false;
      }
    }
    if (!result) {
      const obj3 = { publishState, surface, previewAppChannels, newUiUnpublished, safetyHold: flag, views, previewBot };
      status = obj3;
    }
    const statuses1 = closure_4.statuses;
    const obj4 = { statuses: null };
    items = [];
    items[
      HermesBuiltin.arraySpread(
        statuses1.filter((projectId) => projectId.projectId !== projectId),
        0,
      )
    ] = { projectId, status };
    obj4.statuses = items.slice(-20);
    closure_4 = obj4;
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    projectId = projectId.projectId;
    const statuses = closure_4.statuses;
    if (statuses.some((projectId) => projectId.projectId === projectId)) {
      obj = { statuses: null };
      const statuses1 = closure_4.statuses;
      obj.statuses = statuses1.filter((projectId) => projectId.projectId !== projectId);
      closure_4 = obj;
    } else {
      return false;
    }
  },
  LOGOUT: function handleLogout() {
    closure_4 = obj;
  },
});
let result = size.fileFinishedImporting("modules/conjure/publish/ConjureLastPublishStatusStore.tsx");

export default conjureLastPublishStatusStore;
