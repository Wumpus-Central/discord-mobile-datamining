// discord_app/modules/image_upload/ImageLoaderUtils.tsx
import URLUtilsDefault from "../../utils/URLUtils.tsx";
import AttachmentImageLadderExperiment from "AttachmentImageLadderExperiment.tsx";
import AttachmentImageLadder from "AttachmentImageLadder.tsx";
import privDefault from "../../../_runtime/01457_priv.js";
import networkAwareRetryDefault from "../network/networkAwareRetry.tsx";
import NetworkUtilsDefault from "../../utils/NetworkUtils.tsx";
import _modDef1493 from "../../../_runtime/metro/01493__.js";
import MediaAnimationUtils from "../media/MediaAnimationUtils.tsx";
import ImageUtils from "../../utils/ImageUtils.tsx";
import getDevicePixelRatioDefault from "../../utils/getDevicePixelRatio.native.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let closure_9 = async function _loadImageAsset(arg0) {
  closure_129_0 = url;
  const _AbortController = AbortController;
  const abortController = new AbortController();
  url.abortController = abortController;
  const signal = abortController.signal;
  closure_129_2 = signal;
  await networkAwareRetryDefault(
    () => {
      url = url.url;
      closure_1 = closure_1_2;
      return new Promise((arg0, arg1) => {
        src = arg0;
        closure_1 = arg1;
        function stop() {
          image.onload = null;
          image.onerror = null;
          image.removeAttribute("src");
        }
        const image = new globalThis.Image();
        image.onerror = () => {
          const removed = closure_1.removeEventListener("abort", stop);
          const error = new Error("Image failed to load");
          closure_1(error);
        };
        image.onload = () => {
          const removed = closure_1.removeEventListener("abort", stop);
          closure_0(image);
        };
        const listener = closure_1.addEventListener("abort", stop, { once: true });
        image.src = src;
      });
    },
    { maxAttempts: 6, jitter: true, onUserChange: "ignore", signal },
  );
  if (1 === tmp6) {
    c3 = 0;
    if (closure_129_2.aborted) {
      c4 = 3;
      return { value: "IconComponent", done: "IconComponent" };
    } else {
      closure_129_1 = null;
      (function handleImageLoad(arg0, arg1) {
        let size = arg0;
        closure_1 = arg1;
        ({ callbacks, url } = arg0);
        if (null == arg1) {
          closure_1_8.del(url);
        } else {
          size = { url, loaded: true, width: null, height: null };
          ({ width: obj.width, height: obj.height } = arg1);
          const result = closure_1_8.set(url, size);
        }
        if (null != callbacks) {
          const item = callbacks.forEach((fn) => fn(null == closure_1, size));
        }
      })(closure_129_0, closure_129_1);
      c4 = 3;
    }
  } else if (arg0 === 1) {
    c4 = 3;
    throw value;
  } else if (arg0 !== 2) {
    closure_129_1 = value;
    c3 = 0;
  }
  return value;
};
let closure_10 = async function _callbackWhenOnline(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c6 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_3 = tmp6;
          closure_131_0 = closure_0;
          closure_131_1 = closure_1;
          closure_131_2 = closure_2;
          c5 = 1;
          c4 = 2;
          c6 = 1;
          const obj5 = { value: NetworkUtilsDefault.awaitOnline(closure_2), done: false };
          return obj5;
        }
      } else if (1 === tmp6) {
        c5 = 0;
        c6 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        c5 = 0;
        if (!closure_131_2.aborted) {
          closure_131_0(false, closure_131_1);
        }
        c6 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp18) {
      if (tmp3 === c5) {
        c6 = tmp2;
        throw tmp18;
      } else {
        c4 = tmp;
      }
    }
  }
};
function getSrcWithWidthAndHeight(quality) {
  ({ src, sourceWidth, sourceHeight, format } = quality);
  ({ targetWidth, targetHeight } = quality);
  if (format === undefined) {
    format = null;
  }
  quality = quality.quality;
  if (quality === undefined) {
    quality = null;
  }
  let flag = quality.animated;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = quality.srcIsAnimated;
  if (flag2 === undefined) {
    flag2 = false;
  }
  if (!src.startsWith("data:image")) {
    if (!obj.isDiscordCdnUrl(src)) {
      [tmp8, tmp9] = src.split("?");
      const tmp7 = _slicedToArray(src.split("?"), 2);
      const parsed = _modDef1493.parse(tmp9);
      delete tmp2[tmp];
      items = [tmp8, parsed];
      const tmp4Result = _modDef1493;
      [tmp12, tmp13] = items;
      if (null != format) {
        tmp13.format = format;
      }
      if (null != quality) {
        tmp13.quality = quality;
      }
      if (flag) {
        flag = MediaAnimationUtils.needsAnimatedMediaProxyParam(src, flag2);
      }
      if (flag) {
        tmp13.animated = true;
        if (obj4.needsAnimatedWebPFormat(src)) {
          tmp13.format = "webp";
        }
        obj4 = MediaAnimationUtils;
      }
      const IMAGE_AVIF_RE = MediaAnimationUtils.IMAGE_AVIF_RE;
      if (IMAGE_AVIF_RE.test(src)) {
        tmp13.format = "webp";
      }
      const tmp11 = _slicedToArray(items, 2);
      const size1 = { width: targetWidth, height: targetHeight, maxWidth: maxHeight, maxHeight };
      const tmp17Result = ImageUtils;
      ({ width, height } = ImageUtils.fit(size1));
      if (width !== sourceWidth) {
        const tmp20 = (function getAttachmentLadderConfig(arg0) {
          try {
            const obj = { location: "ImageLoaderUtils.getSrcWithWidthAndHeight" };
            const attachmentImageLadderConfig = AttachmentImageLadderExperiment.getAttachmentImageLadderConfig(obj);
            let tmp5 = null;
            if (true === attachmentImageLadderConfig.enabled) {
              tmp5 = attachmentImageLadderConfig;
            }
            return tmp5;
          } catch (err) {
            return null;
          }
        })("ImageLoaderUtils.getSrcWithWidthAndHeight");
        let size = { width, height };
        if (null != tmp20) {
          const obj2 = {
            targetWidth: width,
            targetHeight: height,
            sourceWidth,
            sourceHeight,
            maxUpscale: null,
            ladder: null,
          };
          const tmp17Result3 = AttachmentImageLadder;
          obj2.maxUpscale = AttachmentImageLadder.getSnapDownMaxUpscale(tmp20, getDevicePixelRatioDefault());
          obj2.ladder = tmp20.ladder;
          size = tmp17Result3.snapAttachmentDimensions(obj2);
          const tmp17Result4 = AttachmentImageLadder;
        }
        if (!tmp21) {
          tmp13.width = size.width | 0;
          tmp13.height = size.height | 0;
        }
        tmp21 = size.width === sourceWidth && size.height === sourceHeight;
      }
      const fitResult = ImageUtils.fit(size1);
      let text = tmp12;
      if (!tmp4Result3.isEmpty(tmp13)) {
        _modDef1493;
        text = `${tmp12}?${obj11.stringify(tmp13)}`;
      }
      return text;
    }
    obj = URLUtilsDefault;
  }
  return src;
}
const Constants = fn(1071);
({ NOOP: hasOwnProperty, MEDIA_PROXY_MAX_TARGET_RESOLUTION: closure_6 } = Constants);
let closure_7 = [
  16, 20, 22, 24, 28, 32, 40, 44, 48, 56, 60, 64, 80, 96, 100, 128, 160, 240, 256, 300, 320, 480, 512, 600, 640, 1024,
  1280, 1536, 2048, 3072, 4096,
];
let closure_8 = new privDefault({ max: 1000 });
let size = fn(2);
let result = size.fileFinishedImporting("modules/image_upload/ImageLoaderUtils.tsx");

export const getDevicePixelRatio = getDevicePixelRatioDefault;
export function invalidateLoadedImage(arg0) {
  const peekResult = closure_8.peek(arg0);
  let loaded;
  if (peekResult != null) {
    loaded = peekResult.loaded;
  }
  if (true === loaded) {
    closure_8.del(arg0);
  }
}
export function isImageLoaded(arg0) {
  value = closure_8.get(arg0);
  return null != value && value.loaded;
}
export function loadImage(url, bind) {
  value = closure_8.get(url);
  if (null != value) {
    if (value.loaded) {
      if (null == bind) {
        return closure_5;
      } else {
        const _AbortController = AbortController;
        let abortController = new AbortController();
        (function callbackWhenOnline() {
          const self = this;
          const apply = closure_1_10.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })(bind, value, abortController.signal);
        return () => abortController.abort();
      }
    }
  }
  let tmp2 = value;
  if (null == value) {
    let obj2 = { url, loaded: false, listeners: 0 };
    const result = closure_8.set(url, obj2);
    (function loadImageAsset() {
      const self = this;
      const apply = closure_1_9.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })(obj2);
    tmp2 = obj2;
  }
  obj2 = tmp2;
  let num = tmp2.listeners;
  if (num == null) {
    num = 0;
  }
  tmp2.listeners = num + 1;
  if (null != bind) {
    const bindResult = bind.bind(null);
    importDefault = bindResult;
    if (null == tmp2.callbacks) {
      const _Set = Set;
      set = new Set();
      tmp2.callbacks = set;
    }
    let callbacks = tmp2.callbacks;
    callbacks.add(bindResult);
  }
  c3 = false;
  return () => {
    if (!c3) {
      c3 = true;
      if (null != bindResult) {
        const callbacks = obj2.callbacks;
        if (callbacks != null) {
          callbacks.delete(tmp);
        }
      }
      let num = obj2.listeners;
      if (num == null) {
        num = 1;
      }
      obj2.listeners = num - 1;
      if (obj2.listeners <= 0) {
        abortController = obj2.abortController;
        if (abortController != null) {
          abortController.abort();
        }
        if (closure_8.peek(obj2.url) === obj2) {
          closure_8.del(obj2.url);
        }
      }
    }
  };
}
export function getBestMediaProxySize(size, arg1) {
  closure_0 = size;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  if (flag) {
    const found = closure_7.filter((item) => item <= closure_0);
    const arr = found.pop();
    if (null != arr) {
      if (size / arr <= 1.25) {
        return arr;
      }
    }
  }
  let found1 = closure_7.find((item) => closure_0 <= item);
  if (found1 == null) {
    found1 = closure_7[closure_7.length - 1];
  }
  return found1;
}
export { getSrcWithWidthAndHeight };
export function getImageSrc(format) {
  ({ width, height, maxWidth, maxHeight, ratio } = format);
  if (ratio === undefined) {
    ratio = 1;
  }
  format = format.format;
  if (format === undefined) {
    format = null;
  }
  let quality = format.quality;
  if (quality === undefined) {
    quality = null;
  }
  let flag = format.animated;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = format.srcIsAnimated;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let rounded1 = height;
  let rounded = width;
  if (ratio < 1) {
    const _Math = Math;
    rounded = Math.round(width * ratio);
    const _Math2 = Math;
    rounded1 = Math.round(height * ratio);
  }
  let bound = rounded;
  if (null != maxWidth) {
    const _Math3 = Math;
    bound = Math.min(rounded, maxWidth);
  }
  let bound1 = rounded1;
  if (null != maxHeight) {
    const _Math4 = Math;
    bound1 = Math.min(rounded1, maxHeight);
  }
  const tmp10 = getDevicePixelRatioDefault();
  return getSrcWithWidthAndHeight({
    src: format.src,
    sourceWidth: width,
    sourceHeight: height,
    targetWidth: bound * tmp10,
    targetHeight: bound1 * tmp10,
    format,
    quality,
    animated: flag,
    srcIsAnimated: flag2,
  });
}
