// discord_app/modules/conjure/app_channel/native/ConjureAppChannelChatSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import _mod1715 from "../../../../../_runtime/metro/01715__.js";
import setAccessibilityFocus from "../../../a11y/native/setAccessibilityFocus.android.tsx";
import spring_spring from "../../../../design/animation/reanimated/spring/spring.tsx";
import springPresets from "../../../../design/animation/reanimated/spring/springPresets.tsx";
import ChatInputUtils from "../../../../utils/native/ChatInputUtils.tsx";
import useKeyboardIsOpen from "../../../keyboard/native/useKeyboardIsOpen.tsx";
import LegacyBaseButton from "../../../../../_runtime/07190_LegacyBaseButton.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const _modDef1662 = _mod1662;

require = fn;
function dismissKeyboardIfOpen() {
  if (obj.getKeyboardIsOpen()) {
    ChatInputUtils.dismissKeyboard();
    const tmpResult = ChatInputUtils;
  }
  obj = useKeyboardIsOpen;
}
get_ActivityIndicator = fn(17);
({ Pressable: hasOwnProperty, StyleSheet } = get_ActivityIndicator);
const View = get_ActivityIndicator.View;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9, Fragment: closure_10 } = jsxProd);
let c11 = 0.35;
let closure_12 = { mass: 0.1, damping: 13, stiffness: 270, overshootClamping: true };
const CLAMP = fn(1662).Extrapolation.CLAMP;
const createStyles = fn(5398);
let obj2 = {
  backdropContainer: null,
  backdrop: null,
  sheet: null,
  chrome: null,
  borderOverlay: null,
  overlay: null,
  headerZone: null,
  headerLayer: null,
  header: null,
  divider: null,
  title: null,
  body: null,
};
let obj3 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.zIndex = 2;
obj2.backdropContainer = obj3;
let obj4 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4.backgroundColor = nativeDefault.colors.BACKGROUND_SCRIM;
obj2.backdrop = obj4;
const rect = {
  position: "absolute",
  zIndex: 2,
  left: 0,
  right: 0,
  bottom: 0,
  borderTopLeftRadius: nativeDefault.radii.xl,
  borderTopRightRadius: nativeDefault.radii.xl,
  overflow: "hidden",
};
obj2.sheet = rect;
let obj5 = {};
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
obj5.overflow = "hidden";
obj5.borderTopLeftRadius = nativeDefault.radii.xl;
obj5.borderTopRightRadius = nativeDefault.radii.xl;
obj2.chrome = obj5;
let obj6 = {};
const merged3 = Object.assign(StyleSheet.absoluteFillObject);
obj6.borderWidth = 1;
obj6.borderBottomWidth = 0;
obj6.borderColor = nativeDefault.colors.BORDER_SUBTLE;
obj6.borderTopLeftRadius = nativeDefault.radii.xl;
obj6.borderTopRightRadius = nativeDefault.radii.xl;
obj2.borderOverlay = obj6;
obj2.overlay = { position: "absolute", top: 0, left: 0, right: 0 };
obj2.headerZone = { overflow: "hidden" };
obj2.headerLayer = { position: "absolute", top: 0, left: 0, right: 0 };
obj2.header = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_4,
  minHeight: nativeDefault.space.PX_48 + nativeDefault.space.PX_8,
  paddingStart: nativeDefault.space.PX_20,
  paddingEnd: nativeDefault.space.PX_8,
};
const rect1 = {
  position: "absolute",
  left: 0,
  right: 0,
  bottom: 0,
  height: 1,
  backgroundColor: nativeDefault.colors.BORDER_MUTED,
};
obj2.divider = rect1;
obj2.title = { flex: 1 };
obj2.body = { flex: 1, overflow: "hidden" };
let closure_14 = createStyles.createStyles(obj2);
let closure_16 = {
  code: "(function ConjureAppChannelChatSheetTsx1(){let[progress,travel]=this.__closure;return(1-progress.get())*travel;})",
};
let closure_17 = {
  code: "(function ConjureAppChannelChatSheetTsx2(){let[sheetY]=this.__closure;return{transform:[{translateY:sheetY.get()}]};})",
};
let closure_18 = {
  code: "(function ConjureAppChannelChatSheetTsx3(){let[interpolate,progress,CHROME_FADE_END,CLAMP,interpolateColor,BACKGROUND_TRANSITION_END,restingBgColor,openBgColor]=this.__closure;return{opacity:interpolate(progress.get(),[0,CHROME_FADE_END],[0,1],CLAMP),backgroundColor:interpolateColor(progress.get(),[0,BACKGROUND_TRANSITION_END],[restingBgColor,openBgColor])};})",
};
let closure_19 = {
  code: "(function ConjureAppChannelChatSheetTsx4(){let[interpolate,progress,CHROME_FADE_END,CLAMP]=this.__closure;return{opacity:interpolate(progress.get(),[0,CHROME_FADE_END],[0,1],CLAMP)};})",
};
let closure_20 = {
  code: "(function ConjureAppChannelChatSheetTsx5(){let[interpolate,progress,CLAMP]=this.__closure;return{opacity:interpolate(progress.get(),[0,1],[0,1],CLAMP)};})",
};
let closure_21 = {
  code: "(function ConjureAppChannelChatSheetTsx6(){let[interpolate,progress,BACKGROUND_TRANSITION_END,barHeight,headerHeight,CLAMP]=this.__closure;return{height:interpolate(progress.get(),[0,BACKGROUND_TRANSITION_END],[barHeight,headerHeight],CLAMP)};})",
};
let closure_22 = {
  code: "(function ConjureAppChannelChatSheetTsx7(){let[progress,HEADER_SWAP_THRESHOLD]=this.__closure;return progress.get()>HEADER_SWAP_THRESHOLD;})",
};
let closure_23 = {
  code: "(function ConjureAppChannelChatSheetTsx8(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?0:1,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?-HEADER_SWAP_OFFSET:0,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?HEADER_SWAP_SCALE:1,HEADER_SWAP_SPRING)}]};})",
};
let closure_24 = {
  code: "(function ConjureAppChannelChatSheetTsx9(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?1:0,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?0:HEADER_SWAP_OFFSET,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?1:HEADER_SWAP_SCALE,HEADER_SWAP_SPRING)}]};})",
};
let closure_25 = {
  code: "(function ConjureAppChannelChatSheetTsx10(){let[withSpring,headerSwapped,knobHeight,HEADER_SWAP_SPRING]=this.__closure;return withSpring(headerSwapped.get()?0:knobHeight,HEADER_SWAP_SPRING);})",
};
let closure_26 = {
  code: "(function ConjureAppChannelChatSheetTsx11(){let[knobSpace]=this.__closure;return{height:knobSpace.get()};})",
};
let closure_27 = {
  code: "(function ConjureAppChannelChatSheetTsx12(){let[knobSpace,interpolate,progress,BACKGROUND_TRANSITION_END,barHeight,headerHeight,CLAMP]=this.__closure;return knobSpace.get()+interpolate(progress.get(),[0,BACKGROUND_TRANSITION_END],[barHeight,headerHeight],CLAMP)-headerHeight;})",
};
let closure_28 = {
  code: "(function ConjureAppChannelChatSheetTsx13(){let[interpolate,progress,CLAMP,bodyClip]=this.__closure;return{opacity:interpolate(progress.get(),[0,0.25],[0,1],CLAMP),transform:[{translateY:bodyClip.get()}]};})",
};
let closure_29 = {
  code: "(function ConjureAppChannelChatSheetTsx14(){let[bodyClip]=this.__closure;return{transform:[{translateY:-bodyClip.get()}]};})",
};
let closure_30 = {
  code: "(function ConjureAppChannelChatSheetTsx15(){let[dragStart,progress,keyboardDismissed,onDragStart,scheduleOnRN]=this.__closure;dragStart.set(progress.get());keyboardDismissed.set(false);if(onDragStart!=null)scheduleOnRN(onDragStart);})",
};
let closure_31 = {
  code: "(function ConjureAppChannelChatSheetTsx16(event){let[travel,progress,clamp,dragStart,KEYBOARD_DISMISS_PROGRESS,keyboardDismissed,scheduleOnRN,dismissKeyboardIfOpen]=this.__closure;if(travel>0)progress.set(clamp(dragStart.get()-event.translationY/travel,0,1));if(dragStart.get()>0&&progress.get()<=KEYBOARD_DISMISS_PROGRESS&&!keyboardDismissed.get()){keyboardDismissed.set(true);scheduleOnRN(dismissKeyboardIfOpen);}})",
};
let closure_32 = {
  code: "(function ConjureAppChannelChatSheetTsx17(finished){let[targetProgress,onCloseSettled,scheduleOnRN]=this.__closure;if(finished===true&&targetProgress===0&&onCloseSettled!=null){scheduleOnRN(onCloseSettled);}})",
};
let closure_33 = {
  code: "(function ConjureAppChannelChatSheetTsx18(finished){let[targetProgress,onCloseSettled,scheduleOnRN]=this.__closure;if(finished===true&&targetProgress===0&&onCloseSettled!=null){scheduleOnRN(onCloseSettled);}})",
};
let closure_34 = {
  code: "(function ConjureAppChannelChatSheetTsx19(event,success){let[dragStart,progress,withSpring,springStandard,_worklet_12861557554136_init_data,onCloseSettled,scheduleOnRN,onOpenChange,SETTLE_VELOCITY,SETTLE_FRACTION,_worklet_8522719607831_init_data]=this.__closure;const fromOpen=dragStart.get()>=0.5;if(!success){const targetProgress=fromOpen?1:0;progress.set(withSpring(targetProgress,springStandard,'respect-motion-settings',function ConjureAppChannelChatSheetTsx17Factory([_worklet_12861557554136_init_data,targetProgress,onCloseSettled,scheduleOnRN]){const ConjureAppChannelChatSheetTsx17=function(finished){if(finished===true&&targetProgress===0&&onCloseSettled!=null){scheduleOnRN(onCloseSettled);}};ConjureAppChannelChatSheetTsx17.__closure=[targetProgress,onCloseSettled,scheduleOnRN];ConjureAppChannelChatSheetTsx17.__workletHash=12861557554136;ConjureAppChannelChatSheetTsx17.__initData=_worklet_12861557554136_init_data;return ConjureAppChannelChatSheetTsx17;}([_worklet_12861557554136_init_data,targetProgress,onCloseSettled,scheduleOnRN])));scheduleOnRN(onOpenChange,fromOpen);return;}const p=progress.get();let nextOpen=fromOpen;if(event.velocityY<-SETTLE_VELOCITY){nextOpen=true;}else if(event.velocityY>SETTLE_VELOCITY){nextOpen=false;}else{const threshold=fromOpen?1-SETTLE_FRACTION:SETTLE_FRACTION;nextOpen=p>=threshold;}const targetProgress=nextOpen?1:0;progress.set(withSpring(targetProgress,springStandard,'respect-motion-settings',function ConjureAppChannelChatSheetTsx18Factory([_worklet_8522719607831_init_data,targetProgress,onCloseSettled,scheduleOnRN]){const ConjureAppChannelChatSheetTsx18=function(finished){if(finished===true&&targetProgress===0&&onCloseSettled!=null){scheduleOnRN(onCloseSettled);}};ConjureAppChannelChatSheetTsx18.__closure=[targetProgress,onCloseSettled,scheduleOnRN];ConjureAppChannelChatSheetTsx18.__workletHash=8522719607831;ConjureAppChannelChatSheetTsx18.__initData=_worklet_8522719607831_init_data;return ConjureAppChannelChatSheetTsx18;}([_worklet_8522719607831_init_data,targetProgress,onCloseSettled,scheduleOnRN])));scheduleOnRN(onOpenChange,nextOpen);})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureAppChannelChatSheet.tsx");

export default function ConjureAppChannelChatSheet(progress) {
  progress = progress.progress;
  _require = progress;
  const open = progress.open;
  importDefault = open;
  ({ top, restingBottomOffset } = progress);
  if (restingBottomOffset === undefined) {
    restingBottomOffset = 0;
  }
  const returnFocusRef = progress.returnFocusRef;
  dependencyMap = returnFocusRef;
  const onOpenChange = progress.onOpenChange;
  _slicedToArray = onOpenChange;
  const onDragStart = progress.onDragStart;
  noop = onDragStart;
  const onCloseSettled = progress.onCloseSettled;
  c5 = onCloseSettled;
  const onRestingHeightChange = progress.onRestingHeightChange;
  StyleSheet = onRestingHeightChange;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  let bound1;
  let sharedValue;
  let sharedValue1;
  ({ themeGradient, bar, children } = progress);
  let tmp = sharedValue();
  const token = require("useToken").useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  let obj = require("useToken");
  const token1 = require("useToken").useToken(nativeDefault.colors.BACKGROUND_BASE_LOWER);
  let obj2 = require("useToken");
  [tmp8, c7] = noop.useState(0);
  let tmp7 = _slicedToArray(noop.useState(0), 2);
  [tmp10, c8] = noop.useState(progress.initialBarHeight);
  const tmp9 = _slicedToArray(noop.useState(progress.initialBarHeight), 2);
  [tmp12, c9] = noop.useState(0);
  noop.useRef(null);
  const ref = noop.useRef(open);
  const callback = noop.useCallback((nativeEvent) => {
    _undefined8(nativeEvent.nativeEvent.layout.height);
  }, []);
  const callback1 = noop.useCallback((nativeEvent) => {
    _undefined9(nativeEvent.nativeEvent.layout.height);
  }, []);
  items = [open, returnFocusRef];
  const callback2 = noop.useCallback((nativeEvent) => {
    _undefined10(nativeEvent.nativeEvent.layout.height);
  }, []);
  const effect = noop.useEffect(() => {
    if (ref.current !== current) {
      ref.current = current;
      if (current) {
        const obj2 = { ref, delay: 150 };
        const result = setAccessibilityFocus.setAccessibilityFocus(obj2);
      } else if (null != c2) {
        const obj4 = { ref: tmp2, delay: 150 };
        const result1 = setAccessibilityFocus.setAccessibilityFocus(obj4);
      }
    }
  }, items);
  const tmp11 = _slicedToArray(noop.useState(0), 2);
  const token2 = require("useToken").useToken(nativeDefault.modules.mobile.SHEET_HANDLE_MARGIN_TOP);
  let obj4 = require("useToken");
  const sum = token2 + require("useToken").useToken(nativeDefault.modules.mobile.SHEET_HANDLE_HEIGHT) + token2;
  const sum1 = sum + tmp10 + restingBottomOffset;
  let items1 = [onRestingHeightChange, sum1];
  const effect1 = noop.useEffect(() => _undefined7(sum1), items1);
  if (bound <= 0) {
    const _Math = Math;
    bound = Math.max(0, useWindowDimensionsDefault().height - top);
  }
  bound1 = Math.max(0, bound - sum1);
  const obj5 = require("useToken");
  let items2 = [closure_16, progress, bound1];
  _require = undefined;
  importDefault = undefined;
  [tmp24, tmp25, tmp26] = items2;
  class ConjureAppChannelChatSheetTsx1 {
    constructor() {
      return (1 - closure_0.get()) * closure_1;
    }
  }
  let items3 = [tmp25, tmp26];
  ConjureAppChannelChatSheetTsx1.__closure = items3;
  ConjureAppChannelChatSheetTsx1.__workletHash = 7242990210371;
  ConjureAppChannelChatSheetTsx1.__initData = tmp24;
  const derivedValue = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(
    ConjureAppChannelChatSheetTsx1,
  );
  const tmp2Result = require("../../../../../_runtime/metro/01662__.js");
  let items4 = [closure_17, derivedValue];
  _require = undefined;
  [tmp28, tmp29] = items4;
  class ConjureAppChannelChatSheetTsx2 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateY: closure_0.get() };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  let items5 = [tmp29];
  ConjureAppChannelChatSheetTsx2.__closure = items5;
  ConjureAppChannelChatSheetTsx2.__workletHash = 14164213487406;
  ConjureAppChannelChatSheetTsx2.__initData = tmp28;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureAppChannelChatSheetTsx2,
  );
  const tmp2Result16 = require("../../../../../_runtime/metro/01662__.js");
  const items6 = [
    closure_18,
    require("../../../../../_runtime/metro/01662__.js").interpolate,
    progress,
    0.06,
    bound1,
    require("../../../../../_runtime/metro/01662__.js").interpolateColor,
    ref,
    token,
    token1,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  StyleSheet = undefined;
  c7 = undefined;
  [tmp33, tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41] = items6;
  class ConjureAppChannelChatSheetTsx3 {
    constructor() {
      obj = { opacity: null, backgroundColor: null };
      items = [0];
      items[1] = closure_2;
      obj.opacity = closure_0(closure_1.get(), items, [0, 1], closure_3);
      items1 = [0];
      items1[1] = closure_5;
      items2 = [,];
      items2[0] = closure_6;
      items2[1] = closure_7;
      obj.backgroundColor = closure_4(closure_1.get(), items1, items2);
      return obj;
    }
  }
  const items7 = [tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41];
  ConjureAppChannelChatSheetTsx3.__closure = items7;
  ConjureAppChannelChatSheetTsx3.__workletHash = 10601421003391;
  ConjureAppChannelChatSheetTsx3.__initData = tmp33;
  const animatedStyle1 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureAppChannelChatSheetTsx3,
  );
  const tmp2Result17 = require("../../../../../_runtime/metro/01662__.js");
  const items8 = [closure_19, require("../../../../../_runtime/metro/01662__.js").interpolate, progress, 0.06, bound1];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  [tmp43, tmp44, tmp45, tmp46, tmp47] = items8;
  class ConjureAppChannelChatSheetTsx4 {
    constructor() {
      obj = { opacity: null };
      items = [0];
      items[1] = closure_2;
      obj.opacity = closure_0(closure_1.get(), items, [0, 1], closure_3);
      return obj;
    }
  }
  const items9 = [tmp44, tmp45, tmp46, tmp47];
  ConjureAppChannelChatSheetTsx4.__closure = items9;
  ConjureAppChannelChatSheetTsx4.__workletHash = 4037077221768;
  ConjureAppChannelChatSheetTsx4.__initData = tmp43;
  const animatedStyle2 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureAppChannelChatSheetTsx4,
  );
  const tmp2Result18 = require("../../../../../_runtime/metro/01662__.js");
  const items10 = [closure_20, require("../../../../../_runtime/metro/01662__.js").interpolate, progress, bound1];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp49, tmp50, tmp51, tmp52] = items10;
  class ConjureAppChannelChatSheetTsx5 {
    constructor() {
      obj = { opacity: closure_0(closure_1.get(), [0, 1], [0, 1], closure_2) };
      return obj;
    }
  }
  const items11 = [tmp50, tmp51, tmp52];
  ConjureAppChannelChatSheetTsx5.__closure = items11;
  ConjureAppChannelChatSheetTsx5.__workletHash = 1059798236020;
  ConjureAppChannelChatSheetTsx5.__initData = tmp49;
  const animatedStyle3 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureAppChannelChatSheetTsx5,
  );
  const tmp2Result19 = require("../../../../../_runtime/metro/01662__.js");
  const items12 = [
    closure_21,
    require("../../../../../_runtime/metro/01662__.js").interpolate,
    progress,
    ref,
    tmp10,
    tmp12,
    bound1,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  [tmp54, tmp55, tmp56, tmp57, tmp58, tmp59, tmp60] = items12;
  class ConjureAppChannelChatSheetTsx6 {
    constructor() {
      obj = { height: null };
      items = [0];
      items[1] = closure_2;
      items1 = [,];
      items1[0] = closure_3;
      items1[1] = closure_4;
      obj.height = closure_0(closure_1.get(), items, items1, closure_5);
      return obj;
    }
  }
  const items13 = [tmp55, tmp56, tmp57, tmp58, tmp59, tmp60];
  ConjureAppChannelChatSheetTsx6.__closure = items13;
  ConjureAppChannelChatSheetTsx6.__workletHash = 9906311626413;
  ConjureAppChannelChatSheetTsx6.__initData = tmp54;
  const animatedStyle4 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureAppChannelChatSheetTsx6,
  );
  const tmp2Result20 = require("../../../../../_runtime/metro/01662__.js");
  const items14 = [closure_22, progress, 0.2];
  _require = undefined;
  importDefault = undefined;
  [tmp62, tmp63, tmp64] = items14;
  class ConjureAppChannelChatSheetTsx7 {
    constructor() {
      return closure_0.get() > closure_1;
    }
  }
  const items15 = [tmp63, tmp64];
  ConjureAppChannelChatSheetTsx7.__closure = items15;
  ConjureAppChannelChatSheetTsx7.__workletHash = 6183903996236;
  ConjureAppChannelChatSheetTsx7.__initData = tmp62;
  const derivedValue1 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(
    ConjureAppChannelChatSheetTsx7,
  );
  const tmp2Result21 = require("../../../../../_runtime/metro/01662__.js");
  const items16 = [closure_23, derivedValue1, require("spring/spring").withSpring, sum1, 30, 0.9];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  [tmp67, tmp68, tmp69, tmp70, tmp71, tmp72] = items16;
  class ConjureAppChannelChatSheetTsx8 {
    constructor() {
      value = closure_0.get();
      tmp2 = closure_1;
      num = 1;
      num2 = 1;
      if (value) {
        num2 = 0;
      }
      obj = { opacity: tmp2(num2, closure_2), transform: null };
      tmp3 = closure_2;
      num3 = 0;
      if (value) {
        tmp4 = closure_3;
        num3 = -closure_3;
      }
      obj1 = { translateY: tmp2(num3, tmp3) };
      items = [,];
      items[0] = obj1;
      if (value) {
        num = closure_4;
      }
      obj4 = { scale: tmp2(num, tmp3) };
      items[1] = obj4;
      obj.transform = items;
      return obj;
    }
  }
  const items17 = [tmp68, tmp69, tmp70, tmp71, tmp72];
  ConjureAppChannelChatSheetTsx8.__closure = items17;
  ConjureAppChannelChatSheetTsx8.__workletHash = 8745031263717;
  ConjureAppChannelChatSheetTsx8.__initData = tmp67;
  const animatedStyle5 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureAppChannelChatSheetTsx8,
  );
  const tmp2Result22 = require("../../../../../_runtime/metro/01662__.js");
  const items18 = [closure_24, derivedValue1, require("spring/spring").withSpring, sum1, 30, 0.9];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  [tmp74, tmp75, tmp76, tmp77, tmp78, tmp79] = items18;
  class ConjureAppChannelChatSheetTsx9 {
    constructor() {
      value = closure_0.get();
      tmp2 = closure_1;
      num = 0;
      if (value) {
        num = 1;
      }
      obj = { opacity: tmp2(num, closure_2), transform: null };
      tmp3 = closure_2;
      num2 = 0;
      if (!value) {
        num2 = closure_3;
      }
      obj1 = { translateY: tmp2(num2, tmp3) };
      items = [,];
      items[0] = obj1;
      num3 = 1;
      if (!value) {
        num3 = closure_4;
      }
      obj4 = { scale: tmp2(num3, tmp3) };
      items[1] = obj4;
      obj.transform = items;
      return obj;
    }
  }
  const items19 = [tmp75, tmp76, tmp77, tmp78, tmp79];
  ConjureAppChannelChatSheetTsx9.__closure = items19;
  ConjureAppChannelChatSheetTsx9.__workletHash = 387897777097;
  ConjureAppChannelChatSheetTsx9.__initData = tmp74;
  const animatedStyle6 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureAppChannelChatSheetTsx9,
  );
  const tmp2Result23 = require("../../../../../_runtime/metro/01662__.js");
  const items20 = [closure_25, require("spring/spring").withSpring, derivedValue1, sum, sum1];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  [tmp81, tmp82, tmp83, tmp84, tmp85] = items20;
  class ConjureAppChannelChatSheetTsx10 {
    constructor() {
      tmp = closure_0;
      num = 0;
      if (!closure_1.get()) {
        num = closure_2;
      }
      return tmp(num, closure_3);
    }
  }
  const items21 = [tmp82, tmp83, tmp84, tmp85];
  ConjureAppChannelChatSheetTsx10.__closure = items21;
  ConjureAppChannelChatSheetTsx10.__workletHash = 7805637280508;
  ConjureAppChannelChatSheetTsx10.__initData = tmp81;
  const derivedValue2 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(
    ConjureAppChannelChatSheetTsx10,
  );
  const tmp2Result24 = require("../../../../../_runtime/metro/01662__.js");
  const items22 = [closure_26, derivedValue2];
  _require = undefined;
  [tmp87, tmp88] = items22;
  class ConjureAppChannelChatSheetTsx11 {
    constructor() {
      obj = { height: closure_0.get() };
      return obj;
    }
  }
  const items23 = [tmp88];
  ConjureAppChannelChatSheetTsx11.__closure = items23;
  ConjureAppChannelChatSheetTsx11.__workletHash = 11680735196266;
  ConjureAppChannelChatSheetTsx11.__initData = tmp87;
  const animatedStyle7 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureAppChannelChatSheetTsx11,
  );
  const tmp2Result25 = require("../../../../../_runtime/metro/01662__.js");
  const items24 = [
    closure_27,
    derivedValue2,
    require("../../../../../_runtime/metro/01662__.js").interpolate,
    progress,
    ref,
    tmp10,
    tmp12,
    bound1,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  StyleSheet = undefined;
  [tmp90, tmp91, tmp92, tmp93, tmp94, tmp95, tmp96, tmp97] = items24;
  class ConjureAppChannelChatSheetTsx12 {
    constructor() {
      value = closure_0.get();
      items = [0];
      items[1] = closure_3;
      items1 = [,];
      items1[0] = closure_4;
      items1[1] = closure_5;
      return value + closure_1(closure_2.get(), items, items1, closure_6) - closure_5;
    }
  }
  const items25 = [tmp91, tmp92, tmp93, tmp94, tmp95, tmp96, tmp97];
  ConjureAppChannelChatSheetTsx12.__closure = items25;
  ConjureAppChannelChatSheetTsx12.__workletHash = 116575887752;
  ConjureAppChannelChatSheetTsx12.__initData = tmp90;
  const derivedValue3 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(
    ConjureAppChannelChatSheetTsx12,
  );
  const tmp2Result26 = require("../../../../../_runtime/metro/01662__.js");
  const items26 = [
    closure_28,
    require("../../../../../_runtime/metro/01662__.js").interpolate,
    progress,
    bound1,
    derivedValue3,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  [tmp99, tmp100, tmp101, tmp102, tmp103] = items26;
  class ConjureAppChannelChatSheetTsx13 {
    constructor() {
      obj = { opacity: closure_0(closure_1.get(), [0, 0.25], [0, 1], closure_2), transform: null };
      obj1 = { translateY: closure_3.get() };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items27 = [tmp100, tmp101, tmp102, tmp103];
  ConjureAppChannelChatSheetTsx13.__closure = items27;
  ConjureAppChannelChatSheetTsx13.__workletHash = 14366708869825;
  ConjureAppChannelChatSheetTsx13.__initData = tmp99;
  const animatedStyle8 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureAppChannelChatSheetTsx13,
  );
  const tmp2Result27 = require("../../../../../_runtime/metro/01662__.js");
  const items28 = [closure_29, derivedValue3];
  _require = undefined;
  [tmp105, tmp106] = items28;
  class ConjureAppChannelChatSheetTsx14 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateY: -closure_0.get() };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items29 = [tmp106];
  ConjureAppChannelChatSheetTsx14.__closure = items29;
  ConjureAppChannelChatSheetTsx14.__workletHash = 12875597155636;
  ConjureAppChannelChatSheetTsx14.__initData = tmp105;
  const animatedStyle9 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureAppChannelChatSheetTsx14,
  );
  const tmp2Result28 = require("../../../../../_runtime/metro/01662__.js");
  sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const tmp2Result29 = require("../../../../../_runtime/metro/01662__.js");
  sharedValue1 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(false);
  const items30 = [sharedValue, sharedValue1, onCloseSettled, onDragStart, onOpenChange, progress, bound1];
  const items31 = [onOpenChange];
  const memo = obj3.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const activeOffsetYResult = Gesture.Pan().activeOffsetY([-10, 10]);
    items = [closure_30, sharedValue, c0, sharedValue1, c4, _mod1715.scheduleOnRN];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11] = items;
    class ConjureAppChannelChatSheetTsx15 {
      constructor() {
        result = closure_0.set(closure_1.get());
        result1 = closure_2.set(false);
        if (null != closure_3) {
          tmp4 = closure_4;
          tmp5 = closure_4(tmp3);
        }
        return;
      }
    }
    let items1 = [tmp7, tmp8, tmp9, tmp10, tmp11];
    ConjureAppChannelChatSheetTsx15.__closure = items1;
    ConjureAppChannelChatSheetTsx15.__workletHash = 14459205540259;
    ConjureAppChannelChatSheetTsx15.__initData = tmp6;
    const failOffsetXResult = Gesture.Pan().activeOffsetY([-10, 10]).failOffsetX([-20, 20]);
    let items2 = [
      closure_31,
      bound1,
      c0,
      _mod1662.clamp,
      sharedValue,
      0.75,
      sharedValue1,
      _mod1715.scheduleOnRN,
      dismissKeyboardIfOpen,
    ];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20] = items2;
    class ConjureAppChannelChatSheetTsx16 {
      constructor(arg0) {
        if (closure_0 > 0) {
          tmp2 = arg0;
          tmp3 = closure_1;
          tmp4 = closure_2;
          tmp5 = closure_3;
          num = 1;
          result = closure_1.set(closure_2(closure_3.get() - arg0.translationY / tmp, 0, 1));
        }
        tmp7 = closure_3.get() > 0;
        if (tmp7) {
          tmp8 = closure_1;
          tmp9 = closure_4;
          tmp7 = closure_1.get() <= closure_4;
        }
        if (tmp7) {
          tmp10 = closure_5;
          tmp7 = !closure_5.get();
        }
        if (tmp7) {
          tmp11 = closure_5;
          flag = true;
          result1 = closure_5.set(true);
          tmp13 = closure_6;
          tmp14 = closure_7;
          tmp15 = closure_6(closure_7);
        }
        return;
      }
    }
    let items3 = [tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20];
    ConjureAppChannelChatSheetTsx16.__closure = items3;
    ConjureAppChannelChatSheetTsx16.__workletHash = 14859332667965;
    ConjureAppChannelChatSheetTsx16.__initData = tmp12;
    const onStartResult = Gesture.Pan()
      .activeOffsetY([-10, 10])
      .failOffsetX([-20, 20])
      .onStart(ConjureAppChannelChatSheetTsx15);
    const items4 = [
      closure_34,
      sharedValue,
      c0,
      spring_spring.withSpring,
      springPresets.springStandard,
      closure_32,
      c5,
      _mod1715.scheduleOnRN,
      c3,
      750,
      0.22,
      closure_33,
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
    [tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32] = items4;
    class ConjureAppChannelChatSheetTsx19 {
      constructor(arg0, arg1) {
        tmp = closure_0.get() >= 0.5;
        if (arg1) {
          tmp17 = arg0;
          obj = closure_1;
          flag = true;
          if (arg0.velocityY >= -closure_8) {
            flag = false;
            if (arg0.velocityY <= tmp19) {
              tmp20 = closure_9;
              if (tmp) {
                num3 = 1;
                diff = 1 - tmp20;
              } else {
                diff = tmp20;
              }
              tmp22 = tmp18 >= diff;
            }
          }
          num4 = 0;
          if (flag) {
            num4 = 1;
          }
          tmp23 = closure_3;
          tmp24 = closure_10;
          items = [, , ,];
          items[0] = closure_10;
          items[1] = num4;
          tmp25 = closure_5;
          items[2] = closure_5;
          items[3] = closure_6;
          closure_0 = undefined;
          closure_1 = undefined;
          closure_2 = undefined;
          tmp27 = items;
          [tmp28, tmp29, tmp30, tmp31] = items;
          class ConjureAppChannelChatSheetTsx18 {
            constructor(arg0) {
              tmp = true === arg0;
              if (tmp) {
                tmp2 = closure_0;
                num = 0;
                tmp = 0 === closure_0;
              }
              if (tmp) {
                tmp3 = closure_1;
                tmp4 = null;
                tmp = null != closure_1;
              }
              if (tmp) {
                tmp5 = closure_2;
                tmp6 = closure_1;
                tmp7 = closure_2(closure_1);
              }
              return;
            }
          }
          items1 = [, ,];
          items1[0] = tmp29;
          items1[1] = tmp30;
          items1[2] = tmp31;
          ConjureAppChannelChatSheetTsx18.__closure = items1;
          num5 = 8522719607831;
          ConjureAppChannelChatSheetTsx18.__workletHash = 8522719607831;
          ConjureAppChannelChatSheetTsx18.__initData = tmp28;
          str2 = "respect-motion-settings";
          tmp32 = num4;
          tmp33 = tmp23;
          tmp34 = ConjureAppChannelChatSheetTsx18;
          tmp26 = closure_6;
          result = obj.set(closure_2(num4, tmp23, "respect-motion-settings", ConjureAppChannelChatSheetTsx18));
          tmp36 = closure_7;
          tmp26Result = tmp26(closure_7, flag);
          return;
        } else {
          num = 0;
          if (tmp) {
            num = 1;
          }
          tmp3 = closure_3;
          tmp4 = closure_4;
          items2 = [, , ,];
          items2[0] = closure_4;
          items2[1] = num;
          tmp5 = closure_5;
          items2[2] = closure_5;
          items2[3] = closure_6;
          closure_0 = undefined;
          closure_1 = undefined;
          closure_2 = undefined;
          tmp7 = items2;
          [tmp8, tmp9, tmp10, r10033] = items2;
          class ConjureAppChannelChatSheetTsx17 {
            constructor(arg0) {
              tmp = true === arg0;
              if (tmp) {
                tmp2 = closure_0;
                num = 0;
                tmp = 0 === closure_0;
              }
              if (tmp) {
                tmp3 = closure_1;
                tmp4 = null;
                tmp = null != closure_1;
              }
              if (tmp) {
                tmp5 = closure_2;
                tmp6 = closure_1;
                tmp7 = closure_2(closure_1);
              }
              return;
            }
          }
          items3 = [, ,];
          items3[0] = tmp9;
          items3[1] = tmp10;
          class ConjureAppChannelChatSheetTsx18 {
            constructor(arg0) {
              tmp = true === arg0;
              if (tmp) {
                tmp2 = closure_0;
                num = 0;
                tmp = 0 === closure_0;
              }
              if (tmp) {
                tmp3 = closure_1;
                tmp4 = null;
                tmp = null != closure_1;
              }
              if (tmp) {
                tmp5 = closure_2;
                tmp6 = closure_1;
                tmp7 = closure_2(closure_1);
              }
              return;
            }
          }
          ConjureAppChannelChatSheetTsx17.__closure = items3;
          num2 = 12861557554136;
          ConjureAppChannelChatSheetTsx17.__workletHash = 12861557554136;
          ConjureAppChannelChatSheetTsx17.__initData = tmp8;
          str = "respect-motion-settings";
          tmp11 = num;
          tmp12 = tmp3;
          tmp13 = ConjureAppChannelChatSheetTsx17;
          tmp2 = closure_1;
          tmp6 = closure_6;
          result1 = closure_1.set(closure_2(num, tmp3, "respect-motion-settings", ConjureAppChannelChatSheetTsx17));
          tmp15 = closure_7;
          tmp6Result = tmp6(closure_7, tmp);
          return;
        }
      }
    }
    const items5 = [tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32];
    ConjureAppChannelChatSheetTsx19.__closure = items5;
    ConjureAppChannelChatSheetTsx19.__workletHash = 5961195242860;
    ConjureAppChannelChatSheetTsx19.__initData = tmp21;
    return Gesture.Pan()
      .activeOffsetY([-10, 10])
      .failOffsetX([-20, 20])
      .onStart(ConjureAppChannelChatSheetTsx15)
      .onUpdate(ConjureAppChannelChatSheetTsx16)
      .onEnd(ConjureAppChannelChatSheetTsx19);
  }, items30);
  const callback3 = obj3.useCallback(() => {
    _undefined4(false);
  }, items31);
  const items32 = [open, onOpenChange];
  const obj6 = { style: tmp.backdropContainer, pointerEvents: null, children: null };
  let str = "none";
  let str2 = "none";
  const callback4 = obj3.useCallback(() => {
    if (c1) {
      _undefined4(false);
    }
  }, items32);
  if (open) {
    str2 = "auto";
  }
  obj6.pointerEvents = str2;
  const obj7 = { style: null, pointerEvents: "none" };
  const items33 = [tmp.backdrop, animatedStyle3];
  obj7.style = items33;
  const items34 = [
    c8(_modDef1662.View, obj7),
    c8(c5, {
      style: StyleSheet.absoluteFill,
      onPress: callback3,
      accessible: false,
      importantForAccessibility: "no-hide-descendants",
    }),
  ];
  obj6.children = items34;
  const items35 = [c9(c7, obj6)];
  const obj9 = {
    style: null,
    onLayout: callback,
    pointerEvents: "box-none",
    accessibilityViewIsModal: open,
    onAccessibilityEscape: callback4,
    children: null,
  };
  const items36 = [tmp.sheet, { top }, animatedStyle];
  obj9.style = items36;
  const obj10 = { style: null, pointerEvents: "none", children: themeGradient };
  const items37 = [tmp.chrome, animatedStyle1];
  obj10.style = items37;
  const items38 = [c8(_modDef1662.View, obj10), , ,];
  const obj11 = { gesture: memo, children: null };
  const obj12 = { style: tmp.overlay, children: null };
  const items39 = [c8(_modDef1662.View, { style: animatedStyle7 }), ,];
  const obj13 = { style: null, children: null };
  const items40 = [tmp.headerZone, animatedStyle4];
  obj13.style = items40;
  const obj14 = {
    style: null,
    onLayout: callback1,
    pointerEvents: null,
    accessibilityElementsHidden: null,
    importantForAccessibility: null,
    children: null,
  };
  const items41 = [tmp.headerLayer, animatedStyle5];
  obj14.style = items41;
  let str3 = "box-none";
  if (open) {
    str3 = str;
  }
  obj14.pointerEvents = str3;
  obj14.accessibilityElementsHidden = open;
  let str4 = "auto";
  if (open) {
    str4 = "no-hide-descendants";
  }
  obj14.importantForAccessibility = str4;
  obj14.children = bar;
  const items42 = [c8(_modDef1662.View, obj14), ,];
  const obj15 = {
    style: null,
    onLayout: callback2,
    pointerEvents: null,
    accessibilityElementsHidden: null,
    importantForAccessibility: null,
    children: null,
  };
  const items43 = [tmp.headerLayer, animatedStyle6];
  obj15.style = items43;
  let str5 = str;
  if (open) {
    str5 = "box-none";
  }
  obj15.pointerEvents = str5;
  obj15.accessibilityElementsHidden = !open;
  let str6 = "no-hide-descendants";
  let str7 = "no-hide-descendants";
  if (open) {
    str7 = "auto";
  }
  obj15.importantForAccessibility = str7;
  const obj16 = { style: tmp.header, children: null };
  const obj17 = { ref, accessible: true, accessibilityRole: "header", style: tmp.title, children: null };
  const obj18 = { variant: "body-md/semibold", color: "text-default", children: null };
  const intl = tmp2(1114).intl;
  obj18.children = intl.string(require("util").t["/VQax8"]);
  obj17.children = c8(require("Text/Text").Text, obj18);
  const items44 = [c8(c7, obj17)];
  const obj19 = {
    variant: "icon-only",
    icon: c8(require("ChevronSmallDownIcon").ChevronSmallDownIcon, {}),
    onPress: callback3,
    accessibilityLabel: null,
  };
  const intl2 = tmp2(1114).intl;
  obj19.accessibilityLabel = intl2.string(require("util").t.cpT0Cq);
  items44[1] = c8(require("IconButton").IconButton, obj19);
  obj16.children = items44;
  obj15.children = c9(c7, obj16);
  items42[1] = c8(_modDef1662.View, obj15);
  const obj20 = { style: null, pointerEvents: "none" };
  const items45 = [tmp.divider, animatedStyle2];
  obj20.style = items45;
  items42[2] = c8(_modDef1662.View, obj20);
  obj13.children = items42;
  items39[1] = c9(_modDef1662.View, obj13);
  const obj8 = {
    style: StyleSheet.absoluteFill,
    onPress: callback3,
    accessible: false,
    importantForAccessibility: "no-hide-descendants",
  };
  const tmp114 = ref;
  const tmp117 = StyleSheet;
  const tmp2Result30 = require("../../../../../_runtime/metro/01662__.js");
  items39[2] = c8(c7, {
    style: tmp.overlay,
    pointerEvents: "none",
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: c8(require("ActionSheetHeaderBar").ActionSheetHeaderBar, {}),
  });
  obj12.children = items39;
  obj11.children = c9(c7, obj12);
  items38[1] = c8(require("LegacyBaseButton").GestureDetector, obj11);
  const obj22 = {
    style: null,
    pointerEvents: null,
    accessibilityElementsHidden: null,
    importantForAccessibility: null,
    children: null,
  };
  const items46 = [tmp.body, { marginTop: tmp12 }, animatedStyle8];
  obj22.style = items46;
  if (open) {
    str = "box-none";
  }
  obj22.pointerEvents = str;
  obj22.accessibilityElementsHidden = !open;
  if (open) {
    str6 = "auto";
  }
  const obj23 = { children: null };
  obj22.importantForAccessibility = str6;
  const obj24 = { style: null, pointerEvents: "box-none", children };
  const items47 = [tmp117.absoluteFill, animatedStyle9];
  obj24.style = items47;
  obj22.children = c8(_modDef1662.View, obj24);
  items38[2] = c8(_modDef1662.View, obj22);
  const obj25 = { style: null, pointerEvents: "none" };
  const items48 = [tmp.borderOverlay, animatedStyle2];
  obj25.style = items48;
  items38[3] = c8(_modDef1662.View, obj25);
  obj9.children = items38;
  items35[1] = c9(_modDef1662.View, obj9);
  obj23.children = items35;
  return c9(tmp114, obj23);
}
