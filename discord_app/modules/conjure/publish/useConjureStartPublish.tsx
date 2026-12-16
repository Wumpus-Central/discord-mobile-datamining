// discord_app/modules/conjure/publish/useConjureStartPublish.tsx
import useConjurePublishAction from "useConjurePublishAction.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../stores/GuildStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePendingViewPlacementStore from "../views/ConjurePendingViewPlacementStore.tsx";
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

require = fn;
function reviewBlocked(projectId, busy) {
  let approvalPendingResult = true === busy.busy;
  if (!approvalPendingResult) {
    approvalPendingResult = useConjurePublishAction.approvalPending(projectId);
  }
  if (!approvalPendingResult) {
    approvalPendingResult = ConjurePublishStatusStore.isProjectPublishing(projectId);
  }
  return approvalPendingResult;
}
let closure_9 = async function _publishNow(arg0) {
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
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_11 = async function _startConjurePublish() {
  c5 = 0;
  c6 = 0;
  return (async (arg0, value, arg2) => {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp5 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            let guild = tmp2;
            closure_3 = tmp3;
            closure_131_0 = projectId;
            closure_131_1 = entryPoint;
            closure_131_2 = publishOptions;
            closure_131_4 = undefined;
            const obj6 = { projectId, publishOptions, entryPoint };
            closure_131_3 = obj6;
            let str = "not_listed";
            if (!reviewBlocked(projectId, publishOptions)) {
              c5 = 1;
              c6 = 1;
              const obj7 = { value: require("openConjurePublishReview").openConjurePublishChanges(obj6), done: false };
              return obj7;
            }
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else {
          str = value;
          if (arg0 === 2) {
            c6 = 3;
            const obj = { value, done: true };
            return obj;
          }
        }
        closure_131_4 = str;
        let tmp11 = "shown" !== closure_131_4;
        if (tmp11) {
          tmp11 = "cancelled" !== closure_131_4;
        }
        if (!tmp11) {
          c6 = 3;
        } else if (
          !(function needsReview(projectId, busy) {
            project = project.getProject(projectId);
            if (null != project) {
              let approvalPendingResult = true === busy.busy;
              if (!approvalPendingResult) {
                approvalPendingResult = projectId(10946).approvalPending(projectId);
                const obj2 = projectId(10946);
              }
              if (!approvalPendingResult) {
                approvalPendingResult = closure_1_7.isProjectPublishing(projectId);
              }
              if (!approvalPendingResult) {
                const publishStatus = closure_1_7.getPublishStatus(projectId);
                guild = null;
                if (null != project.guild_id) {
                  guild = guild.getGuild(project.guild_id);
                }
                const result = projectId(7922).conjureAllowableBotPermissions(
                  project,
                  guild,
                  project.getIntegrationStatus(projectId),
                );
                const obj3 = projectId(7922);
                let tmp13 = null != projectId(19339).conjurePublishReviewReason(project, publishStatus, result);
                if (!tmp13) {
                  let safetyHold;
                  if (publishStatus != null) {
                    safetyHold = publishStatus.safetyHold;
                  }
                  let tmp15 = true !== safetyHold;
                  if (tmp15) {
                    let views;
                    if (publishStatus != null) {
                      views = publishStatus.views;
                    }
                    let result1 = projectId(19340).conjureViewPlacementNeeded(views);
                    if (!result1) {
                      let views1;
                      if (publishStatus != null) {
                        views1 = publishStatus.views;
                      }
                      const obj4 = { personal: "user" === project.install_scope };
                      result1 = projectId(19338).conjurePendingViewPlacementDiffers(
                        views1,
                        pending.getPending(projectId),
                        obj4,
                      );
                      const tmp8Result4 = projectId(19338);
                    }
                    tmp15 = result1;
                    const tmp8Result3 = projectId(19340);
                  }
                  tmp13 = tmp15;
                }
                return tmp13;
              }
            }
            return false;
          })(closure_131_0, closure_131_2)
        ) {
          (function publishNow() {
            const self = this;
            const apply = closure_1_9.apply;
            if (typeof apply === "unknown") {
              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
            } else {
              applyArgumentsResult = apply(self, arguments);
            }
            return applyArgumentsResult;
          })(closure_131_0, closure_131_1, closure_131_2);
        }
        let result = closure_132_0(closure_132_1[11]).openConjurePublishReview(closure_131_3);
        let obj4 = closure_132_0(closure_132_1[11]);
      } catch (tmp25) {
        c6 = tmp;
        throw tmp25;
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
