// === Module 14040: PremiumFeaturesProfilesImage ===

// Module 14040 (PremiumFeaturesProfilesImage)
import FastImageDefault from "FastImage" /* 5907 */;
import assetHelpers from "assetHelpers" /* 6903 */;
import _modDef14041 from "module_14041" /* 14041 */;
import _modDef14042 from "module_14042" /* 14042 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14041 }, 3: null };
const obj2 = { uri: _modDef14041 };
obj[2] = { uri: _modDef14041 };
const obj3 = { uri: _modDef14041 };
obj[3] = { uri: _modDef14042 };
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