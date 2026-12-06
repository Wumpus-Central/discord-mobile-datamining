// === Module 17857: AnimatedAssetPoster ===

// Module 17857 (AnimatedAssetPoster)
import AnimatedAssetLayout from "AnimatedAssetLayout" /* 17856 */;
import webpLadder from "webpLadder" /* 17858 */;
import size from "module_2" /* 2 */;

let c2 = 4096;
const result = size.fileFinishedImporting("design/components/AnimatedAsset/AnimatedAssetPoster.tsx");

export function getAnimatedAssetPoster(usePlainPoster) {
  ({ asset, canMeasure } = usePlainPoster);
  let tmp = undefined === canMeasure;
  ({ fit, pixelRatio } = usePlainPoster);
  if (!tmp) {
    tmp = canMeasure;
  }
  usePlainPoster = usePlainPoster.usePlainPoster;
  const animatedAssetBox = AnimatedAssetLayout.getAnimatedAssetBox(usePlainPoster);
  ({ predicted, measured } = animatedAssetBox);
  const obj2 = { url: asset.posterUrl, isProxy: false };
  if (tmp2) {
    return obj2;
  } else {
    if (null == measured) {
      if (tmp) {
        return { url: "formatToPlainString", isProxy: true };
      }
    }
    let ratio;
    if (measured != null) {
      ratio = measured.ratio;
    }
    if (ratio == null) {
      ratio = predicted.ratio;
    }
    let width;
    if (measured != null) {
      width = measured.width;
    }
    if (width == null) {
      width = predicted.width;
    }
    if (null != ratio) {
      if (null != width) {
        closure_0 = width * AnimatedAssetLayout.getMediaWidthScale(ratio, asset, fit) * pixelRatio;
        const WEBP_LADDER_WIDTHS = webpLadder.WEBP_LADDER_WIDTHS;
        const found = WEBP_LADDER_WIDTHS.find((item) => item >= closure_0);
        let combined;
        if (null != found) {
          if (found < asset.width) {
            const _Math = Math;
            const rounded = Math.round(found * asset.height / asset.width);
            if (rounded >= 1) {
              if (rounded <= c2) {
                const _URLSearchParams = URLSearchParams;
                const size = { width: null, height: null };
                const _String = String;
                size.width = String(found);
                const _String2 = String;
                size.height = String(rounded);
                const uRLSearchParams = new URLSearchParams(size);
                const posterUrl = asset.posterUrl;
                let str = "?";
                if (posterUrl.includes("?")) {
                  str = "&";
                }
                const _HermesInternal = HermesInternal;
                combined = "" + asset.posterUrl + str + uRLSearchParams;
              }
            }
          }
        }
        let tmp18 = obj2;
        if (null != combined) {
          const obj3 = { url: combined, isProxy: true };
          tmp18 = obj3;
        }
        return tmp18;
      }
    }
    return obj2;
  }
  tmp2 = undefined !== usePlainPoster && usePlainPoster;
}