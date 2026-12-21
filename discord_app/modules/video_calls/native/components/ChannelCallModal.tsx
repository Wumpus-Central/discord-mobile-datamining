// discord_app/modules/video_calls/native/components/ChannelCallModal.tsx
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import _mod1714 from "../../../../../_runtime/metro/01714__.js";
import NavigationRouteUtils from "../../../main_tabs_v2/helpers/NavigationRouteUtils.native.tsx";
import useAnalyticsLocationsDefault from "../../../app_analytics/useAnalyticsLocations.tsx";
import PrivateChannelCallUtils from "../../../../utils/native/PrivateChannelCallUtils.tsx";
import VoiceChatHooks from "../../../voice_chat/VoiceChatHooks.tsx";
import RevealProvider from "RevealProvider.tsx";
import useIsActivityFocusedDefault from "../../../activities/useIsActivityFocused.tsx";
import CameraPreviewDefault from "CameraPreview.tsx";
import ChannelCallModalManagerDefault from "ChannelCallModalManager.tsx";
import ChannelCallNavigatorDefault from "ChannelCallNavigator.tsx";
import PanGestureAnimationsDefault from "../../../action_sheet/native/PanGestureAnimations.tsx";
import RouteManagerUtils from "../../../routing/native/RouteManagerUtils.tsx";
import useModalPanGestureDefault from "useModalPanGesture.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ChannelRTCStore from "../../../calls/ChannelRTCStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";

require = fn;
class ChannelCallCameraPreview {
  constructor(arg0) {
    channel = global.channel;
    tmp3 = closure_2;
    tmp = useIsVoiceChatFocused();
    tmp2 = closure_0;
    obj = closure_0(closure_2[9]);
    isConnectedToVoiceChannel = obj.useIsConnectedToVoiceChannel(channel);
    tmp5 = useChannelCallStore((focus) => focus.focus);
    obj2 = closure_0(closure_2[10]);
    revealProviderValue = obj2.useRevealProviderValue(tmp5, channel);
    tmp7 = closure_0(closure_2[11]);
    tmp9 = null;
    if (isConnectedToVoiceChannel) {
      tmp10 = jsx;
      obj1 = { value: null, children: null };
      obj1.value = revealProviderValue;
      tmp11 = closure_1;
      obj5 = { channel: null, participantScreenIsFocused: null, isChannelCallModalOpen: null };
      obj5.channel = channel;
      obj5.participantScreenIsFocused = !tmp;
      obj5.isChannelCallModalOpen = tmp8;
      obj1.children = jsx(closure_1(tmp3[12]), obj5);
      tmp9 = jsx(tmp2(tmp3[10]).RevealContext.Provider, obj1);
    }
    return tmp9;
  }
}
class ChannelCallModal {
  constructor(arg0) {
    channel = global.channel;
    obj = { channelId: channel.id, guildId: channel.guild_id };
    return jsx(closure_30, obj);
  }
}
const ChannelCallStore = fn(10002);
({
  useChannelCallOrientationHandlers: metroImportDefault,
  resetChannelCallStore: closure_8,
  useChannelCallStore: closure_9,
  setVoiceChatDrawerState: closure_10,
  useIsVoiceChatFocused: closure_11,
} = ChannelCallStore);
const VoiceChatDrawerState = fn(10003).VoiceChatDrawerState;
const Constants = fn(10009);
({ PAN_GESTURE_FAIL_OFFSET_Y: map1, SWIPE_TO_CHAT_ACTIVE_OFFSET: closure_14 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_15, jsxs: closure_16 } = jsxProd);
let closure_18 = noop.memo(function NavigatorContainer(arg0) {
  const channel = _slicedToArray(noop.useState(ChannelStore.getChannel(arg0.channelId)), 1)[0];
  closure_7(channel);
  items = [channel];
  const effect = noop.useEffect(() => {
    if (null != first) {
      ChannelCallModalManagerDefault.initialize(tmp);
      return () => {
        closure_1_1(14659).terminate();
        const obj = closure_1_1(14659);
        closure_1_1(10017).setHidden(false);
        const obj2 = closure_1_1(10017);
        if (!obj3.isModalOpen(closure_1_31)) {
          closure_1_8();
        }
        obj3 = channel(5444);
      };
    }
  }, items);
  let tmp4 = null;
  if (null != channel) {
    let obj = { channel };
    tmp4 = closure_15(ChannelCallNavigatorDefault, obj);
  }
  return tmp4;
});
let closure_19 = { code: "(function ChannelCallModalTsx1(){let[width]=this.__closure;return[0,-width];})" };
let closure_20 = {
  code: "(function ChannelCallModalTsx2(){let[scheduleOnRN,dismissKeyboard]=this.__closure;scheduleOnRN(dismissKeyboard);})",
};
let closure_21 = {
  code: "(function ChannelCallModalTsx3(){let[voiceChatDrawerStoreState]=this.__closure;return voiceChatDrawerStoreState;})",
};
let closure_22 = {
  code: "(function ChannelCallModalTsx4(){let[translateX,width]=this.__closure;translateX.set(-width);})",
};
let closure_23 = {
  code: "(function ChannelCallModalTsx5(){let[isSwipeToChatInProgress,translateX,width,voiceChatDrawerState,workletVoiceChatDrawerStateOpen,workletVoiceChatDrawerStateClosed,workletVoiceChatDrawerStateClosing,workletVoiceChatDrawerStateOpening]=this.__closure;const chatGestureFinished=!isSwipeToChatInProgress.get();const drawerIsInSettledPosition=translateX.get()===-width||translateX.get()===0;const chatOpen=voiceChatDrawerState.get()===workletVoiceChatDrawerStateOpen;const chatClosed=voiceChatDrawerState.get()===workletVoiceChatDrawerStateClosed;if(chatGestureFinished&&drawerIsInSettledPosition){return translateX.get()===-width?workletVoiceChatDrawerStateOpen:workletVoiceChatDrawerStateClosed;}else if(chatOpen&&translateX.get()>-width){return workletVoiceChatDrawerStateClosing;}else if(chatClosed&&translateX.get()<0){return workletVoiceChatDrawerStateOpening;}else{return null;}})",
};
let closure_24 = {
  code: "(function ChannelCallModalTsx6(state,previousState){let[scheduleOnRN,setVoiceChatDrawerState,channelId,workletVoiceChatDrawerStateOpen,transitionToVoiceRoute,guildId]=this.__closure;if(state===previousState)return;if(state!=null&&state!==previousState){scheduleOnRN(setVoiceChatDrawerState,channelId,state);if(state===workletVoiceChatDrawerStateOpen){scheduleOnRN(transitionToVoiceRoute,guildId,channelId);}}})",
};
let closure_25 = {
  code: "(function ChannelCallModalTsx7(){let[voiceChatDrawerState]=this.__closure;return voiceChatDrawerState.get();})",
};
let closure_26 = {
  code: "(function ChannelCallModalTsx8(drawerState,drawerStatePrev){let[workletVoiceChatDrawerStateClosed,workletVoiceChatDrawerStateOpen,translateX,withPanGestureTiming]=this.__closure;if(drawerState===workletVoiceChatDrawerStateClosed&&drawerStatePrev===workletVoiceChatDrawerStateOpen){translateX.set(withPanGestureTiming(0));}})",
};
let closure_27 = {
  code: "(function ChannelCallModalTsx9(){let[interpolate,translateY,maxVerticalTranslate]=this.__closure;return{flex:1,transform:[{translateY:interpolate(translateY.get(),[0,maxVerticalTranslate],[0,maxVerticalTranslate])}]};})",
};
let closure_28 = {
  code: "(function ChannelCallModalTsx10(){let[immediate,translateX,width,withPanGestureTiming]=this.__closure;if(immediate===true){translateX.set(-width);}else{translateX.set(withPanGestureTiming(-width));}})",
};
let closure_29 = {
  code: "(function ChannelCallModalTsx11(){let[translateX,withPanGestureTiming]=this.__closure;translateX.set(withPanGestureTiming(0));})",
};
let closure_30 = noop.memo(function SwipeableCallModal(channelId) {
  channelId = channelId.channelId;
  _require = channelId;
  const guildId = channelId.guildId;
  noop = undefined;
  c6 = undefined;
  c7 = undefined;
  let obj2;
  state = undefined;
  items = [c6];
  let items1 = [channelId];
  const stateFromStores = require("initialize").useStateFromStores(items, () => ChannelStore.getChannel(c0), items1);
  const ref = noop.useRef(undefined);
  importDefault = ref;
  const ref1 = noop.useRef(undefined);
  dependencyMap = ref1;
  const ref2 = noop.useRef(undefined);
  c3 = ref2;
  const ref3 = noop.useRef(undefined);
  noop = ref3;
  let obj = require("initialize");
  const sharedValue = require("../../../../../_runtime/metro/01661__.js").useSharedValue(0);
  c5 = sharedValue;
  const obj4 = require("../../../../../_runtime/metro/01661__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01661__.js").useSharedValue(0);
  const obj5 = require("../../../../../_runtime/metro/01661__.js");
  let items2 = [closure_21, state().voiceChatDrawerState];
  _require = undefined;
  [tmp9, tmp10] = items2;
  class ChannelCallModalTsx3 {
    constructor() {
      return closure_0;
    }
  }
  const items3 = [tmp10];
  ChannelCallModalTsx3.__closure = items3;
  ChannelCallModalTsx3.__workletHash = 15324156023248;
  ChannelCallModalTsx3.__initData = tmp9;
  const derivedValue = require("../../../../../_runtime/metro/01661__.js").useDerivedValue(ChannelCallModalTsx3);
  const size = useWindowDimensionsDefault();
  const width = size.width;
  c6 = width;
  const height = size.height;
  const obj6 = require("../../../../../_runtime/metro/01661__.js");
  const sharedValue2 = require("../../../../../_runtime/metro/01661__.js").useSharedValue(false);
  let result = 0.8 * height;
  const tmp15 = useIsActivityFocusedDefault(channelId);
  const tmpResult = require("../../../../../_runtime/metro/01661__.js");
  [tmp17, c7] = c3(noop.useState(false), 2);
  let tmp18 = !tmp15;
  if (!tmp15) {
    let isGuildStageVoiceResult;
    if (stateFromStores != null) {
      isGuildStageVoiceResult = stateFromStores.isGuildStageVoice();
    }
    tmp18 = !isGuildStageVoiceResult;
  }
  obj2 = { channelId, guildId };
  state = obj3.useRef(obj2);
  const effect = obj3.useEffect(() => {
    closure_9.current = obj2;
  });
  const items4 = [width, sharedValue];
  const effect1 = obj3.useEffect(() => {
    const current = ref.current;
    const channelId = current.channelId;
    let chatOpen = state.getState().voiceChatDrawerState === VoiceChatDrawerState.OPEN;
    if (!chatOpen) {
      chatOpen = ChannelRTCStore.getChatOpen(channelId);
    }
    if (chatOpen) {
      items = [closure_22, c5, c6];
      c0 = undefined;
      c1 = undefined;
      [tmp9, tmp10, tmp11] = items;
      class ChannelCallModalTsx4 {
        constructor() {
          result = closure_0.set(-closure_1);
          return;
        }
      }
      const items1 = [tmp10, tmp11];
      ChannelCallModalTsx4.__closure = items1;
      ChannelCallModalTsx4.__workletHash = 17212390568465;
      ChannelCallModalTsx4.__initData = tmp9;
      _mod1714.scheduleOnUI(ChannelCallModalTsx4);
      _mod1714.scheduleOnRN(RouteManagerUtils.transitionToVoiceRoute, current.guildId, channelId);
      const tmp3Result = _mod1714;
    }
  }, items4);
  const tmp16 = c3(noop.useState(false), 2);
  ({ CLOSED, OPEN } = VoiceChatDrawerState);
  ({ CLOSING, OPENING } = VoiceChatDrawerState);
  const tmp12Result = useAnalyticsLocationsDefault;
  const items5 = [closure_23, sharedValue2, sharedValue, width, derivedValue, OPEN, CLOSED, CLOSING, OPENING];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  [tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32] = items5;
  class ChannelCallModalTsx5 {
    constructor() {
      value = closure_0.get();
      obj = closure_1;
      tmp2 = closure_2;
      tmp3 = closure_1.get() === -closure_2;
      if (!tmp3) {
        num = 0;
        tmp3 = 0 === obj.get();
      }
      tmp5 = closure_4;
      value1 = closure_3.get();
      tmp7 = closure_5;
      value2 = closure_3.get();
      if (!value) {
        if (tmp3) {
          tmp8 = tmp7;
          if (obj.get() === -tmp2) {
            tmp8 = tmp5;
          }
          return tmp8;
        }
      }
      if (value1 !== tmp5) {
        tmp9 = null;
        if (value2 === tmp7) {
          num2 = 0;
          tmp9 = null;
          if (obj.get() < 0) {
            tmp9 = closure_7;
          }
        }
        tmp10 = tmp9;
      }
      tmp9 = closure_6;
      return;
    }
  }
  const items6 = [tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32];
  ChannelCallModalTsx5.__closure = items6;
  ChannelCallModalTsx5.__workletHash = 2756379478201;
  ChannelCallModalTsx5.__initData = tmp24;
  const items7 = [
    closure_24,
    require("../../../../../_runtime/metro/01714__.js").scheduleOnRN,
    closure_10,
    channelId,
    OPEN,
    require("RouteManagerUtils").transitionToVoiceRoute,
    guildId,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  c5 = undefined;
  [tmp33, tmp34, tmp35, tmp36, tmp37, tmp38, tmp39] = items7;
  class ChannelCallModalTsx6 {
    constructor(arg0, arg1) {
      tmp = channelId !== arg1;
      tmp2 = tmp;
      if (tmp) {
        tmp3 = null;
        tmp2 = null != channelId;
      }
      if (tmp2) {
        tmp2 = tmp;
      }
      if (tmp2) {
        tmp5 = closure_1;
        tmp4 = closure_0;
        tmp6 = closure_2;
        tmp7 = closure_0(closure_1, closure_2, channelId);
        tmp8 = closure_3;
        if (channelId === closure_3) {
          tmp9 = closure_4;
          tmp10 = closure_5;
          tmp4Result = tmp4(closure_4, closure_5, tmp6);
        }
      }
      return;
    }
  }
  const items8 = [tmp34, tmp35, tmp36, tmp37, tmp38, tmp39];
  ChannelCallModalTsx6.__closure = items8;
  ChannelCallModalTsx6.__workletHash = 10917579315789;
  ChannelCallModalTsx6.__initData = tmp33;
  const animatedReaction = require("../../../../../_runtime/metro/01661__.js").useAnimatedReaction(
    ChannelCallModalTsx5,
    ChannelCallModalTsx6,
  );
  const tmpResult5 = require("../../../../../_runtime/metro/01661__.js");
  const items9 = [closure_25, derivedValue];
  _require = undefined;
  [tmp41, tmp42] = items9;
  class ChannelCallModalTsx7 {
    constructor() {
      return closure_0.get();
    }
  }
  const items10 = [tmp42];
  ChannelCallModalTsx7.__closure = items10;
  ChannelCallModalTsx7.__workletHash = 1239997635149;
  ChannelCallModalTsx7.__initData = tmp41;
  const items11 = [closure_26, CLOSED, OPEN, sharedValue, require("PanGestureAnimations").withPanGestureTiming];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  [tmp43, tmp44, tmp45, tmp46, tmp47] = items11;
  class ChannelCallModalTsx8 {
    constructor(arg0, arg1) {
      tmp = channelId === closure_0;
      if (tmp) {
        tmp2 = arg1;
        tmp3 = closure_1;
        tmp = arg1 === closure_1;
      }
      if (tmp) {
        tmp4 = closure_2;
        tmp5 = closure_3;
        num = 0;
        result = closure_2.set(closure_3(0));
      }
      return;
    }
  }
  const items12 = [tmp44, tmp45, tmp46, tmp47];
  ChannelCallModalTsx8.__closure = items12;
  ChannelCallModalTsx8.__workletHash = 995779173477;
  ChannelCallModalTsx8.__initData = tmp43;
  const animatedReaction1 = require("../../../../../_runtime/metro/01661__.js").useAnimatedReaction(
    ChannelCallModalTsx7,
    ChannelCallModalTsx8,
  );
  let tmp49 = !tmp17;
  if (!tmp17) {
    tmp49 = !tmp15;
  }
  const tmpResult6 = require("../../../../../_runtime/metro/01661__.js");
  const items13 = [closure_19, width];
  _require = undefined;
  [tmp50, tmp51] = items13;
  class ChannelCallModalTsx1 {
    constructor() {
      items = [0];
      items[1] = -closure_0;
      return items;
    }
  }
  const items14 = [tmp51];
  ChannelCallModalTsx1.__closure = items14;
  ChannelCallModalTsx1.__workletHash = 14039317631813;
  ChannelCallModalTsx1.__initData = tmp50;
  const items15 = [closure_20, ,];
  const derivedValue1 = require("../../../../../_runtime/metro/01661__.js").useDerivedValue(ChannelCallModalTsx1);
  items15[1] = require("../../../../../_runtime/metro/01714__.js").scheduleOnRN;
  items15[2] = require("ChatInputUtils").dismissKeyboard;
  _require = undefined;
  importDefault = undefined;
  [tmp53, tmp54, tmp55] = items15;
  class ChannelCallModalTsx2 {
    constructor() {
      tmp = closure_0(closure_1);
      return;
    }
  }
  const items16 = [tmp54, tmp55];
  ChannelCallModalTsx2.__closure = items16;
  ChannelCallModalTsx2.__workletHash = 11314755717750;
  ChannelCallModalTsx2.__initData = tmp53;
  const callback = obj3.useCallback(ChannelCallModalTsx2, []);
  const obj7 = {
    lowerBounds: -width,
    upperBounds: 0,
    translate: sharedValue,
    vertical: false,
    snapPositions: derivedValue1,
    onStart: callback,
    isGestureInProgress: sharedValue2,
  };
  const tmpResult7 = require("../../../../../_runtime/metro/01661__.js");
  const obj13 = PanGestureAnimationsDefault({
    lowerBounds: -width,
    upperBounds: 0,
    translate: sharedValue,
    vertical: false,
    snapPositions: derivedValue1,
    onStart: callback,
    isGestureInProgress: sharedValue2,
  });
  const items17 = [-closure_13, closure_13];
  const enabledResult = PanGestureAnimationsDefault({
    lowerBounds: -width,
    upperBounds: 0,
    translate: sharedValue,
    vertical: false,
    snapPositions: derivedValue1,
    onStart: callback,
    isGestureInProgress: sharedValue2,
  }).enabled(tmp49);
  const items18 = [-closure_14, closure_14];
  const failOffsetYResult = PanGestureAnimationsDefault({
    lowerBounds: -width,
    upperBounds: 0,
    translate: sharedValue,
    vertical: false,
    snapPositions: derivedValue1,
    onStart: callback,
    isGestureInProgress: sharedValue2,
  })
    .enabled(tmp49)
    .failOffsetY(items17);
  const activeOffsetXResult = PanGestureAnimationsDefault({
    lowerBounds: -width,
    upperBounds: 0,
    translate: sharedValue,
    vertical: false,
    snapPositions: derivedValue1,
    onStart: callback,
    isGestureInProgress: sharedValue2,
  })
    .enabled(tmp49)
    .failOffsetY(items17)
    .activeOffsetX(items18);
  const obj8 = {
    gestureEnabled: tmp18,
    height,
    maxTranslate: result,
    thresholdTranslate: 0.5 * height,
    translateY: sharedValue1,
  };
  const withRefResult = PanGestureAnimationsDefault({
    lowerBounds: -width,
    upperBounds: 0,
    translate: sharedValue,
    vertical: false,
    snapPositions: derivedValue1,
    onStart: callback,
    isGestureInProgress: sharedValue2,
  })
    .enabled(tmp49)
    .failOffsetY(items17)
    .activeOffsetX(items18)
    .withRef(ref);
  const obj18 = useModalPanGestureDefault({
    gestureEnabled: tmp18,
    height,
    maxTranslate: result,
    thresholdTranslate: 0.5 * height,
    translateY: sharedValue1,
  });
  const items19 = [channelId];
  let result1 = useModalPanGestureDefault({
    gestureEnabled: tmp18,
    height,
    maxTranslate: result,
    thresholdTranslate: 0.5 * height,
    translateY: sharedValue1,
  })
    .withRef(ref3)
    .requireExternalGestureToFail(ref2, ref1);
  const layoutEffect = obj3.useLayoutEffect(() => {
    const result = PrivateChannelCallUtils.maybeShowAgeGateModal(c0);
  }, items19);
  const withRefResult1 = useModalPanGestureDefault({
    gestureEnabled: tmp18,
    height,
    maxTranslate: result,
    thresholdTranslate: 0.5 * height,
    translateY: sharedValue1,
  }).withRef(ref3);
  const items20 = [closure_27, require("../../../../../_runtime/metro/01661__.js").interpolate, sharedValue1, result];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp60, tmp61, tmp62, tmp63] = items20;
  class ChannelCallModalTsx9 {
    constructor() {
      obj = { flex: 1, transform: null };
      obj1 = { translateY: null };
      items = [0];
      items[1] = closure_2;
      items1 = [0];
      items1[1] = closure_2;
      obj1.translateY = closure_0(closure_1.get(), items, items1);
      items2 = [];
      items2[0] = obj1;
      obj.transform = items2;
      return obj;
    }
  }
  const items21 = [tmp61, tmp62, tmp63];
  ChannelCallModalTsx9.__closure = items21;
  ChannelCallModalTsx9.__workletHash = 7616891402023;
  ChannelCallModalTsx9.__initData = tmp60;
  const items22 = [ref2, ref3, ref, ref1, sharedValue, width, channelId];
  const animatedStyle = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(ChannelCallModalTsx9);
  let tmp66 = null;
  if (null != stateFromStores) {
    const obj9 = { value: tmp12Result(tmp12(7761).CHANNEL_CALL).analyticsLocations, children: null };
    const obj10 = { gesture: null, children: null };
    const Gesture = tmp(7091).Gesture;
    obj10.gesture = Gesture.Exclusive(withRefResult, result1);
    const obj11 = { style: animatedStyle, children: null };
    const obj12 = { value: tmp65, children: null };
    const obj14 = { channelId };
    const items23 = [closure_15(closure_18, obj14)];
    const obj15 = { channel: stateFromStores };
    items23[1] = closure_15(ChannelCallCameraPreview, obj15);
    obj12.children = items23;
    obj11.children = closure_16(tmp(11241).VoiceChatNavigationContext.Provider, obj12);
    obj10.children = closure_15(tmp12(1661).View, obj11);
    obj9.children = closure_15(tmp(7091).GestureDetector, obj10);
    tmp66 = closure_15(tmp(7734).AnalyticsLocationProvider, obj9);
  }
  return tmp66;
});
ChannelCallModal.modalConfig = { animation: fn(1071).ModalAnimation.SLIDE_UP, shouldPersistUnderModals: true };
let size = fn(2);
let result = size.fileFinishedImporting("modules/video_calls/native/components/ChannelCallModal.tsx");

export default ChannelCallModal;
export { ChannelCallCameraPreview };
export { ChannelCallModal };
