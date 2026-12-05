// discord_app/modules/image_upload/ImageLoaderUtils.tsx
import URLUtilsDefault from "../../utils/URLUtils.tsx";
import AttachmentImageLadderExperiment from "AttachmentImageLadderExperiment.tsx";
import AttachmentImageLadder from "AttachmentImageLadder.tsx";
import privDefault from "../../../_runtime/01458_priv.js";
import _modDef1492 from "../../../_runtime/metro/01492__.js";
import MediaAnimationUtils from "../media/MediaAnimationUtils.tsx";
import ImageUtils from "../../utils/ImageUtils.tsx";
import getDevicePixelRatioDefault from "../../utils/getDevicePixelRatio.native.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
function handleImageLoad(arg0, callbacks, arg2) {
  c0 = true;
  closure_1 = callbacks;
  callbacks = callbacks.callbacks;
  closure_8.del(callbacks.url);
  if (null != callbacks) {
    const item = callbacks.forEach((fn) => fn(c0, size));
  }
}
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
      const parsed = _modDef1492.parse(tmp9);
      delete tmp2[tmp];
      items = [tmp8, parsed];
      const tmp4Result = _modDef1492;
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
          const obj2 = { targetWidth: width, targetHeight: height, sourceWidth, sourceHeight, maxUpscale: null, ladder: null };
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
        _modDef1492;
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
let closure_7 = [16, 20, 22, 24, 28, 32, 40, 44, 48, 56, 60, 64, 80, 96, 100, 128, 160, 240, 256, 300, 320, 480, 512, 600, 640, 1024, 1280, 1536, 2048, 3072, 4096];
let closure_8 = new privDefault({ max: 1000 });
let size = fn(2);
let result = size.fileFinishedImporting("modules/image_upload/ImageLoaderUtils.tsx");

export const getDevicePixelRatio = getDevicePixelRatioDefault;
export function isImageLoaded(arg0) {
  value = closure_8.get(arg0);
  return null != value && value.loaded;
}
export function loadImage(url, bind) {
  value = closure_8.get(url);
  let obj3 = value;
  if (null != value) {
    if (value.loaded) {
      if (null != bind) {
        const obj2 = image(obj3[6]);
        image(obj3[6]).awaitOnline().then(() => {
          if (tmp2) {
            const callbacks = obj3.callbacks;
            const item = callbacks.forEach((fn) => {
              if (null != obj3) {
                fn(false, tmp);
              } else {
                const obj = { url, loaded: true };
                fn(true, obj);
              }
            });
          }
          tmp2 = null != obj3 && null != obj3.callbacks;
        });
        const awaitOnlineResult = image(obj3[6]).awaitOnline();
      }
      let fn = closure_5;
    }
    return fn;
  }
  if (null == value) {
    obj3 = { url, loaded: false };
    const result = closure_8.set(url, obj3);
    image = new globalThis.Image();
    closure_129_0 = obj3;
    closure_129_1 = image;
    let backoff;
    if (null == obj3.backoff) {
      const tmp6 = new image(obj3[5])();
      obj3.backoff = tmp6;
    }
    backoff = obj3.backoff;
    image.onerror = asyncGeneratorStep(async () => {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          c3 = 2;
          if (0 === backoff) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              let obj4 = { value, done: true };
              return obj4;
            } else {
              backoff = tmp2;
              backoff = 1;
              c3 = 1;
              let obj5 = { value: tmp2(backoff[6]).isOnline(), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            if (closure_129_2.fails < 5) {
              closure_129_2.fail(() => {
                image = new globalThis.Image();
                backoff = undefined;
                if (null == backoff.backoff) {
                  let tmp7 = new closure_1(c2[5])();
                  tmp.backoff = tmp7;
                }
                backoff = tmp.backoff;
                image.onerror = closure_2_4(async () => {
                  if (c3 === 2) {
                    c3 = 3;
                    throw new TypeError("Generator functions may not be called on executing generators");
                  } else if (tmp4 === 3) {
                    if (arg0 === 1) {
                      throw value;
                    } else if (arg0 === 2) {
                      let obj3 = { value, done: true };
                      return obj3;
                    } else {
                      return { value: "JSON", done: "JSON" };
                    }
                  } else {
                    try {
                      c3 = 2;
                      if (0 === backoff) {
                        if (arg0 === 1) {
                          c3 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c3 = 3;
                          let obj4 = { value, done: true };
                          return obj4;
                        } else {
                          backoff = tmp2;
                          backoff = 1;
                          c3 = 1;
                          let obj5 = { value: tmp2(backoff[6]).isOnline(), done: false };
                          return obj5;
                        }
                      } else if (arg0 === 1) {
                        c3 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c3 = 3;
                        let obj = { value, done: true };
                        return obj;
                      } else {
                        if (closure_129_2.fails < 5) {
                          closure_129_2.fail(() => {
                            image = new globalThis.Image();
                            backoff = undefined;
                            if (null == backoff.backoff) {
                              let tmp7 = new closure_1(c2[5])();
                              tmp.backoff = tmp7;
                            }
                            backoff = tmp.backoff;
                            image.onerror = closure_2_4(/* F124337 */ function() { ... });
                            image.onload = function onload() { ... };
                            image.src = backoff.url;
                          });
                        } else {
                          closure_1_9(true, closure_129_0, closure_129_1);
                        }
                        c3 = 3;
                      }
                    } catch (tmp19) {
                      c3 = tmp;
                      throw tmp19;
                    }
                  }
                });
                image.onload = () => {
                  backoff = backoff.backoff;
                  if (null != backoff) {
                    backoff.succeed();
                  }
                  c0 = false;
                  ({ callbacks, url } = backoff);
                  const size = { url, loaded: true, width: image.width, height: image.height };
                  const result = closure_2_8.set(url, size);
                  if (null != callbacks) {
                    const item = callbacks.forEach((fn) => fn(c0, size));
                  }
                };
                image.src = backoff.url;
              });
            } else {
              closure_1_9(true, closure_129_0, closure_129_1);
            }
            c3 = 3;
          }
        } catch (tmp19) {
          c3 = tmp;
          throw tmp19;
        }
      }
    });
    image.onload = () => {
      backoff = backoff.backoff;
      if (null != backoff) {
        backoff.succeed();
      }
      c0 = false;
      ({ callbacks, url } = backoff);
      const size = { url, loaded: true, width: image.width, height: image.height };
      const result = closure_2_8.set(url, size);
      if (null != callbacks) {
        const item = callbacks.forEach((fn) => fn(c0, size));
      }
    };
    image.src = obj3.url;
    value = obj3;
  }
  if (null != bind) {
    const bindResult = bind.bind(null);
    image = bindResult;
    if (null == value.callbacks) {
      const _Set = Set;
      set = new Set();
      value.callbacks = set;
    }
    let callbacks = value.callbacks;
    callbacks.add(bindResult);
  }
  fn = () => {
    let tmp2 = null != image;
    if (tmp2) {
      tmp2 = null != obj3;
    }
    if (tmp2) {
      if (null != obj3.callbacks) {
        const callbacks = obj3.callbacks;
        callbacks.delete(image);
      }
      if (null != obj3.backoff) {
        const backoff = obj3.backoff;
        backoff.cancel();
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
  return getSrcWithWidthAndHeight({ src: format.src, sourceWidth: width, sourceHeight: height, targetWidth: bound * tmp10, targetHeight: bound1 * tmp10, format, quality, animated: flag, srcIsAnimated: flag2 });
}