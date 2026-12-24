// === Module 19553: publishConjureChanges ===

// Module 19553 (publishConjureChanges)
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import ConjurePendingViewPlacementStore from "ConjurePendingViewPlacementStore" /* 19554 */;

const require = fn;
function setConjurePublishStarting(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  closure_5.setState((startingProjectIds) => {
    startingProjectIds = new Set(startingProjectIds.startingProjectIds);
    if (closure_1) {
      startingProjectIds.add(closure_0);
    } else {
      startingProjectIds.delete(closure_0);
    }
    return { startingProjectIds };
  });
}
function isConjurePublishStarting(projectId) {
  const startingProjectIds = closure_5.getState().startingProjectIds;
  return startingProjectIds.has(projectId);
}
let closure_8 = async function _publishConjureChanges(arg0) {
  if (c14 === 2) {
    c14 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp8 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c14 = 2;
      if (0 === c13) {
        if (arg0 === 1) {
          c14 = 3;
          throw value;
        } else if (arg0 === 2) {
          c14 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_10 = tmp4;
          closure_9 = tmp9;
          closure_137_0 = undefined;
          closure_137_1 = undefined;
          closure_137_2 = undefined;
          closure_137_3 = undefined;
          ({ projectId: closure_137_0, publishOptions: closure_137_1, entryPoint: closure_137_2 } = closure_0);
          closure_137_3 = closure_1;
          closure_137_4 = undefined;
          closure_137_5 = undefined;
          closure_137_6 = undefined;
          closure_137_7 = undefined;
          closure_137_8 = undefined;
          let renames2;
          closure_137_10 = undefined;
          c13 = 1;
          c14 = 1;
          return { value: "formatToPlainString", done: null };
        }
      } else {
        if (1 === tmp9) {
          if (arg0 === 1) {
            c14 = 3;
            throw value;
          } else if (arg0 === 2) {
            c14 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            if (!closure_138_7(closure_137_0)) {
              if (!obj4.isConjureProjectPublishing(closure_137_0)) {
                let conjurePublishChangesInput = null;
                if (null == closure_137_3) {
                  conjurePublishChangesInput = closure_138_0(closure_138_2[5]).readConjurePublishChangesInput(closure_137_0);
                  const obj5 = closure_138_0(closure_138_2[5]);
                }
                closure_137_4 = conjurePublishChangesInput;
                if (null != closure_137_3) {
                  if ("pendingBotPermissions" in closure_137_3) {
                    const pendingBotPermissions = closure_137_3.pendingBotPermissions;
                    c3 = pendingBotPermissions;
                    if (pendingBotPermissions == null) {
                      c3 = null;
                    }
                    let tmp65 = c3;
                  }
                  closure_137_5 = tmp65;
                  if (null != closure_137_3) {
                    if ("viewPlacement" in closure_137_3) {
                      const viewPlacement = closure_137_3.viewPlacement;
                      c5 = viewPlacement;
                      if (viewPlacement == null) {
                        c5 = null;
                      }
                      let result2 = c5;
                    }
                    closure_137_6 = result2;
                    let removedAppChannelIds;
                    if (closure_137_3 != null) {
                      removedAppChannelIds = closure_137_3.removedAppChannelIds;
                    }
                    let mapped = removedAppChannelIds;
                    if (removedAppChannelIds == null) {
                      let views;
                      if (closure_137_4 != null) {
                        const status = closure_137_4.status;
                        if (status != null) {
                          views = status.views;
                        }
                      }
                      const result = closure_138_0(closure_138_2[6]).conjureViewPlacementForMissingViews(views);
                      mapped = undefined;
                      if (result != null) {
                        const appChannels = result.dropped.appChannels;
                        mapped = appChannels.map((id) => id.id);
                      }
                      const obj7 = closure_138_0(closure_138_2[6]);
                    }
                    closure_6 = mapped;
                    if (mapped == null) {
                      closure_6 = [];
                    }
                    closure_137_7 = closure_6;
                    let renames;
                    if (closure_137_3 != null) {
                      renames = closure_137_3.renames;
                    }
                    if (undefined !== renames) {
                      const obj12 = { renames: closure_137_3.renames, blocked: false };
                      let conjurePublishChannelRenames = obj12;
                    } else {
                      conjurePublishChannelRenames = closure_138_0(closure_138_2[7]).readConjurePublishChannelRenames(closure_137_0);
                      const obj8 = closure_138_0(closure_138_2[7]);
                    }
                    closure_137_8 = conjurePublishChannelRenames;
                    renames2 = closure_137_8.renames;
                    if (!closure_137_8.blocked) {
                      closure_137_10 = renames2;
                      closure_138_6(closure_137_0, true);
                      c12 = 2;
                      if (null != closure_137_5) {
                        c12 = 3;
                        c13 = 5;
                        c14 = 1;
                        const obj13 = {
                          value: (function allowBotPermissions(id, allow) {
                                                  items = [closure_1_0(dependencyMap[3]).approveConjureBotPermissions(id, allow), ];
                                                  const obj = closure_1_0(dependencyMap[3]);
                                                  items[1] = new Promise((arg0, arg1) => {
                                                    const timeout = setTimeout(() => {
                                                      const error = new Error("Timed out allowing bot permissions");
                                                      return closure_0(error);
                                                    }, 20000);
                                                  });
                                                  const promise = new Promise((arg0, arg1) => {
                                                    const timeout = setTimeout(() => {
                                                      const error = new Error("Timed out allowing bot permissions");
                                                      return closure_0(error);
                                                    }, 20000);
                                                  });
                                                  return Promise.race(items).finally(() => clearTimeout(closure_0));
                                                })(closure_137_0, closure_137_5),
                          done: false
                        };
                        return obj13;
                      } else {
                        const result1 = closure_138_0(closure_138_2[7]).clearConjurePublishChannelEdits(closure_137_0);
                        const obj11 = closure_138_0(closure_138_2[4]);
                        if (null != closure_137_6) {
                          let tmp137 = null != closure_137_6;
                          if (tmp137) {
                            const obj14 = { viewMounts: closure_137_6, removedAppChannelIds: closure_137_7 };
                            tmp137 = obj14;
                          }
                          const obj15 = {};
                          const merged = Object.assign(tmp137);
                          let tmp146 = null != closure_137_10;
                          if (tmp146) {
                            const obj16 = { appChannelRenames: closure_137_10 };
                            tmp146 = obj16;
                          }
                          const merged1 = Object.assign(tmp146);
                        }
                        c13 = 6;
                        c14 = 1;
                        const obj17 = { value: obj11.runConjurePublishAction(closure_137_0, closure_137_2, closure_137_1, tmp134), done: false };
                        return obj17;
                      }
                    }
                  }
                  let project;
                  if (closure_137_4 != null) {
                    project = closure_137_4.project;
                  }
                  c4 = project;
                  if (project == null) {
                    c4 = null;
                  }
                  let status1;
                  if (closure_137_4 != null) {
                    status1 = closure_137_4.status;
                  }
                  c8 = status1;
                  if (status1 == null) {
                    c8 = null;
                  }
                  result2 = closure_138_0(closure_138_2[5]).conjurePublishChangesPlacement(c4, c8, closure_138_4.getPending(closure_137_0));
                  const obj6 = closure_138_0(closure_138_2[5]);
                }
                let prop;
                if (closure_137_4 != null) {
                  prop = closure_137_4.pendingBotPermissions;
                }
                c2 = prop;
                if (prop == null) {
                  c2 = null;
                }
                tmp65 = c2;
              }
              obj4 = closure_138_0(closure_138_2[4]);
            }
            c14 = 3;
          }
        } else if (2 !== tmp9) {
          if (3 === tmp9) {
            c12 = 1;
          } else if (4 === tmp9) {
            c12 = 2;
            const platform = closure_137_1.platform;
            const intl = closure_138_0(closure_138_2[8]).intl;
            platform.showError(intl.string(closure_138_1(closure_138_2[9])["Cf+Xxg"]));
            c12 = 0;
            closure_138_6(closure_137_0, false);
            c14 = 3;
            const obj18 = { value: undefined, done: true };
            return obj18;
          } else if (5 === tmp9) {
            if (arg0 === 1) {
              c14 = 3;
              throw value;
            } else if (arg0 === 2) {
              c12 = 0;
              closure_138_6(closure_137_0, false);
              c14 = 3;
              const obj19 = { value, done: true };
              return obj19;
            } else {
              c12 = 2;
            }
          } else if (arg0 === 1) {
            c14 = 3;
            throw value;
          } else if (arg0 === 2) {
            c12 = 0;
            closure_138_6(closure_137_0, false);
            c14 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            c12 = 1;
          }
          c12 = 0;
          closure_138_6(closure_137_0, false);
        }
        c12 = 0;
        closure_138_6(closure_137_0, false);
        throw closure_11;
      }
    } catch (tmp160) {
      closure_11 = tmp160;
      if (tmp5 === c12) {
        c14 = tmp3;
        throw tmp160;
      } else if (tmp2 === tmp162) {
        c13 = tmp;
      } else if (tmp === tmp162) {
        c13 = tmp3;
      } else {
        c13 = tmp6;
      }
    }
  }
};
const module_560 = fn(560);
let closure_5 = module_560.create(() => {
  const obj = { startingProjectIds: new Set() };
  return obj;
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/publishConjureChanges.tsx");

export { setConjurePublishStarting };
export { isConjurePublishStarting };
export function useConjurePublishStarting(id) {
  closure_0 = id;
  return closure_5((startingProjectIds) => {
    let hasItem = null != closure_0;
    if (hasItem) {
      startingProjectIds = startingProjectIds.startingProjectIds;
      hasItem = startingProjectIds.has(tmp);
    }
    return hasItem;
  });
}
export function publishConjureChanges() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}