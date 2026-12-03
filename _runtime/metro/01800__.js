// === Module 1800: ? ===

// Module 1800
import _mod1670 from "module_1670" /* 1670 */;
import _mod1801 from "module_1801" /* 1801 */;

require = arg1;
const dependencyMap = arg6;

export function initSvgCssSupport() {
  const result = _mod1670.registerComponentPropsBuilder("RNSVGCircle", _mod1801.SVG_CIRCLE_PROPERTIES_CONFIG);
  const result1 = _mod1670.registerComponentPropsBuilder("RNSVGEllipse", _mod1801.SVG_ELLIPSE_PROPERTIES_CONFIG);
  const result2 = _mod1670.registerComponentPropsBuilder("RNSVGImage", _mod1801.SVG_IMAGE_PROPERTIES_CONFIG);
  const result3 = _mod1670.registerComponentPropsBuilder("RNSVGLine", _mod1801.SVG_LINE_PROPERTIES_CONFIG);
  const result4 = _mod1670.registerComponentPropsBuilder("RNSVGLinearGradient", _mod1801.SVG_LINEAR_GRADIENT_PROPERTIES_CONFIG);
  const result5 = _mod1670.registerComponentPropsBuilder("RNSVGRadialGradient", _mod1801.SVG_RADIAL_GRADIENT_PROPERTIES_CONFIG);
  const result6 = _mod1670.registerComponentPropsBuilder("RNSVGPath", _mod1801.SVG_PATH_PROPERTIES_CONFIG);
  const result7 = _mod1670.registerComponentPropsBuilder("RNSVGPattern", _mod1801.SVG_PATTERN_PROPERTIES_CONFIG);
  const obj9 = _mod1670;
  const compoundComponentName = _mod1670.getCompoundComponentName("RNSVGPath", "Polygon");
  const result8 = obj9.registerComponentPropsBuilder(compoundComponentName, _mod1801.SVG_POLYGON_PROPERTIES_CONFIG);
  const obj11 = _mod1670;
  const compoundComponentName1 = _mod1670.getCompoundComponentName("RNSVGPath", "Polyline");
  const result9 = obj11.registerComponentPropsBuilder(compoundComponentName1, _mod1801.SVG_POLYLINE_PROPERTIES_CONFIG);
  const result10 = _mod1670.registerComponentPropsBuilder("RNSVGRect", _mod1801.SVG_RECT_PROPERTIES_CONFIG);
  const result11 = _mod1670.registerComponentPropsBuilder("RNSVGText", _mod1801.SVG_TEXT_PROPERTIES_CONFIG);
  const result12 = _mod1670.registerComponentPropsBuilder(/^RNSVG/, _mod1801.SVG_COMMON_PROPERTIES_CONFIG);
}