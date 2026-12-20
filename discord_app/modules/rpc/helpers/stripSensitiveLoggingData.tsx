// === Module 14577: stripSensitiveLoggingData ===

// Module 14577 (stripSensitiveLoggingData)
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

({ RPCCommands: closure_0, RPCEvents } = Constants);
let c1 = "<removed>";
const items = [, , , ];
({ LOCAL_CLIPS_SESSION_UPDATE: arr[0], LOCAL_CLIPS_GAME_EVENT: arr[1], LOCAL_CLIPS_AUDIO_EVENT: arr[2], LOCAL_CLIPS_LIBRARY_UPDATE: arr[3] } = RPCEvents);
const set = new Set(items);
const result = size.fileFinishedImporting("modules/rpc/helpers/stripSensitiveLoggingData.tsx");

export default function stripSensitiveLoggingData(arg0) {
  let obj = {};
  const merged = Object.assign(arg0);
  const args = obj.args;
  let tmp2 = typeof args === "object";
  if (typeof args === "object") {
    tmp2 = typeof obj.cmd === "string";
  }
  let merged1 = obj;
  if (!tmp2) {
    const data = merged1.data;
    let tmp20 = typeof data === "object";
    if (typeof data === "object") {
      tmp20 = typeof merged1.cmd === "string";
    }
    if (!tmp20) {
      return merged1;
    } else {
      if (merged1.cmd === constants.DISPATCH) {
        if (null != merged1.evt) {
          if (set.has(merged1.evt)) {
            const obj2 = {};
            merged1 = Object.assign(merged1);
            obj2.data = removed;
          }
          const obj3 = {};
          const merged2 = Object.assign(merged1);
          const obj4 = {};
          const merged3 = Object.assign(merged1.data);
          obj4.access_token = removed;
          obj3.data = obj4;
        }
      }
      const cmd2 = merged1.cmd;
      if (constants.GET_LOCAL_CLIPS !== cmd2) {
        if (constants.READ_LOCAL_CLIP_VIDEO !== cmd2) {
          if (constants.AUTHENTICATE !== cmd2) {
            if (constants.GET_PROVIDER_ACCESS_TOKEN !== cmd2) {
              const obj5 = {};
              const merged4 = Object.assign(merged1);
            }
          }
        }
      }
      const obj6 = {};
      const merged5 = Object.assign(merged1);
      obj6.data = removed;
    }
  } else {
    const cmd = obj.cmd;
    if (constants.AUTHENTICATE !== cmd) {
      if (constants.GET_PROVIDER_ACCESS_TOKEN !== cmd) {
        if (constants.SAVE_LOCAL_CLIP_EXPORT !== cmd) {
          const obj7 = {};
          const merged6 = Object.assign(obj);
        }
      }
      const obj8 = {};
      const merged7 = Object.assign(obj);
      const obj9 = {};
      const merged8 = Object.assign(obj.args);
      obj9.edit = removed;
      obj8.args = obj9;
    }
    const obj10 = {};
    const merged9 = Object.assign(obj);
    const obj11 = {};
    const merged10 = Object.assign(obj.args);
    obj = removed;
    obj11.access_token = removed;
    obj10.args = obj11;
  }
};