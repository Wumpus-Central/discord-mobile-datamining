// === Module 14064: PremiumFeaturesProfilesImage ===

// Module 14064 (PremiumFeaturesProfilesImage)
import FastImageDefault from "FastImage" /* 5921 */;
import assetHelpers from "assetHelpers" /* 6917 */;
import _modDef14065 from "module_14065" /* 14065 */;
import _modDef14066 from "module_14066" /* 14066 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14065 }, 3: null };
const obj2 = { uri: _modDef14065 };
obj[2] = { uri: _modDef14065 };
const obj3 = { uri: _modDef14065 };
obj[3] = { uri: _modDef14066 };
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