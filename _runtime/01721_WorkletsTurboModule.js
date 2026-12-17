// _runtime/01721_WorkletsTurboModule.js
import _mod1716 from "metro/01716__.js";
import WorkletsModuleDefault from "01722_WorkletsModule.js";

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === _mod1716.RuntimeKind.ReactNative) {
  importDefaultResult = WorkletsModuleDefault;
}

export const WorkletsTurboModule = importDefaultResult;
