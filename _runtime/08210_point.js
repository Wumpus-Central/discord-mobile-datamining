// _runtime/08210_point.js
import _mod17 from "metro/00017__.js";
import _mod26 from "metro/00026__.js";
import weakSet from "00106_weakSet.js";
import 00065__ from "metro/00065__.js";

const codegenNativeComponent = _mod17.codegenNativeComponent;
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "RNSVGTSpan", directEventTypes: { topSvgLayout: { registrationName: "onSvgLayout" } }, validAttributes: null };
const point = { name: true, opacity: true, matrix: true, mask: true, markerStart: true, markerMid: true, markerEnd: true, clipPath: true, clipRule: true, responsible: true, display: true, pointerEvents: true, color: _mod26.colorAttribute, fill: true, fillOpacity: true, fillRule: true, stroke: true, strokeOpacity: true, strokeWidth: true, strokeLinecap: true, strokeLinejoin: true, strokeDasharray: true, strokeDashoffset: true, strokeMiterlimit: true, vectorEffect: true, propList: true, filter: true, fontSize: true, fontWeight: true, font: true, dx: true, dy: true, x: true, y: true, rotate: true, inlineSize: true, textLength: true, baselineShift: true, lengthAdjust: true, alignmentBaseline: true, verticalAlign: true, content: true };
const merged = Object.assign(weakSet.ConditionallyIgnoredEventHandlers({ onSvgLayout: true }));
__INTERNAL_VIEW_CONFIG.validAttributes = point;

export default module_65.get("RNSVGTSpan", () => obj);
export { __INTERNAL_VIEW_CONFIG };