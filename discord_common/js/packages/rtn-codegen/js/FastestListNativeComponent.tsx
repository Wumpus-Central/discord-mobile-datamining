// discord_common/js/packages/rtn-codegen/js/FastestListNativeComponent.tsx
import renderElement from "../../../../../_runtime/00114_renderElement.js";
import get_ActivityIndicator from "../../../../../_runtime/metro/00017__.js";
import weakSet from "../../../../../_runtime/00106_weakSet.js";
import 00065__ from "../../../../../_runtime/metro/00065__.js";
import size from "../../../../../_runtime/metro/00002__.js";

({ codegenNativeCommands, codegenNativeComponent } = get_ActivityIndicator);
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "FastestList", directEventTypes: { topLayout: { registrationName: "onLayout" }, topScroll: { registrationName: "onScroll" }, topScrollBeginDrag: { registrationName: "onScrollBeginDrag" }, topScrollEndDrag: { registrationName: "onScrollEndDrag" }, topVisibleItemsChanged: { registrationName: "onVisibleItemsChanged" }, topUnexpectedItemSize: { registrationName: "onUnexpectedItemSize" } }, validAttributes: null };
const merged = Object.assign(weakSet.ConditionallyIgnoredEventHandlers({ onLayout: true, onScroll: true, onScrollBeginDrag: true, onScrollEndDrag: true, onVisibleItemsChanged: true, onUnexpectedItemSize: true }));
__INTERNAL_VIEW_CONFIG.validAttributes = { insetStart: true, insetEnd: true, horizontal: true, keyboardDismissOnDrag: true, placeholderConfig: true, renderAhead: true, scrollEventThrottle: true, sectionsVersioned: true, showsHorizontalScrollIndicator: true, showsVerticalScrollIndicator: true };
const value = module_65.get("FastestList", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/FastestListNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };
export const Commands = {
  scrollToLocation(nodeFromPublicInstance, arg1, arg2, arg3, arg4) {
    items = [arg1, arg2, arg3, arg4];
    renderElement.dispatchCommand(nodeFromPublicInstance, "scrollToLocation", items);
  },
  scrollToTop(nodeFromPublicInstance, arg1) {
    items = [arg1];
    renderElement.dispatchCommand(nodeFromPublicInstance, "scrollToTop", items);
  }
};