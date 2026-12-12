// === Module 14132: PremiumFeaturesEmojisImage ===

// Module 14132 (PremiumFeaturesEmojisImage)
import FastImageDefault from "FastImage" /* 5958 */;
import assetHelpers from "assetHelpers" /* 6957 */;
import _modDef14133 from "module_14133" /* 14133 */;
import _modDef14134 from "module_14134" /* 14134 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let obj = { 1: null, 2: { uri: _modDef14133 }, 3: null };
const obj2 = { uri: _modDef14133 };
obj[2] = { uri: _modDef14133 };
const obj3 = { uri: _modDef14133 };
obj[3] = { uri: _modDef14134 };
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