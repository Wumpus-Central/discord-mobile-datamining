// _runtime/01720_WorkletsTurboModule.js
import _mod1715 from "metro/01715__.js";
import WorkletsModuleDefault from "01721_WorkletsModule.js";

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === _mod1715.RuntimeKind.ReactNative) {
  importDefaultResult = WorkletsModuleDefault;
}

export const WorkletsTurboModule = importDefaultResult;
