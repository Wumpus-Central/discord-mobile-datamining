// discord_common/js/packages/rtn-codegen/js/VideoRendererNativeComponent.tsx
import _mod17 from "../../../../../_runtime/metro/00017__.js";
import weakSet from "../../../../../_runtime/00106_weakSet.js";
import 00065__ from "../../../../../_runtime/metro/00065__.js";
import size from "../../../../../_runtime/metro/00002__.js";

const codegenNativeComponent = _mod17.codegenNativeComponent;
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "DCDVideoRenderer", directEventTypes: { topSize: { registrationName: "onSize" }, topReady: { registrationName: "onReady" } }, validAttributes: null };
const merged = Object.assign(weakSet.ConditionallyIgnoredEventHandlers({ onSize: true, onReady: true }));
__INTERNAL_VIEW_CONFIG.validAttributes = { useSurfaceDirectRenderer: true, streamId: true };
const value = module_65.get("DCDVideoRenderer", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/VideoRendererNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };