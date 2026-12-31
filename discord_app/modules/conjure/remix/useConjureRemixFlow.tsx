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
      const intl6 = util.intl;
      let stringResult = intl6.string(_modDef4499["2TH5KD"]);
    } else if (null != server) {
      const intl5 = util.intl;
      const obj2 = { server };
      stringResult = intl5.formatToPlainString(_modDef4499["ic4+9u"], obj2);
    } else {
      const intl4 = util.intl;
      stringResult = intl4.string(_modDef4499["5hZZcU"]);
    }
  } else {
    if ("customize" === arg0) {
      const intl3 = util.intl;
      let stringResult1 = intl3.string(_modDef4499.nPHAZU);
    } else if (null != server) {
      const intl2 = util.intl;
      const obj = { server };
      stringResult1 = intl2.formatToPlainString(_modDef4499["4PdfX/"], obj);
    } else {
      const intl = util.intl;
      stringResult1 = intl.string(_modDef4499.JdEug0);
    }
    return stringResult1;
  }
}
function stepLabels(arg0, server, arg2) {
  if ("convert" === arg0) {
    const intl4 = util.intl;
    let stringResult = intl4.string(_modDef4499.OiqZcK);
    let tmp7 = importDefault;
    let tmp9 = require;
  } else if ("customize" === arg0) {
    const intl3 = util.intl;
    stringResult = intl3.string(_modDef4499.f18FQe);
    tmp7 = importDefault;
    tmp9 = require;
  } else if (null != server) {
    const intl2 = util.intl;
    const obj = { server };
    stringResult = intl2.formatToPlainString(_modDef4499.kixDyu, obj);
    tmp7 = importDefault;
    tmp9 = require;
  } else {
    const intl = util.intl;
    const tmp5 = _modDef4499;
    if (arg2) {
      let FUZyEf = tmp5.FUZyEf;
      tmp7 = importDefault;
    } else {
      FUZyEf = tmp5["9oa9Om"];
      tmp7 = importDefault;
    }
    stringResult = intl.string(FUZyEf);
    tmp9 = require;
  }
  const intl5 = tmp9(1114).intl;
  items = [intl5.string(tmp7(4499).hnnqud), , ];
  const intl6 = tmp9(1114).intl;
  items[1] = intl6.string(tmp7(4499).b4zSWD);
  items[2] = stringResult;
  return items;
}
function waitForRemixSetup(projectId, fn) {
  closure_1 = fn;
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
    return Promise.resolve(obj3);
  } else {
    let setupStage = ConjureRemixStore.getSetupStage(projectId);
    if (null != setupStage) {
      fn(setupStage);
    }
    const promise = new Promise((projectId) => {
      setupStage = c2;
      c2 = null != ConjureRemixStore.getSetupStartedAt(projectId);
      function done(arg0) {

      }
      let num = 45000;
      if (!c2) {
        num = projectId(setupStage[10]).CONJURE_REMIX_STARTING_MAX_MS;
      }
      let timeout = setTimeout(() => {
        if (typeof done === "function") {
          const _clearTimeout = clearTimeout;
          clearTimeout(closure_4);
          ConjureRemixStore.removeChangeListener(check);
          ConjureProjectStore.removeChangeListener(check);
          projectId({ ok: true });
          const obj = { ok: true };
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      }, num);
      function check() {
        let tmp = c2;
        if (!c2) {
          tmp = null == ConjureRemixStore.getSetupStartedAt(projectId);
        }
        if (!tmp) {
          c2 = true;
          let _clearTimeout = clearTimeout;
          clearTimeout(timeout);
          const _setTimeout = setTimeout;
          timeout = setTimeout(() => {
            if (typeof done === "function") {
              const _clearTimeout = clearTimeout;
              clearTimeout(closure_1_4);
              ConjureRemixStore.removeChangeListener(check);
              ConjureProjectStore.removeChangeListener(check);
              projectId({ ok: true });
              const obj = { ok: true };
            } else {
              throw new TypeError("Trying to call a non-function");
            }
          }, 45000);
        }
        setupStage = ConjureRemixStore.getSetupStage(projectId);
        let tmp9 = null != setupStage;
        if (tmp9) {
          tmp9 = setupStage !== setupStage;
        }
        if (tmp9) {
          setupStage(setupStage);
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
    return promise;
  }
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
          const obj4 = {
            value: waitForRemixSetup(closure_0, () => {

                    }),
            done: false
          };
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
  closure_6 = noop.useRef(onComplete);
  items = [onComplete];
  const effect = noop.useEffect(() => {
    closure_6.current = onComplete;
  }, items);
  const effect1 = noop.useEffect(() => {
    closure_4.current = true;
    return () => {
      closure_1_4.current = false;
    };
  }, []);
  closure_0 = asyncGeneratorStep(async (arg0) => {
    if (c8 === 2) {
      c8 = 3;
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
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            let obj3 = { value, done: true };
            return obj3;
          } else {
            closure_4 = tmp3;
            closure_3 = tmp5;
            closure_131_0 = undefined;
            closure_131_1 = undefined;
            closure_131_2 = undefined;
            closure_131_3 = undefined;
            closure_131_4 = undefined;
            ({ source: closure_131_0, serverId: closure_131_1, name: closure_131_2, changes: closure_131_3, autoUpdates: closure_131_4 } = closure_0);
            let id;
            closure_131_6 = undefined;
            closure_131_8 = undefined;
            closure_131_9 = undefined;
            closure_131_10 = undefined;
            closure_131_11 = undefined;
            closure_131_12 = undefined;
            closure_131_13 = undefined;
            closure_131_14 = undefined;
            closure_131_15 = undefined;
            closure_131_16 = undefined;
            let projectId;
            let guildId;
            closure_131_19 = undefined;
            closure_131_20 = undefined;
            closure_131_21 = undefined;
            closure_131_22 = undefined;
            closure_131_23 = undefined;
            closure_131_24 = undefined;
            closure_131_7 = function sameAccount() {
              return AuthenticationStore.getId() === closure_1_5;
            };
            c7 = 1;
            c8 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else if (1 === tmp8) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            let obj4 = { value, done: true };
            return obj4;
          } else if (tmp260.current) {
            c8 = 3;
            return { value: null, done: true };
          } else {
            tmp260.current = true;
            id = AuthenticationStore.getId();
            closure_131_6 = function isMounted() {
              return closure_1_4.current;
            };
            let ref = 1;
            closure_131_25 = function updatePhase(arg0) {
              if (typeof ref === "function") {
                if (closure_4.current) {
                  closure_3(arg0);
                }
              } else {
                throw new TypeError("Trying to call a non-function");
              }
            };
            closure_131_26 = function setStep(step, guildId, server, arg3) {
              const obj = { kind: "running", title, subtitle: progressSubtitle(closure_1_12, guildId, server), steps: closure_0(handoffDelayMs[17]).buildConjureProgressSteps(stepLabels(closure_1_12, server, closure_1_13), step, undefined) };
              if (typeof ref === "function") {
                if (closure_4.current) {
                  closure_3(obj);
                }
              } else {
                throw new TypeError("Trying to call a non-function");
              }
              const obj2 = closure_0(handoffDelayMs[17]);
            };
            closure_131_27 = function finishAndHandoff(arg0, arg1, arg2, arg3) {
              const self = this;
              const apply = closure_28.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            closure_131_28 = function _finishAndHandoff() {
              const self = this;
              const tmp = closure_4(function*(arg0, arg1, arg2, arg3) {
                if (c8 === 2) {
                  c8 = 3;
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
                    c8 = 2;
                    if (0 === c7) {
                      if (arg0 === 1) {
                        c8 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c8 = 3;
                        const obj3 = { value, done: true };
                        return obj3;
                      } else {
                        closure_5 = tmp3;
                        closure_133_0 = closure_0;
                        closure_133_1 = closure_1;
                        closure_133_2 = closure_3;
                        closure_2_26(3, closure_1, closure_2);
                        if (ref()) {
                          if (closure_2_7()) {
                            let num7 = closure_2;
                            if (closure_2 == null) {
                              num7 = 260;
                              if (ref.useReducedMotion) {
                                num7 = 0;
                              }
                            }
                            c7 = 1;
                            c8 = 1;
                            const obj4 = {
                              value: (function waitMs(arg0) {
                                            closure_0 = arg0;
                                            if (arg0 <= 0) {
                                              let resolved = Promise.resolve();
                                            } else {
                                              resolved = new Promise(/* F151058 */ function() { ... });
                                            }
                                            return resolved;
                                          })(num7),
                              done: false
                            };
                            return obj4;
                          }
                        }
                        c8 = 3;
                      }
                    } else if (arg0 === 1) {
                      c8 = 3;
                      throw value;
                    } else if (arg0 !== 2) {
                      let tmp9 = closure_134_6();
                      if (tmp9) {
                        tmp9 = closure_134_7();
                      }
                      if (tmp9) {
                        const obj = { projectId: closure_133_0, name: closure_134_8, guildId: closure_133_1, destination: closure_133_2 };
                        tmp2.current(obj);
                      }
                    }
                    c8 = 3;
                    const obj5 = { value, done: true };
                    return obj5;
                  } catch (tmp25) {
                    c8 = tmp;
                    throw tmp25;
                  }
                }
              });
              closure_28 = tmp;
              const apply = tmp.apply;
              if (typeof apply === "unknown") {
                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
              } else {
                applyArgumentsResult = apply(self, arguments);
              }
              return applyArgumentsResult;
            };
            closure_131_8 = closure_131_2.trim();
            const obj35 = closure_0(handoffDelayMs[16]);
            closure_131_9 = obj35.conjureCopyKeepsUpdates(closure_131_0, closure_131_1, closure_131_4, closure_131_3);
            const obj36 = closure_0(handoffDelayMs[16]);
            closure_131_10 = obj36.conjureCopyAutoPublishes(closure_131_0, closure_131_1, closure_131_4, closure_131_3);
            closure_131_11 = closure_0(handoffDelayMs[10]).conjureCopyChangesType(closure_131_0, closure_131_1);
            let str = "copy";
            if (!closure_131_10) {
              let str2 = "customize";
              if (closure_131_11) {
                str2 = "convert";
              }
              str = str2;
            }
            closure_131_12 = str;
            let hasProfileWidgetResult = "copy" === closure_131_12;
            if (hasProfileWidgetResult) {
              hasProfileWidgetResult = null == closure_131_1;
            }
            if (hasProfileWidgetResult) {
              hasProfileWidgetResult = closure_0(handoffDelayMs[12]).hasProfileWidget(closure_131_0);
              const obj38 = closure_0(handoffDelayMs[12]);
            }
            closure_131_13 = hasProfileWidgetResult;
            let tmp236 = null;
            if (null != closure_131_1) {
              const guild = GuildStore.getGuild(closure_131_1);
              let name;
              if (guild != null) {
                name = guild.name;
              }
              c1 = name;
              if (name == null) {
                c1 = null;
              }
              tmp236 = c1;
            }
            closure_131_14 = tmp236;
            const intl2 = closure_0(handoffDelayMs[8]).intl;
            let obj5 = { projectName: closure_131_8 };
            closure_131_15 = intl2.formatToPlainString(onComplete(handoffDelayMs[9]).lDV3VN, obj5);
            closure_131_26(0, closure_131_1, closure_131_14);
            let confirmResult = closure_131_1;
            if (closure_131_9) {
              const obj7 = { name: closure_131_8, copy: true };
              let obj8 = obj7;
            } else {
              obj8 = { name: closure_131_8 };
            }
            confirmResult = closure_0.confirm(confirmResult, obj8);
            c7 = 3;
            c8 = 1;
            const obj37 = closure_0(handoffDelayMs[10]);
          }
        } else if (2 === tmp8) {
          ref = 0;
          tmp260.current = false;
          throw tmp260;
        } else if (3 === tmp8) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            tmp260.current = false;
            c8 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            closure_131_16 = value;
            if (closure_131_7()) {
              if (null == tmp280) {
                closure_131_25({ kind: "form" });
                ref = 0;
                tmp260.current = false;
                c8 = 3;
                return { value: null, done: true };
              } else if (closure_131_16.ok) {
                projectId = closure_131_16.projectId;
                guildId = closure_131_16.guildId;
                let tmp131 = null;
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
                  tmp131 = c2;
                }
                closure_131_19 = tmp131;
                const obj29 = closure_0(handoffDelayMs[16]);
                closure_131_20 = obj29.sendConjureCopyFirstMessage(closure_131_0, projectId, closure_131_1, closure_131_3);
                let tmp147 = closure_131_10;
                if (!closure_131_10) {
                  tmp147 = null == guildId;
                }
                if (!tmp147) {
                  const result = closure_0(handoffDelayMs[18]).allowConjureRemixPermissions(projectId, closure_131_0.id);
                  const obj30 = closure_0(handoffDelayMs[18]);
                }
                if ("copy" !== closure_131_12) {
                  if (closure_131_11) {
                    (function watchConversionAfterSetup(projectId, arg1, id) {
                      const self = this;
                      const apply = closure_1_16.apply;
                      if (typeof apply === "unknown") {
                        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                      } else {
                        applyArgumentsResult = apply(self, arguments);
                      }
                      return applyArgumentsResult;
                    })(projectId, closure_131_20, id);
                  }
                  let tmp173 = closure_131_6();
                  if (tmp173) {
                    tmp173 = closure_131_7();
                  }
                  if (tmp173) {
                    const obj11 = { projectId, name: closure_131_8, guildId, destination: null };
                    ref.current(obj11);
                  }
                  ref = 0;
                  tmp260.current = false;
                  c8 = 3;
                  const obj12 = { value: closure_131_16, done: true };
                  return obj12;
                } else {
                  closure_131_26(1, guildId, closure_131_19);
                  c7 = 4;
                  c8 = 1;
                  const obj13 = {
                    value: waitForRemixSetup(projectId, (arg0) => {
                                    if ("preparing" === arg0) {
                                      const intl = closure_0(handoffDelayMs[8]).intl;
                                      const obj = { kind: "running", title, subtitle: progressSubtitle(closure_1_12, closure_1_18, closure_1_19), steps: null };
                                      const stringResult = intl.string(onComplete(handoffDelayMs[9]).rwUuys);
                                      obj.steps = closure_0(handoffDelayMs[17]).buildConjureProgressSteps(stepLabels(closure_1_12, closure_1_19, closure_1_13), 1, stringResult);
                                      if (typeof ref === "function") {
                                        if (closure_4.current) {
                                          closure_3(obj);
                                        }
                                      } else {
                                        throw new TypeError("Trying to call a non-function");
                                      }
                                      const obj2 = closure_0(handoffDelayMs[17]);
                                    }
                                  }),
                    done: false
                  };
                  return obj13;
                }
              } else {
                closure_131_25({ kind: "form" });
                ref = 0;
                tmp260.current = false;
                c8 = 3;
                const obj14 = { value: closure_131_16, done: true };
                return obj14;
              }
            } else {
              ref = 0;
              tmp260.current = false;
              c8 = 3;
              const obj15 = { value: tmp280, done: true };
              return obj15;
            }
          }
        } else if (4 === tmp8) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            tmp260.current = false;
            c8 = 3;
            const obj16 = { value, done: true };
            return obj16;
          } else {
            closure_131_21 = value;
            if (closure_131_7()) {
              if (closure_131_21.ok) {
                if (null != guildId) {
                  if (false === sourceLive.getSourceLive(projectId)) {
                    const result1 = closure_0(handoffDelayMs[18]).allowConjureRemixPermissions(projectId, closure_131_0.id);
                    c7 = 5;
                    c8 = 1;
                    const obj18 = { value: closure_131_27(projectId, guildId, closure_131_19, null), done: false };
                    return obj18;
                  }
                }
                closure_131_26(2, guildId, closure_131_19);
                if (null != guildId) {
                  const obj21 = closure_0(handoffDelayMs[18]);
                  const obj19 = {
                    onPreviewWaiting(arg0) {
                                    let num = 2;
                                    if (arg0) {
                                      num = 1;
                                    }
                                    let stringResult;
                                    if (arg0) {
                                      const intl = closure_0(handoffDelayMs[8]).intl;
                                      stringResult = intl.string(onComplete(handoffDelayMs[9]).rwUuys);
                                    }
                                    const obj = { kind: "running", title, subtitle: progressSubtitle(closure_1_12, closure_1_18, closure_1_19), steps: closure_0(handoffDelayMs[17]).buildConjureProgressSteps(stepLabels(closure_1_12, closure_1_19, closure_1_13), num, stringResult) };
                                    if (typeof ref === "function") {
                                      if (closure_4.current) {
                                        closure_3(obj);
                                      }
                                    } else {
                                      throw new TypeError("Trying to call a non-function");
                                    }
                                    const obj2 = closure_0(handoffDelayMs[17]);
                                  },
                    onConsentWaiting(arg0) {
                                    let stringResult;
                                    if (arg0) {
                                      const intl = closure_0(handoffDelayMs[8]).intl;
                                      stringResult = intl.string(onComplete(handoffDelayMs[9]).JZWWkt);
                                    }
                                    const obj = { kind: "running", title, subtitle: progressSubtitle(closure_1_12, closure_1_18, closure_1_19), steps: closure_0(handoffDelayMs[17]).buildConjureProgressSteps(stepLabels(closure_1_12, closure_1_19, closure_1_13), 2, stringResult) };
                                    if (typeof ref === "function") {
                                      if (closure_4.current) {
                                        closure_3(obj);
                                      }
                                    } else {
                                      throw new TypeError("Trying to call a non-function");
                                    }
                                    const obj2 = closure_0(handoffDelayMs[17]);
                                  }
                  };
                  c7 = 6;
                  c8 = 1;
                  const obj20 = { value: obj21.publishConjureCopy(projectId, guildId, closure_131_0.id, obj19), done: false };
                  return obj20;
                } else {
                  c7 = 7;
                  c8 = 1;
                  const obj22 = {
                    value: (function preparePersonalCopyLive(projectId, arg1, id) {
                                    const self = this;
                                    const apply = title.apply;
                                    if (typeof apply === "unknown") {
                                      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                                    } else {
                                      applyArgumentsResult = apply(self, arguments);
                                    }
                                    return applyArgumentsResult;
                                  })(projectId, closure_131_0, id),
                    done: false
                  };
                  return obj22;
                }
              } else {
                const obj23 = { kind: "failed", projectId, guildId, title: closure_131_15, subtitle: progressSubtitle(closure_131_12, guildId, closure_131_19), steps: null, error: null };
                const obj17 = closure_0(handoffDelayMs[17]);
                obj23.steps = obj17.buildConjureProgressSteps(stepLabels(closure_131_12, closure_131_19, closure_131_13), 1, undefined, 1);
                let intl = closure_0(handoffDelayMs[8]).intl;
                const obj25 = { reason: closure_131_21.reason };
                obj23.error = intl.formatToPlainString(onComplete(handoffDelayMs[9]).Up6Ssw, obj25);
                closure_131_25(obj23);
                ref = 0;
                tmp260.current = false;
                c8 = 3;
                const obj26 = { value: closure_131_16, done: true };
                return obj26;
              }
            } else {
              ref = 0;
              tmp260.current = false;
              c8 = 3;
              const obj27 = { value: closure_131_16, done: true };
              return obj27;
            }
          }
        } else if (5 === tmp8) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            tmp260.current = false;
            c8 = 3;
            const obj28 = { value, done: true };
            return obj28;
          } else {
            ref = 0;
            tmp260.current = false;
            c8 = 3;
            const obj31 = { value: closure_131_16, done: true };
            return obj31;
          }
        } else if (6 === tmp8) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            tmp260.current = false;
            c8 = 3;
            const obj32 = { value, done: true };
            return obj32;
          } else {
            closure_131_22 = value;
            if (closure_131_7()) {
              let conjureCopyDestination = null;
              if (null != closure_131_22) {
                conjureCopyDestination = closure_0(handoffDelayMs[18]).resolveConjureCopyDestination(projectId, guildId, closure_131_22.appChannelId);
                const obj10 = closure_0(handoffDelayMs[18]);
              }
              closure_131_23 = conjureCopyDestination;
              c7 = 8;
              c8 = 1;
              const obj33 = { value: closure_131_27(projectId, guildId, closure_131_19, closure_131_23), done: false };
              return obj33;
            } else {
              ref = 0;
              tmp260.current = false;
              c8 = 3;
              const obj34 = { value: closure_131_16, done: true };
              return obj34;
            }
          }
        } else if (7 === tmp8) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            tmp260.current = false;
            c8 = 3;
            const obj39 = { value, done: true };
            return obj39;
          } else if (closure_131_7()) {
            closure_131_24 = closure_0(handoffDelayMs[18]).resolveConjureCopyDestination(projectId, null);
            c7 = 9;
            c8 = 1;
            const obj40 = { value: closure_131_27(projectId, null, null, closure_131_24), done: false };
            return obj40;
          } else {
            ref = 0;
            tmp260.current = false;
            c8 = 3;
            const obj41 = { value: closure_131_16, done: true };
            return obj41;
          }
        } else if (8 === tmp8) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            tmp260.current = false;
            c8 = 3;
            const obj42 = { value, done: true };
            return obj42;
          } else {
            ref = 0;
            tmp260.current = false;
            c8 = 3;
            const obj43 = { value: closure_131_16, done: true };
            return obj43;
          }
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          ref = 0;
          tmp260.current = false;
          c8 = 3;
          const obj44 = { value, done: true };
          return obj44;
        } else {
          ref = 0;
          tmp260.current = false;
          c8 = 3;
          let obj = { value: closure_131_16, done: true };
          return obj;
        }
      } catch (tmp260) {
        if (tmp4 === ref) {
          c8 = tmp2;
          throw tmp260;
        } else {
          c7 = tmp;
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