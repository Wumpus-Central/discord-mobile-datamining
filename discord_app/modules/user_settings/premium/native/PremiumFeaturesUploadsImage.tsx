// === Module 13816: PremiumFeaturesUploadsImage ===

// Module 13816 (PremiumFeaturesUploadsImage)
import FastImageDefault from "FastImage" /* 5864 */;
import assetHelpers from "assetHelpers" /* 6856 */;
import _modDef13817 from "module_13817" /* 13817 */;
import _modDef13818 from "module_13818" /* 13818 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13817 }, 3: null };
const obj2 = { uri: _modDef13817 };
obj[2] = { uri: _modDef13817 };
const obj3 = { uri: _modDef13817 };
obj[3] = { uri: _modDef13818 };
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