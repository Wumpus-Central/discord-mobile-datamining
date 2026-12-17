// === Module 2160: getGameMediaRefURL ===

// Module 2160 (getGameMediaRefURL)
import AvatarUtilsDefault from "AvatarUtils" /* 1418 */;
import StringUtils from "StringUtils" /* 2161 */;
import ImageProxyUtils from "ImageProxyUtils" /* 2165 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/games/getGameMediaRefURL.tsx");

export default function getGameMediaRefURL(id, value, size) {
  let tmp = null != value;
  if (tmp) {
    tmp = !StringUtils.isNullOrEmpty(value.value);
  }
  if (tmp) {
    const type = value.type;
    if ("hash" === type) {
      const obj3 = { id, hash: value.value };
      const merged = Object.assign(size);
      let gameAssetURL = AvatarUtilsDefault.getGameAssetURL(obj3);
      if (gameAssetURL == null) {
        gameAssetURL = null;
      }
      return gameAssetURL;
    } else if ("url" === type) {
      size = undefined;
      if (size != null) {
        size = size.size;
      }
      const obj5 = { size, keepAspectRatio: null, format: null };
      let keepAspectRatio;
      if (size != null) {
        keepAspectRatio = size.keepAspectRatio;
      }
      obj5.keepAspectRatio = keepAspectRatio;
      let format;
      if (size != null) {
        format = size.format;
      }
      obj5.format = format;
      return ImageProxyUtils.getSizedImageAssetURL(value.value, obj5);
    } else {
      return null;
    }
  } else {
    return null;
  }
};
export function hasGameMediaRef(icon) {
  let tmp = null != icon;
  if (tmp) {
    tmp = !StringUtils.isNullOrEmpty(icon.value);
  }
  return tmp;
}