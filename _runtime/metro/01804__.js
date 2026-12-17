// === Module 1804: ? ===

// Module 1804
import _mod1674 from "module_1674" /* 1674 */;
import _mod1805 from "module_1805" /* 1805 */;

require = arg1;
const dependencyMap = arg6;

export function initSvgCssSupport() {
  const result = _mod1674.registerComponentPropsBuilder("RNSVGCircle", _mod1805.SVG_CIRCLE_PROPERTIES_CONFIG);
  const result1 = _mod1674.registerComponentPropsBuilder("RNSVGEllipse", _mod1805.SVG_ELLIPSE_PROPERTIES_CONFIG);
  const result2 = _mod1674.registerComponentPropsBuilder("RNSVGImage", _mod1805.SVG_IMAGE_PROPERTIES_CONFIG);
  const result3 = _mod1674.registerComponentPropsBuilder("RNSVGLine", _mod1805.SVG_LINE_PROPERTIES_CONFIG);
  const result4 = _mod1674.registerComponentPropsBuilder("RNSVGLinearGradient", _mod1805.SVG_LINEAR_GRADIENT_PROPERTIES_CONFIG);
  const result5 = _mod1674.registerComponentPropsBuilder("RNSVGRadialGradient", _mod1805.SVG_RADIAL_GRADIENT_PROPERTIES_CONFIG);
  const result6 = _mod1674.registerComponentPropsBuilder("RNSVGPath", _mod1805.SVG_PATH_PROPERTIES_CONFIG);
  const result7 = _mod1674.registerComponentPropsBuilder("RNSVGPattern", _mod1805.SVG_PATTERN_PROPERTIES_CONFIG);
  const obj9 = _mod1674;
  const compoundComponentName = _mod1674.getCompoundComponentName("RNSVGPath", "Polygon");
  const result8 = obj9.registerComponentPropsBuilder(compoundComponentName, _mod1805.SVG_POLYGON_PROPERTIES_CONFIG);
  const obj11 = _mod1674;
  const compoundComponentName1 = _mod1674.getCompoundComponentName("RNSVGPath", "Polyline");
  const result9 = obj11.registerComponentPropsBuilder(compoundComponentName1, _mod1805.SVG_POLYLINE_PROPERTIES_CONFIG);
  const result10 = _mod1674.registerComponentPropsBuilder("RNSVGRect", _mod1805.SVG_RECT_PROPERTIES_CONFIG);
  const result11 = _mod1674.registerComponentPropsBuilder("RNSVGText", _mod1805.SVG_TEXT_PROPERTIES_CONFIG);
  const result12 = _mod1674.registerComponentPropsBuilder(/^RNSVG/, _mod1805.SVG_COMMON_PROPERTIES_CONFIG);
}