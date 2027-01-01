// === Module 14715: PremiumFeaturesProfilesImage ===

// Module 14715 (PremiumFeaturesProfilesImage)
import FastImageDefault from "FastImage" /* 6122 */;
import assetHelpers from "assetHelpers" /* 7123 */;
import _modDef14716 from "module_14716" /* 14716 */;
import _modDef14717 from "module_14717" /* 14717 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14716 }, 3: null };
const obj2 = { uri: _modDef14716 };
obj[2] = { uri: _modDef14716 };
const obj3 = { uri: _modDef14716 };
obj[3] = { uri: _modDef14717 };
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