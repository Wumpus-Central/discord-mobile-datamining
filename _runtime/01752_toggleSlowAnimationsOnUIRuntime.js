// _runtime/01752_toggleSlowAnimationsOnUIRuntime.js
import NativeWorklets from "01713_NativeWorklets.js";

require = arg1;
const dependencyMap = arg6;

export function toggleSlowAnimationsOnUIRuntime() {
  const WorkletsModule = NativeWorklets.WorkletsModule;
  return WorkletsModule.toggleSlowAnimationsOnUIRuntime();
}
