// === Module 14027: stripSensitiveLoggingData ===

// Module 14027 (stripSensitiveLoggingData)
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const RPCCommands = Constants.RPCCommands;
let c1 = "<removed>";
const result = size.fileFinishedImporting("modules/rpc/helpers/stripSensitiveLoggingData.tsx");

export default function stripSensitiveLoggingData(arg0) {
  let obj = {};
  const merged = Object.assign(arg0);
  const args = obj.args;
  let tmp2 = typeof args === "object";
  if (typeof args === "object") {
    tmp2 = typeof obj.cmd === "string";
  }
  let merged4 = obj;
  if (!tmp2) {
    const data = merged4.data;
    let tmp13 = typeof data === "object";
    if (typeof data === "object") {
      tmp13 = typeof merged4.cmd === "string";
    }
    if (!tmp13) {
      return merged4;
    } else {
      const cmd2 = merged4.cmd;
      if (RPCCommands.GET_LOCAL_CLIPS !== cmd2) {
        if (RPCCommands.READ_LOCAL_CLIP_VIDEO !== cmd2) {
          if (RPCCommands.AUTHENTICATE !== cmd2) {
            if (RPCCommands.GET_PROVIDER_ACCESS_TOKEN !== cmd2) {
              const obj2 = {};
              const merged1 = Object.assign(merged4);
            }
          }
        }
        const obj3 = {};
        const merged2 = Object.assign(merged4);
        const obj4 = {};
        const merged3 = Object.assign(merged4.data);
        obj4.access_token = removed;
        obj3.data = obj4;
      }
      const obj5 = {};
      merged4 = Object.assign(merged4);
      obj5.data = removed;
    }
  } else {
    const cmd = obj.cmd;
    if (RPCCommands.AUTHENTICATE !== cmd) {
      if (RPCCommands.GET_PROVIDER_ACCESS_TOKEN !== cmd) {
        const obj6 = {};
        const merged5 = Object.assign(obj);
      }
    }
    const obj7 = {};
    const merged6 = Object.assign(obj);
    const obj8 = {};
    const merged7 = Object.assign(obj.args);
    obj = removed;
    obj8.access_token = removed;
    obj7.args = obj8;
  }
};