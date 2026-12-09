// discord_common/js/packages/rtn-codegen/js/MaskedVideoNativeComponent.tsx
import weakSet from "../../../../../_runtime/00106_weakSet.js";
import 00065__ from "../../../../../_runtime/metro/00065__.js";
import size from "../../../../../_runtime/metro/00002__.js";

const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "DCDMaskedVideoView", directEventTypes: { topReady: { registrationName: "onReady" }, topEnd: { registrationName: "onEnd" }, topError: { registrationName: "onError" } }, validAttributes: null };
const merged = Object.assign(weakSet.ConditionallyIgnoredEventHandlers({ onReady: true, onEnd: true, onError: true }));
__INTERNAL_VIEW_CONFIG.validAttributes = { sourceUri: true, paused: true, repeat: true };
const value = module_65.get("DCDMaskedVideoView", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/MaskedVideoNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };