// discord_app/modules/user_settings/phoenix_launch/native/openPhoenixSettings.tsx
import PhoenixEntrypoint from "PhoenixEntrypoint.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let closure_4 = async function _openPhoenixSettings() {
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
      return { value: "JSON", done: "+95" };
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
          const obj5 = {
            value: PhoenixEntrypoint.getIsPhoenixEntrypointVisible("openPhoenixSettings", true),
            done: false,
          };
          return obj5;
        }
      } else if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        closure_128_0 = value;
        let tmp10;
        if (closure_128_0) {
          const obj7 = { screen: closure_129_3.PHOENIX };
          tmp10 = obj7;
        }
        closure_129_0(closure_129_1[3]).openUserSettings(tmp10);
        c3 = 3;
        return { value: "JSON", done: "+95" };
      }
    } catch (tmp17) {
      c3 = tmp;
      throw tmp17;
    }
  }
};
const UserSettingsSections = fn(1071).UserSettingsSections;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/native/openPhoenixSettings.tsx");

export function openPhoenixSettings() {
  const self = this;
  const apply = closure_4.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
