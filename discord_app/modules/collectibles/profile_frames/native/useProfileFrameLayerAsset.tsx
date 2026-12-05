// discord_app/modules/collectibles/profile_frames/native/useProfileFrameLayerAsset.tsx
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
get_ActivityIndicator = fn(17);
({ Image: closure_4, PixelRatio: hasOwnProperty } = get_ActivityIndicator);
const UserProfileThemeTypes = fn(7660).UserProfileThemeTypes;
const map = new Map();
const map1 = new Map();
let size = fn(2);
let result = size.fileFinishedImporting("modules/collectibles/profile_frames/native/useProfileFrameLayerAsset.tsx");

export default function useProfileFrameLayerAsset(width) {
  width = width.width;
  let collectiblesItemAssetUrl;
  dependencyMap = undefined;
  let ratio;
  ({ skuId, layer } = width);
  let obj = collectiblesItemAssetUrl(2111);
  collectiblesItemAssetUrl = obj.getCollectiblesItemAssetUrl({
    skuId,
    assetFormat: collectiblesItemAssetUrl(2111).CollectiblesItemAssetFormat.STATIC,
    assetId: layer.id,
  });
  const obj2 = {
    skuId,
    assetFormat: collectiblesItemAssetUrl(2111).CollectiblesItemAssetFormat.STATIC,
    assetId: layer.id,
  };
  [tmp3, c1] = ratio(noop.useState(null), 2);
  value = undefined;
  if (null != collectiblesItemAssetUrl) {
    value = map.get(collectiblesItemAssetUrl);
  }
  ratio = value;
  if (null != tmp3) {
    ratio = value;
    if (tmp3.baseUrl === collectiblesItemAssetUrl) {
      ratio = tmp3.ratio;
    }
  }
  items = [collectiblesItemAssetUrl, ratio];
  const effect = noop.useEffect(() => {
    if (null != c0) {
      if ("" !== tmp) {
        if (null == ratio) {
          c0 = tmp;
          value = closure_1_7.get(tmp);
          if (null != value) {
            let resolved = Promise.resolve(value);
          } else {
            resolved = map.get(tmp);
            if (null == resolved) {
              const promise = new Promise((arg0) => {
                closure_0 = arg0;
                size = size.getSize(
                  closure_0,
                  (arg0, arg1) => {
                    if (arg0 > 0) {
                      const result = map.set(c0, arg1 / arg0);
                      closure_0(arg1 / arg0);
                    } else {
                      closure_0(null);
                    }
                  },
                  () => {
                    closure_0(null);
                  },
                );
              });
              const cleanupPromise = promise.finally(() => map.delete(c0));
              let result = map.set(tmp, cleanupPromise);
              resolved = cleanupPromise;
            }
          }
          resolved.then((ratio) => {
            let tmp = c0;
            if (!c0) {
              tmp = null == ratio;
            }
            if (!tmp) {
              const obj = { baseUrl: collectiblesItemAssetUrl, ratio };
              c1(obj);
            }
          });
          return () => {
            c0 = true;
          };
        }
      }
    }
  }, items);
  let imageHeight = 0;
  if (null != ratio) {
    imageHeight = ratio * width;
  }
  let assetUrl = null;
  if (null != collectiblesItemAssetUrl) {
    assetUrl = null;
    if (null != ratio) {
      const _Math = Math;
      const rounded = Math.round(width * closure_5.get());
      const _Math2 = Math;
      const _HermesInternal = HermesInternal;
      assetUrl = "" + collectiblesItemAssetUrl + "?width=" + rounded + "&height=" + Math.round(rounded * ratio);
    }
  }
  return { assetUrl, imageHeight };
}
export function isProfileFrameLayerShown(anchor, profileThemeType, fn) {
  let tmp = null != fn;
  if (tmp) {
    tmp = !fn(anchor);
  }
  let tmp2 = !tmp;
  if (!tmp) {
    let tmp5 = profileThemeType === UserProfileThemeTypes.PREVIEW;
    if (!tmp5) {
      let tmp6 = "top" === anchor.anchor;
      if (tmp6) {
        tmp6 = "staple" === anchor.type;
      }
      tmp5 = tmp6;
    }
    tmp2 = tmp5;
  }
  return tmp2;
}
