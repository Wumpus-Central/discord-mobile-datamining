// discord_app/modules/voice_panel/native/VoicePanelController.tsx
import DurationsDefault from "../../../utils/Durations.tsx";
import ComponentDispatchUtils from "../../../utils/ComponentDispatchUtils.tsx";
import util from "../../../intl/index.native.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import useWindowDimensions from "../../screen/useWindowDimensions.native.tsx";
import _mod1714 from "../../../../_runtime/metro/01714__.js";
import embeddedActivityLocationUtils from "../../activities/utils/embeddedActivityLocationUtils.tsx";
import native from "../../../../discord_common/js/packages/design/native.tsx";
import AudioActionCreatorsDefault from "../../../actions/AudioActionCreators.tsx";
import AppAnalyticsUtils from "../../app_analytics/AppAnalyticsUtils.tsx";
import ChannelRTCActionCreatorsDefault from "../../../actions/ChannelRTCActionCreators.tsx";
import ChatInputUtils from "../../../utils/native/ChatInputUtils.tsx";
import ToastActionCreatorsDefault from "../../toast/native/ToastActionCreators.tsx";
import DeviceOrientation from "../../device/native/DeviceOrientation.tsx";
import MicrophoneSlashIcon from "../../../design/components/Icon/native/redesign/generated/MicrophoneSlashIcon.tsx";
import ChannelRTCParticipants from "../../calls/ChannelRTCParticipants.tsx";
import cheapWorkletShallowEqual from "../../reanimated/native/cheapWorkletShallowEqual.tsx";
import EmbeddedActivitiesActionCreators from "../../activities/EmbeddedActivitiesActionCreators.tsx";
import StageChannelUnifiedCallExperiment from "../../stage_channels/StageChannelUnifiedCallExperiment.tsx";
import VoicePanelCardLayoutManagerDefault from "card/VoicePanelCardLayoutManager.tsx";
import updateSharedValueIfChangedDefault from "../../reanimated/utils/updateSharedValueIfChanged.native.tsx";
import VoicePanelPIPStateContext from "pip/VoicePanelPIPStateContext.tsx";
import CallTransferDockedCall from "../../call_transfer/native/CallTransferDockedCall.tsx";
import VideoSlashIcon from "../../../design/components/Icon/native/redesign/generated/VideoSlashIcon.tsx";
import applyActivityOrientationLockDefault from "../../activities/native/applyActivityOrientationLock.tsx";
import trackActivityThermalStateNoticeShown from "../../activities/trackActivityThermalStateNoticeShown.tsx";
import VoicePanelFloatingCTAUtils from "controls/utils/VoicePanelFloatingCTAUtils.tsx";
import useVoicePanelDockMorphStateDefault from "dock/useVoicePanelDockMorphState.tsx";
import useIsVoicePanelParticipantFocusable from "utils/useIsVoicePanelParticipantFocusable.tsx";
import useVoicePanelParticipantsDefault from "hooks/useVoicePanelParticipants.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import EmbeddedActivitiesStore from "../../activities/EmbeddedActivitiesStore.tsx";
import ChannelRTCStore from "../../calls/ChannelRTCStore.tsx";
import ImpersonateStore from "../../impersonate/ImpersonateStore.tsx";
import AppFreezeStore from "../../panels/morphable/AppFreezeStore.tsx";
import SafeAreaDisabledStore from "../../panels/morphable/native/SafeAreaDisabledStore.tsx";
import ChannelCallLifecycleStore from "../../video_calls/native/ChannelCallLifecycleStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import MediaEngineStore from "../../../stores/MediaEngineStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import RTCConnectionStore from "../../../stores/RTCConnectionStore.tsx";
import SelectedChannelStore from "../../../stores/SelectedChannelStore.tsx";
import VoiceStateStore from "../../../stores/VoiceStateStore.tsx";
import VoicePanelStore from "../VoicePanelStore.tsx";

const require = globalThis.__r;

require = fn;
const AppState = fn(17).AppState;
const VoicePanelConstants = fn(11779);
({ VoicePanelModes: closure_21, getAnalyticsNameForVoicePanelMode: closure_22 } = VoicePanelConstants);
const VoicePanelControlsConstants = fn(11777);
({
  CONTROLS_HEIGHT: closure_23,
  CONTROLS_HEIGHT_PTT: closure_24,
  CONTROLS_HIDE_TIMEOUT: closure_25,
  VoicePanelControlsModes: closure_26,
} = VoicePanelControlsConstants);
const Constants = fn(1071);
({ AnalyticEvents: closure_27, ComponentActions: closure_28, InputModes: closure_29 } = Constants);
const ActivityPanelModes = fn(5509).ActivityPanelModes;
const isActivityParticipant = fn(5519).isActivityParticipant;
const MorphablePanelModes = fn(11780).MorphablePanelModes;
const jsxProd = fn(21);
({ jsx: items, jsxs: closure_34 } = jsxProd);
let closure_35 = {
  code: "(function VoicePanelControllerTsx1(){let[focused,mode,connected]=this.__closure;var _focused$get;return[(_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id,mode.get(),connected.get()];})",
};
let closure_36 = {
  code: "(function VoicePanelControllerTsx2(props,previous){let[cheapWorkletArrayShallowEqual,scheduleOnRN,handleAnimatedReaction]=this.__closure;if(cheapWorkletArrayShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const[focusedParticipantId,voicePanelMode,connectedValue]=props;scheduleOnRN(handleAnimatedReaction,{focusedParticipantId:focusedParticipantId,voicePanelMode:voicePanelMode,connectedValue:connectedValue});})",
};
const MINUTE = DurationsDefault.Millis.MINUTE;
let closure_38 = {
  code: "(function VoicePanelControllerTsx3(){let[focused,workletPipStateId]=this.__closure;var _focused$get;return[(_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id,workletPipStateId];})",
};
let closure_39 = {
  code: "(function VoicePanelControllerTsx4(props,previous){let[cheapWorkletArrayShallowEqual,scheduleOnRN,handleStateUpdates]=this.__closure;if(cheapWorkletArrayShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const[focusedId,pipParticipantId]=props;scheduleOnRN(handleStateUpdates,{focusedId:focusedId,pipParticipantId:pipParticipantId});})",
};
let closure_40 = {
  code: "(function VoicePanelControllerTsx5(value){let[isFocusedVideoZoomed]=this.__closure;isFocusedVideoZoomed.set(value);})",
};
let closure_41 = {
  code: "(function VoicePanelControllerTsx6(){let[mode,workletVoicePanelModesPanel,workletMorphablePanelModesPanel,workletVoicePanelModesPip,workletMorphablePanelModesPip,workletMorphablePanelModesUndefined]=this.__closure;switch(mode.get()){case workletVoicePanelModesPanel:{return workletMorphablePanelModesPanel;}case workletVoicePanelModesPip:{return workletMorphablePanelModesPip;}default:{return workletMorphablePanelModesUndefined;}}})",
};
let closure_42 = {
  code: "(function VoicePanelControllerTsx7(){let[controlsSpecs,workletVoicePanelControlsModesFloatingDefault,scheduleOnRN,_queueHideControls]=this.__closure;const specs=controlsSpecs.get();if(specs.locked)return;if(specs.mode!==workletVoicePanelControlsModesFloatingDefault)return;scheduleOnRN(_queueHideControls);})",
};
let closure_43 = { code: "(function VoicePanelControllerTsx8(){let[mode]=this.__closure;return mode.get();})" };
let closure_44 = {
  code: "(function VoicePanelControllerTsx9(value){let[workletVoicePanelModesPanel,scheduleOnRN,_queueHideControls,_clearHideControlsQueue]=this.__closure;if(value===workletVoicePanelModesPanel){scheduleOnRN(_queueHideControls);}else{scheduleOnRN(_clearHideControlsQueue);}})",
};
let closure_45 = {
  code: "(function VoicePanelControllerTsx10(){let[connected]=this.__closure;return connected.get();})",
};
let closure_46 = {
  code: "(function VoicePanelControllerTsx11(connected){let[updateSharedValueIfChanged,controlsSpecs,pushToTalk,CONTROLS_HEIGHT_PTT,CONTROLS_HEIGHT]=this.__closure;updateSharedValueIfChanged(controlsSpecs,{height:pushToTalk&&connected?CONTROLS_HEIGHT_PTT:CONTROLS_HEIGHT,pushToTalk:pushToTalk});})",
};
let closure_47 = {
  code: "(function VoicePanelControllerTsx12({windowState:windowState,safeAreaState:safeAreaState,contentState:contentState}){let[isConnected,cheapWorkletShallowEqual,contentDimensions,windowDimensions,safeArea,scheduleOnRN,executeLayoutManagerEffect]=this.__closure;if(isConnected&&!cheapWorkletShallowEqual(contentDimensions.get(),contentState)){contentDimensions.set(contentState);}if(!cheapWorkletShallowEqual(windowDimensions.get(),windowState)){windowDimensions.set(windowState);}if(!cheapWorkletShallowEqual(safeArea.get(),safeAreaState)){safeArea.set(safeAreaState);}scheduleOnRN(executeLayoutManagerEffect);})",
};
let closure_48 = {
  code: "(function VoicePanelControllerTsx13(){let[connected,mode,sharedTransitionState]=this.__closure;return[connected.get(),mode.get(),sharedTransitionState.get()];})",
};
let closure_49 = {
  code: "(function VoicePanelControllerTsx14(props,previous){let[cheapWorkletArrayShallowEqual,workletTransitionStatesYeeted,workletVoicePanelModesDismissed,scheduleOnRN,setMode,workletVoicePanelModesPanel,workletVoicePanelModesPip,isDockEnabled]=this.__closure;if(cheapWorkletArrayShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const[isConnected,currentMode,currentTransitionState]=props;if(currentTransitionState===workletTransitionStatesYeeted){if(currentMode!==workletVoicePanelModesDismissed){scheduleOnRN(setMode,workletVoicePanelModesDismissed);}}else if(currentMode===workletVoicePanelModesDismissed){var _previous$;let previousMode=(_previous$=previous===null||previous===void 0?void 0:previous[1])!==null&&_previous$!==void 0?_previous$:workletVoicePanelModesPanel;switch(previousMode){case workletVoicePanelModesPanel:case workletVoicePanelModesPip:if(!isConnected){previousMode=workletVoicePanelModesPanel;}break;default:previousMode=workletVoicePanelModesPanel;}scheduleOnRN(setMode,previousMode);}else if(!isDockEnabled&&!isConnected&&(previous===null||previous===void 0?void 0:previous[0])===true&&currentMode===workletVoicePanelModesPip){scheduleOnRN(setMode,workletVoicePanelModesPanel);}})",
};
let closure_50 = {
  code: "(function VoicePanelControllerTsx15(){let[mode,controlsSpecs]=this.__closure;return[mode.get(),controlsSpecs.get().mode];})",
};
let closure_51 = {
  code: "(function VoicePanelControllerTsx16(props,previous){let[cheapWorkletArrayShallowEqual,workletVoicePanelControlsModesDrawer,workletVoicePanelModesPanel,scheduleOnRN,dismissKeyboard]=this.__closure;if(cheapWorkletArrayShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const[currentMode,currentControlsMode]=props;if(currentControlsMode!==workletVoicePanelControlsModesDrawer||currentMode!==workletVoicePanelModesPanel||(previous===null||previous===void 0?void 0:previous[0])!==workletVoicePanelModesPanel){scheduleOnRN(dismissKeyboard);}})",
};
let closure_52 = {
  code: "(function VoicePanelControllerTsx17(){let[wrapperDimensions,preJoinContentSize,dockMorphState,controlsSpecs,safeArea]=this.__closure;const{drawerHeight:drawerHeight}=wrapperDimensions.get();const contentHeight=preJoinContentSize.get();if(!dockMorphState.isHeldElsewhere.get()||contentHeight<=0||drawerHeight<=0)return 0;return Math.max(drawerHeight-contentHeight-controlsSpecs.get().height-safeArea.get().bottom,0.2*drawerHeight);})",
};
let closure_53 = {
  code: "(function VoicePanelControllerTsx18(top){let[heldSheetTop]=this.__closure;if(top!==heldSheetTop.get())heldSheetTop.set(top);})",
};
let closure_54 = {
  code: "(function VoicePanelControllerTsx19(){let[dockHeight,dockActivityHideProgress]=this.__closure;return dockHeight.get()*(1-dockActivityHideProgress.get());})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/VoicePanelController.tsx");

export default function VoicePanelController(channelId) {
  channelId = channelId.channelId;
  _require = channelId;
  const guildId = channelId.guildId;
  importDefault = guildId;
  ({ transitionState, transitionCleanUp } = channelId);
  _slicedToArray = undefined;
  noop = undefined;
  let type;
  let sharedValue;
  let sharedValue14;
  let sharedValue6;
  let sharedValue7;
  let first5;
  let sharedValue1;
  let sharedValue8;
  let sharedValue3;
  let sharedValue5;
  let sharedValue2;
  let sharedValue4;
  let sharedValue9;
  let callback;
  let sharedValue10;
  let sharedValue11;
  let derivedValue;
  let first4;
  closure_24 = undefined;
  let callback3;
  constants2 = undefined;
  let callback5;
  let callback4;
  let callback6;
  let setControlsMode;
  let first6;
  let callback7;
  let dismissPanel;
  let callback8;
  let stateFromStores2;
  let pipAvoidanceSpecs;
  let sharedValue16;
  let callback13;
  let dismissToPIPGestureRef;
  let dockPTTPortalHostName;
  let dockPTTMeasureHostRef;
  let tmp = _require;
  let items1 = [sharedValue5];
  const stateFromStores = require("initialize").useStateFromStores(
    items1,
    () => sharedValue5.getMode() === callback6.PUSH_TO_TALK,
  );
  let obj2 = noop;
  let first = _slicedToArray(
    noop.useState(() => {
      const tmp = _undefined(streamOutputSinkStack[68]);
      return new _undefined(streamOutputSinkStack[68])(sharedValue5.getMediaEngine());
    }),
    1,
  )[0];
  dependencyMap = first;
  const items2 = [first];
  const effect = noop.useEffect(() => () => streamOutputSinkStack.cleanUp(), items2);
  let obj = require("initialize");
  ({ items, isConnected } = useVoicePanelParticipantsDefault(channelId, guildId));
  closure_129_0 = items;
  closure_129_1 = isConnected;
  const first1 = _slicedToArray(
    noop.useState(() => new Set()),
    1,
  )[0];
  closure_129_2 = first1;
  const items3 = [isConnected, items, first1];
  const effect1 = noop.useEffect(() => {
    if (c1) {
      closure_0 = channelId(streamOutputSinkStack[67]).runAfterInteractions(() => {
        set.clear();
        for (const item10008 of closure_0) {
          let addResult = set.add(item10008.id);
          continue;
        }
      }, 100);
      return () => {
        if (closure_0 != null) {
          closure_0.cancel();
        }
      };
    } else {
      streamOutputSinkStack.clear();
    }
  }, items3);
  _slicedToArray = first1;
  const tmp9 = useVoicePanelParticipantsDefault(channelId, guildId);
  const first2 = _slicedToArray(
    noop.useState(require("MobileRTCV2Experiment").useIsMobileRTCV2Enabled("VoicePanelController")),
    1,
  )[0];
  noop = first2;
  const items4 = [channelId, first2];
  const layoutEffect = noop.useLayoutEffect(() => {
    if (c4) {
      state = VoicePanelStore.getState();
      const result = state.setChannelPanelWithDock(c0, true);
      return () => {
        state = sharedValue10.getState();
        return state.setChannelPanelWithDock(channelId, false);
      };
    }
  }, items4);
  closure_130_0 = channelId;
  closure_130_1 = isConnected;
  closure_130_2 = items;
  closure_130_3 = stateFromStores;
  closure_130_4 = first2;
  closure_130_5 = undefined;
  closure_130_6 = undefined;
  closure_130_7 = undefined;
  closure_130_8 = undefined;
  closure_130_9 = undefined;
  closure_130_10 = undefined;
  let channel = sharedValue3.getChannel(channelId);
  let flag;
  if (channel != null) {
    flag = channel.isDM();
  }
  if (flag == null) {
    flag = false;
  }
  type = undefined;
  if (channel != null) {
    type = channel.type;
  }
  let obj3 = require("MobileRTCV2Experiment");
  const tmp14 = sharedValue3;
  sharedValue = tmp(1661).useSharedValue(isConnected);
  const first3 = tmp5(
    obj2.useState(() => {
      if (!c4) {
        return c4;
      } else {
        if (!c4) {
          const voicePanelsPIP = VoicePanelStore.getState().voicePanelsPIP;
          if (!voicePanelsPIP.has(tmp2)) {
            let PIP = constants.PANEL;
          }
        }
        PIP = constants.PIP;
      }
    }),
    1,
  )[0];
  const tmpResult = tmp(1661);
  if (first3) {
    let PANEL = tmp18.PIP;
    let tmp19 = tmp18;
  } else {
    PANEL = tmp18.PANEL;
    tmp19 = tmp18;
  }
  sharedValue1 = tmp(1661).useSharedValue(PANEL);
  const tmpResult41 = tmp(1661);
  let size = tmp(1502).getWindowDimensions();
  closure_130_5 = size;
  const tmpResult42 = tmp(1502);
  const size1 = { width: size.width, height: size.height, landscape: size.width > size.height };
  sharedValue2 = tmp(1661).useSharedValue(size1);
  const tmpResult43 = tmp(1661);
  const rect = tmp(1636).getSafeAreaInsets();
  closure_130_6 = rect;
  const tmpResult44 = tmp(1636);
  let merged = Object.assign(rect);
  sharedValue3 = tmp(1661).useSharedValue({});
  let obj4 = {};
  const tmpResult45 = tmp(1661);
  const maxPanelWidth = tmp(20283).getMaxPanelWidth({
    windowWidth: size.width,
    connected: isConnected,
    safeAreaLeft: rect.left,
    safeAreaRight: rect.right,
  });
  let obj5 = { windowWidth: size.width, connected: isConnected, safeAreaLeft: rect.left, safeAreaRight: rect.right };
  const tmpResult46 = tmp(20283);
  if (first3) {
    let obj6 = {
      drawerHeight: null,
      drawerWidth: null,
      drawerX: 0,
      drawerY: 0,
      pipX: -1,
      pipY: -1,
      animated: false,
      mode: null,
    };
    ({ height: obj18.drawerHeight, width: obj18.drawerWidth } = size);
    obj6.mode = tmp19.PIP;
    let obj7 = obj6;
  } else {
    obj7 = {
      drawerHeight: size.height,
      drawerWidth: maxPanelWidth,
      drawerX: tmp(20283).getPanelX(size.width, maxPanelWidth),
      drawerY: size.height,
      pipX: -1,
      pipY: -1,
      animated: true,
      mode: tmp19.PANEL,
    };
    const tmpResult48 = tmp(20283);
  }
  sharedValue4 = tmp(1661).useSharedValue(obj7);
  const tmpResult47 = tmp(1661);
  sharedValue5 = tmp(1661).useSharedValue(0);
  const tmpResult49 = tmp(1661);
  sharedValue6 = tmp(1661).useSharedValue(false);
  const tmpResult50 = tmp(1661);
  sharedValue7 = tmp(1661).useSharedValue(null);
  const tmpResult51 = tmp(1661);
  sharedValue8 = tmp(1661).useSharedValue(0);
  first4 = tmp5(
    obj2.useState(() => new _undefined(streamOutputSinkStack[44])()),
    1,
  )[0];
  const tmpResult52 = tmp(1661);
  sharedValue9 = tmp(1661).useSharedValue(false);
  const items5 = [dockPTTPortalHostName, sharedValue9];
  _require = undefined;
  [tmp32, tmp33] = items5;
  class VoicePanelControllerTsx5 {
    constructor(arg0) {
      result = closure_0.set(channelId);
      return;
    }
  }
  const items6 = [tmp33];
  VoicePanelControllerTsx5.__closure = items6;
  VoicePanelControllerTsx5.__workletHash = 1592214518983;
  VoicePanelControllerTsx5.__initData = tmp32;
  const items7 = [sharedValue9];
  callback = obj2.useCallback(VoicePanelControllerTsx5, items7);
  const tmpResult53 = tmp(1661);
  sharedValue10 = tmp(1661).useSharedValue(sharedValue.useReducedMotion);
  closure_130_7 = sharedValue10;
  const items8 = [sharedValue10];
  const effect2 = obj2.useEffect(() => {
    function onChange() {
      const result = sharedValue14.set(sharedValue.useReducedMotion);
    }
    let result = sharedValue.addReactChangeListener(onChange);
    return () => {
      const result = AccessibilityStore.removeReactChangeListener(onChange);
    };
  }, items8);
  const tmpResult54 = tmp(1661);
  sharedValue11 = tmp(1661).useSharedValue({ gestureActive: false, x: 0, y: 0 });
  const tmpResult55 = tmp(1661);
  let isHeldElsewhere = tmp(11805).useIsHeldElsewhere(channelId);
  closure_130_8 = isHeldElsewhere;
  const tmpResult56 = tmp(11805);
  const sharedValue12 = tmp(1661).useSharedValue(isHeldElsewhere);
  closure_130_9 = sharedValue12;
  const items9 = [sharedValue12, isHeldElsewhere];
  const layoutEffect1 = obj2.useLayoutEffect(() => {
    const result = sharedValue7.set(sharedValue6);
  }, items9);
  const tmpResult57 = tmp(1661);
  const sharedValue13 = tmp(1661).useSharedValue(0);
  const tmp42 = useVoicePanelDockMorphStateDefault({
    isDockEnabled: first2,
    mountsMinimized: first3,
    mode: sharedValue1,
    connected: sharedValue,
    isHeldElsewhere: sharedValue12,
    heldSheetTop: sharedValue13,
    safeArea: sharedValue3,
    wrapperOffset: sharedValue11,
    wrapperDimensions: sharedValue4,
  });
  ({ PANEL: PANEL2, PIP } = tmp19);
  ({ PANEL: PANEL3, PIP: PIP2, UNDEFINED } = callback7);
  const tmpResult58 = tmp(1661);
  const items10 = [dockPTTMeasureHostRef, sharedValue1, PANEL2, PANEL3, PIP, PIP2, UNDEFINED];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  type = undefined;
  [tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49] = items10;
  class VoicePanelControllerTsx6 {
    constructor() {
      value = closure_0.get();
      if (closure_1 === value) {
        tmp5 = closure_2;
        return closure_2;
      } else {
        tmp2 = closure_3;
        if (closure_3 === value) {
          tmp4 = closure_4;
          return closure_4;
        } else {
          tmp3 = type;
          return type;
        }
      }
    }
  }
  const items11 = [tmp44, tmp45, tmp46, tmp47, tmp48, tmp49];
  VoicePanelControllerTsx6.__closure = items11;
  VoicePanelControllerTsx6.__workletHash = 4241355294740;
  VoicePanelControllerTsx6.__initData = tmp43;
  derivedValue = tmp(1661).useDerivedValue(VoicePanelControllerTsx6);
  first5 = tmp5(
    obj2.useState(() => {
      const obj = new VoicePanelCardLayoutManagerDefault(c0);
      obj.updateItems(c2);
      obj.updateProps({
        windowWidth: type.width,
        windowHeight: type.height,
        safeAreaLeft: sharedValue.left,
        safeAreaRight: sharedValue.right,
        safeAreaTop: sharedValue.top,
        safeAreaBottom: sharedValue.bottom,
        controlBarSize: c3 ? set : dependencyMap,
      });
      return obj;
    }),
    1,
  )[0];
  closure_130_10 = first5;
  const items12 = [first5];
  const layoutEffect2 = obj2.useLayoutEffect(() => () => flag.cleanUp(), items12);
  const tmpResult59 = tmp(1661);
  sharedValue14 = tmp(1661).useSharedValue(first5.getContentDimensions());
  closure_24 = tmp42;
  closure_131_0 = sharedValue1;
  closure_131_1 = isConnected;
  closure_131_2 = stateFromStores;
  closure_131_3 = undefined;
  closure_131_4 = undefined;
  closure_131_5 = undefined;
  closure_131_6 = undefined;
  closure_131_7 = undefined;
  closure_131_8 = undefined;
  closure_131_9 = undefined;
  tmp(1661);
  const obj8 = { mode: constants2.FLOATING_DEFAULT, locked: false, height: null, pushToTalk: null };
  if (stateFromStores) {
    if (isConnected) {
      let tmp56 = closure_24;
    }
    obj8.height = tmp56;
    obj8.pushToTalk = stateFromStores;
    const tmp54Result = tmp54(obj8);
    closure_131_3 = tmp54Result;
    closure_131_4 = obj2.useRef(-1);
    const callback1 = obj2.useCallback(() => {
      if (-1 !== isDockEnabled.current) {
        const _clearTimeout = clearTimeout;
        clearTimeout(isDockEnabled.current);
        isDockEnabled.current = -1;
      }
    }, []);
    closure_131_5 = callback1;
    const items13 = [tmp54Result, callback1, sharedValue1];
    const callback2 = obj2.useCallback(() => {
      type();
      if (-1 === isDockEnabled.current) {
        const _setTimeout = setTimeout;
        tmp2.current = setTimeout(() => {
          type();
          if (channelId.get() === sharedValue11.PANEL) {
            let locked = mountedCards.get().mode !== constants.FLOATING_DEFAULT;
            if (!locked) {
              locked = mountedCards.get().locked;
            }
            if (!locked) {
              const obj2 = { mode: constants.HIDDEN };
              c1(c2[48])(mountedCards, obj2);
            }
          }
        }, closure_2_25);
      }
    }, items13);
    closure_131_6 = callback2;
    const items14 = [tmp54Result, callback2];
    const memo = obj2.useMemo(() => {
      closure_0 = _undefined(streamOutputSinkStack[49]).debounce(function _setControlsMode(mode, returnMode) {
        c1(c2[48])(mountedCards, { mode, returnMode });
        sharedValue();
      }, 200);
      return {
        cancelControlsDebounce() {
          return closure_0.cancel();
        },
        setControlsMode(returnMode) {
          ({ mode, debounce } = returnMode);
          if (debounce === undefined) {
            debounce = false;
          }
          let FLOATING_DEFAULT = returnMode.returnMode;
          if (FLOATING_DEFAULT === undefined) {
            FLOATING_DEFAULT = constants2.FLOATING_DEFAULT;
          }
          if (debounce) {
            closure_0(mode, FLOATING_DEFAULT);
          } else {
            closure_0.cancel();
            const obj2 = { mode, returnMode: FLOATING_DEFAULT };
            updateSharedValueIfChangedDefault(c3, obj2);
            sharedValue();
          }
        },
      };
    }, items14);
    closure_131_7 = memo.cancelControlsDebounce;
    setControlsMode = memo.setControlsMode;
    closure_131_8 = setControlsMode;
    const _Set = Set;
    set = new Set();
    closure_131_9 = obj2.useRef(set);
    const items15 = [tmp54Result, callback2, callback1];
    const items16 = [setControlsMode];
    callback3 = obj2.useCallback((arg0) => {
      let v4Result = arg0;
      if (arg0 == null) {
        v4Result = channelId(streamOutputSinkStack[50]).v4();
        let obj = channelId(streamOutputSinkStack[50]);
      }
      channelId = v4Result;
      return {
        lock(FLOATING_DEFAULT) {
          const current = sharedValue7.current;
          if (!current.has(v4Result)) {
            type();
            const current2 = sharedValue7.current;
            current2.add(v4Result);
            const obj = { locked: sharedValue7.current.size > 0 };
            if (null != FLOATING_DEFAULT) {
              obj.mode = FLOATING_DEFAULT;
            }
            updateSharedValueIfChangedDefault(c3, obj);
          }
        },
        unlock(mode) {
          const current = sharedValue7.current;
          if (current.has(v4Result)) {
            const current2 = sharedValue7.current;
            current2.delete(v4Result);
            const obj = { locked: sharedValue7.current.size > 0 };
            if (null != mode) {
              obj.mode = mode;
            }
            updateSharedValueIfChangedDefault(c3, obj);
            sharedValue();
          }
        },
      };
    }, items15);
    const items17 = [setControlsMode, tmp54Result];
    callback4 = obj2.useCallback(() => {
      let obj = arg0;
      if (arg0 === undefined) {
        obj = { debounce: false };
      }
      sharedValue6({ mode: constants2.HIDDEN, debounce: obj.debounce });
    }, items16);
    callback5 = obj2.useCallback(() => {
      let obj = arg0;
      if (arg0 === undefined) {
        obj = {};
      }
      let debounce = obj.debounce;
      if (debounce === undefined) {
        debounce = false;
      }
      let mode = mountedCards.get().returnMode;
      if (mode == null) {
        mode = constants2.FLOATING_DEFAULT;
      }
      return sharedValue6({ mode, debounce });
    }, items17);
    let FLOATING_DEFAULT = tmp55.FLOATING_DEFAULT;
    const items18 = [closure_42, tmp54Result, FLOATING_DEFAULT, tmp(1714).scheduleOnRN, callback2];
    _require = undefined;
    importDefault = undefined;
    dependencyMap = undefined;
    _slicedToArray = undefined;
    [tmp71, tmp72, tmp73, tmp74, tmp75] = items18;
    class VoicePanelControllerTsx7 {
      constructor() {
        value = closure_0.get();
        if (!value.locked) {
          tmp2 = closure_1;
          if (value.mode === closure_1) {
            tmp3 = closure_2;
            tmp4 = closure_3;
            tmp5 = closure_2(closure_3);
          }
        }
        return;
      }
    }
    const items19 = [tmp72, tmp73, tmp74, tmp75];
    VoicePanelControllerTsx7.__closure = items19;
    VoicePanelControllerTsx7.__workletHash = 6743849587297;
    VoicePanelControllerTsx7.__initData = tmp71;
    const items20 = [tmp54Result, callback2, FLOATING_DEFAULT];
    callback6 = obj2.useCallback(VoicePanelControllerTsx7, items20);
    const items21 = [closure_43, sharedValue1];
    _require = undefined;
    [tmp79, tmp80] = items21;
    class VoicePanelControllerTsx8 {
      constructor() {
        return closure_0.get();
      }
    }
    const items22 = [tmp80];
    VoicePanelControllerTsx8.__closure = items22;
    VoicePanelControllerTsx8.__workletHash = 6699398210324;
    VoicePanelControllerTsx8.__initData = tmp79;
    const items23 = [closure_44, tmp19.PANEL, tmp(1714).scheduleOnRN, callback2, callback1];
    _require = undefined;
    importDefault = undefined;
    dependencyMap = undefined;
    _slicedToArray = undefined;
    [tmp83, tmp84, tmp85, tmp86, tmp87] = items23;
    class VoicePanelControllerTsx9 {
      constructor(arg0) {
        tmp = closure_1(channelId === closure_0 ? closure_2 : closure_3);
        return;
      }
    }
    const items24 = [tmp84, tmp85, tmp86, tmp87];
    VoicePanelControllerTsx9.__closure = items24;
    VoicePanelControllerTsx9.__workletHash = 10101856584165;
    VoicePanelControllerTsx9.__initData = tmp83;
    const animatedReaction = tmp(1661).useAnimatedReaction(VoicePanelControllerTsx8, VoicePanelControllerTsx9);
    const items25 = [stateFromStores, tmp54Result, isConnected];
    const layoutEffect3 = obj2.useLayoutEffect(() => {
      if (c2) {
        if (c1) {
          let tmp5 = set;
        }
        const obj = { height: tmp5, pushToTalk: tmp3 };
        tmp(tmp2, obj);
      }
      tmp5 = dependencyMap;
    }, items25);
    const tmpResult62 = tmp(1661);
    const items26 = [closure_45, sharedValue];
    _require = undefined;
    [tmp92, tmp93] = items26;
    class VoicePanelControllerTsx10 {
      constructor() {
        return closure_0.get();
      }
    }
    const items27 = [tmp93];
    VoicePanelControllerTsx10.__closure = items27;
    VoicePanelControllerTsx10.__workletHash = 739056177037;
    VoicePanelControllerTsx10.__initData = tmp92;
    const items28 = [closure_46, tmp8(11783), tmp54Result, stateFromStores, closure_24];
    let tmp96 = first4;
    items28[5] = first4;
    _require = undefined;
    importDefault = undefined;
    dependencyMap = undefined;
    _slicedToArray = undefined;
    noop = undefined;
    [tmp98, tmp99, tmp100, tmp101, tmp102, tmp103] = items28;
    class VoicePanelControllerTsx11 {
      constructor(arg0) {
        if (closure_2) {
          tmp4 = channelId;
          if (channelId) {
            tmp5 = closure_3;
          }
          obj = { height: null, pushToTalk: null };
          obj.height = tmp5;
          obj.pushToTalk = tmp3;
          tmpResult = tmp(tmp2, obj);
          return;
        }
        tmp5 = closure_4;
        return;
      }
    }
    const items29 = [tmp99, tmp100, tmp101, tmp102, tmp103];
    VoicePanelControllerTsx11.__closure = items29;
    VoicePanelControllerTsx11.__workletHash = 17384584861986;
    VoicePanelControllerTsx11.__initData = tmp98;
    const animatedReaction1 = tmp(1661).useAnimatedReaction(VoicePanelControllerTsx10, VoicePanelControllerTsx11);
    const items30 = [,];
    class VoicePanelControllerTsx5 {
      constructor(arg0) {
        result = closure_0.set(channelId);
        return;
      }
    }
    items30[1] = callback1;
    const layoutEffect4 = obj2.useLayoutEffect(
      () => () => {
        sharedValue14();
        type();
      },
      items30,
    );
    const items31 = [setControlsMode];
    const effect3 = obj2.useEffect(() => {
      function closeTiV() {
        sharedValue6({ mode: constants.FLOATING_DEFAULT });
      }
      let ComponentDispatch = channelId(streamOutputSinkStack[51]).ComponentDispatch;
      const subscription = ComponentDispatch.subscribe(callback4.VOICE_PANEL_TIV_CLOSE, closeTiV);
      return () => {
        const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
        ComponentDispatch.unsubscribe(constants4.VOICE_PANEL_TIV_CLOSE, closeTiV);
      };
    }, items31);
    constants2 = tmp54Result;
    const tmp95 = closure_24;
    const tmpResult63 = tmp(1661);
    const items32 = [closure_52, sharedValue4, sharedValue8, tmp42, tmp54Result, sharedValue3];
    _require = undefined;
    importDefault = undefined;
    dependencyMap = undefined;
    _slicedToArray = undefined;
    noop = undefined;
    [tmp109, tmp110, tmp111, tmp112, tmp113, tmp114] = items32;
    class VoicePanelControllerTsx17 {
      constructor() {
        drawerHeight = closure_0.get().drawerHeight;
        value = closure_1.get();
        isHeldElsewhere = closure_2.isHeldElsewhere;
        num = 0;
        if (isHeldElsewhere.get()) {
          num = 0;
          if (value > 0) {
            num = 0;
            if (drawerHeight > 0) {
              tmp2 = globalThis;
              _Math = Math;
              tmp4 = closure_3;
              diff = drawerHeight - value;
              tmp6 = closure_4;
              diff1 = diff - closure_3.get().height;
              num2 = 0.2;
              num = Math.max(diff1 - closure_4.get().bottom, 0.2 * drawerHeight);
            }
          }
        }
        return num;
      }
    }
    const items33 = [tmp110, tmp111, tmp112, tmp113, tmp114];
    VoicePanelControllerTsx17.__closure = items33;
    VoicePanelControllerTsx17.__workletHash = 11328167554169;
    VoicePanelControllerTsx17.__initData = tmp109;
    const items34 = [closure_53, tmp42.heldSheetTop];
    _require = undefined;
    [tmp117, tmp118] = items34;
    class VoicePanelControllerTsx18 {
      constructor(arg0) {
        obj = closure_0;
        if (channelId !== closure_0.get()) {
          result = obj.set(channelId);
        }
        return;
      }
    }
    const items35 = [tmp118];
    VoicePanelControllerTsx18.__closure = items35;
    VoicePanelControllerTsx18.__workletHash = 14058664561511;
    VoicePanelControllerTsx18.__initData = tmp117;
    const animatedReaction2 = tmp(1661).useAnimatedReaction(VoicePanelControllerTsx17, VoicePanelControllerTsx18);
    ({ beginDockEntry, dockJoinMorphOrigin, heldSheetTop } = tmp42);
    closure_132_0 = channelId;
    closure_132_1 = isConnected;
    closure_132_2 = sharedValue1;
    closure_132_3 = sharedValue;
    closure_132_4 = transitionState;
    closure_132_5 = tmp54Result;
    closure_132_6 = setControlsMode;
    closure_132_7 = first2;
    class VoicePanelControllerTsx6 {
      constructor() {
        value = closure_0.get();
        if (closure_1 === value) {
          tmp5 = closure_2;
          return closure_2;
        } else {
          tmp2 = closure_3;
          if (closure_3 === value) {
            tmp4 = closure_4;
            return closure_4;
          } else {
            tmp3 = type;
            return type;
          }
        }
      }
    }
    const tmp5Result = tmp5(
      obj2.useState(() => {
        if (!sharedValue14) {
          const voicePanelsPIP = VoicePanelStore.getState().voicePanelsPIP;
          if (!voicePanelsPIP.has(tmp)) {
            let PIP = constants.PANEL;
          }
          return PIP;
        }
        PIP = constants.PIP;
      }),
      2,
    );
    first6 = tmp5Result[0];
    closure_132_9 = first6;
    closure_132_10 = tmp122;
    closure_133_0 = channelId;
    closure_133_1 = isConnected;
    closure_133_2 = first2;
    closure_133_3 = first3;
    closure_133_4 = tmp122;
    closure_133_5 = beginDockEntry;
    closure_133_6 = sharedValue4;
    closure_133_7 = dockJoinMorphOrigin;
    closure_133_8 = heldSheetTop;
    closure_133_9 = obj2.useRef(isConnected);
    const items36 = [channelId, dockJoinMorphOrigin, heldSheetTop, isConnected, first2, tmp5Result[1], sharedValue4];
    const layoutEffect5 = obj2.useLayoutEffect(() => {
      if (c1) {
        if (c2) {
          if (!sharedValue7.current) {
            tmp3.current = true;
            if (null == ChannelRTCStore.getSelectedParticipantId(c0)) {
              value = sharedValue.get();
              ({ drawerX, drawerY, drawerWidth, drawerHeight } = value);
              const value2 = sharedValue6.get();
              const size = { x: drawerX, y: drawerY + value2, width: drawerWidth, height: drawerHeight - value2 };
              const result = sharedValue14.set(size);
              isDockEnabled(constants.PIP);
            }
          }
        }
      } else {
        sharedValue7.current = false;
      }
    }, items36);
    const items37 = [beginDockEntry, first3];
    const layoutEffect6 = obj2.useLayoutEffect(() => {
      if (c3) {
        type();
      }
    }, items37);
    const items38 = [sharedValue1, first4];
    callback7 = obj2.useCallback((arg0) => {
      if (arg0 === constants.PANEL) {
        if (streamOutputSinkStack.get() === tmp.PIP) {
          ChatInputUtils.dismissKeyboard();
          const cardThaw2 = sharedValue6.cardThaw;
        }
        flag(arg0);
      }
      const cardThaw = sharedValue6.cardThaw;
      cardThaw.cancel();
    }, items38);
    closure_132_11 = callback7;
    const layoutEffect7 = obj2.useLayoutEffect(() => {
      const result = streamOutputSinkStack.set(sharedValue7);
      if (c4 !== native.TransitionStates.YEETED) {
        const result1 = mountedCards.set(c1);
      }
    });
    const items39 = [channelId, sharedValue, sharedValue1, tmp54Result, setControlsMode, callback7];
    dismissPanel = obj2.useCallback(() => {
      if (type.get().mode === constants2.DRAWER) {
        const obj2 = { mode: tmp.FLOATING_DEFAULT };
        sharedValue(obj2);
        flag = true;
      } else {
        if (!mountedCards.get()) {
          if (null == obj.getDockedCall(c0)) {
            state = VoicePanelStore.getState();
            state.closeChannel(c0);
            flag = true;
          }
          obj = CallTransferDockedCall;
        }
        let flag2 = streamOutputSinkStack.get() === constants.PANEL;
        if (flag2) {
          first5(tmp9.PIP);
          flag2 = true;
        }
        flag = flag2;
      }
      return flag;
    }, items39);
    closure_134_0 = guildId;
    closure_134_1 = channelId;
    closure_134_2 = sharedValue7;
    const tmpResult64 = tmp(1661);
    const items40 = [sharedValue6];
    const stateFromStores1 = tmp(504).useStateFromStores(items40, () => ChannelRTCStore.getSelectedParticipantId(c1));
    closure_134_3 = stateFromStores1;
    const items41 = [guildId, channelId];
    callback8 = obj2.useCallback((id2) => {
      let result = null == id2;
      if (!result) {
        result = useIsVoicePanelParticipantFocusable.isVoicePanelParticipantFocusable(c0, c1, id2);
      }
      if (result) {
        const participant = ChannelRTCActionCreatorsDefault.selectParticipant(c1, id2);
      }
    }, items41);
    closure_134_4 = callback8;
    closure_134_5 = obj2.useRef(undefined);
    const targetDimensions = first5.getTargetDimensions(stateFromStores1);
    closure_134_6 = targetDimensions;
    const items42 = [sharedValue7, stateFromStores1, targetDimensions];
    const layoutEffect8 = obj2.useLayoutEffect(() => {
      let tmp2 = null;
      if (null != c3) {
        const obj = { id: tmp };
        const merged = Object.assign(sharedValue);
        tmp2 = obj;
      }
      const current = type.current;
      if (!obj2.cheapWorkletShallowEqual(tmp6, current)) {
        type.current = tmp2;
        const result = streamOutputSinkStack.set(tmp2);
      }
      obj2 = cheapWorkletShallowEqual;
      tmp6 = tmp2;
    }, items42);
    const tmp133 = tmp8(20286)(guildId, channelId, stateFromStores1);
    closure_134_7 = tmp133;
    const items43 = [stateFromStores1, tmp133, callback8];
    const effect4 = obj2.useEffect(() => {
      if (null != c3) {
        if (!sharedValue14) {
          isDockEnabled(null);
        }
      }
    }, items43);
    const items44 = [channelId, callback8];
    const effect5 = obj2.useEffect(
      () => () => {
        const channel = sharedValue3.getChannel(sharedValue9.getVoiceChannelId());
        let isGuildStageVoiceResult;
        if (channel != null) {
          isGuildStageVoiceResult = channel.isGuildStageVoice();
        }
        let tmp2 = true === isGuildStageVoiceResult;
        if (tmp2) {
          tmp2 = !c0(dependencyMap[57]).isStageUnifiedCall(channel, "VoicePanelController");
          const obj3 = c0(dependencyMap[57]);
        }
        if (tmp2) {
          tmp2 = sharedValue9.getVoiceChannelId() === _undefined;
        }
        if (!tmp2) {
          isDockEnabled(null);
        }
      },
      items44,
    );
    const tmpResult65 = tmp(504);
    const items45 = [sharedValue14];
    stateFromStores2 = tmp(504).useStateFromStores(items45, () => {
      const connectedActivityLocation = EmbeddedActivitiesStore.getConnectedActivityLocation();
      const embeddedActivityLocationChannelId =
        embeddedActivityLocationUtils.getEmbeddedActivityLocationChannelId(connectedActivityLocation);
      let tmp4 = null != connectedActivityLocation;
      const activityPanelMode = EmbeddedActivitiesStore.getActivityPanelMode();
      if (tmp4) {
        tmp4 = embeddedActivityLocationChannelId !== c0;
      }
      if (tmp4) {
        tmp4 = activityPanelMode === ActivityPanelModes.PANEL;
      }
      return tmp4;
    });
    let tmp138 = first2;
    if (first2) {
      tmp138 = transitionState === tmp(5375).TransitionStates.YEETED;
    }
    closure_135_0 = sharedValue2;
    closure_135_1 = sharedValue3;
    closure_135_2 = sharedValue14;
    closure_135_3 = isConnected;
    closure_135_4 = first5;
    const tmp5Result3 = tmp5(
      obj2.useState(() => {
        const windowDimensions = channelId(streamOutputSinkStack[41]).getWindowDimensions();
        ({ width, height } = windowDimensions);
        const size = { width, height, landscape: width > height };
        return size;
      }),
      2,
    );
    const first7 = tmp5Result3[0];
    closure_135_5 = first7;
    closure_135_6 = tmp141;
    const tmp136 = sharedValue14;
    const tmpResult66 = tmp(504);
    const tmp5Result4 = tmp5(obj2.useState(tmp(1636).getSafeAreaInsets()), 2);
    const first8 = tmp5Result4[0];
    closure_135_7 = first8;
    closure_135_8 = tmp144;
    const tmpResult67 = tmp(1636);
    const managerSubscription = tmp(11781).useManagerSubscription(first5);
    closure_135_9 = managerSubscription;
    const obj9 = {
      timeout: -1,
      layoutKey: managerSubscription,
      connected: isConnected,
      windowState: first7,
      safeAreaState: first8,
      contentDimensions: { width: 0, height: 0 },
    };
    const ref = obj2.useRef(obj9);
    closure_135_10 = ref;
    closure_136_0 = isConnected;
    closure_136_1 = ref;
    closure_136_2 = tmp141;
    closure_136_3 = tmp144;
    const items46 = [ref, isConnected, tmp5Result3[1], tmp5Result4[1]];
    const layoutEffect9 = obj2.useLayoutEffect(() => {
      if (_undefined.current.connected !== c0) {
        _undefined.current.connected = tmp;
        streamOutputSinkStack((safeAreaState) => {
          let windowState = safeAreaState;
          const windowDimensions = c0(1502).getWindowDimensions();
          ({ width, height } = windowDimensions);
          _undefined.current.windowState = { width, height, landscape: width > height };
          const obj = c0(1502);
          if (!obj2.cheapWorkletShallowEqual(safeAreaState, _undefined.current.windowState)) {
            windowState = _undefined.current.windowState;
          }
          return windowState;
        });
        mountedCards((safeAreaState) => {
          _undefined.current.safeAreaState = c0(1636).getSafeAreaInsets();
          const obj = c0(1636);
          if (!obj2.cheapWorkletShallowEqual(safeAreaState, _undefined.current.safeAreaState)) {
            safeAreaState = _undefined.current.safeAreaState;
          }
          return safeAreaState;
        });
      }
    }, items46);
    const callback9 = obj2.useCallback(() => {
      clearTimeout(flag.current.timeout);
      flag.current.timeout = setTimeout(() => {
        clearTimeout(ref.current.timeout);
        c0(c2[52]).batchUpdates(() => {
          closure_1_6((current) => {
            let windowState = current;
            if (!obj.cheapWorkletShallowEqual(ref.current.windowState, current)) {
              windowState = ref.current.windowState;
            }
            return windowState;
          });
          closure_1_8((current) => {
            let safeAreaState = current;
            if (!obj.cheapWorkletShallowEqual(ref.current.safeAreaState, current)) {
              safeAreaState = ref.current.safeAreaState;
            }
            return safeAreaState;
          });
        });
      }, 60);
    }, []);
    closure_135_11 = callback9;
    const items47 = [callback9];
    const layoutEffect10 = obj2.useLayoutEffect(() => {
      closure_0 = _undefined(streamOutputSinkStack[53])(function updateSafeAreas(current) {
        if (!obj.cheapWorkletShallowEqual(ref.current.safeAreaState, current)) {
          const obj2 = {};
          const merged = Object.assign(current);
          ref.current.safeAreaState = obj2;
          first5();
        }
        obj = c0(10043);
      });
      const safeAreaInsets = channelId(streamOutputSinkStack[42]).getSafeAreaInsets();
      let obj = channelId(streamOutputSinkStack[42]);
      if (!obj2.cheapWorkletShallowEqual(flag.current.safeAreaState, safeAreaInsets)) {
        let obj3 = {};
        let merged = Object.assign(safeAreaInsets);
        flag.current.safeAreaState = obj3;
        first5();
      }
      function updateWindowDimensions() {
        let windowDimensions = arg0;
        if (arg0 === undefined) {
          windowDimensions = c0(1502).getWindowDimensions();
          const obj = c0(1502);
        }
        ({ width, height } = windowDimensions);
        const size = { width, height, landscape: width > height };
        if (!obj3.cheapWorkletShallowEqual(ref.current.windowState, size)) {
          ref.current.windowState = size;
          first5();
        }
        obj3 = c0(10043);
      }
      closure_1 = _undefined(streamOutputSinkStack[54])(updateWindowDimensions);
      obj2 = channelId(streamOutputSinkStack[27]);
      let windowDimensions = channelId(streamOutputSinkStack[41]).getWindowDimensions();
      ({ width, height } = windowDimensions);
      let size = { width, height, landscape: width > height };
      const tmp3Result = channelId(streamOutputSinkStack[41]);
      if (!tmp3Result2.cheapWorkletShallowEqual(flag.current.windowState, size)) {
        flag.current.windowState = size;
        first5();
      }
      return () => {
        closure_0();
        closure_1();
      };
    }, items47);
    let id = obj2.useId();
    closure_135_12 = id;
    const items48 = [isConnected, id];
    const layoutEffect11 = obj2.useLayoutEffect(() => {
      if (c3) {
        state = SafeAreaDisabledStore.getState();
        const obj = { key: sharedValue1, lockEnabled: true };
        let safeAreaDisableLock = state.requestSafeAreaDisableLock(obj);
        return () => {
          state = first5.getState();
          const safeAreaDisableLock = state.requestSafeAreaDisableLock({ key, lockEnabled: false });
        };
      }
    }, items48);
    if (!tmp138) {
      first5.updateItems(items);
    }
    const obj10 = {
      windowWidth: null,
      windowHeight: null,
      safeAreaLeft: null,
      safeAreaRight: null,
      safeAreaTop: null,
      safeAreaBottom: null,
      controlBarSize: null,
    };
    ({ width: obj41.windowWidth, height: obj41.windowHeight } = first7);
    ({
      left: obj41.safeAreaLeft,
      right: obj41.safeAreaRight,
      top: obj41.safeAreaTop,
      bottom: obj41.safeAreaBottom,
    } = first8);
    if (stateFromStores) {
      tmp96 = tmp95;
    }
    obj10.controlBarSize = tmp96;
    const updatePropsResult = first5.updateProps(obj10);
    closure_135_13 = updatePropsResult;
    const items49 = [
      sharedValue14,
      updatePropsResult,
      managerSubscription,
      first5,
      sharedValue3,
      first8,
      sharedValue2,
      first7,
      isConnected,
    ];
    const layoutEffect12 = obj2.useLayoutEffect(() => {
      flag.current.layoutKey = sharedValue7;
      items = [
        closure_47,
        c3,
        cheapWorkletShallowEqual.cheapWorkletShallowEqual,
        c2,
        c0,
        c1,
        _mod1714.scheduleOnRN,
        function executeLayoutManagerEffect() {
          return _undefined4.handleLayoutEffect();
        },
      ];
      c0 = undefined;
      c1 = undefined;
      c2 = undefined;
      c3 = undefined;
      c4 = undefined;
      c5 = undefined;
      c6 = undefined;
      [tmp, tmp2, tmp3, tmp4, tmp5, tmp6, tmp7, tmp8] = items;
      class VoicePanelControllerTsx12 {
        constructor(arg0) {
          ({ windowState, safeAreaState, contentState } = arg0);
          tmp = closure_0;
          if (closure_0) {
            tmp2 = closure_1;
            tmp3 = closure_2;
            tmp = !closure_1(closure_2.get(), contentState);
          }
          if (tmp) {
            tmp4 = closure_2;
            result = closure_2.set(contentState);
          }
          obj = closure_3;
          tmp6 = closure_1;
          if (!closure_1(closure_3.get(), windowState)) {
            result1 = obj.set(windowState);
          }
          obj2 = closure_4;
          if (!tmp6(closure_4.get(), safeAreaState)) {
            result2 = obj2.set(safeAreaState);
          }
          tmp9 = closure_5(closure_6);
          return;
        }
      }
      const items1 = [tmp2, tmp3, tmp4, tmp5, tmp6, tmp7, tmp8];
      VoicePanelControllerTsx12.__closure = items1;
      VoicePanelControllerTsx12.__workletHash = 2580994334793;
      VoicePanelControllerTsx12.__initData = tmp;
      _mod1714.scheduleOnUI(VoicePanelControllerTsx12, {
        windowState: type,
        safeAreaState: sharedValue14,
        contentState: sharedValue8,
      });
    }, items49);
    const items50 = [first5];
    const effect6 = obj2.useEffect(() => {
      function checkDimensions() {
        if (!c3) {
          const size = _null(c2[41]).getWindowDimensions();
          const width = size.width;
          const height = size.height;
          let window_height = height;
          const result = checkDimensions.checkDimensionsMismatch(width, height);
          closure_2 = result;
          if (null != result) {
            const _setTimeout = setTimeout;
            window_height = setTimeout(() => {
              const windowDimensions = useWindowDimensions.getWindowDimensions();
              ({ width, height } = windowDimensions);
              let tmp4 = width === width;
              if (tmp4) {
                tmp4 = window_height === height;
              }
              if (tmp4) {
                if (null != c4.checkDimensionsMismatch(width, height)) {
                  c3 = true;
                  const obj4 = {
                    layout_width: null,
                    layout_height: null,
                    window_width: null,
                    window_height: null,
                    was_dirty: null,
                  };
                  ({ staleWidth: obj3.layout_width, staleHeight: obj3.layout_height } = result);
                  obj4.window_width = width;
                  obj4.window_height = window_height;
                  obj4.was_dirty = result.wasDirty;
                  AnalyticsUtilsDefault.track(constants3.VOICE_PANEL_LAYOUT_DESYNC, obj4);
                  c1 = null;
                }
              }
            }, 250);
          }
          let obj = _null(c2[41]);
        }
      }
      if (!channelId(streamOutputSinkStack[55]).isStable) {
        let _setInterval = setInterval;
        channelId = setInterval(checkDimensions, 1000);
        c1 = null;
        closure_2 = type.addEventListener("change", (event) => {
          if ("active" === event) {
            if (null == interval) {
              const _setInterval = setInterval;
              interval = setInterval(checkDimensions, 1000);
            }
          }
          if ("active" !== event) {
            const _clearInterval = clearInterval;
            clearInterval(interval);
            const _clearTimeout = clearTimeout;
            clearTimeout(c1);
            interval = null;
          }
        });
        c3 = false;
        return () => {
          clearInterval(c0);
          clearTimeout(c1);
          closure_2.remove();
        };
      }
    }, items50);
    const layoutEffect13 = obj2.useLayoutEffect(() => () => clearTimeout(ref.current.timeout), []);
    const items51 = [first6, stateFromStores2];
    const layoutEffect14 = obj2.useLayoutEffect(() => {
      if (tmp) {
        const result = EmbeddedActivitiesActionCreators.updateActivityPanelMode(ActivityPanelModes.PIP);
      }
      tmp = first6 === constants.PANEL && stateFromStores2;
    }, items51);
    const tmpResult68 = tmp(11781);
    const items52 = [closure_50, sharedValue1, tmp54Result];
    _require = undefined;
    importDefault = undefined;
    [tmp160, tmp161, tmp162] = items52;
    class VoicePanelControllerTsx15 {
      constructor() {
        items = [,];
        items[0] = closure_0.get();
        items[1] = closure_1.get().mode;
        return items;
      }
    }
    const items53 = [tmp161, tmp162];
    VoicePanelControllerTsx15.__closure = items53;
    VoicePanelControllerTsx15.__workletHash = 14860349997978;
    VoicePanelControllerTsx15.__initData = tmp160;
    const items54 = [
      closure_51,
      tmp(10043).cheapWorkletArrayShallowEqual,
      tmp55.DRAWER,
      tmp19.PANEL,
      tmp(1714).scheduleOnRN,
      tmp(5912).dismissKeyboard,
    ];
    closure_137_0 = undefined;
    closure_137_1 = undefined;
    closure_137_2 = undefined;
    closure_137_3 = undefined;
    closure_137_4 = undefined;
    [tmp165, tmp166, tmp167, tmp168, tmp169, tmp170] = items54;
    class VoicePanelControllerTsx16 {
      constructor(arg0, arg1) {
        tmp2 = arg1;
        tmp = closure_0;
        if (!tmp(channelId, tmp2)) {
          tmp3 = closure_3;
          num = 2;
          tmp4 = closure_3(channelId, 2);
          tmp6 = closure_1;
          tmp7 = tmp4[1] === closure_1;
          if (tmp7) {
            tmp8 = closure_2;
            tmp7 = tmp5 === closure_2;
          }
          if (tmp7) {
            first = undefined;
            if (arg1 != null) {
              first = arg1[0];
            }
            tmp10 = closure_2;
            tmp7 = first === closure_2;
          }
          if (!tmp7) {
            tmp11 = closure_3;
            tmp12 = closure_4;
            tmp13 = closure_3(closure_4);
          }
        }
        return;
      }
    }
    const items55 = [tmp166, tmp167, tmp168, tmp169, tmp170];
    VoicePanelControllerTsx16.__closure = items55;
    VoicePanelControllerTsx16.__workletHash = 4827135502251;
    VoicePanelControllerTsx16.__initData = tmp165;
    const animatedReaction3 = tmp(1661).useAnimatedReaction(VoicePanelControllerTsx15, VoicePanelControllerTsx16);
    closure_138_0 = channelId;
    closure_138_1 = transitionState;
    closure_138_2 = transitionCleanUp;
    const tmpResult69 = tmp(1661);
    const sharedValue15 = tmp(1661).useSharedValue(transitionState);
    closure_138_3 = sharedValue15;
    const items56 = [transitionState, sharedValue15, transitionCleanUp, channelId];
    const layoutEffect15 = obj2.useLayoutEffect(() => {
      const result = mountedCards.set(c1);
      if (c1 === native.TransitionStates.YEETED) {
        state = AppFreezeStore.getState();
        const obj = { lockEnabled: false, key: null };
        const _HermesInternal = HermesInternal;
        obj.key = "voice-panel-freeze-" + c0;
        const freezeLock = state.requestFreezeLock(obj);
        const _setTimeout = setTimeout;
        const timeout = setTimeout(c2, 500);
        return () => clearTimeout(closure_0);
      }
    }, items56);
    const items57 = [channelId];
    const layoutEffect16 = obj2.useLayoutEffect(
      () => () => {
        state = flag.getState();
        const freezeLock = state.requestFreezeLock({ lockEnabled: false, key: "voice-panel-freeze-" + channelId });
      },
      items57,
    );
    ({ DISMISSED, PANEL: PANEL4, PIP: PIP3 } = tmp19);
    const tmpResult70 = tmp(1661);
    const items58 = [closure_48, sharedValue, sharedValue1, sharedValue15];
    _require = undefined;
    importDefault = undefined;
    dependencyMap = undefined;
    [tmp177, tmp178, tmp179, tmp180] = items58;
    class VoicePanelControllerTsx13 {
      constructor() {
        items = [, ,];
        items[0] = closure_0.get();
        items[1] = closure_1.get();
        items[2] = closure_2.get();
        return items;
      }
    }
    const items59 = [tmp178, tmp179, tmp180];
    VoicePanelControllerTsx13.__closure = items59;
    VoicePanelControllerTsx13.__workletHash = 15466493412616;
    VoicePanelControllerTsx13.__initData = tmp177;
    const items60 = [
      closure_49,
      tmp(10043).cheapWorkletArrayShallowEqual,
      tmp(5375).TransitionStates.YEETED,
      DISMISSED,
      tmp(1714).scheduleOnRN,
      callback7,
      PANEL4,
      PIP3,
      first2,
    ];
    closure_139_0 = undefined;
    closure_139_1 = undefined;
    closure_139_2 = undefined;
    closure_139_3 = undefined;
    closure_139_4 = undefined;
    closure_139_5 = undefined;
    closure_139_6 = undefined;
    closure_139_7 = undefined;
    [tmp183, tmp184, tmp185, tmp186, tmp187, tmp188, tmp189, tmp190, tmp191] = items60;
    class VoicePanelControllerTsx14 {
      constructor(arg0, arg1) {
        tmp2 = arg1;
        tmp = closure_0;
        if (!tmp(channelId, tmp2)) {
          tmp3 = closure_3;
          num = 3;
          tmp4 = closure_3(channelId, 3);
          [tmp5, tmp6] = tmp4;
          tmp7 = closure_1;
          if (tmp4[2] === closure_1) {
            if (tmp6 !== closure_2) {
              tmp23 = closure_3;
              tmp24 = closure_4;
              tmp25 = closure_3(closure_4, tmp22);
            }
          } else {
            tmp26 = closure_2;
            if (tmp6 === closure_2) {
              tmp15 = undefined;
              if (arg1 != null) {
                tmp15 = arg1[1];
              }
              if (tmp15 == null) {
                tmp15 = type;
              }
              tmp16 = type;
              if (type === tmp15) {
                tmp18 = tmp15;
                if (!tmp5) {
                  tmp18 = tmp16;
                }
              } else {
                tmp17 = closure_6;
                tmp18 = tmp16;
              }
              tmp19 = closure_3;
              tmp20 = closure_4;
              tmp21 = closure_3(closure_4, tmp18);
            } else {
              tmp8 = closure_7;
              if (!closure_7) {
                tmp8 = tmp5;
              }
              if (!tmp8) {
                first = undefined;
                if (arg1 != null) {
                  first = arg1[0];
                }
                flag = true;
                tmp8 = true !== first;
              }
              if (!tmp8) {
                tmp10 = closure_6;
                tmp8 = tmp6 !== closure_6;
              }
              if (!tmp8) {
                tmp11 = closure_3;
                tmp12 = closure_4;
                tmp13 = type;
                tmp14 = closure_3(closure_4, type);
              }
            }
          }
        }
        return;
      }
    }
    const items61 = [tmp184, tmp185, tmp186, tmp187, tmp188, tmp189, tmp190, tmp191];
    VoicePanelControllerTsx14.__closure = items61;
    VoicePanelControllerTsx14.__workletHash = 15852906942401;
    VoicePanelControllerTsx14.__initData = tmp183;
    const animatedReaction4 = tmp(1661).useAnimatedReaction(VoicePanelControllerTsx13, VoicePanelControllerTsx14);
    ({ dockHeight, dockActivityHideProgress } = tmp42);
    const tmpResult71 = tmp(1661);
    const items62 = [closure_54, dockHeight, dockActivityHideProgress];
    _require = undefined;
    importDefault = undefined;
    [tmp195, tmp196, tmp197] = items62;
    class VoicePanelControllerTsx19 {
      constructor() {
        value = closure_0.get();
        return value * (1 - closure_1.get());
      }
    }
    const items63 = [tmp196, tmp197];
    VoicePanelControllerTsx19.__closure = items63;
    VoicePanelControllerTsx19.__workletHash = 13076690965030;
    VoicePanelControllerTsx19.__initData = tmp195;
    const derivedValue1 = tmp(1661).useDerivedValue(VoicePanelControllerTsx19);
    const obj11 = {
      mode: sharedValue1,
      controlsSpecs: tmp54Result,
      safeArea: sharedValue3,
      windowDimensions: sharedValue2,
      dockHeight: derivedValue1,
    };
    const tmp199 = tmp8(20289)(obj11);
    pipAvoidanceSpecs = tmp199;
    const tmpResult72 = tmp(1661);
    const obj12 = {
      channelId,
      connected: isConnected,
      focusedId: stateFromStores1,
      layoutManager: first5,
      mode: first6,
      windowDimensions: sharedValue2,
      pipAvoidanceSpecs: tmp199,
      safeArea: sharedValue3,
    };
    const controllerPIPState = tmp(20290).useControllerPIPState(obj12);
    closure_140_0 = channelId;
    closure_140_1 = first6;
    closure_140_2 = obj2.useRef(null);
    const items64 = [first6, stateFromStores1, channelId];
    const layoutEffect17 = obj2.useLayoutEffect(() => {
      const rTCConnection = RTCConnectionStore.getRTCConnection();
      let tmp = null != rTCConnection;
      if (tmp) {
        tmp = RTCConnectionStore.getChannelId() === c0;
      }
      if (tmp) {
        if (streamOutputSinkStack.current !== constants.PIP) {
          if (c1 === constants.PIP) {
            rTCConnection.setPipOpen(true);
          }
        }
        let tmp7 = streamOutputSinkStack.current === constants.PIP;
        if (tmp7) {
          tmp7 = c1 !== constants.PIP;
        }
        if (tmp7) {
          rTCConnection.setPipOpen(false);
        }
      }
    }, items64);
    const layoutEffect18 = obj2.useLayoutEffect(() => {
      c2.current = _undefined;
    });
    closure_141_0 = channelId;
    closure_141_1 = controllerPIPState;
    closure_141_2 = stateFromStores1;
    const items65 = [channelId];
    const callback10 = obj2.useCallback((arg0) => {
      ({ focusedId, pipParticipantId } = arg0);
      const result = ChannelCallLifecycleStore.shouldReactToSeriousThermalStateWhenActivityFocused();
      let tmp3 = null != focusedId;
      const result1 = ChannelCallLifecycleStore.consumedRequestToRespondToSeriousThermalState();
      if (tmp3) {
        tmp3 = isActivityParticipant(ChannelRTCStore.getParticipant(c0, focusedId));
      }
      let participant;
      if (null != pipParticipantId) {
        participant = ChannelRTCStore.getParticipant(c0, pipParticipantId);
      }
      let streamId;
      if (participant != null) {
        streamId = participant.streamId;
      }
      let tmp11 = null != streamId;
      if (tmp11) {
        let selfVideo;
        if (participant != null) {
          const voiceState = participant.voiceState;
          if (voiceState != null) {
            selfVideo = voiceState.selfVideo;
          }
        }
        tmp11 = true === selfVideo;
      }
      if (tmp3) {
        if (result) {
          if (!result1) {
            const isVideoEnabledResult = MediaEngineStore.isVideoEnabled();
            let tmp15 = isVideoEnabledResult;
            if (!isVideoEnabledResult) {
              tmp15 = tmp11;
            }
            if (tmp15) {
              const obj2 = { text: null, icon: null };
              const intl = util.intl;
              obj2.text = intl.string(util.t.O2IlPT);
              obj2.icon = VideoSlashIcon.VideoSlashIcon;
              ToastActionCreatorsDefault.open("EMBEDDED_ACTIVITIES_VIDEO_DISABLED_FOR_THERMAL_STATE", obj2);
              const result2 = trackActivityThermalStateNoticeShown.trackActivityThermalStateNoticeShown();
            }
            if (isVideoEnabledResult) {
              AudioActionCreatorsDefault.setVideoEnabled(false);
            }
            const result3 = EmbeddedActivitiesActionCreators.consumeRequestToReactToSeriousThermalState();
          }
        }
      }
    }, items65);
    closure_141_3 = callback10;
    const items66 = [stateFromStores1, controllerPIPState, callback10, channelId];
    const effect7 = obj2.useEffect(() => {
      items = [sharedValue1, sharedValue6];
      const batchedStoreListener = new channelId(streamOutputSinkStack[30]).BatchedStoreListener(items, () => {
        mountedCards({ focusedId: streamOutputSinkStack, pipParticipantId: id.id });
        const obj = { focusedId: streamOutputSinkStack, pipParticipantId: id.id };
      });
      batchedStoreListener.attach("thermal-state-reactions-" + batchedStoreListener);
      return () => batchedStoreListener.detach();
    }, items66);
    const tmpResult73 = tmp(20290);
    const items67 = [callback13, sharedValue7, controllerPIPState.id];
    _require = undefined;
    importDefault = undefined;
    [tmp208, tmp209, tmp210] = items67;
    class VoicePanelControllerTsx3 {
      constructor() {
        value = closure_0.get();
        id = undefined;
        if (value != null) {
          id = value.id;
        }
        items = [,];
        items[0] = id;
        items[1] = closure_1;
        return items;
      }
    }
    const items68 = [tmp209, tmp210];
    VoicePanelControllerTsx3.__closure = items68;
    VoicePanelControllerTsx3.__workletHash = 9944650826374;
    VoicePanelControllerTsx3.__initData = tmp208;
    const items69 = [
      dismissToPIPGestureRef,
      tmp(10043).cheapWorkletArrayShallowEqual,
      tmp(1714).scheduleOnRN,
      callback10,
    ];
    closure_142_0 = undefined;
    closure_142_1 = undefined;
    closure_142_2 = undefined;
    [tmp213, tmp214, tmp215, tmp216] = items69;
    class VoicePanelControllerTsx4 {
      constructor(arg0, arg1) {
        tmp = arg1;
        tmp2 = closure_0;
        if (!tmp2(channelId, tmp)) {
          tmp3 = closure_3;
          num = 2;
          tmp4 = closure_3(channelId, 2);
          tmp5 = closure_1;
          tmp6 = closure_2;
          obj = { focusedId: null, pipParticipantId: null };
          [obj.focusedId, obj.pipParticipantId] = tmp4;
          tmp7 = closure_1(closure_2, obj);
        }
        return;
      }
    }
    const items70 = [tmp214, tmp215, tmp216];
    VoicePanelControllerTsx4.__closure = items70;
    VoicePanelControllerTsx4.__workletHash = 13500285487054;
    VoicePanelControllerTsx4.__initData = tmp213;
    const animatedReaction5 = tmp(1661).useAnimatedReaction(VoicePanelControllerTsx3, VoicePanelControllerTsx4);
    closure_143_0 = channelId;
    const items71 = [channelId];
    const callback11 = obj2.useCallback((arg0) => {
      ({ focusedParticipantId, connectedValue } = arg0);
      if (connectedValue) {
        connectedValue = tmp === constants.PANEL;
      }
      let tmp3 = null != focusedParticipantId;
      if (tmp3) {
        tmp3 = isActivityParticipant(ChannelRTCStore.getParticipant(c0, focusedParticipantId));
      }
      if (tmp3) {
        tmp3 = connectedValue;
      }
      state = VoicePanelStore.getState();
      state.setIsActivityFocused(tmp3);
    }, items71);
    const tmpResult74 = tmp(1661);
    const items72 = [stateFromStores2, sharedValue7, sharedValue1, sharedValue];
    _require = undefined;
    importDefault = undefined;
    dependencyMap = undefined;
    [tmp221, tmp222, tmp223, tmp224] = items72;
    class VoicePanelControllerTsx1 {
      constructor() {
        value = closure_0.get();
        id = undefined;
        if (value != null) {
          id = value.id;
        }
        items = [, ,];
        items[0] = id;
        items[1] = closure_1.get();
        items[2] = closure_2.get();
        return items;
      }
    }
    const items73 = [tmp222, tmp223, tmp224];
    VoicePanelControllerTsx1.__closure = items73;
    VoicePanelControllerTsx1.__workletHash = 7885006587204;
    VoicePanelControllerTsx1.__initData = tmp221;
    const items74 = [pipAvoidanceSpecs, tmp(10043).cheapWorkletArrayShallowEqual, tmp(1714).scheduleOnRN, callback11];
    closure_144_0 = undefined;
    closure_144_1 = undefined;
    closure_144_2 = undefined;
    [tmp227, tmp228, tmp229, tmp230] = items74;
    class VoicePanelControllerTsx2 {
      constructor(arg0, arg1) {
        tmp = arg1;
        tmp2 = closure_0;
        if (!tmp2(channelId, tmp)) {
          tmp3 = closure_3;
          num = 3;
          tmp4 = closure_3(channelId, 3);
          tmp5 = closure_1;
          tmp6 = closure_2;
          obj = { focusedParticipantId: null, voicePanelMode: null, connectedValue: null };
          [obj.focusedParticipantId, obj.voicePanelMode, obj.connectedValue] = tmp4;
          tmp7 = closure_1(closure_2, obj);
        }
        return;
      }
    }
    const items75 = [tmp228, tmp229, tmp230];
    VoicePanelControllerTsx2.__closure = items75;
    VoicePanelControllerTsx2.__workletHash = 229994875745;
    VoicePanelControllerTsx2.__initData = tmp227;
    const animatedReaction6 = tmp(1661).useAnimatedReaction(VoicePanelControllerTsx1, VoicePanelControllerTsx2);
    closure_145_0 = setControlsMode;
    const items76 = [setControlsMode];
    const callback12 = obj2.useCallback(() => {
      channelId({ mode: constants2.FLOATING_DEFAULT });
    }, items76);
    const obj13 = { onTransition: callback12 };
    tmp8(20276)(obj13);
    closure_146_0 = callback5;
    closure_146_1 = obj2.useRef(false);
    closure_146_2 = obj2.useRef(0);
    const tmpResult75 = tmp(1661);
    const items77 = [tmp3, sharedValue4, tmp14, callback, sharedValue8, sharedValue2, sharedValue7];
    const stateFromStores3 = tmp(504).useStateFromStores(items77, () => {
      channelId = sharedValue4.getChannelId();
      let channel = null;
      if (null != channelId) {
        channel = sharedValue3.getChannel(channelId);
      }
      let speakingWhileMuted = sharedValue5.getSpeakingWhileMuted();
      if (speakingWhileMuted) {
        let voiceStateForChannel = null;
        if (null != channel) {
          voiceStateForChannel = VoiceStateStore.getVoiceStateForChannel(channel.id);
        }
        const tmp8 = _undefined(streamOutputSinkStack[31]);
        const obj2 = {
          channel,
          AuthenticationStore: sharedValue8,
          VoiceStateStore,
          MediaEngineStore: sharedValue5,
          PermissionStore: sharedValue2,
          ImpersonateStore: sharedValue7,
        };
        speakingWhileMuted = tmp8(
          channel,
          voiceStateForChannel,
          channelId(streamOutputSinkStack[32]).getMuteStates(obj2).suppress,
        );
        const obj = channelId(streamOutputSinkStack[32]);
      }
      return speakingWhileMuted;
    });
    closure_146_3 = stateFromStores3;
    const tmpResult76 = tmp(504);
    const items78 = [tmp3];
    const stateFromStores4 = tmp(504).useStateFromStores(items78, () => sharedValue5.isMute());
    closure_146_4 = stateFromStores4;
    const tmpResult77 = tmp(504);
    const items79 = [sharedValue4];
    const items80 = [tmp(504).useStateFromStores(items79, () => sharedValue4.getRTCConnectionId())];
    const effect8 = obj2.useEffect(() => {
      c2.current = performance.now();
      c1.current = false;
    }, items80);
    const items81 = [stateFromStores4];
    const effect9 = obj2.useEffect(() => {
      if (c4) {
        const _performance = performance;
        c2.current = performance.now();
      } else {
        c1.current = false;
      }
    }, items81);
    const items82 = [stateFromStores3, callback5];
    const effect10 = obj2.useEffect(() => {
      let tmp = c3;
      if (c3) {
        tmp = !_undefined.current;
      }
      if (tmp) {
        const _performance = performance;
        if (performance.now() - streamOutputSinkStack.current >= MINUTE) {
          _undefined.current = true;
          channelId();
          const obj2 = { text: null, icon: null, duration: null };
          const intl = util.intl;
          obj2.text = intl.string(util.t["29gnR4"]);
          obj2.icon = MicrophoneSlashIcon.MicrophoneSlashIcon;
          obj2.duration = 3 * DurationsDefault.Millis.SECOND;
          ToastActionCreatorsDefault.open("SPEAKING_WHILE_MUTED", obj2);
        }
      }
    }, items82);
    tmp8(20295)(channelId, sharedValue1, callback7, sharedValue);
    tmp8(20296)(first2, sharedValue1, callback7);
    tmp8(20243)();
    closure_147_0 = isConnected;
    closure_147_1 = first6;
    closure_147_2 = stateFromStores1;
    closure_147_3 = stateFromStores2;
    const tmpResult78 = tmp(504);
    const items83 = [tmp136];
    const stateFromStoresObject = tmp(504).useStateFromStoresObject(items83, () => {
      const currentEmbeddedActivity = sharedValue14.getCurrentEmbeddedActivity();
      let applicationId;
      if (currentEmbeddedActivity != null) {
        applicationId = currentEmbeddedActivity.applicationId;
      }
      let compositeInstanceId;
      if (currentEmbeddedActivity != null) {
        compositeInstanceId = currentEmbeddedActivity.compositeInstanceId;
      }
      const obj2 = { applicationId, instanceId: compositeInstanceId, activityOrientationLockState: null };
      if (null != applicationId) {
        let UNLOCKED2 = sharedValue14.getOrientationLockStateForApp(applicationId);
        if (UNLOCKED2 == null) {
          UNLOCKED2 = channelId(streamOutputSinkStack[58]).EmbeddedActivityOrientationLockState.UNLOCKED;
        }
        let UNLOCKED = UNLOCKED2;
      } else {
        UNLOCKED = channelId(streamOutputSinkStack[58]).EmbeddedActivityOrientationLockState.UNLOCKED;
      }
      obj2.activityOrientationLockState = UNLOCKED;
      return obj2;
    });
    let applicationId = stateFromStoresObject.applicationId;
    closure_147_4 = applicationId;
    const activityOrientationLockState = stateFromStoresObject.activityOrientationLockState;
    closure_147_5 = activityOrientationLockState;
    const instanceId = stateFromStoresObject.instanceId;
    closure_147_6 = instanceId;
    const items84 = [
      applicationId,
      isConnected,
      first6,
      activityOrientationLockState,
      stateFromStores1,
      stateFromStores2,
      instanceId,
    ];
    const layoutEffect19 = obj2.useLayoutEffect(() => {
      let tmp = c3;
      if (!c3) {
        const channel = ChannelStore.getChannel(SelectedChannelStore.getVoiceChannelId());
        let isGuildStageVoiceResult;
        if (channel != null) {
          isGuildStageVoiceResult = channel.isGuildStageVoice();
        }
        let tmp6 = true === isGuildStageVoiceResult;
        if (tmp6) {
          tmp6 = !StageChannelUnifiedCallExperiment.isStageUnifiedCall(channel, "VoicePanelController");
        }
        tmp = tmp6;
      }
      if (!tmp) {
        if (c1 === constants.PANEL) {
          if (c0) {
            if (null != c4) {
              const obj = { applicationId: tmp15, instanceId: sharedValue };
              if (c2 === obj4.getEmbeddedActivityParticipantId(obj)) {
                applyActivityOrientationLockDefault(type);
              }
              obj4 = ChannelRTCParticipants;
            }
            DeviceOrientation.unlockOrientation({ unlockAfterRotatingToPreviousLock: false });
          }
        }
        const result = DeviceOrientation.restoreDefaultOrientation();
      }
    }, items84);
    const layoutEffect20 = obj2.useLayoutEffect(
      () => () => {
        channel = channel.getChannel(voiceChannelId.getVoiceChannelId());
        let isGuildStageVoiceResult;
        if (channel != null) {
          isGuildStageVoiceResult = channel.isGuildStageVoice();
        }
        let tmp2 = true === isGuildStageVoiceResult;
        if (tmp2) {
          tmp2 = !channelId(11739).isStageUnifiedCall(channel, "VoicePanelController");
          const obj2 = channelId(11739);
        }
        if (!tmp2) {
          const result = channelId(9069).restoreDefaultOrientation();
          const obj3 = channelId(9069);
        }
      },
      [],
    );
    closure_148_0 = channelId;
    closure_148_1 = isConnected;
    closure_148_2 = first6;
    closure_148_3 = first2;
    const items85 = [first6, channelId, isConnected, first2];
    const effect11 = obj2.useEffect(() => {
      let tmp2 = c2 !== constants.DISMISSED;
      if (tmp2) {
        tmp2 = c1;
      }
      if (tmp2) {
        const obj2 = { video_layout: experimental_accessibilityOrder(c2, c3) };
        const obj = AnalyticsUtilsDefault;
        const merged = Object.assign(AppAnalyticsUtils.collectVoiceAnalyticsMetadata(c0));
        obj.track(constants3.VIDEO_LAYOUT_TOGGLED, obj2);
      }
    }, items85);
    closure_149_0 = sharedValue1;
    closure_149_1 = obj2.useRef(-1);
    const tmpResult79 = tmp(504);
    sharedValue16 = tmp(1661).useSharedValue(null);
    closure_149_2 = sharedValue16;
    const items86 = [sharedValue1, sharedValue16];
    callback13 = obj2.useCallback((arg0) => {
      if (channelId.get() === constants.PANEL) {
        let result = streamOutputSinkStack.set(arg0);
        if (null != arg0) {
          const _clearTimeout = clearTimeout;
          clearTimeout(_undefined.current);
          const _setTimeout = setTimeout;
          _undefined.current = setTimeout(() => {
            const result = streamOutputSinkStack.set(null);
          }, VoicePanelFloatingCTAUtils.FLOATING_CTA_HIDE_TIMEOUT);
        }
      }
    }, items86);
    const layoutEffect21 = obj2.useLayoutEffect(() => () => clearTimeout(ref.current), []);
    dismissToPIPGestureRef = obj2.useRef(undefined);
    let _HermesInternal = HermesInternal;
    dockPTTPortalHostName = "voice-panel-dock-ptt-" + obj2.useId();
    dockPTTMeasureHostRef = obj2.useRef(null);
    const obj14 = {
      value: tmp5(
        obj2.useState(() => ({
          channelId,
          channelType: type,
          committedMode: closure_24.committedMode,
          connected: sharedValue,
          contentDimensions: sharedValue14,
          controlsSpecs,
          dismissPanel,
          dismissToPIPGestureRef,
          dockContentSwap: closure_24.dockContentSwap,
          dockRestLeft: closure_24.dockRestLeft,
          dockRestWidth: closure_24.dockRestWidth,
          dockSlotWidth: closure_24.dockSlotWidth,
          dockSheetWidth: closure_24.dockSheetWidth,
          dockSheetLeft: closure_24.dockSheetLeft,
          dockTouched: closure_24.dockTouched,
          isDockInLayout: closure_24.isDockInLayout,
          isDockSlotEmpty: closure_24.isDockSlotEmpty,
          dockEntryProgress: closure_24.dockEntryProgress,
          dockHeight: closure_24.dockHeight,
          dockJoinMorphOrigin: closure_24.dockJoinMorphOrigin,
          dockMinimizeProgress: closure_24.dockMinimizeProgress,
          dockPressProgress: closure_24.dockPressProgress,
          dockPressed: closure_24.dockPressed,
          dockPTTPortalHostName,
          dockPTTMeasureHostRef,
          dragScrolling: sharedValue6,
          focused: sharedValue7,
          generateStateLocker: callback3,
          guildId: _undefined,
          handleDockSheetLayout: closure_24.handleDockSheetLayout,
          hideControls: callback4,
          isCall: flag,
          isDockConnected: closure_24.isDockConnected,
          isHeldElsewhere: closure_24.isHeldElsewhere,
          heldSheetTop: closure_24.heldSheetTop,
          sheetMorphOrigin: closure_24.sheetMorphOrigin,
          isDockEnabled,
          isDockExpanding: closure_24.isDockExpanding,
          isFocusedVideoZoomed: sharedValue9,
          layoutManager: first5,
          mode: sharedValue1,
          morphablePanelMode: derivedValue,
          mountedCards,
          pipAvoidanceSpecs,
          preJoinContentSize: sharedValue8,
          refreshIdleTimeout: callback6,
          safeArea: sharedValue3,
          scrollPosition: sharedValue5,
          setControlsMode,
          setFocused: callback8,
          setIsFocusedVideoZoomed,
          setMode: callback7,
          setShowFloatingCTA: callback13,
          sheetExitProgress: closure_24.sheetExitProgress,
          showControls: callback5,
          showFloatingCTA: sharedValue16,
          streamOutputSinkStack,
          usePIPState: VoicePanelPIPStateContext.usePIPState,
          useReducedMotion: sharedValue10,
          windowDimensions: sharedValue2,
          wrapperDimensions: sharedValue4,
          wrapperOffset: sharedValue11,
          pipHandoff: first4,
        })),
        1,
      )[0],
      children: null,
    };
    const obj15 = { value: controllerPIPState, children: null };
    let tmp260 = guildId;
    if (guildId == null) {
      tmp260 = null;
    }
    const obj16 = { value: tmp260, children: null };
    const obj17 = { channelId };
    const items87 = [dismissPanel(tmp(18974).CallTransferAnnouncer, obj17), channelId.children];
    obj16.children = items87;
    obj15.children = callback8(tmp8(14014).Provider, obj16);
    obj14.children = dismissPanel(tmp(11789).VoicePanelPIPStateContext.Provider, obj15);
    return dismissPanel(tmp8(11778).Provider, obj14);
  }
  tmp56 = first4;
  const tmpResult60 = tmp(1661);
}
