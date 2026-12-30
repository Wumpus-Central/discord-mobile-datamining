// discord_app/modules/conjure/publish/native/showConjurePublishSheet.tsx
import useConjurePublishAction from "../useConjurePublishAction.tsx";
import publishConjureChanges from "../publishConjureChanges.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import ConjureManagedCopyStore from "../../managed_copy/ConjureManagedCopyStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "../ConjurePublishStatusStore.tsx";

require = fn;
function publishInProgress(projectId) {
  let result = publishConjureChanges.isConjurePublishStarting(projectId);
  if (!result) {
    result = useConjurePublishAction.isConjureProjectPublishing(projectId);
    const tmpResult = useConjurePublishAction;
  }
  return result;
}
let closure_11 = async function _showConjurePublishSheet(arg0) {
  if (c9 === 2) {
    c9 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c9 = 2;
      if (0 === c8) {
        if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_5 = tmp3;
          closure_4 = tmp8;
          closure_132_1 = undefined;
          closure_132_0 = closure_0;
          let str2 = closure_1;
          if (closure_1 === undefined) {
            str2 = "publish";
          }
          closure_132_1 = str2;
          let projectId;
          let publishOptions;
          let project;
          let publishStatus;
          closure_132_6 = undefined;
          c8 = 1;
          c9 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else if (1 === tmp8) {
        if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else if ("publish" === closure_132_1) {
          c8 = 2;
          c9 = 1;
          const obj7 = {
            value: closure_133_1(closure_133_2[7]).openLazy(
              closure_133_0(closure_133_2[9])(closure_133_2[8], closure_133_2.paths),
              closure_133_7,
              closure_132_0,
            ),
            done: false,
          };
          return obj7;
        } else {
          projectId = closure_132_0.projectId;
          publishOptions = closure_132_0.publishOptions;
          if (null == closure_133_9.getState()[projectId]) {
            if (!closure_133_10(projectId)) {
              project = closure_133_5.getProject(projectId);
              publishStatus = closure_133_6.getPublishStatus(projectId);
              if (null != project) {
                if (obj28.conjurePublishChangesListed(publishStatus)) {
                  const obj13 = closure_133_0(closure_133_2[11]);
                  const tmp68 = publishStatus;
                  const guild_id = project.guild_id;
                  c2 = guild_id;
                  if (guild_id == null) {
                    c2 = null;
                  }
                  if (
                    !obj13.conjurePlacesViewsAsFirstPublish(
                      project.install_scope,
                      tmp68,
                      obj14.readConjureBotInGuild(tmp71, c2),
                    )
                  ) {
                    const obj15 = closure_133_0(closure_133_2[11]);
                    const integrationStatus = closure_133_5.getIntegrationStatus(projectId);
                    if (
                      !obj15.conjureNeedsAutoCoverReview(
                        project,
                        publishStatus,
                        integrationStatus,
                        null != closure_133_4.getCopy(projectId),
                      )
                    ) {
                      const rootNavigationRef = closure_133_0(closure_133_2[13]).getRootNavigationRef();
                      let key;
                      if (rootNavigationRef != null) {
                        const currentRoute = rootNavigationRef.getCurrentRoute();
                        if (currentRoute != null) {
                          key = currentRoute.key;
                        }
                      }
                      closure_132_6 = key;
                      const obj8 = {};
                      obj8[projectId] = "opening";
                      closure_133_9.setState(obj8);
                      c7 = 2;
                      let publishState;
                      if (publishStatus != null) {
                        publishState = publishStatus.publishState;
                      }
                      let tmp99 = "live_outdated" === publishState;
                      if (tmp99) {
                        const prop = publishStatus.pendingChangesSummary;
                        let length;
                        if (prop != null) {
                          length = prop.length;
                        }
                        c3 = length;
                        if (length == null) {
                          c3 = 0;
                        }
                        tmp99 = 0 === c3;
                      }
                      if (tmp99) {
                        closure_133_0(closure_133_2[14]).preparePublish(projectId);
                        const obj19 = closure_133_0(closure_133_2[14]);
                      }
                      const obj16 = closure_133_0(closure_133_2[13]);
                      c8 = 5;
                      c9 = 1;
                      const obj9 = {
                        value: closure_133_0(closure_133_2[10]).hydrateConjurePublishApplications(projectId),
                        done: false,
                      };
                      return obj9;
                    }
                  }
                  obj14 = closure_133_0(closure_133_2[12]);
                  tmp71 = project;
                }
                obj28 = closure_133_0(closure_133_2[10]);
              }
              c9 = 3;
              return { value: "not_listed", done: true };
            }
          }
          c9 = 3;
          return { value: "cancelled", done: true };
        }
      } else if (2 === tmp8) {
        if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          c9 = 3;
          return { value: "shown", done: true };
        }
      } else if (3 === tmp8) {
        c7 = 0;
        const obj11 = {};
        obj11[projectId] = undefined;
        closure_133_9.setState(obj11);
        throw closure_6;
      } else if (4 === tmp8) {
        c7 = 1;
        const platform = publishOptions.platform;
        const intl = closure_133_0(closure_133_2[16]).intl;
        platform.showError(intl.string(closure_133_1(closure_133_2[17]).gMWZeG));
        c7 = 0;
        const obj12 = {};
        obj12[projectId] = undefined;
        closure_133_9.setState(obj12);
        c9 = 3;
        return { value: "cancelled", done: true };
      } else {
        if (5 === tmp8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 0;
            const obj17 = {};
            obj17[projectId] = undefined;
            closure_133_9.setState(obj17);
            c9 = 3;
            const obj18 = { value, done: true };
            return obj18;
          } else {
            let str = "cancelled";
            if (!closure_133_10(projectId)) {
              const rootNavigationRef1 = closure_133_0(closure_133_2[13]).getRootNavigationRef();
              let key1;
              if (rootNavigationRef1 != null) {
                const currentRoute1 = rootNavigationRef1.getCurrentRoute();
                if (currentRoute1 != null) {
                  key1 = currentRoute1.key;
                }
              }
              str = "cancelled";
              if (tmp11 === key1) {
                c8 = 6;
                c9 = 1;
                const obj21 = {
                  value: closure_133_1(closure_133_2[7]).openLazy(
                    closure_133_0(closure_133_2[9])(closure_133_2[15], closure_133_2.paths),
                    closure_133_8,
                    closure_132_0,
                  ),
                  done: false,
                };
                return obj21;
              }
              const obj2 = closure_133_0(closure_133_2[13]);
              tmp11 = closure_132_6;
            }
          }
        } else if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else {
          str = "shown";
          if (arg0 === 2) {
            c7 = 0;
            const obj23 = {};
            obj23[projectId] = undefined;
            closure_133_9.setState(obj23);
            c9 = 3;
            const obj = { value, done: true };
            return obj;
          }
        }
        c7 = 0;
        const obj24 = {};
        obj24[projectId] = undefined;
        closure_133_9.setState(obj24);
        c9 = 3;
        const obj25 = { value: str, done: true };
        return obj25;
      }
    } catch (tmp125) {
      closure_6 = tmp125;
      if (tmp4 === c7) {
        c9 = tmp2;
        throw tmp125;
      } else if (tmp === tmp127) {
        c8 = tmp2;
      } else {
        c8 = tmp5;
      }
    }
  }
};
const ConjurePublishSheet = "ConjurePublishSheet";
const ConjurePublishChangesSheet = "ConjurePublishChangesSheet";
const module_560 = fn(560);
let obj3 = module_560.create(() => ({}));
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/native/showConjurePublishSheet.tsx");

export default function showConjurePublishSheet() {
  const self = this;
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export const CONJURE_PUBLISH_SHEET_KEY = "ConjurePublishSheet";
export const CONJURE_PUBLISH_CHANGES_SHEET_KEY = "ConjurePublishChangesSheet";
export const usePublishReviewStatus = obj3;
export function hasReviewableChanges(conjurePublishChanges) {
  const changes = conjurePublishChanges.changes;
  let someResult = conjurePublishChanges.summaryItems.length > 0;
  if (!someResult) {
    someResult = changes.some((group) => "cant_add" !== group.group);
  }
  return someResult;
}
