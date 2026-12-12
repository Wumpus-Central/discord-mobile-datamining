// discord_app/modules/conjure/projects/native/ConjureProjectListGradient.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import LinearGradientDefault from "../../../../../_runtime/05789_LinearGradient.js";
import inlineStyles from "../../../../../_runtime/08108_inlineStyles.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const inlineStylesDefault = inlineStyles;

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet: c3, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const start = { x: 0, y: 0.5 };
const end = { x: 1, y: 0.5 };
const conjureProjectListFalloff = "conjureProjectListFalloff";
const result = 2 * nativeDefault.space.PX_192;
const createStyles = fn(5244);
let closure_10 = createStyles.createStyles({
  gradient: { position: "absolute", top: 0, left: 0, right: 0, height: result },
});
let size = fn(2);
const result1 = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectListGradient.tsx");

export default noop.memo(function ConjureProjectListGradient() {
  const tmp = closure_10();
  const token = useToken.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_BLUE_START);
  const token1 = useToken.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_BLUE_END);
  const token2 = useToken.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  const obj4 = {
    style: tmp.gradient,
    pointerEvents: "none",
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const obj5 = { style: React3.absoluteFill, colors: null, start, end };
  items = [token, token1];
  obj5.colors = items;
  const items1 = [hasOwnProperty(LinearGradientDefault, obj5)];
  const obj6 = { style: React3.absoluteFill, viewBox: "0 0 1 1", preserveAspectRatio: "none", children: null };
  const obj7 = { children: null };
  const obj8 = {
    id: conjureProjectListFalloff,
    gradientUnits: "userSpaceOnUse",
    cx: 0.5,
    cy: 1,
    r: 1,
    fx: 0.5,
    fy: 1,
    children: null,
  };
  const items2 = [
    hasOwnProperty(inlineStyles.Stop, { offset: 0.6, stopColor: token2, stopOpacity: 1 }),
    hasOwnProperty(inlineStyles.Stop, { offset: 1, stopColor: token2, stopOpacity: 0 }),
  ];
  obj8.children = items2;
  obj7.children = timestampProducer(inlineStyles.RadialGradient, obj8);
  const items3 = [hasOwnProperty(inlineStyles.Defs, obj7)];
  const size = { width: 1, height: 1, fill: "url(#" + conjureProjectListFalloff + ")" };
  items3[1] = hasOwnProperty(inlineStyles.Rect, size);
  obj6.children = items3;
  items1[1] = timestampProducer(inlineStylesDefault, obj6);
  obj4.children = items1;
  return timestampProducer(React4, obj4);
});
