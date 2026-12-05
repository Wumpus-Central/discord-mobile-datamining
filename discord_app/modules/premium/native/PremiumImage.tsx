// discord_app/modules/premium/native/PremiumImage.tsx
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import assetHelpers from "../../../design/components/mana-assets/native/assetHelpers.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
let size = fn(2);
const result = size.fileFinishedImporting("modules/premium/native/PremiumImage.tsx");

export function remoteImage(registerAsset, metadata, uri2, width, height) {
  const obj = { sources: null, size: null, placeholder: registerAsset };
  const obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  obj2[3] = { uri: uri2 };
  obj.sources = obj2;
  const size = { width, height };
  obj.size = size;
  return obj;
}
export function PremiumImage(arg0) {
  ({ image, style } = arg0);
  const merged = Object.assign(arg0, Object.assign({ image: 0, style: 0 }));
  if (typeof image === "number") {
    const obj = {};
    const merged1 = Object.assign(merged);
    obj.source = image;
    obj.style = style;
    let obj2 = obj;
  } else {
    obj2 = {};
    const merged2 = Object.assign(merged);
    obj2.source = assetHelpers.getAssetSource(image.sources);
    obj2.placeholder = image.placeholder;
    items = [image.size, style];
    obj2.style = items;
  }
  return jsx(FastImageDefault, obj2);
}
