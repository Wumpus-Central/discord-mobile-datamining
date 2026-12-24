// discord_app/modules/voice_panel/native/header/VoicePanelHeader.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import VisualEffectViewAnimatedDefault from "../../../visual_effect_view/native/VisualEffectViewAnimated.tsx";
import spring_spring from "../../../../design/animation/reanimated/spring/spring.tsx";
import springPresets from "../../../../design/animation/reanimated/spring/springPresets.tsx";
import useChannelName from "../../../channel/useChannelName.tsx";
import NativeViewDefault from "../../../core/native/NativeView.tsx";
import VoicePanelStateContextDefault from "../VoicePanelStateContext.tsx";
import calculateVoicePanelHeaderSpecsDefault from "calculateVoicePanelHeaderSpecs.tsx";
import StageMusicActionCreators from "../../../stage_channels/StageMusicActionCreators.tsx";
import useMyCurrentStageChannelRoleDefault from "../../../stage_channels/useMyCurrentStageChannelRole.tsx";
import useIsConnectedToVoiceChannelDefault from "../hooks/useIsConnectedToVoiceChannel.tsx";
import MobileGoLiveEntrypointExperimentDefault from "../../../go_live/MobileGoLiveEntrypointExperiment.tsx";
import useVoicePanelNavArrowPressedDefault from "../hooks/useVoicePanelNavArrowPressed.tsx";
import useStableParticipant from "../utils/useStableParticipant.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ChannelRTCStore from "../../../calls/ChannelRTCStore.tsx";
import ExperimentStore from "../../../experiments/ExperimentStore.tsx";
import StageMusicStore from "../../../stage_channels/StageMusicStore.tsx";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import MediaEngineStore from "../../../../stores/MediaEngineStore.tsx";
import RelationshipStore from "../../../../stores/RelationshipStore.tsx";
import SpeakingStore from "../../../../stores/SpeakingStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";

const require = globalThis.__r;
const _modDef1662 = _mod1662;
const useStableParticipantDefault = useStableParticipant;

require = fn;
function MusicMuteButton(channelId) {
  channelId = channelId.channelId;
  let stateFromStores;
  const tmp3 = stateFromStores(14947)(channelId);
  if (tmp3 != null) {
    const speaker = tmp3.speaker;
  }
  items = [StageMusicStore];
  stateFromStores = channelId(504).useStateFromStores(items, () => muted.isMuted());
  const obj = channelId(504);
  const showStageMusicMuteButton = channelId(14818).useShowStageMusicMuteButton(channelId);
  const obj2 = channelId(14818);
  const items1 = [ChannelStore];
  const items2 = [channelId];
  const stateFromStores1 = channelId(504).useStateFromStores(items1, () => ChannelStore.getChannel(channelId), items2);
  channelId(12077);
  let tmp10 = null;
  if (showStageMusicMuteButton) {
    if (!speaker) {
      tmp10 = null;
    }
    const intl = tmp4(1114).intl;
    const string = intl.string;
    const t = tmp4(1114).t;
    if (stateFromStores) {
      let stringResult = string(t.ScHlfl);
    } else {
      stringResult = string(t.zqxfrf);
    }
    const obj4 = {
      accessibilityLabel: stringResult,
      icon: tmp(stateFromStores ? 14822 : 8844),
      onPress() {
        return StageMusicActionCreators.updateStageMusicMuted(!stateFromStores);
      },
    };
    closure_24(tmp(20447), obj4);
    const tmpResult = tmp(20447);
  }
  return tmp10;
}
get_ActivityIndicator = fn(17);
const StyleSheet = get_ActivityIndicator.StyleSheet;
const VoicePanelConstants = fn(12117);
const MODE_CHANGE_PHYSICS = VoicePanelConstants.MODE_CHANGE_PHYSICS;
({
  UI_SHOW_HIDE_PHYSICS: closure_16,
  VoicePanelModes: closure_17,
  DRAWER_SPRING_PHYSICS_GESTURE_ACTIVE: closure_18,
} = VoicePanelConstants);
const EDGE_GUTTER = fn(12120).EDGE_GUTTER;
const VoicePanelControlsModes = fn(12115).VoicePanelControlsModes;
const DOCK_PULL_SNAP_DISTANCE = fn(12141).DOCK_PULL_SNAP_DISTANCE;
const ParticipantTypes = fn(5592).ParticipantTypes;
const ThemeTypes = fn(1082).ThemeTypes;
const jsxProd = fn(21);
({ jsx: closure_24, jsxs: closure_25 } = jsxProd);
let closure_26 = { duration: 300 };
const createStyles = fn(5398);
let obj = {
  headerWrapper: { zIndex: 1, position: "absolute", top: 0, left: 0, width: "100%" },
  headerSurface: null,
  blurStyles: null,
  leftWrapper: null,
  rightWrapper: null,
  headerOuter: null,
  headerInner: null,
  headerContentWrapper: null,
  stroke: null,
  strokeAlt: null,
  strokeContainer: null,
  focusedSpeakingDotWrapper: null,
  focusedSpeakingDot: null,
  shieldIconMargin: null,
};
let obj3 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.paddingBottom = EDGE_GUTTER;
obj3.overflow = "hidden";
obj.headerSurface = obj3;
let obj4 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4.opacity = 0.7;
obj.blurStyles = obj4;
obj.leftWrapper = {
  position: "relative",
  justifyContent: "flex-start",
  flexDirection: "row",
  alignItems: "center",
  flexShrink: 1,
  gap: 12,
};
obj.rightWrapper = { flexDirection: "row", alignItems: "center", gap: 12, paddingLeft: 12 };
obj.headerOuter = { flexDirection: "row", alignItems: "center" };
obj.headerInner = { flexDirection: "row", alignItems: "center", flexShrink: 1, flexGrow: 1 };
obj.headerContentWrapper = { position: "relative" };
obj.stroke = { height: StyleSheet.hairlineWidth, opacity: 0.2 };
obj.strokeAlt = { height: StyleSheet.hairlineWidth, opacity: 0.8 };
obj.strokeContainer = { position: "absolute", left: 0, right: 0, bottom: 0, height: StyleSheet.hairlineWidth };
let size = { width: 12, height: 12, borderRadius: nativeDefault.radii.round, padding: 2 };
obj.focusedSpeakingDotWrapper = size;
const size1 = { width: 8, height: 8, borderRadius: nativeDefault.radii.round };
obj.focusedSpeakingDot = size1;
obj.shieldIconMargin = { marginLeft: -8 };
let closure_27 = createStyles.createStyles(obj);
const constants = { DOWN: 0, [0]: "DOWN", LEFT: 1, [1]: "LEFT" };
let obj5 = {};
const merged2 = Object.assign(MODE_CHANGE_PHYSICS);
obj5.overshootClamping = true;
let closure_30 = {
  code: "(function VoicePanelHeaderTsx1(){let[isHeaderHidden,focused,scrollPosition]=this.__closure;return!isHeaderHidden.get()&&(focused.get()!=null||scrollPosition.get()>0);})",
};
let closure_31 = {
  code: "(function VoicePanelHeaderTsx2(){let[withSpring,showHeaderBlur,Reanimated3DefaultSpringConfig]=this.__closure;return{blurAmount:withSpring(showHeaderBlur.get()?0.3:0,Reanimated3DefaultSpringConfig)};})",
};
let closure_32 = {
  code: "(function VoicePanelHeaderTsx3(){let[withSpring,showHeaderBlur,HEADER_CHANGE_PHYSICS]=this.__closure;return{opacity:withSpring(showHeaderBlur.get()?1:0,HEADER_CHANGE_PHYSICS)};})",
};
let closure_33 = noop.memo(function HeaderBlur(arg0) {
  ({ isHeaderHidden, scrollPosition, focused } = arg0);
  const tmp = closure_27();
  items = [closure_30, isHeaderHidden, focused, scrollPosition];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp4, tmp5, tmp6, tmp7] = items;
  class VoicePanelHeaderTsx1 {
    constructor() {
      value = closure_0.get();
      tmp2 = !value;
      if (!value) {
        tmp3 = closure_1;
        tmp4 = null;
        tmp5 = null != closure_1.get();
        if (!tmp5) {
          tmp6 = closure_2;
          num = 0;
          tmp5 = closure_2.get() > 0;
        }
        tmp2 = tmp5;
      }
      return tmp2;
    }
  }
  const items1 = [tmp5, tmp6, tmp7];
  VoicePanelHeaderTsx1.__closure = items1;
  VoicePanelHeaderTsx1.__workletHash = 11813925576343;
  VoicePanelHeaderTsx1.__initData = tmp4;
  const derivedValue = _mod1662.useDerivedValue(VoicePanelHeaderTsx1);
  const items2 = [closure_31, spring_spring.withSpring, derivedValue, springPresets.Reanimated3DefaultSpringConfig];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp9, tmp10, tmp11, tmp12] = items2;
  class VoicePanelHeaderTsx2 {
    constructor() {
      tmp = closure_0;
      num = 0;
      if (closure_1.get()) {
        num = 0.3;
      }
      obj = { blurAmount: tmp(num, closure_2) };
      return obj;
    }
  }
  const items3 = [tmp10, tmp11, tmp12];
  VoicePanelHeaderTsx2.__closure = items3;
  VoicePanelHeaderTsx2.__workletHash = 16070581711409;
  VoicePanelHeaderTsx2.__initData = tmp9;
  const animatedProps = _mod1662.useAnimatedProps(VoicePanelHeaderTsx2);
  const tmp2Result = _mod1662;
  const items4 = [closure_32, spring_spring.withSpring, derivedValue, obj5];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp14, tmp15, tmp16, tmp17] = items4;
  class VoicePanelHeaderTsx3 {
    constructor() {
      tmp = closure_0;
      num = 0;
      if (closure_1.get()) {
        num = 1;
      }
      obj = { opacity: tmp(num, closure_2) };
      return obj;
    }
  }
  const items5 = [tmp15, tmp16, tmp17];
  VoicePanelHeaderTsx3.__closure = items5;
  VoicePanelHeaderTsx3.__workletHash = 16349033493456;
  VoicePanelHeaderTsx3.__initData = tmp14;
  const animatedStyle = _mod1662.useAnimatedStyle(VoicePanelHeaderTsx3);
  const obj2 = { style: null, pointerEvents: "none", children: null };
  const items6 = [StyleSheet.absoluteFill, animatedStyle];
  obj2.style = items6;
  const items7 = [
    set(VisualEffectViewAnimatedDefault, {
      style: tmp.blurStyles,
      blurStyle: "ultra-thin",
      blurTheme: "dark",
      animatedProps,
    }),
  ];
  const obj4 = { style: tmp.strokeContainer, children: null };
  const obj3 = { style: tmp.blurStyles, blurStyle: "ultra-thin", blurTheme: "dark", animatedProps };
  const tmp2Result2 = _mod1662;
  obj5 = { style: tmp.stroke };
  const items8 = [set(NativeViewDefault, obj5), set(NativeViewDefault, { style: tmp.strokeAlt })];
  obj4.children = items8;
  items7[1] = closure_1_25(NativeViewDefault, obj4);
  obj2.children = items7;
  return closure_1_25(_modDef1662.View, obj2);
});
let closure_34 = {
  code: "(function VoicePanelHeaderTsx4(){let[focused,controlsSpecs,workletVoicePanelControlsModesHidden,speaking]=this.__closure;return focused.get()!=null&&controlsSpecs.get().mode!==workletVoicePanelControlsModesHidden&&speaking.get();})",
};
let closure_35 = {
  code: "(function VoicePanelHeaderTsx5(){let[showSpeakingIndicator]=this.__closure;return{opacity:showSpeakingIndicator.get()?1:0};})",
};
let closure_36 = noop.memo(function FocusedSpeakingDot() {
  const id = AuthenticationStore.getId();
  _require = id;
  const context = noop.useContext(VoicePanelStateContextDefault);
  ({ focused, controlsSpecs } = context);
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(SpeakingStore.isSpeaking(id));
  items = [id, sharedValue];
  const layoutEffect = noop.useLayoutEffect(() => {
    function handleChange() {
      const result = _undefined2.set(SpeakingStore.isSpeaking(handleChange));
    }
    let result = _undefined2.set(SpeakingStore.isSpeaking(handleChange));
    const result1 = SpeakingStore.addReactChangeListener(handleChange);
    return () => {
      const result = SpeakingStore.removeReactChangeListener(handleChange);
    };
  }, items);
  const tmp8 = closure_27();
  const obj = require("../../../../../_runtime/metro/01662__.js");
  const tmp5 = _require;
  const items1 = [closure_34, focused, controlsSpecs, VoicePanelControlsModes.HIDDEN, sharedValue];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  [tmp9, tmp10, tmp11, tmp12, tmp13] = items1;
  class VoicePanelHeaderTsx4 {
    constructor() {
      value = null != closure_0.get();
      if (value) {
        tmp2 = closure_1;
        tmp3 = closure_2;
        value = closure_1.get().mode !== closure_2;
      }
      if (value) {
        tmp4 = closure_3;
        value = closure_3.get();
      }
      return value;
    }
  }
  const items2 = [tmp10, tmp11, tmp12, tmp13];
  VoicePanelHeaderTsx4.__closure = items2;
  VoicePanelHeaderTsx4.__workletHash = 14552304197372;
  VoicePanelHeaderTsx4.__initData = tmp9;
  const derivedValue = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(VoicePanelHeaderTsx4);
  const obj2 = require("../../../../../_runtime/metro/01662__.js");
  const items3 = [closure_35, derivedValue];
  _require = undefined;
  [tmp15, tmp16] = items3;
  class VoicePanelHeaderTsx5 {
    constructor() {
      opacity = 0;
      if (closure_0.get()) {
        opacity = 1;
      }
      return { opacity };
    }
  }
  const items4 = [tmp16];
  VoicePanelHeaderTsx5.__closure = items4;
  VoicePanelHeaderTsx5.__workletHash = 8700465895227;
  VoicePanelHeaderTsx5.__initData = tmp15;
  const animatedStyle = tmp5(1662).useAnimatedStyle(VoicePanelHeaderTsx5);
  const obj3 = {
    style: null,
    pointerEvents: "none",
    children: closure_24(NativeViewDefault, { style: tmp8.focusedSpeakingDot }),
  };
  const items5 = [tmp8.focusedSpeakingDotWrapper, animatedStyle];
  obj3.style = items5;
  return closure_24(_modDef1662.View, obj3);
});
let closure_38 = {
  code: "(function VoicePanelHeaderTsx6(){let[focused]=this.__closure;var _focused$get;return(_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id;})",
};
let closure_39 = {
  code: "(function VoicePanelHeaderTsx7(manualId,previousManualId){let[scheduleOnRN,handleFocusChange]=this.__closure;if(manualId!==previousManualId){scheduleOnRN(handleFocusChange,manualId);}})",
};
let closure_40 = {
  code: "(function VoicePanelHeaderTsx8(){let[isDockEnabled,calculateVoicePanelHeaderSpecs,safeArea,edgeGutter,mode,workletVoicePanelModesPip,gestureState,connected,workletVoicePanelModesDismissed,EDGE_GUTTER]=this.__closure;if(isDockEnabled){return 0;}const specs=calculateVoicePanelHeaderSpecs(safeArea.get(),edgeGutter);if(mode.get()===workletVoicePanelModesPip||gestureState.get().active&&!gestureState.get().requiresPop&&connected.get()||mode.get()===workletVoicePanelModesDismissed&&connected.get()){return-(specs.height+EDGE_GUTTER);}return 0;})",
};
let closure_41 = {
  code: "(function VoicePanelHeaderTsx9(){let[calculateVoicePanelHeaderSpecs,safeArea,edgeGutter,connected,EDGE_GUTTER,isDockEnabled,wrapperDimensions,dockHeight,DOCK_PULL_SNAP_DISTANCE,interpolate,dockMinimizeProgress,Extrapolation]=this.__closure;const specs=calculateVoicePanelHeaderSpecs(safeArea.get(),edgeGutter);if(!connected.get()){return EDGE_GUTTER;}if(!isDockEnabled){return specs.paddingTop;}const travel=wrapperDimensions.get().drawerHeight-dockHeight.get();const headerRevealProgress=travel>0?Math.min(DOCK_PULL_SNAP_DISTANCE/travel,1):0;return interpolate(1-dockMinimizeProgress.get(),[headerRevealProgress,1],[edgeGutter,specs.paddingTop],Extrapolation.CLAMP);})",
};
let closure_42 = {
  code: "(function VoicePanelHeaderTsx10(){let[BASE_VOICE_PANEL_HEADER_HEIGHT,headerPaddingTop]=this.__closure;return{height:BASE_VOICE_PANEL_HEADER_HEIGHT+headerPaddingTop.get()};})",
};
let closure_43 = {
  code: "(function VoicePanelHeaderTsx11(){let[calculateVoicePanelHeaderSpecs,safeArea,edgeGutter,isDockEnabled,mode,workletVoicePanelModesPip,connected,headerPaddingTop,withTiming,workletVoicePanelModesDismissed,OPACITY_TIMING,withSpring,yOffset,wrapperOffset,DRAWER_SPRING_PHYSICS_GESTURE_ACTIVE,UI_SHOW_HIDE_PHYSICS]=this.__closure;const specs=calculateVoicePanelHeaderSpecs(safeArea.get(),edgeGutter);const hidesForMinimize=!isDockEnabled&&mode.get()===workletVoicePanelModesPip;const ridesSheetOut=isDockEnabled&&connected.get();return{paddingTop:headerPaddingTop.get(),paddingLeft:specs.paddingLeft,paddingRight:specs.paddingRight,borderTopLeftRadius:!connected.get()?24:0,borderTopRightRadius:!connected.get()?24:0,opacity:withTiming(hidesForMinimize||mode.get()===workletVoicePanelModesDismissed&&!ridesSheetOut?0:1,OPACITY_TIMING),transform:[{translateY:withSpring(yOffset.get(),!connected.get()&&wrapperOffset.get().gestureActive?DRAWER_SPRING_PHYSICS_GESTURE_ACTIVE:UI_SHOW_HIDE_PHYSICS)}]};})",
};
let closure_44 = {
  code: "(function VoicePanelHeaderTsx12(){let[controlsSpecs,workletVoicePanelControlsModesHidden,isScreenReaderEnabled]=this.__closure;return controlsSpecs.get().mode===workletVoicePanelControlsModesHidden&&!isScreenReaderEnabled;})",
};
let closure_45 = {
  code: "(function VoicePanelHeaderTsx13(){let[calculateVoicePanelHeaderSpecs,safeArea,edgeGutter,withTiming,isHeaderHidden,OPACITY_TIMING,withSpring,MODE_CHANGE_PHYSICS]=this.__closure;const{height:height}=calculateVoicePanelHeaderSpecs(safeArea.get(),edgeGutter);return{opacity:withTiming(isHeaderHidden.get()?0:1,OPACITY_TIMING),transform:[{translateY:withSpring(isHeaderHidden.get()?-height:0,MODE_CHANGE_PHYSICS)}]};})",
};
let closure_46 = {
  code: "(function VoicePanelHeaderTsx14(){let[isHeaderHidden]=this.__closure;return{pointerEvents:isHeaderHidden.get()?'none':'box-none',importantForAccessibility:isHeaderHidden.get()?'no-hide-descendants':'auto',accessibilityElementsHidden:isHeaderHidden.get()};})",
};
size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/header/VoicePanelHeader.tsx");

export default noop.memo(function VoicePanelHeader(layout) {
  layout = layout.layout;
  importDefault = undefined;
  dependencyMap = undefined;
  let DOWN;
  noop = undefined;
  ({ wrapperOffset, gestureState } = layout);
  let tmp = closure_27();
  const context = noop.useContext(VoicePanelStateContextDefault);
  const channelId = context.channelId;
  _require = channelId;
  ({ channelType, focused, mode, safeArea, connected, isDockEnabled } = context);
  ({ guildId, controlsSpecs, scrollPosition, dockMinimizeProgress, dockHeight, wrapperDimensions } = context);
  const isScreenReaderEnabled = require("useIsScreenReaderEnabled").useIsScreenReaderEnabled();
  let obj2 = require("useIsScreenReaderEnabled");
  items = [c10];
  let items1 = [channelId];
  const stateFromStores = require("initialize").useStateFromStores(items, () => ChannelStore.getChannel(c0), items1);
  let tmp109Result14 = useIsConnectedToVoiceChannelDefault(channelId);
  let obj3 = require("initialize");
  const obj4 = MobileGoLiveEntrypointExperimentDefault;
  obj5 = require("CallTransferDockedCall");
  const tmp9 = null != require("CallTransferDockedCall").useRemoteControlsSessionId(channelId);
  const items2 = [c14, c12, c10, c7];
  const items3 = [channelId];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => {
      const channel = ChannelStore.getChannel(c0);
      let channelName;
      if (null != channel) {
        channelName = useChannelName.computeChannelName(channel, UserStore, RelationshipStore);
      }
      if (channelName == null) {
        const intl = util.intl;
        channelName = intl.string(util.t.zLZPmk);
      }
      return channelName;
    },
    items3,
  );
  const obj6 = require("initialize");
  [tmp12, c1] = DOWN(noop.useState(undefined), 2);
  const tmp11 = DOWN(noop.useState(undefined), 2);
  [tmp14, c2] = DOWN(noop.useState(null), 2);
  const items4 = [channelId];
  const callback = noop.useCallback((arg0) => {
    let tmp3 = null;
    if (null != arg0) {
      const participant = ChannelRTCStore.getParticipant(tmp2, arg0);
      let type = null;
      if (null != participant) {
        type = participant.type;
      }
      tmp3 = type;
    }
    _undefined3(tmp3);
    _undefined2(arg0);
  }, items4);
  let tmp13 = DOWN(noop.useState(null), 2);
  const items5 = [closure_38, focused];
  _require = undefined;
  [tmp16, tmp17] = items5;
  class VoicePanelHeaderTsx6 {
    constructor() {
      value = closure_0.get();
      id = undefined;
      if (value != null) {
        id = value.id;
      }
      return id;
    }
  }
  const items6 = [tmp17];
  VoicePanelHeaderTsx6.__closure = items6;
  VoicePanelHeaderTsx6.__workletHash = 14454401854438;
  VoicePanelHeaderTsx6.__initData = tmp16;
  const items7 = [closure_39, require("../../../../../_runtime/metro/01715__.js").scheduleOnRN, callback];
  _require = undefined;
  importDefault = undefined;
  [tmp18, tmp19, tmp20] = items7;
  class VoicePanelHeaderTsx7 {
    constructor(arg0, arg1) {
      if (layout !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = closure_0(closure_1, layout);
      }
      return;
    }
  }
  const items8 = [tmp19, tmp20];
  VoicePanelHeaderTsx7.__closure = items8;
  VoicePanelHeaderTsx7.__workletHash = 10422398338840;
  VoicePanelHeaderTsx7.__initData = tmp18;
  const animatedReaction = require("../../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    VoicePanelHeaderTsx6,
    VoicePanelHeaderTsx7,
  );
  const obj7 = require("../../../../../_runtime/metro/01662__.js");
  const token = require("useToken").useToken(tmp2(575).modules.mobile.VOICE_PANEL_GUTTER);
  ({ DISMISSED, PIP } = closure_17);
  const tmp5Result = require("useToken");
  const items9 = [
    closure_40,
    isDockEnabled,
    calculateVoicePanelHeaderSpecsDefault,
    safeArea,
    token,
    mode,
    PIP,
    gestureState,
    connected,
    DISMISSED,
    EDGE_GUTTER,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  DOWN = undefined;
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  AuthenticationStore = undefined;
  [tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34] = items9;
  class VoicePanelHeaderTsx8 {
    constructor() {
      if (closure_0) {
        num2 = 0;
        return 0;
      } else {
        tmp = closure_1;
        tmp2 = closure_2;
        tmp3 = DOWN;
        obj = closure_4;
        tmp4 = closure_1(closure_2.get(), DOWN);
        tmp5 = closure_5;
        if (closure_4.get() === closure_5) {
          tmp9 = closure_9;
          num = -tmp4.height + closure_9;
        } else {
          obj2 = closure_6;
          if (closure_6.get().active) {
            if (!obj2.get().requiresPop) {
              tmp6 = closure_7;
            }
          }
          tmp7 = closure_8;
          num = 0;
          if (obj.get() === closure_8) {
            tmp8 = closure_7;
            num = 0;
          }
        }
        return num;
      }
    }
  }
  const items10 = [tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34];
  VoicePanelHeaderTsx8.__closure = items10;
  VoicePanelHeaderTsx8.__workletHash = 3232592039571;
  VoicePanelHeaderTsx8.__initData = tmp24;
  const derivedValue = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(VoicePanelHeaderTsx8);
  const tmp5Result15 = require("../../../../../_runtime/metro/01662__.js");
  const items11 = [
    closure_41,
    calculateVoicePanelHeaderSpecsDefault,
    safeArea,
    token,
    connected,
    EDGE_GUTTER,
    isDockEnabled,
    wrapperDimensions,
    dockHeight,
    DOCK_PULL_SNAP_DISTANCE,
    require("../../../../../_runtime/metro/01662__.js").interpolate,
    dockMinimizeProgress,
    require("../../../../../_runtime/metro/01662__.js").Extrapolation,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  DOWN = undefined;
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  AuthenticationStore = undefined;
  c10 = undefined;
  c11 = undefined;
  [tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48] = items11;
  class VoicePanelHeaderTsx9 {
    constructor() {
      tmp = closure_2;
      tmp2 = closure_0(closure_1.get(), closure_2);
      if (DOWN.get()) {
        tmp4 = closure_5;
        if (closure_5) {
          tmp5 = closure_6;
          tmp6 = closure_7;
          diff = closure_6.get().drawerHeight - closure_7.get();
          num = 0;
          if (diff > 0) {
            tmp8 = globalThis;
            _Math = Math;
            tmp9 = closure_8;
            num2 = 1;
            num = Math.min(closure_8 / diff, 1);
          }
          tmp10 = closure_9;
          tmp11 = closure_10;
          num3 = 1;
          items = [,];
          items[0] = num;
          items[1] = 1;
          items1 = [,];
          items1[0] = tmp;
          items1[1] = tmp2.paddingTop;
          tmp12 = closure_11;
          tmp13 = items;
          tmp14 = items1;
          return closure_9(1 - closure_10.get(), items, items1, closure_11.CLAMP);
        } else {
          return tmp2.paddingTop;
        }
      } else {
        tmp3 = closure_4;
        return closure_4;
      }
    }
  }
  const items12 = [tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48];
  VoicePanelHeaderTsx9.__closure = items12;
  VoicePanelHeaderTsx9.__workletHash = 12871873065494;
  VoicePanelHeaderTsx9.__initData = tmp36;
  const derivedValue1 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(VoicePanelHeaderTsx9);
  const tmp5Result16 = require("../../../../../_runtime/metro/01662__.js");
  const items13 = [closure_42, require("calculateVoicePanelHeaderSpecs").BASE_VOICE_PANEL_HEADER_HEIGHT, derivedValue1];
  _require = undefined;
  importDefault = undefined;
  [tmp50, tmp51, tmp52] = items13;
  class VoicePanelHeaderTsx10 {
    constructor() {
      obj = { height: closure_0 + closure_1.get() };
      return obj;
    }
  }
  const items14 = [tmp51, tmp52];
  VoicePanelHeaderTsx10.__closure = items14;
  VoicePanelHeaderTsx10.__workletHash = 6113996517866;
  VoicePanelHeaderTsx10.__initData = tmp50;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(VoicePanelHeaderTsx10);
  const tmp5Result17 = require("../../../../../_runtime/metro/01662__.js");
  const items15 = [
    closure_43,
    calculateVoicePanelHeaderSpecsDefault,
    safeArea,
    token,
    isDockEnabled,
    mode,
    PIP,
    connected,
    derivedValue1,
    require("timing/timing").withTiming,
    DISMISSED,
    closure_26,
    require("spring/spring").withSpring,
    derivedValue,
    wrapperOffset,
    closure_18,
    closure_16,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  DOWN = undefined;
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  AuthenticationStore = undefined;
  c10 = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  c14 = undefined;
  c15 = undefined;
  [
    tmp55,
    tmp56,
    tmp57,
    tmp58,
    tmp59,
    tmp60,
    tmp61,
    tmp62,
    tmp63,
    tmp64,
    tmp65,
    tmp66,
    tmp67,
    tmp68,
    tmp69,
    tmp70,
    tmp71,
  ] = items15;
  class VoicePanelHeaderTsx11 {
    constructor() {
      tmp = closure_0(closure_1.get(), closure_2);
      value = DOWN;
      tmp3 = !DOWN;
      if (!DOWN) {
        tmp4 = closure_4;
        tmp5 = closure_5;
        tmp3 = closure_4.get() === closure_5;
      }
      if (value) {
        tmp6 = closure_6;
        value = closure_6.get();
      }
      obj = {
        paddingTop: closure_7.get(),
        paddingLeft: tmp.paddingLeft,
        paddingRight: tmp.paddingRight,
        borderTopLeftRadius: null,
        borderTopRightRadius: null,
        opacity: null,
        transform: null,
      };
      obj2 = closure_6;
      num = 24;
      num2 = 24;
      if (closure_6.get()) {
        num2 = 0;
      }
      obj.borderTopLeftRadius = num2;
      if (obj2.get()) {
        num = 0;
      }
      obj.borderTopRightRadius = num;
      tmp7 = closure_8;
      if (tmp3) {
        num4 = 0;
      } else {
        tmp8 = closure_4;
        tmp9 = closure_9;
        num3 = 1;
        num4 = 1;
        if (closure_4.get() === closure_9) {
          num4 = 1;
        }
      }
      obj.opacity = tmp7(num4, closure_10);
      tmp10 = closure_11;
      value1 = closure_12.get();
      if (!obj2.get()) {
        tmp12 = closure_13;
        if (closure_13.get().gestureActive) {
          tmp13 = closure_14;
        }
        obj1 = { translateY: null };
        obj1.translateY = tmp10(value1, tmp13);
        items = [];
        items[0] = obj1;
        obj.transform = items;
        return obj;
      }
      tmp13 = closure_15;
      return;
    }
  }
  const items16 = [
    tmp56,
    tmp57,
    tmp58,
    tmp59,
    tmp60,
    tmp61,
    tmp62,
    tmp63,
    tmp64,
    tmp65,
    tmp66,
    tmp67,
    tmp68,
    tmp69,
    tmp70,
    tmp71,
  ];
  VoicePanelHeaderTsx11.__closure = items16;
  VoicePanelHeaderTsx11.__workletHash = 6735733769194;
  VoicePanelHeaderTsx11.__initData = tmp55;
  const animatedStyle1 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(VoicePanelHeaderTsx11);
  const tmp5Result18 = require("../../../../../_runtime/metro/01662__.js");
  const items17 = [closure_44, controlsSpecs, VoicePanelControlsModes.HIDDEN, isScreenReaderEnabled];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp73, tmp74, tmp75, tmp76] = items17;
  class VoicePanelHeaderTsx12 {
    constructor() {
      tmp = closure_0.get().mode === closure_1;
      if (tmp) {
        tmp2 = closure_2;
        tmp = !closure_2;
      }
      return tmp;
    }
  }
  const items18 = [tmp74, tmp75, tmp76];
  VoicePanelHeaderTsx12.__closure = items18;
  VoicePanelHeaderTsx12.__workletHash = 1711477606045;
  VoicePanelHeaderTsx12.__initData = tmp73;
  const derivedValue2 = require("../../../../../_runtime/metro/01662__.js").useDerivedValue(VoicePanelHeaderTsx12);
  const tmp5Result19 = require("../../../../../_runtime/metro/01662__.js");
  const items19 = [
    closure_45,
    calculateVoicePanelHeaderSpecsDefault,
    safeArea,
    token,
    require("timing/timing").withTiming,
    derivedValue2,
    closure_26,
    require("spring/spring").withSpring,
    c15,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  DOWN = undefined;
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  [tmp78, tmp79, tmp80, tmp81, tmp82, tmp83, tmp84, tmp85, tmp86] = items19;
  class VoicePanelHeaderTsx13 {
    constructor() {
      obj = closure_4;
      tmp = DOWN;
      num = 1;
      if (closure_4.get()) {
        num = 0;
      }
      obj1 = { opacity: tmp(num, closure_5), transform: null };
      tmp2 = closure_6;
      num2 = 0;
      if (obj.get()) {
        num2 = -closure_0(closure_1.get(), closure_2).height;
      }
      obj4 = { translateY: tmp2(num2, closure_7) };
      items = [];
      items[0] = obj4;
      obj1.transform = items;
      return obj1;
    }
  }
  const items20 = [tmp79, tmp80, tmp81, tmp82, tmp83, tmp84, tmp85, tmp86];
  VoicePanelHeaderTsx13.__closure = items20;
  VoicePanelHeaderTsx13.__workletHash = 16242469850853;
  VoicePanelHeaderTsx13.__initData = tmp78;
  const animatedStyle2 = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(VoicePanelHeaderTsx13);
  const tmp5Result20 = require("../../../../../_runtime/metro/01662__.js");
  const items21 = [closure_46, derivedValue2];
  _require = undefined;
  [tmp88, tmp89] = items21;
  class VoicePanelHeaderTsx14 {
    constructor() {
      obj = closure_0;
      str = "box-none";
      if (closure_0.get()) {
        str = "none";
      }
      obj1 = { pointerEvents: str, importantForAccessibility: null, accessibilityElementsHidden: null };
      str2 = "auto";
      if (obj.get()) {
        str2 = "no-hide-descendants";
      }
      obj1.importantForAccessibility = str2;
      obj1.accessibilityElementsHidden = obj.get();
      return obj1;
    }
  }
  const items22 = [tmp89];
  VoicePanelHeaderTsx14.__closure = items22;
  VoicePanelHeaderTsx14.__workletHash = 8929282510088;
  VoicePanelHeaderTsx14.__initData = tmp88;
  const animatedProps = require("../../../../../_runtime/metro/01662__.js").useAnimatedProps(VoicePanelHeaderTsx14);
  const tmp91 = useMyCurrentStageChannelRoleDefault(channelId);
  let flag;
  if (tmp91 != null) {
    flag = tmp91.speaker;
  }
  if (flag == null) {
    flag = false;
  }
  if (channelType !== require("ChannelTypes").ChannelTypes.GUILD_STAGE_VOICE) {
    flag =
      obj4.useConfig({ location: "VoicePanelHeader" }).treatment ===
      tmp5(20490).MobileGoLiveEntrypointTreatment.SCREENSHARE_REPLACES_CHAT;
  }
  const tmp5Result21 = require("../../../../../_runtime/metro/01662__.js");
  let canInviteMembers = require("useCanInviteMembers").useCanInviteMembers(channelId);
  const tmp5Result22 = require("useCanInviteMembers");
  const tmp5Result23 = require("useInviteMembersCallback");
  const tmp94 = useVoicePanelNavArrowPressedDefault();
  const inviteMembersCallback = require("useInviteMembersCallback").useInviteMembersCallback(channelId);
  require("useNavigatorBackPressHandler").useNavigatorBackPressHandler(tmp94);
  if (null != tmp14) {
    DOWN = constants.LEFT;
    let tmp96 = constants;
  } else {
    tmp96 = constants;
    DOWN = constants.DOWN;
  }
  if (DOWN === tmp96.LEFT) {
    let intl2 = tmp5(1114).intl;
    let stringResult = intl2.string(tmp5(1114).t["9M6OdC"]);
  } else {
    let intl = tmp5(1114).intl;
    const string = intl.string;
    const t = tmp5(1114).t;
    if (tmp109Result14) {
      stringResult = string(t.RLCTQG);
    } else {
      stringResult = string(t["5lPjGj"]);
    }
  }
  const tmp5Result24 = require("useNavigatorBackPressHandler");
  const tmp2ResultResult = useStableParticipantDefault(AuthenticationStore.getId(), channelId, guildId);
  noop = tmp2ResultResult;
  const tmp2Result = useStableParticipantDefault;
  const items23 = [c11];
  const items24 = [tmp2ResultResult];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items23,
    () => {
      if (null != closure_4) {
        if (obj3.isStableUserParticipant(closure_4)) {
          if (tmp10Result.stableParticipantHasVideo(closure_4)) {
            const videoDevices = MediaEngineStore.getVideoDevices();
            const _Object = Object;
            const keys = Object.keys(videoDevices);
            if (keys.length >= 2) {
              const videoDeviceId = MediaEngineStore.getVideoDeviceId();
              let facing;
              if (videoDevices[videoDeviceId] != null) {
                facing = tmp13.facing;
              }
              const found = keys.find((item) => item !== videoDeviceId);
              if (null != found) {
                let facing1;
                if (videoDevices[found] != null) {
                  facing1 = tmp7.facing;
                }
              }
              if (null != facing) {
                if (null != tmp6) {
                  if ("back" === facing) {
                    if ("front" === tmp6) {
                      const intl3 = util.intl;
                      let stringResult = intl3.string(util.t["/R1SBx"]);
                    }
                  }
                  if ("front" === facing) {
                    if ("back" === tmp6) {
                      const intl2 = util.intl;
                      stringResult = intl2.string(util.t["7YZ/Si"]);
                    }
                  }
                  const intl = util.intl;
                  stringResult = intl.string(util.t["t9eQ/g"]);
                }
                return stringResult;
              }
              const intl4 = util.intl;
              stringResult = intl4.string(util.t["t9eQ/g"]);
            }
          }
          tmp10Result = useStableParticipant;
        }
        obj3 = useStableParticipant;
      }
    },
    items24,
  );
  const items25 = [DOWN];
  const callback1 = obj.useCallback(() => {
    const videoDeviceId = _undefined8.getVideoDeviceId();
    const keys = Object.keys(_undefined8.getVideoDevices());
    const found = keys.find((item) => item !== closure_0);
    if (null != found) {
      _undefined2(_undefined3[51]).setVideoDevice(found);
      const obj = _undefined2(_undefined3[51]);
    }
  }, []);
  const memo = obj.useMemo(() => {
    let str = "0deg";
    if (DOWN === constants.LEFT) {
      str = "90deg";
    }
    const obj = { transform: null };
    items = [{ rotateZ: str }];
    obj.transform = items;
    return obj;
  }, items25);
  const tmp5Result25 = require("initialize");
  const isSecureFramesUIEnabled = require("useIsSecureFramesUIEnabled").useIsSecureFramesUIEnabled({ channelId });
  const tmp5Result26 = require("useIsSecureFramesUIEnabled");
  let tmp106 = null;
  if (tmp14 === ParticipantTypes.USER) {
    tmp106 = null;
    if (null != tmp12) {
      tmp106 = tmp12;
    }
  }
  const isUserSecureFramesVerified = require("useIsSecureFramesVerified").useIsUserSecureFramesVerified({
    userId: tmp106,
    channelId,
  });
  const tmp5Result27 = require("useIsSecureFramesVerified");
  let tmp108 = null;
  if (tmp14 === ParticipantTypes.STREAM) {
    tmp108 = null;
    if (null != tmp12) {
      tmp108 = tmp12;
    }
  }
  let flag2 = require("useIsSecureFramesVerified").useIsStreamSecureFramesVerified({ streamKey: tmp108, channelId });
  if (ParticipantTypes.STREAM !== tmp14) {
    flag2 = false;
    if (ParticipantTypes.USER === tmp14) {
      flag2 = isUserSecureFramesVerified;
    }
  }
  if (tmp9) {
    const obj8 = { style: null, pointerEvents: "none", layout: null, children: null };
    const items26 = [tmp.headerWrapper, animatedStyle];
    obj8.style = items26;
    obj8.layout = layout;
    obj8.children = closure_24(tmp2(19244), {});
    let tmp109Result = closure_24(tmp2(1662).View, obj8);
  } else {
    let ONYX;
    if (tmp109Result14) {
      ONYX = ThemeTypes.ONYX;
    }
    const obj9 = { theme: ONYX, children: null };
    const obj10 = { style: null, pointerEvents: "box-none", layout: null, children: null };
    const items27 = [tmp.headerWrapper, animatedStyle];
    obj10.style = items27;
    obj10.layout = layout;
    const obj11 = { style: null, pointerEvents: "box-none", children: null };
    const items28 = [tmp.headerSurface, animatedStyle1];
    obj11.style = items28;
    const obj12 = { isHeaderHidden: derivedValue2, scrollPosition, focused };
    const items29 = [closure_24(closure_33, obj12), ,];
    let tmp109Result8 = null;
    if (tmp109Result14) {
      tmp109Result8 = null;
      if (!isDockEnabled) {
        const obj13 = { baseColor: tmp2(575).colors.BLACK, minHeight: 0 };
        tmp109Result8 = closure_24(tmp2(19434), obj13);
        const tmp2Result7 = tmp2(19434);
      }
    }
    items29[1] = tmp109Result8;
    const obj14 = { style: tmp.headerContentWrapper, pointerEvents: "box-none", layout, children: null };
    let tmp109Result9 = null;
    if (tmp14 === ParticipantTypes.USER) {
      const obj15 = { isHeaderHidden: derivedValue2 };
      tmp109Result9 = closure_24(tmp2(20493), obj15);
    }
    const items30 = [tmp109Result9];
    const obj16 = { style: null, animatedProps: null, children: null };
    const items31 = [tmp.headerOuter, animatedStyle2];
    obj16.style = items31;
    obj16.animatedProps = animatedProps;
    const obj17 = { style: tmp.leftWrapper, pointerEvents: "box-none", children: null };
    const obj18 = { icon: null, accessibilityLabel: null, onPress: null, style: null };
    const tmp2Result8 = tmp2(6876);
    obj18.icon = tmp2(13429);
    obj18.accessibilityLabel = stringResult;
    obj18.onPress = tmp94;
    obj18.style = memo;
    const items32 = [closure_24(tmp2(20447), obj18)];
    const obj19 = { style: tmp.headerInner, children: null };
    const tmp2Result9 = tmp2(20447);
    const items33 = [closure_24(tmp2(20495), {})];
    let tmp109Result10 = null;
    if (isSecureFramesUIEnabled) {
      tmp109Result10 = null;
      if (flag2) {
        const obj20 = { size: "xs", color: tmp2(575).colors.TEXT_SUBTLE, style: tmp.shieldIconMargin };
        tmp109Result10 = closure_24(tmp5(15080).ShieldLockIcon, obj20);
      }
    }
    items33[1] = tmp109Result10;
    obj19.children = items33;
    items32[1] = closure_25(tmp2(6876), obj19);
    obj17.children = items32;
    const items34 = [closure_25(tmp2Result8, obj17)];
    const obj21 = { style: tmp.rightWrapper, layout, children: null };
    const items35 = [closure_24(closure_36, {}), , , , , ,];
    let tmp109Result11 = channelType === tmp5(1092).ChannelTypes.GUILD_STAGE_VOICE;
    if (tmp109Result11) {
      const obj22 = { channelId };
      tmp109Result11 = closure_24(MusicMuteButton, obj22);
    }
    items35[1] = tmp109Result11;
    class VoicePanelHeaderTsx6 {
      constructor() {
        value = closure_0.get();
        id = undefined;
        if (value != null) {
          id = value.id;
        }
        return id;
      }
    }
    tmp124[0] = tmp109Result14;
    tmp124[1] = channelId;
    items35[2] = closure_24(tmp2(20497), tmp124);
    let tmp109Result12 = null;
    if (null != stateFromStores) {
      const obj23 = { channel: stateFromStores, inCall: tmp109Result14 };
      tmp109Result12 = closure_24(tmp2(20505), obj23);
    }
    items35[3] = tmp109Result12;
    if (canInviteMembers) {
      const obj24 = { icon: tmp2(11338), accessibilityLabel: null, onPress: null };
      let intl3 = tmp5(1114).intl;
      const obj25 = { channelName: stateFromStores1 };
      obj24.accessibilityLabel = intl3.formatToPlainString(tmp5(1114).t["dHHb/2"], obj25);
      obj24.onPress = inviteMembersCallback;
      canInviteMembers = closure_24(tmp2(20447), obj24);
      const tmp2Result11 = tmp2(20447);
    }
    items35[4] = canInviteMembers;
    let tmp109Result13 = null;
    if (null != stateFromStores2) {
      const obj26 = { icon: tmp2(20507), onPress: callback1, accessibilityLabel: stateFromStores2 };
      tmp109Result13 = closure_24(tmp2(20447), obj26);
      const tmp2Result12 = tmp2(20447);
    }
    items35[5] = tmp109Result13;
    if (tmp109Result14) {
      tmp109Result14 = flag;
    }
    if (tmp109Result14) {
      const obj27 = { channelId };
      tmp109Result14 = closure_24(tmp2(20508), obj27);
    }
    items35[6] = tmp109Result14;
    obj21.children = items35;
    items34[1] = closure_25(tmp2(1662).View, obj21);
    class VoicePanelHeaderTsx7 {
      constructor(arg0, arg1) {
        if (layout !== arg1) {
          tmp = closure_0;
          tmp2 = closure_1;
          tmp3 = closure_0(closure_1, layout);
        }
        return;
      }
    }
    items30[1] = closure_25(tmp2(1662).View, obj16);
    obj14.children = items30;
    items29[2] = closure_25(tmp2(1662).View, obj14);
    obj11.children = items29;
    obj10.children = closure_25(tmp2(1662).View, obj11);
    obj9.children = closure_24(tmp2(1662).View, obj10);
    tmp109Result = closure_24(tmp5(5431).ThemeContextProvider, obj9);
    const tmp2Result10 = tmp2(6876);
  }
  return tmp109Result;
});
