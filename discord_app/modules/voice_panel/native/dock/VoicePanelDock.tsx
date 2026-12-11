// discord_app/modules/voice_panel/native/dock/VoicePanelDock.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _mod1659 from "../../../../../_runtime/metro/01659__.js";
import _mod1712 from "../../../../../_runtime/metro/01712__.js";
import ExternalPipDefault from "../../../external_pip/ExternalPip.android.tsx";
import HapticUtils from "../../../haptics/HapticUtils.native.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import LegacyBaseButton from "../../../../../_runtime/07018_LegacyBaseButton.js";
import ContextMenu from "../../../../design/components/ContextMenu/native/ContextMenu.native.tsx";
import ContextMenuConstants from "../../../../design/components/ContextMenu/native/ContextMenuConstants.native.tsx";
import VoicePanelStateContextDefault from "../VoicePanelStateContext.tsx";
import updateSharedValueIfChangedDefault from "../../../reanimated/utils/updateSharedValueIfChanged.native.tsx";
import VoicePanelSheetMorph from "VoicePanelSheetMorph.tsx";
import useMeasureDockGlowOffsetDefault from "useMeasureDockGlowOffset.tsx";
import useVoicePanelDockContextMenuItemsDefault from "useVoicePanelDockContextMenuItems.tsx";
import VoicePanelDockStatusDisplayDefault from "VoicePanelDockStatusDisplay.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../../stores/ChannelStore.tsx";

const require = globalThis.__r;
const _modDef1659 = _mod1659;

require = fn;
function DockPressTarget(arg0) {
  ({
    style: require,
    onPressIn: importDefault,
    onPressOut: dependencyMap,
    onPress: noop,
    onContextMenuOpen: closure_4,
  } = arg0);
  ({ channel, onExpand } = arg0);
  const contextMenuAnchor = closure_22();
  const tmp = useVoicePanelDockContextMenuItemsDefault(channel, onExpand);
  const animatedRef = _mod1659.useAnimatedRef();
  const animatedRef1 = _mod1659.useAnimatedRef();
  return closure_19(ContextMenu.ContextMenu, {
    items: tmp,
    triggerOnLongPress: true,
    disableGesture: true,
    buttonRef: animatedRef,
    returnRef: animatedRef1,
    children(onLongPress) {
      onLongPress = onLongPress.onLongPress;
      const obj = {
        ref: animatedRef1,
        style: onLongPress,
        accessibilityRole: "button",
        accessibilityLabel: null,
        accessibilityActions: null,
        onAccessibilityAction: null,
        onPressIn: null,
        onPressOut: null,
        onPress: null,
        delayLongPress: null,
        onLongPress: null,
        children: null,
      };
      ({ ref, accessibilityActions, onAccessibilityAction } = onLongPress);
      const intl = require("util").intl;
      obj.accessibilityLabel = intl.string(require("util").t.oN8bqe);
      obj.accessibilityActions = accessibilityActions;
      obj.onAccessibilityAction = onAccessibilityAction;
      obj.onPressIn = onPressIn;
      obj.onPressOut = onPressOut;
      obj.onPress = onPress;
      obj.delayLongPress = require("ContextMenuConstants").CONTEXT_MENU_LONG_PRESS_DURATION_MS;
      obj.onLongPress = function onLongPress(arg0) {
        const result = HapticUtils.triggerHapticFeedback(ContextMenuConstants.CONTEXT_MENU_OPEN_HAPTIC);
        closure_2_4();
        if (onLongPress != null) {
          tmp3(arg0);
        }
      };
      obj.children = closure_1_19(contextMenuAnchor, {
        ref,
        style: contextMenuAnchor.contextMenuAnchor,
        pointerEvents: "none",
        collapsable: false,
      });
      return closure_1_19(closure_1_4, obj);
    },
  });
}
function DockPressTargetGuard(arg0) {
  const channelId = noop.useContext(VoicePanelStateContextDefault).channelId;
  items = [ChannelStore];
  const items1 = [channelId];
  const stateFromStores = channelId(504).useStateFromStores(items, () => ChannelStore.getChannel(channelId), items1);
  channelId(11685);
  if (null == stateFromStores) {
    return null;
  } else if (tmp5) {
    const obj2 = {
      style: null,
      accessibilityRole: "button",
      accessibilityLabel: null,
      onPressIn: null,
      onPressOut: null,
      onPress: null,
    };
    ({ style: obj3.style, onPressIn, onPressOut, onPress } = arg0);
    const intl = tmp2(1113).intl;
    obj2.accessibilityLabel = intl.string(tmp2(1113).t.oN8bqe);
    obj2.onPressIn = onPressIn;
    obj2.onPressOut = onPressOut;
    obj2.onPress = onPress;
    return closure_19(closure_4, obj2);
  } else {
    const obj5 = { channel: stateFromStores };
    const merged = Object.assign(arg0);
    return closure_19(DockPressTarget, obj5);
  }
  const obj = channelId(504);
}
get_ActivityIndicator = fn(17);
({ Pressable: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const VoicePanelModes = fn(11659).VoicePanelModes;
const VoicePanelDockConstants = fn(11683);
({
  DOCK_EXPAND_GESTURE_CANCEL_DISTANCE: closure_8,
  DOCK_PULL_SNAP_DISTANCE: closure_9,
  DOCK_PULL_SNAP_GIVE: closure_10,
  DOCK_TAP_MAX_MOVEMENT: closure_11,
  getDockInset: closure_12,
  DOCK_DRAG_HANDLE_TOP,
  DOCK_DRAG_HANDLE_WIDTH,
  DOCK_GAP,
  DOCK_PADDING_TOP,
  DOCK_ROW_HEIGHT,
} = VoicePanelDockConstants);
const GestureConstants = fn(11684);
({
  FLING_MIN_DISTANCE: map1,
  FLING_MIN_VELOCITY: closure_14,
  PULL_GESTURE_ACTIVATION_DISTANCE: closure_15,
  PULL_GESTURE_RESISTANCE: closure_16,
  PULL_GESTURE_SNAP_TIMING: closure_17,
  PULL_GESTURE_UNSNAP_TIMING: closure_18,
} = GestureConstants);
const jsxProd = fn(21);
({ jsx: closure_19, Fragment: closure_20, jsxs: closure_21 } = jsxProd);
const createStyles = fn(5238);
let obj = {
  dock: { position: "absolute", top: 0, left: 0, paddingTop: DOCK_PADDING_TOP, zIndex: 10 },
  pressTarget: { position: "absolute", top: 0, left: 0, right: 0 },
  contextMenuAnchor: { position: "absolute", top: 0, alignSelf: "center", width: 220, height: 0 },
  dragHandle: null,
  row: null,
  identity: null,
};
let size = {
  position: "absolute",
  top: DOCK_DRAG_HANDLE_TOP,
  alignSelf: "center",
  width: DOCK_DRAG_HANDLE_WIDTH,
  height: nativeDefault.modules.mobile.SHEET_HANDLE_HEIGHT,
  borderRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
};
obj.dragHandle = size;
obj.row = { flexDirection: "row", alignItems: "center", gap: DOCK_GAP, height: DOCK_ROW_HEIGHT };
obj.identity = { flexShrink: 1, flexGrow: 1, justifyContent: "center" };
let closure_22 = createStyles.createStyles(obj);
let closure_25 = {
  code: "(function VoicePanelDockTsx1(){let[keyboardHeight,enabled,getWindowDimensionsWorklet,measure,rowRef]=this.__closure;const keyboardOverlap=-keyboardHeight.get();if(!enabled||keyboardOverlap<=0){return{opacity:1,pointerEvents:'box-none'};}const keyboardTop=getWindowDimensionsWorklet({ignoreKeyboard:true}).height-keyboardOverlap;const row=measure(rowRef);const covered=row!=null&&row.height>0?(row.pageY+row.height-keyboardTop)/row.height:0;const opacity=1-Math.min(Math.max(covered,0),1);return{opacity:opacity,pointerEvents:opacity>0?'box-none':'none'};})",
};
let closure_26 = {
  code: "(function VoicePanelDockTsx2(){let[dockMinimizeProgress,SHEET_MORPH_PHYSICS]=this.__closure;const progress=dockMinimizeProgress.get();const restThreshold=SHEET_MORPH_PHYSICS.restDisplacementThreshold;return progress<=restThreshold||progress>=1-restThreshold;})",
};
let closure_27 = {
  code: "(function VoicePanelDockTsx3(settled,previous){let[mode,VoicePanelModes,scheduleOnRN,updateSourceTrackingView]=this.__closure;if(settled&&previous!==settled&&mode.get()!==VoicePanelModes.DISMISSED){scheduleOnRN(updateSourceTrackingView);}})",
};
let closure_28 = {
  code: "(function VoicePanelDockTsx4(){let[pullActive,pullDistance,pullSnapOffset]=this.__closure;return{active:pullActive.get(),distance:pullDistance.get(),snapOffset:pullSnapOffset.get()};})",
};
let closure_29 = {
  code: "(function VoicePanelDockTsx5({active:active,distance:distance,snapOffset:snapOffset}){let[wrapperDimensions,dockHeight,heldSheetTop,pullSnapped,DOCK_PULL_SNAP_GIVE,PULL_GESTURE_RESISTANCE,updateSharedValueIfChanged,wrapperOffset]=this.__closure;if(!active){return;}const travel=wrapperDimensions.get().drawerHeight-dockHeight.get()-heldSheetTop.get();const pulled=(pullSnapped.get()?distance-DOCK_PULL_SNAP_GIVE:distance/PULL_GESTURE_RESISTANCE)+snapOffset;updateSharedValueIfChanged(wrapperOffset,{x:0,y:Math.min(Math.max(travel-pulled,0),travel)});})",
};
let closure_30 = {
  code: "(function VoicePanelDockTsx6(event){let[dockTouched,touchOrigin,touchMovement,contextMenuOpened]=this.__closure;dockTouched.set(true);touchOrigin.set({x:event.absoluteX,y:event.absoluteY});touchMovement.set(0);contextMenuOpened.set(false);})",
};
let closure_31 = {
  code: "(function VoicePanelDockTsx7(event,manager){let[contextMenuOpened,touchOrigin,touchMovement]=this.__closure;if(contextMenuOpened.get()){manager.fail();return;}const touch=event.changedTouches[0];if(touch==null){return;}const origin=touchOrigin.get();const moved=Math.max(Math.abs(touch.absoluteX-origin.x),Math.abs(touch.absoluteY-origin.y));if(moved>touchMovement.get()){touchMovement.set(moved);}})",
};
let closure_32 = {
  code: "(function VoicePanelDockTsx8(event){let[scheduleOnRN,showControls,pullSnapped,pullSnapOffset,pullDistance,pullActive,updateSharedValueIfChanged,wrapperOffset,wrapperDimensions,dockHeight,heldSheetTop]=this.__closure;scheduleOnRN(showControls);pullSnapped.set(false);pullSnapOffset.set(0);pullDistance.set(Math.max(-event.translationY,0));pullActive.set(true);updateSharedValueIfChanged(wrapperOffset,{gestureActive:true,x:0,y:Math.max(wrapperDimensions.get().drawerHeight-dockHeight.get()-heldSheetTop.get(),0)});})",
};
let closure_33 = {
  code: "(function VoicePanelDockTsx9(event){let[DOCK_PULL_SNAP_DISTANCE,pullSnapped,dockContentSwap,withTiming,DOCK_CONTENT_SWAP_TIMING,pullSnapOffset,DOCK_PULL_SNAP_GIVE,PULL_GESTURE_SNAP_TIMING,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes,PULL_GESTURE_UNSNAP_TIMING,pullDistance]=this.__closure;const distance=Math.max(-event.translationY,0);const snapped=distance>=DOCK_PULL_SNAP_DISTANCE;if(snapped!==pullSnapped.get()){pullSnapped.set(snapped);dockContentSwap.set(withTiming(snapped?1:0,DOCK_CONTENT_SWAP_TIMING));if(snapped){pullSnapOffset.set(withTiming(DOCK_PULL_SNAP_GIVE,PULL_GESTURE_SNAP_TIMING));scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.IMPACT_MEDIUM);}else{pullSnapOffset.set(withTiming(0,PULL_GESTURE_UNSNAP_TIMING));scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.SOFT);}}pullDistance.set(distance);})",
};
let closure_34 = {
  code: "(function VoicePanelDockTsx10(event){let[contextMenuOpened,FLING_MIN_VELOCITY,FLING_MIN_DISTANCE,pullSnapped,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes,committedMode,VoicePanelModes,handleExpand]=this.__closure;if(contextMenuOpened.get()){return;}const distance=Math.max(-event.translationY,0);const flungOpen=event.velocityY<-FLING_MIN_VELOCITY&&distance>FLING_MIN_DISTANCE;const flungClosed=event.velocityY>FLING_MIN_VELOCITY;const opens=flungOpen||!flungClosed&&pullSnapped.get();if(opens){if(!pullSnapped.get()){scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.IMPACT_MEDIUM);}committedMode.set(VoicePanelModes.PANEL);scheduleOnRN(handleExpand);}else if(pullSnapped.get()){scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.SOFT);}})",
};
let closure_35 = {
  code: "(function VoicePanelDockTsx11(){let[dockTouched,pullActive,pullSnapped,pullSnapOffset,updateSharedValueIfChanged,wrapperOffset]=this.__closure;dockTouched.set(false);pullActive.set(false);pullSnapped.set(false);pullSnapOffset.set(0);updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});})",
};
let closure_36 = {
  code: "(function VoicePanelDockTsx12(){let[dockPressProgress]=this.__closure;return{opacity:dockPressProgress.get()};})",
};
let closure_37 = {
  code: "(function VoicePanelDockTsx13(){let[dockMinimizeProgress,wrapperDimensions,isDockConnected,getDockInset,dockPressProgress,safeArea,dockRestWidth,isInSlot,dockHeight,getDockRowOpacity,isDockExpanding,dockContentSwap,isDockRowTouchable,dockRestLeft]=this.__closure;const progress=1-dockMinimizeProgress.get();const{drawerWidth:drawerWidth,drawerHeight:drawerHeight}=wrapperDimensions.get();if(!isDockConnected.get()||drawerHeight<=0){return{opacity:0,pointerEvents:'none'};}const inset=getDockInset(dockPressProgress.get());const{left:left,right:right}=safeArea.get();const restWidth=dockRestWidth.get();const isBesideChat=restWidth>0&&restWidth<drawerWidth;return{width:isInSlot?'100%':isBesideChat?restWidth:drawerWidth,height:dockHeight.get(),opacity:getDockRowOpacity(progress,isDockExpanding.get(),dockContentSwap.get()),pointerEvents:isDockRowTouchable(progress)?'auto':'none',paddingLeft:(isBesideChat?dockRestLeft.get():left)+inset,paddingRight:(isBesideChat?0:right)+inset};})",
};
size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/dock/VoicePanelDock.tsx");

export default noop.memo(function VoicePanelDock(isInSlot) {
  let flag = isInSlot.isInSlot;
  if (flag === undefined) {
    flag = false;
  }
  noop = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  let sharedValue2;
  let sharedValue3;
  let sharedValue4;
  let sharedValue5;
  let sharedValue6;
  let tmp = closure_22();
  const bottom = useSafeAreaInsetsDefault().bottom;
  _require = bottom;
  const context = noop.useContext(VoicePanelStateContextDefault);
  ({ channelId, committedMode } = context);
  const heldSheetTop = context.heldSheetTop;
  dependencyMap = heldSheetTop;
  const dockContentSwap = context.dockContentSwap;
  noop = dockContentSwap;
  const dockHeight = context.dockHeight;
  c4 = dockHeight;
  ({ dockPressProgress, dockPressed } = context);
  c5 = dockPressed;
  const dockTouched = context.dockTouched;
  c6 = dockTouched;
  const setMode = context.setMode;
  c7 = setMode;
  const showControls = context.showControls;
  c8 = showControls;
  ({ dockMinimizeProgress, wrapperDimensions } = context);
  c9 = wrapperDimensions;
  const wrapperOffset = context.wrapperOffset;
  c10 = wrapperOffset;
  ({ dockRestLeft, dockRestWidth, isDockConnected, isDockExpanding, safeArea, mode } = context);
  items = [closure_26, dockMinimizeProgress, require("VoicePanelSheetMorph").SHEET_MORPH_PHYSICS];
  _require = undefined;
  importDefault = undefined;
  [tmp6, tmp7, tmp8] = items;
  class VoicePanelDockTsx2 {
    constructor() {
      value = closure_0.get();
      restDisplacementThreshold = closure_1.restDisplacementThreshold;
      tmp2 = value <= restDisplacementThreshold;
      if (!tmp2) {
        num = 1;
        tmp2 = value >= 1 - restDisplacementThreshold;
      }
      return tmp2;
    }
  }
  let items1 = [tmp7, tmp8];
  VoicePanelDockTsx2.__closure = items1;
  VoicePanelDockTsx2.__workletHash = 9619339657143;
  VoicePanelDockTsx2.__initData = tmp6;
  let items2 = [
    closure_27,
    mode,
    c7,
    require("../../../../../_runtime/metro/01712__.js").scheduleOnRN,
    ExternalPipDefault.updateSourceTrackingView,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp9, tmp10, tmp11, tmp12, tmp13] = items2;
  class VoicePanelDockTsx3 {
    constructor(arg0, arg1) {
      tmp = isInSlot;
      if (isInSlot) {
        tmp2 = arg1;
        tmp = arg1 !== isInSlot;
      }
      if (tmp) {
        tmp3 = closure_0;
        tmp4 = closure_1;
        tmp = closure_0.get() !== closure_1.DISMISSED;
      }
      if (tmp) {
        tmp5 = closure_2;
        tmp6 = closure_3;
        tmp7 = closure_2(closure_3);
      }
      return;
    }
  }
  let items3 = [tmp10, tmp11, tmp12, tmp13];
  VoicePanelDockTsx3.__closure = items3;
  VoicePanelDockTsx3.__workletHash = 10995549690413;
  VoicePanelDockTsx3.__initData = tmp9;
  const animatedReaction = require("../../../../../_runtime/metro/01659__.js").useAnimatedReaction(
    VoicePanelDockTsx2,
    VoicePanelDockTsx3,
  );
  let items4 = [setMode, showControls];
  const callback = obj.useCallback(() => {
    _undefined9();
    _undefined8(VoicePanelModes.PANEL);
  }, items4);
  c11 = callback;
  const obj2 = require("../../../../../_runtime/metro/01659__.js");
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue({ x: 0, y: 0 });
  c12 = sharedValue;
  const tmp5Result = require("../../../../../_runtime/metro/01659__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  c13 = sharedValue1;
  const tmp5Result15 = require("../../../../../_runtime/metro/01659__.js");
  sharedValue2 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(false);
  let items5 = [callback, sharedValue1];
  const callback1 = obj.useCallback(() => {
    if (_undefined14.get() <= closure_2_11) {
      const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
      _undefined12();
    }
  }, items5);
  const tmp5Result16 = require("../../../../../_runtime/metro/01659__.js");
  sharedValue3 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  const tmp5Result17 = require("../../../../../_runtime/metro/01659__.js");
  sharedValue4 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  const tmp5Result18 = require("../../../../../_runtime/metro/01659__.js");
  sharedValue5 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(false);
  const tmp5Result19 = require("../../../../../_runtime/metro/01659__.js");
  sharedValue6 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(false);
  const tmp5Result20 = require("../../../../../_runtime/metro/01659__.js");
  let items6 = [closure_28, sharedValue6, sharedValue3, sharedValue4];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp24, tmp25, tmp26, tmp27] = items6;
  class VoicePanelDockTsx4 {
    constructor() {
      obj = { active: closure_0.get(), distance: closure_1.get(), snapOffset: closure_2.get() };
      return obj;
    }
  }
  let items7 = [tmp25, tmp26, tmp27];
  VoicePanelDockTsx4.__closure = items7;
  VoicePanelDockTsx4.__workletHash = 2673447581813;
  VoicePanelDockTsx4.__initData = tmp24;
  let items8 = [
    closure_29,
    wrapperDimensions,
    dockHeight,
    heldSheetTop,
    sharedValue5,
    c10,
    sharedValue4,
    updateSharedValueIfChangedDefault,
    wrapperOffset,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  [tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36] = items8;
  class VoicePanelDockTsx5 {
    constructor(arg0) {
      ({ distance, snapOffset } = isInSlot);
      if (!isInSlot.active) {
        return;
      } else {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp4 = closure_2;
        diff = closure_0.get().drawerHeight - closure_1.get();
        diff1 = diff - closure_2.get();
        tmp6 = closure_3;
        if (closure_3.get()) {
          tmp9 = closure_4;
          diff2 = distance - closure_4;
        } else {
          tmp7 = closure_5;
          diff2 = distance / closure_5;
        }
        sum = diff2 + snapOffset;
        snapOffset = closure_6;
        tmp11 = closure_7;
        point = { x: 0, y: null };
        tmp12 = globalThis;
        _Math = Math;
        distance = Math.min;
        _Math2 = Math;
        num = 0;
        point.y = distance(Math.max(diff1 - sum, 0), diff1);
        tmp13 = closure_6(closure_7, point);
      }
      return;
    }
  }
  let items9 = [tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36];
  VoicePanelDockTsx5.__closure = items9;
  VoicePanelDockTsx5.__workletHash = 6501614641718;
  VoicePanelDockTsx5.__initData = tmp28;
  const animatedReaction1 = require("../../../../../_runtime/metro/01659__.js").useAnimatedReaction(
    VoicePanelDockTsx4,
    VoicePanelDockTsx5,
  );
  let items10 = [
    bottom,
    committedMode,
    sharedValue2,
    dockContentSwap,
    callback,
    showControls,
    sharedValue6,
    sharedValue3,
    sharedValue4,
    sharedValue5,
    sharedValue1,
    sharedValue,
    wrapperDimensions,
    wrapperOffset,
    dockHeight,
    dockTouched,
    heldSheetTop,
  ];
  let items11 = [dockPressed];
  const memo = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const obj = { bottom: -c0 };
    const hitSlopResult = Gesture.Pan().hitSlop({ bottom: -c0 });
    const activeOffsetYResult = Gesture.Pan().hitSlop({ bottom: -c0 }).activeOffsetY(-colors);
    items = [-React5, React5];
    const failOffsetYResult = Gesture.Pan().hitSlop({ bottom: -c0 }).activeOffsetY(-colors).failOffsetY(colors);
    const items1 = [closure_30, c6, c12, c13, sharedValue2];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    [tmp7, tmp8, tmp9, tmp10, tmp11] = items1;
    class VoicePanelDockTsx6 {
      constructor(arg0) {
        result = closure_0.set(true);
        point = { x: arg0.absoluteX, y: arg0.absoluteY };
        result1 = closure_1.set(point);
        result2 = closure_2.set(0);
        result3 = closure_3.set(false);
        return;
      }
    }
    const items2 = [tmp8, tmp9, tmp10, tmp11];
    VoicePanelDockTsx6.__closure = items2;
    VoicePanelDockTsx6.__workletHash = 5711190749884;
    VoicePanelDockTsx6.__initData = tmp7;
    const failOffsetXResult = Gesture.Pan()
      .hitSlop({ bottom: -c0 })
      .activeOffsetY(-colors)
      .failOffsetY(colors)
      .failOffsetX(items);
    const tmp3 = c6;
    const tmp4 = c12;
    const items3 = [closure_31, sharedValue2, tmp4, c13];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp12, tmp13, tmp14, tmp15] = items3;
    class VoicePanelDockTsx7 {
      constructor(arg0, arg1) {
        if (closure_0.get()) {
          tmp5 = arg1;
          failResult = arg1.fail();
        } else {
          tmp = arg0;
          first = arg0.changedTouches[0];
          tmp3 = null;
          if (null != first) {
            tmp7 = closure_1;
            point = closure_1.get();
            tmp8 = globalThis;
            _Math = Math;
            _Math2 = Math;
            _Math3 = Math;
            absolute = Math.abs(first.absoluteX - point.x);
            bound = Math.max(absolute, Math.abs(first.absoluteY - point.y));
            obj = closure_2;
            if (bound > closure_2.get()) {
              result = obj.set(bound);
            }
          }
        }
        return;
      }
    }
    const items4 = [tmp13, tmp14, tmp15];
    VoicePanelDockTsx7.__closure = items4;
    VoicePanelDockTsx7.__workletHash = 8011174432382;
    VoicePanelDockTsx7.__initData = tmp12;
    const onBeginResult = Gesture.Pan()
      .hitSlop({ bottom: -c0 })
      .activeOffsetY(-colors)
      .failOffsetY(colors)
      .failOffsetX(items)
      .onBegin(VoicePanelDockTsx6);
    const items5 = [
      closure_32,
      _mod1712.scheduleOnRN,
      c8,
      sharedValue5,
      sharedValue4,
      sharedValue3,
      sharedValue6,
      updateSharedValueIfChangedDefault,
      c10,
      c9,
      c4,
      c2,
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
    [tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33] = items5;
    class VoicePanelDockTsx8 {
      constructor(arg0) {
        tmp = closure_0(closure_1);
        result = closure_2.set(false);
        result1 = closure_3.set(0);
        result2 = closure_4.set(Math.max(-arg0.translationY, 0));
        result3 = closure_5.set(true);
        point = { gestureActive: true, x: 0, y: null };
        diff = closure_8.get().drawerHeight - closure_9.get();
        point.y = Math.max(diff - closure_10.get(), 0);
        tmp7 = closure_6(closure_7, point);
        return;
      }
    }
    const items6 = [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33];
    VoicePanelDockTsx8.__closure = items6;
    VoicePanelDockTsx8.__workletHash = 14166241569098;
    VoicePanelDockTsx8.__initData = tmp22;
    const onTouchesMoveResult = Gesture.Pan()
      .hitSlop({ bottom: -c0 })
      .activeOffsetY(-colors)
      .failOffsetY(colors)
      .failOffsetX(items)
      .onBegin(VoicePanelDockTsx6)
      .onTouchesMove(VoicePanelDockTsx7);
    const tmp21 = c10;
    const items7 = [
      closure_33,
      React6,
      sharedValue5,
      c3,
      timing_timing.withTiming,
      VoicePanelSheetMorph.DOCK_CONTENT_SWAP_TIMING,
      sharedValue4,
      refs,
      closure_2_17,
      _mod1712.scheduleOnRN,
      HapticUtils.triggerHapticFeedback,
      HapticUtils.HapticFeedbackTypes,
      collapsedCategories,
      sharedValue3,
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
    [tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47] = items7;
    class VoicePanelDockTsx9 {
      constructor(arg0) {
        bound = Math.max(-arg0.translationY, 0);
        tmp2 = bound >= closure_0;
        obj = closure_1;
        if (tmp2 !== closure_1.get()) {
          result = obj.set(tmp2);
          tmp22 = closure_3;
          num = 0;
          tmp21 = closure_2;
          if (tmp2) {
            num = 1;
          }
          tmp3 = closure_4;
          result1 = closure_2.set(tmp22(num, closure_4));
          tmp5 = closure_5;
          set = closure_5.set;
          if (tmp2) {
            tmp12 = closure_6;
            tmp13 = closure_7;
            result2 = set(tmp22(closure_6, closure_7));
            tmp15 = closure_8;
            tmp16 = closure_9;
            tmp17 = closure_10;
            tmp18 = closure_8(closure_9, closure_10.IMPACT_MEDIUM);
          } else {
            tmp6 = closure_11;
            result3 = set(tmp22(0, closure_11));
            tmp8 = closure_8;
            tmp9 = closure_9;
            tmp10 = closure_10;
            tmp11 = closure_8(closure_9, closure_10.SOFT);
          }
        }
        result4 = closure_12.set(bound);
        return;
      }
    }
    const items8 = [tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47];
    VoicePanelDockTsx9.__closure = items8;
    VoicePanelDockTsx9.__workletHash = 9262954094286;
    VoicePanelDockTsx9.__initData = tmp34;
    const onStartResult = Gesture.Pan()
      .hitSlop({ bottom: -c0 })
      .activeOffsetY(-colors)
      .failOffsetY(colors)
      .failOffsetX(items)
      .onBegin(VoicePanelDockTsx6)
      .onTouchesMove(VoicePanelDockTsx7)
      .onStart(VoicePanelDockTsx8);
    const items9 = [
      closure_34,
      sharedValue2,
      gesture,
      state,
      sharedValue5,
      _mod1712.scheduleOnRN,
      HapticUtils.triggerHapticFeedback,
      HapticUtils.HapticFeedbackTypes,
      c1,
      VoicePanelModes,
      c11,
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
    [tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58] = items9;
    class VoicePanelDockTsx10 {
      constructor(arg0) {
        if (!closure_0.get()) {
          tmp = arg0;
          tmp2 = globalThis;
          _Math = Math;
          num = 0;
          tmp5 = arg0.velocityY < -closure_1;
          tmp4 = closure_1;
          if (tmp5) {
            tmp6 = closure_2;
            tmp5 = tmp3 > closure_2;
          }
          if (tmp5) {
            tmp14 = closure_3;
            if (!closure_3.get()) {
              tmp15 = closure_4;
              tmp16 = closure_5;
              tmp17 = closure_6;
              tmp18 = closure_4(closure_5, closure_6.IMPACT_MEDIUM);
            }
            tmp19 = closure_7;
            tmp20 = closure_8;
            result = closure_7.set(closure_8.PANEL);
            tmp22 = closure_4;
            tmp23 = closure_9;
            tmp24 = closure_4(closure_9);
          } else {
            if (!tmp7) {
              tmp8 = closure_3;
            }
            tmp9 = closure_3;
            if (closure_3.get()) {
              tmp10 = closure_4;
              tmp11 = closure_5;
              tmp12 = closure_6;
              tmp13 = closure_4(closure_5, closure_6.SOFT);
            }
          }
        }
        return;
      }
    }
    const items10 = [tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58];
    VoicePanelDockTsx10.__closure = items10;
    VoicePanelDockTsx10.__workletHash = 6770255881329;
    VoicePanelDockTsx10.__initData = tmp48;
    const onChangeResult = Gesture.Pan()
      .hitSlop({ bottom: -c0 })
      .activeOffsetY(-colors)
      .failOffsetY(colors)
      .failOffsetX(items)
      .onBegin(VoicePanelDockTsx6)
      .onTouchesMove(VoicePanelDockTsx7)
      .onStart(VoicePanelDockTsx8)
      .onChange(VoicePanelDockTsx9);
    const items11 = [
      closure_35,
      tmp3,
      sharedValue6,
      sharedValue5,
      sharedValue4,
      updateSharedValueIfChangedDefault,
      tmp21,
    ];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    [tmp59, tmp60, tmp61, tmp62, tmp63, tmp64, tmp65] = items11;
    class VoicePanelDockTsx11 {
      constructor() {
        result = closure_0.set(false);
        result1 = closure_1.set(false);
        result2 = closure_2.set(false);
        result3 = closure_3.set(0);
        tmp5 = closure_4(closure_5, { gestureActive: false, x: 0, y: 0 });
        return;
      }
    }
    const items12 = [tmp60, tmp61, tmp62, tmp63, tmp64, tmp65];
    VoicePanelDockTsx11.__closure = items12;
    VoicePanelDockTsx11.__workletHash = 10943013957799;
    VoicePanelDockTsx11.__initData = tmp59;
    return Gesture.Pan()
      .hitSlop({ bottom: -c0 })
      .activeOffsetY(-colors)
      .failOffsetY(colors)
      .failOffsetX(items)
      .onBegin(VoicePanelDockTsx6)
      .onTouchesMove(VoicePanelDockTsx7)
      .onStart(VoicePanelDockTsx8)
      .onChange(VoicePanelDockTsx9)
      .onEnd(VoicePanelDockTsx10)
      .onFinalize(VoicePanelDockTsx11);
  }, items10);
  let items12 = [dockPressed];
  const callback2 = obj.useCallback(() => {
    const result = _undefined6.set(true);
  }, items11);
  const items13 = [sharedValue2, dockPressed];
  const callback3 = obj.useCallback(() => {
    const result = _undefined6.set(false);
  }, items12);
  const callback4 = obj.useCallback(() => {
    const result = sharedValue2.set(true);
    const result1 = _undefined6.set(false);
  }, items13);
  const tmp5Result21 = require("../../../../../_runtime/metro/01659__.js");
  const items14 = [closure_36, dockPressProgress];
  _require = undefined;
  [tmp42, tmp43] = items14;
  class VoicePanelDockTsx12 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items15 = [tmp43];
  VoicePanelDockTsx12.__closure = items15;
  VoicePanelDockTsx12.__workletHash = 16776422543157;
  VoicePanelDockTsx12.__initData = tmp42;
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(VoicePanelDockTsx12);
  const tmp5Result22 = require("../../../../../_runtime/metro/01659__.js");
  const items16 = [
    closure_37,
    dockMinimizeProgress,
    wrapperDimensions,
    isDockConnected,
    c12,
    dockPressProgress,
    safeArea,
    dockRestWidth,
    flag,
    dockHeight,
    require("VoicePanelSheetMorph").getDockRowOpacity,
    isDockExpanding,
    dockContentSwap,
    require("VoicePanelSheetMorph").isDockRowTouchable,
    dockRestLeft,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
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
  [tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58, tmp59] = items16;
  class VoicePanelDockTsx13 {
    constructor() {
      diff = 1 - closure_0.get();
      value = closure_1.get();
      drawerWidth = value.drawerWidth;
      if (closure_2.get()) {
        num = 0;
        if (value.drawerHeight > 0) {
          tmp12 = closure_3;
          tmp13 = closure_4;
          tmp14 = closure_3(closure_4.get());
          tmp15 = closure_5;
          rect = closure_5.get();
          left = rect.left;
          tmp16 = closure_6;
          value1 = closure_6.get();
          tmp3 = value1 > 0 && value1 < drawerWidth;
          tmp4 = closure_7;
          str = "100%";
          if (!closure_7) {
            if (tmp3) {
              drawerWidth = value1;
            }
            str = drawerWidth;
          }
          size = {
            width: null,
            height: null,
            opacity: null,
            pointerEvents: null,
            paddingLeft: null,
            paddingRight: null,
          };
          size.width = str;
          tmp5 = closure_8;
          size.height = closure_8.get();
          tmp6 = closure_9;
          tmp7 = closure_10;
          tmp9 = closure_11;
          value2 = closure_10.get();
          size.opacity = closure_9(diff, value2, closure_11.get());
          tmp10 = closure_12;
          str2 = "none";
          if (closure_12(diff)) {
            str2 = "auto";
          }
          size.pointerEvents = str2;
          if (tmp3) {
            tmp11 = closure_13;
            left = closure_13.get();
          }
          size.paddingLeft = left + tmp14;
          num2 = 0;
          if (!tmp3) {
            num2 = rect.right;
          }
          size.paddingRight = num2 + tmp14;
          return size;
        }
      }
      return { opacity: 0, pointerEvents: "none" };
    }
  }
  const items17 = [tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58, tmp59];
  VoicePanelDockTsx13.__closure = items17;
  VoicePanelDockTsx13.__workletHash = 7399426325973;
  VoicePanelDockTsx13.__initData = tmp45;
  const animatedStyle1 = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(VoicePanelDockTsx13);
  const tmp5Result23 = require("../../../../../_runtime/metro/01659__.js");
  ({ dockRef, handleDockLayout, measureGlowOffset } = useMeasureDockGlowOffsetDefault());
  const tmp61 = useMeasureDockGlowOffsetDefault();
  const animatedRef = require("../../../../../_runtime/metro/01659__.js").useAnimatedRef();
  const tmp5Result24 = require("../../../../../_runtime/metro/01659__.js");
  const tmp5Result25 = require("KeyboardChatScrollView");
  const tmp5Result26 = require("PlatformUtils");
  const isIOSResult = require("PlatformUtils").isIOS();
  const items18 = [
    closure_25,
    tmp5Result25.useReanimatedKeyboardAnimation().height,
    isIOSResult,
    require("useWindowDimensionsSharedValue").getWindowDimensionsWorklet,
    require("../../../../../_runtime/metro/01659__.js").measure,
    animatedRef,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  [tmp64, tmp65, tmp66, tmp67, tmp68, tmp69] = items18;
  class VoicePanelDockTsx1 {
    constructor() {
      tmp = -closure_0.get();
      if (closure_1) {
        num = 0;
        if (tmp > 0) {
          tmp4 = closure_2;
          tmp6 = closure_3;
          tmp7 = closure_4;
          diff = closure_2({ ignoreKeyboard: true }).height - tmp;
          tmp8 = closure_3(closure_4);
          tmp9 = null;
          num2 = 0;
          if (null != tmp8) {
            num2 = 0;
            if (tmp8.height > 0) {
              num2 = (tmp8.pageY + tmp8.height - diff) / tmp8.height;
            }
          }
          tmp2 = globalThis;
          _Math = Math;
          _Math2 = Math;
          num3 = 1;
          diff1 = 1 - Math.min(Math.max(num2, 0), 1);
          obj = { opacity: null, pointerEvents: null };
          obj.opacity = diff1;
          str = "none";
          if (0 < diff1) {
            str = "box-none";
          }
          obj.pointerEvents = str;
          return obj;
        }
      }
      return { opacity: 1, pointerEvents: "box-none" };
    }
  }
  const items19 = [tmp65, tmp66, tmp67, tmp68, tmp69];
  VoicePanelDockTsx1.__closure = items19;
  VoicePanelDockTsx1.__workletHash = 17112345546547;
  VoicePanelDockTsx1.__initData = tmp64;
  const animatedStyle2 = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(VoicePanelDockTsx1);
  const tmp5Result27 = require("../../../../../_runtime/metro/01659__.js");
  const dockedSessionId = require("CallTransferDockedCall").useDockedSessionId(channelId);
  const obj3 = { gesture: memo, children: null };
  const obj4 = { ref: dockRef, style: null, onLayout: handleDockLayout, children: null };
  const items20 = [tmp.dock, animatedStyle1];
  obj4.style = items20;
  const obj5 = {
    style: null,
    onPressIn: callback2,
    onPressOut: callback3,
    onPress: callback1,
    onExpand: callback,
    onContextMenuOpen: callback4,
  };
  const items21 = [tmp.pressTarget, { bottom }];
  obj5.style = items21;
  const items22 = [closure_19(DockPressTargetGuard, obj5), ,];
  const obj6 = { style: null, pointerEvents: "none" };
  const items23 = [tmp.dragHandle, animatedStyle];
  obj6.style = items23;
  items22[1] = closure_19(_modDef1659.View, obj6);
  const obj7 = { ref: animatedRef, style: null, children: null };
  const items24 = [tmp.row, animatedStyle2];
  obj7.style = items24;
  const tmp5Result28 = require("CallTransferDockedCall");
  const items25 = [
    closure_19(c5, {
      style: tmp.identity,
      pointerEvents: "none",
      children: closure_19(VoicePanelDockStatusDisplayDefault, {}),
    }),
  ];
  if (null != dockedSessionId) {
    const obj9 = { children: null };
    const obj10 = { channelId, sessionId: dockedSessionId, onExpand: callback, onContextMenuOpen: callback4 };
    const items26 = [closure_19(tmp5(18775).CallTransferRemoteControls, obj10)];
    const obj11 = { channelId, sessionId: dockedSessionId };
    items26[1] = closure_19(tmp5(18756).CallTransferButton, obj11);
    obj9.children = items26;
    let tmp72Result = closure_21(closure_20, obj9);
  } else {
    const obj12 = { measureGlowOffset };
    tmp72Result = closure_19(tmp2(18799), obj12);
  }
  items25[1] = tmp72Result;
  obj7.children = items25;
  items22[2] = closure_21(_modDef1659.View, obj7);
  obj4.children = items22;
  obj3.children = closure_21(_modDef1659.View, obj4);
  return closure_19(require("LegacyBaseButton").GestureDetector, obj3);
});
