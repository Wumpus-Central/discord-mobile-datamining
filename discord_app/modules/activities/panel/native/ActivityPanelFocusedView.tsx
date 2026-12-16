// discord_app/modules/activities/panel/native/ActivityPanelFocusedView.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _modDef1660 from "../../../../../_runtime/metro/01660__.js";
import EmbeddedActivityViewDefault from "../../native/EmbeddedActivityView.tsx";
import useAnimatedKeyboardHeightDefault from "../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import ActivityPanelStateContextDefault from "ActivityPanelStateContext.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import EmbeddedActivitiesStore from "../../EmbeddedActivitiesStore.tsx";

const require = fn;
class BaseActivityPanelFocusedView {
  constructor(arg0) {
    ({ transitionState, updateActivityPanelModeToPIP } = global);
    closure_0 = updateActivityPanelModeToPIP;
    ({ hasActivity, context } = global);
    closure_1 = undefined;
    closure_2 = undefined;
    tmp = closure_0;
    tmp2 = closure_2;
    ({ children, header, transitionCleanUp } = global);
    obj = closure_0(closure_2[14]);
    items = [];
    items[0] = closure_5;
    stateFromStores = obj.useStateFromStores(items, () => _undefined4.useReducedMotion);
    tmp4 = closure_23();
    closure_1 = tmp4;
    tmp5 = closure_1;
    size = closure_1(closure_2[15])();
    obj2 = closure_3;
    tmp6 = closure_1(closure_2[13])();
    context1 = closure_3.useContext(context);
    ({ wrapperDimensions, wrapperOffset } = context1);
    obj3 = closure_0(closure_2[16]);
    lockedWebView = obj3.useLockedWebView({ transitionState, hasActivity, context });
    ({ shown, renderWebView } = lockedWebView);
    tmp9 = closure_1(closure_2[17])();
    height = size.height;
    obj4 = closure_0(closure_2[19]);
    items1 = [, , , , , , , , , , , , , , , , , , , ,];
    items1[0] = closure_25;
    items1[1] = wrapperDimensions.isWindowLandscape;
    items1[2] = closure_1(closure_2[12]).radii.lg;
    items1[3] = closure_15;
    items1[4] = tmp9;
    items1[5] = size.width;
    items1[6] = height;
    items1[7] = tmp6.top;
    items1[8] = shown;
    items1[9] = wrapperOffset;
    items1[10] = closure_24;
    items1[11] = transitionState;
    items1[12] = closure_0(closure_2[18]).TransitionStates.YEETED;
    tmp10 = closure_15;
    items1[13] = closure_0(closure_2[20]).scheduleOnRN;
    items1[14] = transitionCleanUp;
    items1[15] = stateFromStores;
    items1[16] = closure_0(closure_2[21]).withTiming;
    items1[17] = closure_19;
    items1[18] = closure_0(closure_2[22]).withSpring;
    items1[19] = closure_8;
    items1[20] = closure_9;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    closure_4 = undefined;
    closure_5 = undefined;
    closure_6 = undefined;
    closure_7 = undefined;
    closure_8 = undefined;
    closure_9 = undefined;
    closure_10 = undefined;
    closure_11 = undefined;
    closure_12 = undefined;
    closure_13 = undefined;
    closure_14 = undefined;
    closure_15 = undefined;
    closure_16 = undefined;
    closure_17 = undefined;
    closure_18 = undefined;
    closure_19 = undefined;
    [
      tmp12,
      tmp13,
      tmp14,
      tmp15,
      tmp16,
      tmp17,
      tmp18,
      tmp19,
      tmp20,
      tmp21,
      tmp22,
      tmp23,
      tmp24,
      tmp25,
      tmp26,
      tmp27,
      tmp28,
      tmp29,
      tmp30,
      tmp31,
      tmp32,
    ] = items1;
    class ActivityPanelFocusedViewTsx2 {
      constructor() {
        tmp = closure_0;
        num = 0;
        if (!closure_0) {
          num = closure_1;
        }
        num2 = 0;
        if (closure_2) {
          tmp2 = closure_3;
          num2 = closure_3.get();
        }
        tmp3 = closure_5;
        num3 = 0;
        diff = closure_5 - num2;
        if (!tmp) {
          num3 = closure_6;
        }
        obj = closure_7;
        diff1 = diff - num3;
        y = tmp3;
        if (closure_7.get()) {
          tmp6 = closure_8;
          y = closure_8.get().y;
        }
        items = [, , , ,];
        items[0] = closure_9;
        items[1] = closure_10;
        items[2] = closure_11;
        items[3] = closure_12;
        items[4] = closure_13;
        [tmp9, tmp10, tmp11, tmp12, tmp13] = items;
        transitionComplete = function transitionComplete() {
          let flag = arg0;
          if (arg0 === undefined) {
            flag = false;
          }
          if (flag) {
            flag = _undefined === _undefined2;
          }
          if (flag) {
            width(_undefined3);
          }
        };
        items1 = [, , ,];
        items1[0] = tmp10;
        items1[1] = tmp11;
        items1[2] = tmp12;
        items1[3] = tmp13;
        transitionComplete.__closure = items1;
        transitionComplete.__workletHash = 1415917562056;
        transitionComplete.__initData = tmp9;
        tmp14 = closure_14;
        num4 = 0;
        tmp7 = closure_10;
        tmp8 = closure_11;
        if (closure_14) {
          num4 = 0;
          if (obj.get()) {
            tmp15 = closure_8;
            num5 = 1;
            num4 = 1 - closure_8.get().y / tmp3;
          }
        }
        num6 = 1;
        if (tmp14) {
          tmp17 = closure_16;
          tmp16 = closure_15;
          str = "animate-always";
          str2 = "animate-always";
          if (obj.get()) {
            tmp18 = closure_8;
            str2 = "animate-always";
            if (closure_8.get().gestureActive) {
              str2 = "animate-never";
            }
          }
          tmp19 = num4;
          tmp20 = tmp17;
          tmp21 = str2;
          tmp22 = transitionComplete;
          num6 = tmp16(num4, tmp17, str2, transitionComplete);
        }
        size = {
          opacity: num6,
          transform: null,
          top: null,
          width: null,
          height: null,
          borderTopStartRadius: null,
          borderTopEndRadius: null,
        };
        if (tmp14) {
          obj1 = { translateY: null };
          obj1.translateY = 0;
          items2 = [];
          items2[0] = obj1;
          size.transform = items2;
          num7 = 0;
          if (!tmp) {
            num7 = closure_6;
          }
          size.top = num7;
          tmp30 = closure_4;
          size.width = closure_4;
          size.height = diff1;
          size.borderTopStartRadius = num;
          size.borderTopEndRadius = num;
          return size;
        } else {
          tmp24 = closure_8;
          tmp23 = closure_17;
          if (!closure_8.get().gestureActive) {
            tmp25 = closure_19;
            str3 = "animate-always";
            tmp26 = y;
            tmp27 = tmp25;
            tmp28 = transitionComplete;
            tmp23Result = tmp23(y, tmp25, "animate-always", transitionComplete);
          }
          tmp25 = closure_18;
        }
        return;
      }
    }
    items2 = [, , , , , , , , , , , , , , , , , , ,];
    items2[0] = tmp13;
    items2[1] = tmp14;
    items2[2] = tmp15;
    items2[3] = tmp16;
    items2[4] = tmp17;
    items2[5] = tmp18;
    items2[6] = tmp19;
    items2[7] = tmp20;
    items2[8] = tmp21;
    items2[9] = tmp22;
    items2[10] = tmp23;
    items2[11] = tmp24;
    items2[12] = tmp25;
    items2[13] = tmp26;
    items2[14] = tmp27;
    items2[15] = tmp28;
    items2[16] = tmp29;
    items2[17] = tmp30;
    items2[18] = tmp31;
    items2[19] = tmp32;
    ActivityPanelFocusedViewTsx2.__closure = items2;
    ActivityPanelFocusedViewTsx2.__workletHash = 9189718446312;
    ActivityPanelFocusedViewTsx2.__initData = tmp12;
    tmp11 = closure_9;
    animatedStyle = obj4.useAnimatedStyle(ActivityPanelFocusedViewTsx2);
    closure_2 = animatedStyle;
    tmpResult = tmp(tmp2[19]);
    items3 = [, , , , ,];
    items3[0] = closure_26;
    items3[1] = wrapperOffset;
    items3[2] = shown;
    items3[3] = height;
    items3[4] = tmp(tmp2[22]).withSpring;
    items3[5] = tmp11;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    closure_4 = undefined;
    [tmp34, tmp35, tmp36, tmp37, tmp38, tmp39] = items3;
    class ActivityPanelFocusedViewTsx3 {
      constructor() {
        obj = closure_0;
        if (closure_0.get().gestureActive) {
          tmp2 = closure_2;
          num2 = 1;
          num = 1 - obj.get().y / closure_2;
        } else {
          tmp = closure_1;
          num = 0;
          if (closure_1.get()) {
            num = 1;
          }
        }
        obj1 = { opacity: closure_3(num, closure_4) };
        return obj1;
      }
    }
    items4 = [, , , ,];
    items4[0] = tmp35;
    items4[1] = tmp36;
    items4[2] = tmp37;
    items4[3] = tmp38;
    items4[4] = tmp39;
    ActivityPanelFocusedViewTsx3.__closure = items4;
    ActivityPanelFocusedViewTsx3.__workletHash = 8286558906885;
    ActivityPanelFocusedViewTsx3.__initData = tmp34;
    items5 = [,];
    items5[0] = animatedStyle;
    items5[1] = tmp4.wrapper;
    animatedStyle1 = tmpResult.useAnimatedStyle(ActivityPanelFocusedViewTsx3);
    memo = obj2.useMemo(() => {
      items = [_undefined2.wrapper, c2];
      return items;
    }, items5);
    ({ height: height2, width } = wrapperDimensions);
    tmpResult1 = tmp(tmp2[19]);
    items6 = [, , , ,];
    items6[0] = closure_27;
    items6[1] = tmp10;
    items6[2] = tmp9;
    items6[3] = width;
    items6[4] = height2;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    [tmp42, tmp43, tmp44, tmp45, tmp46] = items6;
    class ActivityPanelFocusedViewTsx4 {
      constructor() {
        num = 0;
        if (closure_0) {
          tmp = closure_1;
          num = closure_1.get();
        }
        size = { width: closure_2, height: closure_3 - num };
        return size;
      }
    }
    items7 = [, , ,];
    items7[0] = tmp43;
    items7[1] = tmp44;
    items7[2] = tmp45;
    items7[3] = tmp46;
    ActivityPanelFocusedViewTsx4.__closure = items7;
    ActivityPanelFocusedViewTsx4.__workletHash = 1337458784475;
    ActivityPanelFocusedViewTsx4.__initData = tmp42;
    items8 = [];
    items8[0] = updateActivityPanelModeToPIP;
    animatedStyle2 = tmpResult1.useAnimatedStyle(ActivityPanelFocusedViewTsx4);
    tmp49 = closure_18;
    callback = obj2.useCallback(() => {
      _undefined();
    }, items8);
    obj1 = { theme: closure_14.DARK, children: null };
    tmp50 = closure_17;
    obj12 = { style: null, pointerEvents: "none" };
    items9 = [,];
    items9[0] = tmp4.shade;
    items9[1] = animatedStyle1;
    obj12.style = items9;
    items10 = [,];
    items10[0] = closure_17(tmp5(tmp2[19]).View, obj12);
    obj13 = {
      style: memo,
      nativeID: "activity-panel-focused-view",
      accessibilityViewIsModal: true,
      onAccessibilityEscape: callback,
      experimental_accessibilityOrder: closure_22,
      children: null,
    };
    obj14 = { nativeID: c21, style: animatedStyle2, children: null };
    tmp51 = null;
    if (renderWebView) {
      tmp51 = null;
      if (hasActivity) {
        tmp51 = children;
      }
    }
    obj14.children = tmp51;
    items11 = [,];
    items11[0] = tmp50(tmp5(tmp2[19]).View, obj14);
    obj15 = { nativeID: c20, style: tmp4.headerLayer, pointerEvents: "box-none", children: header };
    items11[1] = tmp50(closure_4, obj15);
    obj13.children = items11;
    items10[1] = tmp49(tmp(tmp2[23]).AccessibilityViewAnimated, obj13);
    obj1.children = items10;
    return tmp49(tmp(tmp2[18]).ThemeContextProvider, obj1);
  }
}
get_ActivityIndicator = fn(17);
({ StyleSheet, View: closure_4 } = get_ActivityIndicator);
const ActivityPanelConstants = fn(5503);
({
  ACTIVITY_LAYOUT_PHYSICS_GESTURE: closure_8,
  ACTIVITY_LAYOUT_PHYSICS_DEFAULT: closure_9,
  ActivityPanelModes: closure_10,
} = ActivityPanelConstants);
const ActivityPanelNativeConstants = fn(20056);
({
  DEFAULT_PORTRAIT_SAFE_AREAS_CONFIG: closure_11,
  DEFAULT_PORTRAIT_LETTERBOX_CONFIG: closure_12,
  DEFAULT_LANDSCAPE_PILLERBOX_CONFIG: map1,
} = ActivityPanelNativeConstants);
let ThemeTypes = fn(1071).ThemeTypes;
const IS_IOS = fn(11769).IS_IOS;
const ActivityLayoutMode = fn(12412).ActivityLayoutMode;
const jsxProd = fn(21);
({ jsx: closure_17, jsxs: closure_18 } = jsxProd);
let closure_19 = { duration: 300 };
const nativeID = "activity-panel-focused-view-header";
const nativeID2 = "activity-panel-focused-view-activity";
let items = ["activity-panel-focused-view-header", "activity-panel-focused-view-activity"];
const createStyles = fn(5310);
let obj = {
  wrapper: {
    position: "absolute",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  },
  shade: null,
  headerLayer: null,
};
let obj4 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj4.backgroundColor = nativeDefault.colors.BLACK;
obj.shade = obj4;
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj.headerLayer = {};
let dependencyMap = createStyles.createStyles(obj);
let closure_24 = {
  code: "(function transitionComplete_ActivityPanelFocusedViewTsx1(finished=false){let[transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]=this.__closure;if(finished&&transitionState===workletTransitionStatesYeeted){scheduleOnRN(transitionCleanUp);}})",
};
let closure_25 = {
  code: "(function ActivityPanelFocusedViewTsx2(){let[workletWrapperDimensionsIsWindowLandscape,lg,IS_IOS,animatedKeyboardHeight,workletWindowDimensionsWidth,workletWindowDimensionsHeight,workletSafeAreaTop,shown,wrapperOffset,_worklet_1415917562056_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp,reduceMotion,withTiming,REDUCED_MOTION_TIMING,withSpring,ACTIVITY_LAYOUT_PHYSICS_GESTURE,ACTIVITY_LAYOUT_PHYSICS_DEFAULT]=this.__closure;const topBorderRadius=!workletWrapperDimensionsIsWindowLandscape?lg:0;const keyboardHeight=IS_IOS?animatedKeyboardHeight.get():0;const width=workletWindowDimensionsWidth;const height=workletWindowDimensionsHeight-keyboardHeight-(!workletWrapperDimensionsIsWindowLandscape?workletSafeAreaTop:0);const y=shown.get()?wrapperOffset.get().y:workletWindowDimensionsHeight;const transitionComplete=function transitionComplete_ActivityPanelFocusedViewTsx1Factory([_worklet_1415917562056_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]){const transitionComplete=function(finished=false){if(finished&&transitionState===workletTransitionStatesYeeted){scheduleOnRN(transitionCleanUp);}};transitionComplete.__closure=[transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp];transitionComplete.__workletHash=1415917562056;transitionComplete.__initData=_worklet_1415917562056_init_data;return transitionComplete;}([_worklet_1415917562056_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]);const targetOpacity=reduceMotion&&shown.get()?1-wrapperOffset.get().y/workletWindowDimensionsHeight:0;return{opacity:reduceMotion?withTiming(targetOpacity,REDUCED_MOTION_TIMING,shown.get()&&wrapperOffset.get().gestureActive?'animate-never':'animate-always',transitionComplete):1,transform:[{translateY:!reduceMotion?withSpring(y,wrapperOffset.get().gestureActive&&transitionState!==workletTransitionStatesYeeted?ACTIVITY_LAYOUT_PHYSICS_GESTURE:ACTIVITY_LAYOUT_PHYSICS_DEFAULT,'animate-always',transitionComplete):0}],top:!workletWrapperDimensionsIsWindowLandscape?workletSafeAreaTop:0,width:width,height:height,borderTopStartRadius:topBorderRadius,borderTopEndRadius:topBorderRadius};})",
};
let closure_26 = {
  code: "(function ActivityPanelFocusedViewTsx3(){let[wrapperOffset,shown,workletWindowDimensionsHeight,withSpring,ACTIVITY_LAYOUT_PHYSICS_DEFAULT]=this.__closure;const opacity=function(){if(!wrapperOffset.get().gestureActive){return shown.get()?1:0;}return 1-wrapperOffset.get().y/workletWindowDimensionsHeight;}();return{opacity:withSpring(opacity,ACTIVITY_LAYOUT_PHYSICS_DEFAULT)};})",
};
let closure_27 = {
  code: "(function ActivityPanelFocusedViewTsx4(){let[IS_IOS,animatedKeyboardHeight,workletWrapperDimensionsWidth,workletWrapperDimensionsHeight]=this.__closure;const keyboardHeight=IS_IOS?animatedKeyboardHeight.get():0;return{width:workletWrapperDimensionsWidth,height:workletWrapperDimensionsHeight-keyboardHeight};})",
};
let obj3 = {
  position: "absolute",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
};
let obj5 = {};
let size = fn(2);
let result = size.fileFinishedImporting("modules/activities/panel/native/ActivityPanelFocusedView.tsx");

export default noop.memo(function ActivityPanelFocusedView(transitionState) {
  transitionState = transitionState.transitionState;
  const transitionCleanUp = transitionState.transitionCleanUp;
  let channel;
  let portraitSafeAreasConfig;
  let memo;
  let memo1;
  let updateActivityPanelModeToPIP;
  items = [updateActivityPanelModeToPIP, memo1];
  const stateFromStoresObject = transitionState(channel[14]).useStateFromStoresObject(items, () => {
    const connectedActivityLocation = callback.getConnectedActivityLocation();
    const selfEmbeddedActivityForLocation = callback.getSelfEmbeddedActivityForLocation(connectedActivityLocation);
    const obj = transitionState(channel[24]);
    return {
      channel: memo1.getChannel(
        transitionState(channel[24]).getEmbeddedActivityLocationChannelId(connectedActivityLocation),
      ),
      hasActivity: null != selfEmbeddedActivityForLocation,
    };
  }, []);
  channel = stateFromStoresObject.channel;
  const hasActivity = stateFromStoresObject.hasActivity;
  closure_129_1 = undefined;
  let obj = transitionState(channel[14]);
  const tmp3 = transitionCleanUp(channel[13])();
  closure_129_0 = tmp3;
  const wrapperDimensions = hasActivity.useContext(transitionCleanUp(channel[25])).wrapperDimensions;
  const isLandscape = wrapperDimensions.isLandscape;
  let isWindowLandscape = !isLandscape;
  if (!isLandscape) {
    isWindowLandscape = wrapperDimensions.isWindowLandscape;
  }
  closure_129_1 = isWindowLandscape;
  const tmp5 = wrapperDimensions.isLandscape && !wrapperDimensions.isWindowLandscape ? closure_12 : closure_11;
  const items1 = [tmp3.right, isWindowLandscape];
  memo = obj2.useMemo(() => {
    if (transitionCleanUp) {
      let obj = state;
    } else {
      obj = { right: null };
      const obj2 = { disable: false, override: null };
      const _Math = Math;
      obj2.override = Math.max(64, transitionState.right);
      obj.right = obj2;
    }
    return obj;
  }, items1);
  portraitSafeAreasConfig = tmp5;
  memo1 = obj2.useMemo(() => closure_1_17(transitionCleanUp(channel[26]), {}), []);
  updateActivityPanelModeToPIP = obj2.useCallback(() => {
    const result = transitionState(channel[27]).updateActivityPanelMode(constants.PIP);
  }, []);
  const items2 = [
    transitionState,
    transitionCleanUp,
    updateActivityPanelModeToPIP,
    hasActivity,
    memo1,
    channel,
    tmp5,
    memo,
  ];
  return hasActivity.useMemo(() => {
    const obj = {
      transitionState,
      transitionCleanUp,
      updateActivityPanelModeToPIP,
      hasActivity,
      context: ActivityPanelStateContextDefault,
      header: memo1,
      children: closure_2_17(EmbeddedActivityViewDefault, {
        channel,
        layoutMode: ActivityLayoutMode.FOCUSED,
        portraitSafeAreasConfig,
        landscapeSafeAreasConfig: memo,
      }),
    };
    return closure_2_17(BaseActivityPanelFocusedView, obj);
  }, items2);
});
export function useBaseActivityPanelFocusedView(context) {
  let isWindowLandscape;
  const tmp = isWindowLandscape(1635)();
  closure_0 = tmp;
  const wrapperDimensions = noop.useContext(context.context).wrapperDimensions;
  const isLandscape = wrapperDimensions.isLandscape;
  isWindowLandscape = !isLandscape;
  if (!isLandscape) {
    isWindowLandscape = wrapperDimensions.isWindowLandscape;
  }
  const obj2 = {
    portraitSafeAreasConfig:
      wrapperDimensions.isLandscape && !wrapperDimensions.isWindowLandscape ? closure_12 : closure_11,
    landscapeSafeAreasConfig: null,
  };
  items = [tmp.right, isWindowLandscape];
  obj2.landscapeSafeAreasConfig = noop.useMemo(() => {
    if (transitionCleanUp) {
      let obj = state;
    } else {
      obj = { right: null };
      const obj2 = { disable: false, override: null };
      const _Math = Math;
      obj2.override = Math.max(64, transitionState.right);
      obj.right = obj2;
    }
    return obj;
  }, items);
  return obj2;
}
export { BaseActivityPanelFocusedView };
