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
let c11 = 0.6;
let closure_12 = { mass: 0.1, damping: 13, stiffness: 270, overshootClamping: true };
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
let closure_14 = createStyles.createStyles(obj2);
let closure_16 = {
  code: "(function ConjureEditorChatSheetTsx1(){let[docked,clamp,progress,CONJURE_CHAT_SHEET_PEEK_PROGRESS]=this.__closure;return docked?1:clamp(progress.get()/CONJURE_CHAT_SHEET_PEEK_PROGRESS,0,1);})",
};
let closure_17 = {
  code: "(function ConjureEditorChatSheetTsx2(){let[keyboardHeight,safeAreaBottom]=this.__closure;return Math.max(0,keyboardHeight.get()-safeAreaBottom);})",
};
let closure_18 = {
  code: "(function ConjureEditorChatSheetTsx3(){let[docked,progress,travel,keyboardShift,PEEK_KEYBOARD_LIFT_RATIO,openFactor]=this.__closure;if(docked)return 0;const rawD=(1-progress.get())*travel;const lift=Math.min(rawD,keyboardShift.get()*PEEK_KEYBOARD_LIFT_RATIO)*openFactor.get();return rawD-lift;})",
};
let closure_19 = {
  code: "(function ConjureEditorChatSheetTsx4(){let[sheetY]=this.__closure;return{transform:[{translateY:sheetY.get()}]};})",
};
let closure_20 = {
  code: "(function ConjureEditorChatSheetTsx5(){let[interpolate,progress,CHROME_FADE_END,CLAMP]=this.__closure;return{opacity:interpolate(progress.get(),[0,CHROME_FADE_END],[0,1],CLAMP)};})",
};
let closure_21 = {
  code: "(function ConjureEditorChatSheetTsx6(){let[interpolate,progress,CONJURE_CHAT_SHEET_PEEK_PROGRESS,CLAMP]=this.__closure;return{opacity:interpolate(progress.get(),[CONJURE_CHAT_SHEET_PEEK_PROGRESS,1],[0,1],CLAMP)};})",
};
let closure_22 = {
  code: "(function ConjureEditorChatSheetTsx7(){let[interpolate,progress,CONJURE_CHAT_SHEET_PEEK_PROGRESS,barHeight,headerHeight,CLAMP]=this.__closure;return{height:interpolate(progress.get(),[0,CONJURE_CHAT_SHEET_PEEK_PROGRESS],[barHeight,headerHeight],CLAMP)};})",
};
let closure_23 = {
  code: "(function ConjureEditorChatSheetTsx8(){let[progress,HEADER_SWAP_THRESHOLD]=this.__closure;return progress.get()>HEADER_SWAP_THRESHOLD;})",
};
let closure_24 = {
  code: "(function ConjureEditorChatSheetTsx9(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?0:1,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?-HEADER_SWAP_OFFSET:0,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?HEADER_SWAP_SCALE:1,HEADER_SWAP_SPRING)}]};})",
};
let closure_25 = {
  code: "(function ConjureEditorChatSheetTsx10(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?1:0,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?0:HEADER_SWAP_OFFSET,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?1:HEADER_SWAP_SCALE,HEADER_SWAP_SPRING)}]};})",
};
let closure_26 = {
  code: "(function ConjureEditorChatSheetTsx11(){let[withSpring,headerSwapped,knobHeight,HEADER_SWAP_SPRING]=this.__closure;return withSpring(headerSwapped.get()?0:knobHeight,HEADER_SWAP_SPRING);})",
};
let closure_27 = {
  code: "(function ConjureEditorChatSheetTsx12(){let[knobSpace]=this.__closure;return{height:knobSpace.get()};})",
};
let closure_28 = {
  code: "(function ConjureEditorChatSheetTsx13(){let[docked,knobSpace,interpolate,progress,CONJURE_CHAT_SHEET_PEEK_PROGRESS,barHeight,headerHeight,CLAMP]=this.__closure;return docked?0:knobSpace.get()+interpolate(progress.get(),[0,CONJURE_CHAT_SHEET_PEEK_PROGRESS],[barHeight,headerHeight],CLAMP)-headerHeight;})",
};
let closure_29 = {
  code: "(function ConjureEditorChatSheetTsx14(){let[interpolate,progress,CLAMP,bodyClip]=this.__closure;return{opacity:interpolate(progress.get(),[0,0.25],[0,1],CLAMP),transform:[{translateY:bodyClip.get()}]};})",
};
let closure_30 = {
  code: "(function ConjureEditorChatSheetTsx15(){let[bodyClip,sheetY,keyboardShift,openFactor]=this.__closure;return{transform:[{translateY:-bodyClip.get()-sheetY.get()-keyboardShift.get()*openFactor.get()}]};})",
};
let closure_31 = {
  code: "(function ConjureEditorChatSheetTsx16(){let[dragStart,progress,keyboardDismissed]=this.__closure;dragStart.set(progress.get());keyboardDismissed.set(false);})",
};
let closure_32 = {
  code: "(function ConjureEditorChatSheetTsx17(event){let[travel,progress,clamp,dragStart,KEYBOARD_DISMISS_PROGRESS,keyboardDismissed,scheduleOnRN,onDragDismissKeyboard,dismissKeyboardIfOpen]=this.__closure;if(travel>0)progress.set(clamp(dragStart.get()-event.translationY/travel,0,1));if(dragStart.get()>0&&progress.get()<=KEYBOARD_DISMISS_PROGRESS&&!keyboardDismissed.get()){keyboardDismissed.set(true);scheduleOnRN(onDragDismissKeyboard);scheduleOnRN(dismissKeyboardIfOpen);}})",
};
let closure_33 = {
  code: "(function ConjureEditorChatSheetTsx18(event,success){let[dragStart,CONJURE_CHAT_SHEET_PEEK_PROGRESS,progress,withSpring,springStandard,scheduleOnRN,onSnapChange,SETTLE_VELOCITY,SETTLE_FRACTION]=this.__closure;const start=dragStart.get();const fromSnap=start<CONJURE_CHAT_SHEET_PEEK_PROGRESS*0.5?'closed':start<(CONJURE_CHAT_SHEET_PEEK_PROGRESS+1)*0.5?'peek':'full';if(!success){const targetProgress=fromSnap==='full'?1:fromSnap==='peek'?CONJURE_CHAT_SHEET_PEEK_PROGRESS:0;progress.set(withSpring(targetProgress,springStandard));scheduleOnRN(onSnapChange,fromSnap);return;}const p=progress.get();let nextSnap=fromSnap;const peekToFullMid=(CONJURE_CHAT_SHEET_PEEK_PROGRESS+1)*0.5;if(event.velocityY<-SETTLE_VELOCITY){if(fromSnap==='closed')nextSnap=p>peekToFullMid?'full':'peek';else nextSnap='full';}else if(event.velocityY>SETTLE_VELOCITY){if(fromSnap==='full')nextSnap=p<CONJURE_CHAT_SHEET_PEEK_PROGRESS*0.7?'closed':'peek';else nextSnap='closed';}else{const closedPeekThreshold=fromSnap==='closed'?CONJURE_CHAT_SHEET_PEEK_PROGRESS*SETTLE_FRACTION:CONJURE_CHAT_SHEET_PEEK_PROGRESS*(1-SETTLE_FRACTION);const peekFullThreshold=fromSnap==='full'?CONJURE_CHAT_SHEET_PEEK_PROGRESS+(1-CONJURE_CHAT_SHEET_PEEK_PROGRESS)*(1-SETTLE_FRACTION):CONJURE_CHAT_SHEET_PEEK_PROGRESS+(1-CONJURE_CHAT_SHEET_PEEK_PROGRESS)*SETTLE_FRACTION;if(p<closedPeekThreshold)nextSnap='closed';else if(p<peekFullThreshold)nextSnap='peek';else nextSnap='full';}const targetProgress=nextSnap==='full'?1:nextSnap==='peek'?CONJURE_CHAT_SHEET_PEEK_PROGRESS:0;progress.set(withSpring(targetProgress,springStandard));scheduleOnRN(onSnapChange,nextSnap);})",
};
let closure_34 = {
  code: "(function ConjureEditorChatSheetTsx19(event){let[onSwipeSurface,HORIZONTAL_SWIPE_MIN_X,HORIZONTAL_SWIPE_MIN_VX,scheduleOnRN]=this.__closure;if(onSwipeSurface==null)return;if(event.translationX<-HORIZONTAL_SWIPE_MIN_X||event.velocityX<-HORIZONTAL_SWIPE_MIN_VX){scheduleOnRN(onSwipeSurface,1);}else if(event.translationX>HORIZONTAL_SWIPE_MIN_X||event.velocityX>HORIZONTAL_SWIPE_MIN_VX){scheduleOnRN(onSwipeSurface,-1);}})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorChatSheet.tsx");

export default function ConjureEditorChatSheet(docked) {
  ({ projectId, progress } = docked);
  _require = progress;
  docked = docked.docked;
  importDefault = docked;
  ({ top, onSnapChange } = docked);
  dependencyMap = onSnapChange;
  const onDragDismissKeyboard = docked.onDragDismissKeyboard;
  c3 = onDragDismissKeyboard;
  const onClose = docked.onClose;
  noop = onClose;
  const onRestingHeightChange = docked.onRestingHeightChange;
  c5 = onRestingHeightChange;
  const onTravelChange = docked.onTravelChange;
  StyleSheet = onTravelChange;
  const onSwipeSurface = docked.onSwipeSurface;
  c7 = onSwipeSurface;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  let bound1;
  closure_13 = undefined;
  let sharedValue;
  let sharedValue1;
  let memo;
  let memo1;
  ({ guildId, snap, keyboardHeight, themeGradient, bar, children } = docked);
  const tmp = sharedValue();
  const bottom = useSafeAreaInsetsDefault().bottom;
  [tmp5, c8] = c3(noop.useState(0), 2);
  const tmp4 = c3(noop.useState(0), 2);
  [tmp7, c9] = c3(noop.useState(0), 2);
  const tmp6 = c3(noop.useState(0), 2);
  [tmp9, c10] = c3(noop.useState(0), 2);
  const callback = noop.useCallback((nativeEvent) => {
    _undefined8(nativeEvent.nativeEvent.layout.height);
  }, []);
  const callback1 = noop.useCallback((nativeEvent) => {
    _undefined9(nativeEvent.nativeEvent.layout.height);
  }, []);
  const callback2 = noop.useCallback((nativeEvent) => {
    _undefined10(nativeEvent.nativeEvent.layout.height);
  }, []);
  const tmp8 = c3(noop.useState(0), 2);
  const token = require("useToken").useToken(nativeDefault.modules.mobile.SHEET_HANDLE_MARGIN_TOP);
  let obj2 = require("useToken");
  let sum = token + require("useToken").useToken(nativeDefault.modules.mobile.SHEET_HANDLE_HEIGHT) + token;
  let num = 0;
  if (!docked) {
    num = sum + tmp7 + bottom;
  }
  items = [onRestingHeightChange, num];
  const effect = obj.useEffect(() => _undefined6(num), items);
  if (bound <= 0) {
    let _Math = Math;
    bound = Math.max(0, useWindowDimensionsDefault().height - top);
  }
  bound1 = Math.max(0, bound - num);
  let items1 = [onTravelChange, bound1];
  const effect1 = obj.useEffect(() => {
    let tmpResult;
    if (c6 != null) {
      tmpResult = tmp(bound1);
    }
    return tmpResult;
  }, items1);
  closure_13 = tmp20;
  let tmp21 = docked;
  if (!docked) {
    tmp21 = tmp20;
  }
  const obj3 = require("useToken");
  let items2 = [memo, docked, require("../../../../../_runtime/metro/01662__.js").clamp, progress, num];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  [tmp23, tmp24, tmp25, tmp26, tmp27] = items2;
  class ConjureEditorChatSheetTsx1 {
    constructor() {
      num = 1;
      if (!closure_0) {
        tmp = closure_1;
        tmp2 = closure_2;
        tmp3 = closure_3;
        num2 = 0;
        num = closure_1(closure_2.get() / closure_3, 0, 1);
      }
      return num;
    }
  }
  let items3 = [tmp24, tmp25, tmp26, tmp27];
  ConjureEditorChatSheetTsx1.__closure = items3;
  ConjureEditorChatSheetTsx1.__workletHash = 16903490271628;
  ConjureEditorChatSheetTsx1.__initData = tmp23;
  const derivedValue = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(ConjureEditorChatSheetTsx1);
  const tmp13Result = require("../../../../../_runtime/metro/01662__.js");
  let items4 = [memo1, keyboardHeight, bottom];
  _require = undefined;
  importDefault = undefined;
  [tmp29, tmp30, tmp31] = items4;
  class ConjureEditorChatSheetTsx2 {
    constructor() {
      return Math.max(0, closure_0.get() - closure_1);
    }
  }
  let items5 = [tmp30, tmp31];
  ConjureEditorChatSheetTsx2.__closure = items5;
  ConjureEditorChatSheetTsx2.__workletHash = 5136482326574;
  ConjureEditorChatSheetTsx2.__initData = tmp29;
  const derivedValue1 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(ConjureEditorChatSheetTsx2);
  const tmp13Result17 = require("../../../../../_runtime/metro/01662__.js");
  const items6 = [closure_18, docked, progress, bound1, derivedValue1, 0.72, derivedValue];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  c5 = undefined;
  [tmp33, tmp34, tmp35, tmp36, tmp37, tmp38, tmp39] = items6;
  class ConjureEditorChatSheetTsx3 {
    constructor() {
      if (closure_0) {
        num2 = 0;
        return 0;
      } else {
        tmp = closure_1;
        num = 1;
        tmp2 = closure_2;
        result = (1 - closure_1.get()) * closure_2;
        tmp4 = globalThis;
        _Math = Math;
        tmp5 = closure_3;
        tmp6 = closure_4;
        tmp8 = closure_5;
        bound = Math.min(result, closure_3.get() * closure_4);
        return result - bound * closure_5.get();
      }
    }
  }
  const items7 = [tmp34, tmp35, tmp36, tmp37, tmp38, tmp39];
  ConjureEditorChatSheetTsx3.__closure = items7;
  ConjureEditorChatSheetTsx3.__workletHash = 9831104539641;
  ConjureEditorChatSheetTsx3.__initData = tmp33;
  const derivedValue2 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(ConjureEditorChatSheetTsx3);
  const tmp13Result18 = require("../../../../../_runtime/metro/01662__.js");
  const items8 = [closure_19, derivedValue2];
  _require = undefined;
  [tmp41, tmp42] = items8;
  class ConjureEditorChatSheetTsx4 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateY: closure_0.get() };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items9 = [tmp42];
  ConjureEditorChatSheetTsx4.__closure = items9;
  ConjureEditorChatSheetTsx4.__workletHash = 3340077413419;
  ConjureEditorChatSheetTsx4.__initData = tmp41;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx4,
  );
  const tmp13Result19 = require("../../../../../_runtime/metro/01662__.js");
  const items10 = [
    closure_20,
    require("../../../../../_runtime/metro/01662__.js").interpolate,
    progress,
    0.06,
    closure_13,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  [tmp45, tmp46, tmp47, tmp48, tmp49] = items10;
  class ConjureEditorChatSheetTsx5 {
    constructor() {
      obj = { opacity: null };
      items = [0];
      items[1] = closure_2;
      obj.opacity = closure_0(closure_1.get(), items, [0, 1], closure_3);
      return obj;
    }
  }
  const items11 = [tmp46, tmp47, tmp48, tmp49];
  ConjureEditorChatSheetTsx5.__closure = items11;
  ConjureEditorChatSheetTsx5.__workletHash = 13717691687914;
  ConjureEditorChatSheetTsx5.__initData = tmp45;
  const animatedStyle1 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx5,
  );
  const tmp13Result20 = require("../../../../../_runtime/metro/01662__.js");
  const items12 = [
    closure_21,
    require("../../../../../_runtime/metro/01662__.js").interpolate,
    progress,
    num,
    closure_13,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  [tmp51, tmp52, tmp53, tmp54, tmp55] = items12;
  class ConjureEditorChatSheetTsx6 {
    constructor() {
      obj = { opacity: null };
      items = [,];
      items[0] = closure_2;
      items[1] = 1;
      obj.opacity = closure_0(closure_1.get(), items, [0, 1], closure_3);
      return obj;
    }
  }
  const items13 = [tmp52, tmp53, tmp54, tmp55];
  ConjureEditorChatSheetTsx6.__closure = items13;
  ConjureEditorChatSheetTsx6.__workletHash = 866695627624;
  ConjureEditorChatSheetTsx6.__initData = tmp51;
  const animatedStyle2 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx6,
  );
  const tmp13Result21 = require("../../../../../_runtime/metro/01662__.js");
  const items14 = [
    closure_22,
    require("../../../../../_runtime/metro/01662__.js").interpolate,
    progress,
    num,
    tmp7,
    tmp9,
    closure_13,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  c5 = undefined;
  [tmp57, tmp58, tmp59, tmp60, tmp61, tmp62, tmp63] = items14;
  class ConjureEditorChatSheetTsx7 {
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
  const items15 = [tmp58, tmp59, tmp60, tmp61, tmp62, tmp63];
  ConjureEditorChatSheetTsx7.__closure = items15;
  ConjureEditorChatSheetTsx7.__workletHash = 1304723994799;
  ConjureEditorChatSheetTsx7.__initData = tmp57;
  const animatedStyle3 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx7,
  );
  const tmp13Result22 = require("../../../../../_runtime/metro/01662__.js");
  const items16 = [closure_23, progress, 0.2];
  _require = undefined;
  importDefault = undefined;
  [tmp65, tmp66, tmp67] = items16;
  class ConjureEditorChatSheetTsx8 {
    constructor() {
      return closure_0.get() > closure_1;
    }
  }
  const items17 = [tmp66, tmp67];
  ConjureEditorChatSheetTsx8.__closure = items17;
  ConjureEditorChatSheetTsx8.__workletHash = 17329649543776;
  ConjureEditorChatSheetTsx8.__initData = tmp65;
  const derivedValue3 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(ConjureEditorChatSheetTsx8);
  const tmp13Result23 = require("../../../../../_runtime/metro/01662__.js");
  const items18 = [closure_24, derivedValue3, require("spring/spring").withSpring, bound1, 30, 0.9];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  [tmp70, tmp71, tmp72, tmp73, tmp74, tmp75] = items18;
  class ConjureEditorChatSheetTsx9 {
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
  const items19 = [tmp71, tmp72, tmp73, tmp74, tmp75];
  ConjureEditorChatSheetTsx9.__closure = items19;
  ConjureEditorChatSheetTsx9.__workletHash = 4891908135303;
  ConjureEditorChatSheetTsx9.__initData = tmp70;
  const animatedStyle4 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx9,
  );
  const tmp13Result24 = require("../../../../../_runtime/metro/01662__.js");
  const items20 = [closure_25, derivedValue3, require("spring/spring").withSpring, bound1, 30, 0.9];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  [tmp77, tmp78, tmp79, tmp80, tmp81, tmp82] = items20;
  class ConjureEditorChatSheetTsx10 {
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
  const items21 = [tmp78, tmp79, tmp80, tmp81, tmp82];
  ConjureEditorChatSheetTsx10.__closure = items21;
  ConjureEditorChatSheetTsx10.__workletHash = 6526052835442;
  ConjureEditorChatSheetTsx10.__initData = tmp77;
  const animatedStyle5 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx10,
  );
  const tmp13Result25 = require("../../../../../_runtime/metro/01662__.js");
  const items22 = [closure_26, require("spring/spring").withSpring, derivedValue3, sum, bound1];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  [tmp84, tmp85, tmp86, tmp87, tmp88] = items22;
  class ConjureEditorChatSheetTsx11 {
    constructor() {
      tmp = closure_0;
      num = 0;
      if (!closure_1.get()) {
        num = closure_2;
      }
      return tmp(num, closure_3);
    }
  }
  const items23 = [tmp85, tmp86, tmp87, tmp88];
  ConjureEditorChatSheetTsx11.__closure = items23;
  ConjureEditorChatSheetTsx11.__workletHash = 12319635296830;
  ConjureEditorChatSheetTsx11.__initData = tmp84;
  const derivedValue4 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(
    ConjureEditorChatSheetTsx11,
  );
  const tmp13Result26 = require("../../../../../_runtime/metro/01662__.js");
  const items24 = [closure_27, derivedValue4];
  _require = undefined;
  [tmp90, tmp91] = items24;
  class ConjureEditorChatSheetTsx12 {
    constructor() {
      obj = { height: closure_0.get() };
      return obj;
    }
  }
  const items25 = [tmp91];
  ConjureEditorChatSheetTsx12.__closure = items25;
  ConjureEditorChatSheetTsx12.__workletHash = 16380182451114;
  ConjureEditorChatSheetTsx12.__initData = tmp90;
  const animatedStyle6 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx12,
  );
  const tmp13Result27 = require("../../../../../_runtime/metro/01662__.js");
  const items26 = [
    closure_28,
    docked,
    derivedValue4,
    require("../../../../../_runtime/metro/01662__.js").interpolate,
    progress,
    num,
    tmp7,
    tmp9,
    closure_13,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  c5 = undefined;
  StyleSheet = undefined;
  c7 = undefined;
  [tmp93, tmp94, tmp95, tmp96, tmp97, tmp98, tmp99, tmp100, tmp101] = items26;
  class ConjureEditorChatSheetTsx13 {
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
  const items27 = [tmp94, tmp95, tmp96, tmp97, tmp98, tmp99, tmp100, tmp101];
  ConjureEditorChatSheetTsx13.__closure = items27;
  ConjureEditorChatSheetTsx13.__workletHash = 17405331610675;
  ConjureEditorChatSheetTsx13.__initData = tmp93;
  const derivedValue5 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(
    ConjureEditorChatSheetTsx13,
  );
  const tmp13Result28 = require("../../../../../_runtime/metro/01662__.js");
  const items28 = [
    closure_29,
    require("../../../../../_runtime/metro/01662__.js").interpolate,
    progress,
    closure_13,
    derivedValue5,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  [tmp103, tmp104, tmp105, tmp106, tmp107] = items28;
  class ConjureEditorChatSheetTsx14 {
    constructor() {
      obj = { opacity: closure_0(closure_1.get(), [0, 0.25], [0, 1], closure_2), transform: null };
      obj1 = { translateY: closure_3.get() };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items29 = [tmp104, tmp105, tmp106, tmp107];
  ConjureEditorChatSheetTsx14.__closure = items29;
  ConjureEditorChatSheetTsx14.__workletHash = 12296457487365;
  ConjureEditorChatSheetTsx14.__initData = tmp103;
  const animatedStyle7 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx14,
  );
  const tmp13Result29 = require("../../../../../_runtime/metro/01662__.js");
  const items30 = [closure_30, derivedValue5, derivedValue2, derivedValue1, derivedValue];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  [tmp109, tmp110, tmp111, tmp112, tmp113] = items30;
  class ConjureEditorChatSheetTsx15 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateY: null };
      tmp = -closure_0.get();
      diff = tmp - closure_1.get();
      value = closure_2.get();
      obj1.translateY = diff - value * closure_3.get();
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items31 = [tmp110, tmp111, tmp112, tmp113];
  ConjureEditorChatSheetTsx15.__closure = items31;
  ConjureEditorChatSheetTsx15.__workletHash = 16928910163465;
  ConjureEditorChatSheetTsx15.__initData = tmp109;
  const animatedStyle8 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    ConjureEditorChatSheetTsx15,
  );
  const tmp13Result30 = require("../../../../../_runtime/metro/01662__.js");
  sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const tmp13Result31 = require("../../../../../_runtime/metro/01662__.js");
  sharedValue1 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(false);
  const items32 = [docked, sharedValue, sharedValue1, onDragDismissKeyboard, onSnapChange, progress, bound1];
  memo = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const enabledResult = Gesture.Pan().enabled(!c1);
    const activeOffsetYResult = Gesture.Pan().enabled(!c1).activeOffsetY([-10, 10]);
    items = [closure_31, sharedValue, c0, sharedValue1];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp6, tmp7, tmp8, tmp9] = items;
    class ConjureEditorChatSheetTsx16 {
      constructor() {
        result = closure_0.set(closure_1.get());
        result1 = closure_2.set(false);
        return;
      }
    }
    const items1 = [tmp7, tmp8, tmp9];
    ConjureEditorChatSheetTsx16.__closure = items1;
    ConjureEditorChatSheetTsx16.__workletHash = 10711260691169;
    ConjureEditorChatSheetTsx16.__initData = tmp6;
    const failOffsetXResult = Gesture.Pan().enabled(!c1).activeOffsetY([-10, 10]).failOffsetX([-20, 20]);
    const items2 = [
      closure_32,
      bound1,
      c0,
      _mod1662.clamp,
      sharedValue,
      0.36,
      sharedValue1,
      _mod1715.scheduleOnRN,
      c3,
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
    class ConjureEditorChatSheetTsx17 {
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
    ConjureEditorChatSheetTsx17.__closure = items3;
    ConjureEditorChatSheetTsx17.__workletHash = 1168506709809;
    ConjureEditorChatSheetTsx17.__initData = tmp10;
    const onStartResult = Gesture.Pan()
      .enabled(!c1)
      .activeOffsetY([-10, 10])
      .failOffsetX([-20, 20])
      .onStart(ConjureEditorChatSheetTsx16);
    const items4 = [
      closure_33,
      sharedValue,
      c11,
      c0,
      spring_spring.withSpring,
      springPresets.springStandard,
      _mod1715.scheduleOnRN,
      c2,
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
    c8 = undefined;
    [tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29] = items4;
    class ConjureEditorChatSheetTsx18 {
      constructor(arg0, arg1) {
        value = closure_0.get();
        tmp2 = closure_1;
        str = "closed";
        if (value >= 0.5 * closure_1) {
          num = 1;
          str2 = "full";
          if (value < 0.5 * (tmp2 + 1)) {
            str2 = "peek";
          }
          str = str2;
        }
        if (arg1) {
          tmp10 = arg0;
          obj = closure_2;
          value1 = closure_2.get();
          if (arg0.velocityY < -closure_7) {
            str10 = "full";
            str11 = "full";
            if ("closed" === str) {
              num8 = 1;
              str12 = "peek";
              if (value1 > 0.5 * (tmp2 + 1)) {
                str12 = "full";
              }
              str11 = str12;
            }
            str5 = str11;
          } else if (arg0.velocityY > tmp12) {
            str7 = "full";
            str8 = "closed";
            if ("full" === str) {
              num7 = 0.7;
              str9 = "peek";
              if (value1 < 0.7 * tmp2) {
                str9 = "closed";
              }
              str8 = str9;
            }
            str5 = str8;
          } else {
            if ("closed" === str) {
              tmp15 = closure_8;
              result = tmp2 * closure_8;
              tmp13 = closure_8;
            } else {
              tmp13 = closure_8;
              num4 = 1;
              result = tmp2 * (1 - closure_8);
            }
            str5 = "closed";
            if (value1 >= result) {
              str6 = "full";
              if ("full" === str) {
                num6 = 1;
                sum = tmp2 + (1 - tmp2) * (1 - tmp13);
              } else {
                num5 = 1;
                sum = tmp2 + (1 - tmp2) * tmp13;
              }
              if (value1 < sum) {
                str6 = "peek";
              }
              str5 = str6;
            }
          }
          num9 = 1;
          str13 = "full";
          if ("full" !== str5) {
            str14 = "peek";
            num10 = 0;
            if ("peek" === str5) {
              num10 = tmp2;
            }
            num9 = num10;
          }
          tmp17 = closure_3;
          tmp18 = closure_4;
          result1 = obj.set(closure_3(num9, closure_4));
          tmp20 = closure_5;
          tmp21 = closure_6;
          tmp22 = closure_5(closure_6, str5);
          return;
        } else {
          num2 = 1;
          str3 = "full";
          if ("full" !== str) {
            str4 = "peek";
            num3 = 0;
            if ("peek" === str) {
              num3 = tmp2;
            }
            num2 = num3;
          }
          tmp3 = closure_2;
          tmp4 = closure_3;
          tmp5 = closure_4;
          result2 = closure_2.set(closure_3(num2, closure_4));
          tmp7 = closure_5;
          tmp8 = closure_6;
          tmp9 = closure_5(closure_6, str);
          return;
        }
      }
    }
    const items5 = [tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29];
    ConjureEditorChatSheetTsx18.__closure = items5;
    ConjureEditorChatSheetTsx18.__workletHash = 3919202599372;
    ConjureEditorChatSheetTsx18.__initData = tmp20;
    return Gesture.Pan()
      .enabled(!c1)
      .activeOffsetY([-10, 10])
      .failOffsetX([-20, 20])
      .onStart(ConjureEditorChatSheetTsx16)
      .onUpdate(ConjureEditorChatSheetTsx17)
      .onEnd(ConjureEditorChatSheetTsx18);
  }, items32);
  const items33 = [docked, "closed" !== snap, onSwipeSurface];
  memo1 = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    let tmp3 = !c1;
    if (!c1) {
      tmp3 = !closure_13;
    }
    if (tmp3) {
      tmp3 = null != c7;
    }
    const PanResult = Gesture.Pan();
    const enabledResult = Gesture.Pan().enabled(tmp3);
    const activeOffsetXResult = Gesture.Pan().enabled(tmp3).activeOffsetX([-20, 20]);
    items = [closure_34, c7, 36, 320, _mod1715.scheduleOnRN];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    [tmp7, tmp8, tmp9, tmp10, tmp11] = items;
    class ConjureEditorChatSheetTsx19 {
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
    ConjureEditorChatSheetTsx19.__closure = items1;
    ConjureEditorChatSheetTsx19.__workletHash = 16145771809714;
    ConjureEditorChatSheetTsx19.__initData = tmp7;
    return Gesture.Pan()
      .enabled(tmp3)
      .activeOffsetX([-20, 20])
      .failOffsetY([-10, 10])
      .onEnd(ConjureEditorChatSheetTsx19);
  }, items33);
  const items34 = [memo, memo1];
  const items35 = [docked, onClose];
  const memo2 = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    return Gesture.Race(memo, memo1);
  }, items34);
  let tmp121Result = null;
  const callback3 = obj.useCallback(() => {
    if (!c1) {
      _undefined5();
    }
  }, items35);
  if (!docked) {
    const obj4 = { style: StyleSheet.absoluteFill, pointerEvents: null, children: null };
    let str = "none";
    if (tmp20) {
      str = "auto";
    }
    obj4.pointerEvents = str;
    const obj5 = { style: null, pointerEvents: "none" };
    const items36 = [tmp.backdrop, animatedStyle2];
    obj5.style = items36;
    const items37 = [c8(tmp2(1662).View, obj5)];
    const obj6 = {
      style: StyleSheet.absoluteFill,
      onPress: onClose,
      accessible: false,
      importantForAccessibility: "no-hide-descendants",
    };
    items37[1] = c8(c5, obj6);
    obj4.children = items37;
    tmp121Result = tmp121(c7, obj4);
  }
  const items38 = [tmp121Result];
  const obj7 = {
    style: null,
    onLayout: callback,
    pointerEvents: "box-none",
    accessibilityViewIsModal: null,
    onAccessibilityEscape: null,
    children: null,
  };
  const items39 = [tmp.sheet, { top }, animatedStyle];
  obj7.style = items39;
  let tmp128 = !docked;
  if (!docked) {
    tmp128 = tmp20;
  }
  obj7.accessibilityViewIsModal = tmp128;
  obj7.onAccessibilityEscape = callback3;
  let tmp129 = null;
  if (!docked) {
    const obj8 = { style: null, pointerEvents: "none", children: null };
    const items40 = [tmp.chrome, animatedStyle1];
    obj8.style = items40;
    obj8.children = themeGradient;
    tmp129 = c8(tmp2(1662).View, obj8);
  }
  const items41 = [tmp129, ,];
  let tmp132Result = null;
  if (!docked) {
    const obj9 = { gesture: memo2, children: null };
    const obj10 = { style: tmp.overlay, children: null };
    const obj11 = { style: animatedStyle6 };
    const items42 = [c8(tmp2(1662).View, obj11), ,];
    const obj12 = { style: null, children: null };
    const items43 = [tmp.headerZone, animatedStyle3];
    obj12.style = items43;
    const obj13 = {
      style: null,
      onLayout: null,
      pointerEvents: null,
      accessibilityElementsHidden: null,
      importantForAccessibility: null,
      children: null,
    };
    const items44 = [tmp.headerLayer, animatedStyle4];
    obj13.style = items44;
    obj13.onLayout = callback1;
    let str3 = "box-none";
    if (tmp20) {
      str3 = "none";
    }
    obj13.pointerEvents = str3;
    obj13.accessibilityElementsHidden = tmp20;
    let str5 = "auto";
    if (tmp20) {
      str5 = "no-hide-descendants";
    }
    obj13.importantForAccessibility = str5;
    obj13.children = bar;
    const items45 = [c8(tmp2(1662).View, obj13), ,];
    const obj14 = {
      style: null,
      onLayout: null,
      pointerEvents: null,
      accessibilityElementsHidden: null,
      importantForAccessibility: null,
      children: null,
    };
    const items46 = [tmp.headerLayer, animatedStyle5];
    obj14.style = items46;
    obj14.onLayout = callback2;
    let str6 = "none";
    if (tmp20) {
      str6 = "box-none";
    }
    obj14.pointerEvents = str6;
    obj14.accessibilityElementsHidden = !tmp20;
    let str7 = "no-hide-descendants";
    if (tmp20) {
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
    const items47 = [c8(tmp13(5926).Text, obj16), , ,];
    const obj17 = { projectId, guildId, animate: tmp20 };
    items47[1] = c8(tmp2(19059), obj17);
    const obj18 = { projectId };
    items47[2] = c8(tmp2(19623), obj18);
    const obj19 = {
      variant: "icon-only",
      icon: c8(tmp13(11372).ChevronSmallDownIcon, {}),
      onPress: onClose,
      accessibilityLabel: null,
    };
    const intl2 = tmp13(1114).intl;
    obj19.accessibilityLabel = intl2.string(tmp13(1114).t.cpT0Cq);
    items47[3] = c8(tmp13(8273).IconButton, obj19);
    obj15.children = items47;
    obj14.children = tmp121(c7, obj15);
    items45[1] = c8(tmp2(1662).View, obj14);
    const obj20 = { style: null, pointerEvents: "none" };
    const items48 = [tmp.divider, animatedStyle1];
    obj20.style = items48;
    items45[2] = c8(tmp2(1662).View, obj20);
    obj12.children = items45;
    items42[1] = tmp121(tmp2(1662).View, obj12);
    const obj21 = {
      style: tmp.overlay,
      pointerEvents: "none",
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: c8(tmp13(7824).ActionSheetHeaderBar, {}),
    };
    items42[2] = c8(c7, obj21);
    obj10.children = items42;
    obj9.children = tmp121(c7, obj10);
    tmp132Result = tmp132(tmp13(7190).GestureDetector, obj9);
  }
  items41[1] = tmp132Result;
  const items49 = [tmp.body, ,];
  let num2 = 0;
  if (!docked) {
    num2 = tmp9;
  }
  const obj22 = {
    style: items49,
    pointerEvents: null,
    accessibilityElementsHidden: null,
    importantForAccessibility: null,
    children: null,
  };
  items49[1] = { marginTop: num2 };
  items49[2] = animatedStyle7;
  let str8 = "none";
  if (tmp21) {
    str8 = "box-none";
  }
  obj22.pointerEvents = str8;
  obj22.accessibilityElementsHidden = !tmp21;
  let str9 = "no-hide-descendants";
  if (tmp21) {
    str9 = "auto";
  }
  const obj23 = { children: null };
  obj22.importantForAccessibility = str9;
  const obj24 = { style: null, pointerEvents: "box-none", children };
  const items50 = [StyleSheet.absoluteFill, animatedStyle8];
  obj24.style = items50;
  obj22.children = c8(_modDef1662.View, obj24);
  items41[2] = c8(_modDef1662.View, obj22);
  obj7.children = items41;
  items38[1] = c9(_modDef1662.View, obj7);
  obj23.children = items38;
  return c9(c10, obj23);
}
export const CONJURE_CHAT_SHEET_PEEK_PROGRESS = 0.6;
export function sheetProgressForSnap(first2) {
  let num = 1;
  if ("full" !== first2) {
    let num2 = 0;
    if ("peek" === first2) {
      num2 = c11;
    }
    num = num2;
  }
  return num;
}
