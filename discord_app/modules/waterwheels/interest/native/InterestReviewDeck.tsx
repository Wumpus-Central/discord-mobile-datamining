// discord_app/modules/waterwheels/interest/native/InterestReviewDeck.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1710 from "../../../../../_runtime/metro/01710__.js";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import timingPresets from "../../../../design/animation/reanimated/timing/timingPresets.tsx";
import LegacyBaseButton from "../../../../../_runtime/06926_LegacyBaseButton.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
get_ActivityIndicator = fn(17);
({ View: closure_4, StyleSheet } = get_ActivityIndicator);
const MAX_SELECTIONS = fn(18270).MAX_SELECTIONS;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5154);
const obj2 = { root: null, deck: null, footer: null, button: null };
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj2.root = {};
const rect = { position: "absolute", left: 0, right: 0, bottom: 0, gap: nativeDefault.space.PX_24 };
obj2.deck = rect;
obj2.footer = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  paddingHorizontal: nativeDefault.space.PX_16,
};
let obj3 = {};
let obj4 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  paddingHorizontal: nativeDefault.space.PX_16,
};
obj2.button = { minWidth: nativeDefault.space.PX_96 + nativeDefault.space.PX_16 };
let closure_8 = createStyles.createStyles(obj2);
let closure_9 = {
  code: "(function InterestReviewDeckTsx1(){let[progress,tokens]=this.__closure;return{opacity:progress.get(),transform:[{translateY:(1-progress.get())*tokens.space.PX_32}]};})",
};
let closure_10 = {
  code: "(function InterestReviewDeckTsx2(event){let[DECK_SWIPE_DISMISS_DISTANCE,scheduleOnRN,onDismiss]=this.__closure;if(event.translationY>DECK_SWIPE_DISMISS_DISTANCE){scheduleOnRN(onDismiss);}})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestReviewDeck.tsx");

export default function InterestReviewDeck(onDismiss) {
  ({ games, reduceMotion } = onDismiss);
  _require = reduceMotion;
  onDismiss = onDismiss.onDismiss;
  importDefault = onDismiss;
  let sharedValue;
  ({ safeAreaBottom, canContinue, onRemove, onNext } = onDismiss);
  const tmp = closure_8();
  let num = 0;
  if (reduceMotion) {
    num = 1;
  }
  sharedValue = require("../../../../../_runtime/metro/01657__.js").useSharedValue(num);
  items = [sharedValue, reduceMotion];
  const effect = noop.useEffect(() => {
    let num = 1;
    if (!c0) {
      num = timing_timing.withTiming(1, timingPresets.timingFast);
    }
    const result = sharedValue.set(num);
  }, items);
  require("useBackPressHandler")(() => {
    _undefined2();
    return true;
  });
  let obj = require("../../../../../_runtime/metro/01657__.js");
  let items1 = [closure_9, sharedValue, require("native")];
  _require = undefined;
  importDefault = undefined;
  [tmp8, tmp9, tmp10] = items1;
  class InterestReviewDeckTsx1 {
    constructor() {
      obj = { opacity: closure_0.get(), transform: null };
      obj1 = { translateY: (1 - closure_0.get()) * closure_1.space.PX_32 };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items2 = [tmp9, tmp10];
  InterestReviewDeckTsx1.__closure = items2;
  InterestReviewDeckTsx1.__workletHash = 7938456947043;
  InterestReviewDeckTsx1.__initData = tmp8;
  const items3 = [onDismiss];
  const animatedStyle = require("../../../../../_runtime/metro/01657__.js").useAnimatedStyle(InterestReviewDeckTsx1);
  const obj3 = { style: tmp.root, accessibilityViewIsModal: true, children: null };
  const memo = noop.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const activeOffsetYResult = Gesture.Pan().activeOffsetY(18);
    items = [closure_10, 60, _mod1710.scheduleOnRN, c1];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp, tmp2, tmp3, tmp4] = items;
    class InterestReviewDeckTsx2 {
      constructor(arg0) {
        if (arg0.translationY > closure_0) {
          tmp = closure_1;
          tmp2 = closure_2;
          tmp3 = closure_1(closure_2);
        }
        return;
      }
    }
    const items1 = [tmp2, tmp3, tmp4];
    InterestReviewDeckTsx2.__closure = items1;
    InterestReviewDeckTsx2.__workletHash = 3498213851535;
    InterestReviewDeckTsx2.__initData = tmp;
    return Gesture.Pan().activeOffsetY(18).failOffsetX([-12, 12]).onEnd(InterestReviewDeckTsx2);
  }, items3);
  const obj4 = { onDismiss, accessibilityLabel: null };
  const intl = tmp2(tmp3[13]).intl;
  obj4.accessibilityLabel = intl.string(require("../../Waterwheels.messages.js").e2w2u2);
  const items4 = [closure_6(require("Backdrop").Backdrop, obj4)];
  const obj5 = { gesture: memo, children: null };
  const obj6 = { style: null, children: null };
  const items5 = [tmp.deck, ,];
  const tmp2Result = require("../../../../../_runtime/metro/01657__.js");
  items5[1] = { paddingBottom: Math.max(safeAreaBottom, require("native").space.PX_16) };
  items5[2] = animatedStyle;
  obj6.style = items5;
  const items6 = [closure_6(require("InterestReviewCards"), { games, onRemove, deck: true })];
  const obj8 = { style: tmp.footer, children: null };
  const obj9 = { variant: "body-sm/medium", color: "text-muted", children: null };
  const intl2 = tmp2(tmp3[13]).intl;
  obj9.children = intl2.format(require("../../Waterwheels.messages.js").v9v0uY, {
    count: games.length,
    max: MAX_SELECTIONS,
  });
  const items7 = [closure_6(require("Text/Text").Text, obj9)];
  const obj11 = { style: tmp.button, children: null };
  const obj12 = { text: null, disabled: null, onPress: null, variant: "primary", size: "lg" };
  const intl3 = tmp2(tmp3[13]).intl;
  obj12.text = intl3.string(require("util").t.PDTjLN);
  obj12.disabled = !canContinue;
  obj12.onPress = onNext;
  obj11.children = closure_6(require("components/Button/Button").Button, obj12);
  items7[1] = closure_6(closure_4, obj11);
  obj8.children = items7;
  items6[1] = closure_7(closure_4, obj8);
  obj6.children = items6;
  obj5.children = closure_7(require("../../../../../_runtime/metro/01657__.js").View, obj6);
  items4[1] = closure_6(require("LegacyBaseButton").GestureDetector, obj5);
  obj3.children = items4;
  return closure_7(closure_4, obj3);
}
