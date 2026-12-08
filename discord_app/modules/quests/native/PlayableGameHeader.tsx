// discord_app/modules/quests/native/PlayableGameHeader.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1658 from "../../../../_runtime/metro/01658__.js";
import spring_spring from "../../../design/animation/reanimated/spring/spring.tsx";
import timing_timing from "../../../design/animation/reanimated/timing/timing.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ PixelRatio: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const orbAmount = fn(6055).PLAYABLE_REWARD_ORB_QUANTITY;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
let c10 = 1.25;
const TextVariantsFlat = fn(5712).TextVariantsFlat;
const lineHeight = TextVariantsFlat.find((name) => "body-sm/medium" === name.name).lineHeight;
const PX_16 = nativeDefault.space.PX_16;
let closure_13 = { damping: 20, stiffness: 240, mass: 1 };
const createStyles = fn(5189);
let obj2 = {
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: nativeDefault.space.PX_12,
    gap: nativeDefault.space.PX_12,
    paddingTop: nativeDefault.space.PX_8,
  },
  info: null,
  titleGroup: null,
  productNameLayer: null,
  textShadow: null,
  subtitle: null,
};
let obj3 = {
  height: 56,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  paddingHorizontal: nativeDefault.space.PX_12,
  gap: nativeDefault.space.PX_12,
  paddingTop: nativeDefault.space.PX_8,
};
obj2.info = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, flex: 1, minWidth: 0 };
obj2.titleGroup = { flex: 1, minWidth: 0 };
obj2.productNameLayer = { position: "absolute", inset: 0 };
let obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, flex: 1, minWidth: 0 };
obj2.textShadow = {
  margin: -14,
  padding: 14,
  textShadowColor: nativeDefault.colors.BLACK,
  textShadowOffset: { width: 0, height: 0 },
  textShadowRadius: 14,
};
obj2.subtitle = { opacity: 0.8 };
let closure_14 = createStyles.createStyles(obj2);
let closure_15 = {
  code: "(function PlayableGameHeaderTsx1(){let[titlePosition,orbsHeight]=this.__closure;return{transform:[{translateY:(1-titlePosition.get())*orbsHeight.get()/2}]};})",
};
let closure_16 = {
  code: "(function PlayableGameHeaderTsx2(){let[titleCrossFade]=this.__closure;return{opacity:1-titleCrossFade.get()};})",
};
let closure_17 = {
  code: "(function PlayableGameHeaderTsx3(){let[titleCrossFade]=this.__closure;return{opacity:titleCrossFade.get()};})",
};
let closure_18 = {
  code: "(function PlayableGameHeaderTsx4(){let[orbsProgress,ORBS_TRANSLATE_Y]=this.__closure;return{opacity:orbsProgress.get(),transform:[{translateY:(1-orbsProgress.get())*ORBS_TRANSLATE_Y}]};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/PlayableGameHeader.tsx");

export default function PlayableGameHeader(playable) {
  playable = playable.playable;
  ({ onClose, timerRef, onTimerLayout } = playable);
  const tmp = closure_14();
  const tmp4 = require("usePlayableRewardProgress")(playable.id, playable.rewardTimerSeconds);
  const isClaimed = tmp4.isClaimed;
  _require = isClaimed;
  sharedValue = undefined;
  let sharedValue1;
  let sharedValue2;
  let sharedValue3;
  items = [AccessibilityStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  importDefault = stateFromStores;
  let obj = require("initialize");
  let num = 0;
  if (isClaimed) {
    num = 1;
  }
  sharedValue = require("../../../../_runtime/metro/01658__.js").useSharedValue(num);
  let obj2 = require("../../../../_runtime/metro/01658__.js");
  let num2 = 0;
  if (isClaimed) {
    num2 = 1;
  }
  sharedValue1 = require("../../../../_runtime/metro/01658__.js").useSharedValue(num2);
  const tmp5Result = require("../../../../_runtime/metro/01658__.js");
  let num3 = 0;
  if (isClaimed) {
    num3 = 1;
  }
  sharedValue2 = require("../../../../_runtime/metro/01658__.js").useSharedValue(num3);
  const tmp5Result7 = require("../../../../_runtime/metro/01658__.js");
  sharedValue3 = require("../../../../_runtime/metro/01658__.js").useSharedValue(
    lineHeight * Math.min(sharedValue2.getFontScale(), maxFontSizeMultiplier),
  );
  const items1 = [isClaimed, stateFromStores, sharedValue, sharedValue1, sharedValue2];
  const effect = sharedValue1.useEffect(() => {
    if (c0) {
      if (!c1) {
        const result = sharedValue.set(spring_spring.withSpring(1, closure_13));
        const result1 = sharedValue1.set(timing_timing.withTiming(1, { duration: 180 }));
        const obj3 = _mod1658;
        const obj5 = { duration: 280, easing: null };
        const Easing = _mod1658.Easing;
        obj5.easing = Easing.out(_mod1658.Easing.cubic);
        const result2 = sharedValue2.set(obj3.withDelay(100, timing_timing.withTiming(1, obj5)));
      }
    }
    let num3 = 0;
    if (c0) {
      num3 = 1;
    }
    const result3 = sharedValue.set(num3);
    const result4 = sharedValue1.set(num3);
    const result5 = sharedValue2.set(num3);
  }, items1);
  const obj6 = sharedValue1;
  const tmp5Result8 = require("../../../../_runtime/metro/01658__.js");
  const items2 = [closure_15, sharedValue, sharedValue3];
  _require = undefined;
  importDefault = undefined;
  [tmp13, tmp14, tmp15] = items2;
  class PlayableGameHeaderTsx1 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateY: null };
      diff = 1 - closure_0.get();
      obj1.translateY = (diff * closure_1.get()) / 2;
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items3 = [tmp14, tmp15];
  PlayableGameHeaderTsx1.__closure = items3;
  PlayableGameHeaderTsx1.__workletHash = 15030308431828;
  PlayableGameHeaderTsx1.__initData = tmp13;
  const animatedStyle = require("../../../../_runtime/metro/01658__.js").useAnimatedStyle(PlayableGameHeaderTsx1);
  const tmp5Result9 = require("../../../../_runtime/metro/01658__.js");
  const items4 = [closure_16, sharedValue1];
  _require = undefined;
  [tmp17, tmp18] = items4;
  class PlayableGameHeaderTsx2 {
    constructor() {
      obj = { opacity: 1 - closure_0.get() };
      return obj;
    }
  }
  const items5 = [tmp18];
  PlayableGameHeaderTsx2.__closure = items5;
  PlayableGameHeaderTsx2.__workletHash = 3813929649092;
  PlayableGameHeaderTsx2.__initData = tmp17;
  const animatedStyle1 = require("../../../../_runtime/metro/01658__.js").useAnimatedStyle(PlayableGameHeaderTsx2);
  const tmp5Result10 = require("../../../../_runtime/metro/01658__.js");
  const items6 = [closure_17, sharedValue1];
  _require = undefined;
  [tmp20, tmp21] = items6;
  class PlayableGameHeaderTsx3 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items7 = [tmp21];
  PlayableGameHeaderTsx3.__closure = items7;
  PlayableGameHeaderTsx3.__workletHash = 668716543321;
  PlayableGameHeaderTsx3.__initData = tmp20;
  const animatedStyle2 = require("../../../../_runtime/metro/01658__.js").useAnimatedStyle(PlayableGameHeaderTsx3);
  const tmp5Result11 = require("../../../../_runtime/metro/01658__.js");
  const items8 = [closure_18, sharedValue2, PX_16];
  _require = undefined;
  importDefault = undefined;
  [tmp23, tmp24, tmp25] = items8;
  class PlayableGameHeaderTsx4 {
    constructor() {
      obj = { opacity: closure_0.get(), transform: null };
      obj1 = { translateY: (1 - closure_0.get()) * closure_1 };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items9 = [tmp24, tmp25];
  PlayableGameHeaderTsx4.__closure = items9;
  PlayableGameHeaderTsx4.__workletHash = 9012048609938;
  PlayableGameHeaderTsx4.__initData = tmp23;
  const items10 = [sharedValue3];
  const animatedStyle3 = require("../../../../_runtime/metro/01658__.js").useAnimatedStyle(PlayableGameHeaderTsx4);
  let obj3 = { style: tmp.header, children: null };
  let obj4 = { style: tmp.info, children: null };
  let obj5 = { ref: timerRef, onLayout: onTimerLayout, collapsable: false, children: null };
  const callback = obj6.useCallback((nativeEvent) => sharedValue3.set(nativeEvent.nativeEvent.layout.height), items10);
  obj5.children = closure_8(require("BountiesModalTimer"), {
    isCompleted: isClaimed,
    totalSeconds: playable.rewardTimerSeconds,
    remainingSeconds: tmp4.remainingSeconds,
  });
  const items11 = [closure_8(sharedValue3, obj5)];
  const obj8 = { style: tmp.titleGroup, children: null };
  const obj9 = { style: animatedStyle, children: null };
  const obj10 = {
    style: null,
    accessibilityElementsHidden: isClaimed,
    importantForAccessibility: null,
    children: null,
  };
  const items12 = [tmp.productNameLayer, animatedStyle1];
  obj10.style = items12;
  let str = "auto";
  if (isClaimed) {
    str = "no-hide-descendants";
  }
  obj10.importantForAccessibility = str;
  obj10.children = closure_8(require("Text/Text").Text, {
    variant: "body-md/semibold",
    color: "text-strong",
    lineClamp: 1,
    maxFontSizeMultiplier,
    style: tmp.textShadow,
    children: playable.productName,
  });
  const items13 = [closure_8(require("../../../../_runtime/metro/01658__.js").View, obj10)];
  const obj12 = {
    style: animatedStyle2,
    accessibilityElementsHidden: !isClaimed,
    importantForAccessibility: null,
    children: null,
  };
  let str2 = "no-hide-descendants";
  let str3 = "no-hide-descendants";
  if (isClaimed) {
    str3 = "auto";
  }
  obj12.importantForAccessibility = str3;
  const obj13 = {
    variant: "body-md/semibold",
    color: "text-strong",
    lineClamp: 1,
    maxFontSizeMultiplier,
    style: tmp.textShadow,
    children: null,
  };
  const intl = tmp5(tmp3[15]).intl;
  obj13.children = intl.string(require("PlayableReward.messages.js")["08Kgg0"]);
  obj12.children = closure_8(require("Text/Text").Text, obj13);
  items13[1] = closure_8(require("../../../../_runtime/metro/01658__.js").View, obj12);
  obj9.children = items13;
  const items14 = [closure_9(require("../../../../_runtime/metro/01658__.js").View, obj9)];
  const obj14 = {
    style: animatedStyle3,
    onLayout: callback,
    accessibilityElementsHidden: !isClaimed,
    importantForAccessibility: null,
    children: null,
  };
  if (isClaimed) {
    str2 = "auto";
  }
  obj14.importantForAccessibility = str2;
  const obj15 = {
    variant: "body-sm/medium",
    color: "text-strong",
    lineClamp: 1,
    maxFontSizeMultiplier,
    style: null,
    children: null,
  };
  const items15 = [,];
  ({ textShadow: arr16[0], subtitle: arr16[1] } = tmp);
  obj15.style = items15;
  const intl2 = tmp5(tmp3[15]).intl;
  obj15.children = intl2.formatToPlainString(require("PlayableReward.messages.js").Hshnic, { orbAmount });
  obj14.children = closure_8(require("Text/Text").Text, obj15);
  items14[1] = closure_8(require("../../../../_runtime/metro/01658__.js").View, obj14);
  obj8.children = items14;
  items11[1] = closure_9(sharedValue3, obj8);
  obj4.children = items11;
  const items16 = [closure_9(sharedValue3, obj4)];
  const obj17 = { size: "sm", variant: "secondary-overlay", icon: null, accessibilityLabel: null, onPress: null };
  const obj11 = {
    variant: "body-md/semibold",
    color: "text-strong",
    lineClamp: 1,
    maxFontSizeMultiplier,
    style: tmp.textShadow,
    children: playable.productName,
  };
  const obj16 = { orbAmount };
  const obj7 = {
    isCompleted: isClaimed,
    totalSeconds: playable.rewardTimerSeconds,
    remainingSeconds: tmp4.remainingSeconds,
  };
  const tmp5Result12 = require("../../../../_runtime/metro/01658__.js");
  obj17.icon = closure_8(require("XSmallIcon").XSmallIcon, {
    size: "sm",
    color: require("native").colors.CONTROL_OVERLAY_SECONDARY_TEXT_DEFAULT,
  });
  const intl3 = tmp5(tmp3[15]).intl;
  obj17.accessibilityLabel = intl3.string(require("util").t.cpT0Cq);
  obj17.onPress = onClose;
  items16[1] = closure_8(require("IconButton").IconButton, obj17);
  obj3.children = items16;
  return closure_9(sharedValue3, obj3);
}
export const PLAYABLE_HEADER_HEIGHT = 56;
