// === Module 13856: PremiumFeaturesUploadsImage ===

// Module 13856 (PremiumFeaturesUploadsImage)
import FastImageDefault from "FastImage" /* 5866 */;
import assetHelpers from "assetHelpers" /* 6859 */;
import _modDef13857 from "module_13857" /* 13857 */;
import _modDef13858 from "module_13858" /* 13858 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13857 }, 3: null };
const obj2 = { uri: _modDef13857 };
obj[2] = { uri: _modDef13857 };
const obj3 = { uri: _modDef13857 };
obj[3] = { uri: _modDef13858 };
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