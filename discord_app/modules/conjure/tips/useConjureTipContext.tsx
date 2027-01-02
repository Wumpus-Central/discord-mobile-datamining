// discord_app/modules/conjure/tips/useConjureTipContext.tsx
import conjureBotPermissions from "../publish/conjureBotPermissions.tsx";
import ConjurePublishTypes from "../publish/ConjurePublishTypes.tsx";
import useConjurePublishActionDefault from "../publish/useConjurePublishAction.tsx";
import useConjurePublishUpdateDefault from "../publish/useConjurePublishUpdate.tsx";
import conjureTipDismissals from "conjureTipDismissals.tsx";
import conjureTipImpressions from "conjureTipImpressions.tsx";
import conjureTipTurn from "conjureTipTurn.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";
import ConjureTurnedOffBotPermissionsStore from "../publish/ConjureTurnedOffBotPermissionsStore.tsx";
import ConjureSettingsStore from "../settings/ConjureSettingsStore.tsx";

const require = globalThis.__r;

const useConjureRemixSettingsRequestDefault = tmp(19773);
require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/tips/useConjureTipContext.tsx");

export default function useConjureTipContext(projectId, arr, draftHasText, onAskForIdeas, memo) {
  _require = projectId;
  importDefault = arr;
  const tmp3 = useConjurePublishActionDefault(projectId);
  const tmp4 = useConjurePublishUpdateDefault(projectId, tmp3);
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
    entryActivityAtResult = tmp5(19772).entryActivityAt(atResult);
    const tmp5Result = tmp5(19772);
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
  const tmp5Result17 = require("conjurePublishEvalVisit");
  const conjureTipClock = require("conjureTipClock").useConjureTipClock(entryActivityAtResult, memo);
  const tmp5Result18 = require("conjureTipClock");
  const bound1 = Math.max(conjureTipClock, require("conjureTipClock").useConjureTipClock(bound, memo));
  const tmp5Result19 = require("conjureTipClock");
  const tmp5Result20 = require("conjurePublishEval");
  const tmp13 = null != require("conjurePublishEval").useActiveConjurePublishEval(projectId);
  const conjurePublishEvalShownThisVisit =
    require("conjurePublishEvalVisit").useConjurePublishEvalShownThisVisit(projectId);
  const tmp5Result21 = require("conjurePublishEvalVisit");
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
  const tmp5Result22 = require("initialize");
  const items3 = [ConjurePublishStatusStore];
  const items4 = [projectId];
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
  const tmp5Result23 = require("initialize");
  const items5 = [ConjureProjectStore, ConjureTurnedOffBotPermissionsStore];
  const items6 = [projectId];
  const tmp5Result24 = require("initialize");
  const items7 = [arr];
  [tmp18, tmp19] = num2(
    require("initialize").useStateFromStoresArray(
      items5,
      () => {
        const project = ConjureProjectStore.getProject(closure_0);
        let install_scope;
        if (project != null) {
          install_scope = project.install_scope;
        }
        if ("guild" !== install_scope) {
          return [null, null];
        } else {
          const result = conjureBotPermissions.conjurePendingBotPermissions(
            ConjureProjectStore.getIntegrationStatus(closure_0),
          );
          const turnedOffBotPermissions = ConjureTurnedOffBotPermissionsStore.getTurnedOffBotPermissions(closure_0);
          items = [result];
          let result1 = null;
          if (null != result) {
            result1 = null;
            if (null != turnedOffBotPermissions) {
              result1 = conjureBotPermissions.conjureBotPermissionsWithin(result, turnedOffBotPermissions);
              const tmp4Result = conjureBotPermissions;
            }
          }
          items[1] = result1;
          return items;
        }
      },
      items6,
    ),
    2,
  );
  memo = noop.useMemo(() => conjureTipTurn.countSettledTurns(closure_1), items7);
  const tmp17 = num2(
    require("initialize").useStateFromStoresArray(
      items5,
      () => {
        const project = ConjureProjectStore.getProject(closure_0);
        let install_scope;
        if (project != null) {
          install_scope = project.install_scope;
        }
        if ("guild" !== install_scope) {
          return [null, null];
        } else {
          const result = conjureBotPermissions.conjurePendingBotPermissions(
            ConjureProjectStore.getIntegrationStatus(closure_0),
          );
          const turnedOffBotPermissions = ConjureTurnedOffBotPermissionsStore.getTurnedOffBotPermissions(closure_0);
          items = [result];
          let result1 = null;
          if (null != result) {
            result1 = null;
            if (null != turnedOffBotPermissions) {
              result1 = conjureBotPermissions.conjureBotPermissionsWithin(result, turnedOffBotPermissions);
              const tmp4Result = conjureBotPermissions;
            }
          }
          items[1] = result1;
          return items;
        }
      },
      items6,
    ),
    2,
  );
  const newestSettledTurnResult = require("conjureTipTurn").newestSettledTurn(arr);
  const tmp5Result25 = require("conjureTipTurn");
  const tmp22 = null != require("conjurePendingPlan").pendingPlanRenderId(arr);
  let tmp23 = null;
  if (null != newestSettledTurnResult) {
    tmp23 = null;
    if (!tmp5Result27.hasOpenAsk(newestSettledTurnResult)) {
      tmp23 = newestSettledTurnResult;
    }
    tmp5Result27 = tmp5(19772);
  }
  let tmp24 = null;
  if (null != newestSettledTurnResult) {
    tmp24 = null;
    if (!tmp5Result28.hasBlockingAsk(newestSettledTurnResult)) {
      tmp24 = null;
      if (!tmp22) {
        tmp24 = newestSettledTurnResult;
      }
    }
    tmp5Result28 = tmp5(19772);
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
  const tmp5Result26 = require("conjurePendingPlan");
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
  const items8 = [ConjureSettingsStore];
  const items9 = [num2, projectId];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items8,
    () => {
      let tmp = num2 > 0;
      if (tmp) {
        tmp = null == ConjureSettingsStore.getSettings(closure_0);
      }
      return tmp;
    },
    items9,
  );
  const tmp5Result29 = require("initialize");
  const conjureHostApprovals = require("ConjureHostApproval").useConjureHostApprovals(projectId);
  const tmp5Result30 = require("ConjureHostApproval");
  let hasRunningTurnResult = require("conjureTipTurn").hasRunningTurn(arr);
  if (!hasRunningTurnResult) {
    let hasOpenAskResult = null != newestSettledTurnResult;
    if (hasOpenAskResult) {
      hasOpenAskResult = tmp5(19772).hasOpenAsk(newestSettledTurnResult);
      const tmp5Result32 = tmp5(19772);
    }
    hasRunningTurnResult = hasOpenAskResult;
  }
  if (!hasRunningTurnResult) {
    hasRunningTurnResult = tmp22;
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
    turn: tmp23,
    settledTurn: tmp24,
    publish: tmp3,
    updatePending: tmp4,
    pendingBotPermissions: tmp18,
    turnedOffBotPermissions: tmp19,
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
    canSend: null,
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
  obj2.publishEvalPending = tmp13;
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
  obj2.canSend = null != onAskForIdeas;
  obj2.onAskForIdeas = onAskForIdeas;
  return obj2;
}
