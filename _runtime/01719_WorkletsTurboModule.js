// _runtime/01719_WorkletsTurboModule.js
import _mod1714 from "metro/01714__.js";
import WorkletsModuleDefault from "01720_WorkletsModule.js";

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === _mod1714.RuntimeKind.ReactNative) {
  importDefaultResult = WorkletsModuleDefault;
}

export const WorkletsTurboModule = importDefaultResult;
