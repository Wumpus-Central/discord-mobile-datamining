// discord_app/modules/call_transfer/CallTransferDevices.tsx
import _modDef3529 from "CallTransfer.messages.js";
import DeviceType from "../../../discord_common/js/packages/discord-native-types/DeviceType.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import SessionsStore from "../../stores/SessionsStore.tsx";
import CallTransferStore from "CallTransferStore.tsx";

const require = globalThis.__r;

require = fn;
function getFormFactor(arg0, arg1, arg2) {
  if (DeviceType.DeviceType.TABLET === arg0) {
    return "tablet";
  } else if (DeviceType.DeviceType.LAPTOP === arg0) {
    return "laptop";
  } else if (DeviceType.DeviceType.DESKTOP === arg0) {
    return "desktop";
  } else {
    if (DeviceType.DeviceType.COMPUTER !== arg0) {
      if (null !== arg0) {
        return "phone";
      }
    }
    let str4 = "phone";
    if ("ios" !== arg1) {
      str4 = "phone";
      if ("android" !== arg1) {
        let str6 = "desktop";
        if (arg2) {
          str6 = "laptop";
        }
        str4 = str6;
      }
    }
    return str4;
  }
}
let closure_8 = async function _getLocalTransferDeviceInfo() {
  closure_2 = tmp2;
  closure_1 = tmp3;
  await require("getDeviceIdentity").getDeviceIdentity();
  closure_129_0 = value;
  let tmp11 = null;
  if (null != closure_129_0.os) {
    tmp11 = closure_130_6[closure_129_0.os];
  }
  let other = tmp11;
  if (tmp11 == null) {
    other = "other";
  }
  closure_129_1 = other;
  let isMatch = "windows" === closure_129_1;
  if (isMatch) {
    isMatch = null != closure_129_0.name;
  }
  if (isMatch) {
    isMatch = closure_130_5.test(closure_129_0.name);
  }
  closure_129_2 = isMatch;
  let tmp22 = closure_129_2;
  if (closure_129_2) {
    let startsWithResult;
    if (closure_129_0.name != null) {
      const formatted = str3.toUpperCase();
      startsWithResult = formatted.startsWith("LAPTOP-");
    }
    tmp22 = true === startsWithResult;
  }
  closure_129_3 = tmp22;
  const obj6 = {
    platform: closure_129_1,
    formFactor: closure_130_7(closure_129_0.type, closure_129_1, closure_129_3),
    name: null,
  };
  let name = null;
  if (!closure_129_2) {
    name = closure_129_0.name;
  }
  obj6.name = name;
  return obj6;
};
const re5 = /^(DESKTOP|LAPTOP)-[A-Z0-9]{7}$/i;
let closure_6 = { ios: "ios", android: "android", macos: "mac", windows: "windows", linux: "linux" };
let obj = {
  iphone: _modDef3529.IOfV3x,
  ipad: _modDef3529.iDW5G5,
  android_phone: _modDef3529.zKgXUd,
  android_tablet: _modDef3529.SdgFJP,
  mac: _modDef3529.PLgAGy,
  macbook: _modDef3529.bhO39t,
  windows_desktop: _modDef3529.lkFZEk,
  windows_laptop: _modDef3529.BqYryl,
  linux_desktop: _modDef3529.RwbjOr,
  linux_laptop: _modDef3529["Vg/Uvb"],
  laptop: _modDef3529.Wm4OMS,
  desktop: _modDef3529.oRVh5u,
  browser: _modDef3529["s4p+ge"],
};
let items = [SessionsStore, CallTransferStore];
const size = fn(2);
const result = size.fileFinishedImporting("modules/call_transfer/CallTransferDevices.tsx");

export function getLocalTransferDeviceInfo() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function useTransferDevice(dockedSessionId) {
  _require = dockedSessionId;
  obj = require("initialize");
  items = [dockedSessionId];
  const glyph = obj.useStateFromStoresObject(
    items,
    () => {
      let deviceInfo;
      if (null != closure_0) {
        deviceInfo = CallTransferStore.getDeviceInfo(closure_0);
      }
      if (null == deviceInfo) {
        let tmp7 = null;
        if (null != closure_0) {
          const sessionById = SessionsStore.getSessionById(closure_0);
          let clientInfo;
          if (sessionById != null) {
            clientInfo = sessionById.clientInfo;
          }
          tmp7 = clientInfo;
        }
        let client;
        if (tmp7 != null) {
          client = tmp7.client;
        }
        let str2 = "web";
        if ("web" !== client) {
          let str4;
          if (tmp7 != null) {
            str4 = tmp7.os.toLowerCase();
          }
          if (str4 == null) {
            str4 = "";
          }
          let str5 = "ios";
          if ("ios" !== str4) {
            let str14 = "android";
            if ("android" !== str4) {
              let str7 = "windows";
              if (!str4.includes("win")) {
                let str9 = "mac";
                if (!str4.includes("mac")) {
                  str9 = "mac";
                  if (!str4.includes("osx")) {
                    str9 = "mac";
                    if (!str4.includes("darwin")) {
                      let str13 = "other";
                      if (str4.includes("linux")) {
                        str13 = "linux";
                      }
                      str9 = str13;
                    }
                  }
                }
                str7 = str9;
              }
              str14 = str7;
            }
            str5 = str14;
          }
          str2 = str5;
        }
        obj = { platform: str2, formFactor: null, name: null };
        let client1;
        if (tmp7 != null) {
          client1 = tmp7.client;
        }
        let str15 = "web";
        if ("web" !== client1) {
          let str17;
          if (tmp7 != null) {
            str17 = tmp7.os.toLowerCase();
          }
          if (str17 == null) {
            str17 = "";
          }
          let str18 = "ios";
          if ("ios" !== str17) {
            let str27 = "android";
            if ("android" !== str17) {
              let str20 = "windows";
              if (!str17.includes("win")) {
                let str22 = "mac";
                if (!str17.includes("mac")) {
                  str22 = "mac";
                  if (!str17.includes("osx")) {
                    str22 = "mac";
                    if (!str17.includes("darwin")) {
                      let str26 = "other";
                      if (str17.includes("linux")) {
                        str26 = "linux";
                      }
                      str22 = str26;
                    }
                  }
                }
                str20 = str22;
              }
              str27 = str20;
            }
            str18 = str27;
          }
          str15 = str18;
        }
        let str28 = "browser";
        if ("web" !== str15) {
          let client2;
          if (tmp7 != null) {
            client2 = tmp7.client;
          }
          if ("mobile" !== client2) {
            if ("ios" !== str15) {
              let str31 = "desktop";
            }
            str28 = str31;
          }
          str31 = "phone";
        }
        obj.formFactor = str28;
        deviceInfo = obj;
      }
      const obj2 = { name: deviceInfo.name, kind: null, glyph: null };
      ({ platform, formFactor } = deviceInfo);
      if ("ios" === platform) {
        let str43 = "iphone";
        if ("tablet" === formFactor) {
          str43 = "ipad";
        }
        let str35 = str43;
      } else if ("android" === platform) {
        let str41 = "android_phone";
        if ("tablet" === formFactor) {
          str41 = "android_tablet";
        }
        str35 = str41;
      } else {
        let str40 = "mac";
        if ("mac" === platform) {
          if (tmp11) {
            str40 = "macbook";
          }
          str35 = str40;
        } else if ("windows" === platform) {
          let str39 = "windows_desktop";
          if (tmp11) {
            str39 = "windows_laptop";
          }
          str35 = str39;
        } else if ("linux" === platform) {
          let str38 = "linux_desktop";
          if (tmp11) {
            str38 = "linux_laptop";
          }
          str35 = str38;
        } else {
          str35 = "browser";
          if ("web" !== platform) {
            if ("other" === platform) {
              let str37 = "desktop";
              if (tmp11) {
                str37 = "laptop";
              }
              str35 = str37;
            }
          }
        }
      }
      obj2.kind = str35;
      const formFactor2 = deviceInfo.formFactor;
      let str45 = "phone";
      if ("tablet" !== formFactor2) {
        str45 = "phone";
        if ("phone" !== formFactor2) {
          let str46 = "computer";
          if ("desktop" !== formFactor2) {
            str46 = formFactor2;
          }
          str45 = str46;
        }
      }
      obj2.glyph = str45;
      return obj2;
    },
    items,
  );
  let name = glyph.name;
  if (name == null) {
    const intl = require("util").intl;
    name = intl.string(obj[tmp4]);
  }
  return { name, glyph: glyph.glyph };
}
