// discord_app/modules/media_viewer/native/components/MediaViewerPager.tsx
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import LegacyBaseButton from "../../../../../_runtime/07094_LegacyBaseButton.js";
import useMediaViewerSources from "../useMediaViewerSources.tsx";
import MediaViewerItemPresenterDefault from "MediaViewerItemPresenter.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const jsx = fn(21).jsx;
let closure_6 = {
  code: "(function MediaViewerPagerTsx1(){let[zoomScale,isClosing]=this.__closure;return zoomScale.get()<=1&&!isClosing.get();})",
};
let closure_7 = {
  code: "(function MediaViewerPagerTsx2(_,manager){let[isPaging]=this.__closure;if(isPaging.get())manager.fail();})",
};
let closure_8 = { code: "(function MediaViewerPagerTsx3(){let[zoomScale]=this.__closure;return zoomScale.get()>1;})" };
let closure_9 = {
  code: "(function MediaViewerPagerTsx4(isZoomed,previous){let[zoomed,isInteracting]=this.__closure;if(previous===isZoomed)return;zoomed.set(isZoomed);isInteracting.set(isZoomed);})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/media_viewer/native/components/MediaViewerPager.tsx");

export default noop.memo(function MediaViewerPager(entranceAnimationDriver) {
  entranceAnimationDriver = entranceAnimationDriver.entranceAnimationDriver;
  _require = entranceAnimationDriver;
  const onLongPress = entranceAnimationDriver.onLongPress;
  importDefault = onLongPress;
  const originLayout = entranceAnimationDriver.originLayout;
  ({ panGestureConfig, renderMedia } = entranceAnimationDriver);
  const syncer = entranceAnimationDriver.syncer;
  const index = syncer.index;
  const getSource = syncer.getSource;
  const zoomed = syncer.zoomed;
  pagerIndex = undefined;
  c11 = undefined;
  let mediaItemHasSpoiler;
  closure_13 = undefined;
  let ref;
  let ref1;
  let sharedValue;
  let overlayEnabled;
  let mediaViewerPanGesture;
  let callback1;
  let callback2;
  let callback3;
  ({ sources, firstIndex, usePagerProps } = syncer);
  const size = require("MediaViewerDimensionsContext").useMediaViewerDimensions();
  const width = size.width;
  const height = size.height;
  const pagerProps = usePagerProps();
  ({ onScrollWorklets, pagerIndex } = pagerProps);
  const tmp4 = renderMedia(
    index.useState(() => pagerIndex.get()),
    2,
  );
  const first = tmp4[0];
  const source = getSource(first);
  let flattenSourceResult;
  if (null != source) {
    flattenSourceResult = tmp(tmp2[4]).flattenSource(source);
    const tmpResult = tmp(tmp2[4]);
  }
  c11 = flattenSourceResult;
  let obj = require("MediaViewerDimensionsContext");
  mediaItemHasSpoiler = require("useMediaItemHasSpoiler").useMediaItemHasSpoiler(first);
  let channelId;
  const tmpResult7 = require("useMediaItemHasSpoiler");
  if (flattenSourceResult != null) {
    channelId = flattenSourceResult.channelId;
  }
  const tmp10Result = require("useShouldHideMediaOptions")(channelId);
  closure_13 = tmp10Result;
  const tmp10 = require("useShouldHideMediaOptions");
  ({
    width: width2,
    height: height2,
    maximumZoomScale,
  } = require("getMediaViewerStateForScreen")(width, height, source));
  ref = obj2.useRef(null);
  ref1 = obj2.useRef(undefined);
  const tmp13 = require("getMediaViewerStateForScreen")(width, height, source);
  sharedValue = require("../../../../../_runtime/metro/01660__.js").useSharedValue(false);
  const tmpResult8 = require("../../../../../_runtime/metro/01660__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01660__.js").useSharedValue(1);
  overlayEnabled = panGestureConfig.overlayEnabled;
  ({ isInteracting, isClosing } = panGestureConfig);
  const tmpResult9 = require("../../../../../_runtime/metro/01660__.js");
  items = [zoomed, sharedValue1, isClosing];
  _require = undefined;
  importDefault = undefined;
  [tmp18, tmp19, tmp20] = items;
  class MediaViewerPagerTsx1 {
    constructor() {
      tmp = closure_0.get() <= 1;
      if (tmp) {
        tmp2 = closure_1;
        tmp = !closure_1.get();
      }
      return tmp;
    }
  }
  let items1 = [tmp19, tmp20];
  MediaViewerPagerTsx1.__closure = items1;
  MediaViewerPagerTsx1.__workletHash = 2156756597178;
  MediaViewerPagerTsx1.__initData = tmp18;
  const derivedValue = require("../../../../../_runtime/metro/01660__.js").useDerivedValue(MediaViewerPagerTsx1);
  const tmpResult10 = require("../../../../../_runtime/metro/01660__.js");
  mediaViewerPanGesture = require("useMediaViewerPanGesture").useMediaViewerPanGesture(panGestureConfig, derivedValue);
  const effect = obj2.useEffect(() => entranceAnimationDriver(originLayout[10]).dismissKeyboard(), []);
  const items2 = [first, width, height, mediaItemHasSpoiler];
  const effect1 = obj2.useEffect(() => {
    const current = ref.current;
    if (current != null) {
      current.unzoom({ animated: false });
    }
  }, items2);
  const items3 = [mediaViewerPanGesture, sharedValue];
  const items4 = [mediaItemHasSpoiler, first, zoomed, overlayEnabled];
  const callback = obj2.useCallback((simultaneousWithExternalGesture, simultaneousWithExternalGesture2) => {
    const Gesture = LegacyBaseButton.Gesture;
    const result = simultaneousWithExternalGesture.simultaneousWithExternalGesture(ref1, mediaViewerPanGesture);
    items = [closure_7, sharedValue];
    c0 = undefined;
    [tmp3, tmp4] = items;
    class MediaViewerPagerTsx2 {
      constructor(arg0, arg1) {
        if (closure_0.get()) {
          tmp = simultaneousWithExternalGesture2;
          failResult = simultaneousWithExternalGesture2.fail();
        }
        return;
      }
    }
    const items1 = [tmp4];
    MediaViewerPagerTsx2.__closure = items1;
    MediaViewerPagerTsx2.__workletHash = 6628945464135;
    MediaViewerPagerTsx2.__initData = tmp3;
    return Gesture.Simultaneous(
      result.onTouchesDown(MediaViewerPagerTsx2),
      simultaneousWithExternalGesture2.simultaneousWithExternalGesture(ref1, mediaViewerPanGesture),
    );
  }, items3);
  callback1 = obj2.useCallback(() => {
    if (mediaItemHasSpoiler) {
      useMediaViewerSources.removeSpoiler(first);
    } else if (!zoomed.get()) {
      const result = overlayEnabled.set(!overlayEnabled.get());
    }
  }, items4);
  const items5 = [zoomed];
  callback2 = obj2.useCallback((arg0) => {
    ({ x, y } = arg0);
    const current = ref.current;
    if (zoomed.get()) {
      if (current != null) {
        current.unzoom();
      }
    } else if (current != null) {
      const point = { x, y };
      current.zoomTo(point);
    }
  }, items5);
  const items6 = [tmp10Result, onLongPress];
  callback3 = obj2.useCallback(() => {
    if (!closure_13) {
      if (c1 != null) {
        tmp();
      }
    }
  }, items6);
  const items7 = [mediaItemHasSpoiler, , , , ,];
  let obscure;
  if (flattenSourceResult != null) {
    obscure = flattenSourceResult.obscure;
  }
  items7[1] = obscure;
  items7[2] = callback2;
  items7[3] = callback1;
  items7[4] = callback3;
  items7[5] = mediaViewerPanGesture;
  const callback4 = obj2.useCallback((onFinalizeResult) => {
    let num = 10;
    if (obj.isAndroid()) {
      num = 20;
    }
    const Gesture = LegacyBaseButton.Gesture;
    obj = PlatformUtils;
    const TapResult = Gesture.Tap();
    const runOnJSResult = Gesture.Tap().runOnJS(true);
    const enabledResult = Gesture.Tap().runOnJS(true).enabled(!mediaItemHasSpoiler);
    const numberOfTapsResult = Gesture.Tap().runOnJS(true).enabled(!mediaItemHasSpoiler).numberOfTaps(2);
    const maxDistanceResult = Gesture.Tap()
      .runOnJS(true)
      .enabled(!mediaItemHasSpoiler)
      .numberOfTaps(2)
      .maxDistance(num);
    const Gesture2 = LegacyBaseButton.Gesture;
    const onStartResult = Gesture.Tap()
      .runOnJS(true)
      .enabled(!mediaItemHasSpoiler)
      .numberOfTaps(2)
      .maxDistance(num)
      .onStart(callback2);
    const TapResult1 = Gesture2.Tap();
    let tmp5 = !mediaItemHasSpoiler;
    if (mediaItemHasSpoiler) {
      let obscure;
      if (_undefined2 != null) {
        obscure = _undefined2.obscure;
      }
      tmp5 = true !== obscure;
    }
    const runOnJSResult1 = Gesture2.Tap().runOnJS(true);
    const enabledResult1 = Gesture2.Tap().runOnJS(true).enabled(tmp5);
    const maxDistanceResult1 = Gesture2.Tap().runOnJS(true).enabled(tmp5).maxDistance(num);
    const Gesture3 = LegacyBaseButton.Gesture;
    const onStartResult1 = Gesture2.Tap().runOnJS(true).enabled(tmp5).maxDistance(num).onStart(callback1);
    const LongPressResult = Gesture3.LongPress();
    const runOnJSResult2 = Gesture3.LongPress().runOnJS(true);
    const enabledResult2 = Gesture3.LongPress().runOnJS(true).enabled(!mediaItemHasSpoiler);
    const Gesture4 = LegacyBaseButton.Gesture;
    const Gesture5 = LegacyBaseButton.Gesture;
    const onStartResult2 = Gesture3.LongPress().runOnJS(true).enabled(!mediaItemHasSpoiler).onStart(callback3);
    const Gesture6 = LegacyBaseButton.Gesture;
    return Gesture4.Simultaneous(
      Gesture5.Race(onFinalizeResult, mediaViewerPanGesture),
      Gesture6.Exclusive(onStartResult, onStartResult1),
      onStartResult2,
    );
  }, items7);
  const tmpResult11 = require("useMediaViewerPanGesture");
  const items8 = [height, sharedValue1];
  _require = undefined;
  [tmp31, tmp32] = items8;
  class MediaViewerPagerTsx3 {
    constructor() {
      return closure_0.get() > 1;
    }
  }
  const items9 = [tmp32];
  MediaViewerPagerTsx3.__closure = items9;
  MediaViewerPagerTsx3.__workletHash = 14562595785907;
  MediaViewerPagerTsx3.__initData = tmp31;
  const items10 = [pagerIndex, zoomed, isInteracting];
  _require = undefined;
  importDefault = undefined;
  [tmp33, tmp34, tmp35] = items10;
  class MediaViewerPagerTsx4 {
    constructor(arg0, arg1) {
      if (arg1 !== entranceAnimationDriver) {
        tmp = closure_0;
        result = closure_0.set(entranceAnimationDriver);
        tmp3 = closure_1;
        result1 = closure_1.set(entranceAnimationDriver);
      }
      return;
    }
  }
  const items11 = [tmp34, tmp35];
  MediaViewerPagerTsx4.__closure = items11;
  MediaViewerPagerTsx4.__workletHash = 3436017293841;
  MediaViewerPagerTsx4.__initData = tmp33;
  const animatedReaction = require("../../../../../_runtime/metro/01660__.js").useAnimatedReaction(
    MediaViewerPagerTsx3,
    MediaViewerPagerTsx4,
  );
  const items12 = [entranceAnimationDriver, getSource, originLayout, overlayEnabled, renderMedia, index, width, height];
  const callback5 = obj2.useCallback((index) => {
    const obj = {
      selectedIndex: index,
      index,
      source: getSource(index),
      originLayout,
      renderMedia,
      windowWidth: width,
      windowHeight: height,
      entranceAnimationDriver,
      overlayEnabled,
    };
    return jsx(MediaViewerItemPresenterDefault, {
      selectedIndex: index,
      index,
      source: getSource(index),
      originLayout,
      renderMedia,
      windowWidth: width,
      windowHeight: height,
      entranceAnimationDriver,
      overlayEnabled,
    });
  }, items12);
  const obj3 = {
    ref,
    zoomScale: sharedValue1,
    onCreateGesture: callback,
    gestureEnabled: !mediaItemHasSpoiler,
    contentWidth: width2,
    contentHeight: height2,
    maximumZoomScale,
    children: null,
  };
  const tmpResult12 = require("../../../../../_runtime/metro/01660__.js");
  const obj4 = {};
  const tmp9Result = require("ZoomLayoutGesture");
  const merged = Object.assign(onScrollWorklets);
  obj4.selectedPage = pagerIndex;
  obj4.onPageChanged = tmp4[1];
  obj4.isPaging = sharedValue;
  obj4.firstPage = firstIndex;
  obj4.pageCount = sources.length;
  obj4.onCreateGesture = callback4;
  obj4.onRenderPage = callback5;
  obj4.width = width;
  obj4.height = height;
  obj4.gestureRef = ref1;
  obj4.gestureEnabled = derivedValue;
  obj3.children = getSource(require("ZoomLayoutPager"), obj4);
  return getSource(tmp9Result, obj3);
});
