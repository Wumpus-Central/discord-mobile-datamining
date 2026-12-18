// discord_app/modules/voice_panel/native/pip/VoicePanelPIPPushToTalkOverlay.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1714 from "../../../../../_runtime/metro/01714__.js";
import NativeViewDefault from "../../../core/native/NativeView.tsx";
import LegacyBaseButton from "../../../../../_runtime/07119_LegacyBaseButton.js";
import MediaEngineActionCreators from "../../../media_engine/MediaEngineActionCreators.tsx";
import VoicePanelStateContextDefault from "../VoicePanelStateContext.tsx";
import usePushToTalkAccessibilityActionsDefault from "../usePushToTalkAccessibilityActions.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import MediaEngineStore from "../../../../stores/MediaEngineStore.tsx";
import module_1661_mod from "../../../../../_runtime/metro/01661__.js";

const require = globalThis.__r;

const _modDef20471 = tmp4(20471);
require = fn;
const PUSH_TO_TALK_PIP_PHYSICS = fn(11800).PUSH_TO_TALK_PIP_PHYSICS;
const jsxProd = fn(21);
({ jsx: metroImportDefault, Fragment: closure_8, jsxs: closure_9 } = jsxProd);
let module_1661 = module_1661_mod;
const NativeView = module_1661.createAnimatedComponent(NativeViewDefault);
let module_1661 = module_1661_mod;
let closure_11 = module_1661.createAnimatedComponent(fn(1189).Icon);
const hitSlop = { top: 6, bottom: 6, left: 6, right: 6 };
const createStyles = fn(5327);
let obj = { iconContainer: null, overlay: null };
let size = {
  position: "absolute",
  width: 32,
  height: 32,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: nativeDefault.radii.round,
};
obj.iconContainer = size;
let obj2 = {};
const merged = Object.assign(fn(17).StyleSheet.absoluteFillObject);
obj2.backgroundColor = nativeDefault.colors.BLACK;
obj.overlay = obj2;
let closure_13 = createStyles.createStyles(obj);
let closure_14 = {
  code: "(function VoicePanelPIPPushToTalkOverlayTsx1(){let[isPushingToTalk,EXPANDED_ICON_SIZE,BASE_ICON_SIZE,withSpring,PUSH_TO_TALK_PIP_PHYSICS,white]=this.__closure;const padding=isPushingToTalk.get()?8*EXPANDED_ICON_SIZE/BASE_ICON_SIZE+8:8;return{right:withSpring(padding,PUSH_TO_TALK_PIP_PHYSICS),bottom:withSpring(padding,PUSH_TO_TALK_PIP_PHYSICS),transform:[{scale:withSpring(isPushingToTalk.get()?EXPANDED_ICON_SIZE/BASE_ICON_SIZE:1,PUSH_TO_TALK_PIP_PHYSICS)}],backgroundColor:withSpring(isPushingToTalk.get()?white:'rgba(0, 0, 0, 0.54)',PUSH_TO_TALK_PIP_PHYSICS)};})",
};
let closure_15 = {
  code: "(function VoicePanelPIPPushToTalkOverlayTsx2(){let[withSpring,isPushingToTalk,black,white,PUSH_TO_TALK_PIP_PHYSICS]=this.__closure;return{tintColor:withSpring(isPushingToTalk.get()?black:white,PUSH_TO_TALK_PIP_PHYSICS)};})",
};
let closure_16 = {
  code: "(function VoicePanelPIPPushToTalkOverlayTsx3(){let[withSpring,isPushingToTalk,PUSH_TO_TALK_PIP_PHYSICS,getVoicePanelPIPBorderRadius,workletPipStateWidth,workletPipStateHeight,isDockEnabled]=this.__closure;return{opacity:withSpring(isPushingToTalk.get()?0.5:0,PUSH_TO_TALK_PIP_PHYSICS),borderRadius:getVoicePanelPIPBorderRadius(workletPipStateWidth,workletPipStateHeight,isDockEnabled)};})",
};
let closure_17 = {
  code: "(function VoicePanelPIPPushToTalkOverlayTsx4(event,success){let[scheduleOnRN,handlePushToTalk]=this.__closure;if(!success){return;}scheduleOnRN(handlePushToTalk,false);})",
};
let closure_18 = {
  code: "(function VoicePanelPIPPushToTalkOverlayTsx5(){let[scheduleOnRN,handlePushToTalk]=this.__closure;scheduleOnRN(handlePushToTalk,true);})",
};
let closure_19 = {
  code: "(function VoicePanelPIPPushToTalkOverlayTsx6(){let[scheduleOnRN,handlePushToTalk]=this.__closure;scheduleOnRN(handlePushToTalk,false);})",
};
size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/pip/VoicePanelPIPPushToTalkOverlay.tsx");

export default function VoicePanelPIPPushToTalkOverlay() {
  const pIPState = require("VoicePanelPIPStateContext").usePIPState();
  const tmp5 = closure_13();
  closure_129_1 = undefined;
  let obj = require("VoicePanelPIPStateContext");
  const obj2 = noop;
  const sharedValue = require("../../../../../_runtime/metro/01661__.js").useSharedValue(false);
  closure_129_0 = sharedValue;
  const obj3 = require("../../../../../_runtime/metro/01661__.js");
  [tmp8, closure_129_1] = noop.useState(false);
  closure_129_2 = noop.useRef(false);
  items = [sharedValue];
  const callback = noop.useCallback((current) => {
    if (current !== _undefined3.current) {
      _undefined3.current = current;
      MediaEngineActionCreators.setPushToTalkState(MediaEngineStore.getMediaEngine(), current);
      const result = _undefined.set(current);
      _undefined2(current);
    }
  }, items);
  closure_129_3 = callback;
  let items1 = [callback];
  const effect = noop.useEffect(() => () => _undefined4(false), items1);
  let items2 = [sharedValue, tmp8, callback];
  const tmp11 = _slicedToArray(items2, 3);
  [tmp12, tmp13] = tmp11;
  _require = tmp13;
  const tmp15 = usePushToTalkAccessibilityActionsDefault(tmp13, tmp11[2]);
  const accessibilityActions = tmp15.accessibilityActions;
  const onAccessibilityAction = tmp15.onAccessibilityAction;
  _slicedToArray = onAccessibilityAction;
  let items3 = [tmp11[2], tmp13];
  const callback1 = noop.useCallback(() => _undefined2(!c0), items3);
  noop = callback1;
  let items4 = [accessibilityActions];
  let items5 = [callback1, onAccessibilityAction];
  const memo = noop.useMemo(() => {
    if (obj.isIOS()) {
      items = c2;
    } else {
      items = [{ name: "activate" }];
      HermesBuiltin.arraySpread(c2, 1);
    }
    return items;
  }, items4);
  const callback2 = noop.useCallback((nativeEvent) => {
    if ("activate" !== nativeEvent.nativeEvent.actionName) {
      _undefined4(nativeEvent);
    } else {
      _undefined5();
    }
  }, items5);
  const WHITE = nativeDefault.unsafe_rawColors.WHITE;
  const tmp7 = _slicedToArray(noop.useState(false), 2);
  const items6 = [closure_14, tmp12, 48, 32, require("spring/spring").withSpring, c6, WHITE];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  [tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26] = items6;
  class VoicePanelPIPPushToTalkOverlayTsx1 {
    constructor() {
      obj = closure_0;
      num = 8;
      if (closure_0.get()) {
        tmp = closure_1;
        tmp2 = closure_2;
        num = (8 * closure_1) / closure_2 + 8;
      }
      rect = {
        right: closure_3(num, closure_4),
        bottom: closure_3(num, closure_4),
        transform: null,
        backgroundColor: null,
      };
      tmp3 = closure_3;
      tmp4 = closure_4;
      num2 = 1;
      if (obj.get()) {
        tmp5 = closure_1;
        tmp6 = closure_2;
        num2 = closure_1 / closure_2;
      }
      obj1 = { scale: tmp3(num2, tmp4) };
      items = [];
      items[0] = obj1;
      rect.transform = items;
      str = "rgba(0, 0, 0, 0.54)";
      if (obj.get()) {
        str = closure_5;
      }
      rect.backgroundColor = tmp3(str, tmp4);
      return rect;
    }
  }
  const items7 = [tmp21, tmp22, tmp23, tmp24, tmp25, tmp26];
  VoicePanelPIPPushToTalkOverlayTsx1.__closure = items7;
  VoicePanelPIPPushToTalkOverlayTsx1.__workletHash = 2861747547438;
  VoicePanelPIPPushToTalkOverlayTsx1.__initData = tmp20;
  const animatedStyle = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(
    VoicePanelPIPPushToTalkOverlayTsx1,
  );
  const obj4 = require("../../../../../_runtime/metro/01661__.js");
  const items8 = [
    closure_15,
    require("spring/spring").withSpring,
    tmp12,
    nativeDefault.unsafe_rawColors.BLACK,
    WHITE,
    c6,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  [tmp28, tmp29, tmp30, tmp31, tmp32, tmp33] = items8;
  class VoicePanelPIPPushToTalkOverlayTsx2 {
    constructor() {
      tmp = closure_0;
      obj = { tintColor: tmp(closure_1.get() ? closure_2 : closure_3, closure_4) };
      return obj;
    }
  }
  const items9 = [tmp29, tmp30, tmp31, tmp32, tmp33];
  VoicePanelPIPPushToTalkOverlayTsx2.__closure = items9;
  VoicePanelPIPPushToTalkOverlayTsx2.__workletHash = 7041857478120;
  VoicePanelPIPPushToTalkOverlayTsx2.__initData = tmp28;
  const animatedStyle1 = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(
    VoicePanelPIPPushToTalkOverlayTsx2,
  );
  ({ height, width } = pIPState);
  const tmpResult = require("../../../../../_runtime/metro/01661__.js");
  const items10 = [
    closure_16,
    require("spring/spring").withSpring,
    tmp12,
    c6,
    require("VoicePanelPIPUtils").getVoicePanelPIPBorderRadius,
    width,
    height,
    noop.useContext(VoicePanelStateContextDefault).isDockEnabled,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  [tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42] = items10;
  class VoicePanelPIPPushToTalkOverlayTsx3 {
    constructor() {
      tmp = closure_0;
      num = 0;
      if (closure_1.get()) {
        num = 0.5;
      }
      obj = { opacity: tmp(num, closure_2), borderRadius: closure_3(closure_4, closure_5, closure_6) };
      return obj;
    }
  }
  const items11 = [tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42];
  VoicePanelPIPPushToTalkOverlayTsx3.__closure = items11;
  VoicePanelPIPPushToTalkOverlayTsx3.__workletHash = 2448236130450;
  VoicePanelPIPPushToTalkOverlayTsx3.__initData = tmp35;
  const items12 = [tmp11[2]];
  const animatedStyle2 = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(
    VoicePanelPIPPushToTalkOverlayTsx3,
  );
  const obj5 = { children: null };
  const obj6 = { pointerEvents: "none", style: null };
  const items13 = [tmp5.overlay, animatedStyle2];
  obj6.style = items13;
  const memo1 = obj2.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const Gesture2 = LegacyBaseButton.Gesture;
    const TapResult = Gesture2.Tap();
    items = [closure_17, _mod1714.scheduleOnRN, c1];
    c0 = undefined;
    c1 = undefined;
    [tmp4, tmp5, tmp6] = items;
    class VoicePanelPIPPushToTalkOverlayTsx4 {
      constructor(arg0, arg1) {
        if (arg1) {
          tmp = closure_0;
          tmp2 = closure_1;
          flag = false;
          tmp3 = closure_0(closure_1, false);
        }
        return;
      }
    }
    const items1 = [tmp5, tmp6];
    VoicePanelPIPPushToTalkOverlayTsx4.__closure = items1;
    VoicePanelPIPPushToTalkOverlayTsx4.__workletHash = 8199148800599;
    VoicePanelPIPPushToTalkOverlayTsx4.__initData = tmp4;
    const maxDistanceResult = Gesture2.Tap().maxDistance(30);
    const Gesture3 = LegacyBaseButton.Gesture;
    const onEndResult = Gesture2.Tap().maxDistance(30).onEnd(VoicePanelPIPPushToTalkOverlayTsx4);
    const PanResult = Gesture3.Pan();
    const result = Gesture3.Pan().maxPointers(1).shouldCancelWhenOutside(false);
    const items2 = [closure_18, _mod1714.scheduleOnRN, c1];
    c0 = undefined;
    c1 = undefined;
    [tmp8, tmp9, tmp10] = items2;
    class VoicePanelPIPPushToTalkOverlayTsx5 {
      constructor() {
        tmp = closure_0(closure_1, true);
        return;
      }
    }
    const items3 = [tmp9, tmp10];
    VoicePanelPIPPushToTalkOverlayTsx5.__closure = items3;
    VoicePanelPIPPushToTalkOverlayTsx5.__workletHash = 1980257520389;
    VoicePanelPIPPushToTalkOverlayTsx5.__initData = tmp8;
    const maxPointersResult = Gesture3.Pan().maxPointers(1);
    const items4 = [closure_19, _mod1714.scheduleOnRN, c1];
    c0 = undefined;
    c1 = undefined;
    [tmp11, tmp12, tmp13] = items4;
    class VoicePanelPIPPushToTalkOverlayTsx6 {
      constructor() {
        tmp = closure_0(closure_1, false);
        return;
      }
    }
    const items5 = [tmp12, tmp13];
    VoicePanelPIPPushToTalkOverlayTsx6.__closure = items5;
    VoicePanelPIPPushToTalkOverlayTsx6.__workletHash = 12119923250285;
    VoicePanelPIPPushToTalkOverlayTsx6.__initData = tmp11;
    return Gesture.Exclusive(
      onEndResult,
      result.onBegin(VoicePanelPIPPushToTalkOverlayTsx5).onFinalize(VoicePanelPIPPushToTalkOverlayTsx6),
    );
  }, items12);
  const items14 = [closure_7(NativeView, obj6)];
  const obj7 = { gesture: memo1, children: null };
  const obj8 = {
    style: null,
    hitSlop,
    accessible: true,
    accessibilityLabel: null,
    accessibilityRole: "togglebutton",
    accessibilityState: null,
    accessibilityActions: null,
    onAccessibilityAction: null,
    onAccessibilityTap: null,
    children: null,
  };
  const items15 = [tmp5.iconContainer, animatedStyle];
  obj8.style = items15;
  const intl = tmp(1114).intl;
  obj8.accessibilityLabel = intl.string(require("util").t.Q8gkVL);
  obj8.accessibilityState = { checked: tmp13 };
  obj8.accessibilityActions = memo;
  obj8.onAccessibilityAction = callback2;
  obj8.onAccessibilityTap = callback1;
  const tmpResult2 = require("../../../../../_runtime/metro/01661__.js");
  obj8.children = closure_7(closure_11, {
    style: animatedStyle1,
    size: require("native").Icon.Sizes.SMALL_20,
    source: _modDef20471,
    disableColor: true,
  });
  obj7.children = closure_7(NativeView, obj8);
  items14[1] = closure_7(require("LegacyBaseButton").GestureDetector, obj7);
  obj5.children = items14;
  return closure_9(closure_8, obj5);
}
