// === Module 1803: ? ===

// Module 1803
import _mod1673 from "module_1673" /* 1673 */;
import _mod1804 from "module_1804" /* 1804 */;

require = arg1;
const dependencyMap = arg6;

export function initSvgCssSupport() {
  const result = _mod1673.registerComponentPropsBuilder("RNSVGCircle", _mod1804.SVG_CIRCLE_PROPERTIES_CONFIG);
  const result1 = _mod1673.registerComponentPropsBuilder("RNSVGEllipse", _mod1804.SVG_ELLIPSE_PROPERTIES_CONFIG);
  const result2 = _mod1673.registerComponentPropsBuilder("RNSVGImage", _mod1804.SVG_IMAGE_PROPERTIES_CONFIG);
  const result3 = _mod1673.registerComponentPropsBuilder("RNSVGLine", _mod1804.SVG_LINE_PROPERTIES_CONFIG);
  const result4 = _mod1673.registerComponentPropsBuilder("RNSVGLinearGradient", _mod1804.SVG_LINEAR_GRADIENT_PROPERTIES_CONFIG);
  const result5 = _mod1673.registerComponentPropsBuilder("RNSVGRadialGradient", _mod1804.SVG_RADIAL_GRADIENT_PROPERTIES_CONFIG);
  const result6 = _mod1673.registerComponentPropsBuilder("RNSVGPath", _mod1804.SVG_PATH_PROPERTIES_CONFIG);
  const result7 = _mod1673.registerComponentPropsBuilder("RNSVGPattern", _mod1804.SVG_PATTERN_PROPERTIES_CONFIG);
  const obj9 = _mod1673;
  const compoundComponentName = _mod1673.getCompoundComponentName("RNSVGPath", "Polygon");
  const result8 = obj9.registerComponentPropsBuilder(compoundComponentName, _mod1804.SVG_POLYGON_PROPERTIES_CONFIG);
  const obj11 = _mod1673;
  const compoundComponentName1 = _mod1673.getCompoundComponentName("RNSVGPath", "Polyline");
  const result9 = obj11.registerComponentPropsBuilder(compoundComponentName1, _mod1804.SVG_POLYLINE_PROPERTIES_CONFIG);
  const result10 = _mod1673.registerComponentPropsBuilder("RNSVGRect", _mod1804.SVG_RECT_PROPERTIES_CONFIG);
  const result11 = _mod1673.registerComponentPropsBuilder("RNSVGText", _mod1804.SVG_TEXT_PROPERTIES_CONFIG);
  const result12 = _mod1673.registerComponentPropsBuilder(/^RNSVG/, _mod1804.SVG_COMMON_PROPERTIES_CONFIG);
}