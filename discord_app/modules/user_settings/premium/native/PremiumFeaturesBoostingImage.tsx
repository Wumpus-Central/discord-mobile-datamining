// === Module 13927: PremiumFeaturesBoostingImage ===

// Module 13927 (PremiumFeaturesBoostingImage)
import FastImageDefault from "FastImage" /* 5930 */;
import assetHelpers from "assetHelpers" /* 6924 */;
import _modDef13928 from "module_13928" /* 13928 */;
import _modDef13929 from "module_13929" /* 13929 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13928 }, 3: null };
const obj2 = { uri: _modDef13928 };
obj[2] = { uri: _modDef13928 };
const obj3 = { uri: _modDef13928 };
obj[3] = { uri: _modDef13929 };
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