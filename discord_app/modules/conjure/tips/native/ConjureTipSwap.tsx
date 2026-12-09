// discord_app/modules/conjure/tips/native/ConjureTipSwap.tsx
import _mod1659 from "../../../../../_runtime/metro/01659__.js";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const _modDef1659 = _mod1659;

require = fn;
function TipFade(children) {
  _require = undefined;
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  _require = sharedValue;
  items = [sharedValue];
  const effect = noop.useEffect(() => {
    const obj2 = { duration: 260, easing: null };
    const Easing = _mod1659.Easing;
    obj2.easing = Easing.out(_mod1659.Easing.ease);
    const result = _undefined.set(timing_timing.withTiming(1, obj2));
    return () => c0(dependencyMap[2]).cancelAnimation(_undefined);
  }, items);
  const obj = require("../../../../../_runtime/metro/01659__.js");
  const items1 = [closure_6, sharedValue];
  _require = undefined;
  [tmp4, tmp5] = items1;
  class ConjureTipSwapTsx2 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items2 = [tmp5];
  ConjureTipSwapTsx2.__closure = items2;
  ConjureTipSwapTsx2.__workletHash = 3658078359029;
  ConjureTipSwapTsx2.__initData = tmp4;
  const style = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(ConjureTipSwapTsx2);
  return jsx(_modDef1659.View, { style, children: children.children });
}
const jsx = fn(21).jsx;
let closure_5 = {
  code: "(function ConjureTipSwapTsx1(){let[offset]=this.__closure;return{transform:[{translateY:offset.get()}]};})",
};
let closure_6 = { code: "(function ConjureTipSwapTsx2(){let[opacity]=this.__closure;return{opacity:opacity.get()};})" };
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/tips/native/ConjureTipSwap.tsx");

export default function ConjureTipSwap(presentation) {
  presentation = presentation.presentation;
  _require = undefined;
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(10);
  _require = sharedValue;
  items = [sharedValue];
  const effect = noop.useEffect(() => {
    const obj2 = { duration: 240, easing: null };
    const Easing = _mod1659.Easing;
    obj2.easing = Easing.out(_mod1659.Easing.ease);
    const result = _undefined.set(timing_timing.withTiming(0, obj2));
    return () => c0(dependencyMap[2]).cancelAnimation(_undefined);
  }, items);
  let obj = require("../../../../../_runtime/metro/01659__.js");
  const items1 = [closure_5, sharedValue];
  _require = undefined;
  [tmp4, tmp5] = items1;
  class ConjureTipSwapTsx1 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateY: closure_0.get() };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items2 = [tmp5];
  ConjureTipSwapTsx1.__closure = items2;
  ConjureTipSwapTsx1.__workletHash = 9975598309254;
  ConjureTipSwapTsx1.__initData = tmp4;
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(ConjureTipSwapTsx1);
  const obj3 = { style: animatedStyle, children: null };
  let obj2 = require("../../../../../_runtime/metro/01659__.js");
  obj3.children = <TipFade key={presentation}>{presentation.render(presentation)}</TipFade>;
  return jsx(_modDef1659.View, { style: animatedStyle, children: null });
}
