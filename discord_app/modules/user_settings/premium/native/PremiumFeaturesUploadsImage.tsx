// === Module 14118: PremiumFeaturesUploadsImage ===

// Module 14118 (PremiumFeaturesUploadsImage)
import FastImageDefault from "FastImage" /* 5958 */;
import assetHelpers from "assetHelpers" /* 6956 */;
import _modDef14119 from "module_14119" /* 14119 */;
import _modDef14120 from "module_14120" /* 14120 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14119 }, 3: null };
const obj2 = { uri: _modDef14119 };
obj[2] = { uri: _modDef14119 };
const obj3 = { uri: _modDef14119 };
obj[3] = { uri: _modDef14120 };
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