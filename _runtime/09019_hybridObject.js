// === Module 9019: hybridObject ===

// Module 9019 (hybridObject)
import _mod5275 from "module_5275" /* 5275 */;

const NitroModules = _mod5275.NitroModules;
const hybridObject = NitroModules.createHybridObject("NitroFetch");
const NitroModules2 = _mod5275.NitroModules;
const hybridObject1 = NitroModules2.createHybridObject("NativeStorage");
const NitroModules3 = _mod5275.NitroModules;
const NitroModules4 = _mod5275.NitroModules;

export const NitroFetch = hybridObject;
export const NativeStorage = hybridObject1;
export const boxedNitroFetch = NitroModules3.box(hybridObject);
export const NitroCronetSingleton = NitroModules4.createHybridObject("NitroCronet");