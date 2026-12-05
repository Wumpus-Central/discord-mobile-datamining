// discord_app/design/components/AnimatedAsset/native/AnimatedAsset.tsx
import AnimatedAssetSelection from "../AnimatedAssetSelection.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function PadBands(rects) {
  rects = rects.rects;
  _require = closure_12();
  const backgroundColor = require("useAnimatedAssetPadColor").useAnimatedAssetPadColor(rects.padColor);
  return rects.map((left) => {
    const obj = { style: null };
    items = [media.media, left, { backgroundColor }];
    obj.style = items;
    return React5(metroImportDefault, obj, "" + left.left + "," + left.top);
  });
}
get_ActivityIndicator = fn(17);
({ PixelRatio: hasOwnProperty, StyleSheet: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const PlatformUtils = fn(1361);
let str = "android";
if (PlatformUtils.isIOS()) {
  str = "ios";
}
const createStyles = fn(5186);
let closure_12 = createStyles.createStyles({ container: { overflow: "hidden" }, media: { position: "absolute" } });
let closure_13 = { crop: "cover", pad: "contain" };
let size = fn(2);
const result = size.fileFinishedImporting("design/components/AnimatedAsset/native/AnimatedAsset.tsx");

export function AnimatedAsset(asset) {
  asset = asset.asset;
  str = asset.fit;
  ({ width, height, aspectRatio } = asset);
  if (str === undefined) {
    str = "crop";
  }
  let anchor = asset.anchor;
  if (anchor === undefined) {
    let str2 = asset.anchor;
    if (str2 == null) {
      str2 = "center";
    }
    anchor = str2;
  }
  let padColor = asset.padColor;
  if (padColor === undefined) {
    let str3 = asset.padColor;
    if (str3 == null) {
      str3 = "transparent";
    }
    padColor = str3;
  }
  let flag = asset.autoPlay;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = asset.loop;
  if (flag2 === undefined) {
    flag2 = true;
  }
  let flag3 = asset.paused;
  if (flag3 === undefined) {
    flag3 = false;
  }
  let flag4 = asset.pauseWhenOffscreen;
  if (flag4 === undefined) {
    flag4 = true;
  }
  const onLoad = asset.onLoad;
  const onError = asset.onError;
  const prop = asset["aria-hidden"];
  _slicedToArray = undefined;
  noop = undefined;
  c7 = undefined;
  closure_8 = undefined;
  let isProxy;
  let callback2;
  ({ onEnded, aria-label: tmp3 } = asset);
  const tmp5 = closure_12();
  let enabled = noop.useContext(asset(onError[4]).AccessibilityPreferencesContext).reducedMotion.enabled;
  [tmp9, c3] = noop.useState(null);
  const tmp10 = _slicedToArray(noop.useState(null), 2);
  noop = tmp11;
  items = [asset];
  const memo = noop.useMemo(() => AnimatedAssetSelection.selectFormats(asset, str), items);
  const tmp13 = _slicedToArray(noop.useState(undefined), 2);
  closure_5 = tmp14;
  let size = { asset, width, height, aspectRatio, fit: str, pixelRatio: closure_5.get(), measured: tmp13[0] };
  const obj3 = closure_5;
  const tmp8 = _slicedToArray(noop.useState(null), 2);
  const obj2 = {};
  const merged = Object.assign(size);
  obj2.anchor = anchor;
  obj2.padColor = padColor;
  const animatedAssetLayout = asset(onError[6]).getAnimatedAssetLayout(obj2);
  const obj4 = asset(onError[6]);
  const obj5 = {};
  const merged1 = Object.assign(size);
  obj5.usePlainPoster = tmp10[0] === asset;
  const animatedAssetPoster = asset(onError[7]).getAnimatedAssetPoster(obj5);
  const mediaRect = animatedAssetLayout.mediaRect;
  const obj6 = asset(onError[7]);
  [tmp20, tmp21] = noop.useState(null);
  absoluteFill = tmp21;
  let asset1;
  if (tmp20 != null) {
    asset1 = tmp20.asset;
  }
  let num = 0;
  if (asset1 === asset) {
    num = tmp20.width;
  }
  let tmp23 = "image" === memo.renderer;
  if (tmp23) {
    const mediaPixelWidth = animatedAssetLayout.mediaPixelWidth;
    let pickWebpSizeResult;
    if (null != mediaPixelWidth) {
      let webpSizes = asset.webpSizes;
      if (webpSizes == null) {
        webpSizes = [];
      }
      const _Math = Math;
      pickWebpSizeResult = tmp6(tmp7[5]).pickWebpSize(webpSizes, Math.max(mediaPixelWidth * obj3.get(), num));
      const tmp6Result = tmp6(tmp7[5]);
    }
  }
  let tmp28 = null == mediaRect;
  if (!tmp28) {
    if (tmp23) {
      tmp23 = null == tmp24;
    }
    tmp28 = tmp23;
  }
  if (tmp28) {
    tmp28 = !enabled;
  }
  if (tmp28) {
    tmp28 = tmp27;
  }
  if (!enabled) {
    enabled = !tmp27;
  }
  if (!enabled) {
    enabled = tmp28;
  }
  let tmp29;
  if (!enabled) {
    tmp29 = tmp24;
  }
  c7 = tmp29;
  closure_8 = tmp30;
  let tmp31 = !tmp30;
  isProxy = tmp31;
  if (null == tmp29) {
    isProxy = animatedAssetPoster.isProxy;
  }
  if (null == tmp29) {
    tmp31 = null == animatedAssetPoster.url;
  }
  if (!flag3) {
    flag3 = !flag;
  }
  if (null == mediaRect) {
    absoluteFill = absoluteFill.absoluteFill;
  } else {
    absoluteFill = [tmp5.media, mediaRect];
  }
  let str4 = "cover";
  if (null == mediaRect) {
    str4 = closure_13[str];
  }
  const items1 = [tmp13[1]];
  const items2 = [asset, tmp29, onLoad, tmp21];
  const callback = obj.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    let width = layout.width;
    const height = layout.height;
    if (!tmp) {
      closure_5((arg0) => {
        let size = arg0;
        width = undefined;
        if (arg0 != null) {
          width = size.width;
        }
        if (width !== width) {
          const size1 = { width: tmp2, height };
          size = size1;
        }
        return size;
      });
    }
    tmp = width <= 0 || height <= 0;
  }, items1);
  const items3 = [asset, onError];
  const callback1 = obj.useCallback(() => {
    if (null != c7) {
      const obj = { asset, width: tmp.width };
      _undefined2(obj);
    }
    if (onLoad != null) {
      tmp5();
    }
  }, items2);
  callback2 = obj.useCallback(() => {
    _undefined(asset);
    if (onError != null) {
      onError();
    }
  }, items3);
  const items4 = [asset, null != tmp29, isProxy, callback2, onError, tmp10[1]];
  const callback3 = obj.useCallback(() => {
    if (closure_8) {
      callback2();
    } else if (isProxy) {
      closure_4(asset);
    } else if (onError != null) {
      tmp2();
    }
  }, items4);
  if (!enabled) {
    if ("video" === memo.renderer) {
      const videoFormatUrl = tmp6(tmp7[5]).getVideoFormatUrl(asset, memo.formats[0]);
      const obj7 = { style: absoluteFill, source: null, poster: null, posterResizeMode: null, resizeMode: null, muted: true, repeat: null, paused: null, pauseWhileAppInactive: null, disableFocus: true, mixWithOthers: "mix", preventsDisplaySleepDuringVideoPlayback: false, ariaHidden: true, importantForAccessibility: "no-hide-descendants", onLoad: null, onEnd: null, onError: null };
      let posterUrl = videoFormatUrl;
      if (videoFormatUrl == null) {
        posterUrl = asset.posterUrl;
      }
      const obj8 = { uri: posterUrl };
      obj7.source = obj8;
      obj7.poster = animatedAssetPoster.url;
      obj7.posterResizeMode = str4;
      obj7.resizeMode = str4;
      obj7.repeat = flag2;
      obj7.paused = flag3;
      obj7.pauseWhileAppInactive = flag4;
      obj7.onLoad = onLoad;
      obj7.onEnd = onEnded;
      obj7.onError = callback2;
      let tmp39Result = closure_8(tmp6(tmp7[8]).VideoComponent, obj7, videoFormatUrl);
      const tmp6Result2 = tmp6(tmp7[5]);
    }
    const obj9 = { style: null, onLayout: null, accessible: null, role: null, "aria-label": null, "aria-hidden": null, importantForAccessibility: null, children: null };
    const items5 = [tmp5.container, animatedAssetLayout.boxStyle];
    obj9.style = items5;
    obj9.onLayout = callback;
    obj9.accessible = !prop;
    obj9.role = "img";
    obj9["aria-label"] = tmp3;
    obj9["aria-hidden"] = prop;
    let str7;
    if (prop) {
      str7 = "no-hide-descendants";
    }
    obj9.importantForAccessibility = str7;
    const obj10 = { rects: animatedAssetLayout.padRects, padColor };
    const items6 = [closure_8(callback2, obj10), tmp39Result];
    obj9.children = items6;
    return isProxy(c7, obj9);
  }
  if (!tmp31) {
    const obj11 = { style: absoluteFill, source: null, resizeMode: null, autoPlay: null, paused: null, enableAnimation: null, accessible: false, importantForAccessibility: "no-hide-descendants", onLoad: null, onError: null };
    let url;
    if (tmp29 != null) {
      url = tmp29.url;
    }
    if (url == null) {
      url = animatedAssetPoster.url;
    }
    const obj12 = { uri: url };
    obj11.source = obj12;
    obj11.resizeMode = str4;
    let tmp43 = tmp30;
    if (tmp30) {
      tmp43 = flag;
    }
    obj11.autoPlay = tmp43;
    let tmp44;
    if (tmp30) {
      tmp44 = flag3;
    }
    obj11.paused = tmp44;
    obj11.enableAnimation = tmp30;
    let tmp45;
    if (!tmp28) {
      tmp45 = callback1;
    }
    obj11.onLoad = tmp45;
    let tmp46;
    if (!tmp28) {
      tmp46 = callback3;
    }
    obj11.onError = tmp46;
    tmp39Result = closure_8(onLoad(tmp7[9]), obj11);
    const tmp41 = onLoad(tmp7[9]);
  }
  const tmp19 = _slicedToArray(noop.useState(null), 2);
}