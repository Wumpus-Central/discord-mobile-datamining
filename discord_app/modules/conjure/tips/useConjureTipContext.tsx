// discord_app/modules/conjure/tips/useConjureTipContext.tsx
import useConjurePublishActionDefault from "../publish/useConjurePublishAction.tsx";
import ConjurePublishTypes from "../publish/ConjurePublishTypes.tsx";
import conjureTipDismissals from "conjureTipDismissals.tsx";
import conjureTipImpressions from "conjureTipImpressions.tsx";
import conjureTipTurn from "conjureTipTurn.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";
import ConjureSettingsStore from "../settings/ConjureSettingsStore.tsx";

const require = globalThis.__r;

const useConjureRemixSettingsRequestDefault = tmp(19128);
require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/tips/useConjureTipContext.tsx");

export default function useConjureTipContext(projectId, arr, draftHasText, onAskForIdeas, memo) {
  _require = projectId;
  importDefault = arr;
  const tmp3 = useConjurePublishActionDefault(projectId);
  items = [UserStore];
  dependencyMap = require("initialize").useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const atResult = arr.at(-1);
  let entryActivityAtResult = null;
  if (null != atResult) {
    entryActivityAtResult = tmp4(19127).entryActivityAt(atResult);
    const tmp4Result = tmp4(19127);
  }
  let obj = require("initialize");
  const conjureChatVisitOpenedAt = require("conjurePublishEvalVisit").useConjureChatVisitOpenedAt(projectId);
  let bound = null;
  if (null != conjureChatVisitOpenedAt) {
    let num = entryActivityAtResult;
    if (entryActivityAtResult == null) {
      num = 0;
    }
    bound = Math.max(num, conjureChatVisitOpenedAt);
  }
  const tmp4Result16 = require("conjurePublishEvalVisit");
  const conjureTipClock = require("conjureTipClock").useConjureTipClock(entryActivityAtResult, memo);
  const tmp4Result17 = require("conjureTipClock");
  const bound1 = Math.max(conjureTipClock, require("conjureTipClock").useConjureTipClock(bound, memo));
  const tmp4Result18 = require("conjureTipClock");
  const tmp4Result19 = require("conjurePublishEval");
  const tmp12 = null != require("conjurePublishEval").useActiveConjurePublishEval(projectId);
  const conjurePublishEvalShownThisVisit =
    require("conjurePublishEvalVisit").useConjurePublishEvalShownThisVisit(projectId);
  const tmp4Result20 = require("conjurePublishEvalVisit");
  const items1 = [ConjurePublishStatusStore];
  const items2 = [projectId];
  const stateFromStores = require("initialize").useStateFromStores(
    items1,
    () => {
      let isProjectPublishingResult = ConjurePublishStatusStore.isProjectPublishing(closure_0);
      if (!isProjectPublishingResult) {
        const publishStatus = ConjurePublishStatusStore.getPublishStatus(closure_0);
        let publishing;
        if (publishStatus != null) {
          publishing = publishStatus.publishing;
        }
        isProjectPublishingResult = true === publishing;
      }
      return isProjectPublishingResult;
    },
    items2,
  );
  const tmp4Result21 = require("initialize");
  const items3 = [ConjurePublishStatusStore];
  const items4 = [projectId];
  const items5 = [arr];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items3,
    () => {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(closure_0);
      let publishState;
      if (publishStatus != null) {
        publishState = publishStatus.publishState;
      }
      let isConjureLiveResult = null != publishState;
      if (isConjureLiveResult) {
        isConjureLiveResult = ConjurePublishTypes.isConjureLive(publishState);
      }
      return isConjureLiveResult;
    },
    items4,
  );
  memo = num2.useMemo(() => conjureTipTurn.countSettledTurns(closure_1), items5);
  const tmp4Result22 = require("initialize");
  const newestSettledTurnResult = require("conjureTipTurn").newestSettledTurn(arr);
  const tmp4Result23 = require("conjureTipTurn");
  const tmp18 = null != require("conjurePendingPlan").pendingPlanRenderId(arr);
  let tmp19 = null;
  if (null != newestSettledTurnResult) {
    tmp19 = null;
    if (!tmp4Result25.hasOpenAsk(newestSettledTurnResult)) {
      tmp19 = newestSettledTurnResult;
    }
    tmp4Result25 = tmp4(19127);
  }
  let tmp20 = null;
  if (null != newestSettledTurnResult) {
    tmp20 = null;
    if (!tmp4Result26.hasBlockingAsk(newestSettledTurnResult)) {
      tmp20 = null;
      if (!tmp18) {
        tmp20 = newestSettledTurnResult;
      }
    }
    tmp4Result26 = tmp4(19127);
  }
  let type;
  if (atResult != null) {
    const projectEvent = atResult.projectEvent;
    if (projectEvent != null) {
      type = projectEvent.type;
    }
  }
  let projectEvent1 = null;
  if ("remixed" === type) {
    projectEvent1 = atResult.projectEvent;
  }
  let id;
  const tmp4Result24 = require("conjurePendingPlan");
  if (atResult != null) {
    id = atResult.id;
  }
  const tmpResultResult = useConjureRemixSettingsRequestDefault(projectId, projectEvent1, id);
  num2 = undefined;
  if (projectEvent1 != null) {
    const settings_keys = projectEvent1.settings_keys;
    if (settings_keys != null) {
      num2 = settings_keys.length;
    }
  }
  if (num2 == null) {
    num2 = 0;
  }
  let tmpResult = useConjureRemixSettingsRequestDefault;
  const items6 = [ConjureSettingsStore];
  const items7 = [num2, projectId];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items6,
    () => {
      let tmp = num2 > 0;
      if (tmp) {
        tmp = null == ConjureSettingsStore.getSettings(closure_0);
      }
      return tmp;
    },
    items7,
  );
  const tmp4Result27 = require("initialize");
  const conjureHostApprovals = require("ConjureHostApproval").useConjureHostApprovals(projectId);
  const tmp4Result28 = require("ConjureHostApproval");
  let hasRunningTurnResult = require("conjureTipTurn").hasRunningTurn(arr);
  if (!hasRunningTurnResult) {
    let hasOpenAskResult = null != newestSettledTurnResult;
    if (hasOpenAskResult) {
      hasOpenAskResult = tmp4(19127).hasOpenAsk(newestSettledTurnResult);
      const tmp4Result30 = tmp4(19127);
    }
    hasRunningTurnResult = hasOpenAskResult;
  }
  if (!hasRunningTurnResult) {
    hasRunningTurnResult = tmp18;
  }
  if (!hasRunningTurnResult) {
    let open;
    if (tmpResultResult != null) {
      open = tmpResultResult.open;
    }
    hasRunningTurnResult = true === open;
  }
  if (!hasRunningTurnResult) {
    hasRunningTurnResult = stateFromStores2;
  }
  if (!hasRunningTurnResult) {
    hasRunningTurnResult = 0 !== conjureHostApprovals.length;
  }
  const obj2 = {
    projectId,
    turn: tmp19,
    settledTurn: tmp20,
    publish: tmp3,
    draftHasText,
    agentIdle: !hasRunningTurnResult,
    idleMs: null,
    quietMs: null,
    justRemixed: null,
    publishEvalPending: null,
    publishEvalShown: null,
    isPublishing: null,
    isLive: null,
    settledTurns: null,
    messagesSinceShown: null,
    isDismissed: null,
    onAskForIdeas: null,
  };
  let num4 = 0;
  if (null != entryActivityAtResult) {
    const _Math = Math;
    num4 = Math.max(0, bound1 - entryActivityAtResult);
  }
  obj2.idleMs = num4;
  let num5 = 0;
  if (null != bound) {
    const _Math2 = Math;
    num5 = Math.max(0, bound1 - bound);
  }
  obj2.quietMs = num5;
  obj2.justRemixed = null != projectEvent1;
  obj2.publishEvalPending = tmp12;
  obj2.publishEvalShown = conjurePublishEvalShownThisVisit;
  obj2.isPublishing = stateFromStores;
  obj2.isLive = stateFromStores1;
  obj2.settledTurns = memo;
  obj2.messagesSinceShown = function messagesSinceShown(id) {
    const conjureTipShownAtResult = conjureTipImpressions.conjureTipShownAt(closure_0, id);
    let result = null;
    if (null != conjureTipShownAtResult) {
      result = conjureTipImpressions.countOwnMessagesSince(closure_1, conjureTipShownAtResult, closure_2);
      const tmpResult = conjureTipImpressions;
    }
    return result;
  };
  obj2.isDismissed = function isDismissed(forEach) {
    return conjureTipDismissals.isConjureTipDismissed(forEach, closure_0);
  };
  obj2.onAskForIdeas = onAskForIdeas;
  return obj2;
}
