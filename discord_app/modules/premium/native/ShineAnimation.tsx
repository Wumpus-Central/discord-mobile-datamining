// discord_app/modules/premium/native/ShineAnimation.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../_runtime/metro/00671__.js";
import _mod1661 from "../../../../_runtime/metro/01661__.js";
import timing_timing from "../../../design/animation/reanimated/timing/timing.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const _modDef1661 = _mod1661;

require = fn;
get_ActivityIndicator = fn(17);
({ View: closure_4, StyleSheet } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
let closure_7 = Object.freeze({ FLASH_TIME_PERCENT: 0.72, FLASH_DURATION_PERCENT: 0.08 });
const createStyles = fn(5299);
let obj = { container: { overflow: "hidden" }, shineContainer: null, shine: null, shineInner: null };
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj.shineContainer = {};
let size = { transform: null, width: 56, flex: 0, height: "300%", top: "-10%" };
let items = [{ rotate: "30deg" }];
size.transform = items;
obj.shine = size;
obj.shineInner = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL, flex: 1 };
let closure_8 = createStyles.createStyles(obj);
let closure_9 = {
  code: '(function ShineAnimationTsx1(){let[interpolate,progress]=this.__closure;const widthPercent=interpolate(progress.get(),[0,1],[20,160]);return{width:widthPercent+"%"};})',
};
let closure_10 = {
  code: "(function ShineAnimationTsx2(){let[workletShineAnimationConfigFlashTimePercent,workletShineAnimationConfigFlashDurationPercent,interpolateColor,progress,flashStartColor,flashEndColor]=this.__closure;const startTime=workletShineAnimationConfigFlashTimePercent;const duration=workletShineAnimationConfigFlashDurationPercent;return{backgroundColor:interpolateColor(progress.get(),[0,startTime,startTime,startTime+duration,1],[flashStartColor,flashStartColor,flashEndColor,flashEndColor,flashStartColor])};})",
};
let obj3 = {};
let obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL, flex: 1 };
size = fn(2);
let result = size.fileFinishedImporting("modules/premium/native/ShineAnimation.tsx");

export default noop.memo(function ShineAnimation(arg0) {
  _require = undefined;
  ({ image, style } = arg0);
  const tmp = closure_8();
  const sharedValue = require("../../../../_runtime/metro/01661__.js").useSharedValue(0);
  _require = sharedValue;
  items = [sharedValue];
  const effect = noop.useEffect(() => {
    const obj = _mod1661;
    const obj2 = _mod1661;
    const result = _undefined.set(
      obj.withDelay(400, obj2.withRepeat(timing_timing.withTiming(1, { duration: 1000 }), -1, false)),
    );
  }, items);
  let obj = require("../../../../_runtime/metro/01661__.js");
  let items1 = [closure_9, require("../../../../_runtime/metro/01661__.js").interpolate, sharedValue];
  _require = undefined;
  importDefault = undefined;
  [tmp6, tmp7, tmp8] = items1;
  class ShineAnimationTsx1 {
    constructor() {
      obj = { width: "" + closure_0(closure_1.get(), [0, 1], [20, 160]) + "%" };
      return obj;
    }
  }
  const items2 = [tmp7, tmp8];
  ShineAnimationTsx1.__closure = items2;
  ShineAnimationTsx1.__workletHash = 2390175696032;
  ShineAnimationTsx1.__initData = tmp6;
  const animatedStyle = require("../../../../_runtime/metro/01661__.js").useAnimatedStyle(ShineAnimationTsx1);
  let obj2 = require("../../../../_runtime/metro/01661__.js");
  const tmp11Result = _modDef671(nativeDefault.unsafe_rawColors.BRAND_360);
  const alphaResult = _modDef671(nativeDefault.unsafe_rawColors.BRAND_360).alpha(0.2);
  const hexResult = _modDef671(nativeDefault.unsafe_rawColors.BRAND_360).alpha(0.2).hex();
  const tmp13Result = _modDef671(nativeDefault.unsafe_rawColors.BRAND_360);
  const alphaResult1 = _modDef671(nativeDefault.unsafe_rawColors.BRAND_360).alpha(1);
  ({ FLASH_DURATION_PERCENT, FLASH_TIME_PERCENT } = closure_7);
  const hexResult1 = _modDef671(nativeDefault.unsafe_rawColors.BRAND_360).alpha(1).hex();
  const items3 = [
    closure_10,
    FLASH_TIME_PERCENT,
    FLASH_DURATION_PERCENT,
    require("../../../../_runtime/metro/01661__.js").interpolateColor,
    sharedValue,
    hexResult,
    hexResult1,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21] = items3;
  class ShineAnimationTsx2 {
    constructor() {
      obj = { backgroundColor: null };
      items = [0];
      items[1] = closure_0;
      items[2] = closure_0;
      items[3] = closure_0 + closure_1;
      items[4] = 1;
      items1 = [, , , ,];
      items1[0] = closure_4;
      items1[1] = closure_4;
      items1[2] = closure_5;
      items1[3] = closure_5;
      items1[4] = closure_4;
      obj.backgroundColor = closure_2(closure_3.get(), items, items1);
      return obj;
    }
  }
  const items4 = [tmp16, tmp17, tmp18, tmp19, tmp20, tmp21];
  ShineAnimationTsx2.__closure = items4;
  ShineAnimationTsx2.__workletHash = 8384889900743;
  ShineAnimationTsx2.__initData = tmp15;
  const animatedStyle1 = require("../../../../_runtime/metro/01661__.js").useAnimatedStyle(ShineAnimationTsx2);
  const obj3 = { style: null, children: null };
  const items5 = [tmp.container, style, animatedStyle1];
  obj3.style = items5;
  const obj4 = { style: tmp.shineContainer, children: null };
  const items6 = [c5(_modDef1661.View, { style: animatedStyle })];
  const obj5 = { style: tmp.shine, children: c5(c4, { style: tmp.shineInner }) };
  items6[1] = c5(c4, obj5);
  obj4.children = items6;
  const items7 = [closure_6(c4, obj4), c5(require("PremiumImage").PremiumImage, { image })];
  obj3.children = items7;
  return closure_6(_modDef1661.View, obj3);
});
