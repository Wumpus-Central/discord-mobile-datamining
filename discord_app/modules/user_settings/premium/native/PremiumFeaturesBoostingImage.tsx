// === Module 14527: PremiumFeaturesBoostingImage ===

// Module 14527 (PremiumFeaturesBoostingImage)
import FastImageDefault from "FastImage" /* 6119 */;
import assetHelpers from "assetHelpers" /* 7120 */;
import _modDef14528 from "module_14528" /* 14528 */;
import _modDef14529 from "module_14529" /* 14529 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14528 }, 3: null };
const obj2 = { uri: _modDef14528 };
obj[2] = { uri: _modDef14528 };
const obj3 = { uri: _modDef14528 };
obj[3] = { uri: _modDef14529 };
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