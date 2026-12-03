// === Module 1716: WorkletsTurboModule ===

// Module 1716 (WorkletsTurboModule)
import _mod1711 from "module_1711" /* 1711 */;
import WorkletsModuleDefault from "WorkletsModule" /* 1717 */;

let importDefaultResult = null;
if (globalThis.__RUNTIME_KIND === _mod1711.RuntimeKind.ReactNative) {
  importDefaultResult = WorkletsModuleDefault;
}

export const WorkletsTurboModule = importDefaultResult;