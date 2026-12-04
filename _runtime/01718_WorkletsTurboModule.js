// === Module 1718: WorkletsTurboModule ===

// Module 1718 (WorkletsTurboModule)
import _mod1713 from "module_1713" /* 1713 */;
import WorkletsModuleDefault from "WorkletsModule" /* 1719 */;

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === _mod1713.RuntimeKind.ReactNative) {
  importDefaultResult = WorkletsModuleDefault;
}

export const WorkletsTurboModule = importDefaultResult;