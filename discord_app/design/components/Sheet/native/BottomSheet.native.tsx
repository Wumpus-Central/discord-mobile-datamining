// discord_app/design/components/Sheet/native/BottomSheet.native.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ConstantsIOS from "../../../../ConstantsIOS.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import useWindowDimensionsDefault from "../../../../modules/screen/useWindowDimensions.native.tsx";
import useSafeAreaInsetsDefault from "../../../../modules/safe_area/useSafeAreaInsets.native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import _mod1715 from "../../../../../_runtime/metro/01715__.js";
import LinearGradientDefault from "../../../../../_runtime/05952_LinearGradient.js";
import BottomSheetModal from "../../../../../_runtime/07161_BottomSheetModal.js";
import LegacyBaseButton from "../../../../../_runtime/07189_LegacyBaseButton.js";
import NavScrim from "../../Navigator/native/NavScrim.android.tsx";
import BottomSheetSnapPoints from "BottomSheetSnapPoints.tsx";
import ActionSheetHeaderBar from "ActionSheetHeaderBar.native.tsx";
import Sheet_BottomSheetBackdrop from "BottomSheetBackdrop.native.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function useStartHeightContentMaxHeight(arg0) {
  ({ hasStartSnapPoint, startHeight, fullHeight } = arg0);
  const bottomSheetInternal = BottomSheetModal.useBottomSheetInternal();
  ({ animatedIndex, animatedHandleHeight } = bottomSheetInternal);
  [tmp5, tmp6] = noop.useState(true);
  const tmp4 = _slicedToArray(noop.useState(true), 2);
  [tmp8, tmp9] = noop.useState(0);
  const tmp7 = _slicedToArray(noop.useState(0), 2);
  items = [closure_19, animatedIndex, BottomSheetSnapPoints.START_SNAP_POINT_INDEX_THRESHOLD];
  c0 = undefined;
  c1 = undefined;
  [tmp10, tmp11, tmp12] = items;
  class BottomSheetNativeTsx1 {
    constructor() {
      return closure_0.get() < closure_1;
    }
  }
  const items1 = [tmp11, tmp12];
  BottomSheetNativeTsx1.__closure = items1;
  BottomSheetNativeTsx1.__workletHash = 3081082109104;
  BottomSheetNativeTsx1.__initData = tmp10;
  const items2 = [closure_20, _mod1715.scheduleOnRN, tmp6];
  c0 = undefined;
  c1 = undefined;
  [tmp13, tmp14, tmp15] = items2;
  class BottomSheetNativeTsx2 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = closure_0(closure_1, arg0);
      }
      return;
    }
  }
  const items3 = [tmp14, tmp15];
  BottomSheetNativeTsx2.__closure = items3;
  BottomSheetNativeTsx2.__workletHash = 15246626863163;
  BottomSheetNativeTsx2.__initData = tmp13;
  const animatedReaction = _mod1662.useAnimatedReaction(BottomSheetNativeTsx1, BottomSheetNativeTsx2);
  const items4 = [closure_21, animatedHandleHeight];
  c0 = undefined;
  [tmp17, tmp18] = items4;
  class BottomSheetNativeTsx3 {
    constructor() {
      return Math.max(closure_0.get(), 0);
    }
  }
  const items5 = [tmp18];
  BottomSheetNativeTsx3.__closure = items5;
  BottomSheetNativeTsx3.__workletHash = 4471250183157;
  BottomSheetNativeTsx3.__initData = tmp17;
  const items6 = [closure_22, _mod1715.scheduleOnRN, tmp9];
  c0 = undefined;
  c1 = undefined;
  [tmp19, tmp20, tmp21] = items6;
  class BottomSheetNativeTsx4 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = closure_0(closure_1, arg0);
      }
      return;
    }
  }
  const items7 = [tmp20, tmp21];
  BottomSheetNativeTsx4.__closure = items7;
  BottomSheetNativeTsx4.__workletHash = 6377669829197;
  BottomSheetNativeTsx4.__initData = tmp19;
  const animatedReaction1 = _mod1662.useAnimatedReaction(BottomSheetNativeTsx3, BottomSheetNativeTsx4);
  const tmpResult = _mod1662;
  return BottomSheetSnapPoints.getStartHeightContentMaxHeight({
    hasStartSnapPoint,
    isAtStartSnapPoint,
    startHeight,
    handleHeight,
    fullHeight,
  });
}
function StartHeightLimitedView(hasStartSnapPoint) {
  ({ style, children } = hasStartSnapPoint);
  const obj2 = { style: null, children: null };
  items = [
    style,
    {
      maxHeight: useStartHeightContentMaxHeight({
        hasStartSnapPoint: hasStartSnapPoint.hasStartSnapPoint,
        startHeight: hasStartSnapPoint.startHeight,
        fullHeight: hasStartSnapPoint.fullHeight,
      }),
    },
  ];
  obj2.style = items;
  obj2.children = children;
  return closure_1_16(timestampProducer, obj2);
}
function DraggableHeader(arg0) {
  let activeOffsetX;
  let failOffsetX;
  ({ style, children } = arg0);
  const bottomSheetInternal = activeOffsetX(failOffsetX[8]).useBottomSheetInternal();
  activeOffsetX = bottomSheetInternal.activeOffsetX;
  const activeOffsetY = bottomSheetInternal.activeOffsetY;
  failOffsetX = bottomSheetInternal.failOffsetX;
  const failOffsetY = bottomSheetInternal.failOffsetY;
  const waitFor = bottomSheetInternal.waitFor;
  const simultaneousHandlers = bottomSheetInternal.simultaneousHandlers;
  const obj = activeOffsetX(failOffsetX[8]);
  const handlePanGestureHandler = activeOffsetX(failOffsetX[8]).useBottomSheetGestureHandlers().handlePanGestureHandler;
  items = [
    activeOffsetX,
    activeOffsetY,
    failOffsetX,
    failOffsetY,
    waitFor,
    simultaneousHandlers,
    handlePanGestureHandler,
  ];
  const memo = waitFor.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const result = Gesture.Pan().shouldCancelWhenOutside(false);
    const PanResult = Gesture.Pan();
    const runOnJSResult = result.runOnJS(false);
    const onStartResult = result.runOnJS(false).onStart(handlePanGestureHandler.handleOnStart);
    const onChangeResult = result
      .runOnJS(false)
      .onStart(handlePanGestureHandler.handleOnStart)
      .onChange(handlePanGestureHandler.handleOnChange);
    const onFinalizeResult = result
      .runOnJS(false)
      .onStart(handlePanGestureHandler.handleOnStart)
      .onChange(handlePanGestureHandler.handleOnChange)
      .onEnd(handlePanGestureHandler.handleOnEnd)
      .onFinalize(handlePanGestureHandler.handleOnFinalize);
    let result1 = onFinalizeResult;
    if (null != waitFor) {
      result1 = onFinalizeResult.requireExternalGestureToFail(tmp);
    }
    let result2 = result1;
    if (null != simultaneousHandlers) {
      result2 = result1.simultaneousWithExternalGesture(tmp2);
    }
    let activeOffsetXResult = result2;
    if (null != activeOffsetX) {
      activeOffsetXResult = result2.activeOffsetX(tmp3);
    }
    let activeOffsetYResult = activeOffsetXResult;
    if (null != activeOffsetY) {
      activeOffsetYResult = activeOffsetXResult.activeOffsetY(tmp4);
    }
    let failOffsetXResult = activeOffsetYResult;
    if (null != failOffsetX) {
      failOffsetXResult = activeOffsetYResult.failOffsetX(tmp5);
    }
    let failOffsetYResult = failOffsetXResult;
    if (null != failOffsetY) {
      failOffsetYResult = failOffsetXResult.failOffsetY(tmp6);
    }
    return failOffsetYResult;
  }, items);
  const obj2 = activeOffsetX(failOffsetX[8]);
  return closure_16(activeOffsetX(failOffsetX[12]).GestureDetector, {
    gesture: memo,
    children: closure_16(handlePanGestureHandler, { style, children }),
  });
}
function StartHeightLimitedScrollView(arg0) {
  ({ hasStartSnapPoint, startHeight, style } = arg0);
  const merged = Object.assign(arg0, Object.assign({ hasStartSnapPoint: 0, startHeight: 0, style: 0 }));
  const obj = {};
  const merged1 = Object.assign(merged);
  items = [style, { maxHeight: useStartHeightContentMaxHeight({ hasStartSnapPoint, startHeight }) }];
  obj.style = items;
  return closure_1_16(BottomSheetModal.BottomSheetScrollView, obj);
}
function Background(arg0) {
  const merged = Object.assign(arg0);
  return closure_1_16(timestampProducer, {});
}
function GradientBackground(arg0) {
  const obj = {};
  const merged = Object.assign(arg0);
  const tmp = closure_18(false);
  obj.children = closure_1_16(timestampProducer, { style: closure_18(false).backgroundOverlay });
  return closure_1_16(timestampProducer, obj);
}
function BorderGradientBackground(borderGradient) {
  const merged = Object.assign(borderGradient, Object.assign({ borderGradient: 0 }));
  const tmp2 = closure_18(false);
  let flattenResult = hasOwnProperty.flatten(merged.style);
  if (flattenResult == null) {
    flattenResult = {};
  }
  const obj = {};
  const merged1 = Object.assign(merged);
  const obj2 = {
    style: tmp2.gradient,
    start: ConstantsIOS.VerticalGradient.START,
    end: ConstantsIOS.VerticalGradient.END,
    colors: borderGradient.borderGradient,
  };
  items = [closure_1_16(LinearGradientDefault, obj2)];
  const obj3 = { style: null };
  const items1 = [tmp2.gradientInnerFill, { backgroundColor: flattenResult.backgroundColor }];
  obj3.style = items1;
  items[1] = closure_1_16(timestampProducer, obj3);
  obj.children = items;
  return closure_1_17(timestampProducer, obj);
}
get_ActivityIndicator = fn(17);
({ StyleSheet: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const ActionSheetConstants = fn(7819);
({
  ACTION_SHEET_START_HEIGHT_RATIO: metroImportDefault,
  ACTION_SHEET_MAX_WIDTH: closure_8,
  ACTION_SHEET_SPRING_CONFIG: closure_9,
  ACTION_SHEET_SPRING_CONFIG_REDUCED_MOTION: closure_10,
  ACTION_SHEET_GRADIENT_BORDER_WIDTH: closure_11,
  ACTION_SHEET_GRADIENT_BORDER_RADIUS: closure_12,
  ACTION_SHEET_BORDER_RADIUS: map1,
  ACTION_SHEET_INNER_BORDER_RADIUS: closure_14,
  ACTION_SHEET_MINIMUM_BOTTOM_PADDING: closure_15,
} = ActionSheetConstants);
const jsxProd = fn(21);
({ jsx: closure_16, jsxs: closure_17 } = jsxProd);
const createStyles = fn(5398);
let closure_18 = createStyles.createStyles((arg0) => {
  let num = arg1;
  if (arg1 === undefined) {
    num = 0;
  }
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  const obj = {
    background: {
      overflow: "hidden",
      borderTopLeftRadius: borderTopRightRadius,
      borderTopRightRadius,
      backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND,
    },
    wrapper: { overflow: "hidden", flex: 1 },
    wrapperWithBorder: null,
    content: null,
    gradient: null,
    gradientInnerFill: null,
    handleIndicator: null,
    backgroundOverlay: null,
    header: null,
    draggableHeader: null,
    body: null,
  };
  const obj2 = {
    overflow: "hidden",
    borderTopLeftRadius: borderTopRightRadius,
    borderTopRightRadius,
    backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND,
  };
  obj.wrapperWithBorder = {
    overflow: "hidden",
    marginTop: marginHorizontal,
    marginHorizontal,
    borderTopLeftRadius: borderTopRightRadius,
    borderTopRightRadius,
    backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND,
  };
  let tmp5;
  if (arg0) {
    tmp5 = borderTopRightRadius;
  }
  const obj4 = { borderTopLeftRadius: tmp5, borderTopRightRadius: null, overflow: null, marginBottom: null, flex: 1 };
  let tmp6;
  if (arg0) {
    tmp6 = borderTopRightRadius;
  }
  obj4.borderTopRightRadius = tmp6;
  let str;
  if (arg0) {
    str = "hidden";
  }
  obj4.overflow = str;
  let num2 = 0;
  if (!flag) {
    num2 = num;
  }
  obj4.marginBottom = num2;
  obj.content = obj4;
  const obj5 = {};
  const merged = Object.assign(hasOwnProperty.absoluteFillObject);
  const obj3 = {
    overflow: "hidden",
    marginTop: marginHorizontal,
    marginHorizontal,
    borderTopLeftRadius: borderTopRightRadius,
    borderTopRightRadius,
    backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND,
  };
  let str2;
  if (obj6.isIOS()) {
    str2 = "hidden";
  }
  obj5.overflow = str2;
  obj5.borderTopLeftRadius = borderTopRightRadius;
  obj5.borderTopRightRadius = borderTopRightRadius;
  obj.gradient = obj5;
  const rect = {
    position: "absolute",
    top: marginHorizontal,
    left: marginHorizontal,
    right: marginHorizontal,
    bottom: 0,
    borderTopLeftRadius: borderTopRightRadius,
    borderTopRightRadius,
  };
  obj.gradientInnerFill = rect;
  obj6 = PlatformUtils;
  obj.handleIndicator = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG };
  const obj8 = {};
  const merged1 = Object.assign(hasOwnProperty.absoluteFillObject);
  obj8.backgroundColor = nativeDefault.colors.MOBILE_ACTIONSHEET_GRADIENT_BACKGROUND_DEFAULT;
  obj.backgroundOverlay = obj8;
  obj.header = { marginBottom: 16 };
  const obj7 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG };
  obj.draggableHeader = { paddingBottom: nativeDefault.space.PX_16 };
  obj.body = { flex: 1 };
  return obj;
});
let closure_19 = {
  code: "(function BottomSheetNativeTsx1(){let[animatedIndex,START_SNAP_POINT_INDEX_THRESHOLD]=this.__closure;return animatedIndex.get()<START_SNAP_POINT_INDEX_THRESHOLD;})",
};
let closure_20 = {
  code: "(function BottomSheetNativeTsx2(isAtStart,wasAtStart){let[scheduleOnRN,setIsAtStartSnapPoint]=this.__closure;if(isAtStart!==wasAtStart){scheduleOnRN(setIsAtStartSnapPoint,isAtStart);}})",
};
let closure_21 = {
  code: "(function BottomSheetNativeTsx3(){let[animatedHandleHeight]=this.__closure;return Math.max(animatedHandleHeight.get(),0);})",
};
let closure_22 = {
  code: "(function BottomSheetNativeTsx4(height,previousHeight){let[scheduleOnRN,setHandleHeight]=this.__closure;if(height!==previousHeight){scheduleOnRN(setHandleHeight,height);}})",
};
function ContentSizeBottomSheetInner(windowDimensions) {
  ({ startHeight, hasEverExpanded } = windowDimensions);
  let height = windowDimensions.windowDimensions.height;
  ({ scrollViewStyle, startExpanded } = windowDimensions);
  const onChange = windowDimensions.onChange;
  const onExpand = windowDimensions.onExpand;
  ({ keyboardShouldPersistTaps, maxDynamicContentSize, followWindowHeight } = windowDimensions);
  ({ wrapperStyle, children, scrollableAtStartHeight, ref } = windowDimensions);
  const merged = Object.assign(
    windowDimensions,
    Object.assign({
      startHeight: 0,
      hasEverExpanded: 0,
      windowDimensions: 0,
      wrapperStyle: 0,
      scrollViewStyle: 0,
      startExpanded: 0,
      onChange: 0,
      onExpand: 0,
      keyboardShouldPersistTaps: 0,
      children: 0,
      maxDynamicContentSize: 0,
      followWindowHeight: 0,
      scrollableAtStartHeight: 0,
      ref: 0,
    }),
  );
  startHeight = undefined;
  let first1;
  closure_7 = undefined;
  c8 = undefined;
  let droppedStartHeight;
  const isScreenReaderEnabled = startExpanded(onExpand[14]).useIsScreenReaderEnabled();
  if (startHeight == null) {
    startHeight = height * closure_7;
  }
  startHeight = followWindowHeight(isScreenReaderEnabled.useState(startHeight), 1)[0];
  let tmp9 = isScreenReaderEnabled;
  if (!isScreenReaderEnabled) {
    tmp9 = true === startExpanded;
  }
  const tmp7Result = followWindowHeight(isScreenReaderEnabled.useState(tmp9), 2);
  first1 = tmp7Result[0];
  closure_7 = tmp7Result[1];
  const obj = startExpanded(onExpand[14]);
  const tmp2 = onChange;
  [tmp13, c8] = followWindowHeight(
    isScreenReaderEnabled.useState({ contentHeight: null, droppedStartHeight: null }),
    2,
  );
  items = [isScreenReaderEnabled];
  const effect = obj2.useEffect(() => {
    if (isScreenReaderEnabled) {
      closure_7(true);
    }
  }, items);
  const tmp7Result2 = followWindowHeight(
    isScreenReaderEnabled.useState({ contentHeight: null, droppedStartHeight: null }),
    2,
  );
  let obj3 = {};
  const merged1 = Object.assign(tmp13);
  obj3.startHeight = startHeight;
  droppedStartHeight = startExpanded(onExpand[10]).resolveDroppedStartHeight(obj3);
  const items1 = [startHeight, droppedStartHeight, first1, startExpanded];
  const memo = obj2.useMemo(() => {
    const obj2 = { startHeight, droppedStartHeight, forceFullHeight: null };
    let tmp = first1;
    if (!first1) {
      tmp = true === startExpanded;
    }
    obj2.forceFullHeight = tmp;
    return BottomSheetSnapPoints.getContentSizeSnapPoints(obj2);
  }, items1);
  const items2 = [followWindowHeight, startHeight];
  const items3 = [onChange, onExpand];
  const callback = obj2.useCallback((nativeEvent) => {
    const height = nativeEvent.nativeEvent.layout.height;
    _undefined((droppedStartHeight) => {
      let tmp = droppedStartHeight;
      droppedStartHeight = BottomSheetSnapPoints.resolveDroppedStartHeight({
        droppedStartHeight: droppedStartHeight.droppedStartHeight,
        contentHeight: height,
        startHeight,
      });
      let tmp4 = null;
      if (followWindowHeight) {
        tmp4 = height;
      }
      if (tmp.contentHeight !== tmp4) {
        const obj3 = { contentHeight: tmp4, droppedStartHeight };
        tmp = obj3;
      }
      return tmp;
    });
  }, items2);
  const callback1 = obj2.useCallback((arg0, arg1, arg2) => {
    if (onChange != null) {
      tmp(arg0, arg1, arg2);
    }
    if (0 === arg0) {
      if (onExpand != null) {
        tmp5();
      }
    }
  }, items3);
  const tmp20 = closure_16(first1, { onLayout: callback, style: wrapperStyle, children });
  const obj4 = {};
  const tmp4Result = startExpanded(onExpand[10]);
  const merged2 = Object.assign(merged);
  obj4.enableDynamicSizing = true;
  obj4.snapPoints = memo;
  if (maxDynamicContentSize == null) {
    maxDynamicContentSize = height - startExpanded(tmp3[15]).NAV_BAR_HEIGHT_MULTILINE - onChange(onExpand[13])().top;
  }
  obj4.maxDynamicContentSize = maxDynamicContentSize;
  obj4.ref = ref;
  obj4.onChange = callback1;
  if (scrollableAtStartHeight) {
    const obj5 = {
      hasStartSnapPoint: memo.length > 0,
      startHeight,
      bounces: false,
      keyboardShouldPersistTaps,
      style: scrollViewStyle,
      children: tmp20,
    };
    let tmp19Result = closure_16(StartHeightLimitedScrollView, obj5);
  } else {
    const obj6 = { bounces: false, keyboardShouldPersistTaps, style: scrollViewStyle, children: tmp20 };
    tmp19Result = closure_16(startExpanded(tmp3[8]).BottomSheetScrollView, obj6);
  }
  obj4.children = tmp19Result;
  return closure_16(tmp2(onExpand[8]), obj4);
}
function ScrollableBottomSheetInner(windowDimensions) {
  ({ startHeight, contentHeight, maxHeight, hasEverExpanded } = windowDimensions);
  const height = windowDimensions.windowDimensions.height;
  ({ wrapperStyle, onChange } = windowDimensions);
  const onExpand = windowDimensions.onExpand;
  ({ children, followWindowHeight, scrollableAtStartHeight } = windowDimensions);
  const startExpanded = windowDimensions.startExpanded;
  ({ extraContent, ref } = windowDimensions);
  const merged = Object.assign(
    windowDimensions,
    Object.assign({
      startHeight: 0,
      contentHeight: 0,
      maxHeight: 0,
      hasEverExpanded: 0,
      windowDimensions: 0,
      wrapperStyle: 0,
      onChange: 0,
      onExpand: 0,
      children: 0,
      extraContent: 0,
      followWindowHeight: 0,
      scrollableAtStartHeight: 0,
      startExpanded: 0,
      ref: 0,
    }),
  );
  startHeight = undefined;
  maxHeight = undefined;
  c8 = undefined;
  const isScreenReaderEnabled = hasEverExpanded(onExpand[14]).useIsScreenReaderEnabled();
  if (startHeight == null) {
    startHeight = height * maxHeight;
  }
  if (maxHeight == null) {
    maxHeight = contentHeight;
  }
  if (maxHeight == null) {
    maxHeight = height - hasEverExpanded(tmp3[15]).NAV_BAR_HEIGHT_MULTILINE - onChange(onExpand[13])().top;
  }
  items = [startHeight, maxHeight, isScreenReaderEnabled, startExpanded, hasEverExpanded, scrollableAtStartHeight];
  const memo = startExpanded.useMemo(
    () =>
      BottomSheetSnapPoints.getScrollableSnapPoints({
        startHeight,
        maxHeight,
        isScreenReaderEnabled,
        startExpanded: true === startExpanded,
        hasEverExpanded: true === hasEverExpanded,
        keepsStartHeightAfterExpanding: scrollableAtStartHeight,
      }),
    items,
  );
  const diff = memo.length - 1;
  c8 = diff;
  const items1 = [onChange, onExpand, diff];
  const callback = startExpanded.useCallback((arg0, arg1, arg2) => {
    if (onChange != null) {
      tmp(arg0, arg1, arg2);
    }
    if (arg0 === c8) {
      if (onExpand != null) {
        tmp5();
      }
    }
  }, items1);
  if (scrollableAtStartHeight) {
    const obj2 = {
      hasStartSnapPoint: memo.length > 1,
      startHeight,
      fullHeight: maxHeight,
      style: wrapperStyle,
      children,
    };
    let tmp9Result = closure_16(StartHeightLimitedView, obj2);
  } else {
    const obj3 = { style: null, children: null };
    const items2 = [wrapperStyle];
    const obj4 = { maxHeight };
    items2[1] = obj4;
    obj3.style = items2;
    obj3.children = children;
    tmp9Result = closure_16(startHeight, obj3);
  }
  const obj5 = {};
  const obj = hasEverExpanded(onExpand[14]);
  const merged1 = Object.assign(merged);
  obj5.ref = ref;
  obj5.enableDynamicSizing = false;
  obj5.contentHeight = contentHeight;
  obj5.snapPoints = memo;
  obj5.onChange = callback;
  const items3 = [tmp9Result, extraContent];
  obj5.children = items3;
  return closure_17(onChange(onExpand[8]), obj5);
}
let closure_32 = {
  code: "(function BottomSheetNativeTsx5(){let[animatedIndex]=this.__closure;return animatedIndex.get()<=-1;})",
};
let closure_33 = {
  code: "(function BottomSheetNativeTsx6(){let[animatedIsVisuallyClosed]=this.__closure;return animatedIsVisuallyClosed.get();})",
};
let closure_34 = {
  code: "(function BottomSheetNativeTsx7(isVisuallyClosed){let[transitionState,scheduleOnRN,onLeave]=this.__closure;if(isVisuallyClosed&&transitionState==='exiting'){scheduleOnRN(onLeave);}})",
};
const size = fn(2);
let result = size.fileFinishedImporting("design/components/Sheet/native/BottomSheet.native.tsx");

export function useBottomSheetContainerStyle(width) {
  const rect = useSafeAreaInsetsDefault();
  const left = rect.left;
  const right = rect.right;
  const result = Math.max(width.width - React5, 0) / 2;
  c2 = result;
  items = [result, left, right];
  return noop.useMemo(() => ({ marginLeft: Math.max(c2, left), marginRight: Math.max(c2, right) }), items);
}
export function useBottomSheetWidth() {
  const tmp = useWindowDimensionsDefault({ ignoreKeyboard: true });
  const rect = useSafeAreaInsetsDefault();
  const left = rect.left;
  const right = rect.right;
  const result = Math.max(tmp.width - React5, 0) / 2;
  c2 = result;
  items = [result, left, right];
  const memo = noop.useMemo(() => ({ marginLeft: Math.max(c2, left), marginRight: Math.max(c2, right) }), items);
  return tmp.width - memo.marginLeft - memo.marginRight;
}
export function useBottomSheetBottomInset() {
  const bound = Math.max(useSafeAreaInsetsDefault().bottom, colors);
  let num = 0;
  if (obj.isAndroid()) {
    num = 4;
  }
  return bound + num;
}
export function BottomSheet(scrollable) {
  let flag = scrollable.scrollable;
  if (flag === undefined) {
    flag = false;
  }
  ({ startExpanded, startHeight, maxHeight, containerHeight } = scrollable);
  if (startExpanded === undefined) {
    startExpanded = false;
  }
  const backdropOpacity = scrollable.backdropOpacity;
  let left = backdropOpacity;
  const backdropChildren = scrollable.backdropChildren;
  let right = backdropChildren;
  ({ header, handleComponent, handleDisabled } = scrollable);
  if (handleDisabled === undefined) {
    handleDisabled = false;
  }
  const dismissAccessibilityLabel = scrollable.dismissAccessibilityLabel;
  dependencyMap = dismissAccessibilityLabel;
  const footer = scrollable.footer;
  const onExpand = scrollable.onExpand;
  const onDismiss = scrollable.onDismiss;
  const borderGradient = scrollable.borderGradient;
  ({
    showGradient,
    resyncOnRotation,
    keyboardShouldPersistTaps,
    children,
    backgroundStyles,
    contentStyles,
    bodyStyles,
    extraContent,
    contentHeight,
  } = scrollable);
  if (resyncOnRotation === undefined) {
    resyncOnRotation = false;
  }
  let flag2 = scrollable.scrollableAtStartHeight;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ simultaneousHandlers, waitFor, ref } = scrollable);
  let merged = Object.assign(
    scrollable,
    Object.assign({
      scrollable: 0,
      startHeight: 0,
      maxHeight: 0,
      containerHeight: 0,
      startExpanded: 0,
      backdropOpacity: 0,
      backdropChildren: 0,
      header: 0,
      handleComponent: 0,
      handleDisabled: 0,
      dismissAccessibilityLabel: 0,
      footer: 0,
      onExpand: 0,
      onDismiss: 0,
      keyboardShouldPersistTaps: 0,
      children: 0,
      backgroundStyles: 0,
      contentStyles: 0,
      bodyStyles: 0,
      borderGradient: 0,
      showGradient: 0,
      extraContent: 0,
      contentHeight: 0,
      resyncOnRotation: 0,
      scrollableAtStartHeight: 0,
      simultaneousHandlers: 0,
      waitFor: 0,
      ref: 0,
    }),
  );
  let ref1;
  c12 = undefined;
  let ref2;
  ref = undefined;
  const context = onExpand.useContext(right(7821));
  const transitionState = context.transitionState;
  const close = context.close;
  const onLeave = context.onLeave;
  const registerDismissHandler = context.registerDismissHandler;
  const bound = Math.max(right(1637)().bottom, closure_15);
  let num = 0;
  if (obj2.isAndroid()) {
    num = 4;
  }
  const tmp7 = closure_18(handleDisabled, bound + num, flag);
  ref1 = obj.useRef(null);
  obj2 = left(1383);
  const windowHeightClassifier = left(5548).useWindowHeightClassifier();
  if (!startExpanded) {
    startExpanded = windowHeightClassifier === tmp6(5548).WindowHeightClassifier.COMPACT;
  }
  const tmp6Result = left(5548);
  [tmp11, c12] = footer(onExpand.useState(false), 2);
  ref2 = obj.useRef(false);
  ref = obj.useRef(true);
  items = [onDismiss, registerDismissHandler];
  const tmp10 = footer(onExpand.useState(false), 2);
  const layoutEffect = obj.useLayoutEffect(() => {
    registerDismissHandler(onDismiss);
  }, items);
  const tmp13 = onExpand.useContext(left(5412).AccessibilityPreferencesContext).reducedMotion.enabled
    ? registerDismissHandler
    : onLeave;
  const bottomSheetImperativeHandle = left(7822).useBottomSheetImperativeHandle(ref, ref1);
  let items1 = [transitionState, close];
  const effect = obj.useEffect(() => {
    let current = "exiting" !== transitionState;
    if (!current) {
      current = ref2.current;
    }
    if (!current) {
      closure_14.current = false;
      const current2 = ref1.current;
      if (current2 != null) {
        current2.forceClose();
      }
    }
    let current3 = "visible" === transitionState;
    if (current3) {
      current3 = ref2.current;
    }
    if (current3) {
      close();
    }
  }, items1);
  const tmp6Result8 = left(7822);
  const unmountEffect = left(5934).useUnmountEffect(() => {
    if (ref.current) {
      if (onDismiss != null) {
        tmp();
      }
    }
    onLeave();
  });
  const items2 = [close];
  const items3 = [onExpand];
  const callback = obj.useCallback((arg0, arg1, arg2, arg3, arg4) => {
    if (arg4 !== BottomSheetModal.ANIMATION_SOURCE.KEYBOARD) {
      if (-1 === arg1) {
        if (!ref2.current) {
          tmp2.current = true;
          close();
        }
      }
      let current = arg1 > -1;
      if (current) {
        current = ref2.current;
      }
      if (current) {
        const current2 = ref1.current;
        if (current2 != null) {
          current2.forceClose();
        }
      }
    }
  }, items2);
  let animatedIndex = merged.animatedIndex;
  const callback1 = obj.useCallback(() => {
    _undefined(true);
    if (onExpand != null) {
      onExpand();
    }
  }, items3);
  const tmp6Result9 = left(5934);
  if (animatedIndex == null) {
    animatedIndex = tmp6Result10.useSharedValue(-1);
  }
  tmp6Result10 = left(1662);
  const items4 = [closure_32, animatedIndex];
  left = undefined;
  [tmp20, tmp21] = items4;
  class BottomSheetNativeTsx5 {
    constructor() {
      return left.get() <= -1;
    }
  }
  const items5 = [tmp21];
  BottomSheetNativeTsx5.__closure = items5;
  BottomSheetNativeTsx5.__workletHash = 3428283705849;
  BottomSheetNativeTsx5.__initData = tmp20;
  const derivedValue = left(1662).useDerivedValue(BottomSheetNativeTsx5);
  const tmp6Result11 = left(1662);
  const items6 = [closure_33, derivedValue];
  left = undefined;
  [tmp23, tmp24] = items6;
  class BottomSheetNativeTsx6 {
    constructor() {
      return left.get();
    }
  }
  const items7 = [tmp24];
  BottomSheetNativeTsx6.__closure = items7;
  BottomSheetNativeTsx6.__workletHash = 9577310323975;
  BottomSheetNativeTsx6.__initData = tmp23;
  const items8 = [closure_34, transitionState, left(1715).scheduleOnRN, onLeave];
  left = undefined;
  right = undefined;
  dependencyMap = undefined;
  [tmp25, tmp26, tmp27, tmp28] = items8;
  class BottomSheetNativeTsx7 {
    constructor(arg0) {
      tmp = scrollable;
      if (scrollable) {
        tmp2 = left;
        str = "exiting";
        tmp = "exiting" === left;
      }
      if (tmp) {
        tmp3 = right;
        tmp4 = closure_2;
        tmp5 = right(closure_2);
      }
      return;
    }
  }
  const items9 = [tmp26, tmp27, tmp28];
  BottomSheetNativeTsx7.__closure = items9;
  BottomSheetNativeTsx7.__workletHash = 15032253266817;
  BottomSheetNativeTsx7.__initData = tmp25;
  const animatedReaction = left(1662).useAnimatedReaction(BottomSheetNativeTsx6, BottomSheetNativeTsx7);
  const items10 = [dismissAccessibilityLabel];
  const items11 = [backdropOpacity, backdropChildren];
  const callback2 = obj.useCallback(
    () =>
      closure_2_16(ActionSheetHeaderBar.ActionSheetHeaderBar, {
        accessibilityLabel,
        onPress() {
          const current = ref.current;
          if (current != null) {
            current.close();
          }
        },
      }),
    items10,
  );
  const items12 = [footer];
  const callback3 = obj.useCallback((animatedIndex) => {
    const obj = { style: null, children: null };
    items = [hasOwnProperty.absoluteFill, animatedIndex.style];
    obj.style = items;
    const items1 = [
      closure_2_16(Sheet_BottomSheetBackdrop.BottomSheetBackdrop, {
        animatedIndex: animatedIndex.animatedIndex,
        opacity: left,
      }),
      right,
    ];
    obj.children = items1;
    return closure_2_17(timestampProducer, obj);
  }, items11);
  const callback4 = obj.useCallback((arg0) => {
    const obj = {};
    const merged = Object.assign(arg0);
    let tmpResult = footer;
    if (footer == null) {
      tmpResult = closure_2_16(NavScrim.NavScrim, {});
    }
    obj.children = tmpResult;
    return closure_2_16(BottomSheetModal.BottomSheetFooter, obj);
  }, items12);
  const tmp33 = right(1503)({ ignoreKeyboard: true });
  const rect = tmp2(1637)();
  left = rect.left;
  right = rect.right;
  const result = Math.max(tmp33.width - close, 0) / 2;
  dependencyMap = result;
  const items13 = [result, left, right];
  let tmp37 = flag;
  const memo = obj.useMemo(() => ({ marginLeft: Math.max(c2, left), marginRight: Math.max(c2, right) }), items13);
  if (flag) {
    tmp37 = flag2;
  }
  const tmp36 = flag ? ScrollableBottomSheetInner : ContentSizeBottomSheetInner;
  const tmp6Result12 = left(1662);
  const obj3 = { resyncOnRotation, keepsStartHeightAfterExpanding: tmp37, isAndroid: null };
  const tmp6Result13 = left(7820);
  obj3.isAndroid = left(1383).isAndroid();
  let result1 = tmp6Result13.isRotationResyncEnabled(obj3);
  const tmp39 = right(5539)();
  const items14 = [borderGradient];
  let backgroundComponent = merged.backgroundComponent;
  if (backgroundComponent == null) {
    if (null != borderGradient) {
      backgroundComponent = obj.useCallback((arg0) => {
        let tmp2 = null;
        if (null != borderGradient) {
          const obj = {};
          const merged = Object.assign(arg0);
          obj.borderGradient = tmp;
          tmp2 = closure_2_16(BorderGradientBackground, obj);
        }
        return tmp2;
      }, items14);
    }
  }
  const obj4 = {
    ref: ref1,
    accessible: false,
    accessibilityRole: "none",
    accessibilityLabel: "",
    startHeight,
    contentHeight,
    maxHeight,
    containerHeight,
    startExpanded,
    hasEverExpanded: tmp11,
    windowDimensions: tmp33,
    followWindowHeight: result1,
    scrollableAtStartHeight: flag2,
    enableContentPanningGesture: !flag2,
    wrapperStyle: null,
    onExpand: callback1,
    enablePanDownToClose: true,
    simultaneousHandlers,
    waitFor,
    containerStyle: memo,
    backgroundStyle: null,
    topInset: right(1637)().top,
    keyboardBehavior: null,
    keyboardBlurBehavior: "restore",
    keyboardShouldPersistTaps: null,
    animationConfigs: null,
    overrideReduceMotion: null,
    handleIndicatorStyle: null,
    handleComponent: null,
    backdropComponent: null,
    backgroundComponent: null,
    renderFooter: null,
    animatedIndex: null,
    onAnimate: null,
    onClose: null,
    extraContent: null,
    children: null,
  };
  const items15 = [tmp7.wrapper, null != borderGradient && tmp7.wrapperWithBorder];
  obj4.wrapperStyle = items15;
  const items16 = [tmp7.background, backgroundStyles];
  obj4.backgroundStyle = items16;
  let str = "interactive";
  if (flag) {
    str = "extend";
  }
  obj4.keyboardBehavior = str;
  obj4.keyboardShouldPersistTaps = keyboardShouldPersistTaps;
  obj4.animationConfigs = tmp13;
  obj4.overrideReduceMotion = left(1662).ReduceMotion.Never;
  obj4.handleIndicatorStyle = tmp7.handleIndicator;
  let tmp42 = null;
  if (!handleDisabled) {
    if (handleComponent == null) {
      handleComponent = callback2;
    }
    tmp42 = handleComponent;
  }
  obj4.handleComponent = tmp42;
  obj4.backdropComponent = callback3;
  obj4.backgroundComponent = backgroundComponent;
  obj4.renderFooter = callback4;
  obj4.animatedIndex = animatedIndex;
  obj4.onAnimate = callback;
  obj4.onClose = onLeave;
  obj4.extraContent = extraContent;
  if (result1) {
    const obj5 = { bottomSheetRef: ref1, isExitingRef: ref2, isSingleSnapPointForced: tmp37 };
    result1 = closure_16(tmp6(7825).BottomSheetRotationResync, obj5);
  }
  const items17 = [result1];
  const obj6 = { style: null, children: null };
  const items18 = [tmp7.content, contentStyles];
  obj6.style = items18;
  if (null == header) {
    const items19 = [tmp47];
    let tmp51 = flag;
    if (flag) {
      tmp51 = flag2;
    }
    const obj7 = { children: null };
    const obj8 = { value: tmp51, children: null };
    const obj9 = { style: null, children: null };
    const items20 = [tmp7.body, bodyStyles];
    obj9.style = items20;
    obj9.children = children;
    obj8.children = closure_16(tmp46, obj9);
    items19[1] = closure_16(tmp6(7828).BottomSheetScrollRestorationContext, obj8);
    obj6.children = items19;
    obj7.children = closure_17(tmp46, obj6);
    items17[1] = closure_16(tmp45, obj7);
    obj4.children = items17;
    const tmp41Result = closure_17(tmp36, obj4);
    let tmp44Result = tmp41Result;
    if (showGradient) {
      let tmp54 = tmp39;
      if (tmp39 == null) {
        tmp54 = null;
      }
      const obj10 = { gradient: tmp54, children: tmp41Result };
      tmp44Result = closure_16(tmp6(5431).ThemeContextProvider, obj10);
    }
    return tmp44Result;
  } else {
    const obj11 = { style: null, children: null };
    if (flag2) {
      obj11.style = tmp7.draggableHeader;
      obj11.children = header;
      let tmp44Result2 = closure_16(DraggableHeader, obj11);
    } else {
      obj11.style = tmp7.header;
      obj11.children = header;
      tmp44Result2 = closure_16(tmp46, obj11);
    }
  }
  const tmp6Result14 = left(1383);
}
