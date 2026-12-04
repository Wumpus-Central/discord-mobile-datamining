// _runtime/01718_WorkletsTurboModule.js
import _mod1713 from "metro/01713__.js";
import WorkletsModuleDefault from "01719_WorkletsModule.js";

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === _mod1713.RuntimeKind.ReactNative) {
  importDefaultResult = WorkletsModuleDefault;
}

export const WorkletsTurboModule = importDefaultResult;
