// === Module 14223: PremiumFeaturesUploadsImage ===

// Module 14223 (PremiumFeaturesUploadsImage)
import FastImageDefault from "FastImage" /* 6027 */;
import assetHelpers from "assetHelpers" /* 7027 */;
import _modDef14224 from "module_14224" /* 14224 */;
import _modDef14225 from "module_14225" /* 14225 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14224 }, 3: null };
const obj2 = { uri: _modDef14224 };
obj[2] = { uri: _modDef14224 };
const obj3 = { uri: _modDef14224 };
obj[3] = { uri: _modDef14225 };
let closure_5 = { width: 250, height: 175 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesUploadsImage.tsx");

export function PremiumFeaturesUploadsImage(arg0) {
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp fadeDuration={0} source={null} style={null} resizeMode={null} />;
}