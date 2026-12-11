// === Module 18011: MaskedVideoNativeComponent ===

// Module 18011 (MaskedVideoNativeComponent)
import weakSet from "weakSet" /* 106 */;
import module_65 from "module_65" /* 65 */;
import size from "module_2" /* 2 */;

const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "DCDMaskedVideoView", directEventTypes: { topReady: { registrationName: "onReady" }, topEnd: { registrationName: "onEnd" }, topError: { registrationName: "onError" } }, validAttributes: null };
const merged = Object.assign(weakSet.ConditionallyIgnoredEventHandlers({ onReady: true, onEnd: true, onError: true }));
__INTERNAL_VIEW_CONFIG.validAttributes = { sourceUri: true, paused: true, repeat: true };
const value = module_65.get("DCDMaskedVideoView", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/MaskedVideoNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };