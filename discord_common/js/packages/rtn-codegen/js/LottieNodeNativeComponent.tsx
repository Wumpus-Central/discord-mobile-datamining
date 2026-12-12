// === Module 8508: LottieNodeNativeComponent ===

// Module 8508 (LottieNodeNativeComponent)
import renderElement from "renderElement" /* 114 */;
import get_ActivityIndicator from "module_17" /* 17 */;
import module_65 from "module_65" /* 65 */;
import size from "module_2" /* 2 */;

({ codegenNativeCommands, codegenNativeComponent } = get_ActivityIndicator);
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "NativeLottieNode", validAttributes: {} };
const value = module_65.get("NativeLottieNode", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/LottieNodeNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };
export const Commands = {
  setup(nodeFromPublicInstance, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
    items = [arg1, arg2, arg3, arg4, arg5, arg6, arg7];
    renderElement.dispatchCommand(nodeFromPublicInstance, "setup", items);
  }
};