// === Module 14362: PremiumFeaturesProfilesImage ===

// Module 14362 (PremiumFeaturesProfilesImage)
import FastImageDefault from "FastImage" /* 6023 */;
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef14363 from "module_14363" /* 14363 */;
import _modDef14364 from "module_14364" /* 14364 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14363 }, 3: null };
const obj2 = { uri: _modDef14363 };
obj[2] = { uri: _modDef14363 };
const obj3 = { uri: _modDef14363 };
obj[3] = { uri: _modDef14364 };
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