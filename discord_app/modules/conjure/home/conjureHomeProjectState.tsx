// discord_app/modules/conjure/home/conjureHomeProjectState.tsx
import _modDef4381 from "../intl/ConjureUntranslated.messages.js";
import getTimestampString from "../../notification_center/getTimestampString.tsx";
import conjureUnread from "../chat/conjureUnread.tsx";
import conjureProjectMute from "../projects/conjureProjectMute.tsx";
import ConjurePublishTypes from "../publish/ConjurePublishTypes.tsx";
import UserSettingsProtoStore from "../../user_settings/UserSettingsProtoStore.tsx";
import ReadStateStore from "../../../stores/ReadStateStore.tsx";
import ConjureChatStore from "../chat/ConjureChatStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";

const require = globalThis.__r;
const getTimestampStringDefault = getTimestampString;

require = fn;
function getFullFormatterWithWeeks() {
  const obj = {};
  const merged = Object.assign(getTimestampString.getFullFormatter());
  obj.weeks = _modDef4381["ArVv/D"];
  return obj;
}
function readConjureHomeProjectState(id) {
  const isProjectDeletingResult = ConjureProjectStore.isProjectDeleting(id);
  const isThinkingResult = ConjureChatStore.isThinking(id);
  let result = conjureUnread.isConjureProjectUnread(id);
  if (result) {
    result = !conjureProjectMute.isConjureProjectMuted(UserSettingsProtoStore.settings, id);
    const tmp3Result = conjureProjectMute;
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
    if (!isThinkingResult) {
      let str3 = "unread";
      if (!result) {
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
let items = [ConjureProjectStore, ConjureChatStore, ReadStateStore, UserSettingsProtoStore, ConjurePublishStatusStore];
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
export function conjureProjectActivityTimeLabel(project, abbreviated) {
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
    if ("full" === abbreviated) {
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
  let result = id(10836).conjureProjectHasBuild(project, null);
  dependencyMap = result;
  const obj = id(10836);
  items = [id, num > 0, result];
  return id(504).useStateFromStoresObject(
    items,
    () => {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(id);
      let publishState;
      if (publishStatus != null) {
        publishState = publishStatus.publishState;
      }
      if (publishState == null) {
        publishState = null;
      }
      let str = "in_progress";
      if (!ConjureChatStore.isThinking(id)) {
        if (null == publishState) {
          if (null == publishState) {
            let str6 = "draft";
            let str5 = str6;
          } else {
            ConjurePublishTypes;
          }
          str6 = "published";
        } else {
          let tmp5 = "nothing_built" === publishState;
          if (!tmp5) {
            tmp5 = "not_live" === publishState;
          }
          if (!tmp5) {
            tmp5 = "live_outdated" === publishState;
          }
          str5 = "draft";
        }
        str = str5;
      }
      const obj2 = { status: str, unread: null, deleting: null, started: null };
      result = conjureUnread.isConjureProjectUnread(id);
      if (result) {
        result = !conjureProjectMute.isConjureProjectMuted(UserSettingsProtoStore.settings, id);
        const tmp8Result = conjureProjectMute;
      }
      obj2.unread = result;
      obj2.deleting = ConjureProjectStore.isProjectDeleting(id);
      if (null != publishState) {
        let tmp12 = "nothing_built" !== publishState;
      } else {
        tmp12 = result;
      }
      obj2.started = tmp12;
      return obj2;
    },
    items,
  );
}
