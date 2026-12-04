// === Module 1495: MediaAnimationUtils ===

// Module 1495 (MediaAnimationUtils)
import size from "module_2" /* 2 */;

let tmp2 = /\.gif($|\?|#)/i;
const re0 = tmp2;
const tmp3 = /\.webp($|\?|#)/i;
const re1 = tmp3;
let tmp4 = /\.avif($|\?|#)/i;
const re2 = tmp4;
let result = size.fileFinishedImporting("modules/media/MediaAnimationUtils.tsx");

export const IMAGE_GIF_RE = tmp2;
export const IMAGE_WEBP_RE = tmp3;
export const IMAGE_AVIF_RE = tmp4;
export function isMediaAnimated(src, srcIsAnimated) {
  let isMatch = srcIsAnimated;
  if (!srcIsAnimated) {
    isMatch = re0.test(src);
  }
  return isMatch;
}
export function needsAnimatedMediaProxyParam(src, flag2) {
  let flag = flag2;
  if (flag2 == null) {
    flag = false;
  }
  if (flag) {
    flag = !re0.test(src);
  }
  return flag;
}
export function needsAnimatedWebPFormat(src) {
  const isMatch = re0.test(src);
  let tmp2 = !isMatch;
  if (!isMatch) {
    tmp2 = !re1.test(src);
  }
  return tmp2;
}
export function getAnimatedMediaUrl(proxyURL, pathname, srcIsAnimated, arg3) {
  let isMatch = arg3;
  if (arg3) {
    isMatch = re2.test(pathname);
  }
  let flag = srcIsAnimated;
  if (srcIsAnimated == null) {
    flag = false;
  }
  if (flag) {
    flag = !re0.test(pathname);
  }
  if (!flag) {
    if (!isMatch) {
      return proxyURL;
    }
  }
  const str = new URL(proxyURL);
  if (!isMatch) {
    let tmp4 = flag;
    if (flag) {
      const isMatch1 = re0.test(pathname);
      let tmp7 = !isMatch1;
      if (!isMatch1) {
        tmp7 = !re1.test(pathname);
      }
      tmp4 = tmp7;
    }
    isMatch = tmp4;
  }
  if (isMatch) {
    const searchParams = str.searchParams;
    const result = searchParams.set("format", "webp");
  }
  if (flag) {
    const searchParams2 = str.searchParams;
    const result1 = searchParams2.set("animated", "true");
  }
  return str.toString();
}