// === Module 13991: PremiumFeaturesBoostingImage ===

// Module 13991 (PremiumFeaturesBoostingImage)
import FastImageDefault from "FastImage" /* 5903 */;
import assetHelpers from "assetHelpers" /* 6899 */;
import _modDef13992 from "module_13992" /* 13992 */;
import _modDef13993 from "module_13993" /* 13993 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13992 }, 3: null };
const obj2 = { uri: _modDef13992 };
obj[2] = { uri: _modDef13992 };
const obj3 = { uri: _modDef13992 };
obj[3] = { uri: _modDef13993 };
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