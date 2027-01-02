// discord_app/modules/conjure/preview/conjurePreviewNativeSurfaces.tsx
import RpcCommandInterception from "../../rpc/RpcCommandInterception.tsx";
import requestConjureDevicePermissions from "../device_permissions/requestConjureDevicePermissions.tsx";
import FramesStore from "../../frames/FramesStore.tsx";

const require = globalThis.__r;

require = fn;
function asString(str) {
  let tmp;
  if (typeof str === "string") {
    if ("" !== "") {
      tmp = str;
    }
  }
  return tmp;
}
function menuOptionIds(items) {
  items = items2;
  if (items2 === undefined) {
    items = [];
  }
  if (Array.isArray(items)) {
    const iter = items[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp6 = nextResult;
      if (items.length >= 40) {
        iter.return();
        break;
      } else {
        if (null != tmp6) {
          if (typeof tmp6 === "object") {
            let tmp17 = asString(tmp6.id);
            if (null != tmp17) {
              let arr = items.push(tmp18);
            }
            let tmp13 = menuOptionIds(tmp6.items, items);
          }
        }
        continue;
      }
      return items;
    }
  } else {
    return items;
  }
}
function answerFor(cmd) {
  _require = cmd;
  const found = closure_8.find((iframeId) => iframeId.iframeId === iframeId.iframeId);
  closure_129_0 = undefined;
  if (cmd.cmd === RPCCommands.CAPTURE_SCREEN) {
    const frameByIframeId = FramesStore.getFrameByIframeId(cmd.iframeId);
    let tmp3 = null;
    if (null != frameByIframeId) {
      obj = _require;
      let conjurePreviewGameCapture = dependencyMap;
      tmp3 = null;
      if (obj2.isConjurePreviewOverlayFrame(frameByIframeId)) {
        const applicationId = frameByIframeId.applicationId;
        closure_129_0 = applicationId;
        if (!objResult.hasConjurePreviewGameCapture(applicationId)) {
          tmp3 = null;
        } else if (cmd.cmd === RPCCommands.CAPTURE_SCREEN) {
          const obj3 = { result: null, answered: "returned the selected game capture" };
          obj = obj(15731);
          conjurePreviewGameCapture = obj.readConjurePreviewGameCapture(applicationId);
          obj3.result = conjurePreviewGameCapture;
          let obj4 = obj3;
        } else {
          obj4 = { result: null, answered: "screen capture allowed for the selected game capture" };
          const obj5 = { permissions: null };
          const prop = obj(11059).CONJURE_DEVICE_PERMISSION_NAMES;
          obj5.permissions = prop.map((permission) => {
            if ("screen_capture" === permission) {
              const obj2 = { permission, state: "granted" };
              let conjureDevicePermissionStatus = obj2;
            } else {
              conjureDevicePermissionStatus = requestConjureDevicePermissions.getConjureDevicePermissionStatus(
                closure_0,
                permission,
              );
            }
            return conjureDevicePermissionStatus;
          });
          obj4.result = obj5;
        }
        objResult = obj(15731);
      }
      obj2 = require("conjurePreviewSurface");
    }
  } else {
    tmp3 = null;
  }
  if (tmp3 == null) {
    let tmp10 = null;
    if (null != found) {
      let tmp11Result;
      if (obj[cmd.cmd] != null) {
        tmp11Result = tmp11(cmd);
      }
      if (tmp11Result == null) {
        tmp11Result = null;
      }
      tmp10 = tmp11Result;
    }
    tmp3 = tmp10;
  }
  if (null == tmp3) {
    return null;
  } else {
    ({ options, subject } = tmp3);
    let tmp13 = null != found;
    ({ result, answered } = tmp3);
    if (tmp13) {
      tmp13 = cmd.cmd !== RPCCommands.GET_DEVICE_PERMISSIONS;
    }
    if (tmp13) {
      tmp13 = found.recorded.length < 20;
    }
    if (!tmp13) {
      const obj6 = { result };
      return obj6;
    } else {
      let obj7 = { command: cmd.cmd, answered };
      if (null != options) {
        if (options.length > 0) {
          const obj8 = { options };
          let obj11 = obj8;
        }
        const merged = Object.assign(obj11);
        if (null != subject) {
          const obj9 = { subject };
          let obj10 = obj9;
        } else {
          obj10 = {};
        }
        const merged1 = Object.assign(obj10);
        obj7 = tmp14(obj7);
      }
      obj11 = {};
    }
  }
}
const RPCCommands = fn(1071).RPCCommands;
let obj = {
  [RPCCommands.OPEN_CONTEXT_MENU]: (args) => {
    if ("custom" !== args.args.type) {
      const obj2 = { result: { opened: true }, answered: "opened, no selection to make" };
      obj = obj2;
    } else {
      obj = {
        result: { opened: true, selected_id: null },
        answered: "dismissed",
        options: menuOptionIds(args.args.items),
      };
    }
    return obj;
  },
  [RPCCommands.SHOW_CONFIRM_MODAL]: (args) => {
    obj = {
      result: "confirm" === args.args.type ? { confirmed: false } : { acknowledged: false },
      answered: "dismissed",
      subject: null,
    };
    const title = args.args.title;
    let tmp;
    if (typeof title === "string") {
      if ("" !== title) {
        tmp = title;
      }
    }
    obj.subject = tmp;
    return obj;
  },
  [RPCCommands.OPEN_EXTERNAL_LINK]: (args) => {
    obj = {
      result: { opened: false },
      answered: "cancelled \u2014 an agent may not open external links",
      subject: null,
    };
    const url = args.args.url;
    let tmp;
    if (typeof url === "string") {
      if ("" !== url) {
        tmp = url;
      }
    }
    obj.subject = tmp;
    return obj;
  },
  [RPCCommands.SHARE_CONTENT]: (args) => {
    obj = {
      result: { success: false, didCopyLink: false, didSendMessage: false },
      answered: "closed without sharing \u2014 an agent may not send a message for the user",
      subject: null,
    };
    const preview_title = args.args.preview_title;
    let tmp;
    if (typeof preview_title === "string") {
      if ("" !== preview_title) {
        tmp = preview_title;
      }
    }
    if (tmp == null) {
      const content = args.args.content;
      let tmp2;
      if (typeof content === "string") {
        if ("" !== content) {
          tmp2 = content;
        }
      }
      tmp = tmp2;
    }
    obj.subject = tmp;
    return obj;
  },
  [RPCCommands.REQUEST_DEVICE_PERMISSIONS]: (args) => {
    if (Array.isArray(args.args.permissions)) {
      const permissions = args.args.permissions;
      let found = permissions.filter((item) => typeof item === "string");
    } else {
      found = [];
    }
    obj = {
      result: { permissions: found.map((permission) => ({ permission, state: "denied" })) },
      answered: "denied; an agent may not grant device access",
      options: found,
    };
    return obj;
  },
  [RPCCommands.CAPTURE_SCREEN]: () => ({
    result: { status: "permission_denied" },
    answered: "denied; an agent may not capture the screen",
  }),
  [RPCCommands.GET_LOCAL_CLIPS]: () => ({
    result: { status: "permission_denied", clips: [] },
    answered: "denied; an agent may not read local clips",
  }),
  [RPCCommands.REQUEST_LOCAL_CLIPS_ACCESS]: () => ({
    result: { status: "permission_denied" },
    answered: "denied; an agent may not grant local clips access",
  }),
  [RPCCommands.READ_LOCAL_CLIP_VIDEO]: () => ({
    result: { status: "permission_denied" },
    answered: "denied; an agent may not read local clips",
  }),
  [RPCCommands.CREATE_LOCAL_CLIP]: () => ({
    result: { status: "permission_denied" },
    answered: "denied; an agent may not save a clip for the user",
  }),
  [RPCCommands.END_LOCAL_CLIPS_SESSION]: () => ({
    result: { status: "permission_denied" },
    answered: "denied; an agent may not end a Clips session for the user",
  }),
  [RPCCommands.SAVE_LOCAL_CLIP_EXPORT]: () => ({
    result: { status: "permission_denied" },
    answered: "denied; an agent may not save local clips for the user",
  }),
  [RPCCommands.SELECT_VOICE_CHANNEL]: (args) => {
    const channel_id = args.args.channel_id;
    let subject;
    if (typeof channel_id === "string") {
      if ("" !== channel_id) {
        subject = channel_id;
      }
    }
    return { result: null, answered: "not joined; an agent may not move the user in or out of voice", subject };
  },
  [RPCCommands.OPEN_USER_PROFILE]: () => ({ result: { opened: true }, answered: "opened" }),
  [RPCCommands.OPEN_USER_POPOUT]: () => ({ result: { opened: true }, answered: "opened" }),
  [RPCCommands.OPEN_GAME_PROFILE]: () => ({ result: { opened: true }, answered: "opened" }),
  [RPCCommands.SHOW_TOOLTIP]: () => ({ result: { shown: true }, answered: "shown" }),
  [RPCCommands.HIDE_TOOLTIP]: () => ({ result: { hidden: true }, answered: "hidden" }),
  [RPCCommands.OPEN_MEDIA_VIEWER]: () => ({ result: { opened: true }, answered: "opened" }),
  [RPCCommands.SHOW_TOAST]: () => ({ result: { shown: true }, answered: "shown" }),
  [RPCCommands.OPEN_INVITE_DIALOG]: () => ({
    result: "id",
    answered: 0.00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000006266759731591815,
  }),
  [RPCCommands.OPEN_SHARE_MOMENT_DIALOG]: () => ({
    result: "id",
    answered: 0.00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000006266759731591815,
  }),
};
let closure_7 = {
  drain() {
    return [];
  },
  end() {},
  iframeId: null,
};
let closure_8 = [];
let closure_10 = 0;
const keys = Object.keys(obj);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewNativeSurfaces.tsx");

export const ANSWERED_NATIVE_COMMANDS = keys;
export function beginNativeSurfaceSessionForFrame(iframeId, beneathBatches) {
  if (null == iframeId) {
    return closure_7;
  } else {
    const obj2 = { iframeId, recorded: [] };
    beneathBatches = undefined;
    if (beneathBatches != null) {
      beneathBatches = beneathBatches.beneathBatches;
    }
    if (true === beneathBatches) {
      closure_8.push(obj2);
      let arr = closure_8;
    } else {
      closure_8.unshift(obj2);
      arr = closure_8;
    }
    if (arr.length > 0) {
      let tmp9 = answerFor;
    } else {
      tmp9 = null;
    }
    let result = obj2(7970).setRpcCommandInterceptor(tmp9);
    const obj3 = {
      iframeId,
      drain() {
        const recorded = obj2.recorded;
        return recorded.splice(0, obj2.recorded.length);
      },
      end() {
        const index = closure_8.indexOf(obj2);
        if (-1 !== index) {
          closure_8.splice(index, 1);
          if (closure_8.length > 0) {
            let tmp6 = answerFor;
          } else {
            tmp6 = null;
          }
          const result = RpcCommandInterception.setRpcCommandInterceptor(tmp6);
        }
      },
    };
    return obj3;
  }
}
export function holdPreviewGameCaptureAnswers() {
  closure_10 = closure_10 + 1;
  if (length.length > 0) {
    let tmp2 = answerFor;
  } else {
    tmp2 = null;
  }
  let result = require("RpcCommandInterception").setRpcCommandInterceptor(tmp2);
  _require = false;
  return () => {
    if (!c0) {
      c0 = true;
      closure_10 = closure_10 - 1;
      if (length.length > 0) {
        let tmp6 = answerFor;
      } else {
        tmp6 = null;
      }
      const result = RpcCommandInterception.setRpcCommandInterceptor(tmp6);
    }
  };
}
