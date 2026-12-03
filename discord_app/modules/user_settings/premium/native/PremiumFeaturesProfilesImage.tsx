// === Module 13819: PremiumFeaturesProfilesImage ===

// Module 13819 (PremiumFeaturesProfilesImage)
import FastImageDefault from "FastImage" /* 5864 */;
import assetHelpers from "assetHelpers" /* 6856 */;
import _modDef13820 from "module_13820" /* 13820 */;
import _modDef13821 from "module_13821" /* 13821 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13820 }, 3: null };
const obj2 = { uri: _modDef13820 };
obj[2] = { uri: _modDef13820 };
const obj3 = { uri: _modDef13820 };
obj[3] = { uri: _modDef13821 };
let closure_5 = { width: 285, height: 177 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesProfilesImage.tsx");

export function PremiumFeaturesProfilesImage(arg0) {
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp fadeDuration={0} source={null} style={null} resizeMode={null} />;
}