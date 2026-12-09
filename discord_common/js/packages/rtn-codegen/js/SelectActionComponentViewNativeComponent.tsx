// === Module 12367: SelectActionComponentViewNativeComponent ===

// Module 12367 (SelectActionComponentViewNativeComponent)
import _mod17 from "module_17" /* 17 */;
import weakSet from "weakSet" /* 106 */;
import module_65 from "module_65" /* 65 */;
import size from "module_2" /* 2 */;

const codegenNativeComponent = _mod17.codegenNativeComponent;
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "SelectActionComponentView", directEventTypes: { topTap: { registrationName: "onTap" } }, validAttributes: null };
const merged = Object.assign(weakSet.ConditionallyIgnoredEventHandlers({ onTap: true }));
__INTERNAL_VIEW_CONFIG.validAttributes = { model: true };
const value = module_65.get("SelectActionComponentView", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/SelectActionComponentViewNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };