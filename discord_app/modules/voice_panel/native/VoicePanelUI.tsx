// discord_app/modules/voice_panel/native/VoicePanelUI.tsx
import LoggerDefault from "../../debug/Logger.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import useSafeAreaInsetsDefault from "../../safe_area/useSafeAreaInsets.native.tsx";
import _mod1662 from "../../../../_runtime/metro/01662__.js";
import _mod1715 from "../../../../_runtime/metro/01715__.js";
import ExternalPipDefault from "../../external_pip/ExternalPip.android.tsx";
import HapticUtils from "../../haptics/HapticUtils.native.tsx";
import spring_spring from "../../../design/animation/reanimated/spring/spring.tsx";
import ReleaseChannelUtils from "../../../utils/ReleaseChannelUtils.native.tsx";
import LegacyBaseButton from "../../../../_runtime/07189_LegacyBaseButton.js";
import useAnalyticsLocationsDefault from "../../app_analytics/useAnalyticsLocations.tsx";
import AnalyticsLocationDefault from "../../app_analytics/AnalyticsLocation.tsx";
import cheapWorkletShallowEqual from "../../reanimated/native/cheapWorkletShallowEqual.tsx";
import VoicePanelStateContextDefault from "VoicePanelStateContext.tsx";
import updateSharedValueIfChangedDefault from "../../reanimated/utils/updateSharedValueIfChanged.native.tsx";
import VoicePanelPIPStateContext from "pip/VoicePanelPIPStateContext.tsx";
import VoicePanelSheetMorph from "dock/VoicePanelSheetMorph.tsx";
import useWindowDimensionsSharedValueDefault from "../../screen/useWindowDimensionsSharedValue.native.tsx";
import roundToNearestPixelDefault from "utils/roundToNearestPixel.tsx";
import useGlobalStatusIndicatorState from "../../connectivity/native/useGlobalStatusIndicatorState.tsx";
import VoicePanelPIPUtils from "pip/VoicePanelPIPUtils.tsx";
import PanelSizeUtils from "utils/PanelSizeUtils.tsx";
import utils_triggerIOSHapticDefault from "utils/triggerIOSHaptic.tsx";
import VoicePanelDockSheet from "dock/VoicePanelDockSheet.tsx";
import VoicePanelDockSheetLayersDefault from "dock/VoicePanelDockSheetLayers.tsx";
import voicePanelLayoutTransitionDefault from "utils/voicePanelLayoutTransition.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelRTCStore from "../../calls/ChannelRTCStore.tsx";
import AppFreezeStore from "../../panels/morphable/AppFreezeStore.tsx";
import VoicePanelStore from "../VoicePanelStore.tsx";

const require = globalThis.__r;
const module_1662 = _mod1662;

const closeVoicePanelsDefault = tmp2(10110);
const calculateVoicePanelHeaderSpecsDefault = tmp2(12123);
const useControlsLockDefault = tmp2(20483);
const useControlsHoverGestureDefault = tmp2(20489);
const VoicePanelHeaderDefault = tmp2(20490);
const VoicePanelCardViewDefault = tmp2(20511);
const VoicePanelPreJoinContentDefault = tmp2(20544);
const VoicePanelVoiceChannelAppDefault = tmp2(20549);
const VoicePanelSystemUIManagerDefault = tmp2(20552);
const VoicePanelAccessibilityViewDefault = tmp2(20553);
const VoicePanelDismissableContentDefault = tmp2(20554);
const VoicePanelControlsDefault = tmp2(20575);
require = fn;
function NOOP() {}
function log() {
  items = [...HermesBuiltin.copyRestArgs()];
  log.log.apply(items);
}
function AnimatedWrapper(arg0) {
  ({ wrapperOffset, children } = arg0);
  c1 = undefined;
  c2 = undefined;
  let animatedStyle2;
  obj2 = useGlobalStatusIndicatorState;
  const height = obj2.useGlobalStatusIndicatorState().height;
  const tmp4 = closure_27();
  const context = noop.useContext(VoicePanelStateContextDefault);
  ({
    wrapperDimensions,
    connected,
    dockPressProgress,
    dockSheetLeft,
    dockSheetWidth,
    sheetMorphOrigin,
    isDockConnected,
    isDockEnabled,
    dockMinimizeProgress,
    mode,
    windowDimensions,
    controlsSpecs,
    dockEntryProgress,
    dockHeight,
    focused,
    isHeldElsewhere,
    preJoinContentSize,
    safeArea,
    sheetExitProgress,
    useReducedMotion,
  } = context);
  let tmp6 = useWindowDimensionsSharedValueDefault({ ignoreKeyboard: true });
  items = [closure_53, controlsSpecs];
  c0 = undefined;
  [tmp7, tmp8] = items;
  class VoicePanelUITsx26 {
    constructor() {
      return closure_0.get().height;
    }
  }
  let items1 = [tmp8];
  VoicePanelUITsx26.__closure = items1;
  VoicePanelUITsx26.__workletHash = 10614477099225;
  VoicePanelUITsx26.__initData = tmp7;
  const derivedValue = _mod1662.useDerivedValue(VoicePanelUITsx26);
  ({ DISMISSED, PANEL } = VoicePanelModes);
  const pIPState = VoicePanelPIPStateContext.usePIPState();
  const tmp3Result = VoicePanelPIPStateContext;
  let items2 = [
    closure_54,
    mode,
    connected,
    isHeldElsewhere,
    windowDimensions,
    safeArea,
    focused,
    pIPState,
    derivedValue,
    preJoinContentSize,
    height,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  animatedStyle2 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21] = items2;
  class VoicePanelUITsx27 {
    constructor() {
      obj = {
        modeToSet: closure_0.get(),
        connected: null,
        windowWidth: null,
        windowHeight: null,
        safeArea: null,
        focused: null,
        pipState: null,
        controlsHeight: null,
        preJoinContentSize: null,
        globalStatusIndicatorHeight: null,
      };
      value = closure_1.get();
      if (!value) {
        tmp2 = closure_2;
        value = closure_2.get();
      }
      obj.connected = value;
      obj.windowWidth = closure_3.get().width;
      obj.windowHeight = closure_3.get().height;
      obj.safeArea = closure_4.get();
      obj.focused = closure_5.get();
      obj.pipState = closure_6;
      obj.controlsHeight = closure_7.get();
      obj.preJoinContentSize = closure_8.get();
      obj.globalStatusIndicatorHeight = closure_9;
      return obj;
    }
  }
  let items3 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21];
  VoicePanelUITsx27.__closure = items3;
  VoicePanelUITsx27.__workletHash = 14624497623411;
  VoicePanelUITsx27.__initData = tmp11;
  let items4 = [
    closure_55,
    cheapWorkletShallowEqual.cheapWorkletShallowEqual,
    VoicePanelModes.PIP,
    isDockEnabled,
    wrapperDimensions,
    PANEL,
    updateSharedValueIfChangedDefault,
    wrapperOffset,
    PanelSizeUtils.getMaxPanelWidth,
    PanelSizeUtils.getPanelX,
    roundToNearestPixelDefault,
    DISMISSED,
    windowDimensions,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  animatedStyle2 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  [tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34] = items4;
  class VoicePanelUITsx28 {
    constructor(arg0, arg1) {
      tmp2 = arg1;
      tmp = closure_0;
      if (!tmp(arg0, tmp2)) {
        ({ modeToSet, connected, windowWidth, windowHeight, safeArea } = arg0);
        tmp4 = closure_1;
        ({ controlsHeight, preJoinContentSize, globalStatusIndicatorHeight } = arg0);
        if (modeToSet === closure_1) {
          tmp5 = closure_2;
          if (!closure_2) {
          }
        }
        tmp6 = null == arg1;
        if (!tmp6) {
          tmp7 =
            windowHeight === arg1.windowHeight &&
            windowWidth === arg1.windowWidth &&
            safeArea.top === arg1.safeArea.top &&
            safeArea.bottom === arg1.safeArea.bottom &&
            safeArea.left === arg1.safeArea.left &&
            safeArea.right === arg1.safeArea.right;
          tmp6 = tmp7;
        }
        obj = closure_3;
        value = closure_3.get();
        ({ drawerX, drawerY } = value);
        diff = windowHeight - globalStatusIndicatorHeight;
        tmp10 = closure_4;
        if (modeToSet === closure_4) {
          if (connected) {
            tmp29 = closure_5;
            obj1 = { drawerWidth: null, drawerHeight: null, drawerX: 0, drawerY: 0, animated: null, mode: null };
            obj1.drawerWidth = windowWidth;
            obj1.drawerHeight = diff;
            obj1.animated = tmp6;
            obj1.mode = modeToSet;
            tmp30 = closure_5(obj, obj1);
            tmp31 = closure_6;
            tmp32 = closure_5(closure_6, { gestureActive: false });
          } else {
            tmp21 = closure_7;
            obj8 = { windowWidth: null, connected: null, safeAreaLeft: null, safeAreaRight: null };
            obj8.windowWidth = windowWidth;
            obj8.connected = connected;
            ({ left: obj5.safeAreaLeft, right: obj5.safeAreaRight } = safeArea);
            tmp22 = closure_7(obj8);
            tmp23 = closure_8;
            tmp25 = closure_9;
            tmp26 = globalThis;
            _Math = Math;
            num2 = 0.8;
            tmp24 = closure_8(windowWidth, tmp22);
            tmp27 = closure_5;
            obj9 = { drawerWidth: null, drawerHeight: null, drawerX: null, drawerY: null, animated: null, mode: null };
            obj9.drawerWidth = tmp22;
            obj9.drawerHeight = diff;
            obj9.drawerX = tmp24;
            obj9.drawerY = closure_9(
              Math.max(diff - preJoinContentSize - controlsHeight - safeArea.bottom, diff - 0.8 * diff),
            );
            obj9.animated = tmp6;
            obj9.mode = modeToSet;
            tmp28 = closure_5(obj, obj9);
          }
        } else {
          if (modeToSet === tmp4) {
            tmp11 = closure_2;
            if (closure_2) {
              tmp19 = closure_5;
              obj10 = { drawerWidth: null, drawerHeight: null, drawerX: 0, drawerY: 0, animated: null, mode: null };
              obj10.drawerWidth = windowWidth;
              obj10.drawerHeight = diff;
              obj10.animated = tmp6;
              obj10.mode = modeToSet;
              tmp20 = closure_5(obj, obj10);
            }
          }
          tmp12 = closure_10;
          if (modeToSet === closure_10) {
            tmp13 = closure_2;
            if (closure_2) {
              tmp13 = obj.get().mode === tmp4;
            }
            tmp14 = closure_5;
            if (!connected) {
              if (!tmp13) {
                obj11 = { drawerY: null, mode: null };
                tmp15 = closure_11;
                num = 60;
                obj11.drawerY = closure_11.get().height + 60;
                obj11.mode = modeToSet;
              }
              tmp14Result = tmp14(obj, obj11);
              tmp17 = closure_6;
              tmp14Result1 = tmp14(closure_6, { gestureActive: false, x: 0, y: 0 });
            }
            obj12 = { mode: null };
            obj12.mode = modeToSet;
            obj11 = obj12;
          }
        }
      }
      return;
    }
  }
  let items5 = [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34];
  VoicePanelUITsx28.__closure = items5;
  VoicePanelUITsx28.__workletHash = 7728976910164;
  VoicePanelUITsx28.__initData = tmp22;
  const animatedReaction = _mod1662.useAnimatedReaction(VoicePanelUITsx27, VoicePanelUITsx28);
  const tmp3Result8 = _mod1662;
  const items6 = [
    closure_57,
    useReducedMotion,
    wrapperDimensions,
    wrapperOffset,
    connected,
    closure_56,
    mode,
    DISMISSED,
    _mod1715.scheduleOnRN,
    ExternalPipDefault.updateSourceTrackingView,
    isDockEnabled,
    VoicePanelDockSheet.getDockSheetTransform,
    isDockConnected,
    dockMinimizeProgress,
    dockHeight,
    tmp6,
    height,
    sheetMorphOrigin,
    dockEntryProgress,
    sheetExitProgress,
    dockPressProgress,
    spring_spring.withSpring,
    gesture,
    obj2,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  animatedStyle2 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  c14 = undefined;
  c15 = undefined;
  c16 = undefined;
  c17 = undefined;
  c18 = undefined;
  c19 = undefined;
  c20 = undefined;
  c21 = undefined;
  c22 = undefined;
  [
    tmp36,
    tmp37,
    tmp38,
    tmp39,
    tmp40,
    tmp41,
    tmp42,
    tmp43,
    tmp44,
    tmp45,
    tmp46,
    tmp47,
    tmp48,
    tmp49,
    tmp50,
    tmp51,
    tmp52,
    tmp53,
    tmp54,
    tmp55,
    tmp56,
    tmp57,
    tmp58,
    tmp59,
  ] = items6;
  class VoicePanelUITsx30 {
    constructor() {
      value = closure_0.get();
      gestureActive = !value;
      if (!value) {
        tmp2 = closure_1;
        gestureActive = closure_1.get().animated;
      }
      if (!gestureActive) {
        tmp3 = closure_2;
        gestureActive = closure_2.get().gestureActive;
      }
      obj = closure_2;
      value1 = closure_2.get();
      ({ gestureActive: gestureActive2, y } = value1);
      obj2 = closure_1;
      value2 = closure_1.get();
      ({ drawerY, drawerX } = value2);
      value3 = closure_3.get();
      tmp7 = !value3;
      if (!value3) {
        if (!gestureActive2) {
          num = 0;
          gestureActive2 = 0 !== y;
        }
        tmp7 = gestureActive2;
      }
      sum1 = drawerX;
      sum = drawerY;
      if (tmp7) {
        tmp10 = globalThis;
        _Math = Math;
        num2 = 0;
        sum = drawerY + Math.max(y, 0);
        sum1 = drawerX + value1.x;
      }
      items = [, , , ,];
      items[0] = closure_4;
      items[1] = closure_5;
      items[2] = closure_6;
      items[3] = closure_7;
      items[4] = closure_8;
      [tmp11, tmp12, tmp13, tmp14, tmp15] = items;
      class VoicePanelUITsx29 {
        constructor(arg0) {
          tmp = arg0;
          if (arg0) {
            tmp2 = closure_0;
            tmp3 = closure_1;
            tmp = closure_0.get() !== closure_1;
          }
          if (tmp) {
            tmp4 = closure_2;
            tmp5 = closure_3;
            tmp6 = closure_2(closure_3);
          }
          return;
        }
      }
      items1 = [, , ,];
      items1[0] = tmp12;
      items1[1] = tmp13;
      items1[2] = tmp14;
      items1[3] = tmp15;
      VoicePanelUITsx29.__closure = items1;
      VoicePanelUITsx29.__workletHash = 14607522956649;
      VoicePanelUITsx29.__initData = tmp11;
      tmp17 = null;
      tmp16 = closure_9;
      if (closure_9) {
        tmp18 = closure_10;
        obj1 = {
          connected: null,
          progress: null,
          wrapperDimensions: null,
          dockHeight: null,
          dockBottom: null,
          dockJoinMorphOrigin: null,
          dockEntryProgress: null,
          sheetExitProgress: null,
          dockPressProgress: null,
        };
        tmp19 = closure_11;
        obj1.connected = closure_11.get();
        tmp20 = closure_12;
        obj1.progress = closure_12.get();
        obj1.wrapperDimensions = obj2.get();
        tmp21 = closure_13;
        obj1.dockHeight = closure_13.get();
        tmp22 = closure_14;
        tmp23 = closure_15;
        obj1.dockBottom = closure_14.get().height - closure_15;
        tmp24 = closure_16;
        obj1.dockJoinMorphOrigin = closure_16.get();
        tmp25 = closure_17;
        obj1.dockEntryProgress = closure_17.get();
        tmp26 = closure_18;
        obj1.sheetExitProgress = closure_18.get();
        tmp27 = closure_19;
        obj1.dockPressProgress = closure_19.get();
        tmp17 = closure_10(obj1);
      }
      if (null != tmp17) {
        obj11 = { transform: null };
        obj12 = { translateX: null };
        obj12.translateX = tmp17.translateX;
        items2 = [, ,];
        items2[0] = obj12;
        obj13 = { translateY: null };
        obj13.translateY = tmp17.translateY;
        items2[1] = obj13;
        obj14 = { scale: null };
        obj14.scale = tmp17.scale;
        items2[2] = obj14;
        obj11.transform = items2;
        obj17 = obj11;
      } else {
        tmp41 = closure_20;
        tmp28 = obj.get().gestureActive ? closure_21 : closure_22;
        str = "animate-never";
        str2 = "animate-never";
        if (gestureActive) {
          str2 = "animate-always";
        }
        obj15 = { translateX: null };
        tmp29 = sum1;
        tmp30 = tmp28;
        tmp31 = str2;
        tmp32 = VoicePanelUITsx29;
        obj15.translateX = tmp41(sum1, tmp28, str2, VoicePanelUITsx29);
        items3 = [,];
        items3[0] = obj15;
        tmp33 = obj.get().gestureActive ? closure_21 : closure_22;
        if (gestureActive) {
          str = "animate-always";
        }
        obj16 = { translateY: null };
        tmp34 = sum;
        tmp35 = tmp33;
        tmp36 = str;
        tmp37 = VoicePanelUITsx29;
        obj16.translateY = tmp41(sum, tmp33, str, VoicePanelUITsx29);
        items3[1] = obj16;
        if (tmp16) {
          items4 = [];
          items4[0] = { scale: 1 };
          items5 = items4;
        } else {
          items5 = [];
        }
        obj17 = { transform: null };
        num3 = 2;
        tmp38 = items3;
        tmp39 = items5;
        arraySpreadResult = HermesBuiltin.arraySpread(items5, 2);
        obj17.transform = items3;
      }
      return obj17;
    }
  }
  const items7 = [
    tmp37,
    tmp38,
    tmp39,
    tmp40,
    tmp41,
    tmp42,
    tmp43,
    tmp44,
    tmp45,
    tmp46,
    tmp47,
    tmp48,
    tmp49,
    tmp50,
    tmp51,
    tmp52,
    tmp53,
    tmp54,
    tmp55,
    tmp56,
    tmp57,
    tmp58,
    tmp59,
  ];
  VoicePanelUITsx30.__closure = items7;
  VoicePanelUITsx30.__workletHash = 4874951832540;
  VoicePanelUITsx30.__initData = tmp36;
  const animatedStyle = _mod1662.useAnimatedStyle(VoicePanelUITsx30);
  const tmp3Result9 = _mod1662;
  const dockSheetSurfaceFills = VoicePanelDockSheet.useDockSheetSurfaceFills();
  const tmp3Result10 = VoicePanelDockSheet;
  const items8 = [
    closure_58,
    isDockEnabled,
    VoicePanelDockSheet.getDockSheetSurfaceStyle,
    isDockConnected,
    dockPressProgress,
    sheetMorphOrigin,
    mode,
    dockMinimizeProgress,
    dockSheetLeft,
    dockSheetWidth,
    wrapperDimensions,
    dockSheetSurfaceFills,
    PANEL,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  animatedStyle2 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  [tmp62, tmp63, tmp64, tmp65, tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72, tmp73, tmp74] = items8;
  class VoicePanelUITsx31 {
    constructor() {
      if (closure_0) {
        tmp4 = closure_1;
        obj1 = {
          connected: null,
          dockPressProgress: null,
          dockJoinMorphOrigin: null,
          mode: null,
          sheetMorphProgress: null,
          sheetLeft: null,
          sheetWidth: null,
          wrapperDimensions: null,
        };
        tmp5 = closure_2;
        obj1.connected = closure_2.get();
        tmp6 = closure_3;
        obj1.dockPressProgress = closure_3.get();
        tmp7 = closure_4;
        obj1.dockJoinMorphOrigin = closure_4.get();
        tmp8 = closure_5;
        obj1.mode = closure_5.get();
        tmp9 = closure_6;
        num = 1;
        obj1.sheetMorphProgress = 1 - closure_6.get();
        tmp10 = closure_7;
        obj1.sheetLeft = closure_7.get();
        tmp11 = closure_8;
        obj1.sheetWidth = closure_8.get();
        tmp12 = closure_9;
        obj1.wrapperDimensions = closure_9.get();
        tmp13 = closure_10;
        size = closure_1(obj1, closure_10);
      } else {
        size = { width: null, height: null, pointerEvents: null };
        tmp = closure_9;
        size.width = closure_9.get().drawerWidth;
        size.height = closure_9.get().drawerHeight;
        tmp2 = closure_5;
        tmp3 = closure_11;
        str = "none";
        if (closure_5.get() === closure_11) {
          str = "auto";
        }
        size.pointerEvents = str;
      }
      return size;
    }
  }
  const items9 = [tmp63, tmp64, tmp65, tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72, tmp73, tmp74];
  VoicePanelUITsx31.__closure = items9;
  VoicePanelUITsx31.__workletHash = 10964780217257;
  VoicePanelUITsx31.__initData = tmp62;
  const animatedStyle1 = _mod1662.useAnimatedStyle(VoicePanelUITsx31);
  const tmp3Result11 = _mod1662;
  const items10 = [
    closure_59,
    isDockEnabled,
    VoicePanelDockSheet.getDockSheetShape,
    isDockConnected,
    sheetMorphOrigin,
    dockMinimizeProgress,
    dockSheetLeft,
    dockSheetWidth,
    wrapperDimensions,
    VoicePanelDockSheet.getDockSheetShadowOpacity,
    dockPressProgress,
    computeBorderRadii,
    mode,
    connected,
    spring_spring.withSpring,
    refs,
    tmp4.maskDefaultBackground.backgroundColor,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  animatedStyle2 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  c14 = undefined;
  c15 = undefined;
  [
    tmp76,
    tmp77,
    tmp78,
    tmp79,
    tmp80,
    tmp81,
    tmp82,
    tmp83,
    tmp84,
    tmp85,
    tmp86,
    tmp87,
    tmp88,
    tmp89,
    tmp90,
    tmp91,
    tmp92,
  ] = items10;
  class VoicePanelUITsx32 {
    constructor() {
      if (closure_0) {
        obj1 = {};
        tmp6 = closure_1;
        obj5 = {
          connected: null,
          dockJoinMorphOrigin: null,
          sheetMorphProgress: null,
          sheetLeft: null,
          sheetWidth: null,
          wrapperDimensions: null,
        };
        tmp7 = closure_2;
        obj5.connected = closure_2.get();
        tmp8 = closure_3;
        obj5.dockJoinMorphOrigin = closure_3.get();
        tmp9 = closure_4;
        num = 1;
        obj5.sheetMorphProgress = 1 - closure_4.get();
        tmp10 = closure_5;
        obj5.sheetLeft = closure_5.get();
        tmp11 = closure_6;
        obj5.sheetWidth = closure_6.get();
        tmp12 = closure_7;
        obj5.wrapperDimensions = closure_7.get();
        tmp13 = obj1;
        merged = Object.assign(closure_1(obj5));
        tmp15 = closure_8;
        tmp16 = closure_9;
        value = closure_9.get();
        obj1.opacity = closure_8(value, 1 - closure_4.get());
        return obj1;
      } else {
        tmp = closure_10;
        obj = { mode: null, connected: null };
        tmp2 = closure_11;
        obj.mode = closure_11.get();
        tmp3 = closure_12;
        obj.connected = closure_12.get();
        obj6 = { borderRadius: null, backgroundColor: null };
        tmp4 = closure_13;
        tmp5 = closure_14;
        obj6.borderRadius = closure_13(closure_10(obj), closure_14);
        str = "transparent";
        if (!closure_12.get()) {
          str = closure_15;
        }
        obj6.backgroundColor = str;
        return obj6;
      }
    }
  }
  const items11 = [
    tmp77,
    tmp78,
    tmp79,
    tmp80,
    tmp81,
    tmp82,
    tmp83,
    tmp84,
    tmp85,
    tmp86,
    tmp87,
    tmp88,
    tmp89,
    tmp90,
    tmp91,
    tmp92,
  ];
  VoicePanelUITsx32.__closure = items11;
  VoicePanelUITsx32.__workletHash = 4813057673218;
  VoicePanelUITsx32.__initData = tmp76;
  animatedStyle2 = _mod1662.useAnimatedStyle(VoicePanelUITsx32);
  if (!ReleaseChannelUtils.isStable) {
    const items12 = [closure_60, windowDimensions];
    c0 = undefined;
    [tmp96, tmp97] = items12;
    class VoicePanelUITsx33 {
      constructor() {
        return closure_0.get();
      }
    }
    const items13 = [tmp97];
    VoicePanelUITsx33.__closure = items13;
    VoicePanelUITsx33.__workletHash = 11289230546412;
    VoicePanelUITsx33.__initData = tmp96;
    const items14 = [closure_61, _mod1715.scheduleOnRN, log];
    c0 = undefined;
    c1 = undefined;
    [tmp101, tmp102, tmp103] = items14;
    class VoicePanelUITsx34 {
      constructor(arg0) {
        tmp = closure_0(closure_1, "Window dimensions changed:", JSON.stringify(arg0));
        return;
      }
    }
    const items15 = [tmp102, tmp103];
    VoicePanelUITsx34.__closure = items15;
    VoicePanelUITsx34.__workletHash = 9854052507414;
    VoicePanelUITsx34.__initData = tmp101;
    const animatedReaction1 = _mod1662.useAnimatedReaction(VoicePanelUITsx33, VoicePanelUITsx34);
    const tmp3Result13 = _mod1662;
    const items16 = [closure_62, wrapperDimensions];
    c0 = undefined;
    [tmp107, tmp108] = items16;
    class VoicePanelUITsx35 {
      constructor() {
        return closure_0.get();
      }
    }
    const items17 = [tmp108];
    VoicePanelUITsx35.__closure = items17;
    VoicePanelUITsx35.__workletHash = 740820331178;
    VoicePanelUITsx35.__initData = tmp107;
    class VoicePanelUITsx26 {
      constructor() {
        return closure_0.get().height;
      }
    }
    const items18 = [closure_63, _mod1715.scheduleOnRN, log];
    c0 = undefined;
    c1 = undefined;
    [tmp110, tmp111, tmp112] = items18;
    class VoicePanelUITsx36 {
      constructor(arg0) {
        tmp = closure_0(closure_1, "Wrapper dimensions changed:", JSON.stringify(arg0));
        return;
      }
    }
    const items19 = [tmp111, tmp112];
    VoicePanelUITsx36.__closure = items19;
    VoicePanelUITsx36.__workletHash = 13802443686923;
    VoicePanelUITsx36.__initData = tmp110;
    const animatedReaction2 = _mod1662.useAnimatedReaction(VoicePanelUITsx35, VoicePanelUITsx36);
    const tmp3Result14 = _mod1662;
  }
  const items20 = [tmp4.wrapper, animatedStyle1, animatedStyle2, animatedStyle];
  const memo = noop.useMemo(
    () => ({
      wrapperRootStyles: _undefined.wrapper,
      wrapperTransformStyles,
      wrapperSurfaceStyles,
      wrapperSurfaceLayerStyles: animatedStyle2,
    }),
    items20,
  );
  ({ wrapperTransformStyles, wrapperSurfaceStyles, wrapperSurfaceLayerStyles } = memo);
  let obj4 = { style: memo.wrapperRootStyles, pointerEvents: "box-none", children: null };
  if (noop.useContext(VoicePanelStateContextDefault).isDockEnabled) {
    let obj5 = { wrapperTransformStyles, wrapperSurfaceStyles, wrapperSurfaceLayerStyles, children };
    let tmp115Result = collapsedCategories(VoicePanelDockSheetLayersDefault, obj5);
  } else {
    let obj6 = { style: wrapperTransformStyles, pointerEvents: "box-none", children: null };
    let obj7 = { style: wrapperSurfaceStyles, layout: voicePanelLayoutTransitionDefault, children: null };
    class VoicePanelUITsx33 {
      constructor() {
        return closure_0.get();
      }
    }
    const items21 = [StyleSheet.absoluteFill, wrapperSurfaceLayerStyles];
    tmp117[0] = items21;
    const items22 = [collapsedCategories(module_1662.View, tmp117), children];
    obj7.children = items22;
    obj6.children = closure_1_19(module_1662.View, obj7);
    tmp115Result = collapsedCategories(module_1662.View, obj6);
  }
  obj4.children = tmp115Result;
  return collapsedCategories(module_1662.View, obj4);
}
get_ActivityIndicator = fn(17);
let StyleSheet = get_ActivityIndicator.StyleSheet;
({ Pressable: closure_6, ScrollView } = get_ActivityIndicator);
const VoicePanelConstants = fn(12117);
({
  BORDER_RADIUS_PHYSICS: closure_10,
  DEFAULT_BORDER_RADIUS,
  DRAWER_SPRING_PHYSICS,
  IS_IOS: closure_11,
  MODE_CHANGE_PHYSICS,
  VOICE_PANEL_CHUNK_DIVISOR,
} = VoicePanelConstants);
const VoicePanelModes = VoicePanelConstants.VoicePanelModes;
({ LAYOUT_PHYSICS, DRAWER_SPRING_PHYSICS_GESTURE_ACTIVE: closure_14, DEFAULT_BORDER_RADIUS_PIP } = VoicePanelConstants);
const VoicePanelControlsModes = fn(12115).VoicePanelControlsModes;
const isActivityParticipant = fn(5592).isActivityParticipant;
const POP_RESISTANCE = fn(12118).POP_RESISTANCE;
const jsxProd = fn(21);
({ jsx: closure_18, jsxs: closure_19, Fragment: closure_20 } = jsxProd);
log = new LoggerDefault("VoicePanelUI");
let obj = {};
let merged = Object.assign(LAYOUT_PHYSICS);
obj.damping = 0;
let items = [
  {
    code: "(function scrollViewLayoutTransition_VoicePanelUITsx1(values){let[withSpring,LAYOUT_PHYSICS,EMBEDDED_ACTIVITY_ORIENTATION_UPDATE_SAFE_LAYOUT_PHYSICS]=this.__closure;return{animations:{originX:withSpring(values.targetOriginX,LAYOUT_PHYSICS,'respect-motion-settings'),originY:withSpring(values.targetOriginY,LAYOUT_PHYSICS,'respect-motion-settings'),width:withSpring(values.targetWidth,EMBEDDED_ACTIVITY_ORIENTATION_UPDATE_SAFE_LAYOUT_PHYSICS,'respect-motion-settings'),height:withSpring(values.targetHeight,EMBEDDED_ACTIVITY_ORIENTATION_UPDATE_SAFE_LAYOUT_PHYSICS,'respect-motion-settings')},initialValues:{originX:values.currentOriginX,originY:values.currentOriginY,width:values.currentWidth,height:values.currentHeight}};})",
  },
  fn(5936).withSpring,
  LAYOUT_PHYSICS,
  obj,
];
let closure_129_0;
let closure_129_1;
let closure_129_2;
[tmp7, tmp8, tmp9, tmp10] = items;
function scrollViewLayoutTransition(originX) {
  const obj = { animations: null, initialValues: null };
  const size = {
    originX: require(originX.targetOriginX, importDefault, "respect-motion-settings"),
    originY: require(originX.targetOriginY, importDefault, "respect-motion-settings"),
    width: require(originX.targetWidth, dependencyMap, "respect-motion-settings"),
    height: require(originX.targetHeight, dependencyMap, "respect-motion-settings"),
  };
  obj.animations = size;
  obj.initialValues = {
    originX: originX.currentOriginX,
    originY: originX.currentOriginY,
    width: originX.currentWidth,
    height: originX.currentHeight,
  };
  return obj;
}
let items1 = [tmp8, tmp9, tmp10];
scrollViewLayoutTransition.__closure = items1;
scrollViewLayoutTransition.__workletHash = 6834185196614;
scrollViewLayoutTransition.__initData = tmp7;
let obj2 = {};
let merged1 = Object.assign(DRAWER_SPRING_PHYSICS);
obj2.mass = 0.3;
obj2.damping = 100;
obj2.stiffness = 100;
let obj3 = {};
const merged2 = Object.assign(MODE_CHANGE_PHYSICS);
obj3.mass = 2;
let items2 = [
  {
    code: "(function computeViewableChunksFromScrollPosition_VoicePanelUITsx2(scrollPosition,windowHeight,contentHeight,extraChunks=1){let[VOICE_PANEL_CHUNK_DIVISOR]=this.__closure;const chunkSize=Math.ceil(windowHeight/VOICE_PANEL_CHUNK_DIVISOR);let start=Math.max(Math.floor(scrollPosition/chunkSize)-extraChunks,0);const end=Math.min(start+VOICE_PANEL_CHUNK_DIVISOR+extraChunks*2,Math.ceil(contentHeight/chunkSize));start=Math.max(end-VOICE_PANEL_CHUNK_DIVISOR-extraChunks*2,0);return{start:start,end:end};})",
  },
  VOICE_PANEL_CHUNK_DIVISOR,
];
let closure_130_0;
[tmp13, tmp14] = items2;
function computeViewableChunksFromScrollPosition(arg0, arg1, arg2) {
  let num = arg3;
  if (arg3 === undefined) {
    num = 1;
  }
  const rounded = Math.ceil(arg1 / require);
  const sum = Math.max(Math.floor(arg0 / rounded) - num, 0) + require + 2 * num;
  const bound = Math.min(sum, Math.ceil(arg2 / rounded));
  return { start: Math.max(bound - require - 2 * num, 0), end: bound };
}
let items3 = [tmp14];
computeViewableChunksFromScrollPosition.__closure = items3;
computeViewableChunksFromScrollPosition.__workletHash = 804730160053;
computeViewableChunksFromScrollPosition.__initData = tmp13;
const createStyles = fn(5398);
let obj4 = {
  accessibilityView: null,
  wrapper: null,
  maskDefaultBackground: null,
  scrollView: null,
  scrollViewContent: null,
  shade: null,
  shadePressable: null,
};
let obj6 = {};
const merged3 = Object.assign(StyleSheet.absoluteFillObject);
obj6.overflow = "hidden";
obj4.accessibilityView = obj6;
let obj7 = {};
const merged4 = Object.assign(StyleSheet.absoluteFillObject);
obj7.alignItems = "flex-start";
obj7.zIndex = 1;
obj4.wrapper = obj7;
const tmp5 = new LoggerDefault("VoicePanelUI");
obj4.maskDefaultBackground = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
let obj9 = {};
const merged5 = Object.assign(StyleSheet.absoluteFillObject);
obj9.borderTopLeftRadius = DEFAULT_BORDER_RADIUS;
obj9.borderTopRightRadius = DEFAULT_BORDER_RADIUS;
obj4.scrollView = obj9;
obj4.scrollViewContent = { flexGrow: 1, flexShrink: 0 };
let obj8 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
obj4.shade = { backgroundColor: nativeDefault.colors.MOBILE_VOICE_PANEL_BACKGROUND, zIndex: 0 };
obj4.shadePressable = { flexGrow: 1 };
let closure_27 = createStyles.createStyles(obj4);
let closure_28 = module_1662.createAnimatedComponent(ScrollView);
const MetaQuestUtils = fn(1634);
let closure_29 = MetaQuestUtils.isMetaQuest();
let closure_30 = {
  code: "(function VoicePanelUITsx3(){let[gestureState,connected,mode]=this.__closure;return{gestureActive:gestureState.get().active,connected:connected.get(),mode:mode.get()};})",
};
let closure_31 = {
  code: "(function VoicePanelUITsx4(props,previous){let[cheapWorkletShallowEqual,workletVoicePanelModesPanel,scheduleOnRN,setPanelFullscreen,setPanelOpen,workletVoicePanelModesPip,setPanelPIP]=this.__closure;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{gestureActive:gestureActive,connected:connected,mode:mode}=props;if(!connected||gestureActive||mode!==workletVoicePanelModesPanel){scheduleOnRN(setPanelFullscreen,false);}else{scheduleOnRN(setPanelFullscreen,true);}if(mode===workletVoicePanelModesPanel){scheduleOnRN(setPanelOpen,true);}else{scheduleOnRN(setPanelOpen,false);}if(mode===workletVoicePanelModesPip){scheduleOnRN(setPanelPIP,true);}else{scheduleOnRN(setPanelPIP,false);}})",
};
let closure_32 = { code: "(function VoicePanelUITsx5(){let[mode]=this.__closure;return mode.get();})" };
let closure_33 = {
  code: "(function VoicePanelUITsx6(mode,previous){let[workletVoicePanelModesDismissed,updateSharedValueIfChanged,gestureState]=this.__closure;if(mode===workletVoicePanelModesDismissed&&previous!==workletVoicePanelModesDismissed){updateSharedValueIfChanged(gestureState,{cancel:false,active:false});}})",
};
let closure_34 = {
  code: "(function VoicePanelUITsx7(){let[mode,workletVoicePanelModesPanel,focused]=this.__closure;var _focused$get;return mode.get()===workletVoicePanelModesPanel?(_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id:undefined;})",
};
let closure_35 = {
  code: "(function VoicePanelUITsx8(manualId,previousManualId){let[scheduleOnRN,handleFocusChange]=this.__closure;if(manualId!==previousManualId){scheduleOnRN(handleFocusChange,manualId);}})",
};
let closure_36 = {
  code: "(function VoicePanelUITsx9(){let[connected,mode,workletVoicePanelModesPip,controlsSpecs,workletVoicePanelControlsModesHidden,scheduleOnRN,showControls,hideControls]=this.__closure;if(!connected.get())return;if(mode.get()===workletVoicePanelModesPip){}else if(controlsSpecs.get().mode===workletVoicePanelControlsModesHidden){scheduleOnRN(showControls,{debounce:true});}else{scheduleOnRN(hideControls,{debounce:true});}})",
};
let closure_37 = {
  code: "(function VoicePanelUITsx10(event,manager){let[IS_IOS,windowDimensions,safeArea,gestureState,isFocusedVideoZoomed,mode,workletVoicePanelModesPanel,controlsSpecs,workletVoicePanelControlsModesDrawer]=this.__closure;const touch=event.allTouches[0];if(IS_IOS&&touch!=null&&touch.absoluteY>windowDimensions.get().height-safeArea.get().bottom){gestureState.set({...gestureState.get(),cancel:true});manager.activate();return;}if(isFocusedVideoZoomed.get()||mode.get()===workletVoicePanelModesPanel&&controlsSpecs.get().mode===workletVoicePanelControlsModesDrawer){gestureState.set({...gestureState.get(),cancel:true});manager.fail();}})",
};
let closure_38 = {
  code: "(function VoicePanelUITsx11(event){let[gestureState,isDockEnabled,mode,VoicePanelModes,updateSharedValueIfChanged,wrapperOffset,connected,workletVoicePanelModesPanel,controlsSpecs,workletVoicePanelControlsModesFloatingDefault,scheduleOnRN,workletControlsLockLock]=this.__closure;if(gestureState.get().cancel)return;if(!isDockEnabled||mode.get()===VoicePanelModes.PANEL){updateSharedValueIfChanged(wrapperOffset,{x:0,y:0});}gestureState.set({absoluteXStart:event.absoluteX,absoluteYStart:event.absoluteY,active:false,cancel:false,requiresPop:connected.get()&&mode.get()===workletVoicePanelModesPanel});if(controlsSpecs.get().mode===workletVoicePanelControlsModesFloatingDefault){scheduleOnRN(workletControlsLockLock);}})",
};
let closure_39 = {
  code: "(function VoicePanelUITsx12(event,manager){let[workletStateBegan,gestureState,mode,workletVoicePanelModesPanel,scrollPosition,isQuest,MIN_GESTURE_MOVE,focused,isDockEnabled,workletVoicePanelModesPip,scheduleOnRN,triggerIOSHaptic,updateSharedValueIfChanged,wrapperOffset,lockScrolling]=this.__closure;if(event.state!==workletStateBegan||gestureState.get().active||gestureState.get().cancel)return;const{absoluteY:absoluteY,absoluteX:absoluteX}=event.changedTouches[0];const yDiff=gestureState.get().absoluteYStart-absoluteY;const xDiff=gestureState.get().absoluteXStart-absoluteX;const absoluteMovement=Math.max(Math.abs(yDiff),Math.abs(xDiff));const isNotPullDownGesture=Math.abs(xDiff)>=Math.abs(yDiff)||yDiff>0;let startGesture=false;if(mode.get()===workletVoicePanelModesPanel){var _focused$get;const scrollPos=Math.floor(scrollPosition.get());if(yDiff<0&&scrollPos<=0){if(isQuest){startGesture=absoluteMovement>MIN_GESTURE_MOVE;}else{startGesture=true;}}else if(((_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id)!=null&&isNotPullDownGesture){manager.fail();}}else if(!isDockEnabled&&mode.get()===workletVoicePanelModesPip&&absoluteMovement>MIN_GESTURE_MOVE){startGesture=true;scheduleOnRN(triggerIOSHaptic);}if(startGesture){updateSharedValueIfChanged(wrapperOffset,{gestureActive:true});gestureState.set({absoluteXStart:absoluteX,absoluteYStart:absoluteY+scrollPosition.get(),cancel:false,active:true,requiresPop:gestureState.get().requiresPop});lockScrolling.set(true);manager.activate();}else{updateSharedValueIfChanged(gestureState,{absoluteYStart:absoluteY,absoluteXStart:absoluteX});}})",
};
let closure_40 = {
  code: "(function VoicePanelUITsx13(event){let[gestureState,isDockEnabled,mode,workletVoicePanelModesPip,updateSharedValueIfChanged,wrapperOffset,connected,lockScrolling,scrollPosition,PIP_POP_HEIGHT,POP_RESISTANCE,scheduleOnRN,triggerHapticFeedback,workletHapticFeedbackTypesImpactMedium]=this.__closure;if(gestureState.get().cancel)return;if(!isDockEnabled&&mode.get()===workletVoicePanelModesPip){updateSharedValueIfChanged(wrapperOffset,{x:(gestureState.get().absoluteXStart-event.absoluteX)*-1,y:(gestureState.get().absoluteYStart-event.absoluteY)*-1});return;}const minYOffset=0;let newYOffset=(gestureState.get().absoluteYStart-event.absoluteY)*-1;if(!isDockEnabled&&connected.get()&&!gestureState.get().requiresPop&&newYOffset<=minYOffset){gestureState.set({...gestureState.get(),requiresPop:true});}if(lockScrolling.get()&&newYOffset<minYOffset){lockScrolling.set(false);}else if(!lockScrolling.get()&&scrollPosition.get()<=0){lockScrolling.set(true);}if(isDockEnabled){if(connected.get()){updateSharedValueIfChanged(gestureState,{requiresPop:newYOffset<=PIP_POP_HEIGHT});}}else if(gestureState.get().requiresPop){const distance=Math.max(newYOffset,0);const resistance=distance*POP_RESISTANCE;if(distance<=PIP_POP_HEIGHT){newYOffset=distance-resistance;}else{gestureState.set({...gestureState.get(),requiresPop:false});scheduleOnRN(triggerHapticFeedback,workletHapticFeedbackTypesImpactMedium);}}updateSharedValueIfChanged(wrapperOffset,{y:newYOffset,x:0});})",
};
let closure_41 = {
  code: "(function VoicePanelUITsx14(_e){let[lockScrolling,gestureState,updateSharedValueIfChanged,isDockEnabled,mode,VoicePanelModes,wrapperOffset]=this.__closure;lockScrolling.set(false);const wasActive=gestureState.get().active;updateSharedValueIfChanged(gestureState,{cancel:false,active:false});if(!isDockEnabled||wasActive||mode.get()===VoicePanelModes.PANEL){updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});}console.log('onTouchesCancelled');})",
};
let closure_42 = {
  code: "(function VoicePanelUITsx15(event){let[gestureState,isDockEnabled,mode,workletVoicePanelModesPanel,lockScrolling,wrapperDimensions,heldSheetTop,connected,isHeldElsewhere,wrapperOffset,MIN_DISMISS_MOVE_PERCENTAGE,SHEET_COMMIT_FLING_VELOCITY,scheduleOnRN,triggerHapticFeedback,workletHapticFeedbackTypesImpactMedium,committedMode,workletVoicePanelModesPip,setMode,updateSharedValueIfChanged,dismissPanel,calculatePIPPositionFromVelocity,windowDimensions,safeArea]=this.__closure;if(gestureState.get().cancel)return;const{velocityX:velocityX,velocityY:velocityY,absoluteX:absoluteX,absoluteY:absoluteY}=event;if(isDockEnabled){if(mode.get()!==workletVoicePanelModesPanel){lockScrolling.set(false);return;}const panelHeight=wrapperDimensions.get().drawerHeight-wrapperDimensions.get().drawerY-heldSheetTop.get();if(velocityY>0){if(connected.get()||isHeldElsewhere.get()){if(wrapperOffset.get().y>panelHeight*MIN_DISMISS_MOVE_PERCENTAGE||velocityY>SHEET_COMMIT_FLING_VELOCITY){scheduleOnRN(triggerHapticFeedback,workletHapticFeedbackTypesImpactMedium);committedMode.set(workletVoicePanelModesPip);scheduleOnRN(setMode,workletVoicePanelModesPip);updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});return;}}else if(wrapperOffset.get().y>panelHeight*MIN_DISMISS_MOVE_PERCENTAGE){updateSharedValueIfChanged(wrapperOffset,{gestureActive:false});scheduleOnRN(dismissPanel);return;}}updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});lockScrolling.set(false);return;}if(mode.get()===workletVoicePanelModesPip){const{pipX:pipX,pipY:pipY}=calculatePIPPositionFromVelocity({velocityX:velocityX,velocityY:velocityY,absoluteX:absoluteX,absoluteY:absoluteY,windowDimensions:windowDimensions.get(),safeArea:safeArea.get()});updateSharedValueIfChanged(wrapperDimensions,{pipX:pipX,pipY:pipY});updateSharedValueIfChanged(wrapperOffset,{gestureActive:false});}else if(mode.get()===workletVoicePanelModesPanel){if(velocityY>0){if(connected.get()){if(!gestureState.get().requiresPop){scheduleOnRN(setMode,workletVoicePanelModesPip);updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});}else{updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});lockScrolling.set(false);}}else{const panelHeight=wrapperDimensions.get().drawerHeight-wrapperDimensions.get().drawerY;const dismissThreshold=panelHeight*MIN_DISMISS_MOVE_PERCENTAGE;if(wrapperOffset.get().y>dismissThreshold){updateSharedValueIfChanged(wrapperOffset,{gestureActive:false});scheduleOnRN(dismissPanel);return;}else{updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});lockScrolling.set(false);}}}else{updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});lockScrolling.set(false);}}})",
};
let closure_43 = {
  code: "(function VoicePanelUITsx16(){let[isDockEnabled,updateSharedValueIfChanged,gestureState,wrapperOffset,lockScrolling,scheduleOnRN,workletControlsLockUnlock,mode,workletVoicePanelModesPanel]=this.__closure;if(isDockEnabled){updateSharedValueIfChanged(gestureState,{cancel:false,active:false});updateSharedValueIfChanged(wrapperOffset,{gestureActive:false});lockScrolling.set(false);scheduleOnRN(workletControlsLockUnlock);return;}const pendingModeChange=wrapperOffset.get().y!==0&&mode.get()===workletVoicePanelModesPanel;if(!pendingModeChange){updateSharedValueIfChanged(gestureState,{cancel:false,active:false});}scheduleOnRN(workletControlsLockUnlock);})",
};
let closure_44 = {
  code: "(function onBeginDrag_VoicePanelUITsx17(event){let[scrollPosition,dragScrolling]=this.__closure;scrollPosition.set(event.contentOffset.y);dragScrolling.set(true);})",
};
let closure_45 = {
  code: "(function onEndDrag_VoicePanelUITsx18(){let[dragScrolling]=this.__closure;dragScrolling.set(false);})",
};
let closure_46 = {
  code: "(function onMomentumEnd_VoicePanelUITsx19(){let[dragScrolling]=this.__closure;dragScrolling.set(false);})",
};
let closure_47 = {
  code: "(function onScroll_VoicePanelUITsx20(event){let[lockScrolling,isSnappingBack,scrollPosition,scrollTo,scrollerRef,computeViewableChunksFromScrollPosition,windowDimensions,scrollableRegionSize,updateSharedValueIfChanged,viewableChunks]=this.__closure;if(lockScrolling.get()){if(isSnappingBack.get()){return;}if(scrollPosition.get()<0){scrollPosition.set(0);}const targetScrollPosition=scrollPosition.get();if(Math.abs(event.contentOffset.y-targetScrollPosition)<0.1){return;}isSnappingBack.set(true);scrollTo(scrollerRef,0,targetScrollPosition,false);isSnappingBack.set(false);}else{let newViewableChunks;if(scrollPosition.get()!==event.contentOffset.y){newViewableChunks=computeViewableChunksFromScrollPosition(scrollPosition.get(),windowDimensions.get().height,scrollableRegionSize.get());}scrollPosition.set(event.contentOffset.y);newViewableChunks!=null&&updateSharedValueIfChanged(viewableChunks,newViewableChunks);}})",
};
let closure_48 = { code: "(function VoicePanelUITsx21(){let[mode]=this.__closure;return mode.get();})" };
let closure_49 = {
  code: "(function VoicePanelUITsx22(mode,previous){let[workletVoicePanelModesPanel,workletVoicePanelModesPip,lockScrolling]=this.__closure;if(previous==null||mode===previous)return;if(mode===workletVoicePanelModesPanel&&previous===workletVoicePanelModesPip){lockScrolling.set(false);}else if(mode===workletVoicePanelModesPip){lockScrolling.set(true);}})",
};
let closure_50 = {
  code: "(function VoicePanelUITsx23(){let[mode,workletVoicePanelModesPip,focused,isRemoteDrawer,lockScrolling,calculateVoicePanelHeaderSpecs,safeArea,edgeGutter]=this.__closure;const isPIPMode=mode.get()===workletVoicePanelModesPip;const disableScroll=isPIPMode||focused.get()!=null||isRemoteDrawer.get();return{pointerEvents:isPIPMode?'none':'auto',scrollEnabled:!disableScroll,showsVerticalScrollIndicator:lockScrolling.get()?false:!disableScroll,scrollIndicatorInsets:{top:calculateVoicePanelHeaderSpecs(safeArea.get(),edgeGutter).height-safeArea.get().top,bottom:safeArea.get().bottom}};})",
};
let closure_51 = {
  code: "(function VoicePanelUITsx24(){let[isDockConnected,sheetExitProgress,sheetMorphOrigin,windowDimensions,dockMinimizeProgress,mode,workletVoicePanelModesPip,workletVoicePanelModesDismissed,connected,gestureState,wrapperDimensions,wrapperOffset]=this.__closure;if(isDockConnected.get()){const exitShade=1-sheetExitProgress.get();const join=sheetMorphOrigin.get();if(join!=null){const screenSize=windowDimensions.get().height;const startShade=Math.min(Math.max((screenSize-join.y)/screenSize,0),1);return startShade*(1-dockMinimizeProgress.get())*exitShade;}return(1-dockMinimizeProgress.get())*exitShade;}switch(mode.get()){case workletVoicePanelModesPip:case workletVoicePanelModesDismissed:return 0;default:{if(connected.get()&&gestureState.get().active&&gestureState.get().requiresPop){return 1;}const drawerTop=wrapperDimensions.get().drawerY+wrapperOffset.get().y;const screenSize=windowDimensions.get().height;const percentage=(screenSize-drawerTop)/screenSize;return Math.min(Math.max(percentage,0),1);}}})",
};
let items4 = [
  {
    code: "(function computeBorderRadii_VoicePanelUITsx25({mode:mode,connected:connected}){let[workletVoicePanelModesPip,DEFAULT_BORDER_RADIUS_PIP,DEFAULT_BORDER_RADIUS]=this.__closure;if(mode===workletVoicePanelModesPip){return DEFAULT_BORDER_RADIUS_PIP;}return!connected?DEFAULT_BORDER_RADIUS:0;})",
  },
  VoicePanelModes.PIP,
  DEFAULT_BORDER_RADIUS_PIP,
  DEFAULT_BORDER_RADIUS,
];
let closure_131_0;
let closure_131_1;
let closure_131_2;
[tmp18, tmp19, tmp20, tmp21] = items4;
function computeBorderRadii(mode) {
  if (mode.mode === require) {
    let num = importDefault;
  } else {
    num = 0;
    if (!tmp) {
      num = dependencyMap;
    }
  }
  return num;
}
let items5 = [tmp19, tmp20, tmp21];
computeBorderRadii.__closure = items5;
computeBorderRadii.__workletHash = 4701707730501;
computeBorderRadii.__initData = tmp18;
let closure_53 = {
  code: "(function VoicePanelUITsx26(){let[controlsSpecs]=this.__closure;return controlsSpecs.get().height;})",
};
let closure_54 = {
  code: "(function VoicePanelUITsx27(){let[mode,connected,isHeldElsewhere,windowDimensions,safeArea,focused,pipState,controlsHeight,preJoinContentSize,globalStatusIndicatorHeight]=this.__closure;return{modeToSet:mode.get(),connected:connected.get()||isHeldElsewhere.get(),windowWidth:windowDimensions.get().width,windowHeight:windowDimensions.get().height,safeArea:safeArea.get(),focused:focused.get(),pipState:pipState,controlsHeight:controlsHeight.get(),preJoinContentSize:preJoinContentSize.get(),globalStatusIndicatorHeight:globalStatusIndicatorHeight};})",
};
let closure_55 = {
  code: "(function VoicePanelUITsx28(props,previous){let[cheapWorkletShallowEqual,workletVoicePanelModesPip,isDockEnabled,wrapperDimensions,workletVoicePanelModesPanel,updateSharedValueIfChanged,wrapperOffset,getMaxPanelWidth,getPanelX,roundToNearestPixel,workletVoicePanelModesDismissed,windowDimensions]=this.__closure;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{modeToSet:modeToSet,connected:connected,windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,pipState:pipState,controlsHeight:controlsHeight,preJoinContentSize:preJoinContentSize,globalStatusIndicatorHeight:globalStatusIndicatorHeight}=props;if(modeToSet===workletVoicePanelModesPip&&!isDockEnabled&&pipState.id==null){return;}const animated=previous!=null?windowHeight===previous.windowHeight&&windowWidth===previous.windowWidth&&safeArea.top===previous.safeArea.top&&safeArea.bottom===previous.safeArea.bottom&&safeArea.left===previous.safeArea.left&&safeArea.right===previous.safeArea.right:true;let{drawerX:drawerX,drawerY:drawerY}=wrapperDimensions.get();const availableHeight=windowHeight-globalStatusIndicatorHeight;if(modeToSet===workletVoicePanelModesPanel){if(connected){drawerX=0;drawerY=0;updateSharedValueIfChanged(wrapperDimensions,{drawerWidth:windowWidth,drawerHeight:availableHeight,drawerX:drawerX,drawerY:drawerY,animated:animated,mode:modeToSet});updateSharedValueIfChanged(wrapperOffset,{gestureActive:false});}else{const drawerWidth=getMaxPanelWidth({windowWidth:windowWidth,connected:connected,safeAreaLeft:safeArea.left,safeAreaRight:safeArea.right});drawerX=getPanelX(windowWidth,drawerWidth);drawerY=roundToNearestPixel(Math.max(availableHeight-preJoinContentSize-controlsHeight-safeArea.bottom,availableHeight-0.8*availableHeight));updateSharedValueIfChanged(wrapperDimensions,{drawerWidth:drawerWidth,drawerHeight:availableHeight,drawerX:drawerX,drawerY:drawerY,animated:animated,mode:modeToSet});}}else if(modeToSet===workletVoicePanelModesPip&&isDockEnabled){updateSharedValueIfChanged(wrapperDimensions,{drawerWidth:windowWidth,drawerHeight:availableHeight,drawerX:0,drawerY:0,animated:animated,mode:modeToSet});}else if(modeToSet===workletVoicePanelModesDismissed){const isLeavingDock=isDockEnabled&&wrapperDimensions.get().mode===workletVoicePanelModesPip;if(connected||isLeavingDock){updateSharedValueIfChanged(wrapperDimensions,{mode:modeToSet});}else{updateSharedValueIfChanged(wrapperDimensions,{drawerY:windowDimensions.get().height+60,mode:modeToSet});}updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});}})",
};
let closure_56 = {
  code: "(function VoicePanelUITsx29(finished){let[mode,workletVoicePanelModesDismissed,scheduleOnRN,updateSourceTrackingView]=this.__closure;if(finished&&mode.get()!==workletVoicePanelModesDismissed){scheduleOnRN(updateSourceTrackingView);}})",
};
let closure_57 = {
  code: "(function VoicePanelUITsx30(){let[useReducedMotion,wrapperDimensions,wrapperOffset,connected,_worklet_14607522956649_init_data,mode,workletVoicePanelModesDismissed,scheduleOnRN,updateSourceTrackingView,isDockEnabled,getDockSheetTransform,isDockConnected,dockMinimizeProgress,dockHeight,windowDimensionsIgnoringKeyboard,globalStatusIndicatorHeight,sheetMorphOrigin,dockEntryProgress,sheetExitProgress,dockPressProgress,withSpring,DRAWER_SPRING_PHYSICS_GESTURE_ACTIVE,DRAWER_SIZE_PHYSICS]=this.__closure;const animateXY=!useReducedMotion.get()&&wrapperDimensions.get().animated||wrapperOffset.get().gestureActive;const{gestureActive:gestureActive,y:offsetY,x:offsetX}=wrapperOffset.get();let{drawerY:y,drawerX:x}=wrapperDimensions.get();const applyGestureOffset=!connected.get()&&(gestureActive||offsetY!==0);if(applyGestureOffset){y+=Math.max(offsetY,0);x+=offsetX;}const updateSourceTrackingViewHelper=function VoicePanelUITsx29Factory([_worklet_14607522956649_init_data,mode,workletVoicePanelModesDismissed,scheduleOnRN,updateSourceTrackingView]){const VoicePanelUITsx29=function(finished){if(finished&&mode.get()!==workletVoicePanelModesDismissed){scheduleOnRN(updateSourceTrackingView);}};VoicePanelUITsx29.__closure=[mode,workletVoicePanelModesDismissed,scheduleOnRN,updateSourceTrackingView];VoicePanelUITsx29.__workletHash=14607522956649;VoicePanelUITsx29.__initData=_worklet_14607522956649_init_data;return VoicePanelUITsx29;}([_worklet_14607522956649_init_data,mode,workletVoicePanelModesDismissed,scheduleOnRN,updateSourceTrackingView]);const dockTransform=isDockEnabled?getDockSheetTransform({connected:isDockConnected.get(),progress:dockMinimizeProgress.get(),wrapperDimensions:wrapperDimensions.get(),dockHeight:dockHeight.get(),dockBottom:windowDimensionsIgnoringKeyboard.get().height-globalStatusIndicatorHeight,dockJoinMorphOrigin:sheetMorphOrigin.get(),dockEntryProgress:dockEntryProgress.get(),sheetExitProgress:sheetExitProgress.get(),dockPressProgress:dockPressProgress.get()}):null;if(dockTransform!=null){return{transform:[{translateX:dockTransform.translateX},{translateY:dockTransform.translateY},{scale:dockTransform.scale}]};}return{transform:[{translateX:withSpring(x,wrapperOffset.get().gestureActive?DRAWER_SPRING_PHYSICS_GESTURE_ACTIVE:DRAWER_SIZE_PHYSICS,animateXY?'animate-always':'animate-never',updateSourceTrackingViewHelper)},{translateY:withSpring(y,wrapperOffset.get().gestureActive?DRAWER_SPRING_PHYSICS_GESTURE_ACTIVE:DRAWER_SIZE_PHYSICS,animateXY?'animate-always':'animate-never',updateSourceTrackingViewHelper)},...(isDockEnabled?[{scale:1}]:[])]};})",
};
let closure_58 = {
  code: "(function VoicePanelUITsx31(){let[isDockEnabled,getDockSheetSurfaceStyle,isDockConnected,dockPressProgress,sheetMorphOrigin,mode,dockMinimizeProgress,dockSheetLeft,dockSheetWidth,wrapperDimensions,dockSurfaceFills,workletVoicePanelModesPanel]=this.__closure;if(isDockEnabled){return getDockSheetSurfaceStyle({connected:isDockConnected.get(),dockPressProgress:dockPressProgress.get(),dockJoinMorphOrigin:sheetMorphOrigin.get(),mode:mode.get(),sheetMorphProgress:1-dockMinimizeProgress.get(),sheetLeft:dockSheetLeft.get(),sheetWidth:dockSheetWidth.get(),wrapperDimensions:wrapperDimensions.get()},dockSurfaceFills);}return{width:wrapperDimensions.get().drawerWidth,height:wrapperDimensions.get().drawerHeight,pointerEvents:mode.get()===workletVoicePanelModesPanel?'auto':'none'};})",
};
let closure_59 = {
  code: "(function VoicePanelUITsx32(){let[isDockEnabled,getDockSheetShape,isDockConnected,sheetMorphOrigin,dockMinimizeProgress,dockSheetLeft,dockSheetWidth,wrapperDimensions,getDockSheetShadowOpacity,dockPressProgress,computeBorderRadii,mode,connected,withSpring,BORDER_RADIUS_PHYSICS,workletStylesMaskDefaultBackgroundColor]=this.__closure;if(isDockEnabled){return{...getDockSheetShape({connected:isDockConnected.get(),dockJoinMorphOrigin:sheetMorphOrigin.get(),sheetMorphProgress:1-dockMinimizeProgress.get(),sheetLeft:dockSheetLeft.get(),sheetWidth:dockSheetWidth.get(),wrapperDimensions:wrapperDimensions.get()}),opacity:getDockSheetShadowOpacity(dockPressProgress.get(),1-dockMinimizeProgress.get())};}const borderRadius=computeBorderRadii({mode:mode.get(),connected:connected.get()});return{borderRadius:withSpring(borderRadius,BORDER_RADIUS_PHYSICS),backgroundColor:connected.get()?'transparent':workletStylesMaskDefaultBackgroundColor};})",
};
let closure_60 = {
  code: "(function VoicePanelUITsx33(){let[windowDimensions]=this.__closure;return windowDimensions.get();})",
};
let closure_61 = {
  code: "(function VoicePanelUITsx34(value){let[scheduleOnRN,log]=this.__closure;scheduleOnRN(log,'Window dimensions changed:',JSON.stringify(value));})",
};
let closure_62 = {
  code: "(function VoicePanelUITsx35(){let[wrapperDimensions]=this.__closure;return wrapperDimensions.get();})",
};
let closure_63 = {
  code: "(function VoicePanelUITsx36(value){let[scheduleOnRN,log]=this.__closure;scheduleOnRN(log,'Wrapper dimensions changed:',JSON.stringify(value));})",
};
let closure_65 = { mass: 0.6, damping: 30, stiffness: 400, overshootClamping: true };
let closure_66 = {
  code: "(function VoicePanelUITsx37(){let[isDockConnected,opacity,withSpring,DrawerShadeOpacityPhysics]=this.__closure;const followsMorph=isDockConnected.get();return{opacity:followsMorph?opacity.get():withSpring(opacity.get(),DrawerShadeOpacityPhysics),pointerEvents:opacity.get()===0?'none':'auto'};})",
};
let closure_67 = noop.memo(function DrawerShade(arg0) {
  ({ opacity, onPress } = arg0);
  const tmp = closure_27();
  items = [
    closure_66,
    noop.useContext(VoicePanelStateContextDefault).isDockConnected,
    opacity,
    spring_spring.withSpring,
    closure_65,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp4, tmp5, tmp6, tmp7, tmp8] = items;
  class VoicePanelUITsx37 {
    constructor() {
      if (closure_0.get()) {
        tmp4 = closure_1;
        value = closure_1.get();
        obj = closure_1;
      } else {
        tmp = closure_2;
        obj = closure_1;
        tmp2 = closure_3;
        value = closure_2(closure_1.get(), closure_3);
      }
      obj1 = { opacity: value, pointerEvents: null };
      str = "auto";
      if (0 === obj.get()) {
        str = "none";
      }
      obj1.pointerEvents = str;
      return obj1;
    }
  }
  const items1 = [tmp5, tmp6, tmp7, tmp8];
  VoicePanelUITsx37.__closure = items1;
  VoicePanelUITsx37.__workletHash = 10971630675340;
  VoicePanelUITsx37.__initData = tmp4;
  const animatedStyle = _mod1662.useAnimatedStyle(VoicePanelUITsx37);
  obj2 = {
    style: null,
    importantForAccessibility: "no-hide-descendants",
    accessibilityElementsHidden: true,
    children: collapsedCategories(pipState, { style: tmp.shadePressable, onPress }),
  };
  const items2 = [StyleSheet.absoluteFill, tmp.shade, animatedStyle];
  obj2.style = items2;
  return collapsedCategories(module_1662.View, obj2);
});
let obj10 = { backgroundColor: nativeDefault.colors.MOBILE_VOICE_PANEL_BACKGROUND, zIndex: 0 };
let size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/VoicePanelUI.tsx");

export default noop.memo(function VoicePanelUI() {
  let tmp = closure_27();
  let tmp2 = importDefault;
  let tmp109Result3 = dependencyMap;
  const context = noop.useContext(VoicePanelStateContextDefault);
  ({ scrollPosition, dragScrolling, channelId } = context);
  _require = channelId;
  const isDockEnabled = context.isDockEnabled;
  const tmp6 = c3(noop.useState(false), 2);
  noop.useRef(-1);
  items = [channelId];
  const callback = noop.useCallback((arg0) => {
    closure_0 = arg0;
    clearTimeout(_undefined3.current);
    _undefined(_undefined3[42]).batchUpdates(() => {
      if (lockEnabled) {
        const _setTimeout = setTimeout;
        c2.current = setTimeout(() => {
          state = state2.getState();
          const result = state.setChannelPanelFullscreen(closure_0, lockEnabled);
          const state1 = state.getState();
          const freezeLock = state1.requestFreezeLock({ lockEnabled, key: "voice-panel-freeze-" + closure_0 });
        }, 1000);
      } else {
        state = VoicePanelStore.getState();
        let result = state.setChannelPanelFullscreen(c0, lockEnabled);
        let state1 = AppFreezeStore.getState();
        const obj = { lockEnabled, key: null };
        const _HermesInternal = HermesInternal;
        obj.key = "voice-panel-freeze-" + c0;
        let freezeLock = state1.requestFreezeLock(obj);
      }
    });
  }, items);
  const layoutEffect = noop.useLayoutEffect(
    () => () => {
      clearTimeout(ref.current);
    },
    [],
  );
  let items1 = [channelId];
  let items2 = [channelId];
  const callback1 = noop.useCallback((arg0) => {
    state = VoicePanelStore.getState();
    state.setChannelPanelOpen(c0, arg0);
  }, items1);
  closure_129_0 = scrollPosition;
  closure_129_29 = undefined;
  closure_129_30 = undefined;
  closure_129_31 = undefined;
  closure_129_32 = undefined;
  closure_129_33 = undefined;
  closure_129_34 = undefined;
  closure_129_35 = undefined;
  const callback2 = noop.useCallback((arg0) => {
    state = VoicePanelStore.getState();
    state.setChannelPanelPIP(c0, arg0);
  }, items2);
  const context1 = noop.useContext(VoicePanelStateContextDefault);
  const channelId2 = context1.channelId;
  closure_129_1 = channelId2;
  const committedMode = context1.committedMode;
  closure_129_2 = committedMode;
  const connected = context1.connected;
  closure_129_3 = connected;
  const controlsSpecs = context1.controlsSpecs;
  closure_129_4 = controlsSpecs;
  const dismissPanel = context1.dismissPanel;
  closure_129_5 = dismissPanel;
  const dismissToPIPGestureRef = context1.dismissToPIPGestureRef;
  closure_129_6 = dismissToPIPGestureRef;
  const focused = context1.focused;
  closure_129_7 = focused;
  const heldSheetTop = context1.heldSheetTop;
  closure_129_8 = heldSheetTop;
  const hideControls = context1.hideControls;
  closure_129_9 = hideControls;
  const isDockEnabled2 = context1.isDockEnabled;
  closure_129_10 = isDockEnabled2;
  const isFocusedVideoZoomed = context1.isFocusedVideoZoomed;
  closure_129_11 = isFocusedVideoZoomed;
  const isHeldElsewhere = context1.isHeldElsewhere;
  closure_129_12 = isHeldElsewhere;
  const mode = context1.mode;
  closure_129_13 = mode;
  const safeArea = context1.safeArea;
  closure_129_14 = safeArea;
  const setMode = context1.setMode;
  closure_129_15 = setMode;
  const showControls = context1.showControls;
  closure_129_16 = showControls;
  const windowDimensions = context1.windowDimensions;
  closure_129_17 = windowDimensions;
  const wrapperDimensions = context1.wrapperDimensions;
  closure_129_18 = wrapperDimensions;
  const wrapperOffset = context1.wrapperOffset;
  closure_129_19 = wrapperOffset;
  ({ sheetMorphOrigin, isDockConnected, isRemoteDrawer, dockMinimizeProgress, sheetExitProgress } = context1);
  const tmp12 = useSafeAreaInsetsDefault();
  closure_129_20 = tmp12;
  let tmp4 = useAnalyticsLocationsDefault;
  const sharedValue = require("../../../../_runtime/metro/01662__.js").useSharedValue(0);
  closure_129_21 = sharedValue;
  obj2 = require("../../../../_runtime/metro/01662__.js");
  const sharedValue1 = require("../../../../_runtime/metro/01662__.js").useSharedValue(false);
  closure_129_22 = sharedValue1;
  let obj3 = require("../../../../_runtime/metro/01662__.js");
  const sharedValue2 = require("../../../../_runtime/metro/01662__.js").useSharedValue(false);
  const obj4 = require("../../../../_runtime/metro/01662__.js");
  const sharedValue3 = require("../../../../_runtime/metro/01662__.js").useSharedValue({
    start: 0,
    end: VOICE_PANEL_CHUNK_DIVISOR,
  });
  const tmp18 = c3(noop.useState(true), 2);
  let first = tmp18[0];
  closure_129_23 = first;
  closure_129_24 = tmp18[1];
  const memo = noop.useMemo(() => {
    const Gesture = _undefined(_undefined3[19]).Gesture;
    return Gesture.Native();
  }, []);
  closure_129_25 = memo;
  let obj5 = require("../../../../_runtime/metro/01662__.js");
  let obj6 = { start: 0, end: VOICE_PANEL_CHUNK_DIVISOR };
  const animatedRef = require("../../../../_runtime/metro/01662__.js").useAnimatedRef();
  const obj7 = require("../../../../_runtime/metro/01662__.js");
  const sharedValue4 = require("../../../../_runtime/metro/01662__.js").useSharedValue({
    absoluteXStart: 0,
    absoluteYStart: 0,
    cancel: false,
    active: false,
    requiresPop: false,
  });
  closure_129_26 = sharedValue4;
  const PANEL = VoicePanelModes.PANEL;
  closure_129_27 = PANEL;
  const PIP = VoicePanelModes.PIP;
  closure_129_28 = PIP;
  const obj8 = require("../../../../_runtime/metro/01662__.js");
  let items3 = [closure_30, sharedValue4, connected, mode];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp24, tmp25, tmp26, tmp27] = items3;
  class VoicePanelUITsx3 {
    constructor() {
      obj = { gestureActive: closure_0.get().active, connected: closure_1.get(), mode: closure_2.get() };
      return obj;
    }
  }
  let items4 = [tmp25, tmp26, tmp27];
  VoicePanelUITsx3.__closure = items4;
  VoicePanelUITsx3.__workletHash = 3464795647798;
  VoicePanelUITsx3.__initData = tmp24;
  let items5 = [
    closure_31,
    require("cheapWorkletShallowEqual").cheapWorkletShallowEqual,
    PANEL,
    require("../../../../_runtime/metro/01715__.js").scheduleOnRN,
    callback,
    callback1,
    PIP,
    callback2,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  StyleSheet = undefined;
  c6 = undefined;
  [tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35] = items5;
  class VoicePanelUITsx4 {
    constructor(arg0, arg1) {
      tmp = arg1;
      tmp2 = closure_0;
      if (!tmp2(arg0, tmp)) {
        ({ connected, mode } = arg0);
        tmp3 = closure_2;
        gestureActive = !connected;
        tmp4 = closure_3;
        if (connected) {
          gestureActive = arg0.gestureActive;
        }
        if (!gestureActive) {
          tmp5 = closure_1;
          gestureActive = mode !== closure_1;
        }
        tmp3Result = tmp3(tmp4, !gestureActive);
        tmp7 = closure_4;
        tmp8 = closure_1;
        tmp3Result1 = tmp3(closure_4, mode === closure_1);
        tmp10 = closure_6;
        tmp11 = closure_5;
        tmp3Result2 = tmp3(closure_6, mode === closure_5);
      }
      return;
    }
  }
  let items6 = [tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35];
  VoicePanelUITsx4.__closure = items6;
  VoicePanelUITsx4.__workletHash = 9349636345158;
  VoicePanelUITsx4.__initData = tmp28;
  const animatedReaction = require("../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    VoicePanelUITsx3,
    VoicePanelUITsx4,
  );
  const DISMISSED = VoicePanelModes.DISMISSED;
  const obj9 = require("../../../../_runtime/metro/01662__.js");
  let items7 = [closure_32, mode];
  _require = undefined;
  [tmp37, tmp38] = items7;
  class VoicePanelUITsx5 {
    constructor() {
      return closure_0.get();
    }
  }
  let items8 = [tmp38];
  VoicePanelUITsx5.__closure = items8;
  VoicePanelUITsx5.__workletHash = 11609746086905;
  VoicePanelUITsx5.__initData = tmp37;
  let items9 = [closure_33, DISMISSED, updateSharedValueIfChangedDefault, sharedValue4];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp39, tmp40, tmp41, tmp42] = items9;
  class VoicePanelUITsx6 {
    constructor(arg0, arg1) {
      tmp2 = arg0 === closure_0;
      if (tmp2) {
        tmp3 = arg1;
        tmp2 = arg1 !== tmp;
      }
      if (tmp2) {
        tmp4 = closure_1;
        tmp5 = closure_2;
        tmp6 = closure_1(closure_2, { cancel: false, active: false });
      }
      return;
    }
  }
  let items10 = [tmp40, tmp41, tmp42];
  VoicePanelUITsx6.__closure = items10;
  VoicePanelUITsx6.__workletHash = 11039914758987;
  VoicePanelUITsx6.__initData = tmp39;
  const animatedReaction1 = require("../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    VoicePanelUITsx5,
    VoicePanelUITsx6,
  );
  let items11 = [channelId2];
  const callback3 = obj.useCallback((arg0) => {
    let tmp = null != arg0;
    if (tmp) {
      tmp = isActivityParticipant(ChannelRTCStore.getParticipant(c1, arg0));
    }
    scrollViewLayoutTransition(!tmp);
  }, items11);
  const tmp13Result = require("../../../../_runtime/metro/01662__.js");
  let items12 = [closure_34, mode, PANEL, focused];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp45, tmp46, tmp47, tmp48] = items12;
  class VoicePanelUITsx7 {
    constructor() {
      tmp = undefined;
      if (closure_0.get() === closure_1) {
        tmp2 = closure_2;
        value = closure_2.get();
        tmp4 = null;
        id = undefined;
        if (value != null) {
          id = value.id;
        }
        tmp = id;
      }
      return tmp;
    }
  }
  let items13 = [tmp46, tmp47, tmp48];
  VoicePanelUITsx7.__closure = items13;
  VoicePanelUITsx7.__workletHash = 15091885129791;
  VoicePanelUITsx7.__initData = tmp45;
  let items14 = [closure_35, require("../../../../_runtime/metro/01715__.js").scheduleOnRN, callback3];
  _require = undefined;
  importDefault = undefined;
  [tmp49, tmp50, tmp51] = items14;
  class VoicePanelUITsx8 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = closure_0(closure_1, arg0);
      }
      return;
    }
  }
  let items15 = [tmp50, tmp51];
  VoicePanelUITsx8.__closure = items15;
  VoicePanelUITsx8.__workletHash = 6427194929748;
  VoicePanelUITsx8.__initData = tmp49;
  const animatedReaction2 = require("../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    VoicePanelUITsx7,
    VoicePanelUITsx8,
  );
  const tmp53 = useControlsLockDefault();
  const HIDDEN = VoicePanelControlsModes.HIDDEN;
  closure_129_29 = HIDDEN;
  const DRAWER = VoicePanelControlsModes.DRAWER;
  closure_129_30 = DRAWER;
  const FLOATING_DEFAULT = VoicePanelControlsModes.FLOATING_DEFAULT;
  closure_129_31 = FLOATING_DEFAULT;
  const lock = tmp53.lock;
  closure_129_32 = lock;
  const BEGAN = tmp13(7189).State.BEGAN;
  closure_129_33 = BEGAN;
  const IMPACT_MEDIUM = tmp13(5836).HapticFeedbackTypes.IMPACT_MEDIUM;
  closure_129_34 = IMPACT_MEDIUM;
  const unlock = tmp53.unlock;
  closure_129_35 = unlock;
  const items16 = [
    tmp12,
    committedMode,
    connected,
    controlsSpecs,
    dismissPanel,
    dismissToPIPGestureRef,
    focused,
    first,
    hideControls,
    sharedValue4,
    heldSheetTop,
    isDockEnabled2,
    isFocusedVideoZoomed,
    isHeldElsewhere,
    sharedValue1,
    mode,
    safeArea,
    scrollPosition,
    memo,
    setMode,
    showControls,
    windowDimensions,
    wrapperDimensions,
    wrapperOffset,
    PIP,
    HIDDEN,
    PANEL,
    DRAWER,
    FLOATING_DEFAULT,
    lock,
    BEGAN,
    IMPACT_MEDIUM,
    unlock,
  ];
  const memo1 = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const Gesture2 = LegacyBaseButton.Gesture;
    const rect1 = { left: -1 * closure_1_20.left, right: -1 * closure_1_20.right };
    const rect = closure_1_20;
    const TapResult = Gesture2.Tap();
    const hitSlopResult = Gesture2.Tap().hitSlop(rect1);
    const enabledResult = Gesture2.Tap().hitSlop(rect1).enabled(closure_1_23);
    items = [
      closure_36,
      c3,
      closure_1_13,
      closure_1_28,
      c4,
      closure_1_29,
      _mod1715.scheduleOnRN,
      isActivityParticipant,
      c9,
    ];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16] = items;
    class VoicePanelUITsx9 {
      constructor() {
        if (closure_0.get()) {
          tmp = closure_1;
          tmp2 = closure_2;
          if (closure_1.get() !== closure_2) {
            tmp3 = closure_3;
            tmp4 = closure_4;
            if (closure_3.get().mode === closure_4) {
              tmp8 = closure_5;
              tmp9 = closure_6;
              tmp10 = closure_5(closure_6, { debounce: true });
            } else {
              tmp5 = closure_5;
              tmp6 = closure_7;
              tmp7 = closure_5(closure_7, { debounce: true });
            }
          }
        }
        return;
      }
    }
    const items1 = [tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16];
    VoicePanelUITsx9.__closure = items1;
    VoicePanelUITsx9.__workletHash = 12105726416421;
    VoicePanelUITsx9.__initData = tmp8;
    const maxDistanceResult = Gesture2.Tap().hitSlop(rect1).enabled(closure_1_23).maxDistance(30);
    const Gesture3 = LegacyBaseButton.Gesture;
    const onStartResult = Gesture2.Tap().hitSlop(rect1).enabled(closure_1_23).maxDistance(30).onStart(VoicePanelUITsx9);
    const PanResult = Gesture3.Pan();
    const enabledResult1 = Gesture3.Pan().enabled(closure_1_23);
    const manualActivationResult = Gesture3.Pan().enabled(closure_1_23).manualActivation(true);
    const rect2 = { left: -1 * rect.left, right: -1 * rect.right };
    const maxPointersResult = Gesture3.Pan().enabled(closure_1_23).manualActivation(true).maxPointers(1);
    const hitSlopResult1 = Gesture3.Pan().enabled(closure_1_23).manualActivation(true).maxPointers(1).hitSlop(rect2);
    let result = Gesture3.Pan()
      .enabled(closure_1_23)
      .manualActivation(true)
      .maxPointers(1)
      .hitSlop(rect2)
      .withRef(c6)
      .shouldCancelWhenOutside(false);
    let result1 = result.simultaneousWithExternalGesture(obj2);
    const items2 = [
      closure_37,
      closure_2_11,
      closure_1_17,
      closure_1_14,
      computeViewableChunksFromScrollPosition,
      c11,
      closure_1_13,
      closure_1_27,
      c4,
      closure_1_30,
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
    [tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31] = items2;
    class VoicePanelUITsx10 {
      constructor(arg0, arg1) {
        first = arg0.allTouches[0];
        if (closure_0) {
          tmp2 = null;
          if (null != first) {
            tmp3 = closure_1;
            tmp4 = closure_2;
            if (first.absoluteY > closure_1.get().height - closure_2.get().bottom) {
              tmp16 = closure_3;
              obj1 = {};
              tmp17 = obj1;
              merged = Object.assign(closure_3.get());
              flag2 = true;
              obj1.cancel = true;
              result = closure_3.set(obj1);
              activateResult = arg1.activate();
              return;
            }
          }
        }
        value = closure_4.get();
        if (!value) {
          tmp6 = closure_5;
          tmp7 = closure_6;
          tmp8 = closure_5.get() === closure_6;
          if (tmp8) {
            tmp9 = closure_7;
            tmp10 = closure_8;
            tmp8 = closure_7.get().mode === closure_8;
          }
          value = tmp8;
        }
        if (value) {
          tmp11 = closure_3;
          obj = {};
          tmp12 = obj;
          merged1 = Object.assign(closure_3.get());
          flag = true;
          obj.cancel = true;
          result1 = closure_3.set(obj);
          failResult = arg1.fail();
        }
        return;
      }
    }
    const items3 = [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31];
    VoicePanelUITsx10.__closure = items3;
    VoicePanelUITsx10.__workletHash = 423838697148;
    VoicePanelUITsx10.__initData = tmp22;
    const withRefResult = Gesture3.Pan()
      .enabled(closure_1_23)
      .manualActivation(true)
      .maxPointers(1)
      .hitSlop(rect2)
      .withRef(c6);
    const items4 = [
      closure_38,
      computeViewableChunksFromScrollPosition,
      c10,
      closure_1_13,
      VoicePanelModes,
      updateSharedValueIfChangedDefault,
      closure_1_19,
      c3,
      closure_1_27,
      c4,
      closure_1_31,
      _mod1715.scheduleOnRN,
      closure_1_32,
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
    c11 = undefined;
    [tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48] = items4;
    class VoicePanelUITsx11 {
      constructor(arg0) {
        obj = closure_0;
        if (!closure_0.get().cancel) {
          tmp = closure_1;
          if (closure_1) {
            tmp2 = closure_2;
            tmp3 = closure_3;
            tmp = closure_2.get() !== closure_3.PANEL;
          }
          if (!tmp) {
            tmp4 = closure_4;
            tmp5 = closure_5;
            tmp6 = closure_4(closure_5, { x: 0, y: 0 });
          }
          tmp7 = arg0;
          obj1 = { absoluteXStart: null, absoluteYStart: null, active: false, cancel: false, requiresPop: null };
          ({ absoluteX: obj2.absoluteXStart, absoluteY: obj2.absoluteYStart } = arg0);
          tmp8 = closure_6;
          value = closure_6.get();
          if (value) {
            tmp10 = closure_2;
            tmp11 = closure_7;
            value = closure_2.get() === closure_7;
          }
          obj1.requiresPop = value;
          result = obj.set(obj1);
          tmp13 = closure_8;
          tmp14 = closure_9;
          if (closure_8.get().mode === closure_9) {
            tmp15 = closure_10;
            tmp16 = closure_11;
            tmp17 = closure_10(closure_11);
          }
        }
        return;
      }
    }
    const items5 = [tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48];
    VoicePanelUITsx11.__closure = items5;
    VoicePanelUITsx11.__workletHash = 8712490218950;
    VoicePanelUITsx11.__initData = tmp36;
    const onTouchesDownResult = result1.onTouchesDown(VoicePanelUITsx10);
    const items6 = [
      closure_39,
      closure_1_33,
      computeViewableChunksFromScrollPosition,
      closure_1_13,
      closure_1_27,
      c0,
      closure_29,
      10,
      c7,
      c10,
      closure_1_28,
      _mod1715.scheduleOnRN,
      utils_triggerIOSHapticDefault,
      updateSharedValueIfChangedDefault,
      closure_1_19,
      closure_1_22,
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
    c11 = undefined;
    c12 = undefined;
    c13 = undefined;
    c14 = undefined;
    [tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58, tmp59, tmp60, tmp61, tmp62, tmp63, tmp64, tmp65, tmp66] =
      items6;
    class VoicePanelUITsx12 {
      constructor(arg0, arg1) {
        if (arg0.state === closure_0) {
          obj4 = closure_1;
          if (!closure_1.get().active) {
            if (!obj4.get().cancel) {
              ({ absoluteY, absoluteX } = arg0.changedTouches[0]);
              diff = obj4.get().absoluteYStart - absoluteY;
              diff1 = obj4.get().absoluteXStart - absoluteX;
              tmp3 = globalThis;
              _Math = Math;
              _Math2 = Math;
              _Math3 = Math;
              absolute = Math.abs(diff);
              bound = Math.max(absolute, Math.abs(diff1));
              _Math4 = Math;
              _Math5 = Math;
              absolute1 = Math.abs(diff1);
              tmp7 = absolute1 >= Math.abs(diff);
              if (!tmp7) {
                num = 0;
                tmp7 = diff > 0;
              }
              tmp8 = arg1;
              obj = closure_2;
              tmp9 = closure_3;
              if (closure_2.get() === closure_3) {
                _Math6 = Math;
                tmp17 = closure_4;
                num2 = 0;
                if (diff < 0) {
                  if (Math.floor(closure_4.get()) <= 0) {
                    tmp24 = closure_5;
                    tmp25 = !closure_5;
                    if (closure_5) {
                      tmp26 = closure_6;
                      tmp25 = bound > closure_6;
                    }
                    flag = tmp25;
                  }
                }
                tmp18 = closure_7;
                value = closure_7.get();
                tmp20 = null;
                id = undefined;
                if (value != null) {
                  id = value.id;
                }
                tmp22 = null != id && tmp7;
                flag = false;
                if (tmp22) {
                  failResult = arg1.fail();
                  flag = false;
                }
              } else {
                tmp10 = closure_8;
                tmp11 = !closure_8;
                if (!closure_8) {
                  tmp12 = closure_9;
                  tmp11 = obj.get() === closure_9;
                }
                if (tmp11) {
                  tmp13 = closure_6;
                  tmp11 = bound > closure_6;
                }
                flag = false;
                if (tmp11) {
                  tmp14 = closure_10;
                  tmp15 = closure_11;
                  tmp16 = closure_10(closure_11);
                  flag = true;
                }
              }
              tmp27 = closure_12;
              if (flag) {
                tmp29 = closure_13;
                tmp27Result = tmp27(closure_13, { gestureActive: true });
                obj1 = { absoluteXStart: null, absoluteYStart: null, cancel: false, active: true, requiresPop: null };
                obj1.absoluteXStart = absoluteX;
                tmp31 = closure_4;
                obj1.absoluteYStart = absoluteY + closure_4.get();
                obj1.requiresPop = obj4.get().requiresPop;
                result = obj4.set(obj1);
                tmp33 = closure_14;
                flag2 = true;
                result1 = closure_14.set(true);
                activateResult = arg1.activate();
              } else {
                obj5 = { absoluteYStart: null, absoluteXStart: null };
                obj5.absoluteYStart = absoluteY;
                obj5.absoluteXStart = absoluteX;
                tmp27Result1 = tmp27(obj4, obj5);
              }
            }
          }
        }
        return;
      }
    }
    const items7 = [
      tmp52,
      tmp53,
      tmp54,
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
    ];
    VoicePanelUITsx12.__closure = items7;
    VoicePanelUITsx12.__workletHash = 5585725065937;
    VoicePanelUITsx12.__initData = tmp51;
    const onBeginResult = result1.onTouchesDown(VoicePanelUITsx10).onBegin(VoicePanelUITsx11);
    const tmp49 = c0;
    const items8 = [
      closure_40,
      computeViewableChunksFromScrollPosition,
      c10,
      closure_1_13,
      closure_1_28,
      updateSharedValueIfChangedDefault,
      closure_1_19,
      c3,
      closure_1_22,
      tmp49,
      180,
      POP_RESISTANCE,
      _mod1715.scheduleOnRN,
      HapticUtils.triggerHapticFeedback,
      closure_1_34,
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
    c11 = undefined;
    c12 = undefined;
    c13 = undefined;
    [tmp68, tmp69, tmp70, tmp71, tmp72, tmp73, tmp74, tmp75, tmp76, tmp77, tmp78, tmp79, tmp80, tmp81, tmp82] = items8;
    class VoicePanelUITsx13 {
      constructor(arg0) {
        obj = closure_0;
        if (!closure_0.get().cancel) {
          tmp = arg0;
          tmp2 = closure_1;
          if (!closure_1) {
            tmp3 = closure_2;
            tmp4 = closure_3;
            if (closure_2.get() === closure_3) {
              tmp5 = closure_4;
              tmp6 = closure_5;
              point = { x: null, y: null };
              num = -1;
              point.x = -1 * (obj.get().absoluteXStart - arg0.absoluteX);
              point.y = -1 * (obj.get().absoluteYStart - arg0.absoluteY);
              tmp7 = closure_4(closure_5, point);
            }
          }
          num2 = -1;
          result = -1 * (obj.get().absoluteYStart - arg0.absoluteY);
          value = !tmp2;
          if (!tmp2) {
            tmp10 = closure_6;
            value = closure_6.get();
          }
          if (value) {
            value = !obj.get().requiresPop;
          }
          if (value) {
            num3 = 0;
            value = result <= 0;
          }
          if (value) {
            obj1 = {};
            tmp11 = obj1;
            merged = Object.assign(obj.get());
            flag = true;
            obj1.requiresPop = true;
            result1 = obj.set(obj1);
          }
          obj4 = closure_7;
          if (closure_7.get()) {
            num4 = 0;
            if (result < 0) {
              flag3 = false;
              result2 = obj4.set(false);
            }
            if (tmp2) {
              tmp31 = closure_6;
              diff = result;
              if (closure_6.get()) {
                tmp32 = closure_4;
                obj8 = { requiresPop: null };
                tmp33 = closure_9;
                obj8.requiresPop = result <= closure_9;
                tmp34 = closure_4(obj, obj8);
                diff = result;
              }
            } else {
              diff = result;
              if (obj.get().requiresPop) {
                tmp20 = globalThis;
                _Math = Math;
                num6 = 0;
                bound = Math.max(result, 0);
                tmp22 = closure_9;
                if (bound > closure_9) {
                  obj9 = {};
                  tmp23 = obj9;
                  merged1 = Object.assign(obj.get());
                  flag4 = false;
                  obj9.requiresPop = false;
                  result3 = obj.set(obj9);
                  tmp26 = closure_11;
                  tmp27 = closure_12;
                  tmp28 = closure_13;
                  tmp29 = closure_11(closure_12, closure_13);
                  diff = result;
                }
              }
              tmp30 = closure_10;
              diff = bound - bound * closure_10;
            }
            bound = closure_4;
            tmp35 = closure_5;
            point1 = { y: null, x: 0 };
            point1.y = diff;
            tmp36 = closure_4(closure_5, point1);
          }
          value1 = obj4.get();
          tmp15 = !value1;
          if (!value1) {
            tmp16 = closure_8;
            num5 = 0;
            tmp15 = closure_8.get() <= 0;
          }
          if (tmp15) {
            flag2 = true;
            result4 = obj4.set(true);
          }
        }
        return;
      }
    }
    const items9 = [tmp69, tmp70, tmp71, tmp72, tmp73, tmp74, tmp75, tmp76, tmp77, tmp78, tmp79, tmp80, tmp81, tmp82];
    VoicePanelUITsx13.__closure = items9;
    VoicePanelUITsx13.__workletHash = 9108776786773;
    VoicePanelUITsx13.__initData = tmp68;
    const onTouchesMoveResult = result1
      .onTouchesDown(VoicePanelUITsx10)
      .onBegin(VoicePanelUITsx11)
      .onTouchesMove(VoicePanelUITsx12);
    const items10 = [
      closure_41,
      closure_1_22,
      computeViewableChunksFromScrollPosition,
      updateSharedValueIfChangedDefault,
      c10,
      closure_1_13,
      VoicePanelModes,
      closure_1_19,
    ];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    [tmp83, tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90] = items10;
    class VoicePanelUITsx14 {
      constructor() {
        result = closure_0.set(false);
        tmp2 = closure_2;
        tmp3 = closure_2(closure_1, { cancel: false, active: false });
        tmp4 = closure_3;
        if (closure_3) {
          tmp4 = !closure_1.get().active;
        }
        if (tmp4) {
          tmp5 = closure_4;
          tmp6 = closure_5;
          tmp4 = closure_4.get() !== closure_5.PANEL;
        }
        if (!tmp4) {
          tmp7 = closure_6;
          tmp2Result = tmp2(closure_6, { gestureActive: false, x: 0, y: 0 });
        }
        return;
      }
    }
    const items11 = [tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90];
    VoicePanelUITsx14.__closure = items11;
    VoicePanelUITsx14.__workletHash = 9035609133030;
    VoicePanelUITsx14.__initData = tmp83;
    const onChangeResult = result1
      .onTouchesDown(VoicePanelUITsx10)
      .onBegin(VoicePanelUITsx11)
      .onTouchesMove(VoicePanelUITsx12)
      .onChange(VoicePanelUITsx13);
    const items12 = [
      closure_42,
      computeViewableChunksFromScrollPosition,
      c10,
      closure_1_13,
      closure_1_27,
      closure_1_22,
      closure_1_18,
      c8,
      c3,
      VOICE_PANEL_CHUNK_DIVISOR,
      closure_1_19,
      0.2,
      VoicePanelSheetMorph.SHEET_COMMIT_FLING_VELOCITY,
      _mod1715.scheduleOnRN,
      HapticUtils.triggerHapticFeedback,
      closure_1_34,
      c2,
      closure_1_28,
      VoicePanelControlsModes,
      updateSharedValueIfChangedDefault,
      c5,
      VoicePanelPIPUtils.calculatePIPPositionFromVelocity,
      closure_1_17,
      closure_1_14,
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
    c11 = undefined;
    c12 = undefined;
    c13 = undefined;
    c14 = undefined;
    c15 = undefined;
    c16 = undefined;
    c17 = undefined;
    c18 = undefined;
    c19 = undefined;
    c20 = undefined;
    c21 = undefined;
    c22 = undefined;
    [
      tmp91,
      tmp92,
      tmp93,
      tmp94,
      tmp95,
      tmp96,
      tmp97,
      tmp98,
      tmp99,
      tmp100,
      tmp101,
      tmp102,
      tmp103,
      tmp104,
      tmp105,
      tmp106,
      tmp107,
      tmp108,
      tmp109,
      tmp110,
      tmp111,
      tmp112,
      tmp113,
      tmp114,
    ] = items12;
    class VoicePanelUITsx15 {
      constructor(arg0) {
        obj = closure_0;
        if (!closure_0.get().cancel) {
          tmp = arg0;
          velocityY = arg0.velocityY;
          tmp2 = closure_1;
          obj2 = closure_2;
          ({ velocityX, absoluteX, absoluteY } = arg0);
          value = closure_2.get();
          if (closure_1) {
            tmp44 = closure_3;
            if (value !== closure_3) {
              tmp72 = closure_4;
              flag5 = false;
              result = closure_4.set(false);
              return;
            } else {
              tmp75 = closure_5;
              tmp77 = closure_6;
              diff = closure_5.get().drawerHeight - closure_5.get().drawerY;
              diff1 = diff - closure_6.get();
              num2 = 0;
              if (velocityY > 0) {
                tmp79 = closure_7;
                if (!closure_7.get()) {
                  tmp45 = closure_8;
                  if (!closure_8.get()) {
                    tmp46 = closure_9;
                    tmp47 = closure_10;
                    if (closure_9.get().y > diff1 * closure_10) {
                      tmp48 = closure_18;
                      tmp49 = closure_18(tmp46, { gestureActive: false });
                      tmp50 = closure_12;
                      tmp51 = closure_19;
                      tmp52 = closure_12(closure_19);
                      return;
                    }
                  }
                }
                tmp53 = closure_9;
                tmp54 = closure_10;
                if (closure_9.get().y <= diff1 * closure_10) {
                  tmp55 = closure_11;
                }
                tmp61 = closure_12;
                tmp62 = closure_13;
                tmp63 = closure_14;
                tmp64 = closure_12(closure_13, closure_14);
                tmp65 = closure_15;
                tmp66 = closure_16;
                result1 = closure_15.set(closure_16);
                tmp68 = closure_17;
                tmp69 = closure_12(closure_17, closure_16);
                tmp70 = closure_18;
                tmp71 = closure_18(tmp53, { gestureActive: false, x: 0, y: 0 });
                return;
              }
              tmp56 = closure_18;
              tmp57 = closure_9;
              tmp58 = closure_18(closure_9, { gestureActive: false, x: 0, y: 0 });
              tmp59 = closure_4;
              flag4 = false;
              result2 = closure_4.set(false);
              return;
            }
          } else if (value === closure_16) {
            tmp35 = closure_20;
            obj1 = {
              velocityX: null,
              velocityY: null,
              absoluteX: null,
              absoluteY: null,
              windowDimensions: null,
              safeArea: null,
            };
            obj1.velocityX = velocityX;
            obj1.velocityY = velocityY;
            obj1.absoluteX = absoluteX;
            obj1.absoluteY = absoluteY;
            tmp36 = closure_21;
            obj1.windowDimensions = closure_21.get();
            tmp37 = closure_22;
            obj1.safeArea = closure_22.get();
            tmp38 = closure_20(obj1);
            tmp39 = closure_18;
            tmp40 = closure_5;
            obj5 = { pipX: null, pipY: null };
            ({ pipX: obj4.pipX, pipY: obj4.pipY } = tmp38);
            tmp41 = closure_18(closure_5, obj5);
            tmp42 = closure_9;
            tmp43 = closure_18(closure_9, { gestureActive: false });
          } else {
            tmp74 = closure_3;
            if (obj2.get() === closure_3) {
              num = 0;
              if (velocityY > 0) {
                tmp10 = closure_7;
                if (closure_7.get()) {
                  if (obj.get().requiresPop) {
                    tmp30 = closure_18;
                    tmp31 = closure_9;
                    tmp32 = closure_18(closure_9, { gestureActive: false, x: 0, y: 0 });
                    tmp33 = closure_4;
                    flag3 = false;
                    result3 = closure_4.set(false);
                  } else {
                    tmp24 = closure_12;
                    tmp25 = closure_17;
                    tmp26 = closure_12(closure_17, tmp4);
                    tmp27 = closure_18;
                    tmp28 = closure_9;
                    tmp29 = closure_18(closure_9, { gestureActive: false, x: 0, y: 0 });
                  }
                } else {
                  tmp11 = closure_5;
                  tmp13 = closure_9;
                  diff2 = closure_5.get().drawerHeight - closure_5.get().drawerY;
                  tmp14 = closure_10;
                  if (closure_9.get().y > diff2 * closure_10) {
                    tmp19 = closure_18;
                    tmp20 = closure_18(tmp13, { gestureActive: false });
                    tmp21 = closure_12;
                    tmp22 = closure_19;
                    tmp23 = closure_12(closure_19);
                  } else {
                    tmp15 = closure_18;
                    tmp16 = closure_18(tmp13, { gestureActive: false, x: 0, y: 0 });
                    tmp17 = closure_4;
                    flag2 = false;
                    result4 = closure_4.set(false);
                  }
                }
              } else {
                tmp5 = closure_18;
                tmp6 = closure_9;
                tmp7 = closure_18(closure_9, { gestureActive: false, x: 0, y: 0 });
                tmp8 = closure_4;
                flag = false;
                result5 = closure_4.set(false);
              }
            }
          }
        }
        return;
      }
    }
    const items13 = [
      tmp92,
      tmp93,
      tmp94,
      tmp95,
      tmp96,
      tmp97,
      tmp98,
      tmp99,
      tmp100,
      tmp101,
      tmp102,
      tmp103,
      tmp104,
      tmp105,
      tmp106,
      tmp107,
      tmp108,
      tmp109,
      tmp110,
      tmp111,
      tmp112,
      tmp113,
      tmp114,
    ];
    VoicePanelUITsx15.__closure = items13;
    VoicePanelUITsx15.__workletHash = 802714476825;
    VoicePanelUITsx15.__initData = tmp91;
    const onTouchesCancelledResult = result1
      .onTouchesDown(VoicePanelUITsx10)
      .onBegin(VoicePanelUITsx11)
      .onTouchesMove(VoicePanelUITsx12)
      .onChange(VoicePanelUITsx13)
      .onTouchesCancelled(VoicePanelUITsx14);
    const items14 = [
      closure_43,
      c10,
      updateSharedValueIfChangedDefault,
      computeViewableChunksFromScrollPosition,
      closure_1_19,
      closure_1_22,
      _mod1715.scheduleOnRN,
      closure_1_35,
      closure_1_13,
      closure_1_27,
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
    [tmp115, tmp116, tmp117, tmp118, tmp119, tmp120, tmp121, tmp122, tmp123, tmp124] = items14;
    class VoicePanelUITsx16 {
      constructor() {
        if (closure_0) {
          tmp11 = closure_1;
          tmp12 = closure_2;
          tmp13 = closure_1(closure_2, { cancel: false, active: false });
          tmp14 = closure_3;
          tmp15 = closure_1(closure_3, { gestureActive: false });
          tmp16 = closure_4;
          flag = false;
          result = closure_4.set(false);
          tmp18 = closure_5;
          tmp19 = closure_6;
          tmp20 = closure_5(closure_6);
          return;
        } else {
          tmp = closure_3;
          num = 0;
          tmp2 = 0 !== closure_3.get().y;
          if (tmp2) {
            tmp3 = closure_7;
            tmp4 = closure_8;
            tmp2 = closure_7.get() === closure_8;
          }
          if (!tmp2) {
            tmp5 = closure_1;
            tmp6 = closure_2;
            tmp7 = closure_1(closure_2, { cancel: false, active: false });
          }
          tmp8 = closure_5;
          tmp9 = closure_6;
          tmp10 = closure_5(closure_6);
          return;
        }
      }
    }
    const items15 = [tmp116, tmp117, tmp118, tmp119, tmp120, tmp121, tmp122, tmp123, tmp124];
    VoicePanelUITsx16.__closure = items15;
    VoicePanelUITsx16.__workletHash = 14843745454425;
    VoicePanelUITsx16.__initData = tmp115;
    return Gesture.Race(
      onStartResult,
      result1
        .onTouchesDown(VoicePanelUITsx10)
        .onBegin(VoicePanelUITsx11)
        .onTouchesMove(VoicePanelUITsx12)
        .onChange(VoicePanelUITsx13)
        .onTouchesCancelled(VoicePanelUITsx14)
        .onEnd(VoicePanelUITsx15)
        .onFinalize(VoicePanelUITsx16),
    );
  }, items16);
  const tmp13Result7 = require("../../../../_runtime/metro/01662__.js");
  const items17 = [closure_44, scrollPosition, dragScrolling];
  [tmp55, tmp56, tmp57] = items17;
  const obj10 = { onBeginDrag: null, onEndDrag: null, onMomentumEnd: null, onScroll: null };
  function onBeginDrag(contentOffset) {
    const result = _undefined.set(contentOffset.contentOffset.y);
    const result1 = _undefined2.set(true);
  }
  const items18 = [tmp56, tmp57];
  onBeginDrag.__closure = items18;
  onBeginDrag.__workletHash = 8633607408588;
  onBeginDrag.__initData = tmp55;
  obj10.onBeginDrag = onBeginDrag;
  const items19 = [closure_45, dragScrolling];
  [tmp58, tmp59] = items19;
  function onEndDrag() {
    const result = _undefined.set(false);
  }
  const items20 = [tmp59];
  onEndDrag.__closure = items20;
  onEndDrag.__workletHash = 11956201505031;
  onEndDrag.__initData = tmp58;
  obj10.onEndDrag = onEndDrag;
  const items21 = [closure_46, dragScrolling];
  _require = undefined;
  [tmp60, tmp61] = items21;
  function onMomentumEnd() {
    const result = _undefined.set(false);
  }
  const items22 = [tmp61];
  onMomentumEnd.__closure = items22;
  onMomentumEnd.__workletHash = 4833992480478;
  onMomentumEnd.__initData = tmp60;
  obj10.onMomentumEnd = onMomentumEnd;
  const items23 = [
    closure_47,
    sharedValue1,
    sharedValue2,
    scrollPosition,
    require("../../../../_runtime/metro/01662__.js").scrollTo,
    animatedRef,
    computeViewableChunksFromScrollPosition,
    windowDimensions,
    sharedValue,
    updateSharedValueIfChangedDefault,
    sharedValue3,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  StyleSheet = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  [tmp62, tmp63, tmp64, tmp65, tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72] = items23;
  function onScroll(contentOffset) {
    if (_undefined.get()) {
      if (!_undefined2.get()) {
        if (_undefined3.get() < 0) {
          const result = _undefined3.set(0);
        }
        value = _undefined3.get();
        const _Math = Math;
        if (Math.abs(contentOffset.contentOffset.y - value) >= 0.1) {
          const result1 = _undefined2.set(true);
          _undefined4(c4, 0, value, false);
          const result2 = _undefined2.set(false);
        }
      }
    } else {
      let tmp;
      if (_undefined3.get() !== contentOffset.contentOffset.y) {
        const value2 = _undefined3.get();
        tmp = _undefined6(value2, _undefined7.get().height, _undefined8.get());
      }
      const result3 = _undefined3.set(contentOffset.contentOffset.y);
      if (null != tmp) {
        _undefined9(c9, tmp);
      }
    }
  }
  const items24 = [tmp63, tmp64, tmp65, tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72];
  onScroll.__closure = items24;
  onScroll.__workletHash = 5096849357050;
  onScroll.__initData = tmp62;
  obj10.onScroll = onScroll;
  const tmp13Result8 = require("../../../../_runtime/metro/01662__.js");
  const animatedScrollHandler = require("../../../../_runtime/metro/01662__.js").useAnimatedScrollHandler(obj10);
  const items25 = [closure_48, mode];
  _require = undefined;
  [tmp74, tmp75] = items25;
  class VoicePanelUITsx21 {
    constructor() {
      return closure_0.get();
    }
  }
  const items26 = [tmp75];
  VoicePanelUITsx21.__closure = items26;
  VoicePanelUITsx21.__workletHash = 2093664361167;
  VoicePanelUITsx21.__initData = tmp74;
  const items27 = [closure_49, PANEL, PIP, sharedValue1];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp76, tmp77, tmp78, tmp79] = items27;
  class VoicePanelUITsx22 {
    constructor(arg0, arg1) {
      tmp = null != arg1 && arg0 !== arg1;
      if (tmp) {
        tmp2 = closure_0;
        if (arg0 === closure_0) {
          tmp3 = closure_1;
          if (arg1 === closure_1) {
            tmp7 = closure_2;
            flag2 = false;
            result = closure_2.set(false);
          }
        }
        tmp4 = closure_1;
        if (arg0 === closure_1) {
          tmp5 = closure_2;
          flag = true;
          result1 = closure_2.set(true);
        }
      }
      return;
    }
  }
  const items28 = [tmp77, tmp78, tmp79];
  VoicePanelUITsx22.__closure = items28;
  VoicePanelUITsx22.__workletHash = 15732596215739;
  VoicePanelUITsx22.__initData = tmp76;
  const animatedReaction3 = require("../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    VoicePanelUITsx21,
    VoicePanelUITsx22,
  );
  const tmp13Result9 = require("../../../../_runtime/metro/01662__.js");
  const token = require("useToken").useToken(nativeDefault.modules.mobile.VOICE_PANEL_GUTTER);
  const tmp13Result10 = require("useToken");
  const items29 = [
    closure_50,
    mode,
    PIP,
    focused,
    isRemoteDrawer,
    sharedValue1,
    calculateVoicePanelHeaderSpecsDefault,
    safeArea,
    token,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  StyleSheet = undefined;
  c6 = undefined;
  c7 = undefined;
  [tmp82, tmp83, tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90] = items29;
  class VoicePanelUITsx23 {
    constructor() {
      tmp = closure_0.get() === closure_1;
      value = tmp;
      if (!tmp) {
        tmp3 = closure_2;
        tmp4 = null;
        value = null != closure_2.get();
      }
      if (!value) {
        tmp5 = closure_3;
        value = closure_3.get();
      }
      str = "auto";
      if (tmp) {
        str = "none";
      }
      obj = {
        pointerEvents: str,
        scrollEnabled: !value,
        showsVerticalScrollIndicator: null,
        scrollIndicatorInsets: null,
      };
      value1 = closure_4.get();
      tmp7 = !value1;
      if (!value1) {
        tmp7 = !value;
      }
      obj.showsVerticalScrollIndicator = tmp7;
      rect = {
        top: closure_5(closure_6.get(), closure_7).height - closure_6.get().top,
        bottom: closure_6.get().bottom,
      };
      obj.scrollIndicatorInsets = rect;
      return obj;
    }
  }
  const items30 = [tmp83, tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90];
  VoicePanelUITsx23.__closure = items30;
  VoicePanelUITsx23.__workletHash = 5542943560771;
  VoicePanelUITsx23.__initData = tmp82;
  const items31 = [sharedValue];
  const animatedProps = require("../../../../_runtime/metro/01662__.js").useAnimatedProps(VoicePanelUITsx23);
  const callback4 = obj.useCallback((arg0, arg1) => {
    const result = NOOP.set(arg1);
  }, items31);
  const tmp13Result11 = require("../../../../_runtime/metro/01662__.js");
  const items32 = [
    closure_51,
    isDockConnected,
    sheetExitProgress,
    sheetMorphOrigin,
    windowDimensions,
    dockMinimizeProgress,
    mode,
    PIP,
    DISMISSED,
    connected,
    sharedValue4,
    wrapperDimensions,
    wrapperOffset,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  StyleSheet = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  [tmp93, tmp94, tmp95, tmp96, tmp97, tmp98, tmp99, tmp100, tmp101, tmp102, tmp103, tmp104, tmp105] = items32;
  class VoicePanelUITsx24 {
    constructor() {
      if (closure_0.get()) {
        tmp9 = closure_1;
        num5 = 1;
        diff = 1 - closure_1.get();
        tmp11 = closure_2;
        value = closure_2.get();
        tmp13 = null;
        if (null != value) {
          tmp15 = closure_3;
          height2 = closure_3.get().height;
          tmp16 = globalThis;
          _Math3 = Math;
          _Math4 = Math;
          num6 = 0;
          tmp18 = closure_4;
          bound = Math.min(Math.max((height2 - value.y) / height2, 0), 1);
          return bound * (1 - closure_4.get()) * diff;
        } else {
          tmp14 = closure_4;
          return (1 - closure_4.get()) * diff;
        }
      } else {
        tmp = closure_5;
        value1 = closure_5.get();
        tmp3 = closure_6;
        if (closure_6 !== value1) {
          tmp19 = closure_7;
          if (closure_7 !== value1) {
            tmp20 = closure_8;
            if (closure_8.get()) {
              obj = closure_9;
              if (closure_9.get().active) {
                if (obj.get().requiresPop) {
                  num3 = 1;
                  return 1;
                }
              }
            }
            tmp4 = closure_10;
            tmp5 = closure_11;
            tmp7 = closure_3;
            sum = closure_10.get().drawerY + closure_11.get().y;
            height = closure_3.get().height;
            tmp8 = globalThis;
            _Math = Math;
            _Math2 = Math;
            num = 0;
            num2 = 1;
            return Math.min(Math.max((height - sum) / height, 0), 1);
          }
        }
        num4 = 0;
        return 0;
      }
    }
  }
  const items33 = [tmp94, tmp95, tmp96, tmp97, tmp98, tmp99, tmp100, tmp101, tmp102, tmp103, tmp104, tmp105];
  VoicePanelUITsx24.__closure = items33;
  VoicePanelUITsx24.__workletHash = 6371591153257;
  VoicePanelUITsx24.__initData = tmp93;
  const derivedValue = require("../../../../_runtime/metro/01662__.js").useDerivedValue(VoicePanelUITsx24);
  const obj11 = { children: null };
  const tmp13Result12 = require("../../../../_runtime/metro/01662__.js");
  const obj12 = { zIndex: 2, children: null };
  const obj13 = { wrapperOffset, gestureState: sharedValue4, layout: null };
  const tmp107 = useControlsHoverGestureDefault();
  obj13.layout = voicePanelLayoutTransitionDefault;
  obj12.children = closure_18(VoicePanelHeaderDefault, obj13);
  const items34 = [closure_18(require("LayerScope").LayerScope, obj12), ,];
  const obj14 = { gesture: memo1, children: null };
  const obj15 = {
    style: StyleSheet.absoluteFill,
    layout: voicePanelLayoutTransitionDefault,
    collapsable: false,
    children: null,
  };
  const obj16 = { gesture: memo, children: null };
  const obj17 = {
    layout: scrollViewLayoutTransition,
    ref: animatedRef,
    onScroll: animatedScrollHandler,
    onMomentumScrollEnd: NOOP,
    animatedProps,
    style: tmp.scrollView,
    onContentSizeChange: callback4,
    contentContainerStyle: tmp.scrollViewContent,
    scrollEventThrottle: 8.333333333333334,
    children: null,
  };
  const items35 = [
    closure_18(VoicePanelCardViewDefault, { viewableChunks: sharedValue3 }),
    closure_18(VoicePanelPreJoinContentDefault, {}),
  ];
  obj17.children = items35;
  obj16.children = closure_19(closure_28, obj17);
  obj15.children = closure_18(require("LegacyBaseButton").GestureDetector, obj16);
  obj14.children = closure_18(module_1662.View, obj15);
  items34[1] = closure_18(require("LegacyBaseButton").GestureDetector, obj14);
  items34[2] = closure_18(VoicePanelVoiceChannelAppDefault, {});
  obj11.children = items34;
  const tmp111 = closure_19(closure_20, obj11);
  const effect = obj.useEffect(() => _undefined2(true), []);
  if (!tmp6[0]) {
    return null;
  } else {
    const obj18 = { value: tmp4(AnalyticsLocationDefault.VOICE_PANEL).analyticsLocations, children: null };
    const items36 = [closure_18(VoicePanelSystemUIManagerDefault, {}), ,];
    const obj19 = { opacity: derivedValue, onPress: context.dismissPanel };
    items36[1] = closure_18(closure_67, obj19);
    let obj20 = { gesture: tmp107, children: null };
    let obj21 = {
      style: tmp.accessibilityView,
      nativeID: null,
      accessibilityViewIsModal: true,
      layout: null,
      onAccessibilityEscape: null,
      children: null,
    };
    let _HermesInternal = HermesInternal;
    obj21.nativeID = "voice-panel-ui-" + channelId;
    obj21.layout = voicePanelLayoutTransitionDefault;
    obj21.onAccessibilityEscape = closeVoicePanelsDefault;
    const items37 = [closure_18(VoicePanelDismissableContentDefault, {}), , ,];
    const obj22 = { wrapperOffset, children: null };
    let tmp109Result = tmp111;
    if (isDockEnabled) {
      const obj23 = { children: tmp111 };
      tmp109Result = closure_18(tmp13(20485).VoicePanelContentWithDock, obj23);
    }
    obj22.children = tmp109Result;
    items37[1] = closure_18(AnimatedWrapper, obj22);
    const obj24 = { children: null };
    items37[2] = closure_18(tmp2(isDockEnabled ? 20556 : 20566), {});
    tmp2 = VoicePanelControlsDefault;
    const obj25 = { gestureState: sharedValue4 };
    tmp109Result3 = closure_18(tmp2, obj25);
    items37[3] = tmp109Result3;
    obj21.children = items37;
    obj21 = closure_19(VoicePanelAccessibilityViewDefault, obj21);
    obj20.children = obj21;
    obj20 = closure_18(tmp13(7189).GestureDetector, obj20);
    items36[2] = obj20;
    obj24.children = items36;
    obj18.children = closure_19(tmp13(7826).LayerScope, obj24);
    closure_18(tmp13(7834).AnalyticsLocationProvider, obj18);
    const tmp2Result2 = VoicePanelAccessibilityViewDefault;
  }
  const tmp2Result = VoicePanelHeaderDefault;
});
export const REDUCED_MOTION_OPACITY_PHYSICS = obj3;
