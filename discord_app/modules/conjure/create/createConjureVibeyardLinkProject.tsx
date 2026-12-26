// === Module 19869: createConjureVibeyardLinkProject ===

// Module 19869 (createConjureVibeyardLinkProject)
import ConjurePublishActionCreators from "ConjurePublishActionCreators" /* 11056 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8038 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7999 */;

require = fn;
let closure_7 = async function _finishLinkedChannelRefresh(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp8 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c8 = 2;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_4 = tmp4;
          closure_3 = tmp6;
          closure_131_0 = closure_0;
          closure_131_1 = closure_1;
          closure_131_2 = closure_2;
          c6 = 3;
          c7 = 4;
          c8 = 1;
          const obj6 = { value: ConjurePublishActionCreators.refreshPublishedProject(closure_0, { isPreview: false }), done: false };
          return obj6;
        }
      } else if (1 === tmp9) {
        c6 = 0;
        const obj8 = { type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId: closure_131_0, pending: false };
        closure_132_1(closure_132_2[7]).dispatch(obj8);
        throw closure_5;
      } else {
        if (2 === tmp9) {
          c6 = 1;
        } else {
          if (3 === tmp9) {
            c6 = 2;
            if (!closure_131_2) {
              c7 = 5;
              c8 = 1;
              const obj10 = { value: closure_132_0(closure_132_2[6]).waitForAppChannel(closure_131_0, closure_131_1), done: false };
              return obj10;
            }
          } else if (4 === tmp9) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              const obj12 = { type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId: closure_131_0, pending: false };
              closure_132_1(closure_132_2[7]).dispatch(obj12);
              c8 = 3;
              const obj13 = { value, done: true };
              return obj13;
            } else {
              c6 = 2;
            }
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            const obj14 = { type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId: closure_131_0, pending: false };
            closure_132_1(closure_132_2[7]).dispatch(obj14);
            c8 = 3;
            const obj = { value, done: true };
            return obj;
          }
          c6 = 1;
        }
        c6 = 0;
        const obj16 = { type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId: closure_131_0, pending: false };
        closure_132_1(closure_132_2[7]).dispatch(obj16);
        c8 = 3;
        const obj7 = closure_132_1(closure_132_2[7]);
      }
    } catch (tmp42) {
      closure_5 = tmp42;
      if (tmp5 === c6) {
        c8 = tmp3;
        throw tmp42;
      } else if (tmp2 === tmp44) {
        c7 = tmp2;
      } else if (tmp === tmp44) {
        c7 = tmp;
      } else {
        c7 = tmp3;
      }
    }
  }
};
let closure_8 = async function _createConjureVibeyardLinkProject(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp9 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: null };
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
          const obj4 = { value, done: true };
          return obj4;
        } else {
          dependencyMap = tmp4;
          closure_1 = tmp10;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          closure_129_3 = undefined;
          closure_129_4 = undefined;
          closure_129_5 = undefined;
          ({ guildId: closure_129_0, externalAppName: closure_129_1, projectName: closure_129_2, onApprovalRequired: closure_129_3, onLinked: closure_129_4, onLateFailure: closure_129_5 } = closure_0);
          closure_129_6 = undefined;
          closure_129_7 = undefined;
          closure_129_8 = undefined;
          closure_129_9 = undefined;
          c5 = 1;
          c6 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else if (1 === tmp10) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          c4 = 1;
          const obj6 = { guild_id: closure_129_0, name: closure_129_2 };
          c5 = 4;
          c6 = 1;
          const obj7 = { value: closure_130_0(closure_130_2[8]).createProject(obj6), done: false };
          return obj7;
        }
      } else if (2 === tmp10) {
        c4 = 0;
        closure_129_10 = closure_3;
        const _Error4 = Error;
        let error = new Error(closure_130_0(closure_130_2[9]).getConjureCreateErrorMessage(closure_129_10));
        throw error;
      } else if (3 === tmp10) {
        c4 = 0;
        closure_129_12 = closure_3;
        const _Error3 = Error;
        if (closure_129_12 instanceof Error) {
          let message = closure_129_12.message;
        } else {
          let intl = closure_130_0(closure_130_2[3]).intl;
          message = intl.string(closure_130_1(closure_130_2[4]).gMWZeG);
        }
        closure_129_9 = message;
        if (closure_129_7.opened) {
          const obj8 = { type: "CONJURE_PROJECT_PUBLISH_FAILED", projectId: closure_129_6, message: closure_129_9 };
          closure_130_1(closure_130_2[7]).dispatch(obj8);
          if (closure_129_5 != null) {
            tmp83(closure_129_12);
          }
          const obj9 = { projectId: closure_129_6, openedOnApproval: true };
          c6 = 3;
          const obj10 = { value: obj9, done: true };
          return obj10;
        } else {
          c4 = 4;
          c5 = 9;
          c6 = 1;
          const obj12 = { value: closure_130_0(closure_130_2[8]).deleteProject(closure_129_6), done: false };
          return obj12;
        }
      } else if (4 === tmp10) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj14 = { value, done: true };
          return obj14;
        } else {
          closure_129_6 = value;
          closure_129_7 = { opened: false };
          c4 = 2;
          closure_129_11 = function onApproval() {
            opened = opened.opened;
            if (!opened) {
              opened = null == publishApprovalUrl.getPublishApprovalUrl(closure_1_6);
            }
            if (!opened) {
              opened.opened = true;
              if (closure_1_3 != null) {
                tmp5(closure_1_6);
              }
            }
          };
          closure_130_5(closure_129_6);
          c5 = 5;
          c6 = 1;
          const obj15 = {
            value: (function waitForConnectionOpen(projectId) {
                      closure_0 = projectId;
                      let connState = closure_4.getConnState(projectId);
                      if ("open" === connState) {
                        let resolved = Promise.resolve();
                      } else {
                        if ("closed" !== connState) {
                          if ("failed" !== connState) {
                            resolved = new Promise((arg0, arg1) => {
                              closure_0 = arg0;
                              closure_1 = arg1;
                              function onChange() {
                                const connState = closure_3_4.getConnState(closure_0);
                                if ("open" === connState) {
                                  const _clearTimeout2 = clearTimeout;
                                  clearTimeout(closure_2);
                                  closure_3_4.removeChangeListener(onChange);
                                  closure_0();
                                } else {
                                  let tmp2 = "closed" !== connState;
                                  if (tmp2) {
                                    tmp2 = "failed" !== connState;
                                  }
                                  if (!tmp2) {
                                    const _clearTimeout = clearTimeout;
                                    clearTimeout(closure_2);
                                    closure_3_4.removeChangeListener(onChange);
                                    const _Error = Error;
                                    const intl = closure_3_0(1114).intl;
                                    const error = new Error(intl.string(closure_3_1(4499).dHvDZJ));
                                    closure_1(error);
                                  }
                                }
                              }
                              const timeout = setTimeout(() => {
                                clearTimeout(closure_2);
                                closure_3_4.removeChangeListener(onChange);
                                const intl = closure_3_0(1114).intl;
                                const error = new Error(intl.string(closure_3_1(4499).dHvDZJ));
                                closure_1(error);
                              }, 15000);
                              closure_1_4.addChangeListener(onChange);
                            });
                          }
                        }
                        let _Error = Error;
                        let intl = closure_0(1114).intl;
                        let error = new Error(intl.string(closure_1(4499).dHvDZJ));
                        resolved = Promise.reject(error);
                      }
                      return resolved;
                    })(closure_129_6),
            done: false
          };
          return obj15;
        }
      } else if (5 === tmp10) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj16 = { value, done: true };
          return obj16;
        } else {
          closure_130_6.addChangeListener(closure_129_11);
          c4 = 3;
          const obj24 = closure_130_0(closure_130_2[10]);
          const obj19 = { externalAppName: closure_129_1 };
          c5 = 7;
          c6 = 1;
          const obj20 = { value: obj24.publishProject(closure_129_6, "vibeyard_link", obj19, { adds: true }), done: false };
          return obj20;
        }
      } else if (6 === tmp10) {
        c4 = 2;
        closure_130_6.removeChangeListener(closure_129_11);
        throw closure_3;
      } else if (7 === tmp10) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 2;
          closure_130_6.removeChangeListener(closure_129_11);
          c4 = 0;
          c6 = 3;
          const obj21 = { value, done: true };
          return obj21;
        } else {
          closure_129_8 = value;
          c4 = 2;
          closure_130_6.removeChangeListener(closure_129_11);
          if (true !== closure_129_8.ok) {
            const conjurePublishWorkerError = new closure_130_0(closure_130_2[11]).ConjurePublishWorkerError(closure_130_1(closure_130_2[12])(closure_129_8));
            throw conjurePublishWorkerError;
          } else {
            if (closure_129_4 != null) {
              closure_129_4();
            }
            const obj22 = { type: "CONJURE_PROJECT_APP_CHANNEL_PENDING", projectId: closure_129_6, pending: true };
            closure_130_1(closure_130_2[7]).dispatch(obj22);
            (function finishLinkedChannelRefresh() {
              const self = this;
              const apply = opened.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            })(closure_129_6, closure_129_0, true === closure_129_8.channel_skipped);
            const obj23 = { projectId: closure_129_6, openedOnApproval: closure_129_7.opened };
            c4 = 0;
            c6 = 3;
            const obj25 = { value: obj23, done: true };
            return obj25;
          }
        }
      } else {
        if (8 === tmp10) {
          c4 = 0;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c4 = 0;
        }
        let _Error = Error;
        if (closure_129_12 instanceof Error) {
          let error1 = closure_129_12;
        } else {
          const _Error2 = Error;
          error1 = new Error(closure_129_9);
        }
        throw error1;
      }
    } catch (tmp106) {
      closure_3 = tmp106;
      if (tmp5 === c4) {
        c6 = tmp3;
        throw tmp106;
      } else if (tmp2 === tmp108) {
        c5 = tmp;
      } else if (tmp === tmp108) {
        c5 = tmp3;
      } else if (tmp3 === tmp108) {
        c5 = tmp7;
      } else {
        c5 = tmp6;
      }
    }
  }
};
const ensureConnection = fn(8038).ensureConnection;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/create/createConjureVibeyardLinkProject.tsx");

export default function createConjureVibeyardLinkProject() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
};