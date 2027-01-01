// === Module 14712: PremiumFeaturesUploadsImage ===

// Module 14712 (PremiumFeaturesUploadsImage)
import FastImageDefault from "FastImage" /* 6122 */;
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef14713 from "module_14713" /* 14713 */;
import _modDef14714 from "module_14714" /* 14714 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14713 }, 3: null };
const obj2 = { uri: _modDef14713 };
obj[2] = { uri: _modDef14713 };
const obj3 = { uri: _modDef14713 };
obj[3] = { uri: _modDef14714 };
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