// discord_app/modules/voice_panel/native/controls/buttons/VoicePanelMicButton.tsx
import LoggerDefault from "../../../../debug/Logger.tsx";
import _mod1715 from "../../../../../../_runtime/metro/01715__.js";
import HapticUtils from "../../../../haptics/HapticUtils.native.tsx";
import LegacyBaseButton from "../../../../../../_runtime/07189_LegacyBaseButton.js";
import MicrophoneDenyIcon from "../../../../../design/components/Icon/native/redesign/generated/MicrophoneDenyIcon.tsx";
import MediaEngineActionCreators from "../../../../media_engine/MediaEngineActionCreators.tsx";
import VoiceActionUtils from "../../../../video_calls/native/VoiceActionUtils.tsx";
import useMuteStates from "../../../../video_calls/useMuteStates.tsx";
import VoicePanelRiveMicButton from "VoicePanelRiveMicButton.tsx";
import useDeafStates from "../../../../video_calls/useDeafStates.tsx";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";
import GameConsoleStore from "../../../../game_console/GameConsoleStore.tsx";
import ImpersonateStore from "../../../../impersonate/ImpersonateStore.tsx";
import AuthenticationStore from "../../../../../stores/AuthenticationStore.tsx";
import ChannelStore from "../../../../../stores/ChannelStore.tsx";
import MediaEngineStore from "../../../../../stores/MediaEngineStore.tsx";
import PermissionStore from "../../../../../stores/PermissionStore.tsx";
import UserStore from "../../../../../stores/UserStore.tsx";
import VoiceStateStore from "../../../../../stores/VoiceStateStore.tsx";

const require = globalThis.__r;

require = fn;
const jsxProd = fn(21);
({ jsx: map1, Fragment: closure_14, jsxs: closure_15 } = jsxProd);
let closure_16 = new LoggerDefault("VoicePanelMicButton");
const createStyles = fn(5398);
let closure_17 = createStyles.createStyles({
  text: { position: "absolute", left: 0, right: 0, bottom: 4, textAlign: "center", opacity: 0.5 },
});
let closure_18 = {
  code: "(function VoicePanelMicButtonTsx1(event,manager){let[workletStateBegan,scheduleOnRN,handleDragStart]=this.__closure;if(event.state!==workletStateBegan)return;manager.activate();scheduleOnRN(handleDragStart);})",
};
let closure_19 = {
  code: "(function VoicePanelMicButtonTsx2(){let[scheduleOnRN,handleGestureEnd]=this.__closure;scheduleOnRN(handleGestureEnd);})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/controls/buttons/VoicePanelMicButton.tsx");

export function PTTButton(arg0) {
  _require = undefined;
  let onPress2;
  let sharedValue;
  _slicedToArray = undefined;
  noop = undefined;
  let callback1;
  let isScreenReaderEnabled;
  closure_7 = undefined;
  closure_8 = undefined;
  let callback3;
  ({ props, wrapperSpecs } = arg0);
  const channelId = noop.useContext(onPress2(sharedValue[17])).channelId;
  const tmp = closure_17();
  [tmp5, c0] = noop.useState(false);
  closure_129_0 = channelId;
  closure_129_1 = noop.useRef(null);
  const tmp4 = _slicedToArray(noop.useState(false), 2);
  items = [
    closure_8,
    closure_7,
    VoiceStateStore,
    callback3,
    PermissionStore,
    isScreenReaderEnabled,
    callback1,
    UserStore,
  ];
  let items1 = [channelId];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(
    items,
    () => {
      const channel = ChannelStore.getChannel(mute);
      if (null != channel) {
        const obj = {
          channel,
          AuthenticationStore,
          VoiceStateStore,
          MediaEngineStore,
          PermissionStore,
          ImpersonateStore,
        };
        let muteStates = useMuteStates.getMuteStates(obj);
      } else {
        muteStates = { selfMute: false, suppress: false, mute: false };
      }
      const current = dominantMuteState.current;
      let selfMute;
      if (current != null) {
        selfMute = current.selfMute;
      }
      let tmp11 = selfMute !== muteStates.selfMute;
      if (tmp11) {
        const currentUser = UserStore.getCurrentUser();
        let isStaffResult;
        if (currentUser != null) {
          isStaffResult = currentUser.isStaff();
        }
        tmp11 = isStaffResult;
      }
      if (tmp11) {
        const current2 = dominantMuteState.current;
        let selfMute1;
        if (current2 != null) {
          selfMute1 = current2.selfMute;
        }
        logger.info("Self mute changed", selfMute1, ">", muteStates.selfMute);
      }
      dominantMuteState.current = muteStates;
      return VoiceActionUtils.createMuteHandler(muteStates, null != GameConsoleStore.getAwaitingRemoteSessionInfo());
    },
    items1,
  );
  closure_130_0 = channelId;
  ({ mute, onPress } = stateFromStoresObject);
  let obj2 = require("initialize");
  let items2 = [closure_8, closure_7, VoiceStateStore, callback3, PermissionStore, isScreenReaderEnabled];
  let items3 = [channelId];
  const stateFromStoresObject1 = require("initialize").useStateFromStoresObject(
    items2,
    () => {
      const channel = ChannelStore.getChannel(c0);
      if (null != channel) {
        const obj2 = useDeafStates;
        let deafStates = obj2.getDeafStates(channel, VoiceStateStore, MediaEngineStore, AuthenticationStore);
      } else {
        deafStates = { selfDeaf: false, deaf: false };
      }
      return VoiceActionUtils.createDeafHandler(deafStates);
    },
    items3,
  );
  onPress2 = stateFromStoresObject1.onPress;
  if (!stateFromStoresObject1.deaf) {
    let tmp9;
    if (mute) {
      tmp9 = onPress;
    }
    onPress2 = tmp9;
  }
  const obj3 = require("initialize");
  sharedValue = require("../../../../../../_runtime/metro/01662__.js").useSharedValue(false);
  const tmp11 = onPress2(sharedValue[19])();
  _slicedToArray = tmp11;
  noop = obj.useRef({ active: false, dragging: false });
  const items4 = [tmp11, sharedValue, onPress2];
  const items5 = [tmp11, sharedValue];
  const callback = obj.useCallback(() => {
    if (!closure_4.current.active) {
      if (onPress2 != null) {
        tmp2();
      }
      tmp.current.active = true;
      const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
      MediaEngineActionCreators.setPushToTalkState(MediaEngineStore.getMediaEngine(), true);
      closure_3.lock();
      const result1 = sharedValue.set(true);
      _undefined(true);
    }
  }, items4);
  callback1 = obj.useCallback(() => {
    if (closure_4.current.active) {
      closure_4.current.active = false;
      closure_4.current.dragging = false;
      MediaEngineActionCreators.setPushToTalkState(MediaEngineStore.getMediaEngine(), false);
      closure_3.unlock();
      const result = sharedValue.set(false);
      _undefined(false);
    }
  }, items5);
  const tmp14 = onPress2(sharedValue[22])(channelId, callback, callback1);
  isScreenReaderEnabled = tmp14.isScreenReaderEnabled;
  ({ accessibilityProps, isActive, setActiveFromScreenReader, startGesture, endGesture } = tmp14);
  const tmp6Result = require("../../../../../../_runtime/metro/01662__.js");
  ({ accessibilityActions, onAccessibilityAction } = onPress2(sharedValue[23])(isActive, setActiveFromScreenReader));
  const tmp16 = onPress2(sharedValue[24])(startGesture);
  closure_7 = tmp16;
  const tmp17 = onPress2(sharedValue[24])(endGesture);
  closure_8 = tmp17;
  const items6 = [tmp17];
  const items7 = [tmp16];
  const callback2 = obj.useCallback(() => {
    if (!closure_4.current.dragging) {
      closure_8();
    }
  }, items6);
  callback3 = obj.useCallback(() => {
    if (!closure_4.current.dragging) {
      closure_4.current.dragging = true;
      closure_7();
    }
  }, items7);
  const items8 = [isScreenReaderEnabled, callback3, tmp17];
  const items9 = [callback1];
  const memo = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const enabledResult = Gesture.Pan().enabled(!isScreenReaderEnabled);
    items = [closure_18, LegacyBaseButton.State.BEGAN, _mod1715.scheduleOnRN, callback3];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp3, tmp4, tmp5, tmp6] = items;
    class VoicePanelMicButtonTsx1 {
      constructor(arg0, arg1) {
        if (arg0.state === closure_0) {
          tmp = arg1;
          activateResult = arg1.activate();
          tmp3 = closure_1;
          tmp4 = closure_2;
          tmp5 = closure_1(closure_2);
        }
        return;
      }
    }
    const items1 = [tmp4, tmp5, tmp6];
    VoicePanelMicButtonTsx1.__closure = items1;
    VoicePanelMicButtonTsx1.__workletHash = 10618134868196;
    VoicePanelMicButtonTsx1.__initData = tmp3;
    const manualActivationResult = Gesture.Pan().enabled(!isScreenReaderEnabled).manualActivation(true);
    const items2 = [closure_19, _mod1715.scheduleOnRN, closure_8];
    c0 = undefined;
    c1 = undefined;
    [tmp7, tmp8, tmp9] = items2;
    class VoicePanelMicButtonTsx2 {
      constructor() {
        tmp = closure_0(closure_1);
        return;
      }
    }
    const items3 = [tmp8, tmp9];
    VoicePanelMicButtonTsx2.__closure = items3;
    VoicePanelMicButtonTsx2.__workletHash = 7578402055533;
    VoicePanelMicButtonTsx2.__initData = tmp7;
    return Gesture.Pan()
      .enabled(!isScreenReaderEnabled)
      .manualActivation(true)
      .onTouchesMove(VoicePanelMicButtonTsx1)
      .onFinalize(VoicePanelMicButtonTsx2);
  }, items8);
  const effect = obj.useEffect(() => () => callback1(), items9);
  const tmp15 = onPress2(sharedValue[23])(isActive, setActiveFromScreenReader);
  const voicePanelButtonStyles = require("VoicePanelStyles").useVoicePanelButtonStyles(wrapperSpecs);
  const obj4 = { gesture: memo, children: null };
  const element = {
    onPressIn: tmp16,
    onPressOut: callback2,
    onPress: null,
    props: null,
    pressed: null,
    accessibilityLabel: null,
    accessibilityRole: null,
    accessibilityState: null,
    accessibilityActions: null,
    onAccessibilityAction: null,
    style: null,
    children: null,
  };
  let onPress1;
  const tmp6Result2 = require("VoicePanelStyles");
  if (isScreenReaderEnabled) {
    onPress1 = accessibilityProps.onPress;
  }
  element.onPress = onPress1;
  element.props = props;
  element.pressed = sharedValue;
  const intl = tmp6(tmp3[29]).intl;
  element.accessibilityLabel = intl.string(require("util").t.Q8gkVL);
  ({ accessibilityRole: obj7.accessibilityRole, accessibilityState: obj7.accessibilityState } = accessibilityProps);
  element.accessibilityActions = accessibilityActions;
  element.onAccessibilityAction = onAccessibilityAction;
  element.style = tmp5 ? voicePanelButtonStyles.iconBgSelected : voicePanelButtonStyles.iconBg;
  if (tmp5) {
    let color = voicePanelButtonStyles.iconFillSelected.color;
  } else {
    color = voicePanelButtonStyles.iconFill.color;
  }
  const obj5 = { children: null };
  element.children = closure_13(require("MicrophoneIcon").MicrophoneIcon, { color, size: "lg" });
  obj4.children = closure_13(onPress2(sharedValue[28]), element);
  const items10 = [closure_13(require("LegacyBaseButton").GestureDetector, obj4)];
  const obj6 = { style: null, variant: "footnote/medium", children: null };
  const items11 = [tmp.text, voicePanelButtonStyles.iconFill];
  obj6.style = items11;
  const intl2 = tmp6(tmp3[29]).intl;
  obj6.children = intl2.string(require("util").t.Q8gkVL);
  items10[1] = closure_13(require("Text/Text").Text, obj6);
  obj5.children = items10;
  return closure_15(closure_14, obj5);
}
export function MicButton(arg0) {
  let mute;
  let dominantMuteState;
  let voicePanelButtonStyles;
  ({ props, wrapperSpecs } = arg0);
  const channelId = noop.useContext(dominantMuteState(voicePanelButtonStyles[17])).channelId;
  closure_129_0 = channelId;
  closure_129_1 = noop.useRef(null);
  items = [
    ChannelStore,
    AuthenticationStore,
    VoiceStateStore,
    MediaEngineStore,
    PermissionStore,
    ImpersonateStore,
    GameConsoleStore,
    UserStore,
  ];
  const items1 = [channelId];
  const stateFromStoresObject = mute(voicePanelButtonStyles[13]).useStateFromStoresObject(
    items,
    () => {
      const channel = ChannelStore.getChannel(mute);
      if (null != channel) {
        const obj = {
          channel,
          AuthenticationStore,
          VoiceStateStore,
          MediaEngineStore,
          PermissionStore,
          ImpersonateStore,
        };
        let muteStates = useMuteStates.getMuteStates(obj);
      } else {
        muteStates = { selfMute: false, suppress: false, mute: false };
      }
      const current = dominantMuteState.current;
      let selfMute;
      if (current != null) {
        selfMute = current.selfMute;
      }
      let tmp11 = selfMute !== muteStates.selfMute;
      if (tmp11) {
        const currentUser = UserStore.getCurrentUser();
        let isStaffResult;
        if (currentUser != null) {
          isStaffResult = currentUser.isStaff();
        }
        tmp11 = isStaffResult;
      }
      if (tmp11) {
        const current2 = dominantMuteState.current;
        let selfMute1;
        if (current2 != null) {
          selfMute1 = current2.selfMute;
        }
        logger.info("Self mute changed", selfMute1, ">", muteStates.selfMute);
      }
      dominantMuteState.current = muteStates;
      return VoiceActionUtils.createMuteHandler(muteStates, null != GameConsoleStore.getAwaitingRemoteSessionInfo());
    },
    items1,
  );
  mute = stateFromStoresObject.mute;
  dominantMuteState = stateFromStoresObject.dominantMuteState;
  let obj = mute(voicePanelButtonStyles[13]);
  voicePanelButtonStyles = mute(voicePanelButtonStyles[27]).useVoicePanelButtonStyles(wrapperSpecs);
  const items2 = [voicePanelButtonStyles, mute, dominantMuteState];
  const memo = noop.useMemo(() => {
    if (dominantMuteState === VoiceActionUtils.DominantMuteState.SERVER_MUTE) {
      const obj2 = { color: voicePanelButtonStyles.iconFillRed.color };
      let tmp3Result = state(MicrophoneDenyIcon.MicrophoneDenyIcon, obj2);
    } else {
      if (mute) {
        let color = voicePanelButtonStyles.iconFillRed.color;
      } else {
        color = voicePanelButtonStyles.iconFill.color;
      }
      const obj = { color, muted: mute };
      tmp3Result = state(VoicePanelRiveMicButton.VoicePanelRiveMicButton, obj);
    }
    return tmp3Result;
  }, items2);
  const element = {
    props,
    onPress: stateFromStoresObject.onPress,
    accessibilityLabel: null,
    style: null,
    children: null,
  };
  let obj2 = mute(voicePanelButtonStyles[27]);
  const intl = mute(voicePanelButtonStyles[29]).intl;
  const string = intl.string;
  const t = mute(voicePanelButtonStyles[29]).t;
  if (mute) {
    let stringResult = string(t.YqAjXy);
  } else {
    stringResult = string(t.w4m945);
  }
  element.accessibilityLabel = stringResult;
  element.style = mute ? voicePanelButtonStyles.iconBgVoiceMuted : voicePanelButtonStyles.iconBg;
  element.children = memo;
  return closure_13(dominantMuteState(voicePanelButtonStyles[28]), element);
}
