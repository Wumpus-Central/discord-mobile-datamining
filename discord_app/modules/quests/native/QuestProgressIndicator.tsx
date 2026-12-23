// discord_app/modules/quests/native/QuestProgressIndicator.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import timing_timing from "../../../design/animation/reanimated/timing/timing.tsx";
import inlineStyles from "../../../../_runtime/08274_inlineStyles.js";
import noop_mod from "../../../../_runtime/metro/00019__.js";
import get_ActivityIndicator from "../../../../_runtime/metro/00017__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import jsxProd from "../../../../_runtime/react/00021_jsxProd.js";
import 01662__ from "../../../../_runtime/metro/01662__.js";
import createStyles from "../../../design/components/Styles/native/createStyles.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

let noop = noop_mod;
({ useMemo: c3, useEffect: closure_4, useRef: hasOwnProperty } = noop);
let noop = noop_mod;
({ StyleSheet: metroImportDefault, View: closure_8 } = get_ActivityIndicator);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const dependencyMap = ["#666777", "#535564"];
let c13 = "#30C77399";
let closure_14 = module_1662.createAnimatedComponent(inlineStyles.Circle);
const QUEST_PROGRESS_DIAMETER_BY_SIZE = { "x-sm": 40, sm: 64, md: 72, "md-lg": 100, lg: 128 };
let closure_16 = createStyles.createStyles((arg0) => {
  const obj = { wrapper: { position: "relative" }, container: { position: "relative", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1 }, completionGlow: { shadowOffset: { width: 0, height: 0 }, shadowRadius: 20, shadowOpacity: 0, elevation: 4, shadowColor: v30C77399 }, androidCompletionGlow: null, canvas: null, imageContainer: null, progressPath: null, confetti: null };
  const obj3 = {};
  const merged = Object.assign(absoluteFillObject.absoluteFillObject);
  obj3.borderRadius = nativeDefault.radii.round;
  items = [{ offsetX: 0, offsetY: 0, blurRadius: 40, color: v30C77399 }];
  obj3.boxShadow = items;
  obj3.backgroundColor = "#00A65E4D";
  obj.androidCompletionGlow = obj3;
  const obj5 = { transform: null };
  const items1 = [{ rotate: "-90deg" }];
  obj5.transform = items1;
  obj.canvas = obj5;
  const size = { position: "absolute", height: 0.78 * arg0, width: 0.78 * arg0, borderRadius: nativeDefault.radii.round, overflow: "hidden" };
  obj.imageContainer = size;
  obj.progressPath = { color: nativeDefault.colors.STATUS_POSITIVE };
  obj.confetti = { position: "absolute", pointerEvents: "none" };
  return obj;
});
let closure_17 = { code: "(function QuestProgressIndicatorTsx1(){let[glowOpacity]=this.__closure;return{shadowOpacity:glowOpacity.get()};})" };
let closure_18 = { code: "(function QuestProgressIndicatorTsx2(){let[glowOpacity]=this.__closure;return{opacity:glowOpacity.get()};})" };
let closure_19 = { code: "(function QuestProgressIndicatorTsx3(){let[circumference,animatedProgress]=this.__closure;return{strokeDashoffset:circumference-circumference*animatedProgress.get()};})" };
let closure_20 = { code: "(function QuestProgressIndicatorTsx4(){let[inactiveOpacity]=this.__closure;return{opacity:1-inactiveOpacity.get()};})" };
let result = size.fileFinishedImporting("modules/quests/native/QuestProgressIndicator.tsx");

export default noop.memo(function QuestProgressIndicator(loading) {
  ({ quest, size, progress } = loading);
  _require = progress;
  let flag = loading.loading;
  if (flag === undefined) {
    flag = false;
  }
  importDefault = flag;
  let flag2 = loading.hasConfetti;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ onPress, accessibilityLabel, customRingWidth } = loading);
  let stateFromStores;
  closure_3 = undefined;
  let scale;
  let confetti;
  let sharedValue;
  let sharedValue1;
  closure_8 = undefined;
  let sharedValue2;
  let ref;
  ({ withAnimation, paused } = loading);
  let obj = require("initialize");
  items = [sharedValue2];
  stateFromStores = obj.useStateFromStores(items, () => sharedValue2.useReducedMotion);
  if (customRingWidth == null) {
    customRingWidth = { "x-sm": 3, sm: 3, md: 3, "md-lg": 4, lg: 6 }[size];
  }
  closure_3 = tmp4;
  const tmp5 = { "x-sm": 1.6, sm: 1, md: 1.4, "md-lg": 1.5, lg: 1.6 }[size];
  scale = tmp5;
  let result = tmp4 / 2;
  let result1 = customRingWidth / 2;
  const result2 = 2 * Math.PI;
  const tmp9 = closure_16(obj[size]);
  confetti = tmp9;
  sharedValue = require("../../../../_runtime/metro/01662__.js").useSharedValue(progress);
  const tmpResult = require("../../../../_runtime/metro/01662__.js");
  let num = 0;
  if (flag) {
    num = 0.7;
  }
  sharedValue1 = require("../../../../_runtime/metro/01662__.js").useSharedValue(num);
  const userStatus = quest.userStatus;
  let completedAt;
  if (userStatus != null) {
    completedAt = userStatus.completedAt;
  }
  closure_8 = tmp13;
  const tmpResult9 = require("../../../../_runtime/metro/01662__.js");
  let num2 = 0;
  if (null != completedAt) {
    num2 = 0;
    if (!stateFromStores) {
      num2 = 1;
    }
  }
  sharedValue2 = require("../../../../_runtime/metro/01662__.js").useSharedValue(num2);
  const tmpResult10 = require("../../../../_runtime/metro/01662__.js");
  const items1 = [closure_17, sharedValue2];
  _require = undefined;
  [tmp15, tmp16] = items1;
  class QuestProgressIndicatorTsx1 {
    constructor() {
      obj = { shadowOpacity: closure_0.get() };
      return obj;
    }
  }
  const items2 = [tmp16];
  QuestProgressIndicatorTsx1.__closure = items2;
  QuestProgressIndicatorTsx1.__workletHash = 3121805679544;
  QuestProgressIndicatorTsx1.__initData = tmp15;
  const animatedStyle = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(QuestProgressIndicatorTsx1);
  const tmpResult11 = require("../../../../_runtime/metro/01662__.js");
  const items3 = [closure_18, sharedValue2];
  _require = undefined;
  [tmp18, tmp19] = items3;
  const diff = result - result1;
  const result3 = result2 * diff;
  class QuestProgressIndicatorTsx2 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items4 = [tmp19];
  QuestProgressIndicatorTsx2.__closure = items4;
  QuestProgressIndicatorTsx2.__workletHash = 9525209165725;
  QuestProgressIndicatorTsx2.__initData = tmp18;
  const animatedStyle1 = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(QuestProgressIndicatorTsx2);
  const tmpResult12 = require("../../../../_runtime/metro/01662__.js");
  const items5 = [closure_19, result3, sharedValue];
  _require = undefined;
  importDefault = undefined;
  [tmp23, tmp24, tmp25] = items5;
  class QuestProgressIndicatorTsx3 {
    constructor() {
      obj = { strokeDashoffset: closure_0 - closure_0 * closure_1.get() };
      return obj;
    }
  }
  const items6 = [tmp24, tmp25];
  QuestProgressIndicatorTsx3.__closure = items6;
  QuestProgressIndicatorTsx3.__workletHash = 1132687459350;
  QuestProgressIndicatorTsx3.__initData = tmp23;
  const animatedProps = require("../../../../_runtime/metro/01662__.js").useAnimatedProps(QuestProgressIndicatorTsx3);
  const tmpResult13 = require("../../../../_runtime/metro/01662__.js");
  const items7 = [closure_20, sharedValue1];
  _require = undefined;
  [tmp27, tmp28] = items7;
  class QuestProgressIndicatorTsx4 {
    constructor() {
      obj = { opacity: 1 - closure_0.get() };
      return obj;
    }
  }
  const items8 = [tmp28];
  QuestProgressIndicatorTsx4.__closure = items8;
  QuestProgressIndicatorTsx4.__workletHash = 8680086150119;
  QuestProgressIndicatorTsx4.__initData = tmp27;
  const items9 = [sharedValue, progress, stateFromStores];
  const animatedStyle2 = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(QuestProgressIndicatorTsx4);
  scale(() => {
    let num = 500;
    if (stateFromStores) {
      num = 0;
    }
    const result = sharedValue.set(timing_timing.withTiming(c0, { duration: num }));
    return () => {
      c0(stateFromStores[4]).cancelAnimation(sharedValue);
    };
  }, items9);
  const items10 = [sharedValue1, flag];
  scale(() => {
    let num = 0;
    if (c1) {
      num = 0.7;
    }
    const result = sharedValue1.set(timing_timing.withTiming(num, { duration: 500 }));
    return () => {
      c0(stateFromStores[4]).cancelAnimation(sharedValue1);
    };
  }, items10);
  const tmp32 = confetti(null);
  ref = tmp32;
  const items11 = [tmp9.confetti, tmp5, obj[size]];
  const items12 = [null != completedAt, sharedValue2, stateFromStores];
  const tmpResult14 = require("../../../../_runtime/metro/01662__.js");
  scale(() => {
    if (!stateFromStores) {
      if (closure_8) {
        const result = sharedValue2.set(timing_timing.withTiming(1, { duration: 500 }));
        const current = ref.current;
        if (current != null) {
          current.play();
        }
      }
    }
    const result1 = sharedValue2.set(0);
    const current2 = ref.current;
    if (current2 != null) {
      current2.reset();
    }
  }, items12);
  if (null == onPress) {
    let PressableOpacity = sharedValue.Fragment;
  } else {
    PressableOpacity = tmp(tmp2[10]).PressableOpacity;
  }
  const rounded = Math.round(100 * progress);
  if (null == onPress) {
    let obj2 = {};
  } else {
    obj2 = { onPress };
  }
  const obj3 = {};
  let merged = Object.assign(obj2);
  const items13 = [tmp9.wrapper, ];
  const tmp33 = closure_3(() => {
    const obj = {};
    const merged = Object.assign(confetti.confetti);
    obj.width = height;
    obj.height = height;
    items = [{ scale }];
    obj.transform = items;
    return obj;
  }, items11);
  let tmp41 = null;
  if (tmpResult15.isIOS()) {
    const items14 = [tmp9.completionGlow, animatedStyle];
    tmp41 = items14;
  }
  const obj4 = { style: items13, accessible: true, accessibilityRole: "progressbar", accessibilityLabel: null, accessibilityValue: null, children: null };
  items13[1] = tmp41;
  let formatToPlainStringResult = accessibilityLabel;
  if (accessibilityLabel == null) {
    const intl = tmp(tmp2[12]).intl;
    const obj5 = { percent: rounded };
    formatToPlainStringResult = intl.formatToPlainString(tmp(tmp2[12]).t.Gj8Jqn, obj5);
  }
  obj4.accessibilityLabel = formatToPlainStringResult;
  obj4.accessibilityValue = { min: 0, max: 100, now: rounded };
  tmpResult15 = require("PlatformUtils");
  let tmp37Result = null;
  if (tmpResult16.isAndroid()) {
    const obj6 = { pointerEvents: "none", style: null };
    const items15 = [tmp9.androidCompletionGlow, animatedStyle1];
    obj6.style = items15;
    tmp37Result = tmp37(tmp40(tmp2[4]).View, obj6);
  }
  const items16 = [tmp37Result, ];
  const obj7 = { style: null, children: null };
  const items17 = [tmp9.container, animatedStyle2];
  obj7.style = items17;
  const size1 = { height: tmp4, width: tmp4, style: tmp9.canvas, children: null };
  const obj8 = { children: null };
  const obj9 = { id: "underlayGradient", x1: "0", y1: "0.5", x2: "1", y2: "0.5", children: null };
  const items18 = [ref(require("inlineStyles").Stop, { offset: "0", stopColor: 19 }), ref(require("inlineStyles").Stop, { offset: "1", stopColor: 17 })];
  obj9.children = items18;
  obj8.children = closure_11(require("inlineStyles").LinearGradient, obj9);
  const items19 = [ref(require("inlineStyles").Defs, obj8), ref(require("inlineStyles").Circle, { cx: obj[size] / 2, cy: obj[size] / 2, r: diff, fill: "none", stroke: "url(#underlayGradient)", strokeWidth: customRingWidth }), ref(closure_14, { cx: obj[size] / 2, cy: obj[size] / 2, r: diff, fill: "none", stroke: tmp9.progressPath.color, strokeWidth: customRingWidth, strokeDasharray: result3, strokeLinecap: "round", animatedProps })];
  size1.children = items19;
  const items20 = [closure_11(require("inlineStyles").Svg, size1), , ];
  let tmp37Result2 = null;
  if (flag2) {
    const obj14 = { ref: tmp32, style: tmp33, source: tmp(tmp2[14]), autoPlay: false, loop: false };
    tmp37Result2 = tmp37(tmp40(tmp2[13]), obj14);
    const tmp40Result = tmp40(tmp2[13]);
  }
  items20[1] = tmp37Result2;
  const obj15 = { style: tmp9.imageContainer, children: null };
  const size2 = { quest, height: 0.78 * tmp4, width: 0.78 * tmp4, withAnimation, paused, accessibilityLabelPrefix: accessibilityLabel };
  obj15.children = ref(require("QuestRewardTile"), size2);
  items20[2] = ref(closure_8, obj15);
  obj7.children = items20;
  items16[1] = closure_11(require("../../../../_runtime/metro/01662__.js").View, obj7);
  obj4.children = items16;
  obj3.children = closure_11(require("../../../../_runtime/metro/01662__.js").View, obj4);
  return ref(PressableOpacity, obj3);
});
export const COMPLETION_GLOW_SHADOW_RADIUS = 20;
export const COMPLETION_GLOW_CLEARANCE = 40;
export { QUEST_PROGRESS_DIAMETER_BY_SIZE };