// === Module 1717: WorkletsTurboModule ===

// Module 1717 (WorkletsTurboModule)
import _mod1712 from "module_1712" /* 1712 */;
import WorkletsModuleDefault from "WorkletsModule" /* 1718 */;

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === _mod1712.RuntimeKind.ReactNative) {
  importDefaultResult = WorkletsModuleDefault;
}

export const WorkletsTurboModule = importDefaultResult;