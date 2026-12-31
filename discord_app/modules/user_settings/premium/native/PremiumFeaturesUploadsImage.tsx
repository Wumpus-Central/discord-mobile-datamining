// === Module 14699: PremiumFeaturesUploadsImage ===

// Module 14699 (PremiumFeaturesUploadsImage)
import FastImageDefault from "FastImage" /* 6122 */;
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef14700 from "module_14700" /* 14700 */;
import _modDef14701 from "module_14701" /* 14701 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14700 }, 3: null };
const obj2 = { uri: _modDef14700 };
obj[2] = { uri: _modDef14700 };
const obj3 = { uri: _modDef14700 };
obj[3] = { uri: _modDef14701 };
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