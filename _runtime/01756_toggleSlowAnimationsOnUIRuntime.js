// === Module 1756: toggleSlowAnimationsOnUIRuntime ===

// Module 1756 (toggleSlowAnimationsOnUIRuntime)
import NativeWorklets from "NativeWorklets" /* 1717 */;

require = arg1;
const dependencyMap = arg6;

export function toggleSlowAnimationsOnUIRuntime() {
  const WorkletsModule = NativeWorklets.WorkletsModule;
  return WorkletsModule.toggleSlowAnimationsOnUIRuntime();
}