// discord_app/design/animation/reanimated/spring/spring.tsx
import _mod1661 from "../../../../../_runtime/metro/01661__.js";
import ReanimatedConstants from "../ReanimatedConstants.tsx";
import reanimated_AccessibilityPreferencesSharedValue from "../AccessibilityPreferencesSharedValue.native.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const items = [
  {
    code: "(function withSpring_springTsx1(toValue,config,shouldAnimate='respect-motion-settings',callback){let[accessibilityPreferencesSharedValue,CONFIG_NEVER_ANIMATE,REDUCE_MOTION_NEVER,REAwithSpring]=this.__closure;const reducedMotionEnabled=accessibilityPreferencesSharedValue.get().reduceMotion;const animate=shouldAnimate==='animate-always'||shouldAnimate==='respect-motion-settings'&&!reducedMotionEnabled;const configForRea=!animate?CONFIG_NEVER_ANIMATE:shouldAnimate==='animate-always'?{...(config!==null&&config!==void 0?config:{}),reduceMotion:REDUCE_MOTION_NEVER}:config;return REAwithSpring(toValue,configForRea,callback);})",
  },
  reanimated_AccessibilityPreferencesSharedValue.accessibilityPreferencesSharedValue,
  ReanimatedConstants.CONFIG_NEVER_ANIMATE,
  _mod1661.ReduceMotion.Never,
  _mod1661.withSpring,
];
let c0;
let c1;
let c2;
let c3;
[tmp2, tmp3, tmp4, tmp5, tmp6] = items;
function withSpring(_undefined2, Reanimated3DefaultSpringConfig, arg2) {
  let str = arg2;
  if (arg2 === undefined) {
    str = "respect-motion-settings";
  }
  if ("animate-always" === str) {
    let tmp5 = Reanimated3DefaultSpringConfig;
    if (tmp2) {
      let obj = Reanimated3DefaultSpringConfig;
      if (Reanimated3DefaultSpringConfig == null) {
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
  return _undefined(_undefined2, tmp3, BalanceCounterTsx1);
}
const items1 = [tmp3, tmp4, tmp5, tmp6];
withSpring.__closure = items1;
withSpring.__workletHash = 16491982985593;
withSpring.__initData = tmp2;
const result = size.fileFinishedImporting("design/animation/reanimated/spring/spring.tsx");

export { withSpring };
