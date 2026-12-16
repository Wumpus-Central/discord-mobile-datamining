// === Module 1720: WorkletsTurboModule ===

// Module 1720 (WorkletsTurboModule)
import _mod1715 from "module_1715" /* 1715 */;
import WorkletsModuleDefault from "WorkletsModule" /* 1721 */;

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === _mod1715.RuntimeKind.ReactNative) {
  importDefaultResult = WorkletsModuleDefault;
}

export const WorkletsTurboModule = importDefaultResult;