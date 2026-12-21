// === Module 14401: PremiumFeaturesEmojisImage ===

// Module 14401 (PremiumFeaturesEmojisImage)
import FastImageDefault from "FastImage" /* 6023 */;
import assetHelpers from "assetHelpers" /* 7024 */;
import _modDef14402 from "module_14402" /* 14402 */;
import _modDef14403 from "module_14403" /* 14403 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14402 }, 3: null };
const obj2 = { uri: _modDef14402 };
obj[2] = { uri: _modDef14402 };
const obj3 = { uri: _modDef14402 };
obj[3] = { uri: _modDef14403 };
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