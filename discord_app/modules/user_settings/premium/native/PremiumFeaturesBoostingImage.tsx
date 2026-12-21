// === Module 14410: PremiumFeaturesBoostingImage ===

// Module 14410 (PremiumFeaturesBoostingImage)
import FastImageDefault from "FastImage" /* 6023 */;
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef14411 from "module_14411" /* 14411 */;
import _modDef14412 from "module_14412" /* 14412 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14411 }, 3: null };
const obj2 = { uri: _modDef14411 };
obj[2] = { uri: _modDef14411 };
const obj3 = { uri: _modDef14411 };
obj[3] = { uri: _modDef14412 };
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