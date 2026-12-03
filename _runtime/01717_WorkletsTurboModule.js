// _runtime/01717_WorkletsTurboModule.js
import _mod1712 from "metro/01712__.js";
import WorkletsModuleDefault from "01718_WorkletsModule.js";

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === _mod1712.RuntimeKind.ReactNative) {
  importDefaultResult = WorkletsModuleDefault;
}

export const WorkletsTurboModule = importDefaultResult;
