// === Module 1721: WorkletsTurboModule ===

// Module 1721 (WorkletsTurboModule)
import _mod1716 from "module_1716" /* 1716 */;
import WorkletsModuleDefault from "WorkletsModule" /* 1722 */;

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === _mod1716.RuntimeKind.ReactNative) {
  importDefaultResult = WorkletsModuleDefault;
}

export const WorkletsTurboModule = importDefaultResult;