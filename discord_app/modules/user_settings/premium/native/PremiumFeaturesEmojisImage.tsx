// === Module 14211: PremiumFeaturesEmojisImage ===

// Module 14211 (PremiumFeaturesEmojisImage)
import FastImageDefault from "FastImage" /* 6022 */;
import assetHelpers from "assetHelpers" /* 7021 */;
import _modDef14212 from "module_14212" /* 14212 */;
import _modDef14213 from "module_14213" /* 14213 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14212 }, 3: null };
const obj2 = { uri: _modDef14212 };
obj[2] = { uri: _modDef14212 };
const obj3 = { uri: _modDef14212 };
obj[3] = { uri: _modDef14213 };
let closure_5 = { width: 314, height: 195 };
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesEmojisImage.tsx");

export function PremiumFeaturesEmojisImage(arg0) {
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: null, style: null, resizeMode: null };
  obj.source = assetHelpers.getAssetSource(obj);
  items = [closure_5, style];
  obj.style = items;
  obj.resizeMode = resizeMode;
  return <tmp fadeDuration={0} source={null} style={null} resizeMode={null} />;
}