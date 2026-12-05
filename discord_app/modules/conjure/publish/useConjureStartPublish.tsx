// === Module 18869: useConjureStartPublish ===

// Module 18869 (useConjureStartPublish)
import conjureAppInServer from "conjureAppInServer" /* 7785 */;
import useConjurePublishAction from "useConjurePublishAction" /* 10731 */;
import conjurePublishReview from "conjurePublishReview" /* 18870 */;
import conjureViewPlacement from "conjureViewPlacement" /* 18871 */;
import openConjurePublishReview from "openConjurePublishReview" /* 18873 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import noop from "module_19" /* 19 */;
import GuildStore from "GuildStore" /* 5057 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5370 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7764 */;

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
          const result = conjureAppInServer.conjureAllowableBotPermissions(project, guild, ConjureProjectStore.getIntegrationStatus(projectId));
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
};
export { startConjurePublish };