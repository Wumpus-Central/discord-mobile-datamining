// === Module 14404: PremiumFeaturesUploadsImage ===

// Module 14404 (PremiumFeaturesUploadsImage)
import FastImageDefault from "FastImage" /* 6023 */;
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef14405 from "module_14405" /* 14405 */;
import _modDef14406 from "module_14406" /* 14406 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14405 }, 3: null };
const obj2 = { uri: _modDef14405 };
obj[2] = { uri: _modDef14405 };
const obj3 = { uri: _modDef14405 };
obj[3] = { uri: _modDef14406 };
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