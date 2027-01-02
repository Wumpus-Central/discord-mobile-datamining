// discord_app/modules/conjure/publish/conjurePublishConnection.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import utils_FunctionUtils from "../../../../discord_common/js/shared/utils/FunctionUtils.tsx";
import conjureProjectSockets from "../connection/conjureProjectSockets.tsx";
import conjureViewsStatus from "../views/conjureViewsStatus.tsx";
import conjureAppInServer from "../projects/conjureAppInServer.tsx";
import UserActionCreators from "../../../actions/UserActionCreators.tsx";
import requestConjureDevicePermissionsDefault from "../device_permissions/requestConjureDevicePermissions.tsx";
import conjureDevicePermissions from "../device_permissions/conjureDevicePermissions.tsx";
import ConjurePublishTypes from "ConjurePublishTypes.tsx";
import conjurePublishFailure from "conjurePublishFailure.tsx";
import conjureVoiceChannelPin from "../voice_channel_pin/conjureVoiceChannelPin.tsx";
import ConjurePublishActionCreators from "ConjurePublishActionCreators.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

require = fn;
function rejectPendingPatchNotesDraft(projectId, arg1) {
  value = map2.get(projectId);
  if (null != value) {
    map2.delete(projectId);
    const _clearTimeout = clearTimeout;
    clearTimeout(value.timeout);
    const _Error = Error;
    const error = new Error(arg1);
    value.reject(error);
  }
}
function parsePreviewBot(preview_bot) {
  if (null != preview_bot) {
    if (typeof preview_bot === "object") {
      if (typeof preview_bot.has_bot_surface !== "boolean") {
        return null;
      } else {
        items = [];
        const _Array = Array;
        if (Array.isArray(preview_bot.commands)) {
          const commands = preview_bot.commands;
          const iter = commands[Symbol.iterator]();
          const nextResult = iter.next();
          while (iter !== undefined) {
            let tmp5 = nextResult;
            if (null != nextResult) {
              if (typeof tmp5 === "object") {
                let tmp22 = tmp5;
                let type = tmp5.type;
                let tmp23 = type;
                let tmp7 = 1 !== type;
                if (tmp7) {
                  tmp7 = 2 !== tmp23;
                }
                if (tmp7) {
                  tmp7 = 3 !== tmp23;
                }
                if (!tmp7) {
                  tmp7 = typeof tmp22.name !== "string";
                }
                if (!tmp7) {
                  tmp7 = "" === tmp22.name;
                }
                if (!tmp7) {
                  let obj = { type: null, name: null };
                  obj.type = tmp23;
                  obj.name = tmp22.name;
                  if (typeof tmp22.description !== "string") {
                    let obj2 = {};
                    let merged = Object.assign(obj2);
                    obj.dmCapable = true === tmp22.dm_capable;
                    obj = tmp11(obj);
                  }
                  let obj3 = { description: null };
                  obj3.description = tmp22.description;
                  obj2 = obj3;
                }
              }
            }
            continue;
          }
        }
        const obj4 = { hasBotSurface: preview_bot.has_bot_surface, commands: items };
        return obj4;
      }
    }
  }
  return null;
}
function rejectPendingPublishOptions(arg0, arg1) {
  value = map3.get(arg0);
  if (null != value) {
    map3.delete(arg0);
    const _clearTimeout = clearTimeout;
    clearTimeout(value.timeout);
    const _Error = Error;
    const error = new Error(arg1);
    value.reject(error);
  }
}
const map = new Map();
const map1 = new Map();
const map2 = new Map();
let set = new Set(fn(11061).CONJURE_PUBLISH_PROGRESS_STAGES);
const set1 = new Set(["activity", "automod", "widget", "bot"]);
const map3 = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishConnection.tsx");

export const publishFrameHandlers = {
  publish_notice(id, projectId) {
    DispatcherDefault.dispatch({ type: "CONJURE_CHAT_PUBLISH_NOTICE", projectId: projectId.projectId, id: id.id, content: id.content, timestamp: id.ts, publishNotice: id.publish_notice });
  }
};
export function parseSafetyRecheck(status) {
  status = status.status;
  if ("pending" !== status) {
    if ("unavailable" !== status) {
      if ("not_held" === status) {
        return { status: "cleared", reason: "" };
      } else {
        if ("cleared" !== status) {
          if ("held" !== status) {
            if ("limited" === status) {
              if ("cooldown" === status.limit) {
                const obj = { status: "limited", limit: status.limit };
                let tmp2 = obj;
              } else {
                tmp2 = null;
              }
              return tmp2;
            } else {
              return null;
            }
          }
        }
        let tmp3 = null;
        if (typeof status.reason === "string") {
          ({ status: obj3.status, reason: obj3.reason } = status);
          tmp3 = { status: null, reason: null };
          const obj2 = { status: null, reason: null };
        }
        return tmp3;
      }
    }
  }
  return { status: status.status };
}
export function failPendingSafetyRecheck(projectId) {
  const safetyRecheck = ConjurePublishStatusStore.getSafetyRecheck(projectId);
  let status;
  if (safetyRecheck != null) {
    status = safetyRecheck.status;
  }
  if ("pending" === status) {
    const obj2 = { status: "unavailable" };
    closure_0 = projectId;
    const _clearTimeout = clearTimeout;
    clearTimeout(map.get(projectId));
    map.delete(projectId);
    if ("pending" === obj2.status) {
      const _setTimeout = setTimeout;
      const result = map.set(projectId, setTimeout(() => {
        let safetyRecheck = closure_2_6.getSafetyRecheck(closure_1_0);
        let status;
        if (safetyRecheck != null) {
          status = safetyRecheck.status;
        }
        if ("pending" === status) {
          let obj2 = { status: "unavailable" };
          closure_0 = closure_1_0;
          let _clearTimeout = clearTimeout;
          clearTimeout(closure_2_7.get(closure_1_0));
          closure_2_7.delete(closure_1_0);
          if ("pending" === obj2.status) {
            let _setTimeout = setTimeout;
            let result = closure_2_7.set(closure_1_0, setTimeout(() => {
              let safetyRecheck = closure_2_6.getSafetyRecheck(closure_1_0);
              let status;
              if (safetyRecheck != null) {
                status = safetyRecheck.status;
              }
              if ("pending" === status) {
                let obj2 = { status: "unavailable" };
                closure_0 = closure_1_0;
                let _clearTimeout = clearTimeout;
                clearTimeout(closure_2_7.get(closure_1_0));
                closure_2_7.delete(closure_1_0);
                if ("pending" === obj2.status) {
                  let _setTimeout = setTimeout;
                  let result = closure_2_7.set(closure_1_0, setTimeout(() => {
                    let safetyRecheck = closure_2_6.getSafetyRecheck(closure_1_0);
                    let status;
                    if (safetyRecheck != null) {
                      status = safetyRecheck.status;
                    }
                    if ("pending" === status) {
                      let obj2 = { status: "unavailable" };
                      closure_0 = closure_1_0;
                      let _clearTimeout = clearTimeout;
                      clearTimeout(closure_2_7.get(closure_1_0));
                      closure_2_7.delete(closure_1_0);
                      if ("pending" === obj2.status) {
                        let _setTimeout = setTimeout;
                        let result = closure_2_7.set(closure_1_0, setTimeout(() => {
                          let safetyRecheck = closure_2_6.getSafetyRecheck(closure_1_0);
                          let status;
                          if (safetyRecheck != null) {
                            status = safetyRecheck.status;
                          }
                          if ("pending" === status) {
                            let obj2 = { status: "unavailable" };
                            closure_0 = closure_1_0;
                            let _clearTimeout = clearTimeout;
                            clearTimeout(closure_2_7.get(closure_1_0));
                            closure_2_7.delete(closure_1_0);
                            if ("pending" === obj2.status) {
                              let _setTimeout = setTimeout;
                              let result = closure_2_7.set(closure_1_0, setTimeout(/* F102537 */ function() { ... }, 180000));
                            }
                            let obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId: closure_1_0, recheck: obj2 };
                            closure_2_1(closure_2_2[4]).dispatch(obj3);
                            let obj = closure_2_1(closure_2_2[4]);
                          }
                        }, 180000));
                      }
                      let obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId: closure_1_0, recheck: obj2 };
                      closure_2_1(closure_2_2[4]).dispatch(obj3);
                      let obj = closure_2_1(closure_2_2[4]);
                    }
                  }, 180000));
                }
                let obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId: closure_1_0, recheck: obj2 };
                closure_2_1(closure_2_2[4]).dispatch(obj3);
                let obj = closure_2_1(closure_2_2[4]);
              }
            }, 180000));
          }
          let obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId: closure_1_0, recheck: obj2 };
          closure_2_1(closure_2_2[4]).dispatch(obj3);
          let obj = closure_2_1(closure_2_2[4]);
        }
      }, 180000));
    }
    const obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId, recheck: obj2 };
    DispatcherDefault.dispatch(obj3);
  }
}
export function forgetClearedSafetyRecheck(projectId) {
  const safetyRecheck = ConjurePublishStatusStore.getSafetyRecheck(projectId);
  let status;
  if (safetyRecheck != null) {
    status = safetyRecheck.status;
  }
  if ("cleared" === status) {
    closure_0 = projectId;
    const _clearTimeout = clearTimeout;
    clearTimeout(map.get(projectId));
    map.delete(projectId);
    const obj2 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId, recheck: null };
    DispatcherDefault.dispatch(obj2);
  }
}
export function requestConjureSafetyRecheck(projectId) {
  const safetyRecheck = ConjurePublishStatusStore.getSafetyRecheck(projectId);
  let status;
  if (safetyRecheck != null) {
    status = safetyRecheck.status;
  }
  if ("pending" !== status) {
    const tmp3 = require("conjureProjectSockets").sendOnConjureSocket(projectId, "safety recheck", (sendSafetyRecheck) => sendSafetyRecheck.sendSafetyRecheck()) ? { status: "pending" } : { status: "unavailable" };
    _require = projectId;
    const _clearTimeout = clearTimeout;
    clearTimeout(map.get(projectId));
    map.delete(projectId);
    if ("pending" === tmp3.status) {
      const _setTimeout = setTimeout;
      const result = map.set(projectId, setTimeout(() => {
        let safetyRecheck = closure_2_6.getSafetyRecheck(closure_1_0);
        let status;
        if (safetyRecheck != null) {
          status = safetyRecheck.status;
        }
        if ("pending" === status) {
          let obj2 = { status: "unavailable" };
          closure_0 = closure_1_0;
          let _clearTimeout = clearTimeout;
          clearTimeout(closure_2_7.get(closure_1_0));
          closure_2_7.delete(closure_1_0);
          if ("pending" === obj2.status) {
            let _setTimeout = setTimeout;
            let result = closure_2_7.set(closure_1_0, setTimeout(() => {
              let safetyRecheck = closure_2_6.getSafetyRecheck(closure_1_0);
              let status;
              if (safetyRecheck != null) {
                status = safetyRecheck.status;
              }
              if ("pending" === status) {
                let obj2 = { status: "unavailable" };
                closure_0 = closure_1_0;
                let _clearTimeout = clearTimeout;
                clearTimeout(closure_2_7.get(closure_1_0));
                closure_2_7.delete(closure_1_0);
                if ("pending" === obj2.status) {
                  let _setTimeout = setTimeout;
                  let result = closure_2_7.set(closure_1_0, setTimeout(() => {
                    let safetyRecheck = closure_2_6.getSafetyRecheck(closure_1_0);
                    let status;
                    if (safetyRecheck != null) {
                      status = safetyRecheck.status;
                    }
                    if ("pending" === status) {
                      let obj2 = { status: "unavailable" };
                      closure_0 = closure_1_0;
                      let _clearTimeout = clearTimeout;
                      clearTimeout(closure_2_7.get(closure_1_0));
                      closure_2_7.delete(closure_1_0);
                      if ("pending" === obj2.status) {
                        let _setTimeout = setTimeout;
                        let result = closure_2_7.set(closure_1_0, setTimeout(() => {
                          let safetyRecheck = closure_2_6.getSafetyRecheck(closure_1_0);
                          let status;
                          if (safetyRecheck != null) {
                            status = safetyRecheck.status;
                          }
                          if ("pending" === status) {
                            let obj2 = { status: "unavailable" };
                            closure_0 = closure_1_0;
                            let _clearTimeout = clearTimeout;
                            clearTimeout(closure_2_7.get(closure_1_0));
                            closure_2_7.delete(closure_1_0);
                            if ("pending" === obj2.status) {
                              let _setTimeout = setTimeout;
                              let result = closure_2_7.set(closure_1_0, setTimeout(/* F102537 */ function() { ... }, 180000));
                            }
                            let obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId: closure_1_0, recheck: obj2 };
                            closure_2_1(closure_2_2[4]).dispatch(obj3);
                            let obj = closure_2_1(closure_2_2[4]);
                          }
                        }, 180000));
                      }
                      let obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId: closure_1_0, recheck: obj2 };
                      closure_2_1(closure_2_2[4]).dispatch(obj3);
                      let obj = closure_2_1(closure_2_2[4]);
                    }
                  }, 180000));
                }
                let obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId: closure_1_0, recheck: obj2 };
                closure_2_1(closure_2_2[4]).dispatch(obj3);
                let obj = closure_2_1(closure_2_2[4]);
              }
            }, 180000));
          }
          let obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId: closure_1_0, recheck: obj2 };
          closure_2_1(closure_2_2[4]).dispatch(obj3);
          let obj = closure_2_1(closure_2_2[4]);
        }
      }, 180000));
    }
    const obj4 = require("conjureProjectSockets");
    const obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId, recheck: tmp3 };
    DispatcherDefault.dispatch(obj3);
  }
}
export const publishStepHandlers = {
  safety_recheck(status, projectId) {
    projectId = projectId.projectId;
    status = status.status;
    if ("pending" !== status) {
      if ("unavailable" !== status) {
        if ("not_held" === status) {
          let obj2 = { status: "cleared", reason: "" };
        } else {
          if ("cleared" !== status) {
            if ("held" !== status) {
              obj2 = null;
              if ("limited" === status) {
                if ("cooldown" === status.limit) {
                  const obj = { status: "limited", limit: status.limit };
                  let tmp2 = obj;
                } else {
                  tmp2 = null;
                }
                obj2 = tmp2;
              }
            }
          }
          let tmp3 = null;
          if (typeof status.reason === "string") {
            ({ status: obj5.status, reason: obj5.reason } = status);
            tmp3 = { status: null, reason: null };
            const obj4 = { status: null, reason: null };
          }
          obj2 = tmp3;
        }
      }
      if (null != obj2) {
        const _clearTimeout = clearTimeout;
        clearTimeout(map.get(projectId));
        map.delete(projectId);
        let status1;
        if (obj2 != null) {
          status1 = obj2.status;
        }
        if ("pending" === status1) {
          const _setTimeout = setTimeout;
          const result = map.set(projectId, setTimeout(() => {
            let safetyRecheck = closure_2_6.getSafetyRecheck(closure_1_0);
            let status;
            if (safetyRecheck != null) {
              status = safetyRecheck.status;
            }
            if ("pending" === status) {
              let obj2 = { status: "unavailable" };
              closure_0 = closure_1_0;
              let _clearTimeout = clearTimeout;
              clearTimeout(closure_2_7.get(closure_1_0));
              closure_2_7.delete(closure_1_0);
              if ("pending" === obj2.status) {
                let _setTimeout = setTimeout;
                let result = closure_2_7.set(closure_1_0, setTimeout(() => {
                  let safetyRecheck = closure_2_6.getSafetyRecheck(closure_1_0);
                  let status;
                  if (safetyRecheck != null) {
                    status = safetyRecheck.status;
                  }
                  if ("pending" === status) {
                    let obj2 = { status: "unavailable" };
                    closure_0 = closure_1_0;
                    let _clearTimeout = clearTimeout;
                    clearTimeout(closure_2_7.get(closure_1_0));
                    closure_2_7.delete(closure_1_0);
                    if ("pending" === obj2.status) {
                      let _setTimeout = setTimeout;
                      let result = closure_2_7.set(closure_1_0, setTimeout(() => {
                        let safetyRecheck = closure_2_6.getSafetyRecheck(closure_1_0);
                        let status;
                        if (safetyRecheck != null) {
                          status = safetyRecheck.status;
                        }
                        if ("pending" === status) {
                          let obj2 = { status: "unavailable" };
                          closure_0 = closure_1_0;
                          let _clearTimeout = clearTimeout;
                          clearTimeout(closure_2_7.get(closure_1_0));
                          closure_2_7.delete(closure_1_0);
                          if ("pending" === obj2.status) {
                            let _setTimeout = setTimeout;
                            let result = closure_2_7.set(closure_1_0, setTimeout(() => {
                              let safetyRecheck = closure_2_6.getSafetyRecheck(closure_1_0);
                              let status;
                              if (safetyRecheck != null) {
                                status = safetyRecheck.status;
                              }
                              if ("pending" === status) {
                                let obj2 = { status: "unavailable" };
                                closure_0 = closure_1_0;
                                let _clearTimeout = clearTimeout;
                                clearTimeout(closure_2_7.get(closure_1_0));
                                closure_2_7.delete(closure_1_0);
                                if ("pending" === obj2.status) {
                                  let _setTimeout = setTimeout;
                                  let result = closure_2_7.set(closure_1_0, setTimeout(/* F102537 */ function() { ... }, 180000));
                                }
                                let obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId: closure_1_0, recheck: obj2 };
                                closure_2_1(closure_2_2[4]).dispatch(obj3);
                                let obj = closure_2_1(closure_2_2[4]);
                              }
                            }, 180000));
                          }
                          let obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId: closure_1_0, recheck: obj2 };
                          closure_2_1(closure_2_2[4]).dispatch(obj3);
                          let obj = closure_2_1(closure_2_2[4]);
                        }
                      }, 180000));
                    }
                    let obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId: closure_1_0, recheck: obj2 };
                    closure_2_1(closure_2_2[4]).dispatch(obj3);
                    let obj = closure_2_1(closure_2_2[4]);
                  }
                }, 180000));
              }
              let obj3 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId: closure_1_0, recheck: obj2 };
              closure_2_1(closure_2_2[4]).dispatch(obj3);
              let obj = closure_2_1(closure_2_2[4]);
            }
          }, 180000));
        }
        const obj10 = { type: "CONJURE_PROJECT_SAFETY_RECHECK", projectId, recheck: obj2 };
        DispatcherDefault.dispatch(obj10);
      }
    }
    obj2 = { status: status.status };
    const obj11 = { status: status.status };
  },
  publish_options(nonce, projectId) {
    projectId = projectId.projectId;
    let options;
    value = map3.get(projectId);
    if (null != value) {
      if (value.nonce === nonce.nonce) {
        map3.delete(projectId);
        const _clearTimeout = clearTimeout;
        clearTimeout(value.timeout);
        options = nonce.options;
        if (true === nonce.ok) {
          if (null != options) {
            const _Array = Array;
            if (Array.isArray(options.destinations)) {
              if (0 !== options.destinations.length) {
                if (options.destinations.length <= 7) {
                  const destinations2 = options.destinations;
                  if (!destinations2.some((id) => {
                    id = undefined;
                    if (id != null) {
                      id = id.id;
                    }
                    let tmp2 = typeof id !== "string";
                    if (typeof id === "string") {
                      tmp2 = 0 === id.id.length;
                    }
                    if (!tmp2) {
                      tmp2 = id.id.length > 100;
                    }
                    if (!tmp2) {
                      tmp2 = typeof id.label !== "string";
                    }
                    if (!tmp2) {
                      tmp2 = 0 === id.label.length;
                    }
                    if (!tmp2) {
                      tmp2 = id.label.length > 100;
                    }
                    return tmp2;
                  })) {
                    const _Set = Set;
                    const destinations1 = options.destinations;
                    set = new Set(destinations1.map((id) => id.id));
                    if (set.size === options.destinations.length) {
                      const destinations = options.destinations;
                      if (destinations.some((id) => id.id === options.selected_destination_id)) {
                        value.resolve(options);
                      }
                    }
                  }
                }
              }
            }
          }
        }
        let str = nonce.error;
        if (str == null) {
          str = "Could not load where to add your app. Try again.";
        }
        const conjurePublishWorkerError = new conjurePublishFailure.ConjurePublishWorkerError(str);
        value.reject(conjurePublishWorkerError);
      }
    }
  },
  publish_approval_required(arg0, projectId) {
    closure_0 = arg0;
    projectId = projectId.projectId;
    return (async () => {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp5 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "Icon", done: null };
        }
      } else {
        try {
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_128_0 = undefined;
              if (obj8.validPublishApproval(tmp2.approval_url, tmp2.approval_kind)) {
                if (publishApprovalUrl.getPublishApprovalUrl(projectId) === tmp2.approval_url) {
                  c3 = 3;
                  return { value: "Icon", done: null };
                } else {
                  let approval_title;
                  if (typeof tmp2.approval_title === "string") {
                    approval_title = tmp2.approval_title;
                  }
                  if (typeof tmp2.approval_body === "string") {
                    const approval_body = tmp2.approval_body;
                  }
                  if (null != approval_title) {
                    const obj5 = { title: approval_title, body: approval_body };
                  }
                  closure_128_0 = tmp17;
                  const obj6 = { type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId, approvalUrl: tmp2.approval_url, approvalCopy: tmp17 };
                  tmp3(tmp27[4]).dispatch(obj6);
                  c2 = 1;
                  c3 = 1;
                  const obj7 = { value: tmp2(tmp27[14])(tmp27[13], tmp27.paths), done: false };
                  return obj7;
                }
              } else {
                c3 = 3;
              }
              obj8 = tmp2(c2[12]);
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 !== 2) {
            const result = value.promptPublishApproval(closure_129_0.approval_url, closure_128_0);
          }
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        } catch (tmp21) {
          c3 = tmp;
          throw tmp21;
        }
      }
    })();
  },
  publish_progress(stage, projectId) {
    projectId = projectId.projectId;
    if (set.has(stage.stage)) {
      const _Number = Number;
      let num2 = 0;
      if (Number.isFinite(stage.stage_elapsed_ms)) {
        const _Math = Math;
        num2 = Math.max(0, stage.stage_elapsed_ms);
      }
      if ("approval" !== stage.stage) {
        const obj2 = { type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId, approvalUrl: null };
        DispatcherDefault.dispatch(obj2);
      }
      const obj4 = { type: "CONJURE_PROJECT_PUBLISH_PROGRESS", projectId, progress: null };
      const obj5 = { stage: stage.stage, stageStartedAt: null };
      const _Date = Date;
      obj5.stageStartedAt = Date.now() - num2;
      obj4.progress = obj5;
      DispatcherDefault.dispatch(obj4);
    }
  },
  publish_cta(publish_cta, arg1) {
    if (null != publish_cta.publish_cta) {
      const obj2 = { type: "CONJURE_CHAT_TURN_PATCH", projectId: tmp, turnId: publish_cta.turn_id, patch: null };
      const surface = publish_cta.publish_cta.surface;
      let tmp3 = null;
      if (null != surface) {
        tmp3 = null;
        if (set1.has(surface)) {
          tmp3 = surface;
        }
      }
      const obj = { surface: tmp3, reason: null };
      let str = "first_publish";
      if ("new_ui" === publish_cta.publish_cta.reason) {
        str = "new_ui";
      }
      const obj4 = { publishCta: null };
      obj.reason = str;
      obj4.publishCta = obj;
      obj2.patch = obj4;
      DispatcherDefault.dispatch(obj2);
    }
  },
  publish_status(publishState, projectId) {
    projectId = projectId.projectId;
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
    let published_revision = null;
    if (typeof publishState.published_revision === "number") {
      published_revision = publishState.published_revision;
    }
    const obj2 = { type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE", projectId, publishState: publishState.publish_state, surface: null, previewAppChannels: null, newAppChannels: null, previewDevicePermissions: null, publishedRevision: null, publishedAt: null, publishing: null, patchNotesSent: null, newUiUnpublished: null, safetyHold: null, externalApp: null, externalAppDisabled: null, externalAppTitle: null, externalAppBody: null, voiceChannelPin: null, views: null, pendingChangesSummary: null, pendingChangesSummaryLoading: null, coverCleared: null, previewBot: null };
    const surface = publishState.surface;
    let tmp4 = null;
    if (null != surface) {
      tmp4 = null;
      if (set1.has(surface)) {
        tmp4 = surface;
      }
    }
    obj2.surface = tmp4;
    if (Array.isArray(publishState.preview_app_channels)) {
      const preview_app_channels = publishState.preview_app_channels;
      let found = preview_app_channels.filter((item) => typeof item === "string");
    } else {
      found = [];
    }
    obj2.previewAppChannels = found;
    if (Array.isArray(publishState.new_app_channels)) {
      const new_app_channels = publishState.new_app_channels;
      let found1 = new_app_channels.filter((item) => typeof item === "string");
    } else {
      found1 = [];
    }
    obj2.newAppChannels = found1;
    if (Array.isArray(publishState.preview_device_permissions)) {
      const prop = publishState.preview_device_permissions;
      let found2 = prop.filter(conjureDevicePermissions.isConjureDevicePermissionName);
    } else {
      found2 = [];
    }
    obj2.previewDevicePermissions = found2;
    obj2.publishedRevision = published_revision;
    let published_at = null;
    if (typeof publishState.published_at === "string") {
      published_at = publishState.published_at;
    }
    obj2.publishedAt = published_at;
    obj2.publishing = true === publishState.publishing;
    let flatMapResult;
    if (Array.isArray(publishState.patch_notes_sent)) {
      const patch_notes_sent = publishState.patch_notes_sent;
      flatMapResult = patch_notes_sent.flatMap((published_revision) => {
        published_revision = undefined;
        if (published_revision != null) {
          published_revision = published_revision.published_revision;
        }
        if (typeof published_revision === "number") {
          if (typeof published_revision.guild_id === "string") {
            if (typeof published_revision.channel_id === "string") {
              if (typeof published_revision.message_id === "string") {
                const obj = { publishedRevision: null, guildId: null, channelId: null, messageId: null };
                ({ published_revision: obj.publishedRevision, guild_id: obj.guildId, channel_id: obj.channelId, message_id: obj.messageId } = published_revision);
                items = [obj];
              }
              return [];
            }
          }
        }
      });
    }
    obj2.patchNotesSent = flatMapResult;
    obj2.newUiUnpublished = true === publishState.new_ui_unpublished;
    obj2.safetyHold = true === publishState.safety_hold;
    let external_app = null;
    if (typeof publishState.external_app === "string") {
      external_app = publishState.external_app;
    }
    obj2.externalApp = external_app;
    obj2.externalAppDisabled = true === publishState.external_app_disabled;
    let external_app_title = null;
    if (typeof publishState.external_app_title === "string") {
      external_app_title = publishState.external_app_title;
    }
    obj2.externalAppTitle = external_app_title;
    let external_app_body = null;
    if (typeof publishState.external_app_body === "string") {
      external_app_body = publishState.external_app_body;
    }
    obj2.externalAppBody = external_app_body;
    let obj = DispatcherDefault;
    obj2.voiceChannelPin = conjureVoiceChannelPin.parseVoiceChannelPinOutcome(publishState.voice_channel_pin);
    obj2.views = conjureViewsStatus.parseConjureViewsStatus(publishState);
    if (Array.isArray(publishState.pending_changes_summary)) {
      const prop1 = publishState.pending_changes_summary;
      let found3 = prop1.filter((item) => typeof item === "string");
    } else {
      found3 = [];
    }
    obj2.pendingChangesSummary = found3;
    obj2.pendingChangesSummaryLoading = true === publishState.pending_changes_summary_loading;
    obj2.coverCleared = true === publishState.cover_cleared;
    obj2.previewBot = parsePreviewBot(publishState.preview_bot);
    obj.dispatch(obj2);
    if (true !== publishState.publishing) {
      if (tmp13Result.isConjureLive(tmp15)) {
        const project = ConjureProjectStore.getProject(projectId);
        let tmp18 = null != project;
        if (tmp18) {
          tmp18 = "guild" === project.install_scope;
        }
        if (tmp18) {
          tmp18 = null != project.guild_id;
        }
        if (tmp18) {
          tmp18 = false === conjureAppInServer.readConjureBotInGuild(project, project.guild_id);
          const tmp13Result6 = conjureAppInServer;
        }
        if (tmp18) {
          let tmp19 = null == publishStatus || true === publishStatus.publishing;
          if (!tmp19) {
            tmp19 = !ConjurePublishTypes.isConjureLive(publishStatus.publishState);
            const tmp13Result7 = ConjurePublishTypes;
          }
          if (!tmp19) {
            tmp19 = null != published_revision && published_revision !== publishStatus.publishedRevision;
            const tmp20 = null != published_revision && published_revision !== publishStatus.publishedRevision;
          }
          tmp18 = tmp19;
        }
        if (tmp18) {
          const tmp13Result8 = utils_FunctionUtils;
          const tmp13Result9 = UserActionCreators;
          tmp13Result8.ignoreErrors(tmp13Result9.fetchProfile(conjureAppInServer.conjureProductionBotUserId(project), { withMutualGuilds: true }));
          const tmp13Result10 = conjureAppInServer;
        }
      }
      tmp13Result = ConjurePublishTypes;
    }
  },
  publish_result(ok, projectId) {
    projectId = projectId.projectId;
    DispatcherDefault.dispatch({ type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId, approvalUrl: null });
    value = map1.get(projectId);
    map1.delete(projectId);
    if (null != value) {
      const _clearTimeout = clearTimeout;
      clearTimeout(value.timeout);
      value.resolve(ok);
    }
    if (true !== ok.ok) {
      let str2 = ok.error;
      if (str2 == null) {
        str2 = "publish_result not ok";
      }
      ConjurePublishActionCreators.trackPublishFailed(projectId, str2, false);
    } else {
      const project = ConjureProjectStore.getProject(projectId);
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
      if (publishStatus != null) {
        const previewDevicePermissions = publishStatus.previewDevicePermissions;
      }
      let install_scope;
      if (project != null) {
        install_scope = project.install_scope;
      }
      if ("user" === install_scope) {
        if ("" !== project.application_id) {
          if (null != previewDevicePermissions) {
            application_id = project.application_id;
            const obj2 = { applicationId: application_id, appName: null, iframeId: null, permissions: null };
            const application = ApplicationStore.getApplication(application_id);
            let name;
            if (application != null) {
              name = application.name;
            }
            if (name == null) {
              name = project.name;
            }
            obj2.appName = name;
            obj2.permissions = previewDevicePermissions;
            requestConjureDevicePermissionsDefault(obj2);
            const tmpResult = requestConjureDevicePermissionsDefault;
          }
        }
      }
    }
  },
  patch_notes_draft(nonce, projectId) {
    projectId = projectId.projectId;
    value = map2.get(projectId);
    if (tmp) {
      map2.delete(projectId);
      const _clearTimeout = clearTimeout;
      clearTimeout(value.timeout);
      value.resolve(nonce);
    }
    tmp = null != value && value.nonce === nonce.nonce;
  }
};
export function preparePublish(projectId) {
  const conjureSocket = conjureProjectSockets.getConjureSocket(projectId);
  if (conjureSocket != null) {
    conjureSocket.sendPreparePublish();
  }
}
export function publishProject(projectId, vibeyard_link, arg2, arg3) {
  closure_1 = vibeyard_link;
  if (arg2 === undefined) {
    let obj = {};
  }
  let obj2 = arg3;
  if (arg3 === undefined) {
    obj2 = {};
  }
  const adds = obj2.adds;
  c4 = false;
  const promise = new Promise((resolve, reject) => {
    const conjureSocket = conjureProjectSockets.getConjureSocket(projectId);
    if (null != conjureSocket) {
      if (map1.has(projectId)) {
        let _Error2 = Error;
        let error = new Error("Your app is already being added or updated");
        reject(error);
      } else {
        const _setTimeout = setTimeout;
        const obj4 = {
          resolve,
          reject,
          timeout: setTimeout(() => {
                obj = closure_1(obj[4]);
                obj.dispatch({ type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId, approvalUrl: null });
                value = map3.get(projectId);
                if (null != value) {
                  map3.delete(projectId);
                  const _clearTimeout = clearTimeout;
                  clearTimeout(value.timeout);
                  const _Error = Error;
                  const error = new Error("Adding or updating your app timed out");
                  value.reject(error);
                }
                const value2 = map1.get(projectId);
                if (null != value2) {
                  map1.delete(projectId);
                  const _clearTimeout2 = clearTimeout;
                  clearTimeout(value2.timeout);
                  const _Error2 = Error;
                  const error1 = new Error("Adding or updating your app timed out");
                  value2.reject(error1);
                }
                const obj2 = { type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId, approvalUrl: null };
              }, 900000)
        };
        const result = map1.set(projectId, obj4);
        c4 = true;
        const obj6 = { type: "CONJURE_PROJECT_PUBLISH_START", projectId, adds };
        DispatcherDefault.dispatch(obj6);
        try {
          conjureSocket.sendPublish(closure_1, obj);
        } catch (error1) {
          obj2.delete(tmp4);
          obj.clearTimeout(tmp3);
          if (!(error1 instanceof obj.Error)) {
            error1 = new obj.Error("publish send failed");
          }
          tmp2(error1);
        }
      }
    } else {
      let _Error = Error;
      const error2 = new Error("Not connected");
      reject(error2);
    }
  });
  return new Promise((resolve, reject) => {
    const conjureSocket = conjureProjectSockets.getConjureSocket(projectId);
    if (null != conjureSocket) {
      if (map1.has(projectId)) {
        let _Error2 = Error;
        let error = new Error("Your app is already being added or updated");
        reject(error);
      } else {
        const _setTimeout = setTimeout;
        const obj4 = {
          resolve,
          reject,
          timeout: setTimeout(() => {
                obj = closure_1(obj[4]);
                obj.dispatch({ type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId, approvalUrl: null });
                value = map3.get(projectId);
                if (null != value) {
                  map3.delete(projectId);
                  const _clearTimeout = clearTimeout;
                  clearTimeout(value.timeout);
                  const _Error = Error;
                  const error = new Error("Adding or updating your app timed out");
                  value.reject(error);
                }
                const value2 = map1.get(projectId);
                if (null != value2) {
                  map1.delete(projectId);
                  const _clearTimeout2 = clearTimeout;
                  clearTimeout(value2.timeout);
                  const _Error2 = Error;
                  const error1 = new Error("Adding or updating your app timed out");
                  value2.reject(error1);
                }
                const obj2 = { type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId, approvalUrl: null };
              }, 900000)
        };
        const result = map1.set(projectId, obj4);
        c4 = true;
        const obj6 = { type: "CONJURE_PROJECT_PUBLISH_START", projectId, adds };
        DispatcherDefault.dispatch(obj6);
        try {
          conjureSocket.sendPublish(closure_1, obj);
        } catch (error1) {
          obj2.delete(tmp4);
          obj.clearTimeout(tmp3);
          if (!(error1 instanceof obj.Error)) {
            error1 = new obj.Error("publish send failed");
          }
          tmp2(error1);
        }
      }
    } else {
      let _Error = Error;
      const error2 = new Error("Not connected");
      reject(error2);
    }
  }).catch((error) => {
    let str = "publish failed";
    if (error instanceof Error) {
      str = error.message;
    }
    ConjurePublishActionCreators.trackPublishFailed(closure_0, str, false);
    throw error;
  }).finally(() => {
    if (c4) {
      const obj2 = { type: "CONJURE_PROJECT_PUBLISH_SETTLE", projectId };
      DispatcherDefault.dispatch(obj2);
    }
  });
}
export function draftPatchNotes(arg0) {
  closure_0 = arg0;
  return new Promise((resolve, reject) => {
    const conjureSocket = conjureProjectSockets.getConjureSocket(closure_0);
    if (null != conjureSocket) {
      rejectPendingPatchNotesDraft(closure_0, "Superseded by a newer draft request");
      const _Date = Date;
      const _Math = Math;
      const timestamp = Date.now();
      const str3 = Math.random();
      const _HermesInternal = HermesInternal;
      const combined = "" + timestamp + "-" + Math.random().toString(36).slice(2);
      const _setTimeout = setTimeout;
      const obj4 = {
        resolve,
        reject,
        timeout: setTimeout(() => {
            value = map2.get(closure_1_0);
            if (null != value) {
              map2.delete(closure_1_0);
              const _clearTimeout = clearTimeout;
              clearTimeout(value.timeout);
              const _Error = Error;
              const error = new Error("Draft timed out");
              value.reject(error);
            }
          }, 45000),
        nonce: combined
      };
      const result = map2.set(closure_0, obj4);
      try {
        conjureSocket.sendDraftPatchNotes(combined);
      } catch (error) {
        obj2.delete(tmp4);
        obj.clearTimeout(tmp3);
        if (!(error instanceof obj.Error)) {
          error = new obj.Error("draft send failed");
        }
        tmp2(error);
      }
      const str1 = Math.random().toString(36);
    } else {
      let _Error = Error;
      const error1 = new Error("Not connected");
      reject(error1);
    }
  });
}
export function recordPatchNotesSent(projectId, sent, source_sha) {
  DispatcherDefault.dispatch({ type: "CONJURE_PROJECT_PATCH_NOTES_SENT", projectId, sent });
  try {
    const conjureSocket = conjureProjectSockets.getConjureSocket(projectId);
    if (null == conjureSocket) {
      const _Error = Error;
      const error = new Error("Not connected");
      throw error;
    } else {
      obj4.sendPatchNotesSent(sent, source_sha);
    }
    obj4 = conjureSocket;
  } catch (err) {
  }
  const obj2 = { type: "CONJURE_PROJECT_PATCH_NOTES_SENT", projectId, sent };
}
export function isPublishPending(arg0) {
  return map1.has(arg0);
}
export function rejectPendingPublish(projectId, arg1) {
  DispatcherDefault.dispatch({ type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId, approvalUrl: null });
  value = map3.get(projectId);
  if (null != value) {
    map3.delete(projectId);
    const _clearTimeout = clearTimeout;
    clearTimeout(value.timeout);
    const _Error = Error;
    const error = new Error(arg1);
    value.reject(error);
  }
  const value2 = map1.get(projectId);
  if (null != value2) {
    map1.delete(projectId);
    const _clearTimeout2 = clearTimeout;
    clearTimeout(value2.timeout);
    const _Error2 = Error;
    const error1 = new Error(arg1);
    value2.reject(error1);
  }
  const obj2 = { type: "CONJURE_PROJECT_PUBLISH_APPROVAL", projectId, approvalUrl: null };
}
export { rejectPendingPatchNotesDraft };
export function requestPublishOptions(id) {
  closure_0 = id;
  return new Promise((resolve, reject) => {
    const conjureSocket = conjureProjectSockets.getConjureSocket(closure_0);
    if (null == conjureSocket) {
      let _Error = Error;
      let error = new Error("Not connected");
      return reject(error);
    } else if (conjureSocket.supportsPublishOptions) {
      rejectPendingPublishOptions(closure_0, "Replaced by a newer request");
      const _Date = Date;
      const _Math = Math;
      const timestamp = Date.now();
      const str2 = Math.random();
      const _HermesInternal = HermesInternal;
      const combined = "" + timestamp + "-" + Math.random().toString(36).slice(2);
      const _setTimeout = setTimeout;
      const obj2 = {
        resolve,
        reject,
        timeout: setTimeout(() => {
            value = map3.get(id);
            if (null != value) {
              map3.delete(id);
              const _clearTimeout = clearTimeout;
              clearTimeout(value.timeout);
              const _Error = Error;
              const error = new Error("Could not load where to add your app. Try again.");
              value.reject(error);
            }
          }, 15000),
        nonce: combined
      };
      const result = map3.set(closure_0, obj2);
      try {
        conjureSocket.sendPublishOptions(combined);
      } catch (err) {
        tmp2(tmp3, "Could not load where to add your app. Try again.");
      }
      const str1 = Math.random().toString(36);
    } else {
      const obj3 = { destinations: null, selected_destination_id: "conjuring" };
      items = [{ id: "conjuring", label: "Conjure" }];
      obj3.destinations = items;
      resolve(obj3);
    }
  });
}