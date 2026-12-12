// discord_app/design/components/AnimatedAsset/native/AnimatedAsset.tsx
import utils_PlatformUtils from "../../../../../discord_common/js/shared/utils/PlatformUtils.tsx";
import AccessibilityPreferencesContext from "../../../../../discord_common/js/packages/design/components/AccessibilityPreferencesContext/AccessibilityPreferencesContext.tsx";
import AnimatedAssetAndroidMaskedVideoExperiment from "../../../../modules/design/AnimatedAssetAndroidMaskedVideoExperiment.tsx";
import AnimatedAssetSelection from "../AnimatedAssetSelection.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function AnimatedAssetInMaskedVideoExperiment(arg0) {
  const obj2 = {};
  const isAnimatedAssetAndroidMaskedVideoEnabled =
    AnimatedAssetAndroidMaskedVideoExperiment.useIsAnimatedAssetAndroidMaskedVideoEnabled("AnimatedAsset");
  const merged = Object.assign(arg0);
  obj2.allowMaskedVideo = isAnimatedAssetAndroidMaskedVideoEnabled;
  return React5(AnimatedAssetMedia, obj2);
}
function AnimatedAssetMedia(fit) {
  ({ allowMaskedVideo, asset } = fit);
  str = fit.fit;
  ({ width, height, aspectRatio } = fit);
  if (str === undefined) {
    str = "crop";
  }
  let anchor = fit.anchor;
  if (anchor === undefined) {
    let str2 = asset.anchor;
    if (str2 == null) {
      str2 = "center";
    }
    anchor = str2;
  }
  let padColor = fit.padColor;
  if (padColor === undefined) {
    let str3 = asset.padColor;
    if (str3 == null) {
      str3 = "transparent";
    }
    padColor = str3;
  }
  let flag = fit.autoPlay;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = fit.loop;
  if (flag2 === undefined) {
    flag2 = true;
  }
  let flag3 = fit.paused;
  if (flag3 === undefined) {
    flag3 = false;
  }
  let flag4 = fit.pauseWhenOffscreen;
  if (flag4 === undefined) {
    flag4 = true;
  }
  ({ onEnded, onLoad } = fit);
  const onError = fit.onError;
  const prop = fit["aria-hidden"];
  _slicedToArray = undefined;
  noop = undefined;
  allowMaskedVideo = undefined;
  closure_7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  closure_12 = undefined;
  let isProxy;
  let callback2;
  const tmp4 = closure_15();
  let enabled = noop.useContext(asset(onError[4]).AccessibilityPreferencesContext).reducedMotion.enabled;
  [tmp9, c3] = noop.useState(null);
  const tmp10 = _slicedToArray(noop.useState(null), 2);
  noop = tmp11;
  const tmp12 = _slicedToArray(noop.useState(null), 2);
  PixelRatio = tmp13;
  if (allowMaskedVideo) {
    allowMaskedVideo = tmp12[0] !== asset;
  }
  items = [asset, allowMaskedVideo];
  const memo = obj.useMemo(
    () => AnimatedAssetSelection.selectFormats(asset, str, { maskedVideo: allowMaskedVideo }),
    items,
  );
  const tmp7Result = _slicedToArray(noop.useState(undefined), 2);
  closure_7 = tmp16;
  let size = { asset, width, height, aspectRatio, fit: str, pixelRatio: PixelRatio.get(), measured: tmp7Result[0] };
  const obj3 = PixelRatio;
  const tmp8 = _slicedToArray(noop.useState(null), 2);
  const obj2 = {};
  const merged = Object.assign(size);
  obj2.anchor = anchor;
  obj2.padColor = padColor;
  const animatedAssetLayout = asset(onError[8]).getAnimatedAssetLayout(obj2);
  const tmp5Result = asset(onError[8]);
  const obj4 = {};
  const merged1 = Object.assign(size);
  obj4.usePlainPoster = tmp10[0] === asset;
  const animatedAssetPoster = asset(onError[9]).getAnimatedAssetPoster(obj4);
  const mediaRect = animatedAssetLayout.mediaRect;
  ({ renderer, renderer: renderer2 } = memo);
  const tmp5Result5 = asset(onError[9]);
  [tmp22, tmp23] = noop.useState(null);
  c8 = tmp23;
  let asset1;
  if (tmp22 != null) {
    asset1 = tmp22.asset;
  }
  let num = 0;
  if (asset1 === asset) {
    num = tmp22.width;
  }
  let tmp25 = "image" === renderer;
  if (tmp25) {
    const mediaPixelWidth = animatedAssetLayout.mediaPixelWidth;
    let pickWebpSizeResult;
    if (null != mediaPixelWidth) {
      let webpSizes = asset.webpSizes;
      if (webpSizes == null) {
        webpSizes = [];
      }
      const _Math = Math;
      pickWebpSizeResult = asset(tmp6[7]).pickWebpSize(webpSizes, Math.max(mediaPixelWidth * obj3.get(), num));
      const tmp5Result6 = asset(tmp6[7]);
    }
  }
  const tmp7Result3 = _slicedToArray(noop.useState(null), 2);
  [tmp30, tmp31] = noop.useState(null);
  c9 = tmp31;
  let asset2;
  if (tmp30 != null) {
    asset2 = tmp30.asset;
  }
  let num2 = 0;
  if (asset2 === asset) {
    num2 = tmp30.width;
  }
  let tmp33 = "masked-video" === renderer2;
  if (tmp33) {
    const mediaPixelWidth2 = animatedAssetLayout.mediaPixelWidth;
    let pickMaskedVideoSizeResult;
    if (null != mediaPixelWidth2) {
      let maskedVideoSizes = asset.maskedVideoSizes;
      if (maskedVideoSizes == null) {
        maskedVideoSizes = [];
      }
      const _Math2 = Math;
      pickMaskedVideoSizeResult = asset(tmp6[7]).pickMaskedVideoSize(
        maskedVideoSizes,
        Math.max(mediaPixelWidth2 * closure_17, num2),
      );
      const tmp5Result7 = asset(tmp6[7]);
    }
  }
  let tmp39 = null == mediaRect;
  if (!tmp39) {
    if (tmp25) {
      tmp25 = null == tmp26;
    }
    tmp39 = tmp25;
  }
  if (!tmp39) {
    if (tmp33) {
      tmp33 = null == tmp34;
    }
    tmp39 = tmp33;
  }
  if (tmp39) {
    tmp39 = !enabled;
  }
  if (tmp39) {
    tmp39 = tmp38;
  }
  if (!enabled) {
    enabled = !tmp38;
  }
  if (!enabled) {
    enabled = tmp39;
  }
  let tmp40;
  if (!enabled) {
    tmp40 = tmp26;
  }
  c10 = tmp40;
  let tmp41;
  if (!enabled) {
    tmp41 = tmp34;
  }
  c11 = tmp41;
  closure_12 = tmp42;
  let tmp43 = !tmp42;
  isProxy = tmp43;
  if (null == tmp40) {
    isProxy = animatedAssetPoster.isProxy;
  }
  if (null == tmp40) {
    tmp43 = null == animatedAssetPoster.url;
  }
  if (!flag3) {
    flag3 = !flag;
  }
  if (null == mediaRect) {
    let absoluteFill = allowMaskedVideo.absoluteFill;
  } else {
    absoluteFill = [tmp4.media, mediaRect];
  }
  let str4 = "cover";
  if (null == mediaRect) {
    str4 = closure_16[str];
  }
  const items1 = [tmp7Result[1]];
  const items2 = [asset, tmp40, onLoad, tmp23];
  const callback = obj.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    let width = layout.width;
    const height = layout.height;
    if (!tmp) {
      closure_7((arg0) => {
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
    if (null != c10) {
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
  const items4 = [asset, tmp41, onLoad, tmp31];
  const items5 = [asset, onError, tmp12[1]];
  const callback3 = obj.useCallback(() => {
    if (null != c11) {
      const obj = { asset, width: tmp.width };
      _undefined3(obj);
    }
    if (onLoad != null) {
      tmp5();
    }
  }, items4);
  const items6 = [asset, null != tmp40, isProxy, callback2, onError, tmp10[1]];
  const callback4 = obj.useCallback(() => {
    closure_5(asset);
    if ("poster" === obj.selectFormats(asset, str).renderer) {
      if (onError != null) {
        onError();
      }
    }
  }, items5);
  const callback5 = obj.useCallback(() => {
    if (closure_12) {
      callback2();
    } else if (isProxy) {
      closure_4(asset);
    } else if (onError != null) {
      tmp2();
    }
  }, items6);
  if (!enabled) {
    if ("video" === memo.renderer) {
      const videoFormatUrl = asset(tmp6[7]).getVideoFormatUrl(asset, memo.formats[0]);
      const obj5 = {
        style: absoluteFill,
        source: null,
        poster: null,
        posterResizeMode: null,
        resizeMode: null,
        muted: true,
        repeat: null,
        paused: null,
        pauseWhileAppInactive: null,
        disableFocus: true,
        mixWithOthers: "mix",
        preventsDisplaySleepDuringVideoPlayback: false,
        ariaHidden: true,
        importantForAccessibility: "no-hide-descendants",
        onLoad: null,
        onEnd: null,
        onError: null,
      };
      let posterUrl = videoFormatUrl;
      if (videoFormatUrl == null) {
        posterUrl = asset.posterUrl;
      }
      const obj6 = { uri: posterUrl };
      obj5.source = obj6;
      obj5.poster = animatedAssetPoster.url;
      obj5.posterResizeMode = str4;
      obj5.resizeMode = str4;
      obj5.repeat = flag2;
      obj5.paused = flag3;
      obj5.pauseWhileAppInactive = flag4;
      obj5.onLoad = onLoad;
      obj5.onEnd = onEnded;
      obj5.onError = callback2;
      let tmp62Result = c8(asset(tmp6[10]).VideoComponent, obj5, videoFormatUrl);
      const tmp5Result8 = asset(tmp6[7]);
    }
    const obj7 = {
      style: null,
      onLayout: null,
      accessible: null,
      role: null,
      "aria-label": null,
      "aria-hidden": null,
      importantForAccessibility: null,
      children: null,
    };
    const items7 = [tmp4.container, animatedAssetLayout.boxStyle];
    obj7.style = items7;
    obj7.onLayout = callback;
    obj7.accessible = !prop;
    obj7.role = "img";
    obj7["aria-label"] = fit["aria-label"];
    obj7["aria-hidden"] = prop;
    let str7;
    if (prop) {
      str7 = "no-hide-descendants";
    }
    obj7.importantForAccessibility = str7;
    const obj8 = { rects: animatedAssetLayout.padRects, padColor };
    const items8 = [c8(isProxy, obj8), tmp62Result];
    obj7.children = items8;
    return c10(closure_7, obj7);
  }
  if (null != tmp41) {
    let tmp64 = null;
    if (tmp61) {
      const obj9 = {
        style: absoluteFill,
        source: null,
        resizeMode: null,
        accessible: false,
        importantForAccessibility: "no-hide-descendants",
      };
      const obj10 = { uri: animatedAssetPoster.url };
      obj9.source = obj10;
      obj9.resizeMode = str4;
      tmp64 = c8(onLoad(tmp6[11]), obj9);
    }
    const obj11 = { children: null };
    const items9 = [tmp64];
    const obj12 = {
      style: absoluteFill,
      sourceUri: tmp41.url,
      paused: flag3,
      repeat: flag2,
      accessible: false,
      importantForAccessibility: "no-hide-descendants",
      onReady: callback3,
      onEnd: onEnded,
      onError: callback4,
    };
    items9[1] = c8(onLoad(tmp6[12]), obj12, tmp41.url);
    obj11.children = items9;
    tmp62Result = c10(c9, obj11);
    tmp61 = num2 !== tmp41.width && null != animatedAssetPoster.url;
  } else if (!tmp43) {
    const obj13 = {
      style: absoluteFill,
      source: null,
      resizeMode: null,
      autoPlay: null,
      paused: null,
      enableAnimation: null,
      accessible: false,
      importantForAccessibility: "no-hide-descendants",
      onLoad: null,
      onError: null,
    };
    let url;
    if (tmp40 != null) {
      url = tmp40.url;
    }
    if (url == null) {
      url = animatedAssetPoster.url;
    }
    const obj14 = { uri: url };
    obj13.source = obj14;
    obj13.resizeMode = str4;
    let tmp57 = tmp42;
    if (tmp42) {
      tmp57 = flag;
    }
    obj13.autoPlay = tmp57;
    let tmp58;
    if (tmp42) {
      tmp58 = flag3;
    }
    obj13.paused = tmp58;
    obj13.enableAnimation = tmp42;
    let tmp59;
    if (!tmp39) {
      tmp59 = callback1;
    }
    obj13.onLoad = tmp59;
    let tmp60;
    if (!tmp39) {
      tmp60 = callback5;
    }
    obj13.onError = tmp60;
    tmp62Result = c8(onLoad(tmp6[11]), obj13);
    const tmp55 = onLoad(tmp6[11]);
  }
  const tmp7Result4 = _slicedToArray(noop.useState(null), 2);
}
function PadBands(rects) {
  rects = rects.rects;
  _require = closure_15();
  const backgroundColor = require("useAnimatedAssetPadColor").useAnimatedAssetPadColor(rects.padColor);
  return rects.map((left) => {
    const obj = { style: null };
    items = [media.media, left, { backgroundColor }];
    obj.style = items;
    return React5(metroImportDefault, obj, "" + left.left + "," + left.top);
  });
}
get_ActivityIndicator = fn(17);
let PixelRatio = get_ActivityIndicator.PixelRatio;
({ StyleSheet: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, Fragment: closure_9, jsxs: closure_10 } = jsxProd);
const PlatformUtils = fn(1361);
let str = "android";
if (PlatformUtils.isIOS()) {
  str = "ios";
}
const createStyles = fn(5244);
let closure_15 = createStyles.createStyles({ container: { overflow: "hidden" }, media: { position: "absolute" } });
let closure_16 = { crop: "cover", pad: "contain" };
let closure_17 = Math.min(PixelRatio.get(), 2);
let size = fn(2);
const result = size.fileFinishedImporting("design/components/AnimatedAsset/native/AnimatedAsset.tsx");

export function AnimatedAsset(asset) {
  if (obj.isAndroid()) {
    if (!noop.useContext(AccessibilityPreferencesContext.AccessibilityPreferencesContext).reducedMotion.enabled) {
      const maskedVideoSizes = asset.asset.maskedVideoSizes;
      let num;
      if (maskedVideoSizes != null) {
        num = maskedVideoSizes.length;
      }
      if (num == null) {
        num = 0;
      }
      if (num > 0) {
        const obj2 = {};
        const merged = Object.assign(asset);
        let tmp7 = React5(AnimatedAssetInMaskedVideoExperiment, obj2);
      }
      return tmp7;
    }
  }
  const obj3 = {};
  const merged1 = Object.assign(asset);
  obj3.allowMaskedVideo = false;
  tmp7 = React5(AnimatedAssetMedia, obj3);
  obj = utils_PlatformUtils;
}
