// discord_app/modules/conjure/builder/native/ConjureEditorChatSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _mod1661 from "../../../../../_runtime/metro/01661__.js";
import _mod1714 from "../../../../../_runtime/metro/01714__.js";
import _modDef4434 from "../../intl/ConjureUntranslated.messages.js";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import spring_spring from "../../../../design/animation/reanimated/spring/spring.tsx";
import springPresets from "../../../../design/animation/reanimated/spring/springPresets.tsx";
import ChatInputUtils from "../../../../utils/native/ChatInputUtils.tsx";
import useKeyboardIsOpen from "../../../keyboard/native/useKeyboardIsOpen.tsx";
import LegacyBaseButton from "../../../../../_runtime/07091_LegacyBaseButton.js";
import ActionSheetHeaderBar from "../../../../design/components/Sheet/native/ActionSheetHeaderBar.native.tsx";
import useIsUsingClientThemeDefault from "../../../client_themes/native/useIsUsingClientTheme.tsx";
import ThemedGradientDefault from "../../../client_themes/native/ThemedGradient.tsx";
import ConjureActiveUsersFacepileDefault from "../../collaborators/native/ConjureActiveUsersFacepile.tsx";
import ConjureInviteButtonDefault from "../../collaborators/native/ConjureInviteButton.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const _modDef1661 = _mod1661;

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
const createStyles = fn(5299);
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
  gap: nativeDefault.space.PX_8,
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
let closure_12 = createStyles.createStyles(obj2);
let closure_14 = {
  code: "(function ConjureEditorChatSheetTsx1(){let[progress,travel]=this.__closure;return{transform:[{translateY:(1-progress.get())*travel}]};})",
};
let closure_15 = {
  code: "(function ConjureEditorChatSheetTsx2(){let[interpolate,progress,CHROME_FADE_END,Extrapolation]=this.__closure;return{opacity:interpolate(progress.get(),[0,CHROME_FADE_END],[0,1],Extrapolation.CLAMP)};})",
};
let closure_16 = {
  code: "(function ConjureEditorChatSheetTsx3(){let[progress]=this.__closure;return{opacity:progress.get()};})",
};
let closure_17 = {
  code: "(function ConjureEditorChatSheetTsx4(){let[interpolate,progress,barHeight,headerHeight]=this.__closure;return{height:interpolate(progress.get(),[0,1],[barHeight,headerHeight])};})",
};
let closure_18 = {
  code: "(function ConjureEditorChatSheetTsx5(){let[progress,HEADER_SWAP_THRESHOLD]=this.__closure;return progress.get()>HEADER_SWAP_THRESHOLD;})",
};
let closure_19 = {
  code: "(function ConjureEditorChatSheetTsx6(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?0:1,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?-HEADER_SWAP_OFFSET:0,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?HEADER_SWAP_SCALE:1,HEADER_SWAP_SPRING)}]};})",
};
let closure_20 = {
  code: "(function ConjureEditorChatSheetTsx7(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?1:0,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?0:HEADER_SWAP_OFFSET,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?1:HEADER_SWAP_SCALE,HEADER_SWAP_SPRING)}]};})",
};
let closure_21 = {
  code: "(function ConjureEditorChatSheetTsx8(){let[withSpring,headerSwapped,knobHeight,HEADER_SWAP_SPRING]=this.__closure;return withSpring(headerSwapped.get()?0:knobHeight,HEADER_SWAP_SPRING);})",
};
let closure_22 = {
  code: "(function ConjureEditorChatSheetTsx9(){let[knobSpace]=this.__closure;return{height:knobSpace.get()};})",
};
let closure_23 = {
  code: "(function ConjureEditorChatSheetTsx10(){let[docked,knobSpace,interpolate,progress,barHeight,headerHeight]=this.__closure;return docked?0:knobSpace.get()+interpolate(progress.get(),[0,1],[barHeight,headerHeight])-headerHeight;})",
};
let closure_24 = {
  code: "(function ConjureEditorChatSheetTsx11(){let[interpolate,progress,Extrapolation,bodyClip]=this.__closure;return{opacity:interpolate(progress.get(),[0,0.3],[0,1],Extrapolation.CLAMP),transform:[{translateY:bodyClip.get()}]};})",
};
let closure_25 = {
  code: "(function ConjureEditorChatSheetTsx12(){let[bodyClip]=this.__closure;return{transform:[{translateY:-bodyClip.get()}]};})",
};
let closure_26 = {
  code: "(function ConjureEditorChatSheetTsx13(){let[dragStart,progress,keyboardDismissed]=this.__closure;dragStart.set(Math.round(progress.get()));keyboardDismissed.set(false);})",
};
let closure_27 = {
  code: "(function ConjureEditorChatSheetTsx14(event){let[travel,progress,clamp,dragStart,KEYBOARD_DISMISS_PROGRESS,keyboardDismissed,scheduleOnRN,dismissKeyboardIfOpen]=this.__closure;if(travel>0)progress.set(clamp(dragStart.get()-event.translationY/travel,0,1));if(dragStart.get()===1&&progress.get()<=KEYBOARD_DISMISS_PROGRESS&&!keyboardDismissed.get()){keyboardDismissed.set(true);scheduleOnRN(dismissKeyboardIfOpen);}})",
};
let closure_28 = {
  code: "(function ConjureEditorChatSheetTsx15(event){let[dragStart,SETTLE_VELOCITY,progress,SETTLE_FRACTION,withSpring,springStandard,scheduleOnRN,onOpen,onClose]=this.__closure;const from=dragStart.get();let to=from;if(!event.canceled){if(event.velocityY<-SETTLE_VELOCITY)to=1;else if(event.velocityY>SETTLE_VELOCITY)to=0;else if(Math.abs(progress.get()-from)>SETTLE_FRACTION)to=1-from;}progress.set(withSpring(to,springStandard));if(to!==from)scheduleOnRN(to===1?onOpen:onClose);})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorChatSheet.tsx");

export default function ConjureEditorChatSheet(onRestingHeightChange) {
  ({ projectId, progress, open, docked } = onRestingHeightChange);
  c0 = docked;
  ({ top, onClose } = onRestingHeightChange);
  c1 = onClose;
  onRestingHeightChange = onRestingHeightChange.onRestingHeightChange;
  c2 = onRestingHeightChange;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  ({ guildId, onOpen, bar, children } = onRestingHeightChange);
  const tmp = closure_12();
  const tmp4 = useIsUsingClientThemeDefault();
  [tmp6, c3] = noop.useState(0);
  const tmp5 = _slicedToArray(noop.useState(0), 2);
  [tmp8, c4] = noop.useState(0);
  let tmp7 = _slicedToArray(noop.useState(0), 2);
  [tmp10, c5] = noop.useState(0);
  const callback = noop.useCallback((nativeEvent) => {
    _undefined4(nativeEvent.nativeEvent.layout.height);
  }, []);
  const callback1 = noop.useCallback((nativeEvent) => {
    _undefined5(nativeEvent.nativeEvent.layout.height);
  }, []);
  const callback2 = noop.useCallback((nativeEvent) => {
    _undefined6(nativeEvent.nativeEvent.layout.height);
  }, []);
  const tmp9 = _slicedToArray(noop.useState(0), 2);
  const token = useToken.useToken(nativeDefault.modules.mobile.SHEET_HANDLE_MARGIN_TOP);
  const sum = token + useToken.useToken(nativeDefault.modules.mobile.SHEET_HANDLE_HEIGHT) + token;
  let num = 0;
  if (!docked) {
    num = sum + tmp8 + useSafeAreaInsetsDefault().bottom;
  }
  c6 = num;
  items = [onRestingHeightChange, num];
  const effect = noop.useEffect(() => _undefined3(c6), items);
  if (bound <= 0) {
    let _Math = Math;
    bound = Math.max(0, useWindowDimensionsDefault().height - top);
  }
  const bound1 = Math.max(0, bound - num);
  let tmp20 = docked;
  if (!docked) {
    tmp20 = open;
  }
  const items1 = [closure_14, progress, bound1];
  c0 = undefined;
  c1 = undefined;
  [tmp21, tmp22, tmp23] = items1;
  class ConjureEditorChatSheetTsx1 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateY: (1 - closure_0.get()) * closure_1 };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items2 = [tmp22, tmp23];
  ConjureEditorChatSheetTsx1.__closure = items2;
  ConjureEditorChatSheetTsx1.__workletHash = 4916208610005;
  ConjureEditorChatSheetTsx1.__initData = tmp21;
  const animatedStyle = _mod1661.useAnimatedStyle(ConjureEditorChatSheetTsx1);
  const tmp14Result = _mod1661;
  const items3 = [closure_15, _mod1661.interpolate, progress, 0.05, _mod1661.Extrapolation];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp25, tmp26, tmp27, tmp28, tmp29] = items3;
  class ConjureEditorChatSheetTsx2 {
    constructor() {
      obj = { opacity: null };
      items = [0];
      items[1] = closure_2;
      obj.opacity = closure_0(closure_1.get(), items, [0, 1], closure_3.CLAMP);
      return obj;
    }
  }
  const items4 = [tmp26, tmp27, tmp28, tmp29];
  ConjureEditorChatSheetTsx2.__closure = items4;
  ConjureEditorChatSheetTsx2.__workletHash = 17270676565712;
  ConjureEditorChatSheetTsx2.__initData = tmp25;
  const animatedStyle1 = _mod1661.useAnimatedStyle(ConjureEditorChatSheetTsx2);
  const tmp14Result15 = _mod1661;
  const items5 = [closure_16, progress];
  c0 = undefined;
  [tmp31, tmp32] = items5;
  class ConjureEditorChatSheetTsx3 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items6 = [tmp32];
  ConjureEditorChatSheetTsx3.__closure = items6;
  ConjureEditorChatSheetTsx3.__workletHash = 6424366759068;
  ConjureEditorChatSheetTsx3.__initData = tmp31;
  const animatedStyle2 = _mod1661.useAnimatedStyle(ConjureEditorChatSheetTsx3);
  const tmp14Result16 = _mod1661;
  const items7 = [closure_17, _mod1661.interpolate, progress, tmp8, tmp10];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp34, tmp35, tmp36, tmp37, tmp38] = items7;
  class ConjureEditorChatSheetTsx4 {
    constructor() {
      obj = { height: null };
      items = [,];
      items[0] = closure_2;
      items[1] = closure_3;
      obj.height = closure_0(closure_1.get(), [0, 1], items);
      return obj;
    }
  }
  const items8 = [tmp35, tmp36, tmp37, tmp38];
  ConjureEditorChatSheetTsx4.__closure = items8;
  ConjureEditorChatSheetTsx4.__workletHash = 13115714815569;
  ConjureEditorChatSheetTsx4.__initData = tmp34;
  const animatedStyle3 = _mod1661.useAnimatedStyle(ConjureEditorChatSheetTsx4);
  const tmp14Result17 = _mod1661;
  const items9 = [closure_18, progress, 0.25];
  c0 = undefined;
  c1 = undefined;
  [tmp40, tmp41, tmp42] = items9;
  class ConjureEditorChatSheetTsx5 {
    constructor() {
      return closure_0.get() > closure_1;
    }
  }
  const items10 = [tmp41, tmp42];
  ConjureEditorChatSheetTsx5.__closure = items10;
  ConjureEditorChatSheetTsx5.__workletHash = 11032032626189;
  ConjureEditorChatSheetTsx5.__initData = tmp40;
  const derivedValue = _mod1661.useDerivedValue(ConjureEditorChatSheetTsx5);
  const tmp14Result18 = _mod1661;
  const items11 = [closure_19, derivedValue, spring_spring.withSpring, closure_11, 30, 0.9];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp45, tmp46, tmp47, tmp48, tmp49, tmp50] = items11;
  class ConjureEditorChatSheetTsx6 {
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
  const items12 = [tmp46, tmp47, tmp48, tmp49, tmp50];
  ConjureEditorChatSheetTsx6.__closure = items12;
  ConjureEditorChatSheetTsx6.__workletHash = 1748695916584;
  ConjureEditorChatSheetTsx6.__initData = tmp45;
  const animatedStyle4 = _mod1661.useAnimatedStyle(ConjureEditorChatSheetTsx6);
  const tmp14Result19 = _mod1661;
  const items13 = [closure_20, derivedValue, spring_spring.withSpring, closure_11, 30, 0.9];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp52, tmp53, tmp54, tmp55, tmp56, tmp57] = items13;
  class ConjureEditorChatSheetTsx7 {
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
  const items14 = [tmp53, tmp54, tmp55, tmp56, tmp57];
  ConjureEditorChatSheetTsx7.__closure = items14;
  ConjureEditorChatSheetTsx7.__workletHash = 8576513286340;
  ConjureEditorChatSheetTsx7.__initData = tmp52;
  const animatedStyle5 = _mod1661.useAnimatedStyle(ConjureEditorChatSheetTsx7);
  const tmp14Result20 = _mod1661;
  const items15 = [closure_21, spring_spring.withSpring, derivedValue, sum, closure_11];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp59, tmp60, tmp61, tmp62, tmp63] = items15;
  class ConjureEditorChatSheetTsx8 {
    constructor() {
      tmp = closure_0;
      num = 0;
      if (!closure_1.get()) {
        num = closure_2;
      }
      return tmp(num, closure_3);
    }
  }
  const items16 = [tmp60, tmp61, tmp62, tmp63];
  ConjureEditorChatSheetTsx8.__closure = items16;
  ConjureEditorChatSheetTsx8.__workletHash = 16871545056326;
  ConjureEditorChatSheetTsx8.__initData = tmp59;
  const derivedValue1 = _mod1661.useDerivedValue(ConjureEditorChatSheetTsx8);
  const tmp14Result21 = _mod1661;
  const items17 = [closure_22, derivedValue1];
  c0 = undefined;
  [tmp65, tmp66] = items17;
  class ConjureEditorChatSheetTsx9 {
    constructor() {
      obj = { height: closure_0.get() };
      return obj;
    }
  }
  const items18 = [tmp66];
  ConjureEditorChatSheetTsx9.__closure = items18;
  ConjureEditorChatSheetTsx9.__workletHash = 4445313811600;
  ConjureEditorChatSheetTsx9.__initData = tmp65;
  const animatedStyle6 = _mod1661.useAnimatedStyle(ConjureEditorChatSheetTsx9);
  const tmp14Result22 = _mod1661;
  const items19 = [closure_23, docked, derivedValue1, _mod1661.interpolate, progress, tmp8, tmp10];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp68, tmp69, tmp70, tmp71, tmp72, tmp73, tmp74] = items19;
  class ConjureEditorChatSheetTsx10 {
    constructor() {
      num = 0;
      if (!closure_0) {
        tmp = closure_1;
        tmp3 = closure_2;
        tmp4 = closure_3;
        value = closure_1.get();
        tmp5 = closure_4;
        items = [,];
        items[0] = closure_4;
        tmp6 = closure_5;
        items[1] = closure_5;
        num = value + closure_2(closure_3.get(), [0, 1], items) - closure_5;
      }
      return num;
    }
  }
  const items20 = [tmp69, tmp70, tmp71, tmp72, tmp73, tmp74];
  ConjureEditorChatSheetTsx10.__closure = items20;
  ConjureEditorChatSheetTsx10.__workletHash = 13985696730189;
  ConjureEditorChatSheetTsx10.__initData = tmp68;
  const derivedValue2 = _mod1661.useDerivedValue(ConjureEditorChatSheetTsx10);
  const tmp14Result23 = _mod1661;
  const items21 = [closure_24, _mod1661.interpolate, progress, _mod1661.Extrapolation, derivedValue2];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp76, tmp77, tmp78, tmp79, tmp80] = items21;
  class ConjureEditorChatSheetTsx11 {
    constructor() {
      obj = { opacity: closure_0(closure_1.get(), [0, 0.3], [0, 1], closure_2.CLAMP), transform: null };
      obj1 = { translateY: closure_3.get() };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items22 = [tmp77, tmp78, tmp79, tmp80];
  ConjureEditorChatSheetTsx11.__closure = items22;
  ConjureEditorChatSheetTsx11.__workletHash = 1693476848777;
  ConjureEditorChatSheetTsx11.__initData = tmp76;
  const animatedStyle7 = _mod1661.useAnimatedStyle(ConjureEditorChatSheetTsx11);
  const tmp14Result24 = _mod1661;
  const items23 = [closure_25, derivedValue2];
  c0 = undefined;
  [tmp82, tmp83] = items23;
  class ConjureEditorChatSheetTsx12 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateY: -closure_0.get() };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items24 = [tmp83];
  ConjureEditorChatSheetTsx12.__closure = items24;
  ConjureEditorChatSheetTsx12.__workletHash = 13075561178609;
  ConjureEditorChatSheetTsx12.__initData = tmp82;
  const animatedStyle8 = _mod1661.useAnimatedStyle(ConjureEditorChatSheetTsx12);
  const tmp14Result25 = _mod1661;
  const sharedValue = _mod1661.useSharedValue(0);
  const tmp14Result26 = _mod1661;
  const sharedValue1 = _mod1661.useSharedValue(false);
  const tmp14Result27 = _mod1661;
  const obj4 = {
    enabled: !docked,
    activeOffsetY: [-10, 10],
    failOffsetX: [-20, 20],
    onActivate: null,
    onUpdate: null,
    onDeactivate: null,
  };
  const items25 = [closure_26, sharedValue, progress, sharedValue1];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp87, tmp88, tmp89, tmp90] = items25;
  class ConjureEditorChatSheetTsx13 {
    constructor() {
      result = closure_0.set(Math.round(closure_1.get()));
      result1 = closure_2.set(false);
      return;
    }
  }
  const items26 = [tmp88, tmp89, tmp90];
  ConjureEditorChatSheetTsx13.__closure = items26;
  ConjureEditorChatSheetTsx13.__workletHash = 16829118875033;
  ConjureEditorChatSheetTsx13.__initData = tmp87;
  obj4.onActivate = ConjureEditorChatSheetTsx13;
  const items27 = [
    closure_27,
    bound1,
    progress,
    _mod1661.clamp,
    sharedValue,
    0.5,
    sharedValue1,
    _mod1714.scheduleOnRN,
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
  [tmp91, tmp92, tmp93, tmp94, tmp95, tmp96, tmp97, tmp98, tmp99] = items27;
  class ConjureEditorChatSheetTsx14 {
    constructor(arg0) {
      if (closure_0 > 0) {
        tmp2 = onRestingHeightChange;
        tmp3 = closure_1;
        tmp4 = closure_2;
        tmp5 = closure_3;
        num = 1;
        result = closure_1.set(closure_2(closure_3.get() - onRestingHeightChange.translationY / tmp, 0, 1));
      }
      tmp7 = 1 === closure_3.get();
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
  const items28 = [tmp92, tmp93, tmp94, tmp95, tmp96, tmp97, tmp98, tmp99];
  ConjureEditorChatSheetTsx14.__closure = items28;
  ConjureEditorChatSheetTsx14.__workletHash = 10431620919230;
  ConjureEditorChatSheetTsx14.__initData = tmp91;
  obj4.onUpdate = ConjureEditorChatSheetTsx14;
  const items29 = [
    closure_28,
    sharedValue,
    800,
    progress,
    0.2,
    spring_spring.withSpring,
    springPresets.springStandard,
    _mod1714.scheduleOnRN,
    onOpen,
    onClose,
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
  [tmp100, tmp101, tmp102, tmp103, tmp104, tmp105, tmp106, tmp107, tmp108, tmp109] = items29;
  class ConjureEditorChatSheetTsx15 {
    constructor(arg0) {
      value = closure_0.get();
      tmp2 = value;
      if (!onRestingHeightChange.canceled) {
        num = 1;
        num2 = 1;
        if (onRestingHeightChange.velocityY >= -closure_1) {
          num3 = 0;
          if (onRestingHeightChange.velocityY <= tmp3) {
            tmp4 = globalThis;
            _Math = Math;
            tmp5 = closure_2;
            tmp6 = closure_3;
            diff = value;
            if (Math.abs(closure_2.get() - value) > closure_3) {
              diff = 1 - value;
            }
            num3 = diff;
          }
          num2 = num3;
        }
        tmp2 = num2;
      }
      result = closure_2.set(closure_4(tmp2, closure_5));
      if (tmp2 === value) {
        return;
      } else {
        num4 = 1;
        tmp9 = closure_6(1 === tmp2 ? closure_7 : closure_8);
      }
      return;
    }
  }
  const items30 = [tmp101, tmp102, tmp103, tmp104, tmp105, tmp106, tmp107, tmp108, tmp109];
  ConjureEditorChatSheetTsx15.__closure = items30;
  ConjureEditorChatSheetTsx15.__workletHash = 12220638680504;
  ConjureEditorChatSheetTsx15.__initData = tmp100;
  obj4.onDeactivate = ConjureEditorChatSheetTsx15;
  const items31 = [docked, onClose];
  const panGesture = LegacyBaseButton.usePanGesture(obj4);
  let tmp115Result = null;
  const callback3 = noop.useCallback(() => {
    if (!c0) {
      _undefined2();
    }
  }, items31);
  if (!docked) {
    const obj5 = { style: null, pointerEvents: null, children: null };
    const items32 = [tmp.backdrop, animatedStyle2];
    obj5.style = items32;
    let str = "none";
    if (open) {
      str = "auto";
    }
    obj5.pointerEvents = str;
    const obj6 = {
      style: StyleSheet.absoluteFill,
      onPress: onClose,
      accessible: false,
      importantForAccessibility: "no-hide-descendants",
    };
    obj5.children = React5(hasOwnProperty, obj6);
    tmp115Result = React5(_modDef1661.View, obj5);
  }
  const items33 = [tmp115Result];
  const obj7 = {
    style: null,
    onLayout: callback,
    pointerEvents: "box-none",
    accessibilityViewIsModal: null,
    onAccessibilityEscape: null,
    children: null,
  };
  const items34 = [tmp.sheet, { top }, animatedStyle];
  obj7.style = items34;
  let tmp118 = !docked;
  if (!docked) {
    tmp118 = open;
  }
  obj7.accessibilityViewIsModal = tmp118;
  obj7.onAccessibilityEscape = callback3;
  let tmp120Result2 = null;
  if (!docked) {
    const obj8 = { style: null, pointerEvents: "none", children: null };
    const items35 = [tmp.chrome, animatedStyle1];
    obj8.style = items35;
    let tmp120Result = null;
    if (tmp4) {
      tmp120Result = React5(ThemedGradientDefault, { absolute: true, mix: true });
    }
    obj8.children = tmp120Result;
    tmp120Result2 = React5(_modDef1661.View, obj8);
  }
  const items36 = [tmp120Result2, ,];
  let tmp123Result = null;
  if (!docked) {
    const obj9 = { gesture: panGesture, children: null };
    const obj10 = { style: tmp.overlay, children: null };
    const obj11 = { style: animatedStyle6 };
    const items37 = [React5(_modDef1661.View, obj11), ,];
    const obj12 = { style: null, children: null };
    const items38 = [tmp.headerZone, animatedStyle3];
    obj12.style = items38;
    const obj13 = {
      style: null,
      onLayout: null,
      pointerEvents: null,
      accessibilityElementsHidden: null,
      importantForAccessibility: null,
      children: null,
    };
    const items39 = [tmp.headerLayer, animatedStyle4];
    obj13.style = items39;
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
    const items40 = [React5(_modDef1661.View, obj13), ,];
    const obj14 = {
      style: null,
      onLayout: null,
      pointerEvents: null,
      accessibilityElementsHidden: null,
      importantForAccessibility: null,
      children: null,
    };
    const items41 = [tmp.headerLayer, animatedStyle5];
    obj14.style = items41;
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
    const intl = util.intl;
    obj16.children = intl.string(_modDef4434.ottGOH);
    const items42 = [React5(Text_Text.Text, obj16), ,];
    const obj17 = { projectId, guildId };
    items42[1] = React5(ConjureActiveUsersFacepileDefault, obj17);
    const obj18 = { projectId };
    items42[2] = React5(ConjureInviteButtonDefault, obj18);
    obj15.children = items42;
    obj14.children = React6(View, obj15);
    items40[1] = React5(_modDef1661.View, obj14);
    const obj19 = { style: null, pointerEvents: "none" };
    const items43 = [tmp.divider];
    class ConjureEditorChatSheetTsx1 {
      constructor() {
        obj = { transform: null };
        obj1 = { translateY: (1 - closure_0.get()) * closure_1 };
        items = [];
        items[0] = obj1;
        obj.transform = items;
        return obj;
      }
    }
    obj19.style = items43;
    items40[2] = React5(_modDef1661.View, obj19);
    obj12.children = items40;
    items37[1] = React6(_modDef1661.View, obj12);
    const obj20 = {
      style: tmp.overlay,
      pointerEvents: "none",
      accessible: false,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: React5(ActionSheetHeaderBar.ActionSheetHeaderBar, {}),
    };
    items37[2] = React5(View, obj20);
    obj10.children = items37;
    obj9.children = React6(View, obj10);
    tmp123Result = React5(LegacyBaseButton.GestureDetector, obj9);
  }
  items36[1] = tmp123Result;
  const items44 = [tmp.body, ,];
  let num2 = 0;
  if (!docked) {
    num2 = tmp10;
  }
  const obj21 = {
    style: items44,
    pointerEvents: null,
    accessibilityElementsHidden: null,
    importantForAccessibility: null,
    children: null,
  };
  items44[1] = { marginTop: num2 };
  items44[2] = animatedStyle7;
  let str8 = "none";
  if (tmp20) {
    str8 = "box-none";
  }
  obj21.pointerEvents = str8;
  obj21.accessibilityElementsHidden = !tmp20;
  let str9 = "no-hide-descendants";
  if (tmp20) {
    str9 = "auto";
  }
  const obj22 = { children: null };
  obj21.importantForAccessibility = str9;
  const obj23 = { style: null, pointerEvents: "box-none", children };
  const items45 = [StyleSheet.absoluteFill, animatedStyle8];
  obj23.style = items45;
  obj21.children = React5(_modDef1661.View, obj23);
  items36[2] = React5(_modDef1661.View, obj21);
  obj7.children = items36;
  items33[1] = React6(_modDef1661.View, obj7);
  obj22.children = items33;
  return React6(refs, obj22);
}
