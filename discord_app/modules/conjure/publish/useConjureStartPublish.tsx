// discord_app/modules/conjure/publish/useConjureStartPublish.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureManagedCopyStore from "../managed_copy/ConjureManagedCopyStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

const require = fn;
function publishNow() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_8 = async function _publishNow(arg0) {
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
function startConjurePublish() {
  const self = this;
  const apply = closure_10.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_10 = async function _startConjurePublish() {
  closure_1 = arg1;
  c6 = 0;
  c7 = 0;
  return (async (arg0, value, arg2) => {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c7 = 2;
        let str = c6;
        let num2 = 0;
        if (0 === c6) {
          let num6 = 1;
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_5 = tmp4;
            closure_4 = tmp2;
            closure_132_0 = undefined;
            let result = require("publishConjureChanges").isConjurePublishStarting(projectId);
            if (!result) {
              result = { projectId, publishOptions, entryPoint: dependencyMap };
              closure_132_0 = result;
              if (
                (function reviewBlocked(projectId, busy) {
                  let approvalPendingResult = true === busy.busy;
                  if (!approvalPendingResult) {
                    approvalPendingResult = closure_1_0(11088).approvalPending(projectId);
                    const obj = closure_1_0(11088);
                  }
                  if (!approvalPendingResult) {
                    approvalPendingResult = closure_1_0(11088).isConjureProjectPublishing(projectId);
                    const obj2 = closure_1_0(11088);
                  }
                  return approvalPendingResult;
                })(projectId, publishOptions)
              ) {
                publishNow(projectId, dependencyMap, publishOptions);
              } else {
                num2 = project;
                project = project.getProject(projectId);
                publishStatus = publishStatus.getPublishStatus(projectId);
                if (null != project) {
                  if ("nothing_built" !== publishStatus.publishState) {
                    if (obj15.isConjureLive(publishStatus.publishState)) {
                      const obj5 = require("conjurePublishReview");
                      const guild_id = project.guild_id;
                      c3 = guild_id;
                      if (guild_id == null) {
                        c3 = null;
                      }
                      if (
                        !obj5.conjurePlacesViewsAsFirstPublish(
                          project.install_scope,
                          publishStatus,
                          obj6.readConjureBotInGuild(project, c3),
                        )
                      ) {
                        const obj7 = require("conjurePublishReview");
                        const integrationStatus = num2.getIntegrationStatus(projectId);
                        if (
                          !obj7.conjureNeedsAutoCoverReview(
                            project,
                            publishStatus,
                            integrationStatus,
                            null != copy.getCopy(projectId),
                          )
                        ) {
                          c6 = num6;
                          c7 = num6;
                          const obj4 = {
                            value: require("openConjurePublishReview").openConjurePublishChanges(result),
                            done: false,
                          };
                          return obj4;
                        }
                      }
                      obj6 = require("conjureAppInServer");
                    }
                    obj15 = require("ConjurePublishTypes");
                    num6 = require("openConjurePublishReview").openConjurePublishReview(result);
                    const obj10 = require("openConjurePublishReview");
                  }
                }
                publishNow(projectId, dependencyMap, publishOptions);
              }
            }
            const obj14 = require("publishConjureChanges");
          }
        } else if (1 === str) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            str = "not_listed";
            if ("not_listed" === value) {
              c6 = 2;
              c7 = 1;
              const obj11 = {
                value: closure_133_0(closure_133_1[6]).publishConjureChanges(closure_132_0),
                done: false,
              };
              return obj11;
            }
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          let obj = { value, done: true };
          return obj;
        }
        c7 = 3;
      } catch (tmp30) {
        c7 = tmp;
        throw tmp30;
      }
    }
  })();
};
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
  return noop.useCallback((arg0) => {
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
      startConjurePublish(closure_0, arg0, context);
    }
  }, items);
}
export { startConjurePublish };
