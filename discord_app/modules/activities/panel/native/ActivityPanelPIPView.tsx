// discord_app/modules/activities/panel/native/ActivityPanelPIPView.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _modDef1661 from "../../../../../_runtime/metro/01661__.js";
import updateSharedValueIfChangedDefault from "../../../reanimated/utils/updateSharedValueIfChanged.native.tsx";
import EmbeddedActivityViewDefault from "../../native/EmbeddedActivityView.tsx";
import ActivityPanelStateContextDefault from "ActivityPanelStateContext.tsx";
import useMorphablePanelGestureDefault from "../../../panels/morphable/native/useMorphablePanelGesture.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import SafeAreaDisabledStore from "../../../panels/morphable/native/SafeAreaDisabledStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import EmbeddedActivitiesStore from "../../EmbeddedActivitiesStore.tsx";

require = fn;
class BaseActivityPanelPIPView {
  constructor(arg0) {
    ({ transitionState, hasActivity, context } = global);
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    height = undefined;
    ({ children, transitionCleanUp, pipOrientationLockState } = global);
    tmp = closure_20();
    tmp2 = closure_0;
    tmp3 = closure_2;
    obj = closure_0(closure_2[16]);
    items = [];
    items[0] = closure_5;
    tmp5 = closure_1;
    stateFromStores = obj.useStateFromStores(items, () => safeArea.useReducedMotion);
    tmp6 = closure_1(closure_2[17])();
    obj2 = height;
    tmp7 = closure_1(closure_2[15])();
    context1 = height.useContext(context);
    wrapperOffset = context1.wrapperOffset;
    closure_0 = wrapperOffset;
    setMode = context1.setMode;
    closure_1 = setMode;
    ({ pipState, pipAvoidanceSpecs, wrapperDimensions } = context1);
    obj3 = closure_0(closure_2[18]);
    lockedWebView = obj3.useLockedWebView({ transitionState, hasActivity, context });
    renderWebView = lockedWebView.renderWebView;
    items1 = [];
    items1[0] = wrapperOffset;
    effect = height.useEffect(() => {
      updateSharedValueIfChangedDefault(c0, { gestureActive: false });
    }, items1);
    size = closure_9;
    tmp11 = closure_6((shouldDisableSafeAreas) => shouldDisableSafeAreas.shouldDisableSafeAreas());
    ({ height, width } = closure_9);
    obj4 = closure_0(closure_2[21]);
    items2 = [, , , , , , , , , , , , , , , , , , , , , ,];
    items2[0] = closure_22;
    items2[1] = pipState;
    items2[2] = closure_0(closure_2[22]).getClampedPIPPosition;
    items2[3] = width;
    items2[4] = height;
    items2[5] = tmp6;
    items2[6] = tmp7;
    items2[7] = pipAvoidanceSpecs;
    items2[8] = wrapperOffset;
    items2[9] = tmp11;
    items2[10] = lockedWebView.shown;
    items2[11] = stateFromStores;
    items2[12] = closure_16;
    items2[13] = closure_21;
    items2[14] = transitionState;
    items2[15] = closure_0(closure_2[20]).TransitionStates.YEETED;
    items2[16] = closure_0(closure_2[23]).scheduleOnRN;
    items2[17] = transitionCleanUp;
    items2[18] = closure_0(closure_2[24]).withTiming;
    items2[19] = closure_19;
    items2[20] = closure_0(closure_2[25]).withSpring;
    items2[21] = closure_11;
    items2[22] = closure_12;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    height = undefined;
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
    closure_20 = undefined;
    closure_21 = undefined;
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
      tmp33,
      tmp34,
    ] = items2;
    class ActivityPanelPIPViewTsx2 {
      constructor() {
        point = closure_0.get();
        x = point.x;
        size = {
          pipX: x,
          pipY: point.y,
          width: closure_2,
          height,
          windowDimensions: closure_4,
          safeArea: closure_5,
          bottomAvoidanceRegion: closure_6.get().bottom,
          topAvoidanceRegion: closure_6.get().top,
          positionOffset: null,
          disableHorizontalSafeAreas: null,
        };
        sum1 = closure_5;
        tmp = closure_1;
        tmp2 = closure_2;
        tmp3 = closure_4;
        obj2 = closure_7;
        value = undefined;
        if (closure_7.get().gestureActive) {
          value = obj2.get();
        }
        size.positionOffset = value;
        size.disableHorizontalSafeAreas = closure_8;
        point2 = tmp(size);
        x2 = point2.x;
        obj3 = closure_9;
        tmp6 = closure_9.get() || closure_10;
        if (tmp6) {
          tmp13 = closure_12;
          items = [, , , ,];
          items[0] = closure_12;
          tmp14 = closure_13;
          items[1] = closure_13;
          tmp15 = closure_14;
          items[2] = closure_14;
          tmp16 = closure_15;
          items[3] = closure_15;
          tmp17 = closure_16;
          items[4] = closure_16;
          tmp18 = items;
          [tmp19, tmp20, tmp21, tmp22, tmp23] = items;
          transitionComplete = function transitionComplete() {
            let flag = arg0;
            if (arg0 === undefined) {
              flag = false;
            }
            if (flag) {
              flag = _undefined === closure_1_1;
            }
            if (flag) {
              width(height2);
            }
          };
          items1 = [, , ,];
          items1[0] = tmp20;
          items1[1] = tmp21;
          items1[2] = tmp22;
          items1[3] = tmp23;
          transitionComplete.__closure = items1;
          num3 = 14647858265868;
          transitionComplete.__workletHash = 14647858265868;
          transitionComplete.__initData = tmp19;
          num4 = 1;
          num5 = 1;
          tmp24 = closure_10;
          if (closure_10) {
            tmp25 = closure_17;
            num6 = 0;
            if (obj3.get()) {
              num6 = 1;
            }
            tmp26 = closure_18;
            str = "animate-always";
            tmp27 = num6;
            tmp28 = transitionComplete;
            num5 = tmp25(num6, closure_18, "animate-always", transitionComplete);
          }
          obj1 = { opacity: null, transform: null };
          obj1.opacity = num5;
          tmp29 = closure_19;
          obj7 = { translateY: null };
          str2 = "animate-always";
          obj7.translateY = tmp29(point2.y, obj2.get().gestureActive ? closure_20 : closure_21, "animate-always");
          items2 = [,];
          items2[0] = obj7;
          tmp30 = obj2.get().gestureActive ? closure_20 : closure_21;
          tmp31 = undefined;
          if (!tmp24) {
            tmp31 = transitionComplete;
          }
          obj8 = { translateX: null };
          tmp32 = x2;
          tmp33 = tmp30;
          str3 = "animate-always";
          tmp34 = tmp31;
          obj8.translateX = tmp29(x2, tmp30, "animate-always", tmp31);
          items2[1] = obj8;
          obj1.transform = items2;
          return obj1;
        } else {
          num = 0.5;
          if (x >= 0.5) {
            tmp7 = globalThis;
            _Math = Math;
            tmp8 = closure_11;
            sum = tmp3.width + Math.max(sum1.right, closure_11);
            tmp12 = sum;
          } else {
            num2 = 0;
          }
          tmp10 = globalThis;
          _Math2 = Math;
          tmp11 = closure_11;
          sum1 = tmp2 + Math.max(sum1.right, closure_11);
          sum = -sum1;
        }
        return;
      }
    }
    items3 = [, , , , , , , , , , , , , , , , , , , , ,];
    items3[0] = tmp13;
    items3[1] = tmp14;
    items3[2] = tmp15;
    items3[3] = tmp16;
    items3[4] = tmp17;
    items3[5] = tmp18;
    items3[6] = tmp19;
    items3[7] = tmp20;
    items3[8] = tmp21;
    items3[9] = tmp22;
    items3[10] = tmp23;
    items3[11] = tmp24;
    items3[12] = tmp25;
    items3[13] = tmp26;
    items3[14] = tmp27;
    items3[15] = tmp28;
    items3[16] = tmp29;
    items3[17] = tmp30;
    items3[18] = tmp31;
    items3[19] = tmp32;
    items3[20] = tmp33;
    items3[21] = tmp34;
    ActivityPanelPIPViewTsx2.__closure = items3;
    ActivityPanelPIPViewTsx2.__workletHash = 15764555021654;
    ActivityPanelPIPViewTsx2.__initData = tmp12;
    animatedStyle = obj4.useAnimatedStyle(ActivityPanelPIPViewTsx2);
    obj1 = {
      pipWidth: size.width,
      pipHeight: size.height,
      pipOrientationLockState,
      isLandscape: wrapperDimensions.isLandscape,
    };
    size2 = tmp5(tmp3[26])(obj1);
    width2 = size2.width;
    closure_2 = width2;
    height2 = size2.height;
    height = height2;
    items4 = [,];
    items4[0] = width2;
    items4[1] = height2;
    PANEL = closure_10.PANEL;
    items5 = [, , ,];
    items5[0] = closure_23;
    memo = obj2.useMemo(() => {
      const size = { width, height: height2, pointerEvents: "none" };
      return size;
    }, items4);
    items5[1] = tmp2(tmp3[23]).scheduleOnRN;
    items5[2] = setMode;
    items5[3] = PANEL;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    [tmp37, tmp38, tmp39, tmp40] = items5;
    class ActivityPanelPIPViewTsx3 {
      constructor() {
        tmp = closure_0(closure_1, closure_2);
        return;
      }
    }
    items6 = [, ,];
    items6[0] = tmp38;
    items6[1] = tmp39;
    items6[2] = tmp40;
    ActivityPanelPIPViewTsx3.__closure = items6;
    ActivityPanelPIPViewTsx3.__workletHash = 3126448992930;
    ActivityPanelPIPViewTsx3.__initData = tmp37;
    items7 = [,];
    items7[0] = setMode;
    items7[1] = PANEL;
    callback = obj2.useCallback(ActivityPanelPIPViewTsx3, items7);
    obj12 = {
      panGestureEnabled: true,
      onTapGestureStart: callback,
      mode: null,
      pipState: null,
      wrapperOffset: null,
      disableHorizontalSafeAreas: false,
    };
    tmp5Result = tmp5(tmp3[27]);
    obj12.mode = tmp2(tmp3[27]).MorphablePanelModes.PIP;
    obj12.pipState = pipState;
    obj12.wrapperOffset = wrapperOffset;
    items8 = [];
    items8[0] = setMode;
    tmp42Result = tmp5Result(obj12);
    tmp45 = closure_18;
    memo1 = obj2.useMemo(() => {
      const obj = {
        accessible: true,
        accessibilityLabel: null,
        accessibilityRole: "button",
        accessibilityActions: null,
        onAccessibilityAction: null,
      };
      const intl = util.intl;
      obj.accessibilityLabel = intl.string(util.t["3ejJer"]);
      items = [{ name: "activate" }];
      obj.accessibilityActions = items;
      obj.onAccessibilityAction = function onAccessibilityAction() {
        _undefined(constants.PANEL);
      };
      return obj;
    }, items8);
    obj13 = { theme: closure_15.DARK, children: null };
    obj14 = { style: null };
    items9 = [,];
    items9[0] = tmp.wrapper;
    items9[1] = animatedStyle;
    obj14.style = items9;
    merged = Object.assign(memo1);
    obj15 = { gesture: tmp42Result, children: null };
    tmp47 = closure_4;
    obj16 = { style: tmp.mask, children: null };
    tmp48 = !renderWebView;
    if (renderWebView) {
      tmp48 = !hasActivity;
    }
    tmp45Result = !tmp48;
    if (!tmp48) {
      obj17 = { style: null, children: null };
      obj17.style = memo;
      obj17.children = children;
      tmp45Result = tmp45(tmp47, obj17);
    }
    obj16.children = tmp45Result;
    obj15.children = tmp45(tmp47, obj16);
    obj14.children = tmp45(tmp2(tmp3[29]).GestureDetector, obj15);
    obj13.children = tmp45(tmp5(tmp3[21]).View, obj14);
    return tmp45(tmp2(tmp3[20]).ThemeContextProvider, obj13);
  }
}
const View = fn(17).View;
const ActivityPanelConstants = fn(5483);
const ACTIVITY_PIP_SIZE = ActivityPanelConstants.ACTIVITY_PIP_SIZE;
({
  ActivityPanelModes: closure_10,
  ACTIVITY_LAYOUT_PHYSICS_GESTURE: closure_11,
  ACTIVITY_LAYOUT_PHYSICS_DEFAULT: closure_12,
  LANDSCAPE_IFRAME_HORIZONTAL_MARGIN: map1,
} = ActivityPanelConstants);
let closure_14 = fn(20129).DEFAULT_PORTRAIT_LETTERBOX_CONFIG;
let ThemeTypes = fn(1071).ThemeTypes;
const PIP_WINDOW_OFFSET = fn(11955).PIP_WINDOW_OFFSET;
const ActivityLayoutMode = fn(11035).ActivityLayoutMode;
let jsx = fn(21).jsx;
let closure_19 = { duration: 300 };
const native = fn(1189);
const boxShadowStyle = native.generateBoxShadowStyle(fn(1189).EXPERIMENTAL_HIGH_ELEVATION_SHADOW_PARAMS);
const createStyles = fn(5299);
let obj = { wrapper: null, mask: null };
let merged = Object.assign(ACTIVITY_PIP_SIZE);
const merged1 = Object.assign(boxShadowStyle);
obj.wrapper = { borderRadius: nativeDefault.radii.lg };
let obj4 = { borderRadius: nativeDefault.radii.lg };
const merged2 = Object.assign(ACTIVITY_PIP_SIZE);
obj.mask = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
  borderRadius: nativeDefault.radii.lg,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
};
const nativeID = createStyles.createStyles(obj);
let closure_21 = {
  code: "(function transitionComplete_ActivityPanelPIPViewTsx1(finished=false){let[transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]=this.__closure;if(finished&&transitionState===workletTransitionStatesYeeted){scheduleOnRN(transitionCleanUp);}})",
};
let closure_22 = {
  code: "(function ActivityPanelPIPViewTsx2(){let[pipState,getClampedPIPPosition,workletActivityPipSizeWidth,workletActivityPipSizeHeight,windowDimensions,safeArea,pipAvoidanceSpecs,wrapperOffset,disableHorizontalSafeAreas,shown,reduceMotion,PIP_WINDOW_OFFSET,_worklet_14647858265868_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp,withTiming,REDUCED_MOTION_TIMING,withSpring,ACTIVITY_LAYOUT_PHYSICS_GESTURE,ACTIVITY_LAYOUT_PHYSICS_DEFAULT]=this.__closure;const{x:pipX,y:pipY}=pipState.get();let{x:x,y:y}=getClampedPIPPosition({pipX:pipX,pipY:pipY,width:workletActivityPipSizeWidth,height:workletActivityPipSizeHeight,windowDimensions:windowDimensions,safeArea:safeArea,bottomAvoidanceRegion:pipAvoidanceSpecs.get().bottom,topAvoidanceRegion:pipAvoidanceSpecs.get().top,positionOffset:wrapperOffset.get().gestureActive?wrapperOffset.get():undefined,disableHorizontalSafeAreas:disableHorizontalSafeAreas});if(!shown.get()&&!reduceMotion){if(pipX<0.5&&pipX>=0){x=-(workletActivityPipSizeWidth+Math.max(safeArea.right,PIP_WINDOW_OFFSET));}else{x=windowDimensions.width+Math.max(safeArea.right,PIP_WINDOW_OFFSET);}}const transitionComplete=function transitionComplete_ActivityPanelPIPViewTsx1Factory([_worklet_14647858265868_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]){const transitionComplete=function(finished=false){if(finished&&transitionState===workletTransitionStatesYeeted){scheduleOnRN(transitionCleanUp);}};transitionComplete.__closure=[transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp];transitionComplete.__workletHash=14647858265868;transitionComplete.__initData=_worklet_14647858265868_init_data;return transitionComplete;}([_worklet_14647858265868_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]);return{opacity:reduceMotion?withTiming(shown.get()?1:0,REDUCED_MOTION_TIMING,'animate-always',transitionComplete):1,transform:[{translateY:withSpring(y,wrapperOffset.get().gestureActive?ACTIVITY_LAYOUT_PHYSICS_GESTURE:ACTIVITY_LAYOUT_PHYSICS_DEFAULT,'animate-always')},{translateX:withSpring(x,wrapperOffset.get().gestureActive?ACTIVITY_LAYOUT_PHYSICS_GESTURE:ACTIVITY_LAYOUT_PHYSICS_DEFAULT,'animate-always',!reduceMotion?transitionComplete:undefined)}]};})",
};
let closure_23 = {
  code: "(function ActivityPanelPIPViewTsx3(){let[scheduleOnRN,setMode,workletActivityPanelModesPanel]=this.__closure;scheduleOnRN(setMode,workletActivityPanelModesPanel);})",
};
let obj5 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
  borderRadius: nativeDefault.radii.lg,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
};
let size = fn(2);
const result = size.fileFinishedImporting("modules/activities/panel/native/ActivityPanelPIPView.tsx");

export default noop.memo(function ActivityPanelPIPView(transitionState) {
  transitionState = transitionState.transitionState;
  const transitionCleanUp = transitionState.transitionCleanUp;
  dependencyMap = undefined;
  activity = undefined;
  let stateFromStores;
  let stateFromStores1;
  let memo;
  items = [EmbeddedActivitiesStore];
  const stateFromStoresObject = transitionState(504).useStateFromStoresObject(items, () => {
    const connectedActivityLocation = disableHorizontalSafeAreas.getConnectedActivityLocation();
    const obj = {
      channelId: transitionState(_undefined[30]).getEmbeddedActivityLocationChannelId(connectedActivityLocation),
      activity: disableHorizontalSafeAreas.getSelfEmbeddedActivityForLocation(connectedActivityLocation),
    };
    return obj;
  });
  ({ channelId: c2, activity } = stateFromStoresObject);
  let applicationId;
  if (activity != null) {
    applicationId = activity.applicationId;
  }
  let obj = transitionState(504);
  const items1 = [EmbeddedActivitiesStore];
  stateFromStores = transitionState(504).useStateFromStores(items1, () => {
    let pipOrientationLockStateForApp;
    if (null != applicationId) {
      pipOrientationLockStateForApp = EmbeddedActivitiesStore.getPipOrientationLockStateForApp(tmp);
    }
    return pipOrientationLockStateForApp;
  });
  const tmpResult = transitionState(504);
  const items2 = [memo];
  stateFromStores1 = transitionState(504).useStateFromStores(items2, () => ChannelStore.getChannel(c2));
  const tmp8 = transitionCleanUp(1636)();
  closure_129_0 = tmp8;
  const items3 = [tmp8.right];
  memo = activity.useMemo(() => {
    let num;
    if (transitionState != null) {
      num = transitionState.right;
    }
    if (num == null) {
      num = 0;
    }
    const obj = { right: { disable: false, override: Math.max(state, num) } };
    return obj;
  }, items3);
  const items4 = [activity, stateFromStores1, memo, stateFromStores, transitionCleanUp, transitionState];
  return activity.useMemo(() => {
    const obj = {
      transitionState,
      transitionCleanUp,
      pipOrientationLockState: stateFromStores,
      hasActivity: null != activity,
      context: ActivityPanelStateContextDefault,
      children: jsx(EmbeddedActivityViewDefault, {
        channel: stateFromStores1,
        layoutMode: ActivityLayoutMode.PIP,
        portraitSafeAreasConfig,
        landscapeSafeAreasConfig: memo,
      }),
    };
    return (
      <BaseActivityPanelPIPView
        transitionState={transitionState}
        transitionCleanUp={transitionCleanUp}
        pipOrientationLockState={stateFromStores}
        hasActivity={null != activity}
        context={ActivityPanelStateContextDefault}
      >
        {jsx(EmbeddedActivityViewDefault, {
          channel: stateFromStores1,
          layoutMode: ActivityLayoutMode.PIP,
          portraitSafeAreasConfig,
          landscapeSafeAreasConfig: memo,
        })}
      </BaseActivityPanelPIPView>
    );
  }, items4);
});
export function useBaseActivityPanelPIPView() {
  const tmp = useSafeAreaInsetsDefault();
  closure_0 = tmp;
  const obj = { landscapeSafeAreasConfig: null };
  items = [tmp.right];
  obj.landscapeSafeAreasConfig = noop.useMemo(() => {
    let num;
    if (transitionState != null) {
      num = transitionState.right;
    }
    if (num == null) {
      num = 0;
    }
    const obj = { right: { disable: false, override: Math.max(state, num) } };
    return obj;
  }, items);
  return obj;
}
export { BaseActivityPanelPIPView };
