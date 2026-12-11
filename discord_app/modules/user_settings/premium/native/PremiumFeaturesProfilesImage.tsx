// === Module 14104: PremiumFeaturesProfilesImage ===

// Module 14104 (PremiumFeaturesProfilesImage)
import FastImageDefault from "FastImage" /* 5955 */;
import assetHelpers from "assetHelpers" /* 6951 */;
import _modDef14105 from "module_14105" /* 14105 */;
import _modDef14106 from "module_14106" /* 14106 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14105 }, 3: null };
const obj2 = { uri: _modDef14105 };
obj[2] = { uri: _modDef14105 };
const obj3 = { uri: _modDef14105 };
obj[3] = { uri: _modDef14106 };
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