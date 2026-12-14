// discord_common/js/packages/rtn-codegen/js/ZoomLayoutNativeComponent.tsx
import renderElement from "../../../../../_runtime/00114_renderElement.js";
import get_ActivityIndicator from "../../../../../_runtime/metro/00017__.js";
import 00065__ from "../../../../../_runtime/metro/00065__.js";
import size from "../../../../../_runtime/metro/00002__.js";

({ codegenNativeCommands, codegenNativeComponent } = get_ActivityIndicator);
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "DCDZoomLayoutAndroid", validAttributes: { gestureEnabled: true, minimumZoomScale: true } };
const value = module_65.get("DCDZoomLayoutAndroid", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/ZoomLayoutNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };
export const Commands = {
  unzoom(nodeFromPublicInstance, arg1) {
    items = [arg1];
    renderElement.dispatchCommand(nodeFromPublicInstance, "unzoom", items);
  }
};