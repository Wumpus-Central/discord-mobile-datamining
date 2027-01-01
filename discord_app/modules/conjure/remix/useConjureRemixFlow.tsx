// discord_app/modules/conjure/remix/useConjureRemixFlow.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjureRemixStore from "ConjureRemixStore.tsx";

require = fn;
function progressSubtitle(arg0, guildId, server) {
  if ("convert" === arg0) {
    if (null == guildId) {
      const intl5 = util.intl;
      let stringResult = intl5.string(_modDef4499["2TH5KD"]);
    } else if (null != server) {
      const intl4 = util.intl;
      const obj = { server };
      stringResult = intl4.formatToPlainString(_modDef4499["ic4+9u"], obj);
    } else {
      const intl3 = util.intl;
      stringResult = intl3.string(_modDef4499["5hZZcU"]);
    }
  } else {
    if ("customize" === arg0) {
      const intl2 = util.intl;
      let stringResult1 = intl2.string(_modDef4499.nPHAZU);
    } else {
      const intl = util.intl;
      stringResult1 = intl.string(_modDef4499.qjLk8X);
    }
    return stringResult1;
  }
}
function stepLabels(arg0) {
  if ("convert" === arg0) {
    const intl3 = util.intl;
    let stringResult = intl3.string(_modDef4499.OiqZcK);
    let tmp5 = importDefault;
    let tmp6 = require;
  } else if ("customize" === arg0) {
    const intl2 = util.intl;
    stringResult = intl2.string(_modDef4499.f18FQe);
    tmp5 = importDefault;
    tmp6 = require;
  } else {
    const intl = util.intl;
    stringResult = intl.string(_modDef4499.ZunhKb);
    tmp5 = importDefault;
    tmp6 = require;
  }
  const intl4 = tmp6(1114).intl;
  items = [intl4.string(tmp5(4499).hnnqud), , ];
  const intl5 = tmp6(1114).intl;
  items[1] = intl5.string(tmp5(4499).b4zSWD);
  items[2] = stringResult;
  return items;
}
function waitForRemixSetup(projectId) {
  let failure = ConjureRemixStore.getFailure(projectId);
  if (null != failure) {
    let obj2 = { ok: false, reason: failure };
    let obj3 = obj2;
  } else if (ConjureRemixStore.isSetupCompleted(projectId)) {
    obj3 = { ok: true };
  } else {
    obj3 = null;
    if (!ConjureRemixStore.isStarting(projectId)) {
      obj3 = null;
      if (null == ConjureRemixStore.getSetupStartedAt(projectId)) {
        let integrationStatus = ConjureProjectStore.getIntegrationStatus(projectId);
        let preview_ready;
        if (integrationStatus != null) {
          preview_ready = integrationStatus.preview_ready;
        }
        obj3 = null;
        if (true === preview_ready) {
          obj3 = { ok: true };
        }
      }
    }
  }
  if (null != obj3) {
    let resolved = Promise.resolve(obj3);
  } else {
    resolved = new Promise((projectId) => {
      c1 = null != ConjureRemixStore.getSetupStartedAt(projectId);
      function done(arg0) {

      }
      let num = 45000;
      if (!c1) {
        num = projectId(dependencyMap[10]).CONJURE_REMIX_STARTING_MAX_MS;
      }
      let timeout = setTimeout(() => {
        if (typeof done === "function") {
          const _clearTimeout = clearTimeout;
          clearTimeout(closure_3);
          ConjureRemixStore.removeChangeListener(check);
          ConjureProjectStore.removeChangeListener(check);
          projectId({ ok: true });
          const obj = { ok: true };
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      }, num);
      function check() {
        let tmp = c1;
        if (!c1) {
          tmp = null == ConjureRemixStore.getSetupStartedAt(projectId);
        }
        if (!tmp) {
          c1 = true;
          let _clearTimeout = clearTimeout;
          clearTimeout(timeout);
          const _setTimeout = setTimeout;
          timeout = setTimeout(() => {
            if (typeof done === "function") {
              const _clearTimeout = clearTimeout;
              clearTimeout(closure_1_3);
              ConjureRemixStore.removeChangeListener(check);
              ConjureProjectStore.removeChangeListener(check);
              projectId({ ok: true });
              const obj = { ok: true };
            } else {
              throw new TypeError("Trying to call a non-function");
            }
          }, 45000);
        }
        const failure = closure_1_10.getFailure(projectId);
        if (null != failure) {
          const obj2 = { ok: false, reason: failure };
          let obj = obj2;
        } else if (closure_1_10.isSetupCompleted(projectId)) {
          obj = { ok: true };
        } else {
          obj = null;
          if (!closure_1_10.isStarting(projectId)) {
            obj = null;
            if (null == closure_1_10.getSetupStartedAt(projectId)) {
              integrationStatus = integrationStatus.getIntegrationStatus(projectId);
              let preview_ready;
              if (integrationStatus != null) {
                preview_ready = integrationStatus.preview_ready;
              }
              obj = null;
              if (true === preview_ready) {
                obj = { ok: true };
              }
            }
          }
        }
        if (null != obj) {
          if (typeof done === "function") {
            const _clearTimeout2 = clearTimeout;
            clearTimeout(timeout);
            ConjureRemixStore.removeChangeListener(check);
            ConjureProjectStore.removeChangeListener(check);
            projectId(obj);
          } else {
            throw new TypeError("Trying to call a non-function");
          }
        }
      }
      ConjureRemixStore.addChangeListener(check);
      ConjureProjectStore.addChangeListener(check);
    });
  }
  return resolved;
}
function waitForPersonalProjectLive(arg0, arg1) {
  closure_0 = arg0;
  c1 = true;
  let project = ConjureProjectStore.getProject(arg0);
  let tmp2 = null;
  if (null != project) {
    let supported_surfaces = project.supported_surfaces;
    let num;
    if (supported_surfaces != null) {
      num = supported_surfaces.length;
    }
    if (num == null) {
      num = 0;
    }
    let tmp3 = null;
    if (num > 0) {
      tmp3 = project;
    }
    tmp2 = tmp3;
  }
  if (null != tmp2) {
    let resolved = Promise.resolve(tmp2);
  } else {
    resolved = new Promise((arg0) => {
      closure_0 = arg0;
      function check() {
        if (null == ConjureRemixStore.getFailure(closure_0)) {
          project = project.getProject(closure_0);
          let tmp13 = null;
          if (null != project) {
            if (!c1) {
              let tmp15 = project;
            } else {
              const supported_surfaces = project.supported_surfaces;
              let num;
              if (supported_surfaces != null) {
                num = supported_surfaces.length;
              }
              if (num == null) {
                num = 0;
              }
              tmp15 = null;
            }
            tmp13 = tmp15;
          }
          if (null != tmp13) {
            const _clearTimeout2 = clearTimeout;
            clearTimeout(closure_2);
            ConjureProjectStore.removeChangeListener(check);
            ConjureRemixStore.removeChangeListener(check);
            closure_0(tmp13);
          }
        } else {
          const _clearTimeout = clearTimeout;
          clearTimeout(closure_2);
          ConjureProjectStore.removeChangeListener(check);
          ConjureRemixStore.removeChangeListener(check);
          closure_0(null);
        }
      }
      const timeout = setTimeout(() => {
        project = ConjureProjectStore.getProject(closure_0);
        if (project == null) {
          project = null;
        }
        clearTimeout(closure_2);
        ConjureProjectStore.removeChangeListener(check);
        ConjureRemixStore.removeChangeListener(check);
        closure_0(project);
      }, 15000);
      ConjureProjectStore.addChangeListener(check);
      ConjureRemixStore.addChangeListener(check);
    });
  }
  return resolved;
}
let closure_15 = async function _preparePersonalCopyLive(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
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
      c8 = 2;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_5 = tmp3;
          closure_4 = tmp54;
          closure_132_0 = closure_0;
          closure_132_1 = closure_1;
          closure_132_2 = closure_2;
          closure_132_4 = undefined;
          closure_132_5 = undefined;
          closure_132_3 = function sameAccount() {
            return id.getId() === closure_1_2;
          };
          c6 = 1;
          c7 = 2;
          c8 = 1;
          const obj7 = { value: ConjureActionCreators.getProject(closure_0), done: false };
          return obj7;
        }
      } else {
        if (1 === tmp7) {
          c6 = 0;
        } else {
          if (2 === tmp7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 0;
              c8 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              c6 = 0;
            }
          } else if (3 === tmp7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              const obj10 = { value, done: true };
              return obj10;
            } else {
              closure_132_5 = value;
              let hasProfileWidgetResult = closure_132_3();
              if (hasProfileWidgetResult) {
                hasProfileWidgetResult = closure_132_4;
              }
              if (hasProfileWidgetResult) {
                hasProfileWidgetResult = null != closure_132_5;
              }
              if (hasProfileWidgetResult) {
                hasProfileWidgetResult = closure_133_0(closure_133_2[12]).hasProfileWidget(closure_132_5);
                const obj3 = closure_133_0(closure_133_2[12]);
              }
              if (!hasProfileWidgetResult) {
                c8 = 3;
              } else {
                const obj4 = closure_133_0(closure_133_2[13]);
                c7 = 4;
                c8 = 1;
                const obj12 = { value: obj4.ignoreErrors(closure_133_0(closure_133_2[14]).fetchWidgetConfigs(closure_132_5.application_id, { force: true })), done: false };
                return obj12;
              }
            }
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 !== 2) {
            if (closure_132_3()) {
              const result = closure_133_0(closure_133_2[12]).setConjureCopyWidgetOffered(closure_132_5.application_id, true);
              const obj = closure_133_0(closure_133_2[12]);
            }
          }
          c8 = 3;
          const obj13 = { value, done: true };
          return obj13;
        }
        if (closure_132_3()) {
          closure_132_4 = closure_133_0(closure_133_2[12]).hasProfileWidget(closure_132_1);
          if (!closure_132_4) {
            const supported_surfaces = closure_132_1.supported_surfaces;
            let length;
            if (supported_surfaces != null) {
              length = supported_surfaces.length;
            }
            c3 = length;
            if (length == null) {
              c3 = 0;
            }
          }
          c7 = 3;
          c8 = 1;
          const obj14 = { value: closure_133_14(closure_132_0, true), done: false };
          return obj14;
        }
      }
    } catch (tmp53) {
      if (tmp4 === c6) {
        c8 = tmp2;
        throw tmp53;
      } else {
        c7 = tmp;
      }
      tmp54 = c6;
    }
  }
};
let closure_16 = async function _watchConversionAfterSetup(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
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
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp2;
          closure_3 = tmp3;
          closure_131_0 = closure_0;
          closure_131_1 = closure_1;
          closure_131_2 = closure_2;
          closure_131_3 = undefined;
          c5 = 1;
          c6 = 1;
          const obj4 = { value: waitForRemixSetup(closure_0), done: false };
          return obj4;
        }
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 3;
        const obj5 = { value, done: true };
        return obj5;
      } else {
        closure_131_3 = value;
        if (closure_132_7.getId() !== closure_131_2) {
          c6 = 3;
        } else {
          const obj = closure_132_0(closure_132_2[15]);
          if (!closure_131_3.ok) {
            const result = obj.cancelConjureMoveSettling(closure_131_0);
          }
        }
        obj.watchConjureMoveTurn(closure_131_0, closure_131_1);
      }
    } catch (tmp22) {
      c6 = tmp;
      throw tmp22;
    }
  }
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/remix/useConjureRemixFlow.tsx");

export default function useConjureRemixFlow(remix) {
  remix = remix.remix;
  const onComplete = remix.onComplete;
  const handoffDelayMs = remix.handoffDelayMs;
  _slicedToArray = undefined;
  noop = undefined;
  let tmp = _slicedToArray(noop.useState({ kind: "form" }), 2);
  _slicedToArray = tmp[1];
  asyncGeneratorStep = noop.useRef(true);
  noop = noop.useRef(false);
  closure_6 = noop.useRef(null);
  closure_7 = noop.useRef(onComplete);
  items = [onComplete];
  const effect = noop.useEffect(() => {
    closure_7.current = onComplete;
  }, items);
  const effect1 = noop.useEffect(() => {
    closure_4.current = true;
    return () => {
      closure_1_4.current = false;
      const current = ref.current;
      if (null != current) {
        const obj2 = { text: null, variant: "default" };
        const intl = closure_0(handoffDelayMs[8]).intl;
        const obj3 = { projectName: current };
        obj2.text = intl.formatToPlainString(onComplete(handoffDelayMs[9]).w7iwYY, obj3);
        closure_0(handoffDelayMs[16]).showConjureCopyToast(obj2);
        const obj = closure_0(handoffDelayMs[16]);
      }
    };
  }, []);
  closure_0 = asyncGeneratorStep(async (arg0) => {
    if (c9 === 2) {
      c9 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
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
        c9 = 2;
        if (0 === c8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 3;
            let obj3 = { value, done: true };
            return obj3;
          } else {
            closure_4 = tmp5;
            closure_132_0 = undefined;
            closure_132_1 = undefined;
            closure_132_2 = undefined;
            closure_132_3 = undefined;
            closure_132_4 = undefined;
            ({ source: closure_132_0, serverId: closure_132_1, name: closure_132_2, changes: closure_132_3, autoUpdates: closure_132_4 } = closure_0);
            let id;
            closure_132_6 = undefined;
            closure_132_8 = undefined;
            closure_132_9 = undefined;
            closure_132_10 = undefined;
            closure_132_11 = undefined;
            closure_132_12 = undefined;
            closure_132_13 = undefined;
            closure_132_14 = undefined;
            closure_132_15 = undefined;
            closure_132_16 = undefined;
            let projectId;
            let guildId;
            closure_132_19 = undefined;
            closure_132_20 = undefined;
            closure_132_21 = undefined;
            closure_132_22 = undefined;
            closure_132_23 = undefined;
            closure_132_24 = undefined;
            closure_132_25 = undefined;
            closure_132_26 = undefined;
            closure_132_27 = undefined;
            closure_132_28 = undefined;
            closure_132_7 = function sameAccount() {
              return id.getId() === closure_1_5;
            };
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
            let obj5 = { value, done: true };
            return obj5;
          } else if (tmp3.current) {
            c9 = 3;
            return { value: null, done: true };
          } else {
            tmp3.current = true;
            id = ref.getId();
            closure_132_6 = function isMounted() {
              return closure_1_4.current;
            };
            closure_132_8 = null;
            ref = 1;
            closure_132_29 = function updatePhase(arg0) {
              if (typeof closure_1_6 === "function") {
                if (closure_4.current) {
                  closure_3(arg0);
                }
              } else {
                throw new TypeError("Trying to call a non-function");
              }
            };
            closure_132_30 = function setStep(step, guildId, server) {
              const obj = { kind: "running", title, subtitle: progressSubtitle(closure_1_13, guildId, server), steps: closure_0(handoffDelayMs[18]).buildConjureProgressSteps(stepLabels(closure_1_13), step) };
              if (typeof closure_1_6 === "function") {
                if (closure_4.current) {
                  closure_3(obj);
                }
              } else {
                throw new TypeError("Trying to call a non-function");
              }
              const obj2 = closure_0(handoffDelayMs[18]);
            };
            closure_132_31 = function finishAndHandoff(arg0, arg1, arg2, arg3) {
              const self = this;
              const apply = closure_32.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            closure_132_32 = function _finishAndHandoff() {
              const self = this;
              const tmp = closure_4(function*(arg0, arg1, arg2, arg3) {
                if (c10 === 2) {
                  c10 = 3;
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
                    c10 = 2;
                    if (0 === c9) {
                      if (arg0 === 1) {
                        c10 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c10 = 3;
                        const obj3 = { value, done: true };
                        return obj3;
                      } else {
                        closure_8 = tmp5;
                        closure_135_4 = undefined;
                        closure_135_0 = closure_0;
                        closure_135_1 = guildId;
                        closure_135_2 = closure_2;
                        closure_135_3 = closure_3;
                        let str = closure_4;
                        if (closure_4 === undefined) {
                          str = "ready";
                        }
                        closure_135_4 = str;
                        closure_135_5 = undefined;
                        closure_135_6 = undefined;
                        closure_135_7 = undefined;
                        c9 = 1;
                        c10 = 1;
                        return { value: "formatToPlainString", done: true };
                      }
                    } else {
                      if (1 === tmp5) {
                        if (arg0 === 1) {
                          c10 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c10 = 3;
                          const obj4 = { value, done: true };
                          return obj4;
                        } else {
                          num6.current = null;
                          closure_136_30(3, closure_135_1, closure_135_2);
                          if (closure_136_7()) {
                            project = project.getProject(closure_135_0);
                            if (project == null) {
                              project = closure_136_0;
                            }
                            closure_135_5 = project;
                            closure_135_6 = function emitDismissedNotice() {
                              if ("none" !== closure_1_4) {
                                const obj2 = { project, name, guildId, kind: tmp };
                                const result = closure_4_0(dependencyMap[19]).notifyDismissedConjureCopy(obj2);
                                const obj = closure_4_0(dependencyMap[19]);
                              }
                            };
                            if (closure_136_6()) {
                              num6 = closure_2;
                              if (closure_2 == null) {
                                num6 = 260;
                                if (useReducedMotion.useReducedMotion) {
                                  num6 = 0;
                                }
                              }
                              closure_135_7 = num6;
                              c9 = 2;
                              c10 = 1;
                              const obj5 = {
                                value: (function waitMs(arg0) {
                                                closure_0 = arg0;
                                                if (arg0 <= 0) {
                                                  let resolved = Promise.resolve();
                                                } else {
                                                  resolved = new Promise(/* F151160 */ function() { ... });
                                                }
                                                return resolved;
                                              })(closure_135_7),
                                done: false
                              };
                              return obj5;
                            } else {
                              closure_135_6();
                            }
                          }
                        }
                      } else if (arg0 === 1) {
                        c10 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c10 = 3;
                        const obj6 = { value, done: true };
                        return obj6;
                      } else {
                        if (closure_136_7()) {
                          if (!closure_136_6()) {
                            closure_135_6();
                          }
                        }
                        let obj = { projectId: closure_135_0, name: closure_136_9, guildId: closure_135_1, destination: closure_135_3 };
                        tmp2.current(obj);
                      }
                      c10 = 3;
                    }
                  } catch (tmp45) {
                    c10 = tmp;
                    throw tmp45;
                  }
                }
              });
              closure_32 = tmp;
              const apply = tmp.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            closure_132_9 = closure_132_2.trim();
            const obj80 = closure_0(handoffDelayMs[17]);
            closure_132_10 = obj80.conjureCopyKeepsUpdates(closure_132_0, closure_132_1, closure_132_4, closure_132_3);
            const obj81 = closure_0(handoffDelayMs[17]);
            closure_132_11 = obj81.conjureCopyAutoPublishes(closure_132_0, closure_132_1, closure_132_4, closure_132_3);
            closure_132_12 = closure_0(handoffDelayMs[10]).conjureCopyChangesType(closure_132_0, closure_132_1);
            let str4 = "copy";
            if (!closure_132_11) {
              let str5 = "customize";
              if (closure_132_12) {
                str5 = "convert";
              }
              str4 = str5;
            }
            closure_132_13 = str4;
            if ("copy" === closure_132_13) {
              closure_6.current = closure_132_9;
            }
            let tmp454 = null;
            if (null != closure_132_1) {
              const guild = GuildStore.getGuild(closure_132_1);
              let name;
              if (guild != null) {
                name = guild.name;
              }
              c1 = name;
              if (name == null) {
                c1 = null;
              }
              tmp454 = c1;
            }
            closure_132_14 = tmp454;
            const intl2 = closure_0(handoffDelayMs[8]).intl;
            closure_132_15 = intl2.string(onComplete(handoffDelayMs[9]).lDV3VN);
            closure_132_30(0, closure_132_1, closure_132_14);
            let confirmResult = closure_132_1;
            if (closure_132_10) {
              let obj6 = { name: closure_132_9, copy: true };
              let obj8 = obj6;
            } else {
              obj8 = { name: closure_132_9 };
            }
            confirmResult = closure_0.confirm(confirmResult, obj8);
            c8 = 3;
            c9 = 1;
            const obj82 = closure_0(handoffDelayMs[10]);
          }
        } else if (2 === tmp8) {
          ref = 0;
          if (null != closure_132_8) {
            const obj9 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
            onComplete(handoffDelayMs[21]).dispatch(obj9);
            const obj78 = onComplete(handoffDelayMs[21]);
          }
          closure_6.current = null;
          tmp3.current = false;
          throw closure_6;
        } else if (3 === tmp8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            if (null != closure_132_8) {
              const obj11 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
              onComplete(handoffDelayMs[21]).dispatch(obj11);
              const obj75 = onComplete(handoffDelayMs[21]);
            }
            closure_6.current = null;
            tmp3.current = false;
            c9 = 3;
            const obj12 = { value, done: true };
            return obj12;
          } else {
            closure_132_16 = value;
            if (closure_132_7()) {
              if (null == tmp506) {
                closure_132_29({ kind: "form" });
                ref = 0;
                if (null != closure_132_8) {
                  const obj14 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
                  onComplete(handoffDelayMs[21]).dispatch(obj14);
                  const obj73 = onComplete(handoffDelayMs[21]);
                }
                closure_6.current = null;
                tmp3.current = false;
                c9 = 3;
                return { value: null, done: true };
              } else if (closure_132_16.ok) {
                projectId = closure_132_16.projectId;
                guildId = closure_132_16.guildId;
                let tmp312 = null;
                if (null != guildId) {
                  const guild1 = GuildStore.getGuild(guildId);
                  let name1;
                  if (guild1 != null) {
                    name1 = guild1.name;
                  }
                  c2 = name1;
                  if (name1 == null) {
                    c2 = null;
                  }
                  tmp312 = c2;
                }
                closure_132_19 = tmp312;
                const obj64 = closure_0(handoffDelayMs[17]);
                closure_132_20 = obj64.sendConjureCopyFirstMessage(closure_132_0, projectId, closure_132_1, closure_132_3);
                let tmp328 = closure_132_11;
                if (!closure_132_11) {
                  tmp328 = null == guildId;
                }
                if (!tmp328) {
                  let result = closure_0(handoffDelayMs[20]).allowConjureRemixPermissions(projectId, closure_132_0.id);
                  const obj65 = closure_0(handoffDelayMs[20]);
                }
                if ("copy" !== closure_132_13) {
                  if (closure_132_12) {
                    (function watchConversionAfterSetup(projectId, arg1, id) {
                      const self = this;
                      const apply = closure_1_16.apply;
                      if (typeof apply === "unknown") {
                        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                      } else {
                        applyArgumentsResult = apply(self, arguments);
                      }
                      return applyArgumentsResult;
                    })(projectId, closure_132_20, id);
                  }
                  let tmp359 = closure_132_6();
                  if (tmp359) {
                    tmp359 = closure_132_7();
                  }
                  if (tmp359) {
                    const obj15 = { projectId, name: closure_132_9, guildId, destination: null };
                    ref.current(obj15);
                  }
                  ref = 0;
                  if (null != closure_132_8) {
                    const obj17 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
                    onComplete(handoffDelayMs[21]).dispatch(obj17);
                    const obj70 = onComplete(handoffDelayMs[21]);
                  }
                  closure_6.current = null;
                  tmp3.current = false;
                  c9 = 3;
                  const obj19 = { value: closure_132_16, done: true };
                  return obj19;
                } else {
                  closure_132_8 = projectId;
                  const obj20 = { type: "CONJURE_REMIX_FINISHING_SET", projectId, finishing: true };
                  onComplete(handoffDelayMs[21]).dispatch(obj20);
                  closure_132_30(1, guildId, closure_132_19);
                  c8 = 4;
                  c9 = 1;
                  const obj22 = { value: waitForRemixSetup(projectId), done: false };
                  return obj22;
                }
              } else {
                closure_132_29({ kind: "form" });
                ref = 0;
                if (null != closure_132_8) {
                  const obj23 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
                  onComplete(handoffDelayMs[21]).dispatch(obj23);
                  const obj61 = onComplete(handoffDelayMs[21]);
                }
                closure_6.current = null;
                tmp3.current = false;
                c9 = 3;
                const obj25 = { value: closure_132_16, done: true };
                return obj25;
              }
            } else {
              ref = 0;
              if (null != closure_132_8) {
                const obj27 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
                onComplete(handoffDelayMs[21]).dispatch(obj27);
                const obj58 = onComplete(handoffDelayMs[21]);
              }
              closure_6.current = null;
              tmp3.current = false;
              c9 = 3;
              const obj28 = { value: tmp506, done: true };
              return obj28;
            }
          }
        } else if (4 === tmp8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            if (null != closure_132_8) {
              const obj30 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
              onComplete(handoffDelayMs[21]).dispatch(obj30);
              const obj55 = onComplete(handoffDelayMs[21]);
            }
            closure_6.current = null;
            tmp3.current = false;
            c9 = 3;
            const obj31 = { value, done: true };
            return obj31;
          } else {
            closure_132_21 = value;
            if (closure_132_7()) {
              if (closure_132_21.ok) {
                if (null != guildId) {
                  if (false === ConjureRemixStore.getSourceLive(projectId)) {
                    const result1 = closure_0(handoffDelayMs[20]).allowConjureRemixPermissions(projectId, closure_132_0.id);
                    c8 = 5;
                    c9 = 1;
                    const obj33 = { value: closure_132_31(projectId, guildId, closure_132_19, null), done: false };
                    return obj33;
                  }
                }
                closure_132_30(2, guildId, closure_132_19);
                if (null != guildId) {
                  const obj50 = closure_0(handoffDelayMs[20]);
                  const obj34 = {
                    onPreviewWaiting(arg0) {
                                    let num = 2;
                                    if (arg0) {
                                      num = 1;
                                    }
                                    const obj = { kind: "running", title, subtitle: progressSubtitle(closure_1_13, closure_1_18, closure_1_19), steps: closure_0(handoffDelayMs[18]).buildConjureProgressSteps(stepLabels(closure_1_13), num) };
                                    if (typeof closure_1_6 === "function") {
                                      if (closure_4.current) {
                                        closure_3(obj);
                                      }
                                    } else {
                                      throw new TypeError("Trying to call a non-function");
                                    }
                                    const obj2 = closure_0(handoffDelayMs[18]);
                                  }
                  };
                  c8 = 6;
                  c9 = 1;
                  const obj36 = { value: obj50.publishConjureCopy(projectId, guildId, closure_132_0.id, obj34), done: false };
                  return obj36;
                } else {
                  c8 = 7;
                  c9 = 1;
                  const obj37 = {
                    value: (function preparePersonalCopyLive(projectId, arg1, id) {
                                    const self = this;
                                    const apply = title.apply;
                                    if (typeof apply === "unknown") {
                                      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                                    } else {
                                      applyArgumentsResult = apply(self, arguments);
                                    }
                                    return applyArgumentsResult;
                                  })(projectId, closure_132_0, id),
                    done: false
                  };
                  return obj37;
                }
              } else {
                closure_6.current = null;
                if (closure_132_6()) {
                  const obj39 = { kind: "failed", projectId, guildId, title: closure_132_15, subtitle: progressSubtitle(closure_132_13, guildId, closure_132_19), steps: null, error: null };
                  const obj44 = closure_0(handoffDelayMs[18]);
                  obj39.steps = obj44.buildConjureProgressSteps(stepLabels(closure_132_13), 1, undefined, 1);
                  const intl = closure_0(handoffDelayMs[8]).intl;
                  const obj41 = { reason: closure_132_21.reason };
                  obj39.error = intl.formatToPlainString(onComplete(handoffDelayMs[9]).Up6Ssw, obj41);
                  closure_132_29(obj39);
                  ref = 0;
                  if (null != closure_132_8) {
                    const obj42 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
                    onComplete(handoffDelayMs[21]).dispatch(obj42);
                    const obj46 = onComplete(handoffDelayMs[21]);
                  }
                  closure_6.current = null;
                  tmp3.current = false;
                  c9 = 3;
                  const obj43 = { value: closure_132_16, done: true };
                  return obj43;
                } else {
                  let project = ConjureProjectStore.getProject(projectId);
                  closure_3 = project;
                  if (project == null) {
                    closure_3 = closure_132_0;
                  }
                  closure_132_22 = closure_3;
                  const obj45 = { project: closure_132_22, name: closure_132_9, guildId, kind: "failed" };
                  const result2 = closure_0(handoffDelayMs[19]).notifyDismissedConjureCopy(obj45);
                  ref = 0;
                  if (null != closure_132_8) {
                    const obj47 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
                    onComplete(handoffDelayMs[21]).dispatch(obj47);
                    const obj40 = onComplete(handoffDelayMs[21]);
                  }
                  closure_6.current = null;
                  tmp3.current = false;
                  c9 = 3;
                  const obj48 = { value: closure_132_16, done: true };
                  return obj48;
                }
              }
            } else {
              ref = 0;
              if (null != closure_132_8) {
                const obj49 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
                onComplete(handoffDelayMs[21]).dispatch(obj49);
                const obj35 = onComplete(handoffDelayMs[21]);
              }
              closure_6.current = null;
              tmp3.current = false;
              c9 = 3;
              const obj51 = { value: closure_132_16, done: true };
              return obj51;
            }
          }
        } else if (5 === tmp8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            if (null != closure_132_8) {
              const obj52 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
              onComplete(handoffDelayMs[21]).dispatch(obj52);
              const obj32 = onComplete(handoffDelayMs[21]);
            }
            closure_6.current = null;
            tmp3.current = false;
            c9 = 3;
            const obj54 = { value, done: true };
            return obj54;
          } else {
            ref = 0;
            if (null != closure_132_8) {
              const obj56 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
              onComplete(handoffDelayMs[21]).dispatch(obj56);
              const obj29 = onComplete(handoffDelayMs[21]);
            }
            closure_6.current = null;
            tmp3.current = false;
            c9 = 3;
            const obj57 = { value: closure_132_16, done: true };
            return obj57;
          }
        } else if (6 === tmp8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            if (null != closure_132_8) {
              const obj59 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
              onComplete(handoffDelayMs[21]).dispatch(obj59);
              const obj26 = onComplete(handoffDelayMs[21]);
            }
            closure_6.current = null;
            tmp3.current = false;
            c9 = 3;
            const obj60 = { value, done: true };
            return obj60;
          } else {
            closure_132_23 = value;
            if (closure_132_7()) {
              let conjureCopyDestination = null;
              if (null != closure_132_23) {
                conjureCopyDestination = closure_0(handoffDelayMs[20]).resolveConjureCopyDestination(projectId, guildId, closure_132_23.appChannelId);
                const obj24 = closure_0(handoffDelayMs[20]);
              }
              closure_132_24 = conjureCopyDestination;
              let str3 = "failed";
              if (null != closure_132_23) {
                str3 = "ready";
              }
              c8 = 8;
              c9 = 1;
              const obj62 = { value: closure_132_31(projectId, guildId, closure_132_19, closure_132_24, str3), done: false };
              return obj62;
            } else {
              ref = 0;
              if (null != closure_132_8) {
                const obj63 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
                onComplete(handoffDelayMs[21]).dispatch(obj63);
                const obj21 = onComplete(handoffDelayMs[21]);
              }
              closure_6.current = null;
              tmp3.current = false;
              c9 = 3;
              const obj67 = { value: closure_132_16, done: true };
              return obj67;
            }
          }
        } else if (7 === tmp8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            if (null != closure_132_8) {
              const obj68 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
              onComplete(handoffDelayMs[21]).dispatch(obj68);
              const obj18 = onComplete(handoffDelayMs[21]);
            }
            closure_6.current = null;
            tmp3.current = false;
            c9 = 3;
            const obj69 = { value, done: true };
            return obj69;
          } else if (closure_132_7()) {
            closure_132_25 = null != ConjureRemixStore.getFailure(projectId);
            let tmp64 = !closure_132_25;
            if (!closure_132_25) {
              let isSetupCompletedResult = ConjureRemixStore.isSetupCompleted(projectId);
              if (!isSetupCompletedResult) {
                const integrationStatus = ConjureProjectStore.getIntegrationStatus(projectId);
                let preview_ready;
                if (integrationStatus != null) {
                  preview_ready = integrationStatus.preview_ready;
                }
                isSetupCompletedResult = true === preview_ready;
              }
              tmp64 = isSetupCompletedResult;
            }
            closure_132_26 = tmp64;
            let str = "failed";
            if (!closure_132_25) {
              let str2 = "none";
              if (closure_132_26) {
                str2 = "ready";
              }
              str = str2;
            }
            closure_132_27 = str;
            closure_132_28 = closure_0(handoffDelayMs[20]).resolveConjureCopyDestination(projectId, null);
            c8 = 9;
            c9 = 1;
            const obj71 = { value: closure_132_31(projectId, null, null, closure_132_28, closure_132_27), done: false };
            return obj71;
          } else {
            ref = 0;
            if (null != closure_132_8) {
              const obj72 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
              onComplete(handoffDelayMs[21]).dispatch(obj72);
              const obj13 = onComplete(handoffDelayMs[21]);
            }
            closure_6.current = null;
            tmp3.current = false;
            c9 = 3;
            const obj74 = { value: closure_132_16, done: true };
            return obj74;
          }
        } else if (8 === tmp8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            if (null != closure_132_8) {
              const obj76 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
              onComplete(handoffDelayMs[21]).dispatch(obj76);
              const obj10 = onComplete(handoffDelayMs[21]);
            }
            closure_6.current = null;
            tmp3.current = false;
            c9 = 3;
            const obj77 = { value, done: true };
            return obj77;
          } else {
            ref = 0;
            if (null != closure_132_8) {
              const obj79 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
              onComplete(handoffDelayMs[21]).dispatch(obj79);
              const obj7 = onComplete(handoffDelayMs[21]);
            }
            closure_6.current = null;
            tmp3.current = false;
            c9 = 3;
            const obj83 = { value: closure_132_16, done: true };
            return obj83;
          }
        } else if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          ref = 0;
          if (null != closure_132_8) {
            const obj84 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
            onComplete(handoffDelayMs[21]).dispatch(obj84);
            let obj4 = onComplete(handoffDelayMs[21]);
          }
          closure_6.current = null;
          tmp3.current = false;
          c9 = 3;
          const obj85 = { value, done: true };
          return obj85;
        } else {
          ref = 0;
          if (null != closure_132_8) {
            const obj86 = { type: "CONJURE_REMIX_FINISHING_SET", projectId: closure_132_8, finishing: false };
            onComplete(handoffDelayMs[21]).dispatch(obj86);
            let obj = onComplete(handoffDelayMs[21]);
          }
          closure_6.current = null;
          tmp3.current = false;
          c9 = 3;
          const obj87 = { value: closure_132_16, done: true };
          return obj87;
        }
      } catch (tmp477) {
        closure_6 = tmp477;
        if (tmp4 === ref) {
          c9 = tmp2;
          throw tmp477;
        } else {
          c8 = tmp;
        }
      }
    }
  });
  const items1 = [remix, handoffDelayMs];
  return {
    phase: tmp[0],
    start: noop.useCallback(function(arg0) {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }, items1)
  };
};