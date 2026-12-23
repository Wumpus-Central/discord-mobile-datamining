// discord_app/design/animation/reanimated/timing/timing.tsx
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import ReanimatedConstants from "../ReanimatedConstants.tsx";
import reanimated_AccessibilityPreferencesSharedValue from "../AccessibilityPreferencesSharedValue.native.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const items = [
  {
    code: "(function withTiming_timingTsx1(toValue,config,shouldAnimate='respect-motion-settings',callback){let[accessibilityPreferencesSharedValue,CONFIG_NEVER_ANIMATE_TIMING,REDUCE_MOTION_NEVER,REAwithTiming]=this.__closure;const reducedMotionEnabled=accessibilityPreferencesSharedValue.get().reduceMotion;const animate=shouldAnimate==='animate-always'||shouldAnimate==='respect-motion-settings'&&!reducedMotionEnabled;const configForRea=!animate?CONFIG_NEVER_ANIMATE_TIMING:shouldAnimate==='animate-always'?{...(config!==null&&config!==void 0?config:{}),reduceMotion:REDUCE_MOTION_NEVER}:config;return REAwithTiming(toValue,configForRea,callback);})",
  },
  reanimated_AccessibilityPreferencesSharedValue.accessibilityPreferencesSharedValue,
  ReanimatedConstants.CONFIG_NEVER_ANIMATE_TIMING,
  _mod1662.ReduceMotion.Never,
  _mod1662.withTiming,
];
let c0;
let c1;
let c2;
let c3;
[tmp2, tmp3, tmp4, tmp5, tmp6] = items;
function withTiming(c0, timingSlow, arg2) {
  let str = arg2;
  if (arg2 === undefined) {
    str = "respect-motion-settings";
  }
  if ("animate-always" === str) {
    let tmp5 = timingSlow;
    if (tmp2) {
      let obj = timingSlow;
      if (timingSlow == null) {
        obj = {};
      }
      const obj2 = {};
      const merged = Object.assign(obj);
      obj2.reduceMotion = reduceMotion;
      tmp5 = obj2;
    }
    let tmp3 = tmp5;
  } else {
    tmp3 = c1;
  }
  return _undefined(c0, tmp3, BadgeUnlockAnimationTsx5);
}
const items1 = [tmp3, tmp4, tmp5, tmp6];
withTiming.__closure = items1;
withTiming.__workletHash = 1978339490809;
withTiming.__initData = tmp2;
const result = size.fileFinishedImporting("design/animation/reanimated/timing/timing.tsx");

export { withTiming };
