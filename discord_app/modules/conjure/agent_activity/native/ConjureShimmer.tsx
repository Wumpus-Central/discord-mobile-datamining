// discord_app/modules/conjure/agent_activity/native/ConjureShimmer.tsx
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import LinearGradientDefault from "../../../../../_runtime/05953_LinearGradient.js";
import _modDef7091 from "../../../../../_runtime/metro/07091__.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";

const require = globalThis.__r;
const _modDef1662 = _mod1662;

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const locations = [0, 0.4, 0.5, 0.6, 1];
const start = { x: 0, y: 0.5 };
const end = { x: 1, y: 0.5 };
const createStyles = fn(5398);
let closure_14 = createStyles.createStyles({
  root: { position: "relative" },
  band: { position: "absolute", top: 0, bottom: 0 },
  fill: { flex: 1 },
});
let closure_15 = {
  code: "(function ConjureShimmerTsx1(){let[bandWidth,progress,width]=this.__closure;return{transform:[{translateX:-bandWidth+progress.get()*(bandWidth+width)}]};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/agent_activity/native/ConjureShimmer.tsx");

export default function ConjureShimmer(epoch) {
  ({ renderFace, live, tint } = epoch);
  _require = tint;
  let num = epoch.epoch;
  if (num === undefined) {
    num = 0;
  }
  importDefault = undefined;
  live = undefined;
  let tmp = closure_14();
  items = [AccessibilityStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  let obj = require("initialize");
  const tmp2 = _require;
  const items1 = [AppStateStore];
  const stateFromStores1 = require("initialize").useStateFromStores(items1, () => "active" === state.getState(), []);
  let obj2 = require("initialize");
  [tmp7, c1] = live(noop.useState(0), 2);
  const tmp6 = live(noop.useState(0), 2);
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  dependencyMap = sharedValue;
  if (live) {
    live = stateFromStores1;
  }
  if (live) {
    live = !stateFromStores;
  }
  if (live) {
    live = tmp7 > 0;
  }
  const items2 = [live, num, sharedValue];
  const effect = noop.useEffect(() => {
    if (live) {
      const result = _undefined2.set(0);
      const obj2 = _mod1662;
      const obj4 = { duration: 2000, easing: _mod1662.Easing.linear };
      const result1 = _undefined2.set(obj2.withRepeat(timing_timing.withTiming(1, obj4), -1, false));
      const fn = () => c0(c2[8]).cancelAnimation(_undefined2);
    } else {
      _mod1662.cancelAnimation(_undefined2);
      const result2 = _undefined2.set(0);
    }
    return fn;
  }, items2);
  const items3 = [tint];
  let result = 4 * tmp7;
  const memo = noop.useMemo(() => {
    const obj = _modDef671(c0);
    const cssResult = obj.alpha(0).css();
    items = [cssResult, cssResult, , ,];
    const alphaResult = obj.alpha(0);
    items[2] = obj.alpha(1).css();
    items[3] = cssResult;
    items[4] = cssResult;
    return items;
  }, items3);
  let obj4 = require("../../../../../_runtime/metro/01662__.js");
  const items4 = [closure_15, result, sharedValue, tmp7];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp12, tmp13, tmp14, tmp15] = items4;
  class ConjureShimmerTsx1 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateX: null };
      tmp = -closure_0;
      obj1.translateX = tmp + closure_1.get() * (closure_0 + closure_2);
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items5 = [tmp13, tmp14, tmp15];
  ConjureShimmerTsx1.__closure = items5;
  ConjureShimmerTsx1.__workletHash = 6512928925171;
  ConjureShimmerTsx1.__initData = tmp12;
  const animatedStyle = tmp2(1662).useAnimatedStyle(ConjureShimmerTsx1);
  const obj5 = {
    style: tmp.root,
    onLayout: noop.useCallback((nativeEvent) => {
      closure_0 = Math.round(nativeEvent.nativeEvent.layout.width);
      _undefined((arg0) => {
        let tmp = closure_0;
        if (arg0 === closure_0) {
          tmp = arg0;
        }
        return tmp;
      });
    }, []),
    children: null,
  };
  const items6 = [renderFace()];
  let tmp19 = null;
  if (live) {
    const obj6 = {
      style: closure_5.absoluteFill,
      pointerEvents: "none",
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    const obj7 = { style: closure_5.absoluteFill, androidRenderingMode: "software", maskElement: null, children: null };
    const obj8 = { children: renderFace() };
    obj7.maskElement = closure_9(closure_6, obj8);
    const obj9 = { style: null, children: null };
    const items7 = [tmp.band, ,];
    const obj10 = { width: result };
    items7[1] = obj10;
    items7[2] = animatedStyle;
    obj9.style = items7;
    const obj11 = { style: tmp.fill, start, end, colors: memo, locations };
    obj9.children = closure_9(LinearGradientDefault, obj11);
    obj7.children = closure_9(_modDef1662.View, obj9);
    obj6.children = closure_9(_modDef7091, obj7);
    tmp19 = closure_9(closure_6, obj6);
  }
  items6[1] = tmp19;
  obj5.children = items6;
  return closure_10(closure_6, obj5);
}
