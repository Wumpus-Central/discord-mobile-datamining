// discord_app/modules/global_discovery_apps/resolveAppDirectoryProfileCodedLink.tsx
import ApplicationActionCreators from "../applications/ApplicationActionCreators.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationStore from "../applications/ApplicationStore.tsx";

require = fn;
let closure_4 = async function _resolveAppDirectoryProfileCodedLink(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_2 = tmp5;
          closure_1 = tmp2;
          closure_129_0 = closure_0;
          c3 = 1;
          c4 = 1;
          const obj5 = {
            value: ApplicationActionCreators.fetchApplication(closure_0, { opportunistic: true }),
            done: false,
          };
          return obj5;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        if (null != closure_130_3.getApplication(closure_129_0)) {
          const embedApplication = closure_130_0(closure_130_1[3]).getEmbedApplication(closure_129_0);
          const obj = closure_130_0(closure_130_1[3]);
        }
        c4 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp20) {
      c4 = tmp;
      throw tmp20;
    }
  }
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/global_discovery_apps/resolveAppDirectoryProfileCodedLink.tsx");

export default function resolveAppDirectoryProfileCodedLink() {
  const self = this;
  const apply = closure_4.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
