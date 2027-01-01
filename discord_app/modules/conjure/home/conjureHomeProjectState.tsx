// === Module 15208: conjureHomeProjectState ===

// Module 15208 (conjureHomeProjectState)
import _modDef4499 from "module_4499" /* 4499 */;
import getTimestampString from "getTimestampString" /* 6350 */;
import conjureUnread from "conjureUnread" /* 7998 */;
import conjureProjectMute from "conjureProjectMute" /* 7999 */;
import ConjureRemixStoreDefault from "ConjureRemixStore" /* 8066 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 11061 */;
import conjureRailActivity from "conjureRailActivity" /* 11555 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import ReadStateStore from "ReadStateStore" /* 5577 */;
import ConjureChatStore from "ConjureChatStore" /* 7981 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8006 */;

const require = globalThis.__r;
const getTimestampStringDefault = getTimestampString;

require = fn;
function getFullFormatterWithWeeks() {
  const obj = {};
  const merged = Object.assign(getTimestampString.getFullFormatter());
  obj.weeks = _modDef4499["ArVv/D"];
  return obj;
}
function readConjureHomeProjectState(id) {
  const isProjectDeletingResult = ConjureProjectStore.isProjectDeleting(id);
  const result = conjureRailActivity.isConjureProjectWorking(id);
  let result1 = conjureUnread.isConjureProjectUnread(id);
  if (result1) {
    result1 = !conjureProjectMute.isConjureProjectMuted(UserSettingsProtoStore.settings, id);
    const tmp2Result = conjureProjectMute;
  }
  const publishStatus = ConjurePublishStatusStore.getPublishStatus(id);
  let publishState;
  if (publishStatus != null) {
    publishState = publishStatus.publishState;
  }
  if (publishState == null) {
    publishState = null;
  }
  let flag = isProjectDeletingResult;
  if (isProjectDeletingResult === undefined) {
    flag = false;
  }
  let str = "deleting";
  if (!flag) {
    let str2 = "in_progress";
    if (!result) {
      let str3 = "unread";
      if (!result1) {
        let tmp9 = "nothing_built" === publishState;
        if (!tmp9) {
          tmp9 = "not_live" === publishState;
        }
        if (!tmp9) {
          tmp9 = "live_outdated" === publishState;
        }
        let str7 = "default";
        if (tmp9) {
          str7 = "draft";
        }
        str3 = str7;
      }
      str2 = str3;
    }
    str = str2;
  }
  return str;
}
let items = [ConjureProjectStore, ConjureChatStore, ConjureRemixStoreDefault, ReadStateStore, UserSettingsProtoStore, ConjurePublishStatusStore];
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/home/conjureHomeProjectState.tsx");

export function hasConjureUnpublishedChanges(arg0) {
  let tmp = "nothing_built" === arg0;
  if (!tmp) {
    tmp = "not_live" === arg0;
  }
  if (!tmp) {
    tmp = "live_outdated" === arg0;
  }
  return tmp;
}
export function conjureHomeProjectState(deleting) {
  let flag = deleting.deleting;
  if (flag === undefined) {
    flag = false;
  }
  const publishState = deleting.publishState;
  let str = "deleting";
  if (!flag) {
    let str2 = "in_progress";
    if (!tmp) {
      let str3 = "unread";
      if (!tmp2) {
        let tmp3 = "nothing_built" === publishState;
        if (!tmp3) {
          tmp3 = "not_live" === publishState;
        }
        if (!tmp3) {
          tmp3 = "live_outdated" === publishState;
        }
        let str7 = "default";
        if (tmp3) {
          str7 = "draft";
        }
        str3 = str7;
      }
      str2 = str3;
    }
    str = str2;
  }
  return str;
}
export function conjureHomeProjectShowsDraft(conjureHomeProjectState, stateFromStores) {
  let tmp = "in_progress" !== conjureHomeProjectState;
  if (tmp) {
    tmp = "deleting" !== conjureHomeProjectState;
  }
  if (tmp) {
    let tmp3 = "nothing_built" === stateFromStores;
    if (!tmp3) {
      tmp3 = "not_live" === stateFromStores;
    }
    if (!tmp3) {
      tmp3 = "live_outdated" === stateFromStores;
    }
    tmp = tmp3;
  }
  return tmp;
}
export function conjureProjectActivityTimeLabel(project, full) {
  if (null != project.updated_at) {
    const _Date = Date;
    let _NaN = Date.parse(project.updated_at);
  } else {
    const _Number = Number;
    _NaN = Number.NaN;
  }
  if (Number.isNaN(_NaN)) {
    return null;
  } else {
    const obj = { since: _NaN, getFormatter: null, includeWeeks: true };
    if ("full" === full) {
      let getAbbreviatedFormatter = getFullFormatterWithWeeks;
    } else {
      getAbbreviatedFormatter = getTimestampString.getAbbreviatedFormatter;
    }
    obj.getFormatter = getAbbreviatedFormatter;
    getTimestampStringDefault(obj);
  }
}
export const CONJURE_HOME_PROJECT_STATE_STORES = items;
export { readConjureHomeProjectState };
export function useConjureHomeProjectState(id) {
  _require = id;
  items = [id];
  return require("initialize").useStateFromStores(items, () => readConjureHomeProjectState(closure_0), items);
}
export function conjureProjectStatus(publishState) {
  publishState = publishState.publishState;
  let str = "in_progress";
  if (!publishState.thinking) {
    if (null == publishState) {
      if (null == publishState) {
        let str6 = "draft";
        let str5 = str6;
      } else {
        ConjurePublishTypes;
      }
      str6 = "published";
    } else {
      let tmp3 = "nothing_built" === publishState;
      if (!tmp3) {
        tmp3 = "not_live" === publishState;
      }
      if (!tmp3) {
        tmp3 = "live_outdated" === publishState;
      }
      str5 = "draft";
    }
    str = str5;
  }
  return str;
}
export function useConjureProjectItemState(project) {
  const id = project.id;
  const supported_surfaces = project.supported_surfaces;
  let num;
  if (supported_surfaces != null) {
    num = supported_surfaces.length;
  }
  if (num == null) {
    num = 0;
  }
  closure_1 = tmp;
  let result = id(11061).conjureProjectHasBuild(project, null);
  dependencyMap = result;
  let obj = id(11061);
  items = [id, num > 0, result];
  return id(504).useStateFromStoresObject(items, () => {
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(id);
    let publishState;
    if (publishStatus != null) {
      publishState = publishStatus.publishState;
    }
    if (publishState == null) {
      publishState = null;
    }
    let str = "in_progress";
    if (!obj.isConjureProjectWorking(id)) {
      if (null == publishState) {
        if (null == publishState) {
          let str6 = "draft";
          let str5 = str6;
        } else {
          ConjurePublishTypes;
        }
        str6 = "published";
      } else {
        let tmp7 = "nothing_built" === publishState;
        if (!tmp7) {
          tmp7 = "not_live" === publishState;
        }
        if (!tmp7) {
          tmp7 = "live_outdated" === publishState;
        }
        str5 = "draft";
      }
      str = str5;
    }
    const obj2 = { status: str, unread: null, deleting: null, started: null };
    obj = conjureRailActivity;
    result = conjureUnread.isConjureProjectUnread(id);
    if (result) {
      result = !conjureProjectMute.isConjureProjectMuted(UserSettingsProtoStore.settings, id);
      const tmp4Result4 = conjureProjectMute;
    }
    obj2.unread = result;
    obj2.deleting = ConjureProjectStore.isProjectDeleting(id);
    if (null != publishState) {
      let tmp10 = "nothing_built" !== publishState;
    } else {
      tmp10 = result;
    }
    obj2.started = tmp10;
    return obj2;
  }, items);
}