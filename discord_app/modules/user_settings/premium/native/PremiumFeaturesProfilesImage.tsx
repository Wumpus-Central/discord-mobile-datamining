// === Module 13859: PremiumFeaturesProfilesImage ===

// Module 13859 (PremiumFeaturesProfilesImage)
import FastImageDefault from "FastImage" /* 5866 */;
import assetHelpers from "assetHelpers" /* 6859 */;
import _modDef13860 from "module_13860" /* 13860 */;
import _modDef13861 from "module_13861" /* 13861 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef13860 }, 3: null };
const obj2 = { uri: _modDef13860 };
obj[2] = { uri: _modDef13860 };
const obj3 = { uri: _modDef13860 };
obj[3] = { uri: _modDef13861 };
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