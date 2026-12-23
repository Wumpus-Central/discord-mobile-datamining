// === Module 14521: PremiumFeaturesUploadsImage ===

// Module 14521 (PremiumFeaturesUploadsImage)
import FastImageDefault from "FastImage" /* 6119 */;
import assetHelpers from "assetHelpers" /* 7120 */;
import _modDef14522 from "module_14522" /* 14522 */;
import _modDef14523 from "module_14523" /* 14523 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14522 }, 3: null };
const obj2 = { uri: _modDef14522 };
obj[2] = { uri: _modDef14522 };
const obj3 = { uri: _modDef14522 };
obj[3] = { uri: _modDef14523 };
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