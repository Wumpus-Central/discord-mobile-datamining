// discord_app/modules/conjure/live_reload/conjureLiveReloadStatus.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4338 from "../intl/ConjureUntranslated.messages.js";
import size from "../../../../_runtime/metro/00002__.js";

function liveReloadProgress(phase, step) {
  let tmp = arg2;
  if (arg2 === undefined) {
    tmp = null;
  }
  let str = "enable";
  if ("starting" !== phase) {
    if ("stopping" === phase) {
      let tmp3 = "disable";
    } else {
      tmp3 = null;
    }
    str = tmp3;
  }
  let tmp4 = str;
  if (str == null) {
    tmp4 = tmp;
  }
  if (null == tmp4) {
    return null;
  } else {
    let str6 = "reload";
    if (null != str) {
      let tmp5 = step;
      if (!tmp2) {
        let str4 = "snapshot";
        if ("stopping" === phase) {
          str4 = "stopping";
        }
        tmp5 = str4;
      }
      str6 = tmp5;
    }
    obj = { direction: tmp4, title: null, stepLabel: null, stepIndex: null, stepCount: null };
    const intl = util.intl;
    if ("enable" === tmp4) {
      let NeoP8L = _modDef4338.NeoP8L;
    } else {
      NeoP8L = _modDef4338["3+DCLs"];
    }
    obj.title = intl.string(NeoP8L);
    let stringResult = null;
    if (null != str6) {
      const intl2 = util.intl;
      stringResult = intl2.string(obj[str6]);
    }
    obj.stepLabel = stringResult;
    let num2 = 0;
    if (null != str6) {
      const _Math = Math;
      num2 = Math.max(0, arr.indexOf(str6));
    }
    obj.stepIndex = num2;
    obj.stepCount = closure_3[tmp4].length;
    return obj;
  }
}
let closure_3 = {
  enable: ["sandbox", "files", "packages", "prepare", "build", "server", "reload"],
  disable: ["snapshot", "stopping", "reload"],
};
let obj = {
  sandbox: _modDef4338.wYBwzU,
  files: _modDef4338["5hvVF1"],
  packages: _modDef4338.DKR23W,
  prepare: _modDef4338.qc4VkW,
  build: _modDef4338.ZcJIE6,
  server: _modDef4338.mAXkyS,
  stopping: _modDef4338.dI8HGD,
  snapshot: _modDef4338.E3ZRQo,
  reload: _modDef4338.ZWcCXh,
};
const result = size.fileFinishedImporting("modules/conjure/live_reload/conjureLiveReloadStatus.tsx");

export function liveReloadDirection(arg0) {
  let str = "enable";
  if ("starting" !== arg0) {
    if ("stopping" === arg0) {
      let tmp = "disable";
    } else {
      tmp = null;
    }
    str = tmp;
  }
  return str;
}
export function liveReloadSettledDirection(arg0, arg1) {
  let str = "enable";
  if ("live" !== arg0) {
    if ("idle" === arg0) {
      let tmp = "disable";
    } else {
      tmp = null;
      if ("error" === arg0) {
        tmp = null;
      }
    }
    str = tmp;
  }
  return str;
}
export { liveReloadProgress };
export function liveReloadDescription(stateFromStores) {
  const intl = util.intl;
  const stringResult = intl.string(_modDef4338.xjblZt);
  if ("error" === stateFromStores.phase) {
    const intl3 = util.intl;
    const tmp3Result = _modDef4338;
    let str6 = stateFromStores.error;
    if (str6 == null) {
      str6 = "";
    }
    obj = { error: str6 };
    return intl3.formatToPlainString(stateFromStores.enabled ? tmp3Result["9YJAIN"] : tmp3Result.JUqlqE, obj);
  } else {
    const tmp13 = liveReloadProgress(stateFromStores.phase, stateFromStores.step);
    if (null != tmp13) {
      if (null == tmp13.stepLabel) {
        let title = tmp13.title;
      } else {
        const _HermesInternal2 = HermesInternal;
        title = "" + tmp13.title + " \u00B7 " + tmp13.stepLabel;
      }
    } else {
      let combined = stringResult;
      if ("idle" === stateFromStores.phase) {
        combined = stringResult;
        if (stateFromStores.enabled) {
          const intl2 = util.intl;
          const _HermesInternal = HermesInternal;
          combined = "" + intl2.string(_modDef4338.gCey7s) + " \u00B7 " + stringResult;
        }
      }
      return combined;
    }
  }
}
