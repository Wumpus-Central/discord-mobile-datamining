// === Module 1799: ? ===

// Module 1799
import _mod1669 from "module_1669" /* 1669 */;
import _mod1800 from "module_1800" /* 1800 */;

require = arg1;
const dependencyMap = arg6;

export function initSvgCssSupport() {
  const result = _mod1669.registerComponentPropsBuilder("RNSVGCircle", _mod1800.SVG_CIRCLE_PROPERTIES_CONFIG);
  const result1 = _mod1669.registerComponentPropsBuilder("RNSVGEllipse", _mod1800.SVG_ELLIPSE_PROPERTIES_CONFIG);
  const result2 = _mod1669.registerComponentPropsBuilder("RNSVGImage", _mod1800.SVG_IMAGE_PROPERTIES_CONFIG);
  const result3 = _mod1669.registerComponentPropsBuilder("RNSVGLine", _mod1800.SVG_LINE_PROPERTIES_CONFIG);
  const result4 = _mod1669.registerComponentPropsBuilder("RNSVGLinearGradient", _mod1800.SVG_LINEAR_GRADIENT_PROPERTIES_CONFIG);
  const result5 = _mod1669.registerComponentPropsBuilder("RNSVGRadialGradient", _mod1800.SVG_RADIAL_GRADIENT_PROPERTIES_CONFIG);
  const result6 = _mod1669.registerComponentPropsBuilder("RNSVGPath", _mod1800.SVG_PATH_PROPERTIES_CONFIG);
  const result7 = _mod1669.registerComponentPropsBuilder("RNSVGPattern", _mod1800.SVG_PATTERN_PROPERTIES_CONFIG);
  const obj9 = _mod1669;
  const compoundComponentName = _mod1669.getCompoundComponentName("RNSVGPath", "Polygon");
  const result8 = obj9.registerComponentPropsBuilder(compoundComponentName, _mod1800.SVG_POLYGON_PROPERTIES_CONFIG);
  const obj11 = _mod1669;
  const compoundComponentName1 = _mod1669.getCompoundComponentName("RNSVGPath", "Polyline");
  const result9 = obj11.registerComponentPropsBuilder(compoundComponentName1, _mod1800.SVG_POLYLINE_PROPERTIES_CONFIG);
  const result10 = _mod1669.registerComponentPropsBuilder("RNSVGRect", _mod1800.SVG_RECT_PROPERTIES_CONFIG);
  const result11 = _mod1669.registerComponentPropsBuilder("RNSVGText", _mod1800.SVG_TEXT_PROPERTIES_CONFIG);
  const result12 = _mod1669.registerComponentPropsBuilder(/^RNSVG/, _mod1800.SVG_COMMON_PROPERTIES_CONFIG);
}