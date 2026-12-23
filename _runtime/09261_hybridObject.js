// === Module 9261: hybridObject ===

// Module 9261 (hybridObject)
import _mod5440 from "module_5440" /* 5440 */;

const NitroModules = _mod5440.NitroModules;
const hybridObject = NitroModules.createHybridObject("NitroFetch");
const NitroModules2 = _mod5440.NitroModules;
const hybridObject1 = NitroModules2.createHybridObject("NativeStorage");
const NitroModules3 = _mod5440.NitroModules;
const NitroModules4 = _mod5440.NitroModules;

export const NitroFetch = hybridObject;
export const NativeStorage = hybridObject1;
export const boxedNitroFetch = NitroModules3.box(hybridObject);
export const NitroCronetSingleton = NitroModules4.createHybridObject("NitroCronet");