// discord_app/modules/conjure/projects/native/ConjureProjectListGradient.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import LinearGradientDefault from "../../../../../_runtime/05952_LinearGradient.js";
import inlineStyles from "../../../../../_runtime/08276_inlineStyles.js";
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
const createStyles = fn(5398);
let closure_10 = createStyles.createStyles({
  gradient: { position: "absolute", top: 0, left: 0, right: 0, height: result },
});
let size = fn(2);
const result1 = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectListGradient.tsx");

export default noop.memo(function ConjureProjectListGradient(variant) {
  let str = variant.variant;
  if (str === undefined) {
    str = "default";
  }
  const tmp = closure_10();
  const token = useToken.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_BLUE_START);
  const token1 = useToken.useToken(nativeDefault.colors.EXPRESSIVE_GRADIENT_BLUE_END);
  const token2 = useToken.useToken(nativeDefault.colors.TOAST_CRITICAL_BACKGROUND);
  const token3 = useToken.useToken(nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL);
  const token4 = useToken.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  if ("work" === str) {
    items = [token2, token3];
    let items1 = items;
  } else {
    items1 = [token, token1];
  }
  const obj6 = {
    style: tmp.gradient,
    pointerEvents: "none",
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const items2 = [hasOwnProperty(LinearGradientDefault, { style: React3.absoluteFill, colors: items1, start, end })];
  const obj8 = { style: React3.absoluteFill, viewBox: "0 0 1 1", preserveAspectRatio: "none", children: null };
  const obj7 = { style: React3.absoluteFill, colors: items1, start, end };
  const obj9 = { children: null };
  const obj10 = {
    id: conjureProjectListFalloff,
    gradientUnits: "userSpaceOnUse",
    cx: 0.5,
    cy: 1,
    r: 1,
    fx: 0.5,
    fy: 1,
    children: null,
  };
  const items3 = [
    hasOwnProperty(inlineStyles.Stop, { offset: 0.6, stopColor: token4, stopOpacity: 1 }),
    hasOwnProperty(inlineStyles.Stop, { offset: 1, stopColor: token4, stopOpacity: 0 }),
  ];
  obj10.children = items3;
  obj9.children = timestampProducer(inlineStyles.RadialGradient, obj10);
  const items4 = [hasOwnProperty(inlineStyles.Defs, obj9)];
  const size = { width: 1, height: 1, fill: "url(#" + conjureProjectListFalloff + ")" };
  items4[1] = hasOwnProperty(inlineStyles.Rect, size);
  obj8.children = items4;
  items2[1] = timestampProducer(inlineStylesDefault, obj8);
  obj6.children = items2;
  return timestampProducer(React4, obj6);
});
