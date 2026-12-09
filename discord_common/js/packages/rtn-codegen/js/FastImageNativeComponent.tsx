// discord_common/js/packages/rtn-codegen/js/FastImageNativeComponent.tsx
import _mod17 from "../../../../../_runtime/metro/00017__.js";
import _mod26 from "../../../../../_runtime/metro/00026__.js";
import weakSet from "../../../../../_runtime/00106_weakSet.js";
import 00065__ from "../../../../../_runtime/metro/00065__.js";
import size from "../../../../../_runtime/metro/00002__.js";

const codegenNativeComponent = _mod17.codegenNativeComponent;
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "DCDFastImageView", directEventTypes: { topLoadStart: { registrationName: "onLoadStart" }, topProgress: { registrationName: "onProgress" }, topError: { registrationName: "onError" }, topLoad: { registrationName: "onLoad" }, topLoadEnd: { registrationName: "onLoadEnd" } }, validAttributes: null };
const merged = Object.assign(weakSet.ConditionallyIgnoredEventHandlers({ onLoadStart: true, onProgress: true, onError: true, onLoad: true, onLoadEnd: true }));
__INTERNAL_VIEW_CONFIG.validAttributes = { source: true, resizeMode: true, resizeMethod: true, shouldNotifyLoadEvents: true, tintColor: _mod26.colorAttribute, blurRadius: true, placeholder: true, autoPlay: true, enableAnimation: true, paused: true, fadeDuration: true, usesSmallCache: true };
const value = module_65.get("DCDFastImageView", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/FastImageNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };