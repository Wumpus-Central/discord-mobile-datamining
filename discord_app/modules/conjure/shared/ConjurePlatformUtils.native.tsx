// discord_app/modules/conjure/shared/ConjurePlatformUtils.native.tsx
import BigFlagUtilsAll from "../../../../discord_common/js/shared/utils/BigFlagUtils.tsx";
import asyncRequireImpl from "../../../../_runtime/02128_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import toastUtils from "../../../design/mana/components/Toast/toastUtils.native.tsx";
import conjurePreviewSurface from "../preview/conjurePreviewSurface.tsx";
import conjurePreviewControlLease2 from "../preview/conjurePreviewControlLease.tsx";
import ApplicationIntegrationType from "../../../../discord_common/js/shared/shared-constants/ApplicationIntegrationType.tsx";
import NotificationTextUtils from "../../notifications/NotificationTextUtils.tsx";
import InAppNotificationUtils from "../../in_app_notifications/native/InAppNotificationUtils.tsx";
import InAppNotificationActionCreatorsDefault from "../../../actions/native/InAppNotificationActionCreators.tsx";
import SoundUtils from "../../sound_playback/SoundUtils.tsx";
import ApplicationUtils from "../../../utils/native/ApplicationUtils.tsx";
import restartFrames from "../../frames/native/restartFrames.tsx";
import conjurePreviewControlRequests from "../preview/conjurePreviewControlRequests.tsx";
import conjurePreviewNativeSurfaces from "../preview/conjurePreviewNativeSurfaces.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import ActionSheetStore from "../../action_sheet/native/ActionSheetStore.tsx";
import AppStateStore from "../../../stores/native/AppStateStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
function previewFrameIdentity(arg0) {
  const project = ConjureProjectStore.getProject(arg0);
  let prop;
  if (project != null) {
    prop = project.preview_application_id;
  }
  if (null == prop) {
    return null;
  } else {
    const conjureBuilderPreviewFrame = conjurePreviewSurface.getConjureBuilderPreviewFrame(prop);
    let iframeId = null;
    if (isLaunched(conjureBuilderPreviewFrame)) {
      iframeId = conjureBuilderPreviewFrame.data.iframeId;
    }
    return iframeId;
  }
}
function previewFrameHeld(arg0) {
  const project = ConjureProjectStore.getProject(arg0);
  let prop;
  if (project != null) {
    prop = project.preview_application_id;
  }
  let tmp3 = null;
  if (null != prop) {
    const conjureBuilderPreviewFrame = conjurePreviewSurface.getConjureBuilderPreviewFrame(prop);
    let tmp7 = null;
    if (null != conjureBuilderPreviewFrame) {
      const obj2 = { applicationId: prop, launched: isLaunched(conjureBuilderPreviewFrame) };
      tmp7 = obj2;
    }
    tmp3 = tmp7;
  }
  let tmp9 = null != tmp3;
  if (!tmp9) {
    let num = map.get(arg0);
    if (num == null) {
      num = 0;
    }
    tmp9 = num > 0;
  }
  return tmp9;
}
function waitForPreviewFrameIdentity(arg0, PREVIEW_FRAME_WAIT_MS) {
  _require = arg0;
  closure_1 = PREVIEW_FRAME_WAIT_MS;
  let project = ConjureProjectStore.getProject(arg0);
  let prop;
  if (project != null) {
    prop = project.preview_application_id;
  }
  let tmp3 = null;
  if (null != prop) {
    let conjureBuilderPreviewFrame = require("conjurePreviewSurface").getConjureBuilderPreviewFrame(prop);
    let iframeId = null;
    if (isLaunched(conjureBuilderPreviewFrame)) {
      iframeId = conjureBuilderPreviewFrame.data.iframeId;
    }
    tmp3 = iframeId;
    let obj2 = require("conjurePreviewSurface");
  }
  if (null != tmp3) {
    let resolved = Promise.resolve(tmp3);
  } else {
    let project1 = ConjureProjectStore.getProject(arg0);
    let prop1;
    if (project1 != null) {
      prop1 = project1.preview_application_id;
    }
    let tmp10 = null;
    if (null != prop1) {
      let conjureBuilderPreviewFrame1 = require("conjurePreviewSurface").getConjureBuilderPreviewFrame(prop1);
      let tmp14 = null;
      if (null != conjureBuilderPreviewFrame1) {
        const obj4 = { applicationId: prop1, launched: isLaunched(conjureBuilderPreviewFrame1) };
        tmp14 = obj4;
      }
      tmp10 = tmp14;
      let obj3 = require("conjurePreviewSurface");
    }
    let tmp16 = null != tmp10;
    if (!tmp16) {
      let num = map.get(arg0);
      if (num == null) {
        num = 0;
      }
      tmp16 = num > 0;
    }
    if (tmp16) {
      resolved = new _Promise((arg0) => {
        closure_0 = arg0;
        closure_1 = Date.now() + closure_1;
        const interval = setInterval(() => {
          project = project.getProject(closure_0);
          let prop;
          if (project != null) {
            prop = project.preview_application_id;
          }
          let tmp4 = null;
          if (null != prop) {
            const conjureBuilderPreviewFrame = closure_0(dependencyMap[19]).getConjureBuilderPreviewFrame(prop);
            let iframeId = null;
            if (closure_1_10(conjureBuilderPreviewFrame)) {
              iframeId = conjureBuilderPreviewFrame.data.iframeId;
            }
            tmp4 = iframeId;
            const obj = closure_0(dependencyMap[19]);
          }
          let tmp10 = null != tmp4;
          if (!tmp10) {
            const _Date = Date;
            tmp10 = Date.now() >= closure_1;
          }
          if (!tmp10) {
            const project1 = ConjureProjectStore.getProject(closure_0);
            let prop1;
            if (project1 != null) {
              prop1 = project1.preview_application_id;
            }
            let tmp16 = null;
            if (null != prop1) {
              const conjureBuilderPreviewFrame1 = conjurePreviewSurface.getConjureBuilderPreviewFrame(prop1);
              let tmp20 = null;
              if (null != conjureBuilderPreviewFrame1) {
                const obj3 = { applicationId: prop1, launched: isLaunched(conjureBuilderPreviewFrame1) };
                tmp20 = obj3;
              }
              tmp16 = tmp20;
            }
            let tmp22 = null != tmp16;
            if (!tmp22) {
              let num = map.get(closure_0);
              if (num == null) {
                num = 0;
              }
              tmp22 = num > 0;
            }
            tmp10 = !tmp22;
          }
          if (tmp10) {
            const _clearInterval = clearInterval;
            clearInterval(closure_2);
            closure_0(tmp4);
          }
        }, 100);
      });
    } else {
      resolved = _Promise.resolve(null);
    }
  }
  return resolved;
}
function callNativePreviewFrame(iframeId, control, result, arg3) {
  _require = control;
  closure_1 = result;
  closure_2 = arg3;
  ({ signal: dependencyMap, onStage: asyncGeneratorStep } = arg3);
  const previewCallTypesResult = require("conjurePreviewCall").previewCallTypes(control);
  ActionSheetStore = previewCallTypesResult;
  const requests = previewCallTypesResult.requests;
  closure_6 = requests.map((type) => {
    obj = { type, id: obj.id };
    const merged = Object.assign(closure_1);
    return obj;
  });
  const obj = require("conjurePreviewCall");
  const webViewProxy = require("WebView").getWebViewProxy(iframeId);
  const timestamp = Date.now();
  const obj2 = require("WebView");
  return new Promise((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    function cleanup() {
      clearTimeout(closure_4);
      if (null != c2) {
        const _clearInterval = clearInterval;
        clearInterval(c2);
      }
      closure_5.remove();
      if (_true != null) {
        const removed = _true.removeEventListener("abort", onStop);
      }
    }
    function onStop() {
      if (!_true) {
        const _clearTimeout = clearTimeout;
        clearTimeout(closure_4);
        if (null != c2) {
          const _clearInterval = clearInterval;
          clearInterval(c2);
        }
        closure_5.remove();
        if (_true != null) {
          const removed = _true.removeEventListener("abort", onStop);
        }
        const previewFrameCallStopped = new closure_3_0(15723).PreviewFrameCallStopped(c0);
        closure_1(previewFrameCallStopped);
      }
    }
    function post() {
      const self = this;
      const apply = closure_9.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }
    closure_9 = function _post() {
      const self = this;
      const tmp = closure_3_4(function*() {
        if (c0 === 2) {
          c0 = 3;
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
            c0 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c0 = 3;
                throw value;
              } else if (arg0 === 2) {
                c0 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                c2 = 1;
                c1 = 2;
                c0 = 1;
                const obj4 = { value: Promise.all(cleanup.map((item) => closure_1_7.injectJavaScript(c1(14924)(item, c0(14924).ANY_ORIGIN)))), done: false };
                return obj4;
              }
            } else if (1 === tmp6) {
              c2 = 0;
              c0 = 3;
              return { value: "undelivered", done: true };
            } else if (arg0 === 1) {
              c0 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 0;
              c0 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              c2 = 0;
              c0 = 3;
              return { value: "posted", done: true };
            }
          } catch (tmp8) {
            if (tmp3 === c2) {
              c0 = tmp2;
              throw tmp8;
            } else {
              c1 = tmp;
            }
          }
        }
      });
      closure_9 = tmp;
      const apply = tmp.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    closure_10 = function _postFirst() {
      const self = this;
      const tmp = closure_3_4(function*() {
        if (c3 === 2) {
          c3 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp4 === 3) {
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
            c3 = 2;
            if (0 === c2) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                closure_1 = tmp5;
                closure_0 = tmp2;
                closure_128_0 = undefined;
                c2 = 1;
                c3 = 1;
                const obj4 = { value: post(), done: false };
                return obj4;
              }
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              closure_128_0 = value;
              if (closure_1_4 != null) {
                tmp8(closure_128_0);
              }
              c3 = 3;
              return { value: "JSON", done: null };
            }
          } catch (tmp14) {
            c3 = tmp;
            throw tmp14;
          }
        }
      });
      closure_10 = tmp;
      const apply = tmp.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    let interval = null;
    _undefined = false;
    const timeout = setTimeout(() => {
      clearTimeout(closure_4);
      if (null != c2) {
        const _clearInterval = clearInterval;
        clearInterval(c2);
      }
      closure_5.remove();
      if (_true != null) {
        const removed = _true.removeEventListener("abort", onStop);
      }
      const previewFrameCallTimeout = new closure_3_0(15723).PreviewFrameCallTimeout(c0, _true.timeoutMs);
      closure_1(previewFrameCallTimeout);
    }, interval.timeoutMs);
    closure_5 = onStop.addOnMessageListener((data) => {
      try {
        const _JSON = JSON;
        const parsed = JSON.parse(data.data);
        obj = closure_3_0(15723);
        if (obj.isResultEnvelope(parsed, c5.acks, obj.id)) {
          if (!c3) {
            if (c4 != null) {
              tmp16("received");
            }
          }
          c3 = true;
          if (null != c2) {
            const _clearInterval = clearInterval;
            clearInterval(c2);
          }
          c2 = null;
        } else {
          if (tmp5Result.isResultEnvelope(parsed, c5.results, tmp9.id)) {
            cleanup();
            closure_0(parsed);
          }
          tmp5Result = closure_3_0(15723);
        }
        tmp9 = obj;
      } catch (err) {
        return tmp;
      }
    });
    if (_undefined != null) {
      const listener = _undefined.addEventListener("abort", onStop, { once: true });
    }
    (function postFirst() {
      const self = this;
      const apply = closure_10.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })();
    if (null != interval.retryMs) {
      const _setInterval = setInterval;
      interval = setInterval(post, tmp.retryMs);
    }
  });
}
let closure_18 = async function _relayPreviewCapture(arg0) {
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
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp2;
          closure_3 = tmp4;
          closure_131_0 = closure_1;
          closure_131_1 = undefined;
          let onAccepted;
          closure_131_3 = undefined;
          closure_131_4 = undefined;
          closure_131_5 = undefined;
          const spec = importAll.spec;
          closure_131_1 = spec;
          onAccepted = importAll.onAccepted;
          if (true === importAll.probe) {
            let str2 = "unavailable";
            if (previewFrameHeld(closure_0)) {
              str2 = "accepted";
            }
            const obj4 = { status: str2 };
            c8 = 3;
            const obj5 = { value: obj4, done: true };
            return obj5;
          } else {
            let mode;
            if (spec != null) {
              mode = spec.mode;
            }
            if ("widget" === mode) {
              c8 = 3;
              const obj6 = { value: { status: "unavailable" }, done: true };
              return obj6;
            } else {
              c7 = 1;
              c8 = 1;
              const obj7 = { value: waitForPreviewFrameIdentity(closure_0, require("conjurePreviewCall").PREVIEW_FRAME_WAIT_MS), done: false };
              return obj7;
            }
          }
        }
      } else {
        if (1 === tmp7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            closure_131_3 = value;
            if (null == closure_131_3) {
              c8 = 3;
              const obj9 = { value: { status: "unavailable" }, done: true };
              return obj9;
            } else if (null == onAccepted) {
              let obj10 = { uploadToken: "diversity" };
            } else {
              c7 = 2;
              c8 = 1;
              const obj11 = { value: onAccepted(), done: false };
              return obj11;
            }
          }
        } else if (2 === tmp7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else {
            obj10 = value;
            if (arg0 === 2) {
              c8 = 3;
              const obj12 = { value, done: true };
              return obj12;
            }
          }
        } else if (3 === tmp7) {
          c6 = 0;
          c8 = 3;
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          c8 = 3;
          const obj15 = { value, done: true };
          return obj15;
        } else {
          closure_131_5 = value;
          if ("accepted" !== closure_131_5.phase) {
            const obj = { status: "failed", code: closure_131_5.code, message: closure_131_5.error };
          }
          c6 = 0;
          c8 = 3;
        }
        closure_131_4 = obj10;
        if (null == closure_131_4) {
          c8 = 3;
          const obj17 = { value: { status: "unavailable" }, done: true };
          return obj17;
        } else {
          c6 = 1;
          if (null == closure_131_1) {
            let obj18 = {};
          } else {
            obj18 = { spec: closure_131_1 };
          }
          let obj19 = {};
          const merged = Object.assign(obj18);
          if (null == closure_131_4.uploadToken) {
            let obj20 = {};
          } else {
            obj20 = { uploadToken: closure_131_4.uploadToken };
          }
          const merged1 = Object.assign(obj20);
          const obj21 = { id: closure_131_0, timeoutMs: closure_132_0(closure_132_3[20]).CAPTURE_NOW_TIMEOUT_MS, retryMs: closure_132_0(closure_132_3[20]).CAPTURE_NOW_RETRY_MS };
          obj19 = closure_132_17(tmp64, "capture-now", obj19, obj21);
          c7 = 4;
          c8 = 1;
        }
      }
    } catch (tmp49) {
      closure_5 = tmp49;
      if (tmp3 === c6) {
        c8 = tmp;
        throw tmp49;
      } else {
        c7 = tmp;
      }
    }
  }
};
let closure_21 = async function _inspectConjurePreviewPoint(arg0) {
  if (c6 === 2) {
    c6 = 3;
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
          closure_3 = tmp3;
          closure_2 = tmp7;
          closure_130_0 = undefined;
          const tmp24 = previewFrameIdentity(closure_0);
          if (null == tmp24) {
            c6 = 3;
            const obj4 = { value: { status: "failed" }, done: true };
            return obj4;
          } else {
            c4 = 1;
            const result = require("conjureInspectPoint").inspectPreviewPointRequest(closure_1);
            const obj5 = { id: null, timeoutMs: null, retryMs: null };
            sum = sum + 1;
            const _Date = Date;
            const _HermesInternal = HermesInternal;
            obj5.id = "inspect-" + sum + "-" + Date.now();
            obj5.timeoutMs = require("conjurePreviewCall").INSPECT_ANSWER_TIMEOUT_MS;
            obj5.retryMs = require("conjurePreviewCall").CONTROL_RETRY_MS;
            c5 = 2;
            c6 = 1;
            const obj6 = { value: callNativePreviewFrame(tmp24, "control", result, obj5), done: false };
            return obj6;
          }
        }
      } else if (1 === tmp7) {
        c4 = 0;
        c6 = 3;
        const obj7 = { value: { status: "failed" }, done: true };
        return obj7;
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 0;
        c6 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } else {
        closure_130_0 = value;
        c4 = 0;
        c6 = 3;
        const obj10 = { value: closure_131_0(closure_131_3[23]).inspectResultFromResponse(closure_130_0), done: true };
        return obj10;
      }
    } catch (tmp13) {
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp13;
      } else {
        c5 = tmp;
      }
    }
  }
};
function moveFrameFocus(iframeId, blur) {
  const self = this;
  const apply = closure_24.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_24 = async function _moveFrameFocus(arg0) {
  const _JSON = JSON;
  const _HermesInternal = HermesInternal;
  const combined = "document.getElementById(" + JSON.stringify(React6) + ")";
  const webViewProxy = require("WebView").getWebViewProxy(closure_0);
  const _HermesInternal2 = HermesInternal;
  await webViewProxy.injectJavaScript("" + combined + "?." + closure_1 + "(); true;");
  if (1 === tmp6) {
    c4 = 0;
    c2 = 3;
  } else if (arg0 === 1) {
    c2 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c4 = 0;
  }
  return value;
};
let closure_25 = async function _focusPreview() {
  c3 = 0;
  c2 = 0;
  return (async (arg0, value) => {
    if (c2 === 2) {
      c2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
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
        c2 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            obj4 = { projectId, iframeId };
            const embeddedWebViewFocus = require("embeddedWebViewFocus").requestEmbeddedWebViewFocus(iframeId);
            const obj7 = require("embeddedWebViewFocus");
            if (obj8.isAndroid()) {
              const result = require("KeyboardManagerUtils").dismissGlobalKeyboard();
              const tmp14Result = require("KeyboardManagerUtils");
            }
            c3 = 1;
            c2 = 1;
            const obj5 = { value: moveFrameFocus(iframeId, "focus"), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c2 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp7) {
        c2 = tmp;
        throw tmp7;
      }
    }
  })();
};
function unfocusPreview(projectId) {
  const self = this;
  const apply = closure_27.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_27 = async function _unfocusPreview(arg0) {
  if (c1 === 2) {
    c1 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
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
      c1 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          let projectId;
          if (_null != null) {
            projectId = _null.projectId;
          }
          if (projectId === closure_0) {
            _null = null;
            c2 = 1;
            c1 = 1;
            const obj4 = { value: moveFrameFocus(_null.iframeId, "blur"), done: false };
            return obj4;
          }
        }
      } else if (arg0 === 1) {
        c1 = 3;
        throw value;
      } else if (arg0 === 2) {
        c1 = 3;
        const obj = { value, done: true };
        return obj;
      }
      c1 = 3;
      return { value: "JSON", done: null };
    } catch (tmp10) {
      c1 = tmp;
      throw tmp10;
    }
  }
};
let closure_28 = async function _relayPreviewControl(arg0) {
  if (c11 === 2) {
    c11 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp9 === 3) {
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
      c11 = 2;
      if (0 === c10) {
        if (arg0 === 1) {
          c11 = 3;
          throw value;
        } else if (arg0 === 2) {
          c11 = 3;
          let obj3 = { value, done: true };
          return obj3;
        } else {
          closure_7 = tmp4;
          closure_6 = tmp7;
          closure_134_0 = closure_0;
          closure_134_1 = closure_1;
          closure_134_2 = closure_2;
          closure_134_3 = dependencyMap;
          closure_134_4 = closure_4;
          closure_134_5 = undefined;
          closure_134_6 = undefined;
          closure_134_7 = undefined;
          closure_134_8 = undefined;
          closure_134_9 = undefined;
          closure_134_10 = undefined;
          closure_134_11 = undefined;
          let focused;
          let request;
          closure_134_14 = undefined;
          closure_134_15 = undefined;
          if (previewFrameHeld(closure_0)) {
            closure_134_5 = require("conjurePreviewControlLease").acquireConjureControlLease(closure_0);
            const obj24 = require("conjurePreviewControlLease");
            const result = require("conjurePreviewControlRequests").beginConjureControlRequest(closure_1);
            ({ signal: closure_134_6, isStopped: closure_134_7, finish: closure_134_8 } = result);
            c9 = 2;
            c10 = 3;
            c11 = 1;
            let obj4 = { value: waitForPreviewFrameIdentity(closure_0, require("conjurePreviewCall").PREVIEW_FRAME_WAIT_MS), done: false };
            return obj4;
          } else {
            c11 = 3;
            const obj5 = { value: { status: "unavailable" }, done: true };
            return obj5;
          }
        }
      } else if (1 === tmp10) {
        c9 = 0;
        closure_134_8();
        closure_134_5();
        throw closure_8;
      } else if (2 === tmp10) {
        c9 = 1;
        closure_134_16 = closure_8;
        if (closure_134_16 instanceof closure_135_0(closure_135_3[20]).PreviewFrameCallStopped) {
          const STOPPED_CONTROL_ACK = closure_135_0(closure_135_3[28]).STOPPED_CONTROL_ACK;
        }
        c9 = 0;
        closure_134_8();
        closure_134_5();
        c11 = 3;
      } else if (3 === tmp10) {
        if (arg0 === 1) {
          c11 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 0;
          closure_134_8();
          closure_134_5();
          c11 = 3;
          const obj11 = { value, done: true };
          return obj11;
        } else {
          closure_134_9 = value;
          if (closure_134_7()) {
            c9 = 0;
            closure_134_8();
            closure_134_5();
            c11 = 3;
            const obj12 = { value: closure_135_0(closure_135_3[28]).STOPPED_CONTROL_ACK, done: true };
            return obj12;
          } else if (null == closure_134_9) {
            c9 = 0;
            closure_134_8();
            closure_134_5();
            c11 = 3;
            const obj13 = { value: { status: "unavailable" }, done: true };
            return obj13;
          } else {
            let tmp128;
            if (closure_134_3 != null) {
              tmp128 = closure_134_3();
            }
            c10 = 4;
            c11 = 1;
            const obj14 = { value: tmp128, done: false };
            return obj14;
          }
        }
      } else {
        if (4 === tmp10) {
          if (arg0 === 1) {
            c11 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 0;
            closure_134_8();
            closure_134_5();
            c11 = 3;
            const obj15 = { value, done: true };
            return obj15;
          } else if (false === value) {
            c9 = 0;
            closure_134_8();
            closure_134_5();
            c11 = 3;
            const obj16 = { value: { status: "unavailable" }, done: true };
            return obj16;
          } else if (closure_134_7()) {
            c9 = 0;
            closure_134_8();
            closure_134_5();
            c11 = 3;
            const obj17 = { value: closure_135_0(closure_135_3[28]).STOPPED_CONTROL_ACK, done: true };
            return obj17;
          } else {
            let listener = closure_134_6.addEventListener("abort", () => {
              let obj = { id: null, timeoutMs: closure_0(15723).CONTROL_END_TIMEOUT_MS };
              sum = sum + 1;
              obj.id = "control-abort-" + sum + "-" + Date.now();
              c0 = "control-abort";
              closure_1 = {};
              c3 = undefined;
              c4 = undefined;
              ({ signal: c3, onStage: c4 } = obj);
              const previewCallTypesResult = closure_0(15723).previewCallTypes("control-abort");
              c5 = previewCallTypesResult;
              const requests = previewCallTypesResult.requests;
              closure_6 = requests.map((type) => {
                obj = { type, id: obj.id };
                const merged = Object.assign(closure_1);
                return obj;
              });
              let obj2 = closure_0(15723);
              const webViewProxy = closure_0(8224).getWebViewProxy(closure_1_9);
              const timestamp = Date.now();
              let obj3 = closure_0(8224);
              new Promise((arg0, arg1) => {
                closure_0 = arg0;
                closure_1 = arg1;
                function cleanup() {
                  clearTimeout(closure_4);
                  if (null != c2) {
                    const _clearInterval = clearInterval;
                    clearInterval(c2);
                  }
                  closure_5.remove();
                  if (_true != null) {
                    const removed = _true.removeEventListener("abort", onStop);
                  }
                }
                function onStop() {
                  if (!_true) {
                    const _clearTimeout = clearTimeout;
                    clearTimeout(closure_4);
                    if (null != c2) {
                      const _clearInterval = clearInterval;
                      clearInterval(c2);
                    }
                    closure_5.remove();
                    if (_true != null) {
                      const removed = _true.removeEventListener("abort", onStop);
                    }
                    const previewFrameCallStopped = new closure_3_0(15723).PreviewFrameCallStopped(c0);
                    closure_1(previewFrameCallStopped);
                  }
                }
                function post() {
                  const self = this;
                  const apply = closure_9.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                }
                closure_9 = function _post() {
                  const self = this;
                  const tmp = closure_3_4(function*() {
                    if (c0 === 2) {
                      c0 = 3;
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
                        c0 = 2;
                        if (0 === c1) {
                          if (arg0 === 1) {
                            c0 = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            c0 = 3;
                            const obj3 = { value, done: true };
                            return obj3;
                          } else {
                            c2 = 1;
                            c1 = 2;
                            c0 = 1;
                            const obj4 = { value: Promise.all(cleanup.map(/* F150645 */ function() { ... })), done: false };
                            return obj4;
                          }
                        } else if (1 === tmp6) {
                          c2 = 0;
                          c0 = 3;
                          return { value: "undelivered", done: true };
                        } else if (arg0 === 1) {
                          c0 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c2 = 0;
                          c0 = 3;
                          obj = { value, done: true };
                          return obj;
                        } else {
                          c2 = 0;
                          c0 = 3;
                          return { value: "posted", done: true };
                        }
                      } catch (tmp8) {
                        if (tmp3 === c2) {
                          c0 = tmp2;
                          throw tmp8;
                        } else {
                          c1 = tmp;
                        }
                      }
                    }
                  });
                  closure_9 = tmp;
                  const apply = tmp.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                };
                closure_10 = function _postFirst() {
                  const self = this;
                  const tmp = closure_3_4(function*() {
                    if (c3 === 2) {
                      c3 = 3;
                      throw new TypeError("Generator functions may not be called on executing generators");
                    } else if (tmp4 === 3) {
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
                        c3 = 2;
                        if (0 === c2) {
                          if (arg0 === 1) {
                            c3 = 3;
                            throw value;
                          } else if (arg0 === 2) {
                            c3 = 3;
                            const obj3 = { value, done: true };
                            return obj3;
                          } else {
                            closure_1 = tmp5;
                            closure_0 = tmp2;
                            closure_128_0 = undefined;
                            c2 = 1;
                            c3 = 1;
                            const obj4 = { value: post(), done: false };
                            return obj4;
                          }
                        } else if (arg0 === 1) {
                          c3 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c3 = 3;
                          obj = { value, done: true };
                          return obj;
                        } else {
                          closure_128_0 = value;
                          if (closure_1_4 != null) {
                            tmp8(closure_128_0);
                          }
                          c3 = 3;
                          return { value: "JSON", done: null };
                        }
                      } catch (tmp14) {
                        c3 = tmp;
                        throw tmp14;
                      }
                    }
                  });
                  closure_10 = tmp;
                  const apply = tmp.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                };
                let interval = null;
                _undefined = false;
                const timeout = setTimeout(() => {
                  clearTimeout(closure_4);
                  if (null != c2) {
                    const _clearInterval = clearInterval;
                    clearInterval(c2);
                  }
                  closure_5.remove();
                  if (_true != null) {
                    const removed = _true.removeEventListener("abort", onStop);
                  }
                  const previewFrameCallTimeout = new closure_3_0(15723).PreviewFrameCallTimeout(c0, _true.timeoutMs);
                  closure_1(previewFrameCallTimeout);
                }, interval.timeoutMs);
                closure_5 = onStop.addOnMessageListener((data) => {
                  try {
                    const _JSON = JSON;
                    const parsed = JSON.parse(data.data);
                    obj = closure_3_0(15723);
                    if (obj.isResultEnvelope(parsed, c5.acks, obj.id)) {
                      if (!c3) {
                        if (c4 != null) {
                          tmp16("received");
                        }
                      }
                      c3 = true;
                      if (null != c2) {
                        const _clearInterval = clearInterval;
                        clearInterval(c2);
                      }
                      c2 = null;
                    } else {
                      if (tmp5Result.isResultEnvelope(parsed, c5.results, tmp9.id)) {
                        cleanup();
                        closure_0(parsed);
                      }
                      tmp5Result = closure_3_0(15723);
                    }
                    tmp9 = obj;
                  } catch (err) {
                    return tmp;
                  }
                });
                if (_undefined != null) {
                  const listener = _undefined.addEventListener("abort", onStop, { once: true });
                }
                (function postFirst() {
                  const self = this;
                  const apply = closure_10.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                })();
                if (null != interval.retryMs) {
                  const _setInterval = setInterval;
                  interval = setInterval(post, tmp.retryMs);
                }
              }).catch(() => {

              });
            }, { once: true });
            closure_134_10 = closure_135_0(closure_135_3[29]).beginNativeSurfaceSessionForFrame(closure_134_9);
            c9 = 3;
            const obj6 = closure_135_0(closure_135_3[29]);
            closure_134_11 = closure_135_0(closure_135_3[30]).readPreviewFocusRequest(closure_134_2);
            focused = closure_134_11.focused;
            request = closure_134_11.request;
            if (true === focused) {
              c10 = 7;
              c11 = 1;
              const obj18 = {
                value: (function focusPreview(arg0, arg1) {
                              const self = this;
                              const apply = closure_1_25.apply;
                              if (typeof apply === "unknown") {
                                let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                              } else {
                                applyArgumentsResult = apply(self, arguments);
                              }
                              return applyArgumentsResult;
                            })(closure_134_0, closure_134_9),
                done: false
              };
              return obj18;
            }
            const obj7 = closure_135_0(closure_135_3[30]);
          }
        } else if (5 === tmp10) {
          c9 = 2;
          closure_134_10.end();
          throw closure_8;
        } else if (6 === tmp10) {
          if (arg0 === 1) {
            c11 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 2;
            closure_134_10.end();
            c9 = 0;
            closure_134_8();
            closure_134_5();
            c11 = 3;
            const obj19 = { value, done: true };
            return obj19;
          } else {
            closure_134_14 = value;
            if (typeof closure_134_14.ok === "boolean") {
              const _Array = Array;
              if (Array.isArray(closure_134_14.results)) {
                closure_5 = 0;
                items = [];
                closure_5 = HermesBuiltin.arraySpread(closure_135_30.drain(closure_134_0), closure_5);
                closure_5 = HermesBuiltin.arraySpread(closure_134_10.drain(), closure_5);
                closure_134_15 = items;
                if (0 === closure_134_15.length) {
                  let obj20 = closure_134_14;
                } else {
                  obj20 = {};
                  let merged = Object.assign(closure_134_14);
                  obj20.native = closure_134_15;
                }
                { status: "completed", response: null }[1] = obj20;
                c9 = 2;
                closure_134_10.end();
                c9 = 0;
                closure_134_8();
                closure_134_5();
                c11 = 3;
              }
            }
            c9 = 2;
            closure_134_10.end();
            c9 = 0;
            closure_134_8();
            closure_134_5();
            c11 = 3;
            const obj21 = { value: { status: "failed", message: "the preview frame returned a malformed control result" }, done: true };
            return obj21;
          }
        } else {
          if (7 === tmp10) {
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 2;
              closure_134_10.end();
              c9 = 0;
              closure_134_8();
              closure_134_5();
              c11 = 3;
              const obj22 = { value, done: true };
              return obj22;
            }
          } else if (arg0 === 1) {
            c11 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 2;
            closure_134_10.end();
            c9 = 0;
            closure_134_8();
            closure_134_5();
            c11 = 3;
            let obj = { value, done: true };
            return obj;
          }
          if (closure_134_7()) {
            c9 = 2;
            closure_134_10.end();
            c9 = 0;
            closure_134_8();
            closure_134_5();
            c11 = 3;
            const obj23 = { value: closure_135_0(closure_135_3[28]).STOPPED_CONTROL_ACK, done: true };
            return obj23;
          } else {
            const obj26 = { id: closure_134_1, timeoutMs: closure_135_0(closure_135_3[20]).controlAnswerTimeoutMs(request), retryMs: closure_135_0(closure_135_3[20]).CONTROL_RETRY_MS, signal: closure_134_6, onStage: closure_134_4 };
            c10 = 6;
            c11 = 1;
            const obj27 = { value: closure_135_17(closure_134_9, "control", request, obj26), done: false };
            return obj27;
          }
        }
        if (false === focused) {
          c10 = 8;
          c11 = 1;
          const obj28 = { value: closure_135_26(closure_134_0), done: false };
          return obj28;
        }
      }
    } catch (tmp182) {
      closure_8 = tmp182;
      if (tmp5 === c9) {
        c11 = tmp3;
        throw tmp182;
      } else if (tmp2 === tmp184) {
        c10 = tmp2;
      } else if (tmp === tmp184) {
        c10 = tmp;
      } else {
        c10 = tmp6;
      }
    }
  }
};
const InAppNotificationTypes = fn(1071).InAppNotificationTypes;
let closure_9 = fn(8071).EMBEDDED_APP_FRAME_ELEMENT_ID;
const isLaunched = fn(5580).isLaunched;
let items = [fn(6043).OAuth2Scopes.BOT, fn(6043).OAuth2Scopes.APPLICATIONS_COMMANDS];
const ConjureAppInstallSheet = "ConjureAppInstallSheet";
const map = new Map();
let c19 = 0;
let c20 = 0;
let c22 = null;
let c29 = 0;
const conjurePreviewControlLease = fn(8039);
let result = conjurePreviewControlLease.subscribeConjureControlReleased((arg0) => {
  const project = ConjureProjectStore.getProject(arg0);
  let prop;
  if (project != null) {
    prop = project.preview_application_id;
  }
  let tmp3 = null;
  if (null != prop) {
    const conjureBuilderPreviewFrame = require("conjurePreviewSurface").getConjureBuilderPreviewFrame(prop);
    let iframeId = null;
    if (isLaunched(conjureBuilderPreviewFrame)) {
      iframeId = conjureBuilderPreviewFrame.data.iframeId;
    }
    tmp3 = iframeId;
    const obj = require("conjurePreviewSurface");
  }
  if (null != tmp3) {
    const obj2 = { id: null, timeoutMs: null, retryMs: null };
    const sum = c29 + 1;
    c29 = sum;
    const _Date = Date;
    const _HermesInternal = HermesInternal;
    obj2.id = "control-end-" + sum + "-" + Date.now();
    obj2.timeoutMs = require("conjurePreviewCall").CONTROL_END_TIMEOUT_MS;
    obj2.retryMs = require("conjurePreviewCall").CONTROL_RETRY_MS;
    _require = "control-end";
    closure_1 = {};
    dependencyMap = undefined;
    c4 = undefined;
    ({ signal: c3, onStage: c4 } = obj2);
    const previewCallTypesResult = require("conjurePreviewCall").previewCallTypes("control-end");
    c5 = previewCallTypesResult;
    const requests = previewCallTypesResult.requests;
    closure_6 = requests.map((type) => {
      obj = { type, id: obj.id };
      const merged = Object.assign(closure_1);
      return obj;
    });
    const obj3 = require("conjurePreviewCall");
    ConjureProjectStore = require("WebView").getWebViewProxy(tmp3);
    const _Date2 = Date;
    const timestamp = Date.now();
    const promise = new Promise((arg0, arg1) => {
      closure_0 = arg0;
      closure_1 = arg1;
      function cleanup() {
        clearTimeout(closure_4);
        if (null != c2) {
          const _clearInterval = clearInterval;
          clearInterval(c2);
        }
        closure_5.remove();
        if (_true != null) {
          const removed = _true.removeEventListener("abort", onStop);
        }
      }
      function onStop() {
        if (!_true) {
          const _clearTimeout = clearTimeout;
          clearTimeout(closure_4);
          if (null != c2) {
            const _clearInterval = clearInterval;
            clearInterval(c2);
          }
          closure_5.remove();
          if (_true != null) {
            const removed = _true.removeEventListener("abort", onStop);
          }
          const previewFrameCallStopped = new closure_3_0(15723).PreviewFrameCallStopped(c0);
          closure_1(previewFrameCallStopped);
        }
      }
      function post() {
        const self = this;
        const apply = closure_9.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      }
      closure_9 = function _post() {
        const self = this;
        const tmp = closure_3_4(function*() {
          if (c0 === 2) {
            c0 = 3;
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
              c0 = 2;
              if (0 === c1) {
                if (arg0 === 1) {
                  c0 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c0 = 3;
                  const obj3 = { value, done: true };
                  return obj3;
                } else {
                  c2 = 1;
                  c1 = 2;
                  c0 = 1;
                  const obj4 = { value: Promise.all(cleanup.map((item) => closure_1_7.injectJavaScript(c1(14924)(item, c0(14924).ANY_ORIGIN)))), done: false };
                  return obj4;
                }
              } else if (1 === tmp6) {
                c2 = 0;
                c0 = 3;
                return { value: "undelivered", done: true };
              } else if (arg0 === 1) {
                c0 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 0;
                c0 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                c2 = 0;
                c0 = 3;
                return { value: "posted", done: true };
              }
            } catch (tmp8) {
              if (tmp3 === c2) {
                c0 = tmp2;
                throw tmp8;
              } else {
                c1 = tmp;
              }
            }
          }
        });
        closure_9 = tmp;
        const apply = tmp.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      };
      closure_10 = function _postFirst() {
        const self = this;
        const tmp = closure_3_4(function*() {
          if (c3 === 2) {
            c3 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp4 === 3) {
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
              c3 = 2;
              if (0 === c2) {
                if (arg0 === 1) {
                  c3 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c3 = 3;
                  const obj3 = { value, done: true };
                  return obj3;
                } else {
                  closure_1 = tmp5;
                  closure_0 = tmp2;
                  closure_128_0 = undefined;
                  c2 = 1;
                  c3 = 1;
                  const obj4 = { value: post(), done: false };
                  return obj4;
                }
              } else if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                closure_128_0 = value;
                if (closure_1_4 != null) {
                  tmp8(closure_128_0);
                }
                c3 = 3;
                return { value: "JSON", done: null };
              }
            } catch (tmp14) {
              c3 = tmp;
              throw tmp14;
            }
          }
        });
        closure_10 = tmp;
        const apply = tmp.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      };
      let interval = null;
      _undefined = false;
      const timeout = setTimeout(() => {
        clearTimeout(closure_4);
        if (null != c2) {
          const _clearInterval = clearInterval;
          clearInterval(c2);
        }
        closure_5.remove();
        if (_true != null) {
          const removed = _true.removeEventListener("abort", onStop);
        }
        const previewFrameCallTimeout = new closure_3_0(15723).PreviewFrameCallTimeout(c0, _true.timeoutMs);
        closure_1(previewFrameCallTimeout);
      }, interval.timeoutMs);
      closure_5 = onStop.addOnMessageListener((data) => {
        try {
          const _JSON = JSON;
          const parsed = JSON.parse(data.data);
          obj = closure_3_0(15723);
          if (obj.isResultEnvelope(parsed, c5.acks, obj.id)) {
            if (!c3) {
              if (c4 != null) {
                tmp16("received");
              }
            }
            c3 = true;
            if (null != c2) {
              const _clearInterval = clearInterval;
              clearInterval(c2);
            }
            c2 = null;
          } else {
            if (tmp5Result.isResultEnvelope(parsed, c5.results, tmp9.id)) {
              cleanup();
              closure_0(parsed);
            }
            tmp5Result = closure_3_0(15723);
          }
          tmp9 = obj;
        } catch (err) {
          return tmp;
        }
      });
      if (_undefined != null) {
        const listener = _undefined.addEventListener("abort", onStop, { once: true });
      }
      (function postFirst() {
        const self = this;
        const apply = closure_10.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
      if (null != interval.retryMs) {
        const _setInterval = setInterval;
        interval = setInterval(post, tmp.retryMs);
      }
    });
    promise.catch(() => {

    });
    const obj4 = require("WebView");
  }
});
const conjurePreviewOperationSurfaces = fn(15730);
let closure_30 = conjurePreviewOperationSurfaces.createPreviewOperationSurfaces((arg0) => {
  const project = ConjureProjectStore.getProject(arg0);
  let prop;
  if (project != null) {
    prop = project.preview_application_id;
  }
  let tmp3 = null;
  if (null != prop) {
    const conjureBuilderPreviewFrame = iframeId(8010).getConjureBuilderPreviewFrame(prop);
    let tmp7 = null;
    if (null != conjureBuilderPreviewFrame) {
      const obj3 = { applicationId: prop, launched: isLaunched(conjureBuilderPreviewFrame) };
      tmp7 = obj3;
    }
    tmp3 = tmp7;
    const obj2 = iframeId(8010);
  }
  let launched;
  if (tmp3 != null) {
    launched = tmp3.launched;
  }
  let tmp10 = null;
  if (true === launched) {
    const obj4 = { applicationId: tmp3.applicationId };
    tmp10 = obj4;
  }
  if (null == tmp10) {
    return null;
  } else {
    const project1 = ConjureProjectStore.getProject(arg0);
    let prop1;
    if (project1 != null) {
      prop1 = project1.preview_application_id;
    }
    let tmp12 = null;
    if (null != prop1) {
      const conjureBuilderPreviewFrame1 = iframeId(8010).getConjureBuilderPreviewFrame(prop1);
      iframeId = null;
      if (isLaunched(conjureBuilderPreviewFrame1)) {
        iframeId = conjureBuilderPreviewFrame1.data.iframeId;
      }
      tmp12 = iframeId;
      const obj5 = iframeId(8010);
    }
    iframeId = tmp12;
    const obj6 = {
      identity: tmp12,
      dismiss() {

        },
      open() {
          return conjurePreviewNativeSurfaces.beginNativeSurfaceSessionForFrame(iframeId, { beneathBatches: true });
        }
    };
    return obj6;
  }
});
const size = fn(2);
const result1 = size.fileFinishedImporting("modules/conjure/shared/ConjurePlatformUtils.native.tsx");

export default {
  openConjureAppInstallModal(arg0) {
    ({ application, onClose: require } = arg0);
    c1 = false;
    let oauth2InstallParams;
    ({ applicationId, guildId } = arg0);
    if (application != null) {
      const integrationTypesConfig = application.integrationTypesConfig;
      if (integrationTypesConfig != null) {
        const tmp4 = integrationTypesConfig[ApplicationIntegrationType.ApplicationIntegrationType.GUILD_INSTALL];
        if (tmp4 != null) {
          oauth2InstallParams = tmp4.oauth2InstallParams;
        }
      }
    }
    if (oauth2InstallParams == null) {
      let installParams;
      if (application != null) {
        installParams = application.installParams;
      }
      oauth2InstallParams = installParams;
    }
    const obj = { clientId: applicationId, guildId, disableGuildSelect: true, integrationType: ApplicationIntegrationType.ApplicationIntegrationType.GUILD_INSTALL, scopes: null, permissions: null, callback: null, dismissOAuthModal: null };
    let scopes;
    if (oauth2InstallParams != null) {
      scopes = oauth2InstallParams.scopes;
    }
    if (scopes == null) {
      scopes = items;
    }
    obj.scopes = scopes;
    let permissions;
    if (oauth2InstallParams != null) {
      permissions = oauth2InstallParams.permissions;
    }
    let deserializeResult;
    if (null != permissions) {
      const deserializer = BigFlagUtilsAll;
      deserializeResult = deserializer.deserialize(oauth2InstallParams.permissions);
    }
    obj.permissions = deserializeResult;
    obj.callback = function callback(arg0) {
      if (!c1) {
        c1 = true;
        if (_require != null) {
          tmp2(true !== tmp);
        }
      }
      return true;
    };
    obj.dismissOAuthModal = function dismissOAuthModal() {
      const timerId = setTimeout(() => {
        if (!c1) {
          c1 = true;
          if (closure_1_0 != null) {
            tmp(false);
          }
        }
      }, 1000);
    };
    if (ActionSheetStore.isOpen()) {
      const obj3 = ActionSheetActionCreatorsDefault;
      const tmp16 = asyncRequireImpl(8073, dependencyMap.paths);
      const obj2 = {};
      const merged = Object.assign(obj);
      obj2.sheetKey = ConjureAppInstallSheet;
      obj2.disableHapticOnOpen = true;
      let openLazyResult = obj3.openLazy(tmp16, ConjureAppInstallSheet, obj2, "stack");
    } else {
      ApplicationUtils.openOAuth2Modal(obj);
      openLazyResult = Promise.resolve();
      const tmp6Result = ApplicationUtils;
    }
    return openLazyResult;
  },
  showToast(arg0) {
    toastUtils.showToast(arg0);
  },
  isWindowFocused() {
    return "active" === AppStateStore.getState();
  },
  areTurnNotificationsDisabled() {
    return false;
  },
  presentTurnNotification(arg0) {
    if ("active" === AppStateStore.getState()) {
      if (obj6.allowInAppNotifications()) {
        ({ projectId, sound } = arg0);
        const CONJURE_TURN = InAppNotificationTypes.CONJURE_TURN;
        ({ title, body, volume } = arg0);
        const obj2 = { type: CONJURE_TURN, key: null, duration: null, onDismiss: null, inAppNotificationId: null, projectId: null, title: null, body: null };
        const _Date = Date;
        const _HermesInternal = HermesInternal;
        obj2.key = "conjure-turn-" + projectId + "-" + Date.now();
        const obj = InAppNotificationActionCreatorsDefault;
        obj2.duration = InAppNotificationUtils.getNotificationDuration(CONJURE_TURN);
        obj2.onDismiss = function onDismiss() {
          return InAppNotificationActionCreatorsDefault.clearNotification();
        };
        const tmp8Result = InAppNotificationUtils;
        obj2.inAppNotificationId = InAppNotificationUtils.generateInAppNotificationId();
        obj2.projectId = projectId;
        obj2.title = title;
        obj2.body = body;
        obj.enqueueNotification(obj2);
        if (null != sound) {
          SoundUtils.playSound(sound, volume);
          const tmp8Result4 = SoundUtils;
        }
        const tmp8Result3 = InAppNotificationUtils;
      }
      obj6 = NotificationTextUtils;
    }
  },
  relayPreviewCapture(arg0, id, arg2) {
    const self = this;
    const apply = closure_18.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  },
  relayPreviewControl(arg0, id, request, arg3, arg4) {
    const self = this;
    const apply = closure_28.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  },
  abortPreviewControl(projectId, id) {
    if (obj.stopConjureControlRequest(id)) {
      unfocusPreview(projectId);
    }
    obj = conjurePreviewControlRequests;
  },
  releasePreviewControl(projectId) {
    const result = conjurePreviewControlLease2.releaseConjureControlLeases(projectId);
    unfocusPreview(projectId);
  },
  beginPreviewOperation(projectId) {
    closure_30.begin(projectId);
  },
  endPreviewOperation(projectId) {
    closure_30.end(projectId);
  },
  endPreviewFocus(projectId) {
    unfocusPreview(projectId);
  },
  reloadAppFrames(application_id, refresh) {
    refresh = undefined;
    if (refresh != null) {
      refresh = refresh.refresh;
    }
    let tmp2;
    if (undefined !== refresh) {
      const obj = { refresh: refresh.refresh };
      tmp2 = obj;
    }
    restartFrames.restartAppFrames(application_id, tmp2);
  }
};
export function registerNativeConjurePreviewHost(c4) {
  closure_0 = c4;
  let num = map.get(c4);
  if (num == null) {
    num = 0;
  }
  let result = map.set(c4, num + 1);
  return () => {
    let num = map.get(closure_0);
    if (num == null) {
      num = 1;
    }
    const diff = num - 1;
    if (diff <= 0) {
      map.delete(closure_0);
    } else {
      const result = map.set(closure_0, diff);
    }
  };
}
export function setConjurePreviewFrameVisibility(iframeId, visible) {
  const sum = c19 + 1;
  c19 = sum;
  const obj = { revision: sum, visible };
  const obj2 = { id: "visibility-" + sum, timeoutMs: 15000, retryMs: require("conjurePreviewCall").CONTROL_RETRY_MS };
  _require = "set-visibility";
  dependencyMap = undefined;
  c4 = undefined;
  ({ signal: c3, onStage: c4 } = obj2);
  const previewCallTypesResult = require("conjurePreviewCall").previewCallTypes("set-visibility");
  c5 = previewCallTypesResult;
  const requests = previewCallTypesResult.requests;
  closure_6 = requests.map((type) => {
    obj = { type, id: obj.id };
    const merged = Object.assign(closure_1);
    return obj;
  });
  const obj3 = require("conjurePreviewCall");
  const webViewProxy = require("WebView").getWebViewProxy(iframeId);
  const timestamp = Date.now();
  const obj4 = require("WebView");
  new Promise((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    function cleanup() {
      clearTimeout(closure_4);
      if (null != c2) {
        const _clearInterval = clearInterval;
        clearInterval(c2);
      }
      closure_5.remove();
      if (_true != null) {
        const removed = _true.removeEventListener("abort", onStop);
      }
    }
    function onStop() {
      if (!_true) {
        const _clearTimeout = clearTimeout;
        clearTimeout(closure_4);
        if (null != c2) {
          const _clearInterval = clearInterval;
          clearInterval(c2);
        }
        closure_5.remove();
        if (_true != null) {
          const removed = _true.removeEventListener("abort", onStop);
        }
        const previewFrameCallStopped = new closure_3_0(15723).PreviewFrameCallStopped(c0);
        closure_1(previewFrameCallStopped);
      }
    }
    function post() {
      const self = this;
      const apply = closure_9.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }
    closure_9 = function _post() {
      const self = this;
      const tmp = closure_3_4(function*() {
        if (c0 === 2) {
          c0 = 3;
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
            c0 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c0 = 3;
                throw value;
              } else if (arg0 === 2) {
                c0 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                c2 = 1;
                c1 = 2;
                c0 = 1;
                const obj4 = { value: Promise.all(cleanup.map((item) => closure_1_7.injectJavaScript(c1(14924)(item, c0(14924).ANY_ORIGIN)))), done: false };
                return obj4;
              }
            } else if (1 === tmp6) {
              c2 = 0;
              c0 = 3;
              return { value: "undelivered", done: true };
            } else if (arg0 === 1) {
              c0 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 0;
              c0 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              c2 = 0;
              c0 = 3;
              return { value: "posted", done: true };
            }
          } catch (tmp8) {
            if (tmp3 === c2) {
              c0 = tmp2;
              throw tmp8;
            } else {
              c1 = tmp;
            }
          }
        }
      });
      closure_9 = tmp;
      const apply = tmp.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    closure_10 = function _postFirst() {
      const self = this;
      const tmp = closure_3_4(function*() {
        if (c3 === 2) {
          c3 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp4 === 3) {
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
            c3 = 2;
            if (0 === c2) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                closure_1 = tmp5;
                closure_0 = tmp2;
                closure_128_0 = undefined;
                c2 = 1;
                c3 = 1;
                const obj4 = { value: post(), done: false };
                return obj4;
              }
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              closure_128_0 = value;
              if (closure_1_4 != null) {
                tmp8(closure_128_0);
              }
              c3 = 3;
              return { value: "JSON", done: null };
            }
          } catch (tmp14) {
            c3 = tmp;
            throw tmp14;
          }
        }
      });
      closure_10 = tmp;
      const apply = tmp.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    let interval = null;
    _undefined = false;
    const timeout = setTimeout(() => {
      clearTimeout(closure_4);
      if (null != c2) {
        const _clearInterval = clearInterval;
        clearInterval(c2);
      }
      closure_5.remove();
      if (_true != null) {
        const removed = _true.removeEventListener("abort", onStop);
      }
      const previewFrameCallTimeout = new closure_3_0(15723).PreviewFrameCallTimeout(c0, _true.timeoutMs);
      closure_1(previewFrameCallTimeout);
    }, interval.timeoutMs);
    closure_5 = onStop.addOnMessageListener((data) => {
      try {
        const _JSON = JSON;
        const parsed = JSON.parse(data.data);
        obj = closure_3_0(15723);
        if (obj.isResultEnvelope(parsed, c5.acks, obj.id)) {
          if (!c3) {
            if (c4 != null) {
              tmp16("received");
            }
          }
          c3 = true;
          if (null != c2) {
            const _clearInterval = clearInterval;
            clearInterval(c2);
          }
          c2 = null;
        } else {
          if (tmp5Result.isResultEnvelope(parsed, c5.results, tmp9.id)) {
            cleanup();
            closure_0(parsed);
          }
          tmp5Result = closure_3_0(15723);
        }
        tmp9 = obj;
      } catch (err) {
        return tmp;
      }
    });
    if (_undefined != null) {
      const listener = _undefined.addEventListener("abort", onStop, { once: true });
    }
    (function postFirst() {
      const self = this;
      const apply = closure_10.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })();
    if (null != interval.retryMs) {
      const _setInterval = setInterval;
      interval = setInterval(post, tmp.retryMs);
    }
  }).catch(() => {

  });
}
export function inspectConjurePreviewPoint(point, CONJURE_INSPECT_CLEAR_POINT) {
  const self = this;
  const apply = closure_21.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}