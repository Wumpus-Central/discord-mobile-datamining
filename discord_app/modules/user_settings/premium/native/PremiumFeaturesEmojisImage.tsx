// === Module 14355: PremiumFeaturesEmojisImage ===

// Module 14355 (PremiumFeaturesEmojisImage)
import FastImageDefault from "FastImage" /* 6023 */;
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef14356 from "module_14356" /* 14356 */;
import _modDef14357 from "module_14357" /* 14357 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14356 }, 3: null };
const obj2 = { uri: _modDef14356 };
obj[2] = { uri: _modDef14356 };
const obj3 = { uri: _modDef14356 };
obj[3] = { uri: _modDef14357 };
let closure_5 = { width: 314, height: 195 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesEmojisImage.tsx");

export function PremiumFeaturesEmojisImage(arg0) {
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp fadeDuration={0} source={null} style={null} resizeMode={null} />;
}