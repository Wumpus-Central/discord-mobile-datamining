// discord_app/modules/conjure/collaborators/native/ConjureActiveUsersFacepile.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import native from "../../../../design/void/native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";

const require = globalThis.__r;
const _modDef1662 = _mod1662;

require = fn;
function BouncingAvatar(index) {
  index = index.index;
  let num = 6;
  ({ user, guildId, cycleMs } = index);
  if (index % 2 === 0) {
    num = -6;
  }
  items = [
    closure_15,
    cycleMs,
    index,
    110,
    c8,
    _mod1662.interpolate,
    closure_9,
    closure_10,
    CLAMP,
    closure_11,
    closure_12,
    num,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  [tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14] = items;
  class ConjureActiveUsersFacepileTsx1 {
    constructor() {
      result = (closure_0.get() - closure_1 * closure_2 + closure_3) % closure_3;
      obj = { transform: null };
      obj1 = { translateY: closure_4(result, closure_5, closure_6, closure_7) };
      items = [, , ,];
      items[0] = obj1;
      obj6 = { scaleX: closure_4(result, closure_5, closure_8, closure_7) };
      items[1] = obj6;
      obj7 = { scaleY: closure_4(result, closure_5, closure_9, closure_7) };
      items[2] = obj7;
      obj8 = { rotate: null };
      items1 = [0, 0];
      items1[2] = closure_10;
      items1[3] = -0.35 * closure_10;
      items1[4] = -0.45 * closure_10;
      items1[5] = 0;
      obj8.rotate = "" + closure_4(result, closure_5, items1, closure_7) + "deg";
      items[3] = obj8;
      obj.transform = items;
      return obj;
    }
  }
  let items1 = [tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14];
  ConjureActiveUsersFacepileTsx1.__closure = items1;
  ConjureActiveUsersFacepileTsx1.__workletHash = 16707104616742;
  ConjureActiveUsersFacepileTsx1.__initData = tmp3;
  const animatedStyle = _mod1662.useAnimatedStyle(ConjureActiveUsersFacepileTsx1);
  let obj2 = { style: animatedStyle, children: null };
  obj2.children = timestampProducer(native.Avatar, { size: native.AvatarSizes.XSMALL, user, guildId, animate: false });
  return timestampProducer(_modDef1662.View, obj2);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
let c8 = 5600;
let closure_9 = [0, 112, 308, 504, 672, 840];
let closure_10 = [0, 0.5, -6, 0.5, -2.5, 0];
let closure_11 = [1, 1.09, 0.93, 1.07, 0.97, 1];
let closure_12 = [1, 0.89, 1.09, 0.92, 1.04, 1];
const CLAMP = fn(1662).Extrapolation.CLAMP;
const createStyles = fn(5398);
let obj2 = { facepile: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 }, more: null };
let obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.more = {
  alignItems: "center",
  justifyContent: "center",
  height: nativeDefault.space.PX_24,
  minWidth: nativeDefault.space.PX_24,
  paddingHorizontal: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
};
let closure_14 = createStyles.createStyles(obj2);
let closure_15 = {
  code: '(function ConjureActiveUsersFacepileTsx1(){let[cycleMs,index,STAGGER_MS,CYCLE_MS,interpolate,HOP_STOPS_MS,HOP_Y,CLAMP,HOP_SCALE_X,HOP_SCALE_Y,tilt]=this.__closure;const localMs=(cycleMs.get()-index*STAGGER_MS+CYCLE_MS)%CYCLE_MS;const translateY=interpolate(localMs,HOP_STOPS_MS,HOP_Y,CLAMP);const scaleX=interpolate(localMs,HOP_STOPS_MS,HOP_SCALE_X,CLAMP);const scaleY=interpolate(localMs,HOP_STOPS_MS,HOP_SCALE_Y,CLAMP);const rotate=interpolate(localMs,HOP_STOPS_MS,[0,0,tilt,tilt*-0.35,tilt*-0.45,0],CLAMP);return{transform:[{translateY:translateY},{scaleX:scaleX},{scaleY:scaleY},{rotate:rotate+"deg"}]};})',
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/collaborators/native/ConjureActiveUsersFacepile.tsx");

export default function ConjureActiveUsersFacepile(maxAvatars) {
  ({ guildId: require, animate } = maxAvatars);
  if (animate === undefined) {
    animate = true;
  }
  let num = maxAvatars.maxAvatars;
  if (num === undefined) {
    num = 3;
  }
  let sharedValue;
  animate = undefined;
  const tmp = closure_14();
  const arr = sharedValue(animate[7])(maxAvatars.projectId);
  items = [AccessibilityStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  let obj = require("initialize");
  sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  if (animate) {
    animate = arr.length > 0;
  }
  if (animate) {
    animate = !stateFromStores;
  }
  const items1 = [sharedValue, animate];
  const effect = noop.useEffect(() => {
    if (animate) {
      const obj2 = _mod1662;
      const obj3 = _mod1662;
      const obj5 = { duration, easing: _mod1662.Easing.linear };
      const result = sharedValue.set(
        obj2.withDelay(900, obj3.withRepeat(timing_timing.withTiming(duration, obj5), -1, false)),
      );
      const fn = () => guildId(animate[4]).cancelAnimation(sharedValue);
    } else {
      _mod1662.cancelAnimation(sharedValue);
      const result1 = sharedValue.set(0);
    }
    return fn;
  }, items1);
  if (0 === arr.length) {
    return null;
  } else {
    const _Math = Math;
    const bound = Math.max(1, num);
    let substr = arr;
    if (arr.length > bound) {
      substr = arr.slice(0, bound - 1);
    }
    const diff = arr.length - substr.length;
    let obj3 = {
      style: tmp.facepile,
      accessible: true,
      "aria-label": require("ListUtils").getListSummaryLabel(
        arr.map((item) => guildId(animate[11]).getName(item)),
        arr.length,
      ),
      children: null,
    };
    const items2 = [
      substr.map((user, index) =>
        timestampProducer(BouncingAvatar, { user, guildId, index, cycleMs: sharedValue }, user.id),
      ),
    ];
    let tmp10 = null;
    if (diff > 0) {
      let obj4 = { style: tmp.more, children: null };
      let obj5 = {
        lineClamp: 1,
        maxFontSizeMultiplier: 2,
        variant: "body-xs/semibold",
        color: "text-default",
        children: null,
      };
      const items3 = ["+", diff];
      obj5.children = items3;
      obj4.children = closure_7(require("Text/Text").Text, obj5);
      tmp10 = closure_6(View, obj4);
    }
    items2[1] = tmp10;
    obj3.children = items2;
    return closure_7(View, obj3);
  }
  let obj2 = require("../../../../../_runtime/metro/01662__.js");
}
