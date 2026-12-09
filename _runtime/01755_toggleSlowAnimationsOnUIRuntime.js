// _runtime/01755_toggleSlowAnimationsOnUIRuntime.js
import NativeWorklets from "01716_NativeWorklets.js";

require = arg1;
const dependencyMap = arg6;

export function toggleSlowAnimationsOnUIRuntime() {
  const WorkletsModule = NativeWorklets.WorkletsModule;
  return WorkletsModule.toggleSlowAnimationsOnUIRuntime();
}
