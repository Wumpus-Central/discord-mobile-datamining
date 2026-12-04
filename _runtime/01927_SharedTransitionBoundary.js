// === Module 1927: SharedTransitionBoundary ===

// Module 1927 (SharedTransitionBoundary)
import _mod17 from "module_17" /* 17 */;
import jsxProd from "jsxProd" /* 21 */;
import _modDef1928 from "module_1928" /* 1928 */;

const StyleSheet = _mod17.StyleSheet;
const jsx = jsxProd.jsx;
const contents = StyleSheet.create({ contents: { overflow: "visible", display: "contents" } });

export function SharedTransitionBoundary(arg0) {
  ({ isActive, children } = arg0);
  return jsx(_modDef1928, { style: contents.contents, isActive, pointerEvents: "box-none", children });
}