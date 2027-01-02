// discord_app/modules/conjure/builder/native/ConjureEditorChatSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import _mod1715 from "../../../../../_runtime/metro/01715__.js";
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
let closure_11 = { mass: 0.1, damping: 13, stiffness: 270, overshootClamping: true };
const CLAMP = fn(1662).Extrapolation.CLAMP;
const createStyles = fn(5398);
let obj2 = {
  backdrop: null,
  sheet: null,
  chrome: null,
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
obj3.backgroundColor = nativeDefault.colors.BACKGROUND_SCRIM;
obj2.backdrop = obj3;
obj2.sheet = { position: "absolute", left: 0, right: 0, bottom: 0, overflow: "hidden" };
let obj4 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4.overflow = "hidden";
obj4.backgroundColor = nativeDefault.colors.BACKGROUND_BASE_LOWEST;
obj4.borderWidth = 1;
obj4.borderBottomWidth = 0;
obj4.borderColor = nativeDefault.colors.BORDER_SUBTLE;
obj4.borderTopLeftRadius = nativeDefault.radii.xl;
obj4.borderTopRightRadius = nativeDefault.radii.xl;
obj2.chrome = obj4;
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
const rect = {
  position: "absolute",
  left: 0,
  right: 0,
  bottom: 0,
  height: 1,
  backgroundColor: nativeDefault.colors.BORDER_MUTED,
};
obj2.divider = rect;
obj2.title = { flex: 1 };
obj2.body = { flex: 1, overflow: "hidden" };
let closure_13 = createStyles.createStyles(obj2);
let closure_15 = {
  code: "(function ConjureEditorChatSheetTsx1(){let[keyboardHeight,safeAreaBottom]=this.__closure;return Math.max(0,keyboardHeight.get()-safeAreaBottom);})",
};
let closure_16 = {
  code: "(function ConjureEditorChatSheetTsx2(){let[docked,progress,travel]=this.__closure;return docked?0:(1-progress.get())*travel;})",
};
let closure_17 = {
  code: "(function ConjureEditorChatSheetTsx3(){let[sheetY]=this.__closure;return{transform:[{translateY:sheetY.get()}]};})",
};
let closure_18 = {
  code: "(function ConjureEditorChatSheetTsx4(){let[interpolate,progress,CHROME_FADE_END,CLAMP]=this.__closure;return{opacity:interpolate(progress.get(),[0,CHROME_FADE_END],[0,1],CLAMP)};})",
};
let closure_19 = {
  code: "(function ConjureEditorChatSheetTsx5(){let[interpolate,progress,CLAMP]=this.__closure;return{opacity:interpolate(progress.get(),[0,1],[0,1],CLAMP)};})",
};
let closure_20 = {
  code: "(function ConjureEditorChatSheetTsx6(){let[interpolate,progress,HEADER_TRANSITION_END,barHeight,headerHeight,CLAMP]=this.__closure;return{height:interpolate(progress.get(),[0,HEADER_TRANSITION_END],[barHeight,headerHeight],CLAMP)};})",
};
let closure_21 = {
  code: "(function ConjureEditorChatSheetTsx7(){let[progress,HEADER_SWAP_THRESHOLD]=this.__closure;return progress.get()>HEADER_SWAP_THRESHOLD;})",
};
let closure_22 = {
  code: "(function ConjureEditorChatSheetTsx8(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?0:1,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?-HEADER_SWAP_OFFSET:0,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?HEADER_SWAP_SCALE:1,HEADER_SWAP_SPRING)}]};})",
};
let closure_23 = {
  code: "(function ConjureEditorChatSheetTsx9(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?1:0,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?0:HEADER_SWAP_OFFSET,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?1:HEADER_SWAP_SCALE,HEADER_SWAP_SPRING)}]};})",
};
let closure_24 = {
  code: "(function ConjureEditorChatSheetTsx10(){let[withSpring,headerSwapped,knobHeight,HEADER_SWAP_SPRING]=this.__closure;return withSpring(headerSwapped.get()?0:knobHeight,HEADER_SWAP_SPRING);})",
};
let closure_25 = {
  code: "(function ConjureEditorChatSheetTsx11(){let[knobSpace]=this.__closure;return{height:knobSpace.get()};})",
};
let closure_26 = {
  code: "(function ConjureEditorChatSheetTsx12(){let[docked,knobSpace,interpolate,progress,HEADER_TRANSITION_END,barHeight,headerHeight,CLAMP]=this.__closure;return docked?0:knobSpace.get()+interpolate(progress.get(),[0,HEADER_TRANSITION_END],[barHeight,headerHeight],CLAMP)-headerHeight;})",
};
let closure_27 = {
  code: "(function ConjureEditorChatSheetTsx13(){let[interpolate,progress,CHROME_FADE_END,CLAMP,bodyClip]=this.__closure;return{opacity:interpolate(progress.get(),[0,CHROME_FADE_END],[0,1],CLAMP),transform:[{translateY:bodyClip.get()}]};})",
};
let closure_28 = {
  code: "(function ConjureEditorChatSheetTsx14(){let[bodyClip,keyboardShift]=this.__closure;return{transform:[{translateY:-bodyClip.get()-keyboardShift.get()}]};})",
};
let closure_29 = {
  code: "(function ConjureEditorChatSheetTsx15(){let[dragStart,progress,keyboardDismissed]=this.__closure;dragStart.set(progress.get());keyboardDismissed.set(false);})",
};
let closure_30 = {
  code: "(function ConjureEditorChatSheetTsx16(event){let[travel,progress,clamp,dragStart,KEYBOARD_DISMISS_PROGRESS,keyboardDismissed,scheduleOnRN,onDragDismissKeyboard,dismissKeyboardIfOpen]=this.__closure;if(travel>0)progress.set(clamp(dragStart.get()-event.translationY/travel,0,1));if(dragStart.get()>0&&progress.get()<=KEYBOARD_DISMISS_PROGRESS&&!keyboardDismissed.get()){keyboardDismissed.set(true);scheduleOnRN(onDragDismissKeyboard);scheduleOnRN(dismissKeyboardIfOpen);}})",
};
let closure_31 = {
  code: "(function ConjureEditorChatSheetTsx17(event,success){let[dragStart,progress,withSpring,springStandard,scheduleOnRN,onOpenChange,SETTLE_VELOCITY,SETTLE_FRACTION]=this.__closure;const fromOpen=dragStart.get()>=0.5;if(!success){progress.set(withSpring(fromOpen?1:0,springStandard));scheduleOnRN(onOpenChange,fromOpen);return;}const p=progress.get();let nextOpen=fromOpen;if(event.velocityY<-SETTLE_VELOCITY){nextOpen=true;}else if(event.velocityY>SETTLE_VELOCITY){nextOpen=false;}else{const threshold=fromOpen?1-SETTLE_FRACTION:SETTLE_FRACTION;nextOpen=p>=threshold;}progress.set(withSpring(nextOpen?1:0,springStandard));scheduleOnRN(onOpenChange,nextOpen);})",
};
let closure_32 = {
  code: "(function ConjureEditorChatSheetTsx18(event){let[onSwipeSurface,HORIZONTAL_SWIPE_MIN_X,HORIZONTAL_SWIPE_MIN_VX,scheduleOnRN]=this.__closure;if(onSwipeSurface==null)return;if(event.translationX<-HORIZONTAL_SWIPE_MIN_X||event.velocityX<-HORIZONTAL_SWIPE_MIN_VX){scheduleOnRN(onSwipeSurface,1);}else if(event.translationX>HORIZONTAL_SWIPE_MIN_X||event.velocityX>HORIZONTAL_SWIPE_MIN_VX){scheduleOnRN(onSwipeSurface,-1);}})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorChatSheet.tsx");

export default function ConjureEditorChatSheet(open) {
  ({ projectId, progress } = open);
  _require = progress;
  open = open.open;
  importDefault = open;
  const docked = open.docked;
  dependencyMap = docked;
  ({ top, onOpenChange } = open);
  _slicedToArray = onOpenChange;
  const onDragDismissKeyboard = open.onDragDismissKeyboard;
  noop = onDragDismissKeyboard;
  const onClose = open.onClose;
  c5 = onClose;
  const onRestingHeightChange = open.onRestingHeightChange;
  StyleSheet = onRestingHeightChange;
  const onSwipeSurface = open.onSwipeSurface;
  c7 = onSwipeSurface;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  let bound1;
  let sharedValue;
  let sharedValue1;
  let memo;
  let memo1;
  ({ guildId, keyboardHeight, themeGradient, bar, children } = open);
  let tmp = sharedValue();
  const bottom = useSafeAreaInsetsDefault().bottom;
  [tmp5, c8] = noop.useState(0);
  const tmp4 = _slicedToArray(noop.useState(0), 2);
  [tmp7, c9] = noop.useState(0);
  const tmp6 = _slicedToArray(noop.useState(0), 2);
  [tmp9, c10] = noop.useState(0);
  const callback = noop.useCallback((nativeEvent) => {
    _undefined8(nativeEvent.nativeEvent.layout.height);
  }, []);
  const callback1 = noop.useCallback((nativeEvent) => {
    _undefined9(nativeEvent.nativeEvent.layout.height);
  }, []);
  const callback2 = noop.useCallback((nativeEvent) => {
    _undefined10(nativeEvent.nativeEvent.layout.height);
  }, []);
  const tmp8 = _slicedToArray(noop.useState(0), 2);
  const token = require("useToken").useToken(nativeDefault.modules.mobile.SHEET_HANDLE_MARGIN_TOP);
  let obj2 = require("useToken");
  const sum = token + require("useToken").useToken(nativeDefault.modules.mobile.SHEET_HANDLE_HEIGHT) + token;
  let num = 0;
  if (!docked) {
    num = sum + tmp7 + bottom;
  }
  items = [onRestingHeightChange, num];
  const effect = obj.useEffect(() => _undefined7(num), items);
  if (bound <= 0) {
    const _Math = Math;
    bound = Math.max(0, useWindowDimensionsDefault().height - top);
  }
  bound1 = Math.max(0, bound - num);
  let tmp19 = docked;
  if (!docked) {
    tmp19 = open;
  }
  const obj3 = require("useToken");
  let items1 = [memo, keyboardHeight, bottom];
  _require = undefined;
  importDefault = undefined;
  [tmp20, tmp21, tmp22] = items1;
  class ConjureEditorChatSheetTsx1 {
    constructor() {
      return Math.max(0, closure_0.get() - closure_1);
    }
  }
  let items2 = [tmp21, tmp22];
  ConjureEditorChatSheetTsx1.__closure = items2;
  ConjureEditorChatSheetTsx1.__workletHash = 10271288849549;
  ConjureEditorChatSheetTsx1.__initData = tmp20;
  const derivedValue = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(ConjureEditorChatSheetTsx1);
  const tmp13Result = require("../../../../../_runtime/metro/01662__.js");
  let items3 = [memo1, docked, progress, bound1];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp24, tmp25, tmp26, tmp27] = items3;
  class ConjureEditorChatSheetTsx2 {
    constructor() {
      num = 0;
      if (!closure_0) {
        tmp = closure_1;
        num2 = 1;
        tmp2 = closure_2;
        num = (1 - closure_1.get()) * closure_2;
      }
      return num;
    }
  }
  let items4 = [tmp25, tmp26, tmp27];
  ConjureEditorChatSheetTsx2.__closure = items4;
  ConjureEditorChatSheetTsx2.__workletHash = 10010743288250;
  ConjureEditorChatSheetTsx2.__initData = tmp24;
  const derivedValue1 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(ConjureEditorChatSheetTsx2);
  const tmp13Result16 = require("../../../../../_runtime/metro/01662__.js");
  let items5 = [closure_17, derivedValue1];
  _require = undefined;
  [tmp29, tmp30] = items5;
  class ConjureEditorChatSheetTsx3 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateY: closure_0.get() };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items6 = [tmp30];
  ConjureEditorChatSheetTsx3.__closure = items6;
  ConjureEditorChatSheetTsx3.__workletHash = 3617181456972;
  ConjureEditorChatSheetTsx3.__initData = tmp29;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx3,
  );
  const tmp13Result17 = require("../../../../../_runtime/metro/01662__.js");
  const items7 = [closure_18, require("../../../../../_runtime/metro/01662__.js").interpolate, progress, 0.06, bound1];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  [tmp33, tmp34, tmp35, tmp36, tmp37] = items7;
  class ConjureEditorChatSheetTsx4 {
    constructor() {
      obj = { opacity: null };
      items = [0];
      items[1] = closure_2;
      obj.opacity = closure_0(closure_1.get(), items, [0, 1], closure_3);
      return obj;
    }
  }
  const items8 = [tmp34, tmp35, tmp36, tmp37];
  ConjureEditorChatSheetTsx4.__closure = items8;
  ConjureEditorChatSheetTsx4.__workletHash = 2008105904395;
  ConjureEditorChatSheetTsx4.__initData = tmp33;
  const animatedStyle1 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx4,
  );
  const tmp13Result18 = require("../../../../../_runtime/metro/01662__.js");
  const items9 = [closure_19, require("../../../../../_runtime/metro/01662__.js").interpolate, progress, bound1];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp39, tmp40, tmp41, tmp42] = items9;
  class ConjureEditorChatSheetTsx5 {
    constructor() {
      obj = { opacity: closure_0(closure_1.get(), [0, 1], [0, 1], closure_2) };
      return obj;
    }
  }
  const items10 = [tmp40, tmp41, tmp42];
  ConjureEditorChatSheetTsx5.__closure = items10;
  ConjureEditorChatSheetTsx5.__workletHash = 15281768678199;
  ConjureEditorChatSheetTsx5.__initData = tmp39;
  const animatedStyle2 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx5,
  );
  const tmp13Result19 = require("../../../../../_runtime/metro/01662__.js");
  const items11 = [
    closure_20,
    require("../../../../../_runtime/metro/01662__.js").interpolate,
    progress,
    0.35,
    tmp7,
    tmp9,
    bound1,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  [tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50] = items11;
  class ConjureEditorChatSheetTsx6 {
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
  const items12 = [tmp45, tmp46, tmp47, tmp48, tmp49, tmp50];
  ConjureEditorChatSheetTsx6.__closure = items12;
  ConjureEditorChatSheetTsx6.__workletHash = 2349814087054;
  ConjureEditorChatSheetTsx6.__initData = tmp44;
  const animatedStyle3 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx6,
  );
  const tmp13Result20 = require("../../../../../_runtime/metro/01662__.js");
  const items13 = [closure_21, progress, 0.2];
  _require = undefined;
  importDefault = undefined;
  [tmp52, tmp53, tmp54] = items13;
  class ConjureEditorChatSheetTsx7 {
    constructor() {
      return closure_0.get() > closure_1;
    }
  }
  const items14 = [tmp53, tmp54];
  ConjureEditorChatSheetTsx7.__closure = items14;
  ConjureEditorChatSheetTsx7.__workletHash = 10365108809423;
  ConjureEditorChatSheetTsx7.__initData = tmp52;
  const derivedValue2 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(ConjureEditorChatSheetTsx7);
  const tmp13Result21 = require("../../../../../_runtime/metro/01662__.js");
  const items15 = [closure_22, derivedValue2, require("spring/spring").withSpring, num, 30, 0.9];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  [tmp57, tmp58, tmp59, tmp60, tmp61, tmp62] = items15;
  class ConjureEditorChatSheetTsx8 {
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
  const items16 = [tmp58, tmp59, tmp60, tmp61, tmp62];
  ConjureEditorChatSheetTsx8.__closure = items16;
  ConjureEditorChatSheetTsx8.__workletHash = 16405801325670;
  ConjureEditorChatSheetTsx8.__initData = tmp57;
  const animatedStyle4 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx8,
  );
  const tmp13Result22 = require("../../../../../_runtime/metro/01662__.js");
  const items17 = [closure_23, derivedValue2, require("spring/spring").withSpring, num, 30, 0.9];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  [tmp64, tmp65, tmp66, tmp67, tmp68, tmp69] = items17;
  class ConjureEditorChatSheetTsx9 {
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
  const items18 = [tmp65, tmp66, tmp67, tmp68, tmp69];
  ConjureEditorChatSheetTsx9.__closure = items18;
  ConjureEditorChatSheetTsx9.__workletHash = 8889265469962;
  ConjureEditorChatSheetTsx9.__initData = tmp64;
  const animatedStyle5 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx9,
  );
  const tmp13Result23 = require("../../../../../_runtime/metro/01662__.js");
  const items19 = [closure_24, require("spring/spring").withSpring, derivedValue2, sum, num];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  [tmp71, tmp72, tmp73, tmp74, tmp75] = items19;
  class ConjureEditorChatSheetTsx10 {
    constructor() {
      tmp = closure_0;
      num = 0;
      if (!closure_1.get()) {
        num = closure_2;
      }
      return tmp(num, closure_3);
    }
  }
  const items20 = [tmp72, tmp73, tmp74, tmp75];
  ConjureEditorChatSheetTsx10.__closure = items20;
  ConjureEditorChatSheetTsx10.__workletHash = 13594906757823;
  ConjureEditorChatSheetTsx10.__initData = tmp71;
  const derivedValue3 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(
    ConjureEditorChatSheetTsx10,
  );
  const tmp13Result24 = require("../../../../../_runtime/metro/01662__.js");
  const items21 = [closure_25, derivedValue3];
  _require = undefined;
  [tmp77, tmp78] = items21;
  class ConjureEditorChatSheetTsx11 {
    constructor() {
      obj = { height: closure_0.get() };
      return obj;
    }
  }
  const items22 = [tmp78];
  ConjureEditorChatSheetTsx11.__closure = items22;
  ConjureEditorChatSheetTsx11.__workletHash = 6040114699305;
  ConjureEditorChatSheetTsx11.__initData = tmp77;
  const animatedStyle6 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx11,
  );
  const tmp13Result25 = require("../../../../../_runtime/metro/01662__.js");
  const items23 = [
    closure_26,
    docked,
    derivedValue3,
    require("../../../../../_runtime/metro/01662__.js").interpolate,
    progress,
    0.35,
    tmp7,
    tmp9,
    bound1,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  StyleSheet = undefined;
  c7 = undefined;
  [tmp80, tmp81, tmp82, tmp83, tmp84, tmp85, tmp86, tmp87, tmp88] = items23;
  class ConjureEditorChatSheetTsx12 {
    constructor() {
      num = 0;
      if (!closure_0) {
        tmp = closure_1;
        tmp3 = closure_2;
        tmp4 = closure_3;
        value = closure_1.get();
        tmp5 = closure_4;
        items = [0];
        items[1] = closure_4;
        tmp6 = closure_5;
        items1 = [,];
        items1[0] = closure_5;
        tmp7 = closure_6;
        items1[1] = closure_6;
        tmp8 = closure_7;
        tmp9 = items;
        tmp10 = items1;
        num = value + closure_2(closure_3.get(), items, items1, closure_7) - closure_6;
      }
      return num;
    }
  }
  const items24 = [tmp81, tmp82, tmp83, tmp84, tmp85, tmp86, tmp87, tmp88];
  ConjureEditorChatSheetTsx12.__closure = items24;
  ConjureEditorChatSheetTsx12.__workletHash = 1599912145874;
  ConjureEditorChatSheetTsx12.__initData = tmp80;
  const derivedValue4 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(
    ConjureEditorChatSheetTsx12,
  );
  const tmp13Result26 = require("../../../../../_runtime/metro/01662__.js");
  const items25 = [
    closure_27,
    require("../../../../../_runtime/metro/01662__.js").interpolate,
    progress,
    0.06,
    bound1,
    derivedValue4,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  [tmp90, tmp91, tmp92, tmp93, tmp94, tmp95] = items25;
  class ConjureEditorChatSheetTsx13 {
    constructor() {
      obj = { opacity: null, transform: null };
      items = [0];
      items[1] = closure_2;
      obj.opacity = closure_0(closure_1.get(), items, [0, 1], closure_3);
      obj1 = { translateY: closure_4.get() };
      items1 = [];
      items1[0] = obj1;
      obj.transform = items1;
      return obj;
    }
  }
  const items26 = [tmp91, tmp92, tmp93, tmp94, tmp95];
  ConjureEditorChatSheetTsx13.__closure = items26;
  ConjureEditorChatSheetTsx13.__workletHash = 872457647959;
  ConjureEditorChatSheetTsx13.__initData = tmp90;
  const animatedStyle7 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx13,
  );
  const tmp13Result27 = require("../../../../../_runtime/metro/01662__.js");
  const items27 = [closure_28, derivedValue4, derivedValue];
  _require = undefined;
  importDefault = undefined;
  [tmp97, tmp98, tmp99] = items27;
  class ConjureEditorChatSheetTsx14 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateY: null };
      tmp = -closure_0.get();
      obj1.translateY = tmp - closure_1.get();
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items28 = [tmp98, tmp99];
  ConjureEditorChatSheetTsx14.__closure = items28;
  ConjureEditorChatSheetTsx14.__workletHash = 4360097765679;
  ConjureEditorChatSheetTsx14.__initData = tmp97;
  const animatedStyle8 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx14,
  );
  const tmp13Result28 = require("../../../../../_runtime/metro/01662__.js");
  sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const tmp13Result29 = require("../../../../../_runtime/metro/01662__.js");
  sharedValue1 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(false);
  const items29 = [docked, sharedValue, sharedValue1, onDragDismissKeyboard, onOpenChange, progress, bound1];
  memo = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const enabledResult = Gesture.Pan().enabled(!c2);
    const activeOffsetYResult = Gesture.Pan().enabled(!c2).activeOffsetY([-10, 10]);
    items = [closure_29, sharedValue, c0, sharedValue1];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp6, tmp7, tmp8, tmp9] = items;
    class ConjureEditorChatSheetTsx15 {
      constructor() {
        result = closure_0.set(closure_1.get());
        result1 = closure_2.set(false);
        return;
      }
    }
    const items1 = [tmp7, tmp8, tmp9];
    ConjureEditorChatSheetTsx15.__closure = items1;
    ConjureEditorChatSheetTsx15.__workletHash = 3182895354210;
    ConjureEditorChatSheetTsx15.__initData = tmp6;
    const failOffsetXResult = Gesture.Pan().enabled(!c2).activeOffsetY([-10, 10]).failOffsetX([-20, 20]);
    const items2 = [
      closure_30,
      bound1,
      c0,
      _mod1662.clamp,
      sharedValue,
      0.75,
      sharedValue1,
      _mod1715.scheduleOnRN,
      c4,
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
    c8 = undefined;
    [tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19] = items2;
    class ConjureEditorChatSheetTsx16 {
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
          tmp16 = closure_8;
          tmp17 = closure_6(closure_8);
        }
        return;
      }
    }
    const items3 = [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19];
    ConjureEditorChatSheetTsx16.__closure = items3;
    ConjureEditorChatSheetTsx16.__workletHash = 15383532604848;
    ConjureEditorChatSheetTsx16.__initData = tmp10;
    const onStartResult = Gesture.Pan()
      .enabled(!c2)
      .activeOffsetY([-10, 10])
      .failOffsetX([-20, 20])
      .onStart(ConjureEditorChatSheetTsx15);
    const items4 = [
      closure_31,
      sharedValue,
      c0,
      spring_spring.withSpring,
      springPresets.springStandard,
      _mod1715.scheduleOnRN,
      c3,
      750,
      0.22,
    ];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    [tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28] = items4;
    class ConjureEditorChatSheetTsx17 {
      constructor(arg0, arg1) {
        tmp = closure_0.get() >= 0.5;
        obj = closure_1;
        if (arg1) {
          tmp8 = arg0;
          flag = true;
          if (arg0.velocityY >= -closure_6) {
            flag = false;
            if (arg0.velocityY <= tmp10) {
              tmp11 = closure_7;
              if (tmp) {
                num2 = 1;
                diff = 1 - tmp11;
              } else {
                diff = tmp11;
              }
              tmp13 = tmp9 >= diff;
            }
          }
          num3 = 0;
          tmp14 = closure_2;
          if (flag) {
            num3 = 1;
          }
          tmp15 = closure_3;
          result = obj.set(tmp14(num3, closure_3));
          tmp17 = closure_4;
          tmp18 = closure_5;
          tmp19 = closure_4(closure_5, flag);
          return;
        } else {
          num = 0;
          tmp2 = closure_2;
          if (tmp) {
            num = 1;
          }
          tmp3 = closure_3;
          result1 = obj.set(tmp2(num, closure_3));
          tmp5 = closure_4;
          tmp6 = closure_5;
          tmp7 = closure_4(closure_5, tmp);
          return;
        }
      }
    }
    const items5 = [tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28];
    ConjureEditorChatSheetTsx17.__closure = items5;
    ConjureEditorChatSheetTsx17.__workletHash = 6963991622515;
    ConjureEditorChatSheetTsx17.__initData = tmp20;
    return Gesture.Pan()
      .enabled(!c2)
      .activeOffsetY([-10, 10])
      .failOffsetX([-20, 20])
      .onStart(ConjureEditorChatSheetTsx15)
      .onUpdate(ConjureEditorChatSheetTsx16)
      .onEnd(ConjureEditorChatSheetTsx17);
  }, items29);
  const items30 = [docked, open, onSwipeSurface];
  memo1 = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    let tmp3 = !c2;
    if (!c2) {
      tmp3 = !c1;
    }
    if (tmp3) {
      tmp3 = null != c7;
    }
    const PanResult = Gesture.Pan();
    const enabledResult = Gesture.Pan().enabled(tmp3);
    const activeOffsetXResult = Gesture.Pan().enabled(tmp3).activeOffsetX([-20, 20]);
    items = [closure_32, c7, 36, 320, _mod1715.scheduleOnRN];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    [tmp7, tmp8, tmp9, tmp10, tmp11] = items;
    class ConjureEditorChatSheetTsx18 {
      constructor(arg0) {
        tmp = closure_0;
        if (null != closure_0) {
          tmp2 = arg0;
          if (arg0.translationX >= -closure_1) {
            if (arg0.velocityX >= -closure_2) {
              tmp5 = arg0.translationX > tmp3 || arg0.velocityX > tmp4;
              if (tmp5) {
                tmp6 = closure_3;
                num = -1;
                tmp7 = closure_3(tmp, -1);
              }
            }
          }
          tmp8 = closure_3;
          num2 = 1;
          tmp9 = closure_3(tmp, 1);
        }
        return;
      }
    }
    const items1 = [tmp8, tmp9, tmp10, tmp11];
    ConjureEditorChatSheetTsx18.__closure = items1;
    ConjureEditorChatSheetTsx18.__workletHash = 17425338238003;
    ConjureEditorChatSheetTsx18.__initData = tmp7;
    return Gesture.Pan()
      .enabled(tmp3)
      .activeOffsetX([-20, 20])
      .failOffsetY([-10, 10])
      .onEnd(ConjureEditorChatSheetTsx18);
  }, items30);
  const items31 = [memo, memo1];
  const items32 = [docked, onClose];
  const memo2 = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    return Gesture.Race(memo, memo1);
  }, items31);
  let tmp107Result = null;
  const callback3 = obj.useCallback(() => {
    if (!c2) {
      _undefined6();
    }
  }, items32);
  if (!docked) {
    const obj4 = { style: StyleSheet.absoluteFill, pointerEvents: null, children: null };
    let str = "none";
    if (open) {
      str = "auto";
    }
    obj4.pointerEvents = str;
    const obj5 = { style: null, pointerEvents: "none" };
    const items33 = [tmp.backdrop, animatedStyle2];
    obj5.style = items33;
    const items34 = [c8(tmp2(1662).View, obj5)];
    const obj6 = {
      style: StyleSheet.absoluteFill,
      onPress: onClose,
      accessible: false,
      importantForAccessibility: "no-hide-descendants",
    };
    items34[1] = c8(c5, obj6);
    obj4.children = items34;
    tmp107Result = tmp107(c7, obj4);
  }
  const items35 = [tmp107Result];
  const obj7 = {
    style: null,
    onLayout: callback,
    pointerEvents: "box-none",
    accessibilityViewIsModal: null,
    onAccessibilityEscape: null,
    children: null,
  };
  const items36 = [tmp.sheet, { top }, animatedStyle];
  obj7.style = items36;
  let tmp114 = !docked;
  if (!docked) {
    tmp114 = open;
  }
  obj7.accessibilityViewIsModal = tmp114;
  obj7.onAccessibilityEscape = callback3;
  let tmp115 = null;
  if (!docked) {
    const obj8 = { style: null, pointerEvents: "none", children: null };
    const items37 = [tmp.chrome, animatedStyle1];
    obj8.style = items37;
    obj8.children = themeGradient;
    tmp115 = c8(tmp2(1662).View, obj8);
  }
  const items38 = [tmp115, ,];
  let tmp118Result = null;
  if (!docked) {
    const obj9 = { gesture: memo2, children: null };
    const obj10 = { style: tmp.overlay, children: null };
    const obj11 = { style: animatedStyle6 };
    const items39 = [c8(tmp2(1662).View, obj11), ,];
    const obj12 = { style: null, children: null };
    const items40 = [tmp.headerZone, animatedStyle3];
    obj12.style = items40;
    const obj13 = {
      style: null,
      onLayout: null,
      pointerEvents: null,
      accessibilityElementsHidden: null,
      importantForAccessibility: null,
      children: null,
    };
    const items41 = [tmp.headerLayer, animatedStyle4];
    obj13.style = items41;
    obj13.onLayout = callback1;
    let str3 = "box-none";
    if (open) {
      str3 = "none";
    }
    obj13.pointerEvents = str3;
    obj13.accessibilityElementsHidden = open;
    let str5 = "auto";
    if (open) {
      str5 = "no-hide-descendants";
    }
    obj13.importantForAccessibility = str5;
    obj13.children = bar;
    const items42 = [c8(tmp2(1662).View, obj13), ,];
    const obj14 = {
      style: null,
      onLayout: null,
      pointerEvents: null,
      accessibilityElementsHidden: null,
      importantForAccessibility: null,
      children: null,
    };
    const items43 = [tmp.headerLayer, animatedStyle5];
    obj14.style = items43;
    obj14.onLayout = callback2;
    let str6 = "none";
    if (open) {
      str6 = "box-none";
    }
    obj14.pointerEvents = str6;
    obj14.accessibilityElementsHidden = !open;
    let str7 = "no-hide-descendants";
    if (open) {
      str7 = "auto";
    }
    obj14.importantForAccessibility = str7;
    const obj15 = { style: tmp.header, children: null };
    const obj16 = {
      variant: "body-md/semibold",
      color: "text-default",
      accessibilityRole: "header",
      style: tmp.title,
      children: null,
    };
    const intl = tmp13(1114).intl;
    obj16.children = intl.string(tmp2(4499).ottGOH);
    const items44 = [c8(tmp13(5926).Text, obj16), , ,];
    const obj17 = { projectId, guildId, animate: open };
    items44[1] = c8(tmp2(19078), obj17);
    const obj18 = { projectId };
    items44[2] = c8(tmp2(19701), obj18);
    const obj19 = {
      variant: "icon-only",
      icon: c8(tmp13(11373).ChevronSmallDownIcon, {}),
      onPress: onClose,
      accessibilityLabel: null,
    };
    const intl2 = tmp13(1114).intl;
    obj19.accessibilityLabel = intl2.string(tmp13(1114).t.cpT0Cq);
    items44[3] = c8(tmp13(8274).IconButton, obj19);
    obj15.children = items44;
    obj14.children = tmp107(c7, obj15);
    items42[1] = c8(tmp2(1662).View, obj14);
    const obj20 = { style: null, pointerEvents: "none" };
    const items45 = [tmp.divider, animatedStyle1];
    obj20.style = items45;
    items42[2] = c8(tmp2(1662).View, obj20);
    obj12.children = items42;
    items39[1] = tmp107(tmp2(1662).View, obj12);
    class ConjureEditorChatSheetTsx1 {
      constructor() {
        return Math.max(0, closure_0.get() - closure_1);
      }
    }
    tmp120[0] = tmp.overlay;
    tmp120[5] = c8(tmp13(7824).ActionSheetHeaderBar, {});
    items39[2] = c8(c7, tmp120);
    obj10.children = items39;
    obj9.children = tmp107(c7, obj10);
    tmp118Result = tmp118(tmp13(7190).GestureDetector, obj9);
  }
  items38[1] = tmp118Result;
  const items46 = [tmp.body, ,];
  let num2 = 0;
  if (!docked) {
    num2 = tmp9;
  }
  const obj21 = {
    style: items46,
    pointerEvents: null,
    accessibilityElementsHidden: null,
    importantForAccessibility: null,
    children: null,
  };
  items46[1] = { marginTop: num2 };
  items46[2] = animatedStyle7;
  let str8 = "none";
  if (tmp19) {
    str8 = "box-none";
  }
  obj21.pointerEvents = str8;
  obj21.accessibilityElementsHidden = !tmp19;
  let str9 = "no-hide-descendants";
  if (tmp19) {
    str9 = "auto";
  }
  const obj22 = { children: null };
  obj21.importantForAccessibility = str9;
  const obj23 = { style: null, pointerEvents: "box-none", children };
  const items47 = [StyleSheet.absoluteFill, animatedStyle8];
  obj23.style = items47;
  obj21.children = c8(_modDef1662.View, obj23);
  items38[2] = c8(_modDef1662.View, obj21);
  obj7.children = items38;
  items35[1] = c9(_modDef1662.View, obj7);
  obj22.children = items35;
  return c9(c10, obj22);
}
