// === Module 14035: PremiumFeaturesBoostingImage ===

// Module 14035 (PremiumFeaturesBoostingImage)
import FastImageDefault from "FastImage" /* 5904 */;
import assetHelpers from "assetHelpers" /* 6900 */;
import _modDef14036 from "module_14036" /* 14036 */;
import _modDef14037 from "module_14037" /* 14037 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14036 }, 3: null };
const obj2 = { uri: _modDef14036 };
obj[2] = { uri: _modDef14036 };
const obj3 = { uri: _modDef14036 };
obj[3] = { uri: _modDef14037 };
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