// _runtime/01722_WorkletsTurboModule.js
import _mod1717 from "metro/01717__.js";
import WorkletsModuleDefault from "01723_WorkletsModule.js";

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === _mod1717.RuntimeKind.ReactNative) {
  importDefaultResult = WorkletsModuleDefault;
}

export const WorkletsTurboModule = importDefaultResult;
