// === Module 1805: ? ===

// Module 1805
import _mod1675 from "module_1675" /* 1675 */;
import _mod1806 from "module_1806" /* 1806 */;

require = arg1;
const dependencyMap = arg6;

export function initSvgCssSupport() {
  const result = _mod1675.registerComponentPropsBuilder("RNSVGCircle", _mod1806.SVG_CIRCLE_PROPERTIES_CONFIG);
  const result1 = _mod1675.registerComponentPropsBuilder("RNSVGEllipse", _mod1806.SVG_ELLIPSE_PROPERTIES_CONFIG);
  const result2 = _mod1675.registerComponentPropsBuilder("RNSVGImage", _mod1806.SVG_IMAGE_PROPERTIES_CONFIG);
  const result3 = _mod1675.registerComponentPropsBuilder("RNSVGLine", _mod1806.SVG_LINE_PROPERTIES_CONFIG);
  const result4 = _mod1675.registerComponentPropsBuilder("RNSVGLinearGradient", _mod1806.SVG_LINEAR_GRADIENT_PROPERTIES_CONFIG);
  const result5 = _mod1675.registerComponentPropsBuilder("RNSVGRadialGradient", _mod1806.SVG_RADIAL_GRADIENT_PROPERTIES_CONFIG);
  const result6 = _mod1675.registerComponentPropsBuilder("RNSVGPath", _mod1806.SVG_PATH_PROPERTIES_CONFIG);
  const result7 = _mod1675.registerComponentPropsBuilder("RNSVGPattern", _mod1806.SVG_PATTERN_PROPERTIES_CONFIG);
  const obj9 = _mod1675;
  const compoundComponentName = _mod1675.getCompoundComponentName("RNSVGPath", "Polygon");
  const result8 = obj9.registerComponentPropsBuilder(compoundComponentName, _mod1806.SVG_POLYGON_PROPERTIES_CONFIG);
  const obj11 = _mod1675;
  const compoundComponentName1 = _mod1675.getCompoundComponentName("RNSVGPath", "Polyline");
  const result9 = obj11.registerComponentPropsBuilder(compoundComponentName1, _mod1806.SVG_POLYLINE_PROPERTIES_CONFIG);
  const result10 = _mod1675.registerComponentPropsBuilder("RNSVGRect", _mod1806.SVG_RECT_PROPERTIES_CONFIG);
  const result11 = _mod1675.registerComponentPropsBuilder("RNSVGText", _mod1806.SVG_TEXT_PROPERTIES_CONFIG);
  const result12 = _mod1675.registerComponentPropsBuilder(/^RNSVG/, _mod1806.SVG_COMMON_PROPERTIES_CONFIG);
}