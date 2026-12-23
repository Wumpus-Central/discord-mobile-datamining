// _runtime/01931_SharedTransitionBoundary.js
import _mod17 from "metro/00017__.js";
import jsxProd from "react/00021_jsxProd.js";
import _modDef1932 from "metro/01932__.js";

const StyleSheet = _mod17.StyleSheet;
const jsx = jsxProd.jsx;
const contents = StyleSheet.create({ contents: { overflow: "visible", display: "contents" } });

export function SharedTransitionBoundary(arg0) {
  ({ isActive, children } = arg0);
  return jsx(_modDef1932, { style: contents.contents, isActive, pointerEvents: "box-none", children });
}
