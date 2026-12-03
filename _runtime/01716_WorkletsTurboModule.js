// _runtime/01716_WorkletsTurboModule.js
import _mod1711 from "metro/01711__.js";
import WorkletsModuleDefault from "01717_WorkletsModule.js";

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === _mod1711.RuntimeKind.ReactNative) {
  importDefaultResult = WorkletsModuleDefault;
}

export const WorkletsTurboModule = importDefaultResult;
