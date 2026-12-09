// === Module 1802: ? ===

// Module 1802
import _mod1672 from "module_1672" /* 1672 */;
import _mod1803 from "module_1803" /* 1803 */;

require = arg1;
const dependencyMap = arg6;

export function initSvgCssSupport() {
  const result = _mod1672.registerComponentPropsBuilder("RNSVGCircle", _mod1803.SVG_CIRCLE_PROPERTIES_CONFIG);
  const result1 = _mod1672.registerComponentPropsBuilder("RNSVGEllipse", _mod1803.SVG_ELLIPSE_PROPERTIES_CONFIG);
  const result2 = _mod1672.registerComponentPropsBuilder("RNSVGImage", _mod1803.SVG_IMAGE_PROPERTIES_CONFIG);
  const result3 = _mod1672.registerComponentPropsBuilder("RNSVGLine", _mod1803.SVG_LINE_PROPERTIES_CONFIG);
  const result4 = _mod1672.registerComponentPropsBuilder("RNSVGLinearGradient", _mod1803.SVG_LINEAR_GRADIENT_PROPERTIES_CONFIG);
  const result5 = _mod1672.registerComponentPropsBuilder("RNSVGRadialGradient", _mod1803.SVG_RADIAL_GRADIENT_PROPERTIES_CONFIG);
  const result6 = _mod1672.registerComponentPropsBuilder("RNSVGPath", _mod1803.SVG_PATH_PROPERTIES_CONFIG);
  const result7 = _mod1672.registerComponentPropsBuilder("RNSVGPattern", _mod1803.SVG_PATTERN_PROPERTIES_CONFIG);
  const obj9 = _mod1672;
  const compoundComponentName = _mod1672.getCompoundComponentName("RNSVGPath", "Polygon");
  const result8 = obj9.registerComponentPropsBuilder(compoundComponentName, _mod1803.SVG_POLYGON_PROPERTIES_CONFIG);
  const obj11 = _mod1672;
  const compoundComponentName1 = _mod1672.getCompoundComponentName("RNSVGPath", "Polyline");
  const result9 = obj11.registerComponentPropsBuilder(compoundComponentName1, _mod1803.SVG_POLYLINE_PROPERTIES_CONFIG);
  const result10 = _mod1672.registerComponentPropsBuilder("RNSVGRect", _mod1803.SVG_RECT_PROPERTIES_CONFIG);
  const result11 = _mod1672.registerComponentPropsBuilder("RNSVGText", _mod1803.SVG_TEXT_PROPERTIES_CONFIG);
  const result12 = _mod1672.registerComponentPropsBuilder(/^RNSVG/, _mod1803.SVG_COMMON_PROPERTIES_CONFIG);
}