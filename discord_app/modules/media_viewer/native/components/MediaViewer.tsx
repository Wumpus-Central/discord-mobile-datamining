// discord_app/modules/media_viewer/native/components/MediaViewer.tsx
import _mod1659 from "../../../../../_runtime/metro/01659__.js";
import _mod1712 from "../../../../../_runtime/metro/01712__.js";
import useBackPressHandlerDefault from "../../../routing/native/useBackPressHandler.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import useAnalyticsLocations from "../../../app_analytics/useAnalyticsLocations.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import useVideoControls from "../useVideoControls.tsx";
import MediaViewerDimensionsContext from "../MediaViewerDimensionsContext.tsx";
import DeviceOrientation from "../../../device/native/DeviceOrientation.tsx";
import StatusBarDefault from "../../../status_bar/native/components/StatusBar.android.tsx";
import HomeIndicatorDefault from "../../../voice_panel/native/HomeIndicator.tsx";
import MediaViewerEntranceJankExperiment from "../MediaViewerEntranceJankExperiment.tsx";
import useMediaViewerClosePositionDefault from "../useMediaViewerClosePosition.tsx";
import useMediaViewerPanGesture from "../useMediaViewerPanGesture.tsx";
import MediaViewerPagerDefault from "MediaViewerPager.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const _modDef1659 = _mod1659;
const useAnalyticsLocationsDefault = useAnalyticsLocations;

require = fn;
function handleOrientationChange() {
  if (closure_9) {
    const result = useVideoControls.unpauseCurrentVideoIfNeeded();
  }
}
function MediaViewer(arg0) {
  ({ onClose, syncer } = arg0);
  ({ onLongPress, originLayout, renderMedia, renderOverlay, swipeVelocityThreshold } = arg0);
  value = [AnalyticsLocationDefault.MEDIA_VIEWER];
  const tmp3 = useAnalyticsLocationsDefault;
  [tmp6, tmp7] = noop.useState(true);
  let tmp5 = _slicedToArray(noop.useState(true), 2);
  const mediaViewerDimensions = MediaViewerDimensionsContext.useMediaViewerDimensions();
  ({ width, height } = mediaViewerDimensions);
  ({ index, getSource } = syncer);
  const tmp10 = useMediaViewerClosePositionDefault({
    index,
    onClose,
    getSource,
    windowHeight: height,
    windowWidth: width,
  });
  const sharedValue = _mod1659.useSharedValue(0);
  const isMediaViewerEntranceJankFixEnabled =
    MediaViewerEntranceJankExperiment.useIsMediaViewerEntranceJankFixEnabled();
  const orientationListener = DeviceOrientation.useOrientationListener(handleOrientationChange);
  const mediaViewerPanGestureConfig = useMediaViewerPanGesture.useMediaViewerPanGestureConfig(
    tmp10,
    swipeVelocityThreshold,
    onClose,
  );
  const dismiss = mediaViewerPanGestureConfig.dismiss;
  ({ translatePos, isClosing } = mediaViewerPanGestureConfig);
  ({ isInteracting, overlayEnabled } = mediaViewerPanGestureConfig);
  let items1 = [dismiss, isClosing];
  useBackPressHandlerDefault(
    noop.useCallback(() => {
      if (!_undefined2.get()) {
        _undefined();
      }
      return true;
    }, items1),
  );
  const items2 = [
    closure_12,
    isMediaViewerEntranceJankFixEnabled,
    closure_10,
    sharedValue,
    _mod1659.interpolate,
    translatePos,
    tmp10,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24] = items2;
  class MediaViewerTsx1 {
    constructor() {
      backdrop = null;
      if (!closure_0) {
        tmp2 = closure_1;
        backdrop = closure_1.backdrop;
      }
      obj = {};
      merged = Object.assign(backdrop);
      value = closure_2.get();
      items = [, ,];
      items[0] = -closure_5;
      items[1] = 0;
      items[2] = closure_5;
      obj.opacity = Math.min(value, closure_3(closure_4.get(), items, [0, 1, 0]));
      return obj;
    }
  }
  const items3 = [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24];
  MediaViewerTsx1.__closure = items3;
  MediaViewerTsx1.__workletHash = 9666528360997;
  MediaViewerTsx1.__initData = tmp18;
  const obj8 = {};
  const animatedStyle = _mod1659.useAnimatedStyle(MediaViewerTsx1);
  let merged = Object.assign(StyleSheet.absoluteFillObject);
  obj8.backgroundColor = "transparent";
  const items4 = [
    closure_14,
    isClosing,
    overlayEnabled,
    isInteracting,
    timing_timing.withTiming,
    _mod1659.Easing,
    closure_13,
    _mod1712.scheduleOnRN,
    tmp7,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  [tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36] = items4;
  class MediaViewerTsx3 {
    constructor() {
      if (closure_0.get()) {
        obj1 = { opacity: null };
        obj1.opacity = 0;
        return obj1;
      } else {
        tmp = closure_1;
        if (closure_1.get()) {
          tmp2 = closure_2;
          if (!closure_2.get()) {
            tmp3 = closure_3;
            obj = { easing: null, duration: 150 };
            tmp4 = closure_4;
            obj.easing = closure_4.linear;
            num = 1;
            tmp5 = closure_3(1, obj);
          }
          tmp16 = tmp5;
        }
        obj4 = { easing: null, duration: 75 };
        tmp6 = closure_4;
        obj4.easing = closure_4.linear;
        tmp7 = closure_5;
        items = [, ,];
        items[0] = closure_5;
        tmp8 = closure_6;
        items[1] = closure_6;
        tmp9 = closure_7;
        items[2] = closure_7;
        closure_0 = undefined;
        closure_1 = undefined;
        tmp10 = items;
        [tmp11, tmp12, tmp13] = items;
        class MediaViewerTsx2 {
          constructor() {
            tmp = closure_0(closure_1, false);
            return;
          }
        }
        items1 = [,];
        items1[0] = tmp12;
        items1[1] = tmp13;
        MediaViewerTsx2.__closure = items1;
        num2 = 15511291801203;
        MediaViewerTsx2.__workletHash = 15511291801203;
        MediaViewerTsx2.__initData = tmp11;
        str = "respect-motion-settings";
        num3 = 0;
        tmp14 = obj4;
        tmp15 = MediaViewerTsx2;
        tmp5 = closure_3(0, obj4, "respect-motion-settings", MediaViewerTsx2);
      }
      return;
    }
  }
  const items5 = [tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36];
  MediaViewerTsx3.__closure = items5;
  MediaViewerTsx3.__workletHash = 1090128570772;
  MediaViewerTsx3.__initData = tmp28;
  const animatedStyle1 = _mod1659.useAnimatedStyle(MediaViewerTsx3);
  const tmp8Result = _mod1659;
  const items6 = [closure_15, overlayEnabled, isInteracting, _mod1712.scheduleOnRN, tmp7];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp38, tmp39, tmp40, tmp41, tmp42] = items6;
  class MediaViewerTsx4 {
    constructor() {
      value = closure_0.get();
      if (value) {
        tmp2 = closure_1;
        value = !closure_1.get();
      }
      if (value) {
        tmp3 = closure_2;
        tmp4 = closure_3;
        flag = true;
        tmp5 = closure_2(closure_3, true);
      }
      return;
    }
  }
  const items7 = [tmp39, tmp40, tmp41, tmp42];
  MediaViewerTsx4.__closure = items7;
  MediaViewerTsx4.__workletHash = 12989709664247;
  MediaViewerTsx4.__initData = tmp38;
  const derivedValue = _mod1659.useDerivedValue(MediaViewerTsx4);
  const tmp8Result3 = _mod1659;
  const items8 = [closure_16, isMediaViewerEntranceJankFixEnabled, closure_10, translatePos];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp44, tmp45, tmp46, tmp47] = items8;
  class MediaViewerTsx5 {
    constructor() {
      pan = null;
      if (!closure_0) {
        tmp2 = closure_1;
        pan = closure_1.pan;
      }
      obj = {};
      merged = Object.assign(pan);
      obj1 = { translateY: closure_2.get() };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items9 = [tmp45, tmp46, tmp47];
  MediaViewerTsx5.__closure = items9;
  MediaViewerTsx5.__workletHash = 9860653287522;
  MediaViewerTsx5.__initData = tmp44;
  const obj9 = { style: StyleSheet.absoluteFill, onAccessibilityEscape: dismiss, children: null };
  const animatedStyle2 = _mod1659.useAnimatedStyle(MediaViewerTsx5);
  const items10 = [metroImportDefault(StatusBarDefault, { barStyle: "light-content", hidden: !tmp6 }), , , ,];
  const obj11 = { style: null };
  const items11 = [closure_10.backdrop, animatedStyle];
  obj11.style = items11;
  items10[1] = metroImportDefault(_modDef1659.View, obj11);
  const obj12 = {
    style: null,
    children: metroImportDefault(MediaViewerPagerDefault, {
      entranceAnimationDriver: sharedValue,
      onLongPress,
      originLayout,
      panGestureConfig: mediaViewerPanGestureConfig,
      renderMedia,
      syncer,
    }),
  };
  const items12 = [closure_10.pan, animatedStyle2];
  obj12.style = items12;
  items10[2] = metroImportDefault(_modDef1659.View, obj12);
  const obj13 = { style: null, pointerEvents: null, children: null };
  const items13 = [_slicedToArray(noop.useState(obj8), 1)[0], animatedStyle1];
  obj13.style = items13;
  let str = "none";
  if (tmp6) {
    str = "box-none";
  }
  obj13.pointerEvents = str;
  obj13.children = renderOverlay(dismiss, overlayEnabled, sharedValue);
  items10[3] = metroImportDefault(_modDef1659.View, obj13);
  items10[4] = metroImportDefault(HomeIndicatorDefault, {});
  obj9.children = items10;
  const children = React5(hasOwnProperty, obj9);
  return metroImportDefault(useAnalyticsLocations.AnalyticsLocationProvider, {
    value: tmp3(value).analyticsLocations,
    children,
  });
}
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, StyleSheet } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const PlatformUtils = fn(1381);
let closure_9 = PlatformUtils.isAndroid();
let obj = { backdrop: null, pan: null };
let obj3 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.backgroundColor = "black";
obj.backdrop = obj3;
let obj4 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4.alignItems = "center";
obj4.justifyContent = "center";
obj.pan = obj4;
const styles = StyleSheet.create(obj);
let closure_12 = {
  code: "(function MediaViewerTsx1(){let[isEntranceJankFixEnabled,styles,entranceAnimationDriver,interpolate,translatePos,closePosition]=this.__closure;return{...(isEntranceJankFixEnabled?null:styles.backdrop),opacity:Math.min(entranceAnimationDriver.get(),interpolate(translatePos.get(),[-closePosition,0,closePosition],[0,1,0]))};})",
};
let closure_13 = {
  code: "(function MediaViewerTsx2(){let[scheduleOnRN,setShowHeader]=this.__closure;scheduleOnRN(setShowHeader,false);})",
};
let closure_14 = {
  code: "(function MediaViewerTsx3(){let[isClosing,overlayEnabled,isInteracting,withTiming,Easing,_worklet_15511291801203_init_data,scheduleOnRN,setShowHeader]=this.__closure;return{opacity:isClosing.get()?0:overlayEnabled.get()&&!isInteracting.get()?withTiming(1,{easing:Easing.linear,duration:150}):withTiming(0,{easing:Easing.linear,duration:75},'respect-motion-settings',function MediaViewerTsx2Factory([_worklet_15511291801203_init_data,scheduleOnRN,setShowHeader]){const MediaViewerTsx2=function(){scheduleOnRN(setShowHeader,false);};MediaViewerTsx2.__closure=[scheduleOnRN,setShowHeader];MediaViewerTsx2.__workletHash=15511291801203;MediaViewerTsx2.__initData=_worklet_15511291801203_init_data;return MediaViewerTsx2;}([_worklet_15511291801203_init_data,scheduleOnRN,setShowHeader]))};})",
};
let closure_15 = {
  code: "(function MediaViewerTsx4(){let[overlayEnabled,isInteracting,scheduleOnRN,setShowHeader]=this.__closure;if(overlayEnabled.get()&&!isInteracting.get()){scheduleOnRN(setShowHeader,true);}})",
};
let closure_16 = {
  code: "(function MediaViewerTsx5(){let[isEntranceJankFixEnabled,styles,translatePos]=this.__closure;return{...(isEntranceJankFixEnabled?null:styles.pan),transform:[{translateY:translatePos.get()}]};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/media_viewer/native/components/MediaViewer.tsx");

export default noop.memo(function MediaViewerWithProvider(arg0) {
  const obj = { children: null };
  const merged = Object.assign(arg0);
  obj.children = metroImportDefault(MediaViewer, {});
  return metroImportDefault(MediaViewerDimensionsContext.MediaViewerDimensionsProvider, obj);
});
