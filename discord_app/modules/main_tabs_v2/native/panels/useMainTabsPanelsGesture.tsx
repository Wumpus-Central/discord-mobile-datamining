// discord_app/modules/main_tabs_v2/native/panels/useMainTabsPanelsGesture.tsx
import PlatformUtils2 from "../../../../utils/PlatformUtils.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _mod1715 from "../../../../../_runtime/metro/01715__.js";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import timingPresets from "../../../../design/animation/reanimated/timing/timingPresets.tsx";
import LegacyBaseButton from "../../../../../_runtime/07190_LegacyBaseButton.js";
import MainTabsNavigatorPanelContext from "MainTabsNavigatorPanelContext.tsx";
import useLaunchPadTypeDefault from "../../../launchpad/native/useLaunchPadType.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const LaunchPadGestureRefContextDefault = tmp(18862);
require = fn;
const LaunchPadTypes = fn(12546).LaunchPadTypes;
let PlatformUtils = fn(1383);
PlatformUtils = PlatformUtils.isAndroid();
const PanelsConfig = fn(18861);
let closure_6 = PlatformUtils
  ? PanelsConfig.ANDROID_PANELS_ANIMATION_CONFIG
  : PanelsConfig.DEFAULT_PANELS_ANIMATION_CONFIG;
let closure_7 = {
  code: "(function useMainTabsPanelsGestureTsx1(width){let[isDragging,translateX,IS_ANDROID,withTiming,timingInstant,isFoldChange,timingStandard]=this.__closure;if(isDragging.get())return;if(translateX.get()===0)return;if(IS_ANDROID){translateX.set(withTiming(width,timingInstant,'animate-always'));}else{translateX.set(isFoldChange?withTiming(width,timingStandard,'respect-motion-settings'):width);}})",
};
let closure_8 = {
  code: "(function handleAnimationFinish_useMainTabsPanelsGestureTsx2(finished){let[onVisibilityChange,scheduleOnRN,show]=this.__closure;if(!finished)return;if(onVisibilityChange!=null){scheduleOnRN(onVisibilityChange,show);}})",
};
let closure_9 = {
  code: "(function useMainTabsPanelsGestureTsx3(show,isFling,velocity,force){let[translateX,width,onVisibilityChange,scheduleOnRN,onPreMovement,workletPanelsConfigSwipeSidePanelOpen,workletPanelsConfigNonSwipeSidePanelOpen,workletPanelsConfigSwipeSidePanelClose,workletPanelsConfigNonSwipeSidePanelClose,_worklet_7013338449266_init_data,isTimingConfig,withTiming,withSpring]=this.__closure;if(!force&&translateX.get()!==0&&translateX.get()!==width){return false;}const targetTranslationX=show?0:width;if(translateX.get()===targetTranslationX){if(onVisibilityChange!=null){scheduleOnRN(onVisibilityChange,show);}return false;}if(onPreMovement!=null){scheduleOnRN(onPreMovement,show);}const animationConfig=show?isFling?workletPanelsConfigSwipeSidePanelOpen:workletPanelsConfigNonSwipeSidePanelOpen:isFling?workletPanelsConfigSwipeSidePanelClose:workletPanelsConfigNonSwipeSidePanelClose;const handleAnimationFinish=function handleAnimationFinish_useMainTabsPanelsGestureTsx2Factory([_worklet_7013338449266_init_data,onVisibilityChange,scheduleOnRN,show]){const handleAnimationFinish=function(finished){if(!finished)return;if(onVisibilityChange!=null){scheduleOnRN(onVisibilityChange,show);}};handleAnimationFinish.__closure=[onVisibilityChange,scheduleOnRN,show];handleAnimationFinish.__workletHash=7013338449266;handleAnimationFinish.__initData=_worklet_7013338449266_init_data;return handleAnimationFinish;}([_worklet_7013338449266_init_data,onVisibilityChange,scheduleOnRN,show]);translateX.set(isTimingConfig(animationConfig)?withTiming(targetTranslationX,animationConfig,'respect-motion-settings',handleAnimationFinish):withSpring(targetTranslationX,{...animationConfig,velocity:velocity},'respect-motion-settings',handleAnimationFinish));return true;})",
};
let closure_10 = {
  code: "(function useMainTabsPanelsGestureTsx4(){let[disallowGesture]=this.__closure;return disallowGesture.get();})",
};
let closure_11 = {
  code: "(function useMainTabsPanelsGestureTsx5(currentDisallow,previousDisallow){let[didJustAllowGesture]=this.__closure;if(currentDisallow===previousDisallow)return;if(currentDisallow)return;didJustAllowGesture.set(true);})",
};
let closure_12 = {
  code: "(function useMainTabsPanelsGestureTsx6(event,manager){let[edgeSwipeOnly,translateX,EDGE_SWIPE_WIDTH,fullSwipeZoneY,closedTrailingEdgeOnly,width,isClosedPanelSwipeTouchStart,closedFullSwipeZoneY,startPosition]=this.__closure;var _closedFullSwipeZoneY;const touch=event.allTouches[0];if(touch==null)return;if(edgeSwipeOnly.get()&&translateX.get()===0&&touch.x>EDGE_SWIPE_WIDTH){const zone=fullSwipeZoneY.get();const inFullSwipeZone=zone!=null&&touch.y>=zone.minY&&touch.y<=zone.maxY;if(!inFullSwipeZone){manager.fail();return;}}if(closedTrailingEdgeOnly&&translateX.get()>=width&&!isClosedPanelSwipeTouchStart(touch.x,touch.y,width,(_closedFullSwipeZoneY=closedFullSwipeZoneY)===null||_closedFullSwipeZoneY===void 0?void 0:_closedFullSwipeZoneY.get())){manager.fail();return;}startPosition.set({x:touch.x,y:touch.y});})",
};
let closure_13 = {
  code: "(function useMainTabsPanelsGestureTsx7(event,manager){let[workletStateBegan,startPosition,GESTURE_MIN_DISTANCE,disallowGesture,translateX,cancelOnSwipeRightFromStart,width,launchPadType,workletLaunchPadTypesGestureEdge,workletLaunchPadTypesGestureFull,windowWidth,LAUNCHPAD_GESTURE_INSET]=this.__closure;if(event.state!==workletStateBegan)return;const touch=event.allTouches[0];if(touch==null)return;const xDiff=touch.x-startPosition.get().x;const xDiffAbs=Math.abs(xDiff);if(xDiffAbs<=GESTURE_MIN_DISTANCE)return;if(disallowGesture.get()){return;}const yDiffAbs=Math.abs(touch.y-startPosition.get().y);if(xDiffAbs<=yDiffAbs||xDiffAbs*xDiffAbs+yDiffAbs*yDiffAbs<GESTURE_MIN_DISTANCE*GESTURE_MIN_DISTANCE){return;}if(xDiff<=0){if(translateX.get()===0){manager.fail();return;}}else{if(cancelOnSwipeRightFromStart===true&&translateX.get()>=width){manager.fail();return;}}const isGestureBasedLaunchPad=launchPadType===workletLaunchPadTypesGestureEdge||launchPadType===workletLaunchPadTypesGestureFull;if(isGestureBasedLaunchPad&&xDiff<0){const launchpadGestureEdge=windowWidth-LAUNCHPAD_GESTURE_INSET;if(launchPadType===workletLaunchPadTypesGestureFull&&startPosition.get().x<launchpadGestureEdge||launchPadType===workletLaunchPadTypesGestureEdge&&startPosition.get().x>=launchpadGestureEdge){manager.fail();return;}}manager.activate();})",
};
let closure_14 = {
  code: "(function useMainTabsPanelsGestureTsx8(){let[isDragging,scheduleOnRN,setIsDraggingRef,onDragStart]=this.__closure;isDragging.set(true);scheduleOnRN(setIsDraggingRef,true);if(onDragStart!=null){scheduleOnRN(onDragStart);}})",
};
let closure_15 = {
  code: "(function useMainTabsPanelsGestureTsx9(e){let[disallowGesture,translateX,width,didJustAllowGesture]=this.__closure;if(disallowGesture.get()){const currentTranslateX=translateX.get();if(currentTranslateX===0||currentTranslateX===width){return;}translateX.set(0);return;}translateX.set(Math.max(0,Math.min(width,translateX.get()+e.changeX)));didJustAllowGesture.set(false);})",
};
let closure_16 = {
  code: "(function useMainTabsPanelsGestureTsx10(e){let[isDragging,disallowGesture,translateX,width,withTiming,timingStandard,didJustAllowGesture,scheduleOnRN,setIsDraggingRef,workletPanelsConfigMinFlingVelocityX,movePanel]=this.__closure;try{if(isDragging.get()&&disallowGesture.get()){const currentTranslateX=translateX.get();if(currentTranslateX!==0&&currentTranslateX!==width){translateX.set(withTiming(0,timingStandard,'respect-motion-settings'));}return;}if(!isDragging.get()||disallowGesture.get()||didJustAllowGesture.get()){return;}}finally{isDragging.set(false);didJustAllowGesture.set(false);scheduleOnRN(setIsDraggingRef,false);}if(Math.abs(e.velocityX)>workletPanelsConfigMinFlingVelocityX){movePanel(e.velocityX<0,true,e.velocityX,true);}else{movePanel(translateX.get()<width/2,false,e.velocityX,true);}})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/useMainTabsPanelsGesture.tsx");

export default function useMainTabsPanelsGesture(canDrag) {
  canDrag = canDrag.canDrag;
  _require = canDrag;
  ({ onVisibilityChange, onDragStart } = canDrag);
  importDefault = onDragStart;
  ({ onPreMovement, openWidth, foldSeam } = canDrag);
  if (foldSeam === undefined) {
    foldSeam = null;
  }
  dependencyMap = foldSeam;
  const cancelOnSwipeRightFromStart = canDrag.cancelOnSwipeRightFromStart;
  noop = cancelOnSwipeRightFromStart;
  let flag = canDrag.closedTrailingEdgeOnly;
  if (flag === undefined) {
    flag = false;
  }
  c4 = flag;
  const closedFullSwipeZoneY = canDrag.closedFullSwipeZoneY;
  c5 = closedFullSwipeZoneY;
  ({ openAnimationConfig, closeAnimationConfig } = canDrag);
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  c12 = undefined;
  let callback;
  let sharedValue2;
  let sharedValue3;
  let sharedValue4;
  let ref;
  let callback1;
  let sharedValue5;
  let sharedValue6;
  let context;
  let memo;
  const tmp3 = useLaunchPadTypeDefault();
  c6 = tmp3;
  const tmp4 = useSafeAreaInsetsDefault();
  c7 = tmp4;
  const width = useWindowDimensionsDefault().width;
  c8 = width;
  if (openWidth == null) {
    openWidth = width;
  }
  c9 = openWidth;
  let num = 0;
  if (!canDrag.startShown) {
    num = openWidth;
  }
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(num);
  c10 = sharedValue;
  const obj = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(false);
  c11 = sharedValue1;
  ref = noop.useRef(false);
  c12 = ref;
  items = [ref];
  callback = noop.useCallback((current) => {
    c12.current = current;
  }, items);
  const tmp5Result = require("../../../../../_runtime/metro/01662__.js");
  sharedValue2 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(false);
  const tmp5Result7 = require("../../../../../_runtime/metro/01662__.js");
  sharedValue3 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(false);
  const tmp5Result8 = require("../../../../../_runtime/metro/01662__.js");
  sharedValue4 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(null);
  ref = noop.useRef(foldSeam);
  let items1 = [foldSeam, sharedValue1, sharedValue, openWidth];
  const effect = noop.useEffect(() => {
    ref.current = current;
    items = [
      closure_7,
      c11,
      c10,
      PlatformUtils,
      timing_timing.withTiming,
      timingPresets.timingInstant,
      ref.current !== current,
      timingPresets.timingStandard,
    ];
    c0 = undefined;
    c1 = undefined;
    current = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    [tmp, tmp2, tmp3, tmp4, tmp5, tmp6, tmp7, tmp8] = items;
    function useMainTabsPanelsGestureTsx1(arg0) {
      if (!_undefined.get()) {
        if (0 !== _undefined2.get()) {
          if (c2) {
            const result = set(_undefined3(arg0, c4, "animate-always"));
          } else {
            let tmp5 = arg0;
            if (c5) {
              tmp5 = _undefined3(arg0, c6, "respect-motion-settings");
            }
            const result1 = set(tmp5);
          }
        }
      }
    }
    const items1 = [tmp2, tmp3, tmp4, tmp5, tmp6, tmp7, tmp8];
    useMainTabsPanelsGestureTsx1.__closure = items1;
    useMainTabsPanelsGestureTsx1.__workletHash = 6120850630646;
    useMainTabsPanelsGestureTsx1.__initData = tmp;
    _mod1715.scheduleOnUI(useMainTabsPanelsGestureTsx1, c9);
  }, items1);
  let nonSwipeSidePanelClose = closeAnimationConfig;
  if (closeAnimationConfig == null) {
    nonSwipeSidePanelClose = c6.nonSwipeSidePanelClose;
  }
  let nonSwipeSidePanelOpen = openAnimationConfig;
  if (openAnimationConfig == null) {
    nonSwipeSidePanelOpen = c6.nonSwipeSidePanelOpen;
  }
  if (closeAnimationConfig == null) {
    closeAnimationConfig = c6.swipeSidePanelClose;
  }
  if (openAnimationConfig == null) {
    openAnimationConfig = c6.swipeSidePanelOpen;
  }
  let items2 = [
    c9,
    sharedValue,
    openWidth,
    onVisibilityChange,
    require("../../../../../_runtime/metro/01715__.js").scheduleOnRN,
    onPreMovement,
    openAnimationConfig,
    nonSwipeSidePanelOpen,
    closeAnimationConfig,
    nonSwipeSidePanelClose,
    c8,
    require("PanelsConfig").isTimingConfig,
    require("timing/timing").withTiming,
    require("spring/spring").withSpring,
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
  [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31] = items2;
  function useMainTabsPanelsGestureTsx3(arg0, arg1, velocity, arg3) {
    if (!arg3) {
      if (0 !== _undefined.get()) {
        if (_undefined.get() !== c1) {
          return false;
        }
      }
    }
    let num2 = 0;
    if (!arg0) {
      num2 = c1;
    }
    if (_undefined.get() === num2) {
      if (null != c2) {
        _undefined2(tmp30, arg0);
      }
      return false;
    } else {
      if (null != c4) {
        _undefined2(tmp34, arg0);
      }
      if (!arg0) {
        const tmp5 = arg1 ? c7 : c8;
        items = [c9, c2, _undefined2, arg0];
        [tmp11, tmp12, tmp13, tmp14] = items;
        function handleAnimationFinish(arg0) {
          let tmp = arg0;
          if (arg0) {
            tmp = null != _undefined;
          }
          if (tmp) {
            closure_1_1(_undefined, current);
          }
        }
        const items1 = [tmp12, tmp13, tmp14];
        handleAnimationFinish.__closure = items1;
        handleAnimationFinish.__workletHash = 7013338449266;
        handleAnimationFinish.__initData = tmp11;
        if (translateX(tmp5)) {
          let tmp24 = _undefined5(num2, tmp5, "respect-motion-settings", handleAnimationFinish);
        } else {
          const obj3 = {};
          const merged = Object.assign(tmp5);
          obj3.velocity = velocity;
          tmp24 = _undefined6(num2, obj3, "respect-motion-settings", handleAnimationFinish);
        }
        const result = _undefined.set(tmp24);
        return true;
      }
    }
  }
  let items3 = [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31];
  useMainTabsPanelsGestureTsx3.__closure = items3;
  useMainTabsPanelsGestureTsx3.__workletHash = 13423460951067;
  useMainTabsPanelsGestureTsx3.__initData = tmp18;
  let items4 = [
    onVisibilityChange,
    onPreMovement,
    sharedValue,
    openWidth,
    openAnimationConfig,
    nonSwipeSidePanelOpen,
    closeAnimationConfig,
    nonSwipeSidePanelClose,
  ];
  callback1 = obj3.useCallback(useMainTabsPanelsGestureTsx3, items4);
  const tmp5Result9 = require("../../../../../_runtime/metro/01662__.js");
  sharedValue5 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(false);
  const tmp5Result10 = require("../../../../../_runtime/metro/01662__.js");
  let items5 = [c10, sharedValue2];
  [tmp34, tmp35] = items5;
  function useMainTabsPanelsGestureTsx4() {
    return _undefined.get();
  }
  let items6 = [tmp35];
  useMainTabsPanelsGestureTsx4.__closure = items6;
  useMainTabsPanelsGestureTsx4.__workletHash = 12109375653834;
  useMainTabsPanelsGestureTsx4.__initData = tmp34;
  let items7 = [c11, sharedValue5];
  _require = undefined;
  [tmp36, tmp37] = items7;
  function useMainTabsPanelsGestureTsx5(arg0, arg1) {
    if (arg0 !== arg1) {
      if (!arg0) {
        const result = _undefined.set(true);
      }
    }
  }
  let items8 = [tmp37];
  useMainTabsPanelsGestureTsx5.__closure = items8;
  useMainTabsPanelsGestureTsx5.__workletHash = 10653285139228;
  useMainTabsPanelsGestureTsx5.__initData = tmp36;
  const animatedReaction = require("../../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    useMainTabsPanelsGestureTsx4,
    useMainTabsPanelsGestureTsx5,
  );
  const tmp5Result11 = require("../../../../../_runtime/metro/01662__.js");
  sharedValue6 = require("../../../../../_runtime/metro/01662__.js").useSharedValue({ x: 0, y: 0 });
  context = obj3.useContext(LaunchPadGestureRefContextDefault);
  let items9 = [
    tmp4,
    sharedValue,
    openWidth,
    width,
    sharedValue1,
    callback1,
    onDragStart,
    canDrag,
    sharedValue6,
    tmp3,
    cancelOnSwipeRightFromStart,
    flag,
    closedFullSwipeZoneY,
    sharedValue2,
    sharedValue3,
    sharedValue4,
    callback,
    context,
    sharedValue5,
  ];
  memo = obj3.useMemo(() => {
    ({ GESTURE_EDGE, GESTURE_FULL } = LaunchPadTypes);
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    let result = Gesture.Pan().enabled(c0).requireExternalGestureToFail(context);
    const enabledResult = Gesture.Pan().enabled(c0);
    const rect = { top: -_undefined4.top, bottom: -_undefined4.bottom };
    const manualActivationResult = result.manualActivation(PlatformUtils2.isAndroid());
    items = [
      closure_12,
      sharedValue3,
      c10,
      MainTabsNavigatorPanelContext.EDGE_SWIPE_WIDTH,
      sharedValue4,
      c4,
      c9,
      MainTabsNavigatorPanelContext.isClosedPanelSwipeTouchStart,
      c5,
      sharedValue6,
    ];
    c3 = undefined;
    c6 = undefined;
    c8 = undefined;
    [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15] = items;
    function useMainTabsPanelsGestureTsx6(arg0, fail) {
      const point = arg0.allTouches[0];
      if (null != point) {
        if (_undefined.get()) {
          if (0 === _undefined2.get()) {
            if (point.x > c2) {
              value = _undefined4.get();
              fail.fail();
            }
          }
        }
        if (c4) {
          if (_undefined2.get() >= c5) {
            ({ x, y } = point);
            let value2;
            if (_undefined7 != null) {
              value2 = _undefined7.get();
            }
            if (!_undefined6(x, y, c5, value2)) {
              fail.fail();
            }
          }
        }
        const point1 = { x: null, y: null };
        ({ x: obj2.x, y: obj2.y } = point);
        const result = _undefined8.set(point1);
      }
    }
    const items1 = [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15];
    useMainTabsPanelsGestureTsx6.__closure = items1;
    useMainTabsPanelsGestureTsx6.__workletHash = 7592334447055;
    useMainTabsPanelsGestureTsx6.__initData = tmp6;
    const hitSlopResult = result.manualActivation(PlatformUtils2.isAndroid()).hitSlop(rect);
    const items2 = [
      closure_13,
      LegacyBaseButton.State.BEGAN,
      sharedValue6,
      12,
      sharedValue2,
      c10,
      c3,
      c9,
      c6,
      GESTURE_EDGE,
      GESTURE_FULL,
      c8,
      48,
    ];
    c1 = undefined;
    c9 = undefined;
    c10 = undefined;
    c11 = undefined;
    [tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29] = items2;
    function useMainTabsPanelsGestureTsx7(state, fail) {
      if (state.state === c0) {
        const point = state.allTouches[0];
        if (null != point) {
          const diff = point.x - _undefined2.get().x;
          const _Math2 = Math;
          const absolute = Math.abs(diff);
          if (absolute > c2) {
            if (!_undefined4.get()) {
              const _Math = Math;
              const absolute1 = Math.abs(point.y - _undefined2.get().y);
              if (absolute > absolute1) {
                if (absolute * absolute + absolute1 * absolute1 >= c2 * c2) {
                  if (diff <= 0) {
                    if (0 === _undefined5.get()) {
                      fail.fail();
                    }
                  } else if (true === c5) {
                    if (_undefined5.get() >= c6) {
                      fail.fail();
                    }
                  }
                  if (tmp9) {
                    if (diff < 0) {
                      const diff1 = c10 - c11;
                      fail.fail();
                    }
                  }
                  fail.activate();
                  tmp9 = c7 === c8;
                }
              }
            }
          }
        }
      }
    }
    const items3 = [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29];
    useMainTabsPanelsGestureTsx7.__closure = items3;
    useMainTabsPanelsGestureTsx7.__workletHash = 445475591091;
    useMainTabsPanelsGestureTsx7.__initData = tmp17;
    const onTouchesDownResult = result
      .manualActivation(PlatformUtils2.isAndroid())
      .hitSlop(rect)
      .onTouchesDown(useMainTabsPanelsGestureTsx6);
    const items4 = [closure_14, c11, _mod1715.scheduleOnRN, callback, c1];
    [tmp32, tmp33, tmp34, tmp35, tmp36] = items4;
    function useMainTabsPanelsGestureTsx8() {
      const result = _undefined.set(true);
      _undefined2(c2, true);
      if (null != c3) {
        _undefined2(c3);
      }
    }
    const items5 = [tmp33, tmp34, tmp35, tmp36];
    useMainTabsPanelsGestureTsx8.__closure = items5;
    useMainTabsPanelsGestureTsx8.__workletHash = 15588107934398;
    useMainTabsPanelsGestureTsx8.__initData = tmp32;
    const onTouchesMoveResult = result
      .manualActivation(PlatformUtils2.isAndroid())
      .hitSlop(rect)
      .onTouchesDown(useMainTabsPanelsGestureTsx6)
      .onTouchesMove(useMainTabsPanelsGestureTsx7);
    const tmp30 = c11;
    const items6 = [closure_15, sharedValue2, c10, c9, sharedValue5];
    [tmp38, tmp39, tmp40, tmp41, tmp42] = items6;
    function useMainTabsPanelsGestureTsx9(changeX) {
      if (_undefined.get()) {
        value = c1.get();
        if (0 !== value) {
          if (value !== c2) {
            const result = c1.set(0);
          }
        }
      } else {
        const _Math = Math;
        const _Math2 = Math;
        const result1 = c1.set(Math.max(0, Math.min(c2, c1.get() + changeX.changeX)));
        const result2 = _undefined4.set(false);
      }
    }
    const items7 = [tmp39, tmp40, tmp41, tmp42];
    useMainTabsPanelsGestureTsx9.__closure = items7;
    useMainTabsPanelsGestureTsx9.__workletHash = 13482277131208;
    useMainTabsPanelsGestureTsx9.__initData = tmp38;
    const onStartResult = result
      .manualActivation(PlatformUtils2.isAndroid())
      .hitSlop(rect)
      .onTouchesDown(useMainTabsPanelsGestureTsx6)
      .onTouchesMove(useMainTabsPanelsGestureTsx7)
      .onStart(useMainTabsPanelsGestureTsx8);
    const items8 = [
      closure_16,
      tmp30,
      sharedValue2,
      c10,
      c9,
      timing_timing.withTiming,
      timingPresets.timingStandard,
      sharedValue5,
      _mod1715.scheduleOnRN,
      callback,
      _undefined3.minFlingVelocityX,
      callback1,
    ];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    _undefined4 = undefined;
    c8 = undefined;
    c9 = undefined;
    c10 = undefined;
    [tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54] = items8;
    function useMainTabsPanelsGestureTsx10(velocityX) {
      try {
        if (_undefined.get()) {
          if (_undefined2.get()) {
            value = _undefined3.get();
            let tmp35 = 0 !== value;
            if (tmp35) {
              tmp35 = tmp34 !== c3;
            }
            if (tmp35) {
              const result = _undefined3.set(_undefined5(0, c5, "respect-motion-settings"));
            }
            const result1 = _undefined.set(false);
            const result2 = _undefined6.set(false);
            _undefined7(c8, false);
          }
        }
        if (_undefined.get()) {
          if (!_undefined2.get()) {
            if (!_undefined6.get()) {
              const result3 = _undefined.set(false);
              const result4 = _undefined6.set(false);
              _undefined7(c8, false);
              const _Math = Math;
              if (Math.abs(velocityX.velocityX) > c9) {
                _undefined9(velocityX.velocityX < 0, true, velocityX.velocityX, true);
              } else {
                _undefined9(_undefined3.get() < c3 / 2, false, velocityX.velocityX, true);
              }
            }
          }
        }
        const result5 = _undefined.set(false);
        const result6 = _undefined6.set(false);
        _undefined7(c8, false);
      } catch (tmp50) {
        const result7 = _undefined.set(false);
        const result8 = _undefined6.set(false);
        _undefined7(c8, false);
        throw tmp50;
      }
    }
    const items9 = [tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54];
    useMainTabsPanelsGestureTsx10.__closure = items9;
    useMainTabsPanelsGestureTsx10.__workletHash = 7800609196313;
    useMainTabsPanelsGestureTsx10.__initData = tmp43;
    return result
      .manualActivation(PlatformUtils2.isAndroid())
      .hitSlop(rect)
      .onTouchesDown(useMainTabsPanelsGestureTsx6)
      .onTouchesMove(useMainTabsPanelsGestureTsx7)
      .onStart(useMainTabsPanelsGestureTsx8)
      .onChange(useMainTabsPanelsGestureTsx9)
      .onFinalize(useMainTabsPanelsGestureTsx10);
  }, items9);
  const items10 = [memo, sharedValue2, sharedValue3, sharedValue4, sharedValue];
  const tmp5Result12 = require("../../../../../_runtime/metro/01662__.js");
  return {
    gesture: memo,
    panelGestureContext: noop.useMemo(
      () => ({
        gesture: memo,
        disallowGesture: sharedValue2,
        edgeSwipeOnly: sharedValue3,
        fullSwipeZoneY: sharedValue4,
        translateX,
      }),
      items10,
    ),
    isDragging: sharedValue1,
    translateX: sharedValue,
    movePanel: callback1,
    maxWidth: openWidth,
    isDraggingRef: ref,
  };
}
