// discord_app/modules/conjure/server_workspace/conjureServerProjectSidebar.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import preloaded_user_settings from "../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/preloaded_user_settings.tsx";
import conjureChatTurns from "../chat/conjureChatTurns.tsx";
import conjureUnread from "../chat/conjureUnread.tsx";
import ConjureTurnStart from "../chat/ConjureTurnStart.tsx";
import conjureRailActivity from "../rail/conjureRailActivity.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import UserSettingsProtoStore from "../../user_settings/UserSettingsProtoStore.tsx";
import ReadStateStore from "../../../stores/ReadStateStore.tsx";
import ConjureChatStore from "../chat/ConjureChatStore.tsx";
import ConjureServerProjectActivityStore from "ConjureServerProjectActivityStore.tsx";
import ConjureServerProjectVisitStore from "ConjureServerProjectVisitStore.tsx";

const require = globalThis.__r;

require = fn;
let c8 = 1800000;
let items = [
  ConjureServerProjectActivityStore,
  ConjureServerProjectVisitStore,
  ConjureChatStore,
  ReadStateStore,
  UserSettingsProtoStore,
];
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/server_workspace/conjureServerProjectSidebar.tsx");

export const CONJURE_SERVER_PROJECT_RECENT_WINDOW_MS = 1800000;
export const CONJURE_SERVER_PROJECT_SIDEBAR_STORES = items;
export function isConjureServerProjectDismissed(id) {
  const conjure = UserSettingsProtoStore.settings.conjure;
  let sidebarDismissedAt;
  if (conjure != null) {
    if (conjure.projects[id] != null) {
      sidebarDismissedAt = tmp2.sidebarDismissedAt;
    }
  }
  let num = 0;
  if (null != sidebarDismissedAt) {
    const _Number = Number;
    num = Number(sidebarDismissedAt);
  }
  let tmp4 = null;
  if (num > 0) {
    tmp4 = num;
  }
  if (null != tmp4) {
    if (!obj3.isConjureProjectUnread(id)) {
      const findOpenTurnResult = conjureChatTurns.findOpenTurn(ConjureChatStore.getMessages(id));
      let conjureTurnStartedAtResult = null;
      if (null != findOpenTurnResult) {
        conjureTurnStartedAtResult = ConjureTurnStart.conjureTurnStartedAt(findOpenTurnResult);
        const tmp17Result2 = ConjureTurnStart;
      }
      items = [conjureTurnStartedAtResult, ConjureServerProjectActivityStore.getTurnStartedAt(id)];
      const found = items.filter((item) => null != item);
      let applyResult = null;
      if (found.length > 0) {
        const _Math = Math;
        const items1 = [];
        HermesBuiltin.arraySpread(found, 0);
        const _Math2 = Math;
        applyResult = HermesBuiltin.apply(items1, Math);
      }
      return null == applyResult || applyResult <= tmp4;
    }
    obj3 = conjureUnread;
  }
  return false;
}
export function readConjureServerProjectRecentUntil(id) {
  const visit = ConjureServerProjectVisitStore.getVisit(id);
  if (null == visit) {
    return null;
  } else {
    const conjure = UserSettingsProtoStore.settings.conjure;
    let sidebarDismissedAt;
    if (conjure != null) {
      if (conjure.projects[id] != null) {
        sidebarDismissedAt = tmp2.sidebarDismissedAt;
      }
    }
    let num2 = 0;
    if (null != sidebarDismissedAt) {
      const _Number = Number;
      num2 = Number(sidebarDismissedAt);
    }
    let tmp5 = null;
    if (num2 > 0) {
      tmp5 = num2;
    }
    if (null == tmp5) {
      let num3 = Infinity;
      if (null != visit.closedAt) {
        num3 = visit.closedAt + c8;
      }
      let tmp6 = num3;
    } else {
      tmp6 = null;
    }
    return tmp6;
  }
}
export function visitConjureServerProject(c4, open) {
  DispatcherDefault.dispatch({ type: "CONJURE_SERVER_PROJECT_VISIT", projectId, open });
}
export function dismissConjureServerProject(id) {
  _require = id;
  closure_1 = Date.now();
  require("conjureUnread").ackConjureProject(id);
  const PreloadedUserSettingsActionCreators =
    require("UserSettingsProtoActionCreators").PreloadedUserSettingsActionCreators;
  PreloadedUserSettingsActionCreators.updateAsync(
    "conjure",
    async (projects) => {
      const entries = Object.entries(projects.projects);
      while (tmp4 !== undefined) {
        let tmp7 = _slicedToArray(tmp5, 2);
        [tmp8, tmp10] = tmp7;
        let _Number = Number;
        let NumberResult = Number(tmp10.sidebarDismissedAt);
        let tmp14 = tmp8 === closure_0;
        if (!tmp14) {
          tmp14 = NumberResult <= 0;
        }
        if (!tmp14) {
          tmp14 = closure_1 - NumberResult < c8;
        }
        if (!tmp14) {
          let obj = conjureRailActivity;
          if (null == obj.readConjureRailActivity(tmp8)) {
            if (tmp10.muted) {
              tmp10.sidebarDismissedAt = "0";
            } else {
              projects = projects.projects;
              delete tmp2[tmp];
            }
          }
        }
        continue;
      }
      const ConjureProjectSettings = preloaded_user_settings.ConjureProjectSettings;
      const obj2 = {};
      const merged = Object.assign(projects.projects[closure_0]);
      obj2.sidebarDismissedAt = String(closure_1);
      projects.projects[closure_0] = ConjureProjectSettings.create(obj2);
      tmp4 = entries[Symbol.iterator]();
    },
    require("UserSettingsProtoActionCreators").UserSettingsDelay.INFREQUENT_USER_ACTION,
  );
}
