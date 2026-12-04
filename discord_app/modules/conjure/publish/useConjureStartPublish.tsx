// discord_app/modules/conjure/publish/useConjureStartPublish.tsx
import conjureAppInServer from "../projects/conjureAppInServer.tsx";
import useConjurePublishAction from "useConjurePublishAction.tsx";
import conjurePublishReview from "conjurePublishReview.tsx";
import conjureViewPlacement from "../views/conjureViewPlacement.tsx";
import openConjurePublishReview from "openConjurePublishReview.native.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../stores/GuildStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

require = fn;
let closure_7 = async function _publishNow(arg0) {
  await require("useConjurePublishAction").runConjurePublishAction(closure_0, closure_1, closure_2);
  if (1 === tmp6) {
    c6 = 0;
    c3 = 3;
  } else if (arg0 === 1) {
    c3 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c6 = 0;
  }
  return value;
};
function startConjurePublish(projectId, entryPoint, context) {
  const project = ConjureProjectStore.getProject(projectId);
  let flag = false;
  if (null != project) {
    flag = false;
    if (true !== context.busy) {
      flag = false;
      if (!obj8.approvalPending(projectId)) {
        flag = false;
        if (!ConjurePublishStatusStore.isProjectPublishing(projectId)) {
          const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
          let guild = null;
          if (null != project.guild_id) {
            guild = GuildStore.getGuild(project.guild_id);
          }
          const result = conjureAppInServer.conjureAllowableBotPermissions(
            project,
            guild,
            ConjureProjectStore.getIntegrationStatus(projectId),
          );
          const tmp14Result = conjureAppInServer;
          let tmp6 = null != conjurePublishReview.conjurePublishReviewReason(project, publishStatus, result);
          if (!tmp6) {
            let safetyHold;
            if (publishStatus != null) {
              safetyHold = publishStatus.safetyHold;
            }
            let result1 = true !== safetyHold;
            if (result1) {
              let views;
              if (publishStatus != null) {
                views = publishStatus.views;
              }
              result1 = conjureViewPlacement.conjureViewPlacementNeeded(views);
              const tmp14Result4 = conjureViewPlacement;
            }
            tmp6 = result1;
          }
          flag = tmp6;
          const tmp14Result3 = conjurePublishReview;
        }
      }
      obj8 = useConjurePublishAction;
    }
  }
  if (flag) {
    const obj3 = { projectId, publishOptions: context, entryPoint };
    const result2 = openConjurePublishReview.openConjurePublishReview(obj3);
  } else {
    (function publishNow() {
      const self = this;
      const apply = closure_1_7.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })(projectId, entryPoint, context);
  }
}
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/useConjureStartPublish.tsx");

export default function useConjureStartPublish(arg0, arg1, arg2) {
  _require = arg0;
  dependencyMap = arg1;
  let context = arg2;
  if (arg2 == null) {
    context = noop.useContext(require("useConjurePublishAction").ConjurePublishActionContext);
  }
  items = [arg0, arg1, context];
  return noop.useCallback((entryPoint) => {
    disabled = null == closure_0;
    if (!disabled) {
      disabled = null == disabled;
    }
    if (!disabled) {
      disabled = null == context;
    }
    if (!disabled) {
      disabled = disabled.disabled;
    }
    if (!disabled) {
      startConjurePublish(closure_0, entryPoint, context);
    }
  }, items);
}
export { startConjurePublish };
