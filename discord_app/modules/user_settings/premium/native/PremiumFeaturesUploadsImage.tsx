// === Module 14101: PremiumFeaturesUploadsImage ===

// Module 14101 (PremiumFeaturesUploadsImage)
import FastImageDefault from "FastImage" /* 5955 */;
import assetHelpers from "assetHelpers" /* 6951 */;
import _modDef14102 from "module_14102" /* 14102 */;
import _modDef14103 from "module_14103" /* 14103 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14102 }, 3: null };
const obj2 = { uri: _modDef14102 };
obj[2] = { uri: _modDef14102 };
const obj3 = { uri: _modDef14102 };
obj[3] = { uri: _modDef14103 };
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