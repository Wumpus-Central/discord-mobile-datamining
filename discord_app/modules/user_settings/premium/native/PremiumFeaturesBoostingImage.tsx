// === Module 14067: PremiumFeaturesBoostingImage ===

// Module 14067 (PremiumFeaturesBoostingImage)
import FastImageDefault from "FastImage" /* 5921 */;
import assetHelpers from "assetHelpers" /* 6917 */;
import _modDef14068 from "module_14068" /* 14068 */;
import _modDef14069 from "module_14069" /* 14069 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14068 }, 3: null };
const obj2 = { uri: _modDef14068 };
obj[2] = { uri: _modDef14068 };
const obj3 = { uri: _modDef14068 };
obj[3] = { uri: _modDef14069 };
let closure_5 = { width: 324, height: 187 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesBoostingImage.tsx");

export function PremiumFeaturesBoostingImage(arg0) {
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp fadeDuration={0} source={null} style={null} resizeMode={null} />;
}